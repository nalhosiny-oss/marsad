// مزامنة بيانات المعامل الجامعية (DATA في public/index.html) مع موقع المعامل vl
// الاستخدام: node tools/sync-vl.js <مسار نسخة مستودع vl>   ثم: node tools/update-stats.js
// - يعيد بناء قائمة الوحدات L من LABS في vl (العناوين والوصف كما في vl).
// - يضيف مقررات الماجستير الجديدة من PLAN (ms:true) ويحدد سنتها (m1/m2).
// - لا يمس التجارب العملية P ولا مقررات البكالوريوس الموجودة.
const fs = require('fs'), path = require('path');
const vlDir = process.argv[2];
if (!vlDir) { console.error('اذكر مسار نسخة مستودع vl'); process.exit(1); }
const t = fs.readFileSync(path.join(vlDir, 'public', 'index.html'), 'utf8');
const grab = n => {
  const i = t.search(new RegExp('const\\s+' + n + '\\s*='));
  if (i < 0) throw new Error('لم أجد ' + n);
  let j = t.indexOf('[', i), d = 0, k = j;
  for (; k < t.length; k++) {
    const c = t[k];
    if (c === '[' || c === '{') d++;
    else if (c === ']' || c === '}') { d--; if (!d) { k++; break; } }
    else if (c === '"' || c === "'" || c === '`') { const q = c; k++; while (t[k] !== q) { if (t[k] === '\\') k++; k++; } }
  }
  return Function('return ' + t.slice(j, k))();
};
const LABS = grab('LABS'), PLAN = grab('PLAN'), COURSES = grab('COURSES');

const P = path.join(__dirname, '..', 'public', 'index.html');
let idx = fs.readFileSync(P, 'utf8');
const i0 = idx.indexOf('const DATA=') + 11, i1 = idx.indexOf('</script>', i0);
const D = JSON.parse(idx.slice(i0, i1).trim().replace(/;\s*$/, ''));

// الوحدات
const before = D.L.length;
D.L = LABS.map(l => { const o = { c: l.c, n: l.n, t: l.t, u: l.u }; if (l.x) o.x = l.x; return o; });

// مقررات الماجستير
const msHave = new Set(D.C.filter(c => c.g === 'msc').map(c => c.href));
let added = 0;
PLAN.filter(p => p.ms).forEach(p => {
  if (msHave.has(p.href)) return;
  D.C.push({ g: 'msc', lv: p.lv, name: p.name, code: p.code, href: p.href, lab: 0, en: true }); added++;
});
// مقررات الفوتونيات (من COURSES) في السنة الثانية ما لم تُحدد سنتها
D.C.forEach(c => { if (c.g === 'msc' && !c.lv) { const k = COURSES.find(x => x.href === c.href); c.lv = (k && k.lv) || 'm2'; } });

idx = idx.slice(0, i0) + JSON.stringify(D) + ';' + idx.slice(i1);
fs.writeFileSync(P, idx);
console.log(`الوحدات: ${before} ← ${D.L.length}، مقررات ماجستير جديدة: ${added}، مجموع المقررات: ${D.C.length}`);
