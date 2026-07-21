/* =====================================================================
   ZeroMarket — Base de datos de PUBLICACIONES
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para publicar novedades.
   No requiere base de datos ni servidor: funciona en GitHub Pages.

   Para crear una publicación tienes dos opciones:
     1. Abre  admin.html  en tu navegador, llena el formulario y copia
        el bloque que genera. Pégalo aquí arriba del todo (al inicio del
        array POSTS).
     2. O copia manualmente uno de los objetos de abajo y edítalo.

   Reglas:
     - "id" debe ser único (se usa en la URL: post.html?id=mi-id).
     - "date" en formato AAAA-MM-DD.
     - "cover" puede ser un emoji (ej. "🤖") o una URL de imagen.
     - "body" acepta HTML simple: <p>, <h2>, <h3>, <ul><li>, <strong>,
       <a href>, <blockquote>, <img src>.
     - El primer elemento del array es el más reciente (aparece primero).
   ===================================================================== */

const POSTS = [
  {
    id: "prueba-despliegue-automatico",
    title: "¡Nuestra web ya se actualiza sola!",
    date: "2026-07-21",
    author: "Equipo ZeroMarket",
    category: "Novedades",
    cover: "⚡",
    excerpt:
      "Conectamos el sitio de ZeroMarket a un flujo de despliegue automático: cada cambio se publica solo en cuestión de minutos. Esta misma publicación es la prueba.",
    body: `
      <p>Pequeño hito técnico, pero importante: el sitio de <strong>ZeroMarket</strong>
      ahora se actualiza de forma automática. Cada vez que publicamos un cambio, la web
      se vuelve a desplegar sola en un par de minutos, sin pasos manuales.</p>

      <h2>¿Por qué importa?</h2>
      <p>Significa que podemos compartir avances del proyecto — hardware, navegación de
      los robots, pruebas piloto — de forma ágil y constante. Esta misma publicación
      apareció en el sitio automáticamente al guardarla.</p>

      <p>Gracias por seguir de cerca el desarrollo de la tienda robótica autónoma.
      ¡Se vienen más novedades!</p>
    `
  },
  {
    id: "lanzamiento-zeromarket",
    title: "Presentamos ZeroMarket: la tienda que se atiende sola",
    date: "2026-07-21",
    author: "Equipo ZeroMarket",
    category: "Novedades",
    cover: "🚀",
    excerpt:
      "Damos a conocer el proyecto: una tienda de conveniencia autónoma, abierta 24/7, operada por robots móviles y pagos en efectivo, pensada para el mercado latinoamericano.",
    body: `
      <p>Hoy abrimos al público el proyecto <strong>ZeroMarket</strong>: un sistema de
      retail autónomo que combina robots móviles tipo KIVA (nuestra plataforma
      <strong>KIBOT</strong>) con una plataforma de pago que acepta billetes y monedas,
      para operar una tienda de conveniencia sin personal, las 24 horas.</p>

      <h2>¿Por qué ahora?</h2>
      <p>En Ecuador y buena parte de Latinoamérica, mantener una tienda abierta día y
      noche implica un costo alto de personal en turnos. ZeroMarket elimina ese costo
      operando de forma desatendida en ubicaciones de alto tráfico y público cautivo:
      gasolineras, edificios corporativos, hospitales, hoteles y universidades.</p>

      <h2>Cómo funciona, en breve</h2>
      <p>El cliente elige un producto en una pantalla, paga en efectivo o de forma
      digital, y un robot KIBOT recoge el producto del almacén y lo entrega en la
      ventanilla. Todo el recorrido está coordinado por visión por computadora y
      navegación autónoma.</p>

      <blockquote>Nuestra meta: llevar la conveniencia 24/7 a lugares donde hoy no es
      rentable tener una tienda con personal.</blockquote>

      <p>En las próximas semanas iremos publicando avances de hardware, navegación y
      las primeras pruebas piloto. ¡Gracias por acompañarnos!</p>
    `
  },
  {
    id: "avance-navegacion-kibot",
    title: "Avance técnico: navegación autónoma del robot KIBOT-2",
    date: "2026-07-10",
    author: "Equipo de Ingeniería",
    category: "Tecnología",
    cover: "🤖",
    excerpt:
      "Nuestro robot KIBOT-2 ya combina odometría, cámara de techo y marcadores visuales para moverse y entregar productos con precisión dentro de la tienda.",
    body: `
      <p>El corazón de ZeroMarket es <strong>KIBOT-2</strong>, un robot móvil que
      transporta productos dentro de la tienda. En esta actualización compartimos el
      estado de su sistema de navegación.</p>

      <h2>Arquitectura de navegación</h2>
      <p>KIBOT-2 fusiona varias fuentes de información para saber dónde está y hacia
      dónde va: odometría de sus motores paso a paso, una cámara en el techo que le da
      su posición global, y marcadores visuales (ArUco) para el acople final de
      entrega con precisión.</p>

      <h2>Qué logramos</h2>
      <ul>
        <li>Recorridos rectos largos con corrección de rumbo por visión.</li>
        <li>Giros controlados y acople final frente a las zonas de entrega.</li>
        <li>Coordinación por mensajería en tiempo real entre robot y sistema central.</li>
      </ul>

      <p>Seguimos afinando la precisión sobre distancias largas. La regla del equipo es
      simple: <strong>lo que dice el hardware manda</strong> sobre cualquier teoría.</p>
    `
  },
  {
    id: "buscamos-ubicaciones-piloto",
    title: "Buscamos ubicaciones piloto en Quito",
    date: "2026-06-28",
    author: "Javier — Fundador",
    category: "Negocio",
    cover: "📍",
    excerpt:
      "Abrimos la convocatoria para instalar las primeras tiendas ZeroMarket. Si administras una gasolinera, hospital, hotel o edificio corporativo, hablemos.",
    body: `
      <p>Estamos listos para dar el siguiente paso: instalar las primeras tiendas
      <strong>ZeroMarket</strong> en ubicaciones reales de Quito.</p>

      <h2>¿Qué ubicaciones buscamos?</h2>
      <p>Lugares con público cautivo y alto flujo de personas durante muchas horas del
      día: gasolineras, hospitales, hoteles, universidades y edificios corporativos.</p>

      <h2>¿Qué ofrecemos al aliado?</h2>
      <ul>
        <li>Una tienda 24/7 sin costo de personal por turnos.</li>
        <li>Instalación y mantenimiento a cargo de nuestro equipo.</li>
        <li>Un modelo de colaboración a la medida de cada ubicación.</li>
      </ul>

      <p>Si te interesa, escríbenos desde la sección de contacto de este sitio.
      Conversemos sin compromiso.</p>
    `
  }
];

/* Exponer para todas las páginas (index, blog, post). No modificar. */
if (typeof window !== "undefined") { window.POSTS = POSTS; }
