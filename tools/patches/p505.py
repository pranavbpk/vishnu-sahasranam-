"""Build 505 (Guru Dev): Satsang look C · Weekly (owner's 5 Dec preview, satsang-weekly-preview.html).
- Weekly parayanam every Friday 7:30 pm (satsang.json "weekly", default in code). Weekly / monthly / one-off.
- Kinds of satsang: Parayanam, Guru's discourse, Bhajan evening, Meaning circle, Dharma sandehalu, Festival / special day.
- Parayanam style: Vaishnava (Srisailesa, Lakshmi Ashtottaram) or General (Ganesha, Guru). Running order per kind, editable.
- User view: next satsang hero with countdown, Coming up list (filter by kind, tap for details sheet with the reply / calendar / directions),
  this week's running order, verse of the week, my week, special days, calendar reminders (day before / 1 h / 15 min), invite.
- Organiser view: my satsangs (edit / remove), set up form (kind, style, how often, time, place, bring, order editor) -> one link to share.
- Looks A and B kept (owner switch now A / B / C). C is the default in Guru Dev.
Usage: python3 tools/patches/p505.py index-dev.html"""
import sys, re
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, a[:80], c))
    s = s.replace(a, b)

CSS = r""".sc-hero{position:relative;overflow:hidden;border-radius:22px;padding:18px;color:#fff;background:linear-gradient(160deg,var(--acc,#0f6b6b),#0b4f4f);border:2px solid rgba(201,162,39,.55);margin:0 0 4px}
.sc-hero:before{content:"";position:absolute;right:-40px;top:-40px;width:170px;height:170px;border-radius:50%;background:radial-gradient(circle,rgba(255,215,120,.35),transparent 65%)}
.sc-lamp{position:absolute;right:16px;top:12px;font-size:2rem}
.sc-k{font-size:.76rem;letter-spacing:.1em;opacity:.88;font-weight:700}
.sc-t{font-size:1.3rem;font-weight:700;margin:4px 0 2px;max-width:85%;line-height:1.25}
.sc-w{font-size:1.02rem}.sc-m{font-size:.88rem;opacity:.88}
.sc-rep{display:inline-block;margin-top:8px;background:rgba(255,255,255,.16);border-radius:99px;padding:3px 10px;font-size:.8rem}
.sc-cnt{display:flex;gap:8px;margin:14px 0 2px}.sc-cnt div{flex:1;background:rgba(255,255,255,.14);border-radius:12px;text-align:center;padding:6px 0}
.sc-cnt b{display:block;font-size:1.35rem}.sc-cnt span{font-size:.72rem;opacity:.85}
.sc-bt{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.sc-b{flex:1;border:0;border-radius:12px;padding:11px 12px;font:inherit;font-weight:700;cursor:pointer;text-align:center;text-decoration:none;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:6px}
.sc-b.sf{background:var(--sf,#e8890c);color:#1b2340}.sc-b.gh{background:rgba(255,255,255,.16);color:#fff}
.sc-live{display:inline-flex;align-items:center;gap:6px;background:#c0392b;border-radius:99px;padding:3px 10px;font-size:.78rem;font-weight:700;margin-top:12px}
.sc-live i{width:8px;height:8px;border-radius:50%;background:#fff;animation:scp 1.2s infinite}@keyframes scp{50%{opacity:.25}}
.sc-hh{font-size:.75rem;letter-spacing:.08em;color:var(--mute);font-weight:700;margin:16px 4px 6px;line-height:1.2}
.sc-fil{display:flex;gap:6px;overflow-x:auto;margin-bottom:6px;padding-bottom:2px;scrollbar-width:none}
.sc-fil button{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;padding:5px 11px;font:inherit;font-size:.8rem;white-space:nowrap;cursor:pointer}
.sc-fil button[aria-pressed="true"]{background:var(--acc,#0f6b6b);border-color:var(--acc,#0f6b6b);color:var(--acc-ink,#fff);font-weight:700}
.sc-ev{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line);cursor:pointer;width:100%;background:none;border-left:0;border-right:0;border-bottom:0;font:inherit;color:inherit;text-align:left}
.sc-ev:first-child{border-top:0}
.sc-ic{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex:none}
.sc-ex{flex:1;min-width:0}.sc-ex b{display:block;font-size:.95rem}.sc-ex small{color:var(--mute);font-size:.8rem;display:block}
.sc-kb{font-size:.66rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.sc-st{font-size:.72rem;font-weight:700;color:#1f8a4c}.sc-go{color:var(--mute);font-size:1.2rem}
.sk-par .sc-ic,.sc-ic.sk-par{background:#e3f2f1;color:#0f6b6b}.sc-kb.sk-par{color:#0f6b6b}
.sc-ic.sk-dis{background:#ece6fb}.sc-kb.sk-dis{color:#5b3fa8}.sc-ic.sk-bha{background:#fde8ef}.sc-kb.sk-bha{color:#a8325b}
.sc-ic.sk-mea{background:#e6eefc}.sc-kb.sk-mea{color:#2f57a8}.sc-ic.sk-dha{background:#fff0dc}.sc-kb.sk-dha{color:#a35c00}
.sc-ic.sk-fes{background:#fff3d1}.sc-kb.sk-fes{color:#7a5a00}
.sc-ord{list-style:none;margin:0;padding:0;position:relative}
.sc-ord:before{content:"";position:absolute;left:15px;top:10px;bottom:10px;width:2px;background:var(--line)}
.sc-ord li{display:flex;gap:12px;align-items:flex-start;padding:7px 0;position:relative}
.sc-n{width:32px;height:32px;border-radius:50%;background:var(--soft);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.85rem;flex:none;z-index:1;border:2px solid var(--card)}
.sc-ox{flex:1}.sc-ox b{display:block}.sc-ox small{color:var(--mute)}.sc-otm{font-size:.78rem;color:var(--mute);white-space:nowrap;padding-top:6px}
.sc-ord li.now .sc-n{background:var(--sf,#e8890c);color:#1b2340;box-shadow:0 0 0 4px rgba(232,137,12,.25)}.sc-ord li.now b{color:#a35c00}
.sc-ord li.done .sc-n{background:#1f8a4c;color:#fff}.sc-ord li.done .sc-ox{opacity:.6}
.sc-pr{font-size:.78rem;color:var(--acc,#0f6b6b);font-weight:700;border:1px solid currentColor;border-radius:99px;padding:2px 9px;margin-top:4px;display:inline-block;background:none;cursor:pointer;font-family:inherit}
.sc-note{font-size:.78rem;color:var(--mute);margin-top:6px;font-style:italic}
.sc-vw{background:var(--gold-bg);border:1px solid rgba(201,162,39,.45)}
.sc-vw .sc-vl{font-weight:700;line-height:1.35;margin:4px 0}
.sc-wk{display:flex;justify-content:space-between;margin:6px 0 10px}
.sc-wk div{text-align:center;font-size:.72rem;color:var(--mute)}
.sc-wk span{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--soft);font-size:.95rem;margin-bottom:3px;color:var(--ink)}
.sc-wk .y span{background:#1f8a4c;color:#fff}.sc-wk .t span{box-shadow:inset 0 0 0 2px var(--sf,#e8890c)}.sc-wk .g span{background:var(--acc,#0f6b6b);color:var(--acc-ink,#fff)}
.sc-rm{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line)}.sc-rm:first-of-type{border-top:0}
.sc-sw{width:46px;height:28px;border-radius:99px;background:var(--line);position:relative;cursor:pointer;flex:none;border:0}
.sc-sw:after{content:"";position:absolute;top:4px;left:4px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s}
.sc-sw[aria-pressed="true"]{background:var(--acc,#0f6b6b)}.sc-sw[aria-pressed="true"]:after{left:22px}
.sc-later{opacity:.8;border-style:dashed!important}
.sc-tag{font-size:.68rem;font-weight:700;background:var(--soft);border-radius:99px;padding:2px 8px;color:var(--mute);vertical-align:middle}
.sc-sh{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center}
.sc-bd{position:absolute;inset:0;background:rgba(20,25,50,.45)}
.sc-shb{position:relative;background:var(--bg);width:100%;max-width:520px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:10px 16px calc(24px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:12px}
.sc-grab{width:44px;height:5px;border-radius:9px;background:var(--line);margin:0 auto}
.sc-shh{border-radius:18px;padding:16px;color:#1b2340}.sc-shh h3{margin:4px 0;font-size:1.2rem}
.sc-shh.sk-par{background:#e3f2f1}.sc-shh.sk-dis{background:#ece6fb}.sc-shh.sk-bha{background:#fde8ef}.sc-shh.sk-mea{background:#e6eefc}.sc-shh.sk-dha{background:#fff0dc}.sc-shh.sk-fes{background:#fff3d1}
.sc-kinds{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.sc-kd{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:10px;text-align:left;font:inherit;cursor:pointer}
.sc-kd b{display:block;font-size:.9rem}.sc-kd small{color:var(--mute);font-size:.75rem;line-height:1.3;display:block;margin-top:2px}
.sc-kd[aria-pressed="true"]{border-color:var(--acc,#0f6b6b);box-shadow:inset 0 0 0 1px var(--acc,#0f6b6b)}
.sc-f label{display:block;font-weight:700;font-size:.88rem;margin:14px 0 6px}
.sc-f input,.sc-f select{width:100%;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;background:var(--card);color:var(--ink);font-weight:400;margin-top:6px}
.sc-seg{display:flex;gap:8px}.sc-seg button{flex:1;border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:9px 0;font:inherit;font-weight:700;cursor:pointer}
.sc-seg button[aria-pressed="true"]{border-color:var(--acc,#0f6b6b);color:var(--acc,#0f6b6b);box-shadow:inset 0 0 0 1px var(--acc,#0f6b6b)}
.sc-days{display:flex;gap:5px;flex-wrap:wrap}.sc-days button{width:36px;height:36px;border-radius:50%;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:.8rem;font-weight:700;cursor:pointer}
.sc-days button[aria-pressed="true"]{background:var(--acc,#0f6b6b);border-color:var(--acc,#0f6b6b);color:var(--acc-ink,#fff)}
.sc-chs{display:flex;flex-wrap:wrap;gap:8px}.sc-chs .chip[disabled]{opacity:.5;border-style:dashed}
.sc-ed{list-style:none;margin:10px 0 0;padding:0}.sc-ed li{display:flex;align-items:center;gap:6px;padding:8px 0;border-top:1px solid var(--line)}.sc-ed li:first-child{border-top:0}
.sc-ed .sc-ox b{font-size:.95rem}.sc-ed .mn{font-size:.75rem;color:var(--mute);white-space:nowrap}
.sc-ed button{width:32px;height:32px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;flex:none}.sc-ed button:disabled{opacity:.3}
.sc-my{display:flex;gap:10px;align-items:center;padding:9px 0;border-top:1px solid var(--line)}.sc-my:first-of-type{border-top:0}
.sc-msg{white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;background:var(--soft);border-radius:12px;padding:10px;font-size:.88rem;margin:8px 0}
"""

JS = r"""
/* b505: Satsang look C · Weekly. Kinds of satsang, weekly / monthly / one-off, running order, coming-up list, organiser view. */
var SKIND={
 par:{ic:'📿',l:'Parayanam',d:'Group chanting of a sloka',now:'Chanting together',ch:1},
 dis:{ic:'🎙️',l:"Guru's discourse",d:'A talk or class from the guru',now:'Listening together',o:[['Guru vandanam','Gurur Brahmā Gurur Viṣṇuḥ',3],['Opening chant','A short sloka together',5],['Discourse','Topic shared by the guru',40],['Questions & answers','Ask the guru',10],['Mangalam & prasadam','Closing prayer',5]]},
 bha:{ic:'🎶',l:'Bhajan evening',d:'Devotional singing, nama sankirtanam',now:'Singing together',o:[['Ganesha & Guru prayer','To begin well',3],['Bhajans','Lead singers take turns',40],['Nama sankirtanam','Hari nāma together',10],['Arati','With the lamp',5],['Prasadam','Sharing',10]]},
 mea:{ic:'📖',l:'Meaning circle',d:'Learn the meaning of verses together',now:'Learning together',ch:1,o:[['Opening prayer','Śuklāmbaradharam viṣṇum',2],['Chant the verses','The verses of the day, together',8,1],['Meanings, name by name','One person leads, others share',30],['What it means for us','Short sharing',10],['Closing prayer','Sarve bhavantu sukhinaḥ',2]]},
 dha:{ic:'❓',l:'Dharma sandehalu',d:'Questions and answers, good for kids',now:'Asking together',o:[['Opening prayer','Short and simple',2],['Question of the week','e.g. Why do we light a lamp?',10],['Open questions','Kids and young people ask',25],['A short story','From the Puranas',10],['Closing prayer & prasadam','',5]]},
 fes:{ic:'🪔',l:'Festival / special day',d:'Puja, chanting, talk, prasadam',now:'Celebrating together',ch:1,o:[['Puja & deepam','Lighting the lamp',15],['Vishnu Sahasranamam','Parayanam of the 108 verses',35,1],['Talk on the day','Why we celebrate it',15],['Bhajan','Together',10],['Arati & prasadam','',15]]}};
var SSTY={vai:{l:'Vaishnava',h:'Opens with Śrīśaileśa dayāpātram and Lakshmi Ashtottaram.',o:[['Guru vandanam','Śrīśaileśa dayāpātram · Gurubhyo namaḥ',3],['Sankalpam','Why we chant today',2],['Lakshmi Ashtottaram','108 names of Mother Lakshmi',10],['Vishnu Sahasranamam','Opening verses · Nyāsam · Dhyānam · 108 verses · Phalaśruti',35,1],['Mangalam & arati','Closing prayer',5],['Sharing & prasadam','A short talk, doubts, then prasadam',10]]},
 gen:{l:'General',h:'Opens with prayers to Ganesha and the Guru.',o:[['Ganesha prayer','Śuklāmbaradharam viṣṇum',2],['Guru vandanam','Gurur Brahmā Gurur Viṣṇuḥ',2],['Sankalpam','Why we chant today',2],['Vishnu Sahasranamam','Opening verses · Nyāsam · Dhyānam · 108 verses · Phalaśruti',35,1],['Shanti mantra & arati','Om sarve bhavantu sukhinaḥ',5],['Sharing & prasadam','Doubts, then prasadam',10]]}};
var SADD=[['Bhajan','Nama sankirtanam',10],["Guru's talk",'A few words from the guru',10],['Meaning of a few names','Name by name',5],['Hanuman Chalisa','Closing chant',8],['Arati','With the lamp',5]];
var SATW=[{id:'w-fri',sk:'par',sty:'vai',rep:'w',title:'Vishnu Sahasranama Parayanam',start:'2026-12-11T19:30:00+11:00',minutes:60,where:'Online · WhatsApp video call',join:'',chant:'Vishnu Sahasranamam · all 108 verses'}];
var SFIL='all',SOPEN='',SORG=false,SO=null,SOOUT=null,SOMSG='';
function sKind(e){return SKIND[e&&e.sk]||SKIND.par}
function sOrd(e){if(e&&e.ord&&e.ord.length)return e.ord;var k=(e&&e.sk)||'par';return k==='par'?(SSTY[(e&&e.sty)||'vai']||SSTY.vai).o:SKIND[k].o}
function sYmd(d){return d.getFullYear()+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2)}
function nthDow(y,mo,dow,n){var d;if(n>=5){d=new Date(y,mo+1,0);while(d.getDay()!==dow)d.setDate(d.getDate()-1);return d}d=new Date(y,mo,1);return new Date(y,mo,1+(dow-d.getDay()+7)%7+(n-1)*7)}
function satRec(){return (SAT.weekly||SATW).concat((S.satInv||[]).filter(function(e){return e.rep==='w'||e.rep==='m'}))}
function satOcc(){var out=[],now=Date.now(),lim=now+42*864e5;satRec().forEach(function(w){var s0=new Date(w.start);if(isNaN(s0.getTime()))return;var mins=w.minutes||60;
 var push=function(d){if(d.getTime()+mins*6e4<now-6*36e5||d.getTime()>lim||d.getTime()<s0.getTime()-6e4)return;var o={};for(var k in w)o[k]=w[k];o.start=d.toISOString();o.ser=w.id;o.id=w.id+'-'+sYmd(d);out.push(o)};
 if(w.rep==='w'){var d=new Date(s0),g=0;while(d.getTime()<now-8*864e5&&g++<800)d.setDate(d.getDate()+7);for(var i=0;i<7;i++){push(new Date(d));d.setDate(d.getDate()+7)}}
 else{var dow=s0.getDay(),nth=w.nth||Math.ceil(s0.getDate()/7),m=new Date(Math.max(s0.getTime(),now-31*864e5));m.setDate(1);for(var j=0;j<3;j++){var x=nthDow(m.getFullYear(),m.getMonth(),dow,nth);x.setHours(s0.getHours(),s0.getMinutes(),0,0);push(x);m.setMonth(m.getMonth()+1)}}});return out}
function satIcs2(x){var e=x.e,R=S.satRem||{d:1,h:1,q:1},st=new Date(x.st),en=new Date(x.en),u=function(ms){return new Date(ms).toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'},lo=function(d){return sYmd(d)+'T'+('0'+d.getHours()).slice(-2)+('0'+d.getMinutes()).slice(-2)+'00'},K=sKind(e);
 var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//'+APP.name+'//EN','BEGIN:VEVENT','UID:sat-'+(e.ser||e.id)+'@sahasranama-guru','DTSTAMP:'+u(Date.now())];
 if(e.rep){L.push('DTSTART:'+lo(st),'DTEND:'+lo(en));if(e.rep==='w')L.push('RRULE:FREQ=WEEKLY');else{var n=e.nth||Math.ceil(st.getDate()/7);L.push('RRULE:FREQ=MONTHLY;BYDAY='+(n>=5?'-1':n)+['SU','MO','TU','WE','TH','FR','SA'][st.getDay()])}}
 else L.push('DTSTART:'+u(x.st),'DTEND:'+u(x.en));
 L.push('SUMMARY:'+K.ic+' '+e.title,'DESCRIPTION:'+K.l+(e.join?'\\nJoin: '+e.join:'')+'\\nOpen '+APP.name+': '+location.href.split('#')[0].split('?')[0],'LOCATION:'+(e.join||e.where||''));
 [['d','-P1D','tomorrow'],['h','-PT1H','in 1 hour'],['q','-PT15M','in 15 minutes']].forEach(function(a){if(R[a[0]])L.push('BEGIN:VALARM','TRIGGER:'+a[1],'ACTION:DISPLAY','DESCRIPTION:'+e.title+' '+a[2],'END:VALARM')});
 L.push('END:VEVENT','END:VCALENDAR');return 'data:text/calendar;charset=utf-8,'+encodeURIComponent(L.join('\r\n'))}
function sTm(d){return d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}
function sDay(d){return d.toLocaleDateString([],{weekday:'short',day:'numeric',month:'short'})}
function sWd(d){return d.toLocaleDateString([],{weekday:'long'})}
function sRepTx(e,d){return e.rep==='w'?'🔁 Every '+sWd(d)+' at '+sTm(d):e.rep==='m'?'🔁 Monthly · '+['','1st','2nd','3rd','4th','last'][Math.min(5,e.nth||Math.ceil(d.getDate()/7))]+' '+sWd(d)+' at '+sTm(d):'📌 One-off · '+sDay(d)}
function sOnline(e){return !!e.join||/online|whatsapp|zoom|teams|video/i.test(e.where||'')}
function satAB3(){if(!OWN)return '';var v=S.uiSat||'c';return '<div class="ab-sw"><span>Look</span>'+[['a','A · Picture'],['b','B · Calendar'],['c','C · Weekly']].map(function(o){return '<button class="chip" data-act="uiab" data-v="uiSat:'+o[0]+'" aria-pressed="'+(v===o[0])+'">'+o[1]+'</button>'}).join('')+'</div>'}
function satLink(e){var st=new Date(e.start),sk={i:String(e.id).replace(/^inv-/,'').slice(-6),t:e.title,s:Math.round(st.getTime()/60000),m:e.minutes||60};if(e.where)sk.w=e.where;if(e.join)sk.j=e.join;if(e.chant)sk.c=e.chant;if(e.bring)sk.b=e.bring;if(e.host)sk.h=e.host;if(e.wa)sk.p=String(e.wa).replace(/[^0-9+]/g,'');
 if(e.sk&&e.sk!=='par')sk.k=e.sk;if(e.sty&&e.sty!=='vai')sk.y=e.sty;if(e.rep)sk.r=e.rep;if(e.nth)sk.n=e.nth;if(e.about)sk.a=e.about;if(e.ord&&e.ord.length)sk.o=e.ord;
 return location.origin+location.pathname+'?sat='+b64e(sk)}
function satInvTxt(e,link){var d=new Date(e.start);return sKind(e).ic+' '+e.title+'\n'+sRepTx(e,d).replace(/^\S+ /,'')+(e.where?' · '+e.where:'')+'\nTap to reply and get ready:\n'+link}
function satHero(x){var e=x.e,K=sKind(e),d=new Date(x.st),today=parDays(x)<=0,ms=x.st-Date.now(),rp=(S.rsvp||{})[e.id],h;
 var lb=x.live?K.now.toUpperCase():today?'IT’S TODAY 🙏':'NEXT '+K.l.toUpperCase().replace(' / SPECIAL DAY','');
 h='<div class="sc-hero"><span class="sc-lamp">'+K.ic+'</span><div class="sc-k">'+lb+'</div><div class="sc-t">'+oEsc(e.title)+'</div><div class="sc-w">'+(today?'Today':d.toLocaleDateString([],{weekday:'long',day:'numeric',month:'short'}))+' · '+sTm(d)+'</div>'
  +'<div class="sc-m">'+(sOnline(e)?'💻 ':'📍 ')+oEsc(e.where||'')+' · about '+(e.minutes||60)+' min</div><span class="sc-rep">'+sRepTx(e,d)+'</span>';
 if(x.live){var el=Math.floor((Date.now()-x.st)/6e4),o=sOrd(e),t=0,cur='';for(var i=0;i<o.length;i++){if(el<t+o[i][2]){cur=o[i][0];break}t+=o[i][2]}h+='<div><span class="sc-live"><i></i>LIVE'+(cur?' · '+oEsc(cur)+' now':'')+'</span></div>'}
 else if(ms>0){var dd=Math.floor(ms/864e5),hh=Math.floor(ms%864e5/36e5),mm=Math.floor(ms%36e5/6e4);h+='<div class="sc-cnt">'+(dd?'<div><b>'+dd+'</b><span>day'+(dd>1?'s':'')+'</span></div>':'')+'<div><b>'+hh+'</b><span>hours</span></div><div><b>'+mm+'</b><span>min</span></div>'+(rp&&rp.r==='yes'?'<div><b>✓</b><span>you’re coming</span></div>':'')+'</div>'}
 h+='<div class="sc-bt">';
 if(x.live||today){h+=(e.join?'<a class="sc-b sf" href="'+oEsc(e.join)+'" target="_blank" rel="noopener">▶ Join the call</a>':'')+(K.ch?'<button class="sc-b '+(e.join?'gh':'sf')+'" data-act="paray">🪔 Open the text</button>':'')+'<button class="sc-b gh" data-act="satopen" data-v="'+e.id+'">Details ›</button>'}
 else h+='<button class="sc-b sf" data-act="satopen" data-v="'+e.id+'">'+(rp&&rp.r==='yes'?'✓ You’re coming':'✋ I’m coming')+'</button><a class="sc-b gh" download="satsang.ics" href="'+satIcs2(x)+'">📅 '+(e.rep==='w'?'Add weekly':e.rep==='m'?'Add monthly':'Add to calendar')+'</a>';
 return h+'</div></div>'}
function satOrdList(e,st,live){var o=sOrd(e),t=0,el=live?Math.floor((Date.now()-st)/6e4):-1;return '<ol class="sc-ord">'+o.map(function(x,i){var c=el<0?'':el>=t+x[2]?'done':el>=t?'now':'',d=new Date(st+t*6e4);t+=x[2];
  return '<li class="'+c+'"><div class="sc-n">'+(i+1)+'</div><div class="sc-ox"><b>'+oEsc(x[0])+'</b><small>'+oEsc(x[1]||'')+'</small>'+(x[3]?'<br><button class="sc-pr" data-act="ht" data-v="prac">▶ Practise now</button>':'')+'</div><div class="sc-otm">'+sTm(d)+'</div></li>'}).join('')+'</ol>'}
function satRow(x){var e=x.e,K=sKind(e),d=new Date(x.st),k=e.sk||'par',rp=(S.rsvp||{})[e.id];
 return '<button class="sc-ev" data-act="satopen" data-v="'+e.id+'"><span class="sc-ic sk-'+k+'">'+K.ic+'</span><span class="sc-ex"><span class="sc-kb sk-'+k+'">'+K.l+'</span><b>'+oEsc(e.title)+'</b><small>'+(x.live?'● Live now':sDay(d)+' · '+sTm(d))+(e.where?' · '+(sOnline(e)?'💻 Online':'📍 '+oEsc(e.where)):'')+'</small>'+(rp&&rp.r!=='no'?'<span class="sc-st">✓ '+(rp.r==='yes'?'You’re coming':'Maybe')+'</span>':'')+'</span><span class="sc-go">›</span></button>'}
function satSheet(){var x=satEv().filter(function(q){return q.e.id===SOPEN})[0];if(!x){SOPEN='';return ''}var e=x.e,K=sKind(e),k=e.sk||'par',d=new Date(x.st);
 return '<div class="sc-sh"><div class="sc-bd" data-act="satclose"></div><div class="sc-shb"><div class="sc-grab"></div><div class="sc-shh sk-'+k+'"><div class="sc-kb sk-'+k+'">'+K.ic+' '+K.l+' · '+sRepTx(e,d)+'</div><h3>'+oEsc(e.title)+'</h3><b>'+d.toLocaleDateString([],{weekday:'long',day:'numeric',month:'short'})+' · '+sTm(d)+'</b><div>'+oEsc(e.where||'')+'</div></div>'
  +(e.about?'<div class="card"><h3 style="margin:0 0 6px">ℹ️ About</h3><div>'+oEsc(e.about)+'</div></div>':'')
  +satCard3(x)+'<div class="card"><h3 style="margin:0 0 8px">📋 What happens</h3>'+satOrdList(e,x.st,x.live)+'<div class="sc-note">'+(k==='par'?(SSTY[e.sty||'vai']||SSTY.vai).l+' style · ':'')+'Draft order, guru to confirm.</div></div>'
  +'<button class="btn ghost" data-act="satclose">Close</button></div></div>'}
function hsSatC(){var L=satEv().filter(function(x){return !x.past}),nx=L[0],D=satDays(),h=satAB3();
 if(SORG)return h+satOrgView();
 h+=nx?satHero(nx):'<div class="card"><b>No satsang planned yet</b><div class="mute">Got an invite link? Open it and it shows here.</div></div>';
 if(L.length>1){/* repeating satsangs show twice at most (next one + the one after) */var ks={};L.forEach(function(x){ks[x.e.sk||'par']=1});var kl=Object.keys(ks);if(SFIL!=='all'&&!ks[SFIL])SFIL='all';
  h+='<div class="sc-hh">COMING UP</div><div class="card">'+(kl.length>1?'<div class="sc-fil"><button data-act="satfil" data-v="all" aria-pressed="'+(SFIL==='all')+'">All</button>'+kl.map(function(k){return '<button data-act="satfil" data-v="'+k+'" aria-pressed="'+(SFIL===k)+'">'+SKIND[k].ic+' '+SKIND[k].l+'</button>'}).join('')+'</div>':'')
   +'<div>'+L.filter(function(x,i){if(SFIL!=='all'&&(x.e.sk||'par')!==SFIL)return false;if(!x.e.ser)return true;var c=0;for(var j=0;j<i;j++)if(L[j].e.ser===x.e.ser)c++;return c<2}).slice(0,8).map(satRow).join('')+'</div></div>'}
 if(nx){var nd=new Date(nx.st);h+='<div class="sc-hh">'+(nx.live?'WHERE WE ARE NOW':parDays(nx)<=0?'TODAY’S ORDER':'ORDER FOR '+sWd(nd).toUpperCase())+'</div><div class="card">'+satOrdList(nx.e,nx.st,nx.live)+'<div class="sc-note">'+((nx.e.sk||'par')==='par'?(SSTY[nx.e.sty||'vai']||SSTY.vai).l+' style · ':'')+'Draft order, guru to confirm.</div></div>'}
 var wn=Math.floor((Date.now()-new Date(2026,0,5).getTime())/(7*864e5)),vn=((wn%108)+108)%108+1,vv=V[vIdx(vn)];
 h+='<div class="sc-hh">GET READY</div>';
 if(vv)h+='<div class="card sc-vw"><h3 style="margin:0">🪷 Verse of the week · Verse '+vn+'</h3><div class="sc-vl">'+oEsc((vv.en||[]).join(' / '))+'</div><div class="mute">Read it slowly each day this week. The meaning is in Learn.</div><div class="sc-bt"><button class="btn" data-act="ht" data-v="prac" style="flex:1">▶ Practise now</button></div></div>';
 var t0=new Date();t0.setHours(0,0,0,0);var mon=new Date(t0);mon.setDate(t0.getDate()-((t0.getDay()+6)%7));var gd={};L.forEach(function(x){gd[new Date(x.st).toDateString()]=1});
 var wk='';for(var i=0;i<7;i++){var x=new Date(mon);x.setDate(mon.getDate()+i);var done=S.days.indexOf(dstr(x))>=0,g=gd[x.toDateString()],cl=(done?'y ':'')+(x.getTime()===t0.getTime()?'t ':'')+(g&&!done?'g':'');wk+='<div class="'+cl+'"><span>'+(done?'✓':g?'👥':'')+'</span>'+x.toLocaleDateString([],{weekday:'short'})+'</div>'}
 h+='<div class="card"><h3 style="margin:0">📿 My week</h3><div class="sc-wk">'+wk+'</div><div class="mute">Chant on your own each day. 👥 = a day we chant together.</div>'+(S.doneDay===tdy()?'':'<div class="sc-bt"><button class="btn" data-act="start" style="flex:1">▶ Start today’s practice</button></div>')+'</div>';
 if(D.length){h+='<div class="sc-hh">SPECIAL DAYS</div><div class="card">'+D.slice(0,3).map(function(x){var w=x.n===0?'Today':x.n===1?'Tomorrow':x.dt.toLocaleDateString([],{weekday:'short',day:'numeric',month:'short'});return '<div class="sx-ev"><div class="sx-dt"><b>'+x.dt.getDate()+'</b><small>'+x.dt.toLocaleDateString([],{month:'short'})+'</small></div><div class="sx-tx"><b>'+oEsc(x.d.name)+'</b><small>'+w+(x.d.what&&x.d.what!=='Ekadashi'?' · '+oEsc(x.d.what):'')+'</small></div><a class="chip" download="'+x.d.id+'.ics" href="'+satDayIcs(x)+'">🔔 Remind</a></div>'}).join('')
  +'<div class="mute" style="font-size:.8rem;margin-top:6px">Dates follow the Indian calendar. Your temple may keep a day earlier or later.</div><details class="sx-cal"><summary>See the calendar</summary>'+sdCal()+'</details></div>'}
 var R=S.satRem||{d:1,h:1,q:1},sw=function(k,t,s2){return '<div class="sc-rm"><div><b>'+t+'</b><div class="mute">'+s2+'</div></div><button class="sc-sw" data-act="satrem" data-v="'+k+'" aria-pressed="'+!!R[k]+'" aria-label="'+t+'"></button></div>'};
 h+='<div class="sc-hh">REMINDERS</div><div class="card">'+sw('d','The day before','Same time, one day earlier')+sw('h','1 hour before','')+sw('q','15 minutes before','Time to open the call')
  +(nx?'<div class="sc-bt"><a class="btn ghost" style="flex:1;text-align:center" download="satsang.ics" href="'+satIcs2(nx)+'">📅 Add to my calendar with these reminders</a></div>':'')
  +'<div class="mute" style="font-size:.8rem;margin-top:8px">Your phone’s calendar gives the reminders. After changing a switch, add it to the calendar again. Daily practice reminder: '+remList().map(hm12).join(', ')+' (change it in You).</div></div>';
 if(nx)h+='<div class="card"><h3 style="margin:0 0 4px">💬 Invite someone</h3><div class="mute">They open the link and it shows in their app, with a reply button.</div><div class="sc-bt"><a class="btn ghost" style="flex:1;text-align:center" href="https://wa.me/?text='+encodeURIComponent(satInvTxt(nx.e.ser?(satRec().filter(function(w){return w.id===nx.e.ser})[0]||nx.e):nx.e,satLink(nx.e.ser?(satRec().filter(function(w){return w.id===nx.e.ser})[0]||nx.e):nx.e)))+'" target="_blank" rel="noopener">💬 Share on WhatsApp</a></div></div>';
 h+='<button class="btn ghost" data-act="sorg" style="width:100%">🧑‍💼 Organise a satsang</button>';
 h+='<a class="sx-row"'+(SAT.whatsapp?' href="'+SAT.whatsapp+'" target="_blank" rel="noopener"':'')+'><span class="sx-ic">💬</span><span><b>Group updates</b><small>'+(SAT.whatsapp?'Join the WhatsApp group':'WhatsApp group link coming soon')+'</small></span><span class="sx-ar">›</span></a>';
 h+='<div class="card sc-later"><h3 style="margin:0 0 4px">🌱 Coming later <span class="sc-tag">when more people join</span></h3><div class="mute">• How many are coming, live<br>• “Together we chanted the 108 names × 12”<br>• App notifications and more groups (by area, online), each with its own organiser</div></div>';
 if(SOPEN)h+=satSheet();
 return h}
function soNew(){var o=S.satOrg||{};return {id:'',k:'par',sty:'vai',rep:'w',dow:5,nth:2,date:'',time:'19:30',min:60,title:SKIND.par.l==='Parayanam'?'Vishnu Sahasranama Parayanam':'',where:'Online · WhatsApp video call',join:'',bring:'',about:'',host:o.h||'',wa:o.w||'',ord:null}}
function soOrd(){return SO.ord||(SO.k==='par'?SSTY[SO.sty].o:SKIND[SO.k].o).map(function(x){return x.slice()})}
function soGrab(){if(!SO)return;var g=function(i){var el=document.getElementById(i);return el?el.value:null},m={son:'title',soab:'about',sod:'date',sot:'time',som:'min',sow:'where',soj:'join',sob:'bring',soh:'host',sowa:'wa',sonth:'nth'};for(var k in m){var v=g(k);if(v!==null)SO[m[k]]=(k==='som'||k==='sonth')?+v:v}}
function satOrgView(){if(!SO)SO=soNew();var o=SO,h='<div class="sc-bt" style="margin:0 0 8px"><button class="chip" data-act="sorgx">‹ Back to Satsang</button></div>';
 if(SOOUT){return h+'<div class="card"><h3 style="margin:0">✅ Your invite is ready</h3><div class="sc-msg">'+oEsc(SOOUT.t)+'</div><a class="btn sev-wa" href="https://wa.me/?text='+encodeURIComponent(SOOUT.t)+'" target="_blank" rel="noopener" style="display:flex;justify-content:center">Share invite on WhatsApp</a><div class="sc-bt"><button class="chip" data-act="sccopy">Copy the link</button><button class="chip" data-act="soout">Done</button></div><div class="sev-note">It also shows in your own Satsang. Replies come to your WhatsApp.</div></div>'}
 var mine=(S.satInv||[]).filter(function(e){return e.mine}),json=OWN?(SAT.weekly||SATW):[];
 h+='<div class="card"><h3 style="margin:0 0 6px">🧑‍💼 My satsangs</h3>'+(mine.length||json.length?json.map(function(e){var d=new Date(e.start);return '<div class="sc-my"><span class="sc-ic sk-'+(e.sk||'par')+'">'+sKind(e).ic+'</span><div class="sc-ex"><b>'+oEsc(e.title)+'</b><small>'+sRepTx(e,d)+' · in satsang.json (ask Claude to change)</small></div></div>'}).join('')
   +mine.map(function(e){var d=new Date(e.start);return '<div class="sc-my"><span class="sc-ic sk-'+(e.sk||'par')+'">'+sKind(e).ic+'</span><div class="sc-ex"><b>'+oEsc(e.title)+'</b><small>'+sRepTx(e,d)+'</small></div><button class="chip" data-act="soedit" data-v="'+e.id+'">Edit</button><button class="chip" data-act="sodel" data-v="'+e.id+'">✕</button></div>'}).join(''):'<div class="mute">Nothing yet. Set one up below.</div>')
   +'<div class="mute" style="font-size:.8rem;margin-top:8px">Replies come to your WhatsApp. Live counts will come with the online version.</div></div>';
 h+='<div class="sc-hh">'+(o.id?'EDIT SATSANG':'SET UP A SATSANG')+'</div><div class="card sc-f"><div class="mute">One screen for every kind of satsang: weekly, monthly or one-off.</div><label>Kind of satsang</label><div class="sc-kinds">'
  +Object.keys(SKIND).map(function(k){var K=SKIND[k];return '<button class="sc-kd" data-act="sokind" data-v="'+k+'" aria-pressed="'+(o.k===k)+'"><b>'+K.ic+' '+K.l+'</b><small>'+K.d+'</small></button>'}).join('')+'</div>'
  +'<label>Name<input id="son" value="'+oEsc(o.title)+'"></label>'
  +(o.k==='par'?'<label>What we chant</label><div class="sc-chs"><button class="chip" aria-pressed="true">🪷 Vishnu Sahasranamam</button><button class="chip" disabled>Lalitha Sahasranamam · later</button><button class="chip" disabled>＋ More slokas later</button></div><label>Style</label><div class="sc-seg">'+['vai','gen'].map(function(k){return '<button data-act="sosty" data-v="'+k+'" aria-pressed="'+(o.sty===k)+'">'+SSTY[k].l+'</button>'}).join('')+'</div><div class="mute" style="margin-top:6px">'+SSTY[o.sty].h+'</div>':'')
  +'<label>One line about it (optional)<input id="soab" value="'+oEsc(o.about)+'" placeholder="e.g. The guru explains verses 61–70"></label>'
  +'<label>How often</label><div class="sc-seg">'+[['w','Weekly'],['m','Monthly'],['o','One-off']].map(function(r){return '<button data-act="sorep" data-v="'+r[0]+'" aria-pressed="'+(o.rep===r[0])+'">'+r[1]+'</button>'}).join('')+'</div>'
  +(o.rep==='o'?'<label>Date<input id="sod" type="date" value="'+oEsc(o.date)+'"></label>':(o.rep==='m'?'<label>Which week<select id="sonth">'+[[1,'1st'],[2,'2nd'],[3,'3rd'],[4,'4th'],[5,'Last']].map(function(n){return '<option value="'+n[0]+'"'+(o.nth===n[0]?' selected':'')+'>'+n[1]+'</option>'}).join('')+'</select></label>':'')+'<label>Day</label><div class="sc-days">'+['S','M','T','W','T','F','S'].map(function(c,i){return '<button data-act="sodow" data-v="'+i+'" aria-pressed="'+(o.dow===i)+'" aria-label="'+['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][i]+'">'+c+'</button>'}).join('')+'</div>')
  +'<div class="sev-two"><label>Starts<input id="sot" type="time" value="'+oEsc(o.time)+'"></label><label>How long<select id="som">'+[[30,'30 min'],[45,'45 min'],[60,'1 hour'],[90,'1½ hours'],[120,'2 hours'],[180,'3 hours']].map(function(m){return '<option value="'+m[0]+'"'+(o.min===m[0]?' selected':'')+'>'+m[1]+'</option>'}).join('')+'</select></label></div>'
  +'<label>Where<input id="sow" value="'+oEsc(o.where)+'" placeholder="Suburb or address, or “Online”"></label><label>Online call link (optional)<input id="soj" type="url" value="'+oEsc(o.join)+'" placeholder="WhatsApp / Teams / Zoom link"></label>'
  +'<label>Please bring (optional)<input id="sob" value="'+oEsc(o.bring)+'" placeholder="Flowers, prasadam, a mat"></label>'
  +'<label>Your name (organiser)<input id="soh" value="'+oEsc(o.host)+'" autocomplete="name"></label><label>Your WhatsApp number (replies come here)<input id="sowa" type="tel" value="'+oEsc(o.wa)+'" placeholder="04xx xxx xxx"></label></div>';
 var od=soOrd();h+='<div class="card"><h3 style="margin:0 0 4px">📋 Running order</h3><div class="mute">Change it for this satsang: move, remove or add parts.</div><ul class="sc-ed">'+od.map(function(x,i){return '<li><div class="sc-ox"><b>'+oEsc(x[0])+'</b><small>'+oEsc(x[1]||'')+'</small></div><span class="mn">'+x[2]+' min</span><button data-act="soord" data-v="u:'+i+'"'+(i?'':' disabled')+' aria-label="Move up">↑</button><button data-act="soord" data-v="d:'+i+'"'+(i<od.length-1?'':' disabled')+' aria-label="Move down">↓</button><button data-act="soord" data-v="x:'+i+'"'+(x[3]?' disabled':'')+' aria-label="Remove">✕</button></li>'}).join('')+'</ul>'
  +'<div class="sc-chs" style="margin-top:10px">'+SADD.map(function(a,i){return '<button class="chip" data-act="soadd" data-v="'+i+'">＋ '+oEsc(a[0])+'</button>'}).join('')+'</div><div class="sc-note">Draft orders, guru to confirm.</div></div>';
 h+=(SOMSG?'<div class="satwarn">'+SOMSG+'</div>':'')+'<div class="sc-bt"><button class="btn" data-act="sosave" style="flex:1">✓ '+(o.id?'Save changes':'Make the invite')+'</button><button class="btn ghost" data-act="soreset">↺ Reset order</button></div>'
  +'<div class="sev-note">No server: the details travel inside the link. Your number is inside the link so replies reach you, so share it only with your group.</div>';
 return h}
function satActC(a,v){if(SO)soGrab();
 if(a==='satopen'){SOPEN=v;SRSV=null;SRCHG='';render();return}
 if(a==='satclose'){SOPEN='';SRSV=null;render();return}
 if(a==='satfil'){SFIL=v;render();return}
 if(a==='satrem'){S.satRem=S.satRem||{d:1,h:1,q:1};S.satRem[v]=S.satRem[v]?0:1;sv();render();return}
 if(a==='sorg'){SORG=true;SOOUT=null;SOMSG='';if(!SO)SO=soNew();render();scrollTo(0,0);return}
 if(a==='sorgx'){SORG=false;SOMSG='';render();scrollTo(0,0);return}
 if(a==='soout'){SOOUT=null;SO=soNew();SORG=false;render();scrollTo(0,0);return}
 if(a==='sokind'){var keep=SO.ord===null;SO.k=v;var tt=SO.title;SO.title=v==='par'?'Vishnu Sahasranama Parayanam':v==='fes'?'Special day satsang':SKIND[v].l;if(tt&&!/Parayanam|satsang|discourse|evening|circle|sandehalu/i.test(tt))SO.title=tt;SO.ord=null;render();return}
 if(a==='sosty'){SO.sty=v;SO.ord=null;render();return}
 if(a==='sorep'){SO.rep=v;render();return}
 if(a==='sodow'){SO.dow=+v;render();return}
 if(a==='soreset'){SO.ord=null;render();return}
 if(a==='soadd'){var od=soOrd();od.splice(Math.max(0,od.length-1),0,SADD[+v].slice());SO.ord=od;render();return}
 if(a==='soord'){var p=v.split(':'),i=+p[1],o=soOrd(),t;if(p[0]==='u'&&i>0){t=o[i];o[i]=o[i-1];o[i-1]=t}if(p[0]==='d'&&i<o.length-1){t=o[i];o[i]=o[i+1];o[i+1]=t}if(p[0]==='x'&&!o[i][3])o.splice(i,1);SO.ord=o;render();return}
 if(a==='sodel'){S.satInv=(S.satInv||[]).filter(function(e){return e.id!==v});sv();render();return}
 if(a==='soedit'){var e=(S.satInv||[]).filter(function(q){return q.id===v})[0];if(!e)return;var d=new Date(e.start);SO={id:e.id,k:e.sk||'par',sty:e.sty||'vai',rep:e.rep||'o',dow:d.getDay(),nth:e.nth||Math.ceil(d.getDate()/7),date:d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),time:('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2),min:e.minutes||60,title:e.title,where:e.where||'',join:e.join||'',bring:e.bring||'',about:e.about||'',host:e.host||'',wa:e.wa||'',ord:e.ord?e.ord.map(function(x){return x.slice()}):null};SOMSG='';render();scrollTo(0,0);return}
 if(a==='sccopy'){try{navigator.clipboard.writeText(SOOUT.link)}catch(x){}var b=document.querySelector('[data-act="sccopy"]');if(b)b.textContent='✓ Copied';return}
 if(a==='sosave'){var o=SO,tm=(o.time||'19:30').split(':'),st;if(!o.title){SOMSG='Please give it a name.';render();return}if(!o.host){SOMSG='Please write your name, so people know who invites them.';render();return}
  if(o.rep==='o'){if(!o.date){SOMSG='Please pick a date.';render();return}st=new Date(o.date+'T'+(o.time||'19:30'))}
  else if(o.rep==='w'){st=new Date();st.setHours(+tm[0],+tm[1],0,0);while(st.getDay()!==o.dow||st.getTime()<Date.now()-36e5)st.setDate(st.getDate()+1)}
  else{var m=new Date();m.setDate(1);for(var j=0;j<3;j++){st=nthDow(m.getFullYear(),m.getMonth(),o.dow,o.nth);st.setHours(+tm[0],+tm[1],0,0);if(st.getTime()>Date.now()-36e5)break;m.setMonth(m.getMonth()+1)}}
  if(!st||isNaN(st.getTime())){SOMSG='Please check the date and time.';render();return}
  S.satOrg={h:o.host,w:o.wa};var id=o.id?o.id.replace(/^inv-/,''):String(Date.now());
  var e={id:'inv-'+id,title:o.title,start:st.toISOString(),minutes:o.min||60,where:o.where,join:o.join,bring:o.bring,host:o.host,wa:o.wa,sk:o.k,sty:o.k==='par'?o.sty:'',rep:o.rep==='o'?'':o.rep,nth:o.rep==='m'?o.nth:0,about:o.about,chant:SKIND[o.k].ch?'Vishnu Sahasranamam':'',ord:o.ord,inv:1,mine:1};
  S.satInv=(S.satInv||[]).filter(function(q){return q.id!==e.id}).concat([e]);sv();var link=satLink(e);SOOUT={e:e,link:link,t:satInvTxt(e,link)};SOMSG='';render();scrollTo(0,0);return}
}
"""

# 1 CSS
rep(".sx-hero{position:relative;", CSS + ".sx-hero{position:relative;")
# 2 JS before hsSat
rep("function hsSat(){var st=S.uiSat||'a',", JS + "function hsSat(){var st=S.uiSat||'c';if(st==='c')return hsSatC();st=st||'a';var ")
rep("function hsSatC(){", "function hsSatC(){")  # sanity
s = s.replace("function hsSat(){var st=S.uiSat||'c';if(st==='c')return hsSatC();st=st||'a';var L=satEv()",
              "function hsSat(){var st=S.uiSat||'c';if(st==='c')return hsSatC();var L=satEv()", 1)
rep("var h=uiAB('uiSat','Picture first','Calendar first');", "var h=satAB3();")
# 3 recurring satsangs in the event list (one-off invites as before)
rep("function satEv(){var now=Date.now();return (SAT.events||[]).concat(S.satInv||[]).map(",
    "function satEv(){var now=Date.now();return (SAT.events||[]).concat((S.satInv||[]).filter(function(e){return e.rep!=='w'&&e.rep!=='m'})).concat(satOcc()).map(")
# 4 invite links carry kind, style, repeat, about, order
rep("var K={i:'id',t:'title',s:'start',m:'minutes',w:'where',j:'join',c:'chant',b:'bring',h:'host',p:'wa'}",
    "var K={i:'id',t:'title',s:'start',m:'minutes',w:'where',j:'join',c:'chant',b:'bring',h:'host',p:'wa',k:'sk',y:'sty',r:'rep',n:'nth',a:'about',o:'ord'}")
# 5 satCard3: chanting prep and 'Start the parayanam' only for chanting kinds
rep("+'<button class=\"btn sev-start\" data-act=\"paray\">🪔 Start the parayanam</button>'",
    "+(sKind(e).ch?'<button class=\"btn sev-start\" data-act=\"paray\">🪔 Start the parayanam</button>':'')")
rep(" else{var nl=(S.learned||[]).length,pc=Math.round(nl/108*100);h+='<div class=\"card sev-prep\">",
    " else if(sKind(e).ch){var nl=(S.learned||[]).length,pc=Math.round(nl/108*100);h+='<div class=\"card sev-prep\">")
# 6 actions
rep(" else if(/^(rsvp|rsvpn|rsvpchg|rsvpchgx|rsvpsend|satinvx|satplan|satplanx|satplancopy|satplango)$/.test(a)){satAct(a,v)}",
    " else if(/^(satopen|satclose|satfil|satrem|sorg|sorgx|soout|sokind|sosty|sorep|sodow|soreset|soadd|soord|sodel|soedit|sccopy|sosave)$/.test(a)){satActC(a,v)}\n"
    " else if(/^(rsvp|rsvpn|rsvpchg|rsvpchgx|rsvpsend|satinvx|satplan|satplanx|satplancopy|satplango)$/.test(a)){satAct(a,v)}")
s = re.sub(r'var APPV=(\d+)', lambda m: 'var APPV=%d' % (int(m.group(1)) + 1), s, count=1)
open(f, 'w', encoding='utf-8').write(s)
print('ok')
