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
