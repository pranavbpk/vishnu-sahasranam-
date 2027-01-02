/* b697: how much of a stotra each day. S.am97 = {v:{p:'dhy'} | {a:1,b:2}, c_hc:{a:1,b:5,c:43}}; nothing there = the whole. 'v' = Sahasranamam, c_<id> = another stotra (a, b = place in its pages, c = how many pages).
   Home, Begin, Start all and the hands-free list all read it from here. The guide's voice for a part comes from the one-verse files (fcAu). */
(function(){
 var W=window,D=document,K9=W.b669,B6=W.b686,A8=W.act86,H=W.x56;if(!K9||!B6||!A8||!H)return;var T=t34,LB={},LD={};
 var PN={open:['Opening prayers','ప్రారంభ ప్రార్థనలు','आरंभिक प्रार्थना'],dial:['The question','ప్రశ్న','प्रश्न'],nyasa:['Nyāsa','న్యాసం','न्यास'],dhy:['Dhyānam','ధ్యానం','ध्यानम्'],v108:['The 1000 names','వేయి నామాలు','सहस्रनाम'],phala:['Phala śruti','ఫలశ్రుతి','फलश्रुति'],end:['Ending','ముగింపు','समापन']};
 function L(a){return T(a[0],a[1],a[2])}
 function mi(n){return n+' '+T('min','నిమి.','मिनट')}
 function st(){return A.dr||S.am97||(S.am97={})}
 function can(id){return id==='v'||/^c_/.test(id)&&id!=='c_tpd'&&id!=='c_tpu'}
 function get(id){return can(id)&&st()[id]||null}
 function keys(x){if(!FULL||!x)return [];if(x.p)return Object.keys(FULL).filter(function(k){return k.split(':')[0]===x.p});var o=[];for(var i=+x.a;i<=+x.b;i++)o.push('v108:'+i);return o}
 function sp(){return +K9.hf().sp||1}
 function min(id,x){x=x===undefined?get(id):x;if(!x)return id==='v'?40:W.x62.mn(id.slice(2));if(id==='v'){var s=0;keys(x).forEach(function(k){s+=(FULL[k]||[0,13])[1]});return Math.max(1,Math.round(s/60/sp()))}return Math.max(1,Math.round(W.x62.mn(id.slice(2))*(x.b-x.a+1)/(x.c||x.b)))}
 function pgl(id,i){return LB[id]&&LB[id][i-1]||String(i)}
 function lab(id,x){x=x===undefined?get(id):x;if(!x)return T('Whole','మొత్తం','पूरा');if(x.p)return L(PN[x.p]);var a=id==='v'?x.a:pgl(id,x.a),b=id==='v'?x.b:pgl(id,x.b);if(/^\d+$/.test(a)&&/^\d+$/.test(b))return x.a===x.b?T('Verse ','శ్లోకం ','श्लोक ')+a:T('Verses ','శ్లోకాలు ','श्लोक ')+a+'–'+b;return x.a===x.b?a:a+' – '+b}
 /* names of the pages of another stotra: loaded once, then the picture is made again */
 function load(id,f){if(id==='v'||LB[id]){return 1}if(LD[id])return 0;LD[id]=1;B6.pages(id.slice(2)).then(function(P){LB[id]=P.map(function(p,i){var t=p.lb?B6.lbl(p.lb,i):'';var m=/(\d+)\D*$/.exec(t);return !t?String(i+1):/^(verse|శ్లోకం|श्लोक)?\s*\d+$/i.test(t)?m[1]:String(t).replace(/<[^>]+>/g,'')});f&&f()}).catch(function(){LD[id]=0});return 0}
 function opts(id,cur){var n=id==='v'?108:LB[id].length,h='';for(var i=1;i<=n;i++)h+='<option value="'+i+'"'+(i===+cur?' selected':'')+'>'+(id==='v'?i:pgl(id,i))+'</option>';return h}
 function ed(id){var x=get(id),m=!x?'w':x.p?'p':'r',ok=load(id,A.re),h='<div class="am97"><div class="sg97" role="group">'+[['w',T('Whole','మొత్తం','पूरा')]].concat(id==='v'?[['p',T('One part','ఒక భాగం','एक भाग')]]:[]).concat([['r',T('Some verses','కొన్ని శ్లోకాలు','कुछ श्लोक')]]).map(function(z){return '<button data-m86="am97:'+id+'.m.'+z[0]+'" aria-pressed="'+(m===z[0])+'">'+z[1]+'</button>'}).join('')+'</div>';
  if(m==='p')h+='<div class="pt97">'+Object.keys(PN).map(function(k){return '<button data-m86="am97:'+id+'.p.'+k+'" aria-pressed="'+(x.p===k)+'">'+L(PN[k])+'<small>'+mi(min('v',{p:k}))+'</small></button>'}).join('')+'</div>';
  if(m==='r'&&ok)h+='<div class="fr97"><label>'+T('From','నుండి','से')+'<select data-am97="'+id+'.a">'+opts(id,x.a)+'</select></label><label>'+T('To','వరకు','तक')+'<select data-am97="'+id+'.b">'+opts(id,x.b)+'</select></label></div>';
  return h+'<p class="mn97">'+lab(id)+' · '+T('about ','సుమారు ','लगभग ')+mi(min(id))+'</p></div>'}
 function set(id,x){var a=st();if(x)a[id]=x;else delete a[id];if(!A.dr){sv();var h=S.hd86&&S.hd86[tdy()];if(h)Object.keys(h).forEach(function(k){delete h[k][id==='v'?'f':id]})}}
 A8.am97=function(s,p){var a=String(s).split('.'),id=a[0];if(a[1]==='m'){if(a[2]==='w')set(id,null);else if(a[2]==='p')set(id,{p:'dhy'});else{var go=function(){set(id,{a:1,b:2,c:id==='v'?108:LB[id].length});A.re()};if(load(id,go))go();return false}}else if(a[1]==='p')set(id,{p:a[2]});A.re();return false};
 D.addEventListener('change',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-am97');if(!k)return;var a=k.split('.'),x=Object.assign({},get(a[0]));x[a[1]]=+e.target.value;if(x.b<x.a){if(a[1]==='a')x.b=x.a;else x.a=x.b}set(a[0],x);A.re()});
 /* ---- on Home ---- */
 var OP='';A8.amo=function(id){OP=id;A.re=draw;draw();return false};
 function draw(){var x=K9.items().filter(function(y){return y.id===OP})[0],y=$('#sh56 .p'),t=y?y.scrollTop:0;H.sheet('<div class="b hs75 v88s c97"><h2>'+(OP==='v'?T('Vishnu Sahasranamam','విష్ణు సహస్రనామం','विष्णु सहस्रनाम'):W.x62.nm(OP.slice(2)))+'</h2><p>'+T('How much each day?','రోజూ ఎంత?','रोज़ कितना?')+'</p>'+ed(OP)+'<button class="go66" data-m86="amx">✓ '+T('Done','సరే','हो गया')+'</button></div>');y=$('#sh56 .p');if(y)y.scrollTop=t}
 function $(q){return D.querySelector(q)}
 A8.amx=function(){H.shut();render();return false};
 A8.amg=function(id){B6.play1([{k:id==='v'?'f':id,n:1}]);return false};
 var nm=W.nm73;W.nm73=function(Q){Q=nm(Q);if(W.x67.st())Q.forEach(function(x){var a=!x.own&&get(x.id);if(a){x.g='data-m86="amg:'+x.id+'"';x.s=lab(x.id)+' · '+mi(min(x.id))}else if(x.id==='v')x.s=String(x.s).replace('35','40')});return Q};
 var i0=A8.i8;A8.i8=function(id){var r=i0.apply(this,arguments),b=$('#sh56 .i88 [data-m86="g8:d"]');if(b&&can(String(id)))b.insertAdjacentHTML('beforebegin','<button class="mr66" data-m86="amo:'+id+'">'+T('How much: ','ఎంత: ','कितना: ')+'<b>'+lab(id)+'</b> · '+T('change','మార్చు','बदलें')+' ›</button>');return r};
 var A=W.A97={dr:null,get:get,can:can,min:min,lab:lab,ed:ed,keys:keys,load:load,mi:mi,re:draw,PN:PN,L:L};
 /* the names of pages are needed for the words on Home when an amount is kept */
 Object.keys(S.am97||{}).forEach(function(id){if(id!=='v')load(id,function(){if(view==='home'&&!$('#sh56'))render()})});
 if(!FULL)fullLoad(function(){if(S.am97&&S.am97.v&&view==='home')render()});
})();
