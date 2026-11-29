(function(){
var D=window.DATA, app=document.getElementById('app');
document.getElementById('upd').textContent=D.updated;
D.projects.forEach(function(p){if(window.LINKS&&window.LINKS[p.id])p.links=window.LINKS[p.id]});
function ext(a,u){a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a}
function linkBox(list){var box=el('div','box links'),cur=null;list.forEach(function(l){if(l[0]!==cur){cur=l[0];add(box,el('div','lg',cur))}if(l[2]){var a=add(box,el('a',null,l[1]));ext(a,l[2])}else add(box,el('div','nolink',l[1]))});return box}
var TAG={wait:'منتظر كامل',todo:'علينا',done:'خلصت',info:'معلومة',paused:'موقوف'};
var ORDER=['wait','todo','paused','info','done'];
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function add(p,c){p.appendChild(c);return c}
function prog(p){var n=p.stages.length,d=p.stages.filter(function(s){return s.d}).length;return {n:n,d:d,pct:Math.round(100*d/n)}}
function chip(s){return el('span','chip '+s,D.statusLabels[s])}
function home(){
  var w=el('div');
  add(w,el('h1',null,'مشاريعك'));
  add(w,el('p','sub','اضغط على أي مشروع تشوف حالته وتاريخه وتعليقاتك والجاي.'));
  var count={};D.projects.forEach(function(p){count[p.status]=(count[p.status]||0)+1});
  var waits=0;D.projects.forEach(function(p){p.next.forEach(function(t){if(t.s==='wait')waits++})});
  var st=add(w,el('div','stats'));
  [['مشروع',D.projects.length],['شغال',count.live||0],['قيد التنفيذ',(count.building||0)+(count.plan||0)],['مهام منتظرة ردك',waits]].forEach(function(a){var s=add(st,el('div','stat'));add(s,el('b',null,a[1]));add(s,el('span',null,a[0]))});
  var g=add(w,el('div','grid'));
  D.projects.forEach(function(p){
    var cw=add(g,el('div','card cardw'));
    var a=add(cw,el('a','cardmain'));a.href='#/p/'+p.id;
    add(a,chip(p.status));
    add(a,el('h3',null,p.title));add(a,el('p',null,p.short));
    var pr=prog(p),b=add(a,el('div','bar')),i=add(b,el('i'));i.style.width=pr.pct+'%';
    var m=add(a,el('div','meta'));add(m,el('span',null,pr.d+' من '+pr.n+' مراحل'));add(m,el('span',null,'آخر تحديث: '+p.date));
    var q=add(cw,el('div','ql'));
    ((window.QUICK||{})[p.id]||[]).forEach(function(x){ext(add(q,el('a','qb',x[0])),x[1])});
    var all=add(q,el('a','qb all','كل الروابط'));all.href='#/p/'+p.id+'/links';
  });
  add(w,el('h2',null,'مشاريع تانية'));
  var o=add(w,el('div','box'));
  D.others.forEach(function(x){var d=add(o,el('div','task'));var c=add(d,el('div'));var b=add(c,el('b',null,x.t));add(c,el('div','sub',x.d)).style.margin='0'});
  return w;
}
function project(id){
  var p=D.projects.filter(function(x){return x.id===id})[0],w=el('div');
  if(!p){add(w,el('h1',null,'المشروع مش موجود'));return w}
  var back=add(w,el('a','back','← كل المشاريع'));back.href='#/';
  add(w,el('h1',null,p.title));
  var r=add(w,el('div'));r.appendChild(chip(p.status));add(r,el('span','sub','  آخر تحديث: '+p.date));
  var pr=prog(p);
  add(w,el('p',null,p.summary));
  if(p.links.length){var lh=add(w,el('h2',null,'الروابط'));lh.id='links';add(w,linkBox(p.links))}
  add(w,el('h2',null,'المراحل ('+pr.d+' من '+pr.n+')'));
  var b=add(w,el('div','bar'));add(b,el('i')).style.width=pr.pct+'%';
  var ul=add(w,el('ul','stages'));ul.style.marginTop='12px';
  p.stages.forEach(function(s){add(ul,el('li',s.d?'d':'',s.n))});
  add(w,el('h2',null,'الجاي والمهام'));
  var bx=add(w,el('div','box'));
  var ts=p.next.slice().sort(function(a,b){return ORDER.indexOf(a.s)-ORDER.indexOf(b.s)});
  ts.forEach(function(t){var d=add(bx,el('div','task'));add(d,el('span','tag '+t.s,TAG[t.s]));add(d,el('span',null,t.t))});
  if(p.feedback.length){add(w,el('h2',null,'تعليقاتك'));p.feedback.forEach(function(f){var d=add(w,el('div','fb'));add(d,el('b',null,f[0]));add(d,el('span',null,f[1]))})}
  add(w,el('h2',null,'اللي حصل (بالترتيب)'));
  var tl=add(w,el('ul','tl'));p.timeline.forEach(function(t){var li=add(tl,el('li'));add(li,el('b',null,t[0]));add(li,el('span',null,t[1]))});
  if(p.accounts.length){add(w,el('h2',null,'الحسابات المستخدمة'));add(w,accTable(p.accounts))}
  return w;
}
function accTable(keys){
  var t=el('table','accounts-table'),h=add(t,el('thead')).appendChild(el('tr'));
  ['الخدمة','الحساب','بتتستخدم فين','آخر تغيير للباسورد','السر'].forEach(function(x){add(h,el('th',null,x))});
  var tb=add(t,el('tbody'));
  keys.forEach(function(k){var a=D.accounts[k];if(!a)return;var tr=add(tb,el('tr'));
    [['الخدمة',a.service],['الحساب',a.who],['بتتستخدم فين',a.use],['آخر تغيير للباسورد',a.changed]].forEach(function(c){var td=add(tr,el('td',null,c[1]));td.setAttribute('data-l',c[0])});
    var td=add(tr,el('td'));td.setAttribute('data-l','السر');add(td,el('span','lock',a.sec||'محفوظ في الخزنة'))});
  return t;
}
function accounts(){
  var w=el('div');add(w,el('h1',null,'الحسابات'));
  add(w,el('p','sub','أسماء الحسابات وفين بتتستخدم بس. الباسوردات والمفاتيح مش هنا ومش هتتكتب هنا أبدا.'));
  add(w,el('div','note','الإيميلات الكاملة مش مكتوبة هنا عشان الموقع على رابط عام. الجدول الكامل بالإيميلات بيتبعت لإيميلك الخاص. أي تغيير باسورد بيتبعت عليه إيميل جديد بدون الباسورد.'));
  add(w,accTable(Object.keys(D.accounts).concat([])));
  return w;
}
function linksPage(){
  var w=el('div');add(w,el('h1',null,'كل الروابط'));
  add(w,el('p','sub','لينكات كل مشروع في مكان واحد: الشغال، سيرفر الاختبار، الدرايف، الريبو والشرح. لينكات الدرايف بتفتح بحساب SA بس.'));
  D.projects.forEach(function(p){var h=add(w,el('h2'));var l=add(h,el('a',null,p.title));l.href='#/p/'+p.id;add(w,linkBox(p.links))});
  return w;
}
function resPage(){
  var R=window.RES,w=el('div');add(w,el('h1',null,'السيرفرات والموارد'));
  add(w,el('p','sub','كل السيرفرات وقواعد البيانات والنسخ الاحتياطية. الحالة من فحص حقيقي بتاريخ: '+R.checked+'.'));
  add(w,el('div','note','مفيش مفاتيح ولا باسوردات ولا روابط داتا بيز هنا. أسماء ومعرفات بس. "غير مسجل" يعني المعلومة مش موجودة عندنا ومش هنخمنها.'));
  var EN={live:'لايف',sandbox:'اختبار',archive:'أرشيف'},ST={up:'شغال',down:'مش شغال',unk:'غير متفحص'};
  R.groups.forEach(function(g){add(w,el('h2',null,g.g));
    g.items.forEach(function(x){var b=add(w,el('div','box res'));
      var h=add(b,el('div','rh'));add(h,el('b',null,x.n));add(h,el('span','chip '+(x.s==='up'?'live':x.s==='down'?'paused':'plan'),ST[x.s]));add(h,el('span','chip '+(x.e==='live'?'building':'plan'),EN[x.e]));
      [['إيه ده',x.w],['المشروع',x.p],['آخر فحص/نشر',x.d],['الخطة والتكلفة',x.c],['للرجوع (Rollback)',x.r]].forEach(function(f){var r=add(b,el('div','rr'));add(r,el('span','rk',f[0]));add(r,el('span',null,f[1]))})})});
  return w;
}
function tasks(){
  var w=el('div');add(w,el('h1',null,'كل المهام'));
  add(w,el('p','sub','كل اللي مستني رد منك أو علينا، من كل المشاريع.'));
  ORDER.forEach(function(s){
    var items=[];D.projects.forEach(function(p){p.next.forEach(function(t){if(t.s===s)items.push([p,t])})});
    if(!items.length)return;
    add(w,el('h2',null,TAG[s]+' ('+items.length+')'));
    var bx=add(w,el('div','box'));
    items.forEach(function(x){var d=add(bx,el('div','task'));add(d,el('span','tag '+s,TAG[s]));var c=add(d,el('div'));add(c,el('span',null,x[1].t));var a=add(c,el('div','sub'));a.style.margin='0';var l=add(a,el('a',null,x[0].title));l.href='#/p/'+x[0].id})
  });
  return w;
}
function newp(){
  var w=el('div');add(w,el('h1',null,'مشروع جديد'));
  add(w,el('p','sub','أي مشروع جديد بيتضاف هنا بنفس الشكل.'));
  var b=add(w,el('div','box'));
  ['الاسم والوصف القصير.','الحالة: شغال، قيد التنفيذ، منتظر ردك، موقوف أو خطة.','المراحل (خلصت ولا لسه).','الخط الزمني: كل حاجة حصلت بتاريخها.','تعليقاتك بنصها وتاريخها.','الجاي: مهام منتظرة منك ومهام علينا.','الروابط والحسابات المستخدمة (أسماء بس، والسر في الخزنة).'].forEach(function(x){add(b,el('div','task')).appendChild(el('span',null,'• '+x))});
  add(w,el('div','note','المساعد بيضيف المشروع في ملف data.js وبيتنشر لوحده. مفيش حاجة سرية بتتكتب فيه.'));
  return w;
}
function route(){
  var h=location.hash||'#/',m=h.match(/^#\/p\/([\w-]+)/),key='home',v;
  if(m){v=project(m[1]);key='home'}else if(h.indexOf('#/links')===0){v=linksPage();key='links'}else if(h.indexOf('#/resources')===0){v=resPage();key='res'}else if(h.indexOf('#/tasks')===0){v=tasks();key='tasks'}else if(h.indexOf('#/accounts')===0){v=accounts();key='accounts'}else if(h.indexOf('#/new')===0){v=newp();key='new'}else v=home();
  app.innerHTML='';app.appendChild(v);window.scrollTo(0,0);if(m&&/\/links$/.test(h)){var t=document.getElementById('links');if(t)t.scrollIntoView()}
  document.querySelectorAll('.top nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-r')===key)});
}
window.addEventListener('hashchange',route);route();
})();
