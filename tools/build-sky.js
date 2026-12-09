// يولّد public/sky-data.js لصفحة «سماء المفاهيم» من:
// tools/sky/concepts.js (المفاهيم والمتطلبات) + tools/sky/map.json (ربط الوحدات بالمفاهيم)
// + DATA في index.html (وحدات المعامل والتجارب العملية) + بيانات الأول والثاني والثالث الثانوي.
// يُستدعى من update-stats.js.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), P = f => path.join(ROOT, 'public', f);
delete require.cache[require.resolve('./sky/concepts.js')];
const SRC = require('./sky/concepts.js');
const MAP = JSON.parse(fs.readFileSync(path.join(__dirname, 'sky', 'map.json'), 'utf8'));

module.exports = function buildSky(D) {
  const { B, K } = SRC, ids = new Set(K.map(k => k.id)), warn = [];
  K.forEach(k => (k.pre || []).forEach(p => { if (!ids.has(p)) warn.push(`متطلب غير معروف ${p} في ${k.id}`); }));
  // كشف الدورات وحساب العمق (أطول سلسلة متطلبات)
  const byId = Object.fromEntries(K.map(k => [k.id, k])), depth = {}, vis = {};
  const dep = id => { if (depth[id] != null) return depth[id]; if (vis[id]) throw new Error('دورة في المتطلبات عند ' + id); vis[id] = 1;
    const p = byId[id].pre || []; depth[id] = p.length ? 1 + Math.max(...p.map(dep)) : 0; return depth[id]; };
  K.forEach(k => dep(k.id));

  // مستوى كل مقرر
  const lvOf = c => { if (!c) return 9; if (c.g === 'msc') return c.lv === 'm1' ? 9 : 10; if (c.lv) return +c.lv;
    const d = String(c.code || '').replace(/-.*/, ''); return d.length === 7 && +d[3] > 2 ? +d[3] : 1; };
  const keyName = { 'Physics 1': 'فيزياء 1 (هندسة وحاسب)', 'Physics 2': 'فيزياء 2 (هندسة وحاسب)' };
  const courseOf = cn => D.C.find(c => { const k = keyName[c.name] || c.name; return cn === k || cn.startsWith(k + ' ('); });
  const clean = t => String(t).replace(/\s*\((?:\d+ interactive simulators?|[^)]*MATLAB[^)]*)\)\s*$/i, '').trim();

  const I = [], h = Object.fromEntries(K.map(k => [k.id, []])), unmapped = [];
  const push = (l, prac) => {
    const id = MAP[l.u]; if (!id) { unmapped.push(l.u); return; }
    if (!h[id]) { warn.push(`مفهوم غير معروف ${id} للوحدة ${l.u}`); return; }
    const cname = prac ? l.c.replace(/\s*\(عملي\)$/, '') : l.c, c = courseOf(cname);
    h[id].push(I.length);
    I.push({ t: clean(l.t), c: (c ? c.name : cname) + (prac ? ' · عملي' : ''), u: l.u, lv: lvOf(c) });
  };
  D.L.forEach(l => push(l, false));
  D.P.forEach(l => push(l, true));
  if (unmapped.length) warn.push(`وحدات بلا مفهوم (${unmapped.length}): ` + unmapped.slice(0, 12).join('، '));

  // دروس الثانوي
  global.window = {};
  [P('sec3-data.js'), P('sec2-data.js'), P('sec1-data.js')].forEach(f => { delete require.cache[require.resolve(f)]; require(f); });
  const S3 = Object.fromEntries(window.S3TD.L.map(l => [l.id, l])), S2 = Object.fromEntries(window.S2TD.L.map(l => [l.id.replace(/^m/, ''), l])),
    S1 = Object.fromEntries(window.S1TD.L.map(l => [l.id.replace(/^f/, ''), l]));
  const GR = { s1: [S1, 'الأول الثانوي', 'sec1.html#l'], s2: [S2, 'الثاني الثانوي', 'sec2.html#l'], s3: [S3, 'الثالث الثانوي', 'sec3.html#l'] };
  const secOf = s => { const [g, id0] = s.split(':'), G = GR[g], id = g === 's3' ? id0 : id0.replace(/^[mf]/, ''), L = G && G[0][id];
    if (!L) { warn.push('درس غير موجود ' + s); return null; }
    return { t: L.t, g: G[1], u: G[2] + id }; };

  const out = {
    B,
    K: K.map(k => ({ id: k.id, b: k.b, n: k.n, sn: k.s || k.n, d: k.d, f: k.f || '', pre: k.pre || [], dep: depth[k.id],
      h: h[k.id].sort((a, b) => I[a].lv - I[b].lv), s: (k.sec || []).map(secOf).filter(Boolean) })),
    I,
  };
  fs.writeFileSync(P('sky-data.js'), '/* يُولَّد تلقائيًا من tools/build-sky.js — لا تعدّله يدويًا */\nwindow.SKY=' + JSON.stringify(out) + ';\n');
  if (warn.length) console.warn('سماء المفاهيم:\n  ' + warn.join('\n  '));
  return { concepts: K.length, items: I.length, links: K.reduce((a, k) => a + (k.pre || []).length, 0), unmapped: unmapped.length };
};
