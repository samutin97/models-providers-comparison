(function (APP) {
  'use strict';

  function option(value, label, selected) {
    return '<option value="' + APP.dom.esc(value) + '"' + (selected ? ' selected' : '') + '>' +
      APP.dom.esc(label) + '</option>';
  }

  function attach(table, container, options) {
    var opts = options || {};
    var counterId = 'count-' + table.cfg.id;

    var vendors = [];
    table.rows.forEach(function (row) {
      if (row.vendorName && vendors.indexOf(row.vendorName) === -1) vendors.push(row.vendorName);
    });
    vendors.sort(function (a, b) { return a.localeCompare(b, 'ru'); });

    var chips = '';
    if (opts.tags !== false) {
      chips = '<span class="chips">' + (APP.filterTags || []).map(function (id) {
        var tag = APP.tags[id];
        if (!tag) return '';
        return '<button type="button" class="chip" data-tag="' + id + '" aria-pressed="false">' +
          APP.dom.esc(tag.label) + '</button>';
      }).join('') + '</span>' +
        '<span class="mode-toggle" role="group" aria-label="Режим фильтра по тегам">' +
        '<button type="button" data-mode="or" class="active">ИЛИ</button>' +
        '<button type="button" data-mode="and">И</button></span>';
    }

    var selects = '';
    if (opts.training !== false) {
      selects += '<select class="f-training" aria-label="Обучение">' +
        option('', 'Обучение: любое') +
        option('no', 'Только без обучения') +
        option('yes', 'Только с обучением') +
        '</select>';
    }
    if (opts.retention !== false) {
      selects += '<select class="f-retention" aria-label="Хранение">' +
        option('', 'Хранение: любое') +
        '<option value="0d">0 дней</option>' +
        '<option value="30d">30 дней</option>' +
        '<option value="55d">55 дней</option>' +
        '<option value="nzdr">Not ZDR</option>' +
        '</select>';
    }
    if (opts.policy !== false) {
      selects += '<select class="f-policy" aria-label="Настройка провайдера">' +
        option('', 'Настройка: любая') +
        option('none', 'Без настроек') +
        option('global', 'Нужен Global') +
        option('training', 'Нужно обучение') +
        '</select>';
    }

    container.innerHTML =
      '<div class="toolbar">' +
      '<input type="search" class="f-q" placeholder="Поиск: модель, вендор, применение…">' +
      '<select class="f-vendor" aria-label="Вендор">' +
      option('', 'Все вендоры') +
      vendors.map(function (name) { return option(name, name); }).join('') +
      '</select>' +
      chips +
      selects +
      '<button type="button" class="f-reset">Сбросить всё</button>' +
      '<span class="count" id="' + counterId + '"></span>' +
      '</div>';

    table.cfg.counterId = counterId;

    var q = container.querySelector('.f-q');
    q.addEventListener('input', function () {
      table.setFilter('q', q.value.trim().toLowerCase());
    });

    var vendor = container.querySelector('.f-vendor');
    vendor.addEventListener('change', function () {
      table.setFilter('vendor', vendor.value);
    });

    Array.prototype.forEach.call(container.querySelectorAll('.chip'), function (chip) {
      chip.addEventListener('click', function () {
        table.toggleTag(chip.dataset.tag);
        chip.setAttribute('aria-pressed', table.state.tags.indexOf(chip.dataset.tag) !== -1 ? 'true' : 'false');
      });
    });

    Array.prototype.forEach.call(container.querySelectorAll('.mode-toggle button'), function (button) {
      button.addEventListener('click', function () {
        Array.prototype.forEach.call(container.querySelectorAll('.mode-toggle button'), function (other) {
          other.classList.toggle('active', other === button);
        });
        table.setTagMode(button.dataset.mode);
      });
    });

    var training = container.querySelector('.f-training');
    if (training) training.addEventListener('change', function () { table.setFilter('training', training.value); });

    var retention = container.querySelector('.f-retention');
    if (retention) retention.addEventListener('change', function () { table.setFilter('retention', retention.value); });

    var policy = container.querySelector('.f-policy');
    if (policy) policy.addEventListener('change', function () { table.setFilter('policy', policy.value); });

    // Восстанавливаем значения из сохранённого состояния таблицы.
    vendor.value = table.state.vendor || '';
    if (training) training.value = table.state.training || '';
    if (retention) retention.value = table.state.retention || '';
    if (policy) policy.value = table.state.policy || '';
    Array.prototype.forEach.call(container.querySelectorAll('.chip'), function (chip) {
      chip.setAttribute('aria-pressed', table.state.tags.indexOf(chip.dataset.tag) !== -1 ? 'true' : 'false');
    });
    Array.prototype.forEach.call(container.querySelectorAll('.mode-toggle button'), function (button) {
      button.classList.toggle('active', button.dataset.mode === table.state.tagMode);
    });

    container.querySelector('.f-reset').addEventListener('click', function () {
      q.value = '';
      vendor.value = '';
      if (training) training.value = '';
      if (retention) retention.value = '';
      if (policy) policy.value = '';
      Array.prototype.forEach.call(container.querySelectorAll('.chip'), function (chip) {
        chip.setAttribute('aria-pressed', 'false');
      });
      Array.prototype.forEach.call(container.querySelectorAll('.mode-toggle button'), function (button) {
        button.classList.toggle('active', button.dataset.mode === 'or');
      });
      table.reset();
    });

    table.render();
    return container;
  }

  APP.filters = { attach: attach };
})(window.APP = window.APP || {});
