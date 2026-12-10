(function (APP) {
  'use strict';

  var dom = APP.dom;

  function pctText(value) {
    return value === null || value === undefined ? '—' : Math.round(value * 100) + '%';
  }

  function growClass(value) {
    if (value === null || value === undefined) return 'c-na';
    if (value >= 3.9) return 'c-best';
    if (value >= 2.9) return 'c-mid';
    return 'c-weak';
  }

  function levText(value) {
    if (value === null || value === undefined) return '—';
    return '×' + Math.round(value * 10) / 10;
  }

  // Миллионы токенов в коротком виде: 2,78M / 51,4M / 100M
  function fmtTok(millions) {
    if (millions === null || millions === undefined) return '—';
    var value;
    if (millions >= 100) value = Math.round(millions);
    else if (millions >= 10) value = Math.round(millions * 10) / 10;
    else value = Math.round(millions * 100) / 100;
    return String(value).replace('.', ',') + 'M';
  }

  function withTokens(main, millions) {
    if (!millions) return { text: main };
    return {
      text: main + ' (' + fmtTok(millions) + ' ток.)',
      html: dom.esc(main) + ' <span class="sub">(' + fmtTok(millions) + ' ток.)</span>'
    };
  }

  function policyText(model) {
    var p = model.policies;
    if (!p) return '—';
    if (p.providerPolicy === 'global') return 'Global';
    if (p.providerPolicy === 'training') return 'Обучение';
    return 'по умолчанию';
  }

  function treesholdClass(model) {
    return model.isFree ? 'c-na' : '';
  }

  function columns() {
    return [
      { key: 'name', label: 'Модель', type: 'text', name: true },
      { key: 'vendorName', label: 'Вендор', type: 'text' },
      {
        key: 'priceIn', label: '$/1M вход', type: 'num',
        sort: function (m) { return m.priceIn; },
        cell: function (m) { return { text: dom.num(m.priceIn, 2), cls: m.isFree ? 'c-na' : '' }; }
      },
      {
        key: 'priceOut', label: '$/1M выход', type: 'num',
        sort: function (m) { return m.priceOut; },
        cell: function (m) { return { text: dom.num(m.priceOut, 2), cls: m.isFree ? 'c-na' : '' }; }
      },
      {
        key: 'go', label: 'Лимит Go, $/мес', type: 'num',
        title: 'В скобках — пересчёт в токены по ценам OpenCode и смеси 80% вход / 20% выход',
        sort: function (m) { return m.limits ? m.limits.go : null; },
        cell: function (m) {
          if (m.isFree) return { text: '∞', cls: 'c-na' };
          return withTokens(dom.money(m.limits.go), m.tokGo);
        }
      },
      {
        key: 'plus', label: 'Лимит Plus, $/мес', type: 'num',
        title: 'В скобках — пересчёт в токены по ценам OpenCode и смеси 80% вход / 20% выход',
        sort: function (m) { return m.limits ? m.limits.plus : null; },
        cell: function (m) {
          if (m.isFree) return { text: '∞', cls: 'c-na' };
          return withTokens(dom.money(m.limits.plus), m.tokPlus);
        }
      },
      {
        key: 'grow', label: 'Рост лимита и токенов', type: 'num',
        sort: function (m) { return m.grow; },
        cell: function (m) { return { text: m.isFree ? '∞' : dom.ratio(m.grow), cls: treesholdClass(m) || growClass(m.grow) }; }
      },
      {
        key: 'reqGo', label: 'Запросов / 5ч, шт', type: 'num',
        title: 'В скобках — бюджет окна 5 часов в токенах: 20% месячного лимита',
        sort: function (m) { return m.limits ? m.limits.reqGo : null; },
        cell: function (m) {
          if (m.isFree) return { text: '∞', cls: 'c-na' };
          return withTokens(dom.int(m.limits.reqGo), m.tokGo ? m.tokGo * 0.2 : null);
        }
      },
      {
        key: 'reqPlus', label: 'Запросов / 5ч Plus, шт', type: 'num',
        title: 'В скобках — бюджет окна 5 часов в токенах: 20% месячного лимита',
        sort: function (m) { return m.limits ? m.limits.reqPlus : null; },
        cell: function (m) {
          if (m.isFree) return { text: '∞', cls: 'c-na' };
          return withTokens(dom.int(m.limits.reqPlus), m.tokPlus ? m.tokPlus * 0.2 : null);
        }
      },
      {
        key: 'qgrow', label: 'Рост запросов', type: 'num',
        sort: function (m) { return m.qgrow; },
        cell: function (m) { return { text: m.isFree ? '∞' : dom.ratio(m.qgrow), cls: treesholdClass(m) || growClass(m.qgrow) }; }
      },
      {
        key: 'eff', label: 'Эффективность Plus', type: 'num',
        sort: function (m) { return m.eff; },
        cell: function (m) { return { text: m.isFree ? '—' : pctText(m.eff), cls: treesholdClass(m) || growClass(m.grow) }; }
      },
      {
        key: 'levGo', label: 'Плечо Go, ×', type: 'num',
        sort: function (m) { return m.levGo; },
        cell: function (m) { return { text: m.isFree ? '∞' : levText(m.levGo), cls: treesholdClass(m) }; }
      },
      {
        key: 'levPlus', label: 'Плечо Plus', type: 'num',
        sort: function (m) { return m.levPlus; },
        cell: function (m) { return { text: m.isFree ? '∞' : levText(m.levPlus), cls: treesholdClass(m) }; }
      },
      {
        key: 'policy', label: 'Настройка', type: 'text',
        sort: function (m) { return policyText(m); },
        cell: function (m) { return { text: policyText(m) }; }
      },
      {
        key: 'training', label: 'Обучение', type: 'text',
        sort: function (m) { return m.policies && m.policies.training ? 1 : 0; },
        cell: function (m) {
          var on = m.policies && m.policies.training;
          return { text: on ? 'да' : 'нет', cls: on ? 'c-bad' : '' };
        }
      },
      {
        key: 'retention', label: 'Хранение', type: 'text',
        sort: function (m) { return m.policies ? m.policies.retention : null; },
        cell: function (m) {
          return { text: '', html: APP.retentionHtml(m.policies && m.policies.retention) };
        }
      }
    ];
  }

  function renderKpis(root) {
    var paid = APP.models.filter(function (m) { return !m.isFree; });
    var maxLevGo = Math.max.apply(null, paid.map(function (m) { return m.levGo || 0; }));
    var maxLevPlus = Math.max.apply(null, paid.map(function (m) { return m.levPlus || 0; }));

    root.innerHTML =
      '<div class="kpis">' +
      '<div class="kpi"><div class="kpi-label">Go</div><div class="kpi-value">$10/мес</div>' +
      '<div class="kpi-note">лимиты $15–$200 на модель</div></div>' +
      '<div class="kpi"><div class="kpi-label">Go Plus</div><div class="kpi-value">$40/мес</div>' +
      '<div class="kpi-note">лимиты $60–$400 на модель</div></div>' +
      '<div class="kpi"><div class="kpi-label">Рост цены</div><div class="kpi-value">×4</div>' +
      '<div class="kpi-note">+300% при переходе на Plus</div></div>' +
      '<div class="kpi"><div class="kpi-label">Макс. плечо Go</div><div class="kpi-value">×' + Math.round(maxLevGo) + '</div>' +
      '<div class="kpi-note">долларов использования на доллар подписки</div></div>' +
      '<div class="kpi"><div class="kpi-label">Макс. плечо Plus</div><div class="kpi-value">×' + Math.round(maxLevPlus) + '</div>' +
      '<div class="kpi-note">то же, но на плане за $40</div></div>' +
      '</div>';
  }

  function renderGrowth(root) {
    var paid = APP.models.filter(function (m) { return !m.isFree && m.grow !== null; });
    var more = paid.filter(function (m) { return m.grow > 4.05; }).length;
    var equal = paid.filter(function (m) { return m.grow >= 3.9 && m.grow <= 4.05; }).length;
    var less = paid.length - more - equal;
    var x3 = paid.filter(function (m) { return m.grow >= 2.9 && m.grow < 3.9; }).length;
    var x2 = paid.filter(function (m) { return m.grow < 2.9; }).length;

    var w1 = Math.round((equal / paid.length) * 100);
    var w2 = Math.round((x3 / paid.length) * 100);
    var w3 = Math.round((x2 / paid.length) * 100);

    root.innerHTML =
      '<h2 class="section-title">Прирост лимитов против роста цены</h2>' +
      '<p>Цена растёт ровно <b>×4 (+300%)</b>. Лимит при этом растёт по-разному: ×4, ×3 или ×2. ' +
      '«Эффективность Plus» — это прирост лимита, делённый на прирост цены: 100% значит, что вы получаете ' +
      'ровно то, за что платите, 50% — вдвое меньше на доллар.</p>' +
      '<div class="split">' +
      '<div class="stat zero"><div class="stat-num">' + more + '</div>' +
      '<div class="stat-title">дают больше, чем рост цены</div>' +
      '<div class="small">Ни одна модель не обгоняет ×4. Максимум — ровно паритет.</div></div>' +
      '<div class="stat eq"><div class="stat-num">' + equal + '</div>' +
      '<div class="stat-title">соизмеримо (×4, 100%)</div>' +
      '<div class="small">Платите ровно за то, что получаете.</div></div>' +
      '<div class="stat low"><div class="stat-num">' + less + '</div>' +
      '<div class="stat-title">дают меньше, чем рост цены</div>' +
      '<div class="small">' + x3 + ' моделей — ×3 (75% от цены), ' + x2 + ' моделей — ×2 (50%).</div></div>' +
      '</div>' +
      '<div class="bar" title="Распределение платных моделей по приросту при переходе на Plus">' +
      '<span class="b0">' + more + '</span>' +
      '<span class="b1">' + equal + ' моделей · ×4 · платите ровно за то, что получаете</span>' +
      '<span class="b2">' + x3 + ' · ×3</span>' +
      '<span class="b3">' + x2 + ' · ×2</span>' +
      '</div>' +
      '<p class="small">Итого ' + paid.length + ' платных моделей: ' + more + ' / ' + equal + ' / ' + less + '.</p>' +
      '<div class="note"><b>Вывод.</b> Go Plus ни разу не даёт <i>больше</i>, чем вы доплачиваете. ' +
      'В лучшем случае — паритет. У моделей из группы ×2 эффективная цена токена на Plus вдвое выше, чем на Go: ' +
      'дешевле остаться на Go и включать Extra Usage по факту перерасхода.</div>';
  }

  function init() {
    var kpis = document.getElementById('econ-kpis');
    var growth = document.getElementById('econ-growth');
    var host = document.getElementById('econ-limits');
    if (!host) return;

    renderKpis(kpis);
    renderGrowth(growth);

    host.innerHTML =
      '<h2 class="section-title">Таблица лимитов, токенов и плеча</h2>' +
      '<p class="small">Единицы указаны в заголовках: лимиты — в долларах за месяц, запросы — в штуках за окно 5 часов. ' +
      'В скобках — пересчёт в токены по ценам OpenCode при смеси 80% вход / 20% выход; для окна 5 часов это 20% месячного лимита. ' +
      '«Плечо» — месячный лимит, делённый на цену плана: сколько долларов использования даёт каждый доллар подписки.</p>' +
      APP.legend.compact() +
      '<div id="econ-limits-toolbar"></div>' +
      '<div id="econ-limits-table"></div>';

    var table = APP.table.create({
      id: 'econ-limits',
      root: 'econ-limits-table',
      data: APP.models,
      columns: columns()
    });

    APP.filters.attach(table, document.getElementById('econ-limits-toolbar'));
  }

  APP.modules.push(init);
})(window.APP = window.APP || {});
