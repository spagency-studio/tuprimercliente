# Tu primer cliente en dólares — landing de venta

Landing estática (HTML + CSS + JS sin dependencias) para la guía de SP Agency.
Se publica tal cual en GitHub Pages: no necesita build ni backend.

```
index.html               Página completa (5 secciones + footer)
assets/css/styles.css    Sistema de diseño (variables del manual de marca) + animaciones
assets/js/config.js      ← DATOS COMERCIALES: lo único que hay que editar para vender
assets/js/main.js        Configuración, animaciones, Meta Pixel, checkout + UTM, CTA fijo mobile
assets/img/              Portadas (guía y bonos extra), 3 páginas interiores del PDF, og-image.jpg, favicon
```

## Datos pendientes (no inventados)

Todo lo que está en `null` en `assets/js/config.js` está **pendiente**. La página oculta el dato
en lugar de mostrar texto de prueba. En `localhost` o con `?debug` en la URL aparece una barra
naranja interna que lista lo que falta; en la consola del navegador también.

| Dato | Clave en config.js | Si falta… |
|---|---|---|
| ~~Precio de lanzamiento~~ | `price` | Confirmado: USD 24,90. |
| Precio anterior | `previousPrice` | No se muestra tachado. Completarlo solo si existió. |
| ~~URL de checkout~~ | `checkoutUrl` | Confirmado: Hotmart. |
| ~~Plataforma de cobro~~ | `paymentPlatform` | Confirmado: Hotmart. |
| ~~Medios de pago~~ | `paymentMethods` | Confirmado: todos los medios de Argentina y efectivo. |
| ~~Modalidad de entrega~~ | `delivery` | Confirmado: entrega inmediata por correo. |
| ~~Garantía~~ | `guarantee` | Confirmado: 7 días. Falta publicar la política (`refundUrl`). |
| ~~Correo de soporte~~ | `supportEmail` | Confirmado: spagencymkt@gmail.com. |
| ~~Términos y condiciones~~ | `termsUrl` | `terminos.html`. **La sección 7 llegó cortada**: completarla (ver comentario PENDIENTE en el archivo). |
| Política de privacidad | `privacyUrl` | Se oculta el enlace. La devolución está como letra chica en la sección de compra (`#devolucion`). |
| ~~Meta Pixel~~ | `metaPixelId` | Confirmado: 1680720343845336. |

**Antes de publicar:** completar como mínimo `checkoutUrl`, `refundUrl`, `supportEmail`, `termsUrl`,
`privacyUrl` y, si se usa Pixel, `metaPixelId`.

### Portadas
- Guía: `assets/img/ebook-portada-{480,800,1055}.webp` (portada renovada) + `og-image.jpg`.
- Bonos: los 5 bonos vienen en **un solo archivo**, «Bonos extra para ordenarte y lanzarte».
  Su portada está en `assets/img/bonos-extra-portada-{480,800}.webp` y se usa en el hero,
  la sección de bonos (portada + índice de los 5 recursos) y la sección de compra.

## Medición (Meta Ads)

- **PageView** y **ViewContent**: al cargar la página (cuando hay Pixel y consentimiento).
- **InitiateCheckout** + evento custom **ClickComprar** (`ubicacion`: hero / sticky / offer): al hacer clic en comprar.
- **Purchase NO se dispara en esta página.** Se configura en Hotmart: Producto → Herramientas →
  Pixel de seguimiento → Meta, con el mismo ID. Hotmart dispara Purchase al aprobarse el pago.
- Consentimiento: con `requireConsent: true` el Pixel se carga recién al aceptar el aviso. La
  decisión se guarda en el navegador (`localStorage`).
- UTM: `utm_*`, `fbclid`, `gclid`, `ttclid`, `ref` y `src` de la visita se agregan al link de checkout.

## Publicar en GitHub Pages

1. Subir esta carpeta a un repositorio (puede ser público: **no contiene los PDF, planillas ni
   documentos internos**, solo imágenes promocionales y vistas parciales).
2. Settings → Pages → Deploy from a branch → `main` / root.
3. URL publicada: https://spagency-studio.github.io/tuprimercliente/ . Si se usa dominio propio,
   actualizar `canonical`, `og:url` y `og:image` en `index.html`.

**No subir** los PDF completos, las planillas, el informe de bonos ni el manual de marca: quedan
en la plataforma de entrega. El `.gitignore` bloquea `*.pdf`, `*.xlsx`, `*.csv`, etc.

## Diseño

- Colores y tipografías: manual "Branding · Tu primer cliente en dólares" v1 (lima #C8F03C,
  tinta #15172B, papel #F4EFE4, tomate #FF5A36, lila #B9A8FF solo para IA, tinta suave #4A4D63,
  línea #D9D2C3). Bricolage Grotesque 800 / DM Sans / Caveat, desde Google Fonts.
- Movimiento: CSS + IntersectionObserver. Sin JS, todo es visible. Con
  `prefers-reduced-motion` se desactivan animaciones. Parallax solo en desktop con mouse.
- Verificado sin scroll horizontal en 360, 390, 430, 768, 1024, 1366 y 1920 px.

## Probar en local

```bash
python3 -m http.server 8000
```
Abrir http://localhost:8000 (muestra la barra de datos pendientes).
