(function(){
var D=window.DATA, app=document.getElementById('app');
document.getElementById('upd').textContent=D.updated;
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
    var a=add(g,el('a','card'));a.href='#/p/'+p.id;
    add(a,chip(p.status));
    add(a,el('h3',null,p.title));add(a,el('p',null,p.short));
    var pr=prog(p),b=add(a,el('div','bar')),i=add(b,el('i'));i.style.width=pr.pct+'%';
    var m=add(a,el('div','meta'));add(m,el('span',null,pr.d+' من '+pr.n+' مراحل'));add(m,el('span',null,'آخر تحديث: '+p.date));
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
  if(p.links.length){add(w,el('h2',null,'روابط'));var L=add(w,el('div','box links'));p.links.forEach(function(l){var a=add(L,el('a',null,l[0]));a.href=l[1];a.target='_blank';a.rel='noopener noreferrer'})}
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
  if(m){v=project(m[1]);key='home'}else if(h.indexOf('#/tasks')===0){v=tasks();key='tasks'}else if(h.indexOf('#/accounts')===0){v=accounts();key='accounts'}else if(h.indexOf('#/new')===0){v=newp();key='new'}else v=home();
  app.innerHTML='';app.appendChild(v);window.scrollTo(0,0);
  document.querySelectorAll('.top nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-r')===key)});
}
window.addEventListener('hashchange',route);route();
})();
