import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'docs');

const STYLES = [
  'styles/tokens.css',
  'styles/base.css',
  'styles/layout.css',
  'styles/tables.css',
  'styles/tags.css',
  'styles/tooltips.css'
];

const SCRIPTS = [
  'core/dom.js',
  'core/storage.js',
  'core/tooltip.js',
  'core/table.js',
  'core/legend.js',

  'data/vendors.js',
  'data/providers.js',
  'data/tags.js',
  'data/models.js',
  'data/benchmarks.js',
  'data/prices.js',
  'data/content.js',
  'data/scores.js',
  'data/subscriptions.js',

  'data/vendors/moonshot.js',
  'data/vendors/google.js',
  'data/vendors/alibaba.js',
  'data/vendors/openai.js',
  'data/vendors/anthropic.js',
  'data/vendors/zai.js',
  'data/vendors/minimax.js',
  'data/vendors/deepseek.js',
  'data/vendors/xai.js',
  'data/vendors/meta.js',
  'data/vendors/xiaomi.js',
  'data/vendors/tencent.js',
  'data/vendors/stepfun.js',
  'data/vendors/meituan.js',
  'data/vendors/reflection.js',
  'data/vendors/subq.js',
  'data/vendors/stealth.js',
  'data/vendor-merge.js',

  'ui/tabs.js',
  'ui/tags.js',
  'ui/filters.js',

  'render/bench.header.js',
  'render/bench.body.js',
  'render/econ.limits.js',
  'render/econ.prices.js',
  'render/econ.subscriptions.js',
  'render/profile.js',
  'render/allScores.js',
  'render/verdicts.js',
  'render/method.js',

  'app.js'
];

function read(rel) {
  return readFileSync(join(SRC, rel), 'utf8');
}

function buildStyles() {
  return STYLES.map((file) => {
    return '/* ==== ' + file + ' ==== */\n' + read(file);
  }).join('\n');
}

function buildScripts() {
  return SCRIPTS.map((file) => {
    const code = read(file).replace(/<\/script/gi, '<\\/script');
    return '<script>\n/* ==== ' + file + ' ==== */\n' + code + '\n</script>';
  }).join('\n');
}

const shell = readFileSync(join(SRC, 'index.html'), 'utf8');

if (!shell.includes('<!--@styles-->') || !shell.includes('<!--@scripts-->')) {
  throw new Error('index.html must contain <!--@styles--> and <!--@scripts--> markers');
}

// Заменяем через функции: строковая замена трактует «$'», «$&» и подобные
// последовательности в коде как шаблоны и рвёт файл.
const output = shell
  .replace('<!--@styles-->', () => '<style>\n' + buildStyles() + '\n</style>')
  .replace('<!--@scripts-->', () => buildScripts());

mkdirSync(DIST, { recursive: true });
const canonical = join(DIST, 'opencode-go-models.html');
writeFileSync(canonical, output, 'utf8');
writeFileSync(join(DIST, 'index.html'), output, 'utf8');

const kb = (Buffer.byteLength(output, 'utf8') / 1024).toFixed(1);
console.log('built ' + canonical + ' (' + kb + ' KB)');
console.log('copied  ' + join(DIST, 'index.html'));
