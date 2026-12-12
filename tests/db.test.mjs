import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
const dir = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const db = new PGlite();
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
await db.exec(`
create role anon; create role authenticated;
-- Yangi Supabase kabi: jadvallarga avtomatik huquq berilmaydi
alter default privileges in schema public revoke execute on functions from public;
create schema auth;
create table auth.users(id uuid primary key default gen_random_uuid(), email text, raw_user_meta_data jsonb);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid $$;
grant usage on schema auth to anon, authenticated;
`);
await db.exec(readFileSync(dir + "/supabase/migrations/20261212000000_init.sql", "utf8"));
await db.exec(readFileSync(dir + "/supabase/seed.sql", "utf8"));
const cnt = (await db.query("select (select count(*) from lessons)::int l, (select count(*) from questions)::int q")).rows[0];
ok(cnt.l === 22 && cnt.q === 66, `seed: ${cnt.l} dars, ${cnt.q} savol`);

const T = "11111111-1111-1111-1111-111111111111", S = "22222222-2222-2222-2222-222222222222", X = "33333333-3333-3333-3333-333333333333";
await db.exec(`insert into auth.users(id,email,raw_user_meta_data) values
 ('${T}','ustoz@osonfan.app','{"username":"ustoz","full_name":"Ustoz Karimov"}'),
 ('${S}','ali@osonfan.app','{"username":"ali","full_name":"Ali Valiyev"}'),
 ('${X}','vali@osonfan.app','{"username":"vali","full_name":"Vali Boshqa"}');
 update profiles set role='teacher' where id='${T}';`);
ok((await db.query("select count(*)::int c from profiles")).rows[0].c === 3, "trigger profillarni yaratdi");

const as = async (uid, sql, params) => {
  await db.exec(`reset role; select set_config('request.jwt.claim.sub','${uid}',false); set role authenticated;`);
  try { return await db.query(sql, params); } finally { await db.exec("reset role"); }
};
const fails = async (uid, sql, m) => { try { await as(uid, sql); ok(false, m); } catch (e) { ok(true, m + " (" + e.message.slice(0, 60) + ")"); } };

// anon darslarni o'qiy oladi
await db.exec("set role anon"); ok((await db.query("select count(*)::int c from lessons")).rows[0].c === 22, "anon darslarni ko'radi"); await db.exec("reset role");

// test topshirish: fz-6 javoblari 1,0,0 -> 3/3
let r = (await as(S, "select submit_quiz('fz-6', array[1,0,0]) j")).rows[0].j;
ok(r.score === 3 && r.passed === true, `submit_quiz to'g'ri: ${r.score}/${r.total}`);
r = (await as(S, "select submit_quiz('fz-7', array[0,0,0]) j")).rows[0].j;
ok(r.score === 1 && r.passed === false, `submit_quiz xato: ${r.score}/${r.total}, passed=${r.passed}`);
r = (await as(S, "select submit_quiz('fz-6', array[0,1,1]) j")).rows[0].j;
const p6 = (await as(S, "select * from progress where lesson_id='fz-6'")).rows[0];
ok(p6.best_score === 3 && p6.tries === 2 && p6.completed_at, "eng yaxshi natija saqlanadi, urinishlar sanaladi");

await fails(S, `insert into progress(user_id,lesson_id,best_score,total) values('${S}','fz-1',3,3)`, "o'quvchi progress'ga to'g'ridan yoza olmaydi");
await fails(S, `update profiles set role='teacher' where id='${S}'`, "o'quvchi o'zini o'qituvchi qila olmaydi");
await as(S, `update profiles set full_name='Ali V.' where id='${S}'`);
ok((await db.query(`select full_name from profiles where id='${S}'`)).rows[0].full_name === "Ali V.", "ismini o'zgartira oladi");
ok((await as(X, "select count(*)::int c from progress")).rows[0].c === 0, "boshqa o'quvchi natijasini ko'rmaydi");
await fails(S, "select create_class('Mening sinfim')", "o'quvchi sinf ocha olmaydi");

const cls = (await as(T, "select * from create_class('11-B')")).rows[0];
ok(/^[A-Z2-9]{6}$/.test(cls.code), "o'qituvchi sinf ochdi, kod " + cls.code);
ok((await as(T, "select count(*)::int c from progress")).rows[0].c === 0, "a'zo bo'lmagan o'quvchini o'qituvchi ko'rmaydi");
await as(S, `select join_class('${cls.code.toLowerCase()}')`);
ok((await as(T, "select count(*)::int c from progress")).rows[0].c === 2, "a'zo bo'lgach o'qituvchi natijani ko'radi");
const rep = (await as(T, `select * from class_report('${cls.id}')`)).rows;
ok(rep.length === 1 && rep[0].fz_done === 1 && rep[0].weak_lesson === "Механические колебания", "class_report: " + JSON.stringify(rep[0]));
await fails(X, `select * from class_report('${cls.id}')`, "begona class_report ko'ra olmaydi");
await fails(S, "select join_class('ZZZZZZ')", "noto'g'ri kod rad etiladi");
ok((await as(S, "select count(*)::int c from classes")).rows[0].c === 1 && (await as(X, "select count(*)::int c from classes")).rows[0].c === 0, "sinfni faqat a'zo/o'qituvchi ko'radi");
await as(S, `delete from class_members where class_id='${cls.id}' and user_id='${S}'`);
ok((await as(T, "select count(*)::int c from progress")).rows[0].c === 0, "o'quvchi sinfdan chiqa oladi");
await db.exec("set role anon");
try { await db.query("select submit_quiz('fz-1', array[1,2,1])"); ok(false, "anon submit_quiz"); } catch { ok(true, "anon submit_quiz chaqira olmaydi"); }
