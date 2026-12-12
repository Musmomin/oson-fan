import * as api from "./api.js";
import { store } from "./store.js";
import { mount } from "./sims.js";

const $ = id => document.getElementById(id);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const NAME = { fz: "Fizika", km: "Kimyo" };
const SLUG = { fz: "fizika", km: "kimyo" };
const hashOf = l => `#${SLUG[l.sub]}-${l.n}`;
// Brauzerlar o'zbekcha oy nomlarini bilmaydi ("M12"), shuning uchun o'zimiz yozamiz
const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const uzDate = iso => { const d = new Date(iso); return `${d.getDate()}-${MONTHS[d.getMonth()]}`; };

let lessons = api.cachedLessons();
let sub = "fz";
let cleanup = () => {};
let quiz = null; // { lessonId, i, answers: [], picked: null }

const byId = id => lessons.find(l => l.id === id);
const ofSub = s => lessons.filter(l => l.sub === s).sort((a, b) => a.n - b.n);
const prog = id => store.get().progress[id];

// ---------- Mavzu (yorug' / tungi) ----------
const THEMES = ["auto", "light", "dark"];
const THEME_LABEL = { auto: "Mavzu: tizim bo'yicha", light: "Mavzu: yorug'", dark: "Mavzu: tungi" };
const THEME_ICON = {
  auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
  light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
};
function applyTheme() {
  const t = store.get().theme;
  if (t === "auto") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = t;
  $("theme").innerHTML = THEME_ICON[t];
  $("theme").setAttribute("aria-label", THEME_LABEL[t]);
  $("theme").title = THEME_LABEL[t];
  const dark = t === "dark" || (t === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#0f1217" : (sub === "km" ? "#c1121f" : "#0b4f8a");
}
$("theme").onclick = () => {
  const t = store.get().theme;
  store.set({ theme: THEMES[(THEMES.indexOf(t) + 1) % 3] });
  applyTheme();
  toast(THEME_LABEL[store.get().theme]);
};
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applyTheme);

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
function setSub(s) {
  sub = s;
  document.body.className = s;
  $("s-fz").setAttribute("aria-pressed", s === "fz");
  $("s-km").setAttribute("aria-pressed", s === "km");
  applyTheme();
}
$("s-fz").onclick = () => { location.hash = hashOf(byId(store.get().last.fz) || ofSub("fz")[0]); };
$("s-km").onclick = () => { location.hash = hashOf(byId(store.get().last.km) || ofSub("km")[0]); };

function header() {
  const list = ofSub(sub), n = list.filter(l => prog(l.id)?.done).length;
  $("cnt").textContent = `${n} / ${list.length}`;
  $("bar").style.width = (list.length ? n / list.length * 100 : 0) + "%";
  const p = api.pendingCount();
  $("sync").textContent = !api.hasServer ? "" : !api.user ? "Mehmon" : p ? `${p} ta natija kutmoqda` : "Saqlangan";
  $("me").setAttribute("aria-label", api.user ? `Profil: ${api.profile?.full_name || ""}` : "Kirish va profil");
}

// ---------- Yon panel: yo'l xaritasi ----------
function side(current) {
  const list = ofSub(sub);
  const li = l => `<li class="${prog(l.id)?.done ? "done" : ""}"><a href="${hashOf(l)}" ${l.id === current ? 'aria-current="page"' : ""}>
    <span class="dot">${prog(l.id)?.done ? "✓" : l.n}</span>${esc(l.t)}</a></li>`;
  $("side").innerHTML = `<h3>Poydevor: noldan boshlash</h3><ol class="path">${list.filter(l => l.p).map(li).join("")}</ol>
    <h3>11-sinf mavzulari</h3><ol class="path">${list.filter(l => !l.p).map(li).join("")}</ol>`;
  $("side").hidden = false;
  $("side").querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest", inline: "center" });
}

// ---------- Dars ----------
function lessonView(l) {
  setSub(l.sub);
  store.get().last[l.sub] = l.id; store.save();
  side(l.id);
  const list = ofSub(l.sub), k = list.indexOf(l);
  const pre = (l.pre || []).map(byId).filter(Boolean);
  $("main").innerHTML = `
    <p class="kick">${NAME[l.sub]} · ${l.p ? "Poydevor" : "11-sinf"} · ${l.n}-dars</p>
    <h1>${esc(l.t)}</h1>
    <p class="gist">${esc(l.g)}</p>
    ${pre.length ? `<div class="chips">Avval bilish kerak:${pre.map(x => `<a class="chip ${prog(x.id)?.done ? "ok" : ""}" href="${hashOf(x)}">${prog(x.id)?.done ? "✓ " : ""}${esc(x.t)}</a>`).join("")}</div>` : ""}
    <div class="stage">
      <div class="fig" id="fig">${l.sim ? "" : l.big ? `<div class="big"><div class="f">${esc(l.big[0])}</div><p>${esc(l.big[1])}</p></div>` : ""}</div>
      <div><ol class="steps">${l.s.map((t, j) => `<li><span>${j + 1}</span><p>${esc(t)}</p></li>`).join("")}</ol>
        <div class="life"><b>Hayotda</b>${esc(l.life)}</div></div>
    </div>
    <section class="quiz" id="quiz" aria-live="polite"></section>
    <div class="nav">${k > 0 ? `<a class="btn" href="${hashOf(list[k - 1])}">Oldingi dars</a>` : ""}
      ${k < list.length - 1 ? `<a class="btn go" href="${hashOf(list[k + 1])}">Keyingi dars</a>` : ""}</div>`;
  if (l.sim) cleanup = mount(l.sim, $("fig"));
  quiz = { lessonId: l.id, i: 0, answers: [], picked: null };
  drawQuiz();
}

function drawQuiz() {
  const l = byId(quiz.lessonId), qs = l.qs, el = $("quiz");
  if (!qs.length) { el.innerHTML = ""; return; }
  const bar = qs.map((q, j) => `<i class="${j < quiz.answers.length ? (quiz.answers[j] === q.a ? "y" : "n") : j === quiz.i ? "cur" : ""}"></i>`).join("");

  if (quiz.i >= qs.length) {
    const score = quiz.answers.filter((a, j) => a === qs[j].a).length, pass = Math.ceil(qs.length * 2 / 3);
    const ok = score >= pass, list = ofSub(l.sub), next = list[list.indexOf(l) + 1];
    el.innerHTML = `<div class="qhead"><h2>Natija</h2></div><div class="qbar">${bar}</div>
      <div class="result"><div class="score">${score} / ${qs.length}</div>
        <p style="margin:0">${ok ? "Dars o'tildi. Keyingisiga o'tishingiz mumkin." : `O'tish uchun kamida ${pass} ta to'g'ri javob kerak. Yuqoridagi qadamlarni yana bir bor o'qib chiqing.`}</p>
        <div class="nav"><button class="btn line" id="retry" type="button">Qayta topshirish</button>
        ${ok && next ? `<a class="btn go" href="${hashOf(next)}">Keyingi dars: ${esc(next.t)}</a>` : ""}</div></div>`;
    $("retry").onclick = () => { quiz = { lessonId: l.id, i: 0, answers: [], picked: null }; drawQuiz(); };
    return;
  }

  const q = qs[quiz.i], picked = quiz.picked;
  el.innerHTML = `<div class="qhead"><h2>O'zingizni tekshiring</h2><span class="muted">${quiz.i + 1}-savol, jami ${qs.length}</span></div>
    <div class="qbar">${bar}</div>
    <p class="qtext">${esc(q.q)}</p>
    <div class="opts">${q.o.map((o, j) => `<button class="opt ${picked == null ? "" : j === q.a ? "y" : j === picked ? "n" : ""}" data-o="${j}" type="button" ${picked != null ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
    <p class="fb">${picked == null ? "" : `<strong>${picked === q.a ? "To'g'ri!" : "Hali emas."}</strong> ${esc(q.e)}`}</p>
    ${picked != null ? `<div class="nav"><button class="btn go" id="qnext" type="button">${quiz.i + 1 < qs.length ? "Keyingi savol" : "Natijani ko'rish"}</button></div>` : ""}`;
  el.querySelectorAll(".opt").forEach(b => b.onclick = () => { quiz.picked = +b.dataset.o; drawQuiz(); $("qnext")?.focus({ preventScroll: true }); });
  $("qnext")?.addEventListener("click", async () => {
    quiz.answers.push(quiz.picked); quiz.picked = null; quiz.i++;
    if (quiz.i >= qs.length) {
      const score = quiz.answers.filter((a, j) => a === qs[j].a).length;
      drawQuiz();
      await api.submitQuiz(l.id, quiz.answers, score, qs.length);
      side(l.id); header();
    } else drawQuiz();
  });
}

// ---------- Kirish ----------
function authView(mode = "in") {
  side(null); $("side").hidden = true;
  if (!api.hasServer) { location.hash = "#profil"; return; }
  if (api.user) { location.hash = "#profil"; return; }
  $("main").innerHTML = `<div class="page" style="max-width:480px;padding-top:8px">
    <h1>${mode === "in" ? "Kirish" : "Hisob ochish"}</h1>
    <p class="muted">Hisob bo'lsa, natijalaringiz serverda saqlanadi va istalgan qurilmada ochiladi.</p>
    <div class="tabs" role="tablist">
      <button role="tab" id="t-in" aria-selected="${mode === "in"}" type="button">Kirish</button>
      <button role="tab" id="t-up" aria-selected="${mode === "up"}" type="button">Ro'yxatdan o'tish</button></div>
    <form id="auth" novalidate>
      <label class="field"><span>Login</span><input id="f-user" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required>
        <small>Kichik lotin harflar, raqam yoki _ (3–20 belgi). Masalan: ali_11b</small></label>
      ${mode === "up" ? `<label class="field"><span>Ism va familiya</span><input id="f-name" name="name" autocomplete="name" required></label>` : ""}
      <label class="field"><span>Parol</span><input id="f-pass" type="password" name="password" autocomplete="${mode === "in" ? "current-password" : "new-password"}" minlength="6" required></label>
      <button class="btn go" type="submit" id="f-go" style="width:100%">${mode === "in" ? "Kirish" : "Hisob ochish"}</button>
      <p class="err" id="f-err" role="alert"></p>
    </form>
    <a class="btn link" href="${hashOf(byId(store.get().last[sub]) || ofSub(sub)[0])}">Mehmon sifatida davom etish</a></div>`;
  $("t-in").onclick = () => authView("in");
  $("t-up").onclick = () => authView("up");
  $("auth").onsubmit = async e => {
    e.preventDefault();
    const u = $("f-user").value.trim().toLowerCase(), p = $("f-pass").value, n = $("f-name")?.value.trim();
    const err = $("f-err");
    if (!api.validUsername(u)) return err.textContent = "Login: 3–20 ta kichik lotin harf, raqam yoki _.";
    if (p.length < 6) return err.textContent = "Parol kamida 6 belgidan iborat bo'lsin.";
    if (mode === "up" && (!n || n.length < 2)) return err.textContent = "Ism va familiyangizni yozing.";
    err.textContent = ""; $("f-go").disabled = true; $("f-go").textContent = "Kutilmoqda…";
    try {
      if (mode === "up") await api.signUp(u, n, p); else await api.signIn(u, p);
      toast(mode === "up" ? "Hisob ochildi" : "Xush kelibsiz");
      location.hash = hashOf(byId(store.get().last[sub]) || ofSub(sub)[0]);
    } catch (x) {
      err.textContent = api.humanError(x);
      $("f-go").disabled = false; $("f-go").textContent = mode === "in" ? "Kirish" : "Hisob ochish";
    }
  };
}

// ---------- Profil va sinflar ----------
async function profileView() {
  side(null); $("side").hidden = true;
  const all = lessons, done = s => all.filter(l => l.sub === s && prog(l.id)?.done).length, tot = s => all.filter(l => l.sub === s).length;
  const scored = all.map(l => prog(l.id)).filter(Boolean);
  const avg = scored.length ? Math.round(scored.reduce((a, p) => a + p.best / p.total, 0) / scored.length * 100) : 0;
  const stat = s => `<div class="stat"><b>${done(s)} / ${tot(s)}</b><span>${NAME[s]}: o'tilgan darslar</span>
    <div class="meter"><span style="width:${tot(s) ? done(s) / tot(s) * 100 : 0}%;background:var(--${s})"></span></div></div>`;
  const P = api.profile;

  $("main").innerHTML = `<div class="page" style="padding-top:8px">
    <h1>${P ? esc(P.full_name) : "Mening natijalarim"}</h1>
    <p class="muted">${P ? `@${esc(P.username)} · ${P.role === "teacher" ? "O'qituvchi" : "O'quvchi"}` : api.hasServer ? "Siz mehmon sifatida o'qiyapsiz. Natijalar faqat shu qurilmada." : "Server ulanmagan: natijalar shu qurilmada saqlanadi."}</p>
    <div class="card"><div class="stats">${stat("fz")}${stat("km")}
      <div class="stat"><b>${avg}%</b><span>O'rtacha natija</span></div></div></div>
    ${!P && api.hasServer ? `<div class="card"><h2>Natijalaringiz yo'qolmasin</h2><p>Hisob oching: shu qurilmadagi natijalar ham serverga o'tadi.</p><a class="btn go" href="#kirish">Kirish yoki hisob ochish</a></div>` : ""}
    ${P ? `<div class="card" id="cls"><h2>Sinflar</h2><p class="muted">Yuklanmoqda…</p></div>
      <div class="card"><h2>Hisob</h2>
        <form id="rn" class="row"><label class="field"><span>Ism va familiya</span><input id="rn-name" value="${esc(P.full_name)}" autocomplete="name"></label>
        <button class="btn" type="submit">Saqlash</button></form>
        <div class="nav"><button class="btn line" id="out" type="button">Chiqish</button></div></div>` : ""}
  </div>`;

  if (!P) return;
  $("out").onclick = async () => { await api.signOut(); toast("Hisobdan chiqdingiz"); location.hash = "#kirish"; };
  $("rn").onsubmit = async e => {
    e.preventDefault();
    const v = $("rn-name").value.trim();
    if (v.length < 2) return toast("Ism juda qisqa");
    try { await api.rename(v); toast("Saqlandi"); profileView(); } catch (x) { toast(api.humanError(x)); }
  };
  drawClasses();
}

async function drawClasses(openId) {
  const box = $("cls"); if (!box) return;
  const teacher = api.profile.role === "teacher";
  let list = [];
  try { list = await api.myClasses(); } catch (x) { box.innerHTML = `<h2>Sinflar</h2><p class="err">${esc(api.humanError(x))}</p>`; return; }
  const mine = list.filter(c => c.teacher_id === api.user.id), joined = list.filter(c => c.teacher_id !== api.user.id);

  box.innerHTML = `<h2>Sinflar</h2>
    ${teacher ? `<form id="cc" class="row"><label class="field"><span>Yangi sinf nomi</span><input id="cc-name" placeholder="11-B sinf"></label><button class="btn go" type="submit">Sinf ochish</button></form>
      ${mine.length ? mine.map(c => `<div style="margin-top:18px"><div class="row" style="align-items:center;justify-content:space-between">
        <div><b>${esc(c.name)}</b><div class="muted">Kod: <span class="code">${esc(c.code)}</span></div></div>
        <button class="btn line" data-rep="${esc(c.id)}" type="button">${openId === c.id ? "Yangilash" : "Natijalarni ko'rish"}</button></div>
        <div id="rep-${esc(c.id)}"></div></div>`).join("") : `<p class="muted">Hali sinf yo'q. Sinf oching va kodini o'quvchilarga bering.</p>`}`
    : `<form id="jc" class="row"><label class="field"><span>O'qituvchi bergan kod</span><input id="jc-code" autocapitalize="characters" autocomplete="off" maxlength="6" placeholder="AB12CD"></label><button class="btn go" type="submit">Qo'shilish</button></form>
      ${joined.length ? `<ul>${joined.map(c => `<li>${esc(c.name)} <button class="btn link" data-leave="${esc(c.id)}" type="button">chiqish</button></li>`).join("")}</ul>` : `<p class="muted">Siz hali sinfga qo'shilmagansiz.</p>`}`}`;

  $("cc")?.addEventListener("submit", async e => {
    e.preventDefault();
    const n = $("cc-name").value.trim(); if (n.length < 2) return toast("Sinf nomini yozing");
    try { const c = await api.createClass(n); toast(`Sinf ochildi. Kod: ${c.code}`); drawClasses(); } catch (x) { toast(api.humanError(x)); }
  });
  $("jc")?.addEventListener("submit", async e => {
    e.preventDefault();
    const code = $("jc-code").value.trim(); if (code.length < 4) return toast("Kodni to'liq yozing");
    try { const c = await api.joinClass(code); toast(`${c.name} sinfiga qo'shildingiz`); drawClasses(); } catch (x) { toast(api.humanError(x)); }
  });
  box.querySelectorAll("[data-leave]").forEach(b => b.onclick = async () => {
    try { await api.leaveClass(b.dataset.leave); toast("Sinfdan chiqdingiz"); drawClasses(); } catch (x) { toast(api.humanError(x)); }
  });
  box.querySelectorAll("[data-rep]").forEach(b => b.onclick = () => report(b.dataset.rep));
  if (openId) report(openId);
}

async function report(id) {
  const el = $("rep-" + id); if (!el) return;
  el.innerHTML = `<p class="muted">Yuklanmoqda…</p>`;
  try {
    const rows = await api.classReport(id);
    const nFz = ofSub("fz").length, nKm = ofSub("km").length;
    el.innerHTML = rows.length ? `<div class="scroll"><table class="stack"><thead><tr><th>O'quvchi</th><th>Fizika</th><th>Kimyo</th><th>O'rtacha</th><th>Qiynalayotgan dars</th><th>Oxirgi faollik</th></tr></thead><tbody>
      ${rows.map(r => `<tr><td data-l="O'quvchi">${esc(r.full_name)}<div class="muted">@${esc(r.username)}</div></td>
        <td data-l="Fizika">${esc(r.fz_done)} / ${nFz}</td><td data-l="Kimyo">${esc(r.km_done)} / ${nKm}</td>
        <td data-l="O'rtacha">${r.avg_score == null ? "—" : esc(r.avg_score) + "%"}</td><td data-l="Qiynalayotgan">${esc(r.weak_lesson || "—")}</td>
        <td data-l="Oxirgi faollik">${r.last_active ? esc(uzDate(r.last_active)) : "—"}</td></tr>`).join("")}
      </tbody></table></div>` : `<p class="muted">Bu sinfga hali hech kim qo'shilmagan.</p>`;
  } catch (x) { el.innerHTML = `<p class="err">${esc(api.humanError(x))}</p>`; }
}

// ---------- Yo'naltirish ----------
function route() {
  cleanup(); cleanup = () => {};
  const h = location.hash.slice(1);
  const m = h.match(/^(fizika|kimyo)-(\d+)$/);
  window.scrollTo(0, 0);
  if (m) {
    const s = m[1] === "fizika" ? "fz" : "km", l = ofSub(s).find(x => x.n === +m[2]);
    if (l) { lessonView(l); header(); return; }
  }
  if (h === "kirish") { authView(); header(); return; }
  if (h === "profil") { profileView(); header(); return; }
  location.replace(hashOf(byId(store.get().last[sub]) || ofSub(sub)[0]));
}
addEventListener("hashchange", route);

// ---------- iPhone: bosh ekranga qo'shish maslahati ----------
function iosHint() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  if (!ios || standalone || store.get().iosHint) return;
  $("ios").hidden = false;
  $("ios-x").onclick = () => { $("ios").hidden = true; store.set({ iosHint: true }); };
}

// ---------- Ishga tushirish ----------
applyTheme();
route();
iosHint();
api.onChange(() => {
  header();
  // Kirish/chiqishdan keyin joriy sahifani qayta chizamiz (dars ichidagi test holati saqlanadi)
  const h = location.hash.slice(1);
  if (h === "profil" || h === "kirish") route();
  else if (quiz) side(quiz.lessonId);
});
(async () => {
  try { await api.init(); } catch {}
  try {
    const fresh = await api.fetchLessons();
    if (fresh !== lessons) { lessons = fresh; if (!quiz || quiz.i === 0 && quiz.picked == null) route(); else header(); }
  } catch {}
  header();
})();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
