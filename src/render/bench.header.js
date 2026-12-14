(function (APP) {
  'use strict';

  var DEFAULT_MIN = 8;
  var min = DEFAULT_MIN;

  APP.benchMinCoverage = function () {
    return min;
  };

  APP.setBenchMinCoverage = function (value) {
    min = value;
  };

  APP.benchColumns = function (minCoverage) {
    var limit = minCoverage === undefined ? min : minCoverage;
    // Слева — бенчмарки с лучшим покрытием, дальше по убыванию.
    return APP.benchOrder
      .filter(function (id) {
        return APP.coverage(id) >= limit;
      })
      .sort(function (a, b) {
        var diff = APP.coverage(b) - APP.coverage(a);
        if (diff !== 0) return diff;
        return APP.benchOrder.indexOf(a) - APP.benchOrder.indexOf(b);
      });
  };

  APP.benchSkipped = function (minCoverage) {
    var limit = minCoverage === undefined ? min : minCoverage;
    return APP.benchOrder.filter(function (id) {
      return APP.coverage(id) < limit;
    });
  };

  APP.benchIntro = function () {
    var used = APP.benchColumns();
    var skipped = APP.benchSkipped();
    var full = min < DEFAULT_MIN;

    var usedList = used.map(function (id) {
      return APP.bench[id].short + ' (' + APP.coverage(id) + ')';
    }).join(' · ');

    var skippedList = skipped.map(function (id) {
      return APP.bench[id].short + ' (' + APP.coverage(id) + ')';
    }).join(', ');

    var text = full
      ? '<b>Показаны все ' + used.length + ' бенчмарков</b>, включая неполные: значения есть не у всех моделей. ' +
        'Прочерк означает отсутствие прогона, а не ноль.'
      : '<b>В матрице — ' + used.length + ' бенчмарков.</b> Показаны те, по которым есть замеры минимум у ' +
        DEFAULT_MIN + ' моделей: ' + usedList + '.';

    return '<div class="card">' +
      '<p>' + text + '</p>' +
      (skipped.length && !full
        ? '<p class="small">Не вошли из-за низкого покрытия: ' + skippedList + '.</p>'
        : '') +
      '<p class="small">В колонке «Замеров» — сколько из ' + APP.benchOrder.length +
      ' бенчмарков заполнено у модели. Колонка «Токенов на Go» — месячный объём токенов в подписке ' +
      'при смеси 80% вход / 20% выход; у моделей вне подписки там прочерк. ' +
      'Наведите на <b>?</b> рядом с названием — откроется пояснение: ' +
      'что измеряет, год, harness, шкала и оговорки. Звёздочка <b>*</b> отмечает калибровочную оценку.</p>' +
      '<label class="check"><input type="checkbox" id="bench-full"' + (full ? ' checked' : '') + '> ' +
      'Показать неполные колонки</label>' +
      '</div>';
  };
})(window.APP = window.APP || {});
