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
    aa: 58.0, aci: 93.5, ba: 87.5,
    swe: 97.0, swep: 89.9, lcb: [100, 'estimated'],
    tb: 65.8, fc: 47.3,
    gpqa: 94.6, aime: 99.7, hle: 54.6, lb: 92.2,
    mcp: 87.0, osworld: 81.8
  }, 'agg');

  APP.regScores('claude-fable-5-2', {
    aa: 65.0, aci: 95.4, ba: 92.3,
    swe: 95.0, swep: 93.0, lcb: [100, 'estimated'],
    tb: 65.8, fc: 50.2,
    hle: 74.3
  }, 'agg');

  APP.regScores('claude-sonnet-5-5', {
    aa: 54.2, ba: 85.9,
    swe: 96.7, swep: 81.3, lcb: [97.3, 'estimated'],
    tb: 63.9, fc: 42.0,
    gpqa: 91.5, aime: 96.7, lb: 91.6,
    osworld: 80.1
  }, 'agg');

  APP.regScores('claude-opus-5', {
    ba: 76.4,
    swe: 96.0, swep: 79.2, lcb: [100, 'estimated'],
    tb: 53.3,
    mcp: 85.8
  }, 'agg');

  APP.regScores('claude-mythos-5', {
    swe: 95.5, swep: 80.3, lcb: [96.9, 'estimated']
  }, 'agg');
})(window.APP = window.APP || {});
