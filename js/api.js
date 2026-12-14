// Связь с сервером. Если Supabase не настроен, всё работает на устройстве.
import { CONFIG } from "./config.js";
import { LESSONS } from "./data.js";
import { store } from "./store.js";
import { t } from "./i18n.js";

const sb = CONFIG.url && CONFIG.anonKey && window.supabase
  ? window.supabase.createClient(CONFIG.url, CONFIG.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
    })
  : null;

export const hasServer = !!sb;
export let user = null;      // auth foydalanuvchi
export let profile = null;   // public.profiles qatori
export let inClass = false;  // o'quvchi biror sinfga a'zomi (natija ustozga boradimi)

const listeners = new Set();
export const onChange = fn => listeners.add(fn);
const emit = () => listeners.forEach(fn => fn());

// ---------- Xatolarni foydalanuvchi tiliga o'girish ----------
export function humanError(e) {
  const m = String(e?.message || e || "");
  if (/Invalid login credentials/i.test(m)) return t("errs.creds");
  if (/already registered|already exists|duplicate key.*username/i.test(m)) return t("errs.taken");
  if (/Password should be at least/i.test(m)) return t("errs.pass");
  if (/Email not confirmed/i.test(m)) return t("errs.confirm");
  if (/class_not_found/.test(m)) return t("errs.cls");
  if (/teacher_only|forbidden/.test(m)) return t("errs.teacher");
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return t("errs.net");
  if (/rate limit/i.test(m)) return t("errs.rate");
  return t("errs.other") + m;
}
const isNetErr = m => /Failed to fetch|NetworkError|Load failed|fetch/i.test(m || "");

const toEmail = u => `${u.trim().toLowerCase()}@${CONFIG.emailDomain}`;
export const validUsername = u => /^[a-z0-9_]{3,20}$/.test(u.trim().toLowerCase());

// ---------- Kirish ----------
export async function init() {
  if (!sb) return;
  const { data } = await sb.auth.getSession();
  await setUser(data.session?.user || null);
  sb.auth.onAuthStateChange((_ev, session) => {
    const u = session?.user || null;
    if ((u?.id || null) !== (user?.id || null)) setUser(u);
  });
}

async function loadProfile(u) {
  const { data } = await sb.from("profiles").select("*").eq("id", u.id).maybeSingle();
  profile = data || { id: u.id, username: u.user_metadata?.username, full_name: u.user_metadata?.full_name, role: u.user_metadata?.role === "teacher" ? "teacher" : "student" };
}

export async function refreshInClass() {
  if (!sb || !user) { inClass = false; return; }
  const { count, error } = await sb.from("class_members").select("class_id", { count: "exact", head: true }).eq("user_id", user.id);
  if (!error) inClass = (count || 0) > 0;
}

// Oxirgi setUser tugashini kutish uchun (kirishdan keyin profil tayyor bo'lsin)
let settling = Promise.resolve();
function setUser(u) {
  user = u;
  profile = null;
  inClass = false;
  settling = (async () => {
    if (u) {
      await loadProfile(u);
      await refreshInClass();
      await flush();
      await pullProgress();
    }
    emit();
  })();
  return settling;
}
async function afterAuth(u) {
  if (u && u.id !== user?.id) await setUser(u); else await settling;
}

export async function signUp(username, fullName, password, role = "student") {
  const { error } = await sb.auth.signUp({
    email: toEmail(username), password,
    options: { data: { username: username.trim().toLowerCase(), full_name: fullName.trim(), role: role === "teacher" ? "teacher" : "student" } },
  });
  if (error) throw error;
  // Email tasdiqlash o'chirilgan bo'lsa, sessiya darhol ochiladi
  const { data } = await sb.auth.getSession();
  if (!data.session) await signIn(username, password);
  else await afterAuth(data.session.user);
}

export async function signIn(username, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email: toEmail(username), password });
  if (error) throw error;
  await afterAuth(data.user);
}

export async function signOut() {
  await sb.auth.signOut();
  // Boshqa o'quvchi shu qurilmadan kirsa, oldingi natijalar ko'rinmasin
  store.set({ progress: {}, pending: [] });
  await setUser(null);
}

export async function rename(fullName) {
  const { error } = await sb.from("profiles").update({ full_name: fullName.trim() }).eq("id", user.id);
  if (error) throw error;
  profile.full_name = fullName.trim();
  emit();
}

export async function becomeTeacher() {
  const { data, error } = await sb.rpc("become_teacher");
  if (error) throw error;
  profile = data || { ...profile, role: "teacher" };
  emit();
}

// ---------- Darslar ----------
// Qurilmadagi kesh: ma'lumot tuzilmasi o'zgarsa, versiyani oshiring
const LESSONS_V = 3;
const local = id => LESSONS.find(x => x.id === id);

const fromRow = (l, qs) => {
  const u = l.i18n?.uz;
  const mine = qs.filter(q => q.lesson_id === l.id).sort((a, b) => a.num - b.num);
  const lesson = {
    id: l.id, sub: l.subject, n: l.num, p: l.foundation, t: l.title, g: l.gist,
    big: l.big_formula ? [l.big_formula, l.big_note || ""] : null, sim: l.sim, pre: l.prereqs || [],
    s: l.steps, life: l.life,
    qs: mine.map(q => ({ id: q.id, q: q.prompt, o: q.options, a: q.answer, e: q.explain })),
  };
  if (u) {
    lesson.uz = {
      t: u.title, g: u.gist, big: u.big_formula ? [u.big_formula, u.big_note || ""] : null, s: u.steps, life: u.life,
      qs: mine.map(q => q.i18n?.uz ? { q: q.i18n.uz.prompt, o: q.i18n.uz.options, e: q.i18n.uz.explain } : {}),
    };
  } else if (local(l.id)?.uz) {
    lesson.uz = local(l.id).uz; // server hali tarjimasiz bo'lsa, ilovadagi nusxa
  }
  return lesson;
};

export function cachedLessons() {
  const { lessons: c, lessonsV } = store.get();
  return Array.isArray(c) && c.length && lessonsV === LESSONS_V ? c : LESSONS;
}

export async function fetchLessons() {
  if (!sb) return LESSONS;
  const [l, q] = await Promise.all([
    sb.from("lessons").select("*").order("subject").order("num"),
    sb.from("questions").select("*"),
  ]);
  if (l.error || q.error || !l.data?.length) return cachedLessons();
  const list = l.data.map(r => fromRow(r, q.data));
  // Server hali yangi fanlarsiz bo'lsa, ularni ilovadagi nusxadan qo'shamiz
  for (const x of LESSONS) if (!list.some(y => y.id === x.id)) list.push(x);
  store.set({ lessons: list, lessonsV: LESSONS_V });
  return list;
}

// ---------- Natijalar ----------
const passMark = total => Math.ceil(total * 2 / 3);

function saveLocal(lessonId, score, total) {
  const pr = store.get().progress;
  const old = pr[lessonId] || { best: 0, total, done: false };
  pr[lessonId] = { best: Math.max(old.best, score), total, done: old.done || score >= passMark(total) };
  store.save();
}

// Natija darhol qurilmada saqlanadi, keyin serverga yuboriladi; internet bo'lmasa navbatda kutadi.
// Qaytaradi: "local" (server yo'q yoki mehmon), "sent" (serverda), "queued" (internet kutilmoqda)
export async function submitQuiz(lessonId, answers, score, total) {
  saveLocal(lessonId, score, total);
  if (!sb) { emit(); return "local"; }
  // Mehmon ham navbatga yoziladi: keyin hisob ochsa, natijalari serverga o'tadi
  const q = store.get().pending;
  const item = { lessonId, answers, at: Date.now() };
  q.push(item);
  if (q.length > 200) q.splice(0, q.length - 200);
  store.save();
  emit();
  if (!user) return "local";
  await flush();
  return store.get().pending.some(x => x.at === item.at && x.lessonId === lessonId) ? "queued" : "sent";
}

let flushing = false;
export async function flush() {
  if (!sb || !user || flushing) return;
  flushing = true;
  try {
    const q = store.get().pending;
    while (q.length) {
      const item = q[0];
      const { error } = await sb.rpc("submit_quiz", { p_lesson: item.lessonId, p_answers: item.answers });
      if (error && isNetErr(error.message)) break;
      q.shift(); // server rad etgan (masalan, dars o'chirilgan) yozuvni ham olib tashlaymiz
      store.save();
    }
  } catch { /* oflayn: keyinroq */ }
  flushing = false;
  emit();
}

export async function pullProgress() {
  if (!sb || !user) return;
  const { data, error } = await sb.from("progress").select("*").eq("user_id", user.id);
  if (error) return;
  const pr = store.get().progress;
  for (const r of data) {
    const old = pr[r.lesson_id] || { best: 0, total: r.total, done: false };
    pr[r.lesson_id] = { best: Math.max(old.best, r.best_score), total: r.total, done: old.done || !!r.completed_at };
  }
  store.save();
}

export const pendingCount = () => store.get().pending.length;

addEventListener("online", () => flush());

// ---------- Sinflar ----------
export async function myClasses() {
  if (!sb || !user) return [];
  const { data, error } = await sb.from("classes").select("*, class_members(count)").order("created_at");
  if (error) throw error;
  return data.map(c => ({ ...c, members: c.class_members?.[0]?.count ?? 0 }));
}
export async function createClass(name) {
  const { data, error } = await sb.rpc("create_class", { p_name: name });
  if (error) throw error;
  return data;
}
export async function joinClass(code) {
  const { data, error } = await sb.rpc("join_class", { p_code: code });
  if (error) throw error;
  inClass = true;
  return data;
}
export async function leaveClass(classId) {
  const { error } = await sb.from("class_members").delete().eq("class_id", classId).eq("user_id", user.id);
  if (error) throw error;
  await refreshInClass();
}
export async function removeStudent(classId, userId) {
  const { error } = await sb.from("class_members").delete().eq("class_id", classId).eq("user_id", userId);
  if (error) throw error;
}
export async function classReport(classId) {
  const { data, error } = await sb.rpc("class_report", { p_class: classId });
  if (error) throw error;
  return data;
}
// Ustoz: o'quvchilarning test natijalari (eng yangisi birinchi)
export async function teacherResults({ classId = null, studentId = null, limit = 100 } = {}) {
  const { data, error } = await sb.rpc("teacher_results", { p_class: classId, p_student: studentId, p_limit: limit });
  if (error) throw error;
  return data;
}
