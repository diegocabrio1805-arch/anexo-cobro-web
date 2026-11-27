/* ==========================================================================
   ANEXO COBRO — Motor Pro GSAP 3 + ScrollTrigger + Simulador Radar GPS 60fps + Video
   Teléfono oficial actualizado: +595 981 874 120
   ========================================================================== */

(function () {
  const WA_NUMBER = "595981874120";
  const EMAIL_ADDR = "diegocabrio1805@gmail.com";

  // 1. Tema Oscuro Exclusivo Fijo (sin modo claro)
  document.documentElement.setAttribute("data-theme", "dark");
  try { localStorage.removeItem("anexo_web_theme"); } catch (_) {}

  // 1.5 Selector Multi-Idioma en Vivo (ES · PT · EN · FR — los 4 idiomas reales de Anexo Cobro)
  const I18N_WEB = {
    es: {
      "nav.home": "Inicio",
      "nav.plans": "Planes",
      "nav.download": "Descargar APK",
      "nav.ai": "Auditoría IA",
      "nav.radar": "Radar GPS",
      "nav.ticket": "Ticket 58mm",
      "nav.faq": "FAQ",
      "nav.contact": "Contacto",
      "nav.webapp": "Abrir App Web",
      "nav.demo": "Demo 15 Días Gratis",
      "dl.kicker": "APK Oficial Android + Web App para PC",
      "dl.title": 'Descargá <span class="cb-underline">Anexo Cobro</span> gratis',
      "dl.lead": "Instalación directa en tu celular Android para cobrar 100% sin internet, imprimir en 58 mm y auditar cada ruta por GPS. Desde la oficina entrás directo por navegador sin instalar nada.",
      "dl.btnApk": "Descargar APK Android (13,4 MB)",
      "dl.btnWeb": "Abrir Web App en PC →",
      "dl.ctaTop": "Descargar APK",
      "dl.androidTitle": "Android (APK Nativa)",
      "dl.androidDesc": "Diseñada para cobradores en calle y gerentes. Descarga solo su cartera asignada para volar incluso en celulares Android económicos.",
      "dl.webTitle": "Web App (PC / Laptop / Móvil)",
      "dl.webDesc": "Ideal para dueños, gerentes y cierre de caja en oficina. Entrá desde Chrome o Edge sin descargar ni instalar programas pesados.",
      "planes.kicker": "Precios claros en Guaraníes (Gs.) y USD · Cero comisión por cobro · 4 Idiomas",
      "planes.title": 'Elegí el plan exacto para <span class="cb-underline">blindar tu caja</span> y auditar con IA',
      "planes.lead": "Empezá hoy con <strong>15 días gratis sin tarjeta</strong>. Cortá las fugas en calle con <strong>Auditoría IA por cobrador y cartera</strong>, GPS Obligatorio, app Android 100% offline, tickets Bluetooth 58/80 mm y 4 idiomas nativos (ES · PT · EN · FR).",
      "home.kicker": "Plataforma SaaS + App Android · Auditoría IA · 4 Idiomas (ES · PT · EN · FR)",
      "home.title": 'Eliminá fugas de efectivo y <span class="cb-underline">auditá con IA</span> a cada cobrador y tu cartera',
      "home.lead": "<strong>Anexo Cobro</strong> evalúa automáticamente de 0 a 100 a cada rutero, detecta clientes con 6+ días sin visita, analiza el riesgo de toda tu cartera con IA, bloquea el celular si apagan el GPS e imprime en 58mm sin señal.",
      "ai.kicker": "Nuevo Video Motion · Inteligencia Artificial + Sistema Políglota Real",
      "ai.title": "Auditoría Senior por IA de cada Cobrador, Diagnóstico de Cartera y 4 Idiomas Nativos",
      "ai.lead": "Ningún cobrador puede esconder ausencias ni maquillar atrasos: el motor de Inteligencia Artificial audita rutero por rutero, radiografía la salud de tu cartera de clientes y opera en Español, Portugués, Inglés y Francés.",
      "ai.c1.title": "Auditor Senior IA por Cobrador (0–100 pts)",
      "ai.c1.desc": "Evalúa cobertura diaria, semanal y mensual de cada rutero, exige registrar PAGO o NO PAGO, marca en ROJO clientes con 6+ días hábiles sin visita y exporta el dictamen en PDF.",
      "ai.c2.title": "Auditoría IA de Cartera de Clientes",
      "ai.c2.desc": "Analiza préstamos activos, capital en calle, gastos y utilidad proyectada; calcula el Nivel de Riesgo (Bajo/Medio/Alto), segmenta brechas de atención y redacta extractos persuasivos por WhatsApp.",
      "ai.c3.title": "4 Idiomas Nativos (ES · PT · EN · FR)",
      "ai.c3.desc": "Cambiá en 1 toque el idioma completo de la Web, APK Android, tickets térmicos y reportes PDF. Ideal para Paraguay, frontera con Brasil y operaciones en 36 países con feriados automáticos.",
      "float.demo": "Demo 15 Días"
    },
    pt: {
      "nav.home": "Início",
      "nav.plans": "Planos",
      "nav.download": "Baixar APK",
      "nav.ai": "Auditoria IA",
      "nav.radar": "Radar GPS",
      "nav.ticket": "Ticket 58mm",
      "nav.faq": "FAQ",
      "nav.contact": "Contato",
      "nav.webapp": "Abrir App Web",
      "nav.demo": "Demo 15 Dias Grátis",
      "dl.kicker": "APK Oficial Android + Web App para PC",
      "dl.title": 'Baixe o <span class="cb-underline">Anexo Cobro</span> grátis',
      "dl.lead": "Instalação direta no seu celular Android para cobrar 100% sem internet, imprimir em 58 mm e auditar cada rota por GPS. Do escritório, acesse direto pelo navegador.",
      "dl.btnApk": "Baixar APK Android (13,4 MB)",
      "dl.btnWeb": "Abrir Web App no PC →",
      "dl.ctaTop": "Baixar APK",
      "dl.androidTitle": "Android (APK Nativo)",
      "dl.androidDesc": "Feito para cobradores na rua e gerentes. Baixa apenas a carteira atribuída para rodar rápido até em celulares Android simples.",
      "dl.webTitle": "Web App (PC / Notebook / Celular)",
      "dl.webDesc": "Ideal para donos, gerentes e fechamento de caixa no escritório. Acesse pelo Chrome ou Edge sem instalar nada.",
      "planes.kicker": "Preços claros em Guaranis (Gs.) e USD · Zero comissão por cobrança · 4 Idiomas",
      "planes.title": 'Escolha o plano exato para <span class="cb-underline">blindar seu caixa</span> e auditar com IA',
      "planes.lead": "Comece hoje com <strong>15 dias grátis sem cartão</strong>. Elimine desvios na rua com <strong>Auditoria IA por cobrador e carteira</strong>, GPS Obrigatório, app Android 100% offline, recibos Bluetooth 58/80 mm e 4 idiomas nativos (ES · PT · EN · FR).",
      "home.kicker": "Plataforma SaaS + App Android · Auditoria IA · 4 Idiomas (ES · PT · EN · FR)",
      "home.title": 'Elimine desvios de caixa e <span class="cb-underline">audite com IA</span> cada cobrador e sua carteira',
      "home.lead": "<strong>Anexo Cobro</strong> avalia de 0 a 100 cada cobrador, detecta clientes há 6+ dias sem visita, analisa o risco de toda a sua carteira com IA, bloqueia a tela se desligarem o GPS e imprime em 58mm sem internet.",
      "ai.kicker": "Vídeo Motion · Inteligência Artificial + Sistema Multilíngue Real",
      "ai.title": "Auditoria Sênior por IA de cada Cobrador, Diagnóstico de Carteira e 4 Idiomas Nativos",
      "ai.lead": "Nenhum cobrador esconde visitas perdidas: a Inteligência Artificial audita rota por rota, analisa a saúde da carteira de clientes e opera em Espanhol, Português, Inglês e Francês.",
      "ai.c1.title": "Auditor Sênior IA por Cobrador (0–100 pts)",
      "ai.c1.desc": "Avalia a cobertura diária, semanal e mensal de cada cobrador, exige registro de PAGAMENTO ou NÃO PAGAMENTO, destaca em VERMELHO clientes com 6+ dias úteis sem visita e gera PDF.",
      "ai.c2.title": "Auditoria IA da Carteira de Clientes",
      "ai.c2.desc": "Analisa empréstimos ativos, capital na rua, despesas e lucro projetado; calcula o Risco (Baixo/Médio/Alto) e redige extratos persuasivos para WhatsApp.",
      "ai.c3.title": "4 Idiomas Nativos (ES · PT · EN · FR)",
      "ai.c3.desc": "Altere em 1 toque o idioma do painel Web, APK Android, recibos térmicos e relatórios PDF. Perfeito para fronteira Brasil–Paraguai e 36 países.",
      "float.demo": "Demo 15 Dias"
    },
    en: {
      "nav.home": "Home",
      "nav.plans": "Plans",
      "nav.download": "Download APK",
      "nav.ai": "AI Audit",
      "nav.radar": "GPS Radar",
      "nav.ticket": "58mm Ticket",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "nav.webapp": "Open Web App",
      "nav.demo": "15-Day Free Demo",
      "dl.kicker": "Official Android APK + PC Web App",
      "dl.title": 'Download <span class="cb-underline">Anexo Cobro</span> free',
      "dl.lead": "Direct installation on Android to collect 100% offline, print 58mm receipts, and audit every route by GPS. From the office, open directly in your browser.",
      "dl.btnApk": "Download Android APK (13.4 MB)",
      "dl.btnWeb": "Open PC Web App →",
      "dl.ctaTop": "Download APK",
      "dl.androidTitle": "Android (Native APK)",
      "dl.androidDesc": "Built for field collectors and managers. Downloads only assigned clients so it runs smoothly even on entry-level Android phones.",
      "dl.webTitle": "Web App (PC / Laptop / Mobile)",
      "dl.webDesc": "Ideal for owners, managers, and cash closing at the office. Open from Chrome or Edge without installing heavy software.",
      "planes.kicker": "Transparent pricing in Guaranies (Gs.) & USD · Zero collection fees · 4 Languages",
      "planes.title": 'Pick the exact plan to <span class="cb-underline">lock down cash</span> & audit with AI',
      "planes.lead": "Start today with a <strong>15-day free trial, no card required</strong>. Stop field cash leaks with <strong>AI Collector & Portfolio Auditing</strong>, Mandatory GPS lock, 100% offline Android APK, 58/80mm Bluetooth receipts, and 4 native languages (ES · PT · EN · FR).",
      "home.kicker": "SaaS Platform + Android APK · AI Auditor · 4 Languages (ES · PT · EN · FR)",
      "home.title": 'Stop field cash leaks and <span class="cb-underline">AI-audit</span> every collector & client portfolio',
      "home.lead": "<strong>Anexo Cobro</strong> scores every route collector from 0 to 100, flags clients unvisited for 6+ business days, diagnoses portfolio risk with AI, locks the phone if GPS is turned off, and prints 58mm tickets offline.",
      "ai.kicker": "Motion Showcase · Artificial Intelligence + Native Multilingual Core",
      "ai.title": "Senior AI Audit per Collector, Client Portfolio Diagnostics & 4 Native Languages",
      "ai.lead": "No collector can hide skipped visits: our AI engine audits every collector individually, X-rays your entire client portfolio health, and runs natively in Spanish, Portuguese, English, and French.",
      "ai.c1.title": "Senior AI Collector Auditor (0–100 pts)",
      "ai.c1.desc": "Evaluates daily, weekly, and monthly route coverage, enforces PAID or NO-PAY logging, flags clients with 6+ unvisited business days in RED, and exports PDF audit reports.",
      "ai.c2.title": "AI Client Portfolio Diagnostics",
      "ai.c2.desc": "Analyzes active loans, street capital, expenses, and net profit; computes Portfolio Risk (Low/Medium/High) and writes persuasive WhatsApp account statements.",
      "ai.c3.title": "4 Native Languages (ES · PT · EN · FR)",
      "ai.c3.desc": "Switch the entire Web dashboard, Android APK, thermal receipts, and PDF reports in 1 click across 36 countries with automatic national holidays.",
      "float.demo": "15-Day Demo"
    },
    fr: {
      "nav.home": "Accueil",
      "nav.plans": "Tarifs",
      "nav.download": "Télécharger APK",
      "nav.ai": "Audit IA",
      "nav.radar": "Radar GPS",
      "nav.ticket": "Ticket 58mm",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "nav.webapp": "Ouvrir l'App Web",
      "nav.demo": "Démo 15 Jours Gratuite",
      "dl.kicker": "APK Android Officiel + Web App PC",
      "dl.title": 'Téléchargez <span class="cb-underline">Anexo Cobro</span> gratuit',
      "dl.lead": "Installation directe sur Android pour encaisser 100% hors-ligne, imprimer en 58 mm et auditer chaque tournée par GPS. Au bureau, accédez par navigateur.",
      "dl.btnApk": "Télécharger APK Android (13,4 Mo)",
      "dl.btnWeb": "Ouvrir l'App Web PC →",
      "dl.ctaTop": "Télécharger APK",
      "dl.androidTitle": "Android (APK Natif)",
      "dl.androidDesc": "Conçu pour les encaisseurs et gérants. Ne télécharge que le portefeuille assigné pour rester fluide même sur Android d'entrée de gamme.",
      "dl.webTitle": "Web App (PC / Portable / Mobile)",
      "dl.webDesc": "Idéal pour les gérants et la clôture de caisse au bureau. Ouvrez depuis Chrome ou Edge sans rien installer.",
      "planes.kicker": "Tarifs clairs en Guaranis (Gs.) et USD · Zéro commission · 4 Langues",
      "planes.title": 'Choisissez le plan idéal pour <span class="cb-underline">blinder votre caisse</span> et auditer par IA',
      "planes.lead": "Démarrez avec <strong>15 jours gratuits sans carte</strong>. Éliminez les fuites terrain grâce à l'<strong>Audit IA par encaisseur et portefeuille</strong>, GPS Obligatoire, APK Android 100% hors-ligne, reçus Bluetooth 58/80 mm et 4 langues natives (ES · PT · EN · FR).",
      "home.kicker": "Plateforme SaaS + APK Android · Audit IA · 4 Langues (ES · PT · EN · FR)",
      "home.title": 'Éliminez les pertes terrain et <span class="cb-underline">auditez par IA</span> chaque encaisseur et portefeuille',
      "home.lead": "<strong>Anexo Cobro</strong> note de 0 à 100 chaque encaisseur, signale les clients sans visite depuis 6+ jours, analyse le risque du portefeuille par IA, verrouille l'écran si le GPS est coupé et imprime en 58mm hors-ligne.",
      "ai.kicker": "Vidéo Motion · Intelligence Artificielle + Système Multilingue Natif",
      "ai.title": "Audit Senior par IA de chaque Encaisseur, Diagnostic Portefeuille et 4 Langues Natives",
      "ai.lead": "Aucun encaisseur ne peut masquer une absence : l'IA audite chaque tournée, analyse la santé de votre portefeuille clients et fonctionne en Espagnol, Portugais, Anglais et Français.",
      "ai.c1.title": "Auditeur Senior IA par Encaisseur (0–100 pts)",
      "ai.c1.desc": "Évalue la couverture quotidienne/hebdomadaire/mensuelle, exige un statut PAYÉ ou NON PAYÉ, marque en ROUGE les clients sans visite depuis 6+ jours ouvrés et exporte un PDF.",
      "ai.c2.title": "Audit IA du Portefeuille Clients",
      "ai.c2.desc": "Analyse prêts actifs, capital engagé, dépenses et bénéfice net ; calcule le Risque (Faible/Moyen/Élevé) et rédige des relevés WhatsApp persuasifs.",
      "ai.c3.title": "4 Langues Natives (ES · PT · EN · FR)",
      "ai.c3.desc": "Changez en 1 clic la langue du panneau Web, de l'APK Android, des tickets thermiques et des rapports PDF dans 36 pays avec jours fériés automatiques.",
      "float.demo": "Démo 15 Jours"
    }
  };

  function applyWebLanguage(lang) {
    if (!I18N_WEB[lang]) lang = "es";
    document.documentElement.setAttribute("lang", lang);
    try { localStorage.setItem("anexo_web_lang", lang); } catch (_) {}
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang-btn") === lang);
    });
    const dict = I18N_WEB[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });
  }

  const initialLang = (function () {
    try { return localStorage.getItem("anexo_web_lang") || "es"; } catch (_) { return "es"; }
  })();
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => applyWebLanguage(btn.getAttribute("data-lang-btn")));
  });
  if (initialLang !== "es") applyWebLanguage(initialLang);

  // 2. Menú móvil
  const drawer = document.getElementById("mobile-drawer");
  document.querySelectorAll("[data-mobile-open]").forEach((b) =>
    b.addEventListener("click", () => drawer && drawer.classList.add("is-open"))
  );
  document.querySelectorAll("[data-mobile-close]").forEach((b) =>
    b.addEventListener("click", () => drawer && drawer.classList.remove("is-open"))
  );
  if (drawer) {
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) drawer.classList.remove("is-open");
    });
  }

  // 3. Spotlight Radial Magnético en Tarjetas (solo mouse fino)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".cb-plan, .cb-tab-card, .guarantee-item").forEach((card) => {
      card.classList.add("spotlight-card");
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // 4. Calculadora Recomendadora de Plan + Precios en Guaraníes y USD
  let currentPeriod = "annual";
  let currentCurrency = "gs";
  let currentRoiProfile = "individual";

  const PRICING_DATA = {
    individual: {
      label: "Individual · 1 Zona",
      gs: {
        monthly:   { price: "Gs. 80.000", billed: "Precio fijo por zona · 1 Gerente + 1 Cobrador", save: "", tape: ["Individual · 1 Zona (Mensual)", "1 Gerente + 1 Cobrador activo", "Tarifa fija = Gs. 80.000 / zona", "Cero comisión por cobro"] },
        quarterly: { price: "Gs. 80.000", billed: "Un pago de Gs. 240.000 cada 3 meses (1 zona)", save: "", tape: ["Individual · 1 Zona (Trimestral)", "3 × Gs. 80.000 = Gs. 240.000", "Tarifa fija = Gs. 80.000 / zona", "Clientes y préstamos ∞"] },
        annual:    { price: "Gs. 80.000", billed: "Un pago de Gs. 960.000 al año (1 zona)", save: "", tape: ["Individual · 1 Zona (Anual)", "12 × Gs. 80.000 = Gs. 960.000", "Tarifa fija = Gs. 80.000 / zona", "Cero comisión por cobro"] }
      },
      usd: {
        monthly:   { price: "$10", billed: "Tarifa fija por zona · 1 Gerente + 1 Ruta", save: "", tape: ["Individual · 1 Zona (Mensual)", "1 Gerente + 1 Cobrador activo", "Tarifa fija = $10 USD / zona", "Clientes y créditos ilimitados"] },
        quarterly: { price: "$10", billed: "Un pago de $30 USD cada 3 meses (1 zona)", save: "", tape: ["Individual · 1 Zona (Trimestral)", "3 × $10 = $30 USD", "Tarifa fija = $10 USD / zona", "Cero comisión por cobro"] },
        annual:    { price: "$10", billed: "Un pago de $120 USD al año (1 zona)", save: "", tape: ["Individual · 1 Zona (Anual)", "12 × $10 = $120 USD", "Tarifa fija = $10 USD / zona", "Cero comisión por cobro"] }
      }
    },
    sucursal: {
      label: "Sucursal · +2 Zonas",
      gs: {
        monthly:   { price: "Gs. 70.000", billed: "Por zona / mes (desde 2 zonas activas)", save: "−12.5%", tape: ["Sucursal · Varias Zonas (Mensual)", "Baja de Gs. 80.000 a Gs. 70.000/zona", "Ej: 2 zonas = Gs. 140.000/mes", "Incluye Auditoría IA + GPS en vivo"] },
        quarterly: { price: "Gs. 70.000", billed: "Por zona / mes en plan trimestral", save: "−12.5%", tape: ["Sucursal · Varias Zonas (Trimestral)", "Gs. 70.000/mes por cada zona", "Ej: 3 zonas = Gs. 210.000/mes", "Ahorrás Gs. 10.000 por zona"] },
        annual:    { price: "Gs. 70.000", billed: "Por zona / mes en plan anual", save: "−12.5%", tape: ["Sucursal · Varias Zonas (Anual)", "Gs. 70.000/mes por cada zona", "Ej: 5 zonas = Gs. 350.000/mes", "Ahorrás Gs. 10.000 por zona"] }
      },
      usd: {
        monthly:   { price: "$9", billed: "Por zona / mes (desde 2 zonas activas)", save: "−10%", tape: ["Sucursal · Varias Zonas (Mensual)", "Baja a $9 USD/mes por cada zona", "Ej: 2 zonas = $18 USD/mes", "Incluye Auditoría IA + GPS en vivo"] },
        quarterly: { price: "$9", billed: "Por zona / mes en plan trimestral", save: "−10%", tape: ["Sucursal · Varias Zonas (Trimestral)", "$9 USD/mes por cada zona", "Ej: 3 zonas = $27 USD/mes", "Ahorrás $1 USD por zona"] },
        annual:    { price: "$9", billed: "Por zona / mes en plan anual", save: "−10%", tape: ["Sucursal · Varias Zonas (Anual)", "$9 USD/mes por cada zona", "Ej: 5 zonas = $45 USD/mes", "Ahorrás $1 USD por zona"] }
      }
    }
  };

  function animateElement(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function renderPrices(animateTape = false) {
    Object.keys(PRICING_DATA).forEach((planKey) => {
      const info = PRICING_DATA[planKey][currentCurrency][currentPeriod];
      document.querySelectorAll(`[data-price-val="${planKey}"]`).forEach((el) => {
        el.textContent = info.price;
      });
      document.querySelectorAll(`[data-price-billed="${planKey}"]`).forEach((el) => {
        el.textContent = info.billed;
      });
      document.querySelectorAll(`[data-price-save="${planKey}"]`).forEach((el) => {
        if (info.save) {
          el.textContent = info.save;
          el.style.display = "inline-flex";
        } else {
          el.style.display = "none";
        }
      });
    });

    const activeData = PRICING_DATA[currentRoiProfile];
    const activeInfo = activeData[currentCurrency][currentPeriod];
    const tapeEl = document.getElementById("adder-tape");
    const stampEl = document.getElementById("adder-stamp");
    const resEl = document.getElementById("adder-result");
    const ctaEl = document.getElementById("adder-cta");

    if (tapeEl && resEl) {
      activeInfo.tape.forEach((txt, idx) => {
        const li = document.getElementById(`adder-line-${idx + 1}`);
        if (li) li.textContent = txt;
      });
      resEl.textContent = `${activeInfo.price}/mes`;
      if (stampEl) stampEl.textContent = activeInfo.save || "IDEAL";
      if (ctaEl) {
        ctaEl.setAttribute("data-select-plan", activeData.label);
        ctaEl.textContent = `Probar ${activeData.label} 15 Días Gratis →`;
      }
      if (animateTape) {
        animateElement(tapeEl, "is-printing");
        animateElement(stampEl, "cb-stamp--thump");
      }
    }
  }

  document.querySelectorAll("[data-roi-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentRoiProfile = btn.getAttribute("data-roi-btn");
      document.querySelectorAll("[data-roi-btn]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPrices(true);
    });
  });

  document.querySelectorAll("[data-period-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPeriod = btn.getAttribute("data-period-btn");
      document.querySelectorAll("[data-period-btn]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPrices(true);
    });
  });

  document.querySelectorAll("[data-currency-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCurrency = btn.getAttribute("data-currency-btn");
      document.querySelectorAll("[data-currency-btn]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPrices(true);
    });
  });

  renderPrices(false);

  // 5. Filtro "Solo diferencias" en matriz comparativa
  const diffCheck = document.getElementById("toggle-only-diffs");
  const mainTable = document.getElementById("plans-comparison-table");
  if (diffCheck && mainTable) {
    diffCheck.addEventListener("change", () => {
      mainTable.classList.toggle("only-diffs", diffCheck.checked);
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  }

  // 6. Botones de planes -> WhatsApp +595981874120
  document.querySelectorAll("[data-select-plan]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const planName = btn.getAttribute("data-select-plan");
      const periodMap = { monthly: "Mensual", quarterly: "Trimestral", annual: "Anual" };
      const msg =
        planName === "Demo 15 Días"
          ? "¡Hola! Me interesa solicitar la demo gratuita por 15 días del sistema Anexo Cobro."
          : `¡Hola! Me interesa activar la prueba gratuita de 15 días con el plan *${planName}* (${periodMap[currentPeriod]} en ${currentCurrency.toUpperCase()}) de *Anexo Cobro*.`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  });

  // 7. Ticket Lab (21 campos VISIBLE / OCULTO) + Impresoras 58mm
  document.querySelectorAll("[data-ticket-toggle]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const field = chk.getAttribute("data-ticket-toggle");
      document.querySelectorAll(`[data-ticket-row="${field}"]`).forEach((row) => {
        row.style.display = chk.checked ? "flex" : "none";
      });
      animateElement(document.getElementById("lab-live-receipt"), "is-printing");
    });
  });

  document.querySelectorAll("[data-printer]").forEach((printer) => {
    printer.addEventListener("click", () => {
      const receipt = printer.parentElement.querySelector(".cb-receipt");
      animateElement(receipt, "is-printing");
    });
  });

  // 8. Showcase Tabs
  document.querySelectorAll("[data-showcase-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-showcase-tab");
      document.querySelectorAll("[data-showcase-tab]").forEach((t) => t.classList.toggle("is-active", t === tab));
      document.querySelectorAll("[data-showcase-panel]").forEach((p) =>
        p.classList.toggle("is-active", p.getAttribute("data-showcase-panel") === target)
      );
    });
  });

  // 9. Controles del Video Real de Anexo Cobro
  const promoVid = document.getElementById("anexo-promo-video");
  const btnPlayVid = document.getElementById("btn-vid-play");
  const btnMuteVid = document.getElementById("btn-vid-mute");
  if (promoVid) {
    if (btnPlayVid) {
      btnPlayVid.addEventListener("click", () => {
        if (promoVid.paused) {
          promoVid.play();
          btnPlayVid.textContent = "❚❚ Pausar";
        } else {
          promoVid.pause();
          btnPlayVid.textContent = "▶ Reproducir";
        }
      });
    }
    if (btnMuteVid) {
      btnMuteVid.addEventListener("click", () => {
        promoVid.muted = !promoVid.muted;
        btnMuteVid.textContent = promoVid.muted ? "🔇 Activar Audio" : "🔊 Con Audio";
      });
    }
  }

  // 9.5 Controles y Capítulos del Video Motion de Auditoría IA + 4 Idiomas
  const aiVid = document.getElementById("ai-audit-motion-video");
  const btnAiPlay = document.getElementById("btn-ai-vid-play");
  const btnAiMute = document.getElementById("btn-ai-vid-mute");
  if (aiVid) {
    if (btnAiPlay) {
      btnAiPlay.addEventListener("click", () => {
        if (aiVid.paused) {
          aiVid.play();
          btnAiPlay.textContent = "❚❚ Pausar Motion";
        } else {
          aiVid.pause();
          btnAiPlay.textContent = "▶ Reproducir Motion";
        }
      });
    }
    if (btnAiMute) {
      btnAiMute.addEventListener("click", () => {
        aiVid.muted = !aiVid.muted;
        btnAiMute.textContent = aiVid.muted ? "🔇 Activar Sonido" : "🔊 Sonido Activo";
      });
    }
    document.querySelectorAll("[data-ai-seek]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = parseFloat(btn.getAttribute("data-ai-seek") || "0");
        aiVid.currentTime = sec;
        aiVid.play();
        if (btnAiPlay) btnAiPlay.textContent = "❚❚ Pausar Motion";
        document.querySelectorAll("[data-ai-seek]").forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });
  }

  // 10. SIMULADOR TELEMÉTRICO CANVAS 60FPS DE RASTREO SATELITAL GPS EN VIVO (ASUNCIÓN)
  const gpsCanvas = document.getElementById("gps-live-canvas");
  if (gpsCanvas) {
    const ctx = gpsCanvas.getContext("2d");
    const lockOverlay = document.getElementById("gps-lock-overlay");
    const statusText = document.getElementById("gps-sim-status");
    const recaudoText = document.getElementById("gps-sim-recaudo");

    const mapBgImg = new Image();
    mapBgImg.src = "./assets/images/google-maps-asuncion.jpg";

    // Coordenadas alineadas exactamente sobre las calles reales de Villa Morra (Asunción):
    // Dr. J. Eulogio Estigarribia -> Cruz del Chaco -> Av. Mcal. López -> Av. Rep. Argentina -> Av. Guido Boggiani
    const waypoints = [
      { x: 0.212, y: 0.422, label: "Shopping Mcal.", amount: 150000, type: "paid" },
      { x: 0.376, y: 0.542, label: "Cruz del Chaco", amount: 220000, type: "paid" },
      { x: 0.448, y: 0.348, label: "Av. Mcal. López", amount: 180000, type: "paid" },
      { x: 0.578, y: 0.435, label: "Rep. Argentina", amount: 0, type: "idle" },
      { x: 0.496, y: 0.684, label: "Av. Boggiani", amount: 300000, type: "paid" },
      { x: 0.700, y: 0.842, label: "Clínica / Sur", amount: 120000, type: "nopay" }
    ];

    let progress = 0;
    let simPausedForIdle = false;
    let gpsLocked = false;
    let idlePulse = 0;
    let baseRecaudo = 2850000;

    function resizeGpsCanvas() {
      const rect = gpsCanvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      gpsCanvas.width = Math.max(300, Math.floor(rect.width * dpr));
      gpsCanvas.height = Math.max(170, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeGpsCanvas();
    window.addEventListener("resize", resizeGpsCanvas);

    function drawRoundRect(c, rx, ry, rw, rh, rad) {
      c.beginPath();
      c.moveTo(rx + rad, ry);
      c.lineTo(rx + rw - rad, ry);
      c.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rad);
      c.lineTo(rx + rw, ry + rh - rad);
      c.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rad, ry + rh);
      c.lineTo(rx + rad, ry + rh);
      c.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rad);
      c.lineTo(rx, ry + rad);
      c.quadraticCurveTo(rx, ry, rx + rad, ry);
      c.closePath();
    }

    function drawRadarFrame() {
      const w = gpsCanvas.clientWidth || 560;
      const h = gpsCanvas.clientHeight || 318;
      ctx.clearRect(0, 0, w, h);

      // Fondo real de Google Maps (Asunción - Villa Morra) con ajuste cover proporcional
      if (mapBgImg.complete && mapBgImg.naturalWidth > 0) {
        const iw = mapBgImg.naturalWidth;
        const ih = mapBgImg.naturalHeight;
        const scale = Math.max(w / iw, h / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (w - dw) * 0.5;
        const dy = (h - dh) * 0.5;
        ctx.drawImage(mapBgImg, dx, dy, dw, dh);

        // Velo sutil para que el mapa real se lea nítido y resalten los trazos GPS encima
        ctx.fillStyle = "rgba(15, 23, 42, 0.08)";
        ctx.fillRect(0, 0, w, h);
      }

      // Trazado completo de ruta proyectada sobre las calles reales
      ctx.strokeStyle = "rgba(15, 23, 42, 0.48)";
      ctx.lineWidth = 4;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      waypoints.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x * w, pt.y * h);
        else ctx.lineTo(pt.x * w, pt.y * h);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      if (!gpsLocked && !simPausedForIdle) {
        progress = (progress + 0.0020) % 1;
      }
      idlePulse += 0.07;

      const totalSegs = waypoints.length - 1;
      const exactIdx = progress * totalSegs;
      const segIdx = Math.min(totalSegs - 1, Math.floor(exactIdx));
      const segT = exactIdx - segIdx;

      const curX = (waypoints[segIdx].x + (waypoints[segIdx + 1].x - waypoints[segIdx].x) * segT) * w;
      const curY = (waypoints[segIdx].y + (waypoints[segIdx + 1].y - waypoints[segIdx].y) * segT) * h;

      // Borde oscuro exterior + línea esmeralda brillante estilo navegación GPS real
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#064E3B";
      ctx.lineWidth = 8;
      ctx.beginPath();
      for (let i = 0; i <= segIdx; i++) {
        if (i === 0) ctx.moveTo(waypoints[i].x * w, waypoints[i].y * h);
        else ctx.lineTo(waypoints[i].x * w, waypoints[i].y * h);
      }
      ctx.lineTo(curX, curY);
      ctx.stroke();

      ctx.strokeStyle = "#10B981";
      ctx.lineWidth = 4.5;
      ctx.shadowColor = "rgba(16, 185, 129, 0.55)";
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Dibujar Pines de Clientes con etiquetas tipo cápsula de alto contraste sobre Google Maps
      let acum = baseRecaudo;
      ctx.font = "700 10.5px 'JetBrains Mono', monospace";
      waypoints.forEach((pt, idx) => {
        const px = pt.x * w;
        const py = pt.y * h;
        const visited = idx <= segIdx;
        if (visited && pt.amount) acum += pt.amount;

        if (pt.type === "idle" && (simPausedForIdle || visited)) {
          const rRing = 15 + Math.sin(idlePulse) * 5;
          ctx.fillStyle = "rgba(245, 158, 11, 0.22)";
          ctx.beginPath(); ctx.arc(px, py, rRing, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "rgba(217, 119, 6, 0.9)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        const pinColor = pt.type === "nopay" ? "#EF4444" : pt.type === "idle" ? "#F59E0B" : (visited ? "#059669" : "#475569");
        ctx.fillStyle = pinColor;
        ctx.beginPath(); ctx.arc(px, py, 7.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        const tag = pt.type === "idle" ? "⏳ Parada >20m" : pt.type === "nopay" ? "No Pago (GPS)" : `Gs. ${(pt.amount / 1000)}k ✓`;
        const tw = ctx.measureText(tag).width;
        const padX = 6;
        const boxW = tw + padX * 2;
        const boxH = 19;
        let bx = px + 11;
        if (bx + boxW > w - 6) bx = px - boxW - 11;
        const by = py - boxH / 2;

        ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
        drawRoundRect(ctx, bx, by, boxW, boxH, 5);
        ctx.fill();
        ctx.strokeStyle = pinColor;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = "#F8FAFC";
        ctx.fillText(tag, bx + padX, py + 3.5);
      });

      if (recaudoText) {
        recaudoText.textContent = "Gs. " + acum.toLocaleString("es-PY");
      }

      // Dibujar Moto del Cobrador con onda de sonar en vivo sobre el mapa
      const pulseR = 11 + ((idlePulse * 6) % 18);
      ctx.fillStyle = simPausedForIdle ? "rgba(245, 158, 11, 0.25)" : "rgba(16, 185, 129, 0.25)";
      ctx.beginPath(); ctx.arc(curX, curY, pulseR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = simPausedForIdle ? "rgba(217, 119, 6, 0.9)" : "rgba(5, 150, 105, 0.9)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = simPausedForIdle ? "#F59E0B" : "#10B981";
      ctx.beginPath(); ctx.arc(curX, curY, 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#052017";
      ctx.beginPath(); ctx.arc(curX, curY, 3.5, 0, Math.PI * 2); ctx.fill();

      requestAnimationFrame(drawRadarFrame);
    }
    requestAnimationFrame(drawRadarFrame);

    const btnSimGpsOff = document.getElementById("btn-sim-gps-off");
    const btnSimIdle = document.getElementById("btn-sim-idle");
    const btnSimUnlock = document.getElementById("btn-sim-unlock");

    if (btnSimGpsOff && lockOverlay) {
      btnSimGpsOff.addEventListener("click", () => {
        gpsLocked = true;
        lockOverlay.classList.add("is-locked");
        if (statusText) statusText.textContent = "🔴 GPS APAGADO · PANTALLA BLOQUEADA";
      });
    }
    if (btnSimUnlock && lockOverlay) {
      btnSimUnlock.addEventListener("click", () => {
        gpsLocked = false;
        simPausedForIdle = false;
        lockOverlay.classList.remove("is-locked");
        if (statusText) statusText.textContent = "🟢 RUTA 01 EN MOVIMIENTO · GPS OK";
      });
    }
    if (btnSimIdle) {
      btnSimIdle.addEventListener("click", () => {
        gpsLocked = false;
        if (lockOverlay) lockOverlay.classList.remove("is-locked");
        simPausedForIdle = !simPausedForIdle;
        progress = 3 / (waypoints.length - 1);
        if (statusText) {
          statusText.textContent = simPausedForIdle
            ? "🟠 ALERTA: 22 MIN DETENIDO DETECTADO"
            : "🟢 RUTA 01 EN MOVIMIENTO · GPS OK";
        }
        btnSimIdle.textContent = simPausedForIdle ? "▶ Reanudar Recorrido" : "⏳ Simular Parada >20 min";
      });
    }
  }

  // 11. Lead Magnet Descargable (Descarga Plantilla Excel Real + Abre WhatsApp +595981874120)
  const leadForm = document.getElementById("lead-magnet-form");
  if (leadForm) {
    leadForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!leadForm.reportValidity()) return;
      const name = document.getElementById("lm-name").value.trim();
      const phone = document.getElementById("lm-phone").value.trim();
      const clients = document.getElementById("lm-clients").value;

      // 1) Disparar descarga inmediata del archivo Excel real
      const dl = document.createElement("a");
      dl.href = "./assets/downloads/Plantilla_Control_Prestamos_y_Mora_AnexoCobro.xlsx";
      dl.download = "Plantilla_Control_Prestamos_y_Mora_AnexoCobro.xlsx";
      document.body.appendChild(dl);
      dl.click();
      dl.remove();

      // 2) Abrir WhatsApp con el pedido de guía + demo 15 días
      const waMsg = `¡Hola! Soy *${name}* (${phone}). Acabo de descargar la Plantilla Excel de Control de Préstamos. Manejo aprox. *${clients}* clientes activos y me gustaría recibir la Guía antifugas + probar la Demo de 15 días de *Anexo Cobro*.`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMsg)}`, "_blank", "noopener");
    });
  }

  // 12. Formulario de Contacto Directo (+595981874120)
  const contactForm = document.getElementById("anexo-contact-form");
  if (contactForm) {
    contactForm.querySelectorAll("[data-send-channel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!contactForm.reportValidity()) return;
        const channel = btn.getAttribute("data-send-channel");
        const name = document.getElementById("c-name").value.trim();
        const email = document.getElementById("c-email").value.trim();
        const phone = document.getElementById("c-phone").value.trim();
        const roleEl = contactForm.querySelector('input[name="userType"]:checked');
        const role = roleEl ? roleEl.value : "Interesado";
        const message = document.getElementById("c-msg").value.trim();

        if (channel === "whatsapp") {
          const text = `*Consulta desde Web Anexo Cobro*\n• *Nombre:* ${name}\n• *Perfil:* ${role}\n• *Teléfono:* ${phone || "No indicado"}\n• *Email:* ${email}\n• *Mensaje:* ${message}`;
          window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
        } else {
          const subject = `Consulta Web Anexo Cobro — ${name} (${role})`;
          const body = `Nombre: ${name}\nPerfil: ${role}\nTeléfono: ${phone || "No indicado"}\nEmail: ${email}\n\nMensaje:\n${message}`;
          window.location.href = `mailto:${EMAIL_ADDR}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        }
      });
    });
  }

  // 13. COREOGRAFÍA GSAP 3 + SCROLLTRIGGER (greensock/gsap-skills + better-motion)
  if (window.gsap && window.ScrollTrigger) {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Barra superior de progreso ligada al scroll
      const progBar = document.querySelector(".scroll-progress-bar");
      if (progBar) {
        gsap.to(progBar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15
          }
        });
      }

      // Entrada escalonada del Hero (100ms stagger, blur 4px -> 0, y: 14 -> 0)
      gsap.from(".hero-split > div:first-child > *", {
        opacity: 0,
        y: 14,
        filter: "blur(4px)",
        duration: 0.42,
        stagger: 0.09,
        ease: "power2.out",
        clearProps: "filter,transform"
      });

      gsap.from(".hero-split > div:last-child", {
        opacity: 0,
        y: 20,
        scale: 0.97,
        duration: 0.55,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform"
      });

      // Inclinación 3D suave con gsap.quickTo en elementos protagonistas (solo escritorio)
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        document.querySelectorAll(".cb-adder-scene, .video-phone").forEach((el) => {
          const rotX = gsap.quickTo(el, "rotationX", { duration: 0.35, ease: "power3.out" });
          const rotY = gsap.quickTo(el, "rotationY", { duration: 0.35, ease: "power3.out" });
          el.addEventListener("mousemove", (e) => {
            const r = el.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            rotY(nx * 8);
            rotX(-ny * 8);
          });
          el.addEventListener("mouseleave", () => {
            rotX(0);
            rotY(0);
          });
        });
      }

      // Revelado por lotes (ScrollTrigger.batch) para tarjetas, garantías y libro mayor
      const batchTargets = gsap.utils.toArray(".guarantee-item, .cb-plan, .cb-tab-card, .cb-ledger__item");
      if (batchTargets.length) {
        gsap.set(batchTargets, { opacity: 0, y: 18 });
        ScrollTrigger.batch(batchTargets, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.42,
              stagger: 0.06,
              ease: "power2.out",
              overwrite: true,
              clearProps: "transform"
            });
          }
        });
      }

      // Contadores numéricos animados al entrar en vista
      document.querySelectorAll("[data-count-up]").forEach((el) => {
        const endVal = parseInt(el.getAttribute("data-count-up"), 10);
        const prefix = el.getAttribute("data-prefix") || "";
        const suffix = el.getAttribute("data-suffix") || "";
        if (isNaN(endVal)) return;
        const counter = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.to(counter, {
              val: endVal,
              duration: 1.1,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = prefix + Math.round(counter.val).toLocaleString("es-PY") + suffix;
              }
            });
          }
        });
      });
    });
  }
})();
