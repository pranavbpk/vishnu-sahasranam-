/* b615 (18 Dec 2026, afternoon). Owner: use the Gemini pictures he sent (G and F sharper, seven new designs P–V), and regroup the ways to chant in Learn. */
(function(){
function T(en,te,hi){return S.lang==='te'?te:S.lang==='hi'?hi:en}
/* 1 names in Settings › Home top design */
GX4.push(['gxP','P · Lotus lake ✨ new'],['gxQ','Q · Palm-leaf scroll ✨ new'],['gxR','R · Garuḍa on the right ✨ new'],['gxS','S · Temple arch ✨ new'],['gxT','T · Peacock circle ✨ new'],['gxU','U · Temple tower ✨ new'],['gxV','V · Lotus and feathers ✨ new']);
/* 2 Learn: the same rows, grouped by what you want to do. Nothing is removed.
   LEARN BY HEART (as before) · CHANT WITH THE GURU (Parayanam, Chant along with the book) · READ BY MYSELF (Read on my own, The full chant) · GO DEEPER starts with Meanings */
function grp(){if(view!=='home'||HT!=='lib'||OWNP||LP)return;var app=document.getElementById('app');if(!app||app.querySelector('.b15g'))return;
 var par=app.querySelector('.lpar'),cab=app.querySelector('.lrow[data-b10="cab"]'),q=function(a,v){return app.querySelector('.lrow[data-act="'+a+'"]'+(v?'[data-v="'+v+'"]':''))};
 var full=q('fcread2'),own=q('lpopen','scr'),mean=q('lpopen','mean'),sto=q('lpopen','sto');if(!par||!cab||!full||!own)return;
 var hd=par.previousElementSibling;if(!hd||!hd.classList.contains('hh'))return;
 hd.textContent=T('CHANT WITH THE GURU','గురువుతో కలిసి పఠించండి','गुरु के साथ पाठ');hd.classList.add('notr');
 var box=full.parentNode;box.insertAdjacentHTML('beforebegin','<div class="hh notr b15g">'+T('READ BY MYSELF','నేనే చదువుతాను','खुद पढ़ूँ')+'</div>');box.insertBefore(own,full);
 if(mean&&sto)sto.parentNode.insertBefore(mean,sto)}
var _r=render;render=function(){var r=_r.apply(this,arguments);try{grp()}catch(e){console.log(e)}return r};
var st=document.createElement('style');st.id='b15css';st.textContent=
'.n14.l .n14-t{align-items:flex-start;text-align:left}.n14.l{padding:0 10px 0 12px;gap:10px}.n14.m{padding:0}.n14.m>img,.n14.m .n14-a{display:none!important}'+
/* Telugu letters hang low: never cut them */
'#app .n14 .n14-t b{overflow:visible!important;line-height:1.5!important;margin:-4px 0 -1px!important}'+
'#app .lpar+.b10-lr{margin-top:10px}';
document.head.appendChild(st);
render(1);
})();
