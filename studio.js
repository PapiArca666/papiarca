(function () {
  "use strict";

  const TRANSLATIONS = {
    es: {
      pageTitle: "Arca Studio — Webs & Bots a medida",
      "nav.profile": "← @papiarca",
      "nav.services": "Servicios",
      "nav.work": "Trabajos",
      "nav.pricing": "Packs",
      "nav.faq": "FAQ",
      "nav.cta": "Encargar",
      "hero.badge": "Disponible para nuevos encargos",
      "hero.title": "Webs rápidas, modernas y bots hechos a tu medida.",
      "hero.sub":
        "Diseño y desarrollo páginas personales, landing pages, portafolios y bots de Discord desde cero: código limpio, sin plantillas pesadas y listos para publicar online.",
      "hero.btnPrimary": "Pedir presupuesto",
      "hero.btnDiscord": "Hablar por Discord",
      "stats.speedVal": "< 1s",
      "stats.speedLbl": "Carga optimizada",
      "stats.customVal": "100%",
      "stats.customLbl": "Diseño a medida",
      "stats.deployVal": "PC & Móvil",
      "stats.deployLbl": "Diseño responsive",
      "services.eyebrow": "Qué hago",
      "services.title": "Servicios",
      "services.s1Title": "Páginas Personales / Link-in-Bio",
      "services.s1Desc":
        "Tarjetas interactivas con música, redes, estado de Discord en vivo, fondo animado y diseño único que no parece una plantilla genérica.",
      "services.s2Title": "Landing Pages y Webs de Negocio",
      "services.s2Desc":
        "Páginas enfocadas a presentar tu producto, proyecto o servicio con claridad, adaptadas a móvil y optimizadas para SEO básico.",
      "services.s3Title": "Portafolios y Diseños a Medida",
      "services.s3Desc":
        "Espacios visuales cuidados para mostrar proyectos, capturas o trabajos con transiciones fluidas y código fácil de mantener.",
      "services.s4Title": "Bots de Discord, Scripts & Soporte Tech",
      "services.s4Desc":
        "Bots personalizados con comandos slash, tickets, moderación o automatizaciones, además de asesoría en hardware, PC building y redes.",
      "work.eyebrow": "Ejemplos reales",
      "work.title": "Trabajos recientes",
      "work.w1Tag": "Link-in-Bio",
      "work.w1Desc":
        "Página personal con estilo glassmorphism, vídeo de fondo, reproductor de música y estado de Discord en vivo.",
      "work.w2Tag": "Landing Page",
      "work.w2Desc":
        "Web de servicios bilingüe (ES/EN) con selector de packs, preguntas frecuentes y generador de pedido para Discord.",
      "work.w3Tag": "Código & Repos",
      "work.w3Desc":
        "Proyectos públicos, scripts, experimentos web y herramientas propias disponibles en mi perfil de GitHub.",
      "pricing.eyebrow": "Tarifas claras",
      "pricing.title": "Packs orientativos",
      "pricing.popular": "Más pedido",
      "pricing.choose": "Elegir este pack",
      "pricing.p1Name": "Starter",
      "pricing.p1Price": "Desde 15 €",
      "pricing.p1Eta": "Entrega orientativa: 2–4 días",
      "pricing.p1Desc":
        "Ideal para una página personal o Link-in-Bio limpia y lista para compartir.",
      "pricing.p1F1": "Diseño responsive móvil y PC",
      "pricing.p1F2": "Enlaces, bio, música o fondo",
      "pricing.p1F3": "Código fuente listo para subir",
      "pricing.p2Name": "Pro Web",
      "pricing.p2Price": "Desde 35 €",
      "pricing.p2Eta": "Entrega orientativa: 5–10 días",
      "pricing.p2Desc":
        "Para landing pages, portafolios o webs de proyecto con varias secciones a medida.",
      "pricing.p2F1": "Secciones completas a medida",
      "pricing.p2F2": "Animaciones ligeras + Open Graph",
      "pricing.p2F3": "Formulario o integraciones API",
      "pricing.p3Name": "Bot / Custom",
      "pricing.p3Price": "A medida",
      "pricing.p3Eta": "Entrega orientativa: según alcance",
      "pricing.p3Desc":
        "Bots de Discord, automatizaciones, scripts o soporte técnico y montaje PC.",
      "pricing.p3F1": "Comandos slash y funciones propias",
      "pricing.p3F2": "Código limpio documentado",
      "pricing.p3F3": "Soporte y ajustes incluidos",
      "pricing.note":
        "* Dominio propio, hosting de pago y mantenimiento mensual se presupuestan aparte.",
      "addons.title": "Extras opcionales",
      "addons.a1": "Configuración dominio / hosting",
      "addons.a1Price": "+10 €",
      "addons.a2": "Sección o página extra",
      "addons.a2Price": "+10 €",
      "addons.a3": "Entrega urgente (24–48 h)",
      "addons.a3Price": "+15 €",
      "addons.a4": "Mantenimiento mensual",
      "addons.a4Price": "A consultar",
      "pricing.payLabel": "Pagos aceptados:",
      "pricing.payBank": "Transferencia",
      "process.st1Title": "Me cuentas tu idea",
      "process.st1Desc":
        "Rellenas el formulario de abajo o me escribes por Discord con lo que necesitas.",
      "process.st2Title": "Ves avances en vivo",
      "process.st2Desc":
        "Te paso enlace de prueba mientras lo construyo para pulir colores, textos y detalles.",
      "process.st3Title": "Entrega y subida",
      "process.st3Desc":
        "Te entrego el código completo listo para usar y te guío si necesitas publicarla.",
      "faq.eyebrow": "Dudas rápidas",
      "faq.title": "Preguntas frecuentes",
      "faq.q1": "¿El dominio o el hosting van incluidos?",
      "faq.a1":
        "No. El precio incluye el diseño y el código fuente listo para subir. Si necesitas ayuda con dominio propio o hosting, te guío o lo configuramos aparte.",
      "faq.q2": "¿Cuántas revisiones incluye cada encargo?",
      "faq.a2":
        "Incluye 2 rondas de ajustes (colores, textos, distribución y detalles) antes de la entrega final para que quede tal como lo quieres.",
      "faq.q3": "¿Cómo funciona el pago?",
      "faq.a3":
        "Normalmente 50% al confirmar el encargo y 50% antes de la entrega final, una vez que hayas visto la vista previa y dado el visto bueno.",
      "faq.q4": "¿Cuánto tarda en estar listo?",
      "faq.a4":
        "Una página Starter suele estar en 2–4 días, una Pro Web en 5–10 días y los bots o proyectos a medida dependen de las funciones que necesites.",
      "order.eyebrow": "Contacto directo",
      "order.title": "Pide tu presupuesto",
      "order.desc":
        "Completa los datos: generaré un resumen listo para copiar con un clic y abrir mi Discord para enviármelo sin perder tiempo.",
      "order.directLabel": "¿Prefieres ir directo?",
      "order.copyUser": "Discord:",
      "order.directBtn": "Abrir perfil de Discord ↗",
      "order.copyEmail": "Email:",
      "order.emailBtn": "Escribir por Email ↗",
      "order.igBtn": "Instagram:",
      "form.nameLabel": "Tu nombre o usuario de Discord",
      "form.namePh": "ej. Alex (@alexdev)",
      "form.serviceLabel": "Servicio / Pack",
      "form.optStarter": "Página Personal / Link-in-Bio (Starter)",
      "form.optPro": "Landing Page / Portafolio a medida (Pro Web)",
      "form.optBot": "Bot de Discord / Automatización / Tech",
      "form.optOther": "Otro proyecto a medida",
      "form.budgetLabel": "Presupuesto aprox.",
      "form.budgetPh": "ej. 20€ - 50€",
      "form.detailsLabel": "Cuéntame qué necesitas",
      "form.detailsPh":
        "Colores, referencias, secciones o funciones que te gustaría tener...",
      "form.submit": "Preparar y copiar pedido para Discord",
      "form.readyTitle": "✓ Mensaje copiado al portapapeles",
      "form.copyAgain": "Copiar otra vez",
      "form.openDiscord": "Ir a Discord y pegar mensaje ↗",
      "form.sendEmail": "Enviar por Email ↗",
      "footer.by": "por",
      "toast.copied": "Pedido copiado — pégalo en mi DM de Discord",
      "toast.userCopied": "Usuario copiado: hate.0_0",
      "toast.emailCopied": "Email copiado: akram.orch@gmail.com",
    },
    en: {
      pageTitle: "Arca Studio — Custom Websites & Bots",
      "nav.profile": "← @papiarca",
      "nav.services": "Services",
      "nav.work": "Work",
      "nav.pricing": "Plans",
      "nav.faq": "FAQ",
      "nav.cta": "Order",
      "hero.badge": "Available for new commissions",
      "hero.title": "Fast, modern websites and custom bots built for you.",
      "hero.sub":
        "I design and code personal pages, landing pages, portfolios, and Discord bots from scratch: clean code, no bloated templates, ready to launch online.",
      "hero.btnPrimary": "Request a quote",
      "hero.btnDiscord": "Chat on Discord",
      "stats.speedVal": "< 1s",
      "stats.speedLbl": "Optimized load",
      "stats.customVal": "100%",
      "stats.customLbl": "Custom design",
      "stats.deployVal": "Any device",
      "stats.deployLbl": "Responsive design",
      "services.eyebrow": "What I build",
      "services.title": "Services",
      "services.s1Title": "Personal Pages / Link-in-Bio",
      "services.s1Desc":
        "Interactive profile cards with music, socials, live Discord status, animated backdrop, and a unique look instead of generic templates.",
      "services.s2Title": "Landing Pages & Business Sites",
      "services.s2Desc":
        "Focused pages built to showcase your product, project, or service clearly, mobile-friendly and ready with clean SEO basics.",
      "services.s3Title": "Portfolios & Custom Designs",
      "services.s3Desc":
        "Polished visual showcases for creators, devs, or personal brands with smooth transitions and maintainable code.",
      "services.s4Title": "Discord Bots, Scripts & Tech Support",
      "services.s4Desc":
        "Custom Discord bots with slash commands, tickets, moderation or automations, plus PC building and networking advice.",
      "work.eyebrow": "Real examples",
      "work.title": "Recent work",
      "work.w1Tag": "Link-in-Bio",
      "work.w1Desc":
        "Personal glassmorphism page with video backdrop, music player, and live Discord status.",
      "work.w2Tag": "Landing Page",
      "work.w2Desc":
        "Bilingual (ES/EN) services site with package selector, FAQ accordion, and Discord quote generator.",
      "work.w3Tag": "Code & Repos",
      "work.w3Desc":
        "Public projects, scripts, web experiments, and custom tools available on my GitHub profile.",
      "pricing.eyebrow": "Clear rates",
      "pricing.title": "Starting packages",
      "pricing.popular": "Most popular",
      "pricing.choose": "Choose this plan",
      "pricing.p1Name": "Starter",
      "pricing.p1Price": "From €15",
      "pricing.p1Eta": "Estimated delivery: 2–4 days",
      "pricing.p1Desc":
        "Ideal for a clean personal page or Link-in-Bio ready to share.",
      "pricing.p1F1": "Mobile & desktop responsive",
      "pricing.p1F2": "Links, bio, music or backdrop",
      "pricing.p1F3": "Ready-to-host source code",
      "pricing.p2Name": "Pro Web",
      "pricing.p2Price": "From €35",
      "pricing.p2Eta": "Estimated delivery: 5–10 days",
      "pricing.p2Desc":
        "For landing pages, portfolios, or multi-section custom websites.",
      "pricing.p2F1": "Full custom sections",
      "pricing.p2F2": "Smooth animations + Open Graph",
      "pricing.p2F3": "Contact form or API integrations",
      "pricing.p3Name": "Bot / Custom",
      "pricing.p3Price": "Custom quote",
      "pricing.p3Eta": "Estimated delivery: scope-based",
      "pricing.p3Desc":
        "Discord bots, automations, scripts, or PC & tech consulting.",
      "pricing.p3F1": "Custom slash commands & features",
      "pricing.p3F2": "Clean documented code",
      "pricing.p3F3": "Setup & tweaks included",
      "pricing.note":
        "* Custom domains, paid hosting, and monthly maintenance are quoted separately.",
      "addons.title": "Optional add-ons",
      "addons.a1": "Domain / hosting setup",
      "addons.a1Price": "+€10",
      "addons.a2": "Extra section or page",
      "addons.a2Price": "+€10",
      "addons.a3": "Rush delivery (24–48 h)",
      "addons.a3Price": "+€15",
      "addons.a4": "Monthly maintenance",
      "addons.a4Price": "Ask for quote",
      "pricing.payLabel": "Accepted payments:",
      "pricing.payBank": "Bank transfer",
      "process.st1Title": "Share your idea",
      "process.st1Desc":
        "Fill out the quick form below or DM me on Discord with what you have in mind.",
      "process.st2Title": "Live preview",
      "process.st2Desc":
        "I send you a live preview link as I build so we can fine-tune colors, copy, and details.",
      "process.st3Title": "Delivery & launch",
      "process.st3Desc":
        "You get the full source code ready to use, plus guidance if you want to deploy it.",
      "faq.eyebrow": "Quick answers",
      "faq.title": "FAQ",
      "faq.q1": "Are domain and hosting included?",
      "faq.a1":
        "No. Pricing covers custom design and ready-to-host source code. If you need help picking a domain or setting up hosting, I can guide you or configure it separately.",
      "faq.q2": "How many revisions are included?",
      "faq.a2":
        "Each commission includes 2 rounds of tweaks (colors, copy, layout, and details) before final delivery.",
      "faq.q3": "How does payment work?",
      "faq.a3":
        "Usually 50% upfront to start and 50% before final delivery once you've reviewed and approved the preview.",
      "faq.q4": "How long does it take?",
      "faq.a4":
        "A Starter page usually takes 2–4 days, Pro Web takes 5–10 days, and custom bots depend on the requested features.",
      "order.eyebrow": "Direct contact",
      "order.title": "Request a quote",
      "order.desc":
        "Fill in your details: I will generate a ready-to-paste summary and copy it so you can send it straight to my Discord DM.",
      "order.directLabel": "Prefer to DM directly?",
      "order.copyUser": "Discord:",
      "order.directBtn": "Open Discord profile ↗",
      "order.copyEmail": "Email:",
      "order.emailBtn": "Send an Email ↗",
      "order.igBtn": "Instagram:",
      "form.nameLabel": "Your name or Discord handle",
      "form.namePh": "e.g. Alex (@alexdev)",
      "form.serviceLabel": "Service / Plan",
      "form.optStarter": "Personal Page / Link-in-Bio (Starter)",
      "form.optPro": "Custom Landing Page / Portfolio (Pro Web)",
      "form.optBot": "Discord Bot / Automation / Tech",
      "form.optOther": "Other custom project",
      "form.budgetLabel": "Approx. budget",
      "form.budgetPh": "e.g. €20 - €50",
      "form.detailsLabel": "Tell me what you need",
      "form.detailsPh":
        "Colors, references, sections, or features you would like...",
      "form.submit": "Prepare & copy order for Discord",
      "form.readyTitle": "✓ Message copied to clipboard",
      "form.copyAgain": "Copy again",
      "form.openDiscord": "Open Discord & paste DM ↗",
      "form.sendEmail": "Send via Email ↗",
      "footer.by": "by",
      "toast.copied": "Order copied — paste it in my Discord DM",
      "toast.userCopied": "Username copied: hate.0_0",
      "toast.emailCopied": "Email copied: akram.orch@gmail.com",
    },
  };

  const langButtons = document.querySelectorAll(".lang-btn");
  const packButtons = document.querySelectorAll(".pick-pack-btn");
  const orderForm = document.getElementById("orderForm");
  const clientNameEl = document.getElementById("clientName");
  const serviceSelectEl = document.getElementById("serviceSelect");
  const budgetInputEl = document.getElementById("budgetInput");
  const detailsInputEl = document.getElementById("detailsInput");
  const orderResultEl = document.getElementById("orderResult");
  const orderPreviewEl = document.getElementById("orderPreview");
  const copyAgainBtn = document.getElementById("copyAgainBtn");
  const copyDiscordUserBtn = document.getElementById("copyDiscordUserBtn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const sendEmailOrderLink = document.getElementById("sendEmailOrderLink");
  const toastEl = document.getElementById("toast");

  let currentLang = "es";
  try {
    const saved = localStorage.getItem("arca_studio_lang");
    if (saved === "es" || saved === "en") currentLang = saved;
  } catch {
    // Ignorar si localStorage no está disponible
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.placeholder = dict[key];
    });

    langButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === currentLang);
    });

    try {
      localStorage.setItem("arca_studio_lang", currentLang);
    } catch {
      // Ignorar
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  packButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const pack = btn.getAttribute("data-pack");
      if (serviceSelectEl && pack) {
        serviceSelectEl.value = pack;
      }
      const orderSection = document.getElementById("order");
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: "smooth" });
      }
      if (clientNameEl) {
        setTimeout(() => clientNameEl.focus(), 350);
      }
    });
  });

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = text;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
    }
  }

  function buildOrderMessage() {
    const name = (clientNameEl.value || "").trim();
    const serviceLabel =
      serviceSelectEl.options[serviceSelectEl.selectedIndex]?.textContent.trim() || "";
    const budget = (budgetInputEl.value || "").trim() || (currentLang === "es" ? "A consultar" : "Open to quote");
    const details = (detailsInputEl.value || "").trim();

    if (currentLang === "en") {
      return [
        "Hi Arca! I'd like to request a quote from Arca Studio:",
        `• Client: ${name}`,
        `• Service: ${serviceLabel}`,
        `• Budget: ${budget}`,
        `• Details: ${details}`,
      ].join("\n");
    }

    return [
      "¡Hola Arca! Quiero pedir presupuesto en Arca Studio:",
      `• Cliente: ${name}`,
      `• Servicio: ${serviceLabel}`,
      `• Presupuesto: ${budget}`,
      `• Detalles: ${details}`,
    ].join("\n");
  }

  if (orderForm) {
    orderForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const message = buildOrderMessage();
      await copyText(message);
      if (orderPreviewEl) orderPreviewEl.textContent = message;
      if (sendEmailOrderLink) {
        const subject = currentLang === "en" ? "Arca Studio Quote Request" : "Presupuesto Arca Studio";
        sendEmailOrderLink.href = `mailto:akram.orch@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      }
      if (orderResultEl) orderResultEl.classList.remove("is-hidden");
      showToast(TRANSLATIONS[currentLang]["toast.copied"]);
    });
  }

  if (copyAgainBtn) {
    copyAgainBtn.addEventListener("click", async () => {
      const text = orderPreviewEl ? orderPreviewEl.textContent : "";
      if (!text) return;
      await copyText(text);
      showToast(TRANSLATIONS[currentLang]["toast.copied"]);
    });
  }

  if (copyDiscordUserBtn) {
    copyDiscordUserBtn.addEventListener("click", async () => {
      const user = copyDiscordUserBtn.getAttribute("data-discord-user") || "hate.0_0";
      await copyText(user);
      showToast(TRANSLATIONS[currentLang]["toast.userCopied"]);
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "akram.orch@gmail.com";
      await copyText(email);
      showToast(TRANSLATIONS[currentLang]["toast.emailCopied"]);
    });
  }

  applyLanguage(currentLang);

  // Aparición sutil al hacer scroll
  const revealItems = document.querySelectorAll(".reveal");
  if (revealItems.length > 0) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealItems.forEach((el) => observer.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add("is-revealed"));
    }
  }
})();
