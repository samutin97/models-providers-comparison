(function (APP) {
  'use strict';

  // Подписки провайдеров: цена за место/месяц в USD.
  // annual — эквивалент при годовой оплате, если провайдер его публикует.
  APP.subscriptions = [
    // OpenCode
    { id: 'oc-go', provider: 'opencode', plan: 'Go', price: 10, annual: 9,
      includes: 'Все модели подписки, один общий лимит',
      limits: '$15–$200 на модель; 5ч = 20%, неделя = 50%',
      models: '27 платных моделей', note: 'Цена токена та же, что на Plus', url: 'https://opencode.ai/docs/console/go' },
    { id: 'oc-plus', provider: 'opencode', plan: 'Go Plus', price: 40, annual: 36,
      includes: 'Те же модели, лимит выше',
      limits: '$60–$400 на модель; рост ×2, ×3 или ×4',
      models: '27 платных моделей', note: 'На 7 моделях даёт только ×2', url: 'https://opencode.ai/docs/console/go' },
    { id: 'oc-teams', provider: 'opencode', plan: 'Go Teams', price: 20, annual: null,
      includes: 'Свой лимит каждому участнику',
      limits: '+$5 к Go на каждой модели',
      models: '27 платных моделей', note: 'Место, минимум два', url: 'https://opencode.ai/docs/console/go' },

    // Anthropic
    { id: 'an-free', provider: 'anthropic', plan: 'Free', price: 0, annual: null,
      includes: 'Чат без Claude Code', limits: 'Лимиты не публикуются',
      models: 'Haiku', note: 'Claude Code недоступен', url: 'https://claude.com/pricing' },
    { id: 'an-pro', provider: 'anthropic', plan: 'Pro', price: 20, annual: 17,
      includes: 'Claude Code включён', limits: '5-часовое окно и неделя, общий пул с чатом',
      models: 'Opus, Sonnet, Haiku', note: 'Fable только за кредиты', url: 'https://claude.com/pricing' },
    { id: 'an-max', provider: 'anthropic', plan: 'Max', price: 100, annual: null,
      includes: '5× Pro каждые 5 часов и за неделю', limits: '5-часовое окно и неделя',
      models: 'Opus, Sonnet, Haiku, Fable', note: 'Fable до 50% недели; $100 API-кредитов', url: 'https://claude.com/pricing' },
    { id: 'an-ultra', provider: 'anthropic', plan: 'Ultra', price: 200, annual: null,
      includes: '10× Pro в неделю, без 5-часового лимита', limits: 'Только недельный лимит',
      models: 'Opus, Sonnet, Haiku, Fable', note: 'Бывший Max 20x; $200 кредитов', url: 'https://claude.com/pricing' },
    { id: 'an-team', provider: 'anthropic', plan: 'Team', price: 25, annual: 20,
      includes: 'Место в команде', limits: 'На место',
      models: 'Opus, Sonnet, Haiku', note: 'Premium-место $125', url: 'https://claude.com/pricing' },

    // OpenAI
    { id: 'oa-go', provider: 'openai', plan: 'Go', price: 8, annual: null,
      includes: 'Codex с ограничениями', limits: 'Месячная квота',
      models: 'GPT-6 Luna', note: 'Самый дешёвый вход в Codex', url: 'https://chatgpt.com/pricing' },
    { id: 'oa-plus', provider: 'openai', plan: 'Plus', price: 20, annual: null,
      includes: 'Codex включён', limits: '5ч: 5–45 сообщений GPT-6 Astra, 350–3000 Luna',
      models: 'GPT-6, GPT-6.1, GPT-5.6', note: 'Недельный лимит сверху', url: 'https://chatgpt.com/pricing' },
    { id: 'oa-pro', provider: 'openai', plan: 'Pro', price: 100, annual: null,
      includes: 'Codex без 5-часового лимита', limits: 'Только недельный лимит',
      models: 'то же', note: 'Тиры $100 / $200 / $500', url: 'https://chatgpt.com/pricing' },
    { id: 'oa-pro500', provider: 'openai', plan: 'Pro Ultrafast', price: 500, annual: null,
      includes: 'Максимальный тир', limits: 'Недельный лимит',
      models: 'то же', note: 'Ultrafast-режим', url: 'https://chatgpt.com/pricing' },
    { id: 'oa-biz', provider: 'openai', plan: 'Business', price: 25, annual: 20,
      includes: 'Место; Standard как Plus', limits: 'На место',
      models: 'то же', note: 'Premium-место $125: 5× и без 5ч-лимита', url: 'https://chatgpt.com/pricing' },

    // Google
    { id: 'go-plus', provider: 'google', plan: 'AI Plus', price: 4.99, annual: null,
      includes: 'Базовые лимиты Gemini', limits: 'Недельное обновление',
      models: 'Gemini Flash', note: 'Antigravity почти не покрывает', url: 'https://gemini.google/subscriptions' },
    { id: 'go-pro', provider: 'google', plan: 'AI Pro', price: 19.99, annual: null,
      includes: 'Antigravity с повышенными лимитами', limits: '5ч до недельного потолка',
      models: 'Gemini 4 Hydrogen, Claude, GPT-OSS', note: 'Рабочие аккаунты не подходят', url: 'https://gemini.google/subscriptions' },
    { id: 'go-ultra5', provider: 'google', plan: 'AI Ultra 5x', price: 99.99, annual: null,
      includes: '5× лимита Pro', limits: '5ч до недельного потолка',
      models: '+ Gemini 4 Carbon, Argon', note: 'Единый пул Gemini по API-ценам', url: 'https://gemini.google/subscriptions' },
    { id: 'go-ultra20', provider: 'google', plan: 'AI Ultra 20x', price: 199.99, annual: null,
      includes: '20× лимита Pro', limits: '5ч до недельного потолка',
      models: 'то же', note: 'Было $249.99', url: 'https://gemini.google/subscriptions' },
    { id: 'go-ent', provider: 'google', plan: 'Enterprise', price: 30, annual: null,
      includes: 'Место через Google Cloud', limits: 'Потребление',
      models: '+ старые модели', note: 'От $30 за место', url: 'https://cloud.google.com/' },

    // GitHub Copilot
    { id: 'gh-free', provider: 'github', plan: 'Free', price: 0, annual: null,
      includes: 'Ограниченные чат и агент', limits: '2 000 автодополнений в месяц',
      models: 'базовые', note: 'Кредиты не расходуются на автодополнение', url: 'https://github.com/features/copilot/plans' },
    { id: 'gh-pro', provider: 'github', plan: 'Pro', price: 10, annual: null,
      includes: '1 500 AI-кредитов', limits: 'Кредиты по токенам',
      models: 'мультимодельный', note: '1 кредит = $0.01', url: 'https://github.com/features/copilot/plans' },
    { id: 'gh-pro-plus', provider: 'github', plan: 'Pro+', price: 39, annual: null,
      includes: '7 000 AI-кредитов', limits: 'Кредиты по токенам',
      models: 'мультимодельный', note: 'Больше моделей', url: 'https://github.com/features/copilot/plans' },
    { id: 'gh-max', provider: 'github', plan: 'Max', price: 100, annual: null,
      includes: '20 000 AI-кредитов', limits: 'Кредиты по токенам',
      models: 'мультимодельный', note: 'Новый тир 2026', url: 'https://github.com/features/copilot/plans' },
    { id: 'gh-biz', provider: 'github', plan: 'Business', price: 19, annual: null,
      includes: '1 900 кредитов на место', limits: 'Общий пул организации',
      models: 'мультимодельный', note: 'На место', url: 'https://github.com/features/copilot/plans' },
    { id: 'gh-ent', provider: 'github', plan: 'Enterprise', price: 39, annual: null,
      includes: '3 900 кредитов на место', limits: 'Общий пул',
      models: 'мультимодельный', note: 'На место', url: 'https://github.com/features/copilot/plans' },

    // Cursor
    { id: 'cu-plus', provider: 'cursor', plan: 'Plus', price: 8, annual: null,
      includes: 'Базовый агент и чат', limits: 'Кредиты',
      models: 'мультимодельный', note: 'Старый Pro $20 только для действующих', url: 'https://cursor.com/pricing' },
    { id: 'cu-premium', provider: 'cursor', plan: 'Premium', price: 30, annual: null,
      includes: 'Больше кредитов', limits: 'Кредиты',
      models: 'мультимодельный', note: '', url: 'https://cursor.com/pricing' },
    { id: 'cu-super', provider: 'cursor', plan: 'Super', price: 100, annual: null,
      includes: 'Высокий объём', limits: 'Кредиты',
      models: 'мультимодельный', note: '', url: 'https://cursor.com/pricing' },
    { id: 'cu-ultra', provider: 'cursor', plan: 'Ultra', price: 200, annual: null,
      includes: 'Максимальный объём', limits: 'Кредиты',
      models: 'мультимодельный', note: '', url: 'https://cursor.com/pricing' },

    // Z.ai
    { id: 'zai-lite', provider: 'zai', plan: 'GLM Coding Lite', price: 18, annual: 12.6,
      includes: 'GLM-5.4, 5.3, 5.3-Flash', limits: '2 000 кредитов / 5ч, 10 000 в неделю',
      models: 'только GLM', note: 'Вне пиковых часов кредиты вдвое дешевле', url: 'https://z.ai/subscribe' },
    { id: 'zai-pro', provider: 'zai', plan: 'GLM Coding Pro', price: 80, annual: 56,
      includes: '6× Lite', limits: '12 000 / 5ч, 60 000 в неделю',
      models: 'только GLM', note: '', url: 'https://z.ai/subscribe' },
    { id: 'zai-max', provider: 'zai', plan: 'GLM Coding Max', price: 168, annual: 117.6,
      includes: '14× Lite', limits: '28 000 / 5ч, 140 000 в неделю',
      models: 'только GLM', note: '', url: 'https://z.ai/subscribe' },

    // Moonshot
    { id: 'mo-plus', provider: 'moonshot', plan: 'Kimi Plus', price: 19, annual: 15,
      includes: 'Kimi Code включён', limits: '1× агентных кредитов',
      models: 'Kimi K3', note: 'Младший тир без Code — отдельно', url: 'https://kimi.com/' },
    { id: 'mo-pro', provider: 'moonshot', plan: 'Kimi Pro', price: 39, annual: 31,
      includes: '2× кредитов', limits: '2× Plus',
      models: 'Kimi K3, K3.1 Pro', note: '1M контекст с Pro', url: 'https://kimi.com/' },
    { id: 'mo-max', provider: 'moonshot', plan: 'Kimi Max', price: 99, annual: null,
      includes: '5× кредитов', limits: '5× Plus',
      models: 'Kimi K3.1 Pro Highspeed', note: '', url: 'https://kimi.com/' },
    { id: 'mo-ultra', provider: 'moonshot', plan: 'Kimi Ultra', price: 199, annual: null,
      includes: '10× кредитов', limits: '10× Plus',
      models: 'то же', note: '', url: 'https://kimi.com/' },

    // Alibaba
    { id: 'ali-token-lite', provider: 'alibaba', plan: 'Token Plan Lite', price: 6, annual: null,
      includes: 'Мультимодельный доступ', limits: 'Месячные кредиты',
      models: 'Qwen, Kimi, GLM, MiniMax', note: 'Самый дешёвый вход', url: 'https://www.alibabacloud.com/' },
    { id: 'ali-coding-lite', provider: 'alibaba', plan: 'Coding Lite', price: 10, annual: null,
      includes: 'Кодинг-план', limits: '1 200 запросов / 5ч',
      models: 'Qwen, Kimi, GLM', note: 'Закрыт для новых с марта 2026', url: 'https://www.alibabacloud.com/' },
    { id: 'ali-coding-pro', provider: 'alibaba', plan: 'Coding Pro', price: 50, annual: null,
      includes: '6 000 запросов / 5ч', limits: '45 000 в неделю, 90 000 в месяц',
      models: 'Qwen, Kimi, GLM, MiniMax', note: 'Места пополняются ежедневно', url: 'https://www.alibabacloud.com/' },

    // MiniMax
    { id: 'mm-go', provider: 'minimax', plan: 'M Plan Go', price: 22, annual: null,
      includes: 'MiniMax M-серия', limits: '5-часовое и недельное окно',
      models: 'MiniMax', note: '', url: 'https://www.minimax.io/' },
    { id: 'mm-explore', provider: 'minimax', plan: 'M Plan Explore', price: 55, annual: null,
      includes: 'Больше кредитов', limits: '5ч и неделя',
      models: 'MiniMax', note: '', url: 'https://www.minimax.io/' },
    { id: 'mm-build', provider: 'minimax', plan: 'M Plan Build', price: 132, annual: null,
      includes: 'Максимальный тир', limits: '5ч и неделя',
      models: 'MiniMax', note: '', url: 'https://www.minimax.io/' }
  ];

  APP.subscriptionProviders = [
    { id: 'opencode', name: 'OpenCode' },
    { id: 'anthropic', name: 'Anthropic' },
    { id: 'openai', name: 'OpenAI' },
    { id: 'google', name: 'Google' },
    { id: 'github', name: 'GitHub Copilot' },
    { id: 'cursor', name: 'Cursor' },
    { id: 'zai', name: 'Z.ai' },
    { id: 'moonshot', name: 'Moonshot AI' },
    { id: 'alibaba', name: 'Alibaba' },
    { id: 'minimax', name: 'MiniMax' }
  ];

  APP.subscriptionProviderName = {};
  APP.subscriptionProviders.forEach(function (p) {
    APP.subscriptionProviderName[p.id] = p.name;
  });

  APP.subscriptions.forEach(function (row) {
    row.providerName = APP.subscriptionProviderName[row.provider] || row.provider;
    row.name = row.plan;
    row.vendorName = row.providerName;
    row.id = row.id;
  });
})(window.APP = window.APP || {});
