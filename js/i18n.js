// Interfeys tillari: o'zbekcha (lotin) va ruscha.
import { store } from "./store.js";

export const LANGS = ["uz", "ru"];

const UZ_MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];

const DICT = {
  ru: {
    subj: { fz: "Физика", km: "Химия", mt: "Математика", it: "Информатика", hi: "История", en: "Английский" },
    subjAria: "Предмет", langAria: "Язык интерфейса", progTitle: "Пройдено уроков",
    theme: { auto: "Тема: как в системе", light: "Тема: светлая", dark: "Тема: тёмная" },
    iosHint: "Установите как приложение: в Safari нажмите <b>Поделиться</b> внизу экрана, затем выберите <b>На экран «Домой»</b>.",
    iosOk: "Понятно", loading: "Загрузка…",
    syncGuest: "Гость", syncPending: n => `Ждут отправки: ${n}`, syncSaved: "Сохранено",
    meAria: n => `Профиль: ${n}`, meLogin: "Вход и профиль", teachAria: "Панель учителя",
    sideBasics: "Основы: с нуля", sideGrade: "Темы 11 класса",
    kickBasics: "Основы", kickGrade: "11 класс", kickLesson: n => `урок ${n}`,
    pre: "Сначала нужно знать:", life: "В жизни",
    prev: "Предыдущий урок", next: "Следующий урок",
    result: "Результат", passed: "Урок пройден. Можно переходить к следующему.",
    failed: p => `Чтобы пройти урок, нужно минимум ${p} правильных ответа. Перечитайте шаги выше ещё раз.`,
    retry: "Пройти заново", nextLesson: t => `Дальше: ${t}`,
    check: "Проверьте себя", qOf: (i, n) => `Вопрос ${i} из ${n}`,
    right: "Верно!", wrong: "Пока нет.", nextQ: "Следующий вопрос", showRes: "Показать результат",
    stSending: "Отправляем результат…",
    stTeacher: "Результат сохранён на сервере. Учитель его видит.",
    stServer: "Результат сохранён на сервере. Чтобы его видел учитель, вступите в класс по коду в профиле.",
    stQueued: "Нет интернета: результат отправится, когда связь появится.",
    stGuest: "Вы гость: результат хранится только на этом устройстве. Войдите и вступите в класс, чтобы его видел учитель.",
    signIn: "Вход", signUp: "Регистрация",
    authLead: "С аккаунтом ваши результаты хранятся на сервере и открываются на любом устройстве.",
    login: "Логин", loginHint: "Строчные латинские буквы, цифры или _ (3–20 символов). Например: ali_11b",
    fullName: "Имя и фамилия", password: "Пароль", iAm: "Кто вы?",
    student: "Ученик", teacher: "Учитель",
    roleHintS: "Ученик проходит уроки и тесты. Результаты видит учитель его класса.",
    roleHintT: "Учитель создаёт классы, раздаёт код ученикам и видит результаты их тестов.",
    doSignIn: "Войти", doSignUp: "Создать аккаунт", wait: "Подождите…", asGuest: "Продолжить как гость",
    errLogin: "Логин: 3–20 строчных латинских букв, цифр или _.",
    errPass: "Пароль должен быть не короче 6 символов.", errName: "Введите имя и фамилию.",
    welcome: "Добро пожаловать", created: "Аккаунт создан",
    myResults: "Мои результаты",
    guestInfo: "Вы занимаетесь как гость. Результаты хранятся только на этом устройстве.",
    noServer: "Сервер не подключён: результаты хранятся на этом устройстве.",
    doneLessons: s => `${s}: пройдено уроков`, avg: "Средний результат",
    keep: "Не потеряйте результаты", keepText: "Создайте аккаунт: результаты с этого устройства тоже перейдут на сервер.",
    keepBtn: "Войти или зарегистрироваться",
    classes: "Классы", account: "Аккаунт", save: "Сохранить", out: "Выйти", saved: "Сохранено",
    shortName: "Слишком короткое имя", signedOut: "Вы вышли из аккаунта",
    codeFromTeacher: "Код от учителя", join: "Вступить", leave: "выйти",
    joinHint: "Учитель видит результаты тестов всех учеников своего класса.",
    noJoined: "Вы пока не состоите ни в одном классе.",
    joined: n => `Вы вступили в класс «${n}»`, left: "Вы вышли из класса", fullCode: "Введите код полностью",
    beTeacherH: "Вы учитель?",
    beTeacherP: "Переключите аккаунт в режим учителя, чтобы создавать классы и видеть результаты учеников.",
    beTeacherBtn: "Стать учителем", beTeacherDone: "Теперь вы учитель",
    openPanel: "Открыть панель учителя",
    panel: "Панель учителя",
    panelLead: "Сюда приходят результаты тестов учеников из ваших классов. Страница обновляется сама.",
    latest: "Последние результаты", refresh: "Обновить",
    noResults: "Результатов пока нет. Когда ученики пройдут тесты, они появятся здесь.",
    newBadge: "новое", newCount: n => `новых: ${n}`,
    newClass: "Название нового класса", classPh: "11 «Б»", createClass: "Создать класс",
    enterClassName: "Введите название класса", classCreated: c => `Класс создан. Код: ${c}`,
    code: "Код", studentsN: n => `Учеников: ${n}`, open: "Открыть",
    noTeachClasses: "Классов пока нет. Создайте класс и раздайте ученикам его код.",
    shareCode: "Ученики вводят этот код в профиле: «Классы» → «Код от учителя».",
    copy: "Копировать код", copied: "Код скопирован",
    thStudent: "Ученик", thDone: "Пройдено уроков", thAvg: "Средний", thTests: "Тестов",
    thWeak: "Трудный урок", thActive: "Активность",
    emptyClass: "В этот класс пока никто не вступил.",
    allClasses: "Все классы", backClass: "Назад к классу",
    testResults: "Результаты тестов", answers: "Ответы",
    chosen: "Ответ ученика", correctAns: "Правильный ответ",
    removeStudent: "Убрать из класса", removed: "Ученик убран из класса",
    passMark: "пройден", failMark: "не пройден", notFound: "Не найдено.",
    errs: {
      creds: "Неверный логин или пароль.", taken: "Этот логин занят. Выберите другой.",
      pass: "Пароль должен быть не короче 6 символов.", confirm: "Аккаунт ещё не подтверждён. Обратитесь к администратору.",
      cls: "Класс с таким кодом не найден.", teacher: "Это действие доступно только учителю.",
      net: "Нет интернета. Попробуйте позже.", rate: "Слишком много попыток. Повторите через минуту.", other: "Ошибка: ",
    },
    sim: {
      ohmAria: "Электрическая цепь из батареи, резистора и лампочки",
      U: "Напряжение U", R: "Сопротивление R", V: "В", Om: "Ом", A: "А",
      ohm: (U, R, I) => `Сила тока: <strong>I = ${U} / ${R} = ${I} А</strong>. Увеличьте напряжение — лампа загорится ярче.`,
      indAria: "Катушка, магнит и гальванометр", mag: "Положение магнита",
      auto: "Автодвижение", stop: "Остановить",
      indStart: "Двигайте магнит медленно, потом быстро и смотрите на стрелку.",
      indNone: "Магнит стоит или далеко от катушки: поток не меняется, <strong>тока нет</strong>.",
      indCur: (right, pct) => `Поток меняется: <strong>ток ${right ? "вправо" : "влево"}</strong>, сила ${pct}%. Смените направление — стрелка отклонится в другую сторону.`,
      atomAria: "Модель атома: ядро и электронные оболочки",
      p: "Протоны", n: "Нейтроны", e: "Электроны",
      el: ["", "Водород", "Гелий", "Литий", "Бериллий", "Бор", "Углерод", "Азот", "Кислород", "Фтор", "Неон"],
      atom: (nm, sy, p, m, q) => `Это <strong>${nm} (${sy})</strong>, порядковый номер ${p}, масса ≈ ${m}. ${q === 0 ? "Атом нейтрален." : `Это ион с зарядом ${q > 0 ? "+" : "−"}${Math.abs(q)}.`} Красные шарики — протоны, серые — нейтроны, зелёные — электроны.`,
    },
  },

  uz: {
    subj: { fz: "Fizika", km: "Kimyo", mt: "Matematika", it: "Informatika", hi: "Tarix", en: "Ingliz tili" },
    subjAria: "Fan", langAria: "Interfeys tili", progTitle: "O'tilgan darslar",
    theme: { auto: "Mavzu: tizimdagidek", light: "Mavzu: yorug'", dark: "Mavzu: tungi" },
    iosHint: "Ilova sifatida o'rnating: Safari'da pastdagi <b>Ulashish</b> tugmasini bosing, keyin <b>Bosh ekranga qo'shish</b> ni tanlang.",
    iosOk: "Tushunarli", loading: "Yuklanmoqda…",
    syncGuest: "Mehmon", syncPending: n => `Yuborilishi kutilmoqda: ${n}`, syncSaved: "Saqlandi",
    meAria: n => `Profil: ${n}`, meLogin: "Kirish va profil", teachAria: "Ustoz paneli",
    sideBasics: "Asoslar: noldan", sideGrade: "11-sinf mavzulari",
    kickBasics: "Asoslar", kickGrade: "11-sinf", kickLesson: n => `${n}-dars`,
    pre: "Avval bilish kerak:", life: "Hayotda",
    prev: "Oldingi dars", next: "Keyingi dars",
    result: "Natija", passed: "Dars o'tildi. Keyingisiga o'tishingiz mumkin.",
    failed: p => `Darsdan o'tish uchun kamida ${p} ta to'g'ri javob kerak. Yuqoridagi qadamlarni yana bir bor o'qib chiqing.`,
    retry: "Qaytadan topshirish", nextLesson: t => `Keyingisi: ${t}`,
    check: "O'zingizni tekshiring", qOf: (i, n) => `Savol ${i} / ${n}`,
    right: "To'g'ri!", wrong: "Noto'g'ri.", nextQ: "Keyingi savol", showRes: "Natijani ko'rish",
    stSending: "Natija yuborilmoqda…",
    stTeacher: "Natija serverga saqlandi. Ustozingiz uni ko'radi.",
    stServer: "Natija serverga saqlandi. Ustozingiz ko'rishi uchun profilda kod orqali sinfga qo'shiling.",
    stQueued: "Internet yo'q: aloqa paydo bo'lganda natija yuboriladi.",
    stGuest: "Siz mehmonsiz: natija faqat shu qurilmada saqlanadi. Ustozingiz ko'rishi uchun kiring va sinfga qo'shiling.",
    signIn: "Kirish", signUp: "Ro'yxatdan o'tish",
    authLead: "Hisob bilan natijalaringiz serverda saqlanadi va istalgan qurilmada ochiladi.",
    login: "Login", loginHint: "Kichik lotin harflari, raqamlar yoki _ (3–20 belgi). Masalan: ali_11b",
    fullName: "Ism va familiya", password: "Parol", iAm: "Siz kimsiz?",
    student: "O'quvchi", teacher: "Ustoz",
    roleHintS: "O'quvchi darslar va testlardan o'tadi. Natijalarini sinf ustozi ko'radi.",
    roleHintT: "Ustoz sinf ochadi, o'quvchilarga kod beradi va ularning test natijalarini ko'radi.",
    doSignIn: "Kirish", doSignUp: "Hisob ochish", wait: "Kuting…", asGuest: "Mehmon sifatida davom etish",
    errLogin: "Login: 3–20 ta kichik lotin harfi, raqam yoki _.",
    errPass: "Parol kamida 6 belgidan iborat bo'lishi kerak.", errName: "Ism va familiyani kiriting.",
    welcome: "Xush kelibsiz", created: "Hisob ochildi",
    myResults: "Mening natijalarim",
    guestInfo: "Siz mehmon sifatida o'qiyapsiz. Natijalar faqat shu qurilmada saqlanadi.",
    noServer: "Server ulanmagan: natijalar shu qurilmada saqlanadi.",
    doneLessons: s => `${s}: o'tilgan darslar`, avg: "O'rtacha natija",
    keep: "Natijalaringizni yo'qotmang", keepText: "Hisob oching: shu qurilmadagi natijalar ham serverga o'tadi.",
    keepBtn: "Kirish yoki ro'yxatdan o'tish",
    classes: "Sinflar", account: "Hisob", save: "Saqlash", out: "Chiqish", saved: "Saqlandi",
    shortName: "Ism juda qisqa", signedOut: "Hisobdan chiqdingiz",
    codeFromTeacher: "Ustozdan olingan kod", join: "Qo'shilish", leave: "chiqish",
    joinHint: "Ustoz o'z sinfidagi barcha o'quvchilarning test natijalarini ko'radi.",
    noJoined: "Siz hali hech qaysi sinfga qo'shilmagansiz.",
    joined: n => `«${n}» sinfiga qo'shildingiz`, left: "Sinfdan chiqdingiz", fullCode: "Kodni to'liq kiriting",
    beTeacherH: "Siz ustozmisiz?",
    beTeacherP: "Sinf ochish va o'quvchilar natijalarini ko'rish uchun hisobni ustoz rejimiga o'tkazing.",
    beTeacherBtn: "Ustoz rejimiga o'tish", beTeacherDone: "Endi siz ustozsiz",
    openPanel: "Ustoz panelini ochish",
    panel: "Ustoz paneli",
    panelLead: "Bu yerga sinflaringizdagi o'quvchilarning test natijalari keladi. Sahifa o'zi yangilanadi.",
    latest: "Oxirgi natijalar", refresh: "Yangilash",
    noResults: "Hozircha natijalar yo'q. O'quvchilar test topshirganda shu yerda paydo bo'ladi.",
    newBadge: "yangi", newCount: n => `yangi: ${n}`,
    newClass: "Yangi sinf nomi", classPh: "11-B", createClass: "Sinf ochish",
    enterClassName: "Sinf nomini kiriting", classCreated: c => `Sinf ochildi. Kod: ${c}`,
    code: "Kod", studentsN: n => `O'quvchilar: ${n}`, open: "Ochish",
    noTeachClasses: "Hozircha sinf yo'q. Sinf oching va kodini o'quvchilarga tarqating.",
    shareCode: "O'quvchilar bu kodni profilda kiritadi: «Sinflar» → «Ustozdan olingan kod».",
    copy: "Kodni nusxalash", copied: "Kod nusxalandi",
    thStudent: "O'quvchi", thDone: "O'tilgan darslar", thAvg: "O'rtacha", thTests: "Testlar",
    thWeak: "Qiyin dars", thActive: "Faollik",
    emptyClass: "Bu sinfga hali hech kim qo'shilmagan.",
    allClasses: "Barcha sinflar", backClass: "Sinfga qaytish",
    testResults: "Test natijalari", answers: "Javoblar",
    chosen: "O'quvchi javobi", correctAns: "To'g'ri javob",
    removeStudent: "Sinfdan chiqarish", removed: "O'quvchi sinfdan chiqarildi",
    passMark: "o'tdi", failMark: "o'tmadi", notFound: "Topilmadi.",
    errs: {
      creds: "Login yoki parol noto'g'ri.", taken: "Bu login band. Boshqasini tanlang.",
      pass: "Parol kamida 6 belgidan iborat bo'lishi kerak.", confirm: "Hisob hali tasdiqlanmagan. Administratorga murojaat qiling.",
      cls: "Bunday kodli sinf topilmadi.", teacher: "Bu amal faqat ustoz uchun.",
      net: "Internet yo'q. Keyinroq urinib ko'ring.", rate: "Urinishlar juda ko'p. Bir daqiqadan keyin qaytaring.", other: "Xato: ",
    },
    sim: {
      ohmAria: "Batareya, rezistor va lampochkadan iborat elektr zanjiri",
      U: "Kuchlanish U", R: "Qarshilik R", V: "V", Om: "Om", A: "A",
      ohm: (U, R, I) => `Tok kuchi: <strong>I = ${U} / ${R} = ${I} A</strong>. Kuchlanishni oshiring — lampa yorqinroq yonadi.`,
      indAria: "G'altak, magnit va galvanometr", mag: "Magnit holati",
      auto: "Avtoharakat", stop: "To'xtatish",
      indStart: "Magnitni avval sekin, keyin tez harakatlantiring va strelkaga qarang.",
      indNone: "Magnit turibdi yoki g'altakdan uzoqda: oqim o'zgarmaydi, <strong>tok yo'q</strong>.",
      indCur: (right, pct) => `Oqim o'zgarmoqda: <strong>tok ${right ? "o'ngga" : "chapga"}</strong>, kuchi ${pct}%. Yo'nalishni o'zgartiring — strelka boshqa tomonga og'adi.`,
      atomAria: "Atom modeli: yadro va elektron qobiqlar",
      p: "Protonlar", n: "Neytronlar", e: "Elektronlar",
      el: ["", "Vodorod", "Geliy", "Litiy", "Berilliy", "Bor", "Uglerod", "Azot", "Kislorod", "Ftor", "Neon"],
      atom: (nm, sy, p, m, q) => `Bu <strong>${nm} (${sy})</strong>, tartib raqami ${p}, massasi ≈ ${m}. ${q === 0 ? "Atom neytral." : `Bu ${q > 0 ? "+" : "−"}${Math.abs(q)} zaryadli ion.`} Qizil sharchalar — protonlar, kulranglari — neytronlar, yashillari — elektronlar.`,
    },
  },
};

function detect() {
  const s = store.get().lang;
  if (LANGS.includes(s)) return s;
  return /^uz/i.test(navigator.language || "") ? "uz" : "ru";
}

let lang = detect();
export const getLang = () => lang;
export function setLang(l) {
  if (!LANGS.includes(l)) return;
  lang = l;
  store.set({ lang: l });
  document.documentElement.lang = l;
}
document.documentElement.lang = lang;

// t("key") yoki t("key", arg): qiymat funksiya bo'lsa, argumentlar bilan chaqiriladi
export function t(key, ...args) {
  const v = key.split(".").reduce((o, k) => o?.[k], DICT[lang]) ?? key.split(".").reduce((o, k) => o?.[k], DICT.ru);
  return typeof v === "function" ? v(...args) : v ?? key;
}

// Sana: "14 декабря, 14:05" / "14-dekabr, 14:05"
export function fmtDate(iso, withTime = false) {
  const d = new Date(iso);
  const time = withTime ? `, ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}` : "";
  if (lang === "uz") return `${d.getDate()}-${UZ_MONTHS[d.getMonth()]}${time}`;
  return d.toLocaleDateString("ru-RU", { day: "numeric", month: "long" }) + time;
}
