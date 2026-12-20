const { decide, satsangs } = require('./send');
const assert = require('assert');
const J = require('../../satsang.json');
const mk = (prefs, st, sent) => ({ rowKey: 'x', tz: 'Australia/Melbourne', u: '/index-dev.html', prefs: JSON.stringify(prefs), st: JSON.stringify(st), sent: JSON.stringify(sent || {}) });
const P = { on: 1, t: '07:00', ev: '19:30' };
// 9 Dec 2026 07:10 Melbourne = 8 Dec 20:10 UTC
let now = new Date('2026-12-08T20:10:00Z');
let r = decide(mk(P, { last: '2026-12-8', stk: 5, due: ['2026-12-9', '2026-12-10'], nv: 77, min: 12 }), now, []);
assert.equal(r.msgs.length, 1); assert.equal(r.msgs[0].k, 'day'); console.log(r.msgs[0].t, '|', r.msgs[0].b);
// already sent today -> nothing
r = decide(mk(P, { last: '2026-12-8', stk: 5 }, r.sent), now, []); assert.equal(r.msgs.length, 0);
// done today -> nothing
r = decide(mk(P, { last: '2026-12-9', stk: 6 }), now, []); assert.equal(r.msgs.length, 0);
// evening 19:40 Melbourne = 08:40 UTC 9 Dec, streak alive
now = new Date('2026-12-09T08:40:00Z');
r = decide(mk(P, { last: '2026-12-8', stk: 5, sw: { g: 60, day: '2026-12-9', m: 20 } }), now, []);
console.log(r.msgs.map((m) => m.t + ' | ' + m.b)); assert.ok(r.msgs.some((m) => m.k === 'stk'));
// 20:10 -> swadhyayam window
now = new Date('2026-12-09T09:10:00Z');
r = decide(mk(P, { last: '2026-12-9', stk: 6, sw: { g: 60, day: '2026-12-9', m: 20 } }), now, []);
console.log(r.msgs.map((m) => m.t + ' | ' + m.b)); assert.ok(r.msgs.some((m) => m.k === 'sw'));
// off
r = decide(mk({ on: 0 }, {}), now, []); assert.equal(r.msgs.length, 0);
// parayanam Fri 11 Dec 19:30 +11 -> day before at Thu 10 Dec 19:30 +11 (08:30 UTC)
now = new Date('2026-12-10T08:35:00Z'); let S = satsangs(J, now); console.log('sat', S.map((s) => s.id));
r = decide(mk({ on: 1, t: '07:00', ev: '21:00' }, { last: '2026-12-10' }), now, S); console.log(r.msgs.map((m) => m.t + ' | ' + m.b)); assert.ok(r.msgs.some((m) => /:d$/.test(m.k)));
now = new Date('2026-12-11T07:45:00Z'); S = satsangs(J, now);
r = decide(mk({ on: 1, t: '07:00', ev: '21:00' }, { last: '2026-12-11' }), now, S); console.log(r.msgs.map((m) => m.t + ' | ' + m.b)); assert.ok(r.msgs.some((m) => /:h$/.test(m.k)));
// special days (b626): once in the morning of the day, also when practice is already done; off with fes 0
const fes = [{ d: '2026-12-20', t: '🪔 Vaikuṇṭha Ekādaśī · Gītā Jayantī', b: 'Good today: chant the Sahasranāmam' }];
now = new Date('2026-12-19T20:10:00Z');
r = decide(mk(P, { last: '2026-12-20', fes }), now, []); assert.deepEqual(r.msgs.map((m) => m.k), ['fes']); console.log(r.msgs[0].t, '|', r.msgs[0].b);
assert.equal(decide(mk(P, { last: '2026-12-20', fes }, r.sent), now, []).msgs.length, 0);
assert.equal(decide(mk({ ...P, fes: 0 }, { last: '2026-12-20', fes }), now, []).msgs.length, 0);
assert.equal(decide(mk(P, { last: '2026-12-21', fes }), new Date('2026-12-20T20:10:00Z'), []).msgs.length, 0);
console.log('ALL OK');
