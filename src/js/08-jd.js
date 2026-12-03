/* ---------------- JD 关键词匹配（对标求职社区高频需求） ---------------- */
const JD_STOP = new Set(['的','了','和','与','或','等','及','有','对','在','中','为','并','可','能','会','要','需','熟悉','了解','掌握','优先','具备','经验','能力','相关','岗位','职责','要求','负责','工作','公司','团队','项目','开发','使用','以及','进行','完成','支持','参与','以上','学历','本科','硕士','应届','生','工作','描述','任职','条件','加分','项','良好','优秀','强','以上','年']);
/* 技能词典：JD 抽词与「简历额外技能」识别共用（借 Reactive Resume ATS 三栏思路） */
const JD_TECH_DICT=[
  'Java','Spring','Spring Boot','Spring Cloud','MyBatis','MyBatis-Plus','Hibernate',
  'MySQL','PostgreSQL','Oracle','MongoDB','Redis','Elasticsearch','ClickHouse',
  'Kafka','RabbitMQ','RocketMQ','消息队列','Nacos','Zookeeper',
  'Docker','Kubernetes','K8s','Jenkins','CI/CD','Git','GitLab','Linux','Nginx',
  'Python','Go','Golang','C++','C#','Rust','PHP','Node.js','NestJS',
  'JavaScript','TypeScript','Vue','React','Angular','Next.js','Vite','Webpack','Tailwind',
  'HTML','CSS','小程序','UniApp','Flutter','Swift','Kotlin',
  '微服务','分布式','高并发','高可用','性能优化','缓存','分库分表','负载均衡',
  '接口开发','RESTful','RPC','gRPC','GraphQL','设计模式','数据结构','算法',
  '单元测试','集成测试','自动化测试','接口测试','性能测试','测试用例','Selenium','JMeter','pytest','Postman',
  '数据分析','机器学习','深度学习','NLP','推荐系统','特征工程','SQL','Hadoop','Spark','Flink',
  '需求分析','PRD','项目管理','敏捷','Scrum','Axure','Figma','原型',
  '产品运营','用户增长','数据分析','竞品分析','AB测试',
  'HR','招聘','绩效','劳动法','Excel','财务分析','报销','审计'
];
function extractJdKeywords(text, limit){
  limit=limit||32;
  const raw=(text||'').replace(/\s+/g,' ');
  const rawL=raw.toLowerCase();
  const out=new Set();
  JD_TECH_DICT.forEach(k=>{ if(rawL.includes(k.toLowerCase())) out.add(k); });
  // English identifiers
  (raw.match(/[A-Za-z][A-Za-z0-9+.#/-]{2,24}/g)||[]).forEach(w=>{
    const k=w.replace(/^[./-]+|[./-]+$/g,'');
    if(k.length<2||k.length>24) return;
    if(/^(the|and|for|with|our|you|your|are|will|has|have|this|that|from|work|team|job|role|years|plus|etc)$/i.test(k)) return;
    out.add(k);
  });
  // Chinese: scan dictionary-like 2-8 char windows that look like tech/job terms
  const CN_KEEP=/[一-龥]/;
  const CN_BAD=/^(熟悉|了解|掌握|具备|优先|相关|经验|能力|负责|开发|使用|工作|公司|团队|项目|进行|完成|支持|参与|要求|职责|任职|条件|学历|应届|良好|优秀|沟通|学习|抗压|认真|细致|以上|以下|能够|可以|以及|包括|具有|较强|较好|良好|优先考虑|加分项|工作内容|岗位职责|任职要求|我们|你们|他们|这个|那个|一个|一些|各种|相关工作|相关经验|相关项目|相关技术|技术栈|加分|项|的|了|和|与|或|等|及|有|对|在|中|为|并|可|能|会|要|需|年|人|天|月)$/i;
  // pull candidate phrases after common prefixes
  const phraseRe=/(?:熟悉|了解|掌握|精通|使用|基于|关于)([一-龥A-Za-z+.#\/]{2,16})/g;
  let m;
  while((m=phraseRe.exec(raw))){
    const seg=m[1];
    if(seg.length>=2 && !CN_BAD.test(seg)) out.add(seg);
  }
  // standalone Chinese tokens 2-6 that appear in a curated allow-list style (tech-like)
  (raw.match(/[一-龥]{2,6}/g)||[]).forEach(w=>{
    if(CN_BAD.test(w)) return;
    if(/技术|开发|测试|运维|算法|数据|服务|接口|系统|架构|框架|引擎|平台|并发|分布式|微服务|缓存|消息|容器|部署|监控|日志|安全|性能|优化|设计|模式|结构|分析|挖掘|模型|训练|需求|产品|运营|项目|管理|财务|人力|招聘|审计|办公|文档|流程/.test(w)) out.add(w);
  });
  // rank
  const freq={};
  out.forEach(k=>{
    const re=new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');
    freq[k]=(raw.match(re)||[]).length + (k.length>=4?0.5:0);
  });
  return Array.from(out).sort((a,b)=> (freq[b]-freq[a]) || (b.length-a.length)).slice(0,limit);
}

function resumeTextBlob(v, mode){
  const parts=[];
  if(mode!=='skill'){
    (v.experiences||[]).forEach(e=>parts.push(e.org,e.role,e.desc));
    (v.projects||[]).forEach(p=>parts.push(p.name,p.role,p.tech,p.goal,p.actions,p.results));
  }
  if(mode!=='proj'){
    parts.push(v.skills&&v.skills.tech, v.skills&&v.skills.certs, v.skills&&v.skills.office);
  }
  if(mode==='all'){
    parts.push(v.summary, v.basic&&v.basic.school, v.basic&&v.basic.major);
    (v.education||[]).forEach(e=>parts.push(e.courses,e.honors));
  }
  return parts.filter(Boolean).join(' ');
}
/* 从简历文本识别「技能词」（词典命中 + 英文标识符），用于第三栏「额外优势」。
 * 只取结构化技能词，避免把普通叙述词当技能。 */
function extractResumeSkills(blob){
  const raw=(blob||'');
  const rawL=raw.toLowerCase();
  const out=new Set();
  JD_TECH_DICT.forEach(k=>{ if(rawL.includes(k.toLowerCase())) out.add(k); });
  (raw.match(/[A-Za-z][A-Za-z0-9+.#/-]{2,24}/g)||[]).forEach(w=>{
    const k=w.replace(/^[./-]+|[./-]+$/g,'');
    if(k.length<2||k.length>24) return;
    if(/^(the|and|for|with|our|you|your|are|will|has|have|this|that|from|work|team|job|role|years|plus|etc)$/i.test(k)) return;
    out.add(k);
  });
  return out;
}
function toggleJdPanel(force){
  const el=document.getElementById('jdPanel'); if(!el) return;
  const open = force===undefined ? el.style.display==='none' : !!force;
  el.style.display = open?'block':'none';
  if(open){
    const ta=document.getElementById('jdText');
    if(ta){ ta.focus(); }
    el.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
}
function clearJd(){
  const ta=document.getElementById('jdText'); if(ta) ta.value='';
  const r=document.getElementById('jdResult'); if(r) r.innerHTML='';
}
function runJdMatch(fromWorkbench){
  if(fromWorkbench){
    const src=document.getElementById('liqJdText');
    const dst=document.getElementById('jdText');
    if(src&&dst) dst.value=src.value;
    const srcMode=document.getElementById('liqJdMode');
    const dstMode=document.getElementById('jdMode');
    if(srcMode&&dstMode) dstMode.value=srcMode.value;
  }
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  const ta=document.getElementById('jdText');
  const jd=(ta&&ta.value||'').trim();
  if(!jd){ toast('请先粘贴岗位 JD'); return; }
  const mode=(document.getElementById('jdMode')||{}).value||'all';
  const kws=extractJdKeywords(jd, 36);
  const blob=resumeTextBlob(v, mode);
  const blobL=blob.toLowerCase();
  const hits=[], misses=[];
  kws.forEach(k=>{
    if(blobL.includes(k.toLowerCase())) hits.push(k); else misses.push(k);
  });
  const total=kws.length||1;
  const score=Math.round(hits.length/total*100);
  const tone=score>=70?'#16a085':score>=45?'#e67e22':'#e74c3c';
  // 第三栏「额外优势」：简历有、JD 未提的可迁移技能（借 Reactive Resume ATS）
  const t=window.t||function(k,fb){return fb;};
  const jdSet=new Set(kws.map(k=>k.toLowerCase()));
  const extras=Array.from(extractResumeSkills(blob))
    .filter(k=>!jdSet.has(k.toLowerCase()))
    .sort((a,b)=>b.length-a.length).slice(0,18);
  const el=document.getElementById('jdResult');
  if(!el) return;
  // 先拼好各栏 HTML，避免模板字面量深层嵌套（build 拼接后在部分引擎下解析异常）
  const hitHtml = hits.length
    ? hits.map(k=>'<span class="kw hit">'+esc(k)+'</span>').join('')
    : '<span style="color:var(--muted)">'+t('jd.res.none','无')+'</span>';
  const missHtml = misses.length
    ? misses.map(k=>'<span class="kw miss">'+esc(k)+'</span>').join('')
    : '<span style="color:var(--muted)">'+t('jd.res.none2','无，很棒')+'</span>';
  const extraHtml = extras.length
    ? extras.map(k=>'<span class="kw extra">'+esc(k)+'</span>').join('')
    : '<span style="color:var(--muted)">'+t('jd.res.none3','暂未识别到额外技能')+'</span>';
  const fixBtnHtml = misses.length
    ? '<div style="margin-top:8px"><button class="row-btn" onclick="suggestJdFix()">'+t('jd.res.fixBtn','一键把缺词写入润色建议')+'</button></div>'
    : '';
  el.innerHTML=`
    <div style="display:flex;align-items:center;gap:10px">
      <div class="score-ring" style="background:${tone}">${score}</div>
      <div style="flex:1;min-width:0">
        <b>${t('jd.res.hitCount','关键词命中')} ${hits.length}/${kws.length}</b>
        <div class="bar"><i style="width:${score}%"></i></div>
        <span style="color:var(--muted)">${score>=70?'匹配度较好，可再补强弱项':score>=45?'建议把缺词自然写进项目/技能':'缺词较多，重点补技能栈与项目描述'}</span>
      </div>
    </div>
    <div style="margin-top:8px"><b>${t('jd.res.hit','已命中')}：</b>${hitHtml}</div>
    <div style="margin-top:6px"><b>${t('jd.res.miss','未覆盖')}：</b>${missHtml}</div>
    <div style="margin-top:6px"><b>${t('jd.res.extra','额外优势')}：</b>${extraHtml}</div>
    <div style="margin-top:4px;font-size:11px;color:var(--muted)">${t('jd.res.extraHint','额外优势 = 你具备、但该 JD 未要求的技能，投递其他岗位时可作为差异化亮点保留。')}</div>
    ${fixBtnHtml}
  `;
  const liqRes=document.getElementById('liqJdResult');
  if(liqRes) liqRes.innerHTML=el.innerHTML;
  toast('JD 匹配完成：'+score+' 分');
}
function suggestJdFix(){
  const ta=document.getElementById('jdText'); const jd=(ta&&ta.value||'').trim();
  if(!jd) return;
  const v=getActiveVer();
  const kws=extractJdKeywords(jd, 36);
  const blob=resumeTextBlob(v,'all').toLowerCase();
  const misses=kws.filter(k=>!blob.includes(k.toLowerCase())).slice(0,8);
  if(!misses.length){ toast('缺词为空，无需补充'); return; }
  const inp=document.getElementById('polishPrompt');
  if(inp) inp.value = '补充关键词：'+misses.join('、');
  toast('已写入润色输入框，点「润色」应用');
}

/* ---------------- 页数估算（对标“一页简历”共识） ---------------- */
function estimatePages(){
  const sheet=document.getElementById('sheet'); if(!sheet) return 1;
  // 297mm minus ~28mm padding ≈ 269mm content; 1px ≈ 0.2646mm at 96dpi
  const h=sheet.scrollHeight;
  const pagePx = (297-28)/0.264583;
  return Math.max(1, Math.ceil(h/pagePx - 0.05));
}
function renderPageBadge(){
  const el=document.getElementById('pageBadge'); if(!el) return;
  const v=getActiveVer(); if(!v){ el.innerHTML=''; return; }
  const pages=estimatePages();
  const warn = pages>1;
  el.innerHTML=`
    <span class="pill">预计 <b class="${warn?'warn':'ok'}">${pages}</b> 页 ${warn?'（校招/社招通常建议 1 页）':'✓'}</span>
    <span class="pill">字号 ${settings.fontScale||100}% · ${settings.density==='tight'?'紧凑':settings.density==='loose'?'宽松':'标准'}</span>
  `;
}

/* ---------------- 一页自动适配（借鉴 OpenResume smart spacing engine，纯前端零依赖） ----------------
 * 思路：复用现有 estimatePages() / setFontScale() / setDensity()，
 * 异步逐步收紧字号 → 行距，每步等 DOM 重排后再测页数，直到恰好 1 页或到底。
 * 不改内容、不隐藏模块（避免伤 ATS 与信息完整性），只动排版参数。
 */
let __fitRunning=false;
async function autoFitOnePage(){
  if(__fitRunning) return;
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  const t=window.t||function(k,fb){return fb;};
  if(estimatePages()<=1){ toast(t('fit.already','已经是一页，无需适配')); return; }
  __fitRunning=true;
  const btn=document.getElementById('fitBtn');
  if(btn){ btn.disabled=true; btn.textContent=t('fit.running','适配中…'); }
  const steps=[];
  const wait=(ms)=>new Promise(r=>setTimeout(r,ms));
  const origFont=settings.fontScale||100, origDensity=settings.density||'normal';

  // 1) 逐档降字号（→ 85）
  const scales=[100,95,90,85];
  for(const s of scales){
    if(estimatePages()<=1) break;
    if((settings.fontScale||100)>s){
      setFontScale(s); steps.push(t('fit.step.font','字号 ')+' '+s+'%');
      await wait(120);
    }
  }
  // 2) 仍超页 → 行距改紧凑
  if(estimatePages()>1 && settings.density!=='tight'){
    setDensity('tight'); steps.push(t('fit.step.density','行距紧凑'));
    await wait(120);
  }
  // 3) 紧凑下再兜底降一档字号
  if(estimatePages()>1 && (settings.fontScale||100)>85){
    setFontScale(85); steps.push(t('fit.step.font','字号 ')+' 85%');
    await wait(120);
  }

  const pages=estimatePages();
  __fitRunning=false;
  if(btn){ btn.disabled=false; btn.textContent=t('fit.btn','一页适配'); }
  if(pages<=1){
    toast(t('fit.done','已适配到一页')+'（'+steps.join(' → ')+'）');
  }else{
    setFontScale(origFont); setDensity(origDensity);
    toast(t('fit.fail','内容较多，最紧排版仍约 ')+pages+t('fit.fail.tail',' 页；已还原排版，建议精简与目标岗位无关的经历'));
  }
}

/* ---------------- 排版微调 UI（注入基本信息卡底部） ---------------- */
function renderKnobs(){
  return `
  <div class="section-label">排版微调 <span style="text-transform:none;font-weight:400;letter-spacing:0">（实时作用于预览）</span></div>
  <div class="knob-row">
    <label>字号
      <select onchange="setFontScale(this.value)">
        ${[90,95,100,105,110,115].map(n=>`<option value="${n}" ${(settings.fontScale||100)===n?'selected':''}>${n}%</option>`).join('')}
      </select>
    </label>
    <label>行距
      <select onchange="setDensity(this.value)">
        <option value="tight" ${settings.density==='tight'?'selected':''}>紧凑</option>
        <option value="normal" ${!settings.density||settings.density==='normal'?'selected':''}>标准</option>
        <option value="loose" ${settings.density==='loose'?'selected':''}>宽松</option>
      </select>
    </label>
    <button id="fitBtn" class="row-btn" data-i18n="fit.btn" onclick="autoFitOnePage()" style="margin-left:6px">一页适配</button>
  </div>
  <div class="knob-row" style="margin-top:8px">
    <span style="font-size:11px;color:var(--muted)">模块显隐</span>
    ${[['courses','核心课程'],['honors','荣誉竞赛'],['politics','政治面貌'],['age','年龄'],['office','办公能力'],['skillBars','技能条形图']].map(([k,label])=>{
      const on=!(settings.show && settings.show[k]===false);
      return `<span class="toggle-chip ${on?'on':''}" onclick="toggleShow('${k}')">${on?'✓ ':''}${label}</span>`;
    }).join('')}
  </div>`;
}

/* ---------------- STAR 一键结构化 ---------------- */
function applyStarToProjects(){
  const v=getActiveVer(); if(!v){ toast('暂无数据'); return; }
  let changed=0;
  v.projects.forEach(p=>{
    const hasGoal=p.goal&&p.goal.trim();
    const hasAct=p.actions&&p.actions.trim();
    const hasRes=p.results&&p.results.trim();
    if(!hasGoal && hasAct){
      p.goal='围绕目标用户/业务问题展开（请补充背景）。'; changed++;
    }
    if(hasAct && !/[。；;\n]/.test(p.actions) && p.actions.length>40){
      p.actions=p.actions.replace(/([，,])/g,'$1').replace(/；/g,'。\n');
      changed++;
    }
    if(hasAct && !hasRes){
      p.results='（请补充可量化结果：性能/效率/覆盖/收益）'; changed++;
    }
  });
  v.experiences.forEach(e=>{
    if(e.desc && e.desc.length>30 && !/\d/.test(e.desc)){
      e.desc=e.desc.replace(/[。\s]*$/,'') + '；结果可量化为（请补充数字）。';
      changed++;
    }
  });
  saveState(); renderAll();
  toast(changed? '已按 STAR/FAB 补全 '+changed+' 处占位，记得改成真实数据' : '结构已较完整');
}

/* ---------------- 列表拖拽排序 ---------------- */
function bindListDnD(){
  document.querySelectorAll('.list-item').forEach(item=>{
    const handle=item.querySelector('.drag-handle');
    if(!handle) return;
    handle.addEventListener('mousedown', ()=>{ item.draggable=true; });
    item.addEventListener('dragstart', ev=>{
      item.classList.add('dragging');
      ev.dataTransfer.effectAllowed='move';
      try{ ev.dataTransfer.setData('text/plain', item.dataset.idx||''); }catch(e){ console.warn("[ResumeCraft] ", e); }
    });
    item.addEventListener('dragend', ()=>{
      item.classList.remove('dragging');
      item.draggable=false;
      document.querySelectorAll('.list-item').forEach(x=>x.classList.remove('drag-over'));
    });
    item.addEventListener('dragover', ev=>{ ev.preventDefault(); item.classList.add('drag-over'); });
    item.addEventListener('dragleave', ()=>item.classList.remove('drag-over'));
    item.addEventListener('drop', ev=>{
      ev.preventDefault(); item.classList.remove('drag-over');
      const from=parseInt((ev.dataTransfer.getData('text/plain')||item.dataset.from||''),10);
      const to=parseInt(item.dataset.idx||'0',10);
      if(isNaN(from)||isNaN(to)||from===to) return;
      reorderArr(item.dataset.arr, from, to);
    });
  });
}
function reorderArr(key, from, to){
  const v=getActiveVer(); if(!v||!v[key]) return;
  const arr=v[key];
  if(from<0||to<0||from>=arr.length||to>=arr.length) return;
  const [it]=arr.splice(from,1);
  arr.splice(to,0,it);
  saveState(); renderEditor(); renderPreview(); renderDiag();
  toast('已调整顺序');
}

/* ---------------- 快捷键 ---------------- */
function showShortcuts(){
  var lines = ['快捷键','Ctrl/Cmd + S  保存','Ctrl/Cmd + P  导出 PDF','Ctrl/Cmd + Enter  智能润色','Esc  关闭弹窗','','顶栏「工作台」：模板库/例句/导出/模块/投递'];
  alert(lines.join(String.fromCharCode(10)));
}

document.addEventListener('keydown', function(e){
  const meta=e.metaKey||e.ctrlKey;
  if(meta && (e.key==='s'||e.key==='S')){ e.preventDefault(); saveNow(); return; }
  if(meta && (e.key==='p'||e.key==='P')){ e.preventDefault(); printResume(); return; }
  if(meta && e.key==='Enter'){ e.preventDefault(); runPolish(); return; }
});

