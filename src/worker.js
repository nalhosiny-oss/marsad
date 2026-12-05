/* مرصد الفيزياء: عداد الزيارات.
   يحفظ عددين فقط: إجمالي الزيارات منذ الإطلاق، وزيارات كل يوم بتوقيت السعودية.
   لا يُحفظ أي شيء عن الزائر (لا عنوان IP ولا متصفح ولا ملفات تعريف). */
import { DurableObject } from 'cloudflare:workers';
import { handleGuestbook } from './guestbook.js';
export { Guestbook } from './guestbook.js';

const LAUNCH = '2026-12-04';
const day = () => new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);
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
    if (u.pathname === '/api/gb' || u.pathname === '/api/report' || u.pathname === '/api/gb/admin') {
      const r = await handleGuestbook(req, env, u);
      if (r) return r;
      return new Response(null, { status: 405 });
    }
    return env.ASSETS.fetch(req);
  }
};
