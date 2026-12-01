/* ---------------- 逐条优化 / 量化模板 / 自我评价生成 ---------------- */
function polishField(arrKey, i, field){
  const v=getActiveVer(); if(!v) return;
  const item=v[arrKey] && v[arrKey][i]; if(!item) return;
  let t=(item[field]||'').trim();
  if(!t){ toast('本条还是空的，先填内容再优化'); return; }
  const before=t;
  // 1) 长段按 ；。折行
  if(t.length>90 && !/\n/.test(t)) t=t.replace(/([。；;])\s*/g,'$1\n').trim();
  // 2) 子句首弱动词 → 强动词（借鉴超级简历改写规则）
  WEAK_VERBS.forEach(w=>{
    t=t.replace(new RegExp('(^|[。；;\\n])\\s*'+w.w), '$1'+w.s.split('/')[0]);
  });
  // 3) 缺量化时追加占位提示
  if(!/\d/.test(t)) t=t.replace(/[。\s]*$/,'') + '（建议补充量化：如提升 X% / 从 A 到 B）';
  item[field]=t; saveState(); renderAll();
  toast(t!==before ? '已优化本条：断句 + 强化动词 + 量化提示 ✓' : '本条已较精炼，无需改动');
}
function insertQuant(arrKey, i, field){
  const v=getActiveVer(); if(!v) return;
  const item=v[arrKey] && v[arrKey][i]; if(!item) return;
  const tpl=QUANT_TEMPLATES[(Math.random()*QUANT_TEMPLATES.length)|0];
  item[field]=((item[field]||'').replace(/[。\s]*$/,'') + (item[field]?'；':'') + tpl + '。');
  saveState(); renderAll();
  toast('已插入量化模板，把 X 替换成真实数字即可');
}
function genSummary(){
  const v=getActiveVer(); if(!v) return;
  const stage=getStage(v);
  const b=v.basic||{};
  const role=roleName(v.roleId)||'目标岗位';
  // 技能：去掉“熟练/掌握”前缀，取前 3 项
  const skills=(v.skills.tech||'').split(/[；;。\n]/)
    .map(s=>s.replace(/^(熟练|精通|掌握|熟悉|能|会)/,'').trim())
    .filter(s=>s.length>1).slice(0,3);
  const skillStr=skills.join('、')||'核心专业技能';
  // 取第一条含数字的成果句作为亮点
  const pool=[];
  (v.experiences||[]).forEach(e=>{ if(e.desc) pool.push(...e.desc.split(/[。\n；;]/)); });
  (v.projects||[]).forEach(p=>{
    if(p.results) pool.push(...p.results.split(/[。\n；;]/));
    if(p.actions) pool.push(...p.actions.split(/[。\n；;]/));
  });
  let best=(pool.find(x=>/\d/.test(x))||'').trim();
  if(best.length>60) best=best.slice(0,58)+'…';
  const edu=(v.education&&v.education[0])||{};
  let s;
  if(stage==='social'){
    const yrs=b.years||'X 年';
    s=`${yrs}${role}经验，专注${skillStr}相关方向；`
      +(best?`${best}；`:'')
      +'熟悉业务节奏与跨团队协作，能在压力下稳定交付，注重结果与复盘。';
  }else{
    const sch=(edu.school||b.school||'');
    const maj=(edu.major||b.major||'');
    s=`${sch}${maj?maj+'专业':''}应届生，掌握${skillStr}；`
      +(best?`${best}；`:'')
      +'有完整的项目落地经验，学习能力强，能快速融入团队开发流程。';
  }
  v.summary=s; saveState(); renderAll();
  toast('已根据简历生成自我评价草稿，请微调后使用 ✓');
}

/* ================= 一键自动改简历（内置离线引擎） ================= */
/* 单句改写：弱动词强化 + 长句拆分 + 量化占位 */
function improveSentence(text){
  let t=(text||'').trim();
  if(!t) return {text:'', changed:false, tags:[]};
  const tags=[];
  const before=t;
  // 1) 长段按 ；。折行（超过 90 字且无换行）
  if(t.length>90 && !/\n/.test(t)){ t=t.replace(/([。；;])\s*/g,'$1\n').trim(); tags.push('断句'); }
  // 2) 子句首弱动词 → 强动词
  let weakFixed=0;
  WEAK_VERBS.forEach(w=>{
    const re=new RegExp('(^|[。；;\\n])\\s*'+w.w);
    if(re.test(t)){ t=t.replace(new RegExp('(^|[。；;\\n])\\s*'+w.w,'g'), '$1'+w.s.split('/')[0]); weakFixed++; }
  });
  if(weakFixed) tags.push('弱动词强化×'+weakFixed);
  // 3) 空泛词清理（"很多""一些"→ 具体占位）
  if(/很多|一些|大量|若干/.test(t)){ t=t.replace(/很多|一些|大量|若干/g,'X 个').trim(); tags.push('空泛词量化'); }
  // 4) 无量化 → 追加占位提示
  if(!/\d/.test(t) && !/X/.test(t)){ t=t.replace(/[。\s]*$/,'')+'（建议补充量化：如提升 X% / 从 A 到 B）'; tags.push('量化占位'); }
  // 5) 收尾标点
  if(!/[。；\n）]$/.test(t)){ t+='。'; }
  return {text:t, changed:t!==before, tags};
}
function autoOptimizeAll(){
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  if(!confirm('一键自动优化将对全部经历/项目描述执行：断句、弱动词强化、空泛词量化、量化占位，并在需要时生成自我评价。\n\n继续？')){
    closeMore(); return;
  }
  const report=[];
  const stage=getStage(v);
  // 优化前自动备份当前版本（可随时回退）
  const backup=JSON.parse(JSON.stringify(v));
  backup.id=uid(); backup.name='优化前备份 · '+backup.name;
  state.versions.push(backup); saveState(); renderVersions();
  const apply=(arrKey, field, label, nameFn)=>{
    (v[arrKey]||[]).forEach((item,i)=>{
      const r=improveSentence(item[field]);
      if(r.changed){
        report.push({label:label+' · '+(nameFn(item,i)), tags:r.tags});
        item[field]=r.text;
      }
    });
  };
  apply('experiences','desc', stage==='social'?'工作经历':'实践经历', it=>it.org||it.role||'条目');
  apply('projects','actions','项目 · 动作', it=>it.name||'项目');
  apply('projects','results','项目 · 成果', it=>it.name||'项目');
  // 技能描述里的空泛词
  const sk=v.skills.tech||'';
  if(/很多|一些|大量|若干/.test(sk)){ v.skills.tech=sk.replace(/很多|一些|大量|若干/g,'X 项'); report.push({label:'专业技能', tags:['空泛词量化']}); }
  // 自我评价缺失 → 自动生成
  let genSummaryFlag=false;
  if(!v.summary){ genSummary(); genSummaryFlag=true; report.push({label:'自我评价', tags:['根据简历自动生成']}); }
  saveState(); renderAll(); closeMore();
  // 渲染报告
  const body=document.getElementById('optReportBody');
  if(body){
    if(!report.length){
      body.innerHTML='<p style="font-size:13px;color:var(--muted)">当前简历已较精炼，没有需要自动修改的条目 👍<br>可查看右侧「简历体检」的优先建议继续打磨。</p>';
    }else{
      body.innerHTML=`<p style="font-size:13px;margin:0 0 8px">共自动修改 <b style="color:var(--accent)">${report.length}</b> 处${genSummaryFlag?'（含自动生成自我评价）':''}，请逐条核对事实后微调：</p>`
        +'<ul style="padding-left:18px;margin:0">'+report.map(r=>`<li style="margin:5px 0"><b>${esc(r.label)}</b>　${r.tags.map(t=>`<span style="font-size:11px;color:var(--accent);border:1px solid var(--line);border-radius:8px;padding:1px 7px;margin-right:4px;display:inline-block">${esc(t)}</span>`).join('')}</li>`).join('')+'</ul>'
        +'<p style="font-size:12px;color:var(--muted);margin:10px 0 0">提示：量化占位（X）需替换为真实数字；改动均基于原文事实，未新增经历。</p>';
    }
  }
  document.getElementById('optReportModal').classList.add('show');
  toast('自动优化完成：修改 '+report.length+' 处 ✓');
}
function closeOptReport(){ document.getElementById('optReportModal').classList.remove('show'); }

/* ================= 投递助手（整合 loks666/get_jobs 配置流程） ================= */
const APPLY_KEYWORDS={
  backend:['Java','后端开发','SpringBoot','微服务','服务端'],
  frontend:['前端开发','Vue','React','小程序','TypeScript'],
  test:['软件测试','自动化测试','测试开发','Selenium','Python'],
  ops:['运维工程师','DevOps','SRE','Kubernetes','Linux'],
  algo:['算法工程师','机器学习','深度学习','NLP','CV'],
  embedded:['嵌入式软件','C++','单片机','驱动开发','RTOS'],
  product:['产品经理','产品设计','需求分析','B端产品'],
  admin:['人力资源','行政专员','财务会计','HRBP','招聘']
};
function genKeywords(){
  const v=getActiveVer();
  const roleId=(v&&v.roleId)||'backend';
  const base=APPLY_KEYWORDS[roleId]||APPLY_KEYWORDS.backend;
  // 从简历技能中补充 2 个关键词
  const skills=(v&&v.skills.tech||'').split(/[；;。\n,，]/).map(s=>s.trim()).filter(s=>s.length>=2&&s.length<=12);
  const extra=skills.filter(s=>!base.some(k=>s.includes(k)||k.includes(s))).slice(0,2);
  document.getElementById('apKeywords').value=[...base,...extra].join('\n');
  toast('已根据简历生成投递关键词 ✓');
}
function genSayHi(){
  const v=getActiveVer(); if(!v) return;
  const stage=getStage(v);
  const role=roleName(v.roleId)||'目标岗位';
  const kw=(document.getElementById('apKeywords').value||'').split('\n').map(s=>s.trim()).filter(Boolean);
  const skills=(v.skills.tech||'').split(/[；;。\n]/).map(s=>s.replace(/^(熟练|精通|掌握|熟悉|能|会)/,'').trim()).filter(s=>s.length>1).slice(0,3);
  const skillStr=skills.length?skills.join('、'):(kw.slice(0,3).join('、')||'相关技术');
  const pool=[];
  (v.experiences||[]).forEach(e=>{ if(e.desc) pool.push(...e.desc.split(/[。\n；;]/)); });
  (v.projects||[]).forEach(p=>{ if(p.results) pool.push(...p.results.split(/[。\n；;]/)); });
  let best=(pool.find(x=>/\d/.test(x))||'').trim();
  if(best.length>50) best=best.slice(0,48)+'…';
  const edu=(v.education&&v.education[0])||{};
  let s;
  if(stage==='social'){
    const yrs=v.basic?.years||'X 年';
    s=`您好！我有${yrs}${role}经验，专注${skillStr}方向；`+(best?`${best}。`:'')+`看到贵司该岗位与我的经历非常匹配，期待与您进一步沟通，可随时发送完整简历，谢谢！`;
  }else{
    const sch=edu.school||v.basic?.school||'';
    const maj=edu.major||'';
    s=`您好！我是${sch}${maj?maj+'专业':''}应届生，掌握${skillStr}；`+(best?`${best}。`:'')+`对贵司该岗位非常感兴趣，学习能力强、可尽快到岗，期待与您进一步沟通，谢谢！`;
  }
  document.getElementById('apSayHi').value=s;
  toast('已根据简历生成打招呼语 ✓');
}
function applyPlatforms(){
  const p=[];
  if(document.getElementById('pBoss')?.checked) p.push('boss');
  if(document.getElementById('pLiepin')?.checked) p.push('liepin');
  if(document.getElementById('p51')?.checked) p.push('job51');
  if(document.getElementById('pZhilian')?.checked) p.push('zhilian');
  return p.length?p:['boss','liepin'];
}
function buildEnv(){
  const city=document.getElementById('apCity').value.trim();
  const salary=document.getElementById('apSalary').value.trim();
  const kw=(document.getElementById('apKeywords').value||'').split('\n').map(s=>s.trim()).filter(Boolean).join('、');
  const sayHi=document.getElementById('apSayHi').value.trim();
  const platforms=applyPlatforms();
  const v=getActiveVer();
  const env=[
    '# ============ get_jobs 环境配置（由 简历工坊 生成） ============',
    '# 打招呼语（Boss 直聘使用；猎聘需在猎聘 App 中设置）',
    `sayHi=${sayHi||'您好，我对贵司该岗位很感兴趣，期待与您沟通！'}`,
    '',
    '# ===== 企业微信推送（可选） =====',
    'HOOK_URL=https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=your_key_here',
    '',
    '# ===== AI 配置（仅 get_jobs 工具自身使用；ResumeCraft 不调用；不需要可留空） =====',
    'BASE_URL=https://api.openai.com',
    'API_KEY=',
    'MODEL=gpt-5-nano',
    '',
    '# ===== 投递偏好（网页端 http://localhost:8888 可视化配置更方便） =====',
    `platforms=${platforms.join(',')}`,
    city?`city=${city}`:'# city=（填写目标城市）',
    kw?`keywords=${kw}`:'# keywords=（填写投递关键词）',
    salary?`salary=${salary}`:'# salary=（填写期望薪资）',
    '# 黑名单（网页端可维护，投递结束后自动更新）',
    '# companyBlacklist='
  ].join('\n');
  document.getElementById('apEnv').value=env;
  toast('.env 已生成 ✓ 复制到 get_jobs 项目根目录');
}
/* copyText defined later */
function copyEnv(){ const t=document.getElementById('apEnv').value; if(!t.trim()){toast('请先点击「生成 .env 配置」');return;} copyText(t,'.env 已复制 ✓'); }
function copySayHi(){ const t=document.getElementById('apSayHi').value; if(!t.trim()){toast('请先生成打招呼语');return;} copyText(t,'打招呼语已复制 ✓'); }
function downloadEnv(){
  const t=document.getElementById('apEnv').value;
  if(!t.trim()){ toast('请先点击「生成 .env 配置」'); return; }
  const blob=new Blob([t],{type:'text/plain'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='.env'; a.click();
  URL.revokeObjectURL(a.href);
  toast('.env 已下载 ✓');
}
function openApplyHelper(){
  document.getElementById('applyModal').classList.add('show');
  const v=getActiveVer();
  if(v && v.basic && v.basic.city) document.getElementById('apCity').value=v.basic.city;
  if(!(document.getElementById('apKeywords').value||'').trim()) genKeywords();
  if(!(document.getElementById('apSayHi').value||'').trim()) genSayHi();
  if(!(document.getElementById('apEnv').value||'').trim()) buildEnv();
}
function closeApplyHelper(){ document.getElementById('applyModal').classList.remove('show'); }

