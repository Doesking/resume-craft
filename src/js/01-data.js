/* =========================================================
   ResumeCraft - 单文件本地简历工坊
   零依赖、离线、localStorage 持久化
   ========================================================= */

/* ---------------- 岗位分类字典（软件开发大分类） ---------------- */
const ROLE_CATALOG = [
  { id:'backend',  name:'后端开发', cls:'#3b6ef6', kw:['Java','Spring','Python','数据库','MySQL','Redis','高并发','接口','微服务','Docker'], focus:'强调后端技术栈、系统设计、接口与数据模型、性能优化', layout:1 },
  { id:'frontend', name:'前端开发', cls:'#7a5cf6', kw:['JavaScript','TypeScript','HTML','CSS','Vue','React','组件','页面','响应式'], focus:'强调前端框架、UI 还原、交互与工程化', layout:1 },
  { id:'test', name:'软件测试', cls:'#16a085', kw:['测试','用例','功能测试','接口测试','自动化','回归','缺陷','Postman','JMeter','pytest','Selenium','质量'], focus:'强调测试用例设计、缺陷发现、质量保障、流程规范', layout:1 },
  { id:'devops', name:'运维 / 后端运维', cls:'#e67e22', kw:['Linux','运维','部署','监控','Docker','Shell','日志','脚本','系统'], focus:'强调 Linux、脚本自动化、系统排查与稳定性', layout:1 },
  { id:'algo', name:'算法 / 数据', cls:'#9b59b6', kw:['算法','数据结构','机器学习','Python','数据分析','SQL','模型','调参','统计'], focus:'强调算法基础、数据处理、模型与数据分析能力', layout:1 },
  { id:'embedded', name:'嵌入式 / 硬件', cls:'#34495e', kw:['C','C++','嵌入式','单片机','Linux','设备','驱动','串口'], focus:'强调 C/C++、硬件接口、底层与嵌入式开发', layout:1 },
  { id:'product', name:'产品 / 非技术', cls:'#e74c3c', kw:['产品','需求','文档','沟通','运营','项目','分析','协作','PRD'], focus:'强调需求分析、文档、沟通协调与项目推进', layout:0 },
  { id:'ba', name:'行政 / 人力 / 财务', cls:'#95a5a6', kw:['行政','人事','招聘','财务','文档','会议','流程','数据整理','办公'], focus:'强调细致严谨、流程规范、办公软件与沟通', layout:0 }
];

/* 内容侧重点规则：按岗位对技能/成果做排序与措辞提示 */
const FOCUS_RULES = {
  test:   { skills:['测试用例设计','接口测试','自动化测试','缺陷管理','Linux','SQL'], hint:'测试岗：突出测试用例设计、接口/自动化测试、缺陷发现与质量意识' },
  backend:{ skills:['Java','Spring','MySQL','Redis','接口开发','微服务','Docker'], hint:'后端岗：突出后端技术栈、接口与数据模型设计、性能与高并发意识' },
  frontend:{ skills:['JavaScript','TypeScript','Vue','React','HTML/CSS','组件化','工程化'], hint:'前端岗：突出框架实战、UI 还原、交互与工程化' },
  devops: { skills:['Linux','Shell','Docker','部署','监控','日志排查'], hint:'运维岗：突出 Linux、脚本自动化、部署与稳定性' },
  algo:   { skills:['数据结构','算法','Python','数据分析','SQL','机器学习'], hint:'算法岗：突出算法基础、数据处理与建模能力' },
  embedded:{ skills:['C/C++','嵌入式','单片机','Linux','底层'], hint:'嵌入式岗：突出 C/C++、硬件接口与底层工程' },
  product:{ skills:['需求分析','PRD','沟通协作','项目管理','数据分析'], hint:'非技术岗：突出需求、文档、沟通与项目推进' },
  ba:     { skills:['办公软件','流程','数据整理','沟通','细致'], hint:'行政岗：突出严谨细致、流程规范、办公软件与沟通' }
};

/* ---------------- 数据模型 ---------------- */
function emptyResume(){
  return {
    stage:'campus',
    basic:{ name:'', phone:'', email:'', gender:'', age:'', politics:'', degree:'本科', school:'', major:'', gradYear:'', years:'', city:'', available:'', github:'', blog:'', portfolio:'', photo:'' },
    education:[{ school:'', major:'', degree:'', start:'', end:'', rank:'', gpa:'', courses:'', honors:'' }],
    experiences:[{ org:'', role:'', start:'', end:'', desc:'' }],
    projects:[{ name:'', role:'', tech:'', start:'', end:'', goal:'', actions:'', results:'' }],
    skills:{ tech:'', certs:'', office:'' },
    summary:''
  };
}

const STAGE_META = {
  campus:{ label:'校招应届', hint:'校招：教育背景与项目/实习优先，突出成绩、竞赛与学习潜力。' },
  social:{ label:'社招跳槽', hint:'社招：工作经历与量化成果优先，突出业务影响与技术深度。' }
};
function getStage(v){ return (v && v.stage==='social') ? 'social' : 'campus'; }
function stageLabel(v){ const s=getStage(v); return STAGE_META[s].label; }

/* ---------------- 写作改进字典（借鉴超级简历/木及简历的改写思路，离线实现） ---------------- */
const WEAK_VERBS = [
  { w:'负责', s:'主导/搭建' },
  { w:'参与', s:'主导/实现' },
  { w:'协助', s:'支撑/推动' },
  { w:'帮助', s:'带动/使' },
  { w:'做了', s:'实现/搭建' },
  { w:'进行', s:'完成/落地' },
  { w:'处理', s:'解决/治理' },
  { w:'配合', s:'联动/协同' }
];
const QUANT_TEMPLATES = [
  '性能提升 X%（P99 从 X ms 降至 X ms）',
  '效率提升：耗时从 X 缩短至 X',
  '覆盖 X 个模块 / 业务线',
  '日均处理 X 次 / 单',
  '缺陷率 / 错误率下降 X%',
  '用户 / 团队规模：服务 X 人'
];
function weakVerbCount(text){
  let n=0;
  WEAK_VERBS.forEach(w=>{
    try{ const re=new RegExp('(^|[。；;\n，,])\\s*'+w.w,'g'); const m=(text||'').match(re); if(m) n+=m.length; }catch(e){ console.warn("[ResumeCraft] ", e); }
  });
  return n;
}

/* ---------------- 文字细节检查（错别字/标点/空格） ---------------- */
const TYPOS={'做为':'作为','既使':'即使','频幕':'屏幕','帐号':'账号','登陆':'登录','按装':'安装','试尝':'尝试','部暑':'部署','负贵':'负责'};
function textIssues(v){
  const parts=[];
  (v.experiences||[]).forEach(e=>parts.push(e.desc));
  (v.projects||[]).forEach(p=>parts.push(p.actions,p.results,p.desc));
  parts.push(v.summary||'',v.skills.tech||'');
  const all=parts.filter(Boolean).join('\n');
  const issues=[];
  Object.keys(TYPOS).forEach(w=>{ if(all.includes(w)) issues.push('错别字「'+w+'」应为「'+TYPOS[w]+'」'); });
  const half=(all.match(/[\u4e00-\u9fa5],|[\u4e00-\u9fa5]\(|[\u4e00-\u9fa5]\)/g)||[]).length;
  if(half) issues.push('中文语境混用 '+half+' 处半角标点（, ( )），建议统一全角');
  if(/  +/.test(all)) issues.push('存在连续空格');
  if(/；\s*；|，\s*，/.test(all)) issues.push('标点重复');
  return issues;
}

/* ---------------- 导出 Markdown ---------------- */
function exportMarkdown(){
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  const b=v.basic||{};
  const stage=getStage(v);
  const L=[];
  L.push('# '+(b.name||'简历'));
  L.push('');
  L.push('**求职意向：** '+(roleName(v.roleId)||'')+' · '+STAGE_META[stage].label);
  const info=[b.phone,b.email,b.gender&&('性别：'+b.gender),b.city&&('意向：'+b.city),b.years&&('经验：'+b.years),b.gradYear&&('毕业：'+b.gradYear)].filter(Boolean).join(' | ');
  if(info) L.push(info);
  const links=[b.github&&('GitHub: '+b.github),b.blog&&('Blog: '+b.blog),b.portfolio&&('作品: '+b.portfolio)].filter(Boolean).join(' | ');
  if(links) L.push(links);
  L.push('');
  const order=ensureSectionOrder(stage);
  const emit={
    edu:()=>{
      L.push('## 教育背景'); L.push('');
      v.education.forEach(e=>{ if(!e.school&&!e.major) return;
        L.push(`### ${e.school} · ${e.major}${e.degree?('（'+e.degree+'）'):''}`);
        L.push(`${e.start||''} ~ ${e.end||''}`);
        if(e.rank||e.gpa) L.push([e.rank,e.gpa].filter(Boolean).join(' · '));
        if(e.courses && settings.show.courses!==false) L.push('核心课程：'+e.courses);
        if(e.honors && settings.show.honors!==false) L.push('荣誉：'+e.honors);
        L.push('');
      });
    },
    exp:()=>{
      L.push('## '+(stage==='social'?'工作经历':'实践 / 实习')); L.push('');
      v.experiences.forEach(e=>{ if(!e.org) return;
        L.push(`### ${e.org}${e.role?(' · '+e.role):''}`);
        L.push([e.start,e.end].filter(Boolean).join(' ~ '));
        if(e.desc) L.push(e.desc.split('\n').map(x=>'- '+x).join('\n'));
        L.push('');
      });
    },
    proj:()=>{
      L.push('## 项目经历'); L.push('');
      v.projects.forEach(p=>{ if(!p.name) return;
        L.push(`### ${p.name}${p.role?(' · '+p.role):''}${p.tech?(' `['+p.tech+']`'):''}`);
        L.push([p.start,p.end].filter(Boolean).join(' ~ '));
        if(p.goal) L.push('- 背景：'+p.goal);
        if(p.actions) L.push(String(p.actions).split('\n').map(x=>'- 动作：'+x.replace(/^[-•]\s*/,'')).join('\n'));
        if(p.results) L.push('- 成果：'+p.results);
        L.push('');
      });
    },
    skill:()=>{
      L.push('## 专业技能'); L.push('');
      if(v.skills.tech) L.push('- 专业：'+v.skills.tech);
      if(v.skills.certs) L.push('- 证书：'+v.skills.certs);
      if(v.skills.office && settings.show.office!==false) L.push('- 办公：'+v.skills.office);
      L.push('');
    },
    summary:()=>{
      if(!v.summary) return;
      L.push('## 自我评价'); L.push(''); L.push(v.summary); L.push('');
    }
  };
  order.forEach(k=>{ if(emit[k]) emit[k](); });
  if(order.indexOf('skill')===-1) emit.skill();
  if(order.indexOf('summary')===-1) emit.summary();
  const customs=(settings.customModules||[]).filter(m=>m&&(m.title||m.content));
  customs.forEach(m=>{ L.push('## '+(m.title||'自定义')); L.push(''); L.push((m.content||'').replace(/\n/g,'\n\n')); L.push(''); });
  const text=L.join('\n');
  const blob=new Blob([text],{type:'text/markdown;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=exportFileName('md');
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),500);
  toast('已导出 Markdown');
}

