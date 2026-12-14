// Oflayn ishlash: ilova fayllari keshda saqlanadi.
// Yangi versiya chiqarganda VERSION ni oshiring.
const VERSION = "oson-fan-v5";
const SHELL = [
  "./", "./index.html", "./manifest.webmanifest",
  "./css/tokens.css", "./css/app.css",
  "./js/app.js", "./js/api.js", "./js/store.js", "./js/sims.js", "./js/i18n.js",
  "./js/data.js", "./js/data-uz.js", "./js/data-more.js", "./js/config.js",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Supabase so'rovlari keshlanmaydi: ular har doim yangi bo'lishi kerak
  if (url.hostname.endsWith(".supabase.co")) return;

  // Sahifa: avval tarmoq, bo'lmasa kesh (yangilanish tez yetib boradi)
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put("./index.html", copy)); return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  // O'z fayllarimiz: avval tarmoq (yangi versiya darhol), oflaynda kesh
  if (url.origin === location.origin) {
    // no-cache: brauzer HTTP keshidagi eski nusxani emas, serverdagisini tekshirib oladi
    e.respondWith(fetch(req, { cache: "no-cache" }).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => caches.match(req)));
    return;
  }
  // Tashqi fayllar (shrift, supabase-js): keshdan darhol, orqada yangilab qo'yamiz
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => {
      if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
