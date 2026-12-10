(function (APP) {
  'use strict';

  APP.vendors = {
    anthropic: { name: 'Anthropic', country: 'US', tone: 'warm' },
    openai: { name: 'OpenAI', country: 'US', tone: 'warm' },
    google: { name: 'Google DeepMind', country: 'US', tone: 'warm' },
    meta: { name: 'Meta', country: 'US', tone: 'warm' },
    xai: { name: 'xAI', country: 'US', tone: 'warm' },
    reflection: { name: 'Reflection AI', country: 'US', tone: 'warm' },
    deepseek: { name: 'DeepSeek', country: 'CN', tone: 'cool' },
    moonshot: { name: 'Moonshot AI', country: 'CN', tone: 'cool' },
    alibaba: { name: 'Alibaba / Qwen', country: 'CN', tone: 'cool' },
    zai: { name: 'Z.ai (Zhipu)', country: 'CN', tone: 'cool' },
    minimax: { name: 'MiniMax', country: 'CN', tone: 'cool' },
    tencent: { name: 'Tencent', country: 'CN', tone: 'cool' },
    xiaomi: { name: 'Xiaomi', country: 'CN', tone: 'cool' },
    stepfun: { name: 'StepFun', country: 'CN', tone: 'cool' },
    meituan: { name: 'Meituan', country: 'CN', tone: 'cool' },
    subq: { name: 'SubQ', country: null, tone: 'neutral' },
    stealth: { name: 'не раскрыт', country: null, tone: 'neutral' }
  };

  APP.vendorName = function (id) {
    return APP.vendors[id] ? APP.vendors[id].name : id;
  };
})(window.APP = window.APP || {});
