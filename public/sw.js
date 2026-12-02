/* مرصد الفيزياء: عامل الخدمة. الصفحات من الشبكة أولًا (ومن الذاكرة عند انقطاع الاتصال)، والملفات الثابتة من الذاكرة مع تحديثها في الخلفية. */
const C = 'marsad-v10';
const CORE = ['index.html', 'me.html', 'marsad-fx.css', 'marsad-fx.js', 'stats.js', 'img/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const html = r.mode === 'navigate' || /\.(html|js|css|webmanifest)$|\/$/.test(u.pathname);
  if (html) {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(r).then(m => {
      const net = fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; }).catch(() => m);
      return m || net;
    }));
  }
});
