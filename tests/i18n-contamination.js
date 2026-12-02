#!/usr/bin/env node
/* resume-craft i18n 污染检测 — 零依赖，用本机 Chrome headless。
 *
 * 为什么单独做这个测试：
 * i18n.js 走的是「DOM 文本遍历 + 子串替换兜底」。如果替换表里混进了
 * 太短的中文词（如「负责」「自定义」「校招」），它们会在更长的句子里
 * 被无差别替换，产生「大留白极简，压缩课程/Political affiliation」这种
 * 中英混杂的残缺句。这比「没翻译」严重得多——没翻译只是不完整，
 * 混杂是句子直接读不通。
 *
 * 判据：
 *   真污染 = 中文态该节点不含任何拉丁字母，切英文后却同时含
 *            中日韩字符和拉丁字母。
 *   原文本来就中英混排的（"Boss直聘"、"JD = 岗位描述"）不算污染。
 *
 * 做法：同一 DOM 同一遍历顺序采集两次（中文态 / 英文态），
 *       按索引配对比较。翻译只改 nodeValue 不改结构，索引可对齐；
 *       若两次数量不等则报告结构漂移并退化为「不配对」统计。
 *
 * 运行：node tests/i18n-contamination.js [--verbose]
 * 退出码：0 = 无污染；1 = 有污染
 */
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const INDEX = path.join(ROOT, 'index.html');
const VERBOSE = process.argv.includes('--verbose');

const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  process.env.CHROME_PATH
].filter(Boolean);

function findChrome() {
  for (const c of CHROME_CANDIDATES) if (fs.existsSync(c)) return c;
  throw new Error('未找到 Chrome/Chromium，请设置 CHROME_PATH');
}

const PROBE = `<script>
window.addEventListener('load', function () {
  setTimeout(function () {
    var CJK = /[\\u4e00-\\u9fff\\u3400-\\u4dbf]/;
    var LAT = /[A-Za-z]/;
    var SKIP_SEL = '.sheet, #printRoot, input, textarea, [contenteditable="true"], [data-i18n-skip], script, style, noscript, template';

    function collect() {
      var out = [];
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
      var n;
      while ((n = w.nextNode())) {
        var p = n.parentElement;
        if (!p) continue;
        if (p.closest && p.closest(SKIP_SEL)) continue;
        var s = n.nodeValue;
        if (!s || !s.trim()) continue;
        out.push(s.trim());
      }
      return out;
    }

    var R = {};
    try {
      RC_I18N.setLang('zh-CN');
      var zh = collect();
      RC_I18N.setLang('en-US');
      var en = collect();

      R.zhCount = zh.length;
      R.enCount = en.length;
      R.aligned = zh.length === en.length;

      var polluted = [];   // 真污染：原文纯中文骨架、译文混入拉丁
      var improved = [];   // 译文比原文多一些拉丁（正常翻译，仅供参考）
      var residual = [];   // 仍完全没翻译

      if (R.aligned) {
        for (var i = 0; i < zh.length; i++) {
          var a = zh[i], b = en[i];
          var aHasLat = LAT.test(a), bHasLat = LAT.test(b), bHasCjk = CJK.test(b);
          var changed = a !== b;
          if (!bHasCjk) continue;                 // 已全译为非中文，OK
          if (bHasLat && !aHasLat) polluted.push({ i: i, zh: a, en: b });
          else if (!changed) residual.push(a);
          else improved.push({ i: i, zh: a, en: b });
        }
      } else {
        // 结构漂移：退化为不配对统计，只报「同时含 CJK+拉丁 且原文集合里查不到」的
        var zhSet = new Set(zh);
        en.forEach(function (b) {
          if (!CJK.test(b) || !LAT.test(b)) return;
          if (!zhSet.has(b)) polluted.push({ i: -1, zh: '(未配对)', en: b });
        });
      }

      R.polluted = polluted.length;
      R.partiallyTranslated = improved.length;
      R.residual = residual.length;
      R.samples = polluted.slice(0, 40);
      R.partialSamples = improved.slice(0, 30);
      R.residualSamples = residual.slice(0, 30);
    } catch (e) {
      R.error = e.message + '\\n' + (e.stack || '');
    }

    var pre = document.createElement('pre');
    pre.id = '__i18n';
    pre.setAttribute('data-i18n-skip', '');
    pre.textContent = JSON.stringify(R);
    document.body.appendChild(pre);
  }, 900);
});
</script>`;

function main() {
  const chrome = findChrome();
  const html = fs.readFileSync(INDEX, 'utf8');
  if (!html.includes('</body>')) throw new Error('index.html 缺少 </body>，无法注入探针');

  const tmp = path.join(ROOT, '__i18n_tmp.html');
  fs.writeFileSync(tmp, html.replace('</body>', PROBE + '</body>'), 'utf8');

  let dom;
  try {
    dom = execFileSync(chrome, [
      '--headless', '--disable-gpu', '--no-sandbox',
      '--virtual-time-budget=8000', '--dump-dom', 'file://' + tmp
    ], { encoding: 'utf8', timeout: 40000, stdio: ['ignore', 'pipe', 'ignore'] });
  } finally {
    try { fs.unlinkSync(tmp); } catch (e) {}
  }

  const m = dom.match(/<pre id="__i18n"[^>]*>([\s\S]*?)<\/pre>/);
  if (!m) {
    console.error('FAIL: 探针未返回结果（页面可能有 JS 错误）');
    process.exit(1);
  }
  const R = JSON.parse(m[1]
    .replace(/&quot;/g, '"').replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>'));

  if (R.error) {
    console.error('FAIL: 探针内部错误 — ' + R.error);
    process.exit(1);
  }

  console.log('=== i18n 污染检测 ===');
  console.log('中文态节点数            : ' + R.zhCount);
  console.log('英文态节点数            : ' + R.enCount);
  console.log('两态可配对              : ' + (R.aligned ? '是' : '否（结构漂移，退化为近似统计）'));
  console.log('真污染（纯中→中英混杂） : ' + R.polluted);
  console.log('部分翻译（中英都有变化）: ' + R.partiallyTranslated);
  console.log('完全未翻译              : ' + R.residual);

  if (R.polluted > 0) {
    console.log('\n--- 污染样本 ---');
    R.samples.forEach(function (s, i) {
      console.log((i + 1) + '. 原: ' + s.zh);
      console.log('   现: ' + s.en);
    });
  }
  if (VERBOSE && R.partialSamples && R.partialSamples.length) {
    console.log('\n--- 部分翻译样本 ---');
    R.partialSamples.forEach(function (s, i) {
      console.log((i + 1) + '. 原: ' + s.zh);
      console.log('   现: ' + s.en);
    });
  }
  if (VERBOSE && R.residualSamples && R.residualSamples.length) {
    console.log('\n--- 未翻译样本 ---');
    R.residualSamples.forEach(function (s, i) { console.log((i + 1) + '. ' + s); });
  }

  const pass = R.polluted === 0;
  console.log('\n' + (pass
    ? 'PASS: 无中英混杂污染'
    : 'FAIL: 存在 ' + R.polluted + ' 处中英混杂（污染率 ' +
      (R.zhCount ? (R.polluted / R.zhCount * 100).toFixed(1) : '0') + '%）'));
  process.exit(pass ? 0 : 1);
}

main();
