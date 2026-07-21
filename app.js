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

  /* ----------------------- Init ------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    renderHomePosts();
    renderBlogList();
    renderSinglePost();
    initContactForm();
    initYear();
    initReveal();
  });
})();
