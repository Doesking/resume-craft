#!/usr/bin/env node
/* resume-craft 冒烟测试 — 零依赖，用本机 Chrome headless 跑 DOM 断言。
 * 5 项核心用例：示例导入 / 智能体检 / JD 匹配 / 导出函数 / 语言切换。
 * 运行：node tests/smoke.js
 */
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const INDEX = path.join(ROOT, 'index.html');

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

function run() {
  const chrome = findChrome();
  const html = fs.readFileSync(INDEX, 'utf8');

  // 注入测试探针：在 load 后执行 5 项断言，结果写入 <pre id="__smoke">
  const probe = `<script>
  window.addEventListener('load', function(){
    setTimeout(function(){
      var R = {};
      function ok(n, v){ R[n] = v; }
      // 1) 示例导入
      try{ loadExampleByIndex(0); ok('import', state.versions.length >= 1 && !!getActiveVer().basic.name); }
      catch(e){ ok('import', 'ERR:'+e.message); }
      // 2) 智能体检
      try{ var h = computeHealth(getActiveVer()); ok('health', typeof h.overall === 'number' && h.overall >= 0 && h.overall <= 100); }
      catch(e){ ok('health', 'ERR:'+e.message); }
      // 3) JD 匹配
      try{ ok('jd', typeof runJdMatch === 'function' && typeof extractJdKeywords === 'function'); }
      catch(e){ ok('jd', 'ERR:'+e.message); }
      // 4) 导出函数
      try{ ok('export', typeof exportMarkdown === 'function' && typeof exportWord === 'function' && typeof printResume === 'function'); }
      catch(e){ ok('export', 'ERR:'+e.message); }
      // 5) 语言切换
      try{
        var zh = t('app.name');
        RC_I18N.setLang('en-US');
        var en = t('app.name');
        RC_I18N.setLang('zh-CN');
        var back = t('app.name');
        ok('i18n', zh === '简历工坊' && en === 'Resume Studio' && back === '简历工坊' && !!document.querySelector('.rc-lang-switch'));
      } catch(e){ ok('i18n', 'ERR:'+e.message); }
      var p = document.createElement('pre'); p.id = '__smoke';
      p.textContent = JSON.stringify(R); document.body.appendChild(p);
    }, 700);
  });
  </script>`;

  const tmp = path.join(ROOT, '__smoke_tmp.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');

  let dom;
  try {
    dom = execFileSync(chrome, [
      '--headless', '--disable-gpu', '--no-sandbox',
      '--virtual-time-budget=6000', '--dump-dom', 'file://' + tmp
    ], { encoding: 'utf8', timeout: 30000, stdio: ['ignore', 'pipe', 'ignore'] });
  } finally {
    try { fs.unlinkSync(tmp); } catch (e) {}
  }

  const m = dom.match(/<pre id="__smoke">([\s\S]*?)<\/pre>/);
  if (!m) {
    console.error('FAIL: 测试探针未返回结果（页面可能有 JS 错误）');
    process.exit(1);
  }
  const R = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));

  const names = { import: '示例导入', health: '智能体检', jd: 'JD 匹配', export: '导出函数', i18n: '语言切换' };
  let pass = 0;
  for (const key of Object.keys(names)) {
    const v = R[key];
    const good = v === true;
    if (good) pass++;
    console.log(`${good ? 'PASS' : 'FAIL'}  ${names[key]}: ${v}`);
  }
  console.log(`\n${pass}/5 通过`);
  process.exit(pass === 5 ? 0 : 1);
}

run();
