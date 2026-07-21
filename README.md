# ZeroMarket — Sitio web

Sitio web del proyecto **ZeroMarket**: tienda de conveniencia autónoma operada por
robots móviles KIBOT y pagos en efectivo, para el mercado latinoamericano.

Es un sitio **100% estático** (HTML + CSS + JavaScript, sin backend ni base de datos).
Funciona abriendo los archivos directamente en el navegador y se puede publicar gratis
en GitHub Pages, Netlify o cualquier hosting.

---

## Estructura de archivos

```
zeromarket-web/
├── index.html          → Página principal (hero, qué es, cómo funciona,
│                          tecnología, casos de uso, novedades, contacto)
├── blog.html           → Listado completo de publicaciones
├── post.html           → Vista de una publicación individual (?id=...)
├── admin.html          → Generador de publicaciones (herramienta interna)
├── assets/
│   ├── css/styles.css  → Todos los estilos del sitio
│   └── js/
│       ├── posts.js    → ⭐ AQUÍ viven las publicaciones (editas esto)
│       └── app.js      → Lógica compartida (menú, animaciones, render)
└── README.md
```

---

## Cómo ver el sitio

Doble clic en `index.html` para abrirlo en tu navegador. Para que todo funcione
igual que en producción, es mejor servirlo con un servidor local:

```bash
# Con Python (ya instalado en la mayoría de equipos)
cd zeromarket-web
python -m http.server 8000
# Luego abre http://localhost:8000
```

---

## Cómo publicar una novedad (2 formas)

### Opción A — Con el generador (recomendada, sin tocar código)

1. Abre **`admin.html`** en el navegador.
2. Llena el formulario (título, resumen, contenido…).
3. Pulsa **«Generar código»** y luego **«Copiar»**.
4. Abre `posts.js` en tu editor.
5. Pega el bloque **justo después** de `const POSTS = [` (queda de primero).
6. Guarda y sube los cambios (`git push`). La publicación aparece sola en el
   inicio y en el blog.

### Opción B — Manual

Copia uno de los objetos que ya están en `posts.js`, pégalo arriba del
todo y edita sus campos. Reglas:

- `id`: único, sin espacios (se usa en la URL: `post.html?id=mi-id`).
- `date`: formato `AAAA-MM-DD`.
- `cover`: un emoji (`"🤖"`) o una URL de imagen (`"https://.../foto.jpg"`).
- `body`: acepta HTML simple (`<p>`, `<h2>`, `<ul><li>`, `<strong>`, `<a>`, `<img>`, `<blockquote>`).

---

## Personalización rápida

- **Colores / marca:** edita las variables en la parte superior de
  `styles.css` (sección `:root`). Por ejemplo `--accent` (cian) y
  `--accent-2` (violeta).
- **Correo de contacto:** el formulario usa `mailto:` hacia
  `jmdelgado2001@gmail.com`. Cámbialo en `./app.js` (función
  `initContactForm`) y en `index.html`.
- **Textos:** todo el contenido está en `index.html`, en español y bien
  comentado por secciones.

> Nota sobre el formulario de contacto: al no haber backend, abre el cliente de
> correo del visitante con el mensaje prellenado. Si más adelante quieres recibir
> los mensajes automáticamente, se puede conectar a un servicio gratuito como
> Formspree o Netlify Forms.

---

## Publicar en internet (GitHub Pages, gratis)

Como ya trabajas con el repo `ZeroMarket`, puedes servir el sitio desde ahí:

1. Sube esta carpeta al repositorio (por ejemplo dentro de `/web` o en una rama
   `gh-pages`).
2. En GitHub: **Settings → Pages → Source** y elige la rama y carpeta.
3. En un par de minutos tendrás una URL pública tipo
   `https://dejade1.github.io/ZeroMarket/`.

Alternativa aún más simple: arrastra la carpeta a **netlify.com/drop** y obtienes
una URL al instante.

---

Hecho en Quito, Ecuador 🇪🇨
