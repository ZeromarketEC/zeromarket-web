/* =====================================================================
   ZeroMarket — Configuración central del sitio
   ---------------------------------------------------------------------
   Cambia aquí tus datos y se aplican en TODO el sitio (botón de
   WhatsApp, redes sociales y analítica). No toques nada más.
   ===================================================================== */

window.ZM_CONFIG = {

  /* --- WhatsApp ---------------------------------------------------------
     Pon tu número con código de país, SOLO dígitos (sin +, espacios ni
     guiones). Ejemplo para Ecuador: "593991234567".
     Si lo dejas vacío (""), el botón de WhatsApp no aparece.            */
  whatsapp: "593999384848",
  whatsappMsg: "Hola, me interesa el proyecto ZeroMarket. Quisiera más información.",

  /* --- Redes sociales ---------------------------------------------------
     Pega la URL completa de cada red. Deja "" en las que no tengas y
     no se mostrarán.                                                     */
  social: {
    instagram: "",
    facebook:  "",
    linkedin:  "",
    tiktok:    "",
    youtube:   ""
  },

  /* --- Analítica (Cloudflare Web Analytics) -----------------------------
     Pega aquí el token que te da Cloudflare (una cadena de letras y
     números). Si lo dejas vacío, la analítica no se carga.              */
  cloudflareToken: "",

  /* --- Fotos reales (opcional) ------------------------------------------
     Cuando tengas fotos reales de tu robot / tienda, sube la imagen al
     repositorio y pon aquí el nombre del archivo (ej. "robot.jpg").
     Mientras estén vacías, se muestran las ilustraciones profesionales.
       hero      -> imagen grande del hero (recomendado: horizontal)
       tech      -> imagen en la sección de Tecnología                    */
  images: {
    hero: "",
    tech: ""
  }
};
