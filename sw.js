// WEAVE WORLD 離線快取（wyw-editor-v3）
// 策略：頁面與 public-data.json 都是 network-first——有網路抓最新並更新快取，
// 離線用上次快取。更新程式後重新整理就能拿到新版，不被舊快取卡住。
// GitHub API 等跨網域請求不攔截、不快取。
var CACHE = 'wyw-editor-v3';
self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'].map(function (u) {
        return fetch(u, { cache: 'no-store' }).then(function (res) {
          if (res && res.ok) return cache.put('./index.html', res);
        }).catch(function () {});
      }));
    })
  );
});
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
function networkFirst(event, cacheKey) {
  // no-store：繞過 GitHub Pages 約 10 分鐘的 HTTP 快取，關閉重開也抓最新程式
  return fetch(event.request, { cache: 'no-store' }).then(function (res) {
    if (res && res.ok) {
      var clone = res.clone();
      caches.open(CACHE).then(function (cache) { cache.put(cacheKey, clone); });
    }
    return res;
  }).catch(function () {
    return caches.match(cacheKey).then(function (cached) {
      if (cached) return cached;
      return new Response('目前沒有網路，且尚未快取這個網站。請連上網路打開一次，之後離線也能使用。',
        { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    });
  });
}
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // GitHub API 等不攔截
  if (req.mode === 'navigate' || req.destination === 'document' ||
      url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')) {
    event.respondWith(networkFirst(event, './index.html'));
    return;
  }
  if (url.pathname.endsWith('/public-data.json')) {
    event.respondWith(networkFirst(event, './public-data.json'));
    return;
  }
  event.respondWith(networkFirst(event, req.url));
});
