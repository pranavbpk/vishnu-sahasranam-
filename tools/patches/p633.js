/* ===== b633 ===== */
/* b633 (23 Dec 2026). Owner's list, stotras: wide pictures (part of the painting fills the width, FY33 = how far down; tap = whole);
   one text colour, every line has its number and its end mark (। and ॥ 6 ॥); Chant along keeps the whole verse still and only the
   marker moves (no flashing), says "Line 2 of 4", can start from the beginning; Nārāyaṇa Kavacham has its opening and closing
   pages and says who is speaking. Code is inside b620. */
var FY33={hc:{d1:4,d3:11,c1:16,c2:6,c3:5,c4:17,c5:1,c6:4,c7:8,c8:3,c9:10,c10:5,c11:12,c12:9,c13:27,c14:40,c15:13,c16:48,c17:52,c18:16,c19:8,c20:4,c21:28,c22:3,c23:5,c24:4,c25:14,c26:6,c27:36,c28:14,c29:8,c30:9,c31:22,c32:5,c33:10,c34:10,c35:6,c36:6,c37:26,c38:8,c39:5,c40:12},
 nk:{0:28,1:22,2:8,3:10,4:8,5:1,6:4,7:100,8:12,9:12,10:10,11:10,12:8,13:14,14:8,15:14,16:3,18:4,19:55,23:14,24:6,25:14,26:12,27:12,28:10,29:22,30:4,31:6,32:18,33:28,34:4,35:18,36:3,37:14,38:14,39:18,40:30,41:12,42:14}};
(function(){
 if(!S.m633){S.m633=1;delete S.cw32;sv()}
 var c=document.createElement('style');c.id='b633css';c.textContent=
  /* pictures */
  '#b20tp img.t20-i.w33{display:block!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;aspect-ratio:var(--ar)!important;object-fit:cover!important;object-position:50% var(--fy)!important;border-radius:14px!important;margin:0!important;cursor:zoom-in}'
  +'#b20tp .t20-g img.t20-i.w33{border-radius:0!important}'
  /* a line: number · text · end mark */
  +'#b20tp .r33{display:flex!important;align-items:flex-start;gap:9px}#b20tp .t20-v .t20-l.r33{padding:7px 4px 7px 2px!important;margin:0!important;text-indent:0!important;border-top:0!important;border-radius:10px}#b20tp .t20-v .t20-l.r33+.t20-l.r33{border-top:1px solid #efe0bd!important}#b20tp .t20-v .t20-l.r33::before{content:none!important}'
  +'#b20tp .x33{flex:1;min-width:0;overflow-wrap:anywhere}#b20tp .n33{flex:none;width:23px;height:23px;margin-top:.22em;border-radius:50%;border:1.5px solid #d9a62e;background:#fff3d6;color:#7a1f2b;font:800 13px/20px system-ui,-apple-system,sans-serif;text-align:center;box-sizing:border-box}'
  +'#b20tp .e33{font-style:normal;font-weight:800;color:#a8720c;white-space:nowrap}#b20tp .o31-ls .r33+.r33{border-top:1px solid #efe0bd;margin-top:5px;padding-top:3px}#b20tp .o31-ls .n33{margin-top:9px}'
  +'#b20tp .w33:not(img){display:inline-block;margin-left:7px;padding:0!important;background:none!important;font:500 13px/1.3 system-ui,-apple-system,sans-serif!important;color:#6b5443!important}'
  /* chant along */
  +'#b20tp .c33h{display:flex;align-items:center;gap:8px;min-height:32px;margin:0 0 7px;border-radius:12px}#b20tp .c33h b{flex:1;min-width:0;font-size:1.15rem;color:#7a1f2b}#b20tp .c33n{flex:none;padding:3px 12px;border-radius:99px;background:#0f6b6b;color:#fff;font:700 14px/1.5 system-ui,-apple-system,sans-serif;font-variant-numeric:tabular-nums}'
  +'#b20tp .c33h.nw33{animation:nw33 1.8s ease-out}@keyframes nw33{0%,45%{background:#ffe08a;box-shadow:0 0 0 7px #ffe08a}100%{background:transparent;box-shadow:0 0 0 7px transparent}}'
  +'#b20tp .c33p{overflow:hidden;border-radius:14px;margin-bottom:8px;display:flex}#b20tp .c33p:empty{display:none}#b20tp.chant .c33p img.t20-i{flex:1;width:100%!important;max-width:none!important;max-height:none!important;height:auto!important;min-height:0;object-fit:cover!important;border-radius:14px!important;margin:0!important}'
  +'#b20tp .k33{padding:6px;margin-bottom:8px!important;font-size:var(--f)}#b20tp .l33{padding:8px 8px 8px 7px;border-radius:12px;border-left:5px solid transparent;font:600 var(--f33,var(--f))/1.42 "Noto Serif Telugu","Tiro Devanagari Sanskrit",system-ui,serif;color:#4a3426;cursor:pointer;transition:background .25s,border-color .25s}#b20tp.lat .l33{font-family:system-ui,-apple-system,sans-serif}#b20tp .l33+.l33{margin-top:3px}'
  +'#b20tp .l33.on{background:#ffe9a8;border-left-color:#c2410c;color:#5a1520}#b20tp .l33.on .n33{background:#7a1f2b;border-color:#7a1f2b;color:#fff}#b20tp .l33.od{color:#7d6a55}#b20tp .l33.od .n33{background:#e2f1ee;border-color:#0f6b6b;color:#0b5050}'
  +'#b20tp.chant .p26+.p26{padding-left:0}#b20tp .k33 .t24-s{margin:4px 0 6px 6px}'
  +'#b20tp .t20-b .c32{gap:7px;flex-wrap:nowrap}#b20tp .t20-b .c32 button{padding:0 10px;font-size:13.5px;white-space:nowrap}@media(max-width:379px){#b20tp .t20-b .c32{gap:5px}#b20tp .t20-b .c32 button{padding:0 7px;font-size:12.5px}}'
  +'@media(prefers-reduced-motion:reduce){#b20tp .c33h.nw33{animation:none}#b20tp .l33{transition:none}}'
  /* Revise: one line */
  +'#app .b14rv.lg{white-space:nowrap;flex-wrap:nowrap}#app .b14rv.lg>span:last-child{overflow:hidden;text-overflow:ellipsis}';
 document.head.appendChild(c);
})();
