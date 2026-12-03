/*! ResumeCraft bundle — 由 scripts/build.js 生成，勿手改。
 *  源文件：16 个 JS，按依赖顺序串联。
 *  重新生成：node scripts/build.js */
/* ===== src/i18n/zh-CN.js ===== */
/* ResumeCraft i18n — 简体中文（源语言）
 * 挂载为全局变量，避免 file:// 下 fetch JSON 的 CORS 限制。
 * key 采用点分命名，与 en-US.js 一一对应。 */
window.I18N_ZH = {
  /* 品牌 / 侧栏 */
  'app.name': '简历工坊',
  'app.tagline': 'ResumeCraft · 本地离线 · 数据安全',
  'nav.jobStage': '求职阶段',
  'nav.roleCategory': '求职目标 · 岗位分类',
  'nav.resumeVersion': '简历版本',
  'stage.campus': '校招应届',
  'stage.social': '社招跳槽',
  'stage.hint': '校招：教育与项目优先；社招：工作经历与量化成果优先。',
  'sidebar.privacy1': '全部数据仅保存在本机浏览器中。',
  'sidebar.privacy2': '建议定期导出 Word / 打印保存 PDF 备份。',

  /* 顶栏 */
  'top.openSidebar': '打开侧栏',
  'top.menu': '菜单',
  'top.currentRole': '当前岗位与求职阶段',
  'top.noRole': '未选岗位',
  'top.name': '姓名',
  'top.nameSync': '姓名（与表单同步）',
  'top.appearance': '外观',
  'top.accent': '强调色',
  'top.layout': '布局',
  'top.singleCol': '单栏',
  'top.twoCol': '双栏',
  'top.theme': '界面主题',
  'top.themeGlass': '玻璃亮色',
  'top.themeDark': '深色',
  'top.style': '版式',
  'style.clean': '清爽',
  'style.modern': '现代',
  'style.classic': '经典',
  'style.minimal': '极简',
  'style.sidebar': '侧栏深色',
  'style.timeline': '时间线',
  'style.magazine': '杂志',
  'style.nyt': '头条分栏',
  'style.recruiter': '招聘平台',
  'top.polishPlaceholder': '润色：更简洁 / 突出领导力',
  'top.polish': '润色',
  'top.polishTitle': '离线智能润色（Ctrl+Enter）',
  'top.jdMatch': 'JD 匹配',
  'top.workbenchHint': '体检 / 模板 / JD / 求职信 / 导出 / 投递',
  'top.workbench': '工作台',
  'top.more': '更多',
  'top.save': '保存',
  'top.saveTitle': '保存到本地（Ctrl+S）',
  'top.pdf': 'PDF',
  'top.pdfTitle': '打印 / 另存为 PDF',
  'top.word': 'Word',
  'top.wordTitle': '导出 .docx',

  /* 更多菜单 */
  'menu.more': '更多 ▾',
  'menu.group.content': '内容',
  'menu.import': '导入已有简历',
  'menu.loadExample': '载入示例',
  'menu.autoOptimize': '一键自动优化',
  'menu.diffPolish': '差异式润色',
  'diff.title': '✍️ 差异式润色',
  'menu.star': 'STAR 结构化',
  'menu.jdKeywords': 'JD 关键词匹配',
  'menu.group.output': '产出',
  'menu.smartWorkbench': '智能工作台',
  'menu.exportCenter': '导出中心',
  'menu.exportMd': '导出 Markdown',
  'menu.exportJR': '导出 JSON Resume',
  'menu.applyAssistant': '投递助手',
  'menu.group.data': '数据与帮助',
  'menu.backup': '备份数据',
  'menu.restore': '恢复备份',
  'menu.modules': '模块编排',
  'menu.resetAppearance': '重置外观',
  'menu.shortcuts': '快捷键',

  /* 编辑区标签页 */
  'tab.info': '基本资料',
  'tab.edu': '教育背景',
  'tab.exp': '实践经历',
  'tab.proj': '项目经历',
  'tab.skill': '技能证书',
  'tab.summary': '自我评价',

  /* JD 面板 */
  'jd.title': 'JD 关键词匹配',
  'jd.explainTitle': '这是做什么的？',
  'jd.explainBody': '把招聘网站上的「岗位要求 / 任职资格」（也就是 JD）整段复制粘贴到下面，系统会自动抽出关键词，再对照你当前简历看哪些写了、哪些没写，并给出命中率。缺的词可以一键写进润色建议，避免简历被机器初筛或 HR 快速扫时漏掉。',
  'jd.placeholder': '在这里粘贴招聘要求（JD）全文…',
  'jd.start': '开始匹配',
  'jd.clear': '清空',
  'jd.collapse': '收起',
  'jd.explain1': '把招聘网站上的「岗位要求 / 任职资格」（也就是 JD）整段复制粘贴到下面，系统会自动抽出关键词（如 Java、MySQL、微服务），再对照你当前简历看：',
  'jd.explain2': '哪些写了、哪些没写',
  'jd.explain3': '，并给出命中率。缺的词可以一键写进润色建议，避免简历被机器初筛或 HR 快速扫时漏掉。',
  'jd.expand': '展开',
  'jd.fullName': 'JD = 岗位描述（Job Description）',
  'jd.focus': '侧重',
  'jd.all': '全文',
  'jd.projects': '项目/经历',
  'jd.skills': '技能',
  'jd.fab': 'JD 匹配',
  'jd.res.hitCount': '关键词命中',
  'jd.res.hit': '已命中',
  'jd.res.miss': '未覆盖',
  'jd.res.extra': '额外优势',
  'jd.res.extraHint': '额外优势 = 你具备、但该 JD 未要求的技能，投递其他岗位时可作为差异化亮点保留。',
  'jd.res.none': '无',
  'jd.res.none2': '无，很棒',
  'jd.res.none3': '暂未识别到额外技能',
  'jd.res.fixBtn': '一键把缺词写入润色建议',

  /* 导入弹窗 */
  'import.title': '导入已有简历',
  'import.desc': '支持 .docx / .pdf / .txt 文件，或直接粘贴纯文本。工具会自动抽取姓名、电话、邮箱、学校等信息，其余请手动微调。',
  'import.drop': '拖拽文件到这里，或点击选择',
  'import.dropHint': '支持 PDF / Word / 纯文本',
  'import.or': '或手动粘贴',
  'import.textPlaceholder': '在此粘贴简历文字…',
  'import.cancel': '取消',
  'import.start': '开始导入',

  /* 工作台 */
  'wb.title': '一站式简历工作台',
  'wb.tagline': '优化 · 匹配 · 产出 · 投递，本地完成',
  'wb.tab.health': '智能体检',
  'wb.tab.templates': '模板库',
  'wb.tab.phrases': '例句助手',
  'wb.tab.jd': 'JD 匹配',
  'wb.tab.cover': '求职信',
  'wb.tab.interview': '面试清单',
  'wb.tab.export': '导出产出',
  'wb.tab.modules': '模块编排',
  'wb.tab.track': '投递记录',
  'wb.metric.complete': '完成度',
  'wb.metric.score': '体检分',
  'wb.metric.pages': '页数',
  'wb.metric.apps': '投递',
  'wb.metric.versions': '版本',

  /* 其他弹窗 */
  'opt.title': '⚡ 一键自动优化报告',
  'apply.title': '🚀 投递助手 · 自动投递配置',
  'example.title': '载入示例简历',
  'example.desc': '选择一份与你目标接近的示例，套用后改成自己的内容。会覆盖当前版本，建议先「新建版本」再载入。',

  /* 岗位分类 */
  'role.backend': '后端开发',
  'role.frontend': '前端开发',
  'role.test': '软件测试',
  'role.devops': '运维 / 后端运维',
  'role.algo': '算法 / 数据',
  'role.embedded': '嵌入式 / 硬件',
  'role.product': '产品 / 非技术',
  'role.ba': '行政 / 人力 / 财务',

  /* 学历 */
  'degree.bachelor': '本科',
  'degree.master': '硕士',
  'degree.associate': '大专',
  'degree.phd': '博士',

  /* 通用状态 / toast */
  'toast.noData': '暂无简历数据',
  'toast.noResume': '无简历数据',
  'toast.saved': '已保存',
  'toast.savedCheck': '已保存 ✓',
  'toast.savedAppearance': '已保存外观',
  'toast.savedDisplay': '已保存显示设置',
  'toast.resetAppearance': '已重置外观',
  'toast.exportedMd': '已导出 Markdown',
  'toast.exportedBackup': '已导出备份文件',
  'toast.restored': '已恢复备份 ✓',
  'toast.restoreFailed': '恢复失败：',
  'toast.invalidFormat': '格式不正确',
  'toast.copyFailed': '复制失败，请手动选择',
  'toast.photoRemoved': '已移除照片',
  'toast.checklistReset': '清单已重置',
  'toast.genEnvFirst': '请先点击「生成 .env 配置」',
  'toast.genGreetingFirst': '请先生成打招呼语',
  'toast.saveFailed': '保存失败：本地存储空间不足，请删除部分照片或导出后备份',
  'common.cancel': '取消',
  'common.delete': '删除',
  'common.none': '无',
  'common.custom': '自定义',
  'common.example': '示例',
  'common.openWorkbench': '打开工作台',
  'common.quit': '关闭',
  'common.copy': '复制',
  'apply.note1': '对接说明：本功能只',
  'apply.note2': '离线生成配置文本',
  'apply.note3': '，供你自行复制到开源项目',
  'apply.note4': '（工作无忧）使用。',
  'apply.note5': 'ResumeCraft 本身不包含、不调用 get_jobs 代码，也不会请求任何在线 AI / 招聘平台接口。',
  'apply.step1': '1️⃣ 选择投递平台',
  'apply.platform.boss': 'Boss直聘 ⭐推荐',
  'apply.platform.liepin': '猎聘 ⭐推荐',
  'apply.platform.zhilian': '智联招聘',
  'apply.step2': '2️⃣ 投递设置',
  'apply.city': '目标城市',
  'apply.cityPlaceholder': '如：上海',
  'apply.salary': '期望薪资',
  'apply.salaryPlaceholder': '如：15-25K',
  'apply.keywords': '投递关键词（自动生成，可编辑；每行一个）',
  'apply.genKeywords': '🔄 根据简历重新生成关键词',
  'apply.step3': '3️⃣ 打招呼语（get_jobs sayHi，Boss 直聘用）',
  'apply.genSayHi': '✨ 根据简历生成打招呼语',
  'apply.step4': '4️⃣ 环境配置 .env（复制到 get_jobs 项目根目录）',
  'apply.buildEnv': '生成 .env 配置',
  'apply.copyEnv': '复制 .env',
  'apply.downloadEnv': '下载 .env',
  'apply.stepsToggle': '📖 接入步骤与平台注意事项（点击展开）',
  'apply.stepsTitle': '接入步骤（来自 get_jobs 官方 README）',
  'apply.step1note': '（国内可用 Gitee 镜像）',
  'apply.step2note': '配置环境：JDK 21 + Gradle（程序自动下载对应 chromedriver）',
  'apply.step3a': '把本页生成的',
  'apply.step3b': '复制到项目根目录；启动 GetJobsApplication',
  'apply.step4a': '打开网页端',
  'apply.step4b': '，把本页生成的',
  'apply.step4c': '城市 / 关键词 / 薪资 / 打招呼语',
  'apply.step4d': '填入并保存',
  'apply.step5note': '各平台扫码登录（Cookie 持久，约每周扫码一次），开始自动投递；结束后自动更新企业黑名单 + 企业微信推送',
  'apply.notesTitle': '平台注意事项',
  'apply.noteBoss': '：打招呼上限每日 150 次；投递结束自动拉黑不合适公司',
  'apply.liepinName': '猎聘',
  'apply.noteLiepin1': '：需在',
  'apply.liepinApp': '猎聘手机 App 最新版',
  'apply.noteLiepin2': '设置打招呼语（默认或自定义均可）；微信扫码登录',
  'apply.zhilianName': '智联招聘',
  'apply.noteZhilian': '：需先在平台指定默认投递简历（在线简历或附件简历），否则投递失败',
  'apply.note51': '：平台现状一般，投递有上限，优先 Boss + 猎聘',
  'apply.imgResumeName': '图片简历',
  'apply.noteImg': '：把 PDF 转为 resume.jpg 放入 resources 目录，配置 sendImgResume=true 可自动发送，提高回复率',
  'apply.networkName': '网络',
  'apply.noteNetwork': '：需关闭代理（针对国内平台）；AI 配置按 get_jobs 最新 README（.env 中 BASE_URL / API_KEY / MODEL）',
  'tpl.intro': '一键套用「版式 + 布局 + 强调色 + 密度 + 模块显隐」成套方案。当前：{name}',
  'tpl.stage.social': '社招',
  'tpl.stage.campus': '校招',
  'tpl.campusClean.name': '校招·清爽蓝',
  'tpl.campusClean.desc': '教育前置，单栏清爽，适合技术校招网申',
  'tpl.campusModern.name': '校招·现代紫',
  'tpl.campusModern.desc': '强调色现代感，双栏信息密度更高',
  'tpl.campusMinimal.name': '校招·极简一页',
  'tpl.campusMinimal.desc': '大留白极简，压缩课程/政治面貌，突出一页',
  'tpl.socialClassic.name': '社招·经典稳重',
  'tpl.socialClassic.desc': '衬线经典，工作经历前置，适合传统/国企',
  'tpl.socialTimeline.name': '社招·时间线',
  'tpl.socialTimeline.desc': '时间线节点，突出职业成长路径',
  'tpl.socialSidebar.name': '社招·侧栏深色',
  'tpl.socialSidebar.desc': '左侧信息栏，技能突出，适合跳槽展示技术栈',
  'tpl.productMagazine.name': '产品/非技术·杂志',
  'tpl.productMagazine.desc': '杂志标题块，视觉冲击强，适合产品/运营',
  'tpl.anyNyt.name': '通用·头条分栏',
  'tpl.anyNyt.desc': '报纸标题风，适合需要“记忆点”的跨岗位投递',
  'tpl.socialJobboard.name': '社招·招聘平台',
  'tpl.socialJobboard.desc': '单栏模块化，关键词前置，HR 易扫，对标 Boss 直聘/猎聘',
  'fit.btn': '一页适配',
  'fit.running': '适配中…',
  'fit.already': '已经是一页，无需适配',
  'fit.step.font': '字号',
  'fit.step.density': '行距紧凑',
  'fit.done': '已适配到一页',
  'fit.fail': '内容较多，最紧排版仍约 ',
  'fit.fail.tail': ' 页；已还原排版，建议精简与目标岗位无关的经历',
  'a11y.skip': '跳到主要内容'
};

/* ===== src/i18n/en-US.js ===== */
/* ResumeCraft i18n — English
 * key 与 zh-CN.js 一一对应。 */
window.I18N_EN = {
  /* Brand / sidebar */
  'app.name': 'Resume Studio',
  'app.tagline': 'ResumeCraft · Local & Offline · Your Data',
  'nav.jobStage': 'JOB STAGE',
  'nav.roleCategory': 'TARGET ROLE · CATEGORIES',
  'nav.resumeVersion': 'RESUME VERSIONS',
  'stage.campus': 'Campus',
  'stage.social': 'Experienced',
  'stage.hint': 'Campus: education & projects first. Experienced: work history & measurable results first.',
  'sidebar.privacy1': 'All data is saved only in this browser.',
  'sidebar.privacy2': 'Export to Word or print to PDF regularly as a backup.',

  /* Top bar */
  'top.openSidebar': 'Open sidebar',
  'top.menu': 'Menu',
  'top.currentRole': 'Current role & job stage',
  'top.noRole': 'No role selected',
  'top.name': 'Name',
  'top.nameSync': 'Name (synced with form)',
  'top.appearance': 'Appearance',
  'top.accent': 'Accent color',
  'top.layout': 'Layout',
  'top.singleCol': 'Single',
  'top.twoCol': 'Two columns',
  'top.theme': 'Theme',
  'top.themeGlass': 'Glass (light)',
  'top.themeDark': 'Dark',
  'top.style': 'Style',
  'style.clean': 'Clean',
  'style.modern': 'Modern',
  'style.classic': 'Classic',
  'style.minimal': 'Minimal',
  'style.sidebar': 'Dark sidebar',
  'style.timeline': 'Timeline',
  'style.magazine': 'Magazine',
  'style.nyt': 'NYT columns',
  'style.recruiter': 'Job-board',
  'top.polishPlaceholder': 'Polish: more concise / highlight leadership',
  'top.polish': 'Polish',
  'top.polishTitle': 'Offline smart polish (Ctrl+Enter)',
  'top.jdMatch': 'JD Match',
  'top.workbenchHint': 'Checkup / Templates / JD / Cover letter / Export / Track',
  'top.workbench': 'Workbench',
  'top.more': 'More',
  'top.save': 'Save',
  'top.saveTitle': 'Save locally (Ctrl+S)',
  'top.pdf': 'PDF',
  'top.pdfTitle': 'Print / Save as PDF',
  'top.word': 'Word',
  'top.wordTitle': 'Export .docx',

  /* More menu */
  'menu.more': 'More ▾',
  'menu.group.content': 'CONTENT',
  'menu.import': 'Import existing resume',
  'menu.loadExample': 'Load example',
  'menu.autoOptimize': 'Auto optimize',
  'menu.diffPolish': 'Diff polish',
  'diff.title': '✍️ Diff Polish',
  'menu.star': 'STAR structure',
  'menu.jdKeywords': 'JD keyword match',
  'menu.group.output': 'OUTPUT',
  'menu.smartWorkbench': 'Smart workbench',
  'menu.exportCenter': 'Export center',
  'menu.exportMd': 'Export Markdown',
  'menu.exportJR': 'Export JSON Resume',
  'menu.applyAssistant': 'Application assistant',
  'menu.group.data': 'DATA & HELP',
  'menu.backup': 'Backup data',
  'menu.restore': 'Restore backup',
  'menu.modules': 'Module layout',
  'menu.resetAppearance': 'Reset appearance',
  'menu.shortcuts': 'Keyboard shortcuts',

  /* Editor tabs */
  'tab.info': 'Basic Info',
  'tab.edu': 'Education',
  'tab.exp': 'Experience',
  'tab.proj': 'Projects',
  'tab.skill': 'Skills & Certs',
  'tab.summary': 'Summary',

  /* JD panel */
  'jd.title': 'JD Keyword Match',
  'jd.explainTitle': 'What is this?',
  'jd.explainBody': 'Paste the full job requirements (the JD) from a job site below. The tool extracts keywords and compares them with your resume to show what is present and what is missing, with a match rate. Add missing keywords to your polish suggestions in one click.',
  'jd.placeholder': 'Paste the full job description (JD) here…',
  'jd.start': 'Start matching',
  'jd.clear': 'Clear',
  'jd.collapse': 'Collapse',
  'jd.explain1': 'Paste the full job requirements (the JD) from the job board below. Keywords are extracted automatically (e.g. Java, MySQL, microservices) and compared against your current resume:',
  'jd.explain2': 'what you covered and what you missed',
  'jd.explain3': ', along with a match rate. Missing keywords can be written into your polish suggestions in one click, so your resume is not filtered out by an ATS or a quick HR scan.',
  'jd.expand': 'Expand',
  'jd.fullName': 'JD = Job Description',
  'jd.focus': 'Focus',
  'jd.all': 'Full text',
  'jd.projects': 'Projects/Experience',
  'jd.skills': 'Skills',
  'jd.fab': 'JD Match',
  'jd.res.hitCount': 'Keyword match',
  'jd.res.hit': 'Covered',
  'jd.res.miss': 'Missing',
  'jd.res.extra': 'Extra strengths',
  'jd.res.extraHint': 'Extra strengths = skills you have that this JD did not ask for. Keep them as differentiators when applying to other roles.',
  'jd.res.none': 'None',
  'jd.res.none2': 'None, great',
  'jd.res.none3': 'No extra skills detected',
  'jd.res.fixBtn': 'Add missing keywords to polish suggestions',

  /* Import modal */
  'import.title': 'Import existing resume',
  'import.desc': 'Supports .docx / .pdf / .txt files, or paste plain text. The tool extracts name, phone, email, school and more; fine-tune the rest manually.',
  'import.drop': 'Drop files here, or click to select',
  'import.dropHint': 'PDF / Word / plain text',
  'import.or': 'or paste manually',
  'import.textPlaceholder': 'Paste resume text here…',
  'import.cancel': 'Cancel',
  'import.start': 'Start import',

  /* Workbench */
  'wb.title': 'All-in-one Resume Workbench',
  'wb.tagline': 'Optimize · Match · Export · Apply — all local',
  'wb.tab.health': 'Checkup',
  'wb.tab.templates': 'Templates',
  'wb.tab.phrases': 'Phrases',
  'wb.tab.jd': 'JD Match',
  'wb.tab.cover': 'Cover Letter',
  'wb.tab.interview': 'Interview',
  'wb.tab.export': 'Export',
  'wb.tab.modules': 'Modules',
  'wb.tab.track': 'Applications',
  'wb.metric.complete': 'Complete',
  'wb.metric.score': 'Score',
  'wb.metric.pages': 'Pages',
  'wb.metric.apps': 'Applied',
  'wb.metric.versions': 'Versions',

  /* Other modals */
  'opt.title': '⚡ Auto Optimize Report',
  'apply.title': '🚀 Application Assistant · Auto-apply Config',
  'example.title': 'Load example resume',
  'example.desc': 'Pick an example close to your target, apply it and edit. This overwrites the current version — create a new version first.',

  /* Roles */
  'role.backend': 'Backend',
  'role.frontend': 'Frontend',
  'role.test': 'QA / Testing',
  'role.devops': 'DevOps',
  'role.algo': 'Algorithm / Data',
  'role.embedded': 'Embedded / Hardware',
  'role.product': 'Product / Non-tech',
  'role.ba': 'Admin / HR / Finance',

  /* Degrees */
  'degree.bachelor': 'Bachelor',
  'degree.master': 'Master',
  'degree.associate': 'Associate',
  'degree.phd': 'PhD',

  /* Status / toast */
  'toast.noData': 'No resume data yet',
  'toast.noResume': 'No resume data',
  'toast.saved': 'Saved',
  'toast.savedCheck': 'Saved ✓',
  'toast.savedAppearance': 'Appearance saved',
  'toast.savedDisplay': 'Display settings saved',
  'toast.resetAppearance': 'Appearance reset',
  'toast.exportedMd': 'Markdown exported',
  'toast.exportedBackup': 'Backup file exported',
  'toast.restored': 'Backup restored ✓',
  'toast.restoreFailed': 'Restore failed: ',
  'toast.invalidFormat': 'Invalid format',
  'toast.copyFailed': 'Copy failed, please select manually',
  'toast.photoRemoved': 'Photo removed',
  'toast.checklistReset': 'Checklist reset',
  'toast.genEnvFirst': 'Generate the .env config first',
  'toast.genGreetingFirst': 'Generate a greeting first',
  'toast.saveFailed': 'Save failed: local storage is full. Remove photos or export a backup first.',
  'common.cancel': 'Cancel',
  'common.delete': 'Delete',
  'common.none': 'None',
  'common.custom': 'Custom',
  'common.example': 'Example',
  'common.openWorkbench': 'Open workbench',
  'common.quit': 'Close',
  'common.copy': 'Copy',
  'apply.note1': 'Integration note: this feature only',
  'apply.note2': 'generates config text offline',
  'apply.note3': ', for you to paste into the open-source project',
  'apply.note4': '(free of charge).',
  'apply.note5': 'ResumeCraft does not contain or call any get_jobs code, and never contacts online AI or job-board APIs.',
  'apply.step1': '1️⃣ Choose job boards',
  'apply.platform.boss': 'Boss Zhipin ⭐Recommended',
  'apply.platform.liepin': 'Liepin ⭐Recommended',
  'apply.platform.zhilian': 'Zhaopin',
  'apply.step2': '2️⃣ Application settings',
  'apply.city': 'Target city',
  'apply.cityPlaceholder': 'e.g. Shanghai',
  'apply.salary': 'Expected salary',
  'apply.salaryPlaceholder': 'e.g. 15-25K',
  'apply.keywords': 'Search keywords (auto-generated, editable; one per line)',
  'apply.genKeywords': '🔄 Regenerate keywords from resume',
  'apply.step3': '3️⃣ Greeting message (get_jobs sayHi, used by Boss Zhipin)',
  'apply.genSayHi': '✨ Generate greeting from resume',
  'apply.step4': '4️⃣ Environment config .env (copy to the get_jobs project root)',
  'apply.buildEnv': 'Generate .env config',
  'apply.copyEnv': 'Copy .env',
  'apply.downloadEnv': 'Download .env',
  'apply.stepsToggle': '📖 Setup steps & platform notes (click to expand)',
  'apply.stepsTitle': 'Setup steps (from the official get_jobs README)',
  'apply.step1note': '(Gitee mirror available in mainland China)',
  'apply.step2note': 'Set up the environment: JDK 21 + Gradle (chromedriver is downloaded automatically)',
  'apply.step3a': 'Copy the generated',
  'apply.step3b': 'to the project root, then start GetJobsApplication',
  'apply.step4a': 'Open the web UI at',
  'apply.step4b': ', fill in the generated',
  'apply.step4c': 'city / keywords / salary / greeting',
  'apply.step4d': 'and save',
  'apply.step5note': 'Scan the QR code to log in on each platform (cookies persist, roughly one scan per week), then start auto-applying. When finished, the company blocklist is updated automatically and a WeCom push is sent.',
  'apply.notesTitle': 'Platform notes',
  'apply.noteBoss': ': up to 150 greetings per day; unsuitable companies are blocked automatically after applying',
  'apply.liepinName': 'Liepin',
  'apply.noteLiepin1': ': set the greeting in the',
  'apply.liepinApp': 'latest Liepin mobile app',
  'apply.noteLiepin2': '(default or custom both work); log in by scanning the WeChat QR code',
  'apply.zhilianName': 'Zhaopin',
  'apply.noteZhilian': ': you must first set a default resume on the platform (online or attached), otherwise applications fail',
  'apply.note51': ': the platform is in decline with application caps; prefer Boss Zhipin + Liepin',
  'apply.imgResumeName': 'Image resume',
  'apply.noteImg': ': convert your PDF to resume.jpg, put it in the resources directory, and set sendImgResume=true to send it automatically and improve reply rates',
  'apply.networkName': 'Network',
  'apply.noteNetwork': ': disable any proxy (for mainland platforms); configure AI per the latest get_jobs README (BASE_URL / API_KEY / MODEL in .env)',
  'tpl.intro': 'Apply a full preset of layout + style + accent + density + modules. Current: {name}',
  'tpl.stage.social': 'Experienced',
  'tpl.stage.campus': 'Campus',
  'tpl.campusClean.name': 'Campus · Fresh Blue',
  'tpl.campusClean.desc': 'Education first, clean single column, ideal for tech campus applications',
  'tpl.campusModern.name': 'Campus · Modern Violet',
  'tpl.campusModern.desc': 'Accent-driven and modern, denser two-column layout',
  'tpl.campusMinimal.name': 'Campus · Minimal One-page',
  'tpl.campusMinimal.desc': 'Lots of whitespace, drops courses/political status, fits one page',
  'tpl.socialClassic.name': 'Experienced · Classic',
  'tpl.socialClassic.desc': 'Serif and classic, work experience first, suits traditional or state-owned firms',
  'tpl.socialTimeline.name': 'Experienced · Timeline',
  'tpl.socialTimeline.desc': 'Timeline nodes that highlight career progression',
  'tpl.socialSidebar.name': 'Experienced · Dark Sidebar',
  'tpl.socialSidebar.desc': 'Left info rail with prominent skills, good for showcasing a tech stack',
  'tpl.productMagazine.name': 'Product/Non-tech · Magazine',
  'tpl.productMagazine.desc': 'Magazine-style headline block, visually strong, suits product or operations',
  'tpl.anyNyt.name': 'General · Newspaper Columns',
  'tpl.anyNyt.desc': 'Newspaper headline style, gives a memorable look across roles',
  'tpl.socialJobboard.name': 'Job-board',
  'tpl.socialJobboard.desc': 'Single-column modular, keywords up front, recruiter-friendly (Boss/Liepin style)',
  'fit.btn': 'Fit to one page',
  'fit.running': 'Fitting…',
  'fit.already': 'Already one page, no need to fit',
  'fit.step.font': 'Font',
  'fit.step.density': 'Tight spacing',
  'fit.done': 'Fitted to one page',
  'fit.fail': 'Too much content — still about ',
  'fit.fail.tail': ' page(s) at tightest spacing. Reverted; trim roles unrelated to the target job.',
  'a11y.skip': 'Skip to main content'
};

/* ===== src/i18n/dynamic-en.js ===== */
/* ResumeCraft i18n — 动态文案直译表（英文）
 * 覆盖 innerHTML 动态生成的编辑表单、体检报告、润色/量化提示等。
 * 结构是 中文原文 → 英文，由 i18n.js 合并进 exactMap / substrPairs。
 * 这类文案由规则函数拼接，用直译表比点分 key 更贴合实际。 */
window.I18N_DYNAMIC_EN = {
  /* 编辑表单字段与提示 */
  '带 * 为建议填写': 'Items marked * are recommended',
  '上传照片': 'Upload photo',
  '选择照片…': 'Choose photo…',
  '移除': 'Remove',
  '建议上传 1:1 证件照，自动压缩后保存在本地。': 'A 1:1 ID photo is recommended; it is compressed and saved locally.',
  '联系信息': 'Contact',
  '教育信息': 'Education',
  '求职与其它信息': 'Job search & other',
  '在线资料 / 作品': 'Online profiles / Portfolio',
  '姓名 *': 'Name *',
  '请输入姓名': 'Your name',
  '联系电话 *': 'Phone *',
  '请输入手机号': 'Your phone number',
  '邮箱 *': 'Email *',
  '请输入邮箱': 'Your email address',
  '性别': 'Gender',
  '如 男 / 女': 'e.g. Male / Female',
  '毕业院校 *': 'School *',
  '请输入学校': 'Your school',
  '专业': 'Major',
  '请输入专业': 'Your major',
  '学历': 'Degree',
  '年龄': 'Age',
  '请输入年龄': 'Your age',
  '政治面貌': 'Political affiliation',
  '如 中共党员': 'e.g. Party member',
  '期望城市': 'Target city',
  '如 杭州 / 上海': 'e.g. Hangzhou / Shanghai',
  '工作经验': 'Work experience',
  '如 3 年经验': 'e.g. 3 years',
  '预计毕业年份': 'Expected graduation',
  '如 2026': 'e.g. 2026',
  '到岗时间': 'Availability',
  '如 随时 / 一个月内': 'e.g. Immediately / within 1 month',
  '工作经验（可选）': 'Work experience (optional)',
  '实习/竞赛可留空': 'Internships/competitions may be left blank',
  '到岗时间（可选）': 'Availability (optional)',
  '如 随时': 'e.g. Immediately',
  '毕业年份': 'Graduation year',
  '如 2021': 'e.g. 2021',
  '技术博客': 'Tech blog',
  '作品 / 项目链接': 'Portfolio / project link',
  '证件照': 'ID photo',
  '可选': 'optional',
  '作品': 'Portfolio',

  /* 体检 / 完整性 */
  '简历体检': 'Resume checkup',
  '简历智能体检': 'Smart resume checkup',
  '综合分': 'Overall score',
  '完成度': 'Completion',
  '阶段': 'Stage',
  '岗位': 'Role',
  '未选': 'None',
  '状态优秀': 'Excellent',
  '可再打磨': 'Room to improve',
  '需要补强': 'Needs work',
  '状态很好，接近可投递水平': 'Great shape, nearly ready to apply',
  '主干已成型，按下方提示继续打磨': 'Solid foundation, polish using the tips below',
  '已有骨架，重点补量化与弱动词': 'Good skeleton; focus on metrics and stronger verbs',
  '还需补全核心内容，先从完整性和量化入手': 'Complete the core sections first, then add metrics',
  '先填写姓名与至少一段项目/经历，右侧预览会实时更新。': 'Enter your name and one project/experience; the preview updates live.',
  '载入示例先看效果': 'Load an example first',
  '完整性': 'Completeness',
  '量化程度': 'Quantification',
  '动词力度': 'Verb strength',
  '精炼度': 'Conciseness',
  '一页排版': 'One-page layout',
  '细节规范': 'Detail quality',
  '优先处理（按收益排序）': 'Priority fixes (by impact)',
  '优先建议': 'Top suggestions',
  '下一步行动': 'Next steps',
  '六维能力（离线规则）': 'Six dimensions (offline rules)',
  '检查清单': 'Checklist',
  '基本信息齐全': 'Basic info complete',
  '补全基础栏目：': 'Complete basic fields:',
  '姓名/电话/邮箱': 'Name / phone / email',
  '检测到': 'Detected',
  '处': '',
  '当前约': 'About',
  '细节规范：': 'Details:',
  '等': 'etc.',
  '处，用「一键自动优化」前请先手工修正错别字': ' typos; fix them manually before auto-optimize',
  '联系方式完整': 'Contact complete',
  '姓名 / 电话 / 邮箱是 HR 第一眼信息': 'Name / phone / email are the first things HR sees',
  '教育信息齐全': 'Education complete',
  '院校与专业影响初筛': 'School and major affect screening',
  '项目经历可展开': 'Projects can be expanded',
  '技术岗建议 1-2 个 STAR 项目': 'Tech roles: 1-2 STAR-format projects recommended',
  '有内容': 'Has content',
  '社招核心竞争力': 'Core strength for experienced roles',
  '校招加分项': 'Plus for campus roles',
  '专业技能已填写': 'Skills filled in',
  '用“能做什么”代替“了解”': 'Say "what you can do" instead of "familiar with"',
  '自我评价到位': 'Summary in place',
  '2~3 句讲清定位与亮点': '2-3 sentences on your positioning and highlights',
  '成果可量化': 'Results are quantifiable',
  '性能/效率/覆盖/人数等数字更可信': 'Numbers (performance/efficiency/scale) are more credible',
  '作品/作品集可查': 'Portfolio available',
  'GitHub/作品可查': 'GitHub / portfolio available',
  '技术岗尤其加分': 'Especially valuable for tech roles',
  '毕业年份明确': 'Graduation year set',
  '应届身份识别': 'Helps identify fresh graduates',
  '社招意向清晰': 'Clear intent for experienced roles',
  '工作年限 + 期望城市': 'Years of experience + target city',
  '篇幅约 1 页': 'About one page',
  '多数校招/初中级社招偏好一页': 'Most campus and junior roles prefer one page',
  '一键自动优化': 'Auto optimize',
  '去 JD 匹配': 'Go to JD match',
  '生成求职信': 'Generate cover letter',
  '导入旧简历': 'Import old resume',
  '载入示例对照': 'Load example to compare',
  '智能润色': 'Smart polish',
  'STAR 结构化': 'STAR structure',
  '投递助手配置': 'Application assistant',

  /* 润色 / 量化 / 生成的提示 */
  '暂无': 'None',
  '润色重点': 'Polish focus',
  '已智能润色': 'Smart-polished',
  '处 ✓（离线规则版）': ' spots ✓ (offline rules)',
  '内容已较为精简，无需改动': 'Already concise, no changes needed',
  '本条已较精炼，无需改动': 'Already concise, no changes needed',
  '已优化本条：断句 + 强化动词 + 量化提示 ✓': 'Improved: split sentences + stronger verbs + metrics ✓',
  '处弱动词': ' weak verbs',
  '改用': 'try',
  '等强动词': ' and other strong verbs',
  '或点每条描述下的': 'Or click under each bullet',
  '优化本条': 'Improve this',
  '岗位适配提示': 'Role fit tips',
  '后端岗': 'Backend role',
  '前端岗': 'Frontend role',
  '测试岗': 'QA role',
  '运维岗': 'DevOps role',
  '算法岗': 'Algorithm role',
  '嵌入式岗': 'Embedded role',
  '非技术岗': 'Non-tech role',
  '行政岗': 'Admin role',
  '突出后端技术栈、接口与数据模型设计、性能与高并发意识': 'Highlight backend stack, API & data modeling, performance and concurrency',
  '突出框架实战、UI 还原、交互与工程化': 'Highlight framework practice, UI fidelity, interaction and engineering',
  '突出测试用例设计、接口/自动化测试、缺陷发现与质量意识': 'Highlight test design, API/automation testing, defect discovery and quality',
  '突出 Linux、脚本自动化、部署与稳定性': 'Highlight Linux, scripting, deployment and stability',
  '突出算法基础、数据处理与建模能力': 'Highlight algorithms, data processing and modeling',
  '突出 C/C++、硬件接口与底层工程': 'Highlight C/C++, hardware interfaces and low-level engineering',
  '突出需求、文档、沟通与项目推进': 'Highlight requirements, documentation, communication and delivery',
  '突出严谨细致、流程规范、办公软件与沟通': 'Highlight attention to detail, process discipline, office tools and communication',
  '建议补充可量化数字': 'Add a measurable number if possible',
  '目标岗位': 'Target role',
  '核心专业技能': 'Core professional skills',
  '相关技术': 'Relevant technologies',
  'X 年': 'X years',
  '（建议补充可量化数字）。': ' (add a measurable number if possible).',
  '能使用': 'Proficient in',
  '可快速上手': 'Can ramp up quickly',
  '基础开发能力': 'Solid development fundamentals',
  '主导': 'Led',
  '搭建': 'Built',
  '实现': 'Implemented',
  '交付': 'Delivered',
  '治理': 'Governed',
  '负责': 'Responsible for',
  '参与': 'Participated in',
  '协助': 'Assisted in',
  '了解': 'Familiar with',
  '熟悉一下': 'Somewhat familiar with',
  '大概': 'Roughly',
  '可能': 'Possibly',
  '尽量': 'As much as possible',
  '学习能力强': 'Quick learner',
  '与项目': 'and project',
  '实习优先': 'internships first',
  '突出成绩': 'highlight grades',
  '竞赛与学习潜力': 'competitions and learning potential',
  '校招': 'Campus',
  '单栏': 'Single column',
  '双栏': 'Two columns',
  '深色': 'Dark',
  '清爽': 'Clean',
  '现代': 'Modern',
  '经典': 'Classic',
  '极简': 'Minimal',
  '杂志': 'Magazine',
  '更多': 'More',
  '新建版本': 'New version',
  '示例': 'Example',
  '李琛': 'Li Chen',
  '男': 'Male',
  '共青团员': 'League member',
  '杭州电子科技大学': 'Hangzhou Dianzi University',
  '计算机科学与技术': 'Computer Science & Technology',
  '· 示例': '· Example',

  /* 面试清单 / 排版微调 / 学历 / 教育字段（option 与动态文案） */
  '项目成果含具体数字': 'Project results include specific numbers',
  '请确保面试时可解释来源': 'Be ready to explain the source in interviews',
  '尤其课程项目': 'Especially course projects',
  '博客等能加分': 'Blogs etc. are a plus',
  '技术岗强烈建议填写': 'Strongly recommended for tech roles',
  '排版微调': 'Layout tweaks',
  '实时作用于预览': 'Applied to the preview live',
  '字号': 'Font size',
  '行距': 'Line spacing',
  '紧凑': 'Compact',
  '标准': 'Normal',
  '宽松': 'Relaxed',
  '模块显隐': 'Show/hide modules',
  '核心课程': 'Core courses',
  '荣誉竞赛': 'Honors & competitions',
  '当前': 'Current',
  '本科': 'Bachelor',
  '硕士': 'Master',
  '大专': 'Associate',
  '博士': 'PhD',
  '校招': 'Campus',
  '单栏': 'Single',
  '双栏': 'Two columns',
  '深色': 'Dark',
  '清爽': 'Clean',
  '现代': 'Modern',
  '经典': 'Classic',
  '极简': 'Minimal',
  '杂志': 'Magazine',
  '更多': 'More',
  '负责': 'Responsible for',
  '参与': 'Participated in',
  '协助': 'Assisted in',
  '改用': 'try',
  '主导': 'Led',
  '搭建': 'Built',
  '治理': 'Governed',
  '交付': 'Delivered',
  '办公能力': 'Office skills',
  '例如：熟练使用 Word / Excel / PPT，擅长数据整理统计': 'e.g. Proficient in Word / Excel / PPT, skilled at data organization',
  '当前': 'Current',
  '校招应届': 'Campus',

  /* ===== 第 2 轮补录：动态拼接句 / 被内联标签切碎的片段 =====
   * 这些整句或片段在上一轮遗漏。全部采用「整串精确」或「整串通配模板」，
   * 绝不走子串替换，污染保持 0。 */

  /* 被 <b> 等内联标签切开的静态片段 */
  '支持': 'Supports',
  '文件，或直接粘贴纯文本。工具会自动抽取姓名、电话、邮箱、学校等信息，其余请手动微调。':
    'files, or paste plain text directly. The tool auto-extracts name, phone, email, school, etc.; fine-tune the rest manually.',
  'Boss直聘': 'Boss Zhipin',
  '51job / 智联': '51job / Zhaopin',
  '更多 ▾': 'More ▾',

  /* 完整短句（原为动态拼接或独立文本节点） */
  '基本资料': 'Basic info',
  '预计': 'Estimated',
  '页 ✓': 'page ✓',
  '页 （校招/社招通常建议 1 页）': 'page (campus/social usually 1 page)',
  '项目成果含具体数字，请确保面试时可解释来源（尤其课程项目）。':
    'Project results include specific numbers; be ready to explain their source in interviews (especially course projects).',
  '（GitHub、博客等能加分，技术岗强烈建议填写）':
    '(GitHub/blogs are a plus; strongly recommended for tech roles)',
  '（当前：校招应届）': '(Current: Campus)',

  /* 通配模板 {0}/{1}：整句锚定，动态数字/名称原样带回译文 */
  '简历体检 · {0}': 'Resume checkup · {0}',
  '岗位适配提示（{0} / {1}）：{2}': 'Role fit tips ({0} / {1}): {2}',
  '检测到 {0} 处弱动词（负责/参与/协助…），改用“主导 / 搭建 / 治理 / 交付”等强动词，或点每条描述下的「⚡ 优化本条」':
    'Detected {0} weak verbs (responsible for / participated in / assisted with…). Use stronger verbs like "led / built / governed / delivered", or click "⚡ Improve this" under each bullet',
  '当前：{0}': 'Current: {0}',
  '字号 {0}% · {1}': 'Font {0}% · {1}',
  '{0} · 示例': '{0} · Example',

  /* 嵌套岗位提示句：作为模板分组递归回译时使用 */
  '后端岗：{0}': 'Backend role: {0}',
  '前端岗：{0}': 'Frontend role: {0}',
  '测试岗：{0}': 'QA role: {0}',
  '运维岗：{0}': 'DevOps role: {0}',
  '算法岗：{0}': 'Algorithm role: {0}',
  '嵌入式岗：{0}': 'Embedded role: {0}',
  '非技术岗：{0}': 'Non-tech role: {0}',
  '行政岗：{0}': 'Admin role: {0}',

  /* 岗位名（ROLE_CATALOG name，模板分组里被回译） */
  '后端开发': 'Backend Developer',
  '前端开发': 'Frontend Developer',
  '软件测试': 'Software QA',
  '运维 / 后端运维': 'DevOps / Backend Ops',
  '算法 / 数据': 'Algorithm / Data',
  '嵌入式 / 硬件': 'Embedded / Hardware',
  '产品 / 非技术': 'Product / Non-tech',
  '行政 / 人力 / 财务': 'Admin / HR / Finance'
};

/* ===== src/i18n/i18n.js ===== */
/* =========================================================
   ResumeCraft i18n 核心（混合方案）
   - 界面文案：源码用 t('点分key')，字典在 zh-CN.js / en-US.js
   - 动态规则文案（体检/润色提示等）：DOM 文本遍历 + dynamic-en 字典兜底
   - 默认 zh-CN，右上角 中文/EN 切换，localStorage 记忆
   - 跳过用户输入区（.sheet / input / textarea），不误翻用户数据
   ========================================================= */
(function () {
  'use strict';

  var LANG_KEY = 'resumecraft_lang';
  var ZH = window.I18N_ZH || {};
  var EN = window.I18N_EN || {};
  var DYN = window.I18N_DYNAMIC_EN || {};

  var lang = (function () {
    try { return localStorage.getItem(LANG_KEY) === 'en-US' ? 'en-US' : 'zh-CN'; }
    catch (e) { return 'zh-CN'; }
  })();

  /* ---- 核心：t(key) 点分取值 ---- */
  function t(key) {
    var dict = lang === 'en-US' ? EN : ZH;
    var val = dict[key];
    if (val !== undefined) return val;
    // 中文原文直查：动态文案用 t('中文') 时，走 dynamic 字典
    if (lang === 'en-US' && DYN[key] !== undefined) return DYN[key];
    // 缺失 key 回退到中文，再回退到 key 本身
    if (ZH[key] !== undefined) return ZH[key];
    return key;
  }

  /* ---- 动态文案兜底映射 ----
   *
   * ⚠️ 历史教训（不要改回去）：
   * 早期版本把「点分键的中文值」也塞进这张表，并做【全文子串替换】——
   * 也就是遍历所有词条，只要在句子里出现就替换掉。这带来了严重的污染：
   *   「大留白极简，压缩课程/政治面貌，突出一页」
   *    → 「大留白极简，压缩课程/Political affiliation，突出一页」
   *   「设置打招呼语（默认或自定义均可）」
   *    → 「设置打招呼语（默认或Custom均可）」
   * 原因是「政治面貌」「自定义」「校招」这类 2~4 字的 UI 标签词，
   * 在正常中文长句里也会高频出现，逐字替换必然把句子切碎，
   * 产出中英混杂、读不通的残缺句。这比「没翻译」严重得多。
   *
   * 所以现在的策略是【结构上不可能产生污染】：
   *   只有当整段文本（允许剥离装饰符号与包裹括号后）命中词条时，
   *   才做一次性替换；任何「部分命中」都保持原文不动。
   * 代价是覆盖率低于子串替换，换来的是每一句译文都完整可信。
   * 提高覆盖率的正道是给静态 HTML 补 data-i18n 绑定、给动态文案补整句词条，
   * 而不是重新打开子串替换。
   */
  var dynExact = new Map();
  function addDyn(zh, en) {
    if (!zh || !en || zh === en) return;
    dynExact.set(zh, en);
  }
  Object.keys(DYN).forEach(function (k) { addDyn(k, DYN[k]); });

  /* ---- 带变量的整句模板 ----
   * 有些文案是「检测到 3 处弱动词…」这类前缀固定、中间夹数字/名称的句子。
   * 子串替换能覆盖它们，但代价就是污染。折中方案是【全串锚定通配】：
   * 把中文句里的变量位当成占位符，编译成 ^...(.+?)...$ 的整串正则，
   * 只有整句从头到尾完全吻合才替换，中间的数字/名称原样带进译文。
   * 这样既支持动态数据，又不可能命中句子的某个片段，污染仍为 0。
   * 模板用 {0} {1} … 标记变量位，值由匹配到的分组回填。
   */
  var dynPatterns = [];
  function addPattern(zh, en) {
    if (!zh || !en || zh.indexOf('{') < 0) return;
    var parts = zh.split(/\{\d+\}/);
    if (parts.length < 2) return;
    var src = parts.map(function (p) {
      return p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('([\\s\\S]+?)');
    dynPatterns.push({ re: new RegExp('^' + src + '$'), en: en });
  }
  Object.keys(DYN).forEach(function (k) { addPattern(k, DYN[k]); });
  // 长的模板优先，避免短模板抢先匹配
  dynPatterns.sort(function (a, b) { return b.re.source.length - a.re.source.length; });

  /* 占位符回填。分组里是动态值（数字、岗位名、阶段名、嵌套提示句），
   * 需要递归回译：岗位名/阶段名走精确表，嵌套的「后端岗：突出…」句
   * 走通配模板。递归入口复用 dynTranslate，它纯函数、未命中原样返回，
   * 且分组严格短于整句，必然终止。 */
  function fillTemplate(en, groups) {
    return en.replace(/\{(\d+)\}/g, function (m, i) {
      var v = groups[+i];
      if (v === undefined) return m;
      var g = String(v).trim();
      if (dynExact.has(g)) return dynExact.get(g);
      var gs = stripDecor(g);
      if (gs && dynExact.has(gs)) return dynExact.get(gs);
      var gt = dynTranslate(g);          // 递归：嵌套模板/精确
      return gt !== g ? gt : v;
    });
  }

  // 装饰符号：复选框、加号、箭头、项目符号等，剥离后再查表
  var DECOR_LEAD = /^[\s+•·✓✔☑✅⚡★☆※→\-—_*#>|]+/;
  var DECOR_TAIL = /[\s+•·✓✔☑✅⚡★☆※→\-—_*#>|]+$/;
  // 成对包裹符：剥掉外层，命中后按原样包回去
  var WRAPS = [['（', '）'], ['(', ')'], ['【', '】'], ['[', ']'],
               ['「', '」'], ['『', '』'], ['“', '”'], ['《', '》']];

  function stripDecor(s) { return s.replace(DECOR_LEAD, '').replace(DECOR_TAIL, ''); }

  /* 在整串层面查表。命中返回 {core, wrap}，wrap 为需要还原的外层符号对。
   * 不做任何「句中词条替换」——这是零污染的硬约束。 */
  function lookupWhole(s) {
    if (dynExact.has(s)) return { core: s, wrap: null };
    var stripped = stripDecor(s);
    if (stripped && dynExact.has(stripped)) return { core: stripped, wrap: null };
    // 括号包裹：如「（实时作用于预览）」「[示例]」
    for (var i = 0; i < WRAPS.length; i++) {
      var L = WRAPS[i][0], R = WRAPS[i][1];
      if (s.length > 2 && s.charAt(0) === L && s.charAt(s.length - 1) === R) {
        var inner = s.slice(1, -1).trim();
        if (dynExact.has(inner)) return { core: inner, wrap: WRAPS[i] };
        var inner2 = stripDecor(inner);
        if (inner2 && dynExact.has(inner2)) return { core: inner2, wrap: WRAPS[i] };
      }
    }
    return null;
  }

  function dynTranslate(text) {
    if (lang === 'zh-CN') return text;
    var trimmed = text.trim();
    if (!trimmed) return text;

    var head = text.slice(0, text.indexOf(trimmed));
    var tail = text.slice(text.indexOf(trimmed) + trimmed.length);

    var hit = lookupWhole(trimmed);
    if (hit) {
      var en = dynExact.get(hit.core);
      var body = hit.wrap ? hit.wrap[0] + en + hit.wrap[1] : en;
      return head + body + tail;
    }
    // 整句模板：仅在通配正则「从头到尾」完全吻合时才替换
    for (var i = 0; i < dynPatterns.length; i++) {
      var m = trimmed.match(dynPatterns[i].re);
      if (m) return head + fillTemplate(dynPatterns[i].en, m.slice(1)) + tail;
    }
    // 整句模板 + 外层括号：如「（当前：校招应届）」
    for (var j = 0; j < WRAPS.length; j++) {
      var L = WRAPS[j][0], R = WRAPS[j][1];
      if (trimmed.length > 2 && trimmed.charAt(0) === L && trimmed.charAt(trimmed.length - 1) === R) {
        var inner = trimmed.slice(1, -1).trim();
        for (var k = 0; k < dynPatterns.length; k++) {
          var mm = inner.match(dynPatterns[k].re);
          if (mm) {
            var body = fillTemplate(dynPatterns[k].en, mm.slice(1));
            return head + L + body + R + tail;
          }
        }
      }
    }
    return text;                        // 未命中 → 原样保留，绝不部分替换
  }

  var origText = new Map();
  var origAttr = new Map();
  // 不跳过 select/option（界面文案）；只跳过用户输入与简历预览区
  var SKIP = '.sheet, #printRoot, input, textarea, [contenteditable="true"], [data-i18n-skip]';
  var ATTRS = ['placeholder', 'title', 'aria-label'];
  var muted = false;

  function handleTextNode(node) {
    if (!node.nodeValue || !node.nodeValue.trim()) return;
    var parent = node.parentElement;
    if (!parent || (parent.closest && parent.closest(SKIP))) return;
    if (!origText.has(node)) origText.set(node, node.nodeValue);
    var next = dynTranslate(origText.get(node));
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function handleElement(el) {
    if (!el.closest || el.hasAttribute('data-i18n-skip')) return;
    var store = origAttr.get(el);
    if (!store) { store = {}; origAttr.set(el, store); }
    ATTRS.forEach(function (a) {
      var val = el.getAttribute(a);
      if (val == null) return;
      if (!(a in store)) store[a] = val;
      var next = dynTranslate(store[a]);
      if (val !== next) el.setAttribute(a, next);
    });
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { handleTextNode(root); return; }
    if (root.nodeType !== 1) return;
    handleElement(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = tw.nextNode())) handleTextNode(n);
    var all = root.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) handleElement(all[i]);
  }

  function restore() {
    origText.forEach(function (original, node) {
      try { node.nodeValue = original; } catch (e) {}
    });
    origAttr.forEach(function (store, el) {
      ATTRS.forEach(function (a) {
        if (a in store) { try { el.setAttribute(a, store[a]); } catch (e) {} }
      });
    });
  }

  function apply() {
    muted = true;
    if (lang === 'zh-CN') restore();
    else walk(document.body);
    document.documentElement.setAttribute('lang', lang);
    // 刷新所有 t('key') 绑定的元素
    refreshBound();
    syncButton();
    muted = false;
    // 通知业务侧重渲染：回调（同步可靠）+ 事件（备用）
    if (typeof window.RC_I18N.onLangChange === 'function') {
      try { window.RC_I18N.onLangChange(lang); } catch (e) {}
    }
    try {
      document.dispatchEvent(new CustomEvent('rc:langchange', { detail: { lang: lang } }));
    } catch (e) {}
  }

  /* ---- t('key') 绑定 ----
   * data-i18n="key"          → 元素 textContent（含 option）
   * data-i18n-placeholder="key" → input/textarea 的 placeholder
   * data-i18n-title="key"    → title 属性
   * 中文模式下恢复原文。
   */
  function refreshBound() {
    var i, el, key, val;
    var els = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < els.length; i++) {
      el = els[i]; key = el.getAttribute('data-i18n'); val = t(key);
      if (el.textContent !== val) el.textContent = val;
    }
    var ph = document.querySelectorAll('[data-i18n-placeholder]');
    for (i = 0; i < ph.length; i++) {
      el = ph[i]; key = el.getAttribute('data-i18n-placeholder');
      if (!el._phOrig) el._phOrig = el.placeholder;
      el.placeholder = (lang === 'zh-CN') ? el._phOrig : t(key);
    }
    var tt = document.querySelectorAll('[data-i18n-title]');
    for (i = 0; i < tt.length; i++) {
      el = tt[i]; key = el.getAttribute('data-i18n-title');
      if (!el._titleOrig) el._titleOrig = el.title;
      el.title = (lang === 'zh-CN') ? el._titleOrig : t(key);
    }
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    apply();
  }

  var btn;
  function syncButton() {
    if (!btn) return;
    var zh = btn.querySelector('.lang-opt[data-lang="zh-CN"]');
    var en = btn.querySelector('.lang-opt[data-lang="en-US"]');
    if (zh && en) {
      zh.classList.toggle('active', lang === 'zh-CN');
      en.classList.toggle('active', lang === 'en-US');
    }
  }

  function mountButton() {
    btn = document.createElement('div');
    btn.className = 'rc-lang-switch';
    btn.setAttribute('data-i18n-skip', '');
    btn.innerHTML =
      '<button type="button" class="lang-opt" data-lang="zh-CN" title="简体中文">中文</button>' +
      '<span class="lang-sep">/</span>' +
      '<button type="button" class="lang-opt" data-lang="en-US" title="English">EN</button>';
    btn.addEventListener('click', function (e) {
      var opt = e.target.closest('.lang-opt');
      if (opt) setLang(opt.getAttribute('data-lang'));
    });
    (document.body || document.documentElement).appendChild(btn);
    syncButton();
  }

  function mountStyles() {
    var css = document.createElement('style');
    css.setAttribute('data-i18n-skip', '');
    css.textContent =
      '.rc-lang-switch{position:fixed;top:7px;right:10px;z-index:9000;display:flex;align-items:center;' +
      'gap:2px;padding:3px 5px;border:1px solid var(--line,#e6e9f0);border-radius:999px;' +
      'background:var(--panel,#fff);box-shadow:0 2px 8px rgba(23,32,64,.10);font-size:14px;' +
      'line-height:1}' +
      '.rc-lang-switch .lang-opt{border:none;background:transparent;color:var(--muted,#6b7280);' +
      'font-size:14px;font-weight:600;padding:5px 9px;border-radius:999px;cursor:pointer;' +
      'transition:background .15s,color .15s,transform .15s;min-height:28px}' +
      '.rc-lang-switch .lang-opt:hover{color:var(--accent,#3b6ef6);background:var(--accent-soft,#eaf0ff);transform:translateY(-1px)}' +
      '.rc-lang-switch .lang-opt:active{transform:translateY(0)}' +
      '.rc-lang-switch .lang-opt.active{color:#fff;background:var(--accent,#3b6ef6)}' +
      '.rc-lang-switch .lang-sep{color:var(--line-2,#dfe3ec);font-size:12px}' +
      '@media(max-width:768px){.rc-lang-switch{top:6px;right:8px}.rc-lang-switch .lang-opt{padding:6px 8px;min-height:32px}}';
    document.head.appendChild(css);
  }

  function boot() {
    mountStyles();
    mountButton();
    apply();
    if (lang !== 'zh-CN') walk(document.body);
    var obs = new MutationObserver(function (muts) {
      if (muted || lang === 'zh-CN') return;
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) walk(node);
          else if (node.nodeType === 3) handleTextNode(node);
        });
        if (m.type === 'characterData' && m.target.nodeType === 3) handleTextNode(m.target);
      });
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // 全局 API：t() 必须最先可用
  window.t = t;
  window.RC_I18N = {
    t: t,
    setLang: setLang,
    getLang: function () { return lang; },
    refresh: function () { if (lang !== 'zh-CN') walk(document.body); refreshBound(); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* ===== src/js/01-data.js ===== */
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

/* ===== src/js/02-storage.js ===== */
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

/* ===== src/js/03-health.js ===== */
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
  const tone = overall>=80?'#0f8268' : overall>=55?'#b45309' : '#b91c1c';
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

/* ===== src/js/04-polish.js ===== */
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

/* ===== src/js/05-render.js ===== */
/* ---------------- 渲染：侧栏 ---------------- */
function renderApp(){
  renderStage();
  renderRoles();
  renderVersions();
  renderAll();
}
function renderRoles(){
  const el = document.getElementById('roleList');
  let html = '';
  ROLE_CATALOG.forEach(r=>{
    const active = r.id===state.activeRole?' active':'';
    html += `<button type="button" class="role-pill${active}" onclick="setRole('${r.id}')" aria-pressed="${r.id===state.activeRole}">
      <span class="dot" style="background:${r.cls}"></span><span>${typeof t==='function'?t('role.'+r.id):r.name}</span></button>`;
  });
  el.innerHTML = html;
}
function setRole(id){
  try{ closeSidebar(); }catch(e){ console.warn("[ResumeCraft] ", e); }
  state.activeRole = id;
  // 同步当前版本的角色
  const v = getActiveVer();
  if(v){ v.roleId = id; v.name = genVerName(v); }
  saveState();
  renderApp();
  toast('已切换岗位：' + (ROLE_CATALOG.find(r=>r.id===id).name));
}
function setStage(stage){
  try{ closeSidebar(); }catch(e){ console.warn("[ResumeCraft] ", e); }
  if(stage!=='campus' && stage!=='social') return;
  const v=getActiveVer(); if(!v) return;
  v.stage=stage;
  v.name=genVerName(v);
  if(settings.sectionOrderAuto!==false){
    settings.sectionOrder=stageDefaultOrder(stage).slice();
  }
  saveState(); renderApp();
  toast('已切换阶段：'+STAGE_META[stage].label);
}
function renderStage(){
  const v=getActiveVer(); if(!v) return;
  const s=getStage(v);
  document.querySelectorAll('.stage-btn').forEach(b=>b.classList.toggle('active', b.dataset.stage===s));
  const hint=document.getElementById('stageHint');
  if(hint) hint.textContent=(typeof t==='function'?t('stage.hint'):STAGE_META[s].hint);
}
function genVerName(v){
  const role = ROLE_CATALOG.find(r=>r.id===v.roleId);
  const st = STAGE_META[getStage(v)].label;
  return (role?role.name:'未分类') + ' · ' + st;
}
function createVersion(){
  const src = getActiveVer();
  const news = JSON.parse(JSON.stringify(src || emptyResume()));
  news.id = uid(); news.roleId = state.activeRole;
  if(!news.stage) news.stage = 'campus';
  news.name = genVerName(news) + ' · 副本';
  state.versions.push(news);
  state.activeVer = news.id;
  saveState(); renderApp(); toast('已创建新版本');
}
function switchVersion(id){
  try{ closeSidebar(); }catch(e){ console.warn("[ResumeCraft] ", e); }
  if(!id){ id = (getActiveVer()||{}).id; }
  state.activeVer = id;
  const v = getActiveVer();
  state.activeRole = v.roleId;
  saveState(); renderApp();
}
function deleteVersion(id){
  if(state.versions.length<=1){ toast('至少保留一个版本'); return; }
  if(!confirm('确定删除该版本？该操作不可恢复。')) return;
  state.versions = state.versions.filter(v=>v.id!==id);
  state.activeVer = state.versions[0].id;
  state.activeRole = state.versions[0].roleId;
  saveState(); renderApp();
}
function renameVersion(id){
  const v = state.versions.find(x=>x.id===id); if(!v) return;
  const n = prompt('版本名称：', v.name); if(n && n.trim()){ v.name = n.trim(); saveState(); renderVersions(); renderAll(); }
}
function renderVersions(){
  const el = document.getElementById('versionList');
  let html = '';
  state.versions.forEach(v=>{
    const active = v.id===state.activeVer?' active':'';
    const role = ROLE_CATALOG.find(r=>r.id===v.roleId);
    const st = STAGE_META[getStage(v)].label;
    html += `<div class="ver-item${active}" role="button" tabindex="0" aria-pressed="${v.id===state.activeVer}" onclick="switchVersion('${v.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();switchVersion('${v.id}')}">
      <span class="name" ondblclick="renameVersion('${v.id}')">${esc(v.name)}</span>
      <span class="ver-type">${st}</span>
      <span class="x" role="button" tabindex="0" aria-label="删除版本" onclick="event.stopPropagation();deleteVersion('${v.id}')" onkeydown="event.stopPropagation();if(event.key==='Enter'||event.key===' '){event.preventDefault();deleteVersion('${v.id}')}">×</span>
    </div>`;
  });
  html += `<button class="btn-add" onclick="createVersion()">+ 新建版本</button>`;
  el.innerHTML = html;
}

/* ---------------- 渲染：编辑器 ---------------- */
const TABS = ['info','edu','exp','proj','skill','summary'];
let currentTab = 'info';
function switchTab(tab,btn){
  currentTab = tab;
  document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  renderEditor();
}
function renderAll(){
  applyAppearance();
  const v = getActiveVer(); if(!v){ document.getElementById('sheet').innerHTML=''; return; }
  const nameEl=document.getElementById('basicName');
  if(nameEl && nameEl!==document.activeElement) nameEl.value = v.basic.name || '';
  updateTop();
  renderEditor();
  renderPreview();
  renderDiag();
  renderCompleteness();
  renderPageBadge();
  syncEditorScroll();
}
function renderEditor(){
  const v = getActiveVer(); if(!v) return;
  const el = document.getElementById('editorBody');
  if(currentTab==='info') el.innerHTML = editBasic(v);
  else if(currentTab==='edu') el.innerHTML = editEdu(v);
  else if(currentTab==='exp') el.innerHTML = editExp(v);
  else if(currentTab==='proj') el.innerHTML = editProj(v);
  else if(currentTab==='skill') el.innerHTML = editSkill(v);
  else el.innerHTML = editSummary(v);
  try{ bindListDnD(); }catch(e){ console.warn("[ResumeCraft] ", e); }
  try{ bindFieldLabels(el); }catch(e){ console.warn("[ResumeCraft] ", e); }
}

/* 无障碍（WCAG 1.3.1 / 3.3.2）：把 .field 内未绑定的 <label> 与相邻控件关联。
 * 动态表单由模板字符串生成，逐处写 id 容易漏；这里统一后处理：
 * 只处理既无 id 关联、又无 aria-label 的控件，已有绑定的一律跳过。 */
function bindFieldLabels(root){
  if(!root) return;
  var seq = 0;
  root.querySelectorAll('.field').forEach(function(field){
    var lab = field.querySelector(':scope > label');
    var ctl = field.querySelector(':scope > input, :scope > select, :scope > textarea');
    if(!lab || !ctl) return;
    if(ctl.id && root.querySelector('label[for="'+ctl.id+'"]')) return;
    if(ctl.getAttribute('aria-label') || ctl.getAttribute('aria-labelledby')) return;
    if(!ctl.id){ ctl.id = 'rc-fld-' + (++seq) + '-' + Math.random().toString(36).slice(2,7); }
    lab.setAttribute('for', ctl.id);
  });
}
function editBasic(v){
  const [b]=arrays(v.basic);
  const f=(key,lbl,ph)=>`
    <div class="field">
      <label for="ef-${key}">${lbl}</label>
      <input id="ef-${key}" value="${esc(b[key])}" oninput="setBasic('${key}',this.value)" placeholder="${esc(ph)}">
    </div>`;
  const sel=(key,lbl,opts)=>`
    <div class="field">
      <label for="ef-${key}">${lbl}</label>
      <select id="ef-${key}" onchange="setBasic('${key}',this.value)">
        ${opts.map(d=>`<option value="${esc(d)}" ${b[key]===d?'selected':''}>${d}</option>`).join('')}
      </select>
    </div>`;
  return `
  <div class="card">
    <h2><span class="dot-accent"></span>基本资料<span class="hint">带 * 为建议填写</span></h2>

    <div class="photo-row">
      <div class="photo-box" aria-hidden="true" onclick="document.getElementById('photoInput').click()">
        ${b.photo?`<img src="${esc(b.photo)}" alt="证件照">`:'<span class="photo-ph">＋<small>上传照片</small></span>'}
      </div>
      <div class="photo-meta">
        <div class="photo-actions">
          <label class="mini-btn" for="photoInput">选择照片…</label>
          ${b.photo?'<button class="mini-btn danger" onclick="clearPhoto()">移除</button>':''}
        </div>
        <div class="hint">建议上传 1:1 证件照，自动压缩后保存在本地。</div>
        <input type="file" id="photoInput" accept="image/*" style="display:none" onchange="uploadPhoto(this)">
      </div>
    </div>

    <div class="section-label">联系信息</div>
    <div class="grid g2">
      ${f('name','姓名 *','请输入姓名')}
      ${f('phone','联系电话 *','请输入手机号')}
      ${f('email','邮箱 *','请输入邮箱')}
      ${f('gender','性别','如 男 / 女')}
    </div>

    <div class="section-label">教育信息</div>
    <div class="grid g3">
      ${f('school','毕业院校 *','请输入学校')}
      ${f('major','专业','请输入专业')}
      ${sel('degree','学历',['本科','硕士','大专','博士'])}
    </div>

    <div class="section-label">求职与其它信息 <span style="text-transform:none;font-weight:400;letter-spacing:0">（当前：${STAGE_META[getStage(v)].label}）</span></div>
    <div class="grid g3">
      ${f('age','年龄','请输入年龄')}
      ${f('politics','政治面貌','如 中共党员')}
      ${f('city','期望城市','如 杭州 / 上海')}
      ${getStage(v)==='social'
        ? f('years','工作经验','如 3 年经验')
        : f('gradYear','预计毕业年份','如 2026')}
      ${getStage(v)==='social'
        ? f('available','到岗时间','如 随时 / 一个月内')
        : f('years','工作经验（可选）','实习/竞赛可留空')}
      ${getStage(v)==='social'
        ? f('gradYear','毕业年份','如 2021')
        : f('available','到岗时间（可选）','如 随时')}
    </div>

    <div class="section-label">在线资料 / 作品 <span style="text-transform:none;font-weight:400;letter-spacing:0">（GitHub、博客等能加分，技术岗强烈建议填写）</span></div>
    <div class="grid g2">
      ${f('github','GitHub','https://github.com/你的用户名')}
      ${f('blog','技术博客','https://blog.xxx.com')}
      ${f('portfolio','作品 / 项目链接','https://xxx.vercel.app 或 简历作品页')}
    </div>
    ${renderKnobs()}
  </div>`;
}
function roleName(id){ const r=ROLE_CATALOG.find(x=>x.id===id); return r?r.name:''; }
function uploadPhoto(input){
  const file = input.files && input.files[0]; if(!file) return;
  const reader = new FileReader();
  reader.onload = function(ev){
    const img = new Image();
    img.onload = function(){
      const max=400; let w=img.width, h=img.height;
      if(w>max){ const r=max/w; h=Math.round(h*r); w=max; }
      const canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h;
      const ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0,w,h);
      const dataUrl=canvas.toDataURL('image/jpeg',0.82);
      const v=getActiveVer(); v.basic.photo=dataUrl; setBasic('photo',dataUrl);
      toast('照片已更新');
    };
    img.src=ev.target.result;
  };
  reader.readAsDataURL(file);
}
function clearPhoto(){ const v=getActiveVer(); v.basic.photo=''; setBasic('photo',''); toast('已移除照片'); }
function setBasic(k,val){ const v=getActiveVer(); v.basic[k]=val; updateTop(); renderPreview(); renderDiag(); renderCompleteness(); renderPageBadge(); markDirty(); if(k==='photo'||k==='name') renderEditor(); }
function updateTop(){
  const v=getActiveVer(); if(!v) return;
  const nameEl=document.getElementById('basicName');
  if(nameEl && nameEl!==document.activeElement) nameEl.value = v.basic.name || '';
  const tag=document.getElementById('roleTag');
  const rn = roleName(v.roleId) || (getActiveRole()&&getActiveRole().name) || '未选岗位';
  const label = rn + ' · ' + STAGE_META[getStage(v)].label;
  if(tag){
    tag.title = label;
    let sp=tag.querySelector('.rt-txt');
    if(!sp){ tag.innerHTML='<span class="rt-txt"></span>'; sp=tag.querySelector('.rt-txt'); }
    sp.textContent = label;
  }
}

function editEdu(v){
  return `
  <div class="card"><h2>教育背景 <span class="hint">支持多段（本科/硕士）</span></h2>
    ${v.education.map((e,i)=>`
    <div class="list-item" data-arr="education" data-idx="${i}">
      <span class="drag-handle" title="拖拽排序">⋮⋮</span>
      <span class="del" onclick="removeItem('education',${i})">×</span>
      <div class="grid g3">
        <div class="field"><label>学校</label><input value="${esc(e.school)}" oninput="setArr('education',${i},'school',this.value)"></div>
        <div class="field"><label>专业</label><input value="${esc(e.major)}" oninput="setArr('education',${i},'major',this.value)"></div>
        <div class="field"><label>学历</label><input value="${esc(e.degree)}" oninput="setArr('education',${i},'degree',this.value)"></div>
      </div>
      <div class="grid g4" style="margin-top:10px">
        <div class="field"><label>开始(如 2023.09)</label><input value="${esc(e.start)}" oninput="setArr('education',${i},'start',this.value)"></div>
        <div class="field"><label>结束</label><input value="${esc(e.end)}" oninput="setArr('education',${i},'end',this.value)"></div>
        <div class="field"><label>排名/成绩</label><input value="${esc(e.rank)}" oninput="setArr('education',${i},'rank',this.value)" placeholder="专业前 10%"></div>
        <div class="field"><label>GPA</label><input value="${esc(e.gpa)}" oninput="setArr('education',${i},'gpa',this.value)"></div>
      </div>
      <div class="grid" style="margin-top:10px">
        <div class="field"><label>核心课程（逗号分隔）</label><input value="${esc(e.courses)}" oninput="setArr('education',${i},'courses',this.value)"></div>
      </div>
      <div class="grid" style="margin-top:10px">
        <div class="field"><label>荣誉 / 竞赛</label><textarea oninput="setArr('education',${i},'honors',this.value)">${esc(e.honors)}</textarea></div>
      </div>
    </div>`).join('')}
    <button class="row-btn" onclick="addArr('education')">+ 添加教育经历</button>
  </div>`;
}
function editExp(v){
  return `
  <div class="card"><h2>${getStage(v)==='social'?'工作经历':'实践 / 实习经历'} <span class="hint">${getStage(v)==='social'?'按时间倒序，突出业务结果与影响力':'建议按目标岗位精简，突出成长与量化'}</span></h2>
    ${v.experiences.map((e,i)=>`
    <div class="list-item" data-arr="experiences" data-idx="${i}">
      <span class="drag-handle" title="拖拽排序">⋮⋮</span>
      <span class="del" onclick="removeItem('experiences',${i})">×</span>
      <div class="grid g2">
        <div class="field"><label>单位/组织</label><input value="${esc(e.org)}" oninput="setArr('experiences',${i},'org',this.value)"></div>
        <div class="field"><label>角色</label><input value="${esc(e.role)}" oninput="setArr('experiences',${i},'role',this.value)"></div>
        <div class="field"><label>开始时间</label><input value="${esc(e.start)}" oninput="setArr('experiences',${i},'start',this.value)" placeholder="2025.07"></div>
        <div class="field"><label>结束时间</label><input value="${esc(e.end||'')}" oninput="setArr('experiences',${i},'end',this.value)" placeholder="至今 / 2025.10"></div>
      </div>
      <div class="grid" style="margin-top:10px">
        <div class="field"><label>职责与成果（用“动词 + 内容 + 量化成果”描述）</label>
        <textarea rows="4" oninput="setArr('experiences',${i},'desc',this.value)">${esc(e.desc)}</textarea>
        <div class="field-actions">
          <button type="button" class="mini-btn ghost" onclick="polishField('experiences',${i},'desc')" title="断句 + 强化动词 + 量化提示">⚡ 优化本条</button>
          <button type="button" class="mini-btn ghost" onclick="insertQuant('experiences',${i},'desc')">+ 量化模板</button>
        </div></div>
      </div>
    </div>`).join('')}
    <button class="row-btn" onclick="addArr('experiences')">+ 添加经历</button>
  </div>`;
}
function editProj(v){
  return `
  <div class="card"><h2>项目经历 <span class="hint">技术岗核心。用“背景-动作-成果”(STAR) 结构，并套用 FAB：Feature 做了什么、Advantage 好在哪、Benefit 给团队带来什么效益</span></h2>
    ${v.projects.map((e,i)=>`
    <div class="list-item" data-arr="projects" data-idx="${i}">
      <span class="drag-handle" title="拖拽排序">⋮⋮</span>
      <span class="del" onclick="removeItem('projects',${i})">×</span>
      <div class="grid g3">
        <div class="field"><label>项目名称</label><input value="${esc(e.name)}" oninput="setArr('projects',${i},'name',this.value)"></div>
        <div class="field"><label>角色</label><input value="${esc(e.role)}" oninput="setArr('projects',${i},'role',this.value)"></div>
        <div class="field"><label>技术栈</label><input value="${esc(e.tech)}" oninput="setArr('projects',${i},'tech',this.value)"></div>
      </div>
      <div class="grid" style="margin-top:10px">
        <div class="field"><label>背景 / 目标</label><textarea rows="2" oninput="setArr('projects',${i},'goal',this.value)">${esc(e.goal)}</textarea></div>
      </div>
      <div class="grid" style="margin-top:10px">
        <div class="field"><label>核心动作（Advantage：你那部分负责什么、比别人好在哪）</label><textarea rows="3" oninput="setArr('projects',${i},'actions',this.value)">${esc(e.actions)}</textarea>
          <div class="field-actions">
            <button type="button" class="mini-btn ghost" onclick="polishField('projects',${i},'actions')">⚡ 优化本条</button>
            <button type="button" class="mini-btn ghost" onclick="insertQuant('projects',${i},'actions')">+ 量化模板</button>
          </div></div>
      </div>
      <div class="grid" style="margin-top:10px">
        <div class="field"><label>项目成果（Benefit：量化成效，如耗时/性能/覆盖量）</label><textarea rows="2" oninput="setArr('projects',${i},'results',this.value)">${esc(e.results)}</textarea>
          <div class="field-actions">
            <button type="button" class="mini-btn ghost" onclick="polishField('projects',${i},'results')">⚡ 优化本条</button>
            <button type="button" class="mini-btn ghost" onclick="insertQuant('projects',${i},'results')">+ 量化模板</button>
          </div></div>
      </div>
    </div>`).join('')}
    <button class="row-btn" onclick="addArr('projects')">+ 添加项目</button>
  </div>`;
}
function editSkill(v){
  const s=v.skills;
  const f=(k,lbl,ph,rows)=>`<div class="field"><label>${lbl}</label><textarea rows="${rows}" oninput="setSkill('${k}',this.value)" placeholder="${esc(ph)}">${esc(s[k])}</textarea></div>`;
  return `
  <div class="card"><h2>技能与证书 <span class="hint">建议用“能做什么”代替“了解/掌握”</span></h2>
    <div class="grid">
      ${f('tech','专业技能','例如：能用 Java 开发基于 Spring Boot 的接口；能编写 SQL 多表查询；会使用 Postman 做接口测试',4)}
      ${f('certs','资格证书','例如：全国计算机二级、英语四级',3)}
      ${f('office','办公能力','例如：熟练使用 Word / Excel / PPT，擅长数据整理统计',3)}
    </div>
  </div>`;
}
function editSummary(v){
  return `
  <div class="card"><h2>自我评价 <span class="hint">建议 2~3 句，突出与目标岗位最相关亮点</span></h2>
    <div class="field-actions" style="margin:0 0 8px">
      <button type="button" class="mini-btn ghost" onclick="genSummary()" title="离线规则生成草稿，再微调">✨ 根据简历自动生成</button>
    </div>
    <div class="field"><label>自我评价</label>
    <textarea rows="6" oninput="setKey('summary',this.value)">${esc(v.summary)}</textarea></div>
  </div>`;
}

function arrays(o){ return [o]; }
function setArr(k,i,key,val){ const v=getActiveVer(); v[k][i][key]=val; renderPreview(); renderDiag(); renderCompleteness(); renderPageBadge(); markDirty(); }
function setSkill(k,val){ const v=getActiveVer(); v.skills[k]=val; renderPreview(); renderDiag(); renderCompleteness(); renderPageBadge(); markDirty(); }
function setKey(k,val){ const v=getActiveVer(); v[k]=val; renderPreview(); renderDiag(); renderCompleteness(); renderPageBadge(); markDirty(); }
function addArr(k){ const v=getActiveVer(); const t=emptyResume()[k];
  if(k==='education') v.education.push({school:'',major:'',degree:'',start:'',end:'',rank:'',gpa:'',courses:'',honors:''});
  else if(k==='experiences') v.experiences.push({org:'',role:'',start:'',end:'',desc:''});
  else if(k==='projects') v.projects.push({name:'',role:'',tech:'',start:'',end:'',goal:'',actions:'',results:''});
  markDirty(); renderEditor(); if(t&&t.length){} }
function removeItem(k,i){ const v=getActiveVer(); v[k].splice(i,1); markDirty();
  if(!v[k].length){ if(k==='education')v.education.push(emptyResume().education[0]); else if(k==='experiences')v.experiences.push(emptyResume().experiences[0]); else if(k==='projects')v.projects.push(emptyResume().projects[0]); }
  renderAll(); }

/* ---------------- 渲染：岗位自适应诊断 ---------------- */
function renderDiag(){
  const v=getActiveVer(); const el=document.getElementById('diag');
  const b=v.basic||{};
  const rule = FOCUS_RULES[v.roleId];
  const stage=getStage(v);
  const items=[];
  const roleHint = rule ? ('岗位适配提示（'+roleName(v.roleId)+' / '+STAGE_META[stage].label+'）：'+rule.hint) : '';
  if(roleHint) items.push('<b>'+roleHint+'</b>');
  if(stage==='campus'){
    if(!v.projects.some(p=>p.name)) items.push('<li>校招建议补充 1-2 个可展开描述的课程/竞赛/实习项目。</li>');
    if(!v.education.some(e=>e.gpa||e.rank||e.honors)) items.push('<li>校招可突出 GPA/排名/奖学金/竞赛，有助于通过简历初筛。</li>');
    if(!(b.gradYear)) items.push('<li>建议填写预计毕业年份，方便 HR 识别应届身份。</li>');
  }else{
    if(!v.experiences.some(e=>e.org&&e.desc)) items.push('<li>社招必须有清晰的工作经历（公司、职责、量化结果）。</li>');
    const expText=v.experiences.map(e=>e.desc).join(' ');
    if(v.experiences.filter(e=>e.org).length<2 && expText.length>0) items.push('<li>社招通常展示 2 段以上相关经历，可按时间倒序排列。</li>');
    if(!/[\d.]+\s*(万|%|个|人|小时|ms|s|QPS|倍)/.test(expText+' '+v.projects.map(p=>p.results).join(' '))) items.push('<li>社招更看重业务影响，建议用数字说明性能、效率、覆盖或收益。</li>');
    if(!b.years) items.push('<li>建议填写工作经验年限（如 3 年经验），便于匹配职级。</li>');
  }
  if(v.summary && v.summary.length>200) items.push('<li>自我评价偏长，建议压缩到 2~3 句。</li>');
  if(/\d/.test(v.projects.map(p=>p.results).join(' ')) && stage==='campus') items.push('<li>项目成果含具体数字，请确保面试时可解释来源（尤其课程项目）。</li>');
  const isTech = ['backend','frontend','test','devops','algo','embedded'].includes(v.roleId);
  if(isTech && !(b.github||b.portfolio)) items.push('<li>技术岗建议补充 GitHub / 作品链接，提升可信度。</li>');
  const skillText=v.skills.tech||'';
  if(/了解|基础语法/.test(skillText)) items.push('<li>技能描述多用“了解/基础”，建议改为“能做什么”。</li>');
  if(items.length>1){
    el.style.display='block';
    el.innerHTML = items[0] + '<ul>' + items.slice(1).join('') + '</ul>';
  } else { el.style.display = items.length? 'block':'none'; if(items.length) el.innerHTML=items[0]; }
}


function buildColumns(edu,proj,exp,skill,summary,stage){
  const st = stage==='social' ? 'social' : 'campus';
  const expTitle = st==='social' ? '工作经历' : '实践 / 实习';
  const blocks = {
    edu:{title:'教育背景', html:edu||'<p class="empty">暂无</p>'},
    proj:{title:'项目经历', html:proj||'<p class="empty">暂无</p>'},
    exp:{title:expTitle, html:exp||'<p class="empty">暂无</p>'},
    skill:{title:'专业技能', html:skill||'<p class="empty">暂无</p>'},
    summary:{title:'自我评价', html:summary?`<p class="summary">${esc(summary).replace(/\n/g,'<br>')}</p>`:'<p class="empty">暂无</p>'}
  };
  let order = ensureSectionOrder(st).filter(k=>blocks[k]);
  // 默认策略：单栏按 order 全量；双栏把 skill/summary 放右栏
  const customs = (settings.customModules||[]).filter(m=>m && (m.title||m.content));
  const customHtml = customs.map(m=>`<h2>${esc(m.title||'自定义')}</h2><p>${esc(m.content||'').replace(/\n/g,'<br>')}</p>`).join('');
  function renderKeys(keys){
    return keys.map(k=>`<h2>${blocks[k].title}</h2>${blocks[k].html}`).join('');
  }
  if(settings.layout==='two'){
    const rightKeys=order.filter(k=>k==='skill'||k==='summary');
    const leftKeys=order.filter(k=>k!=='skill'&&k!=='summary');
    const left=renderKeys(leftKeys)+ (customs.length?customHtml:'');
    const right=renderKeys(rightKeys);
    return `<div class="cols"><div class="col">${left}</div><div class="col">${right}</div></div>`;
  }
  return renderKeys(order) + (customs.length?customHtml:'');
}
/* ---------------- 渲染：预览 ---------------- */
/* ---------------- 技能可视化（借鉴 AltaCV 技能条，纯 HTML/CSS，文本仍可被 ATS 解析） ----------------
 * 把 skills.tech 按分隔符拆成条目，渲染为「技能名 + proficiency 进度条」。
 * 熟练度按出现顺序递减（用户通常把最熟的写在前面），可用「精通/熟练/熟悉/了解」词显式定级。
 * 不用 canvas/SVG 图片，技能文字保留在 DOM 里，ATS 仍能抓取。
 */
function parseSkillEntries(tech){
  return String(tech||'')
    .split(/[、,，;；/\n]+/)
    .map(s=>s.trim())
    .filter(Boolean);
}
function renderSkillBars(tech){
  const entries=parseSkillEntries(tech);
  if(!entries.length) return '';
  const LEVELS=[{re:/精通|精通掌握/,v:95},{re:/熟练|熟悉|掌握/,v:82},{re:/了解|基础/,v:60}];
  const n=entries.length;
  const bars=entries.map((raw,i)=>{
    let name=raw, val=0;
    for(const L of LEVELS){ if(L.re.test(raw)){ val=L.v; name=raw.replace(L.re,'').trim()||raw; break; } }
    if(!val) val=Math.round(90 - (i/(Math.max(n-1,1)))*30); // 无显式定级：90→60 递减
    val=Math.max(45,Math.min(97,val));
    return { name:name||raw, val };
  });
  const items=bars.map(b=>`
    <div class="skill-bar-row">
      <span class="sb-name">${esc(b.name)}</span>
      <span class="sb-track"><i class="sb-fill" style="width:${b.val}%"></i></span>
    </div>`).join('');
  return `<div class="skill-bars">${items}</div>`;
}

function renderPreview(){
  const v=getActiveVer(); const sheet=document.getElementById('sheet'); if(!v||!sheet) return;
  const b=v.basic||{};

  let eduHtml='';
  v.education.forEach(e=>{
    if(!e.school && !e.major) return;
    eduHtml+=`<h3><span class="lbl">${esc(e.school)}${e.major?' · '+esc(e.major):''}${e.degree?'（'+esc(e.degree)+'）':''}</span><span class="time">${esc(e.start)}-${esc(e.end)}</span></h3>`;
    if(e.rank||e.gpa) eduHtml+=`<p>${[e.rank,e.gpa].filter(Boolean).map(esc).join('　·　')}</p>`;
    if(e.courses && settings.show.courses!==false) eduHtml+=`<p><b>核心课程：</b>${esc(e.courses)}</p>`;
    if(e.honors && settings.show.honors!==false) eduHtml+=`<p><b>荣誉：</b>${esc(e.honors)}</p>`;
  });

  let expHtml='';
  v.experiences.forEach(e=>{
    if(!e.org) return;
    const time=[e.start,e.end].filter(Boolean).join('-');
    expHtml+=`<h3><span class="lbl">${esc(e.org)}${e.role?' · '+esc(e.role):''}</span>${time?`<span class="time">${esc(time)}</span>`:''}</h3>`;
    if(e.desc) expHtml+=`<p>${esc(e.desc)}</p>`;
  });

  let projHtml='';
  v.projects.forEach(p=>{
    if(!p.name) return;
    const time=[p.start,p.end].filter(Boolean).join('-');
    projHtml+=`<h3><span class="lbl">${esc(p.name)}${p.role?' · '+esc(p.role):''}</span>${time?`<span class="time">${esc(time)}</span>`:''}${p.tech?`<span class="tech">[${esc(p.tech)}]</span>`:''}</h3>`;
    if(p.goal) projHtml+=`<p><b>背景：</b>${esc(p.goal)}</p>`;
    if(p.actions) projHtml+=`<p><b>动作：</b>${esc(p.actions)}</p>`;
    if(p.results) projHtml+=`<p><b>成果：</b>${esc(p.results)}</p>`;
  });

  let skillHtml='';
  if(v.skills.tech){
    if(settings.show.skillBars!==false){
      skillHtml+=renderSkillBars(v.skills.tech);
    }else{
      skillHtml+=`<p><b>专业：</b>${esc(v.skills.tech)}</p>`;
    }
  }
  if(v.skills.certs) skillHtml+=`<p><b>证书：</b>${esc(v.skills.certs)}</p>`;
  if(v.skills.office && settings.show.office!==false) skillHtml+=`<p><b>办公：</b>${esc(v.skills.office)}</p>`;

  const name=b.name || '（姓名）';
  const intent='求职意向：' + (roleName(v.roleId) || '待填写') + ' · ' + STAGE_META[getStage(v)].label;

  sheet.className = 'a4 sheet ' + (settings.layout==='two'?'two-col':'single') + ' ' + settings.contentTheme;

  const contactParts=[b.phone,b.email,b.gender&&('性别：'+b.gender),
    (settings.show.politics!==false)&&b.politics&&('政治面貌：'+b.politics),
    b.school&&(b.school+(b.major?' · '+b.major:'')),
    (settings.show.age!==false)&&b.age&&(b.age+'岁'),
    b.years&&('经验：'+b.years),b.city&&('意向：'+b.city),b.available&&('到岗：'+b.available)].filter(Boolean);
  const contactHtml = contactParts.length?`<p class="contact">${contactParts.map(x=>`<span>${esc(x)}</span>`).join('')}</p>`:'';
  const linkParts=[b.github&&('GitHub：'+b.github),b.blog&&('博客：'+b.blog),b.portfolio&&('作品：'+b.portfolio)].filter(Boolean);
  const linksHtml = linkParts.length?`<p class="links">${linkParts.map(x=>`<span>${esc(x)}</span>`).join('')}</p>`:'';
  const photoHtml = b.photo?`<img class="photo" src="${esc(b.photo)}" alt="证件照">`:'';

  sheet.innerHTML=`
    <div class="sheet-head">
      <div class="meta">
        <h1>${esc(name)}</h1>
        <p style="color:var(--accent);font-weight:600;font-size:13px;margin:2px 0 0">${esc(intent)}</p>
        ${contactHtml}
        ${linksHtml}
      </div>
      ${photoHtml}
    </div>
    ${buildColumns(eduHtml,projHtml,expHtml,skillHtml,v.summary,getStage(v))}
  `;
  // 页数指示随内容刷新
  setTimeout(renderPageBadge, 0);
}

/* ===== src/js/06-import.js ===== */
/* ---------------- 导入 ---------------- */
function exampleLabel(tpl){
  const stage = tpl.stage==='social' ? '社招' : '校招';
  return (tpl.basic&&tpl.basic.name||'示例') + ' · ' + roleName(tpl.roleId) + ' · ' + stage;
}
function openExamplePicker(){
  const list=document.getElementById('exampleList'); if(!list) return;
  // EXAMPLE_REFS[i] = {role, tpl}：exampleLabel 需要的是 tpl（含 basic/roleId/stage）。
  // 此前直接把外层对象当 tpl 传入，导致所有示例标签显示成「示例 ·  · 校招」。
  const items=EXAMPLE_REFS.map((e,i)=>{
    const tpl=e.tpl||e;
    return `<button class="top-btn ghost" style="justify-content:flex-start;height:auto;padding:10px 12px;white-space:normal;text-align:left"
      onclick="loadExampleByIndex(${i})">${esc(exampleLabel(tpl))}</button>`;
  }).join('');
  list.innerHTML=items;
  document.getElementById('exampleModal').classList.add('show');
}
function closeExamplePicker(){ const m=document.getElementById('exampleModal'); if(m) m.classList.remove('show'); }
function loadExampleByIndex(i){
  closeExamplePicker();
  const fresh=buildExample(i);
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  const keepId=v.id;
  const copy=JSON.parse(JSON.stringify(fresh));
  copy.id=keepId;
  copy.name=genVerName(copy);
  const idx=state.versions.findIndex(x=>x.id===keepId);
  if(idx>=0) state.versions[idx]=copy;
  state.activeVer=keepId;
  state.activeRole=copy.roleId||state.activeRole;
  saveState(); renderApp(); toast('已载入示例：'+exampleLabel(copy)+'（请改成自己的内容）');
}
function loadExample(){
  const fresh=buildExample();
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  const keepId=v.id;
  const copy=JSON.parse(JSON.stringify(fresh));
  copy.id=keepId;
  copy.name=genVerName(copy);
  const idx=state.versions.findIndex(x=>x.id===keepId);
  if(idx>=0) state.versions[idx]=copy;
  state.activeVer=keepId;
  state.activeRole=copy.roleId||state.activeRole;
  saveState(); renderApp(); toast('已载入新示例');
}
function openImport(){ document.getElementById('importModal').classList.add('show'); }
function closeImport(){ document.getElementById('importModal').classList.remove('show'); }
function printResume(){
  const src=document.getElementById('sheet');
  const root=document.getElementById('printRoot');
  if(!src||!root){ window.print(); return; }
  root.innerHTML='';
  const clone=src.cloneNode(true);
  clone.style.transform='';
  root.appendChild(clone);
  window.print();
  setTimeout(()=>{ root.innerHTML=''; }, 300);
}
function doImport(){
  const text=document.getElementById('importText').value.trim();
  if(!text){ toast('请粘贴或上传简历内容'); return; }
  doImportText(text);
}
/* 统一的文本抽取入口 */
function doImportText(text){
  if(!text || !text.trim()){ toast('未能从文件中提取到文本'); return; }
  const v=getActiveVer();
  const prevSchool=v.basic.school||'';
  const prevMajor=v.basic.major||'';
  const nameM=text.match(/(?:姓\s*名|Name)[:：\s]*([^\n\r，,]{1,6})/);
  if(nameM) v.basic.name=nameM[1].trim();
  else {
    const firstLine=(text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)[0]||'');
    const bare=firstLine.match(/^([一-龥]{2,4})$/);
    if(bare) v.basic.name=bare[1];
  }
  const phoneM=text.match(/1[3-9]\d{9}/); if(phoneM) v.basic.phone=phoneM[0].replace(/(\d{3})(\d{4})(\d{4})/,'$1-$2-$3');
  else {
    const dashM=text.match(/1[3-9]\d[-\s]?\d{4}[-\s]?\d{4}/);
    if(dashM) v.basic.phone=dashM[0].replace(/\s/g,'').replace(/(\d{3})(\d{4})(\d{4})/,'$1-$2-$3').replace(/^(\d{3}-\d{4}-\d{4})$/,'$1');
  }
  const emailM=text.match(/[\w.+-]+@[\w-]+\.[\w.]+/); if(emailM) v.basic.email=emailM[0];
  const ghM=text.match(/https?:\/\/(?:www\.)?github\.com\/[\w.-]+/); if(ghM) v.basic.github=ghM[0];
  const schoolM=text.match(/([\u4e00-\u9fa5]{2,12}(?:大学|学院|学校))/); if(schoolM) v.basic.school=schoolM[1];
  if(text.indexOf('软件工程')>-1) v.basic.major='软件工程';
  else {
    const mj=text.match(/(计算机科学与技术|计算机|软件工程|电子信息|网络工程|自动化|电气|机械|信息管理)/);
    if(mj) v.basic.major=mj[1];
  }
  const eduTime=text.match(/(\d{4})[.\-\/年]\s*(\d{1,2})?[^\n]{0,6}[-–~至到]\s*(\d{4})[.\-\/年]\s*(\d{1,2})?/);
  if(eduTime && v.education[0] && !v.education[0].start){
    v.education[0].start=eduTime[1]+'.'+(eduTime[2]||'09').padStart(2,'0');
    v.education[0].end=eduTime[3]+'.'+(eduTime[4]||'06').padStart(2,'0');
  }
  if(/硕士/.test(text)) v.basic.degree='硕士';
  else if(/博士/.test(text)) v.basic.degree='博士';
  else if(/大专|专科/.test(text)) v.basic.degree='大专';
  // 教育栏与 basic 同步：空值，或仍是导入前的旧学校/专业时覆盖
  if(v.education[0]){
    const e=v.education[0];
    if(v.basic.school && (!e.school || e.school===prevSchool)) e.school=v.basic.school;
    if(v.basic.major && (!e.major || e.major===prevMajor)) e.major=v.basic.major;
    if(v.basic.degree) e.degree=v.basic.degree;
  }
  if(!v.projects[0] || !v.projects[0].name){
    const first = text.split(/\n{2,}/).find(s=>s.trim().length>20);
    if(first){ v.projects[0].actions = first.slice(0,500); v.projects[0].name='导入内容（请整理）'; }
  }
  if(!v.summary){
    const sumM=text.match(/(?:自我评价|个人评价|个人简介)[:：\s]*([\s\S]{10,200}?)(?:\n\n|\n[一-龥]{2,8}[:：]|$)/);
    if(sumM) v.summary=sumM[1].trim().slice(0,200);
  }
  closeImport(); const ta=document.getElementById('importText'); if(ta) ta.value='';
  saveState(); renderApp(); toast('已导入，请手动整理各栏目');
}

/* ---------------- 文件导入：拖拽 / 选择 ---------------- */
function handleDrop(ev){
  ev.preventDefault();
  const dz=document.getElementById('dropzone'); if(dz) dz.classList.remove('drag');
  if(ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0]) handleImportFile(ev.dataTransfer.files);
}
function handleImportFile(fileList){
  const file=fileList && fileList[0]; if(!file) return;
  const name=(file.name||'').toLowerCase();
  if(name.endsWith('.json')){
    const r=new FileReader();
    r.onload=e=>{
      try{
        const obj=JSON.parse(e.target.result);
        if(isJSONResume(obj)){ importJSONResume(obj); }
        else if(obj && Array.isArray(obj.versions)){ restoreData(obj); }
        else { toast('JSON 格式可识别，但既非 JSON Resume 也非本应用备份'); }
      }catch(err){ toast('JSON 解析失败：'+err.message); }
    };
    r.readAsText(file); return;
  }
  if(name.endsWith('.txt')){
    const r=new FileReader(); r.onload=e=>doImportText(e.target.result); r.readAsText(file); return;
  }
  if(name.endsWith('.docx') || file.type.indexOf('word')>-1){
    file.arrayBuffer().then(async buf=>{ try{ const text=await extractDocxText(new Uint8Array(buf)); doImportText(text||''); }catch(err){ toast('解析 Word 失败：'+err.message); } });
    return;
  }
  if(name.endsWith('.pdf') || file.type==='application/pdf'){
    file.arrayBuffer().then(buf=>{ extractPdfText(new Uint8Array(buf)).then(text=>{ doImportText(text||''); },err=>{ toast('解析 PDF 失败：'+err.message); }); });
    return;
  }
  toast('暂不支持该文件格式');
}

/* ---------------- DOCX 与 PDF 文本提取（内置解析，零依赖） ---------------- */
async function inflateData(data, type){
  if(typeof DecompressionStream==='undefined') throw new Error('当前浏览器不支持解压，请用较新的 Chrome / Edge');
  const ds=new DecompressionStream(type); // 'deflate-raw' 用于 ZIP，'deflate' 用于 PDF(zlib)
  const stream=new Blob([data]).stream().pipeThrough(ds);
  const ab=await new Response(stream).arrayBuffer();
  return new Uint8Array(ab);
}
async function extractDocxText(u8){
  const dv=new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  let eocd=-1;
  for(let i=u8.length-22;i>0;i--){
    if(u8[i]===0x50&&u8[i+1]===0x4b&&u8[i+2]===0x05&&u8[i+3]===0x06){ eocd=i; break; }
  }
  if(eocd<0) throw new Error('不是有效的 Word(.docx) 文件');
  const cdCount=dv.getUint16(eocd+10,true);
  const cdOff=dv.getUint32(eocd+16,true);
  const entries=[];
  let pos=cdOff;
  for(let n=0;n<cdCount;n++){
    const base=pos;
    if(u8[base]===0x50&&u8[base+1]===0x4b&&u8[base+2]===0x01&&u8[base+3]===0x02){
      const method=dv.getUint16(base+10,true);
      const csize=dv.getUint32(base+20,true);
      const lho=dv.getUint32(base+42,true);
      const nl=dv.getUint16(base+28,true);
      const el=dv.getUint16(base+30,true);
      const cl=dv.getUint16(base+32,true);
      let name='';
      for(let i=0;i<nl;i++) name+=String.fromCharCode(u8[base+46+i]);
      entries.push({name,method,csize,lho});
      pos += 46 + nl + el + cl;
    } else { pos += 46; }
  }
  const target=entries.find(e=>e.name==='word/document.xml');
  if(!target) throw new Error('Word 内容缺失');
  // 本地文件头：sig(4)+version(2)+flags(2)+method(2)+time(2)+date(2)+crc(4)+csize(4)+usize(4)+nlen(2)+elen(2)=30字节 + 文件名 + 扩展
  const lh=target.lho;
  const lnl=dv.getUint16(lh+26,true);   // local filename length
  const lel=dv.getUint16(lh+28,true);   // local extra length
  const dataStart=lh+30+lnl+lel;
  const raw=u8.slice(dataStart, dataStart+target.csize);
  let xml;
  if(target.method===0){ xml=new TextDecoder().decode(raw); }
  else { xml=new TextDecoder().decode(await inflateData(raw,'deflate-raw')); }
  const lines=[];
  const blocks=xml.split(/<\/w:p>/);
  for(const block of blocks){
    let line='';
    const tRe=/<w:t[^>]*>([\s\S]*?)<\/w:t>/g; let tm;
    while((tm=tRe.exec(block))){ line+=tm[1]; }
    line=line.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
    if(line.trim()) lines.push(line.trim());
  }
  return lines.join('\n');
}
function findBytes(b,pat,from){
  const p=pat.split('').map(c=>c.charCodeAt(0));
  for(let i=from||0;i<=b.length-p.length;i++){
    let ok=true; for(let j=0;j<p.length;j++){ if(b[i+j]!==p[j]){ ok=false; break; } }
    if(ok) return i;
  }
  return -1;
}
async function extractPdfText(u8){
  const results=[];
  let idx=0, count=0;
  const streams=[];
  while(true){
    const si=findBytes(u8,'stream',idx); if(si<0) break;
    let dl=si+6; while(dl<u8.length && (u8[dl]===13||u8[dl]===10)) dl++;
    const ei=findBytes(u8,'endstream',dl); if(ei<0) break;
    streams.push(u8.slice(dl, ei));
    idx=ei+9; if(++count>8000) break;
  }
  const dm=new TextDecoder('utf-8');
  const tjRe=/\(((?:[^()\\]|\\.)*)\)\s*Tj/g;
  const tjaRe=/\[([^\]]*)\]\s*TJ/g;
  const inRe=/\(((?:[^()\\]|\\.)*)\)/g;
  for(const st of streams){
    let str;
    try{ str=dm.decode(await inflateData(st,'deflate')); }
    catch(e){ str=dm.decode(st); }
    const a1=[]; let mm;
    tjRe.lastIndex=0;
    while((mm=tjRe.exec(str))) a1.push(mm[1]);
    a1.forEach(a=>pushPdf(results,a));
    const a2=[]; let nn;
    tjaRe.lastIndex=0;
    while((nn=tjaRe.exec(str))) a2.push(nn[1]);
    a2.forEach(arr=>{
      inRe.lastIndex=0; let qq;
      while((qq=inRe.exec(arr))) pushPdf(results, qq[1]);
    });
  }
  return results.join('\n');
}

function pushPdf(arr,s){
  let r='';
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(c==='\\' && i+1<s.length){ r+= s[++i]==='n'?'\n':' '; continue; }
    if(c==='('||c===')') continue;
    r+=c;
  }
  if(r.trim()) arr.push(r.trim());
}

/* ===== src/js/07-export.js ===== */
/* ---------------- Word 导出（自带 OOXML 生成） ---------------- */
function exportWord(){
  try{
  const v=getActiveVer(); const role=getActiveRole();
  if(!v||!v.basic){ toast('没有可导出的简历内容，请先填写基本信息'); return; }
  const b=v.basic;
  // 构造简单段落数组
  const paras=[];
  const stage=getStage(v);
  paras.push([b.name||'姓名', 28, true]);
  paras.push(['求职意向：'+roleName(v.roleId)+' · '+STAGE_META[stage].label, 22, false]);
  if(b.phone)paras.push(['电话：'+b.phone,20,false])
  if(b.email)paras.push(['邮箱：'+b.email,20,false])
  if(b.school)paras.push(['院校：'+b.school+' '+b.major,20,false])
  const extras=[b.years&&('经验：'+b.years), b.city&&('意向城市：'+b.city), b.available&&('到岗：'+b.available), b.gradYear&&('毕业年份：'+b.gradYear)].filter(Boolean).join('　');
  if(extras) paras.push([extras,18,false])
  const onlines=[b.github&&('GitHub:'+b.github),b.blog&&('博客:'+b.blog),b.portfolio&&('作品:'+b.portfolio)].filter(Boolean).join('　');
  if(onlines) paras.push([onlines,18,false])
  function sect(title){ paras.push({'type':'sect',title}); }
  function pushEdu(){
    sect('教育背景');
    v.education.forEach(e=>{ if(e.school) paras.push([e.school+' '+e.major+' '+e.start+'-'+e.end,20,false]);
      if(stage==='campus'&&e.courses&&settings.show.courses!==false)paras.push(['核心课程：'+e.courses,18,false])
      if(e.honors)paras.push(['荣誉：'+e.honors,18,false]) });
  }
  function pushProj(){
    sect('项目经历');
    v.projects.forEach(p=>{ if(!p.name)return;
      paras.push([p.name+(p.role?' · '+p.role:'')+(p.tech?' ['+p.tech+']':''),20,true]);
      if(p.goal)paras.push(['背景：'+p.goal,18,false])
      if(p.actions)paras.push(['动作：'+p.actions,18,false])
      if(p.results)paras.push(['成果：'+p.results,18,false]) });
  }
  function pushExp(){
    sect(stage==='social'?'工作经历':'实践 / 实习');
    v.experiences.forEach(e=>{ if(!e.org)return; const t=[e.start,e.end].filter(Boolean).join('-'); paras.push([e.org+(e.role?' · '+e.role:'')+(t?'  '+t:''),20,true]); if(e.desc)paras.push([e.desc,18,false]); });
  }
  const order=ensureSectionOrder(stage);
  const pushers={edu:pushEdu, proj:pushProj, exp:pushExp};
  const skillBlock=()=>{ sect('专业技能');
    if(v.skills.tech)paras.push(['专业：'+v.skills.tech,18,false])
    if(v.skills.certs)paras.push(['证书：'+v.skills.certs,18,false])
    if(v.skills.office && settings.show.office!==false)paras.push(['办公：'+v.skills.office,18,false])
  };
  const sumBlock=()=>{ if(v.summary){ sect('自我评价'); paras.push([v.summary,18,false]); } };
  order.forEach(k=>{
    if(k==='edu') pushEdu();
    else if(k==='proj') pushProj();
    else if(k==='exp') pushExp();
    else if(k==='skill') skillBlock();
    else if(k==='summary') sumBlock();
  });
  // 若 order 未覆盖 summary/skill，兜底补上
  if(order.indexOf('skill')===-1) skillBlock();
  if(order.indexOf('summary')===-1) sumBlock();
  const customs=(settings.customModules||[]).filter(m=>m&&(m.title||m.content));
  customs.forEach(m=>{ sect(m.title||'自定义'); if(m.content) paras.push([m.content,18,false]); });

  const xml = docxXml(paras);
  const blob = zipFromXml(xml);
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url; a.download=exportFileName('docx'); a.click();
  URL.revokeObjectURL(url);
  toast('已导出 Word（.docx）');
  }catch(err){
    console.error('[ResumeCraft] Word 导出失败：', err);
    toast('导出失败：'+(err&&err.message?err.message:'未知错误')+'，请重试或改用「打印 → 存为 PDF」');
  }
}

function escText(s){ return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function docxXml(paras){
  const body=[];
  paras.forEach(p=>{
    if(p && p.type==='sect'){ body.push(`<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>${escText(p.title)}</w:t></w:r></w:p>`); return; }
    const sz = Array.isArray(p)?p[1]:20;
    const bold = Array.isArray(p)?(p[2]===true):false;
    const txt = Array.isArray(p)?p[0]:p;
    const b = bold?'<w:b/>':'';
    body.push(`<w:p><w:pPr><w:spacing w:after="120"/></w:pPr><w:r><w:rPr><w:sz w:val="${sz*2}"/>${b}</w:rPr><w:t xml:space="preserve">${escText(txt)}</w:t></w:r></w:p>`);
  });
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body.join('')}
<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>`;
}

/* 最小 ZIP 打包器（仅存储，无压缩，兼容打开） */
function crc32(buf){
  let c, table=[];
  for(let n=0;n<256;n++){ c=n; for(let k=0;k<8;k++) c = c&1 ? (0xEDB88320 ^ (c>>>1)) : (c>>>1); table[n]=c>>>0; }
  let crc=0xFFFFFFFF; for(let i=0;i<buf.length;i++) crc=(crc>>>8)^table[(crc^buf[i])&0xFF];
  return (crc^0xFFFFFFFF)>>>0;
}
function strToU8(str){ const e=new TextEncoder(); return e.encode(str); }
function zipBlob(files){
  // files: [{name, data:Uint8Array}]
  const enc=new TextEncoder();
  const local=[], central=[]; let offset=0;
  files.forEach(f=>{
    const name=enc.encode(f.name);
    const crc=crc32(f.data);
    const lh=[]; let lb=0;
    lh.push(...[0x50,0x4b,0x03,0x04]); // sig
    lh.push(...toU16(20),...toU16(0),...toU16(0),...toU16(0),...toU16(0));
    lh.push(...toU32(crc),...toU32(f.data.length),...toU32(f.data.length),...toU16(name.length),...toU16(0));
    const lhArr=new Uint8Array(lh.length+name.length+f.data.length);
    lhArr.set(lh,0); lhArr.set(name,lh.length); lhArr.set(f.data,lh.length+name.length);
    if(local.length===0) lb=0;
    local.push(lhArr);
    const ch=[];
    ch.push(...[0x50,0x4b,0x01,0x02]);
    ch.push(...toU16(20),...toU16(20),...toU16(0),...toU16(0),...toU16(0),...toU16(0));
    ch.push(...toU32(crc),...toU32(f.data.length),...toU32(f.data.length));
    ch.push(...toU16(name.length),...toU16(0),...toU16(0),...toU16(0),...toU16(0));
    ch.push(...toU32(0),...toU32(offset));
    const chArr=new Uint8Array(ch.length+name.length);
    chArr.set(ch,0); chArr.set(name,ch.length);
    central.push(chArr);
    offset += lhArr.length;
  });
  const cdEnd=[]; const cdTotal=central.reduce((a,c)=>a+c.length,0);
  const cdStart=offset;
  cdEnd.push(...[0x50,0x4b,0x05,0x06],...toU16(0),...toU16(0),...toU16(files.length),...toU16(files.length),...toU32(cdTotal),...toU32(cdStart),...toU16(0));
  const parts=[...local,...central,new Uint8Array(cdEnd)];
  const total=parts.reduce((a,p)=>a+ (p.length||0),0);
  const out=new Uint8Array(total); let o=0;
  parts.forEach(p=>{ out.set(p,o); o+= (p.length||0); });
  return out;
}
function toU16(n){ return [n&255,(n>>8)&255]; }
function toU32(n){ return [n&255,(n>>8)&255,(n>>16)&255,(n>>24)&255]; }
function zipFromXml(docXml){
  const bytes=strToU8(docXml);
  const files=[
    {name:'[Content_Types].xml', data:strToU8(contentTypes())},
    {name:'_rels/.rels', data:strToU8(rels())},
    {name:'word/document.xml', data:bytes}
  ];
  const zip=zipBlob(files);
  return new Blob([zip], {type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
function contentTypes(){ return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`; }
function rels(){ return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`; }

/* ===== src/js/08-jd.js ===== */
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

/* ===== src/js/09-workbench.js ===== */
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

/* ===== src/js/10-utils-boot.js ===== */
/* ---------------- 工具 ---------------- */
function esc(s){ return (s==null?'':String(s)).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function toast(msg){ const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2200); }
function toggleSidebar(){ document.body.classList.toggle('side-open'); }
function closeSidebar(){ document.body.classList.remove('side-open'); }
function getMoreBtn(){ return document.querySelector('#moreWrap button'); }
function getMoreMenu(){ return document.querySelector('#moreWrap .more-menu') || document.querySelector('#moreMenuPortal > .more-menu') || document.querySelector('body > .more-menu.open'); }
function positionMoreMenu(){
  const menu=getMoreMenu(); const btn=getMoreBtn();
  if(!menu||!btn) return;
  menu.style.maxWidth=Math.min(280, Math.max(160, window.innerWidth-24))+'px';
  const r=btn.getBoundingClientRect();
  const rect=menu.getBoundingClientRect();
  const mw=Math.max(160, rect.width||180);
  const mh=Math.max(120, rect.height||240);
  const vw=window.innerWidth, vh=window.innerHeight;
  let left=r.right-mw;
  if(left+mw>vw-8) left=vw-mw-8;
  if(left<8) left=8;
  let top=r.bottom+6;
  if(top+mh>vh-8) top=Math.max(8, r.top-mh-6);
  if(top<8) top=8;
  menu.style.left=Math.round(left)+'px';
  menu.style.right='auto';
  menu.style.top=Math.round(top)+'px';
}
function mountMoreMenu(){
  // portal 到 body：避开顶栏 backdrop-filter 对 fixed 的包含块影响
  let menu=getMoreMenu(); const w=document.getElementById('moreWrap');
  if(!menu && w) menu=w.querySelector('.more-menu');
  if(!menu) return null;
  if(menu.parentElement!==document.body){
    document.body.appendChild(menu);
  }
  return menu;
}
function unmountMoreMenu(){
  const menu=getMoreMenu(); const w=document.getElementById('moreWrap');
  if(menu && w && menu.parentElement===document.body){
    w.appendChild(menu);
  }
  if(menu){
    menu.classList.remove('open');
    menu.style.display='';
    menu.style.left=menu.style.top=menu.style.right='';
  }
  if(w) w.classList.remove('open');
  const btn=document.getElementById('moreBtn');
  if(btn) btn.setAttribute('aria-expanded','false');
}
function toggleMore(ev){
  if(ev){ ev.preventDefault(); ev.stopPropagation(); }
  const w=document.getElementById('moreWrap');
  const existing=getMoreMenu()||(w&&w.querySelector('.more-menu'));
  if(!existing){ return; }
  document.querySelectorAll('.modal-bg.show').forEach(m=>m.classList.remove('show'));
  const isOpen = existing.classList.contains('open') && existing.parentElement===document.body;
  if(isOpen){
    unmountMoreMenu();
    return;
  }
  const menu=mountMoreMenu();
  if(!menu) return;
  if(w) w.classList.add('open');
  menu.classList.add('open');
  menu.style.display='flex';
  menu.style.position='fixed';
  menu.style.zIndex='200';
  positionMoreMenu();
  requestAnimationFrame(positionMoreMenu);
  const btn=document.getElementById('moreBtn');
  if(btn) btn.setAttribute('aria-expanded','true');
}
function closeMore(){
  unmountMoreMenu();
}

/* 提示“保存”自动触发 */
setInterval(()=>{ if(_dirty){ saveState(); setSaveHint('已自动保存'); } }, 30000);

/* ---------------- 启动 ---------------- */
loadState();
showLoadWarnings();
applyAppearance();
renderApp();
bindTopIcons();
// 清理可能残留的弹层，避免遮挡顶栏
document.querySelectorAll('.modal-bg.show').forEach(m=>m.classList.remove('show'));
document.body.classList.remove('side-open');
function syncEditorScroll(){
  const ed=document.querySelector('.editor');
  if(!ed) return;
  ed.classList.toggle('is-scrolled', ed.scrollTop>4);
}
(function bindEditorScroll(){
  const ed=document.querySelector('.editor');
  if(!ed) return;
  ed.addEventListener('scroll', syncEditorScroll, {passive:true});
  // 兜底：wheel/touch 后同步
  ed.addEventListener('wheel', ()=>requestAnimationFrame(syncEditorScroll), {passive:true});
  syncEditorScroll();
})();

function bindTopIcons(){
  const map=[
    ['保存','save'],['PDF','file'],['Word','download'],
    ['润色','spark'],['JD 匹配','target'],['工作台','layers'],
    ['导入','download'],['示例','grid'],['自动优化','spark'],['STAR','check'],
    ['智能工作台','layers'],['导出中心','download'],['Markdown','file'],['投递助手','send'],
    ['备份','save'],['恢复','file'],['模块','layers'],['重置','target'],['快捷键','pen']
  ];
  document.querySelectorAll('#topbar .top-btn, #moreWrap .more-menu .top-btn, .more-menu .top-btn').forEach(btn=>{
    const label=btn.textContent.replace(/\s+/g,'').trim();
    const hit=map.find(([name])=>label.includes(name.replace(/\s+/g,'')));
    if(!hit) return;
    let slot=btn.querySelector('.btn-ic');
    if(!slot){
      slot=document.createElement('span');
      slot.className='btn-ic';
      btn.insertBefore(slot, btn.firstChild);
    }
    slot.innerHTML=rcIcon(hit[1],14);
  });
  // Fallback: if slots empty, fill by order
  const slots=document.querySelectorAll('#topbar .btn-ic[data-icon], #topbar .btn-ic:empty');
  if(slots.length && !slots[0].innerHTML){
    const seq=['layers','spark','target','save','file','download'];
    let i=0;
    document.querySelectorAll('#topbar .btn-ic').forEach(s=>{
      if(!s.innerHTML && seq[i]) s.innerHTML=rcIcon(seq[i++],14);
    });
  }
}

/* 顶栏姓名与表单双向同步 */
(function bindTopName(){
  const el=document.getElementById('basicName');
  if(!el) return;
  el.addEventListener('input', function(){ setBasic('name', this.value); });
})();
/* 点击空白关闭更多菜单 / Esc 关闭弹窗 */
document.addEventListener('click', function(e){
  const menu=getMoreMenu();
  const wrap=document.getElementById('moreWrap');
  const btn=getMoreBtn();
  const inMenu=menu && menu.contains(e.target);
  const inBtn=btn && btn.contains(e.target);
  if((wrap&&wrap.classList.contains('open')||(menu&&menu.classList.contains('open'))) && !inMenu && !inBtn){
    closeMore();
  }
  const side=document.querySelector('.sidebar');
  if(document.body.classList.contains('side-open') && side && !side.contains(e.target) && e.target.id!=='sideToggle'){
    closeSidebar();
  }
});
window.addEventListener('resize', function(){
  const w=document.getElementById('moreWrap');
  if(w && w.classList.contains('open')) positionMoreMenu();
});
/* ---------------- 弹窗无障碍（WCAG 2.1.2 / 2.4.3） ----------------
 * 5 个 modal 共用：打开时把焦点移进去（优先第一个可聚焦控件，否则标题），
 * 关闭时还原到触发元素；Tab / Shift+Tab 在弹窗内循环，不外泄到背景。
 * MutationObserver 监听 .show 类的增删来驱动，不用改 5 处打开/关闭函数。 */
function getFocusables(root){
  return [].slice.call(root.querySelectorAll(
    'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
  )).filter(function(el){ return el.offsetParent !== null || el.getClientRects().length; });
}
function trapTabIn(dialog, e){
  var f = getFocusables(dialog);
  if(!f.length){ e.preventDefault(); return; }
  var first = f[0], last = f[f.length-1];
  var active = document.activeElement;
  if(e.shiftKey){
    if(active === first || !dialog.contains(active)){ e.preventDefault(); last.focus(); }
  } else {
    if(active === last || !dialog.contains(active)){ e.preventDefault(); first.focus(); }
  }
}
function initDialogA11y(){
  var modals = [].slice.call(document.querySelectorAll('.modal-bg[role="dialog"]'));
  modals.forEach(function(m){
    var lastTrigger = null;
    new MutationObserver(function(){
      var open = m.classList.contains('show');
      if(open){
        lastTrigger = document.activeElement;
        // 等样式生效后再取可见元素
        setTimeout(function(){
          var f = getFocusables(m);
          if(f.length) f[0].focus();
          else {
            var h = m.querySelector('[id$="ModalTitle"]') || m.querySelector('h1,h2,h3');
            if(h){ h.setAttribute('tabindex','-1'); h.focus(); }
          }
        }, 30);
      } else if(lastTrigger && document.contains(lastTrigger)){
        try{ lastTrigger.focus(); }catch(e){ console.warn("[ResumeCraft] ", e); }
        lastTrigger = null;
      }
    }).observe(m, { attributes:true, attributeFilter:['class'] });
  });
  document.addEventListener('keydown', function(e){
    if(e.key !== 'Tab') return;
    var open = document.querySelector('.modal-bg.show[role="dialog"]');
    if(open) trapTabIn(open, e);
  });
}
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', initDialogA11y);
} else { initDialogA11y(); }

document.addEventListener('keydown', function(e){
  if(e.key !== 'Escape') return;
  /* Escape 关闭当前打开的任意弹窗（此前只覆盖 import / workbench / more 三个） */
  var open = document.querySelector('.modal-bg.show[role="dialog"]');
  if(open){
    var id = open.id;
    if(id==='importModal') closeImport();
    else if(id==='workbenchModal') closeWorkbench();
    else if(id==='optReportModal') closeOptReport();
    else if(id==='applyModal') closeApplyHelper();
    else if(id==='exampleModal') closeExamplePicker();
    else open.classList.remove('show');
    return;
  }
  closeMore();
  closeSidebar();
});

/* i18n：语言切换后重渲染数据驱动的列表（岗位/阶段/版本/顶栏/工作台） */
function rcRerenderOnLang(){
  try{ renderRoles(); }catch(e){ console.warn("[ResumeCraft] ", e); }
  try{ renderStage(); }catch(e){ console.warn("[ResumeCraft] ", e); }
  try{ renderVersions(); }catch(e){ console.warn("[ResumeCraft] ", e); }
  try{ updateTop(); }catch(e){ console.warn("[ResumeCraft] ", e); }
  try{ renderWorkbench(); }catch(e){ console.warn("[ResumeCraft] ", e); }
  try{ renderEditor(); }catch(e){ console.warn("[ResumeCraft] ", e); }
  try{ if(window.RC_I18N) RC_I18N.refresh(); }catch(e){ console.warn("[ResumeCraft] ", e); }
}
if(window.RC_I18N){ window.RC_I18N.onLangChange = rcRerenderOnLang; }
document.addEventListener('rc:langchange', rcRerenderOnLang);

/* ===== src/js/11-jsonresume.js ===== */
/* ---------------- JSON Resume 标准互通（借鉴 jsonresume.org schema，纯前端零依赖） ----------------
 * 双向转换：内部简历结构 <-> JSON Resume 标准格式。
 * 导出：exportJSONResume() 生成符合 jsonresume.org schema 的 .json 供外部工具使用。
 * 导入：检测 .json 是否为 JSON Resume（顶层含 basics/work/education/skills/projects 之一），转成本地结构。
 * 字段映射：
 *   basic       <-> basics
 *   experiences <-> work
 *   education   <-> education
 *   skills.tech <-> skills（关键词拼接）
 *   projects    <-> projects
 */

/* 内部结构 -> JSON Resume */
function toJSONResume(v){
  v = v || getActiveVer() || emptyResume();
  const b = v.basic || {};
  const profiles = [];
  if(b.github) profiles.push({ network:'GitHub', url:b.github });
  if(b.blog) profiles.push({ network:'Blog', url:b.blog });
  if(b.portfolio) profiles.push({ network:'Portfolio', url:b.portfolio });
  const jr = {
    basics: {
      name: b.name || '',
      email: b.email || '',
      phone: b.phone || '',
      location: { city: b.city || '' },
      profiles
    },
    work: (v.experiences||[]).filter(e=>e&&(e.org||e.role||e.desc)).map(e=>({
      company: e.org||'',
      position: e.role||'',
      startDate: e.start||'',
      endDate: e.end||'',
      highlights: e.desc ? String(e.desc).split(/\n+/).filter(Boolean) : []
    })),
    education: (v.education||[]).filter(e=>e&&(e.school||e.major)).map(e=>({
      institution: e.school||'',
      area: e.major||'',
      studyType: e.degree||'',
      startDate: e.start||'',
      endDate: e.end||'',
      score: e.rank||e.gpa||'',
      courses: e.courses ? String(e.courses).split(/[、,，;；\n]+/).filter(Boolean) : []
    })),
    skills: [],
    projects: (v.projects||[]).filter(p=>p&&(p.name||p.actions)).map(p=>({
      name: p.name||'',
      role: p.role||'',
      description: [p.goal,p.actions,p.results].filter(Boolean).join('\n'),
      keywords: p.tech ? String(p.tech).split(/[、,，;；\s]+/).filter(Boolean) : [],
      startDate: p.start||'',
      endDate: p.end||''
    })),
    summary: v.summary || ''
  };
  // 技能：把 tech/certs/office 拆成具名技能条目
  const addSkills=(txt,name)=>{
    if(!txt) return;
    String(txt).split(/[、,，;；\n]+/).map(s=>s.trim()).filter(Boolean).forEach(k=>{
      jr.skills.push({ name: name||k, keywords: name?[k]:[] });
    });
  };
  addSkills(v.skills&&v.skills.tech,'技术');
  addSkills(v.skills&&v.skills.certs,'证书');
  addSkills(v.skills&&v.skills.office,'办公');
  return jr;
}

/* JSON Resume -> 内部结构（返回覆盖到当前版本 v 上的对象） */
function fromJSONResume(jr, v){
  if(!jr || typeof jr!=='object') return v;
  v = v || emptyResume();
  const bs = jr.basics || {};
  const loc = bs.location || {};
  const profs = Array.isArray(bs.profiles)?bs.profiles:[];
  const findProf=(re)=>{ const p=profs.find(p=>re.test((p&&p.network)||'')||(p&&re.test(p.url||''))); return p?p.url:''; };
  Object.assign(v.basic, {
    name: bs.name || v.basic.name || '',
    email: bs.email || v.basic.email || '',
    phone: bs.phone || v.basic.phone || '',
    city: loc.city || loc.region || v.basic.city || '',
    github: v.basic.github || findProf(/github/i),
    blog: v.basic.blog || findProf(/blog/i),
    portfolio: v.basic.portfolio || findProf(/portfolio|website|homepage/i)
  });
  if(Array.isArray(jr.work) && jr.work.length){
    v.experiences = jr.work.map(w=>({
      org: w.company||'', role: w.position||'', start: w.startDate||'', end: w.endDate||'',
      desc: Array.isArray(w.highlights)? w.highlights.join('\n') : (w.summary||w.description||'')
    }));
  }
  if(Array.isArray(jr.education) && jr.education.length){
    v.education = jr.education.map(e=>({
      school: e.institution||'', major: e.area||'', degree: e.studyType||'',
      start: e.startDate||'', end: e.endDate||'', rank: e.score||'', gpa:'',
      courses: Array.isArray(e.courses)? e.courses.join('、'):'', honors:''
    }));
    if(v.education[0] && v.education[0].school){ v.basic.school=v.education[0].school; v.basic.major=v.basic.major||v.education[0].major; }
  }
  if(Array.isArray(jr.skills) && jr.skills.length){
    const tech=[],certs=[],office=[];
    jr.skills.forEach(s=>{
      const kws = (Array.isArray(s.keywords)&&s.keywords.length)? s.keywords.join('、') : (s.name||'');
      const nm=(s.name||'');
      if(/证书|cert/i.test(nm)) certs.push(kws);
      else if(/办公|office/i.test(nm)) office.push(kws);
      else tech.push(kws);
    });
    v.skills = v.skills || { tech:'', certs:'', office:'' };
    if(tech.length) v.skills.tech = tech.join('、');
    if(certs.length) v.skills.certs = certs.join('、');
    if(office.length) v.skills.office = office.join('、');
  }
  if(Array.isArray(jr.projects) && jr.projects.length){
    v.projects = jr.projects.map(p=>({
      name: p.name||'', role: p.role||'', tech: Array.isArray(p.keywords)?p.keywords.join('、'):(p.keywords||''),
      start: p.startDate||'', end: p.endDate||'',
      goal:'', actions:(p.description||''), results:''
    }));
  }
  if(jr.summary) v.summary = jr.summary;
  return v;
}

/* 是否为 JSON Resume 结构（顶层特征字段） */
function isJSONResume(obj){
  return !!(obj && typeof obj==='object' && !Array.isArray(obj) &&
    (obj.basics || obj.work || obj.education || obj.projects ||
     (obj.skills && !obj.versions && !obj.basic)));
}

/* 导入：把 JSON Resume 对象转成本地结构，覆盖当前版本并刷新 */
function importJSONResume(jr){
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  fromJSONResume(jr, v);
  closeImport(); const ta=document.getElementById('importText'); if(ta) ta.value='';
  saveState(); renderApp(); toast('已导入 JSON Resume，请核对各栏目');
}

/* 导出为 .json 下载 */
function exportJSONResume(){
  const ver=getActiveVer();
  const jr = toJSONResume(ver);
  const blob = new Blob([JSON.stringify(jr,null,2)], { type:'application/json' });
  const name = ((ver&&ver.basic&&ver.basic.name)||'resume') + '.json';
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href=url; a.download=name; document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); },0);
  toast('已导出 JSON Resume：'+name);
}

/* ===== src/js/12-diffpolish.js ===== */
/* ---------------- 差异式润色（借鉴知遇 Polaris，逐条采纳不覆盖） ----------------
 * 与「一键自动优化」的全量覆盖不同：本模块只生成建议（复用 improveSentence 离线引擎），
 * 以 diff 形式逐条展示「原文 → 建议」，由用户逐条采纳或跳过，绝不直接覆盖原文。
 * 采纳后写回对应字段，跳过则保持原文。可全部采纳 / 全部跳过。
 */

let __diffSuggestions=[];   // [{arrKey,i,field,label,original,suggested,tags,accepted}]
let __diffApplied=0;

/* 扫描全部可优化字段，生成建议（不改原文） */
function buildDiffSuggestions(){
  const v=getActiveVer(); if(!v) return [];
  const stage=getStage(v);
  const out=[];
  const scan=(arrKey,field,label,nameFn)=>{
    (v[arrKey]||[]).forEach((item,i)=>{
      const orig=(item[field]||'');
      if(!orig || !orig.trim()) return;
      const r=improveSentence(orig);
      if(r.changed && r.text!==orig){
        out.push({arrKey,i,field,label:label+' · '+(nameFn(item,i)),original:orig,suggested:r.text,tags:r.tags,accepted:true});
      }
    });
  };
  scan('experiences','desc', stage==='social'?'工作经历':'实践经历', it=>it.org||it.role||'条目');
  scan('projects','actions','项目 · 动作', it=>it.name||'项目');
  scan('projects','results','项目 · 成果', it=>it.name||'项目');
  return out;
}

/* 打开差异审阅弹窗 */
function openDiffPolish(){
  const v=getActiveVer(); if(!v){ toast('暂无简历数据'); return; }
  __diffSuggestions=buildDiffSuggestions();
  __diffApplied=0;
  renderDiffList();
  document.getElementById('diffPolishModal').classList.add('show');
}
function closeDiffPolish(){ document.getElementById('diffPolishModal').classList.remove('show'); }

/* 渲染建议列表（每条：标签 / tags / 原文 / 建议 / 采纳·跳过） */
function renderDiffList(){
  const body=document.getElementById('diffPolishBody');
  if(!body) return;
  if(!__diffSuggestions.length){
    body.innerHTML='<p style="font-size:13px;color:var(--muted)">当前简历已较精炼，没有可优化建议 👍<br>可查看右侧「简历体检」的优先建议继续打磨。</p>';
    return;
  }
  const items=__diffSuggestions.map((s,idx)=>`
    <div class="diff-item ${s.accepted?'acc':'skip'}" id="diff_${idx}">
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">
        <b style="font-size:12.5px">${esc(s.label)}</b>
        ${s.tags.map(t=>`<span class="diff-tag">${esc(t)}</span>`).join('')}
        <span style="flex:1"></span>
        <button class="row-btn diff-btn acc ${s.accepted?'on':''}" onclick="toggleDiff(${idx},true)">采纳</button>
        <button class="row-btn diff-btn skip ${!s.accepted?'on':''}" onclick="toggleDiff(${idx},false)">跳过</button>
      </div>
      <div class="diff-orig"><span class="diff-lbl">原文</span>${esc(s.original)}</div>
      <div class="diff-sugg"><span class="diff-lbl">建议</span>${esc(s.suggested)}</div>
    </div>`).join('');
  const accCount=__diffSuggestions.filter(s=>s.accepted).length;
  body.innerHTML=`
    <p style="font-size:13px;margin:0 0 8px">共 <b style="color:var(--accent)">${__diffSuggestions.length}</b> 条建议，已选 <b id="diffAccCount">${accCount}</b> 条。
      改动基于原文事实、不新增经历；量化占位（X）需替换为真实数字。</p>
    <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap">
      <button class="row-btn" onclick="setAllDiff(true)">全部采纳</button>
      <button class="row-btn" onclick="setAllDiff(false)">全部跳过</button>
      <span style="flex:1"></span>
      <button class="top-btn accent" onclick="applyAcceptedDiff()">应用已选（${accCount}）</button>
    </div>
    ${items}`;
}

/* 单条采纳/跳过切换 */
function toggleDiff(idx,acc){
  const s=__diffSuggestions[idx]; if(!s) return;
  s.accepted=!!acc;
  renderDiffList();
}
/* 全部采纳/跳过 */
function setAllDiff(acc){ __diffSuggestions.forEach(s=>s.accepted=!!acc); renderDiffList(); }

/* 应用已采纳的建议（写回字段） */
function applyAcceptedDiff(){
  const v=getActiveVer(); if(!v) return;
  let applied=0;
  __diffSuggestions.forEach(s=>{
    if(!s.accepted) return;
    const item=v[s.arrKey] && v[s.arrKey][s.i];
    if(item){ item[s.field]=s.suggested; applied++; }
  });
  saveState(); renderAll();
  __diffApplied=applied;
  closeDiffPolish();
  toast(applied? '已采纳 '+applied+' 条润色建议 ✓' : '未选中任何建议');
}
