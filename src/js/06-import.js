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

