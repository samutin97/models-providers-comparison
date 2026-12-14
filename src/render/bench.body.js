(function (APP) {
  'use strict';

  var dom = APP.dom;

  function bandClass(value, bands) {
    if (value === null || value === undefined) return 'c-na';
    if (value >= bands[0]) return 'c-best';
    if (value >= bands[1]) return 'c-good';
    if (value >= bands[2]) return 'c-mid';
    if (value >= bands[3]) return 'c-weak';
    return 'c-bad';
  }

  function fmtTok(millions) {
    if (millions === null || millions === undefined) return '—';
    var value;
    if (millions >= 100) value = Math.round(millions);
    else if (millions >= 10) value = Math.round(millions * 10) / 10;
    else value = Math.round(millions * 100) / 100;
    return String(value).replace('.', ',') + 'M';
  }

  function columns() {
    var cols = [{ key: 'name', label: 'Модель', type: 'text', name: true }];

    // Первый столбец с данными: сколько токенов даёт модель в подписке Go.
    cols.push({
      key: 'tokens',
      label: 'Токенов на Go',
      type: 'num',
      title: 'Месячный объём токенов в подписке OpenCode Go при смеси 80% вход / 20% выход',
      sort: function (model) { return model.tokGo; },
      cell: function (model) {
        if (model.isFree) return { text: '∞', cls: 'c-na' };
        if (model.ref || !model.limits) return { text: '—', cls: 'c-na' };
        var text = fmtTok(model.tokGo);
        return {
          text: text,
          html: '<b>' + dom.esc(text) + '</b> <span class="sub">(' + dom.money(model.limits.go) + ')</span>',
          cls: ''
        };
      }
    });

    APP.benchColumns().forEach(function (id) {
      var bench = APP.bench[id];
      cols.push({
        key: id,
        label: bench.short,
        type: 'num',
        bench: id,
        title: bench.name,
        sort: function (model) {
          var cell = APP.score(model.id, id);
          return cell ? cell.v : null;
        },
        cell: function (model) {
          var cell = APP.score(model.id, id);
          if (!cell || typeof cell.v !== 'number') {
            return { text: cell && cell.kind === 'not-published' ? 'н/п' : '—', cls: 'c-na' };
          }
          var text = cell.v.toFixed(1);
          return {
            text: text,
            html: dom.esc(text) + (cell.kind === 'estimated' ? '<span class="estimate-mark">*</span>' : ''),
            cls: bandClass(cell.v, bench.bands)
          };
        }
      });
    });

    cols.push({
      key: 'coverage',
      label: 'Замеров',
      type: 'num',
      title: 'Сколько бенчмарков заполнено у модели',
      sort: function (model) { return APP.modelCoverage(model.id); },
      cell: function (model) {
        var count = APP.modelCoverage(model.id);
        var total = APP.benchOrder.length;
        var cls = count >= 9 ? 'c-good' : (count >= 5 ? 'c-mid' : 'c-na');
        return { text: count + '/' + total, cls: cls };
      }
    });

    return cols;
  }

  function init() {
    var host = document.getElementById('bench-table');
    var intro = document.getElementById('bench-intro');
    if (!host) return;

    host.innerHTML = APP.legend.compact() + '<div id="bench-toolbar"></div><div id="bench-grid"></div>';

    var table = APP.table.create({
      id: 'bench',
      root: 'bench-grid',
      data: APP.allModels || APP.models,
      columns: columns()
    });

    APP.filters.attach(table, document.getElementById('bench-toolbar'));

    function renderIntro() {
      if (!intro) return;
      intro.innerHTML = APP.benchIntro();
      var full = intro.querySelector('#bench-full');
      if (full) {
        full.addEventListener('change', function () {
          APP.setBenchMinCoverage(full.checked ? 1 : 8);
          table.setColumns(columns());
          renderIntro();
        });
      }
    }

    renderIntro();
  }

  APP.modules.push(init);
})(window.APP = window.APP || {});
