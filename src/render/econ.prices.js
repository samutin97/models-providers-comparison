(function (APP) {
  'use strict';

  var dom = APP.dom;

  function providerName(id) {
    return APP.providers[id] ? APP.providers[id].name : id;
  }

  var KIND_LABEL = {
    subscription: 'подписка',
    payg: 'по токенам',
    aggregator: 'агрегатор',
    direct: 'напрямую'
  };

  function blended(inPrice, outPrice) {
    return 0.8 * inPrice + 0.2 * outPrice;
  }

  function rows() {
    return APP.prices.map(function (row) {
      var model = APP.modelById[row.modelId];
      var base = APP.priceIndex[row.modelId] && APP.priceIndex[row.modelId]['opencode-go'];
      var delta = null;
      if (base && row.provider !== 'opencode-go' && base.in + base.out > 0) {
        var baseBlend = blended(base.in, base.out);
        if (baseBlend > 0) delta = blended(row.in, row.out) / baseBlend - 1;
      }

      return {
        id: row.modelId + '@' + row.provider,
        modelId: row.modelId,
        name: model ? model.name : row.modelId,
        vendor: model ? model.vendor : null,
        vendorName: model ? model.vendorName : '—',
        ref: model ? !!model.ref : false,
        provider: row.provider,
        providerName: providerName(row.provider),
        kind: KIND_LABEL[APP.providers[row.provider] ? APP.providers[row.provider].kind : ''] || '—',
        in: row.in,
        out: row.out,
        peakIn: row.peakIn,
        peakOut: row.peakOut,
        delta: delta,
        note: row.note,
        src: row.src
      };
    });
  }

  function columns() {
    return [
      { key: 'name', label: 'Модель', type: 'text', name: true },
      { key: 'providerName', label: 'Провайдер', type: 'text' },
      { key: 'kind', label: 'Тип', type: 'text' },
      {
        key: 'in', label: '$/1M вход', type: 'num',
        sort: function (row) { return row.in; },
        cell: function (row) {
          return { text: row.in === 0 ? '0' : dom.num(row.in, 2), cls: row.in === 0 ? 'c-na' : '' };
        }
      },
      {
        key: 'out', label: '$/1M выход', type: 'num',
        sort: function (row) { return row.out; },
        cell: function (row) {
          return { text: row.out === 0 ? '0' : dom.num(row.out, 2), cls: row.out === 0 ? 'c-na' : '' };
        }
      },
      {
        key: 'peakIn', label: 'Пик, вход', type: 'num',
        sort: function (row) { return row.peakIn; },
        cell: function (row) { return { text: row.peakIn === null ? '—' : dom.num(row.peakIn, 2), cls: 'c-na' }; }
      },
      {
        key: 'peakOut', label: 'Пик, выход', type: 'num',
        sort: function (row) { return row.peakOut; },
        cell: function (row) { return { text: row.peakOut === null ? '—' : dom.num(row.peakOut, 2), cls: 'c-na' }; }
      },
      {
        key: 'delta', label: 'Δ к OpenCode', type: 'num',
        title: 'Разница стоимости при смеси 80% вход / 20% выход',
        sort: function (row) { return row.delta; },
        cell: function (row) {
          if (row.delta === null) return { text: '—', cls: 'c-na' };
          var pct = Math.round(row.delta * 100);
          var text = (pct > 0 ? '+' : pct < 0 ? '−' : '') + Math.abs(pct) + '%';
          var cls = pct < -2 ? 'c-best' : pct > 2 ? 'c-weak' : 'c-na';
          return { text: text, cls: cls };
        }
      },
      {
        key: 'note', label: 'Примечание', type: 'text',
        sort: function (row) { return row.note; },
        cell: function (row) { return { text: row.note || '—', cls: row.note ? '' : 'c-na' }; }
      },
      {
        key: 'src', label: 'Источник', type: 'text',
        sort: function (row) { return row.src; },
        cell: function (row) { return { text: row.src }; }
      }
    ];
  }

  function groupDefs(mode) {
    if (mode === 'model') {
      return {
        key: function (row) { return row.modelId; },
        order: APP.models.map(function (m) { return m.id; }),
        label: function (id) {
          var model = APP.modelById[id];
          return model ? model.name : id;
        }
      };
    }
    if (mode === 'provider') {
      var order = Object.keys(APP.providers);
      return {
        key: function (row) { return row.provider; },
        order: order,
        label: providerName
      };
    }
    if (mode === 'vendor') {
      var vendors = Object.keys(APP.vendors);
      return {
        key: function (row) { return row.vendor; },
        order: vendors,
        label: function (id) { return APP.vendorName(id); }
      };
    }
    return null;
  }

  function init() {
    var host = document.getElementById('econ-prices');
    if (!host) return;

    host.innerHTML =
      '<h2 class="section-title">Цены по провайдерам</h2>' +
      '<p>Одна и та же модель продаётся у разных провайдеров по разной цене. Здесь собраны строки ' +
      '«модель × провайдер»: подписка OpenCode, прямые прайсы вендоров и OpenRouter. ' +
      'Колонка «Δ к OpenCode» показывает разницу при смеси 80% вход / 20% выход.</p>' +
      '<p class="small">Цены OpenRouter — самый дешёвый маршрут с учётом комиссии; на одном и том же ' +
      'маршруте разброс между хостингами доходит до 13 раз. Пиковые цены DeepSeek действуют по будням, ' +
      '01:00–04:00 и 06:00–10:00 UTC.</p>' +
      '<div class="toolbar">' +
      '<input type="search" class="p-q" placeholder="Поиск: модель или провайдер…">' +
      '<select class="p-group" aria-label="Группировка">' +
      '<option value="none">Без группировки</option>' +
      '<option value="model">Группировка: по модели</option>' +
      '<option value="provider">Группировка: по провайдеру</option>' +
      '<option value="vendor">Группировка: по вендору</option>' +
      '</select>' +
      '<button type="button" class="p-reset">Сбросить всё</button>' +
      '<span class="count" id="count-econ-prices"></span>' +
      '</div>' +
      '<div id="econ-prices-grid"></div>';

    var table = APP.table.create({
      id: 'econ-prices',
      root: 'econ-prices-grid',
      data: rows(),
      tableClass: 'wrap',
      columns: columns(),
      groups: null
    });

    table.cfg.counterId = 'count-econ-prices';
    table.render();

    var q = host.querySelector('.p-q');
    q.addEventListener('input', function () {
      var value = q.value.trim().toLowerCase();
      if (!value) {
        table.setData(rows());
        return;
      }
      table.setData(rows().filter(function (row) {
        return (row.name + ' ' + row.providerName + ' ' + row.vendorName).toLowerCase().indexOf(value) !== -1;
      }));
    });

    var group = host.querySelector('.p-group');
    group.addEventListener('change', function () {
      table.setGroups(groupDefs(group.value));
    });

    host.querySelector('.p-reset').addEventListener('click', function () {
      q.value = '';
      group.value = 'none';
      table.setData(rows());
      table.setGroups(null);
      table.reset();
    });
  }

  APP.modules.push(init);
})(window.APP = window.APP || {});
