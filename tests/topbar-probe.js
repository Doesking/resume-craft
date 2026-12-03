#!/usr/bin/env node
/* 顶栏按钮重叠探针 — 用本机 Chrome headless 渲染，elementsFromPoint 判真实遮挡。
 * 原理：取目标按钮中心点，document.elementsFromPoint(x,y)[0] 是该点最上层元素；
 *       若它不是按钮自身且不是按钮的后代，说明按钮被别的元素压盖（真实遮挡）。
 *       排除父子误报（按钮内的 <span> 是合法后代）。
 * 运行：node tests/topbar-probe.js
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
  process.env.CHROME_PATH
].filter(Boolean);

function findChrome() {
  for (const c of CHROME_CANDIDATES) if (fs.existsSync(c)) return c;
  throw new Error('未找到 Chrome/Chromium，请设置 CHROME_PATH');
}

/* 要检查的右侧关键按钮：更多 / 保存 / PDF / Word / 工作台 */
const TARGETS = ['moreBtn', '工作台', '保存', 'PDF', 'Word'];

const probe = `<script>
window.addEventListener('load', function(){
  setTimeout(function(){
    var IDS = ['moreBtn'];
    // 按可见文本找按钮（工作台/保存/PDF/Word）
    var byText = {};
    document.querySelectorAll('.topbar .top-btn').forEach(function(b){
      var t = (b.textContent||'').trim();
      if (t) byText[t] = b;
    });
    var targets = ['moreBtn'].concat(${JSON.stringify(TARGETS.slice(1))});
    var R = { widths: {} };
    function centerInViewport(el){
      var r = el.getBoundingClientRect();
      return { x: r.left + r.width/2, y: r.top + r.height/2, w: r.width, h: r.height };
    }
    function isCovered(el){
      var c = centerInViewport(el);
      if (c.w === 0 || c.h === 0) return 'zero-size';
      var stack = document.elementsFromPoint(c.x, c.y);
      if (!stack.length) return 'no-stack';
      var top = stack[0];
      // top 是 el 自身或其后代 -> 未被遮挡
      if (top === el || el.contains(top)) return false;
      // top 是 el 的祖先（不该发生在中心点，但防御）-> 未遮挡
      if (top.contains(el)) return false;
      return 'covered-by:' + (top.className||top.tagName) + '|' + (top.textContent||'').trim().slice(0,8);
    }
    targets.forEach(function(name){
      var el = name === 'moreBtn' ? document.getElementById('moreBtn') : byText[name];
      R.widths[name] = el ? (isCovered(el) || 'ok') : 'NOT-FOUND';
    });
    var pre = document.createElement('pre');
    pre.id = '__probe';
    pre.textContent = JSON.stringify(R);
    document.body.appendChild(pre);
  }, 400);
});
<\/script>`;

function runAtWidth(chrome, width) {
  const html = fs.readFileSync(INDEX, 'utf8');
  const injected = html.replace('</body>', probe + '</body>');
  const tmp = path.join(ROOT, 'work', `__probe_${width}.html`);
  fs.mkdirSync(path.dirname(tmp), { recursive: true });
  fs.writeFileSync(tmp, injected);
  const out = execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox',
    `--window-size=${width},900`,
    '--virtual-time-budget=3000',
    '--dump-dom', tmp
  ], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024, timeout: 30000 });
  fs.unlinkSync(tmp);
  const m = out.match(/<pre id="__probe">(.*?)<\/pre>/s);
  if (!m) return { error: 'probe-not-found' };
  try { return JSON.parse(m[1]); } catch (e) { return { error: 'parse:' + e.message }; }
}

function main() {
  const chrome = findChrome();
  const widths = [1600, 1440, 1280, 1100, 1000];
  let allOk = true;
  console.log('顶栏按钮遮挡探针（elementsFromPoint，判真实遮挡）\n');
  for (const w of widths) {
    const res = runAtWidth(chrome, w);
    if (res.error) { console.log(`  ${w}px: ERROR ${res.error}`); allOk = false; continue; }
    const bad = Object.entries(res.widths).filter(([, v]) => v !== 'ok');
    if (bad.length) {
      allOk = false;
      console.log(`  ${w}px: ✗ ${bad.map(([k, v]) => `${k}(${v})`).join(', ')}`);
    } else {
      console.log(`  ${w}px: ✓ 全部无遮挡 (${Object.keys(res.widths).join('/')})`);
    }
  }
  console.log('\n' + (allOk ? '✅ 所有宽度下右侧按钮均无真实遮挡' : '❌ 存在遮挡，见上'));
  process.exit(allOk ? 0 : 1);
}

main();
