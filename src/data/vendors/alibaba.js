(function (APP) {
  'use strict';

  APP.vendorData = APP.vendorData || {};

  APP.vendorData.alibaba = {
    vendor: 'alibaba',
    models: [
      { id: 'qwen3-8-27b', name: 'Qwen3.8 27B', ref: true, released: '2026-08' },
      { id: 'qwen3-8-omni-flash', name: 'Qwen3.8 Omni Flash', ref: true, released: '2026-09' },
      { id: 'qwen3-7-max', name: 'Qwen3.7 Max', ref: true, released: '2026-05' }
    ]
  };

  APP.regScores('qwen3-8-27b', {
    ba: 55.1,
    swe: 86.0, swep: 61.7, lcb: 90.3, ds: 42.2,
    gpqa: 89.2
  }, 'agg');

  APP.regScores('qwen3-8-omni-flash', {
    ba: 60.8,
    swep: 63.3, lcb: 92.6
  }, 'vendor');

  APP.regScores('qwen3-7-max', {
    ba: 57.6,
    lcb: 91.6,
    gpqa: 86.4
  }, 'agg');
})(window.APP = window.APP || {});
