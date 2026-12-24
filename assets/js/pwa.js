/* Phone / tablet / browser install and offline copy (family A: manual update).
   The version and the file list come from precache-manifest.js (one source for the page and the service worker),
   so the offline copy can never be split between two versions. */
(function () {
  'use strict';
  var isDesktopApp = !!window.oimDesktop;
  var isHttp = location.protocol === 'https:' || location.protocol === 'http:';
  if (isDesktopApp || !isHttp || !('serviceWorker' in navigator)) return;
  var $ = function (id) { return document.getElementById(id); };
  var CFG = window.APP_CONFIG || {}, NAME = CFG.name || document.title;
  var CACHE = (CFG.cache || 'app-') + (window.APP_VERSION || 'dev');
  var ASSETS = (window.APP_CORE || []).concat(window.APP_ASSETS || []);
  var busy = false;
  /* 1.5.1: sizes per file (from precache-manifest.js) so progress can show MB */
  var SIZES = window.APP_SIZES || {}, BYTES = window.APP_BYTES || 0;
  function sz(u) { return SIZES[u] || 0; }
  function mb(b) { return (b / 1048576).toFixed(1); }
  var panelOn = false;
  function panel(on) { panelOn = !!on; var p = $('dlPanel'); if (p) p.classList.toggle('on', panelOn); }
  function S() { return window.OIMShell || { toast: function () {}, ask: function () { return Promise.resolve(); }, banner: function () {} }; }

  /* 1.9.2: updateViaCache none = precache-manifest.js is also checked fresh (GitHub Pages lets it sit in the HTTP cache) */
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
    /* 1.9.2: a new version is still applied only when the user taps, but a banner now says that it is there */
    function offer() {
      if (!reg.waiting || !navigator.serviceWorker.controller) return;
      S().banner('A new version is ready.', 'Update now', function () {
        var done = false, go = function () { if (!done) { done = true; location.reload(); } };
        navigator.serviceWorker.addEventListener('controllerchange', go);
        if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        setTimeout(go, 4000);
      }, '');
    }
    function watch(w) { if (w) w.addEventListener('statechange', function () { if (w.state === 'installed') offer(); }); }
    offer(); watch(reg.installing);
    reg.addEventListener('updatefound', function () { watch(reg.installing); });
    var last = Date.now();   /* the installed app stays open for days on iPad: look again when it comes back to the front */
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState !== 'visible' || Date.now() - last < 600000) return;
      last = Date.now(); reg.update().catch(function () {});
    });
  }).catch(function () {});
  $('updBtn').hidden = false;

  /* ---------- offline status chip (always visible in the top bar) ---------- */
  var state = 'check', persisted = null, standalone0 = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function chip(st, txt) {
    state = st; var c = $('offChip'); if (!c) return;
    c.hidden = false; c.className = 'tool offchip ' + st; $('offChipTxt').textContent = txt;
    c.title = st === 'ok' ? 'Offline ready: everything is stored on this device' : st === 'busy' ? 'Saving the offline copy' : 'Offline copy not complete - tap to download';
  }
  chip('busy', 'Checking…');
  function protect() {
    if (!(navigator.storage && navigator.storage.persist)) return Promise.resolve(null);
    return navigator.storage.persisted().then(function (p) { return p || navigator.storage.persist(); }).then(function (p) { persisted = !!p; return persisted; }, function () { return null; });
  }
  function installedNow() { return standalone0 || window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }
  window.addEventListener('appinstalled', function () { standalone0 = true; S().toast('✓ Installed. ' + NAME + ' now opens like an app and works offline.', 'ok', 6000); });

  function key(u) { return new URL(u, location.href).href; }
  function missing() {
    return caches.open(CACHE).then(function (c) {
      return Promise.all(ASSETS.map(function (u) { return c.match(key(u), { ignoreSearch: true }).then(function (h) { return h ? null : u; }); }))
        .then(function (r) { return r.filter(Boolean); });
    });
  }
  function bar(on) { $('dlBar').classList.toggle('on', on); }
  function progress(done, total, dB) {
    var p = total ? Math.round(done / total * 100) : 100;
    if (dB != null && BYTES) p = Math.min(100, Math.round(dB / BYTES * 100));   /* 1.5.1: by size, the honest measure */
    $('dlFill').style.width = p + '%';
    $('dlTitle').textContent = 'Saving offline copy… ' + p + '%';
    chip('busy', 'Saving… ' + p + '%');
    var sub = done + ' / ' + total + ' files' + (dB != null && BYTES ? ' · ' + mb(dB) + ' / ' + mb(BYTES) + ' MB' : '');
    $('dlSub').textContent = sub;
    if ($('dlpPct')) { $('dlpPct').textContent = p + '%'; $('dlpFill').style.width = p + '%'; $('dlpSub').textContent = sub; }
  }
  function finished(failed) {
    $('dlBar').classList.add('done');
    $('dlX').hidden = false;
    if (failed.length) {
      $('dlTitle').textContent = 'Almost ready - ' + failed.length + ' file(s) failed';
      $('dlSub').textContent = 'Failed: ' + failed.slice(0, 6).map(function (u) { return u.replace('./', ''); }).join(', ') + (failed.length > 6 ? '…' : '') + '. Stay connected and try again.';
      $('dlBtn').textContent = 'Try again'; $('dlBtn').hidden = false; $('dlBtn').disabled = false;
      chip('bad', 'Offline incomplete');
      if ($('dlpSub')) { $('dlpSub').textContent = failed.length + ' file(s) failed: ' + failed.slice(0, 4).map(function (u) { return u.replace('./', ''); }).join(', ') + (failed.length > 4 ? '…' : ''); $('dlpRetry').hidden = false; }
    } else {
      $('dlTitle').textContent = '✓ Ready to use offline';
      $('dlSub').textContent = 'Every module, library and font is stored on this device.';
      $('dlBtn').hidden = true;
      try { localStorage.setItem('oim_offline_ok', CACHE); } catch (e) { /* */ }
      chip('ok', 'Offline ready'); protect();
      setTimeout(function () { bar(false); }, 5000);
      var forced = false; try { forced = sessionStorage.getItem('as_force') === '1'; sessionStorage.removeItem('as_force'); } catch (e) { /* */ }
      if (panelOn) {
        $('dlpH').textContent = '✓ Ready to use offline'; $('dlpRetry').hidden = true;
        $('dlpNote').textContent = forced ? 'Updated: the app was downloaded again from the PC.' : 'The offline copy is ready - you can use the app without any connection.';
        $('dlpUse').textContent = 'OK';
        setTimeout(function () { panel(false); }, 2500);
      }
    }
  }
  function download(showPanel) {
    if (busy) { if (showPanel) panel(true); return; } busy = true;
    $('dlBar').classList.remove('done'); bar(true);
    $('dlBtn').hidden = true; $('dlX').hidden = true;
    if ($('dlpRetry')) $('dlpRetry').hidden = true;
    if (showPanel) panel(true);
    missing().then(function (miss) {
      var total = ASSETS.length, done = total - miss.length, failed = [];
      var dB = BYTES; miss.forEach(function (u) { dB -= sz(u); }); if (dB < 0) dB = 0;
      progress(done, total, dB);
      if (!miss.length) { busy = false; return finished([]); }
      return caches.open(CACHE).then(function (c) {
        var i = 0;
        function next() {
          if (i >= miss.length) return Promise.resolve();
          var u = miss[i++];
          return fetch(key(u), { cache: 'no-cache' }).then(function (r) {
            if (r && r.ok) return c.put(key(u), r);
            failed.push(u);
          }).catch(function () { failed.push(u); }).then(function () { done++; if (failed.indexOf(u) < 0) dB += sz(u); progress(done, total, dB); return next(); });
        }
        var lanes = []; for (var k = 0; k < 4; k++) lanes.push(next());
        return Promise.all(lanes).then(function () { busy = false; finished(failed); });
      });
    }).catch(function () { busy = false; });
  }
  $('dlBtn').onclick = function () { download(); };
  $('dlX').onclick = function () { bar(false); };
  if ($('dlpUse')) $('dlpUse').onclick = function () { panel(false); };      /* keep reading - the bar stays until 100% */
  if ($('dlpRetry')) $('dlpRetry').onclick = function () { download(true); };

  function describe(cb) {
    if (!('caches' in window)) return cb('Not supported in this browser.');
    missing().then(function (m) { cb(m.length ? m.length + ' of ' + ASSETS.length + ' files not yet stored offline.' : 'All ' + ASSETS.length + ' files stored offline (' + CACHE + ').'); }, function () { cb('-'); });
  }
  $('offBtn') && ($('offBtn').onclick = function () { download(); });

  window.addEventListener('load', function () {
    setTimeout(function () {
      missing().then(function (m) {
        if (!m.length) { chip('ok', 'Offline ready'); protect(); try { sessionStorage.removeItem('as_force'); } catch (e) { /* */ } return; }
        chip('bad', 'Not offline yet');
        /* 1.5.1: a first download (e.g. first open from the Home Screen, or after Force update) shows the full panel at once */
        var forced = false; try { forced = sessionStorage.getItem('as_force') === '1'; } catch (e) { /* */ }
        if (navigator.onLine !== false) download(forced || m.length >= Math.max(10, ASSETS.length * 0.1));
        else { bar(true); $('dlTitle').textContent = 'Offline copy not complete'; $('dlSub').textContent = 'Connect to the ' + NAME + ' PC and tap Download.'; }
      }).catch(function () {});
    }, 300);   /* 1.5.1: start at once (was 2.5 s) */
  });

  /* ---------- install ---------- */
  var deferred = null;
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (!standalone) {
    if (isIOS) {
      setTimeout(function () {
        S().banner('Install ' + NAME + ' on this iPad / iPhone so it opens from the Home Screen and works offline.', 'How to install', function () {
          S().ask({ title: 'Install on iPad / iPhone', html: '<ol class="list-mods"><li>Tap <b>Share</b> (square with an arrow) in Safari</li><li>Choose <b>Add to Home Screen</b></li><li>Tap <b>Add</b></li></ol><p class="muted">Then open ' + NAME + ' from the Home Screen. It works without Wi-Fi.</p>' });
        }, 'warn', 'install');
      }, 5000);
    } else {
      window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault(); deferred = e;
        S().banner('Install ' + NAME + ' on this device so it opens like an app and works offline.', 'Install', function () {
          if (!deferred) return;
          deferred.prompt();
          deferred.userChoice.then(function () { deferred = null; S().hideBanner && S().hideBanner('install'); });
        }, 'warn', 'install');
      });
    }
  }

  /* ---------- update: ask the PC for a newer version ---------- */
  $('updBtn').onclick = function () {
    var b = $('updBtn'); b.disabled = true;
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) throw new Error('none');
      return reg.update().then(function () {
        var inc = reg.installing || reg.waiting;
        if (!inc) { S().toast('✓ Already the latest version', 'ok'); b.disabled = false; return; }
        S().toast('New version found - updating…', '', 8000);
        var reloaded = false;
        navigator.serviceWorker.addEventListener('controllerchange', function () { if (!reloaded) { reloaded = true; location.reload(); } });
        try { (reg.waiting || inc).postMessage({ type: 'SKIP_WAITING' }); } catch (e) { /* */ }
        setTimeout(function () { if (!reloaded) { reloaded = true; location.reload(); } }, 4000);
      });
    }).catch(function () {
      b.disabled = false;
      S().toast('Could not reach the ' + NAME + ' PC. Connect to its Wi-Fi / hotspot and open Phone setup on the PC.', 'warn', 7000);
    });
  };

  /* full status: install, offline copy, storage protection */
  function status(cb) {
    var out = { installed: installedNow(), ios: isIOS, online: navigator.onLine !== false, files: ASSETS.length, missing: null, persisted: persisted };
    protect().then(function (p) { out.persisted = p; return caches.open(CACHE).then(function () { return missing(); }); })
      .then(function (m) { out.missing = m.length; cb(out); }, function () { cb(out); });
  }
  function lines(o) {
    var L = [];
    L.push([o.installed ? 'ok' : 'warn', o.installed ? 'Installed as an app (opens from the Home Screen)' : 'Running in the browser, not installed yet']);
    L.push([o.missing === 0 ? 'ok' : 'bad', o.missing === 0 ? 'All ' + o.files + ' files stored offline (' + CACHE + ').' : (o.missing == null ? 'Offline copy: unknown' : o.missing + ' files not yet stored offline.')]);
    L.push([o.persisted ? 'ok' : 'warn', o.persisted ? 'Storage protected: the browser will not clear the offline copy' : 'Storage not protected: the browser may clear the offline copy when space runs low. Installing the app helps.']);
    L.push([o.online ? 'ok' : 'ok', o.online ? 'Connected now' : 'No connection now: working offline']);
    return L;
  }
  function html(o) { return '<div class="offst">' + lines(o).map(function (l) { return '<div><i class="' + l[0] + '"></i><span>' + l[1] + '</span></div>'; }).join('') + '</div>'; }
  function showStatus() {
    status(function (o) {
      var btns = [{ label: 'OK', value: 0, pri: true }];
      if (o.missing) btns.unshift({ label: 'Download now', value: 1 });
      if (!o.installed && (deferred || isIOS)) btns.unshift({ label: 'Install', value: 2 });
      S().ask({ title: 'Offline status', html: html(o), buttons: btns }).then(function (v) {
        if (v === 1) download();
        if (v === 2) { if (deferred) { deferred.prompt(); deferred.userChoice.then(function () { deferred = null; }); } else S().ask({ title: 'Install on iPad / iPhone', html: '<ol class="list-mods"><li>Tap <b>Share</b> (square with an arrow) in Safari</li><li>Choose <b>Add to Home Screen</b></li><li>Tap <b>Add</b></li></ol>' }); }
      });
    });
  }
  $('offChip').onclick = function () { if (state === 'bad' && !busy) download(); else showStatus(); };
  window.addEventListener('online', function () { if (state === 'bad') download(); });

  /* ---------- 1.5.1: version on the PC, offline copy figures, force update ---------- */
  function pcVersion() {   /* asks the PC itself (sw.js lets "?fresh" through to the network) */
    return fetch('version.json?fresh=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); });
  }
  function stats(cb) {
    missing().then(function (m) {
      var have = BYTES; m.forEach(function (u) { have -= sz(u); });
      cb({ files: ASSETS.length, have: ASSETS.length - m.length, bytes: BYTES, haveBytes: Math.max(0, have), persisted: persisted });
    }, function () { cb(null); });
  }
  function force() {
    var b = $('forceBtn'); if (b) b.disabled = true;
    pcVersion().then(function (v) {
      return S().ask({ title: 'Force update now?', html: '<p>' + ('PC version: ' + (v && v.version || '?') + '. Remove the stored copy on this device and download everything again? Your bookmarks, notes and settings are kept.') + '</p>',
        buttons: [{ label: 'Cancel', value: 0 }, { label: 'Update now', value: 1, pri: true }] }).then(function (ok) {
        if (ok !== 1) { if (b) b.disabled = false; return; }
        S().toast('Removing the old copy…', '', 6000);
        /* only the app's own service worker and caches - localStorage (bookmarks, notes, ticks, settings) is not touched */
        return navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (r) { return r.unregister(); })); })
          .then(function () { return caches.keys(); })
          .then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf(CFG.cache || 'app-') === 0; }).map(function (k) { return caches.delete(k); })); })
          .then(function () { try { sessionStorage.setItem('as_force', '1'); localStorage.removeItem('oim_offline_ok'); } catch (e) { /* */ } location.reload(); });
      });
    }).catch(function () {
      if (b) b.disabled = false;
      S().toast('Could not reach the PC. The current offline copy is kept.', 'warn', 7000);
    });
  }

  window.OIMPWA = { download: download, describe: describe, cache: CACHE, status: status, lines: lines, show: showStatus, pcVersion: pcVersion, stats: stats, force: force };
})();
