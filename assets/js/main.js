/* Tu primer cliente en dólares — interacción, medición y configuración.
   Sin dependencias. */
(function () {
  'use strict';
  window.__lpReady = true;

  var cfg = window.SITE_CONFIG || {};
  var root = document.documentElement;
  var motion = root.classList.contains('motion');
  var has = function (v) { return v !== null && v !== undefined && String(v).trim() !== ''; };

  /* ------------------------------------------------------------------
     1. Volcar la configuración en la página
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-field]').forEach(function (el) {
    var v = cfg[el.getAttribute('data-field')];
    if (has(v)) el.textContent = v;
  });
  document.querySelectorAll('[data-show-if]').forEach(function (el) {
    if (has(cfg[el.getAttribute('data-show-if')])) el.classList.add('is-on');
  });
  document.querySelectorAll('[data-href]').forEach(function (el) {
    var spec = el.getAttribute('data-href');
    var prefix = '';
    if (spec.indexOf('mailto:') === 0) { prefix = 'mailto:'; spec = spec.slice(7); }
    if (has(cfg[spec])) el.setAttribute('href', prefix + cfg[spec]);
  });
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();

  // Portadas de bonos (hero + bento) y capturas de planillas
  var covers = cfg.bonusCovers || {};
  var screens = cfg.bonusScreens || {};
  document.querySelectorAll('[data-bonus-cover]').forEach(function (img) {
    var src = covers[img.getAttribute('data-bonus-cover')];
    if (has(src)) img.src = src;
  });
  var titles = { 1: 'Kit copiá y pegá', 2: 'Inglés para no trabarte', 3: 'Dónde están tus clientes', 4: '¿Cuánto cobro?', 5: 'Tu próximo cliente' };
  document.querySelectorAll('[data-cover-slot]').forEach(function (slot) {
    var n = slot.getAttribute('data-cover-slot');
    var screen = screens[n];
    var src = covers[n];
    var img = new Image();
    img.loading = 'lazy'; img.decoding = 'async';
    if (has(screen)) {
      img.src = screen; img.className = 'screen';
      img.alt = 'Captura de la planilla del bono ' + titles[n];
    } else if (has(src)) {
      img.src = src; img.className = 'cover';
      img.alt = 'Portada del bono ' + titles[n];
      img.width = 480; img.height = 679;
    } else { return; }
    slot.appendChild(img);
    slot.closest('.tile').classList.add('has-cover');
  });

  /* ------------------------------------------------------------------
     2. Checkout: URL real + conservación de UTM / fbclid
     ------------------------------------------------------------------ */
  var KEEP = /^(utm_[a-z_]+|fbclid|gclid|ttclid|ref|src|sck|xcod)$/i;
  function checkoutHref() {
    if (!has(cfg.checkoutUrl)) return null;
    try {
      var out = new URL(cfg.checkoutUrl, location.href);
      new URLSearchParams(location.search).forEach(function (v, k) {
        if (KEEP.test(k) && !out.searchParams.has(k)) out.searchParams.set(k, v);
      });
      return out.toString();
    } catch (e) { return cfg.checkoutUrl; }
  }
  var href = checkoutHref();
  document.querySelectorAll('.js-checkout').forEach(function (a) {
    if (href) { a.href = href; a.rel = 'noopener'; }
    a.addEventListener('click', function (ev) {
      track('InitiateCheckout', { content_name: 'Tu primer cliente en dólares', content_type: 'product' });
      track('ClickComprar', { ubicacion: a.getAttribute('data-cta') }, true);
      if (!href && a.getAttribute('data-cta') === 'offer') {
        ev.preventDefault();
        console.warn('[landing] checkoutUrl pendiente en assets/js/config.js');
      }
    });
  });

  /* ------------------------------------------------------------------
     3. Meta Pixel (solo con ID real y, si corresponde, consentimiento)
        PageView + ViewContent al cargar. InitiateCheckout al hacer clic.
        Purchase NO se dispara acá: va en la página de confirmación
        de la plataforma de pago.
     ------------------------------------------------------------------ */
  var queue = [];
  function track(name, params, custom) {
    if (window.fbq) window.fbq(custom ? 'trackCustom' : 'track', name, params || {});
    else queue.push([name, params, custom]);
  }
  function loadPixel() {
    if (window.fbq || !/^\d{6,20}$/.test(String(cfg.metaPixelId || ''))) return;
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', String(cfg.metaPixelId));
    window.fbq('track', 'PageView');
    window.fbq('track', 'ViewContent', { content_name: 'Tu primer cliente en dólares', content_type: 'product' });
    queue.splice(0).forEach(function (q) { track(q[0], q[1], q[2]); });
  }
  var CONSENT_KEY = 'spa_consent_v1';
  function getConsent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} }
  var consentEl = document.getElementById('consent');
  if (has(cfg.metaPixelId)) {
    if (!cfg.requireConsent || getConsent() === 'yes') loadPixel();
    else if (getConsent() !== 'no' && consentEl) {
      consentEl.hidden = false;
      consentEl.addEventListener('click', function (e) {
        var b = e.target.closest('[data-consent]');
        if (!b) return;
        var v = b.getAttribute('data-consent');
        setConsent(v);
        consentEl.hidden = true;
        if (v === 'yes') loadPixel();
      });
    }
  }

  /* ------------------------------------------------------------------
     4. Titulares: máscara palabra por palabra
     ------------------------------------------------------------------ */
  if (motion) {
    var wi = 0;
    document.querySelectorAll('[data-split]').forEach(function (el, idx) {
      var words = el.textContent.trim().split(/\s+/);
      var label = el.textContent.trim();
      el.textContent = '';
      var sr = document.createElement('span');
      sr.className = 'sr-only'; sr.textContent = label;
      el.appendChild(sr);
      el.style.setProperty('--base', idx === 0 ? '60ms' : '120ms');
      words.forEach(function (w, i) {
        var outer = document.createElement('span');
        outer.className = 'w'; outer.setAttribute('aria-hidden', 'true');
        var inner = document.createElement('span');
        inner.textContent = w;
        inner.style.setProperty('--wi', wi++);
        outer.appendChild(inner);
        el.appendChild(outer);
        if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
    });
  }

  /* ------------------------------------------------------------------
     5. Apariciones al hacer scroll (una sola vez)
     ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (motion && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ------------------------------------------------------------------
     6. Profundidad con el cursor (solo desktop con mouse)
     ------------------------------------------------------------------ */
  var stage = document.querySelector('[data-parallax]');
  if (motion && stage && matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches) {
    var items = stage.querySelectorAll('[data-depth]');
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    var hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    hero.addEventListener('pointerleave', function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); });
    function tick() {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      items.forEach(function (it) {
        var d = parseFloat(it.getAttribute('data-depth'));
        it.style.translate = (cx * 18 * d).toFixed(2) + 'px ' + (cy * 14 * d).toFixed(2) + 'px';
      });
      raf = (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(tick) : null;
    }
  }

  /* ------------------------------------------------------------------
     7. CTA fijo en mobile: aparece cuando el botón del hero sale de
        pantalla y se va cuando la sección de compra está visible.
     ------------------------------------------------------------------ */
  var dock = document.getElementById('dock');
  var heroCta = document.getElementById('hero-cta');
  var offer = document.getElementById('comprar');
  if (dock && heroCta && offer && 'IntersectionObserver' in window) {
    var heroOut = false, offerIn = false, footerIn = false;
    var dockLink = dock.querySelector('a');
    function sync() {
      var show = heroOut && !offerIn && !footerIn && (!consentEl || consentEl.hidden);
      dock.classList.toggle('is-visible', show);
      dock.setAttribute('aria-hidden', show ? 'false' : 'true');
      dockLink.tabIndex = show ? 0 : -1;
      root.style.setProperty('--dock-h', show ? dock.offsetHeight + 'px' : '0px');
    }
    new IntersectionObserver(function (e) {
      heroOut = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; sync();
    }).observe(heroCta);
    new IntersectionObserver(function (e) { offerIn = e[0].isIntersecting; sync(); }, { threshold: 0.15 }).observe(offer);
    var footer = document.querySelector('.footer');
    if (footer) new IntersectionObserver(function (e) { footerIn = e[0].isIntersecting; sync(); }).observe(footer);
    if (consentEl) consentEl.addEventListener('click', function () { setTimeout(sync, 0); });
  }

  /* ------------------------------------------------------------------
     8. Aviso interno de datos pendientes (solo localhost o ?debug)
     ------------------------------------------------------------------ */
  var pending = ['price', 'checkoutUrl', 'metaPixelId', 'paymentPlatform', 'paymentMethods', 'delivery', 'supportEmail', 'termsUrl', 'privacyUrl']
    .filter(function (k) { return !has(cfg[k]); });
  if (pending.length) {
    console.warn('[landing] Datos comerciales pendientes en assets/js/config.js:', pending.join(', '));
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&]debug\b/.test(location.search)) {
      var bar = document.createElement('div');
      bar.className = 'debug-bar';
      bar.textContent = 'Vista interna · Pendiente en config.js: ' + pending.join(', ');
      document.body.appendChild(bar);
    }
  }
})();
