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

