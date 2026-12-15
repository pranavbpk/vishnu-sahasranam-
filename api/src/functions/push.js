// Sahasranama Guru: phone reminders (Web Push). Plain HTTPS + JSON so it can move to AWS Lambda later.
// Settings (Static Web App > Environment variables): PUSH_TABLE_CONN, VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT, PUSH_RUN_KEY (b597 timer).
const { app } = require('@azure/functions');
const store = require('../store');
const webpush = require('web-push');
const crypto = require('crypto');
const { runAll } = require('../remind');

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
    // b597: the Azure timer (Logic App, every 15 min) calls this to send due reminders. Needs header x-run-key = PUSH_RUN_KEY.
    if (op === 'run') {
      const want = process.env.PUSH_RUN_KEY || '', got = String(req.headers.get('x-run-key') || '');
      if (!want || got.length !== want.length || !crypto.timingSafeEqual(Buffer.from(got), Buffer.from(want))) return bad('Not allowed', 401);
      if (!vapid()) return bad('Reminders are not set up on the server yet', 503);
      try {
        let J = {};
        try { const r = await fetch(new URL('/satsang.json', req.url).toString(), { cache: 'no-store' }); if (r.ok) J = await r.json(); } catch (e) { ctx.warn('satsang.json not read'); }
        const out = await runAll(store, webpush, J, { dry: req.query.get('dry') === '1' });
        ctx.log('push run', JSON.stringify({ phones: out.phones, sent: out.sent, removed: out.removed }));
        return ok({ ok: true, phones: out.phones, sent: out.sent, removed: out.removed, log: out.log.slice(0, 20) });
      } catch (e) { ctx.error(e); return bad(String(e.message || e).slice(0, 200), 500); }
    }
    const b = await body(req);
    if (!b || !validSub(b.sub)) return bad('No subscription');
    if (JSON.stringify(b).length > 20000) return bad('Too big', 413);
    try {
      if (op === 'save') { await store.save(b); return ok(); }
      if (op === 'off') { await store.remove(b.sub.endpoint); return ok(); }
      if (op === 'test') {
        if (!vapid()) return bad('Reminders are not set up on the server yet', 503);
        let m = { t: '🪷 Sloka Guru', b: 'Reminders are on. Hari Om 🙏', u: b.u || '/', tag: 'test' };
        // b593: test of the Today's name reminder (text made by the app, kept short)
        const n = b.kind === 'tdn' && b.st && Array.isArray(b.st.tdn) ? b.st.tdn[0] : null;
        if (n && typeof n.t === 'string' && typeof n.b === 'string') m = { t: n.t.slice(0, 80), b: n.b.slice(0, 160), u: b.u || '/', tag: 'tdn' };
        await webpush.sendNotification(b.sub, JSON.stringify(m), { TTL: 600 });
        return ok();
      }
    } catch (e) { ctx.error(e); return bad(String(e.message || e).slice(0, 200), 500); }
    return bad('Unknown');
  }
});
