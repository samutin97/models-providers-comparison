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

  APP.regScores('gemini-4-neon', {
    aa: 62.0, aci: 92.1, ba: 92.4,
    tb: 61.2, fc: 46.2,
    hle: 65.2
  }, 'agg');

  APP.regScores('gemini-4-carbon', {
    aa: 59.4, aci: 88.8, ba: 91.8,
    tb: 64.5,
    gpqa: 96.8, aime: 99.3, hle: 63.6,
    osworld: 81.5
  }, 'agg');

  APP.regScores('gemini-4-hydrogen', {
    aa: 54.0, aci: 83.2, ba: 77.8,
    tb: 56.4,
    gpqa: 96.8, aime: 97.1
  }, 'agg');

  APP.regScores('gemini-3-1-pro', {
    ba: 56.3,
    swe: 80.6, lcb: 91.7,
    gpqa: 94.3, aime: 95.0
  }, 'agg');
})(window.APP = window.APP || {});
