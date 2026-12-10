(function (APP) {
  'use strict';

  // Порядок массива = порядок исходной таблицы (по возрастанию est. requests/5ч).
  APP.models = [
    {
      id: 'kimi-k3', name: 'Kimi K3', vendor: 'moonshot',
      ctx: { in: 1000000, out: 1000000 }, released: '2026-07',
      limits: { go: 15, plus: 60, reqGo: 98, reqPlus: 392 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Предыдущее поколение; только ради 1M выхода', scores: { routine: 4, simple: 7, medium: 8, hard: 6, arch: 6, long: 5 } }
    },
    {
      id: 'gemini-4-argon', name: 'Gemini 4 Argon', vendor: 'google',
      ctx: { in: 1000000, out: 65536 }, released: '2026-09',
      limits: { go: 15, plus: 60, reqGo: 142, reqPlus: 566 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '55d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Архитектура, сложные разборы, редкие дорогие задачи', scores: { routine: 4, simple: 9, medium: 9, hard: 8, arch: 10, long: 8 } }
    },
    {
      id: 'qwen3-8-max', name: 'Qwen3.8 Max', vendor: 'alibaba',
      ctx: { in: 1000000, out: 131072 }, released: '2026-09',
      limits: { go: 15, plus: 60, reqGo: 162, reqPlus: 647 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Средний код, миграции, большой контекст', scores: { routine: 5, simple: 8, medium: 8, hard: 7, arch: 8, long: 6 } }
    },
    {
      id: 'grok-4-7', name: 'Grok 4.7', vendor: 'xai',
      ctx: { in: 500000, out: 500000 }, released: '2026-09',
      limits: { go: 15, plus: 60, reqGo: 169, reqPlus: 676 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '30d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Большой выход: генерация файлов, разбор логов', scores: { routine: 5, simple: 8, medium: 8, hard: 7, arch: 7, long: 7 } }
    },
    {
      id: 'glm-5-4', name: 'GLM-5.4', vendor: 'zai',
      ctx: { in: 1000000, out: 131072 }, released: '2026-12',
      limits: { go: 15, plus: 60, reqGo: 198, reqPlus: 792 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: true, isFree: false },
      profile: { use: 'Свежая agentic-модель: терминал, автономные прогоны', scores: { routine: 6, simple: 8, medium: 8, hard: 8, arch: 7, long: 8 } }
    },
    {
      id: 'qwen4-max', name: 'Qwen4 Max', vendor: 'alibaba',
      ctx: { in: 1000000, out: 262144 }, released: '2026-11',
      limits: { go: 15, plus: 60, reqGo: 463, reqPlus: 1850 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Агентные задачи, смешанные языки, длинные файлы', scores: { routine: 5, simple: 8, medium: 8, hard: 8, arch: 8, long: 8 } }
    },
    {
      id: 'kimi-k3-1-pro', name: 'Kimi K3.1 Pro', vendor: 'moonshot',
      ctx: { in: 1000000, out: 1000000 }, released: '2026-10',
      limits: { go: 60, plus: 120, reqGo: 588, reqPlus: 1180 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Длинные агентные прогоны, крупные репозитории', scores: { routine: 6, simple: 9, medium: 8, hard: 8, arch: 9, long: 10 } }
    },
    {
      id: 'minimax-m4', name: 'MiniMax M4', vendor: 'minimax',
      ctx: { in: 1000000, out: 262144 }, released: '2026-12',
      limits: { go: 15, plus: 60, reqGo: 790, reqPlus: 3160 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: true, isFree: false },
      profile: { use: 'Длинный код, многофайловые изменения', scores: { routine: 6, simple: 8, medium: 8, hard: 7, arch: 7, long: 7 } }
    },
    {
      id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro', vendor: 'deepseek',
      ctx: { in: 1000000, out: 393216 }, released: '2026-08',
      limits: { go: 15, plus: 60, reqGo: 1040, reqPlus: 4180 },
      policies: { vendorPolicy: null, providerPolicy: 'global', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Патчи под тесты, багфиксинг по тикету', scores: { routine: 6, simple: 8, medium: 9, hard: 7, arch: 6, long: 6 } }
    },
    {
      id: 'step-5', name: 'Step 5', vendor: 'stepfun',
      ctx: { in: 1000000, out: 65536 }, released: '2026-11',
      limits: { go: 60, plus: 180, reqGo: 1700, reqPlus: 5110 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: true, isNew: true, isFree: false },
      profile: { use: 'Кодинг и ревью при большом лимите', scores: { routine: 7, simple: 8, medium: 8, hard: 7, arch: 7, long: 7 } }
    },
    {
      id: 'gpt-5-6-luna', name: 'GPT-5.6 Luna', vendor: 'openai',
      ctx: { in: 1100000, out: 131072 }, released: '2026-06',
      limits: { go: 15, plus: 60, reqGo: 2050, reqPlus: 8200 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '30d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Точечные исправления, SWE по описанию', scores: { routine: 8, simple: 8, medium: 8, hard: 7, arch: 6, long: 6 } }
    },
    {
      id: 'glm-5-3', name: 'GLM-5.3', vendor: 'zai',
      ctx: { in: 1000000, out: 131072 }, released: '2026-08',
      limits: { go: 200, plus: 400, reqGo: 2640, reqPlus: 5280 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Основная модель на день: код, ревью, миграции', scores: { routine: 9, simple: 9, medium: 9, hard: 8, arch: 8, long: 8 } }
    },
    {
      id: 'hy4', name: 'Hy4', vendor: 'tencent',
      ctx: { in: 1000000, out: 65536 }, released: '2026-11',
      limits: { go: 60, plus: 240, reqGo: 2710, reqPlus: 10800 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Агентные прогоны средней длины', scores: { routine: 7, simple: 8, medium: 8, hard: 7, arch: 7, long: 7 } }
    },
    {
      id: 'minimax-m3', name: 'MiniMax-M3', vendor: 'minimax',
      ctx: { in: 1000000, out: 524288 }, released: '2026-06',
      limits: { go: 60, plus: 180, reqGo: 3210, reqPlus: 9620 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Только под дешёвый очень длинный выход', scores: { routine: 7, simple: 6, medium: 6, hard: 5, arch: 5, long: 6 } }
    },
    {
      id: 'mimo-v2-6-pro', name: 'MiMo-V2.6-Pro', vendor: 'xiaomi',
      ctx: { in: 1000000, out: 131072 }, released: '2026-09',
      limits: { go: 15, plus: 60, reqGo: 3260, reqPlus: 13000 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Алгоритмика, олимпиадные задачи', scores: { routine: 7, simple: 9, medium: 8, hard: 7, arch: 6, long: 6 } }
    },
    {
      id: 'claude-haiku-5-5', name: 'Claude Haiku 5.5', vendor: 'anthropic',
      ctx: { in: 1000000, out: 131072 }, released: '2026-10',
      limits: { go: 15, plus: 60, reqGo: 3850, reqPlus: 15400 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '30d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Аккуратные правки, конвенции, ревью', scores: { routine: 8, simple: 9, medium: 8, hard: 8, arch: 7, long: 7 } }
    },
    {
      id: 'minimax-m3-1-flash', name: 'MiniMax M3.1 Flash', vendor: 'minimax',
      ctx: { in: 1000000, out: 524288 }, released: '2026-09',
      limits: { go: 20, plus: 80, reqGo: 3880, reqPlus: 15500 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Очень длинный выход, большие файлы', scores: { routine: 8, simple: 9, medium: 8, hard: 7, arch: 6, long: 6 } }
    },
    {
      id: 'gpt-6-luna', name: 'GPT-6 Luna', vendor: 'openai',
      ctx: { in: 1050000, out: 131072 }, released: '2026-09',
      limits: { go: 15, plus: 60, reqGo: 4230, reqPlus: 16900 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '30d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Дешёвая рутина, mergeable-правки', scores: { routine: 8, simple: 8, medium: 8, hard: 7, arch: 6, long: 7 } }
    },
    {
      id: 'qwen3-7-plus', name: 'Qwen3.7 Plus', vendor: 'alibaba',
      ctx: { in: 1000000, out: 131072 }, released: '2026-05',
      limits: { go: 60, plus: 180, reqGo: 4310, reqPlus: 12900 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Бюджетный Qwen на больший лимит', scores: { routine: 7, simple: 7, medium: 7, hard: 6, arch: 6, long: 7 } }
    },
    {
      id: 'qwen3-8-flash', name: 'Qwen3.8 Flash', vendor: 'alibaba',
      ctx: { in: 1000000, out: 131072 }, released: '2026-08',
      limits: { go: 30, plus: 90, reqGo: 5400, reqPlus: 16200 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Массовые мелкие правки, скрипты', scores: { routine: 8, simple: 8, medium: 7, hard: 6, arch: 5, long: 6 } }
    },
    {
      id: 'glm-5-3-flash', name: 'GLM-5.3-Flash', vendor: 'zai',
      ctx: { in: 1000000, out: 131072 }, released: '2026-08',
      limits: { go: 60, plus: 180, reqGo: 6320, reqPlus: 18900 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Дешёвый объём: boilerplate, массовые правки', scores: { routine: 9, simple: 9, medium: 8, hard: 7, arch: 6, long: 7 } }
    },
    {
      id: 'longcat-2-5', name: 'LongCat-2.5', vendor: 'meituan',
      ctx: { in: 1000000, out: 262144 }, released: '2026-11',
      limits: { go: 60, plus: 240, reqGo: 11400, reqPlus: 45700 },
      policies: { vendorPolicy: null, providerPolicy: 'global', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Дешёвый объём, тесты, документация', scores: { routine: 8, simple: 8, medium: 7, hard: 6, arch: 5, long: 6 } }
    },
    {
      id: 'mimo-v2-6-flash', name: 'MiMo-V2.6-Flash', vendor: 'xiaomi',
      ctx: { in: 1000000, out: 131072 }, released: '2026-09',
      limits: { go: 60, plus: 120, reqGo: 30100, reqPlus: 60200 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Самый дешёвый объём после Hy4 flash', scores: { routine: 9, simple: 8, medium: 7, hard: 6, arch: 5, long: 6 } }
    },
    {
      id: 'deepseek-v4-1-flash', name: 'DeepSeek V4.1 Flash 1017', vendor: 'deepseek',
      ctx: { in: 1000000, out: 393216 }, released: '2026-10',
      limits: { go: 100, plus: 200, reqGo: 43300, reqPlus: 86700 },
      policies: { vendorPolicy: null, providerPolicy: 'global', training: false, retention: '0d', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Универсальный «рабочий конь»: рефакторинг, тесты, CI', scores: { routine: 10, simple: 9, medium: 8, hard: 8, arch: 8, long: 8 } }
    },
    {
      id: 'muse-spark-1-2', name: 'Muse Spark 1.2 Contributor', vendor: 'meta',
      ctx: { in: 1000000, out: 131072 }, released: '2026-06',
      limits: { go: 60, plus: 120, reqGo: 45300, reqPlus: 90600 },
      policies: { vendorPolicy: 'meta-geo', providerPolicy: 'training', training: true, retention: 'nzdr', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Дёшево, но данные идут в обучение', scores: { routine: 7, simple: 7, medium: 7, hard: 6, arch: 5, long: 6 } }
    },
    {
      id: 'muse-spark-1-3', name: 'Muse Spark 1.3 Contributor', vendor: 'meta',
      ctx: { in: 1000000, out: 943718 }, released: '2026-08',
      limits: { go: 60, plus: 120, reqGo: 45300, reqPlus: 90600 },
      policies: { vendorPolicy: 'meta-geo', providerPolicy: 'training', training: true, retention: 'nzdr', limitedTime: false, isNew: false, isFree: false },
      profile: { use: 'Огромный выход + низкая цена, без ZDR', scores: { routine: 7, simple: 7, medium: 7, hard: 6, arch: 6, long: 6 } }
    },
    {
      id: 'hy4-flash', name: 'Hy4 flash', vendor: 'tencent',
      ctx: { in: 1000000, out: 65536 }, released: '2026-12',
      limits: { go: 100, plus: 200, reqGo: 60700, reqPlus: 121000 },
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: '0d', limitedTime: false, isNew: true, isFree: false },
      profile: { use: 'Максимально дешёвый объём: линтеры, тесты', scores: { routine: 10, simple: 8, medium: 7, hard: 6, arch: 5, long: 6 } }
    },
    {
      id: 'beam-contributor', name: 'Beam Contributor', vendor: 'reflection',
      ctx: { in: 1000000, out: 131072 }, released: '2026-11',
      limits: null,
      policies: { vendorPolicy: 'reflection-ua', providerPolicy: 'training', training: true, retention: '30d', limitedTime: true, isNew: true, isFree: true },
      profile: { use: 'Бесплатно в обмен на обучение; недоступна в РФ', scores: { routine: null, simple: null, medium: null, hard: null, arch: null, long: null } }
    },
    {
      id: 'iceman-contributor-free', name: 'Iceman Contributor Free', vendor: 'stealth',
      ctx: { in: 262144, out: 131072 }, released: '2026-11',
      limits: null,
      policies: { vendorPolicy: null, providerPolicy: 'none', training: true, retention: 'nzdr', limitedTime: true, isNew: false, isFree: true },
      profile: { use: 'Бесплатный stealth-эксперимент', scores: { routine: null, simple: null, medium: null, hard: null, arch: null, long: null } }
    },
    {
      id: 'muse-ember-1-1-free', name: 'Muse Ember 1.1 Free', vendor: 'meta',
      ctx: { in: 1000000, out: 276480 }, released: '2026-12',
      limits: null,
      policies: { vendorPolicy: 'meta-geo', providerPolicy: 'none', training: false, retention: '30d', limitedTime: true, isNew: true, isFree: true },
      profile: { use: 'Бесплатно, Meta, ограничения по регионам', scores: { routine: null, simple: null, medium: null, hard: null, arch: null, long: null } }
    },
    {
      id: 'subq-savant-1-4-free', name: 'SubQ Savant 1.4 Free', vendor: 'subq',
      ctx: { in: 4200000, out: 4200000 }, released: '2026-12',
      limits: null,
      policies: { vendorPolicy: null, providerPolicy: 'none', training: false, retention: 'nzdr', limitedTime: true, isNew: true, isFree: true },
      profile: { use: 'Бесплатно, космический контекст 4.2M', scores: { routine: null, simple: null, medium: null, hard: null, arch: null, long: null } }
    }
  ];

  var PRICE_GO = 10;
  var PRICE_PLUS = 40;
  var PRICE_GROWTH = 4;

  // Вызывается повторно после загрузки цен: часть полей зависит от прайса.
  APP.recomputeModels = function () {
    APP.models.forEach(function (model) {
      model.vendorName = APP.vendorName(model.vendor);
      var limits = model.limits;

      if (!limits) {
        model.isFree = true;
        model.grow = null;
        model.eff = null;
        model.qgrow = null;
        model.tokGo = null;
        model.tokPlus = null;
        model.levGo = null;
        model.levPlus = null;
        return;
      }

      model.isFree = false;
      model.grow = limits.plus / limits.go;
      model.qgrow = limits.reqPlus / limits.reqGo;
      model.eff = model.grow / PRICE_GROWTH;
      model.levGo = limits.go / PRICE_GO;
      model.levPlus = limits.plus / PRICE_PLUS;

      var blended = model.priceIn === null || model.priceIn === undefined
        ? null
        : 0.8 * model.priceIn + 0.2 * model.priceOut;

      model.tokGo = blended ? limits.go / blended : null;
      model.tokPlus = blended ? limits.plus / blended : null;
    });
  };

  APP.modelById = {};
  APP.models.forEach(function (model) {
    APP.modelById[model.id] = model;
  });

  APP.recomputeModels();
})(window.APP = window.APP || {});
