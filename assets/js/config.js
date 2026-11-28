/* ==========================================================================
   CONFIGURACIÓN COMERCIAL — Tu primer cliente en dólares
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que editar para salir a vender.
   Todo valor en `null` está PENDIENTE: la landing oculta ese dato en lugar
   de mostrar un texto de prueba. Ver README.md → "Datos pendientes".
   ========================================================================== */
window.SITE_CONFIG = {
  /* ---- PRECIO ----------------------------------------------------------
     Texto tal cual se va a mostrar, con moneda incluida.
     Ej.: "USD 17" o "$ 24.900". */
  price: 'USD 24,90',   // Precio de lanzamiento confirmado (moneda: confirmar que sea USD)
  previousPrice: null,  // PENDIENTE — solo si existe un precio anterior real

  /* ---- CHECKOUT --------------------------------------------------------
     URL completa del checkout (Hotmart, Mercado Pago, Lemon Squeezy, etc.).
     Los parámetros UTM y fbclid de la visita se agregan automáticamente. */
  checkoutUrl: null,    // PENDIENTE

  /* ---- DATOS DE LA OFERTA ---------------------------------------------- */
  paymentPlatform: null,  // PENDIENTE — ej. "Hotmart"
  paymentMethods: null,   // PENDIENTE — ej. "Tarjeta de crédito, débito y Mercado Pago"
  delivery: 'Entrega inmediata por correo',
  guarantee: 'Garantía de 7 días',  // Confirmada. Falta el texto legal → refundUrl

  /* ---- CONTACTO Y LEGALES --------------------------------------------- */
  supportEmail: null,     // PENDIENTE
  termsUrl: null,         // PENDIENTE — Términos y condiciones
  privacyUrl: null,       // PENDIENTE — Política de privacidad
  refundUrl: null,        // PENDIENTE — Política de devolución (solo si corresponde)

  /* ---- MEDICIÓN -------------------------------------------------------
     ID numérico del Meta Pixel. Sin ID no se carga ningún script de Meta.
     requireConsent: si es true, el Pixel se carga recién cuando la persona
     acepta el aviso de cookies. */
  metaPixelId: null,      // PENDIENTE
  requireConsent: true,

  /* ---- PORTADAS DE LOS BONOS -----------------------------------------
     Rutas a las portadas ORIGINALES de cada bono (WebP recomendado,
     proporción A4 vertical). Mientras sean null, la tarjeta del bono se
     muestra con su composición tipográfica.
     Los bonos 01 y 02 usan por defecto su página de apertura dentro del
     ebook (imagen real del PDF). */
  bonusCovers: {
    1: 'assets/img/bono-01-apertura-480.webp',
    2: 'assets/img/bono-02-apertura-480.webp',
    3: null,  // PENDIENTE — portada "Dónde están tus clientes"
    4: null,  // PENDIENTE — portada "¿Cuánto cobro?"
    5: null   // PENDIENTE — portada "Tu próximo cliente"
  },

  /* Capturas parciales y legibles de las planillas (no la planilla entera). */
  bonusScreens: {
    4: null,  // PENDIENTE — captura de la calculadora de precios
    5: null   // PENDIENTE — captura del tablero comercial
  }
};
