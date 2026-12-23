/* Atlas Sirah - shell and every page (one page app, no iframes).
   Layout: PC / iPad = "Atlas" layout (top menu, wide pages, detail panel beside the list);
           phone (< 760 px) = Teman Umrah layout (compact top bar, bottom menu, details in a bottom sheet).
   Language: content objects are { bm, en } (BM first; EN falls back to BM). Shell texts in index.html use i18n.js.
   Saved on this device only, key 'as_data' (bookmarks, notes, read events, sunnah ticks, quiz). Export / import in Settings. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var D = window.oimDesktop || null;
  var W = window;
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* */ } }
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lang() { if (W.AppLang) return W.AppLang.get(); var v = LS.get('as_lang', ''); return v === 'en' || v === 'bm' ? v : ((W.APP_CONFIG && W.APP_CONFIG.defaultLang) || 'bm'); }
  function T(bm, en) { return lang() === 'en' ? (en == null ? bm : en) : bm; }
  function P(o) { if (o == null) return ''; if (typeof o === 'string') return o; return lang() === 'en' ? (o.en || o.bm || '') : (o.bm || o.en || ''); }
  function icon(n, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '"><use href="#i-' + n + '"/></svg>'; }
  function isPhone() { return W.matchMedia('(max-width: 759px)').matches; }
  function isWide() { return W.matchMedia('(min-width: 1100px)').matches; }

  /* ---------- data ---------- */
  var SIRAH = W.SIRAH || [], PH = W.SIRAH_PH || {}, CAT = W.SIRAH_CAT || {}, PLACES = W.PLACES || [], NABI = W.NABI || [];
  var SAHABAT = W.SAHABAT || [], SUNNAH = W.SUNNAH || [], SCAT = W.SUNNAH_CAT || [], BOOKS = W.BOOKS || [], BOOK = W.BOOK || {};
  var EV = {}; SIRAH.forEach(function (e) { EV[e.id] = e; });
  var PL = {}; PLACES.forEach(function (p) { PL[p.id] = p; });
  /* 1.3.0: places linked to the 25 prophets (from the Atlas) */
  (W.NABI_PLACES || []).forEach(function (p) { if (!p || !p.id || PL[p.id]) return; p.grp = 'np'; p.np = true; PLACES.push(p); PL[p.id] = p; });
  var NB = {}; NABI.forEach(function (n) { NB[n.id] = n; });
  var SH = {}; SAHABAT.forEach(function (s) { SH[s.id] = s; });
  var SN = {}; SUNNAH.forEach(function (s) { SN[s.id] = s; });
  var LONG = W.SIRAH_LONG || {}, LONG_EN = W.SIRAH_LONG_EN || {}, NBL = W.NABI_LONG || {}, SHB = W.SAHABAT_BIO || {};
  var STR = W.SUNNAH_TR || {}, SFIX = W.SUNNAH_FIX || {};
  /* 1.2.0: sunnah found on pp. 476-520 that the OCR'd contents page had missed */
  (W.SUNNAH_ADD || []).forEach(function (x) {
    if (!x || !x.id || SUNNAH.some(function (y) { return y.id === x.id; })) return;
    SUNNAH.push({ id: x.id, t: x.t, p: x.p, c: x.c || 'lain' });
    if (x.bm || x.en) STR[x.id] = { bm: x.bm || x.t, en: x.en || x.bm || x.t };
  });
  /* 1.2.0 data: book notes, deep studies, themes, sunnah evidence, extra timeline events */
  var BORD = { bio: 0, atlas: 1, ketika: 2, sahabat: 3, sunnah: 4, qashash: 5, wasiat: 6, kt: 7 }; /* 1.5.0: + Kisah Para Nabi (Ibnu Katsir), Wasiat Akhir; 1.9.0: + Kelengkapan Tarikh */
  var BNOTES = (W.BOOKNOTES || []).filter(function (n) { return n && n.id && n.b && n.p; }).slice().sort(function (a, b) { return (BORD[a.b] - BORD[b.b]) || (a.ch - b.ch) || ((+(a.p[0] || a.p)) - (+(b.p[0] || b.p))); });
  var BN = {}; BNOTES.forEach(function (n) { BN[n.id] = n; });
  var DEEP = W.SIRAH_DEEP || {}, TEMA = W.TEMA || [], SDET = W.SUNNAH_DETAIL || {};
  var TM = {}; TEMA.forEach(function (t) { TM[t.id] = t; });
  /* 1.5.0 */
  var NBDEEP = W.NABI_DEEP || {};
  var TLAIN = (W.TOKOH_LAIN || []).filter(function (x) { return x && x.id && x.n; }), TL = {}; TLAIN.forEach(function (x) { TL[x.id] = x; });
  /* 1.4.0: extra in-depth sections + FAQ from "Ketika Rasulullah Harus Berperang" - ADDED after the existing study, never replacing it */
  Object.keys(W.SIRAH_DEEP_ADD || {}).forEach(function (id) {
    var a = W.SIRAH_DEEP_ADD[id]; if (!a) return;
    var d = DEEP[id]; if (!d) { DEEP[id] = a; return; }
    ['bm', 'en'].forEach(function (l) {
      if (!Array.isArray(a[l])) return; d[l] = d[l] || [];
      var have = d[l].map(function (s) { return s.h; });
      a[l].forEach(function (s) { if (s && s.h && have.indexOf(s.h) < 0) d[l].push(s); });
      if (a.faq && Array.isArray(a.faq[l])) { d.faq = d.faq || {}; d.faq[l] = (d.faq[l] || []).concat(a.faq[l]); }
    });
    (a.refs || []).forEach(function (r) { d.refs = d.refs || []; if (!d.refs.some(function (x) { return x.b === r.b && x.p === r.p; })) d.refs.push(r); });
  });
  (W.SIRAH_EXTRA || []).forEach(function (x) {
    if (!x || !x.id || EV[x.id] || !PH[x.ph]) return;
    var i = -1; SIRAH.forEach(function (e, j) { if (e.id === x.after) i = j; });
    if (i < 0) return;
    while (SIRAH[i + 1] && SIRAH[i + 1].extra && SIRAH[i + 1].after === x.after) i++;
    x.extra = true; if (!CAT[x.c]) x.c = Object.keys(CAT)[0];
    if (x.long) { if (x.long.bm && !LONG[x.id]) LONG[x.id] = x.long.bm; if (x.long.en && !LONG_EN[x.id]) LONG_EN[x.id] = x.long.en; }
    SIRAH.splice(i + 1, 0, x); EV[x.id] = x;
  });
  SUNNAH.forEach(function (s) { if (SFIX[s.id]) s.t = SFIX[s.id]; });
  function sunT(s) { var t = STR[s.id]; return t ? (lang() === 'en' ? t.en : t.bm) : s.t; }
  function paras(list) { return (list || []).map(function (x) { return '<p class="body">' + esc(x) + '</p>'; }).join(''); }
  function lessons(list) { return list && list.length ? '<h3>' + esc(T('Pengajaran', 'Lessons')) + '</h3><ul class="lessons">' + list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; }
  var BATTLE_IMG = { badar: 'z-badar.jpg', uhud: 'tempat-uhud.jpg', khandaq: 'z-khandak.jpg', fathmakkah: 'z-fath.jpg', hudaibiah: 'z-hudaibiah.jpg' };
  Object.keys(W.BATTLE_IMG_ADD || {}).forEach(function (k) { if (!BATTLE_IMG[k]) BATTLE_IMG[k] = W.BATTLE_IMG_ADD[k]; });   /* 1.6.1: Khaibar, Tabuk, Daumatul Jandal */

  /* 1.9.0: Kelengkapan Tarikh (K.H. Moenawar Chalil), book no. 8 (data/kt_*.js). Everything here is ADDED next to the
     existing data: app values stay, the book's differing view shows as "Pendapat lain", extra details sit in a folded section.
     KT.events: new dated events (each "after" = the event just before it, resolved by tools/gen/kt/build.js).
     KT.lain: [{to:'ev'|'sar'|'pl'|'sh', id, bm, en, j, p}]  KT.detail: {eventId: [{h, bm, en, j, bab, p}]}
     KT.sar: sariyyah list  KT.tokohAdd / KT.placeAdd: {id: [{bm, en, j, bab, p}]} */
  var KT = W.KT || {}, KTD = KT.detail || {}, KTT = KT.tokohAdd || {}, KTPA = KT.placeAdd || {}, KTL = {}, KS = {};
  var KTS = (KT.sar || []).filter(function (x) { return x && x.id && x.t; });
  KTS.forEach(function (x) { KS[x.id] = x; });
  (KT.lain || []).forEach(function (x) { if (!x || !x.id || !x.bm) return; var k = (x.to || 'ev') + ':' + x.id; (KTL[k] = KTL[k] || []).push(x); });
  (KT.events || []).forEach(function (x) {
    if (!x || !x.id || EV[x.id] || !PH[x.ph]) return;
    var i = -1; SIRAH.forEach(function (e, j) { if (e.id === x.after) i = j; });
    if (i < 0 && x.after !== '') return;   /* after '' = first item of the timeline */
    while (SIRAH[i + 1] && SIRAH[i + 1].kt && SIRAH[i + 1].after === x.after) i++;
    x.kt = true; if (!CAT[x.c]) x.c = 'ib';
    SIRAH.splice(i + 1, 0, x); EV[x.id] = x;
  });

  /* ---------- saved data ---------- */
  var KEY = 'as_data';
  var store = (function () { try { var o = JSON.parse(LS.get(KEY, '{}')); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } })();
  ['bm', 'notes', 'read', 'sunDay', 'sunMine', 'quiz'].forEach(function (k) { if (!store[k] || typeof store[k] !== 'object') store[k] = {}; });
  function save() { LS.set(KEY, JSON.stringify(store)); }
  function localDay() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); } /* days since 1970 by the device's own date */
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); } /* local date */
  function isBm(k) { return !!store.bm[k]; }
  function toggleBm(k) { if (store.bm[k]) delete store.bm[k]; else store.bm[k] = Date.now(); save(); }

  /* ---------- toast, banner, dialog (used by pwa.js) ---------- */
  var tT = null;
  function toast(msg, kind, ms) { var t = $('toast'); t.textContent = msg; t.className = 'on ' + (kind || ''); clearTimeout(tT); tT = setTimeout(function () { t.className = ''; }, ms || 3200); }
  var bannerTag = '';
  function banner(text, label, onClick, kind, tag) {
    if (tag && LS.get('as_banner_x_' + tag) === '1') return;
    bannerTag = tag || '';
    $('bannerTxt').textContent = text; $('bannerBtn').textContent = label || ''; $('bannerBtn').hidden = !label;
    $('bannerBtn').onclick = function () { if (onClick) onClick(); };
    $('banner').className = 'banner on ' + (kind || '');
  }
  function hideBanner(tag) { if (!tag || tag === bannerTag) $('banner').className = 'banner'; }
  $('bannerX').onclick = function () { if (bannerTag) LS.set('as_banner_x_' + bannerTag, '1'); hideBanner(); };
  function ask(opt) {
    return new Promise(function (resolve) {
      $('askH').textContent = opt.title || ''; $('askSub').textContent = opt.sub || ''; $('askBody').innerHTML = opt.html || '';
      var bar = $('askBtns'); bar.innerHTML = '';
      (opt.buttons || [{ label: 'OK', value: true, pri: true }]).forEach(function (b) {
        var el = document.createElement('button'); el.className = 'btn' + (b.pri ? ' pri' : ''); el.textContent = b.label;
        el.onclick = function () { $('askModal').classList.remove('on'); resolve(b.value); }; bar.appendChild(el);
      });
      $('askModal').classList.add('on');
    });
  }

  /* ---------- menu ---------- */
  var MENU = [
    { id: '', ic: 'home', bm: 'Utama', en: 'Home' },
    { id: 'rasul', ic: 'star', bm: 'Rasulullah ﷺ', en: 'The Prophet ﷺ', short: { bm: 'Rasulullah', en: 'Prophet' } },
    { id: 'nabi', ic: 'scroll', bm: 'Para Nabi', en: 'Prophets' },
    { id: 'tokoh', ic: 'users', bm: 'Tokoh', en: 'Figures' },
    { id: 'peta', ic: 'map', bm: 'Peta', en: 'Map' },
    { id: 'relik', ic: 'relic', bm: 'Relik', en: 'Relics' },   /* 1.7.0 */
    { id: 'pustaka', ic: 'book', bm: 'Perpustakaan', en: 'Library', top: true },
    { id: 'kuiz', ic: 'quiz', bm: 'Kuiz', en: 'Quiz', top: true },
    { id: 'lagi', ic: 'more', bm: 'Lagi', en: 'More', bottom: true }
  ];
  function paintMenu() {
    var top = route.split('/')[0];
    $('tabs').innerHTML = MENU.filter(function (m) { return !m.bottom; }).map(function (m) {
      return '<a class="tab' + (m.id === top ? ' on' : '') + '" href="#' + m.id + '" aria-current="' + (m.id === top ? 'page' : 'false') + '">' + icon(m.ic) + '<span>' + esc(T(m.bm, m.en)) + '</span></a>';
    }).join('');
    var bTop = (top === 'pustaka' || top === 'kuiz' || top === 'simpanan' || top === 'kredit') ? 'lagi' : top;
    $('bnav').innerHTML = MENU.filter(function (m) { return !m.top; }).map(function (m) {
      var s = m.short ? P(m.short) : T(m.bm, m.en);
      return '<a class="bn' + (m.id === bTop ? ' on' : '') + '" href="#' + m.id + '" aria-current="' + (m.id === bTop ? 'page' : 'false') + '">' + icon(m.ic) + '<span>' + esc(s) + '</span></a>';
    }).join('');
    var cur = MENU.filter(function (m) { return m.id === top; })[0];
    $('brandSub').textContent = cur && cur.id ? T(cur.bm, cur.en) : T('Jejak para Nabi & Rasul', 'Footsteps of the Prophets');
    $('backBtn').hidden = !(isPhone() && route && MENU.every(function (m) { return m.id !== top; }));
  }

  /* ---------- shared pieces ---------- */
  function foot() { return '<footer class="foot" lang="en">' + esc((W.APP_CONFIG && W.APP_CONFIG.footer) || '© 2026 Aziz Mohamad | Faith Development Division') + '</footer>'; }
  function img(f, alt, cls) { return f ? '<img class="' + (cls || '') + '" src="foto/' + esc(f) + '" alt="' + esc(alt || '') + '" loading="lazy">' : ''; }
  function hero(f, kicker, title, sub, cls) {
    return '<section class="hero2 ' + (cls || '') + '">' + img(f, title, 'hero-img') + '<div class="hero-shade"></div><div class="hero-txt">' +
      (kicker ? '<div class="kick">' + esc(kicker) + '</div>' : '') + '<h1>' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div></section>';
  }
  function bookRef(r) {
    var b = BOOK[r.b]; if (!b) return '';
    var name = { bio: 'Biografi Muhammad', atlas: 'Atlas', ketika: 'Ketika Rasulullah Harus Berperang', sahabat: '60 Sahabat', sunnah: '354 Sunnah', kt: 'Kelengkapan Tarikh' }[r.b] || b.t;
    return name + (r.j ? ', ' + T('Jil. ', 'Vol. ') + r.j : '') + (r.bab ? ', ' + T('Bab ', 'Ch. ') + r.bab : '') + ', ' + T('hlm. ', 'p. ') + r.p;   /* 1.9.0: + volume */
  }
  function bookRefLong(r) {
    var b = BOOK[r.b]; if (!b) return '';
    return '<li><b>' + esc(b.t) + '</b> - ' + esc(b.a) + (r.j ? '<br>' + esc(T('Jilid ', 'Volume ') + r.j) : '') + (r.bab ? '<br>' + esc(T('Bab ', 'Chapter ') + r.bab + (r.t ? ': ' + P(r.t) : '')) : '') + '<br><span class="pg">' + esc(T('Halaman ', 'Pages ') + r.p) + '</span>' + (r.b === 'kt' && r.bab && BN[ktBab(r.bab)] ? ' <button class="lnk" data-bn="' + ktBab(r.bab) + '">' + esc(T('Ringkasan bab', 'Chapter summary')) + '</button>' : '') + '</li>';
  }
  /* 1.9.0: Kelengkapan Tarikh helpers */
  function ktBab(n) { return 'kt-bab-' + (n < 10 ? '0' : '') + n; }
  function ktSrc(x) { return 'Kelengkapan Tarikh, ' + T('Jil. ', 'Vol. ') + x.j + (x.bab ? ', ' + T('Bab ', 'Ch. ') + x.bab : '') + ', ' + T('hlm. ', 'p. ') + x.p; }
  function ktSrcBtn(x) { return '<small class="pg">' + esc(ktSrc(x)) + (x.bab && BN[ktBab(x.bab)] ? ' <button class="lnk" data-bn="' + ktBab(x.bab) + '">' + esc(T('Bab ' + x.bab, 'Ch. ' + x.bab)) + '</button>' : '') + '</small>'; }
  function ktLain(kind, id) {
    var l = KTL[kind + ':' + id]; if (!l || !l.length) return '';
    return l.map(function (x) { return '<div class="khbox ktl"><b>' + esc(T('Khilaf', 'Disputed')) + '</b> ' + esc(P(x)) + '</div>'; }).join('');
  }
  function ktMore(list, title) {
    if (!list || !list.length) return '';
    return '<details class="ktmore"><summary>' + icon('book') + esc(title || T('Tambahan: Kelengkapan Tarikh', 'More: Kelengkapan Tarikh')) + ' <small>' + list.length + '</small></summary>' +
      list.map(function (x) { return '<section>' + (x.h ? '<h4>' + esc(P(x.h)) + '</h4>' : '') + '<p class="body">' + esc(P(x)) + '</p>' + ktSrcBtn(x) + '</section>'; }).join('') + '</details>';
  }
  function pgOf(x) { return (x.j ? T('Jil. ', 'Vol. ') + x.j + ', ' : '') + T('hlm. ', 'pp. ') + rngTxt(x.p); }
  function chips(list, cur, attr) {
    return '<div class="chips">' + list.map(function (c) { return '<button class="chip' + (c.id === cur ? ' on' : '') + '" ' + attr + '="' + esc(c.id) + '">' + (c.dot ? '<i class="dot" style="background:' + c.dot + '"></i>' : '') + esc(c.t) + '</button>'; }).join('') + '</div>';
  }
  /* 1.2.0: dropdown instead of a long row of chips */
  function dd(list, cur, key, label) {
    return '<label class="dd"><span>' + esc(label) + '</span><select data-dd="' + esc(key) + '" aria-label="' + esc(label) + '">' + list.map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === cur ? ' selected' : '') + '>' + esc(c.t) + '</option>'; }).join('') + '</select></label>';
  }
  function bmBtn(k) { var on = isBm(k); return '<button class="btn sm' + (on ? ' pri' : '') + '" data-bm="' + esc(k) + '">' + icon('bookmark') + esc(on ? T('Disimpan', 'Saved') : T('Simpan', 'Save')) + '</button>'; }
  function noteBox(k) {
    return '<div class="note"><label for="nt-' + esc(k) + '">' + icon('note') + esc(T('Nota saya', 'My note')) + '</label><textarea id="nt-' + esc(k) + '" data-note="' + esc(k) + '" rows="3" placeholder="' + esc(T('Tulis nota anda di sini…', 'Write your note here…')) + '">' + esc(store.notes[k] || '') + '</textarea></div>';
  }

  /* ---------- Hijri date (device local) ---------- */
  var HMONTH = ['Muharram', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jamadilawal', 'Jamadilakhir', 'Rejab', 'Syaaban', 'Ramadan', 'Syawal', 'Zulkaedah', 'Zulhijjah'];
  function hijri() {
    try {
      var f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' });
      var parts = {}; f.formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
      var m = +parts.month, d = +parts.day, y = parseInt(parts.year, 10);
      if (!m || !d) return null;
      return { d: d, m: m, y: y, name: HMONTH[m - 1], text: d + ' ' + HMONTH[m - 1] + ' ' + y + 'H' };
    } catch (e) { return null; }
  }

  /* ============ PAGES ============ */
  var route = '';
  var ui = { full: LS.get('as_full', '1') === '1', ph: 'all', cat: 'all', sunCat: '', sunQ: '', tokQ: '', nabiF: 'all', map: 'nabi', sel: '', slMode: 'muh' };

  function pageHome() {
    var h = hijri();
    var last = EV[LS.get('as_last_ev', '')] || null;
    var idx = localDay(); /* 1.4.0: changes at local midnight (was UTC: 8 am in Malaysia) */
    var sun = SUNNAH.length ? SUNNAH[idx % SUNNAH.length] : null;
    var thisMonth = h ? SIRAH.filter(function (e) { return new RegExp('\\b' + h.name + '\\b', 'i').test(e.h); }) : [];
    var readN = Object.keys(store.read).length;
    var tiles = [
      { href: '#rasul', f: 'tempat-jabal-nur.jpg', t: T('Rasulullah ﷺ', 'The Prophet ﷺ'), s: T('Sirah · Perang · Peta · Sunnah', 'Seerah · Battles · Map · Sunnah') },
      { href: '#nabi', f: 'tile-nabi.jpg', mono: '25', t: T('Para Nabi', 'The Prophets'), s: T('25 Nabi dalam al-Quran', '25 Prophets in the Quran') },
      { href: '#tokoh', f: 'tempat-uhud.jpg', t: T('Tokoh Sahabat', 'Companions'), s: T(SAHABAT.length + ' Sahabat Nabi', SAHABAT.length + ' Companions') },
      { href: '#peta', f: 'z-gua-thur.jpg', t: T('Peta', 'Maps'), s: T('Lokasi, laluan & ' + PLACES.length + ' tempat', 'Places, routes & ' + PLACES.length + ' sites') },
      { href: '#pustaka', f: 'tile-pustaka.jpg', mono: String(BOOKS.length), t: T('Perpustakaan', 'Library'), s: T(BOOKS.length + ' buku sumber', BOOKS.length + ' source books') },
      { href: '#kuiz', f: 'tile-kuiz.jpg', mono: '?', t: T('Kuiz', 'Quiz'), s: T('Uji kefahaman anda', 'Test yourself') }
    ];
    return '<div class="page home2">' +
      hero('hero-2-nabawi.jpg', T('Assalamualaikum', 'Assalamualaikum') + (h ? ' · ' + h.text : ''), T('Menyusuri jejak para Nabi & Rasul', 'Following the footsteps of the Prophets'), T('Sirah Rasulullah ﷺ, kisah 25 Nabi, Sahabat dan sunnah harian - daripada ' + BOOKS.length + ' buku sumber.', 'The Prophet\'s ﷺ seerah, 25 Prophets, the Companions and daily sunnah - from ' + BOOKS.length + ' source books.')) +
      '<section class="trio">' +
        '<a class="card cont" href="' + (last ? '#rasul' : '#rasul') + '" data-ev="' + esc(last ? last.id : 'lahir') + '"><div class="kick">' + esc(T('Sambung bacaan', 'Continue reading')) + '</div>' +
          '<div class="age">' + esc(last ? last.a : 0) + '</div><b>' + esc(P((last || EV.lahir || {}).t)) + '</b>' +
          '<div class="bar2"><i style="width:' + Math.round(readN / Math.max(1, SIRAH.length) * 100) + '%"></i></div><small>' + esc(T(readN + ' daripada ' + SIRAH.length + ' peristiwa dibaca', readN + ' of ' + SIRAH.length + ' events read')) + '</small></a>' +
        (sun ? '<div class="card gold"><div class="kick">' + esc(T('Sunnah hari ini', 'Sunnah of the day')) + '</div><b class="ttl">' + esc(sunT(sun)) + '</b><small>354 Sunnah Nabi Sehari-Hari, ' + esc(T('hlm. ', 'p. ') + sun.p) + '</small>' +
          '<div class="row">' + sunBtn(sun.id) + '<a class="btn sm" href="#rasul/sunnah">' + esc(T('Senarai sunnah', 'Sunnah list')) + '</a></div></div>' : '') +
        '<div class="card"><div class="kick">' + esc(T('Bulan ini dalam sirah', 'This month in the seerah')) + '</div><b class="ttl">' + esc(h ? h.name + ' ' + h.y + 'H' : T('Tarikh Hijri', 'Hijri date')) + '</b>' +
          (thisMonth.length ? '<ul class="mini">' + thisMonth.slice(0, 4).map(function (e) { return '<li><button data-ev="' + e.id + '"><span>' + esc(e.h) + '</span>' + esc(P(e.t)) + '</button></li>'; }).join('') + '</ul>'
            : '<small>' + esc(T('Tiada peristiwa dalam garis masa yang bertarikh bulan ini.', 'No timeline event is dated in this month.')) + '</small>') + '</div>' +
      '</section>' +
      '<h2 class="sec">' + esc(T('Terokai', 'Explore')) + '</h2>' +
      '<section class="tiles">' + tiles.map(function (c) {
        return '<a class="tile" href="' + c.href + '">' + (c.f ? img(c.f, c.t) : '<div class="mono" aria-hidden="true">' + esc(c.mono) + '</div>') + '<div class="tt"><b>' + esc(c.t) + '</b><small>' + esc(c.s) + '</small></div></a>';
      }).join('') + '</section>' +
      '<h2 class="sec">' + esc(T('Garis masa besar', 'The big timeline')) + '</h2>' +
      '<section class="eras">' +
        era('#nabi', '#b08a4a', T('Para Nabi', 'The Prophets'), T('Nabi Adam a.s. hingga Nabi Isa a.s.', 'From Adam to Jesus (peace be upon them)'), NABI.filter(function (n) { return !n.rasul; }).slice(0, 6).map(function (n) { return n.n; }).join(' · ') + ' …') +
        era('#rasul', 'var(--brand)', T('Rasulullah ﷺ', 'The Prophet ﷺ'), T('571 – 632M · tab khas', '571 – 632 CE · own tab'), T(SIRAH.length + ' peristiwa · 3 fasa · peperangan · peta · sunnah', SIRAH.length + ' events · 3 phases · battles · map · sunnah'), true) +
        era('#tokoh', '#6a8fd0', T('Zaman Sahabat', 'The Companions'), T(SAHABAT.length + ' Sahabat dalam buku sumber', SAHABAT.length + ' Companions in the source book'), SAHABAT.slice(0, 4).map(function (s) { return s.n; }).join(' · ') + ' …') +
      '</section>' + foot() + '</div>';
  }
  function era(href, c, t, r, sub, main) {
    return '<a class="era' + (main ? ' main' : '') + '" href="' + href + '"><i style="background:' + c + '"></i><span class="grow"><b>' + esc(t) + '</b><small>' + esc(r) + '</small><em>' + esc(sub) + '</em></span>' + icon('chev') + '</a>';
  }
  function sunBtn(id) {
    var on = !!(store.sunDay[today()] || {})[id];
    return '<button class="btn sm' + (on ? ' pri' : '') + '" data-sun="' + esc(id) + '">' + icon('check') + esc(on ? T('Dah amal hari ini', 'Done today') : T('Tanda dah amal', 'Mark as done')) + '</button>';
  }

  /* ----- Rasulullah ----- */
  function pageRasul(sub) {
    sub = sub || 'sirah';
    var tabs = [['sirah', T('Sirah', 'Seerah')], ['salasilah', T('Salasilah', 'Lineage')], ['perang', T('Peperangan', 'Battles')], ['peta', T('Peta Perjalanan', 'Journeys')], ['sunnah', 'Sunnah'], ['tema', T('Tema', 'Themes')]];
    var body = sub === 'perang' ? rasulPerang() : sub === 'peta' ? rasulPeta2() : sub === 'sunnah' ? rasulSunnah() : sub === 'tema' ? rasulTema() : sub === 'salasilah' ? rasulSalasilah() : rasulSirah();
    return '<div class="page">' + hero('tempat-jabal-nur.jpg', T('Tab khas', 'Dedicated tab'), 'Nabi Muhammad ﷺ', T(SIRAH.length + ' peristiwa · 3 fasa · ' + (W.GHAZWAH || []).length + ' ghazwah · peta perjalanan · sunnah harian', SIRAH.length + ' events · 3 phases · ' + (W.GHAZWAH || []).length + ' campaigns · journeys · daily sunnah'), 'short') +
      '<nav class="subtabs" aria-label="' + esc(T('Bahagian', 'Sections')) + '">' + tabs.map(function (t) { return '<a href="#rasul/' + t[0] + '" class="' + (t[0] === sub ? 'on' : '') + '">' + esc(t[1]) + '</a>'; }).join('') + '</nav>' +
      body + foot() + '</div>';
  }
  function evCard(e) {
    var ph = PH[e.ph] || {}, c = CAT[e.c] || {};
    var tags = [];
    if (e.kh || KTL['ev:' + e.id]) tags.push('<span class="tag kh">' + esc(T('Khilaf', 'Disputed')) + '</span>');   /* 1.9.0: + "Pendapat lain" */
    if (e.kt) tags.push('<span class="tag new19">' + esc(T('Baharu 1.9', 'New 1.9')) + '</span>');
    if (DEEP[e.id]) tags.push('<span class="tag ok">' + esc(T('Kajian mendalam + FAQ', 'In-depth + FAQ')) + '</span>');
    if (e.extra) tags.push('<span class="tag">' + esc(T('Baharu 1.2', 'New 1.2')) + '</span>');
    if (e.z && e.z.length) tags.push('<span class="tag">' + esc(e.z.length + ' ' + T('tempat', e.z.length > 1 ? 'places' : 'place')) + '</span>');
    (e.bk || []).forEach(function (r) { tags.push('<span class="tag bk">' + esc(bookRef(r)) + '</span>'); });
    if (store.read[e.id]) tags.push('<span class="tag ok">' + esc(T('Dibaca', 'Read')) + '</span>');
    return '<div class="ev' + (ui.sel === e.id ? ' sel' : '') + '"><div class="agecol"><b>' + esc(e.a) + '</b><small>' + esc(T('UMUR', 'AGE')) + '</small><i style="background:' + (ph.c || 'var(--brand)') + '"></i></div>' +
      '<button class="evc" data-ev="' + esc(e.id) + '"><span class="meta">' + esc(e.ce + ' · ' + e.h + ' · ' + P(c.t)) + '</span><b>' + esc(e.e ? e.e + ' ' : '') + esc(P(e.t)) + '</b>' +
      (ui.full ? '<span class="d">' + esc(P(e.d)) + '</span><span class="tags">' + tags.join('') + '</span>' : '') + '</button></div>';
  }
  function rasulSirah() {
    var phs = [{ id: 'all', t: T('Semua fasa', 'All phases') }].concat(Object.keys(PH).map(function (k) { return { id: k, t: P(PH[k].t), dot: PH[k].c }; }));
    var cats = [{ id: 'all', t: T('Semua', 'All') }].concat(Object.keys(CAT).map(function (k) { return { id: k, t: (CAT[k].e || '') + ' ' + P(CAT[k].t) }; }));
    var list = SIRAH.filter(function (e) { return (ui.ph === 'all' || e.ph === ui.ph) && (ui.cat === 'all' || e.c === ui.cat); });
    var groups = Object.keys(PH).map(function (k) {
      var ev = list.filter(function (e) { return e.ph === k; }); if (!ev.length) return '';
      var all = SIRAH.filter(function (e) { return e.ph === k; }).length;
      return '<div class="phase" style="--pc:' + PH[k].c + '"><span class="pe">' + esc(PH[k].e) + '</span><div><b>' + esc(P(PH[k].t)) + '</b><small>' + esc(P(PH[k].r) + ' · ' + all + ' ' + T('peristiwa', 'events')) + '</small></div></div>' + ev.map(evCard).join('');
    }).join('');
    return '<div class="split r11"><div class="main-col">' +
      '<div class="ttlrow"><h2>' + esc(T('Garis Masa Kehidupan Rasulullah ﷺ', 'Timeline of the Prophet\'s Life ﷺ')) + '</h2><div class="seg2"><button data-full="1" class="' + (ui.full ? 'on' : '') + '">' + esc(T('Penuh', 'Full')) + '</button><button data-full="0" class="' + (!ui.full ? 'on' : '') + '">' + esc(T('Ringkas', 'Brief')) + '</button></div></div>' +
      '<p class="lead">' + esc(T('Dari kelahiran hingga wafat baginda. Umur dalam tahun Qamariah; tarikh ialah anggaran lazim kitab sirah. Tanda "Khilaf" = tarikh atau perincian diperselisihkan.', 'From his birth to his passing. Ages in lunar years; dates are the usual estimates of the seerah books. "Disputed" = the date or detail is debated.')) + '</p>' +
      '<div class="ddrow">' + dd(phs, ui.ph, 'ph', T('Fasa', 'Phase')) + dd(cats, ui.cat, 'cat', T('Kategori', 'Category')) + (ui.ph !== 'all' || ui.cat !== 'all' ? '<button class="btn sm" data-ddreset="1">' + esc(T('Set semula', 'Reset')) + '</button>' : '') + '</div>' +
      '<div class="tl">' + (groups || '<p class="muted">' + esc(T('Tiada peristiwa untuk pilihan ini.', 'No events for this choice.')) + '</p>') + '</div></div>' +
      '<aside class="side" id="side">' + (ui.sel && EV[ui.sel] ? evDetail(EV[ui.sel]) : sideHint()) + '</aside></div>';
  }
  function sideHint() { return '<div class="hint">' + icon('star') + '<p>' + esc(T('Pilih satu peristiwa untuk membaca butiran, rujukan buku, tempat berkaitan dan nota anda.', 'Pick an event to read the details, book references, related places and your notes.')) + '</p></div>'; }
  function evDetail(e) {
    var ph = PH[e.ph] || {}, c = CAT[e.c] || {};
    var places = (e.z || []).map(function (z) { return PL[z]; }).filter(Boolean);
    var i = SIRAH.indexOf(e), prev = SIRAH[i - 1], next = SIRAH[i + 1];
    return '<article class="detail">' +
      '<div class="dmeta"><span class="pill" style="--pc:' + ph.c + '">' + esc(P(ph.s)) + '</span><span class="pill">' + esc(T('Umur ', 'Age ') + e.a) + '</span><span class="pill">' + esc(e.ce + ' · ' + e.h) + '</span><span class="pill">' + esc((c.e || '') + ' ' + P(c.t)) + '</span></div>' +
      '<h2 id="sheetH">' + esc(P(e.t)) + '</h2><p class="lead2">' + esc(P(e.d)) + '</p>' +
      evLong(e.id) + evDeep(e.id) +
      (e.kh ? '<div class="khbox"><b>' + esc(T('Khilaf', 'Disputed')) + '</b> ' + esc(P(e.kh)) + '</div>' : '') +
      ktLain('ev', e.id) + ktMore(KTD[e.id]) +   /* 1.9.0 */
      (places.length ? '<h3>' + esc(T('Tempat berkaitan', 'Related places')) + '</h3><div class="plist">' + places.map(function (p) { return '<button class="pcard" data-pl="' + esc(p.id) + '">' + img(p.f, P(p.t)) + '<span>' + esc(P(p.t)) + '</span></button>'; }).join('') + '</div>' : '') +
      (e.go === 'ziarah/hijrah' ? '<a class="btn" href="#rasul/peta">' + icon('map') + esc(T('Lihat peta Hijrah', 'Open the Hijrah map')) + '</a>' : '') +
      notesLinks(notesFor('ev', e.id)) +
      '<h3>' + esc(T('Rujukan buku', 'Book references')) + '</h3><ul class="refs">' + (e.bk || []).map(bookRefLong).join('') + '</ul>' +
      (e.src && e.src.length ? '<h3>' + esc(T('Rujukan klasik', 'Classical references')) + '</h3><p class="src">' + esc(e.src.join(' · ')) + '</p>' : '') +
      '<div class="row acts">' + bmBtn('ev:' + e.id) + '<button class="btn sm' + (store.read[e.id] ? ' pri' : '') + '" data-read="' + esc(e.id) + '">' + icon('check') + esc(store.read[e.id] ? T('Sudah dibaca', 'Read') : T('Tanda sudah baca', 'Mark as read')) + '</button></div>' +
      noteBox('ev:' + e.id) +
      '<div class="row pn">' + (prev ? '<button class="btn sm" data-ev="' + prev.id + '">‹ ' + esc(P(prev.t)) + '</button>' : '<span></span>') + (next ? '<button class="btn sm" data-ev="' + next.id + '">' + esc(P(next.t)) + ' ›</button>' : '') + '</div>' +
      '</article>';
  }

  function evLong(id) {
    var en = lang() === 'en', L = (en ? LONG_EN[id] : LONG[id]) || LONG[id];
    if (!L) return '';
    return '<h3>' + esc(T('Huraian penuh', 'Full account')) + '</h3>' + paras(L.p) + lessons(L.l);
  }
  function rasulPerang() {
    var big = SIRAH.filter(function (e) { return e.c === 'prg' || e.id === 'hudaibiah'; });
    return '<div class="split r11"><div class="main-col"><h2 class="sec">' + esc(T('Peperangan utama', 'Major battles')) + '</h2><p class="lead">' + esc(T('Setiap kad merujuk pasal dalam "Ketika Rasulullah Harus Berperang" dan bab dalam "Biografi Muhammad".', 'Each card points to its chapter in "Ketika Rasulullah Harus Berperang" and in "Biografi Muhammad".')) + '</p>' +
      '<section class="wars">' + big.map(function (e) {
        var f = BATTLE_IMG[e.id] || ((e.z || []).map(function (z) { return PL[z] && PL[z].f; }).filter(Boolean)[0]);
        var k = (e.bk || []).filter(function (r) { return r.b === 'ketika'; })[0];
        return '<button class="war" data-ev="' + e.id + '">' + (f ? img(f, P(e.t)) : '<div class="mono">' + esc(e.h.replace(/^.*?(\d+H)$/, '$1')) + '</div>') +
          '<span class="tt"><b>' + esc(P(e.t)) + '</b><small>' + esc(e.h + ' · ' + e.ce) + '</small>' + (k ? '<em>' + esc(bookRef(k)) + '</em>' : '') + '</span></button>';
      }).join('') + '</section>' +
      '<h2 class="sec">' + esc(T('27 Ghazwah Rasulullah ﷺ (kronologi)', 'The 27 campaigns of the Prophet ﷺ (in order)')) + '</h2>' +
      '<div class="card"><ol class="ghz">' + (W.GHAZWAH || []).map(function (g) { var star = /⭐/.test(g[1]); return '<li class="' + (star ? 'gs' : '') + '"><span class="gy">' + esc(g[0]) + '</span><b class="gn">' + esc(g[1].replace(' ⭐', '')) + (star ? ' <i class="gstar" aria-label="' + esc(T('Peperangan besar', 'Major battle')) + '">★</i>' : '') + '</b></li>'; }).join('') + '</ol>' +
      '<p class="muted">' + esc(T('Senarai ringkas daripada Teman Umrah. Bilangan ghazwah berbeza antara kitab sirah (27 ialah yang masyhur).', 'Short list from Teman Umrah. Seerah books differ on the count (27 is the well-known figure).')) + '</p></div>' + sarSec() + '</div>' +   /* 1.9.0: + sariyyah */
      '<aside class="side" id="side">' + (ui.sel && EV[ui.sel] ? evDetail(EV[ui.sel]) : '<div class="hint">' + icon('star') + '<p>' + esc(T('Pilih satu peperangan.', 'Pick a battle.')) + '</p></div>') + '</aside></div>';
  }

  /* 1.9.0: sariyyah (expeditions the Prophet ﷺ sent out without going himself), from Kelengkapan Tarikh */
  function sarSec() {
    if (!KTS.length) return '';
    return '<h2 class="sec">' + esc(T('Sariyyah (' + KTS.length + ')', 'Expeditions (sariyyah) (' + KTS.length + ')')) + '</h2>' +
      '<p class="lead">' + esc(T('Pasukan yang dihantar Rasulullah ﷺ tanpa baginda ikut serta, ikut kronologi. Tekan untuk butiran.', 'Detachments the Prophet ﷺ sent out without going himself, in order. Tap for details.')) + '</p>' +
      '<div class="card"><ol class="ghz sar">' + KTS.map(function (x) {
        return '<li><button data-sar="' + esc(x.id) + '"><span class="gy">' + esc(x.h) + '</span><b class="gn">' + esc(P(x.t)) + '</b>' + (x.lead ? '<small>' + esc(x.lead) + '</small>' : '') + '</button></li>';
      }).join('') + '</ol><p class="muted">' + esc(T('Sumber: Kelengkapan Tarikh (K.H. Moenawar Chalil), ditulis semula oleh penyusun.', 'Source: Kelengkapan Tarikh (K.H. Moenawar Chalil), rewritten by the compiler.')) + '</p></div>';
  }
  function sarDetail(x) {
    if (!x) return '';
    var places = (x.z || []).map(function (z) { return PL[z]; }).filter(Boolean);
    var q = [[T('Panglima', 'Commander'), x.lead], [T('Tentera', 'Force'), P(x.n)], [T('Tempat', 'Place'), P(x.pl)], [T('Hasil', 'Outcome'), P(x.res)]].filter(function (r) { return r[1]; });
    var i = KTS.indexOf(x), prev = KTS[i - 1], next = KTS[i + 1];
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(T('Sariyyah', 'Expedition')) + '</span><span class="pill">' + esc(x.h + (x.ce ? ' · ' + x.ce : '')) + '</span><span class="pill new19">' + esc(T('Baharu 1.9', 'New 1.9')) + '</span></div>' +
      '<h2 id="sheetH">' + esc(P(x.t)) + '</h2>' +
      (q.length ? '<dl class="quick">' + q.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
      '<p class="body">' + esc(P(x.d)) + '</p>' + ktLain('sar', x.id) +
      (places.length ? '<h3>' + esc(T('Tempat berkaitan', 'Related places')) + '</h3><div class="plist">' + places.map(function (p) { return '<button class="pcard" data-pl="' + esc(p.id) + '">' + (p.f ? img(p.f, P(p.t)) : '<span class="mono">' + esc(p.e || '') + '</span>') + '<span>' + esc(P(p.t)) + '</span></button>'; }).join('') + '</div>' : '') +
      '<h3>' + esc(T('Rujukan buku', 'Book reference')) + '</h3><ul class="refs">' + bookRefLong({ b: 'kt', j: x.j, bab: x.bab, p: x.p }) + '</ul>' +
      '<div class="row acts">' + bmBtn('sr:' + x.id) + '</div>' + noteBox('sr:' + x.id) +
      '<div class="row pn">' + (prev ? '<button class="btn sm" data-sar="' + prev.id + '">‹ ' + esc(P(prev.t)) + '</button>' : '<span></span>') + (next ? '<button class="btn sm" data-sar="' + next.id + '">' + esc(P(next.t)) + ' ›</button>' : '') + '</div></article>';
  }

  /* ----- maps (image maps from Teman Umrah with pins and routes) ----- */
  function imgMap(key, opt) {
    var m = (W.PETA_LAY || {})[key]; if (!m) return '';
    opt = opt || {};
    var en = lang() === 'en';
    var pins = m.pins.map(function (p, i) {
      var lab = en ? p[5] : p[4], t = en ? p[3] : p[2];
      var on = opt.active === i;
      return '<g class="pin' + (on ? ' on' : '') + (p[6] ? ' minor' : '') + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (on ? 16 : 11) + '"/>' +
        (opt.numbers ? '<text class="num" x="' + p[0] + '" y="' + (p[1] + 6) + '">' + (i + 1) + '</text>' : '') +
        '<text class="lab" x="' + lab[0] + '" y="' + lab[1] + '" text-anchor="' + (lab[2] === 'e' ? 'end' : lab[2] === 'm' ? 'middle' : 'start') + '" font-size="' + lab[3] + '">' + esc(t) + '</text></g>';
    }).join('');
    var areas = (m.areas || []).map(function (a) {
      return '<text class="area ' + a[5] + '" x="' + a[2] + '" y="' + a[3] + '" font-size="' + a[6] + '" text-anchor="middle"' + (a[4] ? ' transform="rotate(' + a[4] + ' ' + a[2] + ' ' + a[3] + ')"' : '') + '>' + esc(en ? a[1] : a[0]) + '</text>';
    }).join('');
    var route = m.route && m.route.length ? '<polyline class="route" points="' + m.route.map(function (p) { return p.join(','); }).join(' ') + '"/>' : '';
    return '<figure class="imap"><svg viewBox="0 0 ' + m.W + ' ' + m.H + '" role="img" aria-label="' + esc(opt.label || key) + '"><image href="foto/' + esc(m.img) + '" width="' + m.W + '" height="' + m.H + '"/>' + route + areas + pins + '</svg>' +
      '<figcaption>' + esc(opt.caption || T('Peta ringkas daripada Teman Umrah. Kedudukan anggaran, bukan skala tepat.', 'Simple map from Teman Umrah. Positions are approximate, not to scale.')) + '</figcaption></figure>';
  }
  function rasulPeta() {
    var H = W.HIJRAH || { steps: [] };
    var j = [['taif', T('Perjalanan ke Taif', 'Journey to Taif')], ['isra', T('Isra\' dan Mi\'raj', 'The Night Journey')], ['hudaibiah', T('Perjanjian Hudaibiah', 'Treaty of Hudaybiyah')], ['wada', T('Haji Wada\'', 'Farewell Hajj')]];
    return '<div class="split"><div class="main-col"><h2 class="sec">' + esc(T('Jalan Hijrah, 622M', 'The Hijrah route, 622 CE')) + '</h2><p class="lead">' + esc(P(H.intro)) + '</p>' +
      imgMap('hijrah', { numbers: true, label: 'Hijrah', caption: T('Peta Hijrah (Teman Umrah). Laluan ialah anggaran ahli sirah.', 'Hijrah map (Teman Umrah). The route is the seerah scholars\' estimate.') }) + '</div>' +
      '<aside class="side static"><h3>' + esc(T('Hentian perjalanan', 'Stops on the way')) + '</h3><ol class="steps">' + H.steps.map(function (s, i) { return '<li><span class="n">' + (i + 1) + '</span><div><b>' + esc((s.e || '') + ' ' + P(s.t)) + '</b><p>' + esc(P(s.d)) + '</p></div></li>'; }).join('') + '</ol>' +
      (H.lesson ? '<h3>' + esc(T('Pengajaran', 'Lessons')) + '</h3><ul class="lessons">' + H.lesson.map(function (l) { return '<li>' + esc(P(l)) + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="src">' + esc(bookRef({ b: 'bio', bab: 4, p: '108–148' })) + '</p></aside></div>' +
      '<h2 class="sec">' + esc(T('Perjalanan lain', 'Other journeys')) + '</h2><section class="wars">' + j.map(function (x) {
        var e = EV[x[0]]; if (!e) return '';
        var f = BATTLE_IMG[e.id] || ((e.z || []).map(function (z) { return PL[z] && PL[z].f; }).filter(Boolean)[0]);
        return '<button class="war" data-ev="' + e.id + '">' + (f ? img(f, x[1]) : '<div class="mono">' + esc(e.ce) + '</div>') + '<span class="tt"><b>' + esc(x[1]) + '</b><small>' + esc(e.h + ' · ' + e.ce) + '</small></span></button>';
      }).join('') + '</section>' +
      '<h2 class="sec">' + esc(T('Peta Arab Saudi', 'Map of Saudi Arabia')) + '</h2>' + imgMap('saudi', { label: 'Saudi' });
  }

  /* ----- Sunnah ----- */
  function rasulSunnah() {
    var day = store.sunDay[today()] || {};
    var mine = Object.keys(store.sunMine).filter(function (id) { return SN[id]; });
    if (!ui.sunCat) ui.sunCat = mine.length ? 'mine' : 'all';
    var doneN = Object.keys(day).filter(function (id) { return day[id]; }).length;
    var cats = [{ id: 'all', t: T('Semua kategori', 'All categories') + ' (' + SUNNAH.length + ')' }]
      .concat(SCAT.map(function (c) { return { id: c.id, t: P(c) + ' (' + SUNNAH.filter(function (s) { return s.c === c.id; }).length + ')' }; }));
    var q = ui.sunQ.toLowerCase().trim();
    var list = (ui.sunCat === 'mine' ? mine.map(function (id) { return SN[id]; }) : SUNNAH.filter(function (s) { return ui.sunCat === 'all' || s.c === ui.sunCat; }))
      .filter(function (s) { return !q || (s.t + ' ' + sunT(s)).toLowerCase().indexOf(q) >= 0; });
    return '<div class="card sunhead"><div><div class="kick">' + esc(T('Hari ini', 'Today')) + ' · ' + esc(new Date().toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ms-MY', { weekday: 'long', day: 'numeric', month: 'long' })) + '</div>' +
      '<b class="big">' + doneN + '</b> <span>' + esc(T('sunnah diamalkan hari ini', 'sunnah practised today')) + '</span></div>' +
      '<p class="muted">' + esc(T('Tekan ☆ untuk masukkan sunnah ke senarai "Sunnah saya". Tanda ✓ disimpan ikut tarikh, dalam peranti ini sahaja.', 'Tap ☆ to add a sunnah to "My sunnah". Ticks are saved by date, on this device only.')) + '</p></div>' +
      '<div class="ddrow"><button class="btn' + (ui.sunCat === 'mine' ? ' pri' : '') + '" data-scat="' + (ui.sunCat === 'mine' ? 'all' : 'mine') + '" aria-pressed="' + (ui.sunCat === 'mine') + '">★ ' + esc(T('Sunnah Saya', 'My Sunnah') + ' (' + mine.length + ')') + '</button>' + dd(cats, ui.sunCat === 'mine' ? 'all' : ui.sunCat, 'scat', T('Kategori', 'Category')) + '</div>' +
      '<div class="searchrow">' + icon('search') + '<input id="sunQ" type="search" value="' + esc(ui.sunQ) + '" placeholder="' + esc(T('Cari sunnah…', 'Search sunnah…')) + '" aria-label="' + esc(T('Cari sunnah', 'Search sunnah')) + '"></div>' +
      (ui.sunCat === 'mine' && !mine.length ? '<div class="card"><p>' + esc(T('Senarai anda masih kosong. Pilih "Semua" atau satu kategori, kemudian tekan ☆ pada sunnah yang ingin diamalkan setiap hari.', 'Your list is empty. Choose "All" or a category, then tap ☆ on the sunnah you want to practise daily.')) + '</p></div>' : '') +
      '<div class="card sunlist">' + list.map(function (s) {
        var on = !!day[s.id], st = !!store.sunMine[s.id];
        return '<div class="sun' + (on ? ' done' : '') + '"><button class="tick" data-sun="' + s.id + '" aria-pressed="' + on + '" aria-label="' + esc(T('Tanda dah amal', 'Mark as done')) + '">' + (on ? icon('check') : '') + '</button>' +
          '<div class="grow"><b>' + esc(sunT(s)) + '</b><small>' + esc((SCAT.filter(function (c) { return c.id === s.c; }).map(P)[0] || '') + ' · 354 Sunnah, ' + T('hlm. ', 'p. ') + s.p) + '</small><small class="orig">' + esc(T('Tajuk buku: ', 'Book title: ') + s.t) + '</small>' + sunDet(s.id) + '</div>' +
          '<button class="star' + (st ? ' on' : '') + '" data-smine="' + s.id + '" aria-pressed="' + st + '" aria-label="' + esc(T('Sunnah saya', 'My sunnah')) + '">' + (st ? '★' : '☆') + '</button></div>';
      }).join('') + (list.length ? '' : '<p class="muted">' + esc(T('Tiada padanan.', 'No match.')) + '</p>') + '</div>' +
      '<p class="muted">' + esc(T('Tajuk BM/EN diterjemah oleh penyusun; tajuk asal buku (bahasa Indonesia) dipaparkan di bawah setiap sunnah. Kategori disusun oleh penyusun.', 'BM/EN titles translated by the compiler; the book\'s original (Indonesian) title is shown under each sunnah. Categories were added by the compiler.')) + '</p>';
  }

  /* ----- Para Nabi ----- */
  var COAST = {
    med: [[28, 31.0], [30, 31.5], [31.5, 31.6], [32.3, 31.25], [33.5, 31.15], [34.3, 31.35], [34.9, 32.4], [35.05, 33.1], [35.5, 34.0], [35.85, 35.2], [36.0, 36.0], [36.2, 36.6], [35.5, 36.6], [34.5, 36.8], [33, 36.2], [32, 36.6], [30.5, 36.5], [29, 36.7], [28, 36.8]],
    red: [[32.55, 29.95], [33.0, 28.8], [33.6, 27.6], [34.2, 26.2], [35.2, 24.2], [36.0, 22.6], [37.2, 20.5], [38.5, 18.0], [39.6, 15.6], [41.2, 14.2], [42.6, 12.9], [43.3, 12.0], [43.6, 12.0], [43.45, 12.7], [42.9, 14.6], [42.7, 16.5], [41.8, 17.9], [40.6, 19.6], [39.2, 21.4], [38.8, 22.5], [38.0, 24.0], [37.2, 25.4], [36.3, 26.9], [35.6, 27.9], [35.0, 29.5], [34.7, 28.9], [34.4, 28.1], [34.25, 27.75], [33.8, 28.2], [33.2, 29.0], [32.6, 29.9]],
    aden: [[43.6, 12.0], [43.45, 12.7], [45, 12.8], [48, 14], [52, 15.6], [55, 17.3], [57, 18.9], [58.5, 20.5], [59.8, 22.5], [60, 22.5], [60, 12]],
    gulf: [[48.3, 30.0], [50.3, 29.2], [51.5, 27.9], [54, 26.6], [56.3, 27.1], [57.3, 25.8], [59.5, 25.4], [60, 25.3], [60, 22.5], [59.8, 22.5], [58.6, 23.6], [56.4, 24.9], [56.3, 26.3], [56.1, 26.0], [55.3, 25.3], [54.4, 24.4], [52, 24], [51.6, 24.6], [51.6, 25.9], [51.2, 26.1], [50.8, 25.6], [50.5, 25.9], [50.2, 26.4], [49.6, 27.1], [48.9, 27.6], [48.4, 28.5], [48.0, 29.5]],
    dead: [[35.4, 31.75], [35.6, 31.75], [35.55, 31.05], [35.38, 31.1]],
    nile: [[31.2, 30.1], [31.3, 28.0], [32.6, 25.7], [32.9, 24.1], [32.4, 22.0], [31.0, 20.0], [30.5, 18.5]],
    euph: [[47.4, 31.0], [45.3, 31.8], [44.0, 33.0], [42.0, 34.4], [40.2, 35.2], [38.2, 36.3], [38.0, 37.6]],
    tigr: [[47.6, 31.0], [46, 32.5], [44.4, 33.3], [43.6, 35.4], [43.1, 36.4], [42.5, 37.4]]
  };
  function xy(lon, lat) { return [((lon - 28) * 25).toFixed(1), ((38 - lat) * 25).toFixed(1)]; }
  function pts(a) { return a.map(function (p) { return xy(p[0], p[1]).join(','); }).join(' '); }
  /* 1.2.0: vintage parchment map of the Prophets (same look as the Rasulullah image maps).
     Pick a Prophet -> other pins hide, his area is highlighted and the map zooms to it. */
  var NB_AREA = {
    adam: { r: 1.0, india: 1, x: [[39.17, 21.49, 'Jeddah (Hawa)', 'Jeddah (Hawa)'], [39.94, 21.39, 'Muzdalifah (Jam\')', 'Muzdalifah (Jam\')'], [39.83, 21.42, 'Bukit Abu Qubais', 'Mount Abu Qubais'], [40.25, 21.33, 'Dajna', 'Dajna']] },
    idris: { r: 1.3, x: [[31.2, 30.0, 'Mesir', 'Egypt']] },
    nuh: { r: 1.6, x: [[42.45, 37.35, 'Bukit Judi', 'Mount Judi']], route: 1 },
    hud: { r: 1.8 }, saleh: { r: 1.1 },
    ibrahim: { r: 1.0, x: [[46.1, 30.96, 'Ur', 'Ur'], [39.03, 36.86, 'Harran', 'Harran'], [39.83, 21.42, 'Makkah', 'Makkah']], route: 1 },
    luth: { r: 0.6 }, ismail: { r: 0.9 }, ishak: { r: 0.7 },
    yaakub: { r: 0.8, x: [[39.03, 36.86, 'Harran', 'Harran'], [31.2, 30.0, 'Mesir', 'Egypt']], route: 1 },
    yusuf: { r: 1.2, x: [[35.2, 32.0, 'Kan\'an', 'Canaan']], route: 1 },
    ayub: { r: 0.8 }, syuaib: { r: 1.0 },
    musa: { r: 1.0, x: [[31.2, 30.0, 'Mesir', 'Egypt'], [35.0, 28.4, 'Madyan', 'Midian']], route: 1 },
    harun: { r: 1.4, x: [[31.2, 30.0, 'Mesir', 'Egypt']] },
    zulkifli: { r: 1.2 }, daud: { r: 0.7 }, sulaiman: { r: 0.8 }, ilyas: { r: 0.8 }, ilyasa: { r: 0.8 },
    yunus: { r: 1.0 }, zakaria: { r: 0.6 }, yahya: { r: 0.7 }, isa: { r: 0.9, x: [[35.23, 31.78, 'Baitul Maqdis', 'Jerusalem']] },
    muhammad: { r: 1.6, x: [[39.83, 21.42, 'Makkah', 'Makkah']], route: 1 }
  };
  var NB_LAND = [['Makkah', 'Makkah', 39.83, 21.42], ['Madinah', 'Madinah', 39.61, 24.47], ['Baitul Maqdis', 'Jerusalem', 35.23, 31.78, 'l'], ['Laut Mati', 'Dead Sea', 35.5, 31.45],
    ['Bukit Tursina', 'Mount Sinai', 33.97, 28.54, 'l'], ['Madyan', 'Midian', 35.0, 28.4], ['al-Hijr', 'al-Hijr', 37.9, 26.8], ['al-Ahqaf', 'al-Ahqaf', 49.0, 16.6],
    ['Ur', 'Ur', 46.1, 30.96], ['Babylon', 'Babylon', 44.42, 32.54], ['Ninawa', 'Nineveh', 43.15, 36.36], ['Bukit Judi', 'Mount Judi', 42.45, 37.35],
    ['Kaherah', 'Cairo', 31.24, 30.04], ['Damsyik', 'Damascus', 36.3, 33.51], ['Ba\'labak', 'Baalbek', 36.2, 34.0], ['Harran', 'Harran', 39.03, 36.86],
    ['al-Khalil', 'Hebron', 35.1, 31.53, 'l'], ['Nasirah', 'Nazareth', 35.3, 32.7], ['Taif', 'Taif', 40.42, 21.27, 'b'], ['Sana\'a', 'Sana\'a', 44.2, 15.35]];
  var NB_MTN = [[33.9, 28.6], [34.3, 29.1], [33.5, 28.9], [39.2, 25.5], [39.6, 24.0], [40.1, 22.8], [40.5, 21.6], [38.6, 26.6], [37.9, 27.8], [41.2, 19.8], [43.9, 15.6], [44.6, 14.6], [43.4, 16.9],
    [36.1, 34.1], [35.9, 33.5], [37.2, 37.3], [38.6, 37.6], [40.2, 37.7], [43.9, 37.0], [45.8, 35.6], [46.6, 34.4], [47.4, 33.4], [48.3, 32.3], [55.5, 23.2], [56.3, 24.6], [32.6, 26.3], [33.3, 25.0]];
  var nmapVB = null;
  function nbBox(n) {
    var a = NB_AREA[n.id] || { r: 1 }, xs = [n.lon - a.r, n.lon + a.r], ys = [n.lat - a.r, n.lat + a.r];
    (a.x || []).forEach(function (p) { xs.push(p[0]); ys.push(p[1]); });
    var x0 = (Math.min.apply(0, xs) - 28) * 25 - 40, x1 = (Math.max.apply(0, xs) - 28) * 25 + 40;
    var y0 = (38 - Math.max.apply(0, ys)) * 25 - 40, y1 = (38 - Math.min.apply(0, ys)) * 25 + 40;
    var w = Math.max(200, x1 - x0, (y1 - y0) * 800 / 650), h = w * 650 / 800;
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    var x = Math.min(Math.max(0, cx - w / 2), 800 - w), y = Math.min(Math.max(0, cy - h / 2), 650 - h);
    if (w >= 800) { x = 0; y = 0; w = 800; h = 650; }
    return [+x.toFixed(1), +y.toFixed(1), +w.toFixed(1), +h.toFixed(1)];
  }
  function regionMap(active, opt) {
    opt = opt || {};
    var en = lang() === 'en';
    var n = active && NB[active] ? (NB[active].lon != null ? NB[active] : active === 'adam' ? { id: 'adam', n: NB.adam.n, lon: 39.98, lat: 21.35, ulul: NB.adam.ulul, place: NB.adam.place } : null) : null;
    var vb = n ? nbBox(n) : [0, 0, 800, 650], k = 800 / vb[2] / (opt.mini || W.innerWidth < 760 ? 1.7 : 1);
    function f(v) { return (v / k).toFixed(2); }
    var lbl = [[T('Laut Tengah', 'Mediterranean Sea'), 31, 34.2, 0, 's'], [T('Laut Merah', 'Red Sea'), 37.0, 22.0, 58, 's'], [T('Teluk Arab', 'Arabian Gulf'), 51.5, 27.4, -30, 's'], [T('Laut Arab', 'Arabian Sea'), 55, 15, 0, 's'],
      ['MESIR', 30.0, 26.5], ['SYAM', 37.8, 33.2], ['IRAQ', 42.4, 32.0], ['HIJAZ', 40.0, 24.3, 60], ['NAJD', 44.5, 24.8], ['YAMAN', 46.5, 15.6], ['SINAI', 33.9, 29.6], [T('PARSI', 'PERSIA'), 52.5, 31.5]];
    var seaK = ['med', 'red', 'aden', 'gulf', 'dead'];
    var seaPolys = seaK.map(function (q) { return '<polygon points="' + pts(COAST[q]) + '"/>'; }).join('');
    // engraved coastline ripples: thin lines at three distances, drawn inside the sea only
    var rip = '';
    [16, 10, 5].forEach(function (d) {
      rip += '<g fill="none" stroke="#7f9a96" stroke-opacity=".55" stroke-width="' + f(d * 2 + 1.4) + '">' + seaPolys + '</g>';
      rip += '<g fill="none" stroke="#c4d2cc" stroke-width="' + f(d * 2) + '">' + seaPolys + '</g>';
    });
    var grat = '';
    for (var lo = 30; lo <= 60; lo += 5) { var gx = xy(lo, 0)[0]; grat += '<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="650"/>'; }
    for (var la = 15; la <= 35; la += 5) { var gy = xy(0, la)[1]; grat += '<line x1="0" y1="' + gy + '" x2="800" y2="' + gy + '"/>'; }
    var mtn = NB_MTN.map(function (m) { var p = xy(m[0], m[1]), s = 7 / Math.sqrt(k); return '<path d="M' + (+p[0] - s) + ',' + (+p[1] + s * .6) + 'L' + p[0] + ',' + (+p[1] - s * .8) + 'L' + (+p[0] + s) + ',' + (+p[1] + s * .6) + '"/>'; }).join('');
    var labels = lbl.map(function (l) {
      var p = xy(l[1], l[2]), sea = l[4] === 's';
      return '<text class="' + (sea ? 'vsea' : 'vreg') + '" x="' + p[0] + '" y="' + p[1] + '" font-size="' + f(sea ? 17 : 14) + '"' + (l[3] ? ' transform="rotate(' + l[3] + ' ' + p[0] + ' ' + p[1] + ')"' : '') + '>' + esc(l[0]) + '</text>';
    }).join('');
    var hl = '', land = '', route = '';
    if (n) {
      var a = NB_AREA[n.id] || { r: 1 }, c = xy(n.lon, n.lat);
      hl = '<ellipse class="vhl" cx="' + c[0] + '" cy="' + c[1] + '" rx="' + (a.r * 25).toFixed(1) + '" ry="' + (a.r * 25 * .82).toFixed(1) + '" filter="url(#vblur)"/>' +
        '<ellipse class="vhl2" cx="' + c[0] + '" cy="' + c[1] + '" rx="' + (a.r * 25).toFixed(1) + '" ry="' + (a.r * 25 * .82).toFixed(1) + '" stroke-width="' + f(2) + '" stroke-dasharray="' + f(7) + ' ' + f(5) + '"/>';
      var xs = (a.x || []);
      if (a.route && xs.length) {
        var chain = n.id === 'muhammad' ? [xs[0], [n.lon, n.lat]] : n.id === 'nuh' ? [[n.lon, n.lat], xs[0]] : n.id === 'yusuf' ? [xs[0], [n.lon, n.lat]] : n.id === 'ibrahim' ? [xs[0], xs[1], [n.lon, n.lat], xs[2]] : n.id === 'yaakub' ? [xs[0], [n.lon, n.lat], xs[1]] : n.id === 'musa' ? [xs[0], xs[1], [n.lon, n.lat]] : [[n.lon, n.lat]].concat(xs);
        route = '<polyline class="vroute" points="' + chain.map(function (p) { return xy(p[0], p[1]).join(','); }).join(' ') + '" stroke-width="' + f(4) + '" stroke-dasharray="' + f(12) + ' ' + f(8) + '"/>';
      }
      var nps = PLACES.filter(function (p) { return p.np && p.nb === n.id && !p.out && p.lon != null; });
      land = NB_LAND.filter(function (L) { var p = xy(L[2], L[3]); return Math.abs(L[2] - n.lon) + Math.abs(L[3] - n.lat) > .35 && !nps.some(function (q) { return Math.abs(q.lon - L[2]) + Math.abs(q.lat - L[3]) < .3; }) &&  +p[0] >= vb[0] && +p[0] <= vb[0] + vb[2] && +p[1] >= vb[1] && +p[1] <= vb[1] + vb[3]; }).map(function (L) {
        var p = xy(L[2], L[3]);
        return '<g class="vland"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(4) + '" stroke-width="' + f(1.5) + '"/><text x="' + (+p[0] + (L[4] === 'l' ? -7 : 7) / k) + '" y="' + (+p[1] + (L[4] === 'b' ? 16 : -6) / k) + '"' + (L[4] === 'l' ? ' text-anchor="end"' : '') + ' font-size="' + f(13) + '" stroke-width="' + f(4) + '">' + esc(en ? L[1] : L[0]) + '</text></g>';
      }).join('');
      land += (nps.length ? [] : xs).map(function (p) {
        var q = xy(p[0], p[1]), named = NB_LAND.some(function (L) { return Math.abs(L[2] - p[0]) + Math.abs(L[3] - p[1]) < .3; });
        return '<circle class="vstop" cx="' + q[0] + '" cy="' + q[1] + '" r="' + f(6) + '" stroke-width="' + f(2.5) + '"/>' +
          (named ? '' : '<text class="vstoplab" x="' + (+q[0] + 8 / k) + '" y="' + (+q[1] + 14 / k) + '" font-size="' + f(13) + '" stroke-width="' + f(4) + '">' + esc(en ? p[3] : p[2]) + '</text>');
      }).join('');
      if (a.india) {
        var ex = vb[0] + vb[2] - 6 / k, ey = vb[1] + vb[3] * .22;
        route += '<polyline class="vroute" points="' + ex.toFixed(1) + ',' + ey.toFixed(1) + ' ' + c.join(',') + '" stroke-width="' + f(4) + '" stroke-dasharray="' + f(12) + ' ' + f(8) + '"/>' +
          '<text class="vstoplab" x="' + (ex - 4 / k).toFixed(1) + '" y="' + (ey - 10 / k).toFixed(1) + '" text-anchor="end" font-size="' + f(14) + '" stroke-width="' + f(4) + '">' + esc(T('dari Hindi (India), riwayat Ibn Abbas →', 'from India (report of Ibn Abbas) →')) + '</text>';
      }
      /* 1.3.0: historic places of this prophet as clickable pins */
      var placed = [];
      land += nps.map(function (p) {
        var q = xy(p.lon, p.lat), t = P(p.t).split(/\s[—–-]\s/)[0]; t = t.length > 26 ? t.slice(0, 24) + '…' : t;
        var crowd = placed.some(function (o) { return Math.abs(o[0] - p.lon) < .5 && Math.abs(o[1] - p.lat) < .12; }) || Math.abs(p.lon - n.lon) + Math.abs(p.lat - n.lat) < .1;
        if (crowd) t = ''; else placed.push([p.lon, p.lat]);
        return '<g class="vplace" data-pl="' + esc(p.id) + '" tabindex="0" role="button" aria-label="' + esc(P(p.t)) + '"><rect x="' + (+q[0] - 6 / k) + '" y="' + (+q[1] - 6 / k) + '" width="' + f(12) + '" height="' + f(12) + '" transform="rotate(45 ' + q[0] + ' ' + q[1] + ')" stroke-width="' + f(2) + '"/>' +
          (t ? '<text x="' + (+q[0] + 10 / k) + '" y="' + (+q[1] - 8 / k) + '" font-size="' + f(12.5) + '" stroke-width="' + f(4) + '">' + esc(t) + '</text>' : '') + '<title>' + esc(P(p.t)) + '</title></g>';
      }).join('');
    }
    var pinsList = n ? [n] : NABI.filter(function (x) { return x.lon != null; });
    var pins = pinsList.map(function (x) {
      var p = xy(x.lon, x.lat), on = !!n;
      return '<g class="vpin' + (on ? ' on' : '') + (x.ulul ? ' ulul' : '') + '" data-nabi="' + x.id + '" tabindex="0" role="button" aria-label="' + esc(T('Nabi ', 'Prophet ') + x.n) + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(on ? 10 : 6.5) + '" stroke-width="' + f(on ? 3.5 : 2.5) + '"/>' +
        '<text x="' + (+p[0] + (on ? 15 : 10) / k) + '" y="' + (+p[1] + 5 / k) + '" font-size="' + f(on ? 20 : 13) + '" stroke-width="' + f(on ? 6 : 4.5) + '">' + esc(x.n) + '</text></g>';
    }).join('');
    var rose = n ? '' : '<g class="vrose" transform="translate(60 590)"><circle r="26"/><path d="M0,-34 L6,0 L0,34 L-6,0Z"/><path d="M-34,0 L0,-5 L34,0 L0,5Z" opacity=".6"/><text y="-38" font-size="12">U</text></g>';
    var from = (opt.mini || opt.bare) ? null : nmapVB; if (!opt.mini && !opt.bare) nmapVB = vb;
    var shownVB = from && (from.join() !== vb.join()) ? from : vb;
    return '<figure class="rmap vint' + (opt.mini ? ' mini' : '') + '"><div class="vwrap"><svg viewBox="' + shownVB.join(' ') + '" data-vb="' + vb.join(' ') + '" role="img" aria-label="' + esc(n ? T('Peta tempat Nabi ', 'Map of the place of Prophet ') + n.n : T('Peta tempat para Nabi', 'Map of the Prophets\' places')) + '">' +
      '<defs><radialGradient id="vvig" cx="50%" cy="50%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#5a3d12" stop-opacity=".35"/></radialGradient>' +
      '<linearGradient id="vpar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4e8cb"/><stop offset=".5" stop-color="#ecdcb4"/><stop offset="1" stop-color="#e4cf9f"/></linearGradient>' +
      '<clipPath id="vsea">' + seaPolys + '</clipPath><filter id="vblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="' + f(6) + '"/></filter></defs>' +
      '<rect width="800" height="650" fill="url(#vpar)"/>' +
      '<g class="vgrat" stroke-width="' + f(1) + '">' + grat + '</g>' +
      '<g fill="#cdd9d1">' + seaPolys + '</g><g clip-path="url(#vsea)">' + rip + '</g>' +
      '<g fill="none" stroke="#5b4a30" stroke-width="' + f(1.6) + '">' + seaPolys + '</g>' +
      ['nile', 'euph', 'tigr'].map(function (q) { return '<polyline class="vriver" points="' + pts(COAST[q]) + '" stroke-width="' + f(2.6) + '"/>'; }).join('') +
      '<g class="vmtn" stroke-width="' + f(1.6) + '">' + mtn + '</g>' + labels + hl + route + land + pins + rose +
      '<rect width="800" height="650" fill="url(#vvig)" pointer-events="none"/>' +
      '<rect x="3" y="3" width="794" height="644" fill="none" stroke="#6b5636" stroke-width="2"/><rect x="9" y="9" width="782" height="632" fill="none" stroke="#6b5636" stroke-width=".8"/>' +
      '</svg>' + (n && !opt.mini ? '<button class="vall btn sm" data-nabiall="1">' + icon('map') + esc(T('Tunjuk semua Nabi', 'Show all Prophets')) + '</button>' : '') + '</div>' +
      (opt.mini ? '' : '<figcaption>' + esc(n && n.id === 'adam' ? T('Riwayat tempat Nabi Adam a.s. berbeza-beza (KHILAF): turun di Hindi, Dajna atau Safa; Hawa di Jeddah atau Marwah; bertemu di Arafah / Muzdalifah; dimakamkan di Bukit Abu Qubais atau di Syam. Atlas hlm. 20–24, 59–64.', 'Reports on Prophet Adam\'s places differ (DISPUTED): he came down in India, Dajna or Safa; Hawa in Jeddah or Marwah; they met at Arafah / Muzdalifah; buried at Mount Abu Qubais or in Syria. Atlas pp. 20–24, 59–64.') : n ? T('Kawasan Nabi ' + n.n + ': ' + P(n.place) + '. Kedudukan anggaran berdasarkan Atlas. ◆ = tempat berkaitan (tekan untuk butiran).', 'Area of Prophet ' + n.n + ': ' + P(n.place) + '. Approximate position based on the Atlas. ◆ = related places (tap for details).') : T('Peta dilukis semula oleh penyusun berdasarkan Atlas (hlm. 51–53). Tekan nama Nabi untuk zum ke kawasannya.', 'Map redrawn by the compiler from the Atlas (pp. 51–53). Tap a Prophet\'s name to zoom to his area.')) + '</figcaption>') + '</figure>';
  }
  function animMap() {
    var s = document.querySelector('.rmap.vint:not(.mini) svg'); if (!s) return;
    var to = s.getAttribute('data-vb').split(' ').map(Number), fr = s.getAttribute('viewBox').split(' ').map(Number);
    if (to.join() === fr.join()) return;
    var t0 = null, D = 550;
    if (W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches) { s.setAttribute('viewBox', to.join(' ')); return; }
    function step(ts) {
      if (!t0) t0 = ts; var u = Math.min(1, (ts - t0) / D), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      s.setAttribute('viewBox', fr.map(function (v, i) { return (v + (to[i] - v) * e).toFixed(1); }).join(' '));
      if (u < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function pageNabi() {
    var tlMode = ui.nabiF === 'tl' && TLAIN.length; /* 1.6.0 */
    var list = NABI.filter(function (n) { return ui.nabiF === 'all' || ui.nabiF === 'tl' || (ui.nabiF === 'ulul' && n.ulul); });
    var sel = ui.sel && NB[ui.sel] ? ui.sel : '';
    var tlSel = ui.sel && ui.sel.indexOf('tl:') === 0 && TL[ui.sel.slice(3)] ? ui.sel.slice(3) : '';
    var hintN = '<div class="hint">' + icon('scroll') + '<p>' + esc(T('Pilih seorang Nabi pada peta atau senarai.', 'Pick a Prophet on the map or in the list.')) + '</p></div>';
    var cards = list.map(function (n) {
      var i = NABI.indexOf(n) + 1;
      return '<button class="ncard' + (sel === n.id ? ' sel' : '') + '" data-nabi="' + n.id + '"><span class="no">' + i + '</span><span class="grow"><b>' + esc((n.rasul ? '' : T('Nabi ', 'Prophet ')) + n.n) + (n.ulul ? ' <em>' + esc(T('Ulul Azmi', 'Ulul Azm')) + '</em>' : '') + '</b><small>' + esc(P(n.place)) + '</small></span>' + icon('chev') + '</button>';
    }).join('');
    var chipsN = chips([{ id: 'all', t: T('Semua (25)', 'All (25)') }, { id: 'ulul', t: T('Ulul Azmi (5)', 'Ulul Azm (5)') }].concat(TLAIN.length ? [{ id: 'tl', t: T('Tokoh lain (' + TLAIN.length + ')', 'Other figures (' + TLAIN.length + ')') }] : []), ui.nabiF, 'data-nf');
    if (tlMode) {
      cards = tlCards(TLAIN);
      chipsN += '<p class="muted tlnote">' + esc(T('Tokoh lain dalam kisah para Nabi - bukan antara 25 Nabi dan Rasul. Disusun daripada "Kisah Para Nabi" (Ibnu Katsir); status kenabian sebahagiannya Khilaf.', 'Other figures in the stories of the Prophets - not among the 25 Prophets. Compiled from "Kisah Para Nabi" (Ibn Kathir); the prophethood of some is disputed.')) + '</p>';
    }
    var mapN = '<div class="' + (tlMode ? 'ndim' : '') + '">' + regionMap(tlMode ? '' : sel) + '</div>';
    var top = hero('hero-3-makkah-malam.jpg', T('Atlas para Nabi', 'Atlas of the Prophets'), T('25 Nabi dan Rasul', '25 Prophets and Messengers'), T('Yang disebut namanya dalam al-Quran, dari Nabi Adam a.s. hingga Nabi Muhammad ﷺ.', 'Those named in the Quran, from Adam to Muhammad ﷺ.'), 'short');
    if (isWide()) {
      /* 1.3.0: PC / iPad landscape - map left, names right, story below */
      return '<div class="page">' + top + '<div class="nlay"><div class="nmap">' + mapN + '</div><div class="nlist">' + chipsN + '<section class="ngrid nl' + (tlMode ? ' tl' : '') + '">' + cards + '</section></div></div>' +
        '<section class="ndet" id="nabiDet">' + (sel ? nabiDetail(NB[sel]) : tlSel ? tlDetail(TL[tlSel]) : hintN) + '</section>' + (popupMode() ? '' : tlSection()) + foot() + '</div>';
    }
    return '<div class="page">' + top + '<div class="split"><div class="main-col">' + mapN + chipsN + '<section class="ngrid' + (tlMode ? ' tl' : '') + '">' + cards + '</section>' + (popupMode() ? '' : tlSection()) + '</div>' +
      '<aside class="side" id="side">' + (sel ? nabiDetail(NB[sel]) : tlSel ? tlDetail(TL[tlSel]) : hintN) + '</aside></div>' + foot() + '</div>';
  }
  function pcardHtml(p) { return '<button class="pcard" data-pl="' + esc(p.id) + '">' + (p.f ? img(p.f, P(p.t)) : '<span class="mono">' + esc(p.e || '') + '</span>') + '<span>' + esc(P(p.t)) + '</span></button>'; }
  function nabiPlaces(id) {
    var ps = PLACES.filter(function (p) { return p.np && p.nb === id; });
    return ps.length ? '<h3>' + esc(T('Tempat berkaitan', 'Related places')) + '</h3><section class="pgrid np">' + ps.map(pcardHtml).join('') + '</section>' : '';
  }
  function nabiDetail(n) {
    var i = NABI.indexOf(n);
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(T('Nabi ke-', 'Prophet no. ') + (i + 1)) + '</span>' + (n.ulul ? '<span class="pill gold">' + esc(T('Ulul Azmi', 'Ulul Azm')) + '</span>' : '') + '</div>' +
      '<h2 id="sheetH">' + esc((n.rasul ? '' : T('Nabi ', 'Prophet ')) + n.n + (n.rasul ? '' : ' a.s.')) + '</h2>' + ((popupMode() || !isWide()) && n.lon != null ? regionMap(n.id, { mini: true }) : '') + '<p class="place">' + icon('pin') + esc(P(n.place)) + '</p><p class="lead2">' + esc(P(n.d)) + '</p>' +
      (NBL[n.id] ? '<h3>' + esc(T('Kisah', 'Story')) + '</h3>' + paras(lang() === 'en' ? NBL[n.id].en : NBL[n.id].bm) + lessons(lang() === 'en' ? NBL[n.id].len : NBL[n.id].lbm) : '') +
      notesInline(notesFor('nb', n.id, 'atlas'), T('Kisah penuh daripada Atlas', 'The full story from the Atlas')) +
      nbDeep(n.id) +
      notesLinks(BNOTES.filter(function (x) { return x.b !== 'atlas' && (x.nb || []).indexOf(n.id) >= 0; })) + nabiPlaces(n.id) + tlFor(n.id) + relikSec('nb', n.id) +
      (n.kh ? '<div class="khbox"><b>' + esc(T('Khilaf', 'Disputed')) + '</b> ' + esc(P(n.kh)) + '</div>' : '') +
      '<h3>' + esc(T('Rujukan al-Quran (terjemahan)', 'Quran references (translation)')) + '</h3><p class="src">' + esc(n.q.join(' · ')) + '</p>' +
      '<h3>' + esc(T('Rujukan buku', 'Book reference')) + '</h3><ul class="refs">' + bookRefLong({ b: 'atlas', p: String(n.p) }) + '</ul>' +
      (n.rasul ? '<a class="btn pri" href="#rasul">' + icon('star') + esc(T('Buka tab Rasulullah ﷺ', 'Open the Prophet ﷺ tab')) + '</a>' : '') +
      '<div class="row acts">' + bmBtn('nb:' + n.id) + '</div>' + noteBox('nb:' + n.id) +
      '<div class="row pn">' + (NABI[i - 1] ? '<button class="btn sm" data-nabi="' + NABI[i - 1].id + '">‹ ' + esc(NABI[i - 1].n) + '</button>' : '<span></span>') + (NABI[i + 1] ? '<button class="btn sm" data-nabi="' + NABI[i + 1].id + '">' + esc(NABI[i + 1].n) + ' ›</button>' : '') + '</div></article>';
  }

  /* 1.5.0: in-depth study for a Prophet (format B, from Kisah Para Nabi - Ibnu Katsir), shown like an event study */
  function nbDeep(id) {
    var d = NBDEEP[id]; if (!d) return '';
    var secs = both(d), faq = d.faq ? both(d.faq) : [];
    return '<details class="deep nbdeep"><summary><h3 class="dh">' + icon('book') + esc(T('Kajian mendalam', 'In-depth study')) + ' <small>' + esc(secs.length + ' ' + T('bahagian', 'sections') + (faq.length ? ' · ' + faq.length + ' FAQ' : '')) + '</small></h3></summary>' +
      secs.map(function (s) { return '<h4>' + esc(s.h) + '</h4>' + paras(s.p); }).join('') +
      (faq.length ? '<h3>' + esc(T('Soalan lazim (FAQ)', 'Frequently asked questions')) + '</h3><div class="faq">' + faq.map(function (q) { return '<details><summary>' + esc(q[0]) + '</summary><p class="body">' + esc(q[1]) + '</p></details>'; }).join('') + '</div>' : '') +
      (d.refs && d.refs.length ? '<p class="src">' + esc(T('Sumber kajian: ', 'Sources: ') + d.refs.map(function (r) { return bkName(r.b) + ', ' + T('hlm. ', 'pp. ') + r.p; }).join(' · ')) + '</p>' : '') + '</details>';
  }
  /* 1.5.0: "Tokoh lain dalam kisah para Nabi" - figures who are NOT among the 25 Prophets (Khidir, Uzair, Thalut ...) */
  function tlCards(list) {
    return list.map(function (x) { return '<button class="ncard tcard' + (ui.sel === 'tl:' + x.id ? ' sel' : '') + '" data-tl="' + esc(x.id) + '"><span class="no">' + icon('users') + '</span><span class="grow"><b>' + esc(P(x.n)) + '</b><small>' + esc(P(x.st)) + '</small></span>' + icon('chev') + '</button>'; }).join('');
  }
  function tlSection() {
    if (!TLAIN.length) return '';
    return '<section class="tlain"><h3>' + esc(T('Tokoh lain dalam kisah para Nabi', 'Other figures in the stories of the Prophets')) + '</h3><p class="muted">' + esc(T('Bukan antara 25 Nabi dan Rasul yang wajib diketahui. Disusun daripada "Kisah Para Nabi" (Ibnu Katsir); status kenabian sebahagiannya Khilaf.', 'Not among the 25 Prophets and Messengers. Compiled from "Kisah Para Nabi" (Ibn Kathir); the prophethood of some of them is disputed.')) + '</p><div class="ngrid tl">' + tlCards(TLAIN) + '</div></section>';
  }
  function tlFor(nb) {
    var l = TLAIN.filter(function (x) { return (x.nb || []).indexOf(nb) >= 0; });
    return l.length ? '<h3>' + esc(T('Tokoh lain yang berkaitan', 'Related figures')) + '</h3><div class="ngrid tl">' + tlCards(l) + '</div>' : '';
  }
  function tlDetail(x) {
    if (!x) return '';
    return '<article class="detail">' + (x.f ? '<div class="dimg">' + img(x.f, P(x.n)) + '</div>' : '') + '<div class="dmeta"><span class="pill gold">' + esc(T('Bukan antara 25 Nabi', 'Not one of the 25 Prophets')) + '</span>' + (x.era ? '<span class="pill">' + esc(P(x.era)) + '</span>' : '') + '</div>' +
      '<h2 id="sheetH">' + esc(P(x.n)) + '</h2><p class="lead2">' + esc(P(x.d)) + '</p><p class="place">' + esc(P(x.st)) + '</p>' +
      '<h3>' + esc(T('Kisah', 'Story')) + '</h3>' + paras(lang() === 'en' ? x.en : x.bm) + lessons(lang() === 'en' ? x.len : x.lbm) +
      (x.kh ? '<div class="khbox"><b>' + esc(T('Khilaf', 'Disputed')) + '</b> ' + esc(P(x.kh)) + '</div>' : '') +
      ((x.nb || []).filter(function (id) { return NB[id]; }).length ? '<h3>' + esc(T('Nabi berkaitan', 'Related Prophets')) + '</h3><div class="row">' + x.nb.filter(function (id) { return NB[id]; }).map(function (id) { return '<button class="btn sm" data-nabi="' + id + '">' + esc(T('Nabi ', 'Prophet ') + NB[id].n) + '</button>'; }).join('') + '</div>' : '') +
      relikSec('tl', x.id) +
      (x.refs && x.refs.length ? '<h3>' + esc(T('Rujukan buku', 'Book reference')) + '</h3><ul class="refs">' + x.refs.map(bookRefLong).join('') + '</ul>' : '') +
      '<div class="row acts">' + bmBtn('tl:' + x.id) + '</div>' + noteBox('tl:' + x.id) + '</article>';
  }

  /* ----- Tokoh (Sahabat) ----- */
  function initials(n) { return n.replace(/\b(bin|binti|Al-|Ash-|Az-|Abu)\b/g, '').split(/[\s-]+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join(''); }
  function pageTokoh() {
    var q = ui.tokQ.toLowerCase().trim();
    var list = SAHABAT.filter(function (s) { return !s.kt && (!q || (s.n + ' ' + s.tag).toLowerCase().indexOf(q) >= 0); });
    var nBase = SAHABAT.filter(function (s) { return !s.kt; }).length;   /* 1.9.0: Kelengkapan Tarikh figures are listed in their own section below */
    var ktl = SAHABAT.filter(function (s) { return s.kt && (!q || (s.n + ' ' + s.tag + ' ' + P(s.tg)).toLowerCase().indexOf(q) >= 0); });
    function ktCard(s) { return '<button class="scard kt' + (ui.sel === s.id ? ' sel' : '') + '" data-sh="' + s.id + '"><span class="no">' + esc(ktIni(s.n)) + '</span><span class="grow"><b>' + esc(s.n) + '</b><small>' + esc(P(s.tg)) + '</small></span></button>'; }
    var ktSec = ['sahabat', 'lain'].map(function (k) {
      var l = ktl.filter(function (s) { return (s.kind || 'sahabat') === k; }); if (!l.length) return '';
      return '<h3 class="slg">' + esc(k === 'lain' ? T('Tokoh lain zaman Rasulullah ﷺ', 'Other figures of the Prophet\'s ﷺ time') : T('Sahabat', 'Companions')) + ' <small>' + l.length + '</small></h3><section class="sgrid">' + l.map(ktCard).join('') + '</section>';
    }).join('');
    return '<div class="page">' + hero('tempat-uhud.jpg', T('Tokoh', 'Figures'), T('Sahabat Rasulullah ﷺ', 'Companions of the Prophet ﷺ'), T(nBase + ' Sahabat mengikut buku "Biografi 60 Sahabat Nabi" (Khalid Muhammad Khalid).', nBase + ' Companions following "Biografi 60 Sahabat Nabi" (Khalid Muhammad Khalid).') + (SAHABAT.length > nBase ? ' ' + T('Tambahan ' + (SAHABAT.length - nBase) + ' tokoh daripada Kelengkapan Tarikh.', 'Plus ' + (SAHABAT.length - nBase) + ' figures from Kelengkapan Tarikh.') : ''), 'short') +
      '<div class="split r13"><div class="main-col"><div class="searchrow">' + icon('search') + '<input id="tokQ" type="search" value="' + esc(ui.tokQ) + '" placeholder="' + esc(T('Cari nama sahabat…', 'Search a companion…')) + '" aria-label="' + esc(T('Cari sahabat', 'Search companions')) + '"></div>' +
      '<section class="sgrid">' + list.map(function (s) {
        return '<button class="scard' + (ui.sel === s.id ? ' sel' : '') + '" data-sh="' + s.id + '"><span class="no">' + s.no + '</span><span class="grow"><b>' + esc(s.n) + '</b></span></button>';
      }).join('') + '</section><p class="muted">' + esc(T('Susunan dan halaman ikut Daftar Isi buku; biografi ditulis semula oleh penyusun. Tiada gambar wajah - hanya monogram.', 'Order and pages follow the book\'s contents; biographies rewritten by the compiler. No faces are shown - monograms only.')) + '</p>' +
      (ktSec ? '<h2 class="sec">' + esc(T('Tokoh daripada Kelengkapan Tarikh', 'Figures from Kelengkapan Tarikh')) + ' <small>' + ktl.length + '</small></h2>' + ktSec + '<p class="muted">' + esc(T('Kad tambahan 1.9.0 daripada Kelengkapan Tarikh (K.H. Moenawar Chalil), ditulis semula oleh penyusun.', 'Extra cards (1.9.0) from Kelengkapan Tarikh (K.H. Moenawar Chalil), rewritten by the compiler.')) + '</p>' : '') + '</div>' +
      '<aside class="side" id="side">' + (ui.sel && SH[ui.sel] ? shDetail(SH[ui.sel]) : '<div class="hint">' + icon('users') + '<p>' + esc(T('Pilih seorang Sahabat.', 'Pick a Companion.')) + '</p></div>') + '</aside></div>' + foot() + '</div>';
  }
  function shSub(s) {
    var b = SHB[s.id]; if (!b) return s.tag;
    var t = (lang() === 'en' ? b.en : b.bm)[0] || '', i = t.search(/[.;]\s/);
    t = i > 20 ? t.slice(0, i + 1) : t;
    return t.length > 120 ? t.slice(0, 117) + '…' : t;
  }
  function shDetail(s) {
    var words = s.n.split(/\s+/).filter(function (w) { return w.length > 2 && !/^(bin|binti|Al-.*|Abu)$/i.test(w); });
    var key = words[0] || s.n;
    var rel = SIRAH.filter(function (e) { var t = (P(e.t) + ' ' + P(e.d)); return key.length > 3 && new RegExp('\\b' + key.replace(/[^A-Za-z']/g, '') + '\\b', 'i').test(t); }).slice(0, 6);
    if (s.kt) return ktTokoh(s, rel);   /* 1.9.0 */
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(T('Bab ', 'Chapter ') + s.no) + '</span></div><h2 id="sheetH">' + esc(s.n) + '</h2>' +
      '<blockquote>' + esc(s.tag) + '<cite>' + esc(T('Judul bab dalam buku', 'Chapter title in the book')) + '</cite></blockquote>' +
      (SHB[s.id] ? '<h3>' + esc(T('Biografi ringkas', 'Short biography')) + '</h3>' + paras(lang() === 'en' ? SHB[s.id].en : SHB[s.id].bm) + lessons(lang() === 'en' ? SHB[s.id].len : SHB[s.id].lbm) : '') +
      notesInline(notesFor('sh', s.id, 'sahabat'), T('Biografi penuh (Biografi 60 Sahabat Nabi)', 'Full biography (Biografi 60 Sahabat Nabi)')) +
      ktLain('sh', s.id) + ktMore(KTT[s.id]) +   /* 1.9.0 */
      notesLinks(BNOTES.filter(function (x) { return x.b !== 'sahabat' && (x.sh || []).indexOf(s.id) >= 0; })) +
      '<h3>' + esc(T('Rujukan buku', 'Book reference')) + '</h3><ul class="refs">' + bookRefLong({ b: 'sahabat', p: String(s.p) }) + '</ul>' +
      (rel.length ? '<h3>' + esc(T('Disebut dalam garis masa', 'Mentioned in the timeline')) + '</h3><ul class="mini">' + rel.map(function (e) { return '<li><button data-ev="' + e.id + '" data-go="rasul"><span>' + esc(e.h) + '</span>' + esc(P(e.t)) + '</button></li>'; }).join('') + '</ul>' : '') +
      '<div class="row acts">' + bmBtn('sh:' + s.id) + '</div>' + noteBox('sh:' + s.id) + '</article>';
  }

  /* 1.9.0: two-letter monogram for the Kelengkapan Tarikh figures (no faces) */
  function ktIni(n) {
    var w = String(n || '').replace(/\s*\(.*?\)/g, '').replace(/,.*$/, '').split(/\s+/).filter(function (x) { return x && !/^(bin|binti|ibnu|ibn|al-|an-|ar-|as-|asy-|adh-|ad-|at-|az-)$/i.test(x); });
    return w.slice(0, 2).map(function (x) { return x.replace(/^(al|an|ar|as|asy|adh|ad|at|az)-/i, '').replace(/^['\u2019]/, '').charAt(0).toUpperCase(); }).join('');
  }
  /* 1.9.0: card of a figure added from Kelengkapan Tarikh (same popup, bookmark and note keys as the Sahabat: sh:<id>) */
  function ktTokoh(s, rel) {
    var b = SHB[s.id] || {};
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(s.kind === 'lain' ? T('Tokoh zaman Rasulullah ﷺ', 'Figure of the Prophet\'s ﷺ time') : T('Sahabat', 'Companion')) + '</span><span class="pill new19">' + esc(T('Baharu 1.9', 'New 1.9')) + '</span></div>' +
      '<h2 id="sheetH">' + esc(s.n) + '</h2><p class="lead2">' + esc(P(s.tg)) + '</p>' +
      paras(lang() === 'en' ? (b.en || b.bm) : b.bm) +
      (s.kh ? '<div class="khbox"><b>' + esc(T('Khilaf', 'Disputed')) + '</b> ' + esc(P(s.kh)) + '</div>' : '') +
      ktLain('sh', s.id) + ktMore(KTT[s.id]) +
      '<h3>' + esc(T('Rujukan buku', 'Book reference')) + '</h3><ul class="refs">' + (s.refs || []).map(function (r) { return bookRefLong({ b: 'kt', j: r.j, bab: r.bab, p: r.p }); }).join('') + '</ul>' +
      (rel.length ? '<h3>' + esc(T('Disebut dalam garis masa', 'Mentioned in the timeline')) + '</h3><ul class="mini">' + rel.map(function (e) { return '<li><button data-ev="' + e.id + '" data-go="rasul"><span>' + esc(e.h) + '</span>' + esc(P(e.t)) + '</button></li>'; }).join('') + '</ul>' : '') +
      '<div class="row acts">' + bmBtn('sh:' + s.id) + '</div>' + noteBox('sh:' + s.id) + '</article>';
  }

  /* ----- Peta ----- */
  function pagePeta() {
    var maps = [{ id: 'nabi', t: T('Para Nabi', 'Prophets') }, { id: 'saudi', t: T('Arab Saudi', 'Saudi Arabia') }, { id: 'makkah', t: 'Makkah' }, { id: 'madinah', t: 'Madinah' }, { id: 'hijrah', t: T('Hijrah', 'Hijrah') }, { id: 'asal', t: T('Peta asal (Atlas)', 'Original maps (Atlas)') }];
    var body = ui.map === 'nabi' ? regionMap('') : ui.map === 'asal' ? srcPages() : imgMap(ui.map, { numbers: ui.map === 'hijrah', label: ui.map });
    var regs = (W.ZREG || []).filter(function (r) { return r.id !== 'hijrah'; });
    return '<div class="page">' + hero('hero-1-kaabah.jpg', T('Peta', 'Maps'), T('Peta & tempat bersejarah', 'Maps & historic places'), T(PLACES.filter(function (p) { return !p.np; }).length + ' tempat dengan foto, daripada Teman Umrah.', PLACES.filter(function (p) { return !p.np; }).length + ' places with photos, from Teman Umrah.'), 'short') +
      chips(maps, ui.map, 'data-map') + body +
      regs.map(function (r) {
        var grps = (W.ZGRP || []).filter(function (g) { return g.reg === r.id; }).map(function (g) { return g.id; });
        var ps = PLACES.filter(function (p) { return grps.indexOf(p.grp) >= 0; });
        if (!ps.length) return '';
        return '<h2 class="sec">' + esc((r.e || '') + ' ' + P(r.t)) + ' <small>' + ps.length + '</small></h2><section class="pgrid">' + ps.map(function (p) {
          return '<button class="pcard" data-pl="' + esc(p.id) + '">' + (p.f ? img(p.f, P(p.t)) : '<span class="mono">' + esc(p.e || '') + '</span>') + '<span>' + esc(P(p.t)) + '</span></button>';
        }).join('') + '</section>';
      }).join('') + npSection() + foot() + '</div>';
  }
  function npSection() {
    var nps = PLACES.filter(function (p) { return p.np; }); if (!nps.length) return '';
    return '<h2 class="sec">📜 ' + esc(T('Tempat Para Nabi', 'Places of the Prophets')) + ' <small>' + nps.length + '</small></h2>' + NABI.map(function (n) {
      var ps = nps.filter(function (p) { return p.nb === n.id; }); if (!ps.length) return '';
      return '<h3 class="slg">' + esc((n.rasul ? '' : T('Nabi ', 'Prophet ')) + n.n) + '</h3><section class="pgrid">' + ps.map(pcardHtml).join('') + '</section>';
    }).join('');
  }
  function srcPages() {
    return '<section class="srcgrid">' + (W.SOURCE_PAGES || []).map(function (s, i) {
      return '<button class="srcp" data-src="' + i + '"><img src="' + esc(s.img) + '" alt="' + esc(P(s.t)) + '" loading="lazy"><span><b>' + esc(P(s.t)) + '</b><small>Atlas, ' + esc(T('hlm. ', 'p. ') + s.p) + '</small></span></button>';
    }).join('') + '</section><p class="muted">' + esc(T('Halaman asal daripada buku Atlas Sejarah Perjalanan Nabi dan Rasul (Sami bin Abdullah al-Maghluts) - untuk rujukan peribadi sahaja.', 'Original pages from the Atlas (Sami ibn Abdullah al-Maghluth) - for personal reference only.')) + '</p>';
  }

  /* ===== 1.6.0: Peta Perjalanan with three buttons (Peta Arab Saudi / Jalan Hijrah / Perjalanan lain) ===== */
  function rasulPeta2() {
    var H = W.HIJRAH || { steps: [] };
    var jr = ['saudi', 'hijrah', 'lain'].indexOf(ui.jr) >= 0 ? ui.jr : 'hijrah';
    var bar = '<div class="jrbar">' + chips([{ id: 'saudi', t: T('Peta Arab Saudi', 'Map of Saudi Arabia') }, { id: 'hijrah', t: T('Jalan Hijrah', 'The Hijrah route') }, { id: 'lain', t: T('Perjalanan lain', 'Other journeys') }], jr, 'data-jr') + '</div>';
    if (jr === 'saudi') return bar + '<h2 class="sec">' + esc(T('Peta Arab Saudi', 'Map of Saudi Arabia')) + '</h2>' + imgMap('saudi', { label: 'Saudi' });
    if (jr === 'lain') {
      var j = [['taif', T('Perjalanan ke Taif', 'Journey to Taif')], ['isra', T('Isra\' dan Mi\'raj', 'The Night Journey')], ['hudaibiah', T('Perjanjian Hudaibiah', 'Treaty of Hudaybiyah')], ['wada', T('Haji Wada\'', 'Farewell Hajj')]];
      return bar + '<h2 class="sec">' + esc(T('Perjalanan lain', 'Other journeys')) + '</h2><section class="wars jr">' + j.map(function (x) {
        var e = EV[x[0]]; if (!e) return '';
        var f = BATTLE_IMG[e.id] || ((e.z || []).map(function (z) { return PL[z] && PL[z].f; }).filter(Boolean)[0]);
        return '<button class="war" data-ev="' + e.id + '">' + (f ? img(f, x[1]) : '<div class="mono">' + esc(e.ce) + '</div>') + '<span class="tt"><b>' + esc(x[1]) + '</b><small>' + esc(e.h + ' · ' + e.ce) + '</small></span></button>';
      }).join('') + '</section>';
    }
    return bar + '<div class="split"><div class="main-col"><h2 class="sec">' + esc(T('Jalan Hijrah, 622M', 'The Hijrah route, 622 CE')) + '</h2><p class="lead">' + esc(P(H.intro)) + '</p>' +
      imgMap('hijrah', { numbers: true, label: 'Hijrah', caption: T('Peta Hijrah (Teman Umrah). Laluan ialah anggaran ahli sirah.', 'Hijrah map (Teman Umrah). The route is the seerah scholars\' estimate.') }) + '</div>' +
      '<aside class="side static"><h3>' + esc(T('Hentian perjalanan', 'Stops on the way')) + '</h3><ol class="steps">' + H.steps.map(function (st, i) { return '<li><span class="n">' + (i + 1) + '</span><div><b>' + esc((st.e || '') + ' ' + P(st.t)) + '</b><p>' + esc(P(st.d)) + '</p></div></li>'; }).join('') + '</ol>' +
      (H.lesson ? '<h3>' + esc(T('Pengajaran', 'Lessons')) + '</h3><ul class="lessons">' + H.lesson.map(function (l) { return '<li>' + esc(P(l)) + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="src">' + esc(bookRef({ b: 'bio', bab: 4, p: '108–148' })) + '</p></aside></div>';
  }

  /* ===== 1.6.0: Peta & tempat bersejarah - group buttons, one drawn map, red circle on the place you tap =====
     First tap on a place: red circle at its approximate location (the map zooms to it). Second tap: the detail popup. */
  var PMAPS = W.PLACE_MAPS || {}, PXY = W.PLACE_XY || {}, PGRP = {}, pmVB = null;
  (W.PLACE_GROUPS || []).forEach(function (g) { PGRP[g.id] = g; });
  function pxy(p) {
    if (!p) return null;
    if (p.np || (p.kt && !PXY[p.id] && p.lon != null)) {   /* 1.9.0: Kelengkapan Tarikh places outside the drawn maps go on the Prophets map */
      if (p.lon == null) return null;
      var lon = Math.max(28.4, Math.min(59.6, p.lon)), lat = Math.max(15.2, Math.min(37.7, p.lat)), q = xy(lon, lat);
      return { m: 'nabi', p: [[+q[0], +q[1]]], r: 9, z: 420, out: lon !== p.lon || lat !== p.lat, est: p.kt ? 1 : 0 };
    }
    var a = PXY[p.id];
    return a && PMAPS[a.m] ? a : null;
  }
  function pmBox(a, m) {
    var z = a.z == null || a.z < 0 ? Math.round(m.W * .62) : a.z;
    if (!z || z >= m.W) return [0, 0, m.W, m.H];
    var xs = a.p.map(function (q) { return q[0]; }), ys = a.p.map(function (q) { return q[1]; });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), r = (a.r || 20) * 2.2;
    z = Math.max(z, x1 - x0 + r * 2, (y1 - y0 + r * 2) * m.W / m.H);
    if (z >= m.W) return [0, 0, m.W, m.H];
    var h = z * m.H / m.W, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    return [Math.round(Math.min(Math.max(0, cx - z / 2), m.W - z)), Math.round(Math.min(Math.max(0, cy - h / 2), m.H - h)), Math.round(z), Math.round(h)];
  }
  function regionBare() {
    return regionMap('', { bare: true }).replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>[\s\S]*$/, '')
      .replace(/ data-nabi="[^"]*"/g, '').replace(/ tabindex="0" role="button"/g, '').replace(/class="vpin/g, 'class="vpin bare');
  }
  function placeMap(mk, sel) {
    var m = PMAPS[mk]; if (!m) return '';
    var en = lang() === 'en', g = PGRP[ui.pg] || {};
    var sp = sel && PL[sel] ? PL[sel] : null, on = sp ? pxy(sp) : null; if (on && on.m !== mk) on = null;
    var vb = on ? pmBox(on, m) : [0, 0, m.W, m.H], w = vb[2];
    function f(v) { return (v * w / 900).toFixed(2); }
    var base = m.vec ? regionBare() : '<image href="foto/' + esc(m.img) + '" x="0" y="0" width="' + m.W + '" height="' + m.H + '" preserveAspectRatio="none"/>';
    var areas = (m.areas || []).map(function (a) {
      var fs = (a[6] * Math.sqrt(w / m.W)).toFixed(1);
      return '<text class="area ' + a[5] + '" x="' + a[2] + '" y="' + a[3] + '" font-size="' + fs + '" text-anchor="middle"' + (a[4] ? ' transform="rotate(' + a[4] + ' ' + a[2] + ' ' + a[3] + ')"' : '') + '>' + esc(en ? a[1] : a[0]) + '</text>';
    }).join('');
    var ctx = (m.ctx || []).map(function (c) {
      return '<g class="pctx"><circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + f(4) + '"/><text x="' + (c[0] + +f(8)) + '" y="' + (c[1] + +f(5)) + '" font-size="' + f(15) + '" stroke-width="' + f(4) + '">' + esc(en ? c[3] : c[2]) + '</text></g>';
    }).join('');
    var list = PLACES.filter(function (p) { var q = pxy(p); return q && q.m === mk && (!q.est || ui.pEst !== false || sel === p.id); });   /* 1.9.0: estimated pins can be hidden */
    var dots = list.map(function (p) {
      var q = pxy(p), nm = P(p.t);
      return q.p.map(function (pt) {
        return '<g class="pdot' + (q.est ? ' est' : '') + (sel === p.id ? ' on' : '') + '" data-pp="' + esc(p.id) + '" tabindex="0" role="button" aria-label="' + esc(nm) + '"><circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + f(6.5) + '" stroke-width="' + f(2.2) + '"/><title>' + esc(nm) + '</title></g>';
      }).join('');
    }).join('');
    var ring = '';
    if (on) {
      var rr = Math.max(on.r || 0, +f(17)), nm2 = P(sp.t).split(/\s[—–]\s/)[0], fs2 = +f(23);
      ring = on.p.map(function (pt) {
        return '<circle class="pring" cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + rr.toFixed(1) + '" stroke-width="' + f(3.5) + '"/><circle class="ppulse" cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + rr.toFixed(1) + '" stroke-width="' + f(3) + '"/>';
      }).join('');
      var p0 = on.p[0], lw = nm2.length * fs2 * .56, right = p0[0] + rr + fs2 * .4 + lw < vb[0] + vb[2] - fs2 * .3;
      var ly = Math.min(Math.max(p0[1] + fs2 * .35, vb[1] + fs2 * 1.2), vb[1] + vb[3] - fs2 * .5);
      ring += '<text class="pmlab" x="' + (right ? p0[0] + rr + fs2 * .4 : p0[0] - rr - fs2 * .4).toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + (right ? 'start' : 'end') + '" font-size="' + fs2.toFixed(1) + '" stroke-width="' + f(6) + '">' + esc(nm2) + '</text>';
    }
    var from = pmVB && pmVB.mk === mk ? pmVB.vb : null;
    var shown = from && from.join() !== vb.join() ? from : vb;
    var views = (g.maps || []).slice(); if (views.indexOf(mk) < 0) views.push(mk);
    var vbtn = views.length > 1 ? '<div class="pmv seg2">' + views.map(function (v) { return '<button class="' + (v === mk ? 'on' : '') + '" data-pv="' + v + '">' + esc(P(PMAPS[v].t)) + '</button>'; }).join('') + '</div>'
      : '<div class="pmv"><b class="pmt">' + esc(P(m.t)) + '</b></div>';
    var cap = sp ? '<span class="pmsel">' + icon('pin') + '<span><b>' + esc(P(sp.t)) + '</b><small>' + esc(on ? (on.est ? T('Pin anggaran penyusun (Kelengkapan Tarikh) - perlu disahkan.', 'Compiler\'s estimated pin (Kelengkapan Tarikh) - to be verified.') + (on.out ? ' ' + T('Di luar bingkai peta - ditunjukkan di tepi peta.', 'Outside the map frame - shown at the edge.') : '') : on.out ? T('Di luar bingkai peta - ditunjukkan di tepi peta.', 'Outside the map frame - shown at the edge.') : T('Lokasi anggaran (bukan ukuran tepat).', 'Approximate location (not surveyed).')) : T('Tempat ini pada peta lain - tekan butang peta di atas.', 'This place is on another map - tap a map button above.')) + '</small></span></span>' +
        '<span class="pmbtn"><button class="btn sm pri" data-pl="' + esc(sp.id) + '">' + icon('book') + esc(T('Baca butiran', 'Read details')) + '</button><button class="btn sm" data-pz="1">' + icon('map') + esc(T('Lihat penuh', 'Full map')) + '</button></span>'
      : '<span class="muted">' + esc(T('Tekan mana-mana tempat (senarai atau titik pada peta) untuk melihat lokasinya. Tekan sekali lagi untuk membaca butiran.', 'Tap any place (in the list or a dot on the map) to see where it is. Tap it again to read the details.')) + '</span>';
    return '<figure class="pmap' + (m.vec ? ' vec' : '') + '" data-mk="' + mk + '">' + vbtn +
      '<div class="pmwrap" style="--ar:' + (m.W / m.H).toFixed(3) + '"><svg viewBox="' + shown.join(' ') + '" data-vb="' + vb.join(' ') + '" role="img" aria-label="' + esc(P(m.t)) + '">' + base + areas + ctx + dots + ring + '</svg></div>' +
      '<figcaption class="pmcap">' + cap + '</figcaption>' +
      '<p class="pmsrc">' + esc(m.vec ? T('Peta dilukis semula oleh penyusun berdasarkan Atlas.', 'Map redrawn by the compiler from the Atlas.') : m.plan || /taif/.test(m.img) ? T('Lukisan skematik oleh penyusun, gaya peta Teman Umrah - bukan skala tepat.', 'Schematic drawing by the compiler, in the Teman Umrah map style - not to scale.') : T('Peta daripada Teman Umrah. Kedudukan anggaran.', 'Map from Teman Umrah. Positions are approximate.')) + '</p></figure>';
  }
  function pmAnim() {
    var s = document.querySelector('.pmap svg'); if (!s) return;
    var mk = s.closest('.pmap').getAttribute('data-mk');
    var to = s.getAttribute('data-vb').split(' ').map(Number), fr = s.getAttribute('viewBox').split(' ').map(Number);
    pmVB = { mk: mk, vb: to };
    if (to.join() === fr.join()) return;
    if (W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches) { s.setAttribute('viewBox', to.join(' ')); return; }
    var t0 = null, D = 520;
    function step(ts) {
      if (!t0) t0 = ts; var u = Math.min(1, (ts - t0) / D), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      s.setAttribute('viewBox', fr.map(function (v, i) { return (v + (to[i] - v) * e).toFixed(1); }).join(' '));
      if (u < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function pmRefresh() {
    var fig = document.querySelector('.pmap'); if (!fig) { render(true); return; }
    fig.outerHTML = placeMap(ui.pv, ui.pp); pmAnim();
    [].forEach.call(document.querySelectorAll('.pllist [data-pp]'), function (x) { x.classList.toggle('sel', x.getAttribute('data-pp') === ui.pp); });
  }
  function pcard2(p) {
    return '<button class="pcard' + (ui.pp === p.id ? ' sel' : '') + '" data-pp="' + esc(p.id) + '">' + (p.f ? img(p.f, P(p.t)) : '<span class="mono">' + esc(p.e || '') + '</span>') + '<span>' + esc(P(p.t)) + '</span></button>';
  }
  function pagePeta2() {
    var G = W.PLACE_GROUPS || []; if (!G.length || !PMAPS) return pagePeta();
    var g = PGRP[ui.pg] || G[0]; ui.pg = g.id;
    if (!ui.pv || !PMAPS[ui.pv]) ui.pv = g.maps[0];
    if (ui.pp && !PL[ui.pp]) ui.pp = '';
    var tu = PLACES.filter(function (p) { return !p.np && !p.kt; }).length, npn = PLACES.filter(function (p) { return p.np; }).length, ktn = PLACES.filter(function (p) { return p.kt; }).length;   /* 1.9.0 */
    function cnt(x) { return x.np ? npn : PLACES.filter(function (p) { return !p.np && x.grps.indexOf(p.grp) >= 0; }).length; }
    var zg = {}; (W.ZGRP || []).forEach(function (z) { zg[z.id] = z; });
    var secs = g.np ? NABI.map(function (n) {
      var ps = PLACES.filter(function (p) { return p.np && p.nb === n.id; }); if (!ps.length) return '';
      return '<h3 class="slg">' + esc((n.rasul ? '' : T('Nabi ', 'Prophet ')) + n.n) + ' <small>' + ps.length + '</small></h3><section class="pgrid">' + ps.map(pcard2).join('') + '</section>';
    }).join('') : g.grps.map(function (id) {
      var ps = PLACES.filter(function (p) { return !p.np && p.grp === id; }); if (!ps.length) return '';
      var z = zg[id] || { t: id };
      return '<h3 class="slg">' + esc((z.e ? z.e + ' ' : '') + P(z.t)) + ' <small>' + ps.length + '</small></h3><section class="pgrid">' + ps.map(pcard2).join('') + '</section>';
    }).join('');
    return '<div class="page">' + hero('hero-1-kaabah.jpg', T('Peta', 'Maps'), T('Peta & tempat bersejarah', 'Maps & historic places'), T(tu + ' tempat dengan foto daripada Teman Umrah, ' + npn + ' tempat para Nabi daripada Atlas' + (ktn ? ', dan ' + ktn + ' tempat daripada Kelengkapan Tarikh (pin anggaran)' : '') + '.', tu + ' places with photos from Teman Umrah, ' + npn + ' places of the Prophets from the Atlas' + (ktn ? ', and ' + ktn + ' places from Kelengkapan Tarikh (estimated pins)' : '') + '.'), 'short') +
      chips(G.map(function (x) { return { id: x.id, t: (x.e ? x.e + ' ' : '') + P(x.t) + ' (' + cnt(x) + ')' }; }), g.id, 'data-pg') +
      '<div class="plx"><div class="plmap">' + placeMap(ui.pv, ui.pp) + '</div><div class="pllist">' + secs + '</div></div>' +
      '<div class="row pasal"><button class="btn sm' + (ui.pAsal ? ' pri' : '') + '" data-pasal="1" aria-pressed="' + !!ui.pAsal + '">' + icon('map') + esc(T('Peta asal (Atlas)', 'Original maps (Atlas)')) + '</button>' +
      (ktn ? '<button class="btn sm' + (ui.pEst !== false ? ' pri' : '') + '" data-pest="1" aria-pressed="' + (ui.pEst !== false) + '">' + icon('pin') + esc(T('Pin anggaran', 'Estimated pins')) + '</button>' : '') + '</div>' + (ui.pAsal ? srcPages() : '') + foot() + '</div>';
  }
  function plDetail(p) {
    var evs = SIRAH.filter(function (e) { return (e.z || []).indexOf(p.id) >= 0; });
    return '<article class="detail">' + (p.f ? '<div class="dimg">' + img(p.f, P(p.t)) + '</div>' : '') + '<h2 id="sheetH">' + esc((p.e || '') + ' ' + P(p.t)) + '</h2>' +
      (p.lead ? '<p class="body">' + esc(P(p.lead)) + '</p>' : '') +
      (p.quick ? '<dl class="quick">' + p.quick.map(function (q) { return '<div><dt>' + esc((q[0] || '') + ' ' + P(q[1])) + '</dt><dd>' + esc(P(q[2])) + '</dd></div>'; }).join('') + '</dl>' : '') +
      (p.story ? '<h3>' + esc(T('Kisah', 'Story')) + '</h3><ol class="story">' + p.story.map(function (s) { return '<li>' + esc(P(s)) + '</li>'; }).join('') + '</ol>' : '') +
      (evs.length ? '<h3>' + esc(T('Peristiwa di sini', 'Events here')) + '</h3><ul class="mini">' + evs.map(function (e) { return '<li><button data-ev="' + e.id + '" data-go="rasul"><span>' + esc(e.h) + '</span>' + esc(P(e.t)) + '</button></li>'; }).join('') + '</ul>' : '') +
      (p.np ? (p.kh ? '<div class="khbox"><b>' + esc(T('Khilaf', 'Disputed')) + '</b> ' + esc(P(p.kh)) + '</div>' : '') +
        (NB[p.nb] ? '<button class="btn sm" data-nabi="' + esc(p.nb) + '">' + icon('scroll') + esc(T('Kisah Nabi ', 'Story of Prophet ') + NB[p.nb].n) + '</button>' : '') +
        '<p class="src">' + esc(T('Sumber: Atlas Sejarah Perjalanan Nabi dan Rasul, ', 'Source: Atlas Sejarah Perjalanan Nabi dan Rasul, ') + (p.refs || []).map(function (r) { return T('hlm. ', 'pp. ') + r.p; }).join(', ') + T('. Ditulis semula oleh penyusun.', '. Rewritten by the compiler.')) + '</p>'
      : p.kt ? '<p class="src">' + esc(T('Sumber: ', 'Source: ') + ktSrc(p) + (pxy(p) ? T('. Ditulis semula oleh penyusun. Kedudukan pin ialah anggaran penyusun, perlu disahkan.', '. Rewritten by the compiler. The pin position is the compiler\'s estimate, to be verified.') : T('. Ditulis semula oleh penyusun. Tiada pin: lokasinya belum dapat ditentukan.', '. Rewritten by the compiler. No pin: its location could not be determined.'))) + '</p>'   /* 1.9.0 */
      : '<p class="src">' + esc(T('Sumber: Teman Umrah (Aziz Mohamad). Kredit foto dalam Perpustakaan.', 'Source: Teman Umrah (Aziz Mohamad). Photo credits in the Library.')) + '</p>') +
      ktLain('pl', p.id) + ktMore(KTPA[p.id]) +
      '<div class="row acts">' + bmBtn('pl:' + p.id) + '</div></article>';
  }

  /* ----- Perpustakaan ----- */
  function pagePustaka() {
    var cred = W.FOTO_CREDIT || [];
    return '<div class="page"><h1 class="ph">' + esc(T('Perpustakaan', 'Library')) + '</h1><p class="lead">' + esc(T(BOOKS.length + ' buku sumber Atlas Sirah. Kandungan app ditulis semula oleh penyusun, dan setiap topik menyebut buku serta halaman (halaman bercetak). Untuk kegunaan peribadi.', 'The ' + BOOKS.length + ' source books of Atlas Sirah. App content is rewritten by the compiler and every topic names its book and page (printed page numbers). For personal use.')) + '</p>' +
      '<section class="books">' + BOOKS.map(function (b) {
        return '<article class="bookc"><img src="' + esc(b.cover) + '" alt="' + esc(b.t) + '" loading="lazy"><div><h3>' + esc(b.t) + '</h3>' + (b.tr && P(b.tr) && P(b.tr) !== b.t ? '<p class="trt">' + esc(P(b.tr)) + '</p>' : '') + '<p class="by">' + esc(b.a) + '</p><p class="muted">' + esc(b.pub + ' · ' + P(b.lang) + ' · ' + b.pages + ' ' + T('hlm. PDF', 'PDF pages')) + '</p><p>' + esc(P(b.use)) + '</p>' + (covBar(b.id) || bnBtn(b.id)) +
          (b.toc && b.toc.length ? '<details><summary>' + esc(T('Bab / pasal utama', 'Main chapters')) + '</summary><ul class="toc">' + b.toc.map(function (c) { return '<li><span>' + esc(c[0]) + '</span>' + esc(c[1]) + '</li>'; }).join('') + '</ul></details>' : '') + '</div></article>';
      }).join('') + '</section>' +
      '<h2 class="sec">' + esc(T('Halaman peta asal (Atlas)', 'Original map pages (Atlas)')) + '</h2>' + srcPages() +
      '<h2 class="sec">' + esc(T('Kredit foto', 'Photo credits')) + '</h2><div class="card"><p class="muted">' + esc(T('Foto dan peta tempat diambil daripada app Teman Umrah. Foto: Wikimedia Commons dan Unsplash, telah diubah saiz. Foto tempat para Nabi, Khaibar, Tabuk, Daumatul Jandal, Balqis dan Daniel (1.6.1): Wikimedia Commons, telah diubah saiz. 1.7.0: gambar "Dijana AI (Aziz)" dan foto "Sumber web – kegunaan peribadi" untuk tempat para Nabi, 8 perang, tokoh lain dan jubin Utama; foto relik daripada Wikimedia Commons.', 'Place photos and maps come from the Teman Umrah app. Photos: Wikimedia Commons and Unsplash, resized. Photos of the places of the Prophets, Khaibar, Tabuk, Dumat al-Jandal, Balqis and Daniel (1.6.1): Wikimedia Commons, resized. 1.7.0: "Dijana AI (Aziz)" images (AI-generated by Aziz) and "Sumber web – kegunaan peribadi" web photos (personal use) for the places of the Prophets, 8 battles, other figures and the Home tiles; relic photos from Wikimedia Commons.')) + '</p>' +
      '<ul class="credits">' + cred.map(function (c) { return '<li><b>' + esc(c[0]) + '</b> - ' + esc([c[1], c[2], c[3]].filter(Boolean).join(' · ')) + '</li>'; }).join('') + '</ul></div>' + foot() + '</div>';
  }

  /* ===== 1.2.0: book notes (reader), deep event studies + FAQ, themes, sunnah evidence, page coverage ===== */
  function bkName(b) { return { bio: 'Biografi Muhammad', atlas: 'Atlas', ketika: 'Ketika Rasulullah Harus Berperang', sahabat: '60 Sahabat', sunnah: '354 Sunnah', qashash: 'Kisah Para Nabi (Ibnu Katsir)', wasiat: 'Wasiat Akhir Nabi Terakhir', kt: 'Kelengkapan Tarikh' }[b] || ((BOOK[b] || {}).t || b); }
  function rng(s) {
    if (s == null) return null;
    if (Array.isArray(s)) return [+s[0], +(s[1] == null ? s[0] : s[1])];
    var m = String(s).match(/(\d+)\s*[–\-—]\s*(\d+)/); if (m) return [+m[1], +m[2]];
    var n = parseInt(s, 10); return isNaN(n) ? null : [n, n];
  }
  function rngTxt(s) { var r = rng(s); return r ? (r[0] === r[1] ? String(r[0]) : r[0] + '–' + r[1]) : ''; }
  function both(o, k) { if (!o) return []; var en = lang() === 'en'; var a = en && o.en && (o.en.length || typeof o.en === 'string') ? o.en : o.bm; return a || []; }
  function noteBody(x) { return lang() === 'en' && x.en && x.en.length ? x.en : (x.bm || []); }
  function notesFor(key, id, book) { return BNOTES.filter(function (x) { return (x[key] || []).indexOf(id) >= 0 && (!book || x.b === book); }); }
  function notesInline(list, title) {
    if (!list.length) return '';
    return '<h3>' + esc(title) + '</h3>' + list.map(function (x) {
      return '<section class="bnin"><h4>' + esc(P(x.t)) + '</h4><small class="pg">' + esc(bkName(x.b) + ', ' + T('Bab ', 'Ch. ') + x.ch + ', ' + pgOf(x)) + '</small>' + paras(noteBody(x)) +
        (x.kh ? '<div class="khbox"><b>' + esc(T('Khilaf', 'Disputed')) + '</b> ' + esc(P(x.kh)) + '</div>' : '') + '</section>';
    }).join('');
  }
  function notesLinks(list, title) {
    if (!list.length) return '';
    return '<h3>' + esc(title || T('Bacaan lanjut dari buku', 'Further reading from the books')) + '</h3><ul class="mini">' + list.map(function (x) {
      return '<li><button data-bn="' + esc(x.id) + '"><span>' + esc(bkName(x.b) + ' · ' + pgOf(x)) + '</span>' + esc(P(x.t)) + '</button></li>';
    }).join('') + '</ul>';
  }
  function bnDetail(n) {
    var list = BNOTES.filter(function (x) { return x.b === n.b; }), i = list.indexOf(n), prev = list[i - 1], next = list[i + 1];
    var links = [].concat(
      (n.ev || []).filter(function (id) { return EV[id]; }).map(function (id) { return '<button class="btn sm" data-ev="' + esc(id) + '" data-go="rasul">' + icon('star') + esc(P(EV[id].t)) + '</button>'; }),
      (n.nb || []).filter(function (id) { return NB[id]; }).map(function (id) { return '<button class="btn sm" data-nabi="' + esc(id) + '">' + icon('scroll') + esc(T('Nabi ', 'Prophet ') + NB[id].n) + '</button>'; }),
      (n.sh || []).filter(function (id) { return SH[id]; }).map(function (id) { return '<button class="btn sm" data-sh="' + esc(id) + '">' + icon('users') + esc(SH[id].n) + '</button>'; }));
    var pts = both(n.pts);
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(bkName(n.b)) + '</span><span class="pill">' + esc(T('Bab ', 'Ch. ') + n.ch) + '</span><span class="pill">' + esc(pgOf(n)) + '</span>' + (n.b === 'kt' ? '<span class="pill new19">' + esc(T('Baharu 1.9', 'New 1.9')) + '</span>' : '') + '</div>' +
      '<h2 id="sheetH">' + esc(P(n.t)) + '</h2><p class="muted">' + esc(P(n.cht)) + '</p>' + paras(noteBody(n)) +
      (pts.length ? '<h3>' + esc(T('Isi penting', 'Key points')) + '</h3><ul class="lessons">' + pts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      (n.kh ? '<div class="khbox"><b>' + esc(T('Khilaf', 'Disputed')) + '</b> ' + esc(P(n.kh)) + '</div>' : '') +
      (links.length ? '<h3>' + esc(T('Berkaitan', 'Related')) + '</h3><div class="row wrap">' + links.join('') + '</div>' : '') +
      '<h3>' + esc(T('Rujukan buku', 'Book reference')) + '</h3><ul class="refs">' + bookRefLong({ b: n.b, j: n.j, p: rngTxt(n.p) }) + '</ul>' +
      '<div class="row acts">' + bmBtn('bn:' + n.id) + '</div>' + noteBox('bn:' + n.id) +
      '<div class="row pn">' + (prev ? '<button class="btn sm" data-bn="' + esc(prev.id) + '">‹ ' + esc(P(prev.t)) + '</button>' : '<span></span>') + (next ? '<button class="btn sm" data-bn="' + esc(next.id) + '">' + esc(P(next.t)) + ' ›</button>' : '') + '</div></article>';
  }
  function evDeep(id) {
    var d = DEEP[id]; if (!d) return '';
    var secs = both(d), faq = d.faq ? both(d.faq) : [];
    return '<div class="deep"><h3 class="dh">' + icon('book') + esc(T('Kajian mendalam', 'In-depth study')) + '</h3>' +
      secs.map(function (s) { return '<h4>' + esc(s.h) + '</h4>' + paras(s.p); }).join('') +
      (faq.length ? '<h3>' + esc(T('Soalan lazim (FAQ)', 'Frequently asked questions')) + '</h3><div class="faq">' + faq.map(function (q) { return '<details><summary>' + esc(q[0]) + '</summary><p class="body">' + esc(q[1]) + '</p></details>'; }).join('') + '</div>' : '') +
      (d.refs && d.refs.length ? '<p class="src">' + esc(T('Sumber kajian: ', 'Sources: ') + d.refs.map(function (r) { return bkName(r.b) + ', ' + T('hlm. ', 'pp. ') + r.p; }).join(' · ')) + '</p>' : '') + '</div>';
  }
  function sunDet(id) {
    var x = SDET[id]; if (!x) return '';
    var dl = both(x.dalil), cr = both(x.cara);
    return '<details class="sund"><summary>' + esc(T('Dalil, cara amal & hikmah', 'Evidence, how to practise & wisdom')) + '</summary>' +
      (dl.length ? '<h4>' + esc(T('Dalil (terjemahan)', 'Evidence (translation)')) + '</h4>' + dl.map(function (t) { return '<blockquote class="dalil">' + esc(t) + '</blockquote>'; }).join('') : '') +
      (cr.length ? '<h4>' + esc(T('Cara amal', 'How to practise')) + '</h4><ol class="cara">' + cr.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' : '') +
      (x.hikmah ? '<h4>' + esc(T('Hikmah', 'Wisdom')) + '</h4><p class="body">' + esc(P(x.hikmah)) + '</p>' : '') +
      '<small class="pg">354 Sunnah Nabi Sehari-Hari, ' + esc(T('hlm. ', 'pp. ') + rngTxt(x.p)) + '</small></details>';
  }
  function temaDetail(t) {
    var secs = both(t);
    var links = [].concat((t.ev || []).filter(function (id) { return EV[id]; }).map(function (id) { return '<button class="btn sm" data-ev="' + esc(id) + '" data-go="rasul">' + icon('star') + esc(P(EV[id].t)) + '</button>'; }),
      (t.sh || []).filter(function (id) { return SH[id]; }).map(function (id) { return '<button class="btn sm" data-sh="' + esc(id) + '">' + icon('users') + esc(SH[id].n) + '</button>'; }));
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(T('Tema', 'Theme')) + '</span></div><h2 id="sheetH">' + esc((t.e ? t.e + ' ' : '') + P(t.t)) + '</h2>' +
      secs.map(function (s) { return '<h3>' + esc(s.h) + '</h3>' + paras(s.p); }).join('') +
      (links.length ? '<h3>' + esc(T('Berkaitan', 'Related')) + '</h3><div class="row wrap">' + links.join('') + '</div>' : '') +
      (t.refs && t.refs.length ? '<h3>' + esc(T('Rujukan buku', 'Book references')) + '</h3><ul class="refs">' + t.refs.map(function (r) { return bookRefLong({ b: r.b, p: r.p }); }).join('') + '</ul>' : '') +
      '<div class="row acts">' + bmBtn('tm:' + t.id) + '</div>' + noteBox('tm:' + t.id) + '</article>';
  }
  function rasulTema() {
    return '<div class="split r11"><div class="main-col"><h2 class="sec">' + esc(T('Tema sirah', 'Seerah themes')) + '</h2><p class="lead">' + esc(T('Topik yang merentas seluruh sirah: akhlak dan ciri-ciri baginda, salasilah, keluarga, mukjizat dan para khalifah selepas baginda.', 'Topics that run across the whole seerah: his character and features, lineage, family, miracles and the caliphs after him.')) + '</p>' +
      (TEMA.length ? '<section class="ngrid">' + TEMA.filter(function (t) { return t.id !== 'salasilah'; }).map(function (t) { return '<button class="ncard' + (ui.sel === t.id ? ' sel' : '') + '" data-tm="' + esc(t.id) + '"><span class="no">' + esc(t.e || '•') + '</span><span class="grow"><b>' + esc(P(t.t)) + '</b><small>' + esc(both(t).map(function (s) { return s.h; }).slice(0, 3).join(' · ')) + '</small></span>' + icon('chev') + '</button>'; }).join('') + '</section>'
        : '<p class="muted">' + esc(T('Tiada tema lagi.', 'No themes yet.')) + '</p>') + '</div>' +
      '<aside class="side" id="side">' + (ui.sel && TM[ui.sel] ? temaDetail(TM[ui.sel]) : '<div class="hint">' + icon('book') + '<p>' + esc(T('Pilih satu tema.', 'Pick a theme.')) + '</p></div>') + '</aside></div>';
  }
  function ranges(a) { var out = [], s = null, p = null; a.forEach(function (x) { if (s === null) { s = p = x; } else if (x === p + 1) p = x; else { out.push(s === p ? s : s + '–' + p); s = p = x; } }); if (s !== null) out.push(s === p ? s : s + '–' + p); return out; }
  var COV = null;
  function coverage() {
    if (COV) return COV;
    var BP = W.BOOK_PAGES || {}, cov = {};
    function add(b, r) { if (!r || !BP[b]) return; cov[b] = cov[b] || {}; for (var p = r[0]; p <= r[1] && p - r[0] < 400; p++) cov[b][p] = 1; }
    BNOTES.forEach(function (n) { add(n.b, rng(n.p)); });
    Object.keys(SDET).forEach(function (id) { add('sunnah', rng(SDET[id].p)); });
    Object.keys(DEEP).forEach(function (id) { (DEEP[id].refs || []).forEach(function (r) { add(r.b, rng(r.p)); }); });
    Object.keys(NBDEEP).forEach(function (id) { (NBDEEP[id].refs || []).forEach(function (r) { add(r.b, rng(r.p)); }); });
    TLAIN.forEach(function (x) { (x.refs || []).forEach(function (r) { add(r.b, rng(r.p)); }); });
    TEMA.forEach(function (t) { (t.refs || []).forEach(function (r) { add(r.b, rng(r.p)); }); });
    SIRAH.filter(function (e) { return e.extra; }).forEach(function (e) { (e.bk || []).forEach(function (r) { add(r.b, rng(r.p)); }); });
    COV = {};
    Object.keys(BP).forEach(function (b) {
      var bp = BP[b], sk = {}, tot = 0, got = 0, miss = [];
      bp.skip.forEach(function (p) { sk[p] = 1; });
      for (var p = bp.r[0]; p <= bp.r[1]; p++) { if (sk[p]) continue; tot++; if (cov[b] && cov[b][p]) got++; else miss.push(p); }
      COV[b] = { tot: tot, got: got, pct: tot ? Math.round(got / tot * 100) : 0, miss: ranges(miss), r: bp.r };
    });
    return COV;
  }
  function covBar(b) {
    var c = coverage()[b]; if (!c) return '';
    var notes = BNOTES.filter(function (x) { return x.b === b; }).length;
    return '<div class="cov"><div class="covt"><b>' + esc(T('Liputan kandungan', 'Content coverage')) + ': ' + c.pct + '%</b><small>' + esc(T(c.got + ' daripada ' + c.tot + ' halaman bertulis (hlm. ' + c.r[0] + '–' + c.r[1] + ')', c.got + ' of ' + c.tot + ' text pages (pp. ' + c.r[0] + '–' + c.r[1] + ')')) + '</small></div>' +
      '<div class="bar2' + (c.pct >= 70 ? ' ok' : '') + '"><i style="width:' + c.pct + '%"></i></div>' +
      (c.miss.length ? '<details><summary>' + esc(T('Halaman belum diliputi', 'Pages not yet covered')) + ' (' + (c.tot - c.got) + ')</summary><p class="muted">' + esc(c.miss.join(', ')) + '</p></details>' : '') +
      (notes ? '<a class="btn sm pri" href="#pustaka/' + esc(b) + '">' + icon('book') + esc(T('Baca nota buku (' + notes + ' bahagian)', 'Read the book notes (' + notes + ' sections)')) + '</a>'
        : b === 'sunnah' ? '<a class="btn sm" href="#rasul/sunnah">' + icon('check') + esc(T('Buka senarai sunnah', 'Open the sunnah list')) + '</a>'
        : b === 'ketika' ? '<a class="btn sm" href="#rasul/perang">' + icon('sword') + esc(T('Buka peperangan', 'Open the battles')) + '</a>' : '') + '</div>';
  }
  /* 1.9.0: a book with notes but no page-coverage table (Kelengkapan Tarikh: 3 volumes, pages restart) */
  function bnBtn(b) { var n = BNOTES.filter(function (x) { return x.b === b; }).length; return n ? '<div class="cov"><a class="btn sm pri" href="#pustaka/' + esc(b) + '">' + icon('book') + esc(T('Baca ikut bab (' + n + ' bab)', 'Read by chapter (' + n + ' chapters)')) + '</a></div>' : ''; }
  function pageBuku(b) {
    var book = BOOK[b]; if (!book) return pagePustaka();
    var list = BNOTES.filter(function (x) { return x.b === b; }), chs = [];
    list.forEach(function (x) { if (chs.indexOf(x.ch) < 0) chs.push(x.ch); });
    return '<div class="page"><a class="btn sm" href="#pustaka">‹ ' + esc(T('Perpustakaan', 'Library')) + '</a><h1 class="ph">' + esc(book.t) + '</h1><p class="lead">' + esc(book.a + ' · ' + T('Nota setiap bahagian ditulis semula oleh penyusun, dengan halaman bercetak.', 'Notes for each section rewritten by the compiler, with printed page numbers.')) + '</p>' +
      (covBar(b) ? '<div class="card">' + covBar(b).replace(/<a class="btn sm pri"[^]*?<\/a>/, '') + '</div>' : '') +   /* 1.9.0: no empty bar for a book without a page table */
      '<div class="split rd"><div class="main-col">' + chs.map(function (ch) {
        var secs = list.filter(function (x) { return x.ch === ch; }), f = secs[0];
        var pr = [Math.min.apply(0, secs.map(function (x) { return rng(x.p)[0]; })), Math.max.apply(0, secs.map(function (x) { return rng(x.p)[1]; }))];
        var label = b === 'sahabat' && f.sh && SH[f.sh[0]] ? SH[f.sh[0]].n : P(f.cht);
        return '<details class="chap"' + (secs.some(function (x) { return x.id === ui.sel; }) ? ' open' : '') + '><summary><span class="no">' + esc(ch) + '</span><span class="grow"><b>' + esc(label) + '</b><small>' + esc((f.j ? T('Jil. ', 'Vol. ') + f.j + ', ' : '') + T('hlm. ', 'pp. ') + pr[0] + '–' + pr[1] + ' · ' + secs.length + ' ' + T('bahagian', 'sections')) + '</small></span></summary>' +
          '<ul class="mini">' + secs.map(function (x) { return '<li><button data-bn="' + esc(x.id) + '" class="' + (ui.sel === x.id ? 'sel' : '') + '"><span>' + esc(rngTxt(x.p)) + '</span>' + esc(P(x.t)) + '</button></li>'; }).join('') + '</ul></details>';
      }).join('') + (list.length ? '' : '<p class="muted">' + esc(T('Tiada nota untuk buku ini lagi.', 'No notes for this book yet.')) + '</p>') + '</div>' +
      '<aside class="side reader" id="side">' + (ui.sel && BN[ui.sel] ? bnDetail(BN[ui.sel]) : '<div class="hint">' + icon('book') + '<p>' + esc(T('Pilih satu bahagian untuk membaca.', 'Pick a section to read.')) + '</p></div>') + '</aside></div>' + foot() + '</div>';
  }

  /* ===== 1.3.0: Salasilah sub-tab (family tree) ===== */
  function slBadge(k) { return '<span class="slk ' + (k === 's' ? 'ok' : 'kh') + '">' + (k === 's' ? 'SAHIH' : 'KHILAF') + '</span>'; }
  function slRefs(r) {
    var R = (W.SALASILAH || {}).refs || {};
    return r && r.length ? '<small class="slref">' + r.map(function (x) { return esc('[' + x + '] ' + (R[x] || '')); }).join('<br>') + '</small>' : '';
  }
  function slFull() {
    var t = TM.salasilah; if (!t) return '';
    return '<details class="slfull" open><summary>' + esc(T('Penerangan penuh: ', 'Full explanation: ') + P(t.t)) + '</summary>' +
      both(t).map(function (s) { return '<h4>' + esc(s.h) + '</h4>' + paras(s.p); }).join('') +
      (t.refs && t.refs.length ? '<p class="src">' + esc(T('Rujukan: ', 'References: ') + t.refs.map(function (r) { return bkName(r.b) + ', ' + T('hlm. ', 'pp. ') + r.p; }).join(' · ')) + '</p>' : '') + '</details>';
  }
  function slProphet(id) {
    var S = W.SALASILAH, x = S.prophets[id], nb = NB[id]; if (!x) return '';
    var en = lang() === 'en';
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(T('Salasilah', 'Lineage')) + '</span>' + (nb ? '<span class="pill">' + esc(T('Nabi ke-', 'Prophet no. ') + (NABI.indexOf(nb) + 1)) + '</span>' : '') + '</div>' +
      '<h2 id="sheetH">' + esc((nb && nb.rasul ? '' : T('Nabi ', 'Prophet ')) + (nb ? nb.n : id)) + '</h2>' +
      '<h3>' + esc(T('Garis keturunan', 'Line of descent')) + '</h3><p class="slline">' + esc(en && x.line_en ? x.line_en : x.line) + '</p>' +
      '<h3>' + esc(T('Pecahan sumber', 'Source breakdown')) + '</h3><ul class="slparts">' + x.parts.map(function (p) {
        return '<li class="' + (p.k === 's' ? 'ok' : 'kh') + '">' + slBadge(p.k) + '<b>' + esc(p.c) + '</b><p>' + esc(en ? p.en : p.bm) + '</p>' + slRefs(p.r) + '</li>';
      }).join('') + '</ul>' +
      (nb ? '<div class="row wrap"><button class="btn sm" data-nabi="' + esc(id) + '">' + icon('scroll') + esc(T('Buka kisah Nabi ', 'Open the story of Prophet ') + nb.n) + '</button>' + (id === 'muhammad' ? '<button class="btn sm" data-slm="muh">' + icon('star') + esc(T('Salasilah sahih hingga Adnan', 'Authentic lineage to Adnan')) + '</button>' : '') + '</div>' : '') +
      '<p class="src">' + esc(P(S.src)) + '</p><div class="khbox">' + esc(P(S.note_end)) + '</div></article>';
  }
  function slIntro() {
    var S = W.SALASILAH, en = lang() === 'en';
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(T('Salasilah', 'Lineage')) + '</span></div><h2 id="sheetH">' + esc(T('Dalil umum keturunan para nabi', 'General evidence on the prophets\' descent')) + '</h2>' +
      '<ul class="slparts">' + S.general.map(function (g) { return '<li class="ok">' + slBadge(g[0]) + '<b>' + esc(en ? g[2] : g[1]) + '</b><p>' + esc(en ? g[4] : g[3]) + '</p></li>'; }).join('') + '</ul>' +
      '<p class="body">' + esc(T('Ringkasnya: hubungan dekat (bapa–anak) para nabi selepas Ibrahim kebanyakannya SAHIH. Nama-nama dari Adam hingga Ibrahim, dan nama-nama perantaraan yang panjang, kebanyakannya KHILAF.', 'In short: the close (father–son) links between the prophets after Ibrahim are mostly AUTHENTIC. The names from Adam to Ibrahim, and the long chains of intermediate names, are mostly DISPUTED.')) + '</p>' +
      slFull() + '<p class="src">' + esc(P(S.src)) + '</p><div class="khbox">' + esc(P(S.note_end)) + '</div></article>';
  }
  function slPerson(key) {
    var S = W.SALASILAH, en = lang() === 'en', m = key.slice(2), note = S.note[m];
    var gen = S.father.slice().reverse().indexOf(m) + 1;
    var isMom = S.mother.indexOf(m) >= 0 && key.charAt(0) === 'w';
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(T('Salasilah Nabi ﷺ', 'The Prophet\'s lineage ﷺ')) + '</span>' + (m === 'Muhammad ﷺ' ? '' : '<span class="pill">' + esc(isMom ? T('Jalur ibu', 'Mother\'s line') : gen === 1 ? T('Bapa', 'Father') : gen === 2 ? T('Datuk', 'Grandfather') : gen ? T('Moyang ke-' + gen, 'Ancestor no. ' + gen) : '') + '</span>') + slBadge('s') + '</div>' +
      '<h2 id="sheetH">' + esc(m) + '</h2>' + (note ? '<p class="lead2">' + esc(en ? note[1] : note[0]) + '</p>' : '<p class="muted">' + esc(T('Sebahagian daripada nasab Nabi ﷺ hingga Adnan yang disepakati ulama (ijmak).', 'Part of the Prophet\'s lineage up to Adnan, agreed by scholarly consensus.')) + '</p>') +
      (m === 'Muhammad ﷺ' ? '<button class="btn sm" data-sl="p:muhammad">' + icon('scroll') + esc(T('Pecahan sumber penuh', 'Full source breakdown')) + '</button>' : '') +
      slFull() + '</article>';
  }
  function slFam(key) {
    var S = W.SALASILAH, en = lang() === 'en', a = key.split(':'), g = S.family[+a[1]], p = g && g.p[+a[2]]; if (!p) return slIntro();
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(P(g.g)) + '</span></div><h2 id="sheetH">' + esc(p[0]) + '</h2>' +
      (p[1] ? '<p class="lead2">' + esc(en ? p[2] : p[1]) + '</p>' : '') +
      (p[3] && SH[p[3]] ? '<button class="btn sm" data-sh="' + esc(p[3]) + '">' + icon('users') + esc(T('Buka biografi ', 'Open the biography of ') + SH[p[3]].n) + '</button>' : '') +
      (TM.keluarga ? '<details class="slfull"><summary>' + esc(T('Penerangan penuh: ', 'Full explanation: ') + P(TM.keluarga.t)) + '</summary>' + both(TM.keluarga).map(function (s) { return '<h4>' + esc(s.h) + '</h4>' + paras(s.p); }).join('') + '</details>' : '') + '</article>';
  }
  function slDetail(key) {
    if (!W.SALASILAH || !key) return slIntro();
    if (key.indexOf('p:') === 0) return slProphet(key.slice(2)) || slIntro();
    if (key.indexOf('f:') === 0) return slFam(key);
    if (key.indexOf('g:') === 0) return slGroup(key);
    if (/^[mw]:/.test(key)) return slPerson(key);
    return slIntro();
  }
  function slBox(key, label, cls, sub) {
    return '<button class="slbox ' + (cls || '') + (ui.sel === key ? ' sel' : '') + '" data-sl="' + esc(key) + '"><b>' + esc(label) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</button>';
  }
  function slMuh() {
    var S = W.SALASILAH, f = S.father, ki = f.indexOf('Kilab');
    var gen = function (nm) { return S.father.slice().reverse().indexOf(nm) + 1; };
    var lab = function (g) { return g === 1 ? T('bapa', 'father') : g === 2 ? T('datuk', 'grandfather') : T('moyang ke-' + g, 'ancestor ' + g); };
    var momLab = { 'Wahb': T('datuk sebelah ibu', 'maternal grandfather'), 'Aminah': T('ibu', 'mother') };
    var col = function (arr, pre, cls) { return '<div class="slcol">' + arr.map(function (nm) { var g = pre === 'm' ? gen(nm) : 0; return slBox(pre + ':' + nm, nm, cls, g ? lab(g) : (momLab[nm] || '')); }).join('<i class="slar s"></i>') + '</div>'; };
    return '<div class="sltree muh"><button class="slbox dash" data-sl="p:muhammad"><b>' + esc(T('… Nabi Ismail a.s. ⇒ … ⇒ Udad', '… Prophet Ismail ⇒ … ⇒ Udad')) + '</b><small>' + esc(T('KHILAF - nama-nama diperselisihkan', 'DISPUTED - names differ')) + '</small></button><i class="slar k"></i>' +
      col(f.slice(0, ki + 1), 'm') + '<i class="slar s"></i>' +
      '<div class="slfork"><div><div class="slcap">' + esc(T('Jalur bapa', 'Father\'s line')) + '</div>' + col(f.slice(ki + 1), 'm') + '</div>' +
      '<div><div class="slcap">' + esc(T('Jalur ibu', 'Mother\'s line')) + '</div>' + col(S.mother, 'w', 'mom') + '</div></div>' +
      '<i class="slar s"></i>' + slBox('m:Muhammad ﷺ', 'Muhammad ﷺ', 'gold', T('Tahun Gajah, Makkah', 'Year of the Elephant, Makkah')) + '</div>' +
      '<h2 class="sec">' + esc(T('Keluarga Nabi ﷺ', 'The Prophet\'s family ﷺ')) + '</h2>' +
      S.family.map(function (g, gi) {
        return '<h3 class="slg">' + esc(P(g.g)) + '</h3><div class="slfam">' + g.p.map(function (p, pi) { return slBox('f:' + gi + ':' + pi, p[0], p[3] ? 'link' : '', lang() === 'en' ? p[2] : p[1]); }).join('') + '</div>';
      }).join('');
  }
  function slTreeHtml(x) {
    // walk a run of single-child nodes, then branch
    var run = [x], cur = x;
    while (cur.c.length === 1) { cur = cur.c[0]; run.push(cur); }
    var row = run.map(function (nd, i) {
      var arrow = i ? '<i class="slarr ' + nd.k + '" title="' + (nd.k === 's' ? 'SAHIH' : 'KHILAF') + '">→</i>' : '';
      return arrow + (nd.nb ? '<button class="slnb' + (ui.sel === 'p:' + nd.nb ? ' sel' : '') + '" data-sl="p:' + nd.nb + '">' + esc(nd.n) + '</button>' : '<span class="slnm">' + esc(nd.n) + '</span>');
    }).join('');
    var last = run[run.length - 1];
    return '<li class="e' + x.k + '"><div class="slrow">' + row + '</div>' + (last.c.length ? '<ul>' + last.c.map(slTreeHtml).join('') + '</ul>' : '') + '</li>';
  }
  function slAdam() {
    return '<div class="card sllegend">' + slBadge('s') + ' ' + esc(T('al-Quran, hadis sahih atau ijmak', 'Quran, authentic hadith or consensus')) + ' &nbsp; ' + slBadge('k') + ' ' + esc(T('riwayat ahli sejarah / Taurat, tidak pasti', 'historians\' / Torah reports, uncertain')) + '<br><small>' + esc(T('Kotak emas = Nabi (tekan untuk pecahan sumber). Warna anak panah = status hubungan.', 'Gold boxes = prophets (tap for the source breakdown). Arrow colour = status of the link.')) + '</small></div>' +
      '<ul class="sltree adam">' + slTreeHtml(W.SALASILAH.tree) + '</ul>';
  }
  /* ===== 1.3.1: Salasilah chart - real family-tree chart (SVG, tidy layout, connected elbows, pan / zoom / PNG) ===== */
  var CH = { parent: {}, vb: {}, model: null };
  var CH_VARS = ['bg', 'panel', 'panel-2', 'line-2', 'ink', 'ink-3', 'gold', 'ok', 'kh', 'brand-ink'];
  function chPal(live) {
    var o = {};
    if (live) { var cs = getComputedStyle(document.documentElement); CH_VARS.forEach(function (v) { o[v] = (cs.getPropertyValue('--' + v) || '#888').trim(); }); }
    else CH_VARS.forEach(function (v) { o[v] = 'var(--' + v + ')'; });
    return o;
  }
  function chMeasure(n) {
    var big = n.kind === 'gold' || n.kind === 'muh', cap = n.kind === 'cap';
    var nameW = n.name.length * (cap ? 6.6 : big ? 9.4 : 8.2), subW = (n.sub || '').length * 6.1;
    n.w = Math.round(Math.max(cap ? 70 : big ? 120 : 104, nameW + 28, subW + 24));
    n.h = cap ? (n.sub ? 44 : 28) : n.sub ? (big ? 54 : 48) : (big ? 42 : 36);
  }
  /* generic tidy tree layout: node = {key, name, sub, kind, k, c:[], data:{}}; x = centre, y = top */
  function chLayout(root, gx, gy) {
    (function m(n) { chMeasure(n); n.c.forEach(m); var cw = n.c.reduce(function (a, c) { return a + c.tw; }, 0) + Math.max(0, n.c.length - 1) * gx; n.tw = Math.max(n.w, cw); })(root);
    (function p(n, x, y) {
      n.y = y; var cw = n.c.reduce(function (a, c) { return a + c.tw; }, 0) + Math.max(0, n.c.length - 1) * gx, cx = x + (n.tw - cw) / 2;
      var ny = y + n.h + gy;
      n.c.forEach(function (c) { p(c, cx, ny); cx += c.tw + gx; });
      n.x = n.c.length ? (n.c[0].x + n.c[n.c.length - 1].x) / 2 : x + n.tw / 2;
    })(root, 0, 0);
    return root;
  }
  function chFlat(root, out, parent) { out = out || []; out.push(root); root.parentNode = parent || null; root.c.forEach(function (c) { chFlat(c, out, root); }); return out; }
  function chEdge(px, pyb, cx, cyt, k, key, pal, label) {
    var mid = Math.round(pyb + (cyt - pyb) / 2), col = k === 's' ? pal.ok : pal.kh;
    return '<path class="ce" data-e="' + esc(key) + '" d="M' + px.toFixed(1) + ',' + pyb + ' V' + mid + ' H' + cx.toFixed(1) + ' V' + cyt + '" style="fill:none;stroke:' + col + ';stroke-width:2.2;' + (k === 's' ? '' : 'stroke-dasharray:7 5;') + '"/>';
  }
  function chNode(n, pal) {
    var x = n.x - n.w / 2, gold = n.kind === 'gold' || n.kind === 'muh', cap = n.kind === 'cap', plain = n.kind === 'plain';
    var fill = gold ? 'color-mix(in srgb,' + pal.gold + ' 24%,' + pal.panel + ')' : cap ? pal['panel-2'] : pal.panel;
    if (pal.gold.charAt(0) === '#') fill = gold ? pal['panel-2'] : cap ? pal['panel-2'] : pal.panel; // PNG export: no color-mix
    var stroke = gold ? pal.gold : n.k === 'k' && cap ? pal.kh : n.dash ? pal.kh : n.mom ? '#c77dba' : pal['line-2'];
    var attrs = n.sel ? ' data-sl="' + esc(n.sel) + '" role="button" tabindex="0"' : n.tog ? ' data-slx="' + esc(n.tog) + '" role="button" tabindex="0"' : '';
    var nameSize = cap ? 11.5 : n.kind === 'muh' ? 17 : gold ? 15 : 13.5;
    var ty = n.sub ? n.h / 2 - 3 : n.h / 2 + nameSize * 0.36;
    return '<g class="cn ' + (n.kind || '') + (n.sel || n.tog ? ' clk' : '') + '" data-k="' + esc(n.key) + '"' + attrs + ' transform="translate(' + x.toFixed(1) + ',' + n.y + ')">' +
      '<title>' + esc(n.title || n.name) + '</title>' +
      '<rect width="' + n.w + '" height="' + n.h + '" rx="' + (cap ? 14 : 11) + '" style="fill:' + fill + ';stroke:' + stroke + ';stroke-width:' + (gold ? 2 : 1.4) + ';' + ((n.dash || (cap && n.k === 'k')) ? 'stroke-dasharray:5 4;' : '') + '"/>' +
      '<text x="' + n.w / 2 + '" y="' + ty.toFixed(1) + '" text-anchor="middle" style="fill:' + pal.ink + ';font:' + (cap ? '600 ' : '700 ') + nameSize + 'px ' + (cap ? 'Inter,sans-serif' : 'Lora,Georgia,serif') + '">' + esc(n.name) + '</text>' +
      (n.sub ? '<text x="' + n.w / 2 + '" y="' + (n.h / 2 + 14) + '" text-anchor="middle" style="fill:' + pal['ink-3'] + ';font:500 11px Inter,sans-serif">' + esc(n.sub) + '</text>' : '') + '</g>';
  }
  /* ---------- model: 25 prophets from Adam (compressed chains) ---------- */
  function chModelAdam() {
    var S = W.SALASILAH, open = ui.slOpen || {}, gidx = 0;
    function shown(x) { return !!x.nb || x.c.length !== 1; }
    function build(x, path, k) {
      var node = { key: x.nb ? 'p:' + x.nb : 'n:' + path, name: x.nb ? ((NB[x.nb] && !NB[x.nb].rasul && x.nb !== 'muhammad' ? '' : '') + x.n) : x.n, kind: x.nb ? 'gold' : 'plain', k: k, c: [], sel: x.nb ? 'p:' + x.nb : '' };
      if (x.nb) node.sub = T('Nabi ke-', 'Prophet ') + (NABI.indexOf(NB[x.nb]) + 1);
      x.c.forEach(function (ch, i) { node.c.push.apply(node.c, walkDown(ch, path + '.' + i)); });
      return node;
    }
    // from child ch, collect single-child non-prophet runs, split by edge status, then the next shown node
    function walkDown(ch, path) {
      var runs = [], cur = ch, p = path;
      while (!shown(cur)) {
        var st = cur.k;
        if (!runs.length || runs[runs.length - 1].k !== st) runs.push({ k: st, names: [], path: p });
        runs[runs.length - 1].names.push(cur.n);
        cur = cur.c[0]; p += '.0';
      }
      var end = build(cur, p, cur.k);
      if (!runs.length) return [end];
      // chain the runs: run1 -> run2 -> ... -> end
      var tail = end;
      for (var i = runs.length - 1; i >= 0; i--) {
        var r = runs[i], id = 'c:' + r.path, isOpen = open[id];
        var nodeR;
        if (isOpen || r.names.length === 1) {
          // expanded: one plain box per name, chained
          var t2 = tail;
          for (var j = r.names.length - 1; j >= 0; j--) {
            t2 = { key: 'n:' + r.path + '#' + j, name: r.names[j], kind: 'plain', k: r.k, c: [t2], tog: r.names.length > 1 && j === 0 ? id : '' };
          }
          nodeR = t2;
        } else {
          nodeR = { key: id, name: T(r.names.length + ' generasi', r.names.length + ' generations') + ' · ' + r.names[0] + ' … ' + r.names[r.names.length - 1], kind: 'cap', k: r.k, c: [tail], tog: id, title: r.names.join(' ⇒ ') };
        }
        tail = nodeR;
      }
      return [tail];
    }
    var root = build(S.tree, 'r', 's');
    chLayout(root, 22, 26);
    var nodes = chFlat(root), edges = [];
    nodes.forEach(function (n) { n.c.forEach(function (c) { edges.push([n, c, c.k]); }); });
    return { nodes: nodes, edges: edges, extra: '' };
  }
  /* ---------- model: Prophet Muhammad ﷺ - authentic to Adnan, two lines meeting, family below ---------- */
  function chModelMuh() {
    var S = W.SALASILAH, gen = function (nm) { return S.father.slice().reverse().indexOf(nm) + 1; };
    var lab = function (g) { return g === 1 ? T('bapa', 'father') : g === 2 ? T('datuk', 'grandfather') : T('moyang ke-' + g, 'ancestor ' + g); };
    function N(key, name, sub, kind, k, kids, extra) { var n = { key: key, name: name, sub: sub || '', kind: kind || '', k: k || 's', c: kids || [], sel: key }; if (extra) for (var e in extra) n[e] = extra[e]; return n; }
    var fam = S.family, F = function (g, i, nm, kids) { var p = fam[g].p[i]; return N('f:' + g + ':' + i, nm || p[0], '', '', 's', kids); };
    // father line from Qushay with uncles beside Abdullah
    var abdullah = N('m:Abdullah', 'Abdullah', lab(1));
    var amuth = N('m:Abdul Muthalib', 'Abdul Muthalib', lab(2), '', 's', [F(1, 0, 'Abu Talib'), F(1, 1, 'Hamzah'), F(1, 2, 'Abbas'), F(1, 3, 'Abu Lahab'), abdullah]);
    var hasyim = N('m:Hasyim', 'Hasyim', lab(3), '', 's', [amuth]);
    var amanaf = N('m:Abdu Manaf', 'Abdu Manaf', lab(4), '', 's', [hasyim]);
    var qushay = N('m:Qushay', 'Qushay', lab(5), '', 's', [amanaf]);
    var aminah = N('w:Aminah', 'Aminah', T('ibu', 'mother'), '', 's', [], { mom: 1 });
    var wahb = N('w:Wahb', 'Wahb', T('datuk sebelah ibu', 'maternal grandfather'), '', 's', [aminah], { mom: 1 });
    var wam = N('w:Abdu Manaf', 'Abdu Manaf', T('jalur ibu', 'mother\'s line'), '', 's', [wahb], { mom: 1 });
    var zuhrah = N('w:Zuhrah', 'Zuhrah', T('abang Qushay', 'Qushay\'s brother'), '', 's', [wam], { mom: 1 });
    var kilab = N('m:Kilab', 'Kilab', lab(gen('Kilab')), '', 's', [qushay, zuhrah]);
    var spine = S.father.slice(0, S.father.indexOf('Kilab'));
    var top = kilab;
    for (var i = spine.length - 1; i >= 0; i--) top = N('m:' + spine[i], spine[i], lab(gen(spine[i])), '', 's', [top]);
    // Adam ... Udad (disputed) - capsule or open chain
    var chainAU = ['Adam', 'Syits', 'Anusy', 'Qinan', 'Mihlail', 'Yarid', 'Idris', 'Matusyalih', 'Lamak', 'Nuh', 'Sam', 'Arfakhsyad', 'Syalikh', '\'Abir', 'Falij', 'Ra\'u', 'Saruj', 'Nahur', 'Tarakh (Azar)', 'Ibrahim', 'Ismail', 'Nabit', 'Yasyjub', 'Ya\'rub', 'Tairah', 'Nahur', 'Muqawwim', 'Udad'];
    var nbOf = { 'Adam': 'adam', 'Idris': 'idris', 'Nuh': 'nuh', 'Ibrahim': 'ibrahim', 'Ismail': 'ismail' };
    var root;
    top.k = 'k';
    if ((ui.slOpen || {}).au) {
      root = top;
      for (var j = chainAU.length - 1; j >= 0; j--) {
        var nm = chainAU[j], nb = nbOf[nm];
        root = { key: 'a:' + j, name: nm, kind: nb ? 'gold' : 'plain', k: j === 20 ? 's' : 'k', c: [root], sel: nb ? 'p:' + nb : '', tog: j === 0 ? 'au' : '', sub: nb ? T('Nabi', 'Prophet') : '' };
      }
      root.k = 'k';
    } else {
      root = { key: 'cap:au', name: T('Adam ⇒ … ⇒ Ibrahim ⇒ Ismail ⇒ … ⇒ Udad', 'Adam ⇒ … ⇒ Ibrahim ⇒ Ismail ⇒ … ⇒ Udad'), sub: T('KHILAF · tekan untuk buka 28 nama', 'DISPUTED · tap to open 28 names'), kind: 'cap', k: 'k', c: [top], tog: 'au', dash: 1 };
    }
    chLayout(root, 18, 24);
    // move Aminah to Abdullah's row (the two lines meet on one generation row)
    var shiftDown = abdullah.y - aminah.y; aminah.y = abdullah.y;
    // family below, centred between Abdullah and Aminah
    var wivesOther = fam[2].p.map(function (p, i) { return i; }).filter(function (i) { return i > 0 && fam[2].p[i][0].indexOf('Mariyah') < 0; });
    var mariyahIdx = -1; fam[2].p.forEach(function (p, i) { if (p[0].indexOf('Mariyah') === 0) mariyahIdx = i; });
    var khad = F(2, 0, 'Khadijah', [
      F(3, 0, 'al-Qasim'),
      F(3, 1, 'Zainab', [F(4, 2, 'Ali'), F(4, 2, 'Umamah')]),
      F(3, 2, 'Ruqayyah', [F(4, 3, 'Abdullah')]),
      F(3, 3, 'Ummu Kultsum'),
      F(3, 4, 'Fatimah', [F(4, 0, 'al-Hasan'), F(4, 0, 'al-Husain'), F(4, 1, 'Zainab'), F(4, 1, 'Ummu Kultsum')]),
      F(3, 5, 'Abdullah')]);
    khad.sub = T('isteri pertama', 'first wife');
    var others = N('g:2', T('Isteri-isteri lain', 'Other wives'), T(wivesOther.length + ' Ummahatul Mukminin', wivesOther.length + ' Mothers of the Believers'));
    var famKids = [khad, others];
    if (mariyahIdx >= 0) famKids.push(F(2, mariyahIdx, 'Mariyah', [F(3, 6, 'Ibrahim')]));
    else famKids.push(N('f:3:6', 'Ibrahim', T('dari Mariyah al-Qibtiyyah', 'by Mariyah the Copt')));
    var muh = N('m:Muhammad ﷺ', 'Muhammad ﷺ', T('lahir Tahun Gajah', 'born in the Year of the Elephant'), 'muh', 's', famKids);
    chLayout(muh, 16, 26);
    var famNodes = chFlat(muh), midX = (abdullah.x + aminah.x) / 2, baseY = abdullah.y + abdullah.h + 46;
    var dx = midX - muh.x; famNodes.forEach(function (n) { n.x += dx; n.y += baseY; });
    var upper = chFlat(root);
    var nodes = upper.concat(famNodes), edges = [];
    upper.forEach(function (n) { n.c.forEach(function (c) { edges.push([n, c, c.k]); }); });
    famNodes.forEach(function (n) { n.c.forEach(function (c) { edges.push([n, c, 's']); }); });
    // marriage line Abdullah - Aminah and the drop to Muhammad
    var ry = abdullah.y + abdullah.h / 2;
    var extra = function (palx) {
      return '<path class="ce" data-e="m:Abdullah|m:Muhammad ﷺ" d="M' + (abdullah.x + abdullah.w / 2).toFixed(1) + ',' + ry + ' H' + (aminah.x - aminah.w / 2).toFixed(1) + '" style="fill:none;stroke:' + palx.ok + ';stroke-width:2.2"/>' +
        '<path class="ce" data-e="w:Aminah|m:Muhammad ﷺ" d="M' + midX.toFixed(1) + ',' + ry + ' V' + muh.y + '" style="fill:none;stroke:' + palx.ok + ';stroke-width:2.2"/>' +
        '<circle cx="' + midX.toFixed(1) + '" cy="' + ry + '" r="4" style="fill:' + palx.ok + '"/>';
    };
    void shiftDown;
    CH.parent['m:Muhammad ﷺ'] = ['m:Abdullah', 'w:Aminah'];
    return { nodes: nodes, edges: edges, extra: extra };
  }
  function chRender(model, pal) {
    var minX = Infinity, maxX = -Infinity, maxY = 0;
    model.nodes.forEach(function (n) { minX = Math.min(minX, n.x - n.w / 2); maxX = Math.max(maxX, n.x + n.w / 2); maxY = Math.max(maxY, n.y + n.h); });
    var pad = 24, Wd = Math.ceil(maxX - minX + pad * 2), Hd = Math.ceil(maxY + pad * 2), ox = pad - minX, oy = pad;
    var e = model.edges.map(function (ed) { return chEdge(ed[0].x + ox, ed[0].y + ed[0].h + oy, ed[1].x + ox, ed[1].y + oy, ed[2], ed[0].key + '|' + ed[1].key, pal); }).join('');
    var nn = model.nodes.map(function (n) { var c = {}; for (var q in n) c[q] = n[q]; c.x = n.x + ox; c.y = n.y + oy; return chNode(c, pal); }).join('');
    var ex = typeof model.extra === 'function' ? '<g transform="translate(' + ox + ',' + oy + ')">' + model.extra(pal) + '</g>' : '';
    return { w: Wd, h: Hd, body: e + ex + nn };
  }
  function chBuild(mode) {
    CH.parent = {};
    var model = mode === 'adam' ? chModelAdam() : chModelMuh();
    model.nodes.forEach(function (n) { n.c.forEach(function (c) { if (!CH.parent[c.key]) CH.parent[c.key] = [n.key]; }); });
    CH.model = model; CH.mode = mode;
    return model;
  }
  function chHtml(mode) {
    var model = chBuild(mode), r = chRender(model, chPal(false));
    CH.size = [r.w, r.h];
    return '<div class="chartwrap"><div class="chtools" role="toolbar" aria-label="' + esc(T('Kawalan carta', 'Chart controls')) + '">' +
      '<button class="btn sm" data-chz="in" aria-label="' + esc(T('Zum masuk', 'Zoom in')) + '">+</button><button class="btn sm" data-chz="out" aria-label="' + esc(T('Zum keluar', 'Zoom out')) + '">−</button>' +
      '<button class="btn sm" data-chz="fit">' + esc(T('Muat skrin', 'Fit')) + '</button><button class="btn sm" data-chz="png">' + icon('download') + esc(T('Muat turun PNG', 'Download PNG')) + '</button>' +
      '<span class="chhint">' + esc(T('Seret untuk alih · Ctrl + roda / cubit untuk zum', 'Drag to move · Ctrl + wheel / pinch to zoom')) + '</span></div>' +
      '<div class="chartbox" data-mode="' + mode + '"><svg xmlns="http://www.w3.org/2000/svg" data-w="' + r.w + '" data-h="' + r.h + '" preserveAspectRatio="xMidYMin meet" role="img" aria-label="' + esc(T('Carta salasilah', 'Lineage chart')) + '">' + r.body + '</svg></div></div>';
  }
  function chBox() { return document.querySelector('.chartbox'); }
  function chSetVB(vb) { var b = chBox(); if (!b) return; var s = b.querySelector('svg'); CH.vb[b.getAttribute('data-mode')] = vb; s.setAttribute('viewBox', vb.map(function (v) { return v.toFixed(1); }).join(' ')); }
  function chFit(whole) {
    var b = chBox(); if (!b) return; var s = b.querySelector('svg'), Wd = +s.getAttribute('data-w'), Hd = +s.getAttribute('data-h');
    var bw = b.clientWidth || 800, bh = b.clientHeight || 600, ar = bh / bw;
    if (whole) { var w = Math.max(Wd, Hd / ar); chSetVB([(Wd - w) / 2, 0, w, w * ar]); return; }
    // default: readable scale (>= 0.7) starting at the top, centred on the root
    var sc = Math.max(0.9, Math.min(1, bw / Wd)), vw = bw / sc, root = CH.model && CH.model.nodes[0];
    var cx = root ? root.x + (24 - Math.min.apply(0, CH.model.nodes.map(function (n) { return n.x - n.w / 2; }))) : Wd / 2;
    chSetVB([Math.min(Math.max(0, cx - vw / 2), Math.max(0, Wd - vw)) - (Wd < vw ? (vw - Wd) / 2 : 0), 0, vw, vw * ar]);
  }
  function chZoom(f, px, py) {
    var b = chBox(); if (!b) return; var vb = (CH.vb[b.getAttribute('data-mode')] || [0, 0, 800, 600]).slice();
    var nw = Math.min(8000, Math.max(120, vb[2] / f)), k = nw / vb[2];
    px = px == null ? .5 : px; py = py == null ? .5 : py;
    var cx = vb[0] + vb[2] * px, cy = vb[1] + vb[3] * py;
    chSetVB([cx - (cx - vb[0]) * k, cy - (cy - vb[1]) * k, vb[2] * k, vb[3] * k]);
  }
  function chHL(key) {
    var b = chBox(); if (!b) return;
    [].forEach.call(b.querySelectorAll('.hl'), function (x) { x.classList.remove('hl'); });
    if (!key) return;
    var seen = {}, stack = [key];
    while (stack.length) {
      var k = stack.pop(); if (seen[k]) continue; seen[k] = 1;
      [].forEach.call(b.querySelectorAll('[data-k="' + k.replace(/"/g, '\\"') + '"]'), function (x) { x.classList.add('hl'); });
      (CH.parent[k] || []).forEach(function (p) {
        [].forEach.call(b.querySelectorAll('[data-e="' + (p + '|' + k).replace(/"/g, '\\"') + '"]'), function (x) { x.classList.add('hl'); });
        stack.push(p);
      });
    }
  }
  function chPng() {
    if (!CH.model) return;
    var r = chRender(CH.model, chPal(true)), pal = chPal(true), sc = 2;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + r.w * sc + '" height="' + (r.h + 40) * sc + '" viewBox="0 0 ' + r.w + ' ' + (r.h + 40) + '"><rect width="100%" height="100%" fill="' + pal.bg + '"/>' + r.body +
      '<text x="' + (r.w - 16) + '" y="' + (r.h + 26) + '" text-anchor="end" style="fill:' + pal['ink-3'] + ';font:500 12px Inter,sans-serif">Atlas Sirah · ' + esc(CH.mode === 'adam' ? T('Salasilah 25 Nabi (SAHIH / KHILAF)', 'Lineage of the 25 Prophets (AUTHENTIC / DISPUTED)') : T('Salasilah Nabi Muhammad ﷺ', 'Lineage of Prophet Muhammad ﷺ')) + '</text></svg>';
    var im = new Image(), url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
    im.onload = function () {
      var c = document.createElement('canvas'); c.width = r.w * sc; c.height = (r.h + 40) * sc;
      c.getContext('2d').drawImage(im, 0, 0); URL.revokeObjectURL(url);
      c.toBlob(function (bl) { if (!bl) { toast(T('Gagal membuat PNG.', 'Could not make the PNG.')); return; } var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'atlas-sirah-salasilah-' + (CH.mode === 'adam' ? '25-nabi' : 'nabi-muhammad') + '.png'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500); toast(T('PNG dimuat turun.', 'PNG downloaded.')); }, 'image/png');
    };
    im.onerror = function () { URL.revokeObjectURL(url); toast(T('Gagal membuat PNG.', 'Could not make the PNG.')); };
    im.src = url;
  }
  function chInit() {
    var b = chBox(); if (!b || b.getAttribute('data-ready')) return; b.setAttribute('data-ready', '1');
    var mode = b.getAttribute('data-mode');
    if (CH.vb[mode] && CH.keep) chSetVB(CH.vb[mode]); else chFit(false);
    CH.keep = false;
    if (ui.sel) chHL(ui.sel);
    var s = b.querySelector('svg'), pts = {}, start = null, moved = 0, pinch = null;
    function vbNow() { return (CH.vb[mode] || [0, 0, 800, 600]).slice(); }
    s.addEventListener('pointerdown', function (e) {
      pts[e.pointerId] = [e.clientX, e.clientY];
      var ids = Object.keys(pts);
      if (ids.length === 1) { start = { x: e.clientX, y: e.clientY, vb: vbNow() }; moved = 0; }
      else if (ids.length === 2) { var a = pts[ids[0]], c = pts[ids[1]]; pinch = { d: Math.hypot(a[0] - c[0], a[1] - c[1]), vb: vbNow() }; start = null; }
    });
    s.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return; pts[e.pointerId] = [e.clientX, e.clientY];
      var ids = Object.keys(pts), rect = s.getBoundingClientRect();
      if (pinch && ids.length === 2) {
        var a = pts[ids[0]], c = pts[ids[1]], d = Math.hypot(a[0] - c[0], a[1] - c[1]); if (!pinch.d) return;
        var f = d / pinch.d, vb = pinch.vb, nw = Math.min(8000, Math.max(120, vb[2] / f)), k = nw / vb[2];
        var px = ((a[0] + c[0]) / 2 - rect.left) / rect.width, py = ((a[1] + c[1]) / 2 - rect.top) / rect.height;
        var cx = vb[0] + vb[2] * px, cy = vb[1] + vb[3] * py; chSetVB([cx - (cx - vb[0]) * k, cy - (cy - vb[1]) * k, vb[2] * k, vb[3] * k]); moved = 99; return;
      }
      if (!start) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y; moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
      if (moved < 5) return;
      if (moved >= 5 && !s.hasPointerCapture(e.pointerId)) { try { s.setPointerCapture(e.pointerId); } catch (er) { } }
      var sc = start.vb[2] / rect.width; chSetVB([start.vb[0] - dx * sc, start.vb[1] - dy * sc, start.vb[2], start.vb[3]]);
    });
    function up(e) { delete pts[e.pointerId]; if (Object.keys(pts).length < 2) pinch = null; if (!Object.keys(pts).length) start = null; }
    s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
    b.addEventListener('click', function (e) { if (moved >= 5) { e.stopPropagation(); e.preventDefault(); moved = 0; } }, true);
    b.addEventListener('wheel', function (e) {
      var rect = s.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) { e.preventDefault(); chZoom(e.deltaY < 0 ? 1.12 : 1 / 1.12, (e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height); return; }
      var vb = vbNow(), sc = vb[2] / rect.width;
      var atTop = vb[1] <= 0 && e.deltaY < 0, atEnd = vb[1] + vb[3] >= +s.getAttribute('data-h') && e.deltaY > 0;
      if ((atTop || atEnd) && !e.deltaX) return; // let the page scroll at the ends
      e.preventDefault(); chSetVB([vb[0] + e.deltaX * sc, vb[1] + e.deltaY * sc, vb[2], vb[3]]);
    }, { passive: false });
  }
  function slGroup(key) {
    var S = W.SALASILAH, en = lang() === 'en', gi = +key.split(':')[1], g = S.family[gi]; if (!g) return slIntro();
    return '<article class="detail"><div class="dmeta"><span class="pill">' + esc(T('Keluarga Nabi ﷺ', 'The Prophet\'s family ﷺ')) + '</span></div><h2 id="sheetH">' + esc(P(g.g)) + '</h2><ul class="slparts">' +
      g.p.map(function (p, i) { return '<li class="ok"><button class="linkbtn" data-sl="f:' + gi + ':' + i + '"><b>' + esc(p[0]) + '</b></button>' + (p[1] ? '<p>' + esc(en ? p[2] : p[1]) + '</p>' : '') + '</li>'; }).join('') + '</ul></article>';
  }
  function rasulSalasilah() {
    if (!W.SALASILAH) return '<p class="muted">' + esc(T('Data salasilah tiada.', 'Lineage data missing.')) + '</p>';
    var mode = ui.slMode || 'muh';
    return '<div class="split"><div class="main-col"><h2 class="sec">' + esc(T('Salasilah', 'Lineage')) + '</h2>' +
      '<p class="lead">' + esc(T('Tekan mana-mana kotak untuk penerangan. SAHIH = disebut al-Quran, hadis sahih atau ijmak. KHILAF = riwayat ahli sejarah, tidak dapat dipastikan.', 'Tap any box for its explanation. AUTHENTIC = stated in the Quran, authentic hadith or consensus. DISPUTED = historians\' reports that cannot be confirmed.')) + '</p>' +
      '<div class="seg2 slseg"><button data-slm="muh" class="' + (mode === 'muh' ? 'on' : '') + '" aria-pressed="' + (mode === 'muh') + '">' + esc(T('Nabi Muhammad ﷺ · sahih hingga Adnan', 'Prophet Muhammad ﷺ · authentic to Adnan')) + '</button><button data-slm="adam" class="' + (mode === 'adam' ? 'on' : '') + '" aria-pressed="' + (mode === 'adam') + '">' + esc(T('25 Nabi dari Adam · Khilaf', '25 Prophets from Adam · disputed')) + '</button></div>' +
      '<div class="sllegend2">' + slBadge('s') + ' ' + esc(T('al-Quran, hadis sahih atau ijmak (garis hijau)', 'Quran, authentic hadith or consensus (green line)')) + ' &nbsp; ' + slBadge('k') + ' ' + esc(T('riwayat ahli sejarah / Taurat (garis putus-putus)', 'historians\' / Torah reports (dashed line)')) + '</div>' +
      chHtml(mode) +
      (mode === 'muh' ? '<h3 class="slg">' + esc(P(W.SALASILAH.family[0].g)) + '</h3><div class="slfam">' + W.SALASILAH.family[0].p.map(function (p, pi) { return slBox('f:0:' + pi, p[0], '', lang() === 'en' ? p[2] : p[1]); }).join('') + '</div>' : '') +
      '</div><aside class="side keep" id="side">' + slDetail(popupMode() ? '' : /^[pfmwg]:/.test(ui.sel) ? ui.sel : '') + '</aside></div>';
  }
  /* ----- Simpanan (bookmarks & notes) ----- */
  function labelOf(k) {
    var p = k.split(':'), id = p.slice(1).join(':');
    if (p[0] === 'ev' && EV[id]) return [T('Peristiwa', 'Event'), P(EV[id].t), 'data-ev="' + id + '"'];
    if (p[0] === 'nb' && NB[id]) return [T('Nabi', 'Prophet'), NB[id].n, 'data-nabi="' + id + '"'];
    if (p[0] === 'sh' && SH[id]) return [T('Sahabat', 'Companion'), SH[id].n, 'data-sh="' + id + '"'];
    if (p[0] === 'pl' && PL[id]) return [T('Tempat', 'Place'), P(PL[id].t), 'data-pl="' + id + '"'];
    if (p[0] === 'bn' && BN[id]) return [T('Nota buku', 'Book note'), P(BN[id].t), 'data-bn="' + id + '"'];
    if (p[0] === 'tm' && TM[id]) return [T('Tema', 'Theme'), P(TM[id].t), 'data-tm="' + id + '"'];
    if (p[0] === 'tl' && TL[id]) return [T('Tokoh lain', 'Other figure'), P(TL[id].n), 'data-tl="' + id + '"']; /* 1.5.0 */
    if (p[0] === 'sr' && KS[id]) return [T('Sariyyah', 'Expedition'), P(KS[id].t), 'data-sar="' + id + '"']; /* 1.9.0 */
    return null;
  }
  function pageSimpanan() {
    var bms = Object.keys(store.bm).sort(function (a, b) { return store.bm[b] - store.bm[a]; }).map(function (k) { return [k, labelOf(k)]; }).filter(function (x) { return x[1]; });
    var notes = Object.keys(store.notes).filter(function (k) { return store.notes[k] && labelOf(k); });
    return '<div class="page"><h1 class="ph">' + esc(T('Simpanan saya', 'My saved items')) + '</h1>' +
      '<h2 class="sec">' + esc(T('Disimpan', 'Saved')) + ' <small>' + bms.length + '</small></h2><div class="card">' + (bms.length ? '<ul class="mini">' + bms.map(function (x) { return '<li><button ' + x[1][2] + '><span>' + esc(x[1][0]) + '</span>' + esc(x[1][1]) + '</button></li>'; }).join('') + '</ul>' : '<p class="muted">' + esc(T('Belum ada. Tekan "Simpan" pada mana-mana butiran.', 'Nothing yet. Tap "Save" on any detail.')) + '</p>') + '</div>' +
      '<h2 class="sec">' + esc(T('Nota', 'Notes')) + ' <small>' + notes.length + '</small></h2><div class="card">' + (notes.length ? '<ul class="notes">' + notes.map(function (k) { var l = labelOf(k); return '<li><button ' + l[2] + '><b>' + esc(l[1]) + '</b></button><p>' + esc(store.notes[k]) + '</p></li>'; }).join('') + '</ul>' : '<p class="muted">' + esc(T('Belum ada nota.', 'No notes yet.')) + '</p>') + '</div>' + foot() + '</div>';
  }

  /* ----- Lagi (phone menu) ----- */
  function pageLagi() {
    var items = [['#pustaka', 'book', T('Perpustakaan', 'Library'), T(BOOKS.length + ' buku sumber, peta asal, kredit foto', BOOKS.length + ' source books, original maps, photo credits')],
      ['#kuiz', 'quiz', T('Kuiz', 'Quiz'), T('10 soalan rawak daripada garis masa dan para Nabi', '10 random questions from the timeline and the Prophets')],
      ['#simpanan', 'bookmark', T('Simpanan saya', 'My saved items'), T('Penanda dan nota anda', 'Your bookmarks and notes')],
      ['#rasul/sunnah', 'check', T('Sunnah harian', 'Daily sunnah'), T('Checklist sunnah hari ini', 'Today\'s sunnah checklist')]];
    return '<div class="page"><h1 class="ph">' + esc(T('Lagi', 'More')) + '</h1><div class="card list">' + items.map(function (x) { return '<a class="li" href="' + x[0] + '">' + icon(x[1]) + '<span class="grow"><b>' + esc(x[2]) + '</b><small>' + esc(x[3]) + '</small></span>' + icon('chev') + '</a>'; }).join('') +
      '<button class="li" data-act="search">' + icon('search') + '<span class="grow"><b>' + esc(T('Cari', 'Search')) + '</b><small>' + esc(T('Peristiwa, Nabi, Sahabat, sunnah, tempat', 'Events, Prophets, Companions, sunnah, places')) + '</small></span>' + icon('chev') + '</button>' +
      '<button class="li" data-act="settings">' + icon('settings') + '<span class="grow"><b>' + esc(T('Tetapan', 'Settings')) + '</b><small>' + esc(T('Tema, bahasa, saiz tulisan, versi, data', 'Theme, language, text size, version, data')) + '</small></span>' + icon('chev') + '</button></div>' + foot() + '</div>';
  }

  /* ----- Kuiz ----- */
  var quiz = null;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a, n, not) { return shuffle(a.filter(function (x) { return not.indexOf(x) < 0; })).slice(0, n); }
  function makeQuiz() {
    var qs = [], evs = shuffle(SIRAH);
    var ages = SIRAH.map(function (e) { return e.a; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    var hs = SIRAH.map(function (e) { return e.h; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    evs.slice(0, 4).forEach(function (e) { var o = shuffle([e.a].concat(pick(ages, 3, [e.a]))); qs.push({ q: T('Berapakah umur Rasulullah ﷺ ketika peristiwa ini: "' + P(e.t) + '"?', 'How old was the Prophet ﷺ at this event: "' + P(e.t) + '"?'), o: o.map(String), a: o.indexOf(e.a), ex: P(e.d), ref: (e.bk || []).map(bookRef).join(' · ') }); });
    evs.slice(4, 7).forEach(function (e) { var o = shuffle([e.h].concat(pick(hs, 3, [e.h]))); qs.push({ q: T('Bilakah berlakunya "' + P(e.t) + '"?', 'When did "' + P(e.t) + '" happen?'), o: o, a: o.indexOf(e.h), ex: P(e.d), ref: (e.bk || []).map(bookRef).join(' · ') }); });
    var nb = shuffle(NABI.filter(function (n) { return !n.rasul; }));
    nb.slice(0, 2).forEach(function (n) { var names = NABI.filter(function (x) { return !x.rasul; }).map(function (x) { return x.n; }); var o = shuffle([n.n].concat(pick(names, 3, [n.n]))); qs.push({ q: T('Nabi manakah yang berkaitan dengan: ' + P(n.place) + '?', 'Which Prophet is linked to: ' + P(n.place) + '?'), o: o, a: o.indexOf(n.n), ex: P(n.d), ref: 'Atlas, ' + T('hlm. ', 'p. ') + n.p }); });
    var ul = NABI.filter(function (n) { return n.ulul && !n.rasul; }).map(function (n) { return n.n; }), not = shuffle(NABI.filter(function (n) { return !n.ulul; }))[0].n;
    var o1 = shuffle(pick(ul, 3, []).concat([not])); qs.push({ q: T('Yang manakah BUKAN Ulul Azmi?', 'Which one is NOT one of the Ulul Azm?'), o: o1, a: o1.indexOf(not), ex: T('Ulul Azmi: Nabi Nuh, Ibrahim, Musa, Isa dan Muhammad ﷺ.', 'Ulul Azm: Nuh, Ibrahim, Musa, Isa and Muhammad ﷺ.'), ref: '' });
    return { qs: shuffle(qs), i: 0, score: 0, ans: null };
  }
  function pageKuiz() {
    var best = store.quiz.best || 0;
    if (!quiz) return '<div class="page"><h1 class="ph">' + esc(T('Kuiz', 'Quiz')) + '</h1><div class="card quizstart"><p>' + esc(T('10 soalan rawak daripada garis masa Rasulullah ﷺ dan kisah para Nabi. Setiap jawapan disertakan penerangan dan rujukan buku.', '10 random questions from the Prophet\'s ﷺ timeline and the Prophets. Each answer comes with an explanation and a book reference.')) + '</p>' +
      '<p class="muted">' + esc(T('Markah terbaik: ', 'Best score: ') + best + '/10') + '</p><button class="btn pri" data-act="quiz-start">' + esc(T('Mula kuiz', 'Start quiz')) + '</button></div>' + foot() + '</div>';
    if (quiz.i >= quiz.qs.length) return '<div class="page"><h1 class="ph">' + esc(T('Keputusan', 'Result')) + '</h1><div class="card quizstart"><b class="big">' + quiz.score + '/' + quiz.qs.length + '</b><p>' + esc(quiz.score >= 8 ? T('Cemerlang! Teruskan membaca sirah.', 'Excellent! Keep reading the seerah.') : quiz.score >= 5 ? T('Bagus. Ulang kaji peristiwa yang tersilap.', 'Good. Review the ones you missed.') : T('Teruskan belajar - baca semula garis masa.', 'Keep learning - read the timeline again.')) + '</p><button class="btn pri" data-act="quiz-start">' + esc(T('Cuba lagi', 'Try again')) + '</button></div>' + foot() + '</div>';
    var q = quiz.qs[quiz.i];
    return '<div class="page"><h1 class="ph">' + esc(T('Kuiz', 'Quiz')) + ' <small>' + (quiz.i + 1) + '/' + quiz.qs.length + '</small></h1><div class="card quiz"><p class="qq">' + esc(q.q) + '</p><div class="opts">' + q.o.map(function (o, i) {
      var cls = quiz.ans == null ? '' : (i === q.a ? ' right' : i === quiz.ans ? ' wrong' : '');
      return '<button class="opt' + cls + '" data-opt="' + i + '"' + (quiz.ans != null ? ' disabled' : '') + '>' + esc(o) + '</button>';
    }).join('') + '</div>' + (quiz.ans != null ? '<div class="khbox ' + (quiz.ans === q.a ? 'okb' : '') + '"><b>' + esc(quiz.ans === q.a ? T('Betul!', 'Correct!') : T('Belum tepat.', 'Not quite.')) + '</b> ' + esc(q.ex) + (q.ref ? '<br><small>' + esc(q.ref) + '</small>' : '') + '</div><button class="btn pri" data-act="quiz-next">' + esc(T('Seterusnya', 'Next')) + '</button>' : '') + '</div>' + foot() + '</div>';
  }

  /* ============ ROUTER & RENDER ============ */
  function render(keepScroll) {
    var parts = route.split('/'), top = parts[0], html;
    if (top === 'rasul') html = pageRasul(parts[1]);
    else if (top === 'nabi') html = pageNabi();
    else if (top === 'tokoh') html = pageTokoh();
    else if (top === 'peta') html = pagePeta2();
    else if (top === 'relik') html = pageRelik();   /* 1.7.0 */
    else if (top === 'pustaka') html = parts[1] ? pageBuku(parts[1]) : pagePustaka();
    else if (top === 'kuiz') html = pageKuiz();
    else if (top === 'simpanan') html = pageSimpanan();
    else if (top === 'lagi') html = pageLagi();
    else html = pageHome();
    var v = $('view'), y = v.scrollTop;
    v.innerHTML = html;
    v.setAttribute('data-page', top || 'home');
    if (popupMode()) [].forEach.call(v.querySelectorAll('aside.side:not(.static):not(.reader):not(.keep), #nabiDet'), function (a) { a.innerHTML = ''; });
    if (top === 'nabi') animMap();
    if (top === 'peta') pmAnim();
    if (document.querySelector('.chartbox')) chInit();
    if (keepScroll) v.scrollTop = y; else v.scrollTop = 0;
    paintMenu();
  }
  function go(r) { if (location.hash.replace('#', '') !== r) location.hash = r; else { route = r; render(); } }
  /* 1.6.0: go to a page, then open a popup there */
  var pendDet = null;
  function goShow(r, fn) {
    if (location.hash.replace('#', '') !== r) { pendDet = fn; location.hash = r; }
    else { if (route !== r) { route = r; render(); } fn(); }
  }
  function runPend() { if (pendDet) { var f = pendDet; pendDet = null; f(); } }
  W.addEventListener('hashchange', function () {
    var r = location.hash.replace('#', ''); if (r === 'home') r = '';
    if (r === route) { runPend(); return; }
    var sameTop = r.split('/')[0] === route.split('/')[0];
    if (!sameTop && !pendDet) ui.sel = '';
    route = r; closeSheet(); render(); LS.set('as_route', r);
    runPend();
  });

  /* ---------- details: side panel (wide) or sheet ---------- */
  /* 1.6.0: every detail card opens as a popup in the middle of the screen (all screen sizes).
     Only the reading pane of a book in the Library (aside.side.reader, from 800 px) stays a fixed column.
     The old side-panel branch is kept below (popupMode() = false would bring it back). */
  function popupMode() { return true; }
  /* the open popup is drawn again when the language changes */
  var curDet = null;
  function detHtml(kind, id) {
    var m = { ev: EV, nabi: NB, tl: TL, sh: SH, tm: TM, bn: BN, pl: PL }[kind];
    if (kind === 'sl') return slDetail(id);
    if (kind === 'sar') return sarDetail(KS[id]);   /* 1.9.0 */
    if (!m || !m[id]) return '';
    return kind === 'ev' ? evDetail(m[id]) : kind === 'nabi' ? nabiDetail(m[id]) : kind === 'tl' ? tlDetail(m[id]) : kind === 'sh' ? shDetail(m[id]) : kind === 'tm' ? temaDetail(m[id]) : kind === 'bn' ? bnDetail(m[id]) : plDetail(m[id]);
  }
  function refreshSheet() {
    if (!curDet || !$('sheet').classList.contains('on')) return;
    var h = detHtml(curDet.kind, curDet.id); if (!h) return;
    var b = $('sheetBody'), y = b.scrollTop; b.innerHTML = h; b.scrollTop = y;
  }
  function showDetail(html, kind, id) {
    var side = $('side');
    curDet = kind ? { kind: kind, id: id } : null;
    if (popupMode()) {
      if (side && side.classList.contains('reader') && W.matchMedia('(min-width: 800px)').matches) {
        side.innerHTML = html; side.scrollTop = 0;
        [].forEach.call(document.querySelectorAll('.sel'), function (x) { x.classList.remove('sel'); });
        var mr = document.querySelector('[data-' + kind + '="' + id + '"]'); if (mr) mr.classList.add('sel');
        ui.sel = id;
        if (side.getBoundingClientRect().top < 0) side.scrollIntoView({ block: 'start' });
        return;
      }
      [].forEach.call(document.querySelectorAll('#view .sel'), function (x) { x.classList.remove('sel'); });
      var mp = kind && document.querySelector('#view [data-' + kind + '="' + id + '"]'); if (mp) { (mp.closest('.ev') || mp).classList.add('sel'); }
      if (kind && kind !== 'tl') ui.sel = id;
      $('sheetBody').innerHTML = html; $('sheet').classList.add('on'); $('sheetBody').scrollTop = 0;
      setTimeout(function () { var b = $('sheetX'); if (b) b.focus(); }, 30);
      return;
    }
    if (side && isWide() && !side.classList.contains('static')) {
      side.innerHTML = html; side.scrollTop = 0;
      [].forEach.call(document.querySelectorAll('.sel'), function (x) { x.classList.remove('sel'); });
      var m = document.querySelector('[data-' + kind + '="' + id + '"]'); if (m) { var c = m.closest('.ev') || m; c.classList.add('sel'); }
      ui.sel = id;
      if (side.getBoundingClientRect().top < 0) side.scrollIntoView({ block: 'start' });
      return;
    }
    $('sheetBody').innerHTML = html; $('sheet').classList.add('on'); $('sheetBody').scrollTop = 0;
    setTimeout(function () { var b = $('sheetX'); if (b) b.focus(); }, 30);
  }
  function closeSheet() { var sh = $('sheet'); if (!sh.classList.contains('on')) return; sh.classList.remove('on'); $('sheetBody').innerHTML = ''; curDet = null; }   /* 1.6.0: empty the popup on close (no hidden duplicate cards / note boxes) */
  $('sheetX').onclick = closeSheet;
  $('sheet').addEventListener('click', function (e) { if (e.target === $('sheet')) closeSheet(); });
  function openEv(id, goRasul) {
    var e = EV[id]; if (!e) return;
    LS.set('as_last_ev', id);
    if (goRasul && route.split('/')[0] !== 'rasul') { ui.sel = id; ui.ph = 'all'; ui.cat = 'all'; goShow('rasul/sirah', function () { showDetail(evDetail(e), 'ev', id); }); return; }
    showDetail(evDetail(e), 'ev', id);
  }

  /* ---------- clicks ---------- */
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-ev],[data-nabi],[data-sh],[data-pl],[data-src],[data-ph],[data-cat],[data-full],[data-nf],[data-map],[data-scat],[data-sun],[data-smine],[data-nabiall],[data-ddreset],[data-bn],[data-tm],[data-tl],[data-sl],[data-slm],[data-slx],[data-chz],[data-bm],[data-read],[data-act],[data-opt],[data-jr],[data-pg],[data-pv],[data-pp],[data-pz],[data-pasal],[data-sar],[data-pest]');
    if (!t || t.closest('#cmdk')) return;
    var d = t.dataset;
    if (d.ev) { ev.preventDefault(); openEv(d.ev, d.go === 'rasul' || t.closest('.home2, #sheet .detail') && route.split('/')[0] !== 'rasul'); return; }
    if (d.nabi) {
      if (route !== 'nabi') { ui.sel = d.nabi; ui.nabiF = ui.nabiF === 'tl' ? 'all' : ui.nabiF; closeSheet(); goShow('nabi', function () { showDetail(nabiDetail(NB[d.nabi]), 'nabi', d.nabi); }); return; }
      ui.sel = d.nabi;
      if (popupMode()) { showDetail(nabiDetail(NB[d.nabi]), 'nabi', d.nabi); [].forEach.call(document.querySelectorAll('.ncard'), function (x) { x.classList.toggle('sel', x.getAttribute('data-nabi') === d.nabi); }); rerenderMapOnly(); return; }
      var nd = $('nabiDet');
      if (nd) { nd.innerHTML = nabiDetail(NB[d.nabi]); closeSheet(); [].forEach.call(document.querySelectorAll('.ncard'), function (x) { x.classList.toggle('sel', x.getAttribute('data-nabi') === d.nabi); }); }
      else showDetail(nabiDetail(NB[d.nabi]), 'nabi', d.nabi);
      rerenderMapOnly(); return;
    }
    if (d.slm) { ui.slMode = d.slm; ui.sel = ''; closeSheet(); if (route !== 'rasul/salasilah') go('rasul/salasilah'); else render(true); return; }
    if (d.sl) { ui.sel = d.sl; showDetail(slDetail(d.sl), 'sl', d.sl); chHL(d.sl); return; }
    if (d.slx) { ui.slOpen = ui.slOpen || {}; ui.slOpen[d.slx] = !ui.slOpen[d.slx]; var cw = document.querySelector('.chartwrap'); if (cw) { CH.keep = true; cw.outerHTML = chHtml(CH.mode || ui.slMode || 'muh'); chInit(); } return; }
    if (d.chz) { if (d.chz === 'in') chZoom(1.25); else if (d.chz === 'out') chZoom(0.8); else if (d.chz === 'fit') chFit(true); else if (d.chz === 'png') chPng(); return; }
    if (d.nabiall) { ui.sel = ''; rerenderMapOnly(); var nd2 = $('nabiDet'); if (nd2) { nd2.innerHTML = '<div class="hint">' + icon('scroll') + '<p>' + esc(T('Pilih seorang Nabi pada peta atau senarai.', 'Pick a Prophet on the map or in the list.')) + '</p></div>'; [].forEach.call(document.querySelectorAll('.ncard.sel'), function (x) { x.classList.remove('sel'); }); } var sd = $('side'); if (sd && route === 'nabi') { sd.innerHTML = '<div class="hint">' + icon('scroll') + '<p>' + esc(T('Pilih seorang Nabi pada peta atau senarai.', 'Pick a Prophet on the map or in the list.')) + '</p></div>'; [].forEach.call(document.querySelectorAll('.ncard.sel'), function (x) { x.classList.remove('sel'); }); } return; }
    if (d.bn && BN[d.bn]) { ui.sel = d.bn; showDetail(bnDetail(BN[d.bn]), 'bn', d.bn); return; }
    if (d.tl && TL[d.tl]) { /* 1.5.0 other figures */
      if (route !== 'nabi') { ui.sel = 'tl:' + d.tl; ui.nabiF = 'tl'; closeSheet(); goShow('nabi', function () { showDetail(tlDetail(TL[d.tl]), 'tl', d.tl); }); return; }
      ui.sel = 'tl:' + d.tl;
      if (popupMode()) { showDetail(tlDetail(TL[d.tl]), 'tl', d.tl); [].forEach.call(document.querySelectorAll('.ncard'), function (x) { x.classList.toggle('sel', x.getAttribute('data-tl') === d.tl); }); return; }
      var tnd = $('nabiDet');
      if (tnd) { tnd.innerHTML = tlDetail(TL[d.tl]); closeSheet(); tnd.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
      else showDetail(tlDetail(TL[d.tl]), 'tl', d.tl);
      [].forEach.call(document.querySelectorAll('.ncard'), function (x) { x.classList.toggle('sel', x.getAttribute('data-tl') === d.tl); });
      return;
    }
    if (d.tm && TM[d.tm]) { ui.sel = d.tm; showDetail(temaDetail(TM[d.tm]), 'tm', d.tm); return; }
    if (d.sar && KS[d.sar]) { if (route !== 'rasul/perang' && !t.closest('#sheet')) { goShow('rasul/perang', function () { showDetail(sarDetail(KS[d.sar]), 'sar', d.sar); }); return; } showDetail(sarDetail(KS[d.sar]), 'sar', d.sar); return; }   /* 1.9.0 */
    if (d.pest) { ui.pEst = ui.pEst === false; pmRefresh(); var pb = document.querySelector('[data-pest]'); if (pb) { pb.classList.toggle('pri', ui.pEst !== false); pb.setAttribute('aria-pressed', String(ui.pEst !== false)); } return; }   /* 1.9.0: show / hide estimated pins */
    if (d.ddreset) { ui.ph = 'all'; ui.cat = 'all'; render(true); return; }
    if (d.sh) { if (route !== 'tokoh') { ui.sel = d.sh; goShow('tokoh', function () { showDetail(shDetail(SH[d.sh]), 'sh', d.sh); }); return; } showDetail(shDetail(SH[d.sh]), 'sh', d.sh); return; }
    if (d.pl) { showDetailSheet(plDetail(PL[d.pl]), 'pl', d.pl); return; }
    if (d.src) { var s = (W.SOURCE_PAGES || [])[+d.src]; if (s) showDetailSheet('<article class="detail"><h2 id="sheetH">' + esc(P(s.t)) + '</h2><p class="src">' + esc(BOOK.atlas.t + ', ' + T('hlm. ', 'p. ') + s.p) + '</p><img class="full" src="' + esc(s.img) + '" alt="' + esc(P(s.t)) + '"></article>'); return; }
    if (d.ph) { ui.ph = d.ph; render(true); return; }
    if (d.cat) { ui.cat = d.cat; render(true); return; }
    if (d.full) { ui.full = d.full === '1'; LS.set('as_full', d.full); render(true); return; }
    if (d.nf) { ui.nabiF = d.nf; if (d.nf === 'tl' && NB[ui.sel]) ui.sel = ''; render(true); return; }
    /* 1.6.0: Peta Perjalanan buttons, Peta & tempat bersejarah (group, map view, place, zoom out, Atlas pages) */
    if (d.jr) { ui.jr = d.jr; render(true); return; }
    if (d.pg) { var g0 = PGRP[d.pg]; if (!g0) return; ui.pg = d.pg; ui.pv = g0.maps[0]; ui.pp = ''; pmVB = null; render(true); return; }
    if (d.pv) { if (!PMAPS[d.pv]) return; ui.pv = d.pv; pmRefresh(); return; }
    if (d.pz) { ui.pp = ''; pmRefresh(); return; }
    if (d.pasal) { ui.pAsal = !ui.pAsal; render(true); return; }
    if (d.pp) {
      var pp = PL[d.pp]; if (!pp) return;
      if (ui.pp === d.pp) { showDetailSheet(plDetail(pp), 'pl', d.pp); return; }
      var q = pxy(pp); if (!q) { showDetailSheet(plDetail(pp), 'pl', d.pp); return; }   /* 1.9.0: a place with no pin opens its card straight away */
      ui.pp = d.pp; ui.pv = q.m;
      pmRefresh();
      if (t.closest('.pmap')) { var cd = document.querySelector('.pllist [data-pp="' + d.pp + '"]'); if (cd) cd.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      return;
    }
    if (d.map) { ui.map = d.map; render(true); return; }
    if (d.scat) { ui.sunCat = d.scat; render(true); return; }
    if (d.sun) { var k = today(); store.sunDay[k] = store.sunDay[k] || {}; if (store.sunDay[k][d.sun]) delete store.sunDay[k][d.sun]; else store.sunDay[k][d.sun] = 1; save(); render(true); return; }
    if (d.smine) { if (store.sunMine[d.smine]) delete store.sunMine[d.smine]; else store.sunMine[d.smine] = Date.now(); save(); render(true); return; }
    if (d.bm) { toggleBm(d.bm); var on = isBm(d.bm); t.classList.toggle('pri', on); t.innerHTML = icon('bookmark') + esc(on ? T('Disimpan', 'Saved') : T('Simpan', 'Save')); toast(on ? T('Disimpan dalam "Simpanan saya"', 'Saved to "My saved items"') : T('Dibuang daripada simpanan', 'Removed from saved items')); return; }
    if (d.read) { if (store.read[d.read]) delete store.read[d.read]; else store.read[d.read] = today(); save(); var on2 = !!store.read[d.read]; t.classList.toggle('pri', on2); t.innerHTML = icon('check') + esc(on2 ? T('Sudah dibaca', 'Read') : T('Tanda sudah baca', 'Mark as read')); return; }
    if (d.opt != null && quiz && quiz.ans == null) { quiz.ans = +d.opt; if (quiz.ans === quiz.qs[quiz.i].a) quiz.score++; render(true); return; }
    if (d.act === 'quiz-start') { quiz = makeQuiz(); render(); return; }
    if (d.act === 'quiz-next') { quiz.i++; quiz.ans = null; if (quiz.i >= quiz.qs.length) { store.quiz.best = Math.max(store.quiz.best || 0, quiz.score); store.quiz.last = { score: quiz.score, date: today() }; save(); } render(); return; }
    if (d.act === 'search') { openCmdk(); return; }
    if (d.act === 'settings') { openSettings(); return; }
  });
  function showDetailSheet(html, kind, id) { curDet = kind ? { kind: kind, id: id } : null; $('sheetBody').innerHTML = html; $('sheet').classList.add('on'); $('sheetBody').scrollTop = 0; }
  function rerenderMapOnly() { var f = document.querySelector('.rmap.vint:not(.mini)'); if (f) { f.outerHTML = regionMap(ui.sel); animMap(); } }
  /* 1.2.0: dropdown filters */
  document.addEventListener('change', function (e) {
    var el = e.target; if (!el.dataset || !el.dataset.dd) return;
    var k = el.dataset.dd, v = el.value;
    if (k === 'ph') ui.ph = v; else if (k === 'cat') ui.cat = v; else if (k === 'scat') ui.sunCat = v; else return;
    render(true); var n = document.querySelector('select[data-dd="' + k + '"]'); if (n) n.focus();
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.npin, .vpin, .vplace')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
  /* notes save as you type; search boxes filter as you type */
  var nT = null;
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.dataset && el.dataset.note) { clearTimeout(nT); var k = el.dataset.note, v = el.value; nT = setTimeout(function () { if (v.trim()) store.notes[k] = v; else delete store.notes[k]; save(); }, 300); return; }
    if (el.id === 'sunQ' || el.id === 'tokQ') {
      ui[el.id] = el.value; var pos = el.selectionStart; render(true);
      var n = $(el.id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) { /* */ } }
    }
  });
  $('brandBtn').onclick = function () { go(''); };
  $('backBtn').onclick = function () { history.length > 1 ? history.back() : go(''); };

  /* ---------- theme, text size ---------- */
  var THEMES = ['emerald', 'dark', 'light'];
  function setTheme(th) {
    if (THEMES.indexOf(th) < 0) th = 'emerald';
    document.documentElement.setAttribute('data-theme', th); LS.set('as_theme', th);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', th === 'light' ? '#f6efe0' : th === 'dark' ? '#14110d' : '#06231a');
    [].forEach.call(document.querySelectorAll('[data-theme-set]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === th)); });
    [].forEach.call(document.querySelectorAll('[data-theme-btn]'), function (b) { b.classList.toggle('pri', b.getAttribute('data-theme-btn') === th); });
  }
  [].forEach.call(document.querySelectorAll('[data-theme-set]'), function (b) { b.onclick = function () { setTheme(b.getAttribute('data-theme-set')); }; });
  [].forEach.call(document.querySelectorAll('[data-theme-btn]'), function (b) { b.onclick = function () { setTheme(b.getAttribute('data-theme-btn')); }; });
  $('themeCycle').onclick = function () { var c = document.documentElement.getAttribute('data-theme'); setTheme(THEMES[(THEMES.indexOf(c) + 1) % 3]); toast(T('Tema: ', 'Theme: ') + { emerald: T('Zamrud', 'Emerald'), dark: T('Gelap', 'Dark'), light: T('Cerah', 'Light') }[document.documentElement.getAttribute('data-theme')]); };
  function applyZoom() { var z = parseFloat(LS.get('as_zoom', '1')) || 1; $('view').style.zoom = z === 1 ? '' : String(z); [].forEach.call(document.querySelectorAll('[data-zoom]'), function (b) { b.classList.toggle('pri', b.getAttribute('data-zoom') === LS.get('as_zoom', '1')); }); }
  [].forEach.call(document.querySelectorAll('[data-zoom]'), function (b) { b.onclick = function () { LS.set('as_zoom', b.getAttribute('data-zoom')); applyZoom(); }; });

  /* ---------- settings, export / import ---------- */
  function fmtMB(b) { return b >= 1073741824 ? (b / 1073741824).toFixed(1) + ' GB' : (b / 1048576).toFixed(1) + ' MB'; }
  function openSettings() {
    applyZoom(); setTheme(document.documentElement.getAttribute('data-theme'));
    $('verTxt').textContent = String(W.APP_VERSION || '');
    $('phoneSect').hidden = !D;
    if (D) {
      var inf = D.info() || {};
      $('dataTxt').textContent = inf.dataDir ? T('Folder data: ', 'Data folder: ') + inf.dataDir + (inf.portable ? ' (portable)' : '') : '';
      $('offTxt').textContent = 'Desktop app ' + (inf.version || ''); $('verBtn').hidden = true;
    } else if (W.OIMPWA) {
      W.OIMPWA.describe(function (t) { $('offTxt').textContent = t; }); $('verBtn').hidden = false; $('pwaSect').hidden = false;
      W.OIMPWA.status(function (o) { var L = W.OIMPWA.lines(o); $('instTxt').textContent = L[0][1]; $('perTxt').textContent = L[2][1]; });
    } else { $('offTxt').textContent = String(W.APP_VERSION || '-'); $('verBtn').hidden = true; }
    updSection();
    if (navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then(function (e) { $('storeTxt').textContent = fmtMB(e.usage || 0) + ' / ' + fmtMB(e.quota || 0) + ' (' + ((e.usage || 0) / (e.quota || 1) * 100).toFixed(1) + '%)'; });
    else $('storeTxt').textContent = '-';
    $('setModal').classList.add('on');
  }
  /* 1.5.1: Settings > Offline & update - version here and on the PC, offline copy figures, missing files, force update */
  function updSection() {
    var s = $('updSect'); if (!s) return;
    var here = String(W.APP_VERSION || '-');
    if (D) {
      s.hidden = !D.forceUpdate; $('fixBtn').hidden = true; $('offLine').textContent = '';
      $('verLine').textContent = 'Desktop app ' + ((D.info() || {}).version || '') + ' · ' + here;
      $('forceNote').textContent = T('Kemas kini paksa mengosongkan cache tetingkap app dan memuat semula dari pelayan dalam PC ini. Simpanan, nota, tanda sunnah dan tetapan anda kekal.', 'Force update empties the app window\'s cache and reloads it from the server on this PC. Your bookmarks, notes, sunnah ticks and settings are kept.');
      return;
    }
    if (!W.OIMPWA || !W.OIMPWA.stats) { s.hidden = true; return; }
    s.hidden = false; $('fixBtn').hidden = false;
    $('verLine').textContent = T('Menyemak versi di PC…', 'Checking the version on the PC…');
    W.OIMPWA.pcVersion().then(function (v) {
      var pc = String(v && v.version || '?');
      $('verLine').textContent = 'This device: ' + here + ' · PC: ' + pc + (pc !== here ? ' - a newer version is available' : ' - up to date');
    }, function () { $('verLine').textContent = 'This device: ' + here + ' · PC: not reachable now'; });
    W.OIMPWA.stats(function (o) {
      if (!o) { $('offLine').textContent = ''; return; }
      $('offLine').textContent = 'Offline copy: ' + o.have + ' / ' + o.files + ' files · ' + (o.haveBytes / 1048576).toFixed(1) + ' MB' + (o.persisted == null ? '' : o.persisted ? ' · storage protected' : ' · storage not protected');
      $('fixBtn').disabled = o.have >= o.files;
    });
  }
  $('fixBtn').onclick = function () {
    if (!W.OIMPWA) return;
    W.OIMPWA.stats(function (o) {
      if (o && o.have >= o.files) { toast(T('Semua fail sudah disimpan offline.', 'All files are already stored offline.'), 'ok'); return; }
      $('setModal').classList.remove('on'); W.OIMPWA.download(true);
    });
  };
  $('forceBtn').onclick = function () {
    if (D && D.forceUpdate) { toast(T('Mengosongkan cache dan memuat semula…', 'Clearing the cache and reloading…'), '', 4000); D.forceUpdate(); return; }
    if (W.OIMPWA && W.OIMPWA.force) { $('setModal').classList.remove('on'); W.OIMPWA.force(); }
  };
  $('setBtn').onclick = openSettings;
  $('setClose').onclick = function () { $('setModal').classList.remove('on'); };
  $('offChk').onclick = function () { $('setModal').classList.remove('on'); if (W.OIMPWA) W.OIMPWA.show(); };
  $('verBtn').onclick = function () { var u = $('updBtn'); if (u && u.onclick) u.onclick(); };
  $('phoneBtn').onclick = function () { if (D && D.openPhoneSetup) D.openPhoneSetup(); };
  [$('setModal'), $('askModal')].forEach(function (m) { m.addEventListener('click', function (e) { if (e.target === m) m.classList.remove('on'); }); });
  $('expBtn').onclick = function () {
    var blob = new Blob([JSON.stringify({ app: 'Atlas Sirah', version: W.APP_VERSION || '', exported: new Date().toISOString(), data: store }, null, 2)], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'atlas-sirah-' + today() + '.json'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };
  $('impFile').onchange = function () {
    var f = this.files && this.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var o = JSON.parse(r.result), d = o && o.data;
        if (!d || typeof d !== 'object') throw new Error('bad');
        /* merge: keep what is on this device, add what the file has */
        ['bm', 'notes', 'read', 'sunMine', 'quiz'].forEach(function (k) { if (d[k] && typeof d[k] === 'object') Object.keys(d[k]).forEach(function (x) { if (store[k][x] == null) store[k][x] = d[k][x]; }); });
        if (d.sunDay) Object.keys(d.sunDay).forEach(function (day) { store.sunDay[day] = store.sunDay[day] || {}; Object.keys(d.sunDay[day] || {}).forEach(function (x) { store.sunDay[day][x] = 1; }); });
        save(); render(true); toast(T('Data diimport (digabung dengan data sedia ada).', 'Data imported (merged with existing data).'));
      } catch (e) { toast(T('Fail ini bukan eksport Atlas Sirah.', 'This file is not an Atlas Sirah export.'), 'warn'); }
    };
    r.readAsText(f); this.value = '';
  };

  /* ---------- search (Ctrl+K) ---------- */
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’`‘]/g, ''); }
  var INDEX = null;
  function buildIndex() {
    INDEX = [];
    var bmn = function (o) { return o ? (o.bm || '') + ' ' + (o.en || '') : ''; };
    SIRAH.forEach(function (e) { INDEX.push({ w: 3, k: T('Peristiwa', 'Event'), ic: 'star', n: function () { return P(e.t); }, d: function () { return e.h + ' · ' + e.ce; }, s: norm(bmn(e.t) + ' ' + bmn(e.d) + ' ' + e.h + ' ' + e.ce + ' ' + ((LONG[e.id] || {}).p || []).join(' ') + ' ' + ((LONG_EN[e.id] || {}).p || []).join(' ') + ' ' + ((DEEP[e.id] || {}).bm || []).map(function (q) { return q.h + ' ' + (q.p || []).join(' '); }).join(' ') + ' ' + (KTD[e.id] || []).map(function (q) { return bmn(q.h) + ' ' + q.bm + ' ' + q.en; }).join(' ')), run: function () { openEv(e.id, true); } }); });
    KTS.forEach(function (x) { INDEX.push({ k: T('Sariyyah', 'Expedition'), ic: 'sword', n: function () { return P(x.t); }, d: function () { return x.h + (x.lead ? ' · ' + x.lead : ''); }, s: norm('sariyyah ' + bmn(x.t) + ' ' + bmn(x.d) + ' ' + (x.lead || '') + ' ' + x.h), run: function () { goShow('rasul/perang', function () { showDetail(sarDetail(x), 'sar', x.id); }); } }); });   /* 1.9.0 */
    TLAIN.forEach(function (x) { INDEX.push({ k: T('Tokoh lain', 'Other figure'), ic: 'users', n: function () { return P(x.n); }, d: function () { return P(x.st); }, s: norm(bmn(x.n) + ' ' + bmn(x.st) + ' ' + bmn(x.d) + ' ' + (x.bm || []).join(' ') + ' ' + (x.en || []).join(' ')), run: function () { ui.sel = 'tl:' + x.id; ui.nabiF = 'tl'; goShow('nabi', function () { showDetail(tlDetail(x), 'tl', x.id); }); } }); });
    NABI.forEach(function (n) { INDEX.push({ k: T('Nabi', 'Prophet'), ic: 'scroll', n: function () { return T('Nabi ', 'Prophet ') + n.n; }, d: function () { return P(n.place); }, s: norm('nabi ' + n.n + ' ' + bmn(n.place) + ' ' + bmn(n.d) + ' ' + ((NBL[n.id] || {}).bm || []).join(' ') + ' ' + ((NBDEEP[n.id] || {}).bm || []).map(function (q) { return q.h + ' ' + (q.p || []).join(' '); }).join(' ')), run: function () { ui.sel = n.id; if (ui.nabiF === 'tl') ui.nabiF = 'all'; goShow('nabi', function () { showDetail(nabiDetail(n), 'nabi', n.id); }); } }); });
    SAHABAT.forEach(function (s) { INDEX.push({ k: s.kind === 'lain' ? T('Tokoh', 'Figure') : T('Sahabat', 'Companion'), ic: 'users', n: function () { return s.n; }, d: function () { return s.tg ? P(s.tg) : s.tag; }, s: norm(s.n + ' ' + s.tag + ' ' + bmn(s.tg) + ' ' + (KTT[s.id] || []).map(function (q) { return q.bm + ' ' + q.en; }).join(' ') + ' ' + ((SHB[s.id] || {}).bm || []).join(' ') + ' ' + ((SHB[s.id] || {}).en || []).join(' ')), run: function () { ui.sel = s.id; goShow('tokoh', function () { showDetail(shDetail(s), 'sh', s.id); }); } }); });
    SUNNAH.forEach(function (s) { INDEX.push({ k: 'Sunnah', ic: 'check', n: function () { return sunT(s); }, d: function () { return '354 Sunnah, ' + T('hlm. ', 'p. ') + s.p; }, s: norm('sunnah ' + s.t + ' ' + ((STR[s.id] || {}).bm || '') + ' ' + ((STR[s.id] || {}).en || '')), run: function () { ui.sunCat = 'all'; ui.sunQ = sunT(s); go('rasul/sunnah'); } }); });
    PLACES.forEach(function (p) { INDEX.push({ k: T('Tempat', 'Place'), ic: 'pin', n: function () { return P(p.t); }, d: function () { return P(p.lead).slice(0, 90); }, s: norm(bmn(p.t) + ' ' + bmn(p.lead)), run: function () { showDetailSheet(plDetail(p)); } }); });
    (W.GHAZWAH || []).forEach(function (g) { INDEX.push({ k: 'Ghazwah', ic: 'sword', n: function () { return g[1].replace(' ⭐', ''); }, d: function () { return g[0]; }, s: norm('perang ghazwah ' + g[1] + ' ' + g[0]), run: function () { go('rasul/perang'); } }); });
    (W.RELIK || []).forEach(function (r) { if (!r || !r.id || !r.t) return; INDEX.push({ k: r.src === 'bukan' ? T('Relik (bukan Islam)', 'Relic (non-Islamic)') : T('Relik', 'Relic'), ic: 'relic', n: function () { return P(r.t); }, d: function () { return P((RLCAT || {})[r.c] || '') + (r.pl ? ' · ' + P(r.pl) : ''); }, s: norm('relik relic ' + bmn(r.t) + ' ' + bmn(r.pl) + ' ' + bmn(r.nota)), run: function () { ui.rlC = 'all'; ui.rlN = 'all'; ui.rlT = 'all'; ui.rlS = r.src === 'bukan' ? 'bukan' : 'islam'; if (location.hash.replace('#', '') === 'relik') render(true); goShow('relik', function () { var el = document.getElementById('rl-' + r.id); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('sel'); } }); } }); });   /* 1.7.0 */
    BNOTES.forEach(function (x) { INDEX.push({ k: T('Nota buku', 'Book note'), ic: 'book', n: function () { return P(x.t); }, d: function () { return bkName(x.b) + ', ' + pgOf(x); }, s: norm(bmn(x.t) + ' ' + bmn(x.cht) + ' ' + (x.bm || []).join(' ') + ' ' + (x.en || []).join(' ')), run: function () { ui.sel = x.id; goShow('pustaka/' + x.b, function () { if (!(W.matchMedia('(min-width: 800px)').matches && $('side'))) showDetail(bnDetail(x), 'bn', x.id); }); } }); });
    TEMA.forEach(function (t) { INDEX.push({ w: 2, k: T('Tema', 'Theme'), ic: 'book', n: function () { return P(t.t); }, d: function () { return ''; }, s: norm(bmn(t.t) + ' ' + (t.bm || []).map(function (q) { return q.h + ' ' + (q.p || []).join(' '); }).join(' ')), run: function () { if (t.id === 'salasilah') { ui.sel = ''; go('rasul/salasilah'); return; } ui.sel = t.id; go('rasul/tema'); if (!isWide()) showDetail(temaDetail(t), 'tm', t.id); } }); });
    BOOKS.forEach(function (b) { INDEX.push({ k: T('Buku', 'Book'), ic: 'book', n: function () { return b.t; }, d: function () { return b.a; }, s: norm(b.t + ' ' + b.a), run: function () { go('pustaka'); } }); });
    MENU.forEach(function (m) { INDEX.push({ k: T('Halaman', 'Page'), ic: m.ic, n: function () { return T(m.bm, m.en); }, d: function () { return ''; }, s: norm(m.bm + ' ' + m.en), run: function () { go(m.id); } }); });
    [['Simpanan saya', 'My saved items', 'simpanan', 'bookmark'], ['Sunnah harian', 'Daily sunnah', 'rasul/sunnah', 'check'], ['Peperangan', 'Battles', 'rasul/perang', 'sword'], ['Peta Hijrah', 'Hijrah map', 'rasul/peta', 'map']].forEach(function (x) { INDEX.push({ k: T('Halaman', 'Page'), ic: x[3], n: function () { return T(x[0], x[1]); }, d: function () { return ''; }, s: norm(x[0] + ' ' + x[1]), run: function () { go(x[2]); } }); });
    INDEX.push({ k: T('Tindakan', 'Action'), ic: 'settings', n: function () { return T('Tetapan', 'Settings'); }, d: function () { return T('Tema, bahasa, saiz tulisan', 'Theme, language, text size'); }, s: norm('tetapan settings tema theme bahasa language'), run: openSettings });
    if (D) INDEX.push({ k: T('Tindakan', 'Action'), ic: 'phone', n: function () { return T('Pasang di telefon (QR)', 'Phone setup (QR)'); }, d: function () { return ''; }, s: norm('phone telefon qr ipad'), run: function () { D.openPhoneSetup(); } });
  }
  var list = [], sel = 0;
  function renderCmdk() {
    if (!INDEX) buildIndex();
    var q = norm($('cmdkInput').value.trim()), ws = q.split(/\s+/).filter(Boolean);
    if (!ws.length) list = INDEX.filter(function (it) { return it.k === T('Halaman', 'Page'); });
    else list = INDEX.map(function (it) {
      var n = norm(it.n()), s = 0;
      for (var i = 0; i < ws.length; i++) { var k = it.s.indexOf(ws[i]); if (k < 0) return null; s += n.indexOf(ws[i]) >= 0 ? (n.indexOf(ws[i]) === 0 ? 6 : 4) : 1; }
      return [s + (it.w || 0), it];
    }).filter(Boolean).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 50).map(function (x) { return x[1]; });
    sel = Math.min(sel, Math.max(0, list.length - 1));
    $('cmdkList').innerHTML = list.length ? list.map(function (it, i) { return '<button class="ci' + (i === sel ? ' on' : '') + '" data-i="' + i + '" role="option">' + icon(it.ic) + '<span class="ct"><b>' + esc(it.n()) + '</b><small>' + esc(it.d() || '') + '</small></span><em>' + esc(it.k) + '</em></button>'; }).join('')
      : '<p class="muted pad">' + esc(T('Tiada padanan.', 'Nothing found.')) + '</p>';
  }
  function openCmdk() { INDEX = null; $('cmdk').classList.add('on'); $('cmdkInput').value = ''; sel = 0; renderCmdk(); setTimeout(function () { $('cmdkInput').focus(); }, 30); }
  function closeCmdk() { $('cmdk').classList.remove('on'); }
  function run(i) { var it = list[i]; if (!it) return; closeCmdk(); closeSheet(); it.run(); }
  $('cmdBtn').onclick = openCmdk;
  $('cmdkInput').addEventListener('input', function () { sel = 0; renderCmdk(); });
  $('cmdkInput').addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { sel = Math.min(list.length - 1, sel + 1); renderCmdk(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); renderCmdk(); e.preventDefault(); }
    else if (e.key === 'Enter') { run(sel); e.preventDefault(); }
    else if (e.key === 'Escape') closeCmdk();
  });
  $('cmdkList').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) run(+b.getAttribute('data-i')); });
  $('cmdk').addEventListener('click', function (e) { if (e.target === $('cmdk')) closeCmdk(); });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && String(e.key).toLowerCase() === 'k') { e.preventDefault(); openCmdk(); }
    else if (e.key === 'Escape') { closeCmdk(); closeSheet(); $('setModal').classList.remove('on'); }
  });

  /* ===== 1.7.0: Relik & kesan peninggalan (Nabi popups, Tokoh lain popups, main tab "Relik") + fullscreen photo viewer ===== */
  var RELIK = (W.RELIK || []).filter(function (r) { return r && r.id && r.t; }), RL = {}; RELIK.forEach(function (r) { RL[r.id] = r; });
  var RLCAT = { sahih: { bm: 'Sahih', en: 'Authentic' }, khilaf: { bm: 'Khilaf', en: 'Disputed' }, ditolak: { bm: 'Ditolak', en: 'Rejected' } };
  var RLORD = ['sahih', 'khilaf', 'ditolak'];
  if (ui.rlC == null) ui.rlC = 'all';
  if (ui.rlN == null) ui.rlN = 'all';
  function rlFor(kind, id) { return RELIK.filter(function (r) { return ((kind === 'tl' ? r.tl : r.nb) || []).indexOf(id) >= 0; }); }
  function rlWho(r) {
    return (r.nb || []).filter(function (id) { return NB[id]; }).map(function (id) { return '<button class="lnk" data-nabi="' + id + '">' + esc(T('Nabi ', 'Prophet ') + NB[id].n) + '</button>'; })
      .concat((r.tl || []).filter(function (id) { return TL[id]; }).map(function (id) { return '<button class="lnk" data-tl="' + id + '">' + esc(P(TL[id].n)) + '</button>'; })).join(' · ');
  }
  function rlCard(r, open, who) {
    var ims = r.im || [];
    return '<article class="rlc rl-' + esc(r.c) + (r.src === 'bukan' ? ' rlbk' : '') + '" id="rl-' + esc(r.id) + '">' +
      '<div class="rlh"><span class="rlbs">' + (r.src === 'bukan' ? '<span class="rlt">' + esc(T('Bukan Islam · ', 'Non-Islamic · ') + P(RLTRAD[r.trad] || { bm: r.trad || '', en: r.trad || '' })) + '</span>' : '') + '<span class="rlb">' + esc(P(RLCAT[r.c] || RLCAT.khilaf)) + '</span></span><div class="grow"><b>' + esc(P(r.t)) + '</b>' +
        '<small>' + (r.pl ? icon('pin') + esc(P(r.pl)) : '') + (who ? ' <span class="rlwho">' + rlWho(r) + '</span>' : '') + '</small></div></div>' +
      (ims.length ? '<div class="rlimgs n' + ims.length + '">' + ims.map(function (m, i) {
        return '<figure><button class="rlimg" data-lb="' + esc(r.id) + '" data-lbi="' + i + '" aria-label="' + esc(T('Buka foto skrin penuh', 'Open photo full screen')) + '">' + img(m[0], P(r.t)) + '</button>' +
          '<figcaption>' + esc([m[1], m[2]].filter(Boolean).join(' · ')) + '</figcaption></figure>';
      }).join('') + '</div>' : '<p class="muted rlnone">' + icon('image') + esc(T('Tiada foto yang sesuai untuk relik ini.', 'No suitable photo for this relic.')) + '</p>') +
      '<details class="rlnote"' + (open ? ' open' : '') + '><summary>' + esc(T('Nota penyusun', 'Compiler\'s note')) + '</summary>' +
        '<p>' + esc(P(r.nota)) + '</p>' + (r.cr && P(r.cr) ? '<p class="muted rlcr">' + esc(P(r.cr)) + '</p>' : '') + '</details>' +
      '</article>';
  }
  /* section inside a Nabi / Tokoh lain popup, grouped Sahih / Khilaf / Ditolak */
  /* 1.8.0: src 'bukan' = relic from a non-Islamic tradition (Yahudi, Kristian, Druze, Samaritan, Mandaean, Arkeologi) */
  function rlIsl(r) { return r.src !== 'bukan'; }
  var RLTRAD = { Yahudi: { bm: 'Yahudi', en: 'Jewish' }, Kristian: { bm: 'Kristian', en: 'Christian' }, Druze: { bm: 'Druze', en: 'Druze' }, Samaritan: { bm: 'Samaritan', en: 'Samaritan' }, Mandaean: { bm: 'Mandaean', en: 'Mandaean' }, Arkeologi: { bm: 'Arkeologi', en: 'Archaeology' } };
  function rlWarn() {
    return '<div class="rlwarn" role="note">' + icon('info') + '<div><b>' + esc(T('BUKAN SUMBER ISLAM', 'NOT AN ISLAMIC SOURCE')) + '</b> ' +
      esc(T('Relik dan tempat di bahagian ini dikaitkan dengan para Nabi oleh tradisi Yahudi, Kristian, Druze, Samaritan atau Mandaean, atau oleh kajian arkeologi - bukan oleh al-Quran, hadis atau ulama Islam. Ia dipaparkan untuk pengetahuan sahaja. Tanda Sahih / Khilaf / Ditolak ialah penilaian penyusun dari sudut Islam.',
        'The relics and places in this part are linked to the Prophets by Jewish, Christian, Druze, Samaritan or Mandaean tradition, or by archaeology - not by the Quran, hadith or Muslim scholars. They are shown for knowledge only. The Authentic / Disputed / Rejected marks are the compiler\'s assessment from an Islamic point of view.')) + '</div></div>';
  }
  /* section inside a Nabi / Tokoh lain popup, grouped Sahih / Khilaf / Ditolak; non-Islamic relics in their own folded section */
  function relikSec(kind, id) {
    var all = rlFor(kind, id); if (!all.length) return '';
    var l = all.filter(rlIsl), nb = all.filter(function (r) { return !rlIsl(r); });
    function grp(list) {
      return RLORD.map(function (c) {
        var g = list.filter(function (r) { return r.c === c; }); if (!g.length) return '';
        return '<h4 class="rlg rl-' + c + '">' + esc(P(RLCAT[c])) + ' <small>(' + g.length + ')</small></h4>' + g.map(function (r) { return rlCard(r, false, false); }).join('');
      }).join('');
    }
    return '<section class="rlsec"><h3>' + icon('relic') + esc(T('Relik & kesan peninggalan', 'Relics & remaining traces')) + ' <small>' + l.length + '</small></h3>' +
      (l.length ? grp(l) : '<p class="muted">' + esc(T('Tiada relik menurut sumber Islam.', 'No relic according to Islamic sources.')) + '</p>') +
      (nb.length ? '<details class="rlbukan"><summary>' + esc(T('Menurut sumber bukan Islam', 'According to non-Islamic sources')) + ' <small>(' + nb.length + ')</small></summary>' + rlWarn() + grp(nb) + '</details>' : '') +
      '<p class="src">' + esc(T('Nota penyusun: penjelasan umum oleh penyusun app, bukan petikan buku. Foto: Wikimedia Commons (lihat kredit di bawah setiap foto).', 'Compiler\'s notes: general explanations by the app compiler, not quotations from the books. Photos: Wikimedia Commons (credit under each photo).')) + '</p></section>';
  }
  /* main tab "Relik": sub-tabs Sumber Islam / Sumber bukan Islam (1.8.0) */
  if (ui.rlS !== 'bukan') ui.rlS = 'islam';
  if (ui.rlT == null) ui.rlT = 'all';
  function pageRelik() {
    var isl = ui.rlS !== 'bukan';
    var base = RELIK.filter(function (r) { return rlIsl(r) === isl; });
    var nIsl = RELIK.filter(rlIsl).length, nBuk = RELIK.length - nIsl;
    var cnt = {}; RLORD.forEach(function (c) { cnt[c] = base.filter(function (r) { return r.c === c; }).length; });
    function nOf(id) { return base.filter(function (r) { return (r.nb || []).indexOf(id) >= 0; }).length; }
    var nTl = base.filter(function (r) { return (r.tl || []).length; }).length, nSh = base.filter(function (r) { return r.g === 'sahabat'; }).length;
    var whoList = [{ id: 'all', t: T('Semua Nabi & tokoh', 'All Prophets & figures') }].concat(
      NABI.filter(function (n) { return nOf(n.id); }).map(function (n) { return { id: n.id, t: T('Nabi ', 'Prophet ') + n.n + ' (' + nOf(n.id) + ')' }; }),
      nTl ? [{ id: 'tl', t: T('Tokoh lain', 'Other figures') + ' (' + nTl + ')' }] : [],
      nSh ? [{ id: 'sahabat', t: T('Zaman Sahabat & Haramain', 'Time of the Companions & the Two Holy Mosques') + ' (' + nSh + ')' }] : []);
    if (!whoList.some(function (x) { return x.id === ui.rlN; })) ui.rlN = 'all';
    var trads = Object.keys(RLTRAD).filter(function (k) { return base.some(function (r) { return r.trad === k; }); });
    if (isl || trads.indexOf(ui.rlT) < 0) ui.rlT = 'all';
    var list = base.filter(function (r) {
      return (ui.rlC === 'all' || r.c === ui.rlC) && (ui.rlT === 'all' || r.trad === ui.rlT) &&
        (ui.rlN === 'all' || (ui.rlN === 'tl' ? (r.tl || []).length : ui.rlN === 'sahabat' ? r.g === 'sahabat' : (r.nb || []).indexOf(ui.rlN) >= 0));
    });
    var nimg = RELIK.reduce(function (a, r) { return a + (r.im || []).length; }, 0);
    var heroF = (RL['kaabah'] && RL['kaabah'].im && RL['kaabah'].im[0] && RL['kaabah'].im[0][0]) || 'tempat-maqam-ibrahim.jpg';
    return '<div class="page relik">' + hero(heroF, T('Relik', 'Relics'), T('Relik & kesan peninggalan para Nabi', 'Relics & traces of the Prophets'),
        T(RELIK.length + ' relik dan tempat, ' + nimg + ' foto. Setiap satu ditanda Sahih, Khilaf atau Ditolak dengan nota penyusun.', RELIK.length + ' relics and sites, ' + nimg + ' photos. Each is marked Authentic, Disputed or Rejected with a compiler\'s note.'), 'short') +
      '<div class="rlsub" role="tablist">' +
        '<button role="tab" class="rlst' + (isl ? ' on' : '') + '" aria-selected="' + isl + '" data-rls="islam">' + esc(T('Sumber Islam', 'Islamic sources')) + ' <small>' + nIsl + '</small></button>' +
        '<button role="tab" class="rlst bukan' + (!isl ? ' on' : '') + '" aria-selected="' + !isl + '" data-rls="bukan">' + esc(T('Sumber bukan Islam', 'Non-Islamic sources')) + ' <small>' + nBuk + '</small></button></div>' +
      (isl ? '' : rlWarn()) +
      '<div class="rlfil">' + chips([{ id: 'all', t: T('Semua', 'All') + ' (' + base.length + ')' }].concat(RLORD.map(function (c) { return { id: c, t: P(RLCAT[c]) + ' (' + cnt[c] + ')', dot: c === 'sahih' ? 'var(--rl-sahih)' : c === 'khilaf' ? 'var(--rl-khilaf)' : 'var(--rl-ditolak)' }; })), ui.rlC, 'data-rlc') +
        dd(whoList, ui.rlN, 'rln', T('Nabi', 'Prophet')) +
        (!isl && trads.length ? dd([{ id: 'all', t: T('Semua tradisi', 'All traditions') }].concat(trads.map(function (k) { return { id: k, t: P(RLTRAD[k]) + ' (' + base.filter(function (r) { return r.trad === k; }).length + ')' }; })), ui.rlT, 'rlt', T('Tradisi', 'Tradition')) : '') + '</div>' +
      '<div class="khbox rlkey"><b>' + esc(T('Maksud tanda', 'What the marks mean')) + '</b> ' + esc(T('Sahih: tempat atau benda yang disebut al-Quran / hadis sahih atau diwarisi umat Islam tanpa putus. Khilaf: dikaitkan oleh tradisi atau riwayat, ulama berbeza pendapat atau asal-usulnya tidak dapat dipastikan. Ditolak: kaitan itu ditolak oleh ulama atau bukti.', 'Authentic: a place or object named in the Quran / sound hadith or handed down by Muslims without a break. Disputed: linked by tradition or reports; scholars differ or its origin cannot be confirmed. Rejected: the link is rejected by scholars or by the evidence.')) + '</div>' +
      (list.length ? '<section class="rlgrid">' + list.map(function (r) { return rlCard(r, true, true); }).join('') + '</section>'
        : '<p class="muted">' + esc(T('Tiada relik untuk pilihan ini.', 'No relic for this choice.')) + '</p>') +
      '<p class="src">' + esc(T('Nota penyusun: penjelasan umum oleh penyusun app (bukan petikan buku). Foto: Wikimedia Commons, telah diubah saiz; kredit di bawah setiap foto dan dalam Perpustakaan.', 'Compiler\'s notes: general explanations by the app compiler (not quotations from the books). Photos: Wikimedia Commons, resized; credit under each photo and in the Library.')) + '</p>' + foot() + '</div>';
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-rlc],[data-lb],[data-rls]'); if (!t || t.closest('#cmdk')) return;
    if (t.hasAttribute('data-rls')) { var v = t.getAttribute('data-rls'); if (v !== ui.rlS) { ui.rlS = v; ui.rlN = 'all'; ui.rlT = 'all'; render(true); } return; }
    if (t.hasAttribute('data-rlc')) { ui.rlC = t.getAttribute('data-rlc'); render(true); return; }
    var r = RL[t.getAttribute('data-lb')]; if (!r || !(r.im || []).length) return;
    ev.preventDefault();
    lbOpen(r.im.map(function (m) { return { f: m[0], alt: P(r.t), cap: P(r.t) }; }), +t.getAttribute('data-lbi') || 0);
  });
  document.addEventListener('change', function (e) {
    var el = e.target; if (!el.dataset || (el.dataset.dd !== 'rln' && el.dataset.dd !== 'rlt')) return;
    var k = el.dataset.dd; if (k === 'rln') ui.rlN = el.value; else ui.rlT = el.value;
    render(true); var n = document.querySelector('select[data-dd="' + k + '"]'); if (n) n.focus();
  });

  /* ----- fullscreen photo viewer: swipe / arrows / keyboard, pinch / double-click zoom, Esc or X to close ----- */
  var LB = { list: [], i: 0, z: 1, x: 0, y: 0, el: null, last: null };
  function lbBuild() {
    if (LB.el) return LB.el;
    var d = document.createElement('div');
    d.className = 'lb'; d.id = 'lb'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('data-noi18n', '');
    d.innerHTML = '<div class="lb-stage" id="lbStage"><img id="lbImg" alt="" draggable="false"></div>' +
      '<button class="lb-x" id="lbX" aria-label="Close">' + icon('x') + '</button>' +
      '<button class="lb-nav lb-prev" id="lbPrev" aria-label="Previous">‹</button><button class="lb-nav lb-next" id="lbNext" aria-label="Next">›</button>' +
      '<div class="lb-cnt" id="lbCnt"></div>';
    document.body.appendChild(d); LB.el = d;
    $('lbX').onclick = lbClose;
    $('lbPrev').onclick = function () { lbGo(-1); };
    $('lbNext').onclick = function () { lbGo(1); };
    var st = $('lbStage'), pts = {}, start = null, pinch = null, lastTap = 0;
    st.addEventListener('dblclick', function (e) { lbZoomAt(LB.z > 1 ? 1 : 2.5, e.clientX, e.clientY); });
    st.addEventListener('wheel', function (e) { e.preventDefault(); lbZoomAt(LB.z * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
    st.addEventListener('pointerdown', function (e) {
      try { st.setPointerCapture(e.pointerId); } catch (er) { /* */ }
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: LB.z, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 }; start = null; }
      else if (ids.length === 1) { start = { x: e.clientX, y: e.clientY, ox: LB.x, oy: LB.y, t: Date.now() }; }
    });
    st.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (pinch && ids.length >= 2) { var a = pts[ids[0]], b = pts[ids[1]]; lbZoomAt(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / Math.max(1, pinch.d), pinch.cx, pinch.cy); return; }
      if (start && LB.z > 1) { LB.x = start.ox + (e.clientX - start.x); LB.y = start.oy + (e.clientY - start.y); lbApply(); }
      else if (start) { $('lbImg').style.transform = 'translateX(' + (e.clientX - start.x) + 'px)'; }
    });
    function up(e) {
      if (!pts[e.pointerId]) return;
      delete pts[e.pointerId];
      if (pinch) { if (Object.keys(pts).length < 2) pinch = null; start = null; return; }
      if (!start) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y, dt = Date.now() - start.t;
      if (LB.z <= 1) {
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { lbGo(dx < 0 ? 1 : -1); }
        else { lbApply(); if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && dt < 300 && e.pointerType !== 'mouse') { var now = Date.now(); if (now - lastTap < 320) { lbZoomAt(2.5, e.clientX, e.clientY); lastTap = 0; } else lastTap = now; } }
      }
      start = null;
    }
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    d.addEventListener('click', function (e) { if (e.target === d) lbClose(); });
    return d;
  }
  function lbApply() { var im = $('lbImg'); if (im) im.style.transform = 'translate(' + LB.x + 'px,' + LB.y + 'px) scale(' + LB.z + ')'; }
  function lbZoomAt(z, cx, cy) {
    z = Math.max(1, Math.min(5, z));
    var st = $('lbStage').getBoundingClientRect(), ox = cx - (st.left + st.width / 2), oy = cy - (st.top + st.height / 2);
    LB.x = ox - (ox - LB.x) * z / LB.z; LB.y = oy - (oy - LB.y) * z / LB.z; LB.z = z;
    if (z === 1) { LB.x = 0; LB.y = 0; }
    lbApply(); LB.el.classList.toggle('zoomed', z > 1);
  }
  function lbShow() {
    var m = LB.list[LB.i]; if (!m) return;
    LB.z = 1; LB.x = 0; LB.y = 0; LB.el.classList.remove('zoomed');
    var im = $('lbImg'); im.style.transform = ''; im.src = 'foto/' + m.f; im.alt = m.alt || '';
    $('lbCnt').textContent = LB.list.length > 1 ? (LB.i + 1) + ' / ' + LB.list.length : '';
    $('lbPrev').hidden = $('lbNext').hidden = LB.list.length < 2;
  }
  function lbGo(s) { if (LB.list.length < 2) { lbApply(); return; } LB.i = (LB.i + s + LB.list.length) % LB.list.length; lbShow(); }
  function lbOpen(list, i) { lbBuild(); LB.last = document.activeElement; LB.list = list; LB.i = i || 0; lbShow(); LB.el.classList.add('on'); setTimeout(function () { var b = $('lbX'); if (b) b.focus(); }, 30); }
  function lbClose() { if (!LB.el || !LB.el.classList.contains('on')) return; LB.el.classList.remove('on'); $('lbImg').removeAttribute('src'); if (LB.last && LB.last.focus) try { LB.last.focus(); } catch (e) { /* */ } }
  function lbIsOpen() { return !!(LB.el && LB.el.classList.contains('on')); }
  /* the viewer takes the keys first (window capture), so Esc closes only the viewer and not the popup under it */
  W.addEventListener('keydown', function (e) {
    if (!lbIsOpen()) return;
    if (e.key === 'Escape') { lbClose(); }
    else if (e.key === 'ArrowLeft') { lbGo(-1); }
    else if (e.key === 'ArrowRight') { lbGo(1); }
    else if (e.key === '+' || e.key === '=') { var r = $('lbStage').getBoundingClientRect(); lbZoomAt(LB.z * 1.25, r.left + r.width / 2, r.top + r.height / 2); }
    else if (e.key === '-') { var r2 = $('lbStage').getBoundingClientRect(); lbZoomAt(LB.z / 1.25, r2.left + r2.width / 2, r2.top + r2.height / 2); }
    else return;
    e.preventDefault(); e.stopImmediatePropagation();
  }, true);
  W.addEventListener('hashchange', lbClose);

  /* ---------- public API (pwa.js, i18n.js, tests) ---------- */
  W.OIMShell = { toast: toast, ask: ask, banner: banner, hideBanner: hideBanner, go: go, openEvent: function (id) { openEv(id, true); },
    applyAllFrames: function () { INDEX = null; render(true); refreshSheet(); }, tick: function () { /* */ }, commandPalette: openCmdk, settings: openSettings, desktop: !!D,
    route: function () { return route; }, store: function () { return store; } };
  W.addEventListener('resize', function () { paintMenu(); });
  /* 1.4.0: when the width crosses a layout breakpoint (iPad rotated, window resized), draw the page again in the new layout.
     The open item (ui.sel), filters and scroll position are kept. */
  function layoutKey() { return isPhone() ? 'phone' : isWide() ? 'wide' : 'mid'; }
  var lastLayout = layoutKey(), lT = null;
  W.addEventListener('resize', function () {
    clearTimeout(lT);
    lT = setTimeout(function () {
      var k = layoutKey(); if (k === lastLayout) return;
      lastLayout = k;
      render(true);
    }, 150);
  });

  /* ---------- start ---------- */
  setTheme(LS.get('as_theme', 'emerald'));
  applyZoom();
  route = location.hash.replace('#', ''); if (route === 'home') route = '';
  render();
})();
