(function (APP) {
  'use strict';

  APP.vendorData = APP.vendorData || {};

  APP.vendorData.deepseek = {
    vendor: 'deepseek',
    models: [
      { id: 'deepseek-v4-flash-0731', name: 'DeepSeek V4 Flash 0731', ref: true, released: '2026-07' }
    ]
  };

  APP.regScores('deepseek-v4-flash-0731', {
    swe: 88.8, lcb: 90.9, gpqa: 91.0
  }, 'vals');
})(window.APP = window.APP || {});
