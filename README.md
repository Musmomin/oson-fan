# Oson fan

Fizika, kimyo, matematika, informatika, tarix va ingliz tilini noldan 11-sinf darajasigacha o'rgatadigan ilova. Ilova ikki tilli: o'zbekcha (lotin) va ruscha, sarlavhadagi `UZ | RU` tugmasi bilan almashtiriladi. Telefon, planshet va kompyuterda ishlaydi. iPhone'da bosh ekranga qo'shilsa, oddiy ilova kabi ochiladi va internetsiz ham ishlaydi.

- **Frontend:** PWA (HTML, CSS, JS modullari). Yig'ish (build) bosqichi kerak emas.
- **Backend:** Supabase: Postgres, Auth, RLS va RPC funksiyalari.
- **Dizayn tizimi:** yorug' va tungi mavzu, `css/tokens.css`; shriftlar Unbounded (sarlavha) va Golos Text (matn). Namuna sahifa: `design.html`.

## Imkoniyatlar

| | |
|---|---|
| Darslar | 46 ta dars: fizika 11, kimyo 11, matematika 6, informatika 6, tarix 6, ingliz tili 6. Har birida 3 tadan savol, ikki tilda |
| Interaktiv modellar | Om qonuni, elektromagnit induksiya, atom yasash |
| Hisob | Login va parol orqali (email shart emas), mehmon rejimi ham bor |
| Natijalar | Server tekshiradi (`submit_quiz`). Internet bo'lmasa, navbatda saqlanadi va keyin yuboriladi |
| Ustoz | Ro'yxatdan o'tishda «Ustoz» rolini tanlaydi (yoki profilda «Ustoz rejimiga o'tish»). Sinf ochadi, o'quvchilarga 6 belgili kod beradi. «Ustoz paneli» (`#ustoz`): yangi test natijalari lentasi (30 soniyada yangilanadi, sarlavhada yangi natijalar soni), sinf jadvali va har bir o'quvchining har bir savolga bergan javobi |
| Til | O'zbekcha va ruscha: interfeys, darslar, testlar va modellar |
| Mavzu | Tizim bo'yicha, yorug' yoki tungi (sarlavhadagi tugma) |
| Oflayn | Service worker ilova fayllarini keshda saqlaydi |

## Joriy holat

- Supabase loyihasi: `rzjccqtnuvzegpekkthc` ("Fizika Dars" tashkiloti). Sxema, huquqlar va 22 ta dars yuklangan, email tasdiqlash o'chirilgan.
- `js/config.js` shu loyihaga ulangan.
- **2026-12-14:** `20261214000000_subjects_i18n_teacher.sql` migratsiyasi va yangi `seed.sql` hali serverda bajarilmagan. Avval ularni bajaring, keyin saytni yangilang.
- Sinov hisoblari: `sinov_oquvchi` (o'quvchi) va `sinov_ustoz` (o'qituvchi, "11-B sinov" sinfi bilan). Parollari `.env.test` faylida, u gitga kirmaydi. Haqiqiy foydalanishdan oldin bu hisoblarni Authentication → Users bo'limidan o'chirib tashlang.

## 1. Supabase'ni sozlash (yangi loyiha uchun)

1. [supabase.com](https://supabase.com) da yangi loyiha oching.
2. **SQL Editor**da ketma-ket ishga tushiring:
   - `supabase/migrations/20261212000000_init.sql`: jadvallar, RLS va funksiyalar;
   - `supabase/migrations/20261214000000_subjects_i18n_teacher.sql`: yangi fanlar, tarjimalar, `results` jadvali, ustoz funksiyalari;
   - `supabase/seed.sql`: darslar va savollar.

   Supabase CLI bilan ham bo'ladi: `supabase link` → `supabase db push` → `psql ... -f supabase/seed.sql`.
3. **Authentication → Sign In / Providers → Email**: **Confirm email** ni o'chiring. O'quvchilar login bilan kiradi, ichki email (`login@osonfan.app`) faqat texnik maqsadda ishlatiladi.
4. **Project Settings → API** dan `Project URL` va `anon public` kalitni oling va `js/config.js` ga yozing:
   ```js
   export const CONFIG = { url: "https://xxxx.supabase.co", anonKey: "eyJ...", emailDomain: "osonfan.app" };
   ```
   `anon` kalit ochiq kalit, uni brauzerga berish xavfsiz. `service_role` kalitni hech qachon bu faylga yozmang.

### Ustoz hisobi

Ustoz ro'yxatdan o'tishda «Ustoz» ni tanlaydi. Bu xavfsiz: ustoz faqat o'z sinfiga kod bilan qo'shilgan o'quvchilarning natijalarini ko'radi. Rol ustuniga to'g'ridan yozish yopiq, rol faqat ro'yxatdan o'tishda yoki `become_teacher()` orqali o'zgaradi.

## 2. Lokal ishga tushirish

```bash
npm run dev        # yoki: python -m http.server 5173
```
Keyin brauzerda `http://localhost:5173` ni oching. `config.js` bo'sh bo'lsa, ilova mehmon rejimida ishlaydi.

## 3. Internetga chiqarish (GitHub Pages)

Hamma fayllar statik, shuning uchun istalgan statik hostingga qo'yish mumkin: GitHub Pages, Cloudflare Pages yoki Netlify. HTTPS shart, chunki iPhone'da service worker faqat HTTPS'da ishlaydi.

```bash
git push origin main
# GitHub → Settings → Pages → Branch: main, / (root)
```

## 4. iPhone'ga o'rnatish

1. Saytni **Safari**da oching.
2. Pastdagi **Ulashish** tugmasini bosing.
3. **Bosh ekranga qo'shish** ni tanlang.

Ilova to'liq ekranda ochiladi, ekran chekkalari (notch, Dynamic Island) hisobga olingan va internetsiz ham ishlaydi.

## Darslarni o'zgartirish

1. Fizika va kimyo: `js/data.js` (ruscha) va `js/data-uz.js` (o'zbekcha). Boshqa fanlar: `js/data-more.js` (ikki tilda).
2. `npm run seed` ni ishga tushiring: `supabase/seed.sql` qayta yasaladi.
3. `seed.sql` ni SQL Editor'da qayta ishga tushiring. Mavjud yozuvlar yangilanadi, o'quvchi natijalari saqlanib qoladi.

Ilova darslarni serverdan o'qiydi. Server ishlamasa, keshdagi yoki `data.js` dagi nusxadan foydalanadi.

## Backend testlari

`tests/db.test.mjs` sxemani PGlite'da (WASM Postgres) tekshiradi: ikkala migratsiya (eski natijalarni ko'chirish va qayta ishga tushirish ham), seed, RLS, `submit_quiz`, ustoz roli, `teacher_results`, sinflar va hisobot.
```bash
npm i -D @electric-sql/pglite@0.2.17
node tests/db.test.mjs
```

## Fayllar

```
index.html            ilova
design.html           dizayn tizimi namunasi
css/tokens.css        ranglar, shrift, oraliqlar (yorug' va tungi)
css/app.css           komponentlar
js/app.js             ekranlar, yo'naltirish, ustoz paneli
js/i18n.js            interfeys matnlari (uz, ru)
js/api.js             Supabase, oflayn navbat
js/store.js           qurilmadagi holat
js/sims.js            interaktiv modellar
js/data.js            fizika va kimyo (ruscha) + barcha darslarni yig'adi
js/data-uz.js         fizika va kimyoning o'zbekcha matni
js/data-more.js       matematika, informatika, tarix, ingliz tili (ikki tilda)
js/config.js          Supabase sozlamalari
sw.js                 oflayn kesh
supabase/migrations/  sxema
supabase/seed.sql     darslar (data.js dan avtomatik yasaladi)
```
