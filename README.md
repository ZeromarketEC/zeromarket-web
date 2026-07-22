# ZeroMarket — Sitio web

Sitio web del proyecto **ZeroMarket**: tienda de conveniencia autónoma operada por
robots móviles KIBOT y pagos en efectivo, para el mercado latinoamericano.

Sitio **100% estático** (HTML + CSS + JavaScript, sin backend).

- **En vivo:** https://zeromarket-ec.netlify.app
- **Repositorio:** https://github.com/ZeromarketEC/zeromarket-web
- **Despliegue:** automático desde GitHub (Netlify). Cada `push` a la rama `main`
  vuelve a publicar el sitio solo.

---

## Estructura de archivos

```
zeromarket-web/
├── index.html      → Página principal (bilingüe ES/EN)
├── blog.html       → Listado de publicaciones
├── post.html       → Publicación individual (?id=...)
├── admin.html      → Generador de publicaciones
├── privacidad.html → Política de privacidad
├── styles.css      → Estilos del sitio
├── config.js       → ⭐ TUS DATOS: WhatsApp, redes y analítica
├── posts.js        → ⭐ AQUÍ viven las publicaciones
├── i18n.js         → Traducciones (español / inglés)
├── app.js          → Lógica compartida (menú, WhatsApp, redes, render)
├── og-image.png    → Imagen que se muestra al compartir el enlace
└── README.md
```

Todos los archivos están en la raíz (sin subcarpetas), para máxima simplicidad.

## Configuración (config.js)

Abre `config.js` y rellena tus datos en un solo lugar; se aplican en todo el sitio:

- `whatsapp`: tu número con código de país, solo dígitos (ej. `"593991234567"`). Si está vacío, el botón de WhatsApp no aparece.
- `social`: pega la URL de tus redes (Instagram, Facebook, LinkedIn, TikTok, YouTube). Las vacías no se muestran.
- `cloudflareToken`: el token de Cloudflare Web Analytics (gratis). Vacío = sin analítica.

## Idiomas (ES/EN)

El botón **EN/ES** arriba a la derecha cambia todo el sitio entre español e inglés y recuerda la elección. Los textos viven en `i18n.js`; si editas un texto en el HTML, actualiza también su clave ahí.

---

## Cómo publicar una novedad

1. Abre **admin.html** en tu navegador, llena el formulario y copia el bloque de código.
2. Pega ese bloque al inicio del array `POSTS` en **posts.js**.
3. Guarda y sube el cambio a GitHub (rama `main`).
4. Netlify republica el sitio automáticamente en 1–2 minutos.

También puedes editar `posts.js` a mano copiando uno de los objetos existentes.

---

## Cómo actualizar el sitio (flujo con Git)

Como el sitio está conectado a GitHub, cualquier cambio se publica así:

```bash
# dentro de la carpeta del repo
git add .
git commit -m "Descripción del cambio"
git push        # rama main -> Netlify republica solo
```

Si prefieres sin terminal: en GitHub, entra al archivo, pulsa el lápiz (editar),
haz el cambio y "Commit changes". Netlify lo detecta y republica.

---

## Personalización rápida

- **Colores / marca:** variables al inicio de `styles.css` (sección `:root`),
  por ejemplo `--accent` (cian) y `--accent-2` (violeta).
- **Correo de contacto:** el formulario usa `mailto:` a `jmdelgado2001@gmail.com`
  (en `app.js`, función `initContactForm`, y en `index.html`).
- **Textos:** todo el contenido está en `index.html`, en español y comentado por secciones.

> El formulario de contacto abre el correo del visitante con el mensaje prellenado.
> Si más adelante quieres recibir los mensajes automáticamente, se puede conectar a
> Formspree o Netlify Forms.

---

Hecho en Quito, Ecuador
