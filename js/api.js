// Server bilan aloqa. Supabase sozlanmagan bo'lsa, hammasi qurilmada ishlaydi.
import { CONFIG } from "./config.js";
import { LESSONS } from "./data.js";
import { store } from "./store.js";

const sb = CONFIG.url && CONFIG.anonKey && window.supabase
  ? window.supabase.createClient(CONFIG.url, CONFIG.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
    })
  : null;

export const hasServer = !!sb;
export let user = null;      // auth foydalanuvchi
export let profile = null;   // public.profiles qatori

const listeners = new Set();
export const onChange = fn => listeners.add(fn);
const emit = () => listeners.forEach(fn => fn());

// ---------- Xatolarni o'zbekchaga o'girish ----------
export function humanError(e) {
  const m = String(e?.message || e || "");
  if (/Invalid login credentials/i.test(m)) return "Login yoki parol noto'g'ri.";
  if (/already registered|already exists|duplicate key.*username/i.test(m)) return "Bu login band. Boshqasini tanlang.";
  if (/Password should be at least/i.test(m)) return "Parol kamida 6 belgidan iborat bo'lsin.";
  if (/Email not confirmed/i.test(m)) return "Hisob hali tasdiqlanmagan. Administratorga murojaat qiling.";
  if (/class_not_found/.test(m)) return "Bunday kodli sinf topilmadi.";
  if (/teacher_only|forbidden/.test(m)) return "Bu amal faqat o'qituvchi uchun.";
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return "Internet yo'q. Keyinroq urinib ko'ring.";
  if (/rate limit/i.test(m)) return "Juda ko'p urinish. Bir daqiqadan keyin qayta urinib ko'ring.";
  return "Xatolik: " + m;
}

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

async function setUser(u) {
  user = u;
  profile = null;
  if (u) {
    const { data } = await sb.from("profiles").select("*").eq("id", u.id).maybeSingle();
    profile = data || { id: u.id, username: u.user_metadata?.username, full_name: u.user_metadata?.full_name, role: "student" };
    await flush();
    await pullProgress();
  }
  emit();
}

export async function signUp(username, fullName, password) {
  const { error } = await sb.auth.signUp({
    email: toEmail(username), password,
    options: { data: { username: username.trim().toLowerCase(), full_name: fullName.trim() } },
  });
  if (error) throw error;
  // Email tasdiqlash o'chirilgan bo'lsa, sessiya darhol ochiladi
  const { data } = await sb.auth.getSession();
  if (!data.session) await signIn(username, password);
}

export async function signIn(username, password) {
  const { error } = await sb.auth.signInWithPassword({ email: toEmail(username), password });
  if (error) throw error;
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

// ---------- Darslar ----------
const fromRow = (l, qs) => ({
  id: l.id, sub: l.subject, n: l.num, p: l.foundation, t: l.title, g: l.gist,
  big: l.big_formula ? [l.big_formula, l.big_note || ""] : null, sim: l.sim, pre: l.prereqs || [],
  s: l.steps, life: l.life,
  qs: qs.filter(q => q.lesson_id === l.id).sort((a, b) => a.num - b.num)
        .map(q => ({ id: q.id, q: q.prompt, o: q.options, a: q.answer, e: q.explain })),
});

export function cachedLessons() {
  const c = store.get().lessons;
  return Array.isArray(c) && c.length ? c : LESSONS;
}

export async function fetchLessons() {
  if (!sb) return LESSONS;
  const [l, q] = await Promise.all([
    sb.from("lessons").select("*").order("subject").order("num"),
    sb.from("questions").select("*"),
  ]);
  if (l.error || q.error || !l.data?.length) return cachedLessons();
  const list = l.data.map(r => fromRow(r, q.data));
  store.set({ lessons: list });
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
export async function submitQuiz(lessonId, answers, score, total) {
  saveLocal(lessonId, score, total);
  if (sb) {
    // Mehmon ham navbatga yoziladi: keyin hisob ochsa, natijalari serverga o'tadi
    const q = store.get().pending;
    q.push({ lessonId, answers, at: Date.now() });
    if (q.length > 200) q.splice(0, q.length - 200);
    store.save();
  }
  emit();
  if (user) await flush();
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
      if (error && /Failed to fetch|NetworkError|Load failed|fetch/i.test(error.message)) break;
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
  const { data, error } = await sb.from("classes").select("*").order("created_at");
  if (error) throw error;
  return data;
}
export async function createClass(name) {
  const { data, error } = await sb.rpc("create_class", { p_name: name });
  if (error) throw error;
  return data;
}
export async function joinClass(code) {
  const { data, error } = await sb.rpc("join_class", { p_code: code });
  if (error) throw error;
  return data;
}
export async function leaveClass(classId) {
  const { error } = await sb.from("class_members").delete().eq("class_id", classId).eq("user_id", user.id);
  if (error) throw error;
}
export async function classReport(classId) {
  const { data, error } = await sb.rpc("class_report", { p_class: classId });
  if (error) throw error;
  return data;
}
