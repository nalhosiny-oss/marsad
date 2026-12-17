/* مرصد الفيزياء: عداد الزيارات وعدّادات الاستخدام المجهولة (/api/usage).
   يحفظ عددين فقط: إجمالي الزيارات منذ الإطلاق، وزيارات كل يوم بتوقيت السعودية.
   لا يُحفظ أي شيء عن الزائر (لا عنوان IP ولا متصفح ولا ملفات تعريف). */
import { DurableObject } from 'cloudflare:workers';
import { handleGuestbook } from './guestbook.js';
export { Guestbook } from './guestbook.js';
import { handleSubscribe } from './subscribe.js';
export { Subscribers } from './subscribe.js';

const LAUNCH = '2026-12-04';
const day = () => new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);
const month = () => day().slice(0, 7);
/* عدّادات الاستخدام المجهولة: كل مفتاح عدد إجمالي فقط (وعدد للشهر الحالي)، ولا يُحفظ شيء عن الجهاز أو المستخدم */
const USAGE = ['learner', 'active', 'lessons', 'pred', 'chal', 'nb', 'inq', 'stations', 'weekly', 'daily', 'tahsili', 'phone', 'vl', 'codes', 'share', 'shared', 'votes', 'spot', 'escape'];
const ONCE = { learner: 1, active: 1 };
const json = (o) => new Response(JSON.stringify(o), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

export class Counter extends DurableObject {
  async read() {
    const d = day();
    const total = (await this.ctx.storage.get('total')) || 0;
    const today = (await this.ctx.storage.get('d:' + d)) || 0;
    return { total, today, since: LAUNCH };
  }
  async hit() {
    const d = day();
    const total = ((await this.ctx.storage.get('total')) || 0) + 1;
    const today = ((await this.ctx.storage.get('d:' + d)) || 0) + 1;
    await this.ctx.storage.put({ total, ['d:' + d]: today });
    return { total, today, since: LAUNCH };
  }
  async usage(d) {
    const m = month(), keys = [];
    USAGE.forEach((k) => { keys.push('u:' + k, 'm:' + m + ':' + k); });
    const cur = await this.ctx.storage.get(keys), put = {};
    for (const k of USAGE) {
      let v = Math.floor(Number(d && d[k]) || 0);
      v = Math.max(0, Math.min(ONCE[k] ? 1 : 50, v));
      if (!v) continue;
      put['u:' + k] = (cur.get('u:' + k) || 0) + v;
      put['m:' + m + ':' + k] = (cur.get('m:' + m + ':' + k) || 0) + v;
    }
    if (Object.keys(put).length) {
      if (!(await this.ctx.storage.get('usince'))) put.usince = day();
      await this.ctx.storage.put(put);
    }
    return { ok: true };
  }
  async readUsage() {
    const m = month(), keys = [];
    USAGE.forEach((k) => { keys.push('u:' + k, 'm:' + m + ':' + k); });
    const cur = await this.ctx.storage.get(keys), total = {}, thisMonth = {};
    USAGE.forEach((k) => { total[k] = cur.get('u:' + k) || 0; thisMonth[k] = cur.get('m:' + m + ':' + k) || 0; });
    return { total, month: thisMonth, monthKey: m, since: (await this.ctx.storage.get('usince')) || null };
  }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === '/api/visits') {
      const c = env.COUNTER.get(env.COUNTER.idFromName('marsad'));
      if (req.method === 'POST') return json(await c.hit());
      if (req.method === 'GET') return json(await c.read());
      return new Response(null, { status: 405 });
    }
    if (u.pathname === '/api/usage') {
      const c = env.COUNTER.get(env.COUNTER.idFromName('marsad'));
      if (req.method === 'GET') return json(await c.readUsage());
      if (req.method === 'POST') {
        const t = await req.text();
        if (t.length > 600) return new Response(null, { status: 413 });
        let d = null; try { d = JSON.parse(t); } catch (e) {}
        if (!d || typeof d !== 'object') return new Response(null, { status: 400 });
        return json(await c.usage(d));
      }
      return new Response(null, { status: 405 });
    }
    if (u.pathname === '/api/gb' || u.pathname === '/api/report' || u.pathname === '/api/gb/admin' || u.pathname === '/api/stars' || u.pathname === '/api/ideas') {
      const r = await handleGuestbook(req, env, u);
      if (r) return r;
      return new Response(null, { status: 405 });
    }
    if (u.pathname === '/api/sub' || u.pathname.startsWith('/api/sub/')) {
      const r = await handleSubscribe(req, env, u);
      return r || new Response(null, { status: 404 });
    }
    return env.ASSETS.fetch(req);
  }
};
