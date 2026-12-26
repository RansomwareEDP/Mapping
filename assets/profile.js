/* Shared behaviour for every group and exchange profile: site menu, contents list, profile switcher, related groups.
   The All pages list is the same as PAGES in /index.html. */
(function(){
var PAGES=[
 ['Who is involved',[['Group profiles','groups','{g} ransomware groups: history, methods, live claims'],['Most wanted','most-wanted.html','People wanted, indicted or sanctioned'],['Lineage explorer','tools/ransomware-lineage-explorer.html','Who rebranded into whom'],['Group toolkits','tools/ransomware-toolkit-profiles-v2.html','The software each group uses']]],
 ['Money and servers',[['Exchange profiles','exchanges','{x} profiles of exchanges serving Russia/CIS networks'],['Exchange lineage explorer','tools/exchange-lineage-explorer.html','Which exchange replaced which'],['Hosting profiles','bphs','{b} bulletproof hosting providers'],['The enablement layer','enablement-layer.html','The commercial chain above those hosts']]],
 ['What pressure does',[['Takedown scoreboard','scoreboard.html','Operations scored on real effect'],['Reconstitution interval','reconstitution.html','How fast groups recover after a hit'],['Sanctions and indictments','tracker.html','Designations, indictments and seizures, with status'],['KPI tracker','kpi/','Is the pressure working? Six measures']]],
 ['Data and tools',[['Ecosystem map','map','The whole system on one screen'],['Data console','observatory','Search 30,000 victim claims since 2020'],['KRYSHA simulator','krysha.html','Try a disruption plan yourself']]],
 ['Read',[['Research Hub','','The full index, with how recent each item is'],['Library','library/','Framework documents and references'],['Monthly reports','library/#monthly','One summary for each month'],['Ecosystem modules','ransomware-edp-modules-v1.0.html','A deep dive on each part of the ecosystem']]],
 ['New to ransomware',[['Plain-language primer','ransomware-for-dummies-v1.0.html','Start here'],['Ransomware: an expos\u00e9','ransomware-expose-v1.0.html','A guided introduction for new analysts'],['End Krysha','https://endkrysha.com/','The stories and the people behind the data']]]];
var $=function(i){return document.getElementById(i)},el=function(t,x){var e=document.createElement(t);if(x!=null)e.textContent=x;return e};
PAGES.forEach(function(g){var p=el('div');p.append(el('h3',g[0]));g[1].forEach(function(r){var a=el('a',r[0]);a.href=/^https?:/.test(r[1])?r[1]:'/'+r[1];p.append(a)});$('pgrid').append(p)});
var btn=$('all'),pan=$('panel');function tog(o){pan.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.textContent=o?'Close':'All pages'}
btn.onclick=function(){tog(!pan.classList.contains('open'))};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pan.classList.contains('open')){tog(false);btn.focus()}});
document.addEventListener('click',function(e){if(!e.target.closest('header'))tog(false)});
/* contents list */
var sd=document.querySelector('.side details');if(sd&&innerWidth<=1000)sd.open=false;
var as=[].slice.call(document.querySelectorAll('.side nav a')),ss=as.map(function(a){return document.querySelector(a.getAttribute('href'))});
function spy(){var k=0;ss.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<160)k=i});as.forEach(function(a,i){a.classList.toggle('on',i===k)})}
addEventListener('scroll',spy,{passive:true});spy();
as.forEach(function(a){a.addEventListener('click',function(){if(innerWidth<=1000)sd.open=false})});
/* related groups, from groups-data.js */
var G=window.GROUPS||[],me=(location.pathname.split('/').pop()||'').replace(/\.html$/,''),cur=G.filter(function(g){return g.slug===me})[0],rel=$('related');
if(cur&&rel){var r=(cur.related||[]).map(function(s){return G.filter(function(g){return g.slug===s})[0]}).filter(Boolean);if(r.length){rel.append(el('span','Related profiles'));r.forEach(function(g){var a=el('a',g.name);a.href=g.slug;rel.append(a)});rel.hidden=false}}
})();
