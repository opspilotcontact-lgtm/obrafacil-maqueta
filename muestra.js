// Copia de muestra: aquí no hay servidor. Los enlaces abren la tienda de verdad y
// las llamadas a la API no salen a ninguna parte.
(function () {
  var BASE = '/obrafacil-maqueta', TIENDA = 'https://obrafacil2025.es';
  addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.origin !== location.origin) return;
    if (a.pathname === location.pathname && a.hash) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var ruta = a.pathname.replace(BASE, '') || '/';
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
