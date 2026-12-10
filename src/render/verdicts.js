(function (APP) {
  'use strict';

  function init() {
    var host = document.getElementById('verdicts-root');
    if (!host) return;

    var blocks = APP.verdicts.map(function (item) {
      return '<div class="verdict"><h4>' + APP.dom.esc(item.title) + '</h4>' +
        '<div class="verdict-body">' + APP.dom.esc(item.body) + '</div></div>';
    }).join('');

    var rec = APP.recommendations;

    host.innerHTML =
      '<h2 class="section-title">Краткие выводы по моделям</h2>' +
      blocks +
      '<hr class="rule">' +
      '<h2 class="section-title">Практическая рекомендация</h2>' +
      '<div class="card">' +
      '<h3>План Go, $10</h3>' +
      '<ul>' + rec.go.map(function (line) { return '<li>' + APP.dom.esc(line) + '</li>'; }).join('') + '</ul>' +
      '<h3>Стоит ли Go Plus, $40</h3>' +
      '<p>' + APP.dom.esc(rec.plus) + '</p>' +
      '<h3>География</h3>' +
      '<p>' + APP.dom.esc(rec.geography) + '</p>' +
      '</div>';
  }

  APP.modules.push(init);
})(window.APP = window.APP || {});
