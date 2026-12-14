// Qurilmadagi holat (localStorage). Xato bersa (masalan, Safari maxfiy rejimi) xotirada ishlaydi.
const KEY = "osonfan:v2";
const blank = () => ({ theme: "auto", lang: null, last: {}, progress: {}, pending: [], lessons: null, lessonsV: 0, iosHint: false,
  seen: {} /* ustoz: oxirgi ko'rilgan natija vaqti, foydalanuvchi bo'yicha */ });

let mem;
try { mem = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { mem = blank(); }

function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} }

export const store = {
  get: () => mem,
  set(patch) { Object.assign(mem, patch); save(); },
  save,
};
