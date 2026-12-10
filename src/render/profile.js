(function (APP) {
  'use strict';

  function ratingCls(value) {
    if (value === null || value === undefined) return 'c-na';
    if (value >= 9) return 'c-best';
    if (value >= 8) return 'c-good';
    if (value >= 7) return 'c-mid';
    if (value >= 6) return 'c-weak';
    return 'c-bad';
  }

  function columns() {
    var cols = [
      { key: 'name', label: 'Модель', type: 'text', name: true },
      {
        key: 'ctx', label: 'Контекст', type: 'num',
        sort: function (m) { return m.ctx.in; },
        cell: function (m) { return { text: m.ctx.in >= 1000000 ? (m.ctx.in / 1000000) + 'M' : Math.round(m.ctx.in / 1000) + 'K' }; }
      },
      {
        key: 'out', label: 'Max out', type: 'num',
        sort: function (m) { return m.ctx.out; },
        cell: function (m) { return { text: m.ctx.out >= 1000000 ? (m.ctx.out / 1000000) + 'M' : Math.round(m.ctx.out / 1024) + 'K' }; }
      },
      { key: 'released', label: 'Релиз', type: 'text' },
      { key: 'vendorName', label: 'Разработчик', type: 'text' },
      {
        key: 'use', label: 'Типовое применение', type: 'text',
        sort: function (m) { return m.profile.use; },
        cell: function (m) { return { text: m.profile.use }; }
      }
    ];

    var labels = ['Рутина', 'Код прост.', 'Код сред.', 'Код сложн.', 'Архитектура', 'Долгие задачи'];
    labels.forEach(function (label, index) {
      cols.push({
        key: 'r' + index,
        label: label,
        type: 'num',
        sort: function (m) { return m.profile.scores ? m.profile.scores[['routine', 'simple', 'medium', 'hard', 'arch', 'long'][index]] : null; },
        cell: function (m) {
          var scores = m.profile.scores || {};
          var value = scores[['routine', 'simple', 'medium', 'hard', 'arch', 'long'][index]];
          return { text: value === null || value === undefined ? '—' : value, cls: ratingCls(value) };
        }
      });
    });

    return cols;
  }

  function init() {
    var host = document.getElementById('profile-root');
    if (!host) return;

    host.innerHTML =
      '<h2 class="section-title">Профиль моделей и прикладные оценки</h2>' +
      '<p class="small">Оценки 1–10 экспертные и относительные: 10 значит «лучшее, что есть в подписке Go». ' +
      'Рутина — дешёвость и надёжность мелких правок; код простой — алгоритмика и функции; ' +
      'средний — задачи уровня SWE-bench; сложный — репозиторная работа и FrontierCode; ' +
      'архитектура — рассуждение и знания; долгие задачи — Terminal-Bench и запас лимита.</p>' +
      '<div id="profile-toolbar"></div>' +
      '<div id="profile-grid"></div>';

    var table = APP.table.create({
      id: 'profile',
      root: 'profile-grid',
      data: APP.models,
      tableClass: 'wrap',
      columns: columns()
    });

    APP.filters.attach(table, document.getElementById('profile-toolbar'), {
      retention: false,
      policy: false
    });
  }

  APP.modules.push(init);
})(window.APP = window.APP || {});
