# Oson fan

Fizika va kimyoni noldan 11-sinf darajasigacha o'rgatadigan ilova. Ilova tili: rus tili. Telefon, planshet va kompyuterda ishlaydi. iPhone'da bosh ekranga qo'shilsa, oddiy ilova kabi ochiladi va internetsiz ham ishlaydi.

- **Frontend:** PWA (HTML, CSS, JS modullari). Yig'ish (build) bosqichi kerak emas.
- **Backend:** Supabase: Postgres, Auth, RLS va RPC funksiyalari.
- **Dizayn tizimi:** yorug' va tungi mavzu, `css/tokens.css`; shriftlar Unbounded (sarlavha) va Golos Text (matn). Namuna sahifa: `design.html`.

## Imkoniyatlar

| | |
|---|---|
| Darslar | 22 ta dars (fizika 11, kimyo 11): poydevor darslar va 11-sinf mavzulari, har birida 3 tadan savol |
| Interaktiv modellar | Om qonuni, elektromagnit induksiya, atom yasash |
| Hisob | Login va parol orqali (email shart emas), mehmon rejimi ham bor |
| Natijalar | Server tekshiradi (`submit_quiz`). Internet bo'lmasa, navbatda saqlanadi va keyin yuboriladi |
| O'qituvchi | Sinf ochadi, o'quvchilarga 6 belgili kod beradi va har bir o'quvchining natijasini ko'radi |
| Mavzu | Tizim bo'yicha, yorug' yoki tungi (sarlavhadagi tugma) |
| Oflayn | Service worker ilova fayllarini keshda saqlaydi |

## Joriy holat

- Supabase loyihasi: `rzjccqtnuvzegpekkthc` ("Fizika Dars" tashkiloti). Sxema, huquqlar va 22 ta dars yuklangan, email tasdiqlash o'chirilgan.
- `js/config.js` shu loyihaga ulangan.
- Sinov hisoblari: `sinov_oquvchi` (o'quvchi) va `sinov_ustoz` (o'qituvchi, "11-B sinov" sinfi bilan). Parollari `.env.test` faylida, u gitga kirmaydi. Haqiqiy foydalanishdan oldin bu hisoblarni Authentication → Users bo'limidan o'chirib tashlang.

## 1. Supabase'ni sozlash (yangi loyiha uchun)

1. [supabase.com](https://supabase.com) da yangi loyiha oching.
2. **SQL Editor**da ketma-ket ishga tushiring:
   - `supabase/migrations/20261212000000_init.sql`: jadvallar, RLS va funksiyalar;
   - `supabase/seed.sql`: darslar va savollar.

   Supabase CLI bilan ham bo'ladi: `supabase link` → `supabase db push` → `psql ... -f supabase/seed.sql`.
3. **Authentication → Sign In / Providers → Email**: **Confirm email** ni o'chiring. O'quvchilar login bilan kiradi, ichki email (`login@osonfan.app`) faqat texnik maqsadda ishlatiladi.
4. **Project Settings → API** dan `Project URL` va `anon public` kalitni oling va `js/config.js` ga yozing:
   ```js
   export const CONFIG = { url: "https://xxxx.supabase.co", anonKey: "eyJ...", emailDomain: "osonfan.app" };
   ```
   `anon` kalit ochiq kalit, uni brauzerga berish xavfsiz. `service_role` kalitni hech qachon bu faylga yozmang.

### O'qituvchi tayinlash

O'qituvchi ilovada oddiy hisob ochadi. Keyin administrator SQL Editor'da quyidagini bajaradi:
```sql
update public.profiles set role = 'teacher' where username = 'ustoz_login';
```
O'quvchi o'zini o'qituvchi qila olmaydi: rol ustuniga yozish huquqi yopiq.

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

1. `js/data.js` ni tahrirlang.
2. `npm run seed` ni ishga tushiring: `supabase/seed.sql` qayta yasaladi.
3. `seed.sql` ni SQL Editor'da qayta ishga tushiring. Mavjud yozuvlar yangilanadi, o'quvchi natijalari saqlanib qoladi.

Ilova darslarni serverdan o'qiydi. Server ishlamasa, keshdagi yoki `data.js` dagi nusxadan foydalanadi.

## Backend testlari

`tests/db.test.mjs` sxemani PGlite'da (WASM Postgres) tekshiradi. Bunda migratsiya, seed, RLS, `submit_quiz`, sinflar va hisobot sinovdan o'tadi.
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
js/app.js             ekranlar va yo'naltirish
js/api.js             Supabase, oflayn navbat
js/store.js           qurilmadagi holat
js/sims.js            interaktiv modellar
js/data.js            darslar mazmuni
js/config.js          Supabase sozlamalari
sw.js                 oflayn kesh
supabase/migrations/  sxema
supabase/seed.sql     darslar (data.js dan avtomatik yasaladi)
```
