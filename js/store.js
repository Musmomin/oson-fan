// Qurilmadagi holat (localStorage). Xato bersa (masalan, Safari maxfiy rejimi) xotirada ishlaydi.
const KEY = "osonfan:v2";
const blank = () => ({ theme: "auto", last: { fz: "fz-1", km: "km-1" }, progress: {}, pending: [], lessons: null, iosHint: false });

let mem;
try { mem = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { mem = blank(); }

function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} }

export const store = {
  get: () => mem,
  set(patch) { Object.assign(mem, patch); save(); },
  save,
};
