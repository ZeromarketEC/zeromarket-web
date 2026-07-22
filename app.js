/* =====================================================================
   ZeroMarket — Lógica compartida del sitio
   - Menú móvil
   - Animaciones "reveal" al hacer scroll
   - Render de publicaciones (inicio, blog y post individual)
   - Manejo del formulario de contacto (mailto, sin backend)
   ===================================================================== */

(function () {
  "use strict";

  /* ----------------------- Utilidades ------------------------------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /** Escapa texto para insertarlo con seguridad como HTML. */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /** Devuelve true si el "cover" es una URL de imagen (no un emoji). */
  function isImageCover(cover) {
    return typeof cover === "string" && /^(https?:\/\/|\.?\/|data:image)/.test(cover);
  }

  /** Formatea una fecha AAAA-MM-DD a texto legible en español. */
  function formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("es-EC", { year: "numeric", month: "long", day: "numeric" });
  }

  /** Ordena las publicaciones de más reciente a más antigua. */
  function sortedPosts() {
    const posts = (window.POSTS || []).slice();
    posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
    return posts;
  }

  /* ----------------------- Menú móvil ------------------------------- */
  function initMobileMenu() {
    const toggle = $(".nav__toggle");
    const links  = $(".nav__links");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$(".nav__links a").forEach(a =>
      a.addEventListener("click", () => links.classList.remove("is-open"))
    );
  }

  /* ----------------------- Reveal on scroll ------------------------- */
  function initReveal() {
    const items = $$(".reveal");
    if (!items.length || !("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(el => io.observe(el));
  }

  /* ----------------------- Render de tarjetas ----------------------- */
  function postCardHTML(post) {
    const cover = isImageCover(post.cover)
      ? `<div class="post-card__cover" style="background-image:url('${escapeHtml(post.cover)}')"></div>`
      : `<div class="post-card__cover">${escapeHtml(post.cover || "📰")}</div>`;
    return `
      <a class="post-card" href="post.html?id=${encodeURIComponent(post.id)}">
        ${cover}
        <div class="post-card__body">
          <div class="post-card__meta">
            <span class="tag">${escapeHtml(post.category || "Novedades")}</span>
            <span>${formatDate(post.date)}</span>
          </div>
          <h3>${escapeHtml(post.title)}</h3>
          <p>${escapeHtml(post.excerpt || "")}</p>
          <span class="post-card__link">Leer más →</span>
        </div>
      </a>`;
  }

  /** Render de la vista previa en el inicio (máx. N publicaciones). */
  function renderHomePosts() {
    const grid = $("#home-posts");
    if (!grid) return;
    const posts = sortedPosts().slice(0, 3);
    grid.innerHTML = posts.length
      ? posts.map(postCardHTML).join("")
      : `<div class="empty-state">Aún no hay publicaciones. Muy pronto compartiremos novedades.</div>`;
  }

  /** Render del listado completo del blog. */
  function renderBlogList() {
    const grid = $("#blog-posts");
    if (!grid) return;
    const posts = sortedPosts();
    grid.innerHTML = posts.length
      ? posts.map(postCardHTML).join("")
      : `<div class="empty-state">Aún no hay publicaciones.</div>`;
  }

  /** Render de una publicación individual (post.html?id=...). */
  function renderSinglePost() {
    const root = $("#post-root");
    if (!root) return;

    const id = new URLSearchParams(location.search).get("id");
    const post = (window.POSTS || []).find(p => p.id === id);

    if (!post) {
      root.innerHTML = `
        <div class="empty-state">
          <h3>Publicación no encontrada</h3>
          <p>Es posible que el enlace sea incorrecto.</p>
          <a class="btn btn--ghost btn--sm" href="blog.html">← Volver al blog</a>
        </div>`;
      return;
    }

    document.title = post.title + " — ZeroMarket";
    const cover = isImageCover(post.cover)
      ? `<div class="article__cover" style="background-image:url('${escapeHtml(post.cover)}')"></div>`
      : `<div class="article__cover">${escapeHtml(post.cover || "📰")}</div>`;

    root.innerHTML = `
      <article class="article reveal">
        <a class="post-card__link" href="blog.html">← Todas las publicaciones</a>
        <div style="height:18px"></div>
        ${cover}
        <div class="post-card__meta"><span class="tag">${escapeHtml(post.category || "Novedades")}</span></div>
        <h1>${escapeHtml(post.title)}</h1>
        <div class="article__meta">
          <span>Por ${escapeHtml(post.author || "ZeroMarket")}</span>
          <span>·</span>
          <span>${formatDate(post.date)}</span>
        </div>
        <div class="article__body">${post.body || `<p>${escapeHtml(post.excerpt || "")}</p>`}</div>
      </article>`;
    initReveal();
  }

  /* ----------------------- Formulario contacto ---------------------- */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const nombre  = (data.get("nombre")  || "").toString().trim();
      const email   = (data.get("email")   || "").toString().trim();
      const tipo    = (data.get("tipo")    || "").toString().trim();
      const mensaje = (data.get("mensaje") || "").toString().trim();

      const asunto = `Contacto ZeroMarket — ${tipo || "Consulta"} (${nombre})`;
      const cuerpo =
        `Nombre: ${nombre}\nEmail: ${email}\nInterés: ${tipo}\n\nMensaje:\n${mensaje}`;

      // Sin backend: abre el cliente de correo del usuario con todo prellenado.
      window.location.href =
        `mailto:jmdelgado2001@gmail.com?subject=${encodeURIComponent(asunto)}` +
        `&body=${encodeURIComponent(cuerpo)}`;

      const note = $("#contact-note");
      if (note) note.hidden = false;
      form.reset();
    });
  }

  /* ----------------------- Año en el footer ------------------------- */
  function initYear() {
    $$("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });
  }

  /* ----------------------- Botón de WhatsApp ------------------------ */
  function initWhatsApp() {
    const cfg = window.ZM_CONFIG || {};
    const num = (cfg.whatsapp || "").replace(/\D/g, "");
    if (!num) return; // sin número configurado, no se muestra
    const msg = encodeURIComponent(cfg.whatsappMsg || "Hola");
    const a = document.createElement("a");
    a.className = "wa-float";
    a.href = `https://wa.me/${num}?text=${msg}`;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("data-i18n-aria", "wa_aria");
    a.setAttribute("aria-label", "WhatsApp");
    a.innerHTML =
      `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="currentColor">
        <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-2.2c1.7.9 3.6 1.4 5.7 1.4h.
          0C22.6 28.2 28 22.8 28 16.2 28 9.6 22.6 3 16 3zm0 22.9c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7
          1 .9-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.3C6.4 10 10.7 5.8 16 5.8c5.3 0 9.6 4.3 9.6 9.6 0
          5.3-4.3 9.5-9.6 9.5zm5.3-7.1c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9
          1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2
          0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1
          1-1 2.5s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7
          1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3z"/>
      </svg>`;
    document.body.appendChild(a);
  }

  /* ----------------------- Redes sociales --------------------------- */
  function initSocial() {
    const cfg = (window.ZM_CONFIG || {}).social || {};
    const icons = {
      instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.5.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.5.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.5-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.5-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 3.2A6.6 6.6 0 1 0 12 18.6 6.6 6.6 0 0 0 12 5.4zm0 10.9A4.3 4.3 0 1 1 12 7.7a4.3 4.3 0 0 1 0 8.6zm6.9-11.1a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/></svg>',
      facebook:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>',
      linkedin:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5V9h3v10zM6.5 7.7a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM19 19h-3v-5.4c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V19h-3V9h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3 0 3.6 2 3.6 4.6V19z"/></svg>',
      tiktok:    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8a4.3 4.3 0 0 1-1-2.8h-3v13.1a2.5 2.5 0 1 1-2.5-2.5c.3 0 .5 0 .7.1V8.6a5.5 5.5 0 1 0 4.8 5.4V8.5a7.2 7.2 0 0 0 4.2 1.3v-3a4.3 4.3 0 0 1-3.2-1z"/></svg>',
      youtube:   '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.4 12 31 31 0 0 0 23 7.5zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z"/></svg>'
    };
    const containers = $$("[data-social]");
    if (!containers.length) return;
    const html = Object.keys(icons)
      .filter(k => cfg[k])
      .map(k => `<a href="${cfg[k]}" target="_blank" rel="noopener" aria-label="${k}" class="social-ico">${icons[k]}</a>`)
      .join("");
    containers.forEach(c => { c.innerHTML = html; c.hidden = !html; });
  }

  /* ----------------------- Fotos reales (opcional) ------------------ */
  function initImages() {
    const imgs = (window.ZM_CONFIG || {}).images || {};
    if (imgs.hero) {
      const el = $("#hero-visual");
      if (el) {
        el.classList.add("has-photo");
        el.innerHTML = `<img src="${imgs.hero}" alt="Robot KIBOT de ZeroMarket" loading="lazy" />`;
      }
    }
    if (imgs.tech) {
      const tech = $(".tech");
      if (tech && tech.parentNode) {
        const wrap = document.createElement("div");
        wrap.className = "tech__photo reveal";
        wrap.innerHTML = `<img src="${imgs.tech}" alt="Tecnología de ZeroMarket" loading="lazy" />`;
        tech.parentNode.insertBefore(wrap, tech);
      }
    }
  }

  /* ----------------------- Analítica Cloudflare --------------------- */
  function initAnalytics() {
    const token = (window.ZM_CONFIG || {}).cloudflareToken;
    if (!token) return; // sin token, no se carga nada
    const s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token }));
    document.body.appendChild(s);
  }

  /* ----------------------- Init ------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    renderHomePosts();
    renderBlogList();
    renderSinglePost();
    initContactForm();
    initYear();
    initWhatsApp();
    initSocial();
    initImages();
    initAnalytics();
    initReveal();
    // Re-aplica el idioma por si se inyectó contenido nuevo (botón WhatsApp)
    if (window.ZMi18n) window.ZMi18n.apply(window.ZMi18n.current());
  });
})();
