// Sahasranama Guru: what reminder to send to which phone, and sending them. Shared by
// api/src/functions/push.js (op "run", called every 15 min by the Azure timer, build 597) and tools/push/send.js (GitHub backup / dry runs).
// ---- time helpers ----
function local(now, tz) {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const g = (t) => p.find((x) => x.type === t).value;
  return { d: g('year') + '-' + g('month') + '-' + g('day'), m: +g('hour') * 60 + +g('minute') };
}
const hm = (s, def) => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : def; };
const pad = (s) => { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s || ''); return m ? m[1] + '-' + m[2].padStart(2, '0') + '-' + m[3].padStart(2, '0') : ''; };
const days = (a, b) => Math.round((Date.parse(pad(b) + 'T12:00:00Z') - Date.parse(pad(a) + 'T12:00:00Z')) / 864e5);
const dayNo = (d) => Math.floor(Date.parse(d + 'T12:00:00Z') / 864e5);
const prevDay = (d) => { const t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() - 1); return t.toISOString().slice(0, 10); };

// ---- satsang / parayanam occurrences (next 2 days) ----
function satsangs(J, now) {
  const out = [], lim = now.getTime() + 2 * 864e5;
  (J.events || []).forEach((e) => { const t = Date.parse(e.start); if (t > now - 36e5 && t < lim) out.push({ id: e.id, t, title: e.title || 'Parayanam', where: e.where || '' }); });
  (J.weekly || []).forEach((w) => {
    const s0 = Date.parse(w.start); if (!s0) return;
    if (w.rep === 'm') {
      const st = new Date(s0);
      for (let k = 0; k < 14; k++) {
        const d = new Date(st); d.setUTCDate(1); d.setUTCMonth(st.getUTCMonth() + k);
        const wd = st.getUTCDay(); while (d.getUTCDay() !== wd) d.setUTCDate(d.getUTCDate() + 1);
        d.setUTCDate(d.getUTCDate() + 7 * ((w.nth || Math.ceil(st.getUTCDate() / 7)) - 1));
        d.setUTCHours(st.getUTCHours(), st.getUTCMinutes());
        const t = d.getTime(); if (t >= s0 && t > now - 36e5 && t < lim) out.push({ id: w.id + ':' + d.toISOString().slice(0, 10), t, title: w.title, where: w.where || '' });
      }
    } else {
      const step = 7 * 864e5; let t = s0;
      if (t < now - 36e5) t += Math.ceil((now - 36e5 - t) / step) * step;
      if (t < lim) out.push({ id: w.id + ':' + new Date(t).toISOString().slice(0, 10), t, title: w.title, where: w.where || '' });
    }
  });
  return out;
}

// ---- what to send one phone now (pure, tested in tools/push/test.js) ----
function decide(e, now, SAT) {
  let P = {}, st = {}, sent = {};
  try { P = JSON.parse(e.prefs || '{}'); } catch (x) { }
  try { st = JSON.parse(e.st || '{}'); } catch (x) { }
  try { sent = JSON.parse(e.sent || '{}'); } catch (x) { }
  if (!P.on) return { msgs: [], sent };
  const L = local(now, e.tz || 'Australia/Melbourne'), d = L.d, M = L.m, W = 180;
  const t = hm(P.t, 420), ev = hm(P.ev, 1170), inW = (a) => M >= a && M < a + W;
  const last = pad(st.last), doneToday = last === d, msgs = [];
  const due = (st.due || []).map(pad).filter((x) => x && x <= d).length;
  const u = e.u || '/';
  const add = (k, title, body, url) => { msgs.push({ k, t: title, b: body, u: url || u, tag: k.split(':')[0] }); sent[k] = d; };
  // 1 morning: today's practice (with revisions). Build 627: kind words that change each day, and fewer
  //   messages the longer someone is away: every day (away 0–2 days), every 2nd day (3–13), once a week (14–59),
  //   once a month (60+). Never stops completely, never scolds. sent.nd = day of the last nudge (kept longer).
  const away = last ? days(last, d) : 99, gap = away <= 2 ? 1 : away < 14 ? 2 : away < 60 ? 7 : 30;
  if (!doneToday && inW(t) && sent.day !== d && (!sent.nd || days(sent.nd, d) >= gap) && (P.day !== 0 || (P.rev !== 0 && due))) {
    const bits = [], k = dayNo(d), nm = Array.isArray(st.tdn) ? st.tdn.find((x) => x && pad(x.d) === d) : null;
    if (P.rev !== 0 && due) bits.push(due + ' verse' + (due > 1 ? 's' : '') + ' to revise');
    if (P.day !== 0 && st.nv) bits.push('new verse ' + st.nv);
    const plan = (bits.length ? bits.join(' · ') + ' · ' : '') + 'about ' + (st.min || 10) + ' min';
    let T, B;
    if (away <= 1) {
      T = ['🪔 Time for today’s practice', '🌅 A few quiet minutes with the Lord', '🙏 Your guru is waiting', '🪷 Today’s verses are ready'][k % 4];
      B = [plan, plan + (st.stk ? ' · 🔥 ' + st.stk + ' days' : ''), plan + ' · Swādhyāyam: daily chanting keeps the mind steady', plan][k % 4];
    } else if (away < 14) {
      T = ['🙏 Welcome back whenever you are ready', '🪔 The lamp is still lit for you', '🌼 One verse is enough today'][k % 3];
      B = ['No rush. Even one verse or just listening counts.', 'Your verses are waiting: ' + plan, 'Start small: listen once, chant once. That is practice too.'][k % 3];
    } else {
      T = ['🪷 We miss you at Sloka Guru', '🙏 Whenever you are ready', '🌅 A gentle hello from Sloka Guru'][k % 3];
      B = 'It has been ' + (away > 90 ? 'a while' : away + ' days') + '. No pressure: one verse, or just listening, is a good start.';
    }
    if (nm && typeof nm.t === 'string' && P.tdn !== 1) B = String(B + ' · ' + nm.t).slice(0, 170);
    add('day', T, B); sent.nd = d;
  }
  // 2 evening: streak at risk
  const alive = last && last === prevDay(d) && (st.stk || 0) >= 1;
  if (P.stk !== 0 && !doneToday && alive && inW(ev) && sent.stk !== d) add('stk', '🔥 Keep your ' + st.stk + '-day streak', 'A few minutes today keeps it going. Even one verse is enough 🙏');
  // 3 Swadhyayam goal (owner and students only), 30 min after the evening time
  if (P.sw !== 0 && st.sw && st.sw.g && inW(ev + 30) && sent.sw !== d) {
    const m = pad(st.sw.day) === d ? (st.sw.m || 0) : 0;
    if (m < st.sw.g) add('sw', '📿 Swamy’s class today', m ? m + ' of ' + st.sw.g + ' min heard. Shall we continue?' : 'Your ' + st.sw.g + ' min of Swadhyayam is waiting.', u + '#sw');
  }
  // 4 parayanam / satsang: day before and 1 hour before
  if (P.sat !== 0) (SAT || []).forEach((s) => {
    const left = (s.t - now) / 6e4;
    if (left > 22 * 60 && left <= 26 * 60 && !sent['s:' + s.id + ':d']) add('s:' + s.id + ':d', '📿 Tomorrow: ' + s.title, new Date(s.t).toLocaleString('en-AU', { timeZone: e.tz || 'Australia/Melbourne', weekday: 'short', hour: 'numeric', minute: '2-digit' }) + (s.where ? ' · ' + s.where : ''), u + '#sat');
    if (left > 0 && left <= 75 && !sent['s:' + s.id + ':h']) add('s:' + s.id + ':h', '🙏 ' + s.title + ' starts soon', 'In about ' + Math.round(left / 5) * 5 + ' min' + (s.where ? ' · ' + s.where : ''), u + '#sat');
  });
  // 5 Today's name (nāma smaraṇam), only if turned on (P.tdn === 1); the app sends today's and tomorrow's name
  if (P.tdn === 1 && Array.isArray(st.tdn) && inW(hm(P.tn, 720)) && sent.tdn !== d) {
    const n = st.tdn.find((x) => x && pad(x.d) === d);
    if (n && typeof n.t === 'string') add('tdn', n.t.slice(0, 80), String(n.b || '').slice(0, 160));
  }
  // 6 special days (b626): Ekādaśī and festivals, once, in the morning window; the app sends the next 7 days. On unless P.fes === 0
  if (P.fes !== 0 && Array.isArray(st.fes) && inW(t) && sent.fes !== d) {
    const f = st.fes.find((x) => x && pad(x.d) === d);
    if (f && typeof f.t === 'string') add('fes', f.t.slice(0, 80), String(f.b || '').slice(0, 160));
  }
  // keep the sent map small
  const keep = {}; Object.keys(sent).forEach((k) => { if (k === 'nd' || sent[k] >= prevDay(prevDay(prevDay(d)))) keep[k] = sent[k]; });
  return { msgs: msgs.slice(0, 2), sent: keep };
}


// Send everything due now. store = ./store, webpush = configured web-push, J = satsang.json object.
async function runAll(store, webpush, J, opts) {
  const o = opts || {}, now = o.now || new Date(), SAT = satsangs(J || {}, now), rows = await store.all();
  let n = 0, gone = 0; const log = [];
  for (const e of rows) {
    const r = decide(e, now, SAT);
    if (!r.msgs.length) continue;
    let sub; try { sub = JSON.parse(e.sub); } catch (x) { continue; }
    for (const m of r.msgs) {
      if (o.dry) { log.push(e.rowKey.slice(0, 8) + ' ' + m.k + ' ' + m.t + ' | ' + m.b); continue; }
      try { await webpush.sendNotification(sub, JSON.stringify(m), { TTL: 3 * 3600, urgency: 'normal' }); n++; }
      catch (x) { if (x.statusCode === 404 || x.statusCode === 410) { await store.remove(sub.endpoint); gone++; break; } log.push('send failed ' + (x.statusCode || '') + ' ' + String(x.message).slice(0, 120)); }
    }
    if (!o.dry) await store.markSent(e, r.sent);
  }
  return { phones: rows.length, sent: n, removed: gone, log };
}
module.exports = { decide, satsangs, local, runAll };
