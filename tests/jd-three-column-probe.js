#!/usr/bin/env node
/* JD 三栏匹配探针 — 导入示例→贴 JD→runJdMatch→断言 已命中/未覆盖/额外优势 三栏渲染。
 * 运行：node tests/jd-three-column-probe.js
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
      document.getElementById('jdText').value = '岗位职责：负责 Java 后端接口开发，熟悉 Spring Boot、MySQL、Redis，了解 Kubernetes 与 Kafka，有高并发经验优先。任职要求：本科以上，掌握微服务架构。';
      document.getElementById('jdMode').value = 'all';
      runJdMatch();
      var html = document.getElementById('jdResult').innerHTML;
      R.hasHit   = html.indexOf('kw hit') !== -1;
      R.hasMiss  = html.indexOf('kw miss') !== -1;
      R.hasExtra = html.indexOf('kw extra') !== -1;
      R.extraHint= html.indexOf('额外优势') !== -1;
      R.hitCount = (html.match(/kw hit/g)||[]).length;
      R.missCount= (html.match(/kw miss/g)||[]).length;
      R.extraCount=(html.match(/kw extra/g)||[]).length;
      R.ok = R.hasHit && R.hasMiss && R.hasExtra && R.extraHint && R.hitCount>0 && R.extraCount>0;
    }catch(e){ R.err = e.message; R.ok = false; }
      var p=document.createElement('pre'); p.id='__jdprobe'; p.textContent=JSON.stringify(R); document.body.appendChild(p);
  }, 700);
});
<\/script>`;

function main(){
  const chrome=findChrome();
  const html=fs.readFileSync(INDEX,'utf8').replace('</body>', probe+'</body>');
  const tmp=path.join(ROOT,'__jdprobe_tmp.html');
  fs.writeFileSync(tmp,html);
  let out;
  try{
    out=execFileSync(chrome,['--headless','--disable-gpu','--no-sandbox','--window-size=1400,900','--virtual-time-budget=6000','--dump-dom','file://'+tmp],{encoding:'utf8',maxBuffer:20*1024*1024,timeout:30000,stdio:['ignore','pipe','ignore']});
  } finally { try{ fs.unlinkSync(tmp); }catch(e){} }
  const m=out.match(/<pre id="__jdprobe">(.*?)<\/pre>/s);
  if(!m){ console.log('❌ probe not found'); process.exit(1); }
  const R=JSON.parse(m[1]);
  console.log('JD 三栏匹配探针');
  console.log(`  已命中栏  : ${R.hasHit}  (${R.hitCount} 词)`);
  console.log(`  未覆盖栏  : ${R.hasMiss}  (${R.missCount} 词)`);
  console.log(`  额外优势栏: ${R.hasExtra} (${R.extraCount} 词)`);
  console.log(`  说明文案  : ${R.extraHint}`);
  if(R.err) console.log('  ERROR:', R.err);
  console.log('\n'+(R.ok?'✅ 三栏均正常渲染':'❌ 三栏渲染异常'));
  process.exit(R.ok?0:1);
}
main();
