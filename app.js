(function(){
var D=window.DATA, app=document.getElementById('app');
document.getElementById('upd').textContent=D.updated;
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
function copy(u,btn){var done=function(){var o=btn.getAttribute('data-o')||btn.textContent;btn.setAttribute('data-o',o);btn.textContent='اتنسخ ✓';btn.classList.add('ok');setTimeout(function(){btn.textContent=o;btn.classList.remove('ok')},1500)};
 var ok=false;try{var t=document.createElement('textarea');t.value=u;t.setAttribute('readonly','');t.style.position='fixed';t.style.top='0';t.style.opacity='0';document.body.appendChild(t);t.focus();t.select();t.setSelectionRange(0,u.length);ok=document.execCommand('copy');document.body.removeChild(t)}catch(e){ok=false}
 if(ok){done();return}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(done,function(){btn.textContent='انسخ يدوي'})}else btn.textContent='انسخ يدوي'}
function row(title,url,gkey,sub,nob){var r=el('div','lr');var g=GK[gkey]||['doc',''];
 var a=add(r,el('a','lt'));if(url){ext(a,url)}else{a.className='lt nolink'}
 if(!nob)add(a,el('span','bd b-'+g[0],g[1]||''));var tx=add(a,el('span','tx'));add(tx,el('b',null,title));if(url)add(tx,el('small',null,host(url)));else if(sub)add(tx,el('small',null,sub));
 if(url){var b=add(r,el('button','cp','نسخ'));b.type='button';b.onclick=function(){copy(url,b)}}
 return r}
function projLinks(p){var seen={},out=[];
 function nk(u){return u.replace(/\/$/,'')}
 p.links.forEach(function(l){if(l[2]){if(seen[nk(l[2])])return;seen[nk(l[2])]=1}out.push(l)});
 RESITEMS.forEach(function(x){if(x.pid===p.id&&x.url&&!seen[nk(x.url)]){seen[nk(x.url)]=1;out.push([x.e==='live'?'مباشر (لايف)':x.e==='sandbox'?'نسخة الاختبار':'الدرايف (الأرشيف)',x.w+' ('+x.n+')',x.url])}});
 var ts={};p.accounts.forEach(function(k){var t=TOOL[k];if(t&&!ts[t[1]]&&!seen[nk(t[1])]){ts[t[1]]=1;out.push(['أدوات','فتح '+t[0]+' (لوحة الحساب)',t[1]])}});
 var GO=['مباشر (لايف)','نسخة الاختبار','الريبو','الدرايف (الأرشيف)','شرح وتقارير','شرح','أدوات'];
 out=out.map(function(l,i){return [l,i]}).sort(function(a,b){var x=GO.indexOf(a[0][0]),y=GO.indexOf(b[0][0]);return (x<0?9:x)-(y<0?9:y)||a[1]-b[1]}).map(function(a){return a[0]});
 return out}
function linkBox(list){var box=el('div','box links'),cur=null;list.forEach(function(l){if(l[0]!==cur){cur=l[0];add(box,el('div','lg',cur))}add(box,row(l[1],l[2],l[0],'',true))});return box}
function prog(p){var n=p.stages.length,d=p.stages.filter(function(s){return s.d}).length;return {n:n,d:d,pct:Math.round(100*d/n)}}
function chip(s){return el('span','chip '+s,D.statusLabels[s])}
function sect(w,title,open,fn,count){var d=add(w,el('details','sec'));if(open)d.open=true;var s=add(d,el('summary'));add(s,el('span',null,title));if(count!=null)add(s,el('em',null,String(count)));var c=add(d,el('div','secb'));fn(c);return d}
function answerBox(host,task,proj){
  var key='ans:'+proj+':'+task.slice(0,40);var wrap=add(host,el('div','ans'));
  var open=add(wrap,el('button','ansbtn','جاوب هنا'));open.type='button';
  var f=add(wrap,el('div','ansf'));f.style.display='none';
  add(f,el('div','ansnote','ممنوع تكتب هنا باسورد أو كود تحقق أو مفتاح. اكتب الإجابة بس.'));
  var t=add(f,el('textarea'));t.rows=3;t.placeholder='اكتب إجابتك هنا';try{t.value=localStorage.getItem(key)||''}catch(e){}
  t.addEventListener('input',function(){try{localStorage.setItem(key,t.value)}catch(e){}});
  var l=add(f,el('input'));l.type='text';l.placeholder='لينك أو اسم ملف (اختياري)';
  var s=add(f,el('button','ansbtn go','ابعت'));s.type='button';var m=add(f,el('div','ansmsg'));
  open.onclick=function(){f.style.display=f.style.display==='none'?'block':'none'};
  s.onclick=function(){var txt=t.value.trim();if(!txt&&!l.value.trim()){m.textContent='اكتب إجابة الأول.';return}
    if(/(password|passcode|باسورد|كلمة السر|كلمة المرور|كود التحقق)\s*[:=]/i.test(txt+' '+l.value)){m.textContent='شكلك كاتب باسورد أو كود. امسحه واكتب الإجابة بس.';return}
    var P=(D.projects.filter(function(x){return x.id===proj})[0]||{}).title||proj;
    var body='المشروع: '+P+'\nالمهمة: '+task+'\n\nالإجابة:\n'+txt+'\n\nلينك/ملف: '+(l.value.trim()||'-');
    var K=window.FORM_KEY;s.disabled=true;m.textContent='بيتبعت...';
    function fallback(){var to=['kamelelshenawy.sa','gmail.com'].join('@');s.disabled=false;
      m.textContent='الإرسال التلقائي مش شغال. هيفتح تطبيق الإيميل جاهز، دوس إرسال.';
      location.href='mailto:'+to+'?subject='+encodeURIComponent('رد من موقع المشاريع: '+P)+'&body='+encodeURIComponent(body)}
    if(!K){fallback();return}
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:K,subject:'رد من موقع المشاريع: '+P,from_name:'موقع المشاريع',message:body})}).then(function(r){return r.json()}).then(function(j){
      if(j&&j.success){m.textContent='تم الاستلام ✓ هتلاقي الرد عندنا.';m.className='ansmsg okm';try{localStorage.removeItem(key)}catch(e){}t.value='';l.value='';s.disabled=false}else fallback()}).catch(fallback)};
  return wrap}
function waitCount(p){return p.next.filter(function(t){return t.s==='wait'}).length}
function home(){
  var w=el('div');
  var waits=[];D.projects.forEach(function(p){p.next.forEach(function(t){if(t.s==='wait')waits.push([p,t])})});
  if(waits.length){var wb=add(w,el('div','waitbox'));add(wb,el('h2',null,'مستني ردك ('+waits.length+')'));
   waits.slice(0,3).forEach(function(x){var d=add(wb,el('div','wi'));var a=add(d,el('a','wil'));a.href='#/p/'+x[0].id;add(a,el('b',null,x[1].t));add(a,el('small',null,x[0].title));answerBox(d,x[1].t,x[0].id)});
   if(waits.length>3){var m=add(wb,el('a','wi more','كل المهام المنتظرة ←'));m.href='#/tasks'}}
  add(w,el('h1',null,'مشاريعك'));
  var g=add(w,el('div','grid'));
  D.projects.forEach(function(p){
    var cw=add(g,el('div','card cardw'));
    var a=add(cw,el('a','cardmain'));a.href='#/p/'+p.id;
    var top=add(a,el('div','ctop'));add(top,chip(p.status));var wc=waitCount(p);if(wc)add(top,el('span','chip waiting','مستني ردك '+wc));
    add(a,el('h3',null,p.title));add(a,el('p',null,p.short));
    var pr=prog(p),b=add(a,el('div','bar')),i=add(b,el('i'));i.style.width=pr.pct+'%';
    add(add(a,el('div','meta')),el('span',null,pr.d+' من '+pr.n+' مراحل · آخر تحديث '+p.date));
    var q=add(cw,el('div','ql'));
    ((window.QUICK||{})[p.id]||[]).forEach(function(x){ext(add(q,el('a','qb',x[0])),x[1])});
    var all=add(q,el('a','qb all','كل الروابط ('+projLinks(p).filter(function(l){return l[2]}).length+')'));all.href='#/p/'+p.id+'/links';
  });
  add(w,el('h2',null,'مشاريع تانية'));
  var o=add(w,el('div','box'));
  D.others.forEach(function(x){var d=add(o,el('div','task'));var c=add(d,el('div'));add(c,el('b',null,x.t));add(c,el('div','sub',x.d)).style.margin='0'});
  var n=add(w,el('p','sub'));var l=add(n,el('a',null,'+ مشروع جديد'));l.href='#/new';
  return w;
}
function project(id,scroll){
  var p=D.projects.filter(function(x){return x.id===id})[0],w=el('div');
  if(!p){add(w,el('h1',null,'المشروع مش موجود'));return w}
  var back=add(w,el('a','back','← كل المشاريع'));back.href='#/';
  add(w,el('h1',null,p.title));
  var r=add(w,el('div','prow'));r.appendChild(chip(p.status));add(r,el('span','sub','آخر تحديث: '+p.date));
  add(w,el('p','summ',p.summary));
  var qk=(window.QUICK||{})[p.id]||[];
  if(qk.length){var q=add(w,el('div','qgrid'));qk.forEach(function(x){ext(add(q,el('a','qbig',x[0])),x[1])})}
  var L=projLinks(p),nl=L.filter(function(l){return l[2]}).length;
  var ls=sect(w,'كل الروابط',true,function(c){c.appendChild(linkBox(L))},nl);ls.id='links';
  var ws=p.next.filter(function(t){return t.s==='wait'});
  if(ws.length){var wb=add(w,el('div','waitbox'));add(wb,el('h2',null,'مستني ردك'));ws.forEach(function(t){var d=add(wb,el('div','wi'));add(d,el('b',null,t.t));answerBox(d,t.t,p.id)})}
  var pr=prog(p);
  sect(w,'المراحل',false,function(c){var b=add(c,el('div','bar'));add(b,el('i')).style.width=pr.pct+'%';var ul=add(c,el('ul','stages'));ul.style.marginTop='12px';p.stages.forEach(function(s){add(ul,el('li',s.d?'d':'',s.n))})},pr.d+'/'+pr.n);
  sect(w,'الجاي والمهام',true,function(c){var bx=add(c,el('div','box'));var ts=p.next.slice().sort(function(a,b){return ORDER.indexOf(a.s)-ORDER.indexOf(b.s)});
   if(!ts.length)add(bx,el('div','task','مفيش مهام دلوقتي.'));ts.forEach(function(t){var d=add(bx,el('div','task'));add(d,el('span','tag '+t.s,TAG[t.s]));add(d,el('span',null,t.t))})},p.next.length);
  if(p.feedback.length)sect(w,'تعليقاتك',false,function(c){p.feedback.forEach(function(f){var d=add(c,el('div','fb'));add(d,el('b',null,f[0]));add(d,el('span',null,f[1]))})},p.feedback.length);
  sect(w,'اللي حصل (بالترتيب)',false,function(c){var tl=add(c,el('ul','tl'));p.timeline.forEach(function(t){var li=add(tl,el('li'));add(li,el('b',null,t[0]));add(li,el('span',null,t[1]))})},p.timeline.length);
  var rs=RESITEMS.filter(function(x){return x.pid===p.id});
  if(rs.length)sect(w,'السيرفرات والنسخ',false,function(c){rs.forEach(function(x){var b=add(c,el('div','box res'));var h=add(b,el('div','rh'));add(h,el('b',null,x.n));add(h,el('span','chip '+(x.e==='live'?'building':'plan'),x.e==='live'?'لايف':x.e==='sandbox'?'اختبار':'أرشيف'));[['إيه ده',x.w],['آخر فحص/نشر',x.d],['للرجوع (Rollback)',x.r]].forEach(function(f){var rr=add(b,el('div','rr'));add(rr,el('span','rk',f[0]));add(rr,el('span',null,f[1]))})})},rs.length);
  if(p.accounts.length)sect(w,'الحسابات المستخدمة',false,function(c){c.appendChild(accTable(p.accounts))},p.accounts.length);
  if(scroll){setTimeout(function(){var t=document.getElementById('links');if(t){t.scrollIntoView()}},0)}
  return w;
}
function accTable(keys){
  var t=el('table','accounts-table'),h=add(t,el('thead')).appendChild(el('tr'));
  ['الخدمة','الحساب','بتتستخدم فين','آخر تغيير للباسورد','السر','فتح'].forEach(function(x){add(h,el('th',null,x))});
  var tb=add(t,el('tbody'));
  keys.forEach(function(k){var a=D.accounts[k];if(!a)return;var tr=add(tb,el('tr'));
    [['الخدمة',a.service],['الحساب',a.who],['بتتستخدم فين',a.use],['آخر تغيير للباسورد',a.changed]].forEach(function(c){var td=add(tr,el('td',null,c[1]));td.setAttribute('data-l',c[0])});
    var td=add(tr,el('td'));td.setAttribute('data-l','السر');add(td,el('span','lock',a.sec||'محفوظ في الخزنة'));
    var t2=add(tr,el('td'));t2.setAttribute('data-l','فتح');if(TOOL[k])ext(add(t2,el('a','qb','افتح '+TOOL[k][0])),TOOL[k][1]);else t2.textContent='-'});
  return t;
}
function accounts(){
  var w=el('div');add(w,el('h1',null,'الحسابات'));
  add(w,el('p','sub','أسماء الحسابات وفين بتتستخدم بس. الباسوردات والمفاتيح مش هنا ومش هتتكتب هنا أبدا.'));
  add(w,el('div','note','الإيميلات الكاملة مش مكتوبة هنا عشان الموقع على رابط عام. الجدول الكامل بالإيميلات بيتبعت لإيميلك الخاص. أي تغيير باسورد بيتبعت عليه إيميل جديد بدون الباسورد.'));
  add(w,accTable(Object.keys(D.accounts)));
  return w;
}
function linksPage(){
  var w=el('div');add(w,el('h1',null,'كل الروابط'));
  add(w,el('p','sub','لينكات كل مشروع في مكان واحد. اضغط على اللينك يفتح، وزرار "نسخ" ينسخه. لينكات الدرايف بتفتح بحساب SA بس.'));
  D.projects.forEach(function(p){var h=add(w,el('h2'));var l=add(h,el('a',null,p.title));l.href='#/p/'+p.id;add(w,linkBox(projLinks(p)))});
  return w;
}
function routines(w){var R=window.RES&&window.RES.routines;if(!R)return;
  add(w,el('h2',null,'المراجعة الدورية'));
  var b=add(w,el('div','box'));add(b,el('div','lg','شغالة دلوقتي'));
  R.running.forEach(function(t){var d=add(b,el('div','task'));add(d,el('span','tag done','شغال'));add(d,el('span',null,t))});
  add(b,el('div','lg','لسه متعملتش'));
  R.todo.forEach(function(t){var d=add(b,el('div','task'));add(d,el('span','tag wait','لسه'));add(d,el('span',null,t))})}
function resPage(){
  var R=window.RES,w=el('div');add(w,el('h1',null,'السيرفرات والموارد'));
  add(w,el('p','sub','كل السيرفرات وقواعد البيانات والنسخ الاحتياطية. الحالة من فحص حقيقي بتاريخ: '+R.checked+'.'));
  add(w,el('div','note','مفيش مفاتيح ولا باسوردات ولا روابط داتا بيز هنا. أسماء ومعرفات بس. "غير مسجل" يعني المعلومة مش موجودة عندنا ومش هنخمنها.'));
  routines(w);
  if(R.removed){var rb=add(w,el('div','note',R.removed.t+'. '));ext(add(rb,el('a','qb','افتح النسخة الاحتياطية')),R.removed.u)}
  var EN={live:'لايف',sandbox:'اختبار',archive:'أرشيف'},ST={up:'شغال',down:'مش شغال',unk:'غير متفحص'};
  R.groups.forEach(function(g){add(w,el('h2',null,g.g));
    g.items.forEach(function(x){var b=add(w,el('div','box res'));
      var h=add(b,el('div','rh'));add(h,el('b',null,x.n));add(h,el('span','chip '+(x.s==='up'?'live':x.s==='down'?'paused':'plan'),ST[x.s]));add(h,el('span','chip '+(x.e==='live'?'building':'plan'),EN[x.e]));
      [['إيه ده',x.w],['المشروع',x.p],['آخر فحص/نشر',x.d],['الخطة والتكلفة',x.c],['للرجوع (Rollback)',x.r]].forEach(function(f){var r=add(b,el('div','rr'));add(r,el('span','rk',f[0]));add(r,el('span',null,f[1]))});
      var u=resUrl(x.n);if(u){var ac=add(b,el('div','ra'));ext(add(ac,el('a','qb','افتح')),u);var cb=add(ac,el('button','cp','نسخ'));cb.type='button';cb.onclick=function(){copy(u,cb)}}
      if(x.pid){var pa=add(b,el('div','ra'));var pl=add(pa,el('a','qb all','المشروع: '+x.p));pl.href='#/p/'+x.pid}})});
  return w;
}
function tasks(){
  var w=el('div');add(w,el('h1',null,'كل المهام'));
  add(w,el('p','sub','كل اللي مستني رد منك أو علينا، من كل المشاريع.'));
  routines(w);
  ORDER.forEach(function(s){
    var items=[];D.projects.forEach(function(p){p.next.forEach(function(t){if(t.s===s)items.push([p,t])})});
    if(!items.length)return;
    add(w,el('h2',null,TAG[s]+' ('+items.length+')'));
    var bx=add(w,el('div','box'));
    items.forEach(function(x){var d=add(bx,el('div','task'));add(d,el('span','tag '+s,TAG[s]));var c=add(d,el('div'));add(c,el('span',null,x[1].t));var a=add(c,el('div','sub'));a.style.margin='0';var l=add(a,el('a',null,x[0].title));l.href='#/p/'+x[0].id;if(s==='wait')answerBox(c,x[1].t,x[0].id)})
  });
  return w;
}
function newp(){
  var w=el('div');add(w,el('h1',null,'مشروع جديد'));
  add(w,el('p','sub','أي مشروع جديد بيتضاف هنا بنفس الشكل.'));
  var b=add(w,el('div','box'));
  ['الاسم والوصف القصير.','الحالة: شغال، قيد التنفيذ، منتظر ردك، موقوف أو خطة.','المراحل (خلصت ولا لسه).','الخط الزمني: كل حاجة حصلت بتاريخها.','تعليقاتك بنصها وتاريخها.','الجاي: مهام منتظرة منك ومهام علينا.','كل الروابط (الشغال، الاختبار، الدرايف، الأدوات) تتحط جوه المشروع نفسه.'].forEach(function(x){add(b,el('div','task')).appendChild(el('span',null,'• '+x))});
  add(w,el('div','note','المساعد بيضيف المشروع وبيتنشر لوحده. مفيش حاجة سرية بتتكتب فيه.'));
  return w;
}
function norm(s){return (s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
function search(q){
  var w=el('div');add(w,el('h1',null,'نتيجة البحث'));
  var n=norm(q).trim(),res=[];
  if(!n){add(w,el('p','sub','اكتب أي كلمة: اسم مشروع، لينك، مهمة، سيرفر...'));return w}
  function hit(s){return norm(s).indexOf(n)>-1}
  D.projects.forEach(function(p){
    if(hit(p.title+' '+p.short))res.push({k:'مشروع',t:p.title,u:'#/p/'+p.id,p:p});
    projLinks(p).forEach(function(l){if(hit(l[1]+' '+(l[2]||'')+' '+l[0]))res.push({k:'لينك',t:l[1],url:l[2],g:l[0],p:p,u:'#/p/'+p.id+'/links'})});
    p.next.forEach(function(t){if(hit(t.t))res.push({k:'مهمة',t:t.t,u:'#/p/'+p.id,p:p})});
    p.feedback.forEach(function(f){if(hit(f[1]))res.push({k:'تعليق',t:f[1].slice(0,120),u:'#/p/'+p.id,p:p})});
    p.accounts.forEach(function(k){var a=D.accounts[k];if(a&&hit(a.service+' '+a.use))res.push({k:'حساب',t:a.service+': '+a.use,u:'#/p/'+p.id,p:p})});
  });
  add(w,el('p','sub',res.length?('لقيت '+res.length+' نتيجة'):'مفيش نتيجة. جرب كلمة تانية.'));
  var bx=add(w,el('div','box'));
  res.slice(0,60).forEach(function(r){var d=add(bx,el('div','sr'));
    if(r.k==='لينك'&&r.url){d.appendChild(row(r.t,r.url,r.g));add(d,el('a','sp','في: '+r.p.title)).href=r.u}
    else{var a=add(d,el('a','lt'));a.href=r.u;add(a,el('span','bd b-doc',r.k));var tx=add(a,el('span','tx'));add(tx,el('b',null,r.t));if(r.p&&r.k!=='مشروع')add(tx,el('small',null,r.p.title))}});
  return w;
}
var inp=document.getElementById('q');
inp.addEventListener('input',function(){var v=inp.value;if(v.trim()){var nh='#/s/'+encodeURIComponent(v);if(location.hash!==nh)history.replaceState(null,'',nh);route()}else{history.replaceState(null,'','#/');route()}});
function route(){
  var h=location.hash||'#/',m=h.match(/^#\/p\/([\w-]+)/),key='home',v;
  if(h.indexOf('#/s/')===0){var q=decodeURIComponent(h.slice(4));if(inp.value!==q)inp.value=q;v=search(q)}
  else{ if(inp.value)inp.value='';
  if(m){v=project(m[1],/\/links$/.test(h));key='home'}else if(h.indexOf('#/links')===0){v=linksPage();key='links'}else if(h.indexOf('#/resources')===0){v=resPage();key='res'}else if(h.indexOf('#/tasks')===0){v=tasks();key='tasks'}else if(h.indexOf('#/accounts')===0){v=accounts();key='accounts'}else if(h.indexOf('#/new')===0){v=newp();key='new'}else v=home()}
  app.innerHTML='';app.appendChild(v);if(!(m&&/\/links$/.test(h)))window.scrollTo(0,0);
  document.querySelectorAll('nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-r')===key)});
}
window.addEventListener('hashchange',route);route();
})();
