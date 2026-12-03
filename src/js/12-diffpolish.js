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
