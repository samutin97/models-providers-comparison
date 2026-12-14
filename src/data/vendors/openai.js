(function (APP) {
  'use strict';

  APP.vendorData = APP.vendorData || {};

  APP.vendorData.openai = {
    vendor: 'openai',
    models: [
      { id: 'gpt-6-2-astra', name: 'GPT-6.2 Astra', ref: true, released: '2026-11' },
      { id: 'gpt-6-astra', name: 'GPT-6 Astra', ref: true, released: '2026-09' },
      { id: 'gpt-6-1-sol', name: 'GPT-6.1 Sol', ref: true, released: '2026-09' },
      { id: 'gpt-6-1-terra', name: 'GPT-6.1 Terra', ref: true, released: '2026-10' },
      { id: 'gpt-6-sol', name: 'GPT-6 Sol', ref: true, released: '2026-09' },
      { id: 'gpt-5-6-sol', name: 'GPT-5.6 Sol', ref: true, released: '2026-06' },
      { id: 'gpt-5-6-terra', name: 'GPT-5.6 Terra', ref: true, released: '2026-06' }
    ]
  };

  APP.regScores('gpt-6-2-astra', {
    aa: 62.0, aci: 95.2, ba: 90.3,
    tb: 62.1, fc: 49.0,
    gpqa: 96.8, hle: 66.6
  }, 'agg');

  APP.regScores('gpt-6-astra', {
    aa: 57.0, ba: 82.5,
    tb: 60.3,
    gpqa: 96.3, aime: 100, lb: 92.7, hle: 60.6
  }, 'agg');

  APP.regScores('gpt-6-1-sol', {
    aa: 55.0, ba: 80.8,
    tb: 60.9,
    gpqa: 95.6, aime: 100, lb: 92.6
  }, 'agg');

  APP.regScores('gpt-6-1-terra', {
    aa: 51.0, ba: 80.6,
    tb: 53.3,
    gpqa: 93.8, aime: 98.7
  }, 'agg');

  APP.regScores('gpt-6-sol', {
    ba: 75.1,
    lcb: [98.1, 'estimated'],
    tb: 50.3
  }, 'agg');

  APP.regScores('gpt-5-6-sol', {
    ba: 74.9,
    swe: 96.2,
    tb: 38.5,
    mcp: 81.8
  }, 'vals');

  APP.regScores('gpt-5-6-terra', {
    ba: 70.2,
    swe: 95.4
  }, 'vals');
})(window.APP = window.APP || {});
