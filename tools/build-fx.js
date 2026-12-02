// الواجهة الحيّة: يولّد فهرس البحث وبنك «سؤال اليوم»، ويربط marsad-fx بكل الصفحات.
// يُستدعى من update-stats.js، فلا حاجة لتشغيله منفردًا.
const fs = require('fs'), path = require('path');
const { arr } = require('./count.js');
const ROOT = path.join(__dirname, '..', 'public'), P = f => path.join(ROOT, f), read = f => fs.readFileSync(P(f), 'utf8');
const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const VL = 'https://vl.najmalhosiny.com/';

module.exports = function buildFx(D) {
  const isExp = p => /^(التجربة|Experiment)/.test(p.t);
  const S = [];
  const add = (k, t, u, s) => S.push(s ? { k, t: strip(t), u, s: strip(s).slice(0, 110) } : { k, t: strip(t), u });

  // أبواب الواجهة
  const idx = read('index.html'), seen = new Set();
  for (const m of idx.matchAll(/<a class="door" href="([^"]+)"[^>]*>[\s\S]*?<h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/a>/g))
    if (!seen.has(m[1])) { seen.add(m[1]); add('باب', m[2], m[1], m[3]); }
  add('باب', 'مسيرتي: رتبتك ونقاطك وشاراتك', 'me.html', 'تقدّمك في المرصد، وسلسلة أيامك، وسؤال اليوم، وتثبيت المرصد كتطبيق');

  // الثانوي
  global.window = {};
  [P('sec3-data.js'), P('sec2-data.js')].forEach(f => { delete require.cache[require.resolve(f)]; require(f); });
  const T3 = window.S3TD, T2 = window.S2TD;
  T3.L.forEach(l => add('الثالث الثانوي', l.t, 'sec3.html#l' + l.id, l.crs + ' · ' + l.ch));
  T2.L.forEach(l => add('الثاني الثانوي', l.t, 'sec2.html#l' + l.id.replace(/^m/, ''), l.crs + ' · ' + l.ch));

  // المعامل الجامعية والعملية
  D.L.forEach(l => add('معمل جامعي', l.t, VL + l.u, l.c + (l.x ? ' · ' + l.x : '')));
  D.P.filter(isExp).forEach(p => add('تجربة عملية', p.t, VL + p.u, p.c));

  // أسئلة «ليش؟» والرحلات والأنشطة
  arr(P('public.html'), 'Q').forEach(q => add('ليش؟', q.q, 'public.html#q-' + q.n, q.a));
  arr(P('trips.html'), 'TRIPS').forEach(t => add('رحلة علمية', t.n, 'trips.html#' + t.id, t.q));
  arr(P('inquiry.html'), 'ACTS').forEach(a => add('المختبر الاستقصائي', a.t, 'inquiry.html#' + a.id, a.q));

  // أقسام الصفحات ذات المحطات
  const NAMES = { 'phone.html': 'معمل الجوال', 'ksa.html': 'فيزياء من المملكة', 'heritage.html': 'ابن الهيثم ورفاقه', 'nobel.html': 'نوبل', 'huna.html': 'هنا وقف العلم' };
  for (const f of Object.keys(NAMES)) {
    const t = read(f);
    for (const m of t.matchAll(/<section class="ex[^"]*" id="([^"]+)">([\s\S]{0,2500}?)<\/h[23]>/g)) {
      const h = m[2].match(/<h[23][^>]*>([\s\S]*)$/); if (h) add(NAMES[f], strip(h[1]).replace(/^\d+\.\s*/, ''), f + '#' + m[1]);
    }
  }

  // أدوات
  [['أداة', 'حساب الارتياب وانتشار الخطأ', 'unc.html'], ['أداة', 'تحويل الوحدات', 'units.html'], ['أداة', 'الثوابت الفيزيائية', 'consts.html'],
   ['أداة', 'رسم البيانات ومطابقة الخط', 'plot.html'], ['أداة', 'دفتر المختبر', 'notebook.html']].forEach(x => add(x[0], x[1], x[2]));

  fs.writeFileSync(P('search-index.js'), '/* يُولَّد تلقائيًا من tools/build-fx.js — لا تعدّله يدويًا */\nwindow.MSEARCH=' + JSON.stringify(S) + ';\n');

  // بنك «سؤال اليوم»: أسئلة اختبارات دروس الثاني والثالث الثانوي (ترتيب ثابت حتى لا يتغير سؤال اليوم بعد كل بناء)
  const Q = [];
  [[T3, 'sec3.html'], [T2, 'sec2.html']].forEach(([T, f]) => T.L.forEach(l => (l.quiz || []).forEach(q => {
    const o = q.o.map(strip); if (o.some(x => !x) || q.k == null) return;
    Q.push({ q: strip(q.q), o, k: q.k, ex: strip(q.ex), l: l.t, u: f + '#l' + l.id.replace(/^m/, ''), id: l.id + ':' + strip(q.q).slice(0, 24) });
  })));
  Q.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  Q.forEach(q => delete q.id);
  fs.writeFileSync(P('daily-data.js'), '/* يُولَّد تلقائيًا من tools/build-fx.js — لا تعدّله يدويًا */\nwindow.MDAILY=' + JSON.stringify(Q) + ';\n');

  // ربط الواجهة الحيّة بكل صفحة (مرة واحدة فقط)
  const hv = f => require('crypto').createHash('md5').update(fs.readFileSync(P(f))).digest('hex').slice(0, 8);
  const HEAD = '<!--MFX--><link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#0A1430"><link rel="apple-touch-icon" href="img/icon-192.png"><link rel="stylesheet" href="marsad-fx.css?v=' + hv('marsad-fx.css') + '">';
  const FOOT = '<!--MFX--><script src="marsad-fx.js?v=' + hv('marsad-fx.js') + '" defer></script>';
  let linked = 0;
  for (const f of fs.readdirSync(ROOT).filter(x => x.endsWith('.html'))) {
    let t = read(f); const t0 = t;
    t = t.replace(/<!--MFX-->[^\n]*?marsad-fx\.css(\?v=\w+)?">/, '').replace(/<!--MFX--><script src="marsad-fx\.js(\?v=\w+)?" defer><\/script>/, '');
    t = t.replace('</head>', HEAD + '</head>').replace(/<\/body>(?![\s\S]*<\/body>)/, FOOT + '</body>');
    if (t !== t0) fs.writeFileSync(P(f), t);
    linked++;
  }
  return { search: S.length, daily: Q.length, linked };
};
