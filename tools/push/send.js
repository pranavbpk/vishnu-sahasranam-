// Sends due phone reminders by hand or from GitHub (backup). The main sender is now the app's own server:
// POST /api/push/run, called every 15 min by the Azure Logic App made by azure/push-timer.sh (build 597).
// Env: PUSH_TABLE_CONN, VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT. Dry run: node tools/push/send.js --dry
const path = require('path');
const fs = require('fs');
const { decide, satsangs, local, runAll } = require('../../api/src/remind');
const DRY = process.argv.includes('--dry');

async function main() {
  const store = require(path.join(__dirname, '../../api/src/store'));
  const webpush = require(path.join(__dirname, '../../api/node_modules/web-push'));
  webpush.setVapidDetails(process.env.VAPID_SUBJECT || 'mailto:pranavazurelab@gmail.com', process.env.VAPID_PUBLIC, process.env.VAPID_PRIVATE);
  const J = JSON.parse(fs.readFileSync(path.join(__dirname, '../../satsang.json'), 'utf8'));
  const r = await runAll(store, webpush, J, { dry: DRY });
  r.log.forEach((l) => console.log(l));
  console.log('phones', r.phones, 'sent', r.sent, 'removed', r.removed);
}
module.exports = { decide, satsangs, local };
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
