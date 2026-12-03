/* ---------------- 导出文件名（姓名-岗位-阶段-日期） ---------------- */
function exportFileName(ext){
  const v=getActiveVer(); const b=(v&&v.basic)||{};
  const role=roleName(v&&v.roleId)||'简历';
  const stage=STAGE_META[getStage(v)].label;
  const d=new Date();
  const ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const name=(b.name||'简历').replace(/\s+/g,'');
  return `${name}-${role}-${stage}.${ext}`;
}

/* ================= 一站式工作台 ================= */
const TEMPLATE_PACKS = [
  { id:'campus-clean', name:'校招·清爽蓝', desc:'教育前置，单栏清爽，适合技术校招网申', stage:'campus', contentTheme:'clean', layout:'single', accent:'#3b6ef6', density:'normal', show:{courses:true,honors:true} },
  { id:'campus-modern', name:'校招·现代紫', desc:'强调色现代感，双栏信息密度更高', stage:'campus', contentTheme:'modern', layout:'two', accent:'#7a5cf6', density:'normal', show:{courses:true,honors:true} },
  { id:'campus-minimal', name:'校招·极简一页', desc:'大留白极简，压缩课程/政治面貌，突出一页', stage:'campus', contentTheme:'minimal', layout:'single', accent:'#16a085', density:'tight', show:{courses:false,politics:false} },
  { id:'social-classic', name:'社招·经典稳重', desc:'衬线经典，工作经历前置，适合传统/国企', stage:'social', contentTheme:'classic', layout:'single', accent:'#2c3e50', density:'normal', show:{courses:false,honors:false} },
  { id:'social-timeline', name:'社招·时间线', desc:'时间线节点，突出职业成长路径', stage:'social', contentTheme:'timeline', layout:'single', accent:'#e67e22', density:'normal', show:{courses:false} },
  { id:'social-sidebar', name:'社招·侧栏深色', desc:'左侧信息栏，技能突出，适合跳槽展示技术栈', stage:'social', contentTheme:'sidebar', layout:'single', accent:'#16a085', density:'normal', show:{courses:false,office:false} },
  { id:'product-magazine', name:'产品/非技术·杂志', desc:'杂志标题块，视觉冲击强，适合产品/运营', stage:'campus', contentTheme:'magazine', layout:'two', accent:'#e74c3c', density:'normal', show:{courses:true} },
  { id:'any-nyt', name:'通用·头条分栏', desc:'报纸标题风，适合需要“记忆点”的跨岗位投递', stage:'social', contentTheme:'nyt', layout:'single', accent:'#c0392b', density:'normal', show:{courses:false} },
  { id:'social-jobboard', name:'社招·招聘平台', desc:'单栏模块化，关键词前置，HR 易扫，对标 Boss 直聘/猎聘', stage:'social', contentTheme:'recruiter', layout:'single', accent:'#0071e3', density:'normal', show:{courses:false,honors:false} }
];

const PHRASE_BANK = [
  // 项目背景
  { cat:'proj', field:'goal', stage:'all', role:'all', title:'项目背景（课程/校园）', text:'针对校园场景中【信息分散/流程繁琐】的问题，设计并实现一套【XX 系统】，服务【N+】同学/老师。' },
  { cat:'proj', field:'goal', stage:'social', role:'backend', title:'项目背景（交易/后台）', text:'支撑日均【N】单交易链路，解决【超时/一致性/性能瓶颈】类问题，保障大促与日常稳定运行。' },
  { cat:'proj', field:'actions', stage:'all', role:'backend', title:'后端核心动作', text:'设计核心数据表与索引；实现鉴权/接口幂等/缓存策略；搭建监控告警与压测脚本，定位并治理慢查询。' },
  { cat:'proj', field:'actions', stage:'all', role:'frontend', title:'前端核心动作', text:'还原设计稿并封装可复用组件；落地状态管理与请求层；优化首屏/懒加载，建立埋点与错误监控。' },
  { cat:'proj', field:'actions', stage:'all', role:'test', title:'测试核心动作', text:'设计等价类/边界值用例；搭建接口自动化与报告；维护缺陷跟踪与回归清单，推动质量门禁。' },
  { cat:'proj', field:'results', stage:'all', role:'all', title:'量化成果模板', text:'核心路径通过率提升至【X%】；接口 P99 从【A ms】降至【B ms】；覆盖【N】个业务场景/【N】条用例。' },
  { cat:'proj', field:'results', stage:'campus', role:'all', title:'校招成果（学习向）', text:'完成【N+】个接口联调与文档；代码通过评审并合入主干；形成可复用组件/脚本被小组采用。' },
  // 经历
  { cat:'exp', field:'desc', stage:'campus', role:'all', title:'实习经历句式', text:'参与【某模块】开发/测试，负责【具体子任务】；使用【技术】完成【产出】，指标【前后对比】。' },
  { cat:'exp', field:'desc', stage:'social', role:'all', title:'工作经历句式（强动词）', text:'主导【模块/专项】；推动【流程/规范/架构】落地；实现【业务指标/稳定性收益】。' },
  { cat:'exp', field:'desc', stage:'social', role:'devops', title:'运维/稳定性句式', text:'负责集群部署与发布流水线；故障定位平均耗时从【A】降至【B】；编制巡检与应急预案，重大故障【N】次→0。' },
  // 技能
  { cat:'skill', field:'tech', stage:'all', role:'backend', title:'后端技能（能做什么）', text:'能用 Java/Spring Boot 开发 REST 接口与定时任务；能编写多表 SQL 与索引优化；能使用 Redis 缓存与 MQ 异步解耦。' },
  { cat:'skill', field:'tech', stage:'all', role:'frontend', title:'前端技能', text:'能用 Vue/React 独立完成中后台页面与组件库封装；能处理响应式与性能优化；会使用 Git/CI 完成工程化交付。' },
  { cat:'skill', field:'tech', stage:'all', role:'test', title:'测试技能', text:'能设计功能/接口用例并输出测试报告；会用 Postman/Pytest 做自动化；能用 SQL 校验数据与定位缺陷。' },
  // 自我评价
  { cat:'summary', field:'summary', stage:'campus', role:'all', title:'校招自我评价', text:'具备扎实的专业基础与完整项目实践，能把课程所学落到可运行系统；注重文档与协作，能快速融入团队开发流程。' },
  { cat:'summary', field:'summary', stage:'social', role:'all', title:'社招自我评价', text:'【N】年【方向】经验，熟悉【核心技术】；具备从需求拆解到上线交付的完整闭环，关注稳定性与可维护性，能推动跨团队协作落地。' }
];

const APP_STATUS = [
  {k:'wish', label:'意向', cls:'s-wish'},
  {k:'apply', label:'已投递', cls:'s-apply'},
  {k:'exam', label:'笔试/测评', cls:'s-exam'},
  {k:'itw', label:'面试中', cls:'s-itw'},
  {k:'offer', label:'Offer', cls:'s-offer'},
  {k:'rej', label:'未通过', cls:'s-rej'}
];
function appStatusMeta(k){ return APP_STATUS.find(s=>s.k===k) || APP_STATUS[0]; }

let wbTab = 'templates';
function openWorkbench(tab){
  wbTab = tab || wbTab || 'health';
  document.getElementById('workbenchModal').classList.add('show');
  document.body.classList.add('wb-aurora');
  renderWorkbench();
}
function closeWorkbench(){ document.getElementById('workbenchModal').classList.remove('show'); }
function setWbTab(t){ wbTab=t; renderWorkbench(); }

/* Lucide-inspired stroke icons（内联 SVG，零依赖） */
function rcIcon(name, size){
  size=size||15;
  const P={
    health:'M22 12h-4l-3 9L9 3l-3 9H2',
    grid:'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
    pen:'M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
    target:'M12 12m-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 12m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
    mail:'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6',
    check:'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
    download:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
    layers:'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
    send:'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
    spark:'M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z',
    save:'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8',
    file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8'
  };
  const d=P[name]||P.spark;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
}
function liqMetrics(){
  const v=getActiveVer();
  const items=v?computeCompleteness(v):[];
  const completeScore=Math.round(items.length/6*100);
  const pages=v?estimatePages():1;
  const apps=(typeof ensureApps==='function')?ensureApps():(state.applications||[]);
  const adv=v?computeHealth(v):{overall:0};
  const score=adv.overall!=null?adv.overall:0;
  const m=document.getElementById('liqMetrics');
  if(!m) return;
  const tone=(n,good,bad)=> n>=good?'good':(n>=bad?'warn':'bad');
  const T=(k,fb)=>(window.t?t(k):fb);
  m.innerHTML=`
    <div class="liq-metric ${tone(completeScore,80,50)}"><b>${completeScore}%</b><span>${T('wb.metric.complete','完成度')}</span></div>
    <div class="liq-metric ${tone(score,80,60)}"><b>${score}</b><span>${T('wb.metric.score','体检分')}</span></div>
    <div class="liq-metric ${pages<=1?'good':'warn'}"><b>${pages}</b><span>${T('wb.metric.pages','页数')}</span></div>
    <div class="liq-metric"><b>${apps.length}</b><span>${T('wb.metric.apps','投递')}</span></div>
    <div class="liq-metric"><b>${(state.versions||[]).length}</b><span>${T('wb.metric.versions','版本')}</span></div>
  `;
}

function renderWorkbench(){
  const tabsEl=document.getElementById('wbTabs');
  const body=document.getElementById('wbBody');
  if(!tabsEl||!body) return;
  // 标签文案走 t() 点分键，切换语言时重渲染即可生效（勿写死中文）
  const T = (k, fb) => (window.t ? t(k) : fb);
  const tabs=[
    ['health', rcIcon('health'), T('wb.tab.health','智能体检')],
    ['templates', rcIcon('grid'), T('wb.tab.templates','模板库')],
    ['phrases', rcIcon('pen'), T('wb.tab.phrases','例句助手')],
    ['jd', rcIcon('target'), T('wb.tab.jd','JD 匹配')],
    ['cover', rcIcon('mail'), T('wb.tab.cover','求职信')],
    ['interview', rcIcon('check'), T('wb.tab.interview','面试清单')],
    ['export', rcIcon('download'), T('wb.tab.export','导出产出')],
    ['modules', rcIcon('layers'), T('wb.tab.modules','模块编排')],
    ['track', rcIcon('send'), T('wb.tab.track','投递记录')]
  ];
  tabsEl.innerHTML = tabs.map(([k,ic,l])=>`<button class="liq-tab ${wbTab===k?'active':''}" onclick="setWbTab('${k}')"><span class="ic" aria-hidden="true">${ic}</span><span>${l}</span></button>`).join('');
  liqMetrics();
  if(wbTab==='health') body.innerHTML=renderHealthTab();
  else if(wbTab==='templates') body.innerHTML=wrapLiq(renderTplTab());
  else if(wbTab==='phrases') body.innerHTML=wrapLiq(renderPhraseTab());
  else if(wbTab==='jd') body.innerHTML=renderJdTab();
  else if(wbTab==='cover') body.innerHTML=renderCoverTab();
  else if(wbTab==='interview') body.innerHTML=renderInterviewTab();
  else if(wbTab==='export') body.innerHTML=wrapLiq(renderExportTab());
  else if(wbTab==='modules') body.innerHTML=wrapLiq(renderModulesTab());
  else body.innerHTML=wrapLiq(renderTrackTab());
}
function wrapLiq(html){
  return `<div class="liq-card">${html}</div>`;
}

/* ===== 智能体检 ===== */
function computeHealthChecklist(v){
  if(!v) return {score:0,checks:[]};
  const b=v.basic||{};
  const checks=[];
  const add=(ok,title,detail)=>checks.push({ok,title,detail});
  const items=v?computeCompleteness(v):[];
  const completeScore=Math.round(items.length/6*100);
  add(!!(b.name&&b.phone&&b.email),'联系方式完整','姓名 / 电话 / 邮箱是 HR 第一眼信息');
  add(!!b.school,'教育信息齐全','院校与专业影响初筛');
  add(v.projects.some(p=>p.name&&p.actions),'项目经历可展开','技术岗建议 1-2 个 STAR 项目');
  add(v.experiences.some(e=>e.org&&e.desc),(getStage(v)==='social'?'工作经历':'实践经历')+'有内容', getStage(v)==='social'?'社招核心竞争力':'校招加分项');
  add(!!(v.skills&&v.skills.tech),'专业技能已填写','用“能做什么”代替“了解”');
  add(!!(v.summary&&v.summary.length>=20),'自我评价到位','2~3 句讲清定位与亮点');
  const metricRe=/\d/;
  add(metricRe.test((v.projects||[]).map(p=>p.results).join(' ')+' '+(v.experiences||[]).map(e=>e.desc).join(' ')),'成果可量化','性能/效率/覆盖/人数等数字更可信');
  add(!!(b.github||b.portfolio||b.blog), getStage(v)==='social'?'作品/作品集可查':'GitHub/作品可查','技术岗尤其加分');
  if(getStage(v)==='campus') add(!!b.gradYear,'毕业年份明确','应届身份识别');
  else add(!!(b.years&&b.city),'社招意向清晰','工作年限 + 期望城市');
  const pages=estimatePages();
  add(pages<=1,'篇幅约 1 页','多数校招/初中级社招偏好一页');
  const listScore=Math.round(checks.filter(c=>c.ok).length/checks.length*100);
  return {score:listScore,checks,completeScore};
}
function renderHealthTab(){
  const v=getActiveVer();
  if(!v) return `<div class="liq-card"><h4>暂无简历数据</h4></div>`;
  const adv=computeHealth(v);
  const list=computeHealthChecklist(v);
  const score=adv.overall!=null?adv.overall:list.score;
  const tone=score>=80?'green':score>=60?'warn':'bad';
  const items=computeCompleteness(v);
  const completeScore=list.completeScore!=null?list.completeScore:Math.round(items.length/6*100);
  return `
  <div class="liq-card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
    <div class="liq-score"><b>${score}</b><span>综合分</span></div>
    <div style="flex:1;min-width:200px">
      <h4 style="margin:0 0 4px">简历智能体检</h4>
      <p style="margin:0 0 8px">完成度 ${completeScore}% · 阶段 ${STAGE_META[getStage(v)].label} · 岗位 ${roleName(v.roleId)||'未选'}</p>
      <div class="liq-bar"><i style="width:${score}%"></i></div>
      <div class="liq-row">
        <span class="liq-pill ${tone}">${score>=80?'状态优秀':score>=60?'可再打磨':'需要补强'}</span>
        <button class="liq-btn" onclick="closeWorkbench();autoOptimizeAll()">一键自动优化</button>
        <button class="liq-btn primary" onclick="setWbTab('jd')">去 JD 匹配</button>
        <button class="liq-btn" onclick="setWbTab('cover')">生成求职信</button>
      </div>
    </div>
  </div>
  <div class="liq-card">
    <h4>六维能力（离线规则）</h4>
    <div class="liq-grid">
      ${(adv.dims||[]).map(d=>`
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
            <span>${d.name}</span><b style="color:#fff">${d.score}</b>
          </div>
          <div class="liq-bar" style="margin:0"><i style="width:${d.score}%"></i></div>
        </div>`).join('')}
    </div>
  </div>
  <div class="liq-card">
    <h4>检查清单</h4>
    ${(list.checks||[]).map(c=>`
      <div class="liq-item">
        <span class="liq-pill ${c.ok?'green':'bad'}">${c.ok?'PASS':'TODO'}</span>
        <div style="flex:1"><b style="color:#fff">${c.title}</b><div style="opacity:.65">${c.detail}</div></div>
      </div>`).join('')}
  </div>
  ${(adv.tips&&adv.tips.length)?`<div class="liq-card"><h4>优先建议</h4>${adv.tips.map(t=>`<div class="liq-item"><span class="liq-pill warn">TIP</span><div>${esc(t)}</div></div>`).join('')}</div>`:''}
  <div class="liq-card">
    <h4>下一步行动</h4>
    <div class="liq-row">
      <button class="liq-btn primary" onclick="closeWorkbench();openImport()">导入旧简历</button>
      <button class="liq-btn" onclick="closeWorkbench();loadExample()">载入示例对照</button>
      <button class="liq-btn" onclick="runPolish()">智能润色</button>
      <button class="liq-btn" onclick="applyStarToProjects()">STAR 结构化</button>
      <button class="liq-btn" onclick="openApplyHelper()">投递助手配置</button>
    </div>
  </div>`;
}

/* ===== JD 匹配（工作台内） ===== */
function renderJdTab(){
  return `
  <div class="liq-card">
    <h4>JD 关键词匹配 <span class="liq-pill cyan">JD = 岗位描述</span></h4>
    <p>把招聘要求（Job Description）贴进来：自动抽取关键词 → 对照当前简历统计命中/缺失 → 缺词可一键写入润色建议。适合海投前检查是否写全技能栈，降低被关键词初筛刷掉的概率。</p>
    <textarea id="liqJdText" rows="6" placeholder="把 JD 整段粘贴到这里…">${esc((document.getElementById('jdText')||{}).value||'')}</textarea>
    <div class="liq-row" style="margin-top:8px">
      <button class="liq-btn primary" onclick="runJdMatch(true)">对照简历开始匹配</button>
      <button class="liq-btn" onclick="suggestJdFix()">缺词 → 润色建议</button>
      <button class="liq-btn primary" onclick="createJdTargetedVersion()">一键生成 JD 定制版</button>
      <label style="font-size:11px">侧重
        <select id="liqJdMode" onchange="var m=document.getElementById('jdMode'); if(m) m.value=this.value">
          <option value="all">全文</option><option value="proj">项目/经历</option><option value="skill">技能</option>
        </select>
      </label>
    </div>
    <div id="liqJdResult" style="margin-top:10px">${document.getElementById('jdResult')?document.getElementById('jdResult').innerHTML:''}</div>
  </div>`;
}

/* ===== 求职信 ===== */
function genCoverLetter(){
  const v=getActiveVer(); if(!v){ toast('暂无简历'); return; }
  const b=v.basic||{};
  const role=roleName(v.roleId)||'目标岗位';
  const stage=STAGE_META[getStage(v)].label;
  const skills=(v.skills&&v.skills.tech||'').split(/[、；;，,]/).map(s=>s.trim()).filter(Boolean).slice(0,4);
  const proj=(v.projects||[]).find(p=>p.name&&p.actions)||null;
  const exp=(v.experiences||[]).find(e=>e.org&&e.desc)||null;
  const city=b.city||'贵司所在城市';
  const years=b.years? b.years+'，':'';
  const projLine=proj?`在「${proj.name}」中，${(proj.actions||'').slice(0,60)}…${proj.results?(' '+proj.results.slice(0,40)+'。'):''}`:'';
  const expLine=exp?`曾在「${exp.org}」担任${exp.role||'相关岗位'}，${(exp.desc||'').slice(0,50)}…`:'';
  const letter=`尊敬的招聘负责人：

您好！我是${b.name||'（姓名）'}，${stage}求职者，期望应聘贵司「${role}」岗位（${city}）。${years}

${getStage(v)==='campus'?`我毕业于${b.school||'（院校）'}${b.major?' '+b.major:''}，在校期间重点打磨了与岗位相关的项目与实践。`:`我有${b.years||'多年'}相关经验，长期聚焦${role}方向的业务落地与技术交付。`}

${expLine||''}${projLine?('\n'+projLine):''}

在技能方面，我${skills.length?`较为熟练地使用 ${skills.join('、')} 等相关技术/能力`:'具备岗位所需的基础能力'}，能够较快融入团队并产出结果。我重视沟通协作与结果导向，希望在业务场景中持续交付价值。

附件简历供您审阅，期待有机会进一步沟通。感谢您的时间！

此致
敬礼

${b.name||'（姓名）'}
${b.phone||''}${b.email?' · '+b.email:''}`;
  return letter;
}
function renderCoverTab(){
  return `
  <div class="liq-card">
    <h4>求职信草稿 <span class="liq-pill cyan">离线生成</span></h4>
    <p>根据当前简历数据自动起草，可再按 JD 措辞微调。建议投递邮件正文或网申补充材料使用。</p>
    <textarea id="coverText" rows="14">${esc(genCoverLetter())}</textarea>
    <div class="liq-row" style="margin-top:8px">
      <button class="liq-btn primary" onclick="document.getElementById('coverText').value=genCoverLetter();toast('已重新生成')">重新生成</button>
      <button class="liq-btn" onclick="copyText(document.getElementById('coverText').value)">复制全文</button>
      <button class="liq-btn" onclick="downloadText('cover-letter.txt', document.getElementById('coverText').value)">下载 TXT</button>
    </div>
  </div>`;
}

/* ===== 面试清单 ===== */
const INTERVIEW_QA = {
  backend:[
    {q:'请用 2 分钟介绍一个你最熟的项目', tip:'STAR：背景一句、你的职责、技术方案、量化结果'},
    {q:'接口超时你会怎么排查？', tip:'链路日志 → 慢 SQL / 缓存未命中 → 依赖 RT → 线程池 / GC'},
    {q:'MySQL 索引失效的常见场景？', tip:'函数包列、隐式转换、前导 %、联合索引不最左、优化器选择全表'},
    {q:'如何保证接口幂等？', tip:'唯一业务号 + 状态机 / 去重表 / 幂等令牌'},
    {q:'Redis 用在哪些场景？会有什么坑？', tip:'缓存穿透/击穿/雪崩，一致性，内存与淘汰策略'}
  ],
  frontend:[
    {q:'一次很慢的首屏你怎么优化？', tip:'测指标 → 资源体积/请求 → 渲染阻塞 → 预加载与缓存'},
    {q:'React/Vue 组件为什么会重复渲染？', tip:'引用不稳定、状态位置过高、缺少 memo/useMemo'},
    {q:'如何做移动端适配？', tip:'viewport / rem·vw / 响应式布局 / 安全区'},
    {q:'跨域怎么处理？', tip:'CORS 预检、代理、网关统一出口'},
    {q:'说一个你主导的体验优化', tip:'量化：LCP/CLS、转化率、错误率'}
  ],
  test:[
    {q:'如何设计登录模块的测试用例？', tip:'等价类/边界值/异常/安全，覆盖正向+逆向'},
    {q:'发现一个偶现缺陷怎么处理？', tip:'保留现场、日志/录屏、复现步骤、降低频次假设、回归策略'},
    {q:'接口自动化怎么保证可维护？', tip:'分层、数据工厂、断言可读、失败归因、CI 门禁'},
    {q:'上线前你的质量准入标准？', tip:'用例通过率、缺陷等级、核心链路自动化、回滚预案'}
  ],
  devops:[
    {q:'线上 CPU 飙高如何应急？', tip:'top → 进程 → 线程栈 / 火焰图 → 发布回滚或扩容 → 复盘'},
    {q:'你们如何做发布与回滚？', tip:'灰度、健康检查、监控阈值、一键回滚'},
    {q:'日志怎么设计便于排障？', tip:'traceId、结构化、等级规范、采样与告警'}
  ],
  algo:[
    {q:'讲一个你做过的效果优化', tip:'问题定义、数据、方案对比、离线/在线指标、收益'},
    {q:'如何评估模型是否可以上线？', tip:'离线指标 + 在线 AB + 坏例分析 + 成本'},
    {q:'数据泄漏怎么防？', tip:'时间切分、去重、特征穿越检查'}
  ],
  product:[
    {q:'讲一个你从 0 到 1 的需求', tip:'用户问题、方案取舍、指标、上线结果'},
    {q:'需求被砍你怎么推进？', tip:'利益相关方、数据证据、最小可行方案'},
    {q:'如何定义成功指标？', tip:'北极星 + 过程指标 + 护栏指标'}
  ],
  hr:[
    {q:'请做 1 分钟自我介绍', tip:'身份 + 2 个匹配点 + 求职动机，控制时间'},
    {q:'你的优缺点是什么？', tip:'优点用案例；缺点说改进中的真实点'},
    {q:'为什么选择我们？为什么离职？', tip:'对业务的理解 + 正面叙事，不抱怨前司'},
    {q:'期望薪资与到岗时间？', tip:'结合市场区间给范围；到岗时间明确'}
  ]
};
function roleQKey(rid){
  if(['backend','frontend','test','devops','algo'].includes(rid)) return rid;
  if(rid==='embedded') return 'backend';
  if(rid==='product') return 'product';
  return 'hr';
}
function interviewItems(){
  const v=getActiveVer()||{}; const b=v.basic||{}; const stage=getStage(v);
  const list=[
    {g:'材料', t:'简历 PDF 与 Word 双份已导出', d:'手机/邮箱各存一份'},
    {g:'材料', t:'证件照与作品/GitHub 链接可打开', d:'技术岗必查'},
    {g:'内容', t:'能脱稿讲清 1-2 个项目 STAR', d:'背景-动作-结果'},
    {g:'内容', t:'项目中的数字来源可解释', d:'QPS/覆盖率/耗时如何测的'},
    {g:'内容', t:'技能描述与简历措辞一致', d:'避免“会用”被追问翻车'},
  ];
  if(stage==='campus'){
    list.push({g:'内容',t:'教育/竞赛/奖学金事实核对',d:'绩点、奖项名称准确'});
    list.push({g:'准备',t:'了解校招时间线与笔试安排',d:'网申/宣讲/笔试节点'});
  }else{
    list.push({g:'内容',t:'离职原因与职业连贯性话术',d:'1 分钟版本'});
    list.push({g:'准备',t:'期望薪资与到岗时间明确',d:b.years?('年限 '+b.years):'补充工作年限'});
  }
  list.push({g:'准备',t:'反问问题清单（团队/业务/成长）',d:'至少准备 3 个'});
  list.push({g:'准备',t:'面试链接/路线与设备测试',d:'线上会提前 10 分钟'});
  return list;
}
function renderInterviewTab(){
  const v=getActiveVer()||{};
  const items=interviewItems();
  let saved={}; try{ saved=JSON.parse(localStorage.getItem(ivKey())||'{}'); }catch(e){ console.warn("[ResumeCraft] ", e); }
  const qKey=roleQKey(v.roleId||'backend');
  const qs=INTERVIEW_QA[qKey]||INTERVIEW_QA.hr;
  let ans={}; try{ ans=JSON.parse(localStorage.getItem('resumecraft_qa_'+(v.roleId||'all'))||'{}'); }catch(e){ console.warn("[ResumeCraft] ", e); }
  return `
  <div class="liq-card">
    <h4>投递 / 面试自检清单 <span class="liq-pill">可勾选</span></h4>
    <p>按阶段生成。勾选状态保存在本机，换版本不互相覆盖。</p>
    <div id="interviewList">
      ${items.map((it,i)=>`
        <div class="liq-item">
          <input type="checkbox" id="iv${i}" ${saved[i]?'checked':''} onchange="ivCheck(${i},this.checked)">
          <div style="flex:1"><span class="liq-pill cyan">${it.g}</span> <b style="color:#fff">${it.t}</b>
            <div style="opacity:.65;font-size:11px">${it.d}</div></div>
        </div>`).join('')}
    </div>
    <div class="liq-row" style="margin-top:10px">
      <button class="liq-btn" onclick="ivReset()">重置清单</button>
      <button class="liq-btn primary" onclick="setWbTab('cover')">下一步：求职信</button>
      <button class="liq-btn" onclick="setWbTab('export')">导出投递包</button>
    </div>
  </div>
  <div class="liq-card">
    <h4>高频面试题 · ${roleName(v.roleId)||'通用'} <span class="liq-pill">离线题库</span></h4>
    <p>先按提示自拟答案要点，再对照简历项目展开。答案自动保存在本机。</p>
    ${qs.map((item,i)=>`
      <div class="q-item">
        <h5>${i+1}. ${item.q}</h5>
        <p>答题抓手：${item.tip}</p>
        <textarea class="ans" placeholder="写下你的答案要点…" oninput="saveQa(${i},this.value)">${esc(ans[i]||'')}</textarea>
      </div>`).join('')}
  </div>
  <div class="liq-card">
    <h4>量化表达向导</h4>
    <p>把「做了 XX」改成「结果 + 数字」。填完一键写入项目成果。</p>
    <div class="liq-row" style="margin-top:6px">
      <button class="liq-btn primary" onclick="openBulletWizard()">打开量化向导</button>
      <button class="liq-btn" onclick="setWbTab('phrases')">参考例句</button>
    </div>
  </div>`;
}
function saveQa(i,val){
  const v=getActiveVer()||{}; const k='resumecraft_qa_'+(v.roleId||'all');
  let ans={}; try{ ans=JSON.parse(localStorage.getItem(k)||'{}'); }catch(e){ console.warn("[ResumeCraft] ", e); }
  ans[i]=val; localStorage.setItem(k, JSON.stringify(ans));
}
function qaStorageKey(){ return 'resumecraft_qa_'+(((getActiveVer()||{}).roleId)||'all'); }
function ivKey(){ return 'resumecraft_iv_'+getStage(getActiveVer())+'_'+((getActiveVer()||{}).roleId||'all'); }
function ivCheck(i,checked){
  let obj={}; try{ obj=JSON.parse(localStorage.getItem(ivKey())||'{}'); }catch(e){ console.warn("[ResumeCraft] ", e); }
  obj[i]=checked; localStorage.setItem(ivKey(), JSON.stringify(obj));
}
function ivReset(){ localStorage.removeItem(ivKey()); renderWorkbench(); toast('清单已重置'); }
function copyText(t, msg){
  if(!t){ toast('没有可复制的内容'); return; }
  const done=()=>toast(msg||'已复制 ✓');
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(t).then(done).catch(()=>{
      const ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select();
      try{ document.execCommand('copy'); done(); }catch(e){ toast('复制失败，请手动选择'); }
      ta.remove();
    });
  } else {
    const ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); done(); }catch(e){ toast('复制失败，请手动选择'); }
    ta.remove();
  }
}
/* downloadText defined below */

/* ----- 模板库 ----- */
function currentTplId(){
  return TEMPLATE_PACKS.find(t=>t.contentTheme===settings.contentTheme && t.layout===settings.layout && t.accent.toLowerCase()===(settings.accent||'').toLowerCase())?.id || '';
}
function renderTplTab(){
  const active=TEMPLATE_PACKS.find(t=>t.id===currentTplId());
  const T=(k,fb,rep)=>{
    let s = window.t ? t(k) : fb;
    if(rep) Object.keys(rep).forEach(kk=>{ s = s.split('{'+kk+'}').join(rep[kk]); });
    return s;
  };
  // 模板名与描述走点分键，避免写死中文（切英文时重渲染即生效）
  const keyOf = id => id.replace(/-([a-z])/g, (m,c)=>c.toUpperCase());
  const introName = active ? T('tpl.'+keyOf(active.id)+'.name', active.name) : T('common.custom','自定义');
  return `<p style="font-size:12px;color:var(--muted);margin:0 0 10px">${T('tpl.intro','一键套用「版式 + 布局 + 强调色 + 密度 + 模块显隐」成套方案。当前：{name}',{name:introName})}</p>
  <div class="tpl-grid">
    ${TEMPLATE_PACKS.map((t,i)=>`
      <button type="button" class="tpl-card liq-tpl ${t.id===currentTplId()?'on':''}" onclick="applyTemplatePack('${t.id}')" style="animation-delay:${i*40}ms" aria-pressed="${t.id===currentTplId()}">
        <div class="tpl-preview" style="--tpl-accent:${t.accent}">
          <div class="rail" style="background:${t.contentTheme==='sidebar'?'#222':'linear-gradient(180deg,'+t.accent+'33,'+t.accent+'11)'}"></div>
          <div class="main">
            <div class="ln head"></div>
            <div class="ln" style="width:${t.layout==='two'?70:90}%"></div>
            <div class="ln" style="width:${t.layout==='two'?55:75}%"></div>
            <div class="ln" style="width:60%"></div>
          </div>
        </div>
        <div class="tpl-name">${T('tpl.'+keyOf(t.id)+'.name', t.name)} · ${t.stage==='social'?T('tpl.stage.social','社招'):T('tpl.stage.campus','校招')}</div>
        <div class="tpl-desc">${T('tpl.'+keyOf(t.id)+'.desc', t.desc)}</div>
      </button>`).join('')}
  </div>`;
}
function applyTemplatePack(id){
  const t=TEMPLATE_PACKS.find(x=>x.id===id); if(!t) return;
  settings.contentTheme=t.contentTheme;
  settings.layout=t.layout;
  settings.accent=t.accent;
  settings.density=t.density||'normal';
  settings.show=Object.assign({}, settings.show||{}, t.show||{});
  const v=getActiveVer();
  if(v && t.stage){ v.stage=t.stage; v.name=genVerName(v); }
  saveState(); applyAppearance(); renderApp();
  renderWorkbench();
  toast('已应用模板：'+t.name);
}

/* ----- 例句助手 ----- */
function renderPhraseTab(){
  const v=getActiveVer();
  const stage=getStage(v);
  const role=v.roleId||'all';
  const list=PHRASE_BANK.filter(p=>{
    const stOk = p.stage==='all' || p.stage===stage;
    const roleOk = p.role==='all' || p.role===role;
    return stOk && roleOk;
  });
  return `<p style="font-size:12px;color:var(--muted);margin:0 0 10px">按「${STAGE_META[stage].label} / ${roleName(role)||'通用'}」过滤。点「填入」会写到对应字段（建议改造成你的真实经历）。</p>
  ${list.length?list.map((p,i)=>`
    <div class="phrase-item">
      <div class="meta">${p.title} · 写入「${phraseFieldLabel(p)}」</div>
      <div class="txt">${esc(p.text)}</div>
      <button class="mini-btn" onclick="insertPhrase(${PHRASE_BANK.indexOf(p)})">填入到简历</button>
    </div>`).join(''):'<div class="empty">当前岗位/阶段暂无匹配例句</div>'}
  <div style="margin-top:8px;font-size:12px;color:var(--muted)">通用示例：</div>
  ${PHRASE_BANK.filter(p=>p.stage==='all'&&p.role==='all').slice(0,3).map(p=>`
    <div class="phrase-item"><div class="meta">${p.title}</div><div class="txt">${esc(p.text)}</div>
    <button class="mini-btn" onclick="insertPhrase(${PHRASE_BANK.indexOf(p)})">填入到简历</button></div>`).join('')}`;
}
function phraseFieldLabel(p){
  const map={goal:'项目背景',actions:'项目动作',results:'项目成果',desc:'经历描述',tech:'专业技能',summary:'自我评价'};
  return map[p.field]||p.field;
}
function insertPhrase(idx){
  const p=PHRASE_BANK[idx]; const v=getActiveVer(); if(!p||!v) return;
  if(p.cat==='proj'){
    if(!v.projects[0]) v.projects=[{name:'示例项目',role:'',tech:'',start:'',end:'',goal:'',actions:'',results:''}];
    const item=v.projects[0];
    item[p.field]=((item[p.field]||'')?(item[p.field].replace(/[。\s]*$/,'')+'；'):'')+p.text;
  } else if(p.cat==='exp'){
    if(!v.experiences[0]) v.experiences=[{org:'',role:'',start:'',end:'',desc:''}];
    const item=v.experiences[0];
    item.desc=((item.desc||'')?(item.desc.replace(/[。\s]*$/,'')+'\n'):'')+p.text;
  } else if(p.cat==='skill'){
    v.skills[v.skills[p.field]?'tech':'tech']=((v.skills.tech||'')?(v.skills.tech.replace(/[。\s]*$/,'')+'；'):'')+p.text;
  } else if(p.cat==='summary'){
    v.summary=((v.summary||'')?(v.summary.replace(/[。\s]*$/,'')+' '):'')+p.text;
  }
  saveState(); renderAll(); toast('已填入例句，请改成你的真实内容');
}

/* ----- 导出中心 ----- */
function renderExportTab(){
  return `
  <div class="export-card">
    <h4>📦 一键投递包（推荐）</h4>
    <p>同时导出 <b>Word 简历 + 求职信（含 JD 关键词备忘）</b>，投递邮件可直接附上。</p>
    <div class="pack-row" style="margin-top:8px">
      <button class="top-btn primary" onclick="exportApplyPack()">导出投递包</button>
      <button class="top-btn accent" onclick="createJdTargetedVersion()">生成 JD 定制版</button>
      <button class="top-btn ghost" onclick="openBulletWizard()">量化表达向导</button>
    </div>
  </div>
  <div class="export-card">
    <h4>📄 Word（.docx）</h4>
    <p>内置 OOXML 导出，可直接投递或用 Word/WPS 继续编辑。文件名：姓名-岗位-阶段.docx</p>
    <button class="top-btn primary" onclick="exportWord()">导出 Word</button>
  </div>
  <div class="export-card">
    <h4>🖨 PDF / 打印</h4>
    <p>克隆当前预览后调起打印，另存为 PDF。建议纸张 A4、边距默认。</p>
    <button class="top-btn print" onclick="printResume()">导出 PDF</button>
  </div>
  <div class="export-card">
    <h4>📝 Markdown</h4>
    <p>适合发博客 / 放 GitHub / 粘贴到在线简历站。</p>
    <button class="top-btn ghost" onclick="exportMarkdown()">导出 Markdown</button>
  </div>
  <div class="export-card">
    <h4>🗂 全量备份</h4>
    <p>导出全部版本 + 设置为 JSON 备份，防止浏览器数据丢失。</p>
    <button class="top-btn ghost" onclick="backupData()">备份全部数据</button>
  </div>`;
}

function downloadBlob(filename, blobOrString, mime){
  const blob = blobOrString instanceof Blob ? blobOrString : new Blob([blobOrString], {type:mime||'application/octet-stream'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url; a.download=filename; a.click();
  setTimeout(()=>URL.revokeObjectURL(url), 1500);
  return blob;
}
function exportJson(){
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  const payload={ app:'resumecraft', type:'version', version:1, stage:getStage(v), role:roleName(v.roleId), data:v, exported:new Date().toISOString() };
  downloadBlob(exportFileName('json'), JSON.stringify(payload,null,2), 'application/json');
  toast('已导出当前版本 JSON');
}
function exportPackage(){
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  const d=new Date().toISOString().slice(0,10);
  // 1 full backup
  backupData();
  // 2 markdown current
  setTimeout(()=>exportMarkdown(), 350);
  // 3 word current
  setTimeout(()=>exportWord(), 700);
  // 4 current json
  setTimeout(()=>exportJson(), 1050);
  toast('正在导出投递包：备份 + Markdown + Word + JSON');
}

/* ----- 模块编排 ----- */
const SECTION_META = {
  exp:{title:'实践/工作经历'},
  proj:{title:'项目经历'},
  edu:{title:'教育背景'},
  skill:{title:'专业技能'},
  summary:{title:'自我评价'}
};
function stageDefaultOrder(stage){
  return stage==='social'
    ? ['exp','proj','edu','skill','summary']
    : ['edu','proj','exp','skill','summary'];
}
function ensureSectionOrder(stage){
  const st = stage || getStage(getActiveVer());
  const defaults=stageDefaultOrder(st);
  if(settings.sectionOrderAuto===false && Array.isArray(settings.sectionOrder) && settings.sectionOrder.length){
    defaults.forEach(k=>{ if(settings.sectionOrder.indexOf(k)===-1) settings.sectionOrder.push(k); });
    settings.sectionOrder=settings.sectionOrder.filter(k=>SECTION_META[k]);
    return settings.sectionOrder.slice();
  }
  settings.sectionOrder=defaults.slice();
  return settings.sectionOrder.slice();
}
function renderModulesTab(){
  const order=ensureSectionOrder();
  const customs=settings.customModules||[];
  return `
  <p style="font-size:12px;color:var(--muted);margin:0 0 10px">默认跟随求职阶段自动排序（校招：教育优先；社招：工作经历优先）。手动调整后会锁定顺序；可点「恢复阶段推荐」回到自动。也可添加自定义模块。</p>
  <div class="section-label" style="margin-top:0">章节顺序（上移 / 下移）</div>
  ${order.map((k,i)=>`
    <div class="sec-item">
      <span class="drag-handle" style="position:static">⋮⋮</span>
      <span class="nm">${SECTION_META[k].title}</span>
      <button class="mini-btn" onclick="moveSection(${i},-1)" ${i===0?'disabled style="opacity:.4"':''}>↑</button>
      <button class="mini-btn" onclick="moveSection(${i},1)" ${i===order.length-1?'disabled style="opacity:.4"':''}>↓</button>
    </div>`).join('')}
  <div style="margin-top:8px"><button class="row-btn" onclick="resetSectionOrder()">恢复推荐顺序</button>
  <span style="font-size:11px;color:var(--muted);margin-left:8px">推荐：校招 教育→项目→经历；社招 经历→项目→教育</span></div>

  <div class="section-label">自定义模块</div>
  ${customs.length?customs.map((m,i)=>`
    <div class="sec-item">
      <span class="nm">${esc(m.title||'未命名')}</span>
      <button class="mini-btn" onclick="editCustomModule(${i})">编辑</button>
      <button class="mini-btn danger" onclick="removeCustomModule(${i})">删除</button>
    </div>`).join(''):'<div class="empty" style="padding:12px 0">暂无自定义模块</div>'}
  <button class="row-btn" onclick="addCustomModule()">+ 添加自定义模块</button>`;
}
function moveSection(i,dir){
  const order=ensureSectionOrder();
  const j=i+dir; if(j<0||j>=order.length) return;
  const t=order[i]; order[i]=order[j]; order[j]=t;
  settings.sectionOrder=order.slice();
  settings.sectionOrderAuto=false;
  saveState(); renderPreview(); renderWorkbench(); toast('已调整章节顺序');
}
function resetSectionOrder(){
  settings.sectionOrderAuto=true;
  settings.sectionOrder=stageDefaultOrder(getStage(getActiveVer())).slice();
  saveState(); renderPreview(); renderWorkbench(); toast('已恢复按阶段推荐的章节顺序');
}

function addCustomModule(){
  const title=prompt('模块标题（如：获奖荣誉）','获奖荣誉'); if(!title||!title.trim()) return;
  const content=prompt('模块内容（可稍后在预览说明中改）','')||'';
  settings.customModules=settings.customModules||[];
  settings.customModules.push({id:'c'+Date.now().toString(36), title:title.trim(), content});
  saveState(); renderPreview(); renderWorkbench(); toast('已添加自定义模块');
}
function editCustomModule(i){
  const m=(settings.customModules||[])[i]; if(!m) return;
  const title=prompt('模块标题', m.title); if(title==null) return;
  const content=prompt('模块内容', m.content||'');
  m.title=(title||m.title).trim(); if(content!=null) m.content=content;
  saveState(); renderPreview(); renderWorkbench();
}
function removeCustomModule(i){
  if(!confirm('删除该自定义模块？')) return;
  settings.customModules.splice(i,1); saveState(); renderPreview(); renderWorkbench();
}

/* ----- 投递记录 ----- */
function ensureApps(){
  if(!state.applications) state.applications=[];
  return state.applications;
}
function renderTrackTab(){
  const apps=ensureApps();
  const counts={};
  APP_STATUS.forEach(s=>counts[s.k]=0);
  apps.forEach(a=>{ counts[a.status]=(counts[a.status]||0)+1; });
  return `
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">
    ${APP_STATUS.map(s=>`<span class="badge ${s.cls}">${s.label} ${counts[s.k]||0}</span>`).join('')}
  </div>
  <div class="knob-row" style="margin-bottom:10px">
    <input id="appCompany" placeholder="公司" style="height:30px;border:1px solid var(--line);border-radius:8px;padding:0 8px;width:120px">
    <input id="appRole" placeholder="岗位" style="height:30px;border:1px solid var(--line);border-radius:8px;padding:0 8px;width:120px">
    <input id="appFollow" type="date" title="下次跟进日期" style="height:30px;border:1px solid var(--line);border-radius:8px;padding:0 8px;width:140px">
    <select id="appVer" style="height:30px;border:1px solid var(--line);border-radius:8px;padding:0 6px;max-width:160px">
      ${(state.versions||[]).map(v=>`<option value="${v.id}" ${v.id===state.activeVer?'selected':''}>${esc(v.name)}</option>`).join('')}
    </select>
    <select id="appStatus" style="height:30px;border:1px solid var(--line);border-radius:8px;padding:0 6px">
      ${APP_STATUS.map(s=>`<option value="${s.k}">${s.label}</option>`).join('')}
    </select>
    <button class="top-btn primary" onclick="addApplication()">记录投递</button>
  </div>
  ${apps.length?apps.map((a,i)=>{
    const st=appStatusMeta(a.status);
    const ver=(state.versions||[]).find(v=>v.id===a.versionId);
    return `<div class="app-row">
      <span class="co">${esc(a.company||'—')}</span>
      <span>${esc(a.role||'—')}</span>
      <span class="badge ${st.cls}">${st.label}</span>
      <span style="color:var(--muted)">${esc(a.date||'')}</span>
      <span style="color:var(--muted);font-size:11px">${esc(ver?ver.name:'版本已删')}</span>
      <span style="flex:1"></span>
      <button class="mini-btn" onclick="cycleAppStatus(${i})">更新状态</button>
      <button class="mini-btn danger" onclick="removeApplication(${i})">删除</button>
    </div>`;
  }).join(''):'<div class="empty">还没有投递记录。填写公司/岗位后点「记录投递」，方便复盘哪一版简历更有效。</div>'}
  <div style="margin-top:10px;font-size:12px;color:var(--muted)">提示：可与「投递助手」配合——先记录意向公司，再生成自动投递关键词。</div>`;
}
function addApplication(){
  const company=(document.getElementById('appCompany')||{}).value||'';
  const role=(document.getElementById('appRole')||{}).value||'';
  const versionId=(document.getElementById('appVer')||{}).value||state.activeVer;
  const status=(document.getElementById('appStatus')||{}).value||'apply';
  const follow=(document.getElementById('appFollow')||{}).value||nextFollowDate(3);
  if(!company.trim()){ toast('请填写公司名'); return; }
  ensureApps().unshift({
    id:'a'+Date.now().toString(36),
    company:company.trim(),
    role:(role||'').trim() || roleName((state.versions.find(v=>v.id===versionId)||{}).roleId) || '',
    versionId, status,
    followUp:follow,
    date:new Date().toISOString().slice(0,10),
    note:''
  });
  saveState(); renderWorkbench(); toast('已记录投递');
}
function cycleAppStatus(i){
  const apps=ensureApps(); const a=apps[i]; if(!a) return;
  const idx=APP_STATUS.findIndex(s=>s.k===a.status);
  a.status=APP_STATUS[(idx+1)%APP_STATUS.length].k;
  saveState(); renderWorkbench();
}
function removeApplication(i){
  if(!confirm('删除这条投递记录？')) return;
  ensureApps().splice(i,1); saveState(); renderWorkbench();
}

/* ---------------- 一岗一版：根据 JD 生成针对性版本 ---------------- */
function currentJdText(){
  const a=document.getElementById('jdText');
  const b=document.getElementById('liqJdText');
  return ((a&&a.value)||'') || ((b&&b.value)||'');
}
function createJdTargetedVersion(){
  const v=getActiveVer(); if(!v){ toast('暂无简历'); return; }
  const jd=currentJdText().trim();
  if(!jd){ toast('请先在 JD 匹配里粘贴岗位描述'); toggleJdPanel(true); return; }
  const kws=extractJdKeywords(jd, 24);
  const blob=resumeTextBlob(v,'all').toLowerCase();
  const miss=kws.filter(k=>!blob.includes(k.toLowerCase()));
  const hit=kws.filter(k=>blob.includes(k.toLowerCase()));
  // 1) 深拷贝当前版本为「针对性版本」
  const copy=JSON.parse(JSON.stringify(v));
  copy.id=uid();
  copy.name=(v.name||'简历')+' · JD定制';
  // 2) 把缺失关键词自然并入技能（去重、限 6 个）
  if(miss.length){
    const add=miss.slice(0,6);
    const base=(copy.skills&&copy.skills.tech||'').trim();
    copy.skills=copy.skills||{tech:'',certs:'',office:''};
    copy.skills.tech=(base?base.replace(/[。\s]*$/,'')+'；':'')+'结合岗位要求能上手：'+add.join('、')+'。';
  }
  // 3) 摘要点题
  if(copy.summary){
    copy.summary=copy.summary.replace(/（润色重点：.*?）\s*$/,'').replace(/（针对岗位：.*?）\s*$/,'');
    copy.summary+='（针对岗位关键词：'+hit.slice(0,4).concat(miss.slice(0,2)).filter(Boolean).join('、')+'）';
  }else{
    copy.summary='围绕目标岗位关键词准备项目讲述与技术深挖（'+hit.concat(miss).slice(0,5).join('、')+'）。';
  }
  state.versions.push(copy);
  state.activeVer=copy.id;
  saveState(); renderApp();
  toast('已生成 JD 定制版（补入 '+miss.slice(0,6).length+' 个关键词），请人工润色');
  setWbTab&&setWbTab('export');
}

/* ---------------- 投递包：Word + 求职信 + 关键词 ---------------- */
function downloadText(name, content){
  const blob=new Blob([content||''],{type:'text/plain;charset=utf-8'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),500);
}
function exportApplyPack(){
  const v=getActiveVer(); if(!v){ toast('暂无简历'); return; }
  const base=(v.basic&&v.basic.name||'简历').replace(/\s+/g,'');
  const role=roleName(v.roleId)||'目标岗';
  // 1) Word
  try{ exportWord(); }catch(e){ console.warn(e); }
  // 2) 求职信 + JD 备忘（同一份 txt，便于邮件正文粘贴）
  const cover=genCoverLetter();
  const jd=currentJdText().trim();
  let extra='';
  if(jd){
    const kws=extractJdKeywords(jd, 24);
    const blob=resumeTextBlob(v,'all').toLowerCase();
    const hits=kws.filter(k=>blob.includes(k.toLowerCase()));
    const miss=kws.filter(k=>!blob.includes(k.toLowerCase()));
    extra='\n\n========\n投递备忘（可不发给对方）\nJD 关键词命中：'+(hits.join('、')||'无')+
      '\n建议再补：'+(miss.join('、')||'无')+
      '\n使用版本：'+(v.name||'');
  }
  setTimeout(()=>{
    downloadText(base+'-'+role+'-求职信.txt', cover+extra);
    toast('投递包已导出：Word 简历 + 求职信.txt');
  }, 400);
}

function openBulletWizard(){
  let host=document.getElementById('bulletWiz');
  if(!host){
    host=document.createElement('div');
    host.id='bulletWiz';
    host.className='modal-bg';
    host.onclick=function(e){ if(e.target===host) closeBulletWizard(); };
    document.body.appendChild(host);
  }
  const v=getActiveVer()||{};
  const p=(v.projects||[]).find(x=>x.name)||{};
  host.innerHTML=`
    <div class="modal star-wiz" style="max-width:560px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <h3 style="margin:0">量化表达向导</h3>
        <button onclick="closeBulletWizard()" style="color:var(--muted);font-size:20px">×</button>
      </div>
      <p style="color:var(--muted);font-size:12px;line-height:1.6">按「动作 + 对象 + 数字结果」写一条，比空泛的“负责/参与”有说服力得多。</p>
      <label>我做了什么（动作 + 对象）</label>
      <input id="bwAct" placeholder="如：重构商品搜索接口" value="${esc(p.actions||'')}">
      <label>关键方法 / 技术</label>
      <input id="bwHow" placeholder="如：引入 Redis 缓存 + 索引优化" value="${esc(p.tech||'')}">
      <label>量化结果（必须含数字）</label>
      <input id="bwNum" placeholder="如：P99 从 800ms 降到 280ms" value="${esc(p.results||'')}">
      <label>预览</label>
      <textarea id="bwPreview" rows="3" readonly></textarea>
      <div class="liq-row" style="justify-content:flex-end;margin-top:8px">
        <button class="liq-btn" onclick="closeBulletWizard()">取消</button>
        <button class="liq-btn ghost" onclick="bwCompose()">生成句子</button>
        <button class="liq-btn primary" onclick="bwApply()">写入当前项目成果</button>
      </div>
    </div>`;
  host.classList.add('show');
  bwCompose();
}
function closeBulletWizard(){
  const host=document.getElementById('bulletWiz');
  if(host) host.classList.remove('show');
}
function bwCompose(){
  const act=(document.getElementById('bwAct')||{}).value||'';
  const how=(document.getElementById('bwHow')||{}).value||'';
  const num=(document.getElementById('bwNum')||{}).value||'';
  const s=[act&&act.replace(/[。\s]+$/,'')+(how?('，'+how.replace(/^[，、。;；]+/,'')):''), num&&('，实现'+num.replace(/[。\s]+$/,''))].filter(Boolean).join('');
  const out=s? (s.endsWith('。')?s:s+'。') : '（填写左侧字段后自动生成）';
  const el=document.getElementById('bwPreview'); if(el) el.value=out;
}
function bwApply(){
  const txt=(document.getElementById('bwPreview')||{}).value||'';
  if(!txt || txt.startsWith('（')){ toast('请先填写并生成句子'); return; }
  const v=getActiveVer(); if(!v) return;
  const p=(v.projects||[]).find(x=>x.name)||(v.projects||[])[0];
  if(!p){ toast('请先创建项目'); return; }
  p.results = (p.results? p.results.replace(/[。\s]*$/,'')+'；':'') + txt;
  markDirty(); renderAll();
  closeBulletWizard();
  toast('已写入项目成果，请再润色');
}

/* ---------------- 投递记录增强：跟进提醒 + 回复率 ---------------- */
function nextFollowDate(offsetDays){
  const d=new Date(); d.setDate(d.getDate()+(offsetDays||3));
  return d.toISOString().slice(0,10);
}

