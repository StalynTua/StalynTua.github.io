const I18N = {
  en: {
    nav_exp: "Experience", nav_proj: "Projects", nav_stack: "Stack", nav_contact: "Contact",
    hero_tag: "Available for remote roles",
    hero_title: "Senior Full-Stack Engineer (Frontend-Focused)",
    hero_lead: "I build fast, accessible and scalable B2B SaaS, logistics and fintech platforms with React, Next.js, TypeScript and Node.js — and ship AI-powered features along the way.",
    cta_cv: "Download CV",
    m1: "years building remote products", m2: "less regression testing time in CI",
    m3: "reusable Design System components", m4: "Lighthouse scores sustained",
    about_h: "About",
    about_p: "Frontend-focused full-stack engineer with 6+ years working remotely with US-based teams. I care about product quality: accessible UI, solid architecture (DDD / Hexagonal), automated testing and measurable performance. Recently I introduced Spec-Driven Development with AI-assisted coding, cutting PR rework by ~50%.",
    contact_p: "Open to senior frontend and full-stack opportunities. Let's talk.",
    location: "Ecuador · Remote · UTC-5 · US & EU overlap",
    jobs: [
      { role: "Software Developer (Frontend-Focused Full-Stack)", co: "Airpals Courier", meta: "Jul 2023 – Present · New York, USA (Remote)", pts: [
        "Architected an accessible <b>Design System (25+ components)</b> with React, Next.js, Tailwind, Radix and Storybook in a <b>Turborepo</b> monorepo shared across <b>3 web apps</b>.",
        "Cut CI/CD regression testing time by <b>~70%</b> with parallelized <b>Cypress</b> E2E in GitHub Actions, plus Vitest and SonarQube gates.",
        "Sustained <b>100% Lighthouse</b> (Performance, Accessibility, SEO) and supported <b>SOC 2</b> readiness.",
        "Built a B2B logistics platform (Mapbox tracking, Stripe billing, carrier integrations) with an <b>AI chat</b> using the Vercel AI SDK.",
        "Introduced <b>Spec-Driven Development</b> with AI-assisted coding, reducing PR rework by <b>~50%</b>."] },
      { role: "Front-End Developer", co: "NexTI Business Solutions", meta: "Oct 2022 – Aug 2023 · Quito, Ecuador (Remote)", pts: [
        "Built React + TypeScript modules for a vehicle inventory and import/export platform under Hexagonal Architecture, integrated with a .NET backend.",
        "Kept clear domain boundaries and a scalable component structure through code reviews."] },
      { role: "Full-Stack Developer", co: "Zeebra", meta: "Jul 2020 – Sep 2022 · Quito, Ecuador (Remote)", pts: [
        "Cut batch processing time by <b>~65%</b> (30–45 min → 10–15 min) across <b>~10K daily records</b> with async Redis queues on Node.js, MySQL and PostgreSQL.",
        "Designed a JSON-driven dynamic forms engine in Angular, later the blueprint for a React version."] },
      { role: "Freelance Software Consultant", co: "Papagayo Dev", meta: "2021 – Present · Ecuador (Remote, project-based)", pts: [
        "Delivered React Native apps, an attendance PWA, a multi-tenant HR/payroll ERP and a credit & collections CRM.",
        "Built n8n workflows powering an omnichannel (WhatsApp & Telegram) chatbot."] }
    ],
    projects: [
      { t: "Turborepo Design System", d: "Accessible, reusable UI library of 25+ components documented in Storybook and consumed by 3 production web apps.", s: ["React", "TypeScript", "Tailwind", "Radix", "Storybook", "Turborepo"] },
      { t: "AI Chat for Logistics", d: "Conversational assistant integrated into a B2B same-day delivery platform using streaming responses.", s: ["Next.js", "Vercel AI SDK", "TypeScript"] },
      { t: "Async Sync Pipeline", d: "Redis-backed queues that eliminated sync timeouts and cut batch processing by ~65% on ~10K daily records.", s: ["Node.js", "Redis", "PostgreSQL", "MySQL"] },
      { t: "Omnichannel Chatbot", d: "Modular n8n workflows and sub-workflows answering appointment queries over WhatsApp and Telegram.", s: ["n8n", "WhatsApp", "Telegram"] }
    ],
    stack: [
      ["Frontend & Mobile", ["TypeScript", "React", "Next.js", "Angular", "React Native", "Tailwind CSS", "Storybook", "PWA"]],
      ["Backend & Data", ["Node.js", "Express", ".NET", "GraphQL", "Hasura", "PostgreSQL", "MySQL", "MongoDB", "Redis"]],
      ["Architecture, AI & Quality", ["Turborepo", "DDD", "Hexagonal", "Vercel AI SDK", "n8n", "Cypress", "Vitest", "SonarQube", "SOC 2"]],
      ["Cloud & DevOps", ["GCP", "Firebase Functions", "GitHub Actions", "Stripe", "Strapi"]]
    ]
  },
  es: {
    nav_exp: "Experiencia", nav_proj: "Proyectos", nav_stack: "Stack", nav_contact: "Contacto",
    hero_tag: "Disponible para roles remotos",
    hero_title: "Ingeniero Full-Stack Senior (Enfoque Frontend)",
    hero_lead: "Construyo plataformas B2B SaaS, logística y fintech rápidas, accesibles y escalables con React, Next.js, TypeScript y Node.js, e integro funcionalidades con IA.",
    cta_cv: "Descargar CV",
    m1: "años construyendo productos remotos", m2: "menos tiempo de regresión en CI",
    m3: "componentes reutilizables en el Design System", m4: "en Lighthouse de forma sostenida",
    about_h: "Sobre mí",
    about_p: "Ingeniero full-stack con enfoque frontend y más de 6 años trabajando en remoto con equipos de EE. UU. Me importa la calidad del producto: UI accesible, arquitectura sólida (DDD / Hexagonal), testing automatizado y rendimiento medible. Recientemente implementé desarrollo basado en Specs con código asistido por IA, reduciendo el retrabajo en PRs en ~50%.",
    contact_p: "Abierto a oportunidades senior de frontend y full-stack. Hablemos.",
    location: "Ecuador · Remoto · UTC-5 · Solapamiento EE. UU. y Europa",
    jobs: [
      { role: "Software Developer (Full-Stack con enfoque Frontend)", co: "Airpals Courier", meta: "Jul 2023 – Presente · Nueva York, EE. UU. (Remoto)", pts: [
        "Diseñé un <b>Design System accesible (25+ componentes)</b> con React, Next.js, Tailwind, Radix y Storybook en un monorepo <b>Turborepo</b> compartido entre <b>3 apps web</b>.",
        "Reduje en <b>~70%</b> el tiempo de regresión en CI/CD con <b>Cypress</b> E2E en paralelo en GitHub Actions, más Vitest y SonarQube.",
        "Mantuve <b>100% en Lighthouse</b> (Performance, Accesibilidad, SEO) y apoyé la certificación <b>SOC 2</b>.",
        "Desarrollé una plataforma B2B de logística (tracking Mapbox, facturación Stripe, integraciones con carriers) con un <b>chat con IA</b> usando Vercel AI SDK.",
        "Implementé <b>desarrollo basado en Specs</b> con código asistido por IA, reduciendo el retrabajo en PRs en <b>~50%</b>."] },
      { role: "Front-End Developer", co: "NexTI Business Solutions", meta: "Oct 2022 – Ago 2023 · Quito, Ecuador (Remoto)", pts: [
        "Desarrollé módulos React + TypeScript para una plataforma de inventario e importación/exportación de vehículos con Arquitectura Hexagonal, integrada a un backend .NET.",
        "Mantuve límites de dominio claros y una estructura de componentes escalable mediante code reviews."] },
      { role: "Full-Stack Developer", co: "Zeebra", meta: "Jul 2020 – Sep 2022 · Quito, Ecuador (Remoto)", pts: [
        "Reduje en <b>~65%</b> el procesamiento por lotes (30–45 min → 10–15 min) sobre <b>~10K registros diarios</b> con colas asíncronas Redis en Node.js, MySQL y PostgreSQL.",
        "Diseñé un motor de formularios dinámicos desde JSON en Angular, base de su versión en React."] },
      { role: "Consultor de Software Freelance", co: "Papagayo Dev", meta: "2021 – Presente · Ecuador (Remoto, por proyectos)", pts: [
        "Entregué apps React Native, una PWA de asistencia, un ERP multitenant de nómina/RR. HH. y un CRM de crédito y cobranza.",
        "Construí flujos n8n para un chatbot omnicanal (WhatsApp y Telegram)."] }
    ],
    projects: [
      { t: "Design System en Turborepo", d: "Librería UI accesible y reutilizable de 25+ componentes documentada en Storybook y usada por 3 apps web en producción.", s: ["React", "TypeScript", "Tailwind", "Radix", "Storybook", "Turborepo"] },
      { t: "Chat con IA para Logística", d: "Asistente conversacional integrado en una plataforma B2B de entregas same-day con respuestas en streaming.", s: ["Next.js", "Vercel AI SDK", "TypeScript"] },
      { t: "Pipeline de Sincronización Asíncrona", d: "Colas con Redis que eliminaron timeouts y redujeron ~65% el procesamiento por lotes de ~10K registros diarios.", s: ["Node.js", "Redis", "PostgreSQL", "MySQL"] },
      { t: "Chatbot Omnicanal", d: "Flujos y subflujos modulares en n8n que responden consultas de citas por WhatsApp y Telegram.", s: ["n8n", "WhatsApp", "Telegram"] }
    ],
    stack: [
      ["Frontend y Mobile", ["TypeScript", "React", "Next.js", "Angular", "React Native", "Tailwind CSS", "Storybook", "PWA"]],
      ["Backend y Datos", ["Node.js", "Express", ".NET", "GraphQL", "Hasura", "PostgreSQL", "MySQL", "MongoDB", "Redis"]],
      ["Arquitectura, IA y Calidad", ["Turborepo", "DDD", "Hexagonal", "Vercel AI SDK", "n8n", "Cypress", "Vitest", "SonarQube", "SOC 2"]],
      ["Cloud y DevOps", ["GCP", "Firebase Functions", "GitHub Actions", "Stripe", "Strapi"]]
    ]
  }
};

const $ = (s) => document.querySelector(s);
let lang = localStorage.getItem("lang") || (navigator.language.startsWith("es") ? "es" : "en");
let theme = localStorage.getItem("theme") || "dark";

function render() {
  const t = I18N[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t[el.dataset.i18n]));
  $("#lang").textContent = lang === "en" ? "ES" : "EN";
  $("#cv-link").href = `assets/Stalyn_Tua_Senior_FullStack_Engineer_${lang.toUpperCase()}.pdf`;
  $("#timeline").innerHTML = t.jobs.map((j) => `
    <article class="job">
      <h4>${j.role} · <span class="co">${j.co}</span></h4>
      <p class="meta">${j.meta}</p>
      <ul>${j.pts.map((p) => `<li>${p}</li>`).join("")}</ul>
    </article>`).join("");
  $("#proj-grid").innerHTML = t.projects.map((p) => `
    <div class="card proj"><h4>${p.t}</h4><p>${p.d}</p>
    <div class="chips">${p.s.map((s) => `<span class="chip">${s}</span>`).join("")}</div></div>`).join("");
  $("#stack-grid").innerHTML = t.stack.map(([h, items]) => `
    <div class="card"><h4>${h}</h4><div class="chips">${items.map((s) => `<span class="chip">${s}</span>`).join("")}</div></div>`).join("");
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  $("#theme").textContent = theme === "dark" ? "☾" : "☀";
}

$("#lang").onclick = () => { lang = lang === "en" ? "es" : "en"; localStorage.setItem("lang", lang); render(); };
$("#theme").onclick = () => { theme = theme === "dark" ? "light" : "dark"; localStorage.setItem("theme", theme); applyTheme(); };
$("#year").textContent = new Date().getFullYear();

const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.08 });
applyTheme(); render();
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
