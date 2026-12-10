(function (APP) {
  'use strict';

  var MIN_COVERAGE = 8;

  APP.benchColumns = function (minCoverage) {
    var min = minCoverage === undefined ? MIN_COVERAGE : minCoverage;
    return APP.benchOrder.filter(function (id) {
      return APP.coverage(id) >= min;
    });
  };

  APP.benchSkipped = function (minCoverage) {
    var min = minCoverage === undefined ? MIN_COVERAGE : minCoverage;
    return APP.benchOrder.filter(function (id) {
      return APP.coverage(id) < min;
    });
  };

  APP.benchIntro = function () {
    var used = APP.benchColumns();
    var skipped = APP.benchSkipped();

    var usedList = used.map(function (id) {
      return APP.bench[id].short + ' (' + APP.coverage(id) + ')';
    }).join(' · ');

    var skippedList = skipped.map(function (id) {
      return APP.bench[id].short;
    }).join(', ');

    return '<div class="card">' +
      '<p><b>В матрице — ' + used.length + ' бенчмарков.</b> Показаны те, по которым есть замеры ' +
      'минимум у ' + MIN_COVERAGE + ' моделей: ' + usedList + '.</p>' +
      '<p class="small">В колонке «Замеров» — сколько из ' + APP.benchOrder.length + ' бенчмарков заполнено у модели. ' +
      'Без публичных данных остались: ' + skippedList + '. Они доступны в описании и будут пополняться; ' +
      'пустая клетка здесь означает отсутствие прогона, а не нулевой результат.</p>' +
      '<p class="small">Наведите на <b>?</b> рядом с названием — откроется пояснение: что измеряет, год, harness, шкала и оговорки. ' +
      'Звёздочка <b>*</b> отмечает калибровочную оценку, а не прямой замер.</p>' +
      '</div>';
  };
})(window.APP = window.APP || {});
