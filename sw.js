/* Service worker (phones, tablets and browsers; the desktop app does not use it). Family A: MANUAL update.
   The cache name comes from precache-manifest.js, which tools/build-precache.js regenerates with a content hash,
   so every change to the app produces a new version automatically - no manual version bump needed.
   A new version waits until the user taps Update; only the very first install starts at once. */
importScripts('./app-config.js', './precache-manifest.js');
var PREFIX = (self.APP_CONFIG && self.APP_CONFIG.cache) || 'app-';
var CACHE = PREFIX + (self.APP_VERSION || 'dev');
var CA_PATH = '/' + ((self.APP_CONFIG && self.APP_CONFIG.caFile) || 'app-ca.crt');

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all((self.APP_CORE || []).map(function (u) { return c.add(new Request(u, { cache: 'no-cache' })).catch(function () { /* keep installing */ }); }));
  }).then(function () {
    if (!self.registration.active) return self.skipWaiting();
  }));
});

self.addEventListener('activate', function (e) {
  /* old copies are removed only when the new copy has every core file (an interrupted update keeps the old one) */
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all((self.APP_CORE || []).map(function (u) { return c.match(new Request(new URL(u, self.location.href).href), { ignoreSearch: true }).then(function (h) { return !!h; }); }));
  }).then(function (have) {
    if (!have.every(Boolean)) return;
    return caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE && k.indexOf(PREFIX) === 0; }).map(function (k) { return caches.delete(k); }));
    });
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('message', function (e) { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;               /* the app never uses the internet */
  if (url.pathname === CA_PATH || url.pathname.indexOf('/api/') === 0) return;
  if (url.searchParams.has('fresh')) return;                 /* 1.5.1: version check asks the PC itself, never the offline copy */
  var isPage = req.mode === 'navigate' || /\.html?$/i.test(url.pathname) || url.pathname === '/';
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: isPage, ignoreVary: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (r) {
        if (r && r.ok && r.type === 'basic') c.put(isPage ? new Request(url.origin + url.pathname) : req, r.clone());
        return r;
      }).catch(function () {
        /* offline and not in this copy -> try an older copy that is still on the device */
        return caches.match(req, { ignoreSearch: isPage, ignoreVary: true }).then(function (old) {
          if (old) return old;
          throw new Error('miss');
        });
      }).catch(function () {
        /* only the app window itself falls back to the home page; a module frame gets an error so the shell can retry */
        if (req.mode === 'navigate' && req.destination !== 'iframe') return c.match('./index.html').then(function (h) { return h || new Response('Offline', { status: 503 }); });
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    });
  }));
});
