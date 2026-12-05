/* مرصد الفيزياء: عامل الخدمة. الصفحات من الشبكة أولًا (ومن الذاكرة عند انقطاع الاتصال)، والملفات الثابتة من الذاكرة مع تحديثها في الخلفية. */
const C = 'marsad-v32';
/* صفحة واضحة عند انقطاع الاتصال بدل عرض صفحة أخرى بعنوان مختلف */
const OFF = '<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>لا يوجد اتصال · مرصد الفيزياء</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0A1430;color:#EEF2FF;font-family:system-ui,sans-serif;text-align:center;padding:24px"><div><h1 style="color:#F0C35A">لا يوجد اتصال بالإنترنت</h1><p style="line-height:1.9;color:#C9D3EE">هذه الصفحة لم تُحفظ على جهازك بعد. الصفحات التي فتحتها من قبل تعمل دون اتصال.</p><p><a href="/" style="color:#F0C35A">الصفحة الرئيسية</a> · <a href="me.html" style="color:#F0C35A">مسيرتي</a></p></div></body></html>';
const CORE = ['index.html', 'me.html', 'marsad-fx.css', 'marsad-fx.js', 'stats.js', 'img/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  const html = r.mode === 'navigate' || /\.(html|js|css|webmanifest)$|\/$/.test(u.pathname);
  if (html) {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? new Response(OFF, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }) : Response.error()))));
  } else {
    e.respondWith(caches.match(r).then(m => {
      const net = fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; }).catch(() => m);
      return m || net;
    }));
  }
});
