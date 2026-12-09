// يولّد public/review-data.js لصفحة «مراجعة ليلة الاختبار» (review.html) من
// بيانات دروس الثانوي (sec1/sec2/sec3-data.js) وبنك التحصيلي (tahsili-data.js).
// يُستدعى من update-stats.js بعد build-tahsili.
const fs = require('fs'), path = require('path');
const P = f => path.join(__dirname, '..', 'public', f);
module.exports = function buildReview() {
  global.window = global.window || {};
  ['sec1-data.js', 'sec2-data.js', 'sec3-data.js', 'tahsili-data.js'].forEach(f => { delete require.cache[require.resolve(P(f))]; require(P(f)); });
  const T = window.TAHS, url = {};
  const src = [['S1TD', 'sec1.html#l', /^f/], ['S2TD', 'sec2.html#l', /^m/], ['S3TD', 'sec3.html#l', /^$/]];
  const B = [];
  src.forEach(([k, base, re]) => window[k].L.forEach(l => {
    let b = B.find(x => x.n === l.crs); if (!b) B.push(b = { n: l.crs, c: [] });
    let c = b.c.find(x => x.n === l.ch); if (!c) b.c.push(c = { n: l.ch, l: [] });
    const u = base + l.id.replace(re, ''); url[u] = [B.indexOf(b), b.c.indexOf(c), c.l.length];
    c.l.push({ t: l.t, u, q: [], f: (l.vocab || []).map(([n, d]) => [n, d]), p: l.pred && l.pred.o ? [l.pred.q, l.pred.o[l.pred.k], l.pred.ans || ''] : null });
  }));
  const at = li => { const p = url[T.L[li][1]]; if (!p) throw new Error('درس غير معروف في بنك التحصيلي: ' + T.L[li][1]); return B[p[0]].c[p[1]].l[p[2]]; };
  T.Q.forEach(q => { if (q[6] === 2) return; at(q[0]).q.push([q[1], q[2], q[3], q[4]]); });
  fs.writeFileSync(P('review-data.js'), '/* يُولَّد تلقائيًا من tools/build-review.js — لا تعدّله يدويًا */\nwindow.REV=' + JSON.stringify(B) + ';\n');
  return { books: B.length, questions: B.reduce((a, b) => a + b.c.reduce((x, c) => x + c.l.reduce((y, l) => y + l.q.length, 0), 0), 0) };
};
