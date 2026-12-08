// Sahasranama Guru: phone reminders (Web Push). Plain HTTPS + JSON so it can move to AWS Lambda later.
// Settings (Static Web App > Environment variables): PUSH_TABLE_CONN, VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT.
const { app } = require('@azure/functions');
const store = require('../store');
const webpush = require('web-push');

function vapid() {
  const pub = process.env.VAPID_PUBLIC, pri = process.env.VAPID_PRIVATE;
  if (!pub || !pri) return null;
  webpush.setVapidDetails(process.env.VAPID_SUBJECT || 'mailto:pranavazurelab@gmail.com', pub, pri);
  return pub;
}
const ok = (b) => ({ status: 200, jsonBody: b || { ok: true } });
const bad = (m, s) => ({ status: s || 400, jsonBody: { ok: false, error: m } });
async function body(req) { try { return await req.json(); } catch (e) { return null; } }
function validSub(s) { return s && typeof s.endpoint === 'string' && /^https:\/\//.test(s.endpoint) && s.keys && s.keys.p256dh && s.keys.auth; }

app.http('push', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  route: 'push/{op}',
  handler: async (req, ctx) => {
    const op = req.params.op;
    if (op === 'key') { const k = vapid(); return k ? ok({ key: k }) : bad('Reminders are not set up on the server yet', 503); }
    if (req.method !== 'POST') return bad('POST only', 405);
    const b = await body(req);
    if (!b || !validSub(b.sub)) return bad('No subscription');
    if (JSON.stringify(b).length > 20000) return bad('Too big', 413);
    try {
      if (op === 'save') { await store.save(b); return ok(); }
      if (op === 'off') { await store.remove(b.sub.endpoint); return ok(); }
      if (op === 'test') {
        if (!vapid()) return bad('Reminders are not set up on the server yet', 503);
        await webpush.sendNotification(b.sub, JSON.stringify({ t: '🪷 Sloka Guru', b: 'Reminders are on. Hari Om 🙏', u: b.u || '/', tag: 'test' }), { TTL: 600 });
        return ok();
      }
    } catch (e) { ctx.error(e); return bad(String(e.message || e).slice(0, 200), 500); }
    return bad('Unknown');
  }
});
