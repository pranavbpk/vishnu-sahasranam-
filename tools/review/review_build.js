/* Review copy of the whole Vishnu Sahasranamam for printing and checking with Swamy.
   Loaded into index-dev.html by tools/review/make_review_pdf.py. Nothing here is part of the app.
   PDFR(style): style 'uni' (Universal) now; 'sv' (Sri Vaishnava) later, using STY.sv below.
   Uses the app's own data: V, M, DASH, FC, DHY, FCDH, fcLn, toTe, S.echo. */
(function(){
var REV=window.REVDATE||'';
/* ---------- style templates ---------- */
var STY={
 uni:{name:'Universal style',short:'Universal',dhyN:8,repeat:false,
  sub:'Review copy · all parts · Sanskrit, Telugu and English · read-aloud lines in English, Telugu and Hindi'},
 sv:{name:'Śrī Vaiṣṇava style',short:'Sri Vaishnava',dhyN:5,repeat:true,
  sub:'Review copy · Śrī Vaiṣṇava order (template: to be filled after Swamy’s answers)'}
};
/* Universal vs Sri Vaishnava: the known differences (from the comparison notes) */
var DIFF=[
 ['Before the opening prayers','—','Guru verses (taniyans) and a Lakṣmī prayer'],
 ['Dhyānam','8 verses','5 verses (leaves out Namaḥ samasta bhūtānām, Chāyāyām pārijātasya, Candrānanam caturbhujam)'],
 ['Verse 26','viśva<b>dhṛk</b>','viśva<b>sṛk</b>'],
 ['Verse 48','<b>vimuktātmā</b>','<b>nivṛttātmā</b>'],
 ['Verse 51','sad<b>asat</b> kṣaram <b>akṣaram</b>','sad-<b>akṣaram</b> asat-<b>kṣaram</b>'],
 ['Verse 69','kālaneminihā <b>vīraḥ</b> śauriḥ','kālaneminihā śauriḥ <b>śūraḥ</b>'],
 ['Verses 107–108','once each','twice, with “Śrī sarva praharaṇāyudha Om nama iti” after 107'],
 ['Phala-śruti','once each','“Om nama iti” answer lines; Śrī Rāma Rāma Rāmeti and Ārtāḥ viṣaṇṇāḥ twice'],
 ['Ending','Kāyena vācā … Śrī Kṛṣṇārpaṇamastu','adds Śrīmannārāyaṇāyeti samarpayāmi, Om asmad gurubhyo namaḥ, Jai Śrīmannārāyaṇa']
];
var VAR={26:'viśvadhṛk (Śrī Vaiṣṇava: viśvasṛk)',48:'vimuktātmā (Śrī Vaiṣṇava: nivṛttātmā)',51:'sadasat kṣaram akṣaram (Śrī Vaiṣṇava: sad-akṣaram asat-kṣaram)',69:'vīraḥ śauriḥ (Śrī Vaiṣṇava: śauriḥ śūraḥ)'};

/* ---------- questions for Swamy ---------- */
var Q=[
 {k:'f',t:'Soft “f” before p / ph',now:'Visarga (ḥ) before p is read as a soft <b>f</b>: Av-ya-ya<b>f</b> Pu-ru-shas. English lines only; Telugu and Hindi lines show ః / ः as written.',alt:'Plain <b>h</b>: Av-ya-ya<b>h</b> Pu-ru-shas. If f is right, should Telugu/Hindi lines also show ఫ్ / फ़्?',hl:true},
 {k:'n',t:'Dot on top (anusvara) before a consonant: n or m?',now:'Takes the next letter’s nasal: Sha-shi-var-<b>nan</b> Cha-tur-bhu-jam, Vigh-<b>nan</b> Nigh-nan-ti.',alt:'Always <b>m</b>: Sha-shi-var-<b>nam</b>, Vigh-<b>nam</b>.',hl:true},
 {k:'s',t:'Visarga before s / ś / ṣ: joined or “h”?',now:'Joined into the next sound: A-ja<b>s</b> Sar-vesh-va-ra<b>s</b> Sid-dha<b>s</b>, Su-re-sha<b>sh</b> Sha-ra-nam.',alt:'Said as <b>h</b>: A-ja<b>h</b> Sar-vesh-va-ra<b>h</b>.',hl:true},
 {k:'g',t:'jñ (ज्ञ / జ్ఞ): gy, gny or jn?',now:'Dash line writes j-n: Kshet-ra<b>j-n</b>o, Kri-ta<b>j-n</b>ah, Sar-va<b>j-n</b>ah. Tip says it is usually chanted gy.',alt:'<b>gy</b> (North) or <b>gny</b> (South / Śrī Vaiṣṇava): Sar-vag-nyah.',hl:true},
 {k:'d',t:'Visarga dropped before st / sth / sp',now:'Dropped, as in the booklet: Shaash-va-<b>ta</b> Sthaa-nur (verse 13).',alt:'Kept: Shaash-va-<b>tas</b> Sthaa-nur or Shaash-va-<b>tah</b>.',hl:true},
 {k:'e',t:'Soft echo at the end of a line',now:'Every line ending in ḥ gets a soft echo of the same vowel: pra-bhu<sup class="ech">hu</sup>, ga-ti<sup class="ech">hi</sup>. Half as loud, half as long.',alt:'Echo only at the end of the verse (॥), or no echo.',hl:false},
 {k:'r',t:'ṛ (ऋ / ఋ): “ri” or “ru”?',now:'<b>ri</b>: Kri-taj-nah, Hri-shee-ke-shah, Vri-sha.',alt:'<b>ru</b> (common in Telugu chanting): Kru-taj-nah, Hru-shee-ke-shah.',hl:false},
 {k:'h',t:'Visarga before k / kh (and in the middle of a line)',now:'Read as written, a short h: Ud-bha-va<b>h</b> Ksho-bha-no (v41). No echo inside a line.',alt:'A short “ha” echo inside the line too.',hl:false},
 {k:'c',t:'How the names are split and counted',now:'This copy lists <b>%N%</b> names as split in the app’s meanings (numbering follows Parāśara Bhaṭṭar’s way of splitting).',alt:'Śaṅkara’s splitting, or another count that gives exactly 1000.',hl:false},
 {k:'v',t:'Four readings that differ between traditions (26, 48, 51, 69)',now:'Universal readings (see the table below).',alt:'Śrī Vaiṣṇava readings.',hl:false},
 {k:'p',t:'Repeats',now:'Every verse once. The app can repeat a verse when needed.',alt:'107–108 twice; Śrī Rāma Rāma Rāmeti three times; others?',hl:false},
 {k:'o',t:'Opening and ending',now:'Starts with Śuklāmbaradharam; 8 dhyānam verses; ends with Kāyena vācā … Śrī Kṛṣṇārpaṇamastu.',alt:'Guru verses first; 5 dhyānam verses; Śrī Vaiṣṇava ending lines.',hl:false},
 {k:'t',t:'Pitch and pace of the guide voice',now:'Sa at G# (about 5½ kaṭṭai); about 14 seconds a verse.',alt:'A different pitch or a slower pace for beginners and children?',hl:false}
];
var QN={};Q.forEach(function(q,i){QN[q.k]=i+1});

/* ---------- helpers ---------- */
function tok(s){return String(s||'').trim().split(/\s+/)}
var MARK=/^[|।॥\d०-९౦-౯]+$/;
function words(s){return tok(s).filter(function(w){return w&&!MARK.test(w.replace(/[|।॥]/g,'|'))&&!/^[|।॥]/.test(w)})}
function teL(l){return toTe(l).replace(/౐/g,'ఓం')}
/* which doubt (if any) one word has: e = English dash word, s = Devanagari dash word */
function qOf(e,s,last){
 if(!e||!s)return '';
 var se=s.replace(/[|।॥०-९\d]+$/,'');
 if(/j-?n/i.test(e)&&/ज्-?ञ/.test(s))return 'g';
 if(/f$/.test(e))return 'f';
 if(/ं$/.test(se)&&/n$/.test(e)&&!last)return 'n';
 if(/ः$/.test(se)&&/(s|sh)$/.test(e)&&!last)return 's';
 if(/ः$/.test(se)&&/[aeiou]$/i.test(e)&&!last)return 'd';
 return '';
}
/* doubts for each word of a line: array (same length as words) of '' or a key */
function lineQ(en,sa,orig){var a=words(en),b=words(sa);return a.map(function(w,i){var q=qOf(w,b[i],i===a.length-1);
  if(!q&&orig&&/ः\s*स्[थतप]/.test(orig)&&/[aeiou]$/.test(w)&&a[i+1]&&/^S(th|t|p)/.test(a[i+1])&&b[i]&&!/ः$/.test(b[i])&&orig.indexOf(b[i].replace(/-/g,'')+'ः')>=0)q='d';return q})}
/* add classes to the fw spans that fcLn made */
function mark(html,qs,tag){var i=0;return html.replace(/<span class="fw">/g,function(){var q=qs[i++]||'';
  return q?'<span class="fw qq q'+q+'">'+(tag?'':''):'<span class="fw">'}).replace(/(<span class="fw qq q(\w)">)([\s\S]*?)<\/span>/g,function(m,o,k,inner){
  return o+inner+(tag?'<sup class="qt">Q'+QN[k]+'</sup>':'')+'</span>'})}
function dashLine(l,qs,tag){return mark(fcLn(l),qs,tag)}
var cnt={};Q.forEach(function(q){cnt[q.k]=[]});
function note(k,where,w){if(cnt[k]&&cnt[k].indexOf(where)<0)cnt[k].push(where)}

/* one item: n, deva[], tel[], eng[], dash {en[],te[],hi[]}, extra html */
function item(o){
 var qs=o.dash.en.map(function(l,i){return lineQ(l,o.dash.hi[i],(o.deva||[]).join(' '))});
 var found={};qs.forEach(function(r){r.forEach(function(k){if(k){found[k]=1;note(k,o.ref)}})});
 var h='<div class="it'+(o.n?'':' rf')+'"><div class="hd">'+(o.n?'<span class="no">'+o.n+'</span>':'')+(o.sp?'<span class="sp">'+o.sp+'</span>':'')+(o.lab?'<span class="lab">'+o.lab+'</span>':'')+'</div>';
 h+='<div class="tx"><div class="vt sa">'+o.deva.map(function(l){return '<div>'+ndn(l)+'</div>'}).join('')+'</div>'
  +'<div class="vt te">'+o.tel.map(function(l){return '<div>'+ndn(l)+'</div>'}).join('')+'</div></div>';
 if(o.eng&&o.eng.length)h+='<div class="en">'+o.eng.join('<br>')+'</div>';
 h+='<div class="ra"><div class="rah">🗣 READ ALOUD</div>'
  +o.dash.en.map(function(l,i){return '<div class="rl"><span class="lg">EN</span><span class="dl">'+dashLine(l,qs[i],1)+'</span></div>'}).join('')
  +o.dash.te.map(function(l,i){return '<div class="rl"><span class="lg">తె</span><span class="dl te">'+dashLine(l,qs[i],0)+'</span></div>'}).join('')
  +o.dash.hi.map(function(l,i){return '<div class="rl"><span class="lg">हि</span><span class="dl sa">'+dashLine(l,qs[i],0)+'</span></div>'}).join('')
  +'</div>';
 var ks=Object.keys(found);
 if(o.var)h+='<div class="vn">📖 Reading: '+o.var+' · <b>Q'+QN.v+'</b></div>';
 if(ks.length)h+='<div class="qn">❓ Ask Swamy: '+ks.map(function(k){return '<b>Q'+QN[k]+'</b> '+Q[QN[k]-1].t}).join(' · ')+'</div>';
 if(o.extra)h+=o.extra;
 return h+'</div>'}

/* ---------- pages ---------- */
function cover(st){return '<section class="cover"><div class="om">ॐ</div><h1>Śrī Viṣṇu Sahasranāma Stotram</h1><div class="t2 sa">श्रीविष्णुसहस्रनामस्तोत्रम्</div><div class="t2 te">శ్రీ విష్ణు సహస్రనామ స్తోత్రం</div>'
 +'<div class="stp">'+st.name+'</div><div class="sub">'+st.sub+'</div>'
 +'<ol class="parts"><li>How to read this copy</li><li>How to record (seconds for each part)</li><li>Chanting rules</li><li>Questions for Swamy</li><li>Opening prayers · Yudhiṣṭhira and Bhīṣma · Nyāsa · Dhyānam</li><li>The 108 verses with the names</li><li>Phala-śruti · Ending</li></ol>'
 +'<div class="draft">Draft for Swamy’s review · not for sharing yet'+(REV?' · '+REV:'')+'</div><div class="brand">Sahasranama Guru</div></section>'}

function keyPage(st){
 var ex=V[1];var qs=lineQ(ex.pr[1],DASH.sa[2][1]);
 return '<section class="pg"><h2>1 · How to read this copy</h2>'
 +'<table class="kt"><tr><th style="width:34%">What you see</th><th>What it means</th></tr>'
 +'<tr><td><div class="vt sa sm">विश्वं विष्णुः</div><div class="vt te sm">విశ్వం విష్ణుః</div><div class="en">Vishvam Vishnuh</div></td><td>The verse in <b>Sanskrit</b>, <b>Telugu</b> and plain <b>English</b> letters, as written in the book.</td></tr>'
 +'<tr><td><div class="ra mini"><div class="rl"><span class="lg">EN</span><span class="dl">'+dashLine(V[0].pr[0],[],0)+'</span></div></div></td><td>The <b>green box</b> is the read-aloud (dash) line: how to say it. Read it as written. Words joined by dashes are one word, said smoothly. Each word is underlined. Lines are given in <b>English, Telugu and Hindi</b> letters.</td></tr>'
 +'<tr><td><span class="dl">pra-bhu<sup class="ech">hu</sup></span></td><td>The small raised <b style="color:#a8431a">saffron letters</b> at the end of a line are the <b>soft echo</b>: half as loud, half as long.</td></tr>'
 +'<tr><td><span class="dl">'+dashLine(ex.pr[1],qs,1)+'</span></td><td><b>Coloured words with a Q number</b> are places to ask Swamy about. The number points to the list of questions (section 4). The same word is coloured in the Telugu and Hindi lines too.</td></tr>'
 +'<tr><td><span class="qkey qf">f</span> <span class="qkey qn">n/m</span> <span class="qkey qs">s/sh</span> <span class="qkey qg">gy</span> <span class="qkey qd">dropped</span></td><td>Colours: <b>soft f</b> (Q'+QN.f+'), <b>n or m</b> (Q'+QN.n+'), <b>visarga joined</b> (Q'+QN.s+'), <b>jñ</b> (Q'+QN.g+'), <b>visarga dropped</b> (Q'+QN.d+').</td></tr>'
 +'<tr><td><div class="qn" style="margin:0">❓ Ask Swamy: Q1 …</div></td><td>Under each verse: which questions apply to it. Write Swamy’s answers in the margin.</td></tr>'
 +'<tr><td><div class="nm" style="margin:0"><b>Names</b> 1 Vish-vam · 2 Vish-nuh</div></td><td>For the 108 verses: every name in the verse, numbered.</td></tr>'
 +'</table><p class="sm2">This is the <b>'+st.name+'</b> copy. A Śrī Vaiṣṇava copy will follow the same layout once Swamy has answered the questions.</p></section>'}

function recPage(){
 var R=[
  ['Opening prayers 1–6','o1 … o6','6','10–11 s','about 1 min','done'],
  ['Om namo Viṣṇave prabhaviṣṇave','om','1','5 s','—','done'],
  ['Yudhiṣṭhira and Bhīṣma 7–22','d7 … d22','16','10–14 s (most 11–12)','about 3 min','done'],
  ['Nyāsa (prose, 7 pieces)','n1 … n7','7','8–14 s','about 1¼ min','done'],
  ['Dhyānam 1–8','d1 … d8 (dhy)','8','13–35 s (long verses 1–3: 28–35 s)','about 3 min','done'],
  ['The 108 verses','v001 … v108','108','12–17 s (average 14 s)','about 25 min','done'],
  ['Phala-śruti','p1 … p'+FC.filter(function(x){return x.s==='phala'&&x.n}).length,String(FC.filter(function(x){return x.s==='phala'}).length),'11–14 s (same metre as Bhīṣma’s verses)','about 8 min','<b>to record</b>'],
  ['Ending (Yad akṣara, Visarga bindu, Śrī Kṛṣṇārpaṇamastu)','pe1 … pe3','3','10–12 s; last line 4–5 s','under 1 min','<b>to record</b>']];
 var h='<section class="pg"><h2>2 · How to record</h2><p class="sm2">Seconds below are measured from your own recordings (the file includes ¼ s before and ½ s after the voice).</p>'
 +'<table class="rt"><tr><th>Part</th><th>File names</th><th>Pieces</th><th>Seconds each</th><th>Part total</th><th>Status</th></tr>'
 +R.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>';
 h+='<h3>Steps</h3><table class="rt st"><tr><th style="width:22%">When</th><th>What to do</th></tr>'
 +[['Before you start','Quiet room, phone on flight mode. Same room and the same distance every time: phone about one hand-span from your mouth.'],
   ['Find Sa (G#)','Play your recorded verse 1 for 5 seconds (or the shruti box on G#), hum along, then stop it. Start right away on that note.'],
   ['Each piece','One file per verse. Press record, wait 1 second, chant the verse, stay silent 2 seconds, then stop.'],
   ['Pace','Same speed as your 108 verses: short pause at | (half a second), a little longer at ||. Do not rush the long verses.'],
   ['Repeats','Record each verse once, even ones usually chanted twice. The app repeats them.'],
   ['Each sitting','5–10 verses, then rest. Water nearby. Your voice stays steady.'],
   ['Check','Play the new file, then one old file. Same note and same speed? Then keep it. If a word slipped, record that verse again.'],
   ['Send','Send the files with their names (p1, p2 …). They will be trimmed, set to the same loudness and added to Guru Test.']]
  .map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td></tr>'}).join('')+'</table></section>';
 return h}

/* example word with its Telugu/Hindi forms from a verse */
function exw(vn,line,en){var vs=[V.filter(function(v){return v.n===vn})[0]].concat(V);
 for(var j=0;j<vs.length;j++){var v=vs[j];if(!v)continue;for(var L=0;L<v.pr.length;L++){var a=words(v.pr[L]),i=a.indexOf(en);
  if(i>=0)return [a[i],words(DASH.te[v.n][L])[i],words(DASH.sa[v.n][L])[i]]}}
 return [en,'','']}
function rulesPage(){
 var V1=function(n,l,w){return exw(n,l,w)};
 var R=[
  ['Long letters','aa, ee, oo (ā ī ū): hold twice as long',V1(43,0,'Raa-mo'),'Standard',''],
  ['Breathy letters','kh gh ch jh th dh ph bh: the letter with a puff of breath',V1(60,1,'Bha-ga-vaan')||['Bha-ga-vaan','',''],'Standard',''],
  ['Dashes','One word: say the parts smoothly, no stop inside',V1(1,1,'Bhoo-ta-krid'),'Standard',''],
  ['| and ||','| short pause (half a breath); || end of verse, a little longer','—','Standard',''],
  ['Joined letters','Say the first letter first and clearly: viṣ-ṇu, sar-va; brahmā = bra-m-ha',V1(1,0,'Vish-nur'),'Standard',''],
  ['Avagraha ऽ','The a after it is not said: Pad-ma-naa-bho Ma-ra (Amara)',V1(6,0,'Ma-ra-pra-bhuh'),'Standard',''],
  ['ḥ at the end of a line','Soft echo of the same vowel',['pra-bhu<sup class="ech">hu</sup>','ప్ర-భు<sup class="ech">హు</sup>','प्र-भु<sup class="ech">हु</sup>'],'Ask','e'],
  ['ḥ before k / kh / kṣ','Short h, said as written',V1(41,0,'Ud-bha-vah'),'Ask','h'],
  ['ḥ before p / ph','Soft f',V1(2,1,'Av-ya-yaf'),'Ask','f'],
  ['ḥ before s / ś / ṣ','Joins the next sound: s, sh',V1(11,0,'A-jas'),'Ask','s'],
  ['ḥ before st / sth','Dropped (booklet)',V1(13,1,'Shaash-va-ta'),'Ask','d'],
  ['ṃ (dot on top)','Nasal of the next letter: n before t/d/n/ch, m before p/b/m and at a pause',['Sha-shi-var-nan','శ-శి-వర్-ణం','श-शि-वर्-णं'],'Ask','n'],
  ['jñ','Written j-n here; usually said gy / gny',V1(2,1,'Kshet-raj-no'),'Ask','g'],
  ['ṛ','ri',V1(9,1,'Kri-taj-nah'),'Ask','r']];
 var h='<section class="pg"><h2>3 · Chanting rules</h2><p class="sm2">“Standard” = the usual rule, nothing to ask. “Ask” = please check with Swamy; the Q number is in section 4.</p>'
 +'<table class="rt ru"><tr><th style="width:16%">Rule</th><th style="width:26%">How to say it (this copy)</th><th>English</th><th>తెలుగు</th><th>हिन्दी</th><th style="width:9%">Standard / Ask</th></tr>';
 h+=R.map(function(r){var e=r[2]==='—'?['—','—','—']:r[2];return '<tr'+(r[4]?' class="ask"':'')+'><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td class="dl">'+e[0]+'</td><td class="dl te">'+e[1]+'</td><td class="dl sa">'+e[2]+'</td><td>'+(r[4]?'<b>Ask Q'+QN[r[4]]+'</b>':'Standard')+'</td></tr>'}).join('')+'</table>';
 h+='<h3>5 simple rules for everyone</h3><table class="rt st">'+RULES.en.r.map(function(r){return '<tr><td style="width:6%">'+r[0]+'</td><td style="width:30%"><b>'+r[1]+'</b></td><td>'+r[2]+'</td></tr>'}).join('')+'</table></section>';
 return h}

function qPage(nNames){
 var h='<section class="pg"><h2>4 · Questions for Swamy</h2><p class="sm2">“Where” lists the places in this copy (o = opening, d = Bhīṣma dialogue, ny = nyāsa, dh = dhyānam, plain number = one of the 108 verses, p = phala-śruti, e = ending). Leave the last column for Swamy’s answer.</p>'
 +'<table class="rt qt2"><tr><th style="width:4%">Q</th><th style="width:17%">Question</th><th style="width:26%">This copy now</th><th style="width:21%">The other way</th><th style="width:14%">Where</th><th>Swamy’s answer</th></tr>';
 h+=Q.map(function(q,i){var w=cnt[q.k]||[];var where=w.length?(w.length+(w.length===1?' place: ':' places: ')+w.slice(0,40).join(', ')+(w.length>40?' …':'')):(q.k==='e'?'every line ending in ḥ':q.k==='v'?'26, 48, 51, 69':q.k==='p'?'107, 108, phala-śruti':q.k==='o'?'start and end':q.k==='c'?'all 108 verses':q.k==='r'?'every ṛ':q.k==='h'?'e.g. 41':q.k==='d'?'none found':'whole recording');
  return '<tr'+(q.hl?' class="ask"':'')+'><td><b>Q'+(i+1)+'</b>'+(q.hl?'<br><span class="qkey q'+q.k+'">&nbsp;</span>':'')+'</td><td><b>'+q.t+'</b></td><td>'+q.now.replace('%N%',nNames)+'</td><td>'+q.alt+'</td><td class="wh">'+where+'</td><td class="ans"></td></tr>'}).join('')+'</table>';
 h+='<h3>Universal and Śrī Vaiṣṇava: what differs</h3><table class="rt"><tr><th style="width:22%">Where</th><th>Universal (this copy)</th><th>Śrī Vaiṣṇava</th></tr>'+DIFF.map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+'</table></section>';
 return h}

/* ---------- the chant ---------- */
var SEC={open:['Opening prayers','Pūrva-bhāga · before the names'],dial:['Yudhiṣṭhira asks, Bhīṣma answers','Pūrva-bhāga'],nyasa:['Nyāsa','Pūrva-bhāga'],dhy:['Dhyānam','Pūrva-bhāga'],v108:['The 108 verses · the thousand names','Sahasranāma'],phala:['Phala-śruti','Uttara-bhāga · after the names'],end:['Ending','Uttara-bhāga']};
var PRE={open:'o',dial:'d',nyasa:'ny',dhy:'dh',phala:'p',end:'e'};
function secH(k){return '<h2 class="sec">'+SEC[k][0]+' <small>'+SEC[k][1]+'</small></h2>'}
function chant(st){var h='',nameNo=0;
 ['open','dial','nyasa','dhy','v108','phala','end'].forEach(function(k){
  h+='<section class="part">'+secH(k);
  if(k==='dhy'){h+=DHY.slice(0,st.dhyN).map(function(d,i){var f=FCDH[i];return item({n:i+1,ref:'dh'+(i+1),deva:d.sa,tel:d.sa.map(teL),eng:[d.tr],dash:{en:f.de,te:f.d.map(teL),hi:f.d}})}).join('')}
  else if(k==='v108'){h+=V.slice().sort(function(a,b){return a.n-b.n}).map(function(v){
    var w=(M[v.n]||{}).w||[];var nm='<div class="nm"><b>Names</b> '+w.map(function(x){nameNo++;return '<span class="nn">'+nameNo+'</span> '+x[1]}).join(' · ')+'</div>';
    var rep=st.repeat&&(v.n===107||v.n===108)?'<div class="vn">🔁 Chanted twice</div>':'';
    return item({n:v.n,ref:String(v.n),deva:v.sa,tel:v.te,eng:v.en,dash:{en:v.pr,te:DASH.te[v.n],hi:DASH.sa[v.n]},var:VAR[v.n],extra:nm+rep+(v.tip?'<div class="tip">💡 '+v.tip+'</div>':'')})}).join('')}
  else h+=FC.filter(function(x){return x.s===k}).map(function(x,i){
    var sp=x.sp?x.sp+' · '+x.spt:'';
    return item({n:x.n,ref:PRE[k]+(x.n||''),sp:sp,deva:x.sa,tel:x.sa.map(teL),eng:x.tr,dash:{en:x.de||[],te:(x.d||[]).map(teL),hi:x.d||[]}})}).join('');
  h+='</section>'});
 return {h:h,names:nameNo}}

window.PDFR=function(style){var st=STY[style]||STY.uni;var keep=S.echo;S.echo='1';
 try{Q.forEach(function(q){cnt[q.k]=[]});var c=chant(st);
  return cover(st)+keyPage(st)+recPage()+rulesPage()+qPage(c.names)+c.h}finally{S.echo=keep}};
window.PDFR_STY=STY;window.PDFR_Q=Q;
})();
