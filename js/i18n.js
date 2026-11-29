(() => {
  'use strict';

  const STORAGE_KEY = 'tm-lang';
  const LINKED_SITE = 'https://tristanmuller007.github.io/Portfolio/';

  const EN = {
    "toolbar.pdf": "Download PDF",

    "head.role": "Full-stack<br>development",
    "head.obj": "Internship · 12 April - 18 June 2027 · Java &amp; web, Agile",

    "contact.city": "Bourg-en-Bresse, France",
    "contact.phone": "+33 7 49 49 81 37",
    "contact.licence": "Full driving licence · own car",

    "skills.group": "Skills &amp; languages",
    "skills.tech": "Technical skills",
    "skills.t1": "HTML/CSS, JavaScript, PHP, APIs",
    "skills.t2": "SQL (MySQL), data modelling",
    "skills.t3": "Java, C++, Arduino, ESP32",
    "skills.t4": "Git / GitHub, Linux, macOS",
    "skills.t5": "AI: ChatGPT, Gemini, Claude",
    "skills.soft": "Soft skills",
    "skills.s1": "Gathering and analysing needs",
    "skills.s2": "Explaining things to non-technical people",
    "skills.s3": "Self-reliance, prioritising tasks",
    "skills.s4": "Attention to detail, quality control",
    "skills.s5": "Teamwork and coaching",

    "lang.title": "Languages",
    "lang.l1": "English: bilingual (C2 Cambridge)",
    "lang.l2": "French: bilingual",
    "lang.l3": "Spanish: B2",

    "int.title": "Interests",
    "int.karate": "Karate:",
    "int.k1": "African Champion 2019",
    "int.k2": "South African Champion 2015-2020",
    "int.k3": "World Championships, Sweden 2018",
    "int.tennis": "Tennis:",
    "int.t1": "South African Champion 2016-2019",
    "int.other": "Other:",
    "int.o1": "Competitive handball",
    "int.o2": "Sports associations",
    "int.o3": "AI &amp; automation",
    "int.o4": "Video games",

    "edu.title": "Education",
    "edu.but": "BUT Informatique (2nd year)",
    "edu.but.school": "IUT Lyon 1 - Bourg-en-Bresse",
    "edu.but.text": "2025 - 2028",
    "edu.bac": "Baccalauréat STI2D",
    "edu.bac.school": "Lycée de la Plaine de l'Ain, Ambérieu-en-Bugey",
    "edu.bac.text": "2025",

    "profile.title": "Profile &amp; motivation",
    "profile.p1": "Former African Karate Champion: from top-level sport I kept rigour and the taste for work done well. I bring that standard to development today, starting from the field and the users.",
    "profile.p2": "As a Computer Science student, I build complete web applications, from database to interface. I am looking for an internship to develop in Java and web within an Agile team, from design to deployment.",

    "exp.title": "Professional experience",
    "jA.title": "Founder &amp; freelance web developer",
    "jA.where": "Muller Dev Studios - Sole proprietorship (Ain, France)",
    "jA.date": "Since 2025",
    "jA.l1": "Custom websites: client interviews, development, go-live.",
    "jA.l2": "Business and commercial management: quotes, invoicing, client relations.",
    "jA.tech": "Tech: HTML/CSS, JavaScript, PHP, MySQL, Git, AI (ChatGPT, Gemini, Claude).",
    "jB.title": "Production Operator (temp)",
    "jB.where": "Caps Packaging (plastic bottles) - Ain, France · Morning shift",
    "jB.date": "July 2026",
    "jB.l1": "Industrial floor: ran several blow-moulding machines on my own.",
    "jB.l2": "Quality checks every 2 to 4 hours and production tracking.",
    "jB.sk": "Skills: autonomy, multitasking, rigour, following procedures.",
    "jC.title": "Farm Worker",
    "jC.where": "D. Gutzwiller Group - Domaine du Grand Kohlberg, Alsace, France",
    "jC.date": "Summer 2025",
    "jC.l1": "Maintained over 60 hectares on my own.",
    "jC.l2": "Drove tractors and carried out preventive maintenance.",
    "jC.sk": "Skills: autonomy, organisation, preventive maintenance.",
    "jD.title": "Cheese Maturing Operator",
    "jD.where": "Fromagerie Antony - Vieux-Ferrette, Alsace, France",
    "jD.date": "Summer 2023",
    "jD.l1": "Checked product quality against strict standards.",
    "jD.l2": "Prepared and shipped customer orders.",
    "jD.sk": "Skills: quality control, following standards, logistics.",
    "jE.title": "Tennis Coach",
    "jE.where": "MGT Tennis - Cape Town, South Africa",
    "jE.date": "2019 - 2021",
    "jE.l1": "Coached 30 young players per season, with tailored explanations.",
    "jE.l2": "Organised and ran the weekly training sessions.",
    "jE.sk": "Skills: coaching, communication, group facilitation.",

    "projects.title": "Projects",
    "p1.title": "Kliento - Business app: clients &amp; invoices · In progress",
    "p1.l1": "Secure client portal: project tracking, requests and invoices.",
    "p1.l2": "Client needs analysis, data model, external APIs (PHP, SQL).",
    "p2.title": "Connect Four over Wi-Fi - Arduino / ESP32",
    "p2.l1": "Wired two ESP32 boards with LED matrices and push buttons.",
    "p2.l2": "ESP-NOW comms, turn handling and win detection.",
    "p3.title": "Restaurant website - HTML / CSS",
    "p3.l1": "Client needs analysis and site architecture design.",
    "p3.l2": "Integration and testing of the pages, focusing on usability.",
    "p4.title": "Memorizz - Memory game in Java (Processing)",
    "p4.l1": "Card-matching game: flipping, pair detection and scoring.",
    "p4.l2": "Object-oriented Java with Processing, first-year project.",

    "a11y.photo": "Photo of Tristan Muller"
  };

  const LAYOUT = {
    fr: { side: ['skills', 'interests', 'education'], main: ['profile', 'experience', 'projects'] },
    en: { side: ['skills', 'interests', 'education'], main: ['profile', 'experience', 'projects'] },
  };

  function applyLayout(lang) {
    const columns = { side: document.querySelector('.side'), main: document.querySelector('.main') };
    Object.entries(LAYOUT[lang]).forEach(([column, blocks]) => {
      blocks.forEach((name) => {
        columns[column].appendChild(document.querySelector(`[data-block="${name}"]`));
      });
    });
  }

  const META = {
    fr: {
      title: document.title,
      description: document.querySelector('meta[name="description"]').content,
    },
    en: {
      title: 'CV - Tristan Muller',
      description: 'CV of Tristan Muller, Computer Science student at IUT Lyon 1, France.',
    },
  };

  const textNodes = [...document.querySelectorAll('[data-i18n]')];
  const attrNodes = [...document.querySelectorAll('[data-i18n-attr]')];

  textNodes.forEach((el) => { el.dataset.fr = el.innerHTML; });
  const pairs = (el) => el.dataset.i18nAttr.split(';').map((pair) => pair.split(':'));
  const frAttrs = new Map(attrNodes.map((el) => [
    el, Object.fromEntries(pairs(el).map(([attr]) => [attr, el.getAttribute(attr)])),
  ]));

  function initialLanguage() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (fromUrl === 'fr' || fromUrl === 'en') return fromUrl;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'fr' || saved === 'en') return saved;
    } catch (e) {}
    return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }

  function setLanguage(lang, save) {
    const en = lang === 'en';

    textNodes.forEach((el) => {
      const key = el.dataset.i18n;
      el.innerHTML = en && EN[key] !== undefined ? EN[key] : el.dataset.fr;
    });

    attrNodes.forEach((el) => {
      pairs(el).forEach(([attr, key]) => {
        el.setAttribute(attr, en && EN[key] !== undefined ? EN[key] : frAttrs.get(el)[attr]);
      });
    });

    applyLayout(lang);
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    document.querySelector('meta[name="description"]').content = META[lang].description;

    document.querySelectorAll(`a[href^="${LINKED_SITE}"]`).forEach((a) => {
      a.href = en ? `${LINKED_SITE}?lang=en` : LINKED_SITE;
    });

    document.querySelectorAll('.lang-switch [data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang);
    });

    if (save) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }

    window.i18n.lang = lang;
  }

  window.i18n = { lang: 'fr' };

  document.querySelectorAll('.lang-switch [data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang, true));
  });

  const start = initialLanguage();
  if (start !== 'fr') setLanguage(start, false);
})();
