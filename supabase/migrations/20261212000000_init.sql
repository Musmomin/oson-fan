-- Oson fan: asosiy sxema
-- Jadvallar: profiles, lessons, questions, progress, attempts, classes, class_members
-- Natijalar faqat submit_quiz() orqali yoziladi: server javoblarni o'zi tekshiradi.


-- ---------- Profillar ----------
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  username    text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  full_name   text not null check (char_length(full_name) between 2 and 80),
  role        text not null default 'student' check (role in ('student', 'teacher')),
  created_at  timestamptz not null default now()
);

-- Ro'yxatdan o'tganda profil avtomatik yaratiladi.
-- Rol har doim 'student': o'qituvchini faqat admin SQL orqali tayinlaydi.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, full_name)
  values (
    new.id,
    lower(coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1))),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1))
  );
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Darslar va savollar ----------
create table public.lessons (
  id          text primary key,
  subject     text not null check (subject in ('fz', 'km')),
  num         int  not null,
  foundation  boolean not null default false,
  title       text not null,
  gist        text not null,
  big_formula text,
  big_note    text,
  sim         text check (sim in ('ohm', 'ind', 'atom')),
  prereqs     text[] not null default '{}',
  steps       text[] not null,
  life        text not null,
  published   boolean not null default true,
  updated_at  timestamptz not null default now(),
  unique (subject, num)
);

create table public.questions (
  id         text primary key,
  lesson_id  text not null references public.lessons (id) on delete cascade,
  num        int  not null,
  prompt     text not null,
  options    text[] not null check (array_length(options, 1) between 2 and 6),
  answer     int  not null,
  explain    text not null,
  unique (lesson_id, num),
  check (answer >= 0 and answer < array_length(options, 1))
);
create index on public.questions (lesson_id);

-- ---------- Natijalar ----------
create table public.progress (
  user_id      uuid not null references public.profiles (id) on delete cascade,
  lesson_id    text not null references public.lessons (id) on delete cascade,
  best_score   int  not null default 0,
  total        int  not null,
  tries        int  not null default 0,
  completed_at timestamptz,
  updated_at   timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table public.attempts (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  lesson_id   text not null references public.lessons (id) on delete cascade,
  question_id text not null references public.questions (id) on delete cascade,
  chosen      int  not null,
  correct     boolean not null,
  created_at  timestamptz not null default now()
);
create index on public.attempts (user_id, created_at desc);

-- ---------- Sinflar ----------
create table public.classes (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 2 and 60),
  code        text not null unique,
  teacher_id  uuid not null references public.profiles (id) on delete cascade,
  created_at  timestamptz not null default now()
);

create table public.class_members (
  class_id   uuid not null references public.classes (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  joined_at  timestamptz not null default now(),
  primary key (class_id, user_id)
);
create index on public.class_members (user_id);

-- ---------- Yordamchi funksiyalar (RLS ichida rekursiyasiz) ----------
create or replace function public.is_teacher()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'teacher');
$$;

create or replace function public.teaches(student uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from class_members m join classes c on c.id = m.class_id
    where m.user_id = student and c.teacher_id = auth.uid()
  );
$$;

create or replace function public.in_class(cls uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from class_members where class_id = cls and user_id = auth.uid());
$$;

-- ---------- RLS ----------
alter table public.profiles      enable row level security;
alter table public.lessons       enable row level security;
alter table public.questions     enable row level security;
alter table public.progress      enable row level security;
alter table public.attempts      enable row level security;
alter table public.classes       enable row level security;
alter table public.class_members enable row level security;

create policy "o'z profili yoki o'quvchisi" on public.profiles
  for select to authenticated using (id = auth.uid() or public.teaches(id));
create policy "o'z ismini o'zgartirish" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
-- Foydalanuvchi faqat full_name ni o'zgartira oladi (rol va username yopiq).
revoke update on public.profiles from authenticated;
grant update (full_name) on public.profiles to authenticated;

create policy "darslar hammaga ochiq" on public.lessons
  for select to anon, authenticated using (published);
create policy "savollar hammaga ochiq" on public.questions
  for select to anon, authenticated
  using (exists (select 1 from public.lessons l where l.id = lesson_id and l.published));

create policy "o'z natijasi yoki o'quvchisi" on public.progress
  for select to authenticated using (user_id = auth.uid() or public.teaches(user_id));
create policy "o'z urinishlari" on public.attempts
  for select to authenticated using (user_id = auth.uid());

create policy "o'qituvchi yoki a'zo ko'radi" on public.classes
  for select to authenticated using (teacher_id = auth.uid() or public.in_class(id));
create policy "o'qituvchi o'chiradi" on public.classes
  for delete to authenticated using (teacher_id = auth.uid());

create policy "a'zolikni ko'rish" on public.class_members
  for select to authenticated
  using (user_id = auth.uid()
         or exists (select 1 from public.classes c where c.id = class_id and c.teacher_id = auth.uid()));
create policy "sinfdan chiqish yoki chiqarish" on public.class_members
  for delete to authenticated
  using (user_id = auth.uid()
         or exists (select 1 from public.classes c where c.id = class_id and c.teacher_id = auth.uid()));

-- Mijozlar progress/attempts/classes/class_members ga to'g'ridan-to'g'ri yoza olmaydi.
revoke insert, update on public.progress, public.attempts, public.classes, public.class_members from anon, authenticated;

-- Yangi Supabase loyihalari jadvallarga huquqni avtomatik bermaydi: aniq beramiz.
-- (Qaysi qator ko'rinishini baribir RLS qoidalari hal qiladi.)
grant usage on schema public to anon, authenticated;
grant select on public.lessons, public.questions to anon, authenticated;
grant select on public.profiles, public.progress, public.attempts, public.classes, public.class_members to authenticated;
grant delete on public.classes, public.class_members to authenticated;
grant execute on function public.is_teacher(), public.teaches(uuid), public.in_class(uuid) to authenticated;
-- TRUNCATE RLS ni chetlab o'tadi: mijoz rollaridan olib qo'yamiz
revoke truncate, trigger, references on all tables in schema public from anon, authenticated;

-- ---------- RPC: test topshirish ----------
-- answers: savol tartibida tanlangan variant indekslari, masalan {1,2,0}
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
  prev record;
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

  select * into prev from progress where user_id = uid and lesson_id = p_lesson;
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

-- ---------- RPC: sinflar ----------
create or replace function public.create_class(p_name text)
returns public.classes language plpgsql security definer set search_path = public as $$
declare
  c classes;
  new_code text;
begin
  if not is_teacher() then raise exception 'teacher_only' using errcode = '42501'; end if;
  loop
    -- Chalkash belgilarsiz (0/O, 1/I) 6 belgili kod
    select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random() * 32)::int, 1), '')
      into new_code from generate_series(1, 6);
    exit when not exists (select 1 from classes where code = new_code);
  end loop;
  insert into classes (name, code, teacher_id) values (trim(p_name), new_code, auth.uid()) returning * into c;
  return c;
end $$;

create or replace function public.join_class(p_code text)
returns public.classes language plpgsql security definer set search_path = public as $$
declare c classes;
begin
  if auth.uid() is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  select * into c from classes where code = upper(trim(p_code));
  if c.id is null then raise exception 'class_not_found' using errcode = 'P0002'; end if;
  insert into class_members (class_id, user_id) values (c.id, auth.uid()) on conflict do nothing;
  return c;
end $$;

-- O'qituvchi uchun sinf hisoboti: har bir o'quvchi bo'yicha o'tilgan darslar
create or replace function public.class_report(p_class uuid)
returns table (
  user_id uuid, username text, full_name text,
  fz_done int, km_done int, avg_score numeric, last_active timestamptz, weak_lesson text
) language plpgsql stable security definer set search_path = public as $$
begin
  if not exists (select 1 from classes where id = p_class and teacher_id = auth.uid()) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return query
  select p.id, p.username, p.full_name,
    count(*) filter (where l.subject = 'fz' and pr.completed_at is not null)::int,
    count(*) filter (where l.subject = 'km' and pr.completed_at is not null)::int,
    round(avg(pr.best_score::numeric / nullif(pr.total, 0)) * 100, 0),
    max(pr.updated_at),
    (select l2.title from progress pr2 join lessons l2 on l2.id = pr2.lesson_id
      where pr2.user_id = p.id and pr2.completed_at is null
      order by pr2.tries desc limit 1)
  from class_members m
  join profiles p on p.id = m.user_id
  left join progress pr on pr.user_id = p.id
  left join lessons l on l.id = pr.lesson_id
  where m.class_id = p_class
  group by p.id, p.username, p.full_name
  order by p.full_name;
end $$;

revoke execute on function public.submit_quiz(text, int[]), public.create_class(text),
  public.join_class(text), public.class_report(uuid) from public, anon;
grant execute on function public.submit_quiz(text, int[]), public.create_class(text),
  public.join_class(text), public.class_report(uuid) to authenticated;
