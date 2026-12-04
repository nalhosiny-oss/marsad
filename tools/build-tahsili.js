// يولّد public/tahsili-data.js لباب «التحصيلي» من أسئلة دروس الأول والثاني والثالث الثانوي (sec1/sec2/sec3-data.js)
// الأسئلة: «تحقّق من فهمك» + سؤال «توقّع» لكل درس. يُستدعى من update-stats.js ويعيد عدد الأسئلة.
const fs = require('fs'), path = require('path');
const P = f => path.join(__dirname, '..', 'public', f);
// الموضوعات: [الاسم، [الصف، المقرر، أرقام الفصول]...]
const TOPICS = [
  ['القياس والأدوات الرياضية', [[1, 'فيزياء 1', [1]]]],
  ['الحركة في بعد واحد', [[1, 'فيزياء 1', [2, 3]]]],
  ['القوى وقوانين نيوتن', [[1, 'فيزياء 1', [4, 5]]]],
  ['الحركة في بعدين', [[1, 'فيزياء 1', [6]]]],
  ['الجاذبية والحركة الدورانية', [[2, 'فيزياء 2', [1, 2]]]],
  ['الزخم والطاقة', [[2, 'فيزياء 2', [3, 4, 5]]]],
  ['الحرارة وحالات المادة', [[2, 'فيزياء 2', [6]], [3, 'فيزياء 3-1', [1]]]],
  ['الموجات والصوت', [[3, 'فيزياء 3-1', [2, 3]]]],
  ['الضوء', [[3, 'فيزياء 3-1', [4, 5, 6, 7]]]],
  ['الكهرباء', [[3, 'فيزياء 3-1', [8, 9]], [3, 'فيزياء 3-2', [1, 2]]]],
  ['المغناطيسية والكهرومغناطيسية', [[3, 'فيزياء 3-2', [3, 4, 5]]]],
  ['الفيزياء الحديثة', [[3, 'فيزياء 3-2', [6, 7, 8, 9]]]]
];
module.exports = function () {
  global.window = {};
  ['sec1-data.js', 'sec2-data.js', 'sec3-data.js'].forEach(f => { delete require.cache[require.resolve(P(f))]; require(P(f)); });
  const G = { 1: [window.S1TD, 'sec1.html', /^f/], 2: [window.S2TD, 'sec2.html', /^m/], 3: [window.S3TD, 'sec3.html', /^$/] };
  const topicOf = (g, crs, chn) => TOPICS.findIndex(t => t[1].some(([gg, c, chs]) => gg === g && c === crs && chs.includes(chn)));
  const L = [], Q = [], F = TOPICS.map(() => []), M = TOPICS.map(() => []), miss = [];
  for (const g of [1, 2, 3]) {
    const [T, page, pre] = G[g];
    T.L.forEach(l => {
      const tp = topicOf(g, l.crs, l.chn);
      if (tp < 0) { miss.push(l.crs + ' ف' + l.chn); return; }
      const li = L.length;
      L.push([l.t, page + '#l' + l.id.replace(pre, ''), g, tp, l.crs]);
      (l.quiz || []).forEach(q => { if (q && Array.isArray(q.o) && q.k != null) Q.push([li, q.q, q.o, q.k, q.ex || '', q.hint || '']) });
      if (l.pred && Array.isArray(l.pred.o) && l.pred.k != null) Q.push([li, l.pred.q, l.pred.o, l.pred.k, l.pred.ans || '', '', 1]);
      (l.vocab || []).forEach(([n, d]) => { if (/=/.test(d) && !F[tp].some(x => x[1] === d)) F[tp].push([n, d, li]) });
      if (l.pred && l.pred.mis) Object.values(l.pred.mis).forEach(m => { if (Array.isArray(m) && m[0]) M[tp].push([m[0], m[1] || '', li]) });
    });
  }
  if (miss.length) throw new Error('فصول بلا موضوع في build-tahsili.js: ' + [...new Set(miss)].join('، '));
  const out = { T: TOPICS.map(t => t[0]), L, Q, F, M };
  fs.writeFileSync(P('tahsili-data.js'), '/* يُولَّد تلقائيًا من tools/build-tahsili.js — لا تعدّله يدويًا */\nwindow.TAHS=' + JSON.stringify(out) + ';\n');
  return Q.length;
};
