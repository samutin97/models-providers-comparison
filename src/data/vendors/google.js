(function (APP) {
  'use strict';

  APP.vendorData = APP.vendorData || {};

  APP.vendorData.google = {
    vendor: 'google',
    models: [
      { id: 'gemini-4-neon', name: 'Gemini 4 Neon', ref: true, released: '2026-11' },
      { id: 'gemini-4-carbon', name: 'Gemini 4 Carbon', ref: true, released: '2026-10' },
      { id: 'gemini-4-hydrogen', name: 'Gemini 4 Hydrogen', ref: true, released: '2026-11' },
      { id: 'gemini-3-1-pro', name: 'Gemini 3.1 Pro', ref: true, released: '2026-02' }
    ]
  };

  APP.regScores('gemini-4-neon', { aa: 62.0, tb: 61.2, fc: 46.2 }, 'agg');
  APP.regScores('gemini-4-carbon', { aa: 59.4, tb: 64.5 }, 'agg');
  APP.regScores('gemini-4-hydrogen', { tb: 56.4 }, 'agg');
  APP.regScores('gemini-3-1-pro', { swe: 80.6, gpqa: 94.3, lcb: 91.7 }, 'agg');
})(window.APP = window.APP || {});
