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

export class Guestbook extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.env = env;
    this.rate = new Map();
    ctx.storage.sql.exec(`CREATE TABLE IF NOT EXISTS e(
      id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT, name TEXT, role TEXT, text TEXT, page TEXT,
      status TEXT, reply TEXT, ts INTEGER)`);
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
    const isGb = x.kind === 'gb';
    const subj = isGb ? `رسالة جديدة في دفتر زوار المرصد${x.name ? ' من ' + x.name : ''}` : 'ملاحظة جديدة على صفحة في المرصد';
    const html = `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;background:#0A1430;color:#E8ECF6;padding:24px;border-radius:14px;max-width:560px">
<h2 style="color:#F0C35A;margin:0 0 12px">${esc(subj)}</h2>
${isGb ? `<p style="margin:0 0 6px"><b>الاسم:</b> ${esc(x.name || 'زائر')} ${x.role ? '· ' + esc(x.role) : ''}</p>` : `<p style="margin:0 0 6px"><b>الصفحة:</b> <a style="color:#6FD6FF" href="${SITE}/${esc(x.page)}">${esc(x.page || 'غير محددة')}</a></p>${x.name ? `<p style="margin:0 0 6px"><b>المرسل:</b> ${esc(x.name)} ${x.role ? '· ' + esc(x.role) : ''}</p>` : ''}`}
<div style="background:#111E42;border:1px solid #22356A;border-radius:10px;padding:14px;white-space:pre-wrap;line-height:1.8">${esc(x.text)}</div>
<p style="color:#8FA0C8;font-size:13px">${fmt(x.ts)} بتوقيت السعودية</p>
<p><a href="${admin}" style="display:inline-block;background:#F0C35A;color:#0A1430;padding:12px 22px;border-radius:10px;text-decoration:none;font-weight:bold">${isGb ? 'مراجعة ونشر' : 'فتح صفحة الإدارة'}</a></p>
<p style="color:#8FA0C8;font-size:12px">${isGb ? 'لن تظهر الرسالة في المرصد إلا بعد ضغطك «نشر».' : 'البلاغات لا تُنشر، تصلك أنت فقط.'} احتفظ بهذا الرابط ولا تشاركه.</p></div>`;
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
    return true;
  }

  admin(k) {
    if (k !== this.key()) return null;
    const all = this.ctx.storage.sql.exec(`SELECT * FROM e ORDER BY ts DESC LIMIT 600`).toArray();
    return {
      gbNew: all.filter((x) => x.kind === 'gb' && x.status === 'new'),
      gbOk: all.filter((x) => x.kind === 'gb' && x.status === 'ok'),
      rpNew: all.filter((x) => x.kind === 'rp' && x.status === 'new'),
      rpDone: all.filter((x) => x.kind === 'rp' && x.status === 'done').slice(0, 50),
    };
  }
}

function adminPage(k, d, msg) {
  const card = (x, btns) => `<article class="c"><div class="m"><b>${esc(x.name || (x.kind === 'gb' ? 'زائر' : 'بلا اسم'))}</b>${x.role ? `<span class="r">${esc(x.role)}</span>` : ''}<time>${fmt(x.ts)}</time>${x.page ? `<a class="pg" href="/${esc(x.page)}" target="_blank" rel="noopener">${esc(x.page)}</a>` : ''}</div><p>${esc(x.text)}</p>${x.reply ? `<p class="rep"><b>ردك:</b> ${esc(x.reply)}</p>` : ''}<div class="b">${btns(x)}</div></article>`;
  const f = (x, a, label, cls = '', conf = '') => `<form method="post"${conf ? ` onsubmit="return confirm('${conf}')"` : ''}><input type="hidden" name="k" value="${esc(k)}"><input type="hidden" name="id" value="${x.id}"><input type="hidden" name="a" value="${a}"><button class="${cls}">${label}</button></form>`;
  const rep = (x) => `<form method="post" class="rf"><input type="hidden" name="k" value="${esc(k)}"><input type="hidden" name="id" value="${x.id}"><input type="hidden" name="a" value="reply"><input name="reply" maxlength="600" placeholder="ردّ قصير يظهر تحت الرسالة (اختياري)" value="${esc(x.reply)}"><button>حفظ الرد</button></form>`;
  const sec = (t, arr, btns, empty) => `<h2>${t} <span>${arr.length}</span></h2>${arr.length ? arr.map((x) => card(x, btns)).join('') : `<p class="e">${empty}</p>`}`;
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><title>إدارة دفتر الزوار · مرصد الفيزياء</title>
<style>:root{color-scheme:dark}body{margin:0;background:#0A1430;color:#E8ECF6;font:16px/1.7 system-ui,'Segoe UI',Tahoma,sans-serif}main{max-width:860px;margin:0 auto;padding:20px 16px 60px}h1{color:#F0C35A;margin:0 0 4px;font-size:26px}h2{margin:28px 0 10px;font-size:20px;border-bottom:1px solid #22356A;padding-bottom:6px}h2 span{background:#F0C35A;color:#0A1430;border-radius:99px;padding:0 10px;font-size:14px}.c{background:#111E42;border:1px solid #22356A;border-radius:14px;padding:14px 16px;margin-bottom:12px}.m{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;font-size:14px}.r{color:#6FD6FF}time{color:#8FA0C8}.pg{color:#F0C35A}.c p{white-space:pre-wrap;margin:8px 0}.rep{color:#FFE7A3;font-size:14px}.b{display:flex;flex-wrap:wrap;gap:8px;align-items:center}form{margin:0}button{font:inherit;border:1px solid #2B3E70;background:#16264f;color:#E8ECF6;border-radius:10px;padding:8px 16px;min-height:42px;cursor:pointer}button.ok{background:#F0C35A;color:#0A1430;border-color:#F0C35A;font-weight:700}button.del{color:#FF9A9A}.rf{display:flex;gap:6px;flex:1 1 100%}.rf input{flex:1;background:#0F1B3C;border:1px solid #2B3E70;color:#E8ECF6;border-radius:10px;padding:8px 10px;font:inherit;font-size:14px}.e{color:#8FA0C8}.msg{background:#13224A;border:1px solid #F0C35A;border-radius:10px;padding:8px 12px}a{color:#6FD6FF}</style></head><body><main>
<h1>إدارة دفتر الزوار</h1><p class="e">هذه الصفحة لك وحدك؛ لا تشارك رابطها. <a href="/guestbook.html" target="_blank">فتح دفتر الزوار</a></p>${msg ? `<p class="msg">${esc(msg)}</p>` : ''}
${sec('رسائل تنتظر موافقتك', d.gbNew, (x) => f(x, 'ok', 'نشر', 'ok') + f(x, 'del', 'حذف', 'del', 'حذف الرسالة نهائيًا؟') + rep(x), 'لا رسائل جديدة.')}
${sec('ملاحظات على الصفحات (لا تُنشر)', d.rpNew, (x) => f(x, 'done', 'تمت المعالجة', 'ok') + f(x, 'del', 'حذف', 'del', 'حذف الملاحظة؟'), 'لا ملاحظات جديدة.')}
${sec('رسائل منشورة', d.gbOk, (x) => f(x, 'hide', 'إخفاء') + f(x, 'del', 'حذف', 'del', 'حذف الرسالة نهائيًا؟') + rep(x), 'لم تُنشر رسائل بعد.')}
${sec('ملاحظات عولجت (آخر 50)', d.rpDone, (x) => f(x, 'del', 'حذف', 'del', 'حذف الملاحظة؟'), 'لا شيء.')}
</main></body></html>`;
}

const MSG = { ok: 'نُشرت الرسالة.', hide: 'أُخفيت الرسالة.', done: 'عُلّمت الملاحظة بأنها عولجت.', del: 'حُذف العنصر.', reply: 'حُفظ الرد.' };

export async function handleGuestbook(req, env, u) {
  const gb = env.GUESTBOOK.get(env.GUESTBOOK.idFromName('marsad'));
  const p = u.pathname;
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
