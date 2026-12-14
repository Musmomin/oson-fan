-- Oson fan, 2-bosqich:
--  1) yangi fanlar: matematika (mt), informatika (it), tarix (hi), ingliz tili (en);
--  2) darslar va savollarning o'zbekcha matni (i18n ustuni);
--  3) ustoz o'zi ro'yxatdan o'ta oladi; har bir test natijasi (results) ustozga ko'rinadi.
-- Qayta ishga tushirsa ham xato bermaydi.

-- ---------- 1. Fanlar ----------
alter table public.lessons drop constraint if exists lessons_subject_check;
alter table public.lessons add constraint lessons_subject_check
  check (subject in ('fz', 'km', 'mt', 'it', 'hi', 'en'));

-- ---------- 2. Tarjimalar ----------
-- lessons.i18n:   {"uz": {"title", "gist", "big_formula", "big_note", "steps", "life"}}
-- questions.i18n: {"uz": {"prompt", "options", "explain"}}
alter table public.lessons   add column if not exists i18n jsonb not null default '{}'::jsonb;
alter table public.questions add column if not exists i18n jsonb not null default '{}'::jsonb;

-- ---------- 3. Ro'yxatdan o'tishda rol tanlash ----------
-- Ustoz faqat o'z sinfiga kod orqali qo'shilgan o'quvchilarni ko'radi,
-- shuning uchun ustoz rolini ochiq berish xavfsiz.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, full_name, role)
  values (
    new.id,
    lower(coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1))),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    case when new.raw_user_meta_data ->> 'role' = 'teacher' then 'teacher' else 'student' end
  );
  return new;
end $$;

-- Mavjud hisobni ustoz rejimiga o'tkazish
create or replace function public.become_teacher()
returns public.profiles language plpgsql security definer set search_path = public as $$
declare p profiles;
begin
  if auth.uid() is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  update profiles set role = 'teacher' where id = auth.uid() returning * into p;
  return p;
end $$;

-- ---------- 4. Test natijalari ----------
-- Har bir topshirilgan test bitta qator: ustoz lentasi va o'quvchi tarixi shu yerdan o'qiladi.
create table if not exists public.results (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  lesson_id   text not null references public.lessons (id) on delete cascade,
  score       int  not null,
  total       int  not null,
  passed      boolean not null,
  answers     int[] not null default '{}',
  created_at  timestamptz not null default now()
);
create index if not exists results_user_idx on public.results (user_id, created_at desc);
create index if not exists results_time_idx on public.results (created_at desc);

alter table public.results enable row level security;
drop policy if exists "o'z natijalari yoki o'quvchisi" on public.results;
create policy "o'z natijalari yoki o'quvchisi" on public.results
  for select to authenticated using (user_id = auth.uid() or public.teaches(user_id));
revoke insert, update, delete, truncate, trigger, references on public.results from anon, authenticated;
grant select on public.results to authenticated;

-- Ustoz o'quvchisining savol-javoblarini ham ko'ra oladi
drop policy if exists "o'z urinishlari" on public.attempts;
create policy "o'z urinishlari" on public.attempts
  for select to authenticated using (user_id = auth.uid() or public.teaches(user_id));

-- Oldingi urinishlardan natijalarni tiklash (faqat results bo'sh bo'lsa)
insert into public.results (user_id, lesson_id, score, total, passed, answers, created_at)
select a.user_id, a.lesson_id,
  count(*) filter (where a.correct)::int,
  count(*)::int,
  count(*) filter (where a.correct) >= ceil(count(*) * 2.0 / 3),
  array_agg(a.chosen order by q.num),
  a.created_at
from public.attempts a join public.questions q on q.id = a.question_id
where not exists (select 1 from public.results)
group by a.user_id, a.lesson_id, a.created_at;

-- ---------- 5. Test topshirish: results ga ham yoziladi ----------
create or replace function public.submit_quiz(p_lesson text, p_answers int[])
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  q record;
  score int := 0;
  total int := 0;
  res jsonb := '[]'::jsonb;
  ok boolean;
  pass int;
begin
  if uid is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  if not exists (select 1 from lessons where id = p_lesson and published) then
    raise exception 'lesson_not_found' using errcode = 'P0002';
  end if;

  for q in select * from questions where lesson_id = p_lesson order by num loop
    total := total + 1;
    if p_answers is null or array_length(p_answers, 1) is null or total > array_length(p_answers, 1) then
      continue;
    end if;
    ok := p_answers[total] = q.answer;
    if ok then score := score + 1; end if;
    insert into attempts (user_id, lesson_id, question_id, chosen, correct)
      values (uid, p_lesson, q.id, p_answers[total], ok);
    res := res || jsonb_build_object('id', q.id, 'correct', ok, 'answer', q.answer);
  end loop;

  pass := ceil(total * 2.0 / 3);  -- 3 tadan 2 tasi to'g'ri bo'lsa dars o'tilgan

  insert into results (user_id, lesson_id, score, total, passed, answers)
    values (uid, p_lesson, score, total, score >= pass, coalesce(p_answers[1:total], '{}'));

  insert into progress (user_id, lesson_id, best_score, total, tries, completed_at, updated_at)
    values (uid, p_lesson, score, total, 1, case when score >= pass then now() end, now())
  on conflict (user_id, lesson_id) do update set
    best_score   = greatest(progress.best_score, excluded.best_score),
    total        = excluded.total,
    tries        = progress.tries + 1,
    completed_at = coalesce(progress.completed_at, excluded.completed_at),
    updated_at   = now();

  return jsonb_build_object('score', score, 'total', total, 'passed', score >= pass, 'results', res);
end $$;

-- ---------- 6. Sinf hisoboti: barcha fanlar ----------
drop function if exists public.class_report(uuid);
create function public.class_report(p_class uuid)
returns table (
  user_id uuid, username text, full_name text,
  done jsonb,            -- {"fz": 3, "mt": 1, ...} o'tilgan darslar soni
  avg_score numeric, tests int, last_active timestamptz,
  weak_lesson text       -- eng ko'p urinib o'tolmagan dars id si
) language plpgsql stable security definer set search_path = public as $$
begin
  if not exists (select 1 from classes c0 where c0.id = p_class and c0.teacher_id = auth.uid()) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return query
  select p.id, p.username, p.full_name,
    coalesce((select jsonb_object_agg(x.subject, x.n) from (
        select l.subject, count(*)::int n from progress pr join lessons l on l.id = pr.lesson_id
        where pr.user_id = p.id and pr.completed_at is not null group by l.subject) x), '{}'::jsonb),
    (select round(avg(pr.best_score::numeric / nullif(pr.total, 0)) * 100, 0) from progress pr where pr.user_id = p.id),
    (select count(*)::int from results r where r.user_id = p.id),
    greatest((select max(pr.updated_at) from progress pr where pr.user_id = p.id),
             (select max(r.created_at) from results r where r.user_id = p.id)),
    (select pr2.lesson_id from progress pr2
      where pr2.user_id = p.id and pr2.completed_at is null
      order by pr2.tries desc, pr2.updated_at desc limit 1)
  from class_members m
  join profiles p on p.id = m.user_id
  where m.class_id = p_class
  order by p.full_name;
end $$;

-- ---------- 7. Ustoz uchun natijalar lentasi ----------
-- p_class bo'sh bo'lsa — ustozning barcha sinflari; p_student — bitta o'quvchi.
create or replace function public.teacher_results(p_class uuid default null, p_student uuid default null, p_limit int default 100)
returns table (
  id bigint, user_id uuid, username text, full_name text,
  lesson_id text, score int, total int, passed boolean, answers int[], created_at timestamptz
) language plpgsql stable security definer set search_path = public as $$
begin
  if not is_teacher() then raise exception 'teacher_only' using errcode = '42501'; end if;
  if p_class is not null and not exists (select 1 from classes c0 where c0.id = p_class and c0.teacher_id = auth.uid()) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return query
  select r.id, p.id, p.username, p.full_name, r.lesson_id, r.score, r.total, r.passed, r.answers, r.created_at
  from results r
  join profiles p on p.id = r.user_id
  where exists (
      select 1 from class_members m join classes c on c.id = m.class_id
      where m.user_id = r.user_id and c.teacher_id = auth.uid()
        and (p_class is null or c.id = p_class))
    and (p_student is null or r.user_id = p_student)
  order by r.created_at desc
  limit least(greatest(coalesce(p_limit, 100), 1), 500);
end $$;

revoke execute on function public.become_teacher(), public.class_report(uuid),
  public.teacher_results(uuid, uuid, int) from public, anon;
grant execute on function public.become_teacher(), public.class_report(uuid),
  public.teacher_results(uuid, uuid, int), public.submit_quiz(text, int[]) to authenticated;
