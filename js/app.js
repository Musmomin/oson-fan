import * as api from "./api.js";
import { store } from "./store.js";
import { mount } from "./sims.js";
import { t, getLang, setLang, fmtDate } from "./i18n.js";

const $ = id => document.getElementById(id);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- Fanlar ----------
const SUBS = ["fz", "km", "mt", "it", "hi", "en"];
const SLUG = { fz: "fizika", km: "himiya", mt: "matematika", it: "informatika", hi: "tarix", en: "ingliz" };
const OLD_SLUG = { kimyo: "km" }; // eski manzil, saqlangan havolalar uchun
const subOfSlug = s => SUBS.find(k => SLUG[k] === s) || OLD_SLUG[s];
const NAME = s => t(`subj.${s}`);
const hashOf = l => `#${SLUG[l.sub]}-${l.n}`;

let raw = api.cachedLessons(); // ikki tilli darslar
let lessons = [];              // joriy tildagi ko'rinish
let sub = "fz";
let cleanup = () => {};
let quiz = null; // { lessonId, i, answers: [], picked: null, status }

// Joriy til bo'yicha matn: o'zbekcha bo'lmasa, ruschasi qoladi
function localize() {
  const uz = getLang() === "uz";
  lessons = raw.map(l => {
    const u = uz && l.uz;
    if (!u) return l;
    return { ...l, t: u.t || l.t, g: u.g || l.g, big: u.big !== undefined ? u.big : l.big,
      s: u.s?.length ? u.s : l.s, life: u.life || l.life,
      qs: l.qs.map((q, i) => {
        const x = u.qs?.[i] || {};
        return { ...q, q: x.q || q.q, o: x.o?.length === q.o.length ? x.o : q.o, e: x.e || q.e };
      }) };
  });
}
localize();

const byId = id => lessons.find(l => l.id === id);
const ofSub = s => lessons.filter(l => l.sub === s).sort((a, b) => a.n - b.n);
const prog = id => store.get().progress[id];
const firstOf = s => { const l = byId(store.get().last?.[s]); return l && l.sub === s ? l : ofSub(s)[0]; };
const isTeacher = () => api.profile?.role === "teacher";

// ---------- Mavzu (yorug' / tungi) ----------
const THEMES = ["auto", "light", "dark"];
const THEME_ICON = {
  auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
  light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
};
function applyTheme() {
  const th = store.get().theme;
  if (th === "auto") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = th;
  $("theme").innerHTML = THEME_ICON[th];
  $("theme").setAttribute("aria-label", t(`theme.${th}`));
  $("theme").title = t(`theme.${th}`);
  const dark = th === "dark" || (th === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#0e1015" : "#ffffff";
}
$("theme").onclick = () => {
  const th = store.get().theme;
  store.set({ theme: THEMES[(THEMES.indexOf(th) + 1) % 3] });
  applyTheme();
  toast(t(`theme.${store.get().theme}`));
};
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applyTheme);

// ---------- Til ----------
function applyStatic() {
  const L = getLang();
  $("l-uz").setAttribute("aria-pressed", L === "uz");
  $("l-ru").setAttribute("aria-pressed", L === "ru");
  $("lang").setAttribute("aria-label", t("langAria"));
  $("prog").title = t("progTitle");
  $("ios-t").innerHTML = t("iosHint");
  $("ios-x").textContent = t("iosOk");
  $("teach").setAttribute("aria-label", t("teachAria"));
  $("teach").title = t("teachAria");
  applyTheme();
  drawSubjects();
}
function switchLang(l) {
  if (l === getLang()) return;
  setLang(l);
  localize();
  applyStatic();
  route(true); // test holatini saqlab qayta chizamiz
}
$("l-uz").onclick = () => switchLang("uz");
$("l-ru").onclick = () => switchLang("ru");

// ---------- Xabar ----------
let toastT;
function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.append(el); }
  el.textContent = msg;
  clearTimeout(toastT);
  toastT = setTimeout(() => el.remove(), 2600);
}

// ---------- Yuqori panel ----------
function drawSubjects() {
  const box = $("subjects");
  box.setAttribute("aria-label", t("subjAria"));
  box.innerHTML = SUBS.map(s => `<button type="button" data-s="${s}" class="s-${s}" aria-pressed="${s === sub}"><i aria-hidden="true"></i>${esc(NAME(s))}</button>`).join("");
  box.querySelectorAll("button").forEach(b => b.onclick = () => { const l = firstOf(b.dataset.s); if (l) location.hash = hashOf(l); });
}
function setSub(s) {
  sub = s;
  document.body.className = s;
  $("subjects").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.s === s));
  $("subjects").querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function header() {
  const list = ofSub(sub), n = list.filter(l => prog(l.id)?.done).length;
  $("cnt").textContent = `${n} / ${list.length}`;
  $("bar").style.width = (list.length ? n / list.length * 100 : 0) + "%";
  const p = api.pendingCount();
  $("sync").textContent = !api.hasServer ? "" : !api.user ? t("syncGuest") : p ? t("syncPending", p) : t("syncSaved");
  $("me").setAttribute("aria-label", api.user ? t("meAria", api.profile?.full_name || "") : t("meLogin"));
  $("teach").hidden = !isTeacher();
  const nb = isTeacher() ? newCount : 0;
  $("badge").hidden = !nb;
  $("badge").textContent = nb > 99 ? "99+" : nb;
}

// ---------- Yon panel: darslar xaritasi ----------
function side(current) {
  const list = ofSub(sub);
  const li = l => `<li class="${prog(l.id)?.done ? "done" : ""}"><a href="${hashOf(l)}" ${l.id === current ? 'aria-current="page"' : ""}>
    <span class="dot">${prog(l.id)?.done ? "✓" : l.n}</span>${esc(l.t)}</a></li>`;
  const base = list.filter(l => l.p), grade = list.filter(l => !l.p);
  $("side").innerHTML = `${base.length ? `<h3>${t("sideBasics")}</h3><ol class="path">${base.map(li).join("")}</ol>` : ""}
    ${grade.length ? `<h3>${t("sideGrade")}</h3><ol class="path">${grade.map(li).join("")}</ol>` : ""}`;
  $("side").hidden = false;
  $("side").querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest", inline: "center" });
}
const noSide = () => { $("side").hidden = true; $("side").innerHTML = ""; };

// ---------- Dars ----------
function lessonView(l, keep) {
  setSub(l.sub);
  store.get().last[l.sub] = l.id; store.save();
  side(l.id);
  const list = ofSub(l.sub), k = list.indexOf(l);
  const pre = (l.pre || []).map(byId).filter(Boolean);
  $("main").innerHTML = `
    <p class="kick">${esc(NAME(l.sub))} · ${l.p ? t("kickBasics") : t("kickGrade")} · ${t("kickLesson", l.n)}</p>
    <h1>${esc(l.t)}</h1>
    <p class="gist">${esc(l.g)}</p>
    ${pre.length ? `<div class="chips">${t("pre")}${pre.map(x => `<a class="chip ${prog(x.id)?.done ? "ok" : ""}" href="${hashOf(x)}">${prog(x.id)?.done ? "✓ " : ""}${esc(x.t)}</a>`).join("")}</div>` : ""}
    <div class="stage">
      <div class="fig" id="fig">${l.sim ? "" : l.big ? `<div class="big"><div class="f">${esc(l.big[0])}</div><p>${esc(l.big[1])}</p></div>` : ""}</div>
      <div><ol class="steps">${l.s.map((s, j) => `<li><span>${j + 1}</span><p>${esc(s)}</p></li>`).join("")}</ol>
        <div class="life"><b>${t("life")}</b>${esc(l.life)}</div></div>
    </div>
    <section class="quiz" id="quiz" aria-live="polite"></section>
    <div class="nav">${k > 0 ? `<a class="btn" href="${hashOf(list[k - 1])}">${t("prev")}</a>` : ""}
      ${k < list.length - 1 ? `<a class="btn go" href="${hashOf(list[k + 1])}">${t("next")}</a>` : ""}</div>`;
  if (l.sim) cleanup = mount(l.sim, $("fig"));
  if (!(keep && quiz?.lessonId === l.id)) quiz = { lessonId: l.id, i: 0, answers: [], picked: null, status: null };
  drawQuiz();
}

function statusLine(st) {
  if (!api.hasServer || !st) return "";
  if (st === "sending") return esc(t("stSending"));
  if (st === "queued") return esc(t("stQueued"));
  if (st === "local" || !api.user) return `${esc(t("stGuest"))} <a href="#kirish">${esc(t("keepBtn"))}</a>`;
  if (isTeacher()) return esc(t("syncSaved"));
  return api.inClass ? esc(t("stTeacher")) : `${esc(t("stServer"))} <a href="#profil">${esc(t("classes"))}</a>`;
}

function drawQuiz() {
  const l = byId(quiz.lessonId), qs = l.qs, el = $("quiz");
  if (!el) return;
  if (!qs.length) { el.innerHTML = ""; return; }
  const bar = qs.map((q, j) => `<i class="${j < quiz.answers.length ? (quiz.answers[j] === q.a ? "y" : "n") : j === quiz.i ? "cur" : ""}"></i>`).join("");

  if (quiz.i >= qs.length) {
    const score = quiz.answers.filter((a, j) => a === qs[j].a).length, pass = Math.ceil(qs.length * 2 / 3);
    const ok = score >= pass, list = ofSub(l.sub), next = list[list.indexOf(l) + 1];
    el.innerHTML = `<div class="qhead"><h2>${t("result")}</h2></div><div class="qbar">${bar}</div>
      <div class="result"><div class="score">${score} / ${qs.length}</div>
        <p style="margin:0">${ok ? t("passed") : t("failed", pass)}</p>
        <p class="st">${statusLine(quiz.status)}</p>
        <div class="nav"><button class="btn line" id="retry" type="button">${t("retry")}</button>
        ${ok && next ? `<a class="btn go" href="${hashOf(next)}">${esc(t("nextLesson", next.t))}</a>` : ""}</div></div>`;
    $("retry").onclick = () => { quiz = { lessonId: l.id, i: 0, answers: [], picked: null, status: null }; drawQuiz(); };
    return;
  }

  const q = qs[quiz.i], picked = quiz.picked;
  el.innerHTML = `<div class="qhead"><h2>${t("check")}</h2><span class="muted">${t("qOf", quiz.i + 1, qs.length)}</span></div>
    <div class="qbar">${bar}</div>
    <p class="qtext">${esc(q.q)}</p>
    <div class="opts">${q.o.map((o, j) => `<button class="opt ${picked == null ? "" : j === q.a ? "y" : j === picked ? "n" : ""}" data-o="${j}" type="button" ${picked != null ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
    <p class="fb">${picked == null ? "" : `<strong>${picked === q.a ? t("right") : t("wrong")}</strong> ${esc(q.e)}`}</p>
    ${picked != null ? `<div class="nav"><button class="btn go" id="qnext" type="button">${quiz.i + 1 < qs.length ? t("nextQ") : t("showRes")}</button></div>` : ""}`;
  el.querySelectorAll(".opt").forEach(b => b.onclick = () => { quiz.picked = +b.dataset.o; drawQuiz(); $("qnext")?.focus({ preventScroll: true }); });
  $("qnext")?.addEventListener("click", async () => {
    quiz.answers.push(quiz.picked); quiz.picked = null; quiz.i++;
    if (quiz.i < qs.length) { drawQuiz(); return; }
    const mine = quiz;
    const score = mine.answers.filter((a, j) => a === qs[j].a).length;
    mine.status = api.user ? "sending" : null;
    drawQuiz();
    const st = await api.submitQuiz(l.id, mine.answers, score, qs.length);
    mine.status = st;
    if (quiz === mine) drawQuiz();
    if (byId(mine.lessonId)?.sub === sub && $("side").innerHTML) side(mine.lessonId);
    header();
  });
}

// ---------- Kirish va ro'yxatdan o'tish ----------
let authRole = "student";
function authView(mode = "in") {
  noSide();
  if (!api.hasServer || api.user) { location.hash = "#profil"; return; }
  const roleHint = () => authRole === "teacher" ? t("roleHintT") : t("roleHintS");
  $("main").innerHTML = `<div class="page" style="max-width:480px;padding-top:8px">
    <h1>${mode === "in" ? t("signIn") : t("signUp")}</h1>
    <p class="muted">${t("authLead")}</p>
    <div class="tabs" role="tablist">
      <button role="tab" id="t-in" aria-selected="${mode === "in"}" type="button">${t("signIn")}</button>
      <button role="tab" id="t-up" aria-selected="${mode === "up"}" type="button">${t("signUp")}</button></div>
    <form id="auth" novalidate>
      ${mode === "up" ? `<fieldset class="choice"><legend>${t("iAm")}</legend>
        <label><input type="radio" name="role" value="student" ${authRole === "student" ? "checked" : ""}><span>${t("student")}</span></label>
        <label><input type="radio" name="role" value="teacher" ${authRole === "teacher" ? "checked" : ""}><span>${t("teacher")}</span></label>
        </fieldset><p class="muted hint" id="role-h">${roleHint()}</p>` : ""}
      <label class="field"><span>${t("login")}</span><input id="f-user" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required>
        <small>${t("loginHint")}</small></label>
      ${mode === "up" ? `<label class="field"><span>${t("fullName")}</span><input id="f-name" name="name" autocomplete="name" required></label>` : ""}
      <label class="field"><span>${t("password")}</span><input id="f-pass" type="password" name="password" autocomplete="${mode === "in" ? "current-password" : "new-password"}" minlength="6" required></label>
      <button class="btn go" type="submit" id="f-go" style="width:100%">${mode === "in" ? t("doSignIn") : t("doSignUp")}</button>
      <p class="err" id="f-err" role="alert"></p>
    </form>
    <a class="btn link" href="${hashOf(firstOf(sub))}">${t("asGuest")}</a></div>`;
  $("t-in").onclick = () => authView("in");
  $("t-up").onclick = () => authView("up");
  document.querySelectorAll('input[name="role"]').forEach(r => r.onchange = () => { authRole = r.value; $("role-h").textContent = roleHint(); });
  $("auth").onsubmit = async e => {
    e.preventDefault();
    const u = $("f-user").value.trim().toLowerCase(), p = $("f-pass").value, n = $("f-name")?.value.trim();
    const err = $("f-err");
    if (!api.validUsername(u)) return err.textContent = t("errLogin");
    if (p.length < 6) return err.textContent = t("errPass");
    if (mode === "up" && (!n || n.length < 2)) return err.textContent = t("errName");
    err.textContent = ""; $("f-go").disabled = true; $("f-go").textContent = t("wait");
    try {
      if (mode === "up") await api.signUp(u, n, p, authRole); else await api.signIn(u, p);
      toast(mode === "up" ? t("created") : t("welcome"));
      location.hash = isTeacher() ? "#ustoz" : hashOf(firstOf(sub));
    } catch (x) {
      err.textContent = api.humanError(x);
      $("f-go").disabled = false; $("f-go").textContent = mode === "in" ? t("doSignIn") : t("doSignUp");
    }
  };
}

// ---------- Profil ----------
const doneIn = s => lessons.filter(l => l.sub === s && prog(l.id)?.done).length;
const totalIn = s => lessons.filter(l => l.sub === s).length;
const statCard = (s, done, tot) => `<div class="stat s-${s}"><b>${done} / ${tot}</b><span>${esc(t("doneLessons", NAME(s)))}</span>
  <div class="meter"><span style="width:${tot ? done / tot * 100 : 0}%"></span></div></div>`;

function profileView() {
  noSide();
  const scored = lessons.map(l => prog(l.id)).filter(Boolean);
  const avg = scored.length ? Math.round(scored.reduce((a, p) => a + p.best / p.total, 0) / scored.length * 100) : 0;
  const P = api.profile;

  $("main").innerHTML = `<div class="page" style="padding-top:8px">
    <h1>${P ? esc(P.full_name) : t("myResults")}</h1>
    <p class="muted">${P ? `@${esc(P.username)} · ${P.role === "teacher" ? t("teacher") : t("student")}` : api.hasServer ? t("guestInfo") : t("noServer")}</p>
    ${P?.role === "teacher" ? `<div class="card"><h2>${t("panel")}</h2><p class="muted">${t("panelLead")}</p><a class="btn go" href="#ustoz">${t("openPanel")}</a></div>` : ""}
    <div class="card"><div class="stats">${SUBS.map(s => statCard(s, doneIn(s), totalIn(s))).join("")}
      <div class="stat"><b>${avg}%</b><span>${t("avg")}</span></div></div></div>
    ${!P && api.hasServer ? `<div class="card"><h2>${t("keep")}</h2><p>${t("keepText")}</p><a class="btn go" href="#kirish">${t("keepBtn")}</a></div>` : ""}
    ${P && P.role !== "teacher" ? `<div class="card" id="cls"><h2>${t("classes")}</h2><p class="muted">${t("loading")}</p></div>` : ""}
    ${P ? `<div class="card"><h2>${t("account")}</h2>
        <form id="rn" class="row"><label class="field"><span>${t("fullName")}</span><input id="rn-name" value="${esc(P.full_name)}" autocomplete="name"></label>
        <button class="btn" type="submit">${t("save")}</button></form>
        ${P.role !== "teacher" ? `<details class="more"><summary>${t("beTeacherH")}</summary><p class="muted">${t("beTeacherP")}</p>
          <button class="btn line" id="be-t" type="button">${t("beTeacherBtn")}</button></details>` : ""}
        <div class="nav"><button class="btn line" id="out" type="button">${t("out")}</button></div></div>` : ""}
  </div>`;

  if (!P) return;
  $("out").onclick = async () => { await api.signOut(); toast(t("signedOut")); location.hash = "#kirish"; };
  $("rn").onsubmit = async e => {
    e.preventDefault();
    const v = $("rn-name").value.trim();
    if (v.length < 2) return toast(t("shortName"));
    try { await api.rename(v); toast(t("saved")); profileView(); } catch (x) { toast(api.humanError(x)); }
  };
  $("be-t")?.addEventListener("click", async () => {
    try { await api.becomeTeacher(); toast(t("beTeacherDone")); location.hash = "#ustoz"; } catch (x) { toast(api.humanError(x)); }
  });
  if (P.role !== "teacher") studentClasses();
}

async function studentClasses() {
  const box = $("cls"); if (!box) return;
  let list = [];
  try { list = await api.myClasses(); } catch (x) { box.innerHTML = `<h2>${t("classes")}</h2><p class="err">${esc(api.humanError(x))}</p>`; return; }
  if (!$("cls")) return;
  const joined = list.filter(c => c.teacher_id !== api.user.id);
  box.innerHTML = `<h2>${t("classes")}</h2><p class="muted">${t("joinHint")}</p>
    <form id="jc" class="row"><label class="field"><span>${t("codeFromTeacher")}</span><input id="jc-code" autocapitalize="characters" autocomplete="off" maxlength="6" placeholder="AB12CD"></label><button class="btn go" type="submit">${t("join")}</button></form>
    ${joined.length ? `<ul class="plain">${joined.map(c => `<li><b>${esc(c.name)}</b> <button class="btn link" data-leave="${esc(c.id)}" type="button">${t("leave")}</button></li>`).join("")}</ul>` : `<p class="muted">${t("noJoined")}</p>`}`;
  $("jc").onsubmit = async e => {
    e.preventDefault();
    const code = $("jc-code").value.trim(); if (code.length < 4) return toast(t("fullCode"));
    try { const c = await api.joinClass(code); toast(t("joined", c.name)); studentClasses(); } catch (x) { toast(api.humanError(x)); }
  };
  box.querySelectorAll("[data-leave]").forEach(b => b.onclick = async () => {
    try { await api.leaveClass(b.dataset.leave); toast(t("left")); studentClasses(); } catch (x) { toast(api.humanError(x)); }
  });
}

// ---------- Ustoz paneli ----------
let newCount = 0;
const seenKey = () => api.user?.id || "";
const getSeen = () => store.get().seen?.[seenKey()] || "";
function markSeen(rows) {
  const top = rows[0]?.created_at;
  if (!top || top <= getSeen()) return;
  store.get().seen = { ...(store.get().seen || {}), [seenKey()]: top };
  store.save();
}
// Header'dagi "yangi natijalar" belgisi: ustoz uchun minutiga bir tekshiriladi
let badgeTimer = 0;
async function pollBadge() {
  if (!isTeacher() || document.hidden) return;
  try {
    const rows = await api.teacherResults({ limit: 100 });
    const seen = getSeen();
    newCount = location.hash.startsWith("#ustoz") ? 0 : rows.filter(r => r.created_at > seen).length;
    header();
  } catch {}
}
function startBadge() {
  clearInterval(badgeTimer);
  newCount = 0;
  if (isTeacher()) { pollBadge(); badgeTimer = setInterval(pollBadge, 60000); }
  header();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) pollBadge(); });

const lessonName = id => byId(id)?.t || id;
const subOf = id => byId(id)?.sub || id.split("-")[0];

// Natijalar lentasi. since — shu vaqtdan keyingilari "yangi" deb belgilanadi
function feedHTML(rows, { since = "", classId = "", student = true } = {}) {
  if (!rows.length) return `<p class="muted">${t("noResults")}</p>`;
  return `<ul class="feed">${rows.map(r => {
    const s = subOf(r.lesson_id), fresh = since && r.created_at > since;
    const who = `#ustoz/oquvchi/${r.user_id}${classId ? "/" + classId : ""}`;
    return `<li class="${fresh ? "fresh" : ""}">
      <span class="sc ${r.passed ? "y" : "n"}" title="${r.passed ? t("passMark") : t("failMark")}">${r.score}/${r.total}</span>
      <div class="fi">${student ? `<a href="${who}"><b>${esc(r.full_name)}</b></a>` : ""}
        <div><span class="tag s-${esc(s)}">${esc(NAME(s))}</span> ${esc(lessonName(r.lesson_id))}</div></div>
      <span class="when">${fresh ? `<b class="new">${t("newBadge")}</b> ` : ""}${esc(fmtDate(r.created_at, true))}</span></li>`;
  }).join("")}</ul>`;
}

// Har 30 soniyada yangilab turadigan blok
function autoRefresh(fn, ms = 30000) {
  const id = setInterval(() => { if (!document.hidden) fn(); }, ms);
  const prev = cleanup;
  cleanup = () => { clearInterval(id); prev(); };
}

function needTeacher() {
  noSide();
  if (!api.hasServer) { location.hash = "#profil"; return false; }
  if (!authKnown) { $("main").innerHTML = `<div class="page"><p class="muted">${t("loading")}</p></div>`; return false; }
  if (!api.user) { location.hash = "#kirish"; return false; }
  if (!isTeacher()) { location.hash = "#profil"; return false; }
  return true;
}

async function teacherHome() {
  if (!needTeacher()) return;
  const since = getSeen();
  newCount = 0; header();
  $("main").innerHTML = `<div class="page wide" style="padding-top:8px">
    <h1>${t("panel")}</h1><p class="muted">${t("panelLead")}</p>
    <div class="card"><div class="qhead"><h2>${t("latest")} <span class="pill" id="newc" hidden></span></h2>
      <button class="btn line sm" id="rf" type="button">${t("refresh")}</button></div>
      <div id="feed"><p class="muted">${t("loading")}</p></div></div>
    <div class="card"><h2>${t("classes")}</h2>
      <form id="cc" class="row"><label class="field"><span>${t("newClass")}</span><input id="cc-name" placeholder="${esc(t("classPh"))}"></label>
        <button class="btn go" type="submit">${t("createClass")}</button></form>
      <div id="clist"><p class="muted">${t("loading")}</p></div></div></div>`;

  const loadFeed = async () => {
    try {
      const rows = await api.teacherResults({ limit: 50 });
      if (!$("feed")) return;
      $("feed").innerHTML = feedHTML(rows, { since });
      const n = rows.filter(r => since && r.created_at > since).length;
      $("newc").hidden = !n; $("newc").textContent = t("newCount", n);
      markSeen(rows);
    } catch (x) { if ($("feed")) $("feed").innerHTML = `<p class="err">${esc(api.humanError(x))}</p>`; }
  };
  const loadClasses = async () => {
    try {
      const list = (await api.myClasses()).filter(c => c.teacher_id === api.user.id);
      if (!$("clist")) return;
      $("clist").innerHTML = list.length ? `<ul class="classes">${list.map(c => `<li>
          <a href="#ustoz/sinf/${esc(c.id)}"><b>${esc(c.name)}</b><span class="muted">${t("studentsN", c.members)}</span></a>
          <span class="code">${esc(c.code)}</span></li>`).join("")}</ul>`
        : `<p class="muted">${t("noTeachClasses")}</p>`;
    } catch (x) { if ($("clist")) $("clist").innerHTML = `<p class="err">${esc(api.humanError(x))}</p>`; }
  };
  $("rf").onclick = loadFeed;
  $("cc").onsubmit = async e => {
    e.preventDefault();
    const n = $("cc-name").value.trim(); if (n.length < 2) return toast(t("enterClassName"));
    try { const c = await api.createClass(n); toast(t("classCreated", c.code)); location.hash = `#ustoz/sinf/${c.id}`; } catch (x) { toast(api.humanError(x)); }
  };
  autoRefresh(loadFeed);
  await Promise.all([loadFeed(), loadClasses()]);
}

async function classView(cid) {
  if (!needTeacher()) return;
  $("main").innerHTML = `<div class="page wide" style="padding-top:8px"><p class="muted">${t("loading")}</p></div>`;
  let c;
  try { c = (await api.myClasses()).find(x => x.id === cid && x.teacher_id === api.user.id); } catch (x) { $("main").innerHTML = `<div class="page"><p class="err">${esc(api.humanError(x))}</p></div>`; return; }
  if (!c) { $("main").innerHTML = `<div class="page"><p>${t("notFound")}</p><a class="btn" href="#ustoz">${t("allClasses")}</a></div>`; return; }
  $("main").innerHTML = `<div class="page wide" style="padding-top:8px">
    <a class="btn link back" href="#ustoz">← ${t("allClasses")}</a>
    <h1>${esc(c.name)}</h1>
    <div class="card codebox"><div><span class="muted">${t("code")}</span><div class="code big">${esc(c.code)}</div>
      <p class="muted" style="margin:6px 0 0">${t("shareCode")}</p></div>
      <button class="btn line" id="cp" type="button">${t("copy")}</button></div>
    <div class="card"><h2>${t("thStudent")}</h2><div id="rep"><p class="muted">${t("loading")}</p></div></div>
    <div class="card"><div class="qhead"><h2>${t("latest")}</h2><button class="btn line sm" id="rf" type="button">${t("refresh")}</button></div>
      <div id="feed"><p class="muted">${t("loading")}</p></div></div></div>`;
  $("cp").onclick = async () => { try { await navigator.clipboard.writeText(c.code); toast(t("copied")); } catch { toast(c.code); } };

  const loadRep = async () => {
    try {
      const rows = await api.classReport(cid);
      if (!$("rep")) return;
      const all = lessons.length;
      $("rep").innerHTML = rows.length ? `<div class="scroll"><table class="stack"><thead><tr><th>${t("thStudent")}</th><th>${t("thDone")}</th><th>${t("thAvg")}</th><th>${t("thTests")}</th><th>${t("thWeak")}</th><th>${t("thActive")}</th></tr></thead><tbody>
        ${rows.map(r => {
          const done = r.done || {}, sum = Object.values(done).reduce((a, b) => a + b, 0);
          const tags = SUBS.filter(s => done[s]).map(s => `<span class="tag s-${s}">${esc(NAME(s))} ${done[s]}</span>`).join(" ");
          return `<tr><td data-l="${t("thStudent")}"><a href="#ustoz/oquvchi/${esc(r.user_id)}/${esc(cid)}"><b>${esc(r.full_name)}</b></a><div class="muted">@${esc(r.username)}</div></td>
          <td data-l="${t("thDone")}">${sum} / ${all}<div class="tags">${tags}</div></td>
          <td data-l="${t("thAvg")}">${r.avg_score == null ? "—" : esc(r.avg_score) + "%"}</td>
          <td data-l="${t("thTests")}">${esc(r.tests ?? 0)}</td>
          <td data-l="${t("thWeak")}">${r.weak_lesson ? esc(lessonName(r.weak_lesson)) : "—"}</td>
          <td data-l="${t("thActive")}">${r.last_active ? esc(fmtDate(r.last_active)) : "—"}</td></tr>`;
        }).join("")}</tbody></table></div>` : `<p class="muted">${t("emptyClass")}</p>`;
    } catch (x) { if ($("rep")) $("rep").innerHTML = `<p class="err">${esc(api.humanError(x))}</p>`; }
  };
  const loadFeed = async () => {
    try {
      const rows = await api.teacherResults({ classId: cid, limit: 50 });
      if ($("feed")) $("feed").innerHTML = feedHTML(rows, { classId: cid });
    } catch (x) { if ($("feed")) $("feed").innerHTML = `<p class="err">${esc(api.humanError(x))}</p>`; }
  };
  $("rf").onclick = () => { loadRep(); loadFeed(); };
  autoRefresh(() => { loadRep(); loadFeed(); });
  await Promise.all([loadRep(), loadFeed()]);
}

async function studentView(uid, cid) {
  if (!needTeacher()) return;
  $("main").innerHTML = `<div class="page wide" style="padding-top:8px"><p class="muted">${t("loading")}</p></div>`;
  let rows, rep;
  try {
    [rows, rep] = await Promise.all([
      api.teacherResults({ studentId: uid, limit: 300 }),
      cid ? api.classReport(cid) : Promise.resolve([]),
    ]);
  } catch (x) { $("main").innerHTML = `<div class="page"><p class="err">${esc(api.humanError(x))}</p></div>`; return; }
  const me = rep.find(r => r.user_id === uid);
  const name = me?.full_name || rows[0]?.full_name || "";
  const login = me?.username || rows[0]?.username || "";
  const done = me?.done || {};

  const detail = r => {
    const l = byId(r.lesson_id);
    if (!l) return "";
    return `<ol class="ans">${l.qs.map((q, i) => {
      const a = r.answers?.[i], ok = a === q.a;
      return `<li class="${ok ? "y" : "n"}"><p>${esc(q.q)}</p>
        <div><span class="muted">${t("chosen")}:</span> <b>${a == null ? "—" : esc(q.o[a])}</b> ${ok ? "✓" : "✗"}</div>
        ${ok ? "" : `<div><span class="muted">${t("correctAns")}:</span> ${esc(q.o[q.a])}</div>`}</li>`;
    }).join("")}</ol>`;
  };

  $("main").innerHTML = `<div class="page wide" style="padding-top:8px">
    <a class="btn link back" href="${cid ? `#ustoz/sinf/${esc(cid)}` : "#ustoz"}">← ${cid ? t("backClass") : t("allClasses")}</a>
    <h1>${esc(name || "—")}</h1>${login ? `<p class="muted">@${esc(login)}</p>` : ""}
    ${me ? `<div class="card"><div class="stats">${SUBS.map(s => statCard(s, done[s] || 0, totalIn(s))).join("")}
      <div class="stat"><b>${me.avg_score == null ? "—" : esc(me.avg_score) + "%"}</b><span>${t("avg")}</span></div></div></div>` : ""}
    <div class="card"><h2>${t("testResults")} (${rows.length})</h2>
      ${rows.length ? `<div class="results">${rows.map(r => {
        const s = subOf(r.lesson_id);
        return `<details><summary><span class="sc ${r.passed ? "y" : "n"}">${r.score}/${r.total}</span>
          <span class="fi"><span class="tag s-${esc(s)}">${esc(NAME(s))}</span> ${esc(lessonName(r.lesson_id))}</span>
          <span class="when">${esc(fmtDate(r.created_at, true))}</span></summary>${detail(r)}</details>`;
      }).join("")}</div>` : `<p class="muted">${t("noResults")}</p>`}</div>
    ${cid && me ? `<div class="nav"><button class="btn line" id="rm" type="button">${t("removeStudent")}</button></div>` : ""}</div>`;
  $("rm")?.addEventListener("click", async () => {
    try { await api.removeStudent(cid, uid); toast(t("removed")); location.hash = `#ustoz/sinf/${cid}`; } catch (x) { toast(api.humanError(x)); }
  });
}

// ---------- Yo'naltirish ----------
let authKnown = !api.hasServer;
function route(keep = false) {
  cleanup(); cleanup = () => {};
  const h = decodeURIComponent(location.hash.slice(1));
  if (!keep) window.scrollTo(0, 0);
  const m = h.match(/^([a-z]+)-(\d+)$/);
  if (m && subOfSlug(m[1])) {
    const l = ofSub(subOfSlug(m[1])).find(x => x.n === +m[2]);
    if (l) { lessonView(l, keep); header(); return; }
  }
  const parts = h.split("/");
  if (parts[0] === "ustoz") {
    if (parts[1] === "sinf" && parts[2]) classView(parts[2]);
    else if (parts[1] === "oquvchi" && parts[2]) studentView(parts[2], parts[3]);
    else teacherHome();
    header(); return;
  }
  if (h === "kirish") { authView(); header(); return; }
  if (h === "profil") { profileView(); header(); return; }
  const l = firstOf(sub);
  if (l) location.replace(hashOf(l));
}
addEventListener("hashchange", () => route());

// ---------- iPhone: "Bosh ekranga qo'shish" maslahati ----------
function iosHint() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  if (!ios || standalone || store.get().iosHint) return;
  $("ios").hidden = false;
  $("ios-x").onclick = () => { $("ios").hidden = true; store.set({ iosHint: true }); };
}

// ---------- Ishga tushirish ----------
applyStatic();
route();
iosHint();
let authSig = null; // kirish/chiqish yoki rol o'zgarganini bilish uchun
api.onChange(() => {
  authKnown = true;
  header();
  const sig = `${api.user?.id || ""}:${api.profile?.role || ""}`;
  if (sig === authSig) { if (quiz && $("side").innerHTML) side(quiz.lessonId); return; }
  authSig = sig;
  startBadge();
  const h = location.hash.slice(1);
  if (h === "profil" || h === "kirish" || h.startsWith("ustoz")) route();
  else if (quiz && $("side").innerHTML) side(quiz.lessonId);
});
(async () => {
  try { await api.init(); } catch {}
  if (!authKnown) {
    authKnown = true;
    if (location.hash.startsWith("#ustoz")) route();
  }
  try {
    const fresh = await api.fetchLessons();
    if (fresh !== raw) {
      raw = fresh; localize(); drawSubjects(); setSub(sub);
      const h = location.hash.slice(1);
      // Ustoz sahifasi yoki boshlangan testni qayta chizmaymiz
      if (!h.startsWith("ustoz") && (!quiz || quiz.i === 0 && quiz.picked == null)) route(true);
    }
  } catch {}
  header();
})();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
