// تحديث أرقام الواجهة في مرصد الفيزياء
// التشغيل من جذر المستودع:  node tools/update-stats.js
// يعدّ محتوى الصفحات ويكتب النتيجة في public/stats.js، ويحدّث الأرقام المكتوبة في نص الواجهة.
const fs = require('fs'), path = require('path');
const { arr } = require('./count.js');
const P = f => path.join(__dirname, '..', 'public', f);
const read = f => fs.readFileSync(P(f), 'utf8');
const count = (f, re) => (read(f).match(re) || []).length;
const uniq = (f, re) => new Set(read(f).match(re) || []).size;

// بيانات المعامل الجامعية والعملية (مضمّنة في index.html من موقع vl)
const idx = read('index.html');
const i = idx.indexOf('const DATA=') + 11, j = idx.indexOf('</script>', i);
const D = JSON.parse(idx.slice(i, j).trim().replace(/;\s*$/, ''));
// صفحتا المعامل الجامعية والعملية تحملان نسخة من DATA نفسها: تُنسخ من index.html تلقائيًا
['uni.html', 'practical.html'].forEach(f => { const t = read(f), a = t.indexOf('const DATA=') + 11, b = t.indexOf('</script>', a);
  if (a > 10) fs.writeFileSync(P(f), t.slice(0, a) + idx.slice(i, j) + t.slice(b)); });
global.window = {}; require(P('news-data.js'));
const news = window.NEWS || [];
require(P('learn-data.js'));
const LT = (window.LEARN || {}).tot || {};
// مفاتيح مقررات «مسار التعلّم» تُكتب في صفحة المعامل الجامعية
{ const K = JSON.stringify(((window.LEARN || {}).courses || []).map(c => c.k)), t = read('uni.html');
  fs.writeFileSync(P('uni.html'), t.replace(/\/\*LEARNK\*\/.*?\/\*END\*\//, '/*LEARNK*/' + K + '/*END*/')); }

// أسئلة «ليش..؟» لسطر «سؤال الأسبوع» في الصفحة الرئيسية
{ const Q = JSON.stringify(arr(P('public.html'), 'Q').map(x => [x.n, x.q])), t = read('index.html');
  fs.writeFileSync(P('index.html'), t.replace(/\/\*WHYQ\*\/.*?\/\*END\*\//, () => '/*WHYQ*/' + Q + '/*END*/')); }

// التجارب العملية الفعلية: تُستثنى دروس «المقدمة»
const isExp = p => /^(التجربة|Experiment)/.test(p.t);

const S = {
  labs: D.L.length + D.P.filter(isExp).length,
  courses: D.C.length,
  practical: D.P.filter(isExp).length,
  sec3: uniq('sec3.html', /'b?\d-\d{1,2}'/g),
  sec2: count('sec2.html', /'\d-\d':\{lab:/g),
  why: arr(P('public.html'), 'Q').length,
  trips: arr(P('trips.html'), 'TRIPS').length,
  phone: count('phone.html', /<section class="ex"/g),
  stations: count('heritage.html', /<section class="ex"/g) + count('ksa.html', /<section class="ex"/g),
  puzzles: arr(P('challenge.html'), 'CH').length,
  nobel: count('nobel.html', /<section class="ex nb"/g),
  mysteries: count('huna.html', /<section class="ex mys"/g),
  news: news.reduce((a, x) => a + x.items.length, 0),
  issues: news.length,
  learnCourses: LT.courses,
  learnCh: LT.chapters,
  learnPre: LT.pre,
  learnPoe: LT.poe,
  learnPost: LT.post,
  inquiry: arr(P('inquiry.html'), 'ACTS').length,
  mis: arr(P('inquiry.html'), 'MIS').length,
  updated: new Date().toISOString().slice(0, 10)
};
for (const [k, v] of Object.entries(S)) if (k !== 'updated' && !(Number.isInteger(v) && v > 0)) throw new Error('عدّ غير صحيح: ' + k + ' = ' + v);

fs.writeFileSync(P('stats.js'), '/* يُولَّد تلقائيًا بالأمر: node tools/update-stats.js — لا تعدّله يدويًا */\nwindow.MARSAD_STATS=' + JSON.stringify(S) + ';\n');

// تحديث الأرقام المكتوبة داخل النص: <span data-stat="labs">281</span>
let n = 0;
for (const f of fs.readdirSync(path.join(__dirname, '..', 'public')).filter(x => x.endsWith('.html'))) {
  const t = read(f);
  const u = t.replace(/(<span data-stat="(\w+)">)[^<]*(<\/span>)/g, (m, a, k, b) => (k in S ? (n++, a + S[k] + b) : m));
  if (u !== t) fs.writeFileSync(P(f), u);
}
console.log('تم تحديث الأرقام:', S, '— مواضع نصية:', n);

// الواجهة الحيّة: فهرس البحث، وبنك سؤال اليوم، وربط marsad-fx بكل الصفحات
console.log('سماء المفاهيم:', require('./build-sky.js')(D));
console.log('الواجهة الحيّة:', require('./build-fx.js')(D));
