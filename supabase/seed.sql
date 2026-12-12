-- AVTOMATIK YASALGAN: node scripts/gen-seed.mjs. Qo'lda tahrirlamang.
begin;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-1', 'fz', 1, true, 'Величины и единицы', 'Физика измеряет мир: у всего есть число и единица измерения.', 'м · с · кг', 'Длину измеряют в метрах, время в секундах, массу в килограммах.', null, array[]::text[], array['Величина — то, что можно измерить: длина, время или масса.','Единица — то, чем мы измеряем: 2 метра, 5 секунд, 3 килограмма.','Большие и маленькие числа записывают через степень: 3 000 000 = 3·10⁶.']::text[], 'Ваш телефон весит 200 граммов, то есть 0,2 кг. До школы 1,5 км, то есть 1500 м.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-1-1', 'fz-1', 1, 'Сколько метров в 1 км?', array['100 м','1000 м','10 000 м']::text[], 1, 'Приставка «кило» означает 1000. 1 км = 1000 м.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-1-2', 'fz-1', 2, 'Сколько секунд в 1 часе?', array['60 с','600 с','3600 с']::text[], 2, '60 минут × 60 секунд = 3600 с.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-1-3', 'fz-1', 3, 'Сколько граммов в 0,5 кг?', array['50 г','500 г','5000 г']::text[], 1, '1 кг = 1000 г, значит 0,5 кг = 500 г.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-2', 'fz', 2, true, 'Движение и сила', 'Сила разгоняет тело, тормозит его или меняет направление движения.', 'F = m·a', 'Сила = масса × ускорение. Единица: ньютон (Н).', null, array[]::text[], array['Скорость — какой путь тело проходит за одну секунду (м/с).','Ускорение — на сколько скорость меняется каждую секунду.','Чтобы разогнать тяжёлое тело, нужна бо́льшая сила. Это второй закон Ньютона.']::text[], 'Пустую тележку толкать легко, полную — тяжело: масса больше, и сила нужна больше.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-2-1', 'fz-2', 1, 'Масса 2 кг, ускорение 3 м/с². Чему равна сила?', array['5 Н','6 Н','1,5 Н']::text[], 1, 'F = m·a = 2·3 = 6 Н.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-2-2', 'fz-2', 2, 'Скорость 10 м/с. Какой путь пройдёт тело за 5 секунд?', array['2 м','15 м','50 м']::text[], 2, 's = v·t = 10·5 = 50 м.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-2-3', 'fz-2', 3, 'В чём измеряется сила?', array['В джоулях','В ньютонах','В ваттах']::text[], 1, 'Сила измеряется в ньютонах (Н).')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-3', 'fz', 3, true, 'Энергия', 'Энергия — способность совершать работу. Она не исчезает, а только переходит из одного вида в другой.', 'E = mgh', 'Энергия тела на высоте. При падении она превращается в энергию движения.', null, array[]::text[], array['Кинетическая энергия есть у движущегося тела.','Потенциальная энергия есть у тела на высоте или у сжатой пружины.','Энергия сохраняется: лампа превращает электрическую энергию в свет и тепло.']::text[], 'Когда вы съезжаете на велосипеде с горки, энергия высоты превращается в скорость.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-3-1', 'fz-3', 1, 'Какое утверждение об энергии верно?', array['Она исчезает','Она переходит из одного вида в другой','Она бывает только в электричестве']::text[], 1, 'Закон сохранения энергии: она не исчезает, а только превращается.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-3-2', 'fz-3', 2, 'В чём измеряется энергия?', array['В джоулях (Дж)','В амперах (А)','В метрах (м)']::text[], 0, 'Энергию и работу измеряют в джоулях.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-3-3', 'fz-3', 3, 'Мяч падает сверху. Какая энергия растёт?', array['Потенциальная','Кинетическая','Никакая']::text[], 1, 'Высота уменьшается, скорость растёт, значит растёт кинетическая энергия.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-4', 'fz', 4, true, 'Электрический ток', 'Ток — это поток зарядов по проводу. Напряжение их толкает, а сопротивление мешает.', null, null, 'ohm', array[]::text[], array['Напряжение (U, в вольтах) похоже на давление воды в трубе.','Сопротивление (R, в омах) похоже на узость трубы.','Сила тока (I, в амперах) I = U / R. Это закон Ома.']::text[], 'Зарядка телефона даёт 5 В. Скорость зарядки зависит от силы тока.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-4-1', 'fz-4', 1, 'U = 12 В, R = 4 Ом. Чему равна сила тока?', array['3 А','48 А','8 А']::text[], 0, 'I = U / R = 12 / 4 = 3 А.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-4-2', 'fz-4', 2, 'Напряжение не меняется, а сопротивление растёт. Что будет с током?', array['Вырастет','Уменьшится','Не изменится']::text[], 1, 'I = U / R: знаменатель растёт, ток уменьшается.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-4-3', 'fz-4', 3, 'В чём измеряется напряжение?', array['В вольтах','В омах','В амперах']::text[], 0, 'Напряжение измеряется в вольтах (В).')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-5', 'fz', 5, false, 'Магнитное поле', 'Вокруг провода с током возникает магнитное поле.', 'B', 'Магнитная индукция. Единица: тесла (Тл).', null, array['fz-4']::text[], array['У магнита есть северный (N) и южный (S) полюсы.','Провод с током поворачивает стрелку компаса — значит, ток создаёт магнит.','Силу поля обозначают буквой B.']::text[], 'В дверном звонке и динамике ток превращается в магнит.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-5-1', 'fz-5', 1, 'Что создаёт магнитное поле вокруг провода?', array['Цвет провода','Ток в проводе','Длина провода']::text[], 1, 'Движущиеся заряды, то есть ток, создают магнитное поле.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-5-2', 'fz-5', 2, 'Что делают одноимённые полюсы двух магнитов?', array['Притягиваются','Отталкиваются','Не действуют друг на друга']::text[], 1, 'Одноимённые полюсы отталкиваются, разноимённые притягиваются.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-5-3', 'fz-5', 3, 'В чём измеряется магнитная индукция?', array['В теслах','В герцах','В ньютонах']::text[], 0, 'B измеряется в теслах (Тл).')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-6', 'fz', 6, false, 'Электромагнитная индукция', 'Если магнит движется относительно катушки, в катушке возникает ток. Чем быстрее движется магнит, тем сильнее ток.', null, null, 'ind', array['fz-4','fz-5']::text[], array['Количество магнитного поля, проходящего через катушку, называют магнитным потоком (Φ).','Когда поток меняется, в катушке появляется ЭДС, то есть напряжение.','Закон Фарадея: ℰ = −ΔΦ/Δt. Чем быстрее изменение, тем больше напряжение.']::text[], 'Генератор электростанции работает именно так: магнит вращается, и в проводах возникает ток.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-6-1', 'fz-6', 1, 'Магнит неподвижно лежит внутри катушки. Какой будет ток?', array['Очень сильный','Равен нулю','Обратного направления']::text[], 1, 'Поток не меняется, поэтому индукционного тока нет.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-6-2', 'fz-6', 2, 'Магнит двигают быстрее. Что будет с индукционным током?', array['Усилится','Ослабнет','Исчезнет']::text[], 0, 'Поток меняется быстрее, значит ЭДС и ток больше.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-6-3', 'fz-6', 3, 'Какая формула выражает закон Фарадея?', array['ℰ = −ΔΦ/Δt','F = m·a','I = U/R']::text[], 0, 'ЭДС индукции равна скорости изменения потока.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-7', 'fz', 7, false, 'Механические колебания', 'Колебание — движение, которое повторяется через равные промежутки времени. Пример — качели.', 'T = 2π√(l/g)', 'Период маятника зависит от длины нити, но не зависит от массы груза.', null, array['fz-2','fz-3']::text[], array['Период (T) — время одного полного колебания.','Частота (ν) — число колебаний за одну секунду: ν = 1/T, единица — герц (Гц).','Чем длиннее нить, тем медленнее качается маятник.']::text[], 'Маятник настенных часов отсчитывает время именно по этому закону.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-7-1', 'fz-7', 1, 'Период 0,5 с. Чему равна частота?', array['0,5 Гц','2 Гц','5 Гц']::text[], 1, 'ν = 1/T = 1/0,5 = 2 Гц.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-7-2', 'fz-7', 2, 'Нить маятника удлинили. Что будет с периодом?', array['Увеличится','Уменьшится','Не изменится']::text[], 0, 'T = 2π√(l/g): если l растёт, растёт и T.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-7-3', 'fz-7', 3, 'Груз сделали тяжелее. Что будет с периодом маятника?', array['Увеличится','Уменьшится','Не изменится']::text[], 2, 'В формуле нет массы, поэтому период не меняется.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-8', 'fz', 8, false, 'Электромагнитные волны', 'Радио, Wi‑Fi, свет и рентгеновские лучи — одна семья. Они отличаются только длиной волны.', 'c = λ·ν', 'Скорость = длина волны × частота. c ≈ 3·10⁸ м/с.', null, array['fz-5','fz-6']::text[], array['Переменное электрическое поле создаёт магнитное, и наоборот.','Этот процесс распространяется в пространстве как волна.','Все электромагнитные волны в вакууме движутся с одной скоростью — c.']::text[], 'Во время звонка ваш телефон посылает на вышку электромагнитную волну.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-8-1', 'fz-8', 1, 'Что из этого НЕ электромагнитная волна?', array['Радиоволна','Звук','Свет']::text[], 1, 'Звук — это колебания частиц воздуха, то есть механическая волна.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-8-2', 'fz-8', 2, 'Какова скорость электромагнитных волн в вакууме?', array['340 м/с','3·10⁸ м/с','1000 км/с']::text[], 1, 'Скорость света c ≈ 300 000 км/с.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-8-3', 'fz-8', 3, 'Частота растёт. Что будет с длиной волны?', array['Увеличится','Уменьшится','Не изменится']::text[], 1, 'λ = c/ν: c постоянна, при росте ν длина λ уменьшается.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-9', 'fz', 9, false, 'Свет и оптика', 'Свет распространяется по прямой, отражается от зеркала и преломляется, когда входит в воду.', 'n = c / v', 'Показатель преломления: во сколько раз свет замедляется в среде.', null, array['fz-8']::text[], array['Отражение: угол падения равен углу отражения.','Преломление: при переходе в другую среду свет меняет направление.','Линза собирает свет в одну точку. Так работают очки и камера.']::text[], 'Ложка в стакане воды кажется сломанной. Это преломление света.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-9-1', 'fz-9', 1, 'Как скорость света в воде соотносится со скоростью в воздухе?', array['Больше','Меньше','Одинакова']::text[], 1, 'У воды n ≈ 1,33, поэтому свет в ней идёт медленнее.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-9-2', 'fz-9', 2, 'Угол падения 30°. Чему равен угол отражения?', array['30°','60°','90°']::text[], 0, 'Закон отражения: углы равны.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-9-3', 'fz-9', 3, 'Что используется в очках?', array['Линза','Магнит','Резистор']::text[], 0, 'Линза преломляет свет и исправляет изображение.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-10', 'fz', 10, false, 'Квантовая физика: фотоэффект', 'Свет состоит из маленьких порций энергии — фотонов. Они выбивают электроны из металла.', 'hν = A + mv²/2', 'Энергия фотона = работа выхода + энергия электрона.', null, array['fz-3','fz-8']::text[], array['Энергия фотона E = hν, то есть зависит от частоты.','Если hν меньше работы выхода A, электрон вообще не вылетает.','Более яркий свет увеличивает число фотонов, но не их энергию.']::text[], 'Солнечные панели и датчики автоматических дверей используют фотоэффект.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-10-1', 'fz-10', 1, 'От чего зависит, вылетит ли электрон?', array['От частоты света','Только от яркости','От цвета металла']::text[], 0, 'Энергия фотона равна hν. Если частоты не хватает, электрон не вылетает.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-10-2', 'fz-10', 2, 'Какая формула энергии фотона?', array['E = hν','E = mgh','E = U·I']::text[], 0, 'h — постоянная Планка, ν — частота.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-10-3', 'fz-10', 3, 'Свет стал ярче. Что увеличилось?', array['Число фотонов','Энергия каждого фотона','Работа выхода']::text[], 0, 'Яркость увеличивает число фотонов, а не их энергию.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-11', 'fz', 11, false, 'Атомное ядро', 'В центре атома — маленькое ядро из протонов и нейтронов. В нём скрыта огромная энергия.', 'E = mc²', 'Даже малая часть массы превращается в огромную энергию.', null, array['fz-3']::text[], array['Ядро состоит из протонов (+) и нейтронов (без заряда).','Радиоактивность: неустойчивое ядро распадается, испуская альфа-, бета- или гамма-излучение.','Период полураспада — время, за которое распадается половина ядер.']::text[], 'Атомные электростанции получают энергию от деления ядер урана.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-11-1', 'fz-11', 1, 'Из чего состоит ядро?', array['Из электронов и протонов','Из протонов и нейтронов','Только из электронов']::text[], 1, 'Электроны вращаются вокруг ядра, а в ядре — протоны и нейтроны.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-11-2', 'fz-11', 2, 'Что такое гамма-излучение?', array['Электромагнитное излучение','Поток протонов','Звук']::text[], 0, 'Гамма-лучи — электромагнитное излучение с очень короткой длиной волны.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-11-3', 'fz-11', 3, 'Период полураспада 10 дней. Какая часть ядер останется через 20 дней?', array['1/2','1/4','Ничего']::text[], 1, 'Каждые 10 дней остаётся половина: 1/2 · 1/2 = 1/4.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-1', 'km', 1, true, 'Вещество и элемент', 'Всё вокруг состоит из веществ, а вещества — из 118 химических элементов.', 'H₂O', 'Вода: 2 атома водорода и 1 атом кислорода.', null, array[]::text[], array['Элемент — вещество из одинаковых атомов, например железо (Fe) или кислород (O).','Соединение — вещество из разных элементов, например вода или соль.','Маленькая цифра в формуле — число атомов: в H₂O два атома H.']::text[], 'Поваренная соль NaCl состоит из двух элементов: натрия и хлора.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-1-1', 'km-1', 1, 'Сколько атомов кислорода в CO₂?', array['1','2','3']::text[], 1, 'Маленькая цифра 2 после O означает два атома кислорода.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-1-2', 'km-1', 2, 'Что из этого — элемент?', array['Вода','Железо','Соль']::text[], 1, 'Железо (Fe) состоит только из одинаковых атомов.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-1-3', 'km-1', 3, 'Сколько разных элементов в H₂SO₄?', array['3','7','2']::text[], 0, 'H, S и O — 3 элемента.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-2', 'km', 2, true, 'Строение атома', 'В центре атома — ядро, вокруг — электроны. Число протонов определяет, какой это элемент.', null, null, 'atom', array[]::text[], array['Протон заряжен положительно (+), электрон — отрицательно (−), нейтрон не заряжен.','Число протонов — это порядковый номер: 6 протонов — углерод.','Электроны располагаются по оболочкам: на первой помещается 2, на второй — 8.']::text[], 'Каждый алмаз и грифель карандаша состоят из атомов углерода с 6 протонами.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-2-1', 'km-2', 1, 'Что определяет элемент?', array['Число нейтронов','Число протонов','Цвет атома']::text[], 1, 'Изменится число протонов — изменится и элемент.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-2-2', 'km-2', 2, 'Какой заряд у электрона?', array['Положительный','Отрицательный','Нет заряда']::text[], 1, 'Электрон отрицательный (−), протон положительный (+).')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-2-3', 'km-2', 3, 'У кислорода 8 протонов. Сколько электронов в нейтральном атоме?', array['6','8','16']::text[], 1, 'В нейтральном атоме число электронов равно числу протонов.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-3', 'km', 3, true, 'Периодическая таблица', 'Элементы в таблице расставлены по числу протонов. Элементы одного столбца похожи по свойствам.', 'Группа · Период', 'Столбец называют группой, строку — периодом.', null, array['km-2']::text[], array['Номер периода показывает число электронных оболочек.','Номер группы показывает число электронов на внешней оболочке.','Слева — металлы, справа вверху — неметаллы.']::text[], 'Натрий и калий в одной группе. Оба бурно реагируют с водой.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-3-1', 'km-3', 1, 'Сколько электронов на внешней оболочке углерода (6 электронов)?', array['2','4','6']::text[], 1, '2 электрона на первой оболочке, остальные 4 — на внешней.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-3-2', 'km-3', 2, 'Что показывает номер периода?', array['Число оболочек','Число нейтронов','Массу']::text[], 0, 'Например, у элементов 2-го периода 2 оболочки.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-3-3', 'km-3', 3, 'Что из этого — металл?', array['Натрий','Кислород','Азот']::text[], 0, 'Натрий стоит в левой части таблицы, это металл.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-4', 'km', 4, true, 'Химическая связь', 'Чтобы заполнить внешнюю оболочку, атомы отдают, принимают или делят электроны.', 'H–H', 'Ковалентная связь: общая пара электронов.', null, array['km-2','km-3']::text[], array['В ковалентной связи атомы делят электроны (H₂, CH₄).','В ионной связи один атом отдаёт электрон, другой принимает (NaCl).','Углерод образует 4 связи. Поэтому органических веществ так много.']::text[], 'В метане CH₄ из газовой плиты один атом углерода связан с четырьмя атомами водорода.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-4-1', 'km-4', 1, 'Сколько связей обычно образует углерод?', array['2','3','4']::text[], 2, 'На внешней оболочке 4 электрона, поэтому 4 связи.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-4-2', 'km-4', 2, 'Какая связь в NaCl?', array['Ковалентная','Ионная','Металлическая']::text[], 1, 'Натрий отдаёт электрон, хлор принимает: ионная связь.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-4-3', 'km-4', 3, 'Какая связь в молекуле H₂?', array['Ковалентная','Ионная','Водородная']::text[], 0, 'Два атома водорода делят одну общую пару электронов.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-5', 'km', 5, true, 'Уравнения реакций', 'В реакции атомы не исчезают, а только перегруппировываются. Слева и справа атомов поровну.', 'CH₄ + 2O₂ → CO₂ + 2H₂O', 'Горение метана.', null, array['km-1']::text[], array['Слева — исходные вещества, справа — продукты.','Посчитайте атомы каждого элемента с обеих сторон.','Если не сходится, ставим коэффициенты перед формулами.']::text[], 'Когда горит газ, выделяются углекислый газ и водяной пар.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-5-1', 'km-5', 1, '2H₂ + O₂ → 2H₂O. Сколько атомов H справа?', array['2','4','6']::text[], 1, '2 молекулы × 2 атома H = 4.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-5-2', 'km-5', 2, 'Что происходит с атомами в реакции?', array['Исчезают','Перегруппировываются','Размножаются']::text[], 1, 'Закон сохранения массы: атомы только меняют расположение.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-5-3', 'km-5', 3, 'CH₄ + 2O₂ → CO₂ + 2H₂O. Сколько атомов O слева?', array['2','4','3']::text[], 1, '2 молекулы O₂ × 2 = 4 атома кислорода.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-6', 'km', 6, false, 'Углеводороды', 'Вещества только из углерода и водорода. Это основа газа, бензина и пластмасс.', 'CₙH₂ₙ₊₂', 'Формула алканов. При n = 1 — CH₄ (метан).', null, array['km-4','km-5']::text[], array['В алканах только одинарные связи: метан, этан, пропан.','В алкенах есть одна двойная связь (C=C): этилен.','Название зависит от числа атомов углерода: мет‑ 1, эт‑ 2, проп‑ 3, бут‑ 4.']::text[], 'Газ в зажигалке — бутан C₄H₁₀.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-6-1', 'km-6', 1, 'Какая формула алкана при n = 3?', array['C₃H₆','C₃H₈','C₃H₄']::text[], 1, '2n+2 = 8, значит C₃H₈ (пропан).')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-6-2', 'km-6', 2, 'Какая связь есть в этилене?', array['Только одинарные','Двойная C=C','Ионная']::text[], 1, 'Этилен — алкен, в нём одна двойная связь.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-6-3', 'km-6', 3, 'Сколько атомов углерода означает корень «бут-»?', array['2','3','4']::text[], 2, 'Мет 1, эт 2, проп 3, бут 4.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-7', 'km', 7, false, 'Спирты и фенолы', 'Если к углеводороду присоединить группу −OH, получится спирт.', 'R–OH', 'Гидроксильная группа — признак спирта.', null, array['km-4','km-6']::text[], array['Метанол CH₃OH ядовит, а этанол C₂H₅OH используют в медицине.','Благодаря группе −OH спирты хорошо растворяются в воде.','В феноле группа −OH связана с бензольным кольцом.']::text[], 'Медицинский спирт в аптеке — это этанол.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-7-1', 'km-7', 1, 'Какая группа — признак спирта?', array['−COOH','−OH','−NH₂']::text[], 1, '−OH, то есть гидроксильная группа.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-7-2', 'km-7', 2, 'Какой спирт медицинский?', array['Метанол','Этанол','Фенол']::text[], 1, 'Метанол ядовит, в медицине используют этанол.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-7-3', 'km-7', 3, 'Какая формула у этанола?', array['C₂H₅OH','CH₄','CH₃COOH']::text[], 0, 'Цепочка из двух атомов углерода и группа −OH.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-8', 'km', 8, false, 'Альдегиды и карбоновые кислоты', 'При окислении спирта получается альдегид, при окислении альдегида — кислота.', 'R–COOH', 'Карбоксильная группа — признак кислоты.', null, array['km-7']::text[], array['В альдегиде есть группа −CHO, например формальдегид.','В карбоновой кислоте есть группа −COOH.','Кислота реагирует со спиртом и образует душистый сложный эфир.']::text[], 'Столовый уксус — это водный раствор уксусной кислоты (CH₃COOH).')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-8-1', 'km-8', 1, 'Какая формула у уксусной кислоты?', array['CH₃OH','CH₃COOH','C₂H₆']::text[], 1, 'Есть группа −COOH, значит это кислота.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-8-2', 'km-8', 2, 'Что сначала образуется при окислении спирта?', array['Альдегид','Алкан','Белок']::text[], 0, 'Спирт → альдегид → карбоновая кислота.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-8-3', 'km-8', 3, 'Какая группа карбоксильная?', array['−COOH','−OH','−NH₂']::text[], 0, '−COOH — признак карбоновых кислот.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-9', 'km', 9, false, 'Углеводы', 'Сахар, крахмал и целлюлоза — углеводы, которые образуют растения.', 'C₆H₁₂O₆', 'Глюкоза — главное топливо для нашего организма.', null, array['km-7']::text[], array['Моносахариды — простые сахара: глюкоза, фруктоза.','Дисахариды состоят из двух частей: сахароза, то есть обычный сахар.','Полисахариды — длинные цепи: крахмал (хлеб, картофель) и целлюлоза (хлопок).']::text[], 'Хлопковое волокно почти полностью состоит из целлюлозы.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-9-1', 'km-9', 1, 'Какой углевод главный в хлебе?', array['Крахмал','Целлюлоза','Фруктоза']::text[], 0, 'Основная часть пшеничной муки — крахмал.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-9-2', 'km-9', 2, 'Какая формула у глюкозы?', array['C₆H₁₂O₆','C₁₂H₂₂O₁₁','CH₄']::text[], 0, 'C₁₂H₂₂O₁₁ — это сахароза, то есть сахар.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-9-3', 'km-9', 3, 'Из чего в основном состоит хлопковое волокно?', array['Из крахмала','Из целлюлозы','Из белка']::text[], 1, 'Хлопок — почти чистая целлюлоза.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-10', 'km', 10, false, 'Амины и белки', 'Аминокислоты — кирпичики белков. В них есть и группа −NH₂, и группа −COOH.', 'H₂N–CH₂–COOH', 'Глицин — простейшая аминокислота.', null, array['km-4','km-8']::text[], array['В аминах есть группа −NH₂.','Аминокислоты соединяются в цепь пептидной связью (−CO−NH−).','Длинная цепь сворачивается и образует белок: мышцы, волосы, ферменты.']::text[], 'При нагревании яйца белок разрушается и затвердевает. Это называется денатурацией.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-10-1', 'km-10', 1, 'Какие группы есть в аминокислоте?', array['−OH и −CHO','−NH₂ и −COOH','Только −OH']::text[], 1, 'Аминогруппа −NH₂ и карбоксильная группа −COOH.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-10-2', 'km-10', 2, 'Какая связь соединяет аминокислоты?', array['Пептидная','Ионная','Двойная']::text[], 0, '−CO−NH− — пептидная связь.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-10-3', 'km-10', 3, 'Что происходит с белком при нагревании яйца?', array['Денатурация','Превращается в сахар','Испаряется']::text[], 0, 'Цепь белка разрушается, и он затвердевает.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-11', 'km', 11, false, 'Полимеры', 'Полимер — длинная цепь из одинаковых маленьких звеньев (мономеров).', '(−CH₂−CH₂−)ₙ', 'Полиэтилен — тысячи звеньев этилена.', null, array['km-6']::text[], array['Мономер — маленькая молекула, например этилен CH₂=CH₂.','Полимеризация: двойная связь раскрывается, и звенья соединяются в цепь.','Бывают природные полимеры (крахмал, белок) и синтетические (полиэтилен, капрон).']::text[], 'Пакет сделан из полиэтилена, а капрон в одежде — синтетический полимер.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-11-1', 'km-11', 1, 'Из какого мономера получают полиэтилен?', array['Метан','Этилен','Глюкоза']::text[], 1, 'Связь C=C в этилене раскрывается, и образуется длинная цепь.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-11-2', 'km-11', 2, 'Какой полимер природный?', array['Полиэтилен','Крахмал','Капрон']::text[], 1, 'Крахмал образуют растения.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-11-3', 'km-11', 3, 'Как называется маленькое звено полимера?', array['Мономер','Полимер','Изомер']::text[], 0, '«Моно» — один, «поли» — много.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
commit;
