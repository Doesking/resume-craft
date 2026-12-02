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

