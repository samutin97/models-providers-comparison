(function (APP) {
  'use strict';

  var dom = APP.dom;

  function card(model) {
    var row = APP.scores[model.id] || {};
    var items = APP.benchOrder.filter(function (id) {
      var cell = row[id];
      return cell && typeof cell.v === 'number';
    });

    var body;
    if (!items.length) {
      body = '<p class="small">Публичных замеров нет: вендор не публикует цифры, либо модель слишком новая.</p>';
    } else {
      body = '<table class="mini">' +
        '<thead><tr><th>Бенчмарк</th><th class="num">Значение</th><th>Тип</th><th>Источник</th><th>Дата</th></tr></thead><tbody>' +
        items.map(function (id) {
          var cell = row[id];
          var bench = APP.bench[id];
          var kind = cell.kind === 'estimated' ? 'оценка' : 'замер';
          return '<tr>' +
            '<td>' + dom.esc(bench.short) + '</td>' +
            '<td class="num">' + cell.v.toFixed(1) + '</td>' +
            '<td>' + kind + '</td>' +
            '<td>' + dom.esc(cell.src || '—') + '</td>' +
            '<td>' + dom.esc(cell.date || '—') + '</td>' +
            '</tr>';
        }).join('') +
        '</tbody></table>';
    }

    return '<details class="score-card">' +
      '<summary><b>' + dom.esc(model.name) + '</b>' +
      '<span class="small"> · ' + items.length + ' из ' + APP.benchOrder.length + ' замеров</span>' +
      '</summary>' + body + '</details>';
  }

  function init() {
    var host = document.getElementById('all-scores-root');
    if (!host) return;

    host.innerHTML =
      '<h2 class="section-title">Все замеры по моделям</h2>' +
      '<p class="small">Полный список опубликованных значений — включая бенчмарки, которые не попали в матрицу ' +
      'из-за низкого покрытия. У каждого значения указан источник и дата.</p>' +
      APP.models.map(card).join('') +
      ((APP.referenceModels || []).length
        ? '<h3 class="section-title">Модели вне подписки</h3>' +
          '<p class="small">Для сравнения: эти модели не входят в Go, показаны только их публичные замеры.</p>' +
          APP.referenceModels.map(card).join('')
        : '');
  }

  APP.modules.push(init);
})(window.APP = window.APP || {});
