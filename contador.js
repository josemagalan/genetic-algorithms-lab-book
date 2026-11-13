/*
 * Total de páginas vistas en el pie de página.
 * El recuento lo hace GoatCounter (sin cookies), con el script que carga cada página desde _quarto.yml.
 * Este archivo solo lee el total público (josemagalan.goatcounter.com/counter/TOTAL.json) y lo muestra.
 * Si la petición falla (sin conexión, bloqueador de contenido, contador no activado), no muestra nada.
 */
(function () {
  'use strict';
  var PANEL = 'https://josemagalan.goatcounter.com/';
  var es = (document.documentElement.lang || 'es').slice(0, 2) !== 'en';
  var pie = document.querySelector('.nav-footer-right');
  if (!pie || !window.fetch) return;
  fetch(PANEL + 'counter/TOTAL.json')
    .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error(r.status)); })
    .then(function (d) {
      var n = d && d.count;
      if (!n) return;
      var a = document.createElement('a');
      a.href = PANEL;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = es ? 'estadísticas' : 'statistics';
      pie.textContent = (es ? 'Páginas vistas: ' : 'Page views: ') + n + ' · ';
      pie.appendChild(a);
    })
    .catch(function () {});
})();
