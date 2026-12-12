// js/data.js dan supabase/seed.sql ni yasaydi.
// Ishga tushirish: node scripts/gen-seed.mjs
import { writeFileSync } from "node:fs";
import { LESSONS } from "../js/data.js";

const s = v => (v == null ? "null" : `'${String(v).replace(/'/g, "''")}'`);
const arr = a => `array[${(a || []).map(s).join(",")}]::text[]`;

let out = "-- AVTOMATIK YASALGAN: node scripts/gen-seed.mjs. Qo'lda tahrirlamang.\nbegin;\n";
for (const l of LESSONS) {
  out += `insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values (${s(l.id)}, ${s(l.sub)}, ${l.n}, ${l.p}, ${s(l.t)}, ${s(l.g)}, ${s(l.big?.[0])}, ${s(l.big?.[1])}, ${s(l.sim)}, ${arr(l.pre)}, ${arr(l.s)}, ${s(l.life)})
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();\n`;
  l.qs.forEach((q, i) => {
    out += `insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values (${s(q.id)}, ${s(l.id)}, ${i + 1}, ${s(q.q)}, ${arr(q.o)}, ${q.a}, ${s(q.e)})
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;\n`;
  });
}
out += "commit;\n";
writeFileSync(new URL("../supabase/seed.sql", import.meta.url), out);
console.log(`seed.sql: ${LESSONS.length} dars, ${LESSONS.reduce((n, l) => n + l.qs.length, 0)} savol`);
