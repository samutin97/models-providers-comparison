(function (APP) {
  'use strict';

  // Провайдер — у кого покупаются токены. Вендор — кто сделал модель.
  APP.providers = {
    'opencode-go': {
      name: 'OpenCode Go',
      short: 'Go',
      kind: 'subscription',
      url: 'https://opencode.ai/docs/console/go'
    },
    'opencode-zen': {
      name: 'OpenCode Zen',
      short: 'Zen',
      kind: 'payg',
      url: 'https://opencode.ai/docs/zen'
    },
    openrouter: {
      name: 'OpenRouter',
      short: 'OR',
      kind: 'aggregator',
      url: 'https://openrouter.ai/models'
    },
    'vendor:anthropic': { name: 'Anthropic API', short: 'API', kind: 'direct', vendor: 'anthropic' },
    'vendor:openai': { name: 'OpenAI API', short: 'API', kind: 'direct', vendor: 'openai' },
    'vendor:google': { name: 'Google AI Studio', short: 'API', kind: 'direct', vendor: 'google' },
    'vendor:meta': { name: 'Meta API', short: 'API', kind: 'direct', vendor: 'meta' },
    'vendor:xai': { name: 'xAI API', short: 'API', kind: 'direct', vendor: 'xai' },
    'vendor:deepseek': { name: 'DeepSeek API', short: 'API', kind: 'direct', vendor: 'deepseek' },
    'vendor:moonshot': { name: 'Moonshot API', short: 'API', kind: 'direct', vendor: 'moonshot' },
    'vendor:alibaba': { name: 'Alibaba DashScope', short: 'API', kind: 'direct', vendor: 'alibaba' },
    'vendor:zai': { name: 'Z.ai API', short: 'API', kind: 'direct', vendor: 'zai' },
    'vendor:minimax': { name: 'MiniMax API', short: 'API', kind: 'direct', vendor: 'minimax' },
    'vendor:tencent': { name: 'Tencent API', short: 'API', kind: 'direct', vendor: 'tencent' },
    'vendor:xiaomi': { name: 'Xiaomi API', short: 'API', kind: 'direct', vendor: 'xiaomi' },
    'vendor:stepfun': { name: 'StepFun API', short: 'API', kind: 'direct', vendor: 'stepfun' },
    'vendor:meituan': { name: 'Meituan API', short: 'API', kind: 'direct', vendor: 'meituan' },
    'vendor:reflection': { name: 'Reflection API', short: 'API', kind: 'direct', vendor: 'reflection' }
  };

  APP.providerList = function () {
    return Object.keys(APP.providers).map(function (id) {
      return { id: id, name: APP.providers[id].name, kind: APP.providers[id].kind };
    });
  };
})(window.APP = window.APP || {});
