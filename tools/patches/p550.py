# Build 550 (Guru Dev, owner's screenshot): checklist rows show at most 4 verse chips per line, then "+N" (no more two-line chip piles)
import sys
p='index-dev.html';s=open(p,encoding='utf-8').read()
s=s.replace('var APPV=549','var APPV=550',1)
a="function tckChips(L){return L.map(function(c){"
assert s.count(a)==1
s=s.replace(a,"function tckChips(L){var more=L.length>5?L.length-4:0;if(more)L=L.slice(0,4);return L.map(function(c){")
b="'<i class=\"nw\">'+d+'</i>'}).join('')}"
assert s.count(b)==1
s=s.replace(b,"'<i class=\"nw\">'+d+'</i>'}).join('')+(more?'<i class=\"tck-more\">+'+more+'</i>':'')}")
css="""/* b550 */ html body #app .tck i.tck-more{background:#fff6dc!important;color:#8a5a0a!important;border:1.5px dashed #d9a62e!important;font-weight:800}
"""
i=s.index('</style>');s=s[:i]+css+s[i:]
open(p,'w',encoding='utf-8').write(s);print('ok')
