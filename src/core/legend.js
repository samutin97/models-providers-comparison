(function (APP) {
  'use strict';

  function swatch(cls, label, bgVar) {
    return '<span><span class="swatch" style="background:var(' + bgVar + ')"></span>' + label + '</span>';
  }

  function values() {
    return '<div class="legend">' +
      swatch('best', 'сильно', '--best-bg') +
      swatch('good', 'хорошо', '--good-bg') +
      swatch('mid', 'средне', '--mid-bg') +
      swatch('weak', 'слабо', '--weak-bg') +
      swatch('bad', 'плохо', '--bad-bg') +
      swatch('na', 'нет данных', '--na-bg') +
      '</div>';
  }

  function tags() {
    if (!APP.tags) return '';
    var items = Object.keys(APP.tags).map(function (id) {
      var tag = APP.tags[id];
      return '<span><span class="tag" data-tone="' + tag.tone + '">' + tag.label + '</span></span>';
    });
    return '<div class="legend">' + items.join('') + '</div>';
  }

  function retention() {
    if (!APP.retention) return '';
    var items = Object.keys(APP.retention).map(function (key) {
      var item = APP.retention[key];
      return '<span><span class="tag-retention" data-retention="' + key + '">' + item.label + '</span></span>';
    });
    return '<div class="legend">' + items.join('') + '</div>';
  }

  function markers() {
    return '<div class="legend">' +
      '<span><b>*</b> — оценка или калибровка, а не прямой замер</span>' +
      '<span><b>—</b> — прогона нет</span>' +
      '<span><b>н/п</b> — вендор не публикует</span>' +
      '<span><b>↑</b> — закрепить строку наверху</span>' +
      '</div>';
  }

  function compact() {
    return '<div class="legend">' +
      swatch('best', 'сильно', '--best-bg') +
      swatch('good', 'хорошо', '--good-bg') +
      swatch('mid', 'средне', '--mid-bg') +
      swatch('weak', 'слабо', '--weak-bg') +
      swatch('bad', 'плохо', '--bad-bg') +
      swatch('na', 'нет данных', '--na-bg') +
      '<span>Клик по заголовку — сортировка, <b>?</b> — пояснение замера.</span>' +
      '</div>';
  }

  APP.legend = {
    values: values,
    tags: tags,
    retention: retention,
    markers: markers,
    compact: compact
  };
})(window.APP = window.APP || {});
