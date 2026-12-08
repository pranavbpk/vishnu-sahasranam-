// One row per phone (key = hash of the push endpoint). Shared with tools/push/send.js.
const { TableClient } = require('@azure/data-tables');
const crypto = require('crypto');
const TABLE = 'pushsubs';
let tc = null;
async function client() {
  if (tc) return tc;
  const c = process.env.PUSH_TABLE_CONN;
  if (!c) throw new Error('PUSH_TABLE_CONN not set');
  tc = TableClient.fromConnectionString(c, TABLE, /127\.0\.0\.1|UseDevelopmentStorage/.test(c) ? { allowInsecureConnection: true } : {});
  try { await tc.createTable(); } catch (e) { /* exists */ }
  return tc;
}
const key = (ep) => crypto.createHash('sha256').update(ep).digest('hex').slice(0, 40);
const clip = (o, n) => JSON.stringify(o || {}).slice(0, n);
async function save(b) {
  const t = await client();
  const rk = key(b.sub.endpoint);
  let old = {};
  try { old = await t.getEntity('u', rk); } catch (e) { }
  await t.upsertEntity({
    partitionKey: 'u', rowKey: rk,
    sub: JSON.stringify(b.sub), tz: String(b.tz || 'Australia/Melbourne').slice(0, 60),
    u: String(b.u || '/').slice(0, 200), env: String(b.env || '').slice(0, 10),
    prefs: clip(b.prefs, 2000), st: clip(b.st, 8000),
    sent: old.sent || '{}', upd: new Date().toISOString()
  }, 'Replace');
}
async function remove(ep) { const t = await client(); try { await t.deleteEntity('u', key(ep)); } catch (e) { } }
async function all() { const t = await client(); const out = []; for await (const e of t.listEntities()) out.push(e); return out; }
async function markSent(e, sent) { const t = await client(); await t.updateEntity({ partitionKey: 'u', rowKey: e.rowKey, sent: JSON.stringify(sent) }, 'Merge'); }
module.exports = { save, remove, all, markSent, key };
