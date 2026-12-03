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
