/* Shell language (EN / BM) - pattern 1: English source text + BM dictionary (i18n-bm.js).
   The shell is written in English. In BM mode every shell text, title, label and placeholder that matches the
   dictionary in i18n-bm.js is shown in Bahasa Melayu (exact text first, then patterns for text with numbers or names).
   The original English is remembered, so switching back to EN restores it. Module pages get { type: 'OIM_LANG' }.
   The footer stays in English. Language is kept in localStorage 'oim_lang' ('en' | 'bm'). */
(function () {
  'use strict';
  var KEY = 'as_lang';
  var DEF = (window.APP_CONFIG && window.APP_CONFIG.defaultLang) === 'bm' ? 'bm' : 'en';
  function get() { try { var v = localStorage.getItem(KEY); return v === 'bm' || v === 'en' ? v : DEF; } catch (e) { return DEF; } }
  function put(l) { try { localStorage.setItem(KEY, l); } catch (e) { /* */ } }
  var D = window.APP_BM || {}, P = window.APP_BM_RX || [];
  var ATTR = ['title', 'aria-label', 'placeholder'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, KBD: 1, CODE: 1 };
  var lang = get(), busy = false;

  function tr(t) {
    var k = t.replace(/\s+/g, ' ').trim();
    if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(D, k)) return t.replace(k, D[k]);
    for (var i = 0; i < P.length; i++) { if (P[i][0].test(k)) return t.replace(k, k.replace(P[i][0], P[i][1])); }
    return null;
  }
  function skip(el) {
    for (var e = el; e && e !== document.body; e = e.parentNode) {
      if (e.nodeType !== 1) continue;
      if (SKIP[e.nodeName] || e.id === 'frames' || e.hasAttribute('data-noi18n') || e.getAttribute('lang') === 'en') return true;
    }
    return false;
  }
  function textNode(n) {
    if (lang === 'bm') {
      if (n.__plBm != null && n.nodeValue === n.__plBm) return;
      var en = n.nodeValue, bm = tr(en);
      if (bm != null && bm !== en) { n.__plEn = en; n.__plBm = bm; n.nodeValue = bm; }
    } else if (n.__plEn != null) {
      if (n.nodeValue === n.__plBm) n.nodeValue = n.__plEn;
      n.__plEn = n.__plBm = null;
    }
  }
  function attrs(el) {
    ATTR.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var v = el.getAttribute(a), store = '__plA_' + a;
      if (lang === 'bm') {
        if (el[store] && v === el[store][1]) return;
        var bm = tr(v);
        if (bm != null && bm !== v) { el[store] = [v, bm]; el.setAttribute(a, bm); }
      } else if (el[store]) {
        if (v === el[store][1]) el.setAttribute(a, el[store][0]);
        el[store] = null;
      }
    });
  }
  function walk(root) {
    if (!root || skip(root.nodeType === 1 ? root : root.parentNode)) return;
    if (root.nodeType === 3) { textNode(root); return; }
    if (root.nodeType !== 1) return;
    attrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) return (SKIP[n.nodeName] || n.id === 'frames' || n.hasAttribute('data-noi18n') || n.getAttribute('lang') === 'en') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) textNode(n); else attrs(n); }
  }
  function apply() {
    busy = true;
    try { walk(document.body); document.title = lang === 'bm' ? (tr(document.title) || document.title) : document.title; } finally { busy = false; }
  }
  var pend = null, q = [];
  var mo = new MutationObserver(function (list) {
    if (busy) return;
    list.forEach(function (m) {
      if (m.type === 'characterData') q.push(m.target);
      else if (m.type === 'attributes') q.push(m.target);
      else m.addedNodes.forEach(function (x) { q.push(x); });
    });
    if (!pend) pend = setTimeout(function () { pend = null; var a = q; q = []; busy = true; try { a.forEach(function (x) { if (x.isConnected) walk(x); }); } finally { busy = false; } }, 0);
  });

  function paint() {
    [].forEach.call(document.querySelectorAll('[data-lang-set]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-set') === lang)); });
    document.documentElement.lang = lang === 'bm' ? 'ms' : 'en';
  }
  function set(l) {
    lang = l === 'bm' ? 'bm' : 'en'; put(lang); paint(); apply();
    var S = window.OIMShell;
    if (S && S.applyAllFrames) S.applyAllFrames();
    if (S && S.tick) try { S.tick(); } catch (e) { /* */ }
  }
  window.AppLang = { get: function () { return lang; }, set: set, t: function (s) { return lang === 'bm' ? (tr(s) || s) : s; } };
  [].forEach.call(document.querySelectorAll('[data-lang-set]'), function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-lang-set')); }); });
  paint(); apply();
  mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
})();
