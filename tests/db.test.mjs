import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
const dir = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const db = new PGlite();
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const read = f => readFileSync(dir + "/" + f, "utf8");
await db.exec(`
create role anon; create role authenticated;
-- Yangi Supabase kabi: jadvallarga avtomatik huquq berilmaydi
alter default privileges in schema public revoke execute on functions from public;
create schema auth;
create table auth.users(id uuid primary key default gen_random_uuid(), email text, raw_user_meta_data jsonb);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid $$;
grant usage on schema auth to anon, authenticated;
`);

const T = "11111111-1111-1111-1111-111111111111", S = "22222222-2222-2222-2222-222222222222", X = "33333333-3333-3333-3333-333333333333";
const as = async (uid, sql, params) => {
  await db.exec(`reset role; select set_config('request.jwt.claim.sub','${uid}',false); set role authenticated;`);
  try { return await db.query(sql, params); } finally { await db.exec("reset role"); }
};
const fails = async (uid, sql, m) => { try { await as(uid, sql); ok(false, m); } catch (e) { ok(true, m + " (" + e.message.slice(0, 60) + ")"); } };
const one = async (uid, sql) => (await as(uid, sql)).rows[0];

// ---------- 1-bosqich: eski sxema, eski natija bilan ----------
await db.exec(read("supabase/migrations/20261212000000_init.sql"));
await db.exec(`insert into public.lessons (id, subject, num, foundation, title, gist, steps, life)
  values ('fz-1','fz',1,true,'Величины и единицы','x',array['a'],'y');
  insert into public.questions (id, lesson_id, num, prompt, options, answer, explain) values
  ('fz-1-1','fz-1',1,'q',array['a','b','c'],1,'e'),('fz-1-2','fz-1',2,'q',array['a','b','c'],2,'e'),('fz-1-3','fz-1',3,'q',array['a','b','c'],1,'e');
  insert into auth.users(id,email,raw_user_meta_data) values ('${S}','ali@osonfan.app','{"username":"ali","full_name":"Ali Valiyev"}');`);
await as(S, "select submit_quiz('fz-1', array[1,2,0])"); // 2/3, eski funksiya

// ---------- 2-bosqich: yangi migratsiya (ikki marta: qayta ishga tushirish xavfsiz) ----------
await db.exec(read("supabase/migrations/20261214000000_subjects_i18n_teacher.sql"));
await db.exec(read("supabase/migrations/20261214000000_subjects_i18n_teacher.sql"));
const bf = (await db.query("select * from results")).rows;
ok(bf.length === 1 && bf[0].score === 2 && bf[0].passed === true && bf[0].answers.join() === "1,2,0", "eski urinish results ga bir marta ko'chirildi");

await db.exec(read("supabase/seed.sql"));
const cnt = (await db.query("select (select count(*) from lessons)::int l, (select count(*) from questions)::int q")).rows[0];
ok(cnt.l === 46 && cnt.q === 138, `seed: ${cnt.l} dars, ${cnt.q} savol`);
const subj = (await db.query("select string_agg(distinct subject, ',' order by subject) s from lessons")).rows[0].s;
ok(subj === "en,fz,hi,it,km,mt", "6 ta fan: " + subj);
const uz = (await db.query("select i18n->'uz'->>'title' t from lessons where id='mt-4'")).rows[0].t;
const uzq = (await db.query("select i18n->'uz'->'options'->>1 o from questions where id='hi-4-1'")).rows[0].o;
ok(uz === "Hosila" && uzq === "Samarqand", `o'zbekcha matn: ${uz}, ${uzq}`);
const noUz = (await db.query("select count(*)::int c from lessons where i18n->'uz' is null")).rows[0].c;
ok(noUz === 0, "har bir darsda o'zbekcha tarjima bor");

// ---------- Ro'yxatdan o'tish: rol ----------
await db.exec(`insert into auth.users(id,email,raw_user_meta_data) values
 ('${T}','ustoz@osonfan.app','{"username":"ustoz","full_name":"Ustoz Karimov","role":"teacher"}'),
 ('${X}','vali@osonfan.app','{"username":"vali","full_name":"Vali Boshqa","role":"admin"}');`);
const roles = Object.fromEntries((await db.query("select username, role from profiles")).rows.map(r => [r.username, r.role]));
ok(roles.ustoz === "teacher" && roles.ali === "student" && roles.vali === "student", "rol: teacher tanlansa ustoz, boshqa qiymat o'quvchi: " + JSON.stringify(roles));

// anon darslarni o'qiy oladi
await db.exec("set role anon"); ok((await db.query("select count(*)::int c from lessons")).rows[0].c === 46, "anon darslarni ko'radi"); await db.exec("reset role");

// ---------- Test topshirish ----------
let r = (await one(S, "select submit_quiz('fz-6', array[1,0,0]) j")).j;
ok(r.score === 3 && r.passed === true, `submit_quiz to'g'ri: ${r.score}/${r.total}`);
r = (await one(S, "select submit_quiz('fz-7', array[0,0,0]) j")).j;
ok(r.score === 1 && r.passed === false, `submit_quiz xato: ${r.score}/${r.total}, passed=${r.passed}`);
r = (await one(S, "select submit_quiz('fz-6', array[0,1,1]) j")).j;
r = (await one(S, "select submit_quiz('mt-4', array[0,2,1]) j")).j;
ok(r.score === 3, "yangi fan (matematika) testi: " + r.score + "/3");
const p6 = await one(S, "select * from progress where lesson_id='fz-6'");
ok(p6.best_score === 3 && p6.tries === 2 && p6.completed_at, "eng yaxshi natija saqlanadi, urinishlar sanaladi");
ok((await one(S, "select count(*)::int c from results")).c === 5, "har bir topshirish results da alohida qator");

await fails(S, `insert into progress(user_id,lesson_id,best_score,total) values('${S}','fz-1',3,3)`, "o'quvchi progress'ga to'g'ridan yoza olmaydi");
await fails(S, `insert into results(user_id,lesson_id,score,total,passed) values('${S}','fz-1',3,3,true)`, "o'quvchi results'ga to'g'ridan yoza olmaydi");
await fails(S, `update profiles set role='teacher' where id='${S}'`, "o'quvchi rolini to'g'ridan o'zgartira olmaydi");
await as(S, `update profiles set full_name='Ali V.' where id='${S}'`);
ok((await db.query(`select full_name from profiles where id='${S}'`)).rows[0].full_name === "Ali V.", "ismini o'zgartira oladi");
ok((await one(X, "select count(*)::int c from progress")).c === 0, "boshqa o'quvchi natijasini ko'rmaydi");
ok((await one(X, "select count(*)::int c from results")).c === 0, "boshqa o'quvchi results ni ko'rmaydi");
await fails(S, "select create_class('Mening sinfim')", "o'quvchi sinf ocha olmaydi");
await fails(S, "select * from teacher_results()", "o'quvchi teacher_results chaqira olmaydi");

// ---------- Ustoz ----------
const cls = await one(T, "select * from create_class('11-B')");
ok(/^[A-Z2-9]{6}$/.test(cls.code), "ustoz sinf ochdi, kod " + cls.code);
ok((await one(T, "select count(*)::int c from progress")).c === 0, "a'zo bo'lmagan o'quvchini ustoz ko'rmaydi");
ok((await as(T, "select * from teacher_results()")).rows.length === 0, "a'zo bo'lmagan o'quvchi natijasi lentaga tushmaydi");
await as(S, `select join_class('${cls.code.toLowerCase()}')`);
ok((await one(T, "select count(*)::int c from progress")).c === 4, "a'zo bo'lgach ustoz progress ni ko'radi");
const feed = (await as(T, "select * from teacher_results()")).rows;
ok(feed.length === 5 && feed[0].lesson_id === "mt-4" && feed[0].full_name === "Ali V.", `ustoz lentasi: ${feed.length} ta natija, eng yangisi ${feed[0]?.lesson_id}`);
ok((await as(T, `select * from teacher_results('${cls.id}', '${S}', 2)`)).rows.length === 2, "lenta sinf, o'quvchi va limit bo'yicha filtrlanadi");
ok((await one(T, `select count(*)::int c from attempts where user_id='${S}'`)).c > 0, "ustoz o'quvchining savol-javoblarini ko'radi");
const rep = (await as(T, `select * from class_report('${cls.id}')`)).rows;
ok(rep.length === 1 && rep[0].done.fz === 2 && rep[0].done.mt === 1 && rep[0].tests === 5 && rep[0].weak_lesson === "fz-7", "class_report: " + JSON.stringify(rep[0]));
await fails(X, `select * from class_report('${cls.id}')`, "begona class_report ko'ra olmaydi");

// Ikkinchi ustoz begona sinfni ko'rmaydi
await as(X, "select become_teacher()");
ok((await db.query(`select role from profiles where id='${X}'`)).rows[0].role === "teacher", "become_teacher: hisob ustozga aylandi");
ok((await as(X, "select * from teacher_results()")).rows.length === 0, "boshqa ustoz begona o'quvchi natijasini ko'rmaydi");
await fails(X, `select * from teacher_results('${cls.id}')`, "boshqa ustoz begona sinf lentasini ocha olmaydi");

await fails(S, "select join_class('ZZZZZZ')", "noto'g'ri kod rad etiladi");
ok((await one(S, "select count(*)::int c from classes")).c === 1 && (await one(X, "select count(*)::int c from classes")).c === 0, "sinfni faqat a'zo/ustoz ko'radi");
await as(T, `delete from class_members where class_id='${cls.id}' and user_id='${S}'`);
ok((await one(T, "select count(*)::int c from results")).c === 0, "ustoz o'quvchini sinfdan chiqarsa, natijalari yopiladi");
await as(S, `select join_class('${cls.code}')`);
await as(S, `delete from class_members where class_id='${cls.id}' and user_id='${S}'`);
ok((await one(T, "select count(*)::int c from progress")).c === 0, "o'quvchi sinfdan o'zi chiqa oladi");
await db.exec("set role anon");
try { await db.query("select submit_quiz('fz-1', array[1,2,1])"); ok(false, "anon submit_quiz"); } catch { ok(true, "anon submit_quiz chaqira olmaydi"); }
try { await db.query("select * from teacher_results()"); ok(false, "anon teacher_results"); } catch { ok(true, "anon teacher_results chaqira olmaydi"); }
await db.exec("reset role");
