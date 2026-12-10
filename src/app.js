(function (APP) {
  'use strict';

  APP.modules = APP.modules || [];

  function run() {
    APP.modules.forEach(function (init) {
      try {
        init();
      } catch (error) {
        console.error('[module]', error);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})(window.APP = window.APP || {});
