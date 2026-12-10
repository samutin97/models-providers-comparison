(function (APP) {
  'use strict';

  var dom = APP.dom;
  var COMPARE_DEFAULT = ['oc-go', 'an-pro', 'oa-plus'];

  function money(value) {
    if (value === null || value === undefined) return '—';
    if (value === 0) return 'бесплатно';
    return '$' + (Number.isInteger(value) ? value : value.toFixed(2).replace(/\.?0+$/, ''));
  }

  function priceClass(value) {
    if (!value) return 'c-na';
    if (value <= 10) return 'c-best';
    if (value <= 30) return 'c-good';
    if (value <= 100) return 'c-mid';
    if (value <= 200) return 'c-weak';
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

  function modelTable(list) {
    if (!list || !list.length) return '';
    return '<table class="mini">' +
      '<thead><tr><th>Модель</th><th class="num">5 часов, шт (ток.)</th><th class="num">Неделя</th><th class="num">Месяц, $ (ток.)</th></tr></thead>' +
      '<tbody>' + list.map(function (row) {
        var h5 = String(row.h5);
        if (typeof row.h5 === 'number') {
          h5 = dom.int(row.h5) + ' шт' + (row.h5Tokens ? ' (' + fmtTok(row.h5Tokens) + ')' : '');
        }
        var month = String(row.month);
        if (row.monthTokens) month += ' (' + fmtTok(row.monthTokens) + ')';
        return '<tr>' +
          '<td>' + dom.esc(row.model) + '</td>' +
          '<td class="num">' + dom.esc(h5) + '</td>' +
          '<td class="num">' + dom.esc(String(row.week)) + '</td>' +
          '<td class="num">' + dom.esc(month) + '</td>' +
          '</tr>';
      }).join('') + '</tbody></table>';
  }

  function monthCell(row) {
    var text = row.windows.month;
    if (row.provider === 'opencode') {
      var mode = row.id === 'oc-plus' ? 'plus' : 'go';
      var range = APP.opencodeTokenRange(mode);
      if (range) text += ' · ≈' + fmtTok(range.min) + '–' + fmtTok(range.max) + ' ток.';
    }
    return text;
  }

  function detailHtml(row) {
    if (!row.detail) return '';

    if (row.detail === 'text') {
      return '<div class="detail-body"><p>' + dom.esc(row.detailText || '') + '</p></div>';
    }

    if (row.detail === 'models') {
      return '<div class="detail-body">' + modelTable(row.modelLimits) + '</div>';
    }

    if (row.detail.indexOf('opencode') === 0) {
      var mode = row.detail === 'opencode-plus' ? 'plus' : 'go';
      var note = mode === 'plus'
        ? 'Лимит на Go Plus: месячный потолок и оценка запросов за 5 часов.'
        : 'Лимит на Go: месячный потолок и оценка запросов за 5 часов.';
      return '<div class="detail-body"><p class="small">' + note + '</p>' +
        modelTable(APP.opencodeModelLimits(mode)) + '</div>';
    }

    return '';
  }

  function columns() {
    return [
      { key: 'name', label: 'Тариф', type: 'text', name: true },
      { key: 'providerName', label: 'Провайдер', type: 'text' },
      {
        key: 'price', label: '$ / мес', type: 'num',
        sort: function (row) { return row.price; },
        cell: function (row) { return { text: money(row.price), cls: priceClass(row.price) }; }
      },
      {
        key: 'annual', label: '$ при годовой', type: 'num',
        sort: function (row) { return row.annual; },
        cell: function (row) {
          return { text: row.annual === null ? '—' : money(row.annual), cls: row.annual === null ? 'c-na' : '' };
        }
      },
      {
        key: 'h5', label: 'Окно 5 часов', type: 'text',
        sort: function (row) { return row.windows.h5; },
        cell: function (row) { return { text: row.windows.h5 }; }
      },
      {
        key: 'week', label: 'Неделя', type: 'text',
        sort: function (row) { return row.windows.week; },
        cell: function (row) { return { text: row.windows.week }; }
      },
      {
        key: 'month', label: 'Месяц', type: 'text',
        sort: function (row) { return row.windows.month; },
        cell: function (row) { return { text: monthCell(row) }; }
      },
      {
        key: 'unit', label: 'Единица', type: 'text',
        title: 'В чём провайдер измеряет лимит',
        sort: function (row) { return row.unit; },
        cell: function (row) { return { text: row.unit }; }
      },
      {
        key: 'models', label: 'Модели', type: 'text',
        sort: function (row) { return row.models; },
        cell: function (row) { return { text: row.models }; }
      },
      {
        key: 'notes', label: 'Примечание', type: 'text',
        sort: function (row) { return row.notes; },
        cell: function (row) { return { text: row.notes || '—', cls: row.notes ? '' : 'c-na' }; }
      }
    ];
  }

  function compareRows() {
    return [
      ['Провайдер', function (row) { return row.providerName; }],
      ['$ / мес', function (row) { return money(row.price); }],
      ['$ / мес при годовой', function (row) { return row.annual === null ? '—' : money(row.annual); }],
      ['Окно 5 часов', function (row) { return row.windows.h5; }],
      ['Неделя', function (row) { return row.windows.week; }],
      ['Месяц', function (row) { return monthCell(row); }],
      ['Единица измерения', function (row) { return row.unit; }],
      ['Модели', function (row) { return row.models; }],
      ['Что включено', function (row) { return row.includes; }],
      ['Примечание', function (row) { return row.notes || '—'; }]
    ];
  }

  function renderCompare(container, selected) {
    var rows = selected.map(function (id) { return APP.subscriptionById[id]; }).filter(Boolean);

    if (!rows.length) {
      container.innerHTML = '<p class="small">Выберите хотя бы один тариф.</p>';
      return;
    }

    var head = '<tr><th>Параметр</th>' + rows.map(function (row) {
      return '<th>' + dom.esc(row.providerName) + '<div class="small">' + dom.esc(row.plan) + '</div></th>';
    }).join('') + '</tr>';

    var body = compareRows().map(function (pair) {
      var label = pair[0];
      var get = pair[1];
      return '<tr><td><b>' + dom.esc(label) + '</b></td>' + rows.map(function (row) {
        return '<td>' + dom.esc(String(get(row))) + '</td>';
      }).join('') + '</tr>';
    }).join('');

    container.innerHTML = '<div class="tablewrap"><table class="grid compare">' +
      '<thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>';
  }

  function init() {
    var host = document.getElementById('econ-subs');
    if (!host) return;

    var savedCompare = APP.storage ? APP.storage.get('ui:compare:subs', null) : null;
    var selected = savedCompare && Array.isArray(savedCompare.selected)
      ? savedCompare.selected.slice()
      : COMPARE_DEFAULT.slice();

    host.innerHTML =
      '<h2 class="section-title">Сравнение подписок</h2>' +
      '<p>Три уровня: провайдер, тариф и лимиты по моделям. Раскройте тариф стрелкой, ' +
      'чтобы увидеть пятичасовое, недельное и месячное окно по каждой модели.</p>' +
      '<p class="small">Подписка и API — разные вещи: API платит за токены, подписка даёт фиксированную цену ' +
      'и непрозрачные лимиты. Там, где провайдер не публикует числа, стоит явная пометка.</p>' +
      '<div class="toolbar">' +
      '<input type="search" class="s-q" placeholder="Поиск: провайдер, тариф, модель…">' +
      '<select class="s-provider" aria-label="Провайдер"><option value="">Все провайдеры</option>' +
      APP.subscriptionProviders.map(function (p) {
        return '<option value="' + p.id + '">' + dom.esc(p.name) + '</option>';
      }).join('') + '</select>' +
      '<button type="button" class="s-compare">Режим сравнения</button>' +
      '<button type="button" class="s-reset">Сбросить всё</button>' +
      '<span class="count" id="count-econ-subs"></span>' +
      '</div>' +
      '<div id="econ-subs-grid"></div>' +
      '<div id="econ-subs-compare" class="compare-panel" hidden>' +
      '<h3>Выберите тарифы</h3>' +
      '<div class="cmp-pick" id="cmp-pick"></div>' +
      '<div id="cmp-grid"></div>' +
      '</div>';

    var table = APP.table.create({
      id: 'econ-subs',
      root: 'econ-subs-grid',
      data: APP.subscriptions,
      tableClass: 'wrap',
      columns: columns(),
      detail: detailHtml,
      groups: {
        key: function (row) { return row.provider; },
        order: APP.subscriptionProviders.map(function (p) { return p.id; }),
        label: function (id) { return APP.subscriptionProviderName[id] || id; }
      }
    });

    table.cfg.counterId = 'count-econ-subs';
    table.render();

    // --- фильтры ---
    var q = host.querySelector('.s-q');
    var provider = host.querySelector('.s-provider');

    function applyFilters() {
      var value = q.value.trim().toLowerCase();
      var providerId = provider.value;
      var filtered = APP.subscriptions.filter(function (row) {
        if (providerId && row.provider !== providerId) return false;
        if (!value) return true;
        var hay = (row.providerName + ' ' + row.plan + ' ' + row.models + ' ' + row.notes).toLowerCase();
        return hay.indexOf(value) !== -1;
      });
      table.setData(filtered);
    }

    q.addEventListener('input', applyFilters);
    provider.addEventListener('change', applyFilters);

    host.querySelector('.s-reset').addEventListener('click', function () {
      q.value = '';
      provider.value = '';
      table.setData(APP.subscriptions);
      table.reset();
    });

    // --- режим сравнения ---
    var compareBtn = host.querySelector('.s-compare');
    var grid = document.getElementById('econ-subs-grid');
    var panel = document.getElementById('econ-subs-compare');
    var pick = document.getElementById('cmp-pick');
    var cmpGrid = document.getElementById('cmp-grid');

    function renderPick() {
      pick.innerHTML = APP.subscriptionProviders.map(function (p) {
        var plans = APP.subscriptions.filter(function (row) { return row.provider === p.id; });
        if (!plans.length) return '';
        return '<div class="cmp-group"><span class="cmp-group-name">' + dom.esc(p.name) + '</span>' +
          plans.map(function (row) {
            var on = selected.indexOf(row.id) !== -1;
            return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-id="' + row.id + '" ' +
              'aria-pressed="' + (on ? 'true' : 'false') + '">' + dom.esc(row.plan) + '</button>';
          }).join('') + '</div>';
      }).join('');

      Array.prototype.forEach.call(pick.querySelectorAll('.chip'), function (chip) {
        chip.addEventListener('click', function () {
          var id = chip.dataset.id;
          var index = selected.indexOf(id);
          if (index === -1) selected.push(id);
          else selected.splice(index, 1);
          renderPick();
          renderCompare(cmpGrid, selected);
          saveCompare(!panel.hidden);
        });
      });
    }

    function saveCompare(active) {
      if (APP.storage) {
        APP.storage.set('ui:compare:subs', { active: !!active, selected: selected });
      }
    }

    function setCompare(active) {
      panel.hidden = !active;
      grid.hidden = active;
      compareBtn.classList.toggle('active', active);
      compareBtn.textContent = active ? 'Вернуться к таблице' : 'Режим сравнения';
      if (active) {
        renderPick();
        renderCompare(cmpGrid, selected);
      }
      saveCompare(active);
    }

    compareBtn.addEventListener('click', function () {
      setCompare(panel.hidden);
    });

    if (savedCompare && savedCompare.active) setCompare(true);
  }

  APP.modules.push(init);
})(window.APP = window.APP || {});
