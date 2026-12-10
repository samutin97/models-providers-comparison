(function (APP) {
  'use strict';

  var dom = APP.dom;

  function priceCell(value) {
    if (value === null || value === undefined) return '—';
    if (value === 0) return 'бесплатно';
    return '$' + (Number.isInteger(value) ? value : value.toFixed(2).replace(/\.?0+$/, ''));
  }

  function columns() {
    return [
      { key: 'name', label: 'План', type: 'text', name: true },
      { key: 'providerName', label: 'Провайдер', type: 'text' },
      {
        key: 'price', label: '$ / мес', type: 'num',
        sort: function (row) { return row.price; },
        cell: function (row) {
          var cls = 'c-na';
          if (row.price > 0) {
            cls = row.price <= 10 ? 'c-best'
              : row.price <= 30 ? 'c-good'
                : row.price <= 100 ? 'c-mid'
                  : row.price <= 200 ? 'c-weak' : 'c-bad';
          }
          return { text: priceCell(row.price), cls: cls };
        }
      },
      {
        key: 'annual', label: '$ / мес при годовой', type: 'num',
        sort: function (row) { return row.annual; },
        cell: function (row) {
          return { text: row.annual === null ? '—' : priceCell(row.annual), cls: row.annual === null ? 'c-na' : '' };
        }
      },
      {
        key: 'includes', label: 'Что включено', type: 'text',
        sort: function (row) { return row.includes; },
        cell: function (row) { return { text: row.includes }; }
      },
      {
        key: 'limits', label: 'Лимиты', type: 'text',
        sort: function (row) { return row.limits; },
        cell: function (row) { return { text: row.limits }; }
      },
      {
        key: 'models', label: 'Модели', type: 'text',
        sort: function (row) { return row.models; },
        cell: function (row) { return { text: row.models }; }
      },
      {
        key: 'note', label: 'Примечание', type: 'text',
        sort: function (row) { return row.note; },
        cell: function (row) { return { text: row.note || '—', cls: row.note ? '' : 'c-na' }; }
      }
    ];
  }

  function init() {
    var host = document.getElementById('econ-subs');
    if (!host) return;

    var cheapest = APP.subscriptions
      .filter(function (row) { return row.price > 0; })
      .sort(function (a, b) { return a.price - b.price; })
      .slice(0, 3)
      .map(function (row) { return row.providerName + ' ' + row.plan + ' — ' + priceCell(row.price); })
      .join(' · ');

    host.innerHTML =
      '<h2 class="section-title">Подписки провайдеров</h2>' +
      '<p>Подписка и API — разные вещи. API платит за токены и предсказуемо масштабируется, ' +
      'подписка даёт фиксированную цену и непрозрачные лимиты. В таблице — все тарифы провайдеров, ' +
      'у которых есть кодинг-агент или доступ к моделям; группировка по провайдеру.</p>' +
      '<p class="small">Самое дешёвое платное предложение на рынке: ' + cheapest + '. ' +
      'Цены для команд указаны за место. Где провайдер не публикует лимиты, стоит явная пометка.</p>' +
      '<div id="econ-subs-toolbar"></div>' +
      '<div id="econ-subs-grid"></div>';

    var table = APP.table.create({
      id: 'econ-subs',
      root: 'econ-subs-grid',
      data: APP.subscriptions,
      tableClass: 'wrap',
      columns: columns(),
      groups: {
        key: function (row) { return row.provider; },
        order: APP.subscriptionProviders.map(function (p) { return p.id; }),
        label: function (id) { return APP.subscriptionProviderName[id] || id; }
      }
    });

    APP.filters.attach(table, document.getElementById('econ-subs-toolbar'), {
      tags: false,
      training: false,
      retention: false,
      policy: false
    });
  }

  APP.modules.push(init);
})(window.APP = window.APP || {});
