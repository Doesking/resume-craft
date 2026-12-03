#!/usr/bin/env node
/* 技能条形图探针 — 导入示例→断言 .skill-bars 渲染→关开关→断言回退纯文本。
 * 运行：node tests/skillbars-probe.js
 */
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const INDEX = path.join(ROOT, 'index.html');
const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  process.env.CHROME_PATH
].filter(Boolean);
function findChrome(){ for(const c of CHROME_CANDIDATES) if(fs.existsSync(c)) return c; throw new Error('未找到 Chrome'); }

const probe = `<script>
window.addEventListener('load', function(){
  setTimeout(function(){
    var R = {};
    try{
      loadExampleByIndex(0);
      var v = getActiveVer();
      v.skills.tech = '精通 Java、熟练 Spring Boot、熟悉 MySQL、了解 Docker';
      renderPreview();
      var sheet = document.getElementById('sheet');
      // 开（默认）
      R.barsOn    = sheet.querySelectorAll('.skill-bar-row').length;
      R.hasTrack  = sheet.querySelectorAll('.sb-track').length > 0;
      R.hasFill   = sheet.querySelectorAll('.sb-fill').length > 0;
      R.textKept  = sheet.textContent.indexOf('Java') !== -1; // 文本仍可被 ATS 抓
      // 关
      settings.show = settings.show || {}; settings.show.skillBars = false;
      renderPreview();
      R.barsOff   = sheet.querySelectorAll('.skill-bar-row').length;
      R.fallback  = sheet.textContent.indexOf('专业') !== -1 && sheet.textContent.indexOf('精通 Java') !== -1;
      R.ok = R.barsOn > 0 && R.hasTrack && R.hasFill && R.textKept && R.barsOff === 0 && R.fallback;
    }catch(e){ R.err = e.message; R.ok = false; }
    var p=document.createElement('pre'); p.id='__sbprobe'; p.textContent=JSON.stringify(R); document.body.appendChild(p);
  }, 700);
});
<\/script>`;

function main(){
  const chrome=findChrome();
  const html=fs.readFileSync(INDEX,'utf8').replace('</body>', probe+'</body>');
  const tmp=path.join(ROOT,'__sbprobe_tmp.html');
  fs.writeFileSync(tmp,html);
  let out;
  try{
    out=execFileSync(chrome,['--headless','--disable-gpu','--no-sandbox','--virtual-time-budget=6000','--dump-dom','file://'+tmp],{encoding:'utf8',maxBuffer:20*1024*1024,timeout:30000,stdio:['ignore','pipe','ignore']});
  } finally { try{ fs.unlinkSync(tmp); }catch(e){} }
  const m=out.match(/<pre id="__sbprobe">(.*?)<\/pre>/s);
  if(!m){ console.log('❌ probe not found'); process.exit(1); }
  const R=JSON.parse(m[1]);
  console.log('技能条形图探针');
  console.log(`  开启: bars=${R.barsOn} track=${R.hasTrack} fill=${R.hasFill} 文本保留=${R.textKept}`);
  console.log(`  关闭: bars=${R.barsOff} 回退纯文本=${R.fallback}`);
  if(R.err) console.log('  ERROR:', R.err);
  console.log('\\n'+(R.ok?'✅ 技能条形图开/关均正常，文本 ATS 可抓':'❌ 异常'));
  process.exit(R.ok?0:1);
}
main();
