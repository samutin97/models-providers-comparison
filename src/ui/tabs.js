(function (APP) {
  'use strict';

  var TABS = ['econ', 'bench', 'profile', 'verdicts', 'method'];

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

    if (push) {
      try {
        history.replaceState(null, '', '#' + name);
      } catch (error) {
        /* file:// может запрещать replaceState */
      }
    }

    window.scrollTo(0, 0);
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
          Array.prototype.forEach.call(switcher.querySelectorAll('button'), function (other) {
            other.classList.toggle('active', other === button);
          });
          ['limits', 'prices'].forEach(function (view) {
            var node = document.getElementById('econ-view-' + view);
            if (node) node.classList.toggle('active', view === button.dataset.view);
          });
        });
      });
    }

    var hash = (location.hash || '').replace('#', '');
    if (hash) activate(hash, false);
  }

  APP.tabs = { activate: activate };
  APP.modules.push(init);
})(window.APP = window.APP || {});
