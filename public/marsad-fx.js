/* مرصد الفيزياء: الواجهة الحيّة المشتركة بين كل الصفحات
   سماء متحركة، وظهور عند التمرير، وعدّ الأرقام، ونقاط ورتب وشارات، وبحث فوري، وسؤال اليوم، وتثبيت كتطبيق.
   كل البيانات تُحفظ في متصفح الزائر فقط؛ والشيء الوحيد الذي يُرسل هو زيادة عداد الزيارات بواحد، بلا أي بيانات عن الزائر. */
(function(){
'use strict';
var D=document,W=window,RM=W.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var PAGE=(location.pathname.split('/').pop()||'index.html').replace(/\?.*/,'')||'index.html';
var HOME=PAGE==='index.html'||PAGE==='';
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var get=function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
var put=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
var today=function(){var d=new Date(Date.now()+3*36e5);return d.toISOString().slice(0,10)}; /* بتوقيت السعودية */
/* الأرقام والرموز اللاتينية داخل النص العربي تُعزل باتجاه من اليسار إلى اليمين حتى لا تنقلب */
var LTR=/[0-9A-Za-z\u00B2\u00B3\u00B9\u2070-\u209F\u0391-\u03C9\u00B5\u00B0\u2126\u221A][0-9A-Za-z \u00B2\u00B3\u00B9\u2070-\u209F\u0391-\u03C9\u00B5\u00B0\u2126\u221A.,:×÷·=+\-\u2212\/^()%≈≤≥→]*[0-9A-Za-z\u00B2\u00B3\u00B9\u2070-\u209F\u0391-\u03C9\u00B5\u00B0\u2126\u221A)%]|[0-9A-Za-z]/g;
var bidi=function(s){s=String(s);if(!/[\u0600-\u06FF]/.test(s))return '<bdi dir="ltr">'+esc(s)+'</bdi>';var o='',i=0;s.replace(LTR,function(m,at){o+=esc(s.slice(i,at))+'<bdi dir="ltr">'+esc(m)+'</bdi>';i=at+m.length;return m});return o+esc(s.slice(i))};
var norm=function(s){return String(s).replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase()};

/* ---------------- 1) سماء المرصد ---------------- */
function sky(){
 var c=D.createElement('canvas');c.id='mfxSky';c.setAttribute('aria-hidden','true');D.body.insertBefore(c,D.body.firstChild);
 var com=null,nextCom=1500,x=c.getContext('2d'),dpr=Math.min(W.devicePixelRatio||1,2),w,h,cw=0,stars=[],cons=[],neb=[],mets=[],nextMet=0,last=0,run=true;
 var mobile=Math.min(innerWidth,innerHeight)<600,alpha=HOME?1:.7;
 /* الإحداثيات نسبية (0..1) فلا تتبدّل النجوم حين يتغير ارتفاع الشاشة مع شريط عنوان الجوال */
 function make(){var n=Math.round(innerWidth*innerHeight/(mobile?4200:3600));n=Math.min(n,mobile?260:520);stars=[];
  for(var i=0;i<n;i++){var z=Math.pow(Math.random(),1.6);stars.push({x:Math.random(),y:Math.random(),z:z,p:Math.random()*6.3,s:.5+z*1.6,b:Math.random()<.035})}
  cons=[];for(var j=0;j<(mobile?2:4);j++){var cx=Math.random(),cy=Math.random(),pts=[];for(var q=0;q<4+Math.floor(Math.random()*3);q++)pts.push([cx+(Math.random()-.5)*.22,cy+(Math.random()-.5)*.25]);cons.push(pts)}
  neb=[{x:.18,y:.25,r:.55,c:'76,79,196'},{x:.82,y:.7,r:.5,c:'240,195,90'},{x:.6,y:.15,r:.4,c:'111,214,255'}]}
 function size(){w=c.width=Math.round(innerWidth*dpr);h=c.height=Math.round(innerHeight*dpr);if(innerWidth!==cw){cw=innerWidth;make()}}
 function wrap(v){return v-Math.floor(v)}
 function draw(t){x.clearRect(0,0,w,h);var sy=(W.scrollY||0)/innerHeight,dt=t*.001;
  /* سُدُم ملوّنة تتنفس ببطء */
  neb.forEach(function(n,i){var px=(n.x+.08*Math.sin(dt*.18+i*2))*w,py=(n.y+.07*Math.cos(dt*.14+i)-sy*.05)*h,r=n.r*Math.max(w,h),a=(i===1?.06:.11)*alpha*(.8+.2*Math.sin(dt*.3+i));
   var g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba('+n.c+','+a+')');g.addColorStop(1,'rgba('+n.c+',0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
  /* الأبراج */
  x.lineWidth=dpr;cons.forEach(function(p,k){var o=.10+.06*Math.sin(dt*.5+k);x.strokeStyle='rgba(240,195,90,'+(o*alpha)+')';x.beginPath();
   p.forEach(function(q,i){var X=wrap(q[0]-dt*.012)*w,Y=wrap(q[1]-sy*.06)*h;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke();
   p.forEach(function(q){var X=wrap(q[0]-dt*.012)*w,Y=wrap(q[1]-sy*.06)*h;x.fillStyle='rgba(255,225,150,'+(.7*alpha)+')';x.beginPath();x.arc(X,Y,1.8*dpr,0,7);x.fill()})});
  /* النجوم: تنجرف ببطء، والأقرب أسرع، وتتلألأ */
  for(var i=0;i<stars.length;i++){var s=stars[i],tw=RM?.85:.35+.65*Math.abs(Math.sin(dt*(.6+s.z*1.4)+s.p));
   var X=wrap(s.x-dt*(.012+s.z*.05))*w,Y=wrap(s.y-sy*(.03+s.z*.12))*h,r=s.s*dpr,a=tw*(.3+.7*s.z)*alpha;
   if(s.b){var gl=x.createRadialGradient(X,Y,0,X,Y,r*7);gl.addColorStop(0,'rgba(255,240,200,'+a+')');gl.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=gl;x.fillRect(X-r*7,Y-r*7,r*14,r*14);
    x.strokeStyle='rgba(255,240,200,'+(a*.7)+')';x.lineWidth=.8*dpr;x.beginPath();x.moveTo(X-r*6,Y);x.lineTo(X+r*6,Y);x.moveTo(X,Y-r*6);x.lineTo(X,Y+r*6);x.stroke()}
   x.fillStyle='rgba(232,236,246,'+a+')';x.beginPath();x.arc(X,Y,r*.6,0,7);x.fill()}
  /* المذنبات: رأس متوهج وذيل طويل يعبر السماء في بضع ثوانٍ */
  if(!RM){if(!com&&t>nextCom){var fromR=Math.random()<.5,y0=.08+Math.random()*.5;com={sx:fromR?1.1:-.1,sy:y0,ex:fromR?-.1:1.1,ey:y0+(Math.random()*.4-.1),t0:t,d:5500+Math.random()*3500,tr:[],hue:Math.random()<.5?'170,220,255':'255,226,160'}}
   if(com){var k=(t-com.t0)/com.d,bend=.06*Math.sin(Math.PI*k),hx=(com.sx+(com.ex-com.sx)*k)*w,hy=(com.sy+(com.ey-com.sy)*k-bend)*h;com.tr.push([hx,hy]);if(com.tr.length>(mobile?38:60))com.tr.shift();
    for(var q=1;q<com.tr.length;q++){var f=q/com.tr.length;x.strokeStyle='rgba('+com.hue+','+(f*.55*alpha)+')';x.lineWidth=(f*5+.5)*dpr;x.lineCap='round';x.beginPath();x.moveTo(com.tr[q-1][0],com.tr[q-1][1]);x.lineTo(com.tr[q][0],com.tr[q][1]);x.stroke()}
    var hg=x.createRadialGradient(hx,hy,0,hx,hy,22*dpr);hg.addColorStop(0,'rgba(255,255,255,'+alpha+')');hg.addColorStop(.25,'rgba('+com.hue+','+(.7*alpha)+')');hg.addColorStop(1,'rgba('+com.hue+',0)');x.fillStyle=hg;x.fillRect(hx-22*dpr,hy-22*dpr,44*dpr,44*dpr);
    if(k>=1){com=null;nextCom=t+1500+Math.random()*3000}}}
  /* الشهب: واحد كل بضع ثوانٍ */
  if(!RM){if(t>nextMet){nextMet=t+1200+Math.random()*2300;mets.push({x:w*(.25+Math.random()*.75),y:h*Math.random()*.5,l:0,a:.3+Math.random()*.35,v:(10+Math.random()*8)*dpr})}
   mets=mets.filter(function(m){m.l+=1;var L=m.l*m.v,x0=m.x-L,y0=m.y+L*m.a,tl=120*dpr,fade=Math.min(1,(45-m.l)/15);
    var g=x.createLinearGradient(x0+tl,y0-tl*m.a,x0,y0);g.addColorStop(0,'rgba(255,243,204,0)');g.addColorStop(1,'rgba(255,243,204,'+(.95*alpha*fade)+')');
    x.strokeStyle=g;x.lineWidth=1.8*dpr;x.beginPath();x.moveTo(x0+tl,y0-tl*m.a);x.lineTo(x0,y0);x.stroke();
    x.fillStyle='rgba(255,250,230,'+(alpha*fade)+')';x.beginPath();x.arc(x0,y0,1.6*dpr,0,7);x.fill();return m.l<45})}}
 function loop(t){if(!run)return;if(t-last>(mobile?33:16)){last=t;draw(t)}requestAnimationFrame(loop)}
 size();if(RM){draw(0);addEventListener('scroll',function(){draw(0)},{passive:true})}else requestAnimationFrame(loop);
 addEventListener('resize',function(){size();if(RM)draw(0)});
 D.addEventListener('visibilitychange',function(){if(RM)return;run=!D.hidden;if(run)requestAnimationFrame(loop)});
}

/* ---------------- 2) ظهور عند التمرير، وعدّ الأرقام ---------------- */
var SEL='.door,.course,.chap,.lc,.tcard,.qc,.card,.bridge>a,.ex,.pk';
function reveal(){
 if(RM||!('IntersectionObserver' in W))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.classList.add('mfx-in');io.unobserve(el);setTimeout(function(){el.classList.remove('mfx-pre')},650)}})},{rootMargin:'0px 0px -6% 0px'});
 var seen=new WeakSet();
 function scan(root){(root.querySelectorAll?root:D).querySelectorAll(SEL).forEach(function(el,i){if(seen.has(el)||el.closest('#mfxPal,details'))return;seen.add(el);
  var r=el.getBoundingClientRect();if(r.top<innerHeight*.92&&r.bottom>0)return; /* ما يظهر فورًا لا يُخفى */
  el.classList.add('mfx-pre');el.style.transitionDelay=Math.min(i%6,5)*60+'ms';io.observe(el)})}
 scan(D);new MutationObserver(function(m){m.forEach(function(r){r.addedNodes.forEach(function(n){if(n.nodeType===1)scan(n)})})}).observe(D.body,{childList:true,subtree:true});
}
function countUp(){
 if(RM||!('IntersectionObserver' in W))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var b=e.target,to=+b.dataset.mfxTo,t0=performance.now();io.unobserve(b);
  (function f(t){var k=Math.min(1,(t-t0)/1100),v=Math.round(to*(1-Math.pow(1-k,3)));b.textContent=v;if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.4});
 var go=function(){D.querySelectorAll('.stats b').forEach(function(b){if(b.dataset.mfxTo)return;var n=parseInt(b.textContent,10);if(!(n>0))return;b.dataset.mfxTo=n;b.textContent='0';io.observe(b)})};
 go();setTimeout(go,400);
}

/* ---------------- 3) النقاط والرتب والشارات وسلسلة الأيام ---------------- */
var RANKS=[[0,'مراقب'],[100,'راصد'],[300,'مستكشف'],[700,'فلكي'],[1500,'عالم مرصد'],[3000,'أسطورة المرصد']];
function lessons(key){var s=get(key,{}),o={done:0,chal:0,pred:0,lessons:0};Object.keys(s).forEach(function(id){var p=s[id]||{};o.lessons++;if(p.quiz)o.done++;if(p.chal)o.chal+=Object.keys(p.chal).length;if(p.pred!=null)o.pred++});return o}
function stats(){
 var s3=lessons('marsad-sec3'),s2=lessons('marsad-sec2'),s1=lessons('marsad-sec1'),nb=get('marsad-nb-v1',{}),inq=get('marsad-inq-v1',{}),tr=get('marsad-trips2',{}),dly=get('marsad-daily',{}),days=get('marsad-days',[]);
 var wk=0;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^marsad-ch-\d+$/.test(k))wk++}}catch(e){}
 var trips=0,tripsDone=0;Object.keys(tr).forEach(function(k){var d=(tr[k]||{}).done||0;trips+=d;if(d>=5)tripsDone++});
 var dOk=Object.keys(dly).filter(function(k){return dly[k]&&dly[k].ok}).length,spt=get('marsad-spot',{})||{},spOk=Object.keys(spt).filter(function(k){return spt[k]&&spt[k].ok}).length,esc0=get('marsad-escape',{})||{};
 return{lessons:s3.done+s2.done+s1.done,chal:s3.chal+s2.chal+s1.chal,pred:s3.pred+s2.pred+s1.pred,nb:((nb&&nb.sets)||[]).length,inqDone:Object.keys(inq.done||{}).length,inqBest:Object.keys(inq.best||{}).length,
  stations:trips,tripsDone:tripsDone,weekly:wk,weeklyOk:Object.keys(get('marsad-ch-ok',{})||{}).length,daily:dOk,spot:spOk,escape:esc0.best?1:0,days:days.length,streak:streak(days)}}
function streak(days){if(!days.length)return 0;var set={};days.forEach(function(d){set[d]=1});var n=0,d=new Date(today()+'T12:00:00Z');if(!set[today()])d.setUTCDate(d.getUTCDate()-1);
 while(set[d.toISOString().slice(0,10)]){n++;d.setUTCDate(d.getUTCDate()-1)}return n}
function xp(s){s=s||stats();return s.lessons*30+s.chal*20+s.pred*5+Math.min(s.nb,60)*10+s.inqDone*40+s.inqBest*30+s.stations*10+s.weekly*15+(s.weeklyOk||0)*15+s.daily*15+(s.spot||0)*10+(s.escape||0)*100+Math.min(s.days,365)*2}
function rank(x){var r=RANKS[0],nx=null;for(var i=0;i<RANKS.length;i++){if(x>=RANKS[i][0])r=RANKS[i];else{nx=RANKS[i];break}}return{name:r[1],at:r[0],next:nx?nx[1]:null,need:nx?nx[0]:null,i:RANKS.indexOf(r)}}
var BADGES=[
 ['أول درس','أنهيت أول درس في الثانوي',function(s){return s.lessons>=1}],
 ['قارئ نهم','أنهيت 10 دروس',function(s){return s.lessons>=10}],
 ['خريج المرصد','أنهيت 40 درسًا',function(s){return s.lessons>=40}],
 ['خبير ناشئ','حللت أول حالة في تحدي الخبير',function(s){return s.chal>=1}],
 ['محقق القياس','حللت 15 حالة في تحديات الخبير',function(s){return s.chal>=15}],
 ['سيد المجاهيل','حللت 60 حالة في تحديات الخبير',function(s){return s.chal>=60}],
 ['دفتر عالِم','أرسلت 10 مجموعات قراءات إلى دفتر المختبر',function(s){return s.nb>=10}],
 ['مستقصٍ','أنهيت 3 أنشطة استقصائية',function(s){return s.inqDone>=3}],
 ['رحّالة','قطعت 10 محطات في الرحلات العلمية',function(s){return s.stations>=10}],
 ['شعلة','3 أيام متتالية في المرصد',function(s){return s.streak>=3}],
 ['مثابر','7 أيام متتالية في المرصد',function(s){return s.streak>=7}],
 ['لا يغيب','30 يومًا متتالية في المرصد',function(s){return s.streak>=30}],
 ['صياد الأسئلة','أجبت 7 أسئلة يومية صحيحة',function(s){return s.daily>=7}],
 ['متحدي الأسبوع','حللت 4 ألغاز أسبوعية',function(s){return s.weekly>=4}]];
function badges(s){s=s||stats();return BADGES.map(function(b){return{t:b[0],d:b[1],on:!!b[2](s)}})}
function visit(){var d=get('marsad-days',[]),t=today();if(d[d.length-1]!==t){d.push(t);if(d.length>400)d=d.slice(-400);put('marsad-days',d)}}
function toast(html){var t=D.createElement('div');t.className='mfx-toast';t.setAttribute('role','status');t.innerHTML=html;D.body.appendChild(t);setTimeout(function(){t.remove()},5200)}
var chip=null;
function refreshRank(quiet){var s=stats(),x=xp(s),r=rank(x),prev=get('marsad-rank',null);
 if(chip)chip.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.5 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg><span class="mfx-rn">'+esc(r.name)+' · </span><b>'+x+'</b>';
 if(chip)chip.setAttribute('aria-label','رتبتك '+r.name+'، '+x+' نقطة. افتح مسيرتي');
 if(!quiet&&prev!=null&&r.i>prev)toast('🎉 ارتقيت إلى رتبة <b>'+esc(r.name)+'</b>!<br><a href="me.html" style="color:#F0C35A">افتح مسيرتي</a>');
 var got=badges(s).filter(function(b){return b.on}).map(function(b){return b.t}),old=get('marsad-badges',null);
 if(!quiet&&old){got.filter(function(t){return old.indexOf(t)<0}).forEach(function(t,i){setTimeout(function(){toast('🏅 شارة جديدة: <b>'+esc(t)+'</b>')},800+i*1200)})}
 put('marsad-badges',got);put('marsad-rank',r.i);return{x:x,r:r}}

/* ---------------- 4) آخر ما زاره الطالب ---------------- */
function remember(){var skip=/^(index|me)\.html$/.test(PAGE)||PAGE==='';if(skip)return;
 var t=(D.querySelector('main h1')||{}).textContent||D.title.split('·')[0];t=String(t).trim().slice(0,80);
 put('marsad-last',{u:PAGE+location.search.replace(/[?&]t=[^&]*/,'')+location.hash,t:t,p:D.title.split('·').pop().trim(),at:Date.now()})}

/* ---------------- 5) البحث الفوري ---------------- */
var IDX=null,ov=null,inp,list,sel=0,items=[];
function loadScript(src,cb){var s=D.createElement('script');s.src=src;s.onload=cb;s.onerror=cb;D.head.appendChild(s)}
function openSearch(){if(!ov)buildSearch();ov.hidden=false;inp.value='';run();inp.focus();if(!IDX)loadScript('search-index.js',function(){IDX=(W.MSEARCH||[]).map(function(o){o.n=norm(o.t+' '+(o.s||''));return o});run()})}
function closeSearch(){if(ov)ov.hidden=true}
function buildSearch(){ov=D.createElement('div');ov.className='mfx-ov';ov.id='mfxPal';ov.hidden=true;
 ov.innerHTML='<div class="mfx-pal" role="dialog" aria-modal="true" aria-label="البحث في المرصد"><input type="search" placeholder="ابحث في الدروس والمعامل والتحديات والأدوات…" aria-label="ابحث في المرصد" autocomplete="off"><ul class="mfx-res" role="listbox"></ul><div class="mfx-hint">↑ ↓ للتنقل · Enter للفتح · Esc للإغلاق</div></div>';
 D.body.appendChild(ov);inp=ov.querySelector('input');list=ov.querySelector('ul');
 ov.addEventListener('click',function(e){if(e.target===ov)closeSearch()});inp.addEventListener('input',run);
 inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){sel=Math.min(items.length-1,sel+1);mark();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);mark();e.preventDefault()}else if(e.key==='Enter'&&items[sel]){location.href=items[sel].u;closeSearch()}else if(e.key==='Escape')closeSearch()})}
function run(){if(!list)return;var q=norm(inp.value.trim());
 if(!IDX){list.innerHTML='<li class="mfx-hint">يُحمَّل فهرس المرصد…</li>';return}
 if(!q){items=IDX.filter(function(o){return o.k==='باب'}).slice(0,12)}
 else{var ws=q.split(/\s+/).map(function(w){var x=w.replace(/^(وال|بال|فال|كال|لل|ال)/,'');return x.length>=2?x:w});
  items=IDX.filter(function(o){return ws.every(function(w){return o.n.indexOf(w)>=0})}).sort(function(a,b){return (norm(a.t).indexOf(ws[0])<0)-(norm(b.t).indexOf(ws[0])<0)}).slice(0,40)}
 sel=0;list.innerHTML=items.length?items.map(function(o,i){return '<li><a role="option" href="'+esc(o.u)+'" aria-selected="'+(i===0)+'"'+(/^https?:/.test(o.u)?' target="_self"':'')+'><span class="k">'+esc(o.k)+'</span><span>'+esc(o.t)+(o.s?'<br><small>'+esc(o.s)+'</small>':'')+'</span></a></li>'}).join(''):'<li class="mfx-hint">لا نتائج. جرّب كلمة أخرى.</li>'}
function mark(){list.querySelectorAll('a').forEach(function(a,i){a.setAttribute('aria-selected',i===sel);if(i===sel)a.scrollIntoView({block:'nearest'})})}

/* ---------------- 6) أدوات الشريط العلوي ---------------- */
function headerTools(){var hd=D.querySelector('header .hd');if(!hd)return;var box=D.createElement('div');box.className='mfx-tools';
 var sb=D.createElement('button');sb.type='button';sb.className='mfx-btn';sb.setAttribute('aria-label','ابحث في المرصد');
 sb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span class="mfx-kbd">Ctrl K</span>';sb.onclick=openSearch;
 var vb=D.createElement('a');vb.href='ideas.html';vb.className='mfx-btn mfx-vote';vb.setAttribute('aria-label','صوّت لما يُبنى: اقترح فكرة للمرصد');vb.title='صوّت لما يُبنى';
 vb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/></svg><span class="mfx-vt">صوّت</span>';if(/ideas\.html/.test(location.pathname))vb.setAttribute('aria-current','page');
 chip=D.createElement('a');chip.href='me.html';chip.className='mfx-btn mfx-rank';box.appendChild(sb);box.appendChild(vb);box.appendChild(chip);
 var bg=hd.querySelector('.burger');if(bg)hd.insertBefore(box,bg);else hd.appendChild(box);
 D.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K'||e.key==='ك')){e.preventDefault();openSearch()}else if(e.key==='/'&&!/input|textarea|select/i.test((D.activeElement||{}).tagName||'')){e.preventDefault();openSearch()}})}

/* ---------------- 7) سؤال اليوم ---------------- */
function dayIndex(){return Math.floor((Date.now()+3*36e5)/864e5)}
function daily(el){if(!el)return;el.classList.add('mfx-daily');el.innerHTML='<h3>سؤال اليوم</h3><p class="dm">يُحمَّل السؤال…</p>';
 loadScript('daily-data.js',function(){var P=W.MDAILY||[];if(!P.length){el.innerHTML='';return}
  var n=dayIndex(),Q=P[(n*7919)%P.length],t=today(),st=get('marsad-daily',{}),me=st[t]||null;
  function render(){var done=me&&me.a!=null;
   el.innerHTML='<h3>سؤال اليوم</h3><p class="dm">سؤال واحد لكل زوار المرصد اليوم، من درس «'+esc(Q.l)+'». لك محاولة واحدة.</p><p class="dq">'+bidi(Q.q)+'</p><div class="do">'+Q.o.map(function(o,k){return '<button type="button" data-k="'+k+'"'+(done?' disabled':'')+' class="'+(done?(k===Q.k?'right':(k===me.a?'wrong':'')):'')+'">'+bidi(o)+'</button>'}).join('')+'</div>'+
    (done?'<p class="dm"><b style="color:'+(me.ok?'#7BE495':'#FF7FA8')+'">'+(me.ok?'إجابة صحيحة! +15 نقطة.':'ليست هذه. ')+'</b> '+bidi(Q.ex||'')+'</p><div class="dr"><button class="mfx-btn" type="button" id="mfxShare">شارك نتيجتك</button><a class="mfx-btn" href="'+esc(Q.u)+'">افتح الدرس</a></div><p class="dm">سؤال جديد غدًا. سلسلتك الحالية: '+streak(get('marsad-days',[]))+' يوم.</p>':'');
   el.querySelectorAll('.do button').forEach(function(b){b.onclick=function(){var k=+b.dataset.k;me={a:k,ok:k===Q.k};st[t]=me;put('marsad-daily',st);render();refreshRank()}});
   var sh=el.querySelector('#mfxShare');if(sh)sh.onclick=function(){share(Q,me,t)}}
  render()})}
function share(Q,me,t){var c=D.createElement('canvas');c.width=c.height=1080;var x=c.getContext('2d');x.fillStyle='#0A1430';x.fillRect(0,0,1080,1080);
 for(var i=0;i<220;i++){x.fillStyle='rgba(232,236,246,'+(.2+Math.random()*.7)+')';var r=Math.random()*2.4;x.fillRect(Math.random()*1080,Math.random()*1080,r,r)}
 x.direction='rtl';x.textAlign='center';x.fillStyle='#F0C35A';x.font='700 84px "IBM Plex Sans Arabic",sans-serif';x.fillText('مرصد الفيزياء',540,250);
 x.fillStyle='#E8ECF6';x.font='500 50px "IBM Plex Sans Arabic",sans-serif';x.fillText('سؤال اليوم · '+t,540,360);
 x.font='700 230px sans-serif';x.fillText(me.ok?'✅':'❌',540,640);x.font='600 58px "IBM Plex Sans Arabic",sans-serif';x.fillStyle=me.ok?'#7BE495':'#FF7FA8';x.fillText(me.ok?'أجبت إجابة صحيحة':'حاولت اليوم',540,780);
 x.fillStyle='#B5C2E2';x.font='400 40px "IBM Plex Sans Arabic",sans-serif';x.fillText('سلسلتي: '+streak(get('marsad-days',[]))+' يوم · هل تستطيع أنت؟',540,870);x.fillStyle='#F0C35A';x.fillText('marsad.najmalhosiny.com',540,980);
 var text='مرصد الفيزياء · سؤال اليوم '+t+'\n'+(me.ok?'✅ أجبت إجابة صحيحة':'❌ حاولت اليوم')+'\nهل تستطيع أنت؟ https://marsad.najmalhosiny.com';
 c.toBlob(function(b){var f=W.File&&b?new File([b],'marsad-'+t+'.png',{type:'image/png'}):null;
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],text:text}).catch(function(){})}
  else{var a=D.createElement('a');a.href=URL.createObjectURL(b);a.download='marsad-'+t+'.png';a.click();try{navigator.clipboard.writeText(text)}catch(e){}toast('حُفظت صورة نتيجتك، ونُسخ نص المشاركة.')}},'image/png')}

/* ---------------- 8) التطبيق ---------------- */
function pwa(){if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
 W.addEventListener('beforeinstallprompt',function(e){e.preventDefault();W.MFX_INSTALL=e;D.dispatchEvent(new Event('mfx-install'))})}

/* ---------------- 9) تخطيط صفحات القراءة: عمود للنص وشريط جانبي ثابت ---------------- */
var READ=['huna.html','phone.html','ksa.html','heritage.html','nobel.html','research.html'];
function readLayout(){if(READ.indexOf(PAGE)<0)return;var toc=D.querySelector('main nav.toc');if(!toc)return;
 var host=toc.parentNode,grid=D.createElement('div'),flow=D.createElement('div'),rail=D.createElement('aside');
 grid.className='mfx-read';flow.className='mfx-flow';rail.className='mfx-rail';rail.setAttribute('aria-label',toc.getAttribute('aria-label')||'المحتويات');
 var n=toc.nextSibling,move=[];while(n){move.push(n);n=n.nextSibling}
 host.insertBefore(grid,toc);rail.appendChild(toc);
 var top=D.createElement('a');top.href='#';top.className='mfx-top';top.textContent='↑ أعلى الصفحة';top.onclick=function(e){e.preventDefault();scrollTo({top:0,behavior:RM?'auto':'smooth'})};rail.appendChild(top);
 move.forEach(function(m){flow.appendChild(m)});grid.appendChild(rail);grid.appendChild(flow);
 /* العمودان يغيّران عرض الرسوم بعد رسمها أول مرة: نُبلغ الصفحة لتعيد الرسم كلما تغيّر حجم أي لوحة */
 if('ResizeObserver' in W){var rt,ro=new ResizeObserver(function(){clearTimeout(rt);rt=setTimeout(function(){W.dispatchEvent(new Event('resize'))},120)});[].slice.call(flow.querySelectorAll('canvas')).forEach(function(c){ro.observe(c)})}
 /* إبراز القسم الظاهر في القائمة */
 var links=[].slice.call(toc.querySelectorAll('a[href^="#"]')),map={};links.forEach(function(a){var t=D.getElementById(a.getAttribute('href').slice(1));if(t)map[t.id]=a});
 if('IntersectionObserver' in W){var vis={};var io=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting?e.boundingClientRect.top:null});
   var best=null,bt=1e9;Object.keys(vis).forEach(function(k){if(vis[k]!=null&&Math.abs(vis[k])<bt){bt=Math.abs(vis[k]);best=k}});
   if(best){links.forEach(function(a){a.removeAttribute('aria-current')});map[best].setAttribute('aria-current','true')}},{rootMargin:'-80px 0px -55% 0px'});
  Object.keys(map).forEach(function(id){io.observe(D.getElementById(id))})}}

/* ---------------- 10) عداد الزيارات (منذ الإطلاق في 4 ديسمبر 2026) ---------------- */
/* زيارة واحدة لكل جلسة تصفح: التنقل بين الصفحات في الجلسة نفسها لا يضيف زيارة جديدة */
function hits(){var f=D.querySelector('footer .wrap'),boxes=[].slice.call(D.querySelectorAll('[data-visits]'));
 var line=null;if(f){line=D.createElement('div');line.className='mfx-visits';line.hidden=true;f.appendChild(line)}
 var seen=false;try{seen=sessionStorage.getItem('marsad-visit')==='1'}catch(e){}
 fetch('/api/visits',{method:seen?'GET':'POST',cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(v){
  if(!v||typeof v.total!=='number')return;try{sessionStorage.setItem('marsad-visit','1')}catch(e){}
  var n=function(x){return Number(x).toLocaleString('en-US')};
  if(line){line.innerHTML='زيارات المرصد منذ إطلاقه في 4 ديسمبر 2026: <b>'+n(v.total)+'</b> · اليوم: <b>'+n(v.today)+'</b>';line.hidden=false}
  boxes.forEach(function(b){b.innerHTML='<span class="mfx-vn"><b>'+n(v.total)+'</b><small>زيارة منذ الإطلاق</small></span><span class="mfx-vn"><b>'+n(v.today)+'</b><small>زيارة اليوم</small></span><span class="mfx-vs">منذ إطلاق المرصد في 4 ديسمبر 2026</span>';b.hidden=false});
 }).catch(function(){})}


/* ---------------- 11) دفتر الزوار و«ملاحظة على هذه الصفحة» في تذييل كل صفحة ---------------- */
/* الملاحظات لا تُنشر؛ تصل إلى أ.د. نجم الحصيني فقط (src/guestbook.js) */
function feedback(){var f=D.querySelector('footer .wrap');if(!f)return;
 var row=D.createElement('div');row.className='mfx-fb';
 row.innerHTML=(location.pathname.indexOf('guestbook')<0?'<a href="guestbook.html">✒︎ دفتر الزوار</a>':'')+'<button type="button">لاحظت خطأ أو لديك اقتراح لهذه الصفحة؟</button>';
 f.appendChild(row);
 row.querySelector('button').onclick=function(){var t0=Date.now(),o=D.createElement('div');o.className='mfx-fbo';
  o.innerHTML='<form class="mfx-fbd" novalidate role="dialog" aria-modal="true" aria-labelledby="mfxFbH"><button type="button" class="x" aria-label="إغلاق">×</button><h3 id="mfxFbH">ملاحظة على هذه الصفحة</h3><p>خطأ علمي، أو كتابي، أو معمل لا يعمل، أو اقتراح؟ تصل ملاحظتك إلى أ.د. نجم الحصيني مباشرة ولا تُنشر.</p><textarea name="t" maxlength="1200" required placeholder="اكتب ما لاحظته، وأين في الصفحة…"></textarea><input name="n" maxlength="40" placeholder="اسمك (اختياري)"><input name="e" type="email" maxlength="120" dir="ltr" autocomplete="email" placeholder="بريدك إن أردت ردًا (اختياري)"><small class="mfx-fbn">البريد لا يُنشر ولا يُستخدم إلا للرد على ملاحظتك.</small><input name="w" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="s">أرسل الملاحظة</button><p class="m" role="status" aria-live="polite"></p></form>';
  D.body.appendChild(o);var F=o.querySelector('form'),M=o.querySelector('.m'),close=function(){o.remove();D.removeEventListener('keydown',k)},k=function(e){if(e.key==='Escape')close()};
  D.addEventListener('keydown',k);o.onclick=function(e){if(e.target===o)close()};F.querySelector('.x').onclick=close;F.t.focus();
  F.onsubmit=function(e){e.preventDefault();var t=F.t.value.trim();if(t.length<5){M.textContent='اكتب ملاحظة أوضح قليلًا.';return}var em=F.e.value.trim();if(em&&!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[A-Za-z]{2,}$/.test(em)){M.textContent='تحقّق من كتابة البريد، أو اتركه فارغًا.';return}
   var b=F.querySelector('.s');b.disabled=true;M.textContent='جارٍ الإرسال…';
   fetch('/api/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t,name:F.n.value,email:F.e.value.trim(),hp:F.w.value,t:t0,page:(location.pathname.slice(1)||'index.html')+location.hash})})
   .then(function(r){return r.json()}).then(function(d){if(d.ok){F.innerHTML='<h3>شكرًا لك!</h3><p>وصلت ملاحظتك، وستساعد في تحسين المرصد.'+(F.e.value.trim()?' وسيصلك الرد على بريدك.':'')+'</p><button type="button" class="s">إغلاق</button>';F.querySelector('.s').onclick=close}else{M.textContent=d.err||'تعذّر الإرسال.';b.disabled=false}})
   .catch(function(){M.textContent='تعذّر الاتصال، حاول مرة أخرى.';b.disabled=false})}}}

/* ---------------- 12) عدّادات الاستخدام المجهولة (/api/usage) ---------------- */
/* تُرسل زيادات أعداد فقط (درس أُنجز، قراءات حُفظت في الدفتر، تجربة جوال…)؛ لا تُرسل البيانات نفسها ولا أي معرّف للجهاز أو المستخدم.
   أول مرة يعمل فيها هذا على جهاز تُحفظ نقطة البداية دون إرسال، فالعدّ يبدأ من تاريخ التفعيل. */
var UMAP={lessons:'lessons',pred:'pred',chal:'chal',nb:'nb',inqDone:'inq',stations:'stations',weeklyOk:'weekly',daily:'daily'},uq={},uT=null,uSeen={};
function track(k){if(!k)return;uq[k]=(uq[k]||0)+1;usageSoon()}
function usageSoon(){clearTimeout(uT);uT=setTimeout(usageFlush,2500)}
function usageFlush(){try{
 var s=stats(),base=get('marsad-usage-base',null),cur={},d={},any=false;
 Object.keys(UMAP).forEach(function(k){cur[UMAP[k]]=s[k]||0});
 if(base)Object.keys(cur).forEach(function(k){var v=cur[k]-(base[k]||0);if(v>0){d[k]=v;any=true}});
 put('marsad-usage-base',cur);
 Object.keys(uq).forEach(function(k){d[k]=(d[k]||0)+uq[k];any=true});uq={};
 if(!any)return;
 if(!get('marsad-usage-l',0)){d.learner=1;put('marsad-usage-l',1)}
 var m=today().slice(0,7);if(get('marsad-usage-m','')!==m){d.active=1;put('marsad-usage-m',m)}
 fetch('/api/usage',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),keepalive:true}).catch(function(){})}catch(e){}}
function usageHooks(){
 /* أول تشغيل: نقطة بداية بلا إرسال */
 if(!get('marsad-usage-base',null)){var s=stats(),b={};Object.keys(UMAP).forEach(function(k){b[UMAP[k]]=s[k]||0});put('marsad-usage-base',b)}
 D.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('a,button'):null;if(!t)return;
  if(t.tagName==='A'&&/vl\.najmalhosiny\.com/.test(t.href||''))track('vl');
  else if(t.tagName==='BUTTON'&&t.dataset&&t.dataset.x&&(t.dataset.a==='go'||t.dataset.a==='demo')&&/phone/.test(location.pathname)){if(!uSeen[t.dataset.x]){uSeen[t.dataset.x]=1;track('phone')}}
  usageSoon()},true);
 addEventListener('pagehide',function(){if(uT){clearTimeout(uT);uT=null;usageFlush()}})}

/* ---------------- 13) الاشتراك البريدي «جديد المرصد» (src/subscribe.js) ---------------- */
/* يبقى مخفيًا حتى يُفعَّل الإرسال في الخادم. أي عنصر [data-sub] مخفي في الصفحة يظهر عند التفعيل، وأي زر [data-subopen] يفتح النافذة، وأي حاوية [data-subform] تُملأ بالنموذج. */
function subForm(box){var t0=Date.now(),id='mfxSub'+Math.random().toString(36).slice(2,7);
 box.innerHTML='<form class="mfx-sf" novalidate><div class="r"><label class="mfx-vh" for="'+id+'">بريدك الإلكتروني</label><input id="'+id+'" name="e" type="email" maxlength="160" dir="ltr" autocomplete="email" inputmode="email" placeholder="بريدك الإلكتروني" required><button class="s">اشترك</button></div><label class="c"><input type="checkbox" name="c"><span>عمري 18 سنة أو أكثر، أو وافق ولي أمري على اشتراكي.</span></label><input name="w" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="m" role="status" aria-live="polite"></p><small>رسالة في الأسبوع على الأكثر، وتلغي الاشتراك من أي رسالة. لا نستخدم بريدك لغير ذلك.</small></form>';
 var F=box.querySelector('form'),M=F.querySelector('.m'),B=F.querySelector('.s');
 F.onsubmit=function(e){e.preventDefault();var v=F.e.value.trim();
  if(!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[A-Za-z]{2,}$/.test(v)){M.textContent='تحقّق من كتابة البريد.';F.e.focus();return}
  if(!F.c.checked){M.textContent='ضع علامة على الإقرار أولًا.';F.c.focus();return}
  B.disabled=true;M.textContent='جارٍ الإرسال…';
  fetch('/api/sub',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:v,consent:true,hp:F.w.value,t:t0})}).then(function(r){return r.json()}).then(function(d){
   if(d.ok){box.innerHTML='<div class="mfx-sok" role="status"><b>بقيت خطوة واحدة</b><p>افتح بريدك واضغط «أكّد اشتراكي». إن لم تجد الرسالة خلال دقائق فابحث في البريد غير المرغوب. وإن كنت مشتركًا من قبل فلن تصلك رسالة تأكيد.</p></div>'}
   else{M.textContent=d.err||'تعذّر الإرسال.';B.disabled=false}}).catch(function(){M.textContent='تعذّر الاتصال، حاول مرة أخرى.';B.disabled=false})}}
function subOpen(){var from=D.activeElement,o=D.createElement('div');o.className='mfx-fbo';o.innerHTML='<div class="mfx-fbd" role="dialog" aria-modal="true" aria-labelledby="mfxSubH"><button type="button" class="x" aria-label="إغلاق">×</button><h3 id="mfxSubH">ليصلك جديد المرصد</h3><p>ملخص قصير على بريدك كلما أُضيف معمل أو درس أو تحدٍّ.</p><div data-sf></div></div>';
 D.body.appendChild(o);var close=function(){o.remove();D.removeEventListener('keydown',k);if(from&&from.focus)from.focus()},k=function(e){if(e.key==='Escape')close()};
 D.addEventListener('keydown',k);o.onclick=function(e){if(e.target===o)close()};o.querySelector('.x').onclick=close;subForm(o.querySelector('[data-sf]'));o.querySelector('input').focus()}
function subUI(){fetch('/api/sub').then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||!d.on)return;
 var fb=D.querySelector('.mfx-fb');if(fb){var b=D.createElement('button');b.type='button';b.setAttribute('data-subopen','');b.textContent='اشترك ليصلك الجديد';fb.insertBefore(b,fb.firstChild)}
 [].forEach.call(D.querySelectorAll('[data-subform]'),subForm);[].forEach.call(D.querySelectorAll('[data-sub]'),function(x){x.hidden=false});
 [].forEach.call(D.querySelectorAll('[data-subopen]'),function(x){x.onclick=subOpen})}).catch(function(){})}

/* ---------------- التشغيل ---------------- */
function boot(){try{hits()}catch(e){}try{usageHooks();usageSoon()}catch(e){}try{feedback()}catch(e){}try{subUI()}catch(e){}try{sky()}catch(e){}try{readLayout()}catch(e){}visit();headerTools();refreshRank(true);reveal();countUp();setTimeout(remember,900);pwa();
 addEventListener('hashchange',function(){setTimeout(remember,500)});
 addEventListener('storage',function(){refreshRank()});
 var last=0;D.addEventListener('click',function(){var n=Date.now();if(n-last>1500){last=n;setTimeout(function(){refreshRank()},600)}},true);
 var dl=D.getElementById('mfxDaily');if(dl)daily(dl);
 var cont=D.getElementById('mfxContinue');if(cont){var l=get('marsad-last',null);if(l&&l.u){cont.hidden=false;cont.innerHTML='<a class="mfx-btn" href="'+esc(l.u)+'">تابع من حيث توقفت: '+esc(l.t)+'</a>'}}}
W.MarsadFX={track:track,stats:stats,xp:xp,rank:rank,ranks:RANKS,badges:badges,streak:function(){return streak(get('marsad-days',[]))},daily:daily,last:function(){return get('marsad-last',null)},search:openSearch};
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();
