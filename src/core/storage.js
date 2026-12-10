(function (APP) {
  'use strict';

  // Слой хранения состояния интерфейса.
  // Сейчас — localStorage; позже сюда же подставляется облачный бэкенд
  // через APP.storage.useBackend(...) без правок в вызывающем коде.

  var PREFIX = 'mpc:v1:';
  var memory = Object.create(null);

  var localBackend = (function () {
    try {
      var probe = PREFIX + '__probe';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      return {
        name: 'localStorage',
        get: function (key) { return window.localStorage.getItem(PREFIX + key); },
        set: function (key, value) { window.localStorage.setItem(PREFIX + key, value); },
        remove: function (key) { window.localStorage.removeItem(PREFIX + key); },
        keys: function () {
          var out = [];
          for (var i = 0; i < window.localStorage.length; i += 1) {
            var key = window.localStorage.key(i);
            if (key && key.indexOf(PREFIX) === 0) out.push(key.slice(PREFIX.length));
          }
          return out;
        }
      };
    } catch (error) {
      return null;
    }
  })();

  var memoryBackend = {
    name: 'memory',
    get: function (key) { return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : null; },
    set: function (key, value) { memory[key] = value; },
    remove: function (key) { delete memory[key]; },
    keys: function () { return Object.keys(memory); }
  };

  var backend = localBackend || memoryBackend;

  function get(key, fallback) {
    try {
      var raw = backend.get(key);
      if (raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }

  function set(key, value) {
    try {
      backend.set(key, JSON.stringify(value));
    } catch (error) {
      /* переполнение квоты или приватный режим — молча игнорируем */
    }
  }

  function remove(key) {
    try {
      backend.remove(key);
    } catch (error) {
      /* игнорируем */
    }
  }

  function reset() {
    backend.keys().forEach(function (key) {
      backend.remove(key);
    });
  }

  APP.storage = {
    // 'localStorage' или 'memory'
    backend: backend.name,
    persistent: backend === localBackend,
    // На file:// браузер не сохраняет localStorage между перезагрузками.
    ephemeral: window.location.protocol === 'file:',
    get: get,
    set: set,
    remove: remove,
    reset: reset,
    // Позже: APP.storage.useBackend({ name, get, set, remove, keys })
    useBackend: function (next) {
      if (next && typeof next.get === 'function' && typeof next.set === 'function') {
        backend = next;
        APP.storage.backend = next.name || 'custom';
        APP.storage.persistent = true;
      }
    }
  };
})(window.APP = window.APP || {});
