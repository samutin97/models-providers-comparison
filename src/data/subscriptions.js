(function (APP) {
  'use strict';

  // Подписки провайдеров. Окна лимитов: h5 — пятичасовое, week — недельное, month — месячное.
  // modelLimits — построчные лимиты по моделям, если провайдер их публикует.
  APP.subscriptions = [
    // OpenCode
    { id: 'oc-go', provider: 'opencode', plan: 'Go', price: 10, annual: 9, tier: 'individual',
      includes: 'Все модели подписки, один общий лимит',
      windows: { h5: '20% месячного лимита', week: '50% месячного лимита', month: '$15–$200 по модели' },
      models: '27 платных моделей', modelsNote: 'построчные лимиты раскрываются ниже',
      detail: 'opencode-go', notes: 'Цена токена та же, что на Plus', url: 'https://opencode.ai/docs/console/go' },

    { id: 'oc-plus', provider: 'opencode', plan: 'Go Plus', price: 40, annual: 36, tier: 'individual',
      includes: 'Те же модели, лимит выше',
      windows: { h5: '20% месячного лимита', week: '50% месячного лимита', month: '$60–$400 по модели' },
      models: '27 платных моделей', modelsNote: 'рост ×2, ×3 или ×4',
      detail: 'opencode-plus', notes: 'На 7 моделях даёт только ×2', url: 'https://opencode.ai/docs/console/go' },

    { id: 'oc-teams', provider: 'opencode', plan: 'Go Teams', price: 20, annual: null, tier: 'team',
      includes: 'Свой лимит каждому участнику',
      windows: { h5: '20% на участника', week: '50% на участника', month: '+$5 к Go на каждой модели' },
      models: '27 платных моделей', modelsNote: '',
      detail: 'opencode-teams', notes: 'Место, минимум два; сервисные аккаунты не покрываются', url: 'https://opencode.ai/docs/console/go' },

    // Anthropic
    { id: 'an-free', provider: 'anthropic', plan: 'Free', price: 0, annual: null, tier: 'individual',
      includes: 'Чат без Claude Code',
      windows: { h5: '—', week: '—', month: '—' },
      models: 'Haiku', modelsNote: 'Lимиты не публикуются', detail: null,
      notes: 'Claude Code недоступен', url: 'https://claude.com/pricing' },

    { id: 'an-pro', provider: 'anthropic', plan: 'Pro', price: 20, annual: 17, tier: 'individual',
      includes: 'Claude Code включён',
      windows: { h5: '5-часовое окно', week: 'недельный лимит', month: '—' },
      models: 'Opus, Sonnet, Haiku', modelsNote: 'Fable только за кредиты',
      detail: 'text', detailText: 'Anthropic не публикует ни сообщений, ни токенов: лимит задан кратностью. Pro получает минимум 5× от бесплатного плана за сессию, пул общий с чатом.',
      notes: 'Общий пул с чатом', url: 'https://claude.com/pricing' },

    { id: 'an-max', provider: 'anthropic', plan: 'Max', price: 100, annual: null, tier: 'individual',
      includes: '5× Pro каждые 5 часов и за неделю',
      windows: { h5: '5× Pro', week: '5× Pro', month: '—' },
      models: 'Opus, Sonnet, Haiku, Fable', modelsNote: 'Fable до 50% недельного лимита',
      detail: 'text', detailText: 'Бывший Max 5x. Месячной оплаты только один вариант, годовогой нет. Включено $100 API-кредитов, которые нельзя тратить в Claude Code.',
      notes: '$100 API-кредитов', url: 'https://claude.com/pricing' },

    { id: 'an-ultra', provider: 'anthropic', plan: 'Ultra', price: 200, annual: null, tier: 'individual',
      includes: '10× Pro в неделю, без 5-часового лимита',
      windows: { h5: 'нет у подтверждённых', week: '10× Pro', month: '—' },
      models: 'Opus, Sonnet, Haiku, Fable', modelsNote: 'Fable до 50% недельного лимита',
      detail: 'text', detailText: 'Переименован из Max 20x в конце октября 2026 без изменения цены. Пятичасового лимита нет только у подтверждённых аккаунтов, у остальных действует временный.',
      notes: 'Бывший Max 20x', url: 'https://claude.com/pricing' },

    { id: 'an-team', provider: 'anthropic', plan: 'Team', price: 25, annual: 20, tier: 'team',
      includes: 'Место в команде',
      windows: { h5: 'на место', week: 'на место', month: '—' },
      models: 'Opus, Sonnet, Haiku', modelsNote: 'Premium-место $125',
      detail: 'text', detailText: 'Standard-место даёт уровень Pro, Premium ($125) — расширенный. Лимиты считаются на каждое место.',
      notes: 'Premium-место $125', url: 'https://claude.com/pricing' },

    // OpenAI
    { id: 'oa-go', provider: 'openai', plan: 'Go', price: 8, annual: null, tier: 'individual',
      includes: 'Codex с ограничениями',
      windows: { h5: '—', week: '—', month: 'месячная квота' },
      models: 'GPT-6 Luna', modelsNote: 'в десктоп-приложении',
      detail: 'text', detailText: 'Самый дешёвый вход в Codex. Точные лимиты OpenAI не публикует — только месячную квоту.',
      notes: 'Самый дешёвый вход в Codex', url: 'https://chatgpt.com/pricing' },

    { id: 'oa-plus', provider: 'openai', plan: 'Plus', price: 20, annual: null, tier: 'individual',
      includes: 'Codex включён',
      windows: { h5: 'по модели, см. ниже', week: 'недельный лимит', month: '—' },
      models: 'GPT-6, GPT-6.1, GPT-5.6', modelsNote: 'оценки сообщений за 5 часов',
      detail: 'models',
      modelLimits: [
        { model: 'GPT-6 Astra', h5: '5–45 сообщений', week: 'недельный лимит', month: '—' },
        { model: 'GPT-6.1 Sol', h5: '15–160 сообщений', week: 'недельный лимит', month: '—' },
        { model: 'GPT-6 Sol', h5: '15–150 сообщений', week: 'недельный лимит', month: '—' },
        { model: 'GPT-6 Luna', h5: '350–3000 сообщений', week: 'недельный лимит', month: '—' }
      ],
      notes: 'Оценки OpenAI, зависят от размера задачи', url: 'https://chatgpt.com/pricing' },

    { id: 'oa-pro', provider: 'openai', plan: 'Pro', price: 100, annual: null, tier: 'individual',
      includes: 'Codex без 5-часового лимита',
      windows: { h5: 'нет (снят)', week: 'недельный лимит', month: '—' },
      models: 'то же, что на Plus', modelsNote: 'плюс GPT-5.3-Codex-Spark',
      detail: 'text', detailText: 'Пятичасовое окно отключено для Pro с июля 2026. Недельный лимит остаётся. Тиры $100 / $200 / $500 различаются объёмом.',
      notes: 'Тиры $100 / $200 / $500', url: 'https://chatgpt.com/pricing' },

    { id: 'oa-pro500', provider: 'openai', plan: 'Pro Ultrafast', price: 500, annual: null, tier: 'individual',
      includes: 'Максимальный тир',
      windows: { h5: 'нет', week: 'недельный лимит', month: '—' },
      models: 'то же', modelsNote: 'режим Ultrafast',
      detail: 'text', detailText: 'Верхний тир Pro. Отличается объёмом и режимом Ultrafast: расход лимита примерно в 8 раз быстрее обычного.',
      notes: 'Режим Ultrafast', url: 'https://chatgpt.com/pricing' },

    { id: 'oa-biz', provider: 'openai', plan: 'Business', price: 25, annual: 20, tier: 'team',
      includes: 'Место; Standard как Plus',
      windows: { h5: 'как Plus (Standard)', week: 'недельный', month: '—' },
      models: 'то же', modelsNote: 'Premium-место: 5× и без 5ч',
      detail: 'text', detailText: 'Standard-место повторяет лимиты Plus. Premium-место ($125) даёт 5× и снимает пятичасовое окно.',
      notes: 'Premium-место $125', url: 'https://chatgpt.com/pricing' },

    // Google
    { id: 'go-plus', provider: 'google', plan: 'AI Plus', price: 4.99, annual: null, tier: 'individual',
      includes: 'Базовые лимиты Gemini',
      windows: { h5: '—', week: 'недельное обновление', month: '—' },
      models: 'Gemini Flash', modelsNote: 'Antigravity почти не покрывает',
      detail: 'text', detailText: 'Самый дешёвый тариф Google. Для Antigravity даёт минимальные квоты; на практике годится только для чата.',
      notes: 'Antigravity почти не покрывает', url: 'https://gemini.google/subscriptions' },

    { id: 'go-pro', provider: 'google', plan: 'AI Pro', price: 19.99, annual: null, tier: 'individual',
      includes: 'Antigravity с повышенными лимитами',
      windows: { h5: 'каждые 5 часов', week: 'до недельного потолка', month: '—' },
      models: 'Gemini 4 Hydrogen, Claude, GPT-OSS', modelsNote: 'два отдельных пула',
      detail: 'text', detailText: 'Модели Gemini расходуют единый пул по API-ценам; сторонние модели (Claude, GPT) идут отдельным фиксированным лимитом. Рабочие аккаунты Google Workspace не подходят — нужен личный.',
      notes: 'Рабочие аккаунты не подходят', url: 'https://gemini.google/subscriptions' },

    { id: 'go-ultra5', provider: 'google', plan: 'AI Ultra 5x', price: 99.99, annual: null, tier: 'individual',
      includes: '5× лимита Pro',
      windows: { h5: 'каждые 5 часов', week: '5× Pro', month: '—' },
      models: '+ Gemini 4 Carbon, Argon', modelsNote: '',
      detail: 'text', detailText: 'Ultra открывает старшие модели Gemini и поднимает лимит в пять раз относительно Pro. Топ-ап кредиты — $0.01 за штуку.',
      notes: 'Единый пул Gemini по API-ценам', url: 'https://gemini.google/subscriptions' },

    { id: 'go-ultra20', provider: 'google', plan: 'AI Ultra 20x', price: 199.99, annual: null, tier: 'individual',
      includes: '20× лимита Pro',
      windows: { h5: 'каждые 5 часов', week: '20× Pro', month: '—' },
      models: 'то же', modelsNote: '',
      detail: 'text', detailText: 'Было $249.99 до 19 мая 2026. Максимальный индивидуальный тариф Google.',
      notes: 'Было $249.99', url: 'https://gemini.google/subscriptions' },

    { id: 'go-ent', provider: 'google', plan: 'Enterprise', price: 30, annual: null, tier: 'team',
      includes: 'Место через Google Cloud',
      windows: { h5: '—', week: '—', month: 'потребление' },
      models: '+ старые модели', modelsNote: '',
      detail: 'text', detailText: 'Покупается через Gemini Enterprise на Google Cloud. От $30 за место, дальше — потребление по кредитам.',
      notes: 'От $30 за место', url: 'https://cloud.google.com/' },

    // GitHub Copilot
    { id: 'gh-free', provider: 'github', plan: 'Free', price: 0, annual: null, tier: 'individual',
      includes: 'Ограниченные чат и агент',
      windows: { h5: '—', week: '—', month: '2 000 автодополнений' },
      models: 'базовые', modelsNote: '',
      detail: 'text', detailText: 'Автодополнения не расходуют кредиты. Платные модели на Free недоступны.',
      notes: '2 000 автодополнений в месяц', url: 'https://github.com/features/copilot/plans' },

    { id: 'gh-pro', provider: 'github', plan: 'Pro', price: 10, annual: null, tier: 'individual',
      includes: '1 500 AI-кредитов',
      windows: { h5: '—', week: '—', month: '1 500 кредитов' },
      models: 'мультимодельный', modelsNote: '1 кредит = $0.01',
      detail: 'text', detailText: 'С 1 июня 2026 Copilot перешёл с premium requests на AI-кредиты: они списываются по API-цене модели за вход, выход и кэш. Автодополнение кредиты не тратит.',
      notes: '1 кредит = $0.01', url: 'https://github.com/features/copilot/plans' },

    { id: 'gh-pro-plus', provider: 'github', plan: 'Pro+', price: 39, annual: null, tier: 'individual',
      includes: '7 000 AI-кредитов',
      windows: { h5: '—', week: '—', month: '7 000 кредитов' },
      models: 'мультимодельный', modelsNote: '',
      detail: 'text', detailText: 'Больше моделей и в семь раз больше кредитов, чем на Pro.',
      notes: 'Больше моделей', url: 'https://github.com/features/copilot/plans' },

    { id: 'gh-max', provider: 'github', plan: 'Max', price: 100, annual: null, tier: 'individual',
      includes: '20 000 AI-кредитов',
      windows: { h5: '—', week: '—', month: '20 000 кредитов' },
      models: 'мультимодельный', modelsNote: '',
      detail: 'text', detailText: 'Новый индивидуальный тир 2026 года, введён вместе с переходом на кредиты.',
      notes: 'Новый тир 2026', url: 'https://github.com/features/copilot/plans' },

    { id: 'gh-biz', provider: 'github', plan: 'Business', price: 19, annual: null, tier: 'team',
      includes: '1 900 кредитов на место',
      windows: { h5: '—', week: '—', month: '1 900 на место' },
      models: 'мультимодельный', modelsNote: 'общий пул',
      detail: 'text', detailText: 'Кредиты каждого места складываются в общий пул организации.',
      notes: 'На место', url: 'https://github.com/features/copilot/plans' },

    { id: 'gh-ent', provider: 'github', plan: 'Enterprise', price: 39, annual: null, tier: 'team',
      includes: '3 900 кредитов на место',
      windows: { h5: '—', week: '—', month: '3 900 на место' },
      models: 'мультимодельный', modelsNote: '',
      detail: 'text', detailText: 'Вдвое больше кредитов на место, чем в Business, плюс корпоративные контроли.',
      notes: 'На место', url: 'https://github.com/features/copilot/plans' },

    // Cursor
    { id: 'cu-plus', provider: 'cursor', plan: 'Plus', price: 8, annual: null, tier: 'individual',
      includes: 'Базовый агент и чат',
      windows: { h5: '—', week: '—', month: 'кредиты' },
      models: 'мультимодельный', modelsNote: '',
      detail: 'text', detailText: 'С октября 2026 продаётся как X Subscription. Старый тариф $20 остался только у действующих подписчиков.',
      notes: 'Старый Pro $20 только для действующих', url: 'https://cursor.com/pricing' },

    { id: 'cu-premium', provider: 'cursor', plan: 'Premium', price: 30, annual: null, tier: 'individual',
      includes: 'Больше кредитов',
      windows: { h5: '—', week: '—', month: 'кредиты' },
      models: 'мультимодельный', modelsNote: '',
      detail: null, notes: '', url: 'https://cursor.com/pricing' },

    { id: 'cu-super', provider: 'cursor', plan: 'Super', price: 100, annual: null, tier: 'individual',
      includes: 'Высокий объём',
      windows: { h5: '—', week: '—', month: 'кредиты' },
      models: 'мультимодельный', modelsNote: '',
      detail: null, notes: '', url: 'https://cursor.com/pricing' },

    { id: 'cu-ultra', provider: 'cursor', plan: 'Ultra', price: 200, annual: null, tier: 'individual',
      includes: 'Максимальный объём',
      windows: { h5: '—', week: '—', month: 'кредиты' },
      models: 'мультимодельный', modelsNote: '',
      detail: null, notes: '', url: 'https://cursor.com/pricing' },

    // Z.ai
    { id: 'zai-lite', provider: 'zai', plan: 'GLM Coding Lite', price: 18, annual: 12.6, tier: 'individual',
      includes: 'GLM-5.4, 5.3, 5.3-Flash',
      windows: { h5: '2 000 кредитов', week: '10 000 кредитов', month: '—' },
      models: 'только GLM', modelsNote: '',
      detail: 'text', detailText: 'Вне пиковых часов (14:00–18:00 UTC+8) кредиты списываются вдвое медленнее. Годовая оплата даёт 30% скидки.',
      notes: 'Вне пиковых часов кредиты вдвое дешевле', url: 'https://z.ai/subscribe' },

    { id: 'zai-pro', provider: 'zai', plan: 'GLM Coding Pro', price: 80, annual: 56, tier: 'individual',
      includes: '6× Lite',
      windows: { h5: '12 000 кредитов', week: '60 000 кредитов', month: '—' },
      models: 'только GLM', modelsNote: '',
      detail: 'text', detailText: 'Шесть раз больше недельного лимита, чем у Lite, при цене в 4,4 раза выше.',
      notes: '', url: 'https://z.ai/subscribe' },

    { id: 'zai-max', provider: 'zai', plan: 'GLM Coding Max', price: 168, annual: 117.6, tier: 'individual',
      includes: '14× Lite',
      windows: { h5: '28 000 кредитов', week: '140 000 кредитов', month: '—' },
      models: 'только GLM', modelsNote: '',
      detail: 'text', detailText: 'Четырнадцать раз больше недельного лимита, чем у Lite. Промежуточное звено — команды по $88 и $188 за место.',
      notes: '', url: 'https://z.ai/subscribe' },

    // Moonshot
    { id: 'mo-plus', provider: 'moonshot', plan: 'Kimi Plus', price: 19, annual: 15, tier: 'individual',
      includes: 'Kimi Code включён',
      windows: { h5: '—', week: '—', month: '1× агентных кредитов' },
      models: 'Kimi K3', modelsNote: 'младший тариф без Code — отдельно',
      detail: 'text', detailText: 'Moonshot не продаёт отдельный кодинг-план: Kimi Code входит во все платные подписки. Абсолютные лимиты не публикуются, только кратность.',
      notes: 'Младший тир без Code', url: 'https://kimi.com/' },

    { id: 'mo-pro', provider: 'moonshot', plan: 'Kimi Pro', price: 39, annual: 31, tier: 'individual',
      includes: '2× кредитов',
      windows: { h5: '—', week: '—', month: '2× Plus' },
      models: 'Kimi K3, K3.1 Pro', modelsNote: '1M контекст с Pro',
      detail: 'text', detailText: 'С этого тарифа доступен Kimi K3.1 Pro и контекст 1M.',
      notes: '1M контекст с Pro', url: 'https://kimi.com/' },

    { id: 'mo-max', provider: 'moonshot', plan: 'Kimi Max', price: 99, annual: null, tier: 'individual',
      includes: '5× кредитов',
      windows: { h5: '—', week: '—', month: '5× Plus' },
      models: 'Kimi K3.1 Pro Highspeed', modelsNote: '',
      detail: 'text', detailText: 'Добавляет Highspeed-вариант K3.1 Pro: примерно вдвое быстрее при том же расходе кредитов.',
      notes: '', url: 'https://kimi.com/' },

    { id: 'mo-ultra', provider: 'moonshot', plan: 'Kimi Ultra', price: 199, annual: null, tier: 'individual',
      includes: '10× кредитов',
      windows: { h5: '—', week: '—', month: '10× Plus' },
      models: 'то же', modelsNote: '',
      detail: null, notes: '', url: 'https://kimi.com/' },

    // Alibaba
    { id: 'ali-token-lite', provider: 'alibaba', plan: 'Token Plan Lite', price: 6, annual: null, tier: 'individual',
      includes: 'Мультимодельный доступ',
      windows: { h5: '—', week: '—', month: 'месячные кредиты' },
      models: 'Qwen, Kimi, GLM, MiniMax', modelsNote: '',
      detail: 'text', detailText: 'Токен-план вместо кодинг-плана: месячные кредиты на любые модели каталога. Дешевле всех остальных входов.',
      notes: 'Самый дешёвый вход', url: 'https://www.alibabacloud.com/' },

    { id: 'ali-coding-lite', provider: 'alibaba', plan: 'Coding Lite', price: 10, annual: null, tier: 'individual',
      includes: 'Кодинг-план',
      windows: { h5: '1 200 запросов', week: '9 000 запросов', month: '18 000 запросов' },
      models: 'Qwen, Kimi, GLM, MiniMax', modelsNote: 'единая квота на все модели',
      detail: 'models',
      modelLimits: [
        { model: 'Qwen3.7 Plus', h5: '1 200', week: '9 000', month: '18 000' },
        { model: 'Qwen3.6 Plus', h5: '1 200', week: '9 000', month: '18 000' },
        { model: 'Kimi K2.5', h5: '1 200', week: '9 000', month: '18 000' },
        { model: 'GLM-5', h5: '1 200', week: '9 000', month: '18 000' }
      ],
      notes: 'Закрыт для новых с марта 2026', url: 'https://www.alibabacloud.com/' },

    { id: 'ali-coding-pro', provider: 'alibaba', plan: 'Coding Pro', price: 50, annual: null, tier: 'individual',
      includes: '6 000 запросов за 5 часов',
      windows: { h5: '6 000 запросов', week: '45 000 запросов', month: '90 000 запросов' },
      models: 'Qwen, Kimi, GLM, MiniMax', modelsNote: 'единая квота на все модели',
      detail: 'models',
      modelLimits: [
        { model: 'Qwen3.7 Plus', h5: '6 000', week: '45 000', month: '90 000' },
        { model: 'Qwen3.6 Plus', h5: '6 000', week: '45 000', month: '90 000' },
        { model: 'Kimi K2.5', h5: '6 000', week: '45 000', month: '90 000' },
        { model: 'GLM-5', h5: '6 000', week: '45 000', month: '90 000' },
        { model: 'MiniMax-M2.5', h5: '6 000', week: '45 000', month: '90 000' }
      ],
      notes: 'Места пополняются ежедневно', url: 'https://www.alibabacloud.com/' },

    // MiniMax
    { id: 'mm-go', provider: 'minimax', plan: 'M Plan Go', price: 22, annual: null, tier: 'individual',
      includes: 'MiniMax M-серия',
      windows: { h5: '5-часовое окно', week: 'недельное окно', month: '—' },
      models: 'MiniMax', modelsNote: '',
      detail: 'text', detailText: 'Абсолютные лимиты не публикуются: только структура окон — пятичасовое и недельное.',
      notes: '', url: 'https://www.minimax.io/' },

    { id: 'mm-explore', provider: 'minimax', plan: 'M Plan Explore', price: 55, annual: null, tier: 'individual',
      includes: 'Больше кредитов',
      windows: { h5: '5-часовое окно', week: 'недельное окно', month: '—' },
      models: 'MiniMax', modelsNote: '',
      detail: null, notes: '', url: 'https://www.minimax.io/' },

    { id: 'mm-build', provider: 'minimax', plan: 'M Plan Build', price: 132, annual: null, tier: 'individual',
      includes: 'Максимальный тир',
      windows: { h5: '5-часовое окно', week: 'недельное окно', month: '—' },
      models: 'MiniMax', modelsNote: '',
      detail: null, notes: '', url: 'https://www.minimax.io/' }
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
  APP.subscriptionProviders.forEach(function (provider) {
    APP.subscriptionProviderName[provider.id] = provider.name;
  });

  APP.subscriptions.forEach(function (row) {
    row.name = row.plan;
    row.providerName = APP.subscriptionProviderName[row.provider] || row.provider;
    row.vendorName = row.providerName;
  });

  // В чём провайдер измеряет лимит. Единицы у всех разные, поэтому это отдельное поле.
  var UNITS = {
    opencode: 'деньги → токены',
    anthropic: 'кратность Pro',
    openai: 'сообщения за 5 часов',
    google: 'токены Gemini по API-ценам',
    github: 'AI-кредиты',
    cursor: 'кредиты',
    zai: 'кредиты',
    moonshot: 'кратность тарифа',
    alibaba: 'запросы',
    minimax: 'не публикуются'
  };

  APP.subscriptions.forEach(function (row) {
    row.unit = UNITS[row.provider] || '—';
    if (row.id === 'oa-go') row.unit = 'месячная квота';
    if (row.id === 'an-free') row.unit = 'не публикуется';
    if (row.id === 'mm-go' || row.id === 'mm-explore' || row.id === 'mm-build') row.unit = 'только окна, без чисел';
  });

  APP.subscriptionById = {};
  APP.subscriptions.forEach(function (row) {
    APP.subscriptionById[row.id] = row;
  });

  // Построчные лимиты OpenCode берутся из модели: это единственный провайдер,
  // который публикует лимит на каждую модель отдельно.
  APP.opencodeModelLimits = function (mode) {
    return APP.models
      .filter(function (model) { return !model.isFree; })
      .map(function (model) {
        return {
          model: model.name,
          h5: mode === 'plus' ? model.limits.reqPlus : model.limits.reqGo,
          h5Tokens: (mode === 'plus' ? model.tokPlus : model.tokGo) * 0.2,
          week: '—',
          month: (mode === 'plus' ? '$' + model.limits.plus : '$' + model.limits.go),
          monthTokens: mode === 'plus' ? model.tokPlus : model.tokGo
        };
      })
      .sort(function (a, b) {
        return parseInt(String(b.month).replace('$', ''), 10) - parseInt(String(a.month).replace('$', ''), 10);
      });
  };

  // Диапазон токенов по плану OpenCode: от самой дорогой модели к самой дешёвой.
  APP.opencodeTokenRange = function (mode) {
    var values = APP.models
      .filter(function (model) { return !model.isFree; })
      .map(function (model) { return mode === 'plus' ? model.tokPlus : model.tokGo; })
      .filter(function (value) { return value !== null && value !== undefined; })
      .sort(function (a, b) { return a - b; });
    if (!values.length) return null;
    return { min: values[0], max: values[values.length - 1] };
  };
})(window.APP = window.APP || {});
