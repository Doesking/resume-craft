/* ---------------- 存储 ---------------- */
let settings = {
  accent:'#2f5edb', layout:'single', theme:'glass', contentTheme:'clean',
  fontScale:100, density:'normal', zoom:100, jdHighlight:false,
  sectionOrder:null, sectionOrderAuto:true,
  show:{ courses:true, honors:true, politics:true, age:true, office:true, photoMeta:true }
};
let state = { versions:[], activeRole:'', activeVer:'', applications:[] };
const LS_KEY = 'resumecraft_state_v1';
const LS_SETTINGS_KEY = 'resumecraft_settings_v1';
/* 启动期数据加载告警（损坏备份 / 解析失败），由 showLoadWarnings() 展示到界面 */
let loadWarnings = [];

/* 安全解析：永不抛错，也绝不明文吞掉错误（红线：禁止空 catch） */
function safeParseJSON(raw, fallback){
  if(raw==null || raw==='') return fallback;
  try{ return JSON.parse(raw); }
  catch(e){ console.warn('[ResumeCraft] 本地数据解析失败，已降级处理：', e && e.message); return fallback; }
}
/* 损坏数据先备份再降级，保证用户有机会找回 */
function backupCorrupt(key, raw){
  try{
    const bak = key + '_corrupt_' + Date.now();
    localStorage.setItem(bak, raw);
    return bak;
  }catch(e){ console.warn('[ResumeCraft] 备份损坏数据失败：', e && e.message); return null; }
}
/* 恢复默认设置并补齐缺字段 */
function normalizeSettings(saved){
  const s = Object.assign({accent:'#3b6ef6',layout:'single',theme:'glass',contentTheme:'clean',fontScale:100,density:'normal',
    sectionOrder:null, sectionOrderAuto:true, show:{courses:true,honors:true,politics:true,age:true,office:true,photoMeta:true}}, saved);
  if(s.theme==='light') s.theme='glass';
  if(s.sectionOrderAuto===false && !Array.isArray(s.sectionOrder)) s.sectionOrderAuto=true;
  if(!s.show || typeof s.show!=='object') s.show={courses:true,honors:true,politics:true,age:true,office:true,photoMeta:true};
  s.show=Object.assign({courses:true,honors:true,politics:true,age:true,office:true,photoMeta:true}, s.show);
  if(!Array.isArray(s.sectionOrder)||!s.sectionOrder.length) s.sectionOrder=['exp','proj','edu','skill','summary'];
  if(!Array.isArray(s.customModules)) s.customModules=[];
  return s;
}
/* 本地状态结构是否可用：至少要有一个版本对象 */
function isValidState(st){
  return !!(st && typeof st==='object' && !Array.isArray(st) && Array.isArray(st.versions) && st.versions.length
    && st.versions.every(v=>v && typeof v==='object'));
}

function loadState(){
  /* 设置：解析失败则退回默认，不留空 catch */
  const sr = localStorage.getItem(LS_SETTINGS_KEY);
  if(sr!=null && sr!==''){
    const saved = safeParseJSON(sr, null);
    if(saved && typeof saved==='object' && !Array.isArray(saved)){
      settings = normalizeSettings(saved);
    }else{
      const bak = backupCorrupt(LS_SETTINGS_KEY, sr);
      loadWarnings.push('界面设置数据已损坏' + (bak?'，已备份到 '+bak:'') + '，本次使用默认设置');
    }
  }
  /* 简历主数据：结构不合法时备份原文 + 明确告警，而不是静默换成示例 */
  const raw = localStorage.getItem(LS_KEY);
  if(raw!=null && raw!==''){
    const parsed = safeParseJSON(raw, null);
    const shapeOk = parsed!=null && typeof parsed==='object' && !Array.isArray(parsed) && Array.isArray(parsed.versions);
    if(shapeOk && !isValidState(parsed) && parsed.versions.length){
      /* 有版本但内容不是对象：真损坏，备份并告警 */
      const bak = backupCorrupt(LS_KEY, raw);
      loadWarnings.push('简历数据已损坏' + (bak?'，已备份到 '+bak:'') + '，已载入示例数据');
      console.warn('[ResumeCraft] 本地简历数据不可用，已备份原文：', bak);
    }else if(shapeOk){
      /* 结构合法（含「合法但还没有任何版本」），直接使用；空版本会在下方载入示例 */
      state = parsed;
      if(!Array.isArray(state.applications)) state.applications=[];
    }else{
      /* JSON 都解析不出来，或根本不是带 versions 的对象 */
      const bak = backupCorrupt(LS_KEY, raw);
      loadWarnings.push('简历数据已损坏' + (bak?'，已备份到 '+bak:'') + '，已载入示例数据');
      console.warn('[ResumeCraft] 本地简历数据不可用，已备份原文：', bak);
    }
  }
  if(!state.versions || !state.versions.length){
    // 内置示例
    const ex = buildExample();
    state.versions = [ex];
    state.activeRole = 'test';
    state.activeVer = ex.id;
  }
}
/* 把启动告警展示到界面上（错误态），并允许用户关闭 */
function showLoadWarnings(){
  if(!loadWarnings.length) return;
  const old = document.getElementById('bootBanner'); if(old) old.remove();
  const box = document.createElement('div');
  box.id = 'bootBanner';
  box.className = 'boot-banner';
  box.setAttribute('role','alert');
  box.innerHTML = '<div class="boot-banner-in"><b>⚠️ 本地数据加载提示</b><div class="boot-list">'
    + loadWarnings.map(w=>'<span>• '+w+'</span>').join('')
    + '</div><div class="boot-acts"><span class="boot-hint">建议：到「更多 → 全量备份」导出 JSON 留底，或重新导入备份</span>'
    + '<button type="button" class="top-btn ghost" onclick="dismissBootBanner()">知道了</button></div></div>';
  (document.body||document.documentElement).appendChild(box);
}
function dismissBootBanner(){ const el=document.getElementById('bootBanner'); if(el) el.remove(); }
let _dirty=false, _saveTimer=null;
function saveState(){
  try{
    localStorage.setItem(LS_KEY, JSON.stringify(state));
    localStorage.setItem('resumecraft_settings_v1', JSON.stringify(settings));
    _dirty=false;
  }catch(e){ toast('保存失败：本地存储空间不足，请删除部分照片或导出后备份'); }
}
function markDirty(){
  _dirty=true;
  clearTimeout(_saveTimer);
  _saveTimer=setTimeout(()=>{ saveState(); setSaveHint('已自动保存'); }, 700);
}
function setSaveHint(msg){
  const el=document.getElementById('saveHint');
  if(el) el.textContent=msg||'';
}
function saveNow(){ saveState(); setSaveHint('已保存'); toast('已保存 ✓'); }
window.addEventListener('beforeunload', function(e){
  if(_dirty){ saveState(); }
});

function getActiveRole(){
  return ROLE_CATALOG.find(r=>r.id===state.activeRole) || ROLE_CATALOG[0];
}
function getActiveVer(){
  return state.versions.find(v=>v.id===state.activeVer) || state.versions[0];
}

function uid(){ return 'v' + Math.random().toString(36).slice(2,9); }

/* ---------------- 示例数据 ---------------- */
let EXAMPLE_REFS=[]; // 示例索引，供示例选择器使用
function buildExample(idx){
  const EXAMPLES=[
    {role:'backend', tpl:{ roleId:'backend',
      basic:{ name:'李琛', phone:'138-0000-0000', email:'lichen.dev@example.com', gender:'男', age:'22', politics:'共青团员', degree:'本科', school:'杭州电子科技大学', major:'计算机科学与技术', gradYear:'2026', github:'https://github.com/lichen', blog:'', portfolio:'https://lichen.vercel.app', photo:'' },
      education:[{ school:'杭州电子科技大学', major:'计算机科学与技术', degree:'本科', start:'2022.09', end:'2026.06', rank:'专业前 15%', gpa:'3.5 / 4.0', courses:'数据结构、计算机网络、操作系统、数据库系统原理、Java 程序设计', honors:'校级二等奖学金、蓝桥杯省赛三等奖' }],
      experiences:[{ org:'某科技公司（远程实习）', role:'Java 后端开发实习生', start:'2025.07', end:'2025.10', desc:'参与电商后台 RESTful 接口开发，负责商品模块 CRUD 与分页查询；使用 Spring Boot + MyBatis 重构 3 个接口，压测响应时间下降 20%；配合前端联调并修复跨域与参数校验问题。' }],
      projects:[{ name:'校园二手交易平台', role:'项目负责人 / 后端', tech:'Spring Boot + MySQL + Redis', start:'2025.03', end:'2025.06', goal:'解决校园闲置物品信息零散、交易撮合效率低的问题，搭建 B2C 二手交易平台。', actions:'设计用户、商品、订单、收藏 4 类核心数据表并建立索引；实现登录鉴权（JWT）、商品搜索、购物车与订单流程；使用 Redis 缓存热点商品并做库存扣减。', results:'单日可支撑约 2000 次商品查询，接口平均响应 <300ms；完成 30+ 个接口的功能测试用例，覆盖主要业务路径。' }],
      skills:{ tech:'熟练使用 Java、Spring Boot、MyBatis；掌握 MySQL 事务与索引、Redis 基本使用；会使用 Git 进行版本管理，能基于 Postman 完成接口调试。', certs:'英语四级、软考初级程序员', office:'熟练使用 Word、Excel、Markdown，能编写接口文档与项目说明。' },
      summary:'计算机科学与技术专业，具备 Java 后端开发实际项目经验，熟悉接口开发、数据库设计与基本性能优化；学习能力强、做事严谨，能快速上手团队开发流程。' }},
    {role:'frontend', tpl:{ roleId:'frontend',
      basic:{ name:'王梓涵', phone:'139-0000-0000', email:'wangzihan@example.com', gender:'女', age:'21', politics:'共青团员', degree:'本科', school:'南京邮电大学', major:'软件工程', gradYear:'2027', github:'https://github.com/wangzihan', blog:'https://blog.wangzihan.dev', portfolio:'', photo:'' },
      education:[{ school:'南京邮电大学', major:'软件工程', degree:'本科', start:'2023.09', end:'2027.06', rank:'专业前 20%', gpa:'3.4 / 4.0', courses:'前端开发基础、JavaScript、计算机网络、数据库系统原理、交互设计', honors:'校级科技创新奖学金、网页设计大赛二等奖' }],
      experiences:[{ org:'校内工作室', role:'前端开发成员', start:'2025.03', end:'至今', desc:'参与学院活动报名系统前端开发，负责页面搭建与组件封装；使用 Vue3 + Element Plus 还原 6 个核心页面，优化移动端适配与交互反馈。' }],
      projects:[{ name:'个人博客系统', role:'独立开发', tech:'Vue3 + Vite + Tailwind CSS', start:'2025.05', end:'2025.08', goal:'搭建个人技术博客，沉淀学习笔记并练习前端工程化。', actions:'实现文章列表、标签筛选、Markdown 渲染与暗色模式；封装异步请求与状态管理；优化首屏加载，使用懒加载与代码分割。', results:'部署上线后 Lighthouse 性能评分 90+；累计撰写 20+ 篇技术文章，形成稳定的版本管理习惯。' }],
      skills:{ tech:'熟练使用 HTML5、CSS3、JavaScript、Vue3、Vite；掌握 Tailwind CSS 与响应式布局；了解 TypeScript、Git、npm 工程化流程。', certs:'大学英语四级', office:'熟练使用 Word、Excel、PPT 与 Figma 基础操作。' },
      summary:'软件工程专业学生，有实际前端项目与工程化实践，注重组件复用与体验细节；责任心强、学习快，能独立推进页面从设计到上线的完整流程。' }},
    {role:'test', tpl:{ roleId:'test',
      basic:{ name:'周雨桐', phone:'137-0000-0000', email:'zhouyutong@example.com', gender:'女', age:'22', politics:'共青团员', degree:'本科', school:'重庆邮电大学', major:'软件工程', gradYear:'2026', github:'https://github.com/zhouyutong', blog:'', portfolio:'', photo:'' },
      education:[{ school:'重庆邮电大学', major:'软件工程', degree:'本科', start:'2022.09', end:'2026.06', rank:'专业前 25%', gpa:'3.3 / 4.0', courses:'软件测试技术、软件工程、数据库系统原理、操作系统、计算机网络', honors:'校级三等奖学金' }],
      experiences:[{ org:'某互联网公司（测试实习）', role:'软件测试实习生', start:'2025.07', end:'2025.09', desc:'参与 Web 端功能测试与回归测试，编写并执行 80+ 条测试用例，发现并跟踪 25+ 个缺陷；使用 Postman 完成接口测试，配合开发定位问题并验证修复。' }],
      projects:[{ name:'在线考试系统（测试模块）', role:'测试负责人', tech:'Java + MySQL + Selenium', start:'2025.03', end:'2025.06', goal:'保障在线考试系统核心功能质量，覆盖注册、登录、组卷、交卷评分等流程。', actions:'设计等价类、边界值测试用例 60+ 条；使用 Selenium 编写自动化冒烟脚本；搭建缺陷跟踪表，统计缺陷分布与修复状态。', results:'核心功能测试通过率提升至 95% 以上，回归测试耗时由 2 小时压缩至 30 分钟。' }],
      skills:{ tech:'掌握软件测试流程与用例设计方法（等价类、边界值）；能使用 Postman 做接口测试、Selenium 做 Web 自动化；熟悉 MySQL 基本查询与缺陷管理流程。', certs:'计算机二级、英语四级', office:'熟练使用 Excel 进行测试数据整理与报告输出。' },
      summary:'软件工程专业，具备测试实习与项目测试经验，熟悉测试用例设计与执行、缺陷跟踪与回归流程；做事严谨细致，有较强的质量意识与文档能力。' }},
    {role:'embedded', tpl:{ roleId:'embedded',
      basic:{ name:'赵明轩', phone:'133-0000-0000', email:'zhaomingxuan@example.com', gender:'男', age:'23', politics:'共青团员', degree:'本科', school:'西安电子科技大学', major:'电子信息工程', gradYear:'2026', github:'https://github.com/zhaomingxuan', blog:'', portfolio:'', photo:'' },
      education:[{ school:'西安电子科技大学', major:'电子信息工程', degree:'本科', start:'2022.09', end:'2026.06', rank:'专业前 20%', gpa:'3.5 / 4.0', courses:'C 语言程序设计、单片机原理与应用、嵌入式系统设计、操作系统、数字电路、信号与系统', honors:'校级二等奖学金、全国大学生电子设计竞赛省二等奖' }],
      experiences:[{ org:'某汽车电子公司（研发实习）', role:'嵌入式软件开发实习生', start:'2025.07', end:'2025.10', desc:'参与车载仪表盘固件开发，基于 STM32 完成 CAN 通信模块的收发与过滤配置；负责 3 个仪表指示灯驱动，定位并修复 2 个中断优先级冲突导致的偶发丢帧问题。' }],
      projects:[{ name:'基于 STM32 的环境数据采集系统', role:'独立开发', tech:'STM32F103 + FreeRTOS + I2C/SPI + UART', start:'2025.03', end:'2025.06', goal:'设计一套多传感器环境数据采集与上报系统，实现温湿度、光照等数据的周期采集与串口上报。', actions:'基于 FreeRTOS 划分采集、处理、通信三个任务并配置优先级；通过 I2C 驱动温湿度传感器、SPI 驱动 Flash 存储；设计环形缓冲区与 CRC 校验保证串口传输可靠性。', results:'系统连续运行 72 小时无死机，数据采集误差控制在 ±2% 以内；完成中断、DMA 与低功耗模式的综合调试。' }],
      skills:{ tech:'熟练使用 C 语言进行嵌入式开发，掌握 STM32 外设（GPIO/UART/I2C/SPI/CAN/定时器）配置与寄存器级调试；了解 FreeRTOS 任务调度与中断管理；会使用 Keil MDK、STM32CubeMX、J-Link；了解 Linux 基础与 Makefile。', certs:'英语四级、CET-6', office:'熟练使用 Word、Excel，能编写模块设计文档与调试记录。' },
      summary:'电子信息工程专业，具备嵌入式开发实习与完整项目经验，熟悉 STM32 外设驱动、FreeRTOS 任务设计与常用通信协议；动手能力强，做事细致，能独立完成从原理图理解到固件调试的闭环。' }},
    {role:'algo', tpl:{ roleId:'algo',
      basic:{ name:'吴思远', phone:'136-0000-0000', email:'wusiyuan@example.com', gender:'男', age:'22', politics:'共青团员', degree:'本科', school:'中国科学技术大学', major:'计算机科学与技术', gradYear:'2026', github:'https://github.com/wusiyuan-algo', blog:'', portfolio:'', photo:'' },
      education:[{ school:'中国科学技术大学', major:'计算机科学与技术', degree:'本科', start:'2022.09', end:'2026.06', rank:'专业前 10%', gpa:'3.8 / 4.0', courses:'数据结构与算法、机器学习、深度学习、概率论与数理统计、最优化方法、计算机视觉', honors:'国家奖学金、全国大学生数学建模竞赛省一等奖、Kaggle 银牌' }],
      experiences:[{ org:'某互联网公司（算法实习）', role:'推荐算法实习生', start:'2025.07', end:'2025.10', desc:'参与信息流召回模块迭代，基于协同过滤与向量召回优化候选集；实现一个双塔召回模型并完成离线评估，召回率较基线提升 8%；配合工程同学完成特征管道对接。' }],
      projects:[{ name:'基于深度学习的文本分类系统', role:'独立开发', tech:'Python + PyTorch + BERT + scikit-learn', start:'2025.03', end:'2025.06', goal:'构建一套面向中文新闻的文本分类系统，在有限算力下追求精度与推理效率的平衡。', actions:'对比 TextCNN、LSTM 与 BERT 三类模型并做消融实验；使用分层抽样与数据增强缓解类别不均衡；通过知识蒸馏将 BERT 压缩为轻量模型并量化部署。', results:'测试集准确率 94.2%，较 TextCNN 基线提升 6.5 个百分点；蒸馏后模型体积缩小 75%，单条推理耗时从 38ms 降到 9ms。' }],
      skills:{ tech:'熟练使用 Python 进行算法开发，掌握 PyTorch、scikit-learn；理解常见机器学习/深度学习模型（LR、XGBoost、CNN、BERT）原理与调优；熟悉 SQL 与 Pandas 数据处理；了解模型部署与 ONNX/TensorRT 基础。', certs:'英语六级、CET-6', office:'熟练使用 Word、Excel、LaTeX，能撰写实验报告与技术文档。' },
      summary:'计算机科学专业前 10%，具备算法实习与完整建模项目经验，熟悉从数据处理、模型训练到评估部署的闭环；数学基础扎实，有竞赛获奖经历，学习能力强，能快速跟进前沿论文并落地验证。' }},
    {role:'devops', tpl:{ roleId:'devops',
      basic:{ name:'郑凯', phone:'135-0000-0000', email:'zhengkai@example.com', gender:'男', age:'22', politics:'共青团员', degree:'本科', school:'华中科技大学', major:'计算机科学与技术', gradYear:'2026', github:'https://github.com/zhengkai-ops', blog:'', portfolio:'', photo:'' },
      education:[{ school:'华中科技大学', major:'计算机科学与技术', degree:'本科', start:'2022.09', end:'2026.06', rank:'专业前 20%', gpa:'3.5 / 4.0', courses:'操作系统、计算机网络、Linux 系统编程、数据库系统原理、云计算与虚拟化、软件工程', honors:'校级二等奖学金、全国大学生计算机系统能力大赛（OS 组）省二等奖' }],
      experiences:[{ org:'某云计算公司（运维实习）', role:'运维开发实习生', start:'2025.07', end:'2025.09', desc:'参与内部 K8s 集群维护与监控告警治理；编写 Shell/Python 脚本自动化日志清理与巡检，将人工巡检耗时从每天 1 小时压缩到 10 分钟；协助排查 3 起线上服务异常。' }],
      projects:[{ name:'个人博客站点的容器化与 CI/CD 流水线', role:'独立搭建', tech:'Docker + GitHub Actions + Nginx + Prometheus', start:'2025.04', end:'2025.06', goal:'为零成本搭建并自动化部署个人站点，实践完整的容器化与持续交付流程。', actions:'将站点容器化并编写 Dockerfile 多阶段构建；用 GitHub Actions 实现 push 自动构建镜像并部署；配置 Nginx 反向代理与 HTTPS；接入 Prometheus + Grafana 监控与告警。', results:'实现代码提交后 3 分钟内自动上线，部署零手工操作；站点可用性 99.9%，告警可在 1 分钟内触达。' }],
      skills:{ tech:'熟悉 Linux 常用命令与 Shell/Python 脚本编写；掌握 Docker 容器化、了解 Kubernetes 基本概念与 kubectl 操作；熟悉 Git、GitHub Actions/Jenkins CI/CD；了解 Prometheus、Grafana 监控与 Nginx 配置。', certs:'英语四级、计算机三级（网络技术）', office:'熟练使用 Word、Excel，能编写部署手册与故障复盘文档。' },
      summary:'计算机科学专业，具备云计算公司运维实习与完整的容器化/CI-CD 项目经验，熟悉 Linux、Docker 与自动化脚本；动手能力强、责任心强，对线上稳定性与自动化提效有浓厚兴趣。' }},
    {role:'product', tpl:{ roleId:'product',
      basic:{ name:'林清雅', phone:'134-0000-0000', email:'linqingya@example.com', gender:'女', age:'22', politics:'中共党员', degree:'本科', school:'武汉大学', major:'信息管理与信息系统', gradYear:'2026', github:'', blog:'', portfolio:'https://linqingya.design', photo:'' },
      education:[{ school:'武汉大学', major:'信息管理与信息系统', degree:'本科', start:'2022.09', end:'2026.06', rank:'专业前 12%', gpa:'3.7 / 4.0', courses:'管理学原理、数据分析与可视化、数据库系统、用户体验设计、项目管理、市场调研', honors:'校级优秀学生干部、全国大学生市场调查与分析大赛省二等奖' }],
      experiences:[{ org:'某互联网公司（产品实习）', role:'产品经理实习生', start:'2025.07', end:'2025.10', desc:'负责商家端工作台一个功能模块的需求梳理与跟进；输出 3 份 PRD 并推动 2 个版本上线；通过埋点分析定位用户流失环节，推动改版后该功能周活跃提升 18%。' }],
      projects:[{ name:'校园二手交易平台（产品侧）', role:'产品负责人', tech:'Axure + 问卷星 + Excel', start:'2025.03', end:'2025.06', goal:'洞察学生二手交易痛点，设计一套降低信息不对称、提升成交率的方案。', actions:'调研 300+ 份问卷并访谈 15 名用户，提炼三类核心需求；绘制用户旅程图与信息架构；输出含信用体系与站内沟通的完整方案并做可用性测试。', results:'方案在课程路演获评优秀项目；可用性测试任务完成率从 60% 提升到 90%，形成一份可落地的产品原型。' }],
      skills:{ tech:'具备需求分析、PRD 撰写与原型设计（Axure/Figma）能力；熟悉用户调研、竞品分析与数据分析方法；能使用 SQL 与 Excel 进行基础取数与看板制作；了解 A/B 测试思路。', certs:'英语六级、计算机二级', office:'熟练使用 Word、Excel、PPT 与 Figma，擅长结构化表达与跨角色沟通。' },
      summary:'信息管理专业前 12%，具备产品实习与完整的从调研到原型项目经验，熟悉需求分析、用户研究与数据分析；沟通协调能力强，学生工作经验丰富，能独立推动需求落地。' }},
    {role:'ba', tpl:{ roleId:'ba',
      basic:{ name:'苏若曦', phone:'133-0000-0000', email:'suruoxi@example.com', gender:'女', age:'22', politics:'共青团员', degree:'本科', school:'中山大学', major:'工商管理', gradYear:'2026', github:'', blog:'', portfolio:'', photo:'' },
      education:[{ school:'中山大学', major:'工商管理', degree:'本科', start:'2022.09', end:'2026.06', rank:'专业前 15%', gpa:'3.6 / 4.0', courses:'管理学、微观经济学、会计学、统计学、数据挖掘、运营管理', honors:'校级二等奖学金、全国大学生商业精英挑战赛省三等奖' }],
      experiences:[{ org:'某咨询公司（分析实习）', role:'商业分析实习生', start:'2025.07', end:'2025.09', desc:'参与一个零售客户的市场进入项目，负责数据清洗与竞品对标；用 Excel 与 SQL 整理 5 个城市销售数据，输出图表支撑客户决策；协助撰写 2 份客户汇报材料。' }],
      projects:[{ name:'校园咖啡消费行为分析', role:'负责人', tech:'Excel + SPSS + Python', start:'2025.03', end:'2025.06', goal:'分析校园咖啡消费偏好与价格敏感度，为校园咖啡店选址与定价提供数据建议。', actions:'设计并回收 400+ 份问卷，用 SPSS 做交叉分析与相关性检验；用 Python 清洗数据并做聚类，划分三类消费人群；输出定价与选址建议报告。', results:'识别出价格敏感型与品质偏好型两类核心客群；给出的差异化定价建议被校园咖啡店采纳，试运营期客单价提升 12%。' }],
      skills:{ tech:'熟练使用 Excel（透视表、函数、图表）进行数据分析；掌握 SQL 基础查询；会用 SPSS、Python（Pandas）做统计分析；具备问卷设计、商业建模与报告撰写能力。', certs:'英语六级、计算机二级', office:'熟练使用 Word、Excel、PPT，擅长数据可视化与汇报材料制作。' },
      summary:'工商管理专业前 15%，具备咨询公司分析实习与完整的商业分析项目经验，熟悉数据清洗、统计分析与商业洞察；逻辑清晰、细致严谨，能把数据转化为可执行的业务建议。' }},
    {role:'backend', tpl:{ roleId:'backend', stage:'social',
      basic:{ name:'张浩', phone:'136-0000-0000', email:'zhanghao@example.com', gender:'男', age:'27', politics:'群众', degree:'本科', school:'杭州电子科技大学', major:'计算机科学与技术', gradYear:'2021', years:'3 年经验', city:'杭州', available:'一个月内', github:'https://github.com/zhanghao-dev', blog:'', portfolio:'', photo:'' },
      education:[{ school:'杭州电子科技大学', major:'计算机科学与技术', degree:'本科', start:'2017.09', end:'2021.06', rank:'', gpa:'3.4 / 4.0', courses:'', honors:'' }],
      experiences:[
        { org:'某电商科技有限公司', role:'Java 后端工程师', start:'2023.03', end:'至今', desc:'负责订单与库存核心链路，主导分库分表改造，日均订单 40w+ 场景下 P99 延迟从 800ms 降至 280ms；推动接口幂等与消息重试规范，故障恢复时间缩短 40%。' },
        { org:'某软件外包公司', role:'后端开发工程师', start:'2021.07', end:'2023.02', desc:'参与 SaaS 基建迭代，交付 20+ REST 接口；编写单元/集成测试，核心模块覆盖率从 35% 提升到 72%；支撑 3 个客户上线交付。' }
      ],
      projects:[{ name:'订单中台重构', role:'核心开发', tech:'Spring Boot + MySQL + RocketMQ + Redis', start:'2024.02', end:'2024.11', goal:'解决订单状态机分散、超时关单不一致问题，统一交易状态流转。', actions:'梳理 6 类状态迁移；引入延迟消息与对账任务；抽离领域服务并补齐监控告警。', results:'状态不一致工单下降 90%；对账差异从日均 200+ 降到个位数。' }],
      skills:{ tech:'熟练使用 Java、Spring Boot、MyBatis；掌握 MySQL 分库分表、索引优化与事务；熟悉 Redis、RocketMQ、Docker、K8s 基础；有线上稳定性与性能调优经验。', certs:'软考中级软件设计师', office:'擅长技术方案文档、故障复盘与跨团队协作。' },
      summary:'3 年 Java 后端经验，深耕电商交易链路，具备高并发改造与稳定性治理实战；关注可观测性与工程规范，能在业务节奏中稳定交付。' }},
    {role:'frontend', tpl:{ roleId:'frontend', stage:'social',
      basic:{ name:'陈思远', phone:'135-0000-0000', email:'chensiyuan@example.com', gender:'男', age:'29', politics:'群众', degree:'硕士', school:'浙江大学', major:'软件工程', gradYear:'2021', years:'4 年经验', city:'上海', available:'随时', github:'https://github.com/siyuan-fe', blog:'https://blog.siyuan.dev', portfolio:'https://siyuan.dev', photo:'' },
      education:[{ school:'浙江大学', major:'软件工程', degree:'硕士', start:'2018.09', end:'2021.06', rank:'', gpa:'3.6 / 4.0', courses:'', honors:'' }],
      experiences:[
        { org:'某互联网公司', role:'前端工程师', start:'2022.06', end:'至今', desc:'负责 B 端工作台与低代码表单引擎；落地组件库 30+ 组件，团队复用率超 70%；首屏加载优化 42%，错误率下降 25%。' },
        { org:'某创业公司', role:'前端开发', start:'2021.07', end:'2022.05', desc:'从 0 搭建管理后台与 H5 活动页框架；推动 TypeScript 收敛与 CI 门禁，线上白屏问题减少 60%。' }
      ],
      projects:[{ name:'企业低代码表单平台', role:'前端负责人', tech:'React + TypeScript + Vite', start:'2023.04', end:'2024.08', goal:'让运营同学可配置审批/采集表单，缩短业务上线周期。', actions:'设计 schema 驱动渲染；实现条件联动、校验与版本回滚；建设可视化搭建与权限体系。', results:'单表单搭建时间从 2 天降到 2 小时；服务 12 个业务线，月活配置 300+。' }],
      skills:{ tech:'熟练使用 React/Vue、TypeScript、Vite、Webpack；具备组件库、可视化搭建与性能优化经验；熟悉 Node.js BFF 与前端监控。', certs:'', office:'擅长需求拆解、技术方案评审与新人带教。' },
      summary:'4 年前端经验，长期负责 B 端复杂交互与工程化；重视体验指标与可维护性，能推动跨端协作并沉淀可复用资产。' }},
    {role:'test', tpl:{ roleId:'test', stage:'social',
      basic:{ name:'林婉', phone:'134-0000-0000', email:'linwan@example.com', gender:'女', age:'28', politics:'群众', degree:'本科', school:'南京邮电大学', major:'软件工程', gradYear:'2020', years:'5 年经验', city:'南京', available:'两周内', github:'', blog:'', portfolio:'', photo:'' },
      education:[{ school:'南京邮电大学', major:'软件工程', degree:'本科', start:'2016.09', end:'2020.06', rank:'', gpa:'3.2 / 4.0', courses:'', honors:'' }],
      experiences:[
        { org:'某金融软件公司', role:'测试开发工程师', start:'2021.05', end:'至今', desc:'负责核心支付链路质量保障；搭建接口自动化平台，回归耗时从 6h 降到 50min；推动质量门禁，严重线上缺陷同比下降 45%。' },
        { org:'某软件公司', role:'软件测试工程师', start:'2020.07', end:'2021.04', desc:'执行功能/回归测试 2000+ 用例；独立完成 3 个版本发版验证，输出风险评估报告。' }
      ],
      projects:[{ name:'支付链路自动化平台', role:'测试负责人', tech:'Python + Pytest + Allure + Jenkins', start:'2023.01', end:'2024.06', goal:'覆盖收银、退款、对账等关键路径，降低人工回归成本。', actions:'设计分层用例与数据工厂；接入 CI 每日构建；建立失败归因看板。', results:'关键路径自动化覆盖率 85%+；误报率控制在 5% 以内。' }],
      skills:{ tech:'具备测试用例设计、接口/UI 自动化、性能测试与质量度量经验；熟练 Python/Pytest、Postman、JMeter；熟悉 CI/CD 与缺陷运营。', certs:'ISTQB 基础级', office:'擅长测试计划、风险分析与跨角色协同。' },
      summary:'5 年测试/测开经验，熟悉金融与交易类业务；能把质量策略落到自动化与流程门禁，持续降低回归成本与线上风险。' }},
    {role:'embedded', tpl:{ roleId:'embedded', stage:'social',
      basic:{ name:'赵启明', phone:'133-0000-0000', email:'zhaoqiming@example.com', gender:'男', age:'30', politics:'群众', degree:'本科', school:'西安电子科技大学', major:'电子信息工程', gradYear:'2019', years:'5 年经验', city:'武汉', available:'一个月内', github:'https://github.com/zhaoqiming-mcu', blog:'', portfolio:'', photo:'' },
      education:[{ school:'西安电子科技大学', major:'电子信息工程', degree:'本科', start:'2015.09', end:'2019.06', rank:'', gpa:'3.5 / 4.0', courses:'', honors:'' }],
      experiences:[
        { org:'某汽车电子公司', role:'嵌入式软件工程师', start:'2022.04', end:'至今', desc:'负责车身控制器（BCM）应用层开发，基于 NXP S32K + AUTOSAR 架构；主导 CAN 通信与诊断模块，完成 3 个车型项目量产交付，现场故障率下降 30%。' },
        { org:'某消费电子公司', role:'嵌入式开发工程师', start:'2019.07', end:'2022.03', desc:'开发智能家电主控固件（STM32 + FreeRTOS）；实现 OTA 升级与低功耗管理，待机功耗降低 45%；配合硬件完成 EMC 整改。' }
      ],
      projects:[{ name:'车身控制器（BCM）应用层开发', role:'模块负责人', tech:'C + NXP S32K + AUTOSAR + CAN/LIN', start:'2023.02', end:'2024.05', goal:'交付符合 OEM 规范的车身控制模块，覆盖灯光、门锁、雨刮等逻辑。', actions:'基于 AUTOSAR 分层设计应用软件；实现 CAN 报文收发、UDS 诊断与 DTC 管理；编写单元测试并完成 HIL 台架验证。', results:'一次性通过 OEM 审核；量产装车 5 万+ 台，软件相关售后索赔接近于零。' }],
      skills:{ tech:'熟练使用 C/C++ 进行嵌入式开发；掌握 STM32/NXP 等 MCU、FreeRTOS、CAN/UART/I2C/SPI；熟悉 AUTOSAR 架构、UDS 诊断与低功耗设计；会使用示波器/逻辑分析仪调试。', certs:'英语六级', office:'擅长技术文档编写、问题复盘与跨部门（硬件/测试）协作。' },
      summary:'5 年嵌入式开发经验，深耕汽车电子与消费电子固件；熟悉从需求到量产的完整流程，重视代码规范、可测试性与现场可靠性。' }},
    {role:'product', tpl:{ roleId:'product', stage:'social',
      basic:{ name:'孙悦', phone:'132-0000-0000', email:'sunyue@example.com', gender:'女', age:'29', politics:'群众', degree:'本科', school:'武汉大学', major:'信息管理与信息系统', gradYear:'2020', years:'4 年经验', city:'深圳', available:'两周内', github:'', blog:'', portfolio:'', photo:'' },
      education:[{ school:'武汉大学', major:'信息管理与信息系统', degree:'本科', start:'2016.09', end:'2020.06', rank:'', gpa:'3.6 / 4.0', courses:'', honors:'' }],
      experiences:[
        { org:'某 SaaS 公司', role:'高级产品经理', start:'2022.03', end:'至今', desc:'负责商家工作台从 0 到 1；通过埋点分析与用户访谈定位流失环节，改版后商家激活率提升 35%；推动需求评审与版本节奏规范化。' },
        { org:'某电商公司', role:'产品经理', start:'2020.07', end:'2022.02', desc:'负责订单与售后流程优化；重构退款链路，客诉率下降 28%；协调研发/运营/客服落地 6 个版本迭代。' }
      ],
      projects:[{ name:'商家运营工作台', role:'产品负责人', tech:'Axure + 神策埋点 + SQL', start:'2023.05', end:'2024.09', goal:'为商家提供一站式经营分析工具，提升留存与 GMV。', actions:'拆解商家经营路径，定义核心指标看板；设计营销活动配置与数据回流；主导 3 轮灰度与可用性测试。', results:'商家月活提升 40%；使用工作台的商家 GMV 环比平均增长 18%。' }],
      skills:{ tech:'具备需求分析、PRD 撰写、原型设计与项目排期能力；熟练使用 Axure/Figma、神策/GrowingIO、SQL 取数；熟悉 A/B 测试与数据分析。', certs:'NPDP 产品经理国际资格认证', office:'擅长跨部门沟通、向上汇报与用户研究。' },
      summary:'4 年 B 端产品经验，擅长从数据与用户视角发现机会并推动落地；沟通协调能力强，能在资源有限下按节奏交付业务价值。' }},
    {role:'ba', tpl:{ roleId:'ba', stage:'social',
      basic:{ name:'何雅静', phone:'131-0000-0000', email:'heyajing@example.com', gender:'女', age:'27', politics:'群众', degree:'本科', school:'中南财经政法大学', major:'工商管理', gradYear:'2021', years:'3 年经验', city:'成都', available:'随时', github:'', blog:'', portfolio:'', photo:'' },
      education:[{ school:'中南财经政法大学', major:'工商管理', degree:'本科', start:'2017.09', end:'2021.06', rank:'', gpa:'3.5 / 4.0', courses:'', honors:'' }],
      experiences:[
        { org:'某互联网公司', role:'商业分析师', start:'2022.06', end:'至今', desc:'负责业务线经营分析与预算管理；搭建月度经营看板，将人工报表耗时从 3 天压缩到半天；输出定价与补贴策略建议，毛利改善 2.3 个百分点。' },
        { org:'某咨询公司', role:'分析师', start:'2021.07', end:'2022.05', desc:'参与 4 个零售/快消咨询项目；完成市场调研、竞品对标与财务建模，交付客户汇报材料。' }
      ],
      projects:[{ name:'经营分析看板与预算体系', role:'主要负责人', tech:'SQL + Tableau + Excel', start:'2023.03', end:'2023.12', goal:'统一业务口径，提升经营决策效率。', actions:'梳理核心指标字典与取数逻辑；搭建自动化看板与预警规则；组织跨部门口径对齐与培训。', results:'看板覆盖 5 条业务线，月度复盘会准备时间缩短 80%；异常预警平均提前 5 天发现。' }],
      skills:{ tech:'熟练使用 SQL 进行数据提取与分析；掌握 Excel 建模、Tableau/Power BI 可视化；具备预算管理、经营复盘与商业分析框架经验。', certs:'英语六级', office:'擅长结构化表达、汇报材料撰写与跨团队协同。' },
      summary:'3 年商业分析经验，熟悉互联网业务经营分析与预算流程；数据敏感、逻辑清晰，能把分析结论转化为可执行的业务建议。' }},
    {role:'algo', tpl:{ roleId:'algo', stage:'social',
      basic:{ name:'罗一鸣', phone:'130-0000-0000', email:'luoyiming@example.com', gender:'男', age:'28', politics:'群众', degree:'硕士', school:'中国科学技术大学', major:'计算机科学与技术', gradYear:'2021', years:'3 年经验', city:'北京', available:'一个月内', github:'https://github.com/luoyiming-algo', blog:'', portfolio:'', photo:'' },
      education:[{ school:'中国科学技术大学', major:'计算机科学与技术', degree:'硕士', start:'2018.09', end:'2021.06', rank:'', gpa:'3.7 / 4.0', courses:'', honors:'研究生学业奖学金' }],
      experiences:[
        { org:'某推荐系统公司', role:'算法工程师', start:'2022.05', end:'至今', desc:'负责信息流召回与排序模型迭代；将排序模型升级为 DIN 注意力结构，CTR 提升 6.2%；优化特征工程与在线服务，推理耗时下降 35%。' },
        { org:'某 AI 创业公司', role:'机器学习工程师', start:'2021.07', end:'2022.04', desc:'搭建用户画像与 Lookalike 扩量模型；用 XGBoost 替换规则策略，转化率提升 12%。' }
      ],
      projects:[{ name:'精排模型结构升级', role:'核心开发', tech:'Python + TensorFlow + Spark + CUDA', start:'2023.06', end:'2024.03', goal:'提升推荐精排 CTR 与 CVR 预估精度。', actions:'设计用户行为序列建模与多任务学习结构；重构特征管道并做线上 A/B；优化 embedding 与量化部署。', results:'CTR 相对提升 6.2%、CVR 提升 4.1%；单卡吞吐提升 1.5 倍。' }],
      skills:{ tech:'熟练使用 Python、TensorFlow/PyTorch；掌握推荐/排序常用模型（DIN、MMoE）与特征工程；熟悉 Spark 数据处理、SQL、CUDA 与模型部署优化。', certs:'英语六级', office:'擅长实验设计、论文/技术调研与跨团队方案对齐。' },
      summary:'3 年算法经验，专注推荐排序与模型落地；重视离线到线上一致性与推理性能，能独立推动模型从调研到全量上线。' }},
    {role:'devops', tpl:{ roleId:'devops', stage:'social',
      basic:{ name:'邓子豪', phone:'189-0000-0000', email:'dengzihao@example.com', gender:'男', age:'28', politics:'群众', degree:'本科', school:'华中科技大学', major:'计算机科学与技术', gradYear:'2020', years:'4 年经验', city:'广州', available:'两周内', github:'https://github.com/dengzihao-ops', blog:'', portfolio:'', photo:'' },
      education:[{ school:'华中科技大学', major:'计算机科学与技术', degree:'本科', start:'2016.09', end:'2020.06', rank:'', gpa:'3.3 / 4.0', courses:'', honors:'' }],
      experiences:[
        { org:'某云计算公司', role:'DevOps 工程师', start:'2022.08', end:'至今', desc:'负责 200+ 节点 K8s 集群稳定性；建设 CI/CD 流水线，发布效率提升 3 倍；落地监控告警体系，平均故障恢复时间（MTTR）缩短 50%。' },
        { org:'某游戏公司', role:'运维工程师', start:'2020.07', end:'2022.07', desc:'维护游戏服与数据库；编写自动化脚本，将开服流程从 4 小时压缩到 20 分钟；处理高负载与突发流量。' }
      ],
      projects:[{ name:'容器化与 CI/CD 平台建设', role:'平台负责人', tech:'K8s + Docker + Jenkins + Prometheus + Ansible', start:'2023.04', end:'2024.02', goal:'统一研发到上线的交付流程，提升发布效率与稳定性。', actions:'推动业务容器化并设计 Helm Chart；搭建 Jenkins 流水线与制品库；建设 Prometheus + Grafana 监控告警与值班机制。', results:'发布频率从周级提升到日级；线上故障 MTTR 从 40min 降到 18min。' }],
      skills:{ tech:'熟练使用 Linux、Shell/Python 自动化；掌握 Docker、K8s、Jenkins、Ansible、Prometheus/Grafana；熟悉 Nginx、MySQL 运维与云平台（阿里云/AWS）。', certs:'CKA（Certified Kubernetes Administrator）', office:'擅长故障复盘、值班协作与运维规范文档建设。' },
      summary:'4 年 DevOps/SRE 经验，专注容器化、CI/CD 与可观测性；以自动化和稳定性为导向，能支撑业务快速迭代下的高可用交付。' }}
  ];
  EXAMPLE_REFS=EXAMPLES;
  const src = EXAMPLES[idx===undefined ? 0 : (idx<0 ? (Math.random()*EXAMPLES.length)|0 : idx)].tpl;
  const copy = JSON.parse(JSON.stringify(src));
  copy.id = uid();
  copy.stage = src.stage || 'campus';
  copy.name = copy.basic.name + ' · 示例';
  copy.roleId = src.roleId;
  return copy;
}

/* ---------------- 外观设置 ---------------- */
function saveSettingsOnly(){
  try{ localStorage.setItem('resumecraft_settings_v1', JSON.stringify(settings)); }
  catch(e){ /* ignore quota on appearance */ }
}
function applyAppearance(opts){
  opts=opts||{};
  document.documentElement.style.setProperty('--accent', settings.accent);
  document.documentElement.style.setProperty('--accent-solid', settings.accent);
  const isDark = settings.theme==='dark';
  const isGlass = !isDark;
  // 切换瞬间关掉过渡，避免“糊一下”的延迟感
  if(opts.instant){
    document.body.classList.add('theme-switching');
  }
  document.body.classList.toggle('dark', isDark);
  document.body.classList.toggle('glass', isGlass);
  document.body.classList.toggle('wb-aurora', isDark);
  const lp=document.getElementById('layoutPicker'); if(lp) lp.value=settings.layout;
  const tp=document.getElementById('themePicker'); if(tp) tp.value=(settings.theme==='dark'?'dark':'glass');
  const ap=document.getElementById('accentPicker'); if(ap) ap.value=settings.accent;
  const ct=document.getElementById('contentTheme'); if(ct) ct.value=settings.contentTheme;
  const sheet=document.getElementById('sheet');
  if(sheet){
    const fs=(settings.fontScale||100)/100;
    sheet.style.fontSize=(13*fs)+'px';
    sheet.classList.remove('density-tight','density-loose');
    if(settings.density==='tight') sheet.classList.add('density-tight');
    if(settings.density==='loose') sheet.classList.add('density-loose');
  }
}
function setFontScale(v){
  settings.fontScale=Math.max(85, Math.min(125, parseInt(v,10)||100));
  applyAppearance(); saveState(); renderPreview(); renderPageBadge(); setSaveHint('已保存外观');
}
function setDensity(v){
  settings.density=v||'normal';
  applyAppearance(); saveState(); renderPreview(); renderPageBadge(); setSaveHint('已保存外观');
}
function resetAppearance(){
  settings.accent='#2f5edb'; settings.layout='single'; settings.theme='glass';
  settings.contentTheme='clean'; settings.fontScale=100; settings.density='normal';
  settings.show={courses:true,honors:true,politics:true,age:true,office:true,photoMeta:true};
  applyAppearance(); saveState(); renderAll(); toast('已重置外观');
}
function toggleShow(key){
  settings.show=settings.show||{};
  settings.show[key]=!settings.show[key];
  saveState(); renderPreview(); renderEditor(); renderCompleteness(); setSaveHint('已保存显示设置');
}
function setAccent(v){ settings.accent=v; applyAppearance({instant:true}); renderPreview(); setTimeout(saveSettingsOnly,0); setSaveHint('已保存外观'); requestAnimationFrame(()=>document.body.classList.remove('theme-switching')); }
function setLayout(v){ settings.layout=v; applyAppearance({instant:true}); renderPreview(); setTimeout(saveSettingsOnly,0); setSaveHint('已保存外观'); requestAnimationFrame(()=>document.body.classList.remove('theme-switching')); }
function setContentTheme(v){ settings.contentTheme=v; applyAppearance({instant:true}); renderPreview(); setTimeout(saveSettingsOnly,0); setSaveHint('已保存外观'); requestAnimationFrame(()=>document.body.classList.remove('theme-switching')); }
function setTheme(v){
  if(settings.theme===v) return;
  settings.theme=v;
  // 1) 先改 class（下一帧绘制前） 2) 再异步落盘 settings，避免 JSON 大对象卡顿
  applyAppearance({instant:true});
  requestAnimationFrame(()=>{
    document.body.classList.remove('theme-switching');
    setSaveHint('已保存外观');
  });
  setTimeout(()=>saveSettingsOnly(), 0);
}

/* ---------------- 备份 / 恢复 / 完成度 ---------------- */
function backupData(){
  try{
    const payload = { app:'resumecraft', version:1, exported:'2026-09-11', settings, state };
    const json = JSON.stringify(payload,null,2);   // 循环引用会在此抛 TypeError
    const blob = new Blob([json], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const d=new Date(); const ds=d.toISOString().slice(0,10);
    a.href=url; a.download='resumecraft-backup-'+ds+'.json'; a.click();
    URL.revokeObjectURL(url);
    toast('已导出备份文件');
  }catch(err){
    console.error('[ResumeCraft] 备份失败：', err);
    toast('备份失败：'+(err&&err.message?err.message:'未知错误')+'，请重试');
  }
}
function restoreData(input){
  const file = input && input.files && input.files[0]; if(!file){ return; }
  const reader = new FileReader();
  reader.onload = function(ev){
    try{
      const o = JSON.parse(ev.target.result);
      if(!o || !o.state) throw new Error('格式不正确');
      if(o.settings) settings = Object.assign({accent:'#2f5edb',layout:'single',theme:'light',contentTheme:'clean'}, o.settings);
      state = o.state;
      if(!state.versions || !state.versions.length) throw new Error('无简历数据');
      saveState(); applyAppearance(); renderApp();
      toast('已恢复备份 ✓');
    }catch(e){ toast('恢复失败：'+e.message); }
    input.value='';
  };
  reader.readAsText(file);
}
function computeCompleteness(v){
  const items=[];
  const b=v.basic||{};
  const stage=getStage(v);
  if(b.name && b.phone && b.email) items.push('基本信息齐全');
  if(v.education.some(e=>e.school&&e.major)) items.push('教育背景');
  if(v.projects.some(p=>p.name&&p.actions)) items.push('项目经历');
  if(v.experiences.some(e=>e.org&&e.desc)) items.push(stage==='social'?'工作经历':'实践经历');
  if(v.skills.tech) items.push('专业技能');
  if(v.summary) items.push('自我评价');
  return items;
}
