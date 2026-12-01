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

  /* ---- 动态文案兜底映射 ---- */
  var dynExact = new Map();
  var dynSubstr = [];
  function addDyn(zh, en) {
    if (!zh || !en || zh === en) return;
    dynExact.set(zh, en);
    if (zh.length >= 3) dynSubstr.push([zh, en]);
  }
  Object.keys(DYN).forEach(function (k) { addDyn(k, DYN[k]); });
  // 点分字典的中文值也纳入动态映射：动态渲染的中文原文可被兜底翻译
  Object.keys(ZH).forEach(function (k) {
    if (EN[k] !== undefined) addDyn(ZH[k], EN[k]);
  });
  dynSubstr.sort(function (a, b) { return b[0].length - a[0].length; });

  function dynTranslate(text) {
    if (lang === 'zh-CN') return text;
    var trimmed = text.trim();
    if (!trimmed) return text;
    if (dynExact.has(trimmed)) return text.replace(trimmed, dynExact.get(trimmed));
    var out = text;
    for (var i = 0; i < dynSubstr.length; i++) {
      if (out.indexOf(dynSubstr[i][0]) >= 0) {
        out = out.split(dynSubstr[i][0]).join(dynSubstr[i][1]);
      }
    }
    return out;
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
