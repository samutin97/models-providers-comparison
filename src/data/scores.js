(function (APP) {
  'use strict';

  APP.scores = {};
  APP.scoresExtra = {};

  // Значение — число или пара [число, 'estimated'].
  // Источник: 'vals', 'aa', 'benchlm', 'agg', 'vendor', 'livebench', 'epoch'.
  APP.regScores = function (modelId, map, src, date) {
    var out = APP.scores[modelId] || {};
    Object.keys(map).forEach(function (key) {
      var raw = map[key];
      var value = raw;
      var kind = 'measured';
      if (Array.isArray(raw)) {
        value = raw[0];
        kind = raw[1];
      }
      out[key] = {
        v: value === null ? null : value,
        kind: value === null ? 'not-published' : kind,
        src: src,
        date: date || '2026-12-09'
      };
    });
    APP.scores[modelId] = out;
  };

  APP.score = function (modelId, benchId) {
    var row = APP.scores[modelId];
    return row && row[benchId] ? row[benchId] : null;
  };

  APP.coverage = function (benchId) {
    var count = 0;
    Object.keys(APP.scores).forEach(function (modelId) {
      var cell = APP.scores[modelId][benchId];
      if (cell && typeof cell.v === 'number') count += 1;
    });
    return count;
  };

  APP.modelCoverage = function (modelId) {
    var row = APP.scores[modelId] || {};
    var count = 0;
    Object.keys(row).forEach(function (benchId) {
      if (typeof row[benchId].v === 'number') count += 1;
    });
    return count;
  };

  // ---- Модели подписки Go ----
  APP.regScores('kimi-k3', {
    vals: 53.0, ba: 64.8, swe: 93.4, lcb: [89.7, 'estimated'], ds: 67.3,
    tb: 23.0, fc: 18.9, gpqa: 93.1, aime: 95.3, lb: 90.7
  }, 'agg');

  APP.regScores('gemini-4-argon', {
    aa: 50.4, vals: 69.2, aci: 83.7, ba: 79.4, lcb: [100, 'estimated'], ds: 77.9,
    tb: 55.5, tb0: 57.4, gpqa: 94.8, aime: 97.3, lb: 95.1,
    mcp: 89.6
  }, 'agg');

  APP.regScores('qwen3-8-max', {
    aa: 33.6, vals: 59.0, ba: 67.3, swe: 85.6, swep: 67.7, lcb: [95.8, 'estimated'],
    ds: 56.6, gpqa: 92.3, aime: 96.8
  }, 'agg');

  APP.regScores('grok-4-7', {
    aa: 34.3, vals: 58.6, lcb: [97.9, 'estimated'], ds: 71.0,
    tb: 38.8, tb0: 38.0, gpqa: 92.7, aime: 98.7
  }, 'agg');

  APP.regScores('glm-5-4', {
    aci: 76.3, tb: 44.2, lb: 85.2
  }, 'agg');

  APP.regScores('qwen4-max', {
    vals: 63.2, aci: 76.9, ba: 74.7, ds: 75.7, tb: 45.2, tb0: 48.5, lb: 92.2
  }, 'agg');

  APP.regScores('kimi-k3-1-pro', {
    aa: 46.0, vals: 62.5, aci: 79.9, ba: 74.7, swe: 86.8, lcb: [100, 'estimated'],
    ds: 75.5, tb: 59.7, tb0: 65.7, fc: 19.9, gpqa: 94.2, aime: 96.7, lb: 91.1,
    osworld: 79.6
  }, 'agg');

  APP.regScores('minimax-m4', {
    aci: 80.2, ba: 72.6, tb0: 57.1, fc: 33.0
  }, 'agg');

  APP.regScores('deepseek-v4-pro', {
    aa: 23.1, vals: 53.0, ba: 57.5, swe: 96.4, swep: 55.4, lcb: 93.5,
    ds: 62.7, gpqa: 91.7, aime: 95.8
  }, 'vals');

  APP.regScores('step-5', {
    aa: 40.0, ba: 76.5, ds: 74.8, tb: 44.4, tb0: 41.9, fc: 25.1
  }, 'aa');

  APP.regScores('gpt-5-6-luna', {
    ba: 62.2, swe: 93.0
  }, 'vals');

  APP.regScores('glm-5-3', {
    aa: 31.7, vals: 59.7, ba: 63.0, swe: 95.4, lcb: [94.4, 'estimated'], ds: 66.9,
    tb: 41.2, tb0: 41.8, fc: 20.1, gpqa: 90.9, aime: 99.3, lb: 85.8
  }, 'vals');

  APP.regScores('hy4', {
    aa: 35.0, vals: 59.4, ba: 71.5, swep: 65.7, lcb: [94.6, 'estimated'], ds: 74.9,
    tb: 37.9, tb0: 44.4, fc: 31.0, gpqa: 92.3
  }, 'agg');

  APP.regScores('minimax-m3', {
    aa: 18.7, ba: 51.6, gpqa: 90.9, aime: 94.6, lb: 74.5
  }, 'agg');

  APP.regScores('mimo-v2-6-pro', {
    aa: 29.9, vals: 57.8, ba: 66.9, lcb: [100, 'estimated'], tb0: 34.9, lb: 79.6
  }, 'agg');

  APP.regScores('claude-haiku-5-5', {
    aa: 36.2, vals: 58.7, ba: 66.8, lcb: [95.5, 'estimated'], tb: 40.0, tb0: 39.2,
    gpqa: 88.6, aime: 93.3, lb: 82.4
  }, 'agg');

  APP.regScores('minimax-m3-1-flash', {
    aa: 28.9, vals: 53.8, ba: 77.8, lcb: [95.3, 'estimated'], ds: 73.7, tb0: 38.1,
    gpqa: 90.4, aime: 95.0, lb: 82.9
  }, 'agg');

  APP.regScores('gpt-6-luna', {
    aa: 27.8, vals: 52.3, ba: 62.5, lcb: [95.1, 'estimated'], fc: 22.7
  }, 'agg');

  APP.regScores('qwen3-7-plus', {
    ba: 52.2, swep: 57.6
  }, 'agg');

  APP.regScores('qwen3-8-flash', {
    swe: 77.2, swep: 62.5, lcb: [91.9, 'estimated'], ds: 58.7, gpqa: 91.7
  }, 'vendor');

  APP.regScores('glm-5-3-flash', {
    vals: 50.9, aci: 58.4, ba: 61.3, swe: 92.0, lcb: [94.0, 'estimated'], ds: 63.4,
    tb: 37.0, fc: 14.9, gpqa: 90.1, aime: 94.7, lb: 77.6
  }, 'vals');

  APP.regScores('longcat-2-5', {
    lcb: [95.1, 'estimated'], ds: 64.6, tb0: 38.5
  }, 'agg');

  APP.regScores('mimo-v2-6-flash', {
    aa: 26.7, vals: 54.8, aci: 59.3, ba: 66.7, tb0: 28.8
  }, 'agg');

  APP.regScores('deepseek-v4-1-flash', {
    aa: 32.5, vals: 61.3, aci: 74.7, ba: 78.7, lcb: [96.9, 'estimated'], ds: 77.0,
    tb: 38.5, tb0: 42.3, fc: 20.2, gpqa: 93.2, aime: 94.7, lb: 89.1
  }, 'agg');

  APP.regScores('muse-spark-1-2', {
    ba: 58.1, swe: 86.6
  }, 'vals');

  APP.regScores('muse-spark-1-3', {
    aa: 36.4, tb: 14.85, lb: 89.7
  }, 'agg');

  APP.regScores('hy4-flash', {
    ds: 64.6,
    tb0: 19.2
  }, 'agg');

  APP.regScores('beam-contributor', {
    lb: 80.2
  }, 'livebench');

  APP.regScores('muse-ember-1-1-free', {
    tb0: 40.9, lb: 90.6
  }, 'agg');

  APP.regScores('iceman-contributor-free', {}, 'agg');
  APP.regScores('subq-savant-1-4-free', {}, 'agg');
})(window.APP = window.APP || {});
