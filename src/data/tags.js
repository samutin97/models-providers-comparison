(function (APP) {
  'use strict';

  APP.tags = {
    global: {
      label: 'Global',
      tone: 'warn',
      family: 'access',
      tooltip: {
        title: 'Нужен регион Global',
        body: [
          'По умолчанию в Settings › Privacy › Regions разрешены только Europe & United States.',
          'Модель хостится в Китае, поэтому нужно переключить регионы на Global.'
        ],
        link: {
          href: 'https://opencode.ai/docs/console/go',
          label: 'Документация OpenCode Go'
        }
      }
    },
    training: {
      label: 'Training',
      tone: 'danger',
      family: 'access',
      tooltip: {
        title: 'Нужно разрешить обучение на данных',
        body: [
          'В Settings › Privacy нужно включить Allow paid endpoints that train on request data.',
          'Без этого модель недоступна: промпты и ответы используются для обучения.'
        ],
        link: {
          href: 'https://opencode.ai/docs/console/go',
          label: 'Документация OpenCode Go'
        }
      }
    },
    meta: {
      label: 'Meta policy',
      tone: 'warn2',
      family: 'access',
      tooltip: {
        title: 'Регионы Meta',
        body: [
          'Доступность ограничена регионами, разрешёнными Meta Geographic Use Policy.',
          'Ограничение действует со стороны вендора и не зависит от настроек OpenCode.'
        ],
        link: {
          href: 'https://ai.developer.meta.com/legal/geographic-use-policy',
          label: 'Meta Geographic Use Policy'
        }
      }
    },
    ru: {
      label: 'Не РФ',
      tone: 'danger2',
      family: 'access',
      tooltip: {
        title: 'Недоступна в ряде стран',
        body: ['Модель не предоставляется в следующих странах и регионах:'],
        list: [
          'Ангола',
          'Беларусь',
          'Камбоджа',
          'Китай, включая Гонконг и Макау',
          'Куба',
          'Демократическая Республика Конго',
          'Экваториальная Гвинея',
          'Иран',
          'Ирак',
          'Лаос',
          'Ливия',
          'Нигерия',
          'КНДР',
          'Россия',
          'Сирия',
          'Туркменистан',
          'Узбекистан',
          'Венесуэла',
          'Крым, Донецкая и Луганская области Украины'
        ]
      }
    },
    limited: {
      label: 'Limited time',
      tone: 'muted',
      family: 'lifecycle',
      tooltip: {
        title: 'Временные условия',
        body: [
          'Повышенные лимиты или бесплатный доступ заявлены как временные.',
          'Условия могут измениться без отдельного анонса.'
        ]
      }
    },
    'new': {
      label: 'New',
      tone: 'info',
      family: 'lifecycle',
      tooltip: null
    },
    free: {
      label: 'Free',
      tone: 'ok',
      family: 'lifecycle',
      tooltip: null
    }
  };

  // Значение показывается прямо в бейдже: тултип не нужен, смысл объясняет легенда.
  APP.retention = {
    '0d': { label: '0 дней', tone: 'ok' },
    '30d': { label: '30 дней', tone: 'warn' },
    '55d': { label: '55 дней', tone: 'warn2' },
    nzdr: { label: 'Not ZDR', tone: 'danger2' }
  };

  APP.tagIds = function (row) {
    var out = [];
    var policies = row.policies;
    if (!policies) return out;

    if (policies.providerPolicy === 'global') out.push('global');
    if (policies.providerPolicy === 'training') out.push('training');
    if (policies.vendorPolicy === 'meta-geo') out.push('meta');
    if (policies.vendorPolicy === 'reflection-ua') out.push('ru');
    if (policies.limitedTime) out.push('limited');
    if (policies.isNew) out.push('new');
    if (policies.isFree) out.push('free');

    return out;
  };

  // Теги, по которым имеет смысл фильтровать: retention вынесен в отдельный селект.
  APP.filterTags = ['global', 'training', 'meta', 'ru', 'limited', 'free', 'new'];
})(window.APP = window.APP || {});
