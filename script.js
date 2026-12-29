const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const typedRole = document.querySelector(".typed-role-text");
const languageToggle = document.querySelector(".language-toggle");
const translations = {
  en: {
    text: {
      "Inicio": "Home", "Sobre mí": "About me", "Proyectos": "Projects", "Formación": "Education",
      "Hola, soy": "Hi, I'm", "Técnico electrónico": "Electronics technician",
      "Me apasiona crear distintos tipos de páginas web, desde sitios personalizados hasta herramientas digitales innovadoras, con el objetivo de optimizar procesos, automatizar tareas y ayudar a las personas a aprovechar mejor su tiempo.": "I'm passionate about creating different kinds of websites, from custom sites to innovative digital tools, with the goal of optimizing processes, automating tasks, and helping people make better use of their time.",
      "Explorar proyectos": "Explore projects", "Conóceme mejor": "Get to know me",
      "ELECTRÓNICA · HARDWARE · SOFTWARE": "ELECTRONICS · HARDWARE · SOFTWARE",
      "DESLIZÁ PARA EXPLORAR": "SCROLL TO EXPLORE",
      "Sobre": "About", "mí": "me",
      "Soy Angel Lopez, técnico electrónico egresado de la EEST N.º 6 Albert Thomas.": "I'm Angel Lopez, an electronics technician who graduated from EEST No. 6 Albert Thomas.",
      "Disfruto transformar ideas en proyectos, ya sea desarrollando un sitio web, diseñando y ensamblando circuitos electrónicos o ensamblando computadoras. Me caracterizan la curiosidad, la creatividad y las ganas de aprender constantemente, siempre buscando nuevos desafíos y oportunidades para desarrollar mis habilidades.": "I enjoy turning ideas into projects, whether by building a website, designing and assembling electronic circuits, or putting together computers. I'm curious and creative, eager to keep learning, and always looking for new challenges and opportunities to develop my skills.",
      "DESARROLLO DE SOFTWARE": "SOFTWARE DEVELOPMENT",
      "ELECTRÓNICA": "ELECTRONICS", "HARDWARE Y REPARACIÓN": "HARDWARE & REPAIR",
      "Proyectos y experiencias entre la tecnología, el hardware y la resolución de problemas.": "Projects and hands-on experience across technology, hardware, and problem solving.",
      "SERVICIO TÉCNICO · HARDWARE": "TECH SUPPORT · HARDWARE",
      "Reparación y armado de PC": "PC repair & assembly", "Ensamblaje, limpieza y cambio de componentes. Experiencia práctica resolviendo problemas y manteniendo equipos en buen estado.": "PC assembly, cleaning, and component replacement. Hands-on experience troubleshooting and keeping computers in good working order.",
      "Diagnóstico": "Diagnostics", "Ensamblaje": "Assembly", "PROYECTO WEB": "WEB PROJECT",
      "Proyecto web desarrollado como parte de mi recorrido creando soluciones y experiencias digitales.": "A web project built as part of my journey creating digital solutions and experiences.",
      "Desarrollo web": "Web development", "Proyecto": "Project", "Ver sitio ↗": "Visit site ↗",
      "Una base técnica que combina electrónica, programación y pensamiento lógico.": "A technical foundation combining electronics, programming, and logical thinking.",
      "Técnico en Electrónica": "Electronics Technician", "Analítico ↗": "Transcript ↗", "Certificado ↗": "Certificate ↗",
      "Formación en C++, Python, Assembly y Visual Basic; diseño y armado de circuitos impresos y proyectos con Arduino.": "Training in C++, Python, Assembly, and Visual Basic; printed circuit board design and assembly, and Arduino projects.",
      "Olimpíada Matemática Argentina": "Argentine Mathematics Olympiad", "Participación y aprobación de la instancia final en Córdoba.": "Participated in and passed the final round in Córdoba.",
      "Superé distintas instancias de la competencia hasta llegar a la etapa final de OMA.": "I advanced through several rounds of the competition to reach the final stage of OMA.",
      "Creado por": "Created by", "VOLVER ARRIBA ↑": "BACK TO TOP ↑",
    },
    attributes: {
      "Angel Lopez, inicio": "Angel Lopez, home",
      "Navegación principal": "Main navigation", "Selector de idioma": "Language selector",
      "Áreas de interés": "Areas of interest", "Redes sociales": "Social media",
      "Técnico electrónico": "Electronics technician", "Visitar proyecto Group Steel": "Visit the Group Steel project",
    },
  },
};
const spanishTextNodes = new Map();
const spanishAriaLabels = new Map();
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textWalker.nextNode()) spanishTextNodes.set(textWalker.currentNode, textWalker.currentNode.nodeValue);
document.querySelectorAll("[aria-label]").forEach((element) => {
  spanishAriaLabels.set(element, element.getAttribute("aria-label"));
});
let currentLanguage = localStorage.getItem("portfolio-language") === "en" ? "en" : "es";
let typewriterTimeout;

// Devuelve el texto que corresponde al idioma elegido.
const localize = (spanish, english) => (currentLanguage === "en" ? english : spanish);

const startTypewriter = () => {
  window.clearTimeout(typewriterTimeout);
  const roleLabel = localize("Técnico electrónico", translations.en.text["Técnico electrónico"]);
  const roleCharacters = [...roleLabel];
  let characterCount = roleCharacters.length;
  let isDeleting = true;
  typedRole.textContent = roleLabel;

  const updateTypedRole = () => {
    characterCount += isDeleting ? -1 : 1;
    typedRole.textContent = roleCharacters.slice(0, characterCount).join("");

    let delay = isDeleting ? 65 : 105;
    if (characterCount === 0) {
      isDeleting = false;
      delay = 450;
    } else if (characterCount === roleCharacters.length) {
      isDeleting = true;
      delay = 1400;
    }

    typewriterTimeout = window.setTimeout(updateTypedRole, delay);
  };

  typewriterTimeout = window.setTimeout(updateTypedRole, 1400);
};

const setMenuOpen = (isOpen) => {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? localize("Cerrar menú", "Close menu") : localize("Abrir menú", "Open menu"));
  siteNav.classList.toggle("open", isOpen);
};
menuToggle.addEventListener("click", () => setMenuOpen(!siteNav.classList.contains("open")));
siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));

const updateCardLabels = (card) => {
  const heading = card.querySelector("h3").textContent.trim();
  const actionLabel = card.classList.contains("open")
    ? localize("Ocultar detalles", "Hide details")
    : localize("Mostrar detalles", "Show details");
  card.setAttribute("aria-label", `${localize("Mostrar detalles de", "Show details for")} ${heading}`);
  card.querySelector(".education-plus").setAttribute("aria-label", actionLabel);
  card.querySelector(".education-main").setAttribute("aria-label", `${actionLabel}: ${heading}`);
};

const applyLanguage = () => {
  const isEnglish = currentLanguage === "en";
  const textTranslations = isEnglish ? translations.en.text : {};
  const attributeTranslations = isEnglish ? translations.en.attributes : {};
  document.documentElement.lang = currentLanguage;

  spanishTextNodes.forEach((originalText, node) => {
    const trimmedText = originalText.trim();
    if (!trimmedText) return;
    const leadingSpace = originalText.match(/^\s*/)[0];
    const trailingSpace = originalText.match(/\s*$/)[0];
    node.nodeValue = `${leadingSpace}${textTranslations[trimmedText] || trimmedText}${trailingSpace}`;
  });

  spanishAriaLabels.forEach((originalLabel, element) => {
    element.setAttribute("aria-label", attributeTranslations[originalLabel] || originalLabel);
  });

  languageToggle.textContent = currentLanguage.toUpperCase();
  languageToggle.lang = currentLanguage;
  const toggleLabel = localize("Switch language to English", "Cambiar idioma a español");
  languageToggle.setAttribute("aria-label", toggleLabel);
  languageToggle.title = toggleLabel;
  setMenuOpen(siteNav.classList.contains("open"));
  document.querySelectorAll(".education-card").forEach(updateCardLabels);
  startTypewriter();
};

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "es" ? "en" : "es";
  localStorage.setItem("portfolio-language", currentLanguage);
  applyLanguage();
});

const navLinks = [...siteNav.querySelectorAll('a[href^="#"]')];
const sections = [...document.querySelectorAll("main section[id]")];
const scrollCue = document.querySelector(".scroll-cue");
const updateScrollCue = () => {
  scrollCue.classList.toggle("is-hidden", window.scrollY > 80);
};
window.addEventListener("scroll", updateScrollCue, { passive: true });
updateScrollCue();

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      const isActive = document.querySelector(link.hash)?.closest("section") === entry.target;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-30% 0px -60% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll(".education-card").forEach((card) => {
  const trigger = card.querySelector(".education-main");
  const toggle = card.querySelector(".education-plus");
  const extra = card.querySelector(".education-detail");
  const setExpanded = (expanded) => {
    card.classList.toggle("open", expanded);
    extra.setAttribute("aria-hidden", String(!expanded));
    extra.inert = !expanded;
    trigger.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-expanded", String(expanded));
    updateCardLabels(card);
    toggle.textContent = expanded ? "×" : "+";
  };
  const toggleExpanded = () => setExpanded(!card.classList.contains("open"));

  trigger.addEventListener("click", toggleExpanded);
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleExpanded();
    }
  });
  toggle.addEventListener("click", toggleExpanded);
  trigger.setAttribute("tabindex", "0");
  trigger.setAttribute("role", "button");
  trigger.setAttribute("aria-expanded", "false");
});

applyLanguage();