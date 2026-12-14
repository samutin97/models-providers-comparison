(function (APP) {
  'use strict';

  APP.vendorData = APP.vendorData || {};

  APP.vendorData.meta = {
    vendor: 'meta',
    models: [
      { id: 'muse-wonder-full', name: 'Muse Wonder Full', ref: true, released: '2026-10' },
      { id: 'muse-wonder', name: 'Muse Wonder', ref: true, released: '2026-10' }
    ]
  };

  APP.regScores('muse-wonder-full', {
    aa: 49.7, ba: 81.3,
    lcb: [100, 'estimated'], ds: 79.0
  }, 'agg');

  APP.regScores('muse-wonder', {
    ba: 73.9,
    lcb: [100, 'estimated'], ds: 78.8,
    gpqa: 93.1, aime: 96.0
  }, 'agg');
})(window.APP = window.APP || {});
