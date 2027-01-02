(function(){
var D=window.DATA, app=document.getElementById('app');
document.getElementById('upd').textContent=D.updated;
(function(){var M=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function fmt(iso){var d=new Date(iso);if(isNaN(d))return null;
var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',day:'numeric',month:'numeric',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true});
var p=f.formatToParts(d),g=function(t){var x=p.filter(function(y){return y.type===t})[0];return x?x.value:''};
var mi=parseInt(g('month'),10);if(!mi||mi<1||mi>12)return null;
var ap=(g('dayPeriod')||'').toLowerCase().indexOf('p')>-1?'م':'ص';
return parseInt(g('day'),10)+' '+M[mi-1]+' '+g('year')+'، '+parseInt(g('hour'),10)+':'+g('minute')+' '+ap+' (القاهرة)';}
try{fetch('https://api.github.com/repos/kamel-projects-hq/kamel-projects-hq.github.io/commits?path=data.js&per_page=1',{headers:{'Accept':'application/vnd.github+json'}}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j[0]||!j[0].commit)return;var s=fmt(j[0].commit.committer.date);if(s)document.getElementById('upd').textContent=s;}).catch(function(){});}catch(e){}})();
var HUBURL='https://kamel-projects-hq.github.io/',REPO='https://github.com/kamel-projects-hq/kamel-projects-hq.github.io';
D.projects.push({id:'hub',title:'موقع متابعة المشاريع (الموقع ده)',short:'الموقع اللي بتتابع منه كل المشاريع واللينكات والمهام في مكان واحد.',status:'live',date:'29 نوفمبر',
 summary:'ده الموقع اللي انت فيه. كل لينك وكل مشروع وكل مهمة هنا. مفيش فيه أي باسورد أو مفتاح.',
 stages:[{n:'أول نسخة بالمشاريع والمراحل',d:true},{n:'قسم الروابط والسيرفرات',d:true},{n:'نسخة أسهل وأسرع للموبايل مع بحث',d:true}],
 timeline:[['29 نوفمبر','الموقع اتعمل على جيت هاب. اتضاف قسم الروابط والسيرفرات. بعدها اتعمل أسهل للموبايل: بحث، أزرار فتح ونسخ، وكل اللينكات جوه كل مشروع.']],
 next:[],feedback:[],accounts:['gh-hq']});
window.LINKS=window.LINKS||{};window.QUICK=window.QUICK||{};
window.LINKS.hub=[['مباشر (لايف)','الموقع ده',HUBURL],['الريبو','ريبو الموقع على جيت هاب (الكود وتاريخ كل تعديل)',REPO],['الريبو','تاريخ التعديلات (للرجوع لنسخة قديمة)',REPO+'/commits/main']];
window.QUICK.hub=[['الريبو',REPO]];
D.projects.forEach(function(p){p.links=(window.LINKS[p.id]||[]).slice()});
var TAG={wait:'منتظر كامل',todo:'علينا',done:'خلصت',info:'معلومة',paused:'موقوف'};
var ORDER=['wait','todo','paused','info','done'];
var GK={'مباشر (لايف)':['live','لايف'],'نسخة الاختبار':['test','تجربة'],'الدرايف (الأرشيف)':['drv','درايف'],'شرح وتقارير':['doc','شرح'],'الريبو':['repo','ريبو'],'أدوات':['tool','أداة'],'شرح':['doc','شرح']};
var TOOL={cf:['Cloudflare','https://dash.cloudflare.com/'],supa:['Supabase','https://supabase.com/dashboard'],'gdrive-sa':['Google Drive','https://drive.google.com/'],'gh-eg':['GitHub','https://github.com/'],'gh-peak':['GitHub','https://github.com/'],'gh-hq':['GitHub','https://github.com/'],'gmail-sa':['Gmail','https://mail.google.com/'],'gmail-1995':['Gmail','https://mail.google.com/'],'gmail-peak':['Gmail','https://mail.google.com/'],zoho:['Zoho Mail','https://mail.zoho.com/'],fb:['Facebook','https://www.facebook.com/'],li:['LinkedIn','https://www.linkedin.com/'],gemini:['Gemini','https://gemini.google.com/'],shop:['Shopify','https://admin.shopify.com/']};
var RESP={'منيو هليوبوليس':'hel-menu','HR هليوبوليس':'hel-hr','البورتفوليو':'portfolio','متابعة المشاريع':'hub','Peak':'peak'};
function resUrl(n){if(/^[\w-]+\.pages\.dev$/.test(n))return 'https://'+n+'/';if(/^kamel-projects-hq\.github\.io$|^kamelelshenawyeg\.github\.io$/.test(n))return 'https://'+n+'/';if(n==='peakmarketingco.github.io/peak-site')return 'https://'+n+'/';return null}
function resPid(p){if(RESP[p])return RESP[p];if(/^منيو هليوبوليس/.test(p))return 'hel-menu';return null}
var RESITEMS=[];(window.RES?window.RES.groups:[]).forEach(function(g){g.items.forEach(function(x){x.url=resUrl(x.n);x.pid=resPid(x.p);RESITEMS.push(x)})});
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function add(p,c){p.appendChild(c);return c}
function ext(a,u){a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a}
function host(u){return u.replace(/^https?:\/\//,'').replace(/\/$/,'')}
var SVG='http://www.w3.org/2000/svg';
function ic(n,c){var s=document.createElementNS(SVG,'svg');s.setAttribute('class','i'+(c?' '+c:''));s.setAttribute('aria-hidden','true');var u=document.createElementNS(SVG,'use');u.setAttribute('href','#i-'+n);s.appendChild(u);return s}
function btnIc(p,n,t,c){var b=add(p,el('button',c||'btn'));b.type='button';b.appendChild(ic(n));if(t)add(b,el('span',null,t));return b}
function toast(t){var o=document.getElementById('toast');if(!o){o=el('div');o.id='toast';o.setAttribute('role','status');document.body.appendChild(o)}o.textContent=t;o.className='show';clearTimeout(o._t);o._t=setTimeout(function(){o.className=''},1700)}
function copy(u,btn){var done=function(){toast('اتنسخ');if(btn){btn.classList.add('ok');var u2=btn.querySelector('use');var o=u2&&u2.getAttribute('href');if(u2)u2.setAttribute('href','#i-ok');setTimeout(function(){btn.classList.remove('ok');if(u2)u2.setAttribute('href',o)},1400)}};
 var ok=false;try{var t=document.createElement('textarea');t.value=u;t.setAttribute('readonly','');t.style.position='fixed';t.style.top='0';t.style.opacity='0';document.body.appendChild(t);t.focus();t.select();t.setSelectionRange(0,u.length);ok=document.execCommand('copy');document.body.removeChild(t)}catch(e){ok=false}
 if(ok){done();return}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(done,function(){toast('انسخ يدوي')})}else toast('انسخ يدوي')}
function cpBtn(p,u){var b=add(p,el('button','ib cp'));b.type='button';b.setAttribute('aria-label','نسخ اللينك');b.appendChild(ic('cpy'));b.onclick=function(e){e.stopPropagation();copy(u,b)};return b}
var GROUPS={'مباشر (لايف)':['live','لايف','link'],'نسخة الاختبار':['test','اختبار','flask'],'الدرايف (الأرشيف)':['drv','درايف','flr'],'شرح وتقارير':['doc','شرح','doc'],'شرح':['doc','شرح','doc'],'الريبو':['repo','ريبو','code'],'أدوات':['tool','أدوات','tool']};
function linkRow(title,url,gk){var g=GROUPS[gk]||['doc','','doc'];var r=el('div','lr');var a=add(r,el(url?'a':'div','lt'));if(url)ext(a,url);
 var ico=add(a,el('span','ico t-'+g[0]));ico.appendChild(ic(g[2]));var tx=add(a,el('span','tx'));add(tx,el('b',null,title));if(url)add(tx,el('small','ltr',host(url)));
 if(url){cpBtn(r,url)}return r}
function projLinks(p){var seen={},out=[];
 function nk(u){return u.replace(/\/$/,'')}
 p.links.forEach(function(l){if(l[2]){if(seen[nk(l[2])])return;seen[nk(l[2])]=1}out.push(l)});
 RESITEMS.forEach(function(x){if(x.pid===p.id&&x.url&&!seen[nk(x.url)]){seen[nk(x.url)]=1;out.push([x.e==='live'?'مباشر (لايف)':x.e==='sandbox'?'نسخة الاختبار':'الدرايف (الأرشيف)',x.w+' ('+x.n+')',x.url])}});
 var ts={};p.accounts.forEach(function(k){var t=TOOL[k];if(t&&!ts[t[1]]&&!seen[nk(t[1])]){ts[t[1]]=1;out.push(['أدوات','فتح '+t[0]+' (لوحة الحساب)',t[1]])}});
 var GO=['مباشر (لايف)','نسخة الاختبار','الريبو','الدرايف (الأرشيف)','شرح وتقارير','شرح','أدوات'];
 out=out.map(function(l,i){return [l,i]}).sort(function(a,b){var x=GO.indexOf(a[0][0]),y=GO.indexOf(b[0][0]);return (x<0?9:x)-(y<0?9:y)||a[1]-b[1]}).map(function(a){return a[0]});
 return out}
function linkList(list){var box=el('div','group'),cur=null;list.forEach(function(l){if(l[0]!==cur){cur=l[0];add(box,el('div','gl',cur))}add(box,linkRow(l[1],l[2],l[0]))});return box}
function prog(p){var n=p.stages.length,d=p.stages.filter(function(s){return s.d}).length;return {n:n,d:d,pct:Math.round(100*d/n)}}
function chip(s){return el('span','chip s-'+s,D.statusLabels[s])}
function ring(p){var pr=prog(p),r=el('div','ring');r.style.setProperty('--p',pr.pct);var s=add(r,el('span',null,pr.d+'/'+pr.n));r.setAttribute('aria-label',pr.pct+'%');return r}
function akey(proj,task){return 'ansdone:'+proj+':'+task.slice(0,40)}
function isDone(proj,task){try{return !!localStorage.getItem(akey(proj,task))}catch(e){return false}}
function doneAns(proj,task){try{return localStorage.getItem(akey(proj,task))||''}catch(e){return ''}}
function answeredHere(p){return p.next.filter(function(t){return t.s==='wait'&&isDone(p.id,t.t)})}
function waitCount(p){return p.next.filter(function(t){return t.s==='wait'&&!isDone(p.id,t.t)}).length}
function allWaits(){var o=[];D.projects.forEach(function(p){p.next.forEach(function(t){if(t.s==='wait'&&!isDone(p.id,t.t))o.push([p,t])})});return o}
function sectionTitle(w,t,extra){var h=add(w,el('div','sec'));add(h,el('h2',null,t));if(extra)h.appendChild(extra);return h}
/* ===== answer sheet ===== */
var SH=null;
function getSheet(){if(SH)return SH;var bd=el('div','sheetbd');bd.id='sheetbd';var s=el('div','sheet');s.id='sheet';s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');s.setAttribute('aria-label','اكتب إجابتك');
 s.innerHTML='<div class="grab"></div><div class="shp"></div><h3 class="shq"></h3><div class="opts" role="radiogroup" aria-label="اختيارات جاهزة"></div><textarea rows="3" placeholder="أو اكتب إجابة تانية هنا" aria-label="الإجابة"></textarea><input type="text" class="shl" placeholder="لينك أو اسم ملف (اختياري)" aria-label="لينك أو ملف"><div class="warn"></div><div class="shfoot"><div class="shm" role="status"></div><div class="shb"></div></div>';
 s.querySelector('.warn').appendChild(ic('lck'));s.querySelector('.warn').appendChild(el('span',null,'ممنوع تكتب هنا باسورد أو كود تحقق أو مفتاح. اكتب الإجابة بس.'));
 var sb=btnIc(s.querySelector('.shb'),'snd','ابعت','btn pri go');var cb=add(s.querySelector('.shb'),el('button','btn soft','إلغاء'));cb.type='button';
 document.body.appendChild(bd);document.body.appendChild(s);
 bd.onclick=closeSheet;cb.onclick=closeSheet;document.addEventListener('keydown',function(e){if(e.key==='Escape'&&s.classList.contains('open'))closeSheet()});
 var sy=null,dy=0;var g=s.querySelector('.grab');g.addEventListener('touchstart',function(e){sy=e.touches[0].clientY;dy=0;s.style.transition='none'},{passive:true});
 g.addEventListener('touchmove',function(e){if(sy==null)return;dy=Math.max(0,e.touches[0].clientY-sy);s.style.transform='translateY('+dy+'px)'},{passive:true});
 g.addEventListener('touchend',function(){s.style.transition='';s.style.transform='';if(dy>90)closeSheet();sy=null});
 SH={s:s,bd:bd,t:s.querySelector('textarea'),l:s.querySelector('.shl'),m:s.querySelector('.shm'),o:s.querySelector('.opts'),go:sb,p:s.querySelector('.shp'),q:s.querySelector('.shq')};return SH}
function closeSheet(){if(!SH)return;SH.s.classList.remove('open');SH.bd.classList.remove('open');document.body.classList.remove('noscroll');if(SH.from)try{SH.from.focus()}catch(e){}}
function renderOpts(h,task){var o=h.o;o.innerHTML='';var L=(window.optsFor?window.optsFor(task):[]);L.forEach(function(x){var b=add(o,el('button','opt'));b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');add(b,el('b',null,x[0]));add(b,el('span',null,x[1]));b.onclick=function(){var on=h.sel&&h.sel[0]===x[0];h.sel=on?null:x;[].forEach.call(o.children,function(c){var a=c===b&&!on;c.classList.toggle('on',a);c.setAttribute('aria-checked',a)});h.m.className='shm';h.m.textContent=on?'':'اختارته. دوس «ابعت» عشان يوصلنا.'}})}
function openSheet(task,proj,from){var h=getSheet(),key='ans:'+proj+':'+task.slice(0,40);
 var P=(D.projects.filter(function(x){return x.id===proj})[0]||{}).title||proj;
 h.from=from;h.p.textContent=P;h.q.textContent=task;h.m.textContent='';h.m.className='shm';h.go.disabled=false;h.l.value='';h.sel=null;renderOpts(h,task);
 try{h.t.value=localStorage.getItem(key)||''}catch(e){h.t.value=''}
 h.t.oninput=function(){try{localStorage.setItem(key,h.t.value)}catch(e){}};
 h.go.onclick=function(){var txt=h.t.value.trim(),sel=h.sel,ans=sel?sel[0]+(txt?' | '+txt:''):txt;if(!ans&&!h.l.value.trim()){h.m.textContent='اكتب إجابة الأول.';return}
  if(/(password|passcode|باسورد|كلمة السر|كلمة المرور|كود التحقق)\s*[:=]/i.test(txt+' '+h.l.value)){h.m.textContent='شكلك كاتب باسورد أو كود. امسحه واكتب الإجابة بس.';return}
  var body='المشروع: '+P+'\nالمهمة: '+task+'\n\nالإجابة:\n'+ans+'\n\nلينك/ملف: '+(h.l.value.trim()||'-');
  h.go.disabled=true;h.m.textContent='بيتبعت...';h.m.className='shm';
  function fallback(){var to=['kamelelshenawy.sa','gmail.com'].join('@');h.go.disabled=false;h.m.textContent='الإرسال التلقائي مش شغال. هيفتح تطبيق الإيميل جاهز، دوس إرسال.';location.href='mailto:'+to+'?subject='+encodeURIComponent('رد من موقع المشاريع: '+P)+'&body='+encodeURIComponent(body)}
  var fd=new URLSearchParams();fd.append('entry.1832903135',P);fd.append('entry.196556249',task);fd.append('entry.1378757390',ans);fd.append('entry.184413905',h.l.value.trim()||'-');
  fetch('https://docs.google.com/forms/d/e/1FAIpQLScG8vbkywKj4M9GYQ69vM6sXbP0qR0ss1sr68ouuQk0fExlZw/formResponse',{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:fd.toString()}).then(function(){
   try{localStorage.removeItem(key);localStorage.setItem(akey(proj,task),ans)}catch(e){}
   h.m.textContent='تم ✓ ردك اتبعت واتسجل. الكارت اتشال من «مستني ردك».';h.m.className='shm okm';
   h.t.value='';h.l.value='';h.sel=null;h.go.disabled=true;
   setTimeout(function(){closeSheet();route();},1100)}).catch(fallback)};
 h.bd.classList.add('open');h.s.classList.add('open');document.body.classList.add('noscroll');setTimeout(function(){try{h.t.focus({preventScroll:true})}catch(e){}},260)}
function answerBtn(p,task,proj,cls){var b=btnIc(p,'edit','جاوب هنا',cls||'btn soft sm');b.onclick=function(e){e.preventDefault();e.stopPropagation();openSheet(task,proj,b)};return b}
/* ===== pages ===== */
function greet(){var h=new Date().getHours();return h<5?'سهران يا كامل':h<12?'صباح الخير يا كامل':h<18?'يومك سعيد يا كامل':'مساء الخير يا كامل'}
function today(){try{return new Date().toLocaleDateString('ar-EG-u-nu-latn',{weekday:'long',day:'numeric',month:'long'})}catch(e){return ''}}
function projCard(p){var a=el('a','card proj press');a.href='#/p/'+p.id;a.appendChild(ring(p));var c=add(a,el('div','pc'));add(c,el('h3',null,p.title));var m=add(c,el('div','pm'));m.appendChild(chip(p.status));var wc=waitCount(p);if(wc)add(m,el('span','chip s-wait','مستني ردك '+wc));
 add(c,el('p','sub',p.short));var go=add(a,el('span','go'));go.appendChild(ic('chev'));return a}
function home(){
  var w=el('div','page');add(w,el('div','kick',today()));add(w,el('h1',null,greet()));
  var ws=allWaits();
  if(ws.length){var hero=add(w,el('div','hero'));var track=add(hero,el('div','htrack'));
    ws.slice(0,5).forEach(function(x,i){var c=add(track,el('div','hcard'));var tag=add(c,el('span','tag'));tag.appendChild(ic('clk'));add(tag,el('span',null,'مستني ردك · '+ws.length));add(c,el('div','hq',x[1].t));add(c,el('div','sub',x[0].title));var row=add(c,el('div','hrow'));answerBtn(row,x[1].t,x[0].id,'btn dark');var l=add(row,el('a','lnk','كل المهام'));l.href='#/tasks'});
    var dots=add(hero,el('div','dots'));var n=Math.min(5,ws.length);for(var i=0;i<n;i++)add(dots,el('b',i?'':'on'));
    track.addEventListener('scroll',function(){var tr=track.getBoundingClientRect(),mid=tr.left+tr.width/2,i=0,best=1e9;[].forEach.call(track.children,function(c,k){var r=c.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-mid);if(d<best){best=d;i=k}});[].forEach.call(dots.children,function(d,k){d.className=k===i?'on':''})},{passive:true})}
  else add(w,el('div','card allclear','مفيش حاجة مستنية ردك دلوقتي. كله ماشي.'));
  sectionTitle(w,'مشاريعك',null);
  var g=add(w,el('div','stack'));D.projects.forEach(function(p){g.appendChild(projCard(p))});
  if(D.others&&D.others.length){sectionTitle(w,'مشاريع تانية');var o=add(w,el('div','group'));D.others.forEach(function(x){var d=add(o,el('div','row'));var c=add(d,el('div'));add(c,el('b',null,x.t));add(c,el('div','sub',x.d))})}
  var n=add(w,el('a','lnk center','+ مشروع جديد'));n.href='#/new';var ex=add(w,el('a','lnk center','تصدير كل البيانات (JSON / CSV / طباعة)'));ex.href='#/export';
  return w}
var PTAB='stages';
function project(id,tab){
  var p=D.projects.filter(function(x){return x.id===id})[0],w=el('div','page');
  if(!p){add(w,el('h1',null,'المشروع مش موجود'));return w}
  var back=add(w,el('a','back'));back.href='#/';back.appendChild(ic('bck'));add(back,el('span',null,'المشاريع'));
  add(w,el('h1','ph',p.title));var r=add(w,el('div','prow'));r.appendChild(chip(p.status));add(r,el('span','sub','آخر تحديث: '+p.date));
  add(w,el('p','summ',p.summary));
  var qk=(window.QUICK||{})[p.id]||[];
  if(qk.length){var q=add(w,el('div','qrow'));qk.forEach(function(x){var a=ext(add(q,el('a','pill press')),x[1]);a.appendChild(ic('ext'));add(a,el('span',null,x[0]))})}
  var ws=p.next.filter(function(t){return t.s==='wait'&&!isDone(p.id,t.t)});
  if(ws.length){var wb=add(w,el('div','card waitc'));var h=add(wb,el('div','wh'));h.appendChild(ic('clk'));add(h,el('b',null,'مستني ردك ('+ws.length+')'));ws.forEach(function(t){var d=add(wb,el('div','wi'));add(d,el('div','wq',t.t));if(t.pa)add(d,el('div','ans pa','آخر رد وصل: '+t.pa));answerBtn(d,t.t,p.id)})}
  var dn=answeredHere(p);if(dn.length){var db=add(w,el('div','card'));var dh=add(db,el('div','wh'));dh.appendChild(ic('chk'));add(dh,el('b',null,'اتجاوب من هنا ('+dn.length+')'));dn.forEach(function(t){var d2=add(db,el('div','wi'));add(d2,el('div','wq',t.t));add(d2,el('div','ans','ردك: '+doneAns(p.id,t.t)))})}
  var L=projLinks(p),nl=L.filter(function(l){return l[2]}).length,rs=RESITEMS.filter(function(x){return x.pid===p.id});
  var tabs=[['stages','المراحل'],['links','الروابط',nl],['tasks','المهام',p.next.length],['log','السجل']];
  if(rs.length)tabs.push(['res','السيرفرات',rs.length]);if(p.accounts.length)tabs.push(['acc','الحسابات',p.accounts.length]);
  var seg=add(w,el('div','seg'));seg.setAttribute('role','tablist');var body=add(w,el('div','tabbody'));
  function show(k){PTAB=k;[].forEach.call(seg.children,function(b){var on=b.getAttribute('data-k')===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});body.innerHTML='';body.className='tabbody fade';void body.offsetWidth;var f=tabFns[k];f(body)}
  var tabFns={
   stages:function(c){var pr=prog(p);var card=add(c,el('div','card'));var bar=add(card,el('div','bar'));add(bar,el('i')).style.width=pr.pct+'%';add(card,el('div','sub bm',pr.d+' من '+pr.n+' مراحل خلصت'));var tl=add(card,el('div','steps'));var first=true;p.stages.forEach(function(s){var st=add(tl,el('div','step'));var cl='st'+(s.d?' d':(first?' t':' e'));if(!s.d)first=false;var d=add(st,el('div',cl));if(s.d)d.appendChild(ic('ok'));add(st,el('div','sn'+(s.d?'':' pend'),s.n))})},
   links:function(c){c.appendChild(linkList(L))},
   tasks:function(c){var ts=p.next.slice().sort(function(a,b){return ORDER.indexOf(a.s)-ORDER.indexOf(b.s)});if(!ts.length){add(c,el('div','empty','مفيش مهام دلوقتي.'));return}var g=add(c,el('div','group'));ts.forEach(function(t){var d=add(g,el('div','row'));add(d,el('span','tg t-'+t.s,TAG[t.s]));var tx=add(d,el('div'));add(tx,el('div','rt',t.t));if(t.a)add(tx,el('div','ans','ردك: '+t.a))})},
   log:function(c){var dn=p.next.filter(function(t){return t.a});if(dn.length){add(c,el('div','gl','ردودك (خلصت)'));var gd=add(c,el('div','group'));dn.forEach(function(t){var d=add(gd,el('div','row col'));add(d,el('b','when',t.ad||''));add(d,el('div','rt',t.t));add(d,el('div','ans','ردك: '+t.a))})}if(p.feedback.length){add(c,el('div','gl','تعليقاتك'));var g=add(c,el('div','group'));p.feedback.forEach(function(f){var d=add(g,el('div','row col'));add(d,el('b','when',f[0]));add(d,el('div','rt',f[1]))})}
     add(c,el('div','gl','اللي حصل بالترتيب'));var g2=add(c,el('div','group'));p.timeline.forEach(function(t){var d=add(g2,el('div','row col'));add(d,el('b','when',t[0]));add(d,el('div','rt',t[1]))})},
   res:function(c){rs.forEach(function(x){c.appendChild(resCard(x))})},
   acc:function(c){c.appendChild(accList(p.accounts))}};
  tabs.forEach(function(t){var b=add(seg,el('button',null));b.type='button';b.setAttribute('role','tab');b.setAttribute('data-k',t[0]);add(b,el('span',null,t[1]));if(t[2]!=null)add(b,el('em',null,String(t[2])));b.onclick=function(){show(t[0])}});
  show(tab&&tabFns[tab]?tab:'stages');
  return w}
function accList(keys){var g=el('div','stack');keys.forEach(function(k){var a=D.accounts[k];if(!a)return;var c=add(g,el('div','card acc'));var h=add(c,el('div','ah'));var l=add(h,el('span','logo',(a.service||'?').slice(0,2).toUpperCase()));var t=add(h,el('div'));add(t,el('b',null,a.service));add(t,el('div','sub ltr',a.who));
  if(TOOL[k]){var o=ext(add(h,el('a','ib')),TOOL[k][1]);o.setAttribute('aria-label','افتح '+TOOL[k][0]);o.appendChild(ic('ext'))}
  [['بتتستخدم فين',a.use],['آخر تغيير للباسورد',a.changed],['السر',a.sec||'محفوظ في الخزنة']].forEach(function(f){var r=add(c,el('div','kv'));add(r,el('span','k',f[0]));add(r,el('span','v',f[1]))})});return g}
function accounts(){var w=el('div','page');add(w,el('h1',null,'الحسابات'));
  var n=add(w,el('div','card lockc'));n.appendChild(ic('lck'));add(n,el('div',null,'أسماء الحسابات وفين بتتستخدم بس. الباسوردات والمفاتيح مش هنا ومش هتتكتب هنا أبدا. الإيميلات الكاملة مش مكتوبة عشان الموقع على رابط عام.'));
  w.appendChild(accList(Object.keys(D.accounts)));var ex=add(w,el('a','lnk center','تصدير كل البيانات (JSON / CSV / طباعة)'));ex.href='#/export';return w}
function linksPage(){var w=el('div','page');add(w,el('h1',null,'الروابط'));
  var tot=0;D.projects.forEach(function(p){tot+=projLinks(p).filter(function(l){return l[2]}).length});
  add(w,el('p','sub','لينكات كل مشروع في مكان واحد. اضغط يفتح، وزرار النسخ ينسخ. لينكات الدرايف بتفتح بحساب SA بس.'));
  D.projects.forEach(function(p){var L=projLinks(p);if(!L.length)return;var h=sectionTitle(w,p.title);var a=add(h,el('a','lnk','فتح'));a.href='#/p/'+p.id;w.appendChild(linkList(L))});return w}
function resCard(x){var EN={live:'لايف',sandbox:'اختبار',archive:'أرشيف'},ST={up:'شغال',down:'مش شغال',unk:'غير متفحص'};
  var c=el('div','card rescard');var h=add(c,el('div','rh'));var dot=add(h,el('i','sdot '+(x.s==='up'?'up':x.s==='down'?'down':'unk')));var t=add(h,el('div','rn'));add(t,el('b','ltr',x.n));add(t,el('div','sub',x.w));add(h,el('span','chip e-'+x.e,EN[x.e]));
  var det=add(c,el('div','det'));[['المشروع',x.p],['الحالة',ST[x.s]],['آخر فحص/نشر',x.d],['الخطة والتكلفة',x.c],['للرجوع (Rollback)',x.r]].forEach(function(f){var r=add(det,el('div','kv'));add(r,el('span','k',f[0]));add(r,el('span','v',f[1]))});
  var u=resUrl(x.n),ac=add(det,el('div','acts'));
  if(u){var o=ext(add(ac,el('a','btn soft sm')),u);o.appendChild(ic('ext'));add(o,el('span',null,'افتح'));var cb=btnIc(ac,'cpy','نسخ','btn soft sm');cb.onclick=function(){copy(u,cb)}}
  if(x.pid){var pl=add(ac,el('a','btn soft sm','المشروع'));pl.href='#/p/'+x.pid}
  h.onclick=function(){c.classList.toggle('open')};h.setAttribute('role','button');h.tabIndex=0;h.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();c.classList.toggle('open')}};
  return c}
function routines(w){var R=window.RES&&window.RES.routines;if(!R)return;
  sectionTitle(w,'المراجعة الدورية');var g=add(w,el('div','group'));add(g,el('div','gl','شغالة دلوقتي'));
  R.running.forEach(function(t){var d=add(g,el('div','row'));add(d,el('span','tg t-done','شغال'));add(d,el('div','rt',t))});
  add(g,el('div','gl','لسه متعملتش'));R.todo.forEach(function(t){var d=add(g,el('div','row'));add(d,el('span','tg t-wait','لسه'));add(d,el('div','rt',t))})}
function resPage(){var R=window.RES,w=el('div','page');add(w,el('h1',null,'السيرفرات'));
  var up=0,down=0,unk=0;RESITEMS.forEach(function(x){x.s==='up'?up++:x.s==='down'?down++:unk++});
  add(w,el('p','sub','الحالة من فحص حقيقي بتاريخ: '+R.checked+'.'));
  var b=add(w,el('div','card banner'+(down?' bad':'')));add(b,el('i','sdot '+(down?'down':'up')));var t=add(b,el('div'));add(t,el('b',null,down?(down+' مش شغال'):'كل اللي اتفحص شغال'));add(t,el('div','sub',up+' شغال من '+RESITEMS.length+(unk?' · '+unk+' غير متفحص':'')));
  add(w,el('div','note','مفيش مفاتيح ولا باسوردات ولا روابط داتا بيز هنا. أسماء ومعرفات بس. "غير مسجل" يعني المعلومة مش موجودة عندنا.'));
  routines(w);
  if(R.removed){var rb=add(w,el('div','card note2'));add(rb,el('span',null,R.removed.t+'.'));var o=ext(add(rb,el('a','btn soft sm')),R.removed.u);add(o,el('span',null,'افتح النسخة الاحتياطية'))}
  R.groups.forEach(function(g){sectionTitle(w,g.g);var s=add(w,el('div','stack'));g.items.forEach(function(x){s.appendChild(resCard(x))})});return w}
function taskCard(p,t,s){var c=el('div','card tcard');add(c,el('span','tg t-'+s,TAG[s]));add(c,el('div','tq',t.t));var a=add(c,el('a','sub lnk2',p.title));a.href='#/p/'+p.id;if(t.a)add(c,el('div','ans','ردك: '+t.a));if(t.pa&&s==='wait')add(c,el('div','ans pa','آخر رد وصل: '+t.pa));if(s==='wait')answerBtn(c,t.t,p.id,'btn soft');return c}
var TTAB='wait';
function tasks(){var w=el('div','page');add(w,el('h1',null,'المهام'));add(w,el('p','sub','كل اللي مستني رد منك أو علينا، من كل المشاريع.'));
  var map={};ORDER.forEach(function(s){map[s]=[];D.projects.forEach(function(p){p.next.forEach(function(t){if(t.s===s&&!(s==='wait'&&isDone(p.id,t.t)))map[s].push([p,t])})})});
  var tabs=[['wait','مستني ردك'],['todo','علينا'],['rout','الدورية'],['done','خلصت']];
  var seg=add(w,el('div','seg'));var body=add(w,el('div','tabbody'));
  function show(k){TTAB=k;[].forEach.call(seg.children,function(b){b.classList.toggle('on',b.getAttribute('data-k')===k)});body.innerHTML='';body.className='tabbody fade';void body.offsetWidth;
   if(k==='rout'){routines(body);return}
   var items=map[k];if(!items.length){add(body,el('div','empty',k==='wait'?'مفيش حاجة مستنية ردك. كله ماشي.':'مفيش حاجة هنا.'));return}
   var st=add(body,el('div','stack'));items.forEach(function(x){st.appendChild(taskCard(x[0],x[1],k))})}
  tabs.forEach(function(t){var b=add(seg,el('button',null));b.type='button';b.setAttribute('data-k',t[0]);add(b,el('span',null,t[1]));var n=t[0]==='rout'?((window.RES&&window.RES.routines)?window.RES.routines.running.length+window.RES.routines.todo.length:0):map[t[0]].length;add(b,el('em',null,String(n)));b.onclick=function(){show(t[0])}});
  show(TTAB);return w}
function newp(){var w=el('div','page');add(w,el('h1',null,'مشروع جديد'));add(w,el('p','sub','أي مشروع جديد بيتضاف هنا بنفس الشكل.'));
  var b=add(w,el('div','group'));['الاسم والوصف القصير.','الحالة: شغال، قيد التنفيذ، منتظر ردك، موقوف أو خطة.','المراحل (خلصت ولا لسه).','الخط الزمني: كل حاجة حصلت بتاريخها.','تعليقاتك بنصها وتاريخها.','الجاي: مهام منتظرة منك ومهام علينا.','كل الروابط تتحط جوه المشروع نفسه.'].forEach(function(x){add(b,el('div','row')).appendChild(el('div','rt',x))});
  add(w,el('div','note','المساعد بيضيف المشروع وبيتنشر لوحده. مفيش حاجة سرية بتتكتب فيه.'));return w}
function norm(s){return (s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
function search(q){var w=el('div','page');add(w,el('h1',null,'نتيجة البحث'));var n=norm(q).trim(),res=[];
  if(!n){add(w,el('div','empty','اكتب أي كلمة: اسم مشروع، لينك، مهمة، سيرفر...'));return w}
  function hit(s){return norm(s).indexOf(n)>-1}
  D.projects.forEach(function(p){
    if(hit(p.title+' '+p.short))res.push({k:'مشروع',t:p.title,u:'#/p/'+p.id,p:p});
    projLinks(p).forEach(function(l){if(hit(l[1]+' '+(l[2]||'')+' '+l[0]))res.push({k:'لينك',t:l[1],url:l[2],g:l[0],p:p,u:'#/p/'+p.id+'/links'})});
    p.next.forEach(function(t){if(hit(t.t))res.push({k:'مهمة',t:t.t,u:'#/p/'+p.id,p:p})});
    p.feedback.forEach(function(f){if(hit(f[1]))res.push({k:'تعليق',t:f[1].slice(0,120),u:'#/p/'+p.id,p:p})});
    p.accounts.forEach(function(k){var a=D.accounts[k];if(a&&hit(a.service+' '+a.use))res.push({k:'حساب',t:a.service+': '+a.use,u:'#/p/'+p.id,p:p})});
  });
  RESITEMS.forEach(function(x){if(hit(x.n+' '+x.w))res.push({k:'سيرفر',t:x.n+' · '+x.w,u:'#/resources'})});
  add(w,el('p','sub',res.length?('لقيت '+res.length+' نتيجة'):''));
  if(!res.length){add(w,el('div','empty','مفيش نتيجة. جرب كلمة تانية.'));return w}
  var bx=add(w,el('div','group'));
  res.slice(0,60).forEach(function(r){if(r.k==='لينك'&&r.url){var d=add(bx,el('div','sr'));d.appendChild(linkRow(r.t,r.url,r.g));var a=add(d,el('a','sp','في: '+r.p.title));a.href=r.u}
    else{var a2=add(bx,el('a','row press'));a2.href=r.u;add(a2,el('span','tg t-info',r.k));var c=add(a2,el('div','rt'));add(c,el('b',null,r.t));if(r.p&&r.k!=='مشروع')add(c,el('div','sub',r.p.title))}});
  return w}

/* ===== export ===== */
function exportData(){var R=window.RES||{};return {exported:new Date().toISOString(),site:HUBURL,updated:D.updated,note:'مفيش أسرار هنا: أسماء الحسابات وفين بتتستخدم بس.',
 projects:D.projects.map(function(p){return {id:p.id,title:p.title,status:D.statusLabels[p.status],date:p.date,summary:p.summary,stages:p.stages,tasks:p.next.map(function(t){return {text:t.t,state:TAG[t.s],answer:t.a||null,answered_on:t.ad||null,last_reply:t.pa||null}}),timeline:p.timeline,feedback:p.feedback,links:projLinks(p).map(function(l){return {group:l[0],title:l[1],url:l[2]||''}})}}),
 answers:D.projects.reduce(function(a,p){p.next.forEach(function(t){if(t.a)a.push({project:p.title,task:t.t,answer:t.a,date:t.ad||''})});return a},[]),
 servers:R.groups||[],routines:R.routines||null,accounts:Object.keys(D.accounts).map(function(k){var a=D.accounts[k];return {service:a.service,who:a.who,use:a.use,changed:a.changed||'',secret:a.sec||'محفوظ في الخزنة'}})}}
function csvCell(v){v=v==null?'':String(v);return '"'+v.replace(/"/g,'""')+'"'}
function exportCSV(){var X=exportData(),rows=[['النوع','المشروع','البند','الحالة','التفاصيل','اللينك']];
 X.projects.forEach(function(p){rows.push(['مشروع',p.title,p.title,p.status,p.summary,'']);p.stages.forEach(function(s){rows.push(['مرحلة',p.title,s.n,s.d?'خلصت':'لسه','',''])});p.tasks.forEach(function(t){rows.push(['مهمة',p.title,t.text,t.state,t.answer?'ردك: '+t.answer+(t.answered_on?' ('+t.answered_on+')':''):(t.last_reply?'آخر رد: '+t.last_reply:''),''])});p.timeline.forEach(function(t){rows.push(['تاريخ',p.title,t[0],'',t[1],''])});p.feedback.forEach(function(f){rows.push(['تعليق',p.title,f[0],'',f[1],''])});p.links.forEach(function(l){rows.push(['لينك',p.title,l.title,l.group,'',l.url])})});
 X.servers.forEach(function(g){g.items.forEach(function(x){rows.push(['سيرفر',x.p||'',x.n,x.s,(x.w||'')+' | '+(x.c||''),x.url||''])})});
 X.accounts.forEach(function(a){rows.push(['حساب','',a.service,a.who,a.use,''])});
 return '\ufeff'+rows.map(function(r){return r.map(csvCell).join(',')}).join('\r\n')}
function dl(name,text,type){try{var b=new Blob([text],{type:type}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},1500);return true}catch(e){return false}}
function exportPage(){var w=el('div','page expage');add(w,el('h1',null,'تصدير البيانات'));add(w,el('p','sub','كل بيانات الموقع في ملف واحد، في أي وقت. بيتعمل من اللي على موبايلك دلوقتي وبيشتغل من غير نت. مفيش أي باسورد أو مفتاح فيه.'));
 var c=add(w,el('div','card exc'));var st=add(c,el('div','shm','')),stamp=function(){return new Date().toISOString().slice(0,10)};
 var b1=btnIc(c,'doc','نزّل JSON (كل حاجة)','btn pri');b1.type='button';b1.onclick=function(){st.textContent=dl('kamel-projects-'+stamp()+'.json',JSON.stringify(exportData(),null,2),'application/json')?'اتنزل ✓ شوفه في التحميلات':'مقدرتش أنزل. جرب الطباعة.';st.className='shm okm'};
 var b2=btnIc(c,'doc','نزّل CSV (يفتح في إكسل)','btn soft');b2.type='button';b2.onclick=function(){st.textContent=dl('kamel-projects-'+stamp()+'.csv',exportCSV(),'text/csv;charset=utf-8')?'اتنزل ✓ شوفه في التحميلات':'مقدرتش أنزل. جرب الطباعة.';st.className='shm okm'};
 var b3=btnIc(c,'doc','اطبع أو احفظ PDF','btn soft');b3.type='button';b3.onclick=function(){window.print()};
 var X=exportData();var pr=add(w,el('div','prn'));add(pr,el('h2',null,'نسخة مقروءة (آخر تحديث: '+X.updated+')'));
 X.projects.forEach(function(p){var s=add(pr,el('section','pj'));add(s,el('h3',null,p.title+' · '+p.status));add(s,el('p',null,p.summary));
  add(s,el('h4',null,'المراحل'));var u=add(s,el('ul'));p.stages.forEach(function(x){add(u,el('li',null,(x.d?'✓ ':'○ ')+x.n))});
  if(p.tasks.length){add(s,el('h4',null,'المهام'));var u2=add(s,el('ul'));p.tasks.forEach(function(t){add(u2,el('li',null,'['+t.state+'] '+t.text+(t.answer?' ← ردك: '+t.answer:'')+(t.last_reply?' (آخر رد: '+t.last_reply+')':'')))})}
  add(s,el('h4',null,'اللي حصل'));var u3=add(s,el('ul'));p.timeline.forEach(function(t){add(u3,el('li',null,t[0]+': '+t[1]))});
  var ls=p.links.filter(function(l){return l.url});if(ls.length){add(s,el('h4',null,'الروابط'));var u4=add(s,el('ul','ltr'));ls.forEach(function(l){add(u4,el('li',null,l.title+' - '+l.url))})}});
 add(pr,el('h3',null,'الحسابات (الأسماء بس)'));var ua=add(pr,el('ul'));X.accounts.forEach(function(a){add(ua,el('li',null,a.service+' - '+a.who+': '+a.use))});
 return w}
/* ===== shell ===== */
var inp=document.getElementById('q');
inp.addEventListener('input',function(){var v=inp.value;if(v.trim()){var nh='#/s/'+encodeURIComponent(v);if(location.hash!==nh)history.replaceState(null,'',nh);route()}else{history.replaceState(null,'','#/');route()}});
var lastKey='';
function route(){closeSheet();
  var h=location.hash||'#/',m=h.match(/^#\/p\/([\w-]+)/),key='home',v;
  if(h.indexOf('#/s/')===0){var q=decodeURIComponent(h.slice(4));if(inp.value!==q)inp.value=q;v=search(q);key='search'}
  else{ if(inp.value)inp.value='';
  if(m){v=project(m[1],/\/links$/.test(h)?'links':(lastKey==='p:'+m[1]?PTAB:'stages'));key='home';lastKey='p:'+m[1]}else{lastKey='';if(h.indexOf('#/links')===0){v=linksPage();key='links'}else if(h.indexOf('#/resources')===0){v=resPage();key='res'}else if(h.indexOf('#/tasks')===0){v=tasks();key='tasks'}else if(h.indexOf('#/accounts')===0){v=accounts();key='accounts'}else if(h.indexOf('#/new')===0){v=newp();key='new'}else if(h.indexOf('#/export')===0){v=exportPage();key='export'}else v=home()}}
  app.innerHTML='';app.appendChild(v);v.classList.add('enter');window.scrollTo(0,0);
  document.querySelectorAll('nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-r')===key)});
}
var TH='kp-theme';function applyTheme(t){document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',t==='dark'?'#101512':'#f3f0e8')}
var tb=document.getElementById('theme');if(tb){tb.onclick=function(){var t=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';applyTheme(t);try{localStorage.setItem(TH,t)}catch(e){}}}
window.addEventListener('hashchange',route);route();
if('serviceWorker' in navigator&&location.protocol==='https:'){try{navigator.serviceWorker.register('sw.js')}catch(e){}}
})();



