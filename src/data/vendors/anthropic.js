(function (APP) {
  'use strict';

  APP.vendorData = APP.vendorData || {};

  APP.vendorData.anthropic = {
    vendor: 'anthropic',
    models: [
      { id: 'claude-opus-5-5', name: 'Claude Opus 5.5', ref: true, released: '2026-09' },
      { id: 'claude-fable-5-2', name: 'Claude Fable 5.2', ref: true, released: '2026-11' },
      { id: 'claude-sonnet-5-5', name: 'Claude Sonnet 5.5', ref: true, released: '2026-09' },
      { id: 'claude-opus-5', name: 'Claude Opus 5', ref: true, released: '2026-07' },
      { id: 'claude-mythos-5', name: 'Claude Mythos 5', ref: true, released: '2026-06' }
    ]
  };

  APP.regScores('claude-opus-5-5', {
    aa: 58.0, swe: 97.0, tb: 65.8, fc: 47.3, hle: 68.0, lb: 92.2
  }, 'agg');

  APP.regScores('claude-fable-5-2', {
    aa: 65.0, swe: 95.0, tb: 65.8, fc: 50.2
  }, 'agg');

  APP.regScores('claude-sonnet-5-5', {
    aa: 54.2, swe: 96.7, tb: 63.9, fc: 42.0, lb: 91.6
  }, 'agg');

  APP.regScores('claude-opus-5', {
    swe: 96.0, tb: 53.3
  }, 'agg');

  APP.regScores('claude-mythos-5', {
    swe: 95.5, swep: 80.3
  }, 'agg');
})(window.APP = window.APP || {});
