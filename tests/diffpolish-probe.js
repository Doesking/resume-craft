#!/usr/bin/env node
/* 差异式润色探针 — 导入示例→生成建议→跳过部分→应用→验证采纳字段更新、跳过字段保持原文。
 * 运行：node tests/diffpolish-probe.js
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
      // 确保有两条经历可用
      if(!v.experiences[1]) v.experiences.push({org:'B公司',role:'实习生',start:'',end:'',desc:''});
      v.experiences[0].desc = '负责用户中心模块的开发，参与接口设计。';
      v.experiences[1].desc = '负责订单服务的性能优化。';
      openDiffPolish();
      R.modalShown = document.getElementById('diffPolishModal').classList.contains('show');
      R.suggCount = __diffSuggestions.length;
      R.allAcceptedDefault = __diffSuggestions.length>0 && __diffSuggestions.every(s=>s.accepted);
      // 找到两条 experiences.desc 建议，跳过第一条、采纳第二条
      var expSugg = __diffSuggestions.filter(s=>s.arrKey==='experiences' && s.field==='desc');
      R.hasTwo = expSugg.length >= 2;
      if(expSugg[0]) expSugg[0].accepted=false;
      if(expSugg[1]) expSugg[1].accepted=true;
      var skipOrig = expSugg[0]?expSugg[0].original:'';
      applyAcceptedDiff();
      R.modalClosed = !document.getElementById('diffPolishModal').classList.contains('show');
      R.skipKept    = v.experiences[0].desc === skipOrig;
      R.accChanged  = v.experiences[1].desc !== '负责订单服务的性能优化。';
      R.ok = R.modalShown && R.suggCount>=1 && R.allAcceptedDefault && R.hasTwo && R.modalClosed && R.skipKept && R.accChanged;
    }catch(e){ R.err = e.message; R.ok = false; }
    var p=document.createElement('pre'); p.id='__dp'; p.textContent=JSON.stringify(R); document.body.appendChild(p);
  }, 700);
});
<\/script>`;

function main(){
  const chrome=findChrome();
  const html=fs.readFileSync(INDEX,'utf8').replace('</body>', probe+'</body>');
  const tmp=path.join(ROOT,'__dp_tmp.html');
  fs.writeFileSync(tmp,html);
  let out;
  try{
    out=execFileSync(chrome,['--headless','--disable-gpu','--no-sandbox','--virtual-time-budget=6000','--dump-dom','file://'+tmp],{encoding:'utf8',maxBuffer:20*1024*1024,timeout:30000,stdio:['ignore','pipe','ignore']});
  } finally { try{ fs.unlinkSync(tmp); }catch(e){} }
  const m=out.match(/<pre id="__dp">(.*?)<\/pre>/s);
  if(!m){ console.log('❌ probe not found'); process.exit(1); }
  const R=JSON.parse(m[1]);
  console.log('差异式润色探针');
  console.log(`  弹窗=${R.modalShown} 建议数=${R.suggCount} 默认全选=${R.allAcceptedDefault} 有两条经历建议=${R.hasTwo}`);
  console.log(`  应用后关闭=${R.modalClosed} 跳过字段保持=${R.skipKept} 采纳字段更新=${R.accChanged}`);
  if(R.err) console.log('  ERROR:', R.err);
  console.log('\\n'+(R.ok?'✅ 差异式润色逐条采纳/跳过均正常':'❌ 异常'));
  process.exit(R.ok?0:1);
}
main();
