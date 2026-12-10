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

  APP.regScores('gpt-6-2-astra', { aa: 62.0, tb: 62.1, fc: 49.0 }, 'agg');
  APP.regScores('gpt-6-astra', { aa: 57.0, tb: 60.3 }, 'agg');
  APP.regScores('gpt-6-1-sol', { aa: 55.0, tb: 60.9 }, 'agg');
  APP.regScores('gpt-6-1-terra', { aa: 51.0, tb: 53.3 }, 'agg');
  APP.regScores('gpt-6-sol', { tb: 50.3 }, 'agg');
  APP.regScores('gpt-5-6-sol', { swe: 96.2, tb: 38.5 }, 'vals');
  APP.regScores('gpt-5-6-terra', { swe: 95.4 }, 'vals');
})(window.APP = window.APP || {});
