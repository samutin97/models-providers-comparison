(function (APP) {
  'use strict';

  // Цены OpenCode — из таблицы баланса (console/go#pricing).
  // Прямые цены вендоров и OpenRouter добавляются файлами вендоров.
  var DATE = '2026-12-10';
  var SRC = 'opencode.ai/console/go';

  var OPENCODE = {
    'kimi-k3': [3, 15],
    'gemini-4-argon': [4, 20],
    'qwen3-8-max': [2, 6],
    'grok-4-7': [2, 6],
    'glm-5-4': [1.4, 4.4],
    'qwen4-max': [1.5, 4.5],
    'kimi-k3-1-pro': [2, 10],
    'minimax-m4': [0.8, 3.1],
    'deepseek-v4-pro': [0.66, 1.98],
    'step-5': [1, 2.7],
    'gpt-5-6-luna': [0.2, 1.2],
    'glm-5-3': [1.4, 4.4],
    hy4: [0.834, 2.501],
    'minimax-m3': [0.3, 1.2],
    'mimo-v2-6-pro': [0.435, 0.87],
    'claude-haiku-5-5': [0.1, 0.5],
    'minimax-m3-1-flash': [0.15, 0.6],
    'gpt-6-luna': [0.1, 0.5],
    'qwen3-7-plus': [0.4, 1.6],
    'qwen3-8-flash': [0.15, 0.47],
    'glm-5-3-flash': [0.15, 0.5],
    'longcat-2-5': [0.3, 1.2],
    'mimo-v2-6-flash': [0.14, 0.28],
    'deepseek-v4-1-flash': [0.15, 0.6],
    'muse-spark-1-2': [0.1, 0.2],
    'muse-spark-1-3': [0.1, 0.2],
    'hy4-flash': [0.07, 0.281]
  };

  // Пиковые цены: будни 01:00–04:00 и 06:00–10:00 UTC.
  var PEAK = {
    'deepseek-v4-pro': [1.32, 3.96],
    'deepseek-v4-1-flash': [0.3, 1.2]
  };

  var FREE = ['beam-contributor', 'iceman-contributor-free', 'muse-ember-1-1-free', 'subq-savant-1-4-free'];

  APP.prices = [];

  Object.keys(OPENCODE).forEach(function (modelId) {
    var pair = OPENCODE[modelId];
    var peak = PEAK[modelId] || null;
    APP.prices.push({
      modelId: modelId,
      provider: 'opencode-go',
      in: pair[0],
      out: pair[1],
      peakIn: peak ? peak[0] : null,
      peakOut: peak ? peak[1] : null,
      note: peak ? 'пиковые часы: ×2' : '',
      src: SRC,
      date: DATE
    });
  });

  FREE.forEach(function (modelId) {
    APP.prices.push({
      modelId: modelId,
      provider: 'opencode-go',
      in: 0,
      out: 0,
      peakIn: null,
      peakOut: null,
      note: 'бесплатно',
      src: SRC,
      date: DATE
    });
  });

  APP.priceIndex = Object.create(null);
  APP.prices.forEach(function (row) {
    if (!APP.priceIndex[row.modelId]) APP.priceIndex[row.modelId] = Object.create(null);
    APP.priceIndex[row.modelId][row.provider] = row;
  });

  // Базовая цена модели — то, что списывается с баланса OpenCode.
  APP.models.forEach(function (model) {
    var base = APP.priceIndex[model.id] && APP.priceIndex[model.id]['opencode-go'];
    model.priceIn = base ? base.in : null;
    model.priceOut = base ? base.out : null;
    model.peakIn = base ? base.peakIn : null;
    model.peakOut = base ? base.peakOut : null;
  });

  APP.recomputeModels();

  APP.priceRows = function (modelId) {
    return APP.prices.filter(function (row) {
      return row.modelId === modelId;
    });
  };
})(window.APP = window.APP || {});
