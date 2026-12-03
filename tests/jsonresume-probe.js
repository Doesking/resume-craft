#!/usr/bin/env node
/* JSON Resume 互通探针 — 导入示例→导出 JR→验证 schema→再导入→验证字段还原。
 * 运行：node tests/jsonresume-probe.js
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
      // 导出 JR
      var jr = toJSONResume(v);
      R.hasBasics    = !!jr.basics;
      R.hasName      = !!(jr.basics && jr.basics.name);
      R.workLen      = (jr.work||[]).length;
      R.eduLen       = (jr.education||[]).length;
      R.projLen      = (jr.projects||[]).length;
      R.skillsLen    = (jr.skills||[]).length;
      R.isJR         = isJSONResume(jr);
      // 往返：新建空版本，fromJSONResume 还原
      var v2 = emptyResume();
      fromJSONResume(jr, v2);
      R.rtName   = v2.basic.name === v.basic.name;
      R.rtEdu    = v2.education.length > 0 && v2.education[0].school === (v.education[0]||{}).school;
      R.rtProj   = v2.projects.length > 0;
      R.rtSummary= v2.summary === v.summary;
      R.ok = R.hasBasics && R.hasName && R.workLen>0 && R.eduLen>0 && R.isJR && R.rtName && R.rtEdu && R.rtProj && R.rtSummary;
    }catch(e){ R.err = e.message; R.ok = false; }
    var p=document.createElement('pre'); p.id='__jrprobe'; p.textContent=JSON.stringify(R); document.body.appendChild(p);
  }, 700);
});
<\/script>`;

function main(){
  const chrome=findChrome();
  const html=fs.readFileSync(INDEX,'utf8').replace('</body>', probe+'</body>');
  const tmp=path.join(ROOT,'__jrprobe_tmp.html');
  fs.writeFileSync(tmp,html);
  let out;
  try{
    out=execFileSync(chrome,['--headless','--disable-gpu','--no-sandbox','--virtual-time-budget=6000','--dump-dom','file://'+tmp],{encoding:'utf8',maxBuffer:20*1024*1024,timeout:30000,stdio:['ignore','pipe','ignore']});
  } finally { try{ fs.unlinkSync(tmp); }catch(e){} }
  const m=out.match(/<pre id="__jrprobe">(.*?)<\/pre>/s);
  if(!m){ console.log('❌ probe not found'); process.exit(1); }
  const R=JSON.parse(m[1]);
  console.log('JSON Resume 互通探针');
  console.log(`  导出 schema : basics=${R.hasBasics} name=${R.hasName} work=${R.workLen} edu=${R.eduLen} proj=${R.projLen} skills=${R.skillsLen}`);
  console.log(`  isJSONResume: ${R.isJR}`);
  console.log(`  往返还原    : name=${R.rtName} edu=${R.rtEdu} proj=${R.rtProj} summary=${R.rtSummary}`);
  if(R.err) console.log('  ERROR:', R.err);
  console.log('\\n'+(R.ok?'✅ JSON Resume 导出/往返均正常':'❌ 异常'));
  process.exit(R.ok?0:1);
}
main();
