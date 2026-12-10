(function (APP) {
  'use strict';

  APP.vendorData = APP.vendorData || {};

  APP.vendorData.moonshot = {
    vendor: 'moonshot',
    models: [
      { id: 'kimi-k2-7-code', name: 'Kimi K2.7 Code', ref: true, released: '2026-05' }
    ]
  };

  APP.regScores('kimi-k2-7-code', { swe: 78.2 }, 'vals');
})(window.APP = window.APP || {});
