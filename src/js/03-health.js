/* ---------------- 简历体检（借鉴超级简历多维度评分，离线规则） ---------------- */
function computeHealth(v){
  const stage=getStage(v);
  const b=v.basic||{};
  const tips=[];
  // 1 完整性
  const done=computeCompleteness(v);
  const complete=Math.round(Math.min(100, done.length/6*100));
  if(complete<100) tips.push('补全基础栏目：'+['姓名/电话/邮箱','教育背景','项目经历',stage==='social'?'工作经历':'实践经历','专业技能','自我评价'].filter(n=>done.indexOf(n)===-1).slice(0,3).join('、'));
  // 2 量化程度
  const bullets=[];
  (v.experiences||[]).forEach(e=>bullets.push(e.desc));
  (v.projects||[]).forEach(p=>bullets.push(p.actions,p.results));
  const valid=bullets.filter(x=>x&&x.trim().length>10);
  const quantified=valid.filter(x=>/\d/.test(x));
  const quant = valid.length? Math.round(quantified.length/valid.length*100) : 0;
  if(quant<60) tips.push('量化程度不足：把每条成果改写为“数字 + 对比”，如 P99 从 800ms 降至 280ms、覆盖 X 个业务线');
  // 3 动词力度（弱动词检测）
  const weakN=weakVerbCount(bullets.join('\n')+' '+(v.skills.tech||''));
  const verb=Math.max(0,100-weakN*12);
  if(weakN>0) tips.push('检测到 '+weakN+' 处弱动词（负责/参与/协助…），改用“主导 / 搭建 / 治理 / 交付”等强动词，或点每条描述下的「⚡ 优化本条」');
  // 4 精炼度
  let brev=100;
  if((v.summary||'').length>150){ brev-=25; tips.push('自我评价超过 150 字，建议压缩到 2~3 句'); }
  valid.forEach(x=>{ if(x.length>200) brev-=8; });
  brev=Math.max(0,Math.min(100,brev));
  if(brev<80 && (v.summary||'').length<=150) tips.push('个别描述偏长：按“；”折行、每条控制在一个可量化成果');
  // 5 一页排版
  const pages=estimatePages();
  const pageScore = pages<=1?100:(pages===2?65:45);
  if(pages>1) tips.push('当前约 '+pages+' 页：校招/社招均建议 1 页，可用“字号 / 行距 / 模块显隐”压缩，或删减与目标岗位无关的经历');
  // 6 细节规范（错别字/标点混用/空格）
  const issues=textIssues(v);
  const detail=Math.max(0,100-issues.length*12);
  if(issues.length) tips.push('细节规范：'+issues.slice(0,2).join('；')+(issues.length>2?' 等 '+issues.length+' 处，用「一键自动优化」前请先手工修正错别字':''));
  const dims=[
    {name:'完整性', score:complete},
    {name:'量化程度', score:quant},
    {name:'动词力度', score:verb},
    {name:'精炼度', score:brev},
    {name:'一页排版', score:pageScore},
    {name:'细节规范', score:detail}
  ];
  const overall=Math.round(dims.reduce((a,d)=>a+d.score,0)/dims.length);
  return {overall, dims, tips:tips.slice(0,3)};
}
function renderCompleteness(){
  const el = document.getElementById('completeness'); if(!el) return;
  const v = getActiveVer(); if(!v){ el.style.display='none'; return; }
  const {overall, dims, tips} = computeHealth(v);
  const tone = overall>=80?'#16a085' : overall>=55?'#e67e22' : '#e74c3c';
  const stageLabelTxt = STAGE_META[getStage(v)].label;
  const comment = overall>=85?'状态很好，接近可投递水平':overall>=65?'主干已成型，按下方提示继续打磨':overall>=45?'已有骨架，重点补量化与弱动词':'还需补全核心内容，先从完整性和量化入手';
  el.style.display='block';
  el.className='health';
  const b0=v.basic||{};
  const isEmpty = !b0.name && !b0.phone && !(v.projects||[]).some(p=>p.name) && !(v.experiences||[]).some(e=>e.org);
  const cta = isEmpty ? `<div class="health-cta" style="margin-top:8px;display:flex;flex-wrap:wrap;gap:8px">
      <button class="mini-btn" onclick="loadExample()">载入示例先看效果</button>
      <button class="mini-btn" onclick="openImport()">导入已有简历</button>
      <button class="mini-btn" onclick="openWorkbench('health')">打开工作台</button>
    </div>` : '';
  el.innerHTML = `
    <div class="health-head">
      <div class="score-ring" style="background:${tone}"><span class="score-num">${overall}</span></div>
      <div class="sum"><b style="color:var(--ink)">简历体检 · ${stageLabelTxt}</b><br>${isEmpty?'先填写姓名与至少一段项目/经历，右侧预览会实时更新。':comment}${cta}</div>
    </div>
    <div class="health-dims">
      ${dims.map(d=>{
        const cls=d.score>=70?'':(d.score>=45?'warn':'bad');
        return `<div class="dim ${cls}"><b>${d.name}</b> ${d.score}<div class="bar"><i style="width:0%"></i></div></div>`;
      }).join('')}
    </div>
    ${tips.length?`<div class="health-tips"><b>优先处理（按收益排序）</b><ul>${tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}
  `;
  // 灵动动效：分数滚动 + 维度条生长 + 光环
  const ring=el.querySelector('.score-ring');
  ring.style.boxShadow=`0 0 0 5px ${tone}22, 0 4px 14px ${tone}44`;
  const num=el.querySelector('.score-num');
  const from=parseInt(num.textContent,10); const start=isNaN(from)?0:from;
  const t0=performance.now();
  const step=t=>{const p=Math.min(1,(t-t0)/600); num.textContent=Math.round(start+(overall-start)*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); else num.textContent=overall;};
  requestAnimationFrame(step);
  requestAnimationFrame(()=>{
    el.querySelectorAll('.dim .bar>i').forEach((b,i)=>{ b.style.width=dims[i].score+'%'; });
  });
}


/* ---------------- 智能润色（离线规则） ---------------- */
function runPolish(){
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  const inp=document.getElementById('polishPrompt'); const hint=(inp&&inp.value||'').trim();
  let changed=0;
  const weak=['了解','熟悉一下','大概','可能','尽量','学习能力强'];
  // 1) summary：压缩到~120字，弱化空泛词
  if(v.summary){
    let s=v.summary.trim();
    if(s.length>150){ s=s.slice(0,120).replace(/[，、。；;]+$/,'') + '。'; changed++; }
    const before=s;
    s=s.replace(/学习能力强[，,]?\s*/g,'').replace(/能够快速上手/g,'可快速上手');
    if(getStage(v)==='social') s=s.replace(/专业学生[，,]?\s*/g,'');
    if(s!==before){ v.summary=s; changed++; }
  }
  // 2) 经验/项目描述：按分号/句号折行更易读；成果缺数字时提示
  v.experiences.forEach(e=>{ if(e.desc && e.desc.length>90 && !/\n/.test(e.desc)){
    e.desc = e.desc.replace(/([。；;])\s*/g, '$1\n').replace(/\n+/g,'\n').trim(); changed++; } });
  v.projects.forEach(p=>{
    if(p.actions && p.actions.length>120 && !/\n/.test(p.actions)){
      p.actions = p.actions.replace(/([。；;])\s*/g, '$1\n').replace(/\n+/g,'\n').trim(); changed++;
    }
    if(p.results && /\d/.test(p.results)===false && p.results.length>10){
      p.results = p.results.replace(/[。]$/,'') + '（建议补充可量化数字）。';
      changed++;
    }
  });
  // 3) 技能措辞：弱化“了解/基础语法”
  if(v.skills && v.skills.tech){
    let t=v.skills.tech;
    const t2=t.replace(/了解/g,'能使用').replace(/基础语法/g,'基础开发能力');
    if(t2!==t){ v.skills.tech=t2; changed++; }
  }
  // 4) 按岗位关键词补齐一句技能提示（仅当明显缺失）
  const rule=FOCUS_RULES[v.roleId];
  if(rule && v.skills && v.skills.tech){
    const missing=rule.skills.filter(k=>v.skills.tech.indexOf(k)===-1).slice(0,2);
    if(missing.length && hint){
      v.skills.tech = v.skills.tech.replace(/[。\s]*$/,'') + '；能结合' + missing.join('、') + '完成相关开发/协作。';
      changed++;
    }
  }
  // 5) 润色重点写入摘要旁注（去重）
  if(hint && v.summary && v.summary.indexOf(hint)===-1 && v.summary.indexOf('润色重点')===-1){
    v.summary = v.summary.replace(/…$/,'') + '（润色重点：' + hint + '）';
    changed++;
  }
  saveState(); renderAll();
  toast(changed? '已智能润色 '+changed+' 处 ✓（离线规则版）' : '内容已较为精简，无需改动');
}

