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
