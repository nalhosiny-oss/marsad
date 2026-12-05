/* مرصد الفيزياء: دفتر الزوار وبلاغات «ملاحظة على هذه الصفحة».
   - لا يُنشر أي تعليق إلا بعد موافقة أ.د. نجم الحصيني من صفحة الإدارة.
   - لا يُحفظ عن الزائر إلا ما يكتبه بنفسه (الاسم اختياري، الفئة، النص). لا عنوان IP ولا بريد.
   - الحد من الإرسال المتكرر يتم في الذاكرة المؤقتة فقط ولا يُخزَّن.
   - رابط صفحة الإدارة (بمفتاح سري يتولد تلقائيًا) يصل في كل رسالة بريد. */
import { DurableObject } from 'cloudflare:workers';
import { EmailMessage } from 'cloudflare:email';

const SITE = 'https://marsad.najmalhosiny.com';
const ROLES = ['طالب ثانوي', 'طالبة ثانوي', 'طالب جامعي', 'طالبة جامعية', 'معلم', 'معلمة', 'ولي أمر', 'أستاذ جامعي', 'مهتم بالفيزياء'];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (o, st = 200, extra = {}) => new Response(JSON.stringify(o), { status: st, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra } });
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u0008\u000B-\u001F\u007F‪-‮⁦-⁩]/g, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);
const LINK = /(https?:|www\.|\.(com|net|org|ru|xyz|info|top|io|me|sa)\b|<a\s)/i;
const rnd = (n = 18) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => b.toString(16).padStart(2, '0')).join('');
const b64 = (s) => { const u = new TextEncoder().encode(s); let t = ''; for (let i = 0; i < u.length; i += 0x8000) t += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(t).replace(/.{76}/g, '$&\r\n'); };
const fmt = (ts) => new Date(ts + 3 * 36e5).toISOString().slice(0, 16).replace('T', ' ');

/* «نجوم المرصد»: إنجازات الفصول (cls) ولوحة الشرف (hon) وقصص النجاح (sty) — لا يُنشر شيء إلا بموافقة أ.د. نجم الحصيني */
const STAR_KINDS = { cls: 'إنجاز فصل', hon: 'لوحة الشرف', sty: 'قصة نجاح' };
const BADGES = ['أول درس', 'قارئ نهم', 'خريج المرصد', 'خبير ناشئ', 'محقق القياس', 'سيد المجاهيل', 'دفتر عالِم', 'مستقصٍ', 'رحّالة', 'شعلة', 'مثابر', 'لا يغيب', 'صياد الأسئلة', 'متحدي الأسبوع'];
const RANKS = ['مراقب', 'راصد', 'مستكشف', 'فلكي', 'عالم مرصد', 'أسطورة المرصد'];
const KIND_LABEL = (k) => (k === 'gb' ? 'دفتر الزوار' : k === 'rp' ? 'ملاحظة على صفحة' : STAR_KINDS[k] || k);
const parseMeta = (m) => { try { return JSON.parse(m || '{}') || {}; } catch (e) { return {}; } };

/* «صوّت لما يُبنى»: اقتراحات الزوار (idea) لا تظهر للتصويت إلا بعد موافقة أ.د. نجم الحصيني، والأصوات أعداد فقط */
const IDEA_CATS = ['معمل أو تجربة', 'درس أو شرح', 'لعبة أو تحدٍّ', 'أداة', 'أخرى'];
const IDEA_ST = { wip: 'قيد البناء', built: 'أُنجزت' };
const SEED_IDEAS = [
  ['التجربة الجماعية الشهرية', 'كل شهر تجربة يجريها الزوار بجوالاتهم (مثل قياس تسارع الجاذبية بالبندول)، وتظهر نتائج الجميع في رسم واحد وخريطة مدن.', 'معمل أو تجربة', ''],
  ['تحدي الفصل المباشر', 'المعلم يفتح جلسة برمز، والطلاب يجيبون من جوالاتهم، والنتائج تتحرك على شاشة الفصل لحظة بلحظة.', 'لعبة أو تحدٍّ', ''],
  ['تقدير فيرمي اليومي', 'سؤال تقديري كل يوم، تكتب تقديرك ثم ترى أين يقع بين تقديرات الزوار وكيف يُحسب الجواب المعقول.', 'لعبة أو تحدٍّ', ''],
  ['رفيق سقراطي بالذكاء الاصطناعي', 'رفيق يحاورك في الدرس بالأسئلة بدل أن يعطيك الجواب مباشرة.', 'أداة', ''],
  ['معمل الفلك', 'محاكاة للكواكب والأقمار والكسوف والسماء الليلية فوق مدينتك.', 'معمل أو تجربة', ''],
  ['توقّع ثم شاهد', 'مقاطع قصيرة لتجارب حقيقية تتوقف قبل النتيجة، تتوقع ثم تشاهد ما حدث.', 'درس أو شرح', ''],
  ['غرفة الهروب الفيزيائية', 'قصة «لغز المرصد المغلق»: أبواب لا تُفتح إلا بقياسات صحيحة من المحاكيات.', 'لعبة أو تحدٍّ', 'wip'],
  ['اكتشف الخطأ الفيزيائي', 'مشاهد مرسومة فيها خطأ علمي، تلمس موضعه ثم تقرأ الشرح.', 'لعبة أو تحدٍّ', 'wip'],
];

export class Guestbook extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.env = env;
    this.rate = new Map();
    ctx.storage.sql.exec(`CREATE TABLE IF NOT EXISTS e(
      id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT, name TEXT, role TEXT, text TEXT, page TEXT,
      status TEXT, reply TEXT, ts INTEGER)`);
    try { ctx.storage.sql.exec(`ALTER TABLE e ADD COLUMN meta TEXT`); } catch (e) { /* موجود */ }
    ctx.storage.sql.exec(`CREATE TABLE IF NOT EXISTS iv(id INTEGER PRIMARY KEY, n INTEGER DEFAULT 0)`);
  }

  key() {
    if (this.env.ADMIN_KEY) return this.env.ADMIN_KEY;
    let k = this.ctx.storage.kv.get('adminKey');
    if (!k) { k = rnd(24); this.ctx.storage.kv.put('adminKey', k); }
    return k;
  }

  limited(ip) {
    const now = Date.now(), win = 10 * 60e3;
    for (const [k, v] of this.rate) if (now - v[0] > win) this.rate.delete(k);
    const v = this.rate.get(ip) || [now, 0];
    v[1]++; this.rate.set(ip, v);
    return v[1] > 4;
  }

  list() {
    const items = this.ctx.storage.sql.exec(`SELECT id,name,role,text,reply,ts FROM e WHERE kind='gb' AND status='ok' ORDER BY ts DESC LIMIT 300`).toArray();
    return { items, total: items.length };
  }

  stars() {
    const rows = this.ctx.storage.sql.exec(`SELECT id,kind,name,role,text,reply,meta,ts FROM e WHERE kind IN ('cls','hon','sty') AND status='ok' ORDER BY ts DESC LIMIT 400`).toArray();
    const items = rows.map((x) => ({ id: x.id, kind: x.kind, name: x.name, role: x.role, text: x.text, reply: x.reply, ts: x.ts, ...parseMeta(x.meta) }));
    return { items };
  }

  seedIdeas() {
    if (this.ctx.storage.kv.get('ideasSeeded')) return;
    const ts = Date.now();
    SEED_IDEAS.forEach((x, i) => this.ctx.storage.sql.exec(`INSERT INTO e(kind,name,role,text,page,status,reply,ts,meta) VALUES('idea','مرصد الفيزياء','',?,'ideas.html','ok','',?,?)`,
      x[0], ts - i * 1000, JSON.stringify({ d: x[1], c: x[2], st: x[3] })));
    this.ctx.storage.kv.put('ideasSeeded', 1);
  }

  ideas() {
    this.seedIdeas();
    const rows = this.ctx.storage.sql.exec(`SELECT e.id,e.name,e.text,e.reply,e.meta,e.ts,COALESCE(iv.n,0) v FROM e LEFT JOIN iv ON iv.id=e.id WHERE e.kind='idea' AND e.status='ok' ORDER BY v DESC, e.ts DESC LIMIT 300`).toArray();
    return { items: rows.map((x) => { const m = parseMeta(x.meta); return { id: x.id, name: x.name, t: x.text, d: m.d || '', c: m.c || '', st: m.st || '', reply: x.reply, ts: x.ts, v: x.v }; }) };
  }

  vote(b, ip) {
    const id = Math.floor(Number(b.id)), dir = b.dir === -1 ? -1 : 1;
    const ok = this.ctx.storage.sql.exec(`SELECT COUNT(*) n FROM e WHERE id=? AND kind='idea' AND status='ok'`, id).one().n;
    if (!ok) return { ok: false, err: 'الفكرة غير موجودة.' };
    const now = Date.now(), win = 10 * 60e3, key = 'v:' + ip;
    const r = this.rate.get(key) || [now, 0];
    if (now - r[0] > win) { r[0] = now; r[1] = 0; }
    r[1]++; this.rate.set(key, r);
    if (r[1] > 40) return { ok: false, err: 'صوّتّ كثيرًا خلال وقت قصير، حاول بعد دقائق.' };
    this.ctx.storage.sql.exec(`INSERT INTO iv(id,n) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET n=MAX(0,n+?)`, id, Math.max(0, dir), dir);
    return { ok: true, v: this.ctx.storage.sql.exec(`SELECT n FROM iv WHERE id=?`, id).one().n };
  }

  async suggest(b, ip) {
    if (b.hp) return { ok: true };
    if (!b.t || Date.now() - Number(b.t) < 4000) return { ok: false, err: 'تمهّل قليلًا ثم أرسل.' };
    if (this.limited(ip)) return { ok: false, err: 'أرسلت عدة اقتراحات خلال وقت قصير، حاول بعد دقائق.' };
    const t = clean(b.text, 90).replace(/\s+/g, ' '), d = clean(b.d, 500), name = clean(b.name, 40).replace(/\s+/g, ' ');
    if (t.length < 6) return { ok: false, err: 'اكتب عنوانًا أوضح لفكرتك.' };
    if (LINK.test(t) || LINK.test(d)) return { ok: false, err: 'لا تُقبل الروابط.' };
    const c = IDEA_CATS.includes(b.c) ? b.c : 'أخرى';
    const pending = this.ctx.storage.sql.exec(`SELECT COUNT(*) n FROM e WHERE status='new'`).one().n;
    if (pending > 800) return { ok: false, err: 'الصفحة مزدحمة الآن، حاول لاحقًا.' };
    const ts = Date.now(), meta = { d, c, st: '' };
    const id = this.ctx.storage.sql.exec(`INSERT INTO e(kind,name,role,text,page,status,reply,ts,meta) VALUES('idea',?,'',?,'ideas.html','new','',?,?) RETURNING id`, name, t, ts, JSON.stringify(meta)).one().id;
    this.ctx.waitUntil(this.mail({ id, kind: 'idea', name, role: '', text: t + (d ? '\n\n' + d : ''), page: 'ideas.html', ts, meta: { c } }).catch(() => {}));
    return { ok: true };
  }

  async submitStar(b, ip) {
    if (b.hp) return { ok: true };
    const kind = b.kind;
    if (!STAR_KINDS[kind]) return { ok: false, err: 'نوع غير معروف.' };
    if (!b.t || Date.now() - Number(b.t) < 4000) return { ok: false, err: 'تمهّل قليلًا ثم أرسل.' };
    if (this.limited(ip)) return { ok: false, err: 'أرسلت عدة مشاركات خلال وقت قصير، حاول بعد دقائق.' };
    const city = clean(b.city, 30).replace(/\s+/g, ' ');
    let name = clean(b.name, 40).replace(/\s+/g, ' ');
    let text = clean(b.text, kind === 'hon' ? 200 : kind === 'cls' ? 500 : 800);
    if (LINK.test(text) || LINK.test(name)) return { ok: false, err: 'لا تُقبل الروابط.' };
    const meta = { city };
    let role = '';
    if (kind === 'cls') {
      role = ['معلم', 'معلمة'].includes(b.role) ? b.role : '';
      meta.school = clean(b.school, 60).replace(/\s+/g, ' ');
      meta.grade = clean(b.grade, 30).replace(/\s+/g, ' ');
      if (name.length < 2) return { ok: false, err: 'اكتب اسمك.' };
      if (meta.school.length < 3) return { ok: false, err: 'اكتب اسم المدرسة أو الجامعة.' };
      if (text.length < 10) return { ok: false, err: 'صف إنجاز الفصل في جملة أو جملتين.' };
    } else if (kind === 'hon') {
      if (!b.consent) return { ok: false, err: 'يلزم الإقرار قبل الإرسال.' };
      name = name.split(' ')[0].slice(0, 20);
      if (name.length < 2) return { ok: false, err: 'اكتب اسمك الأول.' };
      meta.badges = [...new Set((Array.isArray(b.badges) ? b.badges : []).filter((x) => BADGES.includes(x)))];
      meta.rank = RANKS.includes(b.rank) ? b.rank : '';
      meta.xp = Math.max(0, Math.min(100000, Math.floor(Number(b.xp) || 0)));
      if (!meta.badges.length) return { ok: false, err: 'لم تنل شارة بعد. أنجز درسًا أو نشاطًا ثم عد.' };
    } else {
      role = ROLES.includes(b.role) ? b.role : '';
      if (text.length < 20) return { ok: false, err: 'اكتب قصتك في سطرين على الأقل.' };
    }
    const pending = this.ctx.storage.sql.exec(`SELECT COUNT(*) n FROM e WHERE status='new'`).one().n;
    if (pending > 800) return { ok: false, err: 'الصفحة مزدحمة الآن، حاول لاحقًا.' };
    const ts = Date.now();
    const id = this.ctx.storage.sql.exec(`INSERT INTO e(kind,name,role,text,page,status,reply,ts,meta) VALUES(?,?,?,?,'stars.html','new','',?,?) RETURNING id`,
      kind, name, role, text, ts, JSON.stringify(meta)).one().id;
    this.ctx.waitUntil(this.mail({ id, kind, name, role, text, page: 'stars.html', ts, meta }).catch(() => {}));
    return { ok: true };
  }

  async submit(kind, b, ip) {
    if (b.hp) return { ok: true }; // فخ الرسائل الآلية: نتظاهر بالقبول
    if (!b.t || Date.now() - Number(b.t) < 4000) return { ok: false, err: 'تمهّل قليلًا ثم أرسل.' };
    if (this.limited(ip)) return { ok: false, err: 'أرسلت عدة رسائل خلال وقت قصير، حاول بعد دقائق.' };
    const text = clean(b.text, kind === 'gb' ? 800 : 1200);
    if (text.length < 5) return { ok: false, err: 'اكتب رسالة أطول قليلًا.' };
    if (kind === 'gb' && LINK.test(text)) return { ok: false, err: 'لا تُقبل الروابط في دفتر الزوار.' };
    const name = clean(b.name, 40).replace(/\s+/g, ' ');
    const role = ROLES.includes(b.role) ? b.role : '';
    const page = clean(b.page, 160).replace(/[^\w\-./?=#&%]/g, '');
    const pending = this.ctx.storage.sql.exec(`SELECT COUNT(*) n FROM e WHERE status='new'`).one().n;
    if (pending > 800) return { ok: false, err: 'الدفتر مزدحم الآن، حاول لاحقًا.' };
    const ts = Date.now();
    const id = this.ctx.storage.sql.exec(`INSERT INTO e(kind,name,role,text,page,status,reply,ts) VALUES(?,?,?,?,?,'new','',?) RETURNING id`,
      kind, name, role, text, page, ts).one().id;
    this.ctx.waitUntil(this.mail({ id, kind, name, role, text, page, ts }).catch(() => {}));
    return { ok: true };
  }

  async mail(x) {
    const env = this.env;
    if (!env.MAIL || !env.NOTIFY_TO || !env.NOTIFY_FROM) return;
    const admin = `${SITE}/api/gb/admin?k=${this.key()}`;
    const isStar = !!STAR_KINDS[x.kind], isIdea = x.kind === 'idea';
    const isGb = x.kind === 'gb' || isStar || isIdea;
    const m = x.meta || {};
    const extra = isIdea ? `<p style="margin:0 0 6px">${esc('التصنيف: ' + (m.c || ''))}</p>` : isStar ? [m.city && 'المدينة: ' + m.city, m.school && 'المدرسة: ' + m.school, m.grade && 'الفصل: ' + m.grade, m.rank && 'الرتبة: ' + m.rank + ' (' + m.xp + ' نقطة)', m.badges && m.badges.length && 'الشارات: ' + m.badges.join('، ')].filter(Boolean).map((t) => `<p style="margin:0 0 6px">${esc(t)}</p>`).join('') : '';
    const subj = isIdea ? `اقتراح جديد للتصويت في المرصد${x.name ? ' من ' + x.name : ''}` : isStar ? `نجوم المرصد: ${STAR_KINDS[x.kind]} جديد${x.name ? ' من ' + x.name : ''}` : isGb ? `رسالة جديدة في دفتر زوار المرصد${x.name ? ' من ' + x.name : ''}` : 'ملاحظة جديدة على صفحة في المرصد';
    const html = `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;background:#0A1430;color:#E8ECF6;padding:24px;border-radius:14px;max-width:560px">
<h2 style="color:#F0C35A;margin:0 0 12px">${esc(subj)}</h2>
${isGb ? `<p style="margin:0 0 6px"><b>الاسم:</b> ${esc(x.name || 'زائر')} ${x.role ? '· ' + esc(x.role) : ''}</p>` : `<p style="margin:0 0 6px"><b>الصفحة:</b> <a style="color:#6FD6FF" href="${SITE}/${esc(x.page)}">${esc(x.page || 'غير محددة')}</a></p>${x.name ? `<p style="margin:0 0 6px"><b>المرسل:</b> ${esc(x.name)} ${x.role ? '· ' + esc(x.role) : ''}</p>` : ''}`}
${extra}${x.text ? `<div style="background:#111E42;border:1px solid #22356A;border-radius:10px;padding:14px;white-space:pre-wrap;line-height:1.8">${esc(x.text)}</div>` : ''}
<p style="color:#8FA0C8;font-size:13px">${fmt(x.ts)} بتوقيت السعودية</p>
<p><a href="${admin}" style="display:inline-block;background:#F0C35A;color:#0A1430;padding:12px 22px;border-radius:10px;text-decoration:none;font-weight:bold">${isGb ? 'مراجعة ونشر' : 'فتح صفحة الإدارة'}</a></p>
<p style="color:#8FA0C8;font-size:12px">${isGb ? 'لن تظهر في المرصد إلا بعد ضغطك «نشر».' : 'البلاغات لا تُنشر، تصلك أنت فقط.'} احتفظ بهذا الرابط ولا تشاركه.</p></div>`;
    const raw = [
      `From: =?UTF-8?B?${b64('مرصد الفيزياء').replace(/\r\n/g, '')}?= <${env.NOTIFY_FROM}>`,
      `To: <${env.NOTIFY_TO}>`,
      `Subject: =?UTF-8?B?${b64(subj).replace(/\r\n/g, '')}?=`,
      `Message-ID: <${rnd(10)}@najmalhosiny.com>`,
      `Date: ${new Date().toUTCString()}`,
      'MIME-Version: 1.0',
      'Content-Type: text/html; charset=UTF-8',
      'Content-Transfer-Encoding: base64',
      '', b64(html), ''].join('\r\n');
    await env.MAIL.send(new EmailMessage(env.NOTIFY_FROM, env.NOTIFY_TO, raw));
  }

  act(k, id, a, reply) {
    if (k !== this.key()) return false;
    const sql = this.ctx.storage.sql;
    if (a === 'ok') sql.exec(`UPDATE e SET status='ok' WHERE id=?`, id);
    else if (a === 'hide') sql.exec(`UPDATE e SET status='new' WHERE id=?`, id);
    else if (a === 'done') sql.exec(`UPDATE e SET status='done' WHERE id=?`, id);
    else if (a === 'del') sql.exec(`DELETE FROM e WHERE id=?`, id);
    else if (a === 'reply') sql.exec(`UPDATE e SET reply=? WHERE id=?`, clean(reply, 600), id);
    else if (a === 'wip' || a === 'built' || a === 'prop') {
      const r = sql.exec(`SELECT meta FROM e WHERE id=? AND kind='idea'`, id).toArray()[0];
      if (r) { const m = parseMeta(r.meta); m.st = a === 'prop' ? '' : a; sql.exec(`UPDATE e SET meta=? WHERE id=?`, JSON.stringify(m), id); }
    }
    if (a === 'del') sql.exec(`DELETE FROM iv WHERE id=?`, id);
    return true;
  }

  admin(k) {
    if (k !== this.key()) return null;
    const all = this.ctx.storage.sql.exec(`SELECT * FROM e ORDER BY ts DESC LIMIT 900`).toArray();
    return {
      gbNew: all.filter((x) => x.kind === 'gb' && x.status === 'new'),
      gbOk: all.filter((x) => x.kind === 'gb' && x.status === 'ok'),
      rpNew: all.filter((x) => x.kind === 'rp' && x.status === 'new'),
      rpDone: all.filter((x) => x.kind === 'rp' && x.status === 'done').slice(0, 50),
      stNew: all.filter((x) => STAR_KINDS[x.kind] && x.status === 'new'),
      stOk: all.filter((x) => STAR_KINDS[x.kind] && x.status === 'ok'),
      idNew: all.filter((x) => x.kind === 'idea' && x.status === 'new'),
      idOk: this.ideas().items,
    };
  }
}

function ideaSec(k, L) {
  const f = (x, a, label, cls = '', conf = '') => `<form method="post"${conf ? ` onsubmit="return confirm('${conf}')"` : ''}><input type="hidden" name="k" value="${esc(k)}"><input type="hidden" name="id" value="${x.id}"><input type="hidden" name="a" value="${a}"><button class="${cls}">${label}</button></form>`;
  const rep = (x) => `<form method="post" class="rf"><input type="hidden" name="k" value="${esc(k)}"><input type="hidden" name="id" value="${x.id}"><input type="hidden" name="a" value="reply"><input name="reply" maxlength="600" placeholder="ردّك على الفكرة (اختياري)" value="${esc(x.reply)}"><button>حفظ الرد</button></form>`;
  return `<h2>صوّت لما يُبنى: الأفكار المعروضة <span>${L.length}</span></h2>` + (L.length ? L.map((x) => `<article class="c"><div class="m"><span class="k">${x.v} صوت</span><b>${esc(x.t)}</b>${x.st ? `<span class="r">${esc(IDEA_ST[x.st])}</span>` : ''}<span class="r">${esc(x.c)}</span></div>${x.d ? `<p>${esc(x.d)}</p>` : ''}<div class="b">${x.st !== 'wip' ? f(x, 'wip', 'قيد البناء') : ''}${x.st !== 'built' ? f(x, 'built', 'أُنجزت', 'ok') : ''}${x.st ? f(x, 'prop', 'أرجعها مقترحة') : ''}${f(x, 'hide', 'إخفاء')}${f(x, 'del', 'حذف', 'del', 'حذف الفكرة وأصواتها نهائيًا؟')}${rep(x)}</div></article>`).join('') : '<p class="e">لا أفكار.</p>');
}

function adminPage(k, d, msg) {
  const metaLine = (x) => { if (!STAR_KINDS[x.kind]) return ''; const m = parseMeta(x.meta); return `<p class="mt">${esc([m.city, m.school, m.grade, m.rank && m.rank + ' · ' + m.xp + ' نقطة', m.badges && m.badges.length && 'الشارات: ' + m.badges.join('، ')].filter(Boolean).join(' · '))}</p>`; };
  const card = (x, btns) => `<article class="c"><div class="m">${STAR_KINDS[x.kind] ? `<span class="k">${esc(STAR_KINDS[x.kind])}</span>` : ''}<b>${esc(x.name || (x.kind === 'gb' ? 'زائر' : 'بلا اسم'))}</b>${x.role ? `<span class="r">${esc(x.role)}</span>` : ''}<time>${fmt(x.ts)}</time>${x.page ? `<a class="pg" href="/${esc(x.page)}" target="_blank" rel="noopener">${esc(x.page)}</a>` : ''}</div><p>${esc(x.text)}</p>${x.reply ? `<p class="rep"><b>ردك:</b> ${esc(x.reply)}</p>` : ''}<div class="b">${btns(x)}</div></article>`.replace('<p>', metaLine(x) + '<p>');
  const f = (x, a, label, cls = '', conf = '') => `<form method="post"${conf ? ` onsubmit="return confirm('${conf}')"` : ''}><input type="hidden" name="k" value="${esc(k)}"><input type="hidden" name="id" value="${x.id}"><input type="hidden" name="a" value="${a}"><button class="${cls}">${label}</button></form>`;
  const rep = (x) => `<form method="post" class="rf"><input type="hidden" name="k" value="${esc(k)}"><input type="hidden" name="id" value="${x.id}"><input type="hidden" name="a" value="reply"><input name="reply" maxlength="600" placeholder="ردّ قصير يظهر تحت الرسالة (اختياري)" value="${esc(x.reply)}"><button>حفظ الرد</button></form>`;
  const sec = (t, arr, btns, empty) => `<h2>${t} <span>${arr.length}</span></h2>${arr.length ? arr.map((x) => card(x, btns)).join('') : `<p class="e">${empty}</p>`}`;
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><title>إدارة دفتر الزوار والنجوم والتصويت · مرصد الفيزياء</title>
<style>:root{color-scheme:dark}body{margin:0;background:#0A1430;color:#E8ECF6;font:16px/1.7 system-ui,'Segoe UI',Tahoma,sans-serif}main{max-width:860px;margin:0 auto;padding:20px 16px 60px}h1{color:#F0C35A;margin:0 0 4px;font-size:26px}h2{margin:28px 0 10px;font-size:20px;border-bottom:1px solid #22356A;padding-bottom:6px}h2 span{background:#F0C35A;color:#0A1430;border-radius:99px;padding:0 10px;font-size:14px}.c{background:#111E42;border:1px solid #22356A;border-radius:14px;padding:14px 16px;margin-bottom:12px}.m{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;font-size:14px}.r{color:#6FD6FF}time{color:#8FA0C8}.pg{color:#F0C35A}.c p{white-space:pre-wrap;margin:8px 0}.rep{color:#FFE7A3;font-size:14px}.k{background:#6FD6FF;color:#0A1430;border-radius:99px;padding:0 10px;font-size:13px;font-weight:700}.mt{color:#C9D3EE;font-size:14px}.b{display:flex;flex-wrap:wrap;gap:8px;align-items:center}form{margin:0}button{font:inherit;border:1px solid #2B3E70;background:#16264f;color:#E8ECF6;border-radius:10px;padding:8px 16px;min-height:42px;cursor:pointer}button.ok{background:#F0C35A;color:#0A1430;border-color:#F0C35A;font-weight:700}button.del{color:#FF9A9A}.rf{display:flex;gap:6px;flex:1 1 100%}.rf input{flex:1;background:#0F1B3C;border:1px solid #2B3E70;color:#E8ECF6;border-radius:10px;padding:8px 10px;font:inherit;font-size:14px}.e{color:#8FA0C8}.msg{background:#13224A;border:1px solid #F0C35A;border-radius:10px;padding:8px 12px}a{color:#6FD6FF}</style></head><body><main>
<h1>إدارة دفتر الزوار ونجوم المرصد</h1><p class="e">هذه الصفحة لك وحدك؛ لا تشارك رابطها. <a href="/guestbook.html" target="_blank">دفتر الزوار</a> · <a href="/stars.html" target="_blank">نجوم المرصد</a> · <a href="/ideas.html" target="_blank">صوّت لما يُبنى</a></p>${msg ? `<p class="msg">${esc(msg)}</p>` : ''}
${sec('رسائل تنتظر موافقتك', d.gbNew, (x) => f(x, 'ok', 'نشر', 'ok') + f(x, 'del', 'حذف', 'del', 'حذف الرسالة نهائيًا؟') + rep(x), 'لا رسائل جديدة.')}
${sec('نجوم المرصد: مشاركات تنتظر موافقتك', d.stNew, (x) => f(x, 'ok', 'نشر', 'ok') + f(x, 'del', 'حذف', 'del', 'حذف المشاركة نهائيًا؟') + rep(x), 'لا مشاركات جديدة.')}
${sec('اقتراحات للتصويت تنتظر موافقتك', d.idNew, (x) => f(x, 'ok', 'اعرضها للتصويت', 'ok') + f(x, 'del', 'حذف', 'del', 'حذف الاقتراح نهائيًا؟'), 'لا اقتراحات جديدة.')}
${ideaSec(k, d.idOk)}
${sec('ملاحظات على الصفحات (لا تُنشر)', d.rpNew, (x) => f(x, 'done', 'تمت المعالجة', 'ok') + f(x, 'del', 'حذف', 'del', 'حذف الملاحظة؟'), 'لا ملاحظات جديدة.')}
${sec('رسائل منشورة', d.gbOk, (x) => f(x, 'hide', 'إخفاء') + f(x, 'del', 'حذف', 'del', 'حذف الرسالة نهائيًا؟') + rep(x), 'لم تُنشر رسائل بعد.')}
${sec('نجوم المرصد: منشورة', d.stOk, (x) => f(x, 'hide', 'إخفاء') + f(x, 'del', 'حذف', 'del', 'حذف المشاركة نهائيًا؟') + rep(x), 'لم يُنشر شيء بعد.')}
${sec('ملاحظات عولجت (آخر 50)', d.rpDone, (x) => f(x, 'del', 'حذف', 'del', 'حذف الملاحظة؟'), 'لا شيء.')}
</main></body></html>`;
}

const MSG = { wip: 'عُلّمت قيد البناء.', built: 'عُلّمت مُنجزة.', prop: 'أُرجعت مقترحة.', ok: 'نُشر.', hide: 'أُخفي.', done: 'عُلّمت الملاحظة بأنها عولجت.', del: 'حُذف العنصر.', reply: 'حُفظ الرد.' };

export async function handleGuestbook(req, env, u) {
  const gb = env.GUESTBOOK.get(env.GUESTBOOK.idFromName('marsad'));
  const p = u.pathname;
  if (p === '/api/ideas') {
    if (req.method === 'GET') return json(await gb.ideas(), 200, { 'Cache-Control': 'no-store' });
    if (req.method === 'POST') {
      let b = {};
      try { b = await req.json(); } catch { return json({ ok: false, err: 'طلب غير صالح.' }, 400); }
      const ip = req.headers.get('CF-Connecting-IP') || 'x';
      const r = b.action === 'vote' ? await gb.vote(b, ip) : await gb.suggest(b, ip);
      return json(r, r.ok ? 200 : 400);
    }
  }
  if (p === '/api/stars') {
    if (req.method === 'GET') return json(await gb.stars(), 200, { 'Cache-Control': 'public, max-age=30' });
    if (req.method === 'POST') {
      let b = {};
      try { b = await req.json(); } catch { return json({ ok: false, err: 'طلب غير صالح.' }, 400); }
      const r = await gb.submitStar(b, req.headers.get('CF-Connecting-IP') || 'x');
      return json(r, r.ok ? 200 : 400);
    }
  }
  if (p === '/api/gb' && req.method === 'GET') return json(await gb.list(), 200, { 'Cache-Control': 'public, max-age=30' });
  if ((p === '/api/gb' || p === '/api/report') && req.method === 'POST') {
    let b = {};
    try { b = await req.json(); } catch { return json({ ok: false, err: 'طلب غير صالح.' }, 400); }
    const ip = req.headers.get('CF-Connecting-IP') || 'x';
    const r = await gb.submit(p === '/api/gb' ? 'gb' : 'rp', b, ip);
    return json(r, r.ok ? 200 : 400);
  }
  if (p === '/api/gb/admin') {
    const h = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY' };
    if (req.method === 'POST') {
      const f = await req.formData();
      const k = String(f.get('k') || ''), a = String(f.get('a') || '');
      const ok = await gb.act(k, Number(f.get('id')), a, f.get('reply'));
      if (!ok) return new Response('غير مصرح', { status: 403, headers: h });
      return Response.redirect(`${u.origin}/api/gb/admin?k=${encodeURIComponent(k)}&m=${a}`, 303);
    }
    const k = u.searchParams.get('k') || '';
    const d = await gb.admin(k);
    if (!d) return new Response('غير مصرح', { status: 403, headers: h });
    return new Response(adminPage(k, d, MSG[u.searchParams.get('m')] || ''), { headers: h });
  }
  return null;
}
