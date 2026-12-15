// b597: progress backup on the app's own server (Azure Table Storage), for people signed in with the
// Static Web App's built-in Microsoft sign-in (/.auth/login/aad). Replaces the OneDrive copy that needed a new
// Microsoft sign-in every day. GET /api/progress = my saved copy; PUT /api/progress = save my copy (JSON, max 900 KB).
// Uses the same storage account as reminders (PUSH_TABLE_CONN), table "progress", one row per person.
const { app } = require('@azure/functions');
const { TableClient } = require('@azure/data-tables');
let tc = null;
async function client() {
  if (tc) return tc;
  const c = process.env.PUSH_TABLE_CONN;
  if (!c) throw new Error('Storage not set up');
  tc = TableClient.fromConnectionString(c, 'progress', /127\.0\.0\.1|UseDevelopmentStorage/.test(c) ? { allowInsecureConnection: true } : {});
  try { await tc.createTable(); } catch (e) { /* exists */ }
  return tc;
}
// who is signed in: the platform adds this header only after a real sign-in (clients can't fake it through the SWA front door)
function who(req) {
  const h = req.headers.get('x-ms-client-principal');
  if (!h) return null;
  try { const p = JSON.parse(Buffer.from(h, 'base64').toString('utf8')); return p && p.userId ? p : null; } catch (e) { return null; }
}
const CH = 30000, MAXC = 30; // a table text property holds 32K characters; 30 parts = 900 KB
const res = (s, b) => ({ status: s, jsonBody: b });

app.http('progress', {
  methods: ['GET', 'PUT', 'DELETE'],
  authLevel: 'anonymous',
  route: 'progress',
  handler: async (req, ctx) => {
    const p = who(req);
    if (!p) return res(401, { ok: false, error: 'signin' });
    const rk = String(p.userId).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 100);
    try {
      const t = await client();
      if (req.method === 'GET') {
        let e; try { e = await t.getEntity('u', rk); } catch (x) { return res(404, { ok: false, error: 'none' }); }
        let s = ''; for (let i = 0; i < (e.n || 0); i++) s += e['p' + i] || '';
        return { status: 200, headers: { 'content-type': 'application/json' }, body: s };
      }
      if (req.method === 'DELETE') { try { await t.deleteEntity('u', rk); } catch (x) { } return res(200, { ok: true }); }
      const s = await req.text();
      if (!s || s.length > CH * MAXC) return res(413, { ok: false, error: 'Too big' });
      let d; try { d = JSON.parse(s); } catch (x) { return res(400, { ok: false, error: 'Not JSON' }); }
      if (!d || d.app !== 'sahasranama-guru' || !d.S) return res(400, { ok: false, error: 'Not a Sloka Guru backup' });
      const ent = { partitionKey: 'u', rowKey: rk, who: String(p.userDetails || '').slice(0, 200), upd: new Date().toISOString(), n: Math.ceil(s.length / CH) };
      for (let i = 0; i < ent.n; i++) ent['p' + i] = s.slice(i * CH, (i + 1) * CH);
      await t.upsertEntity(ent, 'Replace');
      return res(200, { ok: true, at: ent.upd, size: s.length });
    } catch (e) { ctx.error(e); return res(500, { ok: false, error: String(e.message || e).slice(0, 200) }); }
  }
});
