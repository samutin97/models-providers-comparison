(function (APP) {
  'use strict';

  APP.bench = {
    aa: {
      short: 'AA v5',
      name: 'Artificial Analysis Intelligence Index v5.0.2',
      what: 'Композит из девяти независимых тестов: знания, кодинг, наука и общие знания, по 25% на блок.',
      year: 2026,
      harness: '9 прогонов, 60% закрытых наборов',
      scale: '0–100',
      higherBetter: true,
      caveats: 'Не сравнивать с v4.x — другая шкала.',
      url: 'https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index',
      bands: [45, 38, 32, 26]
    },
    vals: {
      short: 'Vals',
      name: 'Vals Index',
      what: 'Сводный индекс Vals AI по инженерным и агентным задачам.',
      year: 2026,
      harness: 'собственный harness Vals',
      scale: '0–100',
      higherBetter: true,
      caveats: 'Ближе к работе в агенте, чем к «интеллекту» в чистом виде.',
      url: 'https://www.vals.ai/benchmarks/vals_index',
      bands: [62, 57, 52, 47]
    },
    aci: {
      short: 'ACI',
      name: 'Agentic Coding Index',
      what: 'Агрегат DeepSWE, Terminal-Bench, FrontierCode, Code Migration, SRE-Bench, SWE-bench Pro и Code Arena.',
      year: 2026,
      harness: 'смешанный, с приведением шкал',
      scale: '0–100',
      higherBetter: true,
      caveats: 'Часть оценок восстановлена статистически, а не измерена напрямую.',
      url: 'https://ai-leaderboard.dev/',
      bands: [75, 65, 56, 49]
    },
    ba: {
      short: 'BenchAlign',
      name: 'BenchAlign coding (BenchLM v6.0)',
      what: 'Взвешенный агрегат примерно 35 кодинг-бенчмарков: репозиторные задачи, фронтенд, SQL, поиск багов.',
      year: 2026,
      harness: 'калибровочная модель поверх опубликованных замеров',
      scale: '0–100',
      higherBetter: true,
      caveats: 'Это синтез, а не единый прогон; вес компонентов меняется.',
      url: 'https://benchlm.ai/coding',
      bands: [75, 66, 58, 50]
    },
    swe: {
      short: 'SWE-V',
      name: 'SWE-bench Verified',
      what: '500 реальных GitHub-issue: модель должна предложить патч, который проходит тесты репозитория.',
      year: 2024,
      harness: 'mini-SWE-agent, только bash',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Насыщен: лидеры 96–97%, новые прогоны прекращены с 09.2026.',
      url: 'https://www.vals.ai/benchmarks/swebench',
      bands: [93, 88, 82, 75]
    },
    swep: {
      short: 'SWE-Pro',
      name: 'SWE-bench Pro',
      what: '731 задача из 41 репозитория, long-horizon; лицензии с копилефтом защищают от контаминации.',
      year: 2025,
      harness: 'SWE-Agent',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Заметно тяжелее Verified: топовые результаты 55–70%.',
      url: 'https://labs.scale.com/leaderboard/swe_bench_pro',
      bands: [65, 55, 45, 35]
    },
    lcb: {
      short: 'LCB v6',
      name: 'LiveCodeBench v6',
      what: 'Соревновательное программирование на свежих задачах LeetCode, Codeforces и ICPC.',
      year: 2024,
      harness: 'pass@1, обновляемый набор',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'У многих моделей — калибровочная оценка, а не прямой прогон.',
      url: 'https://livecodebench.github.io/',
      bands: [96, 93, 90, 86]
    },
    ds: {
      short: 'DeepSWE',
      name: 'DeepSWE v1.1',
      what: '113 новых long-horizon задач в TypeScript, Go, Python, JavaScript и Rust с поведенческими проверками.',
      year: 2026,
      harness: 'MiniSWE-Agent',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Задачи написаны с нуля, чтобы снизить контаминацию.',
      url: 'https://deepswe.datasets.swebench.com/',
      bands: [75, 68, 60, 50]
    },
    tb: {
      short: 'TB 4.1',
      name: 'Terminal-Bench 4.1',
      what: '66 тяжёлых задач в контейнере: софт, ML, наука, безопасность, эксплуатация.',
      year: 2026,
      harness: 'агентная обвязка, 5 попыток на задачу',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Версия 4.1 — те же задачи с укреплёнными проверками.',
      url: 'https://www.tbench.ai/',
      bands: [50, 40, 35, 28]
    },
    tb0: {
      short: 'TB 4.0',
      name: 'Terminal-Bench 4.0',
      what: 'Тот же набор из 66 задач до ужесточения проверок; шире покрытие моделей.',
      year: 2026,
      harness: 'агентная обвязка, 5 попыток на задачу',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Более мягкие проверки, чем 4.1; напрямую с 4.1 не смешивать.',
      url: 'https://www.tbench.ai/',
      bands: [50, 40, 35, 28]
    },
    fc: {
      short: 'FrontierCode',
      name: 'FrontierCode 2.0',
      what: '132 задачи в реальных открытых репозиториях; оценивается, вмёржил бы мейнтейнер изменение.',
      year: 2026,
      harness: 'Devin CLI / Claude Code, судейская рубрика',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Самый близкий к продакшену замер качества кода; абсолютные значения низкие.',
      url: 'https://cognition.com/frontiercode',
      bands: [25, 20, 16, 12]
    },
    gpqa: {
      short: 'GPQA-D',
      name: 'GPQA Diamond',
      what: 'Вопросы уровня аспирантуры по физике, химии и биологии, устойчивые к поиску в интернете.',
      year: 2024,
      harness: 'Epoch AI, один прогон',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Случайное угадывание даёт около 25%.',
      url: 'https://epoch.ai/benchmarks/gpqa-diamond',
      bands: [93, 91, 88, 84]
    },
    aime: {
      short: 'AIME',
      name: 'AIME 2025/2026',
      what: 'Олимпиадная математика: многошаговые выводы без внешних инструментов.',
      year: 2026,
      harness: 'один прогон, фиксированный набор',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Сильно зависит от бюджета рассуждения.',
      url: 'https://epoch.ai/benchmarks',
      bands: [96, 93, 90, 85]
    },
    lb: {
      short: 'LiveBench',
      name: 'LiveBench 2.0 · Reasoning',
      what: 'Логика, теория разума, пространственные задачи и навигация; набор обновляется.',
      year: 2026,
      harness: 'автоматическая проверка по эталону',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Релизы несравнимы между собой: счёт привязан к дате набора.',
      url: 'https://livebench.ai/',
      bands: [90, 85, 80, 74]
    },
    hle: {
      short: 'HLE',
      name: 'HLE-Diamond',
      what: 'Уточнённая версия Humanity’s Last Exam: 1000 вопросов, половина на рассуждение, половина на знания.',
      year: 2026,
      harness: 'без инструментов, pass@1',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Заменяет исходный HLE; результаты несравнимы со старой версией.',
      url: 'https://artificialanalysis.ai/evaluations',
      bands: [45, 38, 30, 22]
    },
    mcp: {
      short: 'MCP Atlas',
      name: 'MCP Atlas',
      what: 'Работа с инструментами через Model Context Protocol: выбор, вызов и обработка ответов.',
      year: 2026,
      harness: 'агентный прогон по MCP-серверам',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Проверяет тулинг, а не качество кода.',
      url: 'https://modelcomp.vercel.app/',
      bands: [85, 75, 65, 55]
    },
    osworld: {
      short: 'OSWorld',
      name: 'OSWorld 2.1',
      what: 'Управление рабочим столом и приложениями через скриншоты и ввод.',
      year: 2026,
      harness: 'виртуальная машина, пошаговые проверки',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Мультимодальный замер; текстовые модели могут не участвовать.',
      url: 'https://os-world.github.io/',
      bands: [80, 70, 60, 50]
    },
    arena: {
      short: 'Arena',
      name: 'Code Arena Elo',
      what: 'Слепые парные сравнения ответов на кодинг-задачах, рейтинг Эло.',
      year: 2026,
      harness: 'голосование людей и судей',
      scale: 'Elo',
      higherBetter: true,
      caveats: 'Субъективная метрика; состав аудитории влияет на рейтинг.',
      url: 'https://arena.ai/',
      bands: [1500, 1400, 1300, 1200]
    },
    fmath: {
      short: 'FrontierMath',
      name: 'FrontierMath (tiers 1–3)',
      what: 'Исследовательская математика, задачи которых нет в открытом доступе.',
      year: 2024,
      harness: 'Epoch AI, автоматическая проверка',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Очень низкие абсолютные значения даже у лидеров.',
      url: 'https://epoch.ai/frontiermath',
      bands: [60, 45, 30, 15]
    },
    mmlu: {
      short: 'MMLU-Pro',
      name: 'MMLU-Pro',
      what: 'Усложнённый MMLU: 10 вариантов ответа вместо 4, больше рассуждений.',
      year: 2024,
      harness: 'multiple choice',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Частично насыщен, различает модели слабо.',
      url: 'https://huggingface.co/datasets/TIGER-Lab/MMLU-Pro',
      bands: [92, 88, 84, 78]
    },
    vibe: {
      short: 'Vibe Code',
      name: 'Vibe Code Bench v1.1',
      what: 'Сборка полноценных веб-приложений по описанию в среде, близкой к продакшену.',
      year: 2026,
      harness: 'Vals AI, проверка работоспособности',
      scale: '0–100%',
      higherBetter: true,
      caveats: 'Оценивает конечный продукт, а не отдельный патч.',
      url: 'https://www.vals.ai/benchmarks',
      bands: [60, 45, 30, 15]
    }
  };

  APP.benchOrder = [
    'aa', 'vals', 'aci', 'ba',
    'swe', 'swep', 'lcb', 'ds',
    'tb', 'tb0', 'fc',
    'gpqa', 'aime', 'lb',
    'hle', 'mcp', 'osworld', 'arena', 'fmath', 'mmlu', 'vibe'
  ];

  Object.keys(APP.bench).forEach(function (id) {
    var bench = APP.bench[id];
    bench.id = id;
    bench.tip = {
      title: bench.name,
      body: [
        bench.what,
        'Год: ' + bench.year + ' · ' + bench.harness,
        'Шкала: ' + bench.scale + '. ' + bench.caveats
      ],
      link: { href: bench.url, label: 'Источник' }
    };
  });

  APP.benchCount = APP.benchOrder.length;
})(window.APP = window.APP || {});
