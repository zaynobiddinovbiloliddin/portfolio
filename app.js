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
  platform: { uz: "Platformalar", en: "Platforms", ru: "Платформы" },
  ai: { uz: "AI & Vositalar", en: "AI & Tools", ru: "AI и инструменты" },
  game: { uz: "O'yinlar", en: "Games", ru: "Игры" }
};

const PROJECTS = [
  {
    id: "jahon-bozori",
    num: "01",
    name: "Jahon Bozori",
    category: "platform",
    demo: "https://jahon-bozorii.vercel.app",
    github: "https://github.com/rahimjonov-j/Hengtai-savdo",
    short: {
      uz: "Savdo platformasi",
      en: "Trading platform",
      ru: "Торговая платформа"
    },
    desc: {
      uz: "Hengtai Group uchun bo'limlar, do'kon va rastalarni boshqarishga mo'ljallangan ichki savdo platformasi.",
      en: "Internal retail management platform for Hengtai Group to organize departments, shops, and stalls.",
      ru: "Внутренняя торговая платформа для Hengtai Group для управления отделами, магазинами и прилавками."
    }
  },
  {
    id: "operatorlar24",
    num: "02",
    name: "Operatorlar24",
    category: "platform",
    demo: "https://operatorlar24-landing.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/IshJadvali",
    short: {
      uz: "Ish jadvali platformasi",
      en: "Shift schedule platform",
      ru: "Платформа расписаний"
    },
    desc: {
      uz: "O'zbekiston24 kanali operatorlari uchun ish jadvallarini boshqarish platformasi.",
      en: "Work schedule management platform built for O'zbekiston24 TV channel operators.",
      ru: "Платформа управления рабочими графиками для операторов телеканала O'zbekiston24."
    }
  },
  {
    id: "kotiba-ai",
    num: "03",
    name: "Kotiba AI",
    category: "ai",
    demo: "https://ai-kotiba.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/ai-kotiba",
    short: {
      uz: "Aqlli yordamchi",
      en: "Smart assistant",
      ru: "Умный помощник"
    },
    desc: {
      uz: "Eslatmalar, rejalar va vazifalarni boshqarish uchun aqlli yordamchi.",
      en: "Smart personal assistant for managing reminders, schedules, and daily tasks.",
      ru: "Умный помощник для управления напоминаниями, планами и задачами."
    }
  },
  {
    id: "resume-builder",
    num: "04",
    name: "Resume Builder",
    category: "ai",
    demo: "https://biloliddin-resume-builder.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/Resume-Builder",
    short: {
      uz: "CV yaratish platformasi",
      en: "CV builder platform",
      ru: "Конструктор резюме"
    },
    desc: {
      uz: "Professional CV va rezyumeni tez, qulay tarzda yaratish platformasi.",
      en: "Platform for creating clean, professional CVs and resumes quickly and easily.",
      ru: "Платформа для быстрого и удобного создания профессионального резюме и CV."
    }
  },
  {
    id: "math-game",
    num: "05",
    name: "Math Game",
    category: "game",
    demo: "https://biloliddin-math-game.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/Math-game",
    short: {
      uz: "Bolalar uchun o'yin",
      en: "Kids math game",
      ru: "Игра для детей"
    },
    desc: {
      uz: "3–10 yoshli bolalar uchun qiziqarli matematik o'yin.",
      en: "Fun, interactive math learning game designed for children aged 3–10.",
      ru: "Увлекательная математическая игра для детей 3–10 лет."
    }
  },
  {
    id: "don-don-ziki",
    num: "06",
    name: "Don don ziki",
    category: "game",
    demo: "https://biloliddin-don-don-ziki.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/don-don-ziki",
    short: {
      uz: "Nostalgik o'yin",
      en: "Nostalgic game",
      ru: "Ностальгическая игра"
    },
    desc: {
      uz: "Bolalik xotiralarini qaytaradigan nostalgik o'yinning online versiyasi.",
      en: "Online edition of the classic childhood rock-paper-scissors game.",
      ru: "Онлайн-версия ностальгической игры детства «камень, ножницы, бумага»."
    }
  },
  {
    id: "iron-man",
    num: "07",
    name: "Iron Man",
    category: "platform",
    demo: "https://iron-man-main-ecru.vercel.app",
    github: "https://github.com/zaynobiddinovbiloliddin/iron-man",
    short: {
      uz: "Interaktiv landing",
      en: "Interactive landing",
      ru: "Интерактивный лендинг"
    },
    desc: {
      uz: "Iron Man mavzusidagi kinematik animatsiyalar va smooth-scroll effektlariga ega landing sahifa.",
      en: "Iron Man themed landing page featuring cinematic animations and smooth-scroll effects.",
      ru: "Лендинг по мотивам Iron Man с кинематографичной анимацией и плавным скроллом."
    }
  }
];

const T = {
  uz: {
    navHome: "Bosh sahifa",
    navProj: "Loyihalar",
    navAbout: "Haqida",
    navContact: "Aloqa",
    navRes: "Resume",
    tag: "Frontend Dasturchisi · Farg'ona",
    quote: "Har bir satr kod — bitta savol. Hali javoblardan ko'p savollarim bor.",
    proj: "Loyihalar",
    haq: "Haqida",
    cont: "Aloqa",
    res: "Resume",
    back: "Orqaga",
    aboutTitle: "Haqida",
    projTitle: "Loyihalar",
    contactTitle: "Aloqa",
    projHeadingHTML: 'Mening <em>Loyihalarim</em>',
    contactHeadingHTML: 'Birga <em>ishlaymizmi?</em>',
    contactSub: "Yangi loyiha, hamkorlik yoki takliflar bo'yicha istalgan vaqtda bog'lanishingiz mumkin.",
    cLblEmail: "Elektron pochta",
    cLblLoc: "Manzil",
    cValLoc: "Farg'ona, O'zbekiston",
    copy: "Nusxa",
    copied: "Nusxalandi",
    cFormTitle: "Xabar yuborish",
    cfNameLbl: "Ismingiz",
    cfFromLbl: "Email yoki Telegram",
    cfMsgLbl: "Xabar",
    cfNamePh: "Ismingizni kiriting",
    cfFromPh: "@username yoki email",
    cfMsgPh: "Loyiha haqida qisqacha...",
    cfSendBtn: "Email orqali yuborish",
    cfSentNote: "Email dasturingiz ochildi. Tez orada javob beraman!",
    bio: "Farg'onadan chiqqan, kodda muammolar yechishni sevadigan dasturchi. Najot Ta'limda React o'rganib, Zamon Agency'da o'z yo'limni boshladim. Har bir loyiha — yangi savol, yangi kashfiyot.",
    lbBio: "Men haqimda",
    lbExp: "Tajriba",
    expRole: "Zamon Agency — Frontend Dasturchi",
    expYr: "2026.04.28 — 8.12.2026",
    lbEdu: "Ta'lim",
    edu1Name: "Najot Ta'lim — Frontend ReactJS",
    edu2Name: "Quva 1-sonli Texnikum",
    lbProj: "Loyihalar",
    lbTech: "Texnologiyalar",
    rDl: "Yuklab olish",
    rOpen: "Ochish",
    rTitle: "Biloliddin Zaynobiddinov — Resume",
    rMobileText: "Mobil qurilmada PDF to'liq ko'rinmasa, ochish yoki yuklab olish tugmasidan foydalaning.",
    previewLabel: "Jonli ko'rinish"
  },
  en: {
    navHome: "Home",
    navProj: "Projects",
    navAbout: "About",
    navContact: "Contact",
    navRes: "Resume",
    tag: "Frontend Developer · Fergana",
    quote: "Every line of code is a question. I still have more questions than answers.",
    proj: "Projects",
    haq: "About",
    cont: "Contact",
    res: "Resume",
    back: "Back",
    aboutTitle: "About",
    projTitle: "Projects",
    contactTitle: "Contact",
    projHeadingHTML: 'Selected <em>Projects</em>',
    contactHeadingHTML: "Let's work <em>together</em>",
    contactSub: "Feel free to reach out anytime for new projects, collaborations, or opportunities.",
    cLblEmail: "Email",
    cLblLoc: "Location",
    cValLoc: "Fergana, Uzbekistan",
    copy: "Copy",
    copied: "Copied",
    cFormTitle: "Send a message",
    cfNameLbl: "Your name",
    cfFromLbl: "Email or Telegram",
    cfMsgLbl: "Message",
    cfNamePh: "Enter your name",
    cfFromPh: "@username or email",
    cfMsgPh: "Tell me briefly about your project...",
    cfSendBtn: "Send via Email",
    cfSentNote: "Your email client has opened. I'll reply soon!",
    bio: "A developer from Fergana who loves solving problems through code. Learned React at Najot Ta'lim, now building at Zamon Agency. Every project is a new question, a new discovery.",
    lbBio: "About me",
    lbExp: "Experience",
    expRole: "Zamon Agency — Frontend Developer",
    expYr: "2026.04.28 — 8.12.2026",
    lbEdu: "Education",
    edu1Name: "Najot Ta'lim — Frontend ReactJS",
    edu2Name: "Quva Technical School No. 1",
    lbProj: "Projects",
    lbTech: "Technologies",
    rDl: "Download",
    rOpen: "Open",
    rTitle: "Biloliddin Zaynobiddinov — Resume",
    rMobileText: "If the PDF preview doesn't display fully on mobile, use the Open or Download button.",
    previewLabel: "Live Preview"
  },
  ru: {
    navHome: "Главная",
    navProj: "Проекты",
    navAbout: "Обо мне",
    navContact: "Контакты",
    navRes: "Резюме",
    tag: "Frontend Разработчик · Фергана",
    quote: "Каждая строка кода — вопрос. Вопросов у меня больше, чем ответов.",
    proj: "Проекты",
    haq: "Обо мне",
    cont: "Контакты",
    res: "Резюме",
    back: "Назад",
    aboutTitle: "Обо мне",
    projTitle: "Проекты",
    contactTitle: "Контакты",
    projHeadingHTML: 'Мои <em>Проекты</em>',
    contactHeadingHTML: 'Поработаем <em>вместе?</em>',
    contactSub: "Открыт к новым проектам, сотрудничеству и интересным предложениям.",
    cLblEmail: "Электронная почта",
    cLblLoc: "Локация",
    cValLoc: "Фергана, Узбекистан",
    copy: "Копировать",
    copied: "Скопировано",
    cFormTitle: "Отправить сообщение",
    cfNameLbl: "Ваше имя",
    cfFromLbl: "Email или Telegram",
    cfMsgLbl: "Сообщение",
    cfNamePh: "Введите ваше имя",
    cfFromPh: "@username или email",
    cfMsgPh: "Кратко о проекте...",
    cfSendBtn: "Отправить по Email",
    cfSentNote: "Почтовый клиент открыт. Скоро отвечу!",
    bio: "Разработчик из Ферганы, который любит решать задачи через код. Изучил React в Najot Ta'lim, сейчас работает в Zamon Agency. Каждый проект — новый вопрос, новое открытие.",
    lbBio: "Обо мне",
    lbExp: "Опыт",
    expRole: "Zamon Agency — Frontend Разработчик",
    expYr: "28.04.2026 — 8.12.2026",
    lbEdu: "Образование",
    edu1Name: "Najot Ta'lim — Frontend ReactJS",
    edu2Name: "Кувинский техникум №1",
    lbProj: "Проекты",
    lbTech: "Технологии",
    rDl: "Скачать",
    rOpen: "Открыть",
    rTitle: "Biloliddin Zaynobiddinov — Резюме",
    rMobileText: "Если PDF не полностью отображается на телефоне, нажмите «Открыть» или «Скачать».",
    previewLabel: "Предпросмотр"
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

function renderAboutProjects() {
  const container = document.getElementById("aboutProjList");
  if (!container) return;
  container.innerHTML = PROJECTS.map(
    (p) => `
      <button class="proj-row" type="button" onclick="openProject('${p.id}')">
        <span class="pn">${p.num}</span>
        <span class="pt">${p.name}</span>
        <span class="pd">${p.short[curL]}</span>
      </button>
    `
  ).join("");
}

function renderProjectFilters() {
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

function renderProjectCards(highlightId = "") {
  const container = document.getElementById("projCards");
  if (!container) return;
  const list = curFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === curFilter);
  const t = T[curL];

  container.innerHTML = list
    .map(
      (p) => `
      <article class="pcard ${highlightId === p.id ? "highlight" : ""}" id="card-${p.id}">
        <div class="pcard-thumb">
          <div class="pcard-placeholder">
            <span>${p.name}</span>
            <small>${t.previewLabel}</small>
          </div>
          <div class="pcard-iframe-wrap">
            <iframe
              src="${p.demo}"
              loading="lazy"
              title="${p.name}"
              scrolling="no"
              onload="this.parentElement.classList.add('loaded')"
            ></iframe>
          </div>
          <a class="pcard-thumb-overlay" href="${p.demo}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} demo"></a>
        </div>
        <div class="pcard-meta">
          <span class="pcard-num">${p.num}</span>
          <span class="pcard-cat">${CATEGORIES[p.category][curL]}</span>
        </div>
        <div class="pcard-body">
          <h3 class="pcard-name">${p.name}</h3>
          <p class="pcard-desc">${p.desc[curL]}</p>
          <div class="pcard-btns">
            <a class="pcard-btn demo" href="${p.demo}" target="_blank" rel="noopener noreferrer">
              <i data-lucide="external-link" class="icon-xs"></i>Demo
            </a>
            <a class="pcard-btn gh" href="${p.github}" target="_blank" rel="noopener noreferrer">
              <i data-lucide="github" class="icon-xs"></i>GitHub
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  if (window.lucide) lucide.createIcons();
  requestAnimationFrame(scaleIframeThumbs);
}

function setFilter(cat) {
  curFilter = cat;
  renderProjectFilters();
  renderProjectCards();
}

function openProject(projectId) {
  curFilter = "all";
  goPage("projects");
  renderProjectFilters();
  renderProjectCards(projectId);
  setTimeout(() => {
    const card = document.getElementById("card-" + projectId);
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 80);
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
  setText("navHome", t.navHome);
  setText("navProj", t.navProj);
  setText("navAbout", t.navAbout);
  setText("navContact", t.navContact);
  setText("navRes", t.navRes);

  setText("ttag", t.tag);
  setText("tquote", t.quote);
  setText("tproj", t.proj);
  setText("thaq", t.haq);
  setText("tcont", t.cont);
  setText("tres", t.res);

  setText("tb1", t.back);
  setText("tb2", t.back);
  setText("tb3", t.back);
  setText("tb4", t.back);

  setText("thaqpg", t.aboutTitle);
  setText("tprojpg", t.projTitle);
  setText("tcontpg", t.contactTitle);

  setHTML("projPageHeading", t.projHeadingHTML);
  setHTML("contactHeading", t.contactHeadingHTML);
  setText("contactSub", t.contactSub);
  setText("cLblEmail", t.cLblEmail);
  setText("cLblLoc", t.cLblLoc);
  setText("cValLoc", t.cValLoc);
  setText("copyBtnText", t.copy);
  setText("cFormTitle", t.cFormTitle);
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

  setText("bio", t.bio);
  setText("lbBio", t.lbBio);
  setText("lbExp", t.lbExp);
  setText("expRole", t.expRole);
  setText("expYr", t.expYr);
  setText("lbEdu", t.lbEdu);
  setText("edu1Name", t.edu1Name);
  setText("edu2Name", t.edu2Name);
  setText("lbProj", t.lbProj);
  setText("lbTech", t.lbTech);

  setText("rDl", t.rDl);
  setText("rOpen", t.rOpen);
  setText("rTitle", t.rTitle);
  setText("rMobileText", t.rMobileText);

  renderAboutProjects();
  renderProjectFilters();
  renderProjectCards();

  const openLink = document.getElementById("resOpenLink");
  if (openLink) openLink.href = RESUMES[l];

  const fr = document.getElementById("resFrame");
  if (fr && fr.getAttribute("data-loaded")) {
    fr.src = RESUMES[l];
    fr.setAttribute("data-loaded", l);
  }
}

function applyDark(d) {
  dark = d;
  document.getElementById("pf").classList.toggle("dark", d);
  document.body.classList.toggle("dark-bg", d);
  document.getElementById("tbtn").innerHTML = d
    ? '<i data-lucide="sun" class="icon-sm"></i>'
    : '<i data-lucide="moon" class="icon-sm"></i>';
  if (window.lucide) lucide.createIcons();
}

function toggleDark() {
  applyDark(!dark);
  localStorage.setItem("bz-theme", dark ? "dark" : "light");
}

function goPage(hash) {
  if (!hash) {
    if (window.location.hash) {
      if (window.history && window.history.pushState) {
        window.history.pushState(null, "", window.location.pathname + window.location.search);
        renderPage();
      } else {
        window.location.hash = "";
      }
    }
  } else {
    window.location.hash = hash;
  }
  const activePage = document.querySelector(".page:not(.hidden)");
  if (activePage) activePage.scrollTop = 0;
}

window.addEventListener("popstate", renderPage);

function renderPage() {
  const raw = window.location.hash.replace("#", "").trim();
  const valid = ["about", "projects", "contact", "resume"].includes(raw) ? raw : "";

  document.getElementById("pagHome").classList.toggle("hidden", valid !== "");
  document.getElementById("pagAbout").classList.toggle("hidden", valid !== "about");
  document.getElementById("pagProj").classList.toggle("hidden", valid !== "projects");
  document.getElementById("pagContact").classList.toggle("hidden", valid !== "contact");
  document.getElementById("pagRes").classList.toggle("hidden", valid !== "resume");

  document.querySelectorAll(".tnav-btn").forEach((btn) => {
    btn.classList.toggle("on", btn.dataset.nav === valid);
  });

  if (valid === "resume") {
    const fr = document.getElementById("resFrame");
    const openLink = document.getElementById("resOpenLink");
    if (openLink) openLink.href = RESUMES[curL];
    if (fr && fr.getAttribute("data-loaded") !== curL) {
      fr.src = RESUMES[curL];
      fr.setAttribute("data-loaded", curL);
    }
  }

  if (valid === "projects") {
    setTimeout(scaleIframeThumbs, 50);
  }

  if (window.lucide) lucide.createIcons();
}

function dlResume() {
  const a = document.createElement("a");
  a.href = RESUMES[curL];
  a.download = FNAMES[curL];
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function copyEmail() {
  const email = "Zaynobiddinofficel@gmail.com";
  const btnText = document.getElementById("copyBtnText");
  const done = () => {
    if (!btnText) return;
    btnText.textContent = T[curL].copied;
    setTimeout(() => {
      btnText.textContent = T[curL].copy;
    }, 1800);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(done).catch(done);
  } else {
    const input = document.createElement("input");
    input.value = email;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
    done();
  }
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

function scaleIframeThumbs() {
  document.querySelectorAll(".pcard-thumb").forEach((thumb) => {
    const w = thumb.offsetWidth;
    if (w > 0) {
      thumb.style.setProperty("--thumb-scale", w / 1280);
    }
  });
}

window.addEventListener("hashchange", renderPage);
window.addEventListener("resize", scaleIframeThumbs);

document.addEventListener("DOMContentLoaded", () => {
  applyDark(dark);
  setL(curL);
  renderPage();
  if (window.lucide) lucide.createIcons();
  setTimeout(scaleIframeThumbs, 100);
});
