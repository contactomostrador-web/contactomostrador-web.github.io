/* =============================================================
   Mostrador · datos de contacto (los usan la landing y el diagnóstico)
   Completá cada dato entre las comillas. Si uno queda vacío,
   su botón no aparece.
   ============================================================= */
window.MOSTRADOR = {
  // WhatsApp con código de país, sin + ni espacios. Ej.: 5493425551234
  whatsapp: '5493425046154',
  // Mail de contacto. Ej.: contacto.mostrador@gmail.com
  mail: 'gonzacarballogonza@gmail.com',
  // Link para agendar la consulta de 15 minutos (Google Calendar o Calendly)
  agenda: '',
  // Número del píxel de Meta (Administrador de eventos). Ej.: 123456789012345
  pixel: '1160516376840467',
  // Dónde está la app
  app: 'https://contactomostrador-web.github.io/mostrador/',
  // Oferta: el botón de compra del diagnóstico va al checkout de Impultienda
  oferta: { precioNormal: 19990, precioDiag: 9990, link: 'https://mundodigitallibros.impultienda.ar/o/mostrador-pago-unico' }
};


/* Píxel de Meta: se activa solo si completaste el número de arriba */
(function () {
  var id = window.MOSTRADOR.pixel;
  window.mostradorEvento = function () {};
  if (!id) return;
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', id); fbq('track', 'PageView');
  window.mostradorEvento = function (nombre, datos) { try { fbq('track', nombre, datos || {}) } catch (e) {} };
})();



/* UTM: guarda de que anuncio vino la visita y la pasa al diagnostico y al checkout */
(function(){var KEY='mostrador_utm';try{var K=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id','fbclid'],s=new URLSearchParams(location.search),d={};K.forEach(function(k){if(s.get(k))d[k]=s.get(k)});if(Object.keys(d).length)localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}function add(a){try{var h=a.getAttribute('href')||'';if(!/diagnostico|impultienda/.test(h))return;var d=JSON.parse(localStorage.getItem(KEY)||'{}');if(!Object.keys(d).length)return;var u=new URL(h,location.href);Object.keys(d).forEach(function(k){if(!u.searchParams.has(k))u.searchParams.set(k,d[k])});a.setAttribute('href',u.toString())}catch(e){}}document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a');if(a)add(a)},true)})();
