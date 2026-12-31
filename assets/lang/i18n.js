/* Monster Girls Mayhem: languages.
   The game is written in English. Each other language is a table in assets/lang/<code>.js that
   maps English text to that language:  MGM_LANG.es = { 'BACK': 'VOLVER', ... }.
   In a table's English side, numbers are written # and the girls' names are written @, so
   "Win 3 matches as Ember" is found under 'Win # matches as @'. The translated side puts the #
   and @ back where they belong, in the same order; #2 or @2 picks the second one instead.
   Text that has no entry stays in English, so a missing line never breaks a screen.

   The page is translated as it is drawn: a watcher looks up every piece of text the game puts on
   screen, and its aria-label, alt, title and placeholder, the moment it appears or changes.
   Code that draws text itself (the story box, which types one letter at a time, and the board
   canvas) calls T('English text') instead. Anything inside [data-noi18n] is left alone.

   The chosen language is saved as mgm_lang. With nothing saved, the game follows the device's
   language when it has a table for it. */
(function () {
  'use strict';
  var LANGS = [
    ['en', 'English'], ['es', 'Español'], ['pt', 'Português (Brasil)'], ['fr', 'Français'],
    ['de', 'Deutsch'], ['ru', 'Русский'], ['ja', '日本語'], ['zh', '简体中文']
  ];
  var NAMES = ['Ember', 'Volt', 'Luna', 'Ivy', 'Aqua', 'Shade', 'Frost'];
  var NAME_RE = new RegExp('\\b(?:' + NAMES.join('|') + '|' + NAMES.join('|').toUpperCase() + ')\\b', 'g');
  var NUM_RE = /\d+(?:[.,:]\d+)*/g;
  var ATTRS = ['aria-label', 'alt', 'title', 'placeholder'];
  var BASE = (document.currentScript && document.currentScript.src || 'assets/lang/i18n.js').replace(/[^\/]*$/, '');
  var D = window.MGM_LANG = window.MGM_LANG || {};

  function known(c) { return LANGS.some(function (l) { return l[0] === c; }) || (c === 'xx' && window.__i18nMiss); }
  function fromDevice() {
    var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
    for (var i = 0; i < list.length; i++) {
      var t = String(list[i] || '').toLowerCase();
      if (/^zh/.test(t)) { if (/^zh(-hans|-cn|-sg|$)/.test(t)) return 'zh'; continue; }   // Traditional Chinese: no table yet
      var c = t.split('-')[0];
      if (c === 'en') return 'en';
      if (known(c)) return c;
    }
    return 'en';
  }
  var saved = '';
  try { saved = localStorage.getItem('mgm_lang') || ''; } catch (e) {}
  var lang = known(saved) ? saved : fromDevice();

  var cache = new Map();
  function fill(v, nums, names) {
    var ni = 0, gi = 0;
    return v.replace(/#(\d)?|@(\d)?/g, function (t, a, b) {
      if (t.charAt(0) === '#') { var x = a ? nums[a - 1] : nums[ni++]; return x == null ? '' : x; }
      var y = b ? names[b - 1] : names[gi++]; return y == null ? '' : y;
    });
  }
  /* T(text): the text in the current language, or the text itself when there is no entry */
  function T(s) {
    if (lang === 'en' || s == null) return s;
    s = String(s);
    var c = cache.get(s);
    if (c !== undefined) return c;
    var out = s, d = D[lang];
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), core = m[2];
    if (d && core && /[A-Za-z]/.test(core)) {
      var v = d[core];
      if (v === undefined) {
        var nums = [], names = [];
        var key = core.replace(NUM_RE, function (x) { nums.push(x); return '#'; })
          .replace(NAME_RE, function (x) { names.push(x); return '@'; });
        v = d[key];
        if (v !== undefined) v = fill(v, nums, names);
        else if (window.__i18nMiss) window.__i18nMiss.add(key);
      }
      if (v !== undefined) out = m[1] + v + m[3];
    }
    if (cache.size > 4000) cache.clear();
    cache.set(s, out);
    return out;
  }

  /* T.f('Her %s: %s', a, b): a sentence with pieces put in. The English uses %s for each piece;
     a translation may write %1, %2 to put them in another order. */
  T.f = function (tpl) {
    var v = T(tpl), args = arguments, k = 1;
    return v.replace(/%(\d)|%s/g, function (t, n) { var x = n ? args[+n] : args[k++]; return x == null ? '' : x; });
  };

  /* -- the page -- */
  var done = new WeakMap();   // text node -> [English, shown]
  function skip(el) { return !el || (el.closest && el.closest('script,style,[data-noi18n]')); }
  function doText(n) {
    var p = n.parentNode;
    if (!p || p.nodeType !== 1 || skip(p)) return;
    var cur = n.data, rec = done.get(n);
    var en = rec && rec[1] === cur ? rec[0] : cur;
    if (!rec && !/[A-Za-z]/.test(en)) return;
    var out = T(en);
    if (out !== en || rec) done.set(n, [en, out]);
    if (out !== cur) n.data = out;
  }
  function doAttr(el, a) {
    var cur = el.getAttribute(a);
    var map = el.__i18a || (el.__i18a = {}), rec = map[a];
    if (cur == null) { delete map[a]; return; }
    var en = rec && rec[1] === cur ? rec[0] : cur;
    if (!rec && !/[A-Za-z]/.test(en)) return;
    var out = T(en);
    map[a] = [en, out];
    if (out !== cur) el.setAttribute(a, out);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1 && skip(root)) return;
    var w = document.createTreeWalker(root, 5, null), n = root.nodeType === 1 ? root : w.nextNode();
    for (; n; n = w.nextNode()) {
      if (n.nodeType === 3) { doText(n); continue; }
      if (n.closest('script,style,[data-noi18n]')) continue;
      for (var i = 0; i < ATTRS.length; i++) if (n.hasAttribute(ATTRS[i])) doAttr(n, ATTRS[i]);
    }
  }
  var mo = new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (r.type === 'characterData') doText(r.target);
      else if (r.type === 'attributes') { if (!skip(r.target)) doAttr(r.target, r.attributeName); }
      else for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
    }
  });
  mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });

  /* -- switching -- */
  function mark() {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang === 'pt' ? 'pt-BR' : lang;
    document.documentElement.setAttribute('data-lang', lang);
  }
  function load(c, cb) {
    if (c === 'en' || D[c]) { cb(); return; }
    var s = document.createElement('script');
    s.src = BASE + c + '.js';
    s.onload = s.onerror = function () { cb(); };
    document.head.appendChild(s);
  }
  function setLang(c, cb) {
    if (!known(c)) c = 'en';
    try { localStorage.setItem('mgm_lang', c); } catch (e) {}
    load(c, function () {
      lang = c;
      cache.clear();
      mark();
      if (document.body) walk(document.body);
      try { window.dispatchEvent(new Event('mgm-lang')); } catch (e) {}
      if (cb) cb();
    });
  }
  /* dates are written the way the language writes them */
  var LOCALE = { en: 'en-US', pt: 'pt-BR', zh: 'zh-CN' };
  function locale() { return LOCALE[lang] || (lang === 'xx' ? 'en-US' : lang); }

  window.T = T;
  window.MGM_I18N = {
    langs: LANGS, get lang() { return lang; }, setLang: setLang, locale: locale, walk: walk,
    saved: function () { try { return localStorage.getItem('mgm_lang') || ''; } catch (e) { return ''; } }
  };
  mark();
  /* the saved or device language's table loads before the page is drawn */
  if (lang !== 'en' && !D[lang]) document.write('<script src="' + BASE + lang + '.js"><\/script>');
})();
