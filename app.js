const RESUMES = {
  uz: "assets/BiloliddinResume_UZ.pdf",
  en: "assets/BiloliddinResume_EN.pdf",
  ru: "assets/BiloliddinResume_RU.pdf"
};

const FNAMES = {
  uz: "BiloliddinResume_UZ.pdf",
  en: "BiloliddinResume_EN.pdf",
  ru: "BiloliddinResume_RU.pdf"
};

const CATEGORIES = {
  all: { uz: "Hammasi", en: "All", ru: "Все" },
  platform: { uz: "Platforma", en: "Platforms", ru: "Платформы" },
  ai: { uz: "AI", en: "AI & Tools", ru: "AI" },
  game: { uz: "O'yin", en: "Games", ru: "Игры" }
};

const PROJECTS = [
  {
    slug: "jahon-bozori",
    name: "Jahon Bozori",
    cat: "platform",
    demo: "https://jahon-bozorii.vercel.app",
    github: "https://github.com/rahimjonov-j/Hengtai-savdo",
    desc: {
      uz: "Hengtai Group uchun bo‘limlar, do‘kon va rastalarni boshqarishga mo‘ljallangan ichki savdo platformasi.",
      en: "Internal retail management platform for Hengtai Group to organize departments, shops, and stalls.",
      ru: "Внутренняя торговая платформа для Hengtai Group для управления отделами, магазинами и прилавками."
    }
  },
  {
    slug: "operatorlar24",
    name: "Operatorlar24",
    cat: "platform",
    demo: "https://operatorlar24-landing.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/IshJadvali",
    desc: {
      uz: "O‘zbekiston24 kanali operatorlari uchun ish jadvallarini boshqarish platformasi.",
      en: "Work schedule management platform built for O'zbekiston24 TV channel operators.",
      ru: "Платформа управления рабочими графиками для операторов телеканала O'zbekiston24."
    }
  },
  {
    slug: "kotiba-ai",
    name: "Kotiba AI",
    cat: "ai",
    demo: "https://ai-kotiba.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/ai-kotiba",
    desc: {
      uz: "Eslatmalar, rejalar va vazifalarni boshqarish uchun aqlli yordamchi.",
      en: "Smart personal assistant for managing reminders, schedules, and daily tasks.",
      ru: "Умный помощник для управления напоминаниями, планами и задачами."
    }
  },
  {
    slug: "resume-builder",
    name: "Resume Builder",
    cat: "ai",
    demo: "https://biloliddin-resume-builder.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/Resume-Builder",
    desc: {
      uz: "Professional CV va rezyumeni tez, qulay tarzda yaratish platformasi.",
      en: "Platform for creating clean, professional CVs and resumes quickly and easily.",
      ru: "Платформа для быстрого и удобного создания профессионального резюме и CV."
    }
  },
  {
    slug: "math-game",
    name: "Math Game",
    cat: "game",
    demo: "https://biloliddin-math-game.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/Math-game",
    desc: {
      uz: "3–10 yoshli bolalar uchun qiziqarli matematik o‘yin.",
      en: "Fun, interactive math learning game designed for children aged 3–10.",
      ru: "Увлекательная математическая игра для детей 3–10 лет."
    }
  },
  {
    slug: "don-don-ziki",
    name: "Don don ziki",
    cat: "game",
    demo: "https://biloliddin-don-don-ziki.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/don-don-ziki",
    desc: {
      uz: "Bolalik xotiralarini qaytaradigan nostalgik o‘yinning online versiyasi.",
      en: "Online edition of the classic childhood rock-paper-scissors game.",
      ru: "Онлайн-версия ностальгической игры детства «камень, ножницы, бумага»."
    }
  },
  {
    slug: "iron-man",
    name: "Iron Man",
    cat: "platform",
    demo: "https://iron-man-main-ecru.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/iron-man",
    desc: {
      uz: "Iron Man mavzusidagi kinematik animatsiyalar va smooth-scroll effektlariga ega landing sahifa.",
      en: "Iron Man themed landing page featuring cinematic animations and smooth-scroll effects.",
      ru: "Лендинг по мотивам Iron Man с кинематографичной анимацией и плавным скроллом."
    }
  }
];

const EXPERIENCE = [
  {
    slug: "zamon-agency",
    url: "https://github.com/zaynobiddinovbiloliddin",
    period: {
      uz: "2026.04.28 - 8.12.2026",
      en: "2026.04.28 - 8.12.2026",
      ru: "28.04.2026 - 8.12.2026"
    },
    desc: {
      uz: "Zamon Agency’da Frontend dasturchi sifatida real mijozlar loyihalari va zamonaviy web interfeyslar ustida ishladim.",
      en: "Worked as a Frontend Developer at Zamon Agency building client products and modern web interfaces.",
      ru: "Работал Frontend-разработчиком в Zamon Agency над реальными клиентскими проектами и веб-интерфейсами."
    }
  },
  {
    slug: "najot-talim",
    url: "https://najottalim.uz",
    period: {
      uz: "2025.09.09 - 2026.04.27",
      en: "2025.09.09 - 2026.04.27",
      ru: "09.09.2025 - 27.04.2026"
    },
    desc: {
      uz: "Frontend ReactJS yo‘nalishini tamomlab, komponent arxitekturasi va amaliy web ilovalar yaratishni o‘rgandim.",
      en: "Completed the Frontend ReactJS program, mastering component architecture and practical web applications.",
      ru: "Завершил курс Frontend ReactJS, освоив компонентную архитектуру и разработку веб-приложений."
    }
  },
  {
    slug: "quva-texnikum",
    url: "https://github.com/zaynobiddinovbiloliddin",
    period: {
      uz: "2024.09.03 - 2026.06.25",
      en: "2024.09.03 - 2026.06.25",
      ru: "03.09.2024 - 25.06.2026"
    },
    desc: {
      uz: "Quva 1-sonli Texnikumda tahsil olib, texnik fikrlash va amaliy loyihalarda ishlash tajribasini oshirdim.",
      en: "Studied at Quva Vocational College No. 1, strengthening technical problem-solving and teamwork.",
      ru: "Обучался в Кувинском техникуме №1, развивая технические навыки и командную работу."
    }
  }
];

const MONTHS = {
  uz: ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  ru: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"]
};

const T = {
  uz: {
    role: "frontend dasturchi",
    tagLead: "Har bir satr kod —",
    tagHighlight: "bitta savol",
    tagTail: ". Powered by",
    musicOff: "Ovoz",
    musicOn: "Pauza",
    projTitle: "/Loyihalar-mi?",
    expTitle: "/Tajriba-mi?",
    skillsTitleHTML: 'Nimalarni <span>bilasiz?</span>',
    skillsNote: "Bularning hammasi oddiy vosita. Asosiysi — toza kod, tezlik va foydalanuvchiga qulay interfeys qurish.",
    kaminaTitle: "Kamina",
    kaminaHTML: '/men <span class="accent-green">biloliddin</span>. farg‘onalik frontend dasturchiman. Najot Ta’lim va Quva 1-sonli Texnikum bitiruvchisiman. Har bir loyiha — yangi kashfiyot.',
    contactTitleHTML: '<span>23/6</span> aloqa markazi',
    msgBtn: "Xabar",
    copied: "Nusxalandi: Zaynobiddinofficel@gmail.com",
    emailHint: "Zaynobiddinofficel@gmail.com",
    resumeBadge: "Resume",
    footPlace: "Farg‘ona, O‘zbekiston",
    resModalTitle: "Biloliddin Zaynobiddinov — Resume",
    rOpen: "Ochish",
    rDl: "Yuklab olish",
    cModalTitle: "/Xabar yuborish",
    cfNameLbl: "Ismingiz",
    cfFromLbl: "Email yoki Telegram",
    cfMsgLbl: "Xabar",
    cfNamePh: "Ismingizni kiriting",
    cfFromPh: "@username yoki email",
    cfMsgPh: "Loyiha haqida qisqacha...",
    cfSendBtn: "Email orqali yuborish",
    cfSentNote: "Email dasturingiz ochildi. Tez orada javob beraman!"
  },
  en: {
    role: "frontend developer",
    tagLead: "Every line of code is",
    tagHighlight: "a question",
    tagTail: ". Powered by",
    musicOff: "Sound",
    musicOn: "Pause",
    projTitle: "/Projects?",
    expTitle: "/Experience?",
    skillsTitleHTML: 'What do you <span>know?</span>',
    skillsNote: "All of these are just tools. What matters most is clean code, speed, and building thoughtful user interfaces.",
    kaminaTitle: "About",
    kaminaHTML: '/i’m <span class="accent-green">biloliddin</span>. a frontend developer from Fergana. Graduate of Najot Ta’lim and Quva Technical School. Every project is a new discovery.',
    contactTitleHTML: '<span>23/6</span> contact desk',
    msgBtn: "Message",
    copied: "Copied: Zaynobiddinofficel@gmail.com",
    emailHint: "Zaynobiddinofficel@gmail.com",
    resumeBadge: "Resume",
    footPlace: "Fergana, Uzbekistan",
    resModalTitle: "Biloliddin Zaynobiddinov — Resume",
    rOpen: "Open",
    rDl: "Download",
    cModalTitle: "/Send a message",
    cfNameLbl: "Your name",
    cfFromLbl: "Email or Telegram",
    cfMsgLbl: "Message",
    cfNamePh: "Enter your name",
    cfFromPh: "@username or email",
    cfMsgPh: "Tell me briefly about your project...",
    cfSendBtn: "Send via Email",
    cfSentNote: "Your email client opened. I'll reply soon!"
  },
  ru: {
    role: "frontend разработчик",
    tagLead: "Каждая строка кода —",
    tagHighlight: "вопрос",
    tagTail: ". Powered by",
    musicOff: "Звук",
    musicOn: "Пауза",
    projTitle: "/Проекты?",
    expTitle: "/Опыт?",
    skillsTitleHTML: 'Что вы <span>умеете?</span>',
    skillsNote: "Всё это лишь инструменты. Главное — чистый код, скорость и создание удобных интерфейсов.",
    kaminaTitle: "Обо мне",
    kaminaHTML: '/я <span class="accent-green">билолиддин</span>. frontend-разработчик из Ферганы. Выпускник Najot Ta’lim и Кувинского техникума №1. Каждый проект — новое открытие.',
    contactTitleHTML: '<span>23/6</span> центр связи',
    msgBtn: "Написать",
    copied: "Скопировано: Zaynobiddinofficel@gmail.com",
    emailHint: "Zaynobiddinofficel@gmail.com",
    resumeBadge: "Резюме",
    footPlace: "Фергана, Узбекистан",
    resModalTitle: "Biloliddin Zaynobiddinov — Резюме",
    rOpen: "Открыть",
    rDl: "Скачать",
    cModalTitle: "/Отправить сообщение",
    cfNameLbl: "Ваше имя",
    cfFromLbl: "Email или Telegram",
    cfMsgLbl: "Сообщение",
    cfNamePh: "Введите ваше имя",
    cfFromPh: "@username или email",
    cfMsgPh: "Кратко о проекте...",
    cfSendBtn: "Отправить по Email",
    cfSentNote: "Почтовый клиент открыт. Скоро отвечу!"
  }
};

let curL = localStorage.getItem("bz-lang") || "uz";
if (!T[curL]) curL = "uz";
let dark = localStorage.getItem("bz-theme") === "dark";
let curFilter = "all";

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function setHTML(id, val) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = val;
}

function updateClock() {
  const now = new Date();
  const months = MONTHS[curL] || MONTHS.uz;
  const dateStr = `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
  const timeStr = now.toTimeString().slice(0, 8);
  setText("liveDate", dateStr);
  setText("liveClock", timeStr);
}

function renderFilters() {
  const container = document.getElementById("projFilters");
  if (!container) return;
  container.innerHTML = Object.keys(CATEGORIES)
    .map(
      (key) => `
      <button class="filter-btn ${curFilter === key ? "on" : ""}" type="button" onclick="setFilter('${key}')">
        ${CATEGORIES[key][curL]}
      </button>
    `
    )
    .join("");
}

function renderProjects() {
  const container = document.getElementById("projectsGrid");
  if (!container) return;
  const list = curFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === curFilter);
  container.innerHTML = list
    .map(
      (p) => `
      <article class="item-card">
        <div class="item-head">
          <a class="link-tag" href="${p.demo}" target="_blank" rel="noopener noreferrer">[${p.slug}]</a>
          <span> - ${p.desc[curL]}</span>
        </div>
        <div class="item-links">
          <a class="mini-link" href="${p.demo}" target="_blank" rel="noopener noreferrer">Demo &#8599;</a>
          <a class="mini-link" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </article>
    `
    )
    .join("");
}

function renderExperience() {
  const container = document.getElementById("expGrid");
  if (!container) return;
  container.innerHTML = EXPERIENCE.map(
    (e) => `
      <article class="item-card">
        <div class="item-head">
          <a class="link-tag" href="${e.url}" target="_blank" rel="noopener noreferrer">[${e.slug}]</a>
          <span> = ${e.period[curL]}</span>
        </div>
        <p class="item-body">${e.desc[curL]}</p>
      </article>
    `
  ).join("");
}

function setFilter(cat) {
  curFilter = cat;
  renderFilters();
  renderProjects();
}

function setL(l) {
  if (!T[l]) return;
  curL = l;
  localStorage.setItem("bz-lang", l);
  document.documentElement.lang = l;

  document.querySelectorAll(".lb").forEach((b) => {
    b.classList.toggle("on", b.dataset.lang === l);
  });

  const t = T[l];
  setText("roleText", t.role);
  setText("tagLead", t.tagLead);
  setText("tagHighlight", t.tagHighlight);
  setText("tagTail", t.tagTail);

  setText("musicLabel", musicPlaying ? t.musicOn : t.musicOff);
  setText("projTitle", t.projTitle);
  setText("expTitle", t.expTitle);
  setHTML("skillsTitle", t.skillsTitleHTML);
  setText("skillsNote", t.skillsNote);
  setText("kaminaTitle", t.kaminaTitle);
  setHTML("kaminaBody", t.kaminaHTML);
  setHTML("contactTitle", t.contactTitleHTML);
  setText("msgBtnText", t.msgBtn);
  setText("copyHint", t.emailHint);
  setText("resumeBadge", t.resumeBadge);
  setText("resumeFileName", `${FNAMES[l]} ›`);
  setText("footPlace", t.footPlace);

  setText("resModalTitle", t.resModalTitle);
  setText("rOpenText", t.rOpen);
  setText("rDlText", t.rDl);
  setText("cModalTitle", t.cModalTitle);
  setText("cfNameLbl", t.cfNameLbl);
  setText("cfFromLbl", t.cfFromLbl);
  setText("cfMsgLbl", t.cfMsgLbl);
  setText("cfSendBtn", t.cfSendBtn);

  const cfName = document.getElementById("cfName");
  const cfFrom = document.getElementById("cfFrom");
  const cfMsg = document.getElementById("cfMsg");
  if (cfName) cfName.placeholder = t.cfNamePh;
  if (cfFrom) cfFrom.placeholder = t.cfFromPh;
  if (cfMsg) cfMsg.placeholder = t.cfMsgPh;

  const openLink = document.getElementById("resOpenLink");
  if (openLink) openLink.href = RESUMES[l];
  const fr = document.getElementById("resFrame");
  if (fr && fr.getAttribute("data-loaded")) {
    fr.src = RESUMES[l];
    fr.setAttribute("data-loaded", l);
  }

  renderFilters();
  renderProjects();
  renderExperience();
  updateClock();
}

function applyDark(d) {
  dark = d;
  document.documentElement.classList.toggle("dark", d);
  const btn = document.getElementById("themeBtn");
  if (btn) {
    btn.innerHTML = d
      ? '<i data-lucide="sun" class="icon-xs"></i>'
      : '<i data-lucide="moon" class="icon-xs"></i>';
  }
  if (window.lucide) lucide.createIcons();
}

function toggleDark() {
  applyDark(!dark);
  localStorage.setItem("bz-theme", dark ? "dark" : "light");
}

/* ═══ AMBIENT LO-FI MUSIC PLAYER (Web Audio API) ═══ */
let audioCtx = null;
let masterGain = null;
let musicPlaying = false;
let loopTimer = null;
let stepIndex = 0;

// Soft Cmaj9 -> Am9 -> Fmaj9 -> G6 Rhodes-like chord progression
const CHORDS = [
  [261.63, 329.63, 392.00, 493.88, 587.33],
  [220.00, 261.63, 329.63, 392.00, 493.88],
  [174.61, 220.00, 261.63, 329.63, 392.00],
  [196.00, 246.94, 293.66, 329.63, 440.00]
];

function playSoftChord(freqs) {
  if (!audioCtx || !masterGain || !musicPlaying) return;
  const now = audioCtx.currentTime;
  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(950, now);
  filter.connect(masterGain);

  freqs.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const noteGain = audioCtx.createGain();
    osc.type = idx % 2 === 0 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);

    noteGain.gain.setValueAtTime(0.0001, now + idx * 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.08 + 0.35);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

    osc.connect(noteGain);
    noteGain.connect(filter);
    osc.start(now + idx * 0.08);
    osc.stop(now + 3.5);
  });
}

function toggleMusic() {
  const btn = document.getElementById("musicBtn");
  const t = T[curL];

  if (!musicPlaying) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx && Ctx) {
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.65, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    musicPlaying = true;
    playSoftChord(CHORDS[stepIndex % CHORDS.length]);
    stepIndex++;
    loopTimer = setInterval(() => {
      playSoftChord(CHORDS[stepIndex % CHORDS.length]);
      stepIndex++;
    }, 3200);
  } else {
    musicPlaying = false;
    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
    }
    if (audioCtx && masterGain) {
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.12);
      setTimeout(() => {
        if (!musicPlaying && audioCtx && audioCtx.state === "running") {
          audioCtx.suspend();
          if (masterGain) masterGain.gain.setValueAtTime(0.65, audioCtx.currentTime);
        }
      }, 220);
    }
  }

  if (btn) {
    btn.classList.toggle("playing", musicPlaying);
    btn.setAttribute("aria-pressed", String(musicPlaying));
  }
  setText("musicLabel", musicPlaying ? t.musicOn : t.musicOff);
}

/* ═══ ACTIONS & MODALS ═══ */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function copyEmail() {
  const email = "Zaynobiddinofficel@gmail.com";
  const showCopied = () => {
    setText("copyHint", T[curL].copied);
    setTimeout(() => setText("copyHint", T[curL].emailHint), 2000);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(showCopied).catch(showCopied);
  } else {
    const input = document.createElement("input");
    input.value = email;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
    showCopied();
  }
}

function dlResume() {
  const a = document.createElement("a");
  a.href = RESUMES[curL];
  a.download = FNAMES[curL];
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function openResumeModal() {
  const fr = document.getElementById("resFrame");
  const openLink = document.getElementById("resOpenLink");
  if (openLink) openLink.href = RESUMES[curL];
  if (fr && fr.getAttribute("data-loaded") !== curL) {
    fr.src = RESUMES[curL];
    fr.setAttribute("data-loaded", curL);
  }
  document.getElementById("resumeModal").classList.remove("hidden");
}

function openContactModal() {
  setText("cfNote", "");
  document.getElementById("contactModal").classList.remove("hidden");
}

function openPhotoModal() {
  document.getElementById("photoModal").classList.remove("hidden");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
}

function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("cfName").value.trim();
  const from = document.getElementById("cfFrom").value.trim();
  const msg = document.getElementById("cfMsg").value.trim();
  const subject = encodeURIComponent(`Portfolio xabar — ${name}`);
  const body = encodeURIComponent(`Ism: ${name}\nAloqa: ${from}\n\n${msg}`);
  window.location.href = `mailto:Zaynobiddinofficel@gmail.com?subject=${subject}&body=${body}`;
  setText("cfNote", T[curL].cfSentNote);
}

document.addEventListener("click", (e) => {
  if (e.target.classList && e.target.classList.contains("modal-backdrop")) {
    e.target.classList.add("hidden");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
  }
});

document.addEventListener("DOMContentLoaded", () => {
  applyDark(dark);
  setL(curL);
  updateClock();
  setInterval(updateClock, 1000);
  if (window.lucide) lucide.createIcons();
});
