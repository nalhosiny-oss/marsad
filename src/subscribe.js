/* مرصد الفيزياء: الاشتراك البريدي «جديد المرصد».
   - لا يُضاف بريد إلا بعد أن يؤكده صاحبه من رسالة تصله، وكل رسالة فيها رابط إلغاء يحذف البريد نهائيًا.
   - لا يُحفظ إلا البريد وتاريخ الاشتراك. لا اسم ولا عنوان IP (حد الإرسال المتكرر في الذاكرة المؤقتة فقط).
   - لا يُرسل أي عدد إلا بعد تجربته ثم اعتماده من صفحة الإدارة، بمفتاح إدارة دفتر الزوار نفسه.
   - الإرسال عبر Brevo (السر BREVO_KEY). سقف الخطة المجانية 300 رسالة يوميًا: نتوقف عند 290، ونحجز منها 30 لرسائل التأكيد أثناء إرسال عدد، والباقي يُستكمل في اليوم التالي تلقائيًا.
   - ما دام السر غير موجود يبقى الاشتراك مخفيًا في الموقع. */
import { DurableObject } from 'cloudflare:workers';
import { ISSUES } from './digest.js';

const SITE = 'https://marsad.najmalhosiny.com';
const DAY = 290, RESERVE = 30, BATCH = 40, PEND_MS = 3 * 864e5;
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[A-Za-z]{2,}$/;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const rnd = () => [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, '0')).join('');
const utcDay = () => new Date().toISOString().slice(0, 10);
const fmt = (ts) => new Date(ts + 3 * 36e5).toISOString().slice(0, 16).replace('T', ' ');
const issue = (id) => ISSUES.find((x) => x.id === id);

/* ---------- قوالب البريد ---------- */
const shell = (inner, foot) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#EEF1F8"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF1F8"><tr><td align="center" style="padding:20px 10px"><table role="presentation" dir="rtl" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:Tahoma,Arial,sans-serif;text-align:right">
<tr><td style="background:#0A1430;border-radius:16px 16px 0 0;border-bottom:3px solid #F0C35A;padding:20px 22px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td><img src="${SITE}/img/icon-192.png" width="52" height="52" alt="" style="display:block;border-radius:12px"></td><td style="padding-right:12px"><div style="color:#FFFFFF;font-size:21px;font-weight:bold">مرصد الفيزياء</div><div style="color:#F0C35A;font-size:13px;padding-top:3px">من السؤال إلى القياس · أ.د. نجم الحصيني</div></td></tr></table></td></tr>
<tr><td style="background:#FFFFFF;padding:24px 22px;color:#1B2545;font-size:16px;line-height:1.9">${inner}</td></tr>
<tr><td style="background:#F7F8FC;border-radius:0 0 16px 16px;padding:16px 22px;color:#5A668A;font-size:13px;line-height:1.8">${foot}</td></tr></table></td></tr></table></body></html>`;
const btn = (href, t) => `<a href="${esc(href)}" style="display:inline-block;background:#F0C35A;color:#0A1430;font-weight:bold;text-decoration:none;border-radius:10px;padding:11px 20px">${esc(t)}</a>`;

export const issueHtml = (x, unsub) => shell(
  `<h1 style="margin:0 0 8px;font-size:22px;line-height:1.5;color:#0A1430">${esc(x.title)}</h1><p style="margin:0 0 18px">${esc(x.intro)}</p>` +
  x.items.map((i) => `<div style="border:1px solid #DCE2F0;border-right:4px solid #F0C35A;border-radius:12px;padding:14px 16px;margin:0 0 14px"><div style="font-size:18px;font-weight:bold;color:#0A1430">${esc(i.t)}</div><div style="margin:4px 0 12px">${esc(i.d)}</div>${btn(`${SITE}/${i.u}`, i.b || 'افتح الصفحة')}</div>`).join('') +
  (x.end ? `<p style="margin:6px 0 0">${esc(x.end)}</p>` : ''),
  `تصلك هذه الرسالة لأنك اشتركت في «جديد المرصد». <a href="${unsub}" style="color:#1F4FA8">إلغاء الاشتراك</a>`);
const issueText = (x, unsub) => [x.title, x.intro, ...x.items.map((i) => `${i.t}\n${i.d}\n${SITE}/${i.u}`), x.end || '', `إلغاء الاشتراك: ${unsub}`].filter(Boolean).join('\n\n');
export const confirmHtml = (url) => shell(
  `<h1 style="margin:0 0 8px;font-size:22px;color:#0A1430">أكّد اشتراكك في «جديد المرصد»</h1><p style="margin:0 0 18px">بضغطة واحدة يصلك ملخص قصير كلما أُضيف جديد إلى المرصد، مرة في الأسبوع على الأكثر.</p>${btn(url, 'أكّد اشتراكي')}<p style="margin:18px 0 0;color:#5A668A;font-size:14px">الرابط صالح ثلاثة أيام.</p>`,
  'لم تطلب الاشتراك؟ تجاهل هذه الرسالة، ولن تصلك رسائل أخرى، ويُحذف بريدك تلقائيًا.');

export class Subscribers extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.rate = new Map();
    const s = ctx.storage.sql;
    s.exec(`CREATE TABLE IF NOT EXISTS s(email TEXT PRIMARY KEY, tok TEXT UNIQUE, st TEXT, ts INTEGER)`);
    s.exec(`CREATE TABLE IF NOT EXISTS q(issue TEXT, email TEXT, st INTEGER DEFAULT 0, PRIMARY KEY(issue,email))`);
    s.exec(`CREATE TABLE IF NOT EXISTS iss(id TEXT PRIMARY KEY, st TEXT, total INTEGER, sent INTEGER DEFAULT 0, ts INTEGER, err TEXT DEFAULT '', tested INTEGER DEFAULT 0)`);
    s.exec(`CREATE TABLE IF NOT EXISTS d(day TEXT, k TEXT, n INTEGER, PRIMARY KEY(day,k))`);
  }
  rows(q, ...a) { return this.ctx.storage.sql.exec(q, ...a).toArray(); }
  used(k) { return this.rows(`SELECT n FROM d WHERE day=? AND k=?`, utcDay(), k)[0]?.n || 0; }
  use(k, n) { this.rows(`INSERT INTO d VALUES(?,?,?) ON CONFLICT(day,k) DO UPDATE SET n=n+?`, utcDay(), k, n, n); this.rows(`DELETE FROM d WHERE day<?`, new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10)); }

  async brevo(body) {
    const r = await fetch((this.env.BREVO_API || 'https://api.brevo.com') + '/v3/smtp/email', {
      method: 'POST', headers: { 'api-key': this.env.BREVO_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ sender: { name: 'مرصد الفيزياء', email: this.env.NEWS_FROM }, ...body }),
    });
    if (r.ok) return null;
    return { status: r.status, msg: (await r.text()).slice(0, 300) };
  }

  async subscribe(b, ip) {
    if (!this.env.BREVO_KEY) return { ok: false, err: 'الاشتراك غير متاح الآن.' };
    if (b.hp) return { ok: true };
    if (!b.t || Date.now() - Number(b.t) < 2000) return { ok: false, err: 'تمهّل قليلًا ثم أرسل.' };
    const email = String(b.email || '').trim().toLowerCase().slice(0, 160);
    if (!EMAIL.test(email)) return { ok: false, err: 'تحقّق من كتابة البريد.' };
    if (!b.consent) return { ok: false, err: 'يلزم الإقرار قبل الاشتراك.' };
    const now = Date.now();
    for (const [k, v] of this.rate) if (now - v[0] > 6e5) this.rate.delete(k);
    const r = this.rate.get(ip) || [now, 0]; r[1]++; this.rate.set(ip, r);
    if (r[1] > 5) return { ok: false, err: 'محاولات كثيرة خلال وقت قصير، حاول بعد دقائق.' };
    this.rows(`DELETE FROM s WHERE st='new' AND ts<?`, now - PEND_MS);
    const old = this.rows(`SELECT st,ts FROM s WHERE email=?`, email)[0];
    /* الرد نفسه في كل الأحوال حتى لا يعرف أحد إن كان بريد غيره مشتركًا */
    if (old && (old.st === 'ok' || now - old.ts < 6e5)) return { ok: true };
    if (this.used('conf') + this.used('news') >= DAY) return { ok: false, err: 'عدد المشتركين اليوم كبير، حاول غدًا من فضلك.' };
    const tok = rnd();
    this.rows(`INSERT INTO s VALUES(?,?,'new',?) ON CONFLICT(email) DO UPDATE SET tok=excluded.tok, ts=excluded.ts`, email, tok, now);
    this.use('conf', 1);
    const url = `${SITE}/api/sub/confirm?t=${tok}`;
    let e; try { e = await this.brevo({ to: [{ email }], subject: 'أكّد اشتراكك في جديد المرصد', htmlContent: confirmHtml(url), textContent: `أكّد اشتراكك في «جديد المرصد»:\n${url}\n\nإن لم تطلب الاشتراك فتجاهل هذه الرسالة.` }); } catch (x) { e = { status: 0, msg: String(x) }; }
    if (e) { this.rows(`DELETE FROM s WHERE email=? AND tok=? AND st='new'`, email, tok); this.ctx.storage.kv.put('lastErr', `${fmt(now)} رسالة التأكيد: ${e.status} ${e.msg}`); return { ok: false, err: 'تعذّر إرسال رسالة التأكيد، حاول لاحقًا.' }; }
    return { ok: true };
  }

  confirm(tok) { return this.rows(`UPDATE s SET st='ok' WHERE tok=? AND (st='ok' OR ts>?) RETURNING 1 x`, tok, Date.now() - PEND_MS).length > 0; }
  unsub(tok) {
    const r = this.rows(`DELETE FROM s WHERE tok=? RETURNING email`, tok)[0];
    if (r) this.rows(`DELETE FROM q WHERE email=?`, r.email);
  }

  async act(a, id) {
    if (a === 'rm') { this.rows(`DELETE FROM q WHERE email=?`, id); this.rows(`DELETE FROM s WHERE email=?`, id); return 'حُذف المشترك.'; }
    const x = issue(id);
    if (!x) return 'العدد غير موجود.';
    if (!this.env.BREVO_KEY) return 'أضف السر BREVO_KEY في Cloudflare أولًا.';
    const cur = this.rows(`SELECT * FROM iss WHERE id=?`, id)[0];
    if (a === 'test') {
      const u = `${SITE}/`;
      let e; try { e = await this.brevo({ to: [{ email: this.env.NOTIFY_TO }], subject: '[تجربة] ' + x.subject, htmlContent: issueHtml(x, u), textContent: issueText(x, u) }); } catch (er) { e = { status: 0, msg: String(er) }; }
      if (e) return `لم تُرسل التجربة: ${e.status} ${e.msg}`;
      this.use('conf', 1);
      this.rows(`INSERT INTO iss(id,st,total,ts,tested) VALUES(?,'draft',0,?,1) ON CONFLICT(id) DO UPDATE SET tested=1`, id, Date.now());
      return 'أُرسلت التجربة إلى بريدك.';
    }
    if (a === 'send') {
      if (!cur?.tested) return 'أرسل تجربة إلى بريدك أولًا.';
      if (cur.st !== 'draft') return 'هذا العدد أُرسل من قبل.';
      this.rows(`INSERT OR IGNORE INTO q(issue,email) SELECT ?,email FROM s WHERE st='ok'`, id);
      const n = this.rows(`SELECT COUNT(*) n FROM q WHERE issue=?`, id)[0].n;
      if (!n) return 'لا مشتركين بعد.';
      this.rows(`UPDATE iss SET st='sending', total=?, ts=?, err='' WHERE id=?`, n, Date.now(), id);
      await this.ctx.storage.setAlarm(Date.now() + 500);
      return `بدأ الإرسال إلى ${n} مشترك.`;
    }
    if (a === 'resume' && cur?.st === 'paused') {
      this.rows(`UPDATE iss SET st='sending', err='' WHERE id=?`, id);
      await this.ctx.storage.setAlarm(Date.now() + 500);
      return 'استُؤنف الإرسال.';
    }
    return '';
  }

  /* الإرسال على دفعات. st=1 تعني أن الدفعة سُلّمت للإرسال؛ لا تُعاد إلا إذا رفضها Brevo صراحة، فلا تصل الرسالة مرتين لأحد */
  async alarm() {
    const cur = this.rows(`SELECT * FROM iss WHERE st='sending' ORDER BY ts LIMIT 1`)[0];
    if (!cur) return;
    const x = issue(cur.id);
    const stop = (m) => this.rows(`UPDATE iss SET st='paused', err=? WHERE id=?`, m, cur.id);
    if (!x) return stop('نص العدد غير موجود في digest.js');
    const left = DAY - RESERVE - this.used('news') - this.used('conf');
    if (left <= 0) { const t = new Date(); t.setUTCHours(24, 10, 0, 0); return this.ctx.storage.setAlarm(t.getTime()); }
    const L = this.rows(`SELECT q.email, s.tok FROM q JOIN s ON s.email=q.email AND s.st='ok' WHERE q.issue=? AND q.st=0 LIMIT ?`, cur.id, Math.min(BATCH, left));
    if (!L.length) {
      this.rows(`DELETE FROM q WHERE issue=?`, cur.id);
      this.rows(`UPDATE iss SET st='done' WHERE id=?`, cur.id);
      if (this.rows(`SELECT 1 x FROM iss WHERE st='sending' LIMIT 1`).length) await this.ctx.storage.setAlarm(Date.now() + 1000);
      return;
    }
    for (const r of L) this.rows(`UPDATE q SET st=1 WHERE issue=? AND email=?`, cur.id, r.email);
    const U = (t) => `${SITE}/api/sub/unsubscribe?t=${t}`;
    let e; try {
      e = await this.brevo({ subject: x.subject, htmlContent: issueHtml(x, SITE), textContent: issueText(x, SITE),
        messageVersions: L.map((r) => ({ to: [{ email: r.email }], htmlContent: issueHtml(x, U(r.tok)), textContent: issueText(x, U(r.tok)) })) });
    } catch (er) { return stop('انقطع الاتصال أثناء دفعة، ولن تُعاد هذه الدفعة حتى لا تتكرر: ' + String(er).slice(0, 150)); }
    if (e) {
      for (const r of L) this.rows(`UPDATE q SET st=0 WHERE issue=? AND email=?`, cur.id, r.email);
      return stop(`${e.status} ${e.msg}`);
    }
    this.use('news', L.length);
    this.rows(`UPDATE iss SET sent=sent+? WHERE id=?`, L.length, cur.id);
    await this.ctx.storage.setAlarm(Date.now() + 1500);
  }

  overview() {
    const I = Object.fromEntries(this.rows(`SELECT * FROM iss`).map((r) => [r.id, r]));
    return { on: !!this.env.BREVO_KEY, ok: this.rows(`SELECT email,ts FROM s WHERE st='ok' ORDER BY ts DESC`), pend: this.rows(`SELECT COUNT(*) n FROM s WHERE st='new'`)[0].n, iss: I, lastErr: this.ctx.storage.kv.get('lastErr') || '', news: this.used('news') };
  }
}

/* ---------- الصفحات ---------- */
const H = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY' };
const CSS = `:root{color-scheme:dark}body{margin:0;background:#0A1430;color:#E8ECF6;font:16px/1.8 'IBM Plex Sans Arabic',system-ui,'Segoe UI',Tahoma,sans-serif}a{color:#6FD6FF}button,.bt{font:inherit;border:1px solid #2B3E70;background:#16264f;color:#E8ECF6;border-radius:10px;padding:8px 18px;min-height:46px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}.ok{background:#F0C35A;color:#0A1430;border-color:#F0C35A;font-weight:700}`;
const msgPage = (t, p, act = '') => new Response(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${t} · مرصد الفيزياء</title><style>${CSS}body{min-height:100vh;display:grid;place-items:center}main{max-width:460px;padding:28px 24px;margin:16px;text-align:center;background:#111E42;border:1px solid #2B3E70;border-top:3px solid #F0C35A;border-radius:18px}h1{color:#F0C35A;font-size:25px;margin:8px 0}p{color:#B5C2E2;margin:0 0 18px}img{border-radius:16px}</style></head><body><main><img src="/img/icon-192.png" width="76" height="76" alt=""><h1>${t}</h1><p>${p}</p>${act}</main></body></html>`, { headers: H });
const home = '<a class="bt ok" href="/">إلى المرصد</a>';

function adminPage(k, d, msg) {
  const f = (a, id, label, cls = '', conf = '') => `<form method="post"${conf ? ` onsubmit="return confirm('${conf}')"` : ''}><input type="hidden" name="k" value="${esc(k)}"><input type="hidden" name="a" value="${a}"><input type="hidden" name="id" value="${esc(id)}"><button class="${cls}">${label}</button></form>`;
  const ST = { draft: 'لم يُرسل', sending: 'قيد الإرسال', paused: 'متوقف', done: 'أُرسل' };
  const L = ISSUES.map((x) => { const s = d.iss[x.id] || { st: 'draft' };
    return `<article><div class="m"><b>${esc(x.subject)}</b><span>${ST[s.st]}${s.st !== 'draft' ? ` · ${s.sent} من ${s.total}` : ''}</span></div>${s.err ? `<p class="er">${esc(s.err)}</p>` : ''}<details${s.st === 'draft' ? ' open' : ''}><summary>معاينة الرسالة</summary><iframe title="معاينة" sandbox srcdoc="${esc(issueHtml(x, '#'))}"></iframe></details><div class="b">${s.st === 'draft' ? f('test', x.id, 'أرسل تجربة إلى بريدي') + (s.tested ? f('send', x.id, `اعتمد وأرسل إلى ${d.ok.length} مشترك`, 'ok', `إرسال هذا العدد إلى ${d.ok.length} مشترك الآن؟ لا يمكن التراجع بعد الإرسال.`) : '<small>يظهر زر «اعتمد وأرسل» بعد التجربة.</small>') : ''}${s.st === 'paused' ? f('resume', x.id, 'استأنف الإرسال', 'ok') : ''}</div></article>`; }).join('');
  return new Response(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>إدارة الاشتراك البريدي · مرصد الفيزياء</title><style>${CSS}main{max-width:760px;margin:0 auto;padding:20px 16px 60px}h1{color:#F0C35A;font-size:26px;margin:0}h2{font-size:20px;margin:26px 0 10px}.n{display:flex;gap:12px;flex-wrap:wrap;margin:14px 0}.n div{flex:1 1 130px;background:#111E42;border:1px solid #22356A;border-radius:14px;padding:10px 14px}.n b{display:block;font-size:26px;color:#F0C35A;line-height:1.3}article{background:#111E42;border:1px solid #22356A;border-radius:14px;padding:14px;margin:0 0 14px}.m{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px}.m span,small,.e{color:#8FA0C8}iframe{width:100%;height:560px;border:0;border-radius:12px;background:#EEF1F8;margin-top:8px}.b{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}form{margin:0}summary{cursor:pointer;min-height:40px;color:#6FD6FF}.er{color:#FF9A9A;overflow-wrap:anywhere}.msg{border:1px solid #F0C35A;border-radius:10px;padding:8px 12px}li{display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid #22356A;padding:6px 0}ul{list-style:none;padding:0}</style></head><body><main><h1>إدارة «جديد المرصد»</h1><p class="e">هذه الصفحة لك وحدك؛ لا تشارك رابطها. <a href="/api/gb/admin?k=${esc(k)}">دفتر الزوار والنجوم</a></p>${msg ? `<p class="msg">${esc(msg)}</p>` : ''}${d.on ? '' : '<p class="msg">الاشتراك مخفي في الموقع حتى يُضاف السر BREVO_KEY في Cloudflare.</p>'}<div class="n"><div><b>${d.ok.length}</b>مشترك مؤكَّد</div><div><b>${d.pend}</b>ينتظر التأكيد</div><div><b>${d.news}</b>رسالة أُرسلت اليوم</div></div>${d.lastErr ? `<p class="er">آخر خطأ: ${esc(d.lastErr)}</p>` : ''}<h2>الأعداد</h2>${L || '<p class="e">لا أعداد بعد.</p>'}<details><summary>قائمة المشتركين</summary><ul>${d.ok.map((r) => `<li><span dir="ltr">${esc(r.email)}</span>${f('rm', r.email, 'حذف', '', 'حذف هذا المشترك نهائيًا؟')}</li>`).join('') || '<li>لا أحد بعد.</li>'}</ul></details></main></body></html>`, { headers: H });
}

export async function handleSubscribe(req, env, u) {
  const db = env.SUBS.get(env.SUBS.idFromName('marsad')), p = u.pathname, post = req.method === 'POST';
  if (!post && req.method !== 'GET') return null;
  if (p === '/api/sub') {
    if (!post) return json({ on: !!env.BREVO_KEY });
    const raw = await req.text(); let b = null;
    if (raw.length < 1000) try { b = JSON.parse(raw); } catch (e) { /* غير صالح */ }
    if (!b || typeof b !== 'object') return json({ ok: false, err: 'طلب غير صالح.' }, 400);
    const r = await db.subscribe(b, req.headers.get('CF-Connecting-IP') || 'x');
    return json(r, r.ok ? 200 : 400);
  }
  /* الفتح وحده لا يغيّر شيئًا، لأن بعض برامج البريد تفتح الروابط آليًا لفحصها؛ التغيير بضغطة الزر */
  const t = (u.searchParams.get('t') || '').replace(/[^0-9a-f]/g, '').slice(0, 48);
  const go = (label) => `<form method="post"><button class="ok">${label}</button></form>`;
  if (p === '/api/sub/confirm') {
    if (!post) return msgPage('خطوة أخيرة', 'اضغط الزر ليصلك جديد المرصد على بريدك.', go('أكّد اشتراكي'));
    return (await db.confirm(t)) ? msgPage('تم اشتراكك!', 'سيصلك ملخص قصير كلما أُضيف جديد، مرة في الأسبوع على الأكثر. ويمكنك الإلغاء من أي رسالة.', home) : msgPage('انتهت صلاحية الرابط', 'اشترك مرة أخرى من الصفحة الرئيسية لتصلك رسالة تأكيد جديدة.', home);
  }
  if (p === '/api/sub/unsubscribe') {
    if (!post) return msgPage('إلغاء الاشتراك', 'لن تصلك رسائل «جديد المرصد» بعد الآن، ويُحذف بريدك نهائيًا.', go('ألغِ اشتراكي'));
    await db.unsub(t);
    return msgPage('أُلغي اشتراكك', 'حُذف بريدك من القائمة. المرصد مفتوح لك دائمًا.', home);
  }
  if (p === '/api/sub/admin') {
    const key = await env.GUESTBOOK.get(env.GUESTBOOK.idFromName('marsad')).key();
    const f = post ? await req.formData() : null, k = String((f ? f.get('k') : u.searchParams.get('k')) || '');
    if (k !== key) return new Response('غير مصرح', { status: 403, headers: H });
    const msg = f ? await db.act(String(f.get('a') || ''), String(f.get('id') || '')) : '';
    return adminPage(k, await db.overview(), msg);
  }
  return null;
}
