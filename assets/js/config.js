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
  price: 'USD 24,90',   // Precio de lanzamiento confirmado
  previousPrice: null,  // PENDIENTE — solo si existe un precio anterior real

  /* ---- CHECKOUT --------------------------------------------------------
     URL completa del checkout (Hotmart, Mercado Pago, Lemon Squeezy, etc.).
     Los parámetros UTM y fbclid de la visita se agregan automáticamente. */
  checkoutUrl: 'https://pay.hotmart.com/X108713245K',

  /* ---- DATOS DE LA OFERTA ---------------------------------------------- */
  paymentPlatform: 'Hotmart',
  paymentMethods: 'todos los medios de Argentina y efectivo',
  delivery: 'Entrega inmediata por correo',
  guarantee: 'Garantía de 7 días',

  /* ---- CONTACTO Y LEGALES --------------------------------------------- */
  supportEmail: 'spagencymkt@gmail.com',
  termsUrl: null,         // PENDIENTE — Términos y condiciones
  privacyUrl: null,       // PENDIENTE — Política de privacidad
  refundUrl: '#devolucion', // Letra chica al pie de la sección de compra

  /* ---- MEDICIÓN -------------------------------------------------------
     ID numérico del Meta Pixel. Sin ID no se carga ningún script de Meta.
     requireConsent: si es true, el Pixel se carga recién cuando la persona
     acepta el aviso de cookies. */
  metaPixelId: '1680720343845336',
  requireConsent: true
};
