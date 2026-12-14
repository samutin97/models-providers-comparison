(function (APP) {
  'use strict';

  APP.vendorData = APP.vendorData || {};

  APP.vendorData.xai = {
    vendor: 'xai',
    models: [
      { id: 'grok-4-6', name: 'Grok 4.6', ref: true, released: '2026-08' },
      { id: 'grok-4-5', name: 'Grok 4.5', ref: true, released: '2026-06' }
    ]
  };

  APP.regScores('grok-4-6', {
    ba: 67.6,
    swe: 95.6,
    lb: 91.2
  }, 'agg');

  APP.regScores('grok-4-5', {
    ba: 60.6,
    swe: 86.6
  }, 'vals');
})(window.APP = window.APP || {});
