(function (APP) {
  'use strict';

  var TABS = ['econ', 'bench', 'profile', 'allscores', 'verdicts', 'method'];

  function activate(name, push) {
    if (TABS.indexOf(name) === -1) name = 'econ';

    Array.prototype.forEach.call(document.querySelectorAll('#tabs button'), function (button) {
      var active = button.dataset.tab === name;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    TABS.forEach(function (tab) {
      var panel = document.getElementById('panel-' + tab);
      if (panel) panel.classList.toggle('active', tab === name);
    });

    if (APP.storage) APP.storage.set('ui:tab', name);

    if (push) {
      try {
        history.replaceState(null, '', '#' + name);
      } catch (error) {
        /* file:// может запрещать replaceState */
      }
    }

    window.scrollTo(0, 0);
  }

  function applySubView(view) {
    var switcher = document.getElementById('econ-switch');
    if (!switcher) return;
    Array.prototype.forEach.call(switcher.querySelectorAll('button'), function (button) {
      var active = button.dataset.view === view;
      button.classList.toggle('active', active);
      var node = document.getElementById('econ-view-' + button.dataset.view);
      if (node) node.classList.toggle('active', active);
    });
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('#tabs button'), function (button) {
      button.addEventListener('click', function () {
        activate(button.dataset.tab, true);
      });
    });

    // под-вью «Экономики»
    var switcher = document.getElementById('econ-switch');
    if (switcher) {
      Array.prototype.forEach.call(switcher.querySelectorAll('button'), function (button) {
        button.addEventListener('click', function () {
          applySubView(button.dataset.view);
          if (APP.storage) APP.storage.set('ui:econView', button.dataset.view);
        });
      });

      var savedView = APP.storage ? APP.storage.get('ui:econView', null) : null;
      if (savedView) applySubView(savedView);
    }

    var hash = (location.hash || '').replace('#', '');
    if (hash) {
      activate(hash, false);
    } else {
      var savedTab = APP.storage ? APP.storage.get('ui:tab', null) : null;
      if (savedTab) activate(savedTab, false);
    }
  }

  APP.tabs = { activate: activate };
  APP.modules.push(init);
})(window.APP = window.APP || {});
