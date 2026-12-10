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

  APP.regScores('muse-wonder-full', { aa: 49.7, ds: 79.0 }, 'agg');
  APP.regScores('muse-wonder', { ds: 78.8 }, 'agg');
})(window.APP = window.APP || {});
