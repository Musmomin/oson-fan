-- AVTOMATIK YASALGAN: node scripts/gen-seed.mjs. Qo'lda tahrirlamang.
begin;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-1', 'fz', 1, true, 'Kattaliklar va birliklar', 'Fizika dunyoni o''lchaydi: har bir narsaning soni va birligi bor.', 'm · s · kg', 'Uzunlik metrda, vaqt sekundda, massa kilogrammda o''lchanadi.', null, array[]::text[], array['Kattalik: o''lchasa bo''ladigan narsa, masalan uzunlik, vaqt yoki massa.','Birlik: shu narsani nima bilan o''lchashimiz. 2 metr, 5 sekund, 3 kilogramm.','Katta va kichik sonlarni daraja bilan yozamiz: 3 000 000 = 3·10⁶.']::text[], 'Telefoningiz 200 gramm, ya''ni 0,2 kg. Maktabgacha 1,5 km, ya''ni 1500 m.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-1-1', 'fz-1', 1, '1 km necha metr?', array['100 m','1000 m','10 000 m']::text[], 1, 'Kilo- degani 1000 marta. 1 km = 1000 m.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-1-2', 'fz-1', 2, '1 soat necha sekund?', array['60 s','600 s','3600 s']::text[], 2, '60 minut × 60 sekund = 3600 s.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-1-3', 'fz-1', 3, '0,5 kg necha gramm?', array['50 g','500 g','5000 g']::text[], 1, '1 kg = 1000 g, demak 0,5 kg = 500 g.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-2', 'fz', 2, true, 'Harakat va kuch', 'Kuch jismni tezlatadi, sekinlatadi yoki yo''nalishini o''zgartiradi.', 'F = m·a', 'Kuch = massa × tezlanish. Birligi: nyuton (N).', null, array[]::text[], array['Tezlik: bir sekundda qancha yo''l bosilgani (m/s).','Tezlanish: tezlik har sekundda qanchaga o''zgarayotgani.','Og''ir jismni tezlatish uchun kattaroq kuch kerak. Bu Nyutonning ikkinchi qonuni.']::text[], 'Bo''sh aravani itarish oson, to''la aravani itarish qiyin: massa katta, kuch ham ko''proq kerak.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-2-1', 'fz-2', 1, 'Massa 2 kg, tezlanish 3 m/s². Kuch qancha?', array['5 N','6 N','1,5 N']::text[], 1, 'F = m·a = 2·3 = 6 N.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-2-2', 'fz-2', 2, 'Tezlik 10 m/s. 5 sekundda qancha yo''l bosiladi?', array['2 m','15 m','50 m']::text[], 2, 's = v·t = 10·5 = 50 m.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-2-3', 'fz-2', 3, 'Kuchning birligi qaysi?', array['Joul','Nyuton','Vatt']::text[], 1, 'Kuch nyutonda (N) o''lchanadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-3', 'fz', 3, true, 'Energiya', 'Energiya ish bajarish qobiliyati. U yo''qolmaydi, faqat bir turdan boshqasiga o''tadi.', 'E = mgh', 'Balandlikdagi jism energiyasi. Tushganda harakat energiyasiga aylanadi.', null, array[]::text[], array['Kinetik energiya harakatdagi jismda bo''ladi.','Potensial energiya balandlikdagi yoki siqilgan jismda bo''ladi.','Energiya saqlanadi: chiroq elektr energiyasini yorug''lik va issiqlikka aylantiradi.']::text[], 'Velosipedda tepalikdan tushayotganingizda balandlik energiyasi tezlikka aylanadi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-3-1', 'fz-3', 1, 'Energiya haqida qaysi gap to''g''ri?', array['U yo''qolib ketadi','U bir turdan boshqasiga o''tadi','U faqat elektrda bo''ladi']::text[], 1, 'Energiya saqlanish qonuni: u yo''qolmaydi, faqat aylanadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-3-2', 'fz-3', 2, 'Energiyaning birligi qaysi?', array['Joul (J)','Amper (A)','Metr (m)']::text[], 0, 'Energiya va ish joulda o''lchanadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-3-3', 'fz-3', 3, 'Tepadan tushayotgan to''pda qaysi energiya ortadi?', array['Potensial','Kinetik','Hech biri']::text[], 1, 'Balandlik kamayadi, tezlik ortadi, demak kinetik energiya ortadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-4', 'fz', 4, true, 'Elektr toki', 'Tok bu simdagi zaryadlarning oqimi. Kuchlanish ularni itaradi, qarshilik esa to''sib turadi.', null, null, 'ohm', array[]::text[], array['Kuchlanish (U, voltda) quvurdagi suv bosimiga o''xshaydi.','Qarshilik (R, omda) quvurning torligiga o''xshaydi.','Tok kuchi (I, amperda) I = U / R. Bu Om qonuni.']::text[], 'Telefon quvvatlagichi 5 V beradi. Zaryad tezligi tok kuchiga bog''liq.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-4-1', 'fz-4', 1, 'U = 12 V, R = 4 Ω. Tok kuchi qancha?', array['3 A','48 A','8 A']::text[], 0, 'I = U / R = 12 / 4 = 3 A.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-4-2', 'fz-4', 2, 'Kuchlanish o''zgarmay, qarshilik ortsa, tok nima bo''ladi?', array['Ortadi','Kamayadi','O''zgarmaydi']::text[], 1, 'I = U / R: maxraj kattalashsa, tok kamayadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-4-3', 'fz-4', 3, 'Kuchlanishning birligi qaysi?', array['Volt','Om','Amper']::text[], 0, 'Kuchlanish voltda (V) o''lchanadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-5', 'fz', 5, false, 'Magnit maydon', 'Tok o''tayotgan sim atrofida magnit maydon paydo bo''ladi.', 'B', 'Magnit induksiyasi. Birligi: tesla (Tl).', null, array['fz-4']::text[], array['Magnitning shimoliy (N) va janubiy (S) qutblari bor.','Tok o''tayotgan sim kompas strelkasini buradi, demak tok magnit hosil qiladi.','Maydon kuchini B harfi bilan belgilaymiz.']::text[], 'Eshik qo''ng''irog''i va dinamik ichida tok magnitga aylanadi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-5-1', 'fz-5', 1, 'Sim atrofida magnit maydonni nima hosil qiladi?', array['Simning rangi','Simdagi tok','Simning uzunligi']::text[], 1, 'Harakatlanayotgan zaryadlar, ya''ni tok, magnit maydon hosil qiladi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-5-2', 'fz-5', 2, 'Ikki magnitning bir xil qutblari nima qiladi?', array['Tortishadi','Itarishadi','Ta''sir qilmaydi']::text[], 1, 'Bir xil qutblar itarishadi, har xil qutblar tortishadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-5-3', 'fz-5', 3, 'Magnit induksiyasining birligi qaysi?', array['Tesla','Gers','Nyuton']::text[], 0, 'B teslada (Tl) o''lchanadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-6', 'fz', 6, false, 'Elektromagnit induksiya', 'Magnit g''altakka nisbatan harakatlansa, g''altakda tok hosil bo''ladi. Magnit qancha tez harakatlansa, tok shuncha kuchli.', null, null, 'ind', array['fz-4','fz-5']::text[], array['G''altak orqali o''tayotgan magnit maydon miqdorini magnit oqimi (Φ) deymiz.','Oqim o''zgarsa, g''altakda EYuK, ya''ni kuchlanish paydo bo''ladi.','Faradey qonuni: ℰ = −ΔΦ/Δt. O''zgarish qanchalik tez bo''lsa, kuchlanish shuncha katta.']::text[], 'Elektr stansiyasidagi generator aynan shunday ishlaydi: magnit aylanadi va simda tok hosil bo''ladi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-6-1', 'fz-6', 1, 'Magnit g''altak ichida qimirlamay tursa, tok qanday bo''ladi?', array['Juda kuchli','Nolga teng','Teskari yo''nalishda']::text[], 1, 'Oqim o''zgarmayapti, shuning uchun induksiya toki ham yo''q.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-6-2', 'fz-6', 2, 'Magnitni tezroq harakatlantirsak, induksiya toki nima bo''ladi?', array['Kuchayadi','Kamayadi','Yo''qoladi']::text[], 0, 'Oqim tezroq o''zgaradi, demak EYuK va tok kattaroq.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-6-3', 'fz-6', 3, 'Faradey qonuni qaysi?', array['ℰ = −ΔΦ/Δt','F = m·a','I = U/R']::text[], 0, 'Induksiya EYuK oqimning o''zgarish tezligiga teng.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-7', 'fz', 7, false, 'Mexanik tebranishlar', 'Tebranish bu bir xil vaqtda qaytariladigan harakat. Arg''imchoq bunga misol.', 'T = 2π√(l/g)', 'Mayatnik davri ip uzunligiga bog''liq, yukning massasiga esa bog''liq emas.', null, array['fz-2','fz-3']::text[], array['Davr (T) bitta to''liq tebranishga ketgan vaqt.','Chastota (ν) bir sekunddagi tebranishlar soni: ν = 1/T, birligi gers (Hz).','Ip uzun bo''lsa, mayatnik sekinroq tebranadi.']::text[], 'Devor soatidagi mayatnik vaqtni aynan shu qonun bilan o''lchaydi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-7-1', 'fz-7', 1, 'Davr 0,5 s. Chastota qancha?', array['0,5 Hz','2 Hz','5 Hz']::text[], 1, 'ν = 1/T = 1/0,5 = 2 Hz.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-7-2', 'fz-7', 2, 'Mayatnik ipini uzaytirsak, davr nima bo''ladi?', array['Ortadi','Kamayadi','O''zgarmaydi']::text[], 0, 'T = 2π√(l/g): l kattalashsa, T ham kattalashadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-7-3', 'fz-7', 3, 'Yukni og''irroq qilsak, mayatnik davri nima bo''ladi?', array['Ortadi','Kamayadi','O''zgarmaydi']::text[], 2, 'Formulada massa yo''q, shuning uchun davr o''zgarmaydi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-8', 'fz', 8, false, 'Elektromagnit to''lqinlar', 'Radio, Wi‑Fi, yorug''lik va rentgen nurlari bir oilaga mansub. Ular faqat to''lqin uzunligi bilan farqlanadi.', 'c = λ·ν', 'Tezlik = to''lqin uzunligi × chastota. c ≈ 3·10⁸ m/s.', null, array['fz-5','fz-6']::text[], array['O''zgaruvchan elektr maydon magnit maydon hosil qiladi va aksincha.','Bu jarayon fazoda to''lqin bo''lib tarqaladi.','Barcha elektromagnit to''lqinlar vakuumda bir xil tezlikda, c bilan yuradi.']::text[], 'Telefoningiz qo''ng''iroq paytida minoraga elektromagnit to''lqin yuboradi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-8-1', 'fz-8', 1, 'Qaysi biri elektromagnit to''lqin EMAS?', array['Radio to''lqin','Tovush','Yorug''lik']::text[], 1, 'Tovush havo zarralarining tebranishi. U mexanik to''lqin.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-8-2', 'fz-8', 2, 'Elektromagnit to''lqinlarning vakuumdagi tezligi qancha?', array['340 m/s','3·10⁸ m/s','1000 km/s']::text[], 1, 'Yorug''lik tezligi c ≈ 300 000 km/s.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-8-3', 'fz-8', 3, 'Chastota ortsa, to''lqin uzunligi nima bo''ladi?', array['Ortadi','Kamayadi','O''zgarmaydi']::text[], 1, 'λ = c/ν: c o''zgarmas, ν ortsa λ kamayadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-9', 'fz', 9, false, 'Yorug''lik va optika', 'Yorug''lik to''g''ri chiziq bo''ylab tarqaladi, oynadan qaytadi va suvga kirganda sinadi.', 'n = c / v', 'Sindirish ko''rsatkichi: muhitda yorug''lik necha marta sekinlashadi.', null, array['fz-8']::text[], array['Qaytish: tushish burchagi qaytish burchagiga teng.','Sinish: yorug''lik boshqa muhitga o''tganda yo''nalishini o''zgartiradi.','Linza yorug''likni bir nuqtaga yig''adi. Ko''zoynak va kamera shunday ishlaydi.']::text[], 'Suvdagi qoshiq singan bo''lib ko''rinadi. Bu yorug''likning sinishi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-9-1', 'fz-9', 1, 'Suvda yorug''lik tezligi havodagidan qanday?', array['Kattaroq','Kichikroq','Bir xil']::text[], 1, 'Suvda n ≈ 1,33, shuning uchun yorug''lik sekinroq yuradi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-9-2', 'fz-9', 2, 'Tushish burchagi 30°. Qaytish burchagi qancha?', array['30°','60°','90°']::text[], 0, 'Qaytish qonuni: burchaklar teng.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-9-3', 'fz-9', 3, 'Ko''zoynakda nima ishlatiladi?', array['Linza','Magnit','Rezistor']::text[], 0, 'Linza yorug''likni sindirib, tasvirni to''g''rilaydi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-10', 'fz', 10, false, 'Kvant fizikasi: fotoeffekt', 'Yorug''lik mayda energiya bo''laklari, ya''ni fotonlardan iborat. Ular metalldan elektronlarni urib chiqaradi.', 'hν = A + mv²/2', 'Foton energiyasi = chiqish ishi + elektron energiyasi.', null, array['fz-3','fz-8']::text[], array['Foton energiyasi E = hν, ya''ni chastotaga bog''liq.','Agar hν chiqish ishi A dan kichik bo''lsa, elektron umuman chiqmaydi.','Yorug''likni kuchaytirish fotonlar sonini oshiradi, ularning energiyasini emas.']::text[], 'Quyosh panellari va avtomatik eshik datchiklari fotoeffektdan foydalanadi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-10-1', 'fz-10', 1, 'Elektron chiqishi nimaga bog''liq?', array['Yorug''lik chastotasiga','Faqat yorqinlikka','Metall rangiga']::text[], 0, 'Foton energiyasi hν. Chastota yetarli bo''lmasa, elektron chiqmaydi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-10-2', 'fz-10', 2, 'Foton energiyasi formulasi qaysi?', array['E = hν','E = mgh','E = U·I']::text[], 0, 'h Plank doimiysi, ν chastota.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-10-3', 'fz-10', 3, 'Yorug''lik yorqinroq bo''lsa, nima ortadi?', array['Fotonlar soni','Har bir foton energiyasi','Chiqish ishi']::text[], 0, 'Yorqinlik fotonlar sonini oshiradi, energiyasini emas.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('fz-11', 'fz', 11, false, 'Atom yadrosi', 'Atom markazida proton va neytronlardan iborat kichik yadro bor. Unda juda katta energiya yashiringan.', 'E = mc²', 'Massaning ozgina qismi ham ulkan energiyaga aylanadi.', null, array['fz-3']::text[], array['Yadro proton (+) va neytronlardan (zaryadsiz) iborat.','Radioaktivlik: beqaror yadro alfa, beta yoki gamma nur chiqarib parchalanadi.','Yarim yemirilish davri: yadrolarning yarmi parchalanishiga ketgan vaqt.']::text[], 'Atom elektr stansiyalari uran yadrosining bo''linishidan energiya oladi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-11-1', 'fz-11', 1, 'Yadro tarkibida nimalar bor?', array['Elektron va proton','Proton va neytron','Faqat elektron']::text[], 1, 'Elektronlar yadro atrofida aylanadi. Yadroda esa proton va neytron bor.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-11-2', 'fz-11', 2, 'Gamma nurlanish nima?', array['Elektromagnit nurlanish','Proton oqimi','Tovush']::text[], 0, 'Gamma nurlari juda qisqa to''lqinli elektromagnit nurlardir.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('fz-11-3', 'fz-11', 3, 'Yarim yemirilish davri 10 kun. 20 kundan keyin yadrolarning qancha qismi qoladi?', array['1/2','1/4','Hech biri']::text[], 1, 'Har 10 kunda yarmi qoladi: 1/2 · 1/2 = 1/4.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-1', 'km', 1, true, 'Modda va element', 'Hamma narsa moddalardan iborat. Moddalar esa 118 ta elementdan tuziladi.', 'H₂O', 'Suv: 2 ta vodorod va 1 ta kislorod atomi.', null, array[]::text[], array['Element: bir xil atomlardan iborat modda, masalan temir (Fe) yoki kislorod (O).','Birikma: turli elementlar birikkan modda, masalan suv yoki tuz.','Formuladagi kichik son atomlar sonini bildiradi: H₂O da H dan 2 ta bor.']::text[], 'Osh tuzi NaCl ikki elementdan iborat: natriy va xlor.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-1-1', 'km-1', 1, 'CO₂ da nechta kislorod atomi bor?', array['1','2','3']::text[], 1, 'O dan keyingi kichik 2 raqami ikkita kislorod atomini bildiradi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-1-2', 'km-1', 2, 'Qaysi biri element?', array['Suv','Temir','Tuz']::text[], 1, 'Temir (Fe) faqat bir xil atomlardan iborat.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-1-3', 'km-1', 3, 'H₂SO₄ da nechta turdagi element bor?', array['3','7','2']::text[], 0, 'H, S va O: 3 xil element.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-2', 'km', 2, true, 'Atom tuzilishi', 'Atom markazida yadro, atrofida elektronlar bor. Protonlar soni qaysi element ekanini belgilaydi.', null, null, 'atom', array[]::text[], array['Proton musbat (+), elektron manfiy (−), neytron zaryadsiz.','Protonlar soni tartib raqami bo''ladi: 6 proton bo''lsa uglerod.','Elektronlar qobiqlarda joylashadi: birinchisiga 2 ta, ikkinchisiga 8 ta sig''adi.']::text[], 'Har bir olmos va qalam grafiti 6 protonli uglerod atomlaridan tuzilgan.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-2-1', 'km-2', 1, 'Elementni nima belgilaydi?', array['Neytronlar soni','Protonlar soni','Atom rangi']::text[], 1, 'Protonlar soni o''zgarsa, element ham o''zgaradi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-2-2', 'km-2', 2, 'Elektronning zaryadi qanday?', array['Musbat','Manfiy','Zaryadsiz']::text[], 1, 'Elektron manfiy (−), proton musbat (+).')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-2-3', 'km-2', 3, 'Kislorodda 8 proton bor. Neytral atomda nechta elektron bor?', array['6','8','16']::text[], 1, 'Neytral atomda elektronlar soni protonlar soniga teng.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-3', 'km', 3, true, 'Davriy jadval', 'Jadvalda elementlar proton soni bo''yicha tartiblangan. Bir ustundagilar o''xshash xossaga ega.', 'Guruh · Davr', 'Ustun guruh, qator esa davr deyiladi.', null, array['km-2']::text[], array['Davr raqami elektron qobiqlar sonini bildiradi.','Guruh raqami tashqi qobiqdagi elektronlar sonini bildiradi.','Chapdagilar metallar, o''ng tepadagilar metallmaslar.']::text[], 'Natriy va kaliy bir guruhda. Ikkalasi ham suv bilan shiddatli reaksiyaga kirishadi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-3-1', 'km-3', 1, 'Uglerod (6 elektron) tashqi qobig''ida nechta elektron bor?', array['2','4','6']::text[], 1, '2 ta birinchi qobiqda, qolgan 4 tasi tashqi qobiqda.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-3-2', 'km-3', 2, 'Davr raqami nimani bildiradi?', array['Qobiqlar sonini','Neytronlar sonini','Massani']::text[], 0, 'Masalan, 2-davr elementlarida 2 ta qobiq bor.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-3-3', 'km-3', 3, 'Qaysi biri metall?', array['Natriy','Kislorod','Azot']::text[], 0, 'Natriy jadvalning chap tomonida, u metall.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-4', 'km', 4, true, 'Kimyoviy bog''', 'Atomlar tashqi qobig''ini to''ldirish uchun elektron almashadi yoki elektronni birgalikda ishlatadi.', 'H–H', 'Kovalent bog'': umumiy elektron jufti.', null, array['km-2','km-3']::text[], array['Kovalent bog''da atomlar elektronlarni birgalikda ishlatadi (H₂, CH₄).','Ion bog''da bir atom elektron beradi, ikkinchisi oladi (NaCl).','Uglerod 4 ta bog'' hosil qiladi. Shuning uchun organik moddalar juda ko''p.']::text[], 'Gaz plitadagi metan CH₄ da bitta uglerod to''rtta vodorod bilan bog''langan.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-4-1', 'km-4', 1, 'Uglerod odatda nechta bog'' hosil qiladi?', array['2','3','4']::text[], 2, 'Tashqi qobiqda 4 elektron bor, shuning uchun 4 ta bog'' hosil qiladi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-4-2', 'km-4', 2, 'NaCl da qanday bog'' bor?', array['Kovalent','Ion','Metall']::text[], 1, 'Natriy elektron beradi, xlor oladi: ion bog''.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-4-3', 'km-4', 3, 'H₂ molekulasida qanday bog'' bor?', array['Kovalent','Ion','Vodorod']::text[], 0, 'Ikki vodorod bitta umumiy elektron juftini ishlatadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-5', 'km', 5, true, 'Reaksiya tenglamalari', 'Reaksiyada atomlar yo''qolmaydi, faqat qayta guruhlanadi. Chap va o''ngda atomlar soni teng bo''ladi.', 'CH₄ + 2O₂ → CO₂ + 2H₂O', 'Metanning yonishi.', null, array['km-1']::text[], array['Chap tomonda boshlang''ich moddalar, o''ngda mahsulotlar.','Har bir element atomini ikki tomonda sanab chiqing.','Teng bo''lmasa, formulalar oldiga koeffitsiyent qo''yamiz.']::text[], 'Gaz yonganda karbonat angidrid va suv bug''i chiqadi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-5-1', 'km-5', 1, '2H₂ + O₂ → 2H₂O. O''ng tomonda nechta H atomi bor?', array['2','4','6']::text[], 1, '2 ta molekula × 2 ta H = 4 ta.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-5-2', 'km-5', 2, 'Reaksiyada atomlar bilan nima bo''ladi?', array['Yo''qoladi','Qayta guruhlanadi','Ko''payadi']::text[], 1, 'Massa saqlanish qonuni: atomlar faqat qayta joylashadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-5-3', 'km-5', 3, 'CH₄ + 2O₂ → CO₂ + 2H₂O. Chap tomonda nechta O atomi bor?', array['2','4','3']::text[], 1, '2 ta O₂ molekulasi × 2 = 4 ta kislorod.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-6', 'km', 6, false, 'Uglevodorodlar', 'Faqat uglerod va vodoroddan iborat moddalar. Gaz, benzin va plastmassaning asosi shular.', 'CₙH₂ₙ₊₂', 'Alkanlar formulasi. n = 1 bo''lsa CH₄ (metan).', null, array['km-4','km-5']::text[], array['Alkanlarda faqat oddiy bog''lar bor: metan, etan, propan.','Alkenlarda bitta qo''sh bog'' bor (C=C): etilen.','Nomi uglerod soniga qarab qo''yiladi: met‑ 1, et‑ 2, prop‑ 3, but‑ 4.']::text[], 'Zajigalkadagi gaz butan C₄H₁₀.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-6-1', 'km-6', 1, 'n = 3 bo''lsa, alkan formulasi qanday?', array['C₃H₆','C₃H₈','C₃H₄']::text[], 1, '2n+2 = 8, demak C₃H₈ (propan).')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-6-2', 'km-6', 2, 'Etilenda qanday bog'' bor?', array['Faqat oddiy bog''','Qo''sh bog'' C=C','Ion bog''']::text[], 1, 'Etilen alken, unda bitta qo''sh bog'' bor.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-6-3', 'km-6', 3, 'But- qo''shimchasi nechta uglerodni bildiradi?', array['2','3','4']::text[], 2, 'Met 1, et 2, prop 3, but 4.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-7', 'km', 7, false, 'Spirtlar va fenollar', 'Uglevodorodga −OH guruhi qo''shilsa, spirt hosil bo''ladi.', 'R–OH', 'Gidroksil guruhi spirtning belgisi.', null, array['km-4','km-6']::text[], array['Metanol CH₃OH zaharli, etanol C₂H₅OH esa tibbiyotda ishlatiladi.','−OH guruhi tufayli spirtlar suvda yaxshi eriydi.','Fenolda −OH benzol halqasiga bog''langan.']::text[], 'Dorixonadagi tibbiy spirt bu etanol.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-7-1', 'km-7', 1, 'Spirtning belgisi qaysi guruh?', array['−COOH','−OH','−NH₂']::text[], 1, '−OH, ya''ni gidroksil guruhi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-7-2', 'km-7', 2, 'Tibbiy spirt qaysi?', array['Metanol','Etanol','Fenol']::text[], 1, 'Metanol zaharli, tibbiyotda etanol ishlatiladi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-7-3', 'km-7', 3, 'Etanolning formulasi qaysi?', array['C₂H₅OH','CH₄','CH₃COOH']::text[], 0, 'Ikki uglerodli zanjir va −OH guruhi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-8', 'km', 8, false, 'Aldegid va karbon kislotalar', 'Spirt oksidlansa aldegid, aldegid oksidlansa kislota hosil bo''ladi.', 'R–COOH', 'Karboksil guruhi kislotaning belgisi.', null, array['km-7']::text[], array['Aldegidda −CHO guruhi bor, masalan formaldegid.','Karbon kislotada −COOH guruhi bor.','Kislota spirt bilan reaksiyaga kirishib, xushbo''y murakkab efir hosil qiladi.']::text[], 'Oshxonadagi sirka bu sirka kislotaning (CH₃COOH) suvdagi eritmasi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-8-1', 'km-8', 1, 'Sirka kislotaning formulasi qaysi?', array['CH₃OH','CH₃COOH','C₂H₆']::text[], 1, '−COOH guruhi bor, demak bu kislota.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-8-2', 'km-8', 2, 'Spirt oksidlansa, avval nima hosil bo''ladi?', array['Aldegid','Alkan','Oqsil']::text[], 0, 'Spirt → aldegid → karbon kislota.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-8-3', 'km-8', 3, 'Karboksil guruhi qaysi?', array['−COOH','−OH','−NH₂']::text[], 0, '−COOH karbon kislotalarning belgisi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-9', 'km', 9, false, 'Uglevodlar', 'Shakar, kraxmal va sellyuloza o''simliklar hosil qiladigan uglevodlardir.', 'C₆H₁₂O₆', 'Glukoza: tanamiz uchun asosiy yoqilg''i.', null, array['km-7']::text[], array['Monosaxaridlar oddiy shakarlar: glukoza, fruktoza.','Disaxaridlar ikkita bo''lakdan iborat: saxaroza, ya''ni qand.','Polisaxaridlar uzun zanjirlar: kraxmal (non, kartoshka) va sellyuloza (paxta).']::text[], 'Paxta tolasi deyarli toza sellyulozadan iborat.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-9-1', 'km-9', 1, 'Nondagi asosiy uglevod qaysi?', array['Kraxmal','Sellyuloza','Fruktoza']::text[], 0, 'Bug''doy unining asosiy qismi kraxmal.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-9-2', 'km-9', 2, 'Glukozaning formulasi qaysi?', array['C₆H₁₂O₆','C₁₂H₂₂O₁₁','CH₄']::text[], 0, 'C₁₂H₂₂O₁₁ bu saxaroza, ya''ni qand.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-9-3', 'km-9', 3, 'Paxta tolasi asosan nimadan iborat?', array['Kraxmal','Sellyuloza','Oqsil']::text[], 1, 'Paxta deyarli toza sellyuloza.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-10', 'km', 10, false, 'Aminlar va oqsillar', 'Aminokislotalar oqsillarning g''ishtlari. Ularda ham −NH₂, ham −COOH guruhi bor.', 'H₂N–CH₂–COOH', 'Glitsin: eng oddiy aminokislota.', null, array['km-4','km-8']::text[], array['Aminlarda −NH₂ guruhi bor.','Aminokislotalar peptid bog'' (−CO−NH−) orqali zanjirga ulanadi.','Uzun zanjir buralib oqsilni hosil qiladi: mushak, soch, fermentlar.']::text[], 'Tuxum qizdirilganda oqsil buzilib qotadi. Buni denaturatsiya deyiladi.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-10-1', 'km-10', 1, 'Aminokislotada qaysi guruhlar bor?', array['−OH va −CHO','−NH₂ va −COOH','Faqat −OH']::text[], 1, 'Amino guruh −NH₂ va karboksil guruh −COOH.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-10-2', 'km-10', 2, 'Aminokislotalarni qaysi bog'' ulaydi?', array['Peptid bog''','Ion bog''','Qo''sh bog''']::text[], 0, '−CO−NH− peptid bog''i.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-10-3', 'km-10', 3, 'Tuxum qizdirilganda oqsil bilan nima bo''ladi?', array['Denaturatsiyaga uchraydi','Shakarga aylanadi','Bug''lanadi']::text[], 0, 'Oqsil zanjiri buziladi va qotadi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.lessons (id, subject, num, foundation, title, gist, big_formula, big_note, sim, prereqs, steps, life)
values ('km-11', 'km', 11, false, 'Polimerlar', 'Polimer bu bir xil kichik bo''laklarning (monomerlarning) uzun zanjiri.', '(−CH₂−CH₂−)ₙ', 'Polietilen: minglab etilen bo''laklari.', null, array['km-6']::text[], array['Monomer: kichik molekula, masalan etilen CH₂=CH₂.','Polimerlanish: qo''sh bog'' ochilib, bo''laklar zanjirga ulanadi.','Tabiiy polimerlar (kraxmal, oqsil) va sun''iy polimerlar (polietilen, kapron) bor.']::text[], 'Sellofan paket polietilendan, kiyimdagi kapron esa sun''iy polimerdan qilingan.')
on conflict (id) do update set subject=excluded.subject, num=excluded.num, foundation=excluded.foundation, title=excluded.title,
  gist=excluded.gist, big_formula=excluded.big_formula, big_note=excluded.big_note, sim=excluded.sim,
  prereqs=excluded.prereqs, steps=excluded.steps, life=excluded.life, updated_at=now();
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-11-1', 'km-11', 1, 'Polietilen qaysi monomerdan olinadi?', array['Metan','Etilen','Glukoza']::text[], 1, 'Etilendagi C=C bog''i ochilib, uzun zanjir hosil bo''ladi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-11-2', 'km-11', 2, 'Qaysi biri tabiiy polimer?', array['Polietilen','Kraxmal','Kapron']::text[], 1, 'Kraxmalni o''simliklar hosil qiladi.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
insert into public.questions (id, lesson_id, num, prompt, options, answer, explain)
values ('km-11-3', 'km-11', 3, 'Polimerning kichik bo''lagi nima deyiladi?', array['Monomer','Polimer','Izomer']::text[], 0, 'Mono- bitta, poli- ko''p degani.')
on conflict (id) do update set prompt=excluded.prompt, options=excluded.options, answer=excluded.answer, explain=excluded.explain;
commit;
