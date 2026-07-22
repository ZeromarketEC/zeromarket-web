/* =====================================================================
   ZeroMarket — Sistema de idiomas (Español / English)
   ---------------------------------------------------------------------
   Funciona con atributos en el HTML:
     data-i18n="clave"       -> reemplaza el texto del elemento
     data-i18n-html="clave"  -> reemplaza el HTML interno (permite <span>)
     data-i18n-ph="clave"    -> reemplaza el placeholder de un input/textarea
     data-i18n-aria="clave"  -> reemplaza el aria-label

   El idioma elegido se guarda en el navegador (localStorage) y se
   mantiene entre páginas. No requiere servidor.
   ===================================================================== */

const I18N = {
  es: {
    /* Navegación */
    nav_ques: "Qué es",
    nav_como: "Cómo funciona",
    nav_tec: "Tecnología",
    nav_casos: "Casos de uso",
    nav_novedades: "Novedades",
    nav_contacto: "Contacto",
    nav_blog: "Blog",
    nav_cta: "Quiero un piloto",

    /* Hero */
    hero_badge: "Proyecto activo · Quito, Ecuador",
    hero_h1: 'La tienda que <span>se atiende sola</span>, 24 horas al día',
    hero_lead: "ZeroMarket es una tienda de conveniencia autónoma: robots móviles KIBOT recogen tus productos y una plataforma de pago acepta efectivo y medios digitales. Sin filas, sin personal por turnos.",
    hero_cta1: "Solicitar un piloto",
    hero_cta2: "Ver cómo funciona",
    stat1: "Operación desatendida",
    stat2: "Personal por turnos",
    stat3: "Segmentos objetivo",
    mock_pay: "Pago recibido",
    mock_cash: "✓ Efectivo",

    /* Qué es */
    ques_eyebrow: "Qué es ZeroMarket",
    ques_h2: "Retail autónomo, pensado para Latinoamérica",
    ques_p: "Combinamos robótica móvil, visión por computadora y pagos en efectivo para operar tiendas de conveniencia sin personal en ubicaciones de alto tráfico y público cautivo. El objetivo: llevar la conveniencia 24/7 a lugares donde hoy no es rentable tener una tienda atendida.",
    card1_h3: "Abierta siempre",
    card1_p: "Funciona las 24 horas, todos los días, sin depender de turnos de personal ni horarios de cierre.",
    card2_h3: "Paga como quieras",
    card2_p: "Plataforma de pago que acepta billetes y monedas, además de medios digitales — clave en mercados con alto uso de efectivo.",
    card3_h3: "Menor costo operativo",
    card3_p: "Elimina el gasto de personal por turnos, la mayor carga de operar un local abierto día y noche.",

    /* Cómo funciona */
    como_eyebrow: "Cómo funciona",
    como_h2: "De la pantalla a tu mano en segundos",
    como_p: "Cuatro pasos simples para el cliente; toda la complejidad la resuelven los robots.",
    step1_h3: "Elige",
    step1_p: "El cliente selecciona el producto en una pantalla táctil de la tienda.",
    step2_h3: "Paga",
    step2_p: "Paga en efectivo (billetes o monedas) o con medios digitales de forma segura.",
    step3_h3: "El robot recoge",
    step3_p: "Un robot KIBOT navega el almacén, localiza el producto y lo transporta.",
    step4_h3: "Retira",
    step4_p: "El producto se entrega en la ventanilla. Todo el proceso queda registrado.",

    /* Tecnología */
    tec_eyebrow: "Tecnología propia",
    tec_h2: "Robótica e ingeniería desarrollada en casa",
    tec_p: "Diseñamos nuestro propio hardware y software: desde las placas de control de motores hasta el sistema de navegación de los robots.",
    tech1_b: "Robots móviles KIBOT",
    tech1_s: "Plataforma de robots tipo KIVA que transportan productos dentro de la tienda con navegación autónoma.",
    tech2_b: "Visión por computadora",
    tech2_s: "Cámaras de techo y marcadores visuales para ubicar los robots y guiar la entrega con precisión.",
    tech3_b: "Electrónica a medida",
    tech3_s: "Placas de control diseñadas para mover múltiples motores de forma simultánea y confiable.",
    tech4_b: "Pagos en efectivo integrados",
    tech4_s: "Validador de billetes y mecanismo de monedas conectados directamente al sistema de venta.",
    ficha_title: "Ficha del sistema",
    spec1_k: "Plataforma robótica", spec1_v: "KIBOT (tipo KIVA)",
    spec2_k: "Navegación", spec2_v: "Autónoma + visión",
    spec3_k: "Pagos", spec3_v: "Efectivo + digital",
    spec4_k: "Operación", spec4_v: "24 / 7 desatendida",
    spec5_k: "Mercado objetivo", spec5_v: "Latinoamérica",
    spec6_k: "Origen", spec6_v: "Quito, Ecuador",

    /* Casos de uso */
    casos_eyebrow: "Casos de uso",
    casos_h2: "Ideal para lugares con público cautivo",
    casos_p: "Ubicaciones con mucho flujo de personas durante largas horas, donde una tienda 24/7 marca la diferencia.",
    uc1_h3: "Gasolineras", uc1_p: "Conveniencia a cualquier hora para conductores en ruta.",
    uc2_h3: "Edificios corporativos", uc2_p: "Snacks y esenciales sin salir de la oficina.",
    uc3_h3: "Hospitales", uc3_p: "Atención a familiares y personal en turnos nocturnos.",
    uc4_h3: "Hoteles", uc4_p: "Servicio 24/7 para huéspedes sin ampliar plantilla.",
    uc5_h3: "Universidades", uc5_p: "Alto tráfico estudiantil durante todo el día.",
    uc6_h3: "Y más", uc6_p: "Cualquier ubicación con demanda constante y público cautivo.",

    /* Novedades */
    nov_eyebrow: "Novedades",
    nov_h2: "Lo último del proyecto",
    nov_p: "Avances de ingeniería, hitos de negocio y anuncios de ZeroMarket.",
    nov_link: "Ver todo el blog →",

    /* CTA */
    cta_h2: "¿Tienes una ubicación ideal o quieres invertir?",
    cta_p: "Estamos instalando las primeras tiendas ZeroMarket y buscando aliados. Conversemos sin compromiso.",
    cta_b1: "Solicitar un piloto",
    cta_b2: "Quiero invertir",

    /* Contacto */
    cont_eyebrow: "Contacto",
    cont_h2: "Hablemos",
    cont_p: "Cuéntanos si eres un posible aliado, cliente piloto o inversor. Te responderemos personalmente.",
    cont_mail_b: "Correo",
    cont_loc_b: "Ubicación", cont_loc_v: "Quito, Ecuador",
    cont_proj_b: "Proyecto", cont_proj_v: "ZeroMarket — Retail robótico autónomo",
    form_nombre: "Nombre", form_nombre_ph: "Tu nombre",
    form_email: "Correo electrónico", form_email_ph: "tucorreo@ejemplo.com",
    form_tipo: "Me interesa como…",
    opt1: "Cliente piloto (tengo una ubicación)",
    opt2: "Inversor",
    opt3: "Proveedor / aliado",
    opt4: "Consulta general",
    form_msg: "Mensaje", form_msg_ph: "Cuéntanos brevemente…",
    form_send: "Enviar mensaje",
    contact_note: "Se abrió tu aplicación de correo con el mensaje listo para enviar. Si no ocurrió, escríbenos a jmdelgado2001@gmail.com.",

    /* Footer */
    footer_desc: "Tiendas de conveniencia autónomas operadas por robots. Conveniencia 24/7 para Latinoamérica.",
    footer_h_prod: "Producto",
    footer_h_rec: "Recursos",
    footer_h_cont: "Contacto",
    footer_blog: "Blog / Novedades",
    footer_admin: "Crear publicación",
    footer_priv: "Política de privacidad",
    footer_social: "Síguenos",
    footer_rights: "ZeroMarket. Todos los derechos reservados.",
    footer_made: "Hecho en Quito, Ecuador 🇪🇨",

    /* WhatsApp */
    wa_aria: "Escríbenos por WhatsApp",

    /* Blog */
    blog_eyebrow: "Blog · Novedades",
    blog_h2: "Todo lo que pasa en ZeroMarket",
    blog_p: "Avances de ingeniería, hitos de negocio y anuncios del proyecto. Publicamos cada vez que hay algo que compartir.",
    blog_back: "← Volver al inicio",
    post_cta: "¿Te interesa el proyecto? Hablemos →",

    /* Privacidad */
    priv_eyebrow: "Legal",
    priv_h1: "Política de privacidad",
    priv_updated: "Última actualización: julio de 2026",
    priv_intro: "En ZeroMarket respetamos tu privacidad. Esta política explica qué datos recogemos a través de este sitio web y cómo los usamos.",
    priv_h2_1: "Qué datos recogemos",
    priv_p_1: "Solo recogemos los datos que nos envías voluntariamente a través del formulario de contacto: tu nombre, tu correo electrónico, tu tipo de interés y tu mensaje. No recogemos datos sensibles ni información de pago desde este sitio.",
    priv_h2_2: "Cómo usamos tus datos",
    priv_p_2: "Usamos tus datos únicamente para responder a tu consulta y darte seguimiento como posible cliente, aliado o inversor. No vendemos ni compartimos tus datos con terceros con fines comerciales.",
    priv_h2_3: "Analítica",
    priv_p_3: "Usamos una herramienta de analítica que respeta la privacidad para saber, de forma anónima y agregada, cuántas personas visitan el sitio y desde qué páginas. No usamos esta información para identificarte personalmente.",
    priv_h2_4: "Tus derechos",
    priv_p_4: "Puedes solicitar en cualquier momento acceder, corregir o eliminar los datos que nos hayas enviado, escribiéndonos a jmdelgado2001@gmail.com.",
    priv_h2_5: "Contacto",
    priv_p_5: "Si tienes preguntas sobre esta política, escríbenos a jmdelgado2001@gmail.com.",
    priv_back: "← Volver al inicio"
  },

  en: {
    /* Navigation */
    nav_ques: "About",
    nav_como: "How it works",
    nav_tec: "Technology",
    nav_casos: "Use cases",
    nav_novedades: "News",
    nav_contacto: "Contact",
    nav_blog: "Blog",
    nav_cta: "Request a pilot",

    /* Hero */
    hero_badge: "Active project · Quito, Ecuador",
    hero_h1: 'The store that <span>runs itself</span>, 24 hours a day',
    hero_lead: "ZeroMarket is an autonomous convenience store: mobile KIBOT robots pick your products and a payment platform accepts cash and digital methods. No lines, no shift staff.",
    hero_cta1: "Request a pilot",
    hero_cta2: "See how it works",
    stat1: "Unattended operation",
    stat2: "Shift staff",
    stat3: "Target segments",
    mock_pay: "Payment received",
    mock_cash: "✓ Cash",

    /* About */
    ques_eyebrow: "What is ZeroMarket",
    ques_h2: "Autonomous retail, built for Latin America",
    ques_p: "We combine mobile robotics, computer vision and cash payments to run staffless convenience stores in high-traffic, captive-audience locations. The goal: bring 24/7 convenience to places where a staffed store isn't profitable today.",
    card1_h3: "Always open",
    card1_p: "Runs 24 hours a day, every day, with no dependence on staff shifts or closing hours.",
    card2_h3: "Pay however you want",
    card2_p: "A payment platform that accepts bills and coins, plus digital methods — key in cash-heavy markets.",
    card3_h3: "Lower operating cost",
    card3_p: "Eliminates shift-staffing costs, the biggest burden of running a store open day and night.",

    /* How it works */
    como_eyebrow: "How it works",
    como_h2: "From screen to hand in seconds",
    como_p: "Four simple steps for the customer; the robots handle all the complexity.",
    step1_h3: "Choose",
    step1_p: "The customer selects the product on a touchscreen in the store.",
    step2_h3: "Pay",
    step2_p: "Pay with cash (bills or coins) or securely with digital methods.",
    step3_h3: "The robot picks it",
    step3_p: "A KIBOT robot navigates the warehouse, locates the product and carries it.",
    step4_h3: "Pick up",
    step4_p: "The product is delivered at the window. The whole process is logged.",

    /* Technology */
    tec_eyebrow: "In-house technology",
    tec_h2: "Robotics and engineering built in-house",
    tec_p: "We design our own hardware and software: from the motor control boards to the robots' navigation system.",
    tech1_b: "Mobile KIBOT robots",
    tech1_s: "KIVA-style robot platform that transports products inside the store with autonomous navigation.",
    tech2_b: "Computer vision",
    tech2_s: "Ceiling cameras and visual markers to locate the robots and guide delivery precisely.",
    tech3_b: "Custom electronics",
    tech3_s: "Control boards designed to drive multiple motors simultaneously and reliably.",
    tech4_b: "Integrated cash payments",
    tech4_s: "Bill validator and coin mechanism connected directly to the sales system.",
    ficha_title: "System overview",
    spec1_k: "Robot platform", spec1_v: "KIBOT (KIVA-style)",
    spec2_k: "Navigation", spec2_v: "Autonomous + vision",
    spec3_k: "Payments", spec3_v: "Cash + digital",
    spec4_k: "Operation", spec4_v: "24 / 7 unattended",
    spec5_k: "Target market", spec5_v: "Latin America",
    spec6_k: "Origin", spec6_v: "Quito, Ecuador",

    /* Use cases */
    casos_eyebrow: "Use cases",
    casos_h2: "Ideal for captive-audience locations",
    casos_p: "Places with heavy foot traffic over long hours, where a 24/7 store makes the difference.",
    uc1_h3: "Gas stations", uc1_p: "Convenience at any hour for drivers on the road.",
    uc2_h3: "Corporate buildings", uc2_p: "Snacks and essentials without leaving the office.",
    uc3_h3: "Hospitals", uc3_p: "Serving families and staff during night shifts.",
    uc4_h3: "Hotels", uc4_p: "24/7 service for guests without adding headcount.",
    uc5_h3: "Universities", uc5_p: "High student traffic throughout the day.",
    uc6_h3: "And more", uc6_p: "Any location with constant demand and a captive audience.",

    /* News */
    nov_eyebrow: "News",
    nov_h2: "Latest from the project",
    nov_p: "Engineering progress, business milestones and ZeroMarket announcements.",
    nov_link: "See the full blog →",

    /* CTA */
    cta_h2: "Have an ideal location or want to invest?",
    cta_p: "We're installing the first ZeroMarket stores and looking for partners. Let's talk, no commitment.",
    cta_b1: "Request a pilot",
    cta_b2: "I want to invest",

    /* Contact */
    cont_eyebrow: "Contact",
    cont_h2: "Let's talk",
    cont_p: "Tell us if you're a potential partner, pilot customer or investor. We'll reply personally.",
    cont_mail_b: "Email",
    cont_loc_b: "Location", cont_loc_v: "Quito, Ecuador",
    cont_proj_b: "Project", cont_proj_v: "ZeroMarket — Autonomous robotic retail",
    form_nombre: "Name", form_nombre_ph: "Your name",
    form_email: "Email", form_email_ph: "you@example.com",
    form_tipo: "I'm interested as…",
    opt1: "Pilot customer (I have a location)",
    opt2: "Investor",
    opt3: "Supplier / partner",
    opt4: "General inquiry",
    form_msg: "Message", form_msg_ph: "Tell us briefly…",
    form_send: "Send message",
    contact_note: "Your email app opened with the message ready to send. If it didn't, write to us at jmdelgado2001@gmail.com.",

    /* Footer */
    footer_desc: "Autonomous convenience stores operated by robots. 24/7 convenience for Latin America.",
    footer_h_prod: "Product",
    footer_h_rec: "Resources",
    footer_h_cont: "Contact",
    footer_blog: "Blog / News",
    footer_admin: "Create post",
    footer_priv: "Privacy policy",
    footer_social: "Follow us",
    footer_rights: "ZeroMarket. All rights reserved.",
    footer_made: "Made in Quito, Ecuador 🇪🇨",

    /* WhatsApp */
    wa_aria: "Message us on WhatsApp",

    /* Blog */
    blog_eyebrow: "Blog · News",
    blog_h2: "Everything happening at ZeroMarket",
    blog_p: "Engineering progress, business milestones and project announcements. We post whenever there's something to share.",
    blog_back: "← Back to home",
    post_cta: "Interested in the project? Let's talk →",

    /* Privacy */
    priv_eyebrow: "Legal",
    priv_h1: "Privacy policy",
    priv_updated: "Last updated: July 2026",
    priv_intro: "At ZeroMarket we respect your privacy. This policy explains what data we collect through this website and how we use it.",
    priv_h2_1: "What data we collect",
    priv_p_1: "We only collect the data you voluntarily send us through the contact form: your name, your email, your interest type and your message. We do not collect sensitive data or payment information from this site.",
    priv_h2_2: "How we use your data",
    priv_p_2: "We use your data only to reply to your inquiry and follow up with you as a potential customer, partner or investor. We do not sell or share your data with third parties for commercial purposes.",
    priv_h2_3: "Analytics",
    priv_p_3: "We use a privacy-friendly analytics tool to understand, anonymously and in aggregate, how many people visit the site and from which pages. We do not use this information to identify you personally.",
    priv_h2_4: "Your rights",
    priv_p_4: "You can request access to, correction of, or deletion of the data you've sent us at any time by writing to jmdelgado2001@gmail.com.",
    priv_h2_5: "Contact",
    priv_p_5: "If you have questions about this policy, write to us at jmdelgado2001@gmail.com.",
    priv_back: "← Back to home"
  }
};

(function () {
  "use strict";
  const KEY = "zm_lang";
  const supported = ["es", "en"];

  function current() {
    const saved = localStorage.getItem(KEY);
    return supported.includes(saved) ? saved : "es";
  }

  function apply(lang) {
    const dict = I18N[lang] || I18N.es;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const v = dict[el.getAttribute("data-i18n")];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const v = dict[el.getAttribute("data-i18n-html")];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
      const v = dict[el.getAttribute("data-i18n-ph")];
      if (v != null) el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => {
      const v = dict[el.getAttribute("data-i18n-aria")];
      if (v != null) el.setAttribute("aria-label", v);
    });

    // Actualiza el rótulo del botón de idioma (muestra el idioma al que cambiará)
    document.querySelectorAll("[data-lang-toggle]").forEach(btn => {
      btn.textContent = lang === "es" ? "EN" : "ES";
      btn.setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español");
    });
  }

  function toggle() {
    const next = current() === "es" ? "en" : "es";
    localStorage.setItem(KEY, next);
    apply(next);
  }

  // Exponer para el resto del sitio
  window.ZMi18n = { apply, toggle, current };

  document.addEventListener("DOMContentLoaded", () => {
    apply(current());
    document.querySelectorAll("[data-lang-toggle]").forEach(btn =>
      btn.addEventListener("click", toggle)
    );
  });
})();
