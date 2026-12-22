// Copia de muestra: aquí no hay servidor. Las páginas copiadas se abren aquí, el resto
// de enlaces abre la tienda de verdad y las llamadas a la API no salen a ninguna parte.
(function () {
  var BASE = '/obrafacil-maqueta', TIENDA = 'https://obrafacil2025.es';
  var AQUI = ["/", "/productos/", "/productos/placas-decorativas/", "/productos/palilleria-interior/", "/productos/suelos-spc/", "/placas-decorativas-cordoba/", "/placas-decorativas-sevilla/", "/calculadora/", "/antes-despues/", "/servicios/", "/sobre-nosotros/", "/contacto/", "/blog/", "/antes-despues/renueva-tu-habitacion-sin-obras/", "/antes-despues/transforma-tu-patio-en-un-dia/", "/antes-despues/asi-transformamos-este-patio/", "/antes-despues/renovamos-una-pared-con-palilleria/", "/antes-despues/un-bano-completamente-renovado-con-un-acabado-espectacular/", "/antes-despues/salon-renovado-en-una-manana/", "/antes-despues/cambio-de-un-salon-en-un-dia/", "/productos/palilleria-interior/pa-003-listones-blancos-negros/", "/productos/palilleria-interior/pa-004-listones-madera-clara-veteada/", "/productos/palilleria-interior/pa-005-listones-madera-nogal/", "/productos/palilleria-interior/pa-007-listones-gris-claro/", "/productos/placas-decorativas/58-placa-decorativa-calacata-oro/", "/productos/placas-decorativas/pl-006-flores-3d-blancas-relieve/", "/productos/placas-decorativas/pl-016-marmol-panda/", "/productos/placas-decorativas/pl-021-marmol-calacatta-oro-premium/", "/productos/placas-decorativas/pl-032-marmol-statuario-grises-marcadas/", "/productos/placas-decorativas/pl-036-marmol-onix-marron-crema/", "/productos/placas-decorativas/pl-039-abstracto-rojo-oro/", "/productos/placas-decorativas/pl-044-marmol-rosa-blanco-glitter/", "/productos/suelos-spc/su-002-suelo-spc-madera-gris/"];
  addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.origin !== location.origin) return;
    if (a.pathname === location.pathname && a.hash) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var ruta = (a.pathname.replace(BASE, '') || '/').replace(/([^/])$/, '$1/');
    if (AQUI.indexOf(ruta) >= 0) { location.href = BASE + ruta + a.hash; return; }
    open(TIENDA + ruta + a.search + a.hash, '_blank', 'noopener');
  }, true);
  var pedir = window.fetch;
  window.fetch = function (u, o) {
    var url = new URL(typeof u === 'string' ? u : u.url || u, location.href);
    if (url.origin === location.origin && (url.pathname.indexOf('/api/') >= 0 || url.search.indexOf('_rsc') >= 0))
      return Promise.resolve(new Response('{}', { status: 503, headers: { 'content-type': 'application/json' } }));
    return pedir.apply(this, arguments);
  };
  navigator.sendBeacon = function () { return true; };
})();
