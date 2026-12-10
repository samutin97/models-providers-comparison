(function (APP) {
  'use strict';

  function init() {
    var host = document.getElementById('method-root');
    if (!host) return;

    var sources = APP.methodSources.map(function (item) {
      return '<tr>' +
        '<td class="num">' + item.rank + '</td>' +
        '<td><b>' + APP.dom.esc(item.name) + '</b><div class="small">' + APP.dom.esc(item.note) + '</div></td>' +
        '<td>' + APP.dom.esc(item.what) + '</td>' +
        '<td><a href="' + APP.dom.esc(item.url) + '" target="_blank" rel="noopener">' + APP.dom.esc(item.url) + '</a></td>' +
        '</tr>';
    }).join('');

    var conflicts = APP.methodConflicts.map(function (item) {
      return '<tr>' +
        '<td><b>' + APP.dom.esc(item.what) + '</b></td>' +
        '<td class="c-bad">' + APP.dom.esc(item.wrong) + '</td>' +
        '<td class="c-best">' + APP.dom.esc(item.right) + '</td>' +
        '<td>' + APP.dom.esc(item.why) + '</td>' +
        '</tr>';
    }).join('');

    var notes = APP.methodNotes.map(function (line) {
      return '<li>' + APP.dom.esc(line) + '</li>';
    }).join('');

    host.innerHTML =
      '<h2 class="section-title">Кому доверять</h2>' +
      '<div class="card"><table class="grid plain">' +
      '<thead><tr><th class="num">#</th><th>Источник</th><th>Что берём</th><th>Ссылка</th></tr></thead>' +
      '<tbody>' + sources + '</tbody></table></div>' +
      '<p class="small">Порядок не случайный: если данные расходятся, побеждает источник выше. ' +
      'Агрегаторы полезны для скорости, но не для истины в последней инстанции.</p>' +

      '<h2 class="section-title">Известные расхождения</h2>' +
      '<div class="card"><table class="grid plain wrap">' +
      '<thead><tr><th>Показатель</th><th>Встречается</th><th>Верно</th><th>Почему</th></tr></thead>' +
      '<tbody>' + conflicts + '</tbody></table></div>' +

      '<h2 class="section-title">Оговорки</h2>' +
      '<div class="card"><ul>' + notes + '</ul></div>' +

      '<h2 class="section-title">Легенда</h2>' +
      '<div class="card">' +
      '<div class="legend-group"><h4>Значения бенчмарков</h4>' + APP.legend.values() + '</div>' +
      '<div class="legend-group"><h4>Теги доступа</h4>' + APP.legend.tags() + '</div>' +
      '<div class="legend-group"><h4>Хранение данных</h4>' + APP.legend.retention() + '</div>' +
      '<div class="legend-group"><h4>Маркеры</h4>' + APP.legend.markers() + '</div>' +
      '</div>' +

      '<h2 class="section-title">Как пересчитать</h2>' +
      '<div class="card small">' +
      '<p>Срез данных: 10 декабря 2026. Цены и лимиты — из консоли OpenCode; замеры — из независимых ' +
      'источников с указанием даты.</p>' +
      '<p>Сборка: <code>node build.mjs</code> собирает <code>dist/opencode-go-models.html</code> и его копию ' +
      '<code>dist/index.html</code> для GitHub Pages. Внешних запросов нет: файл работает офлайн.</p>' +
      '</div>';
  }

  APP.modules.push(init);
})(window.APP = window.APP || {});
