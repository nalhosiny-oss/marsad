<script>
{
const INQ={'6-2':['lens','العدسة المحدبة'],'6-3':['lens','العدسة المحدبة'],'b1-1':['ohm','قانون أوم والدوائر'],'b2-1':['ohm','قانون أوم والدوائر'],'2-1':['pend','البندول البسيط'],'7-1':['young','تداخل الشق المزدوج']};
const BASE='https://vl.najmalhosiny.com/';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fx=s=>esc(s).replace(/[+°A-Za-z0-9π√½(lλθΔαβωτεγμρφ−|][A-Za-z0-9Ω^∝ₑ½ .=×÷+\-−²³⁻¹⁰⁴⁵⁶⁷⁸⁹√()πθλΔαβωτεγμρφ/½≈°_'′₀₁₂ₛₚ·,%|]*[A-Za-z0-9Ωₑ½)²³⁻¹⁰⁴⁵⁶⁷⁸⁹°₀₁₂ₛₚ'′%θωατγλρμβπφΔ|]|[A-Za-z0-9]/g,m=>'<bdi dir="ltr">'+m+'</bdi>');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let st={};try{st=JSON.parse(localStorage.getItem('marsad-sec3')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('marsad-sec3',JSON.stringify(st))}catch(e){}};
const P=id=>st[id]||(st[id]={});
const app=document.getElementById('app');
let stopLab=null;
const AR=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع'];
const allL=[],CRS={1:{t:'فيزياء <bdi dir="ltr">3-1</bdi>',s:'الفصل الدراسي الأول',ch:S3.ch},2:{t:'فيزياء <bdi dir="ltr">3-2</bdi>',s:'الفصل الدراسي الثاني',ch:S3.ch2||[]}};[1,2].forEach(k=>CRS[k].ch.forEach(c=>c.l.forEach(l=>allL.push({id:l[0],t:l[1],c,k}))));
const dn=id=>id.replace(/^b/,'');let LMETA=null;

function home(k){k=k||1;const C=CRS[k],mine=allL.filter(x=>x.k===k&&S3.L[x.id]),done=mine.filter(x=>st[x.id]&&st[x.id].quiz).length;
 app.innerHTML=`<section class="wrap s3intro"><p class="crumb" style="color:var(--mute);font-size:14px;margin:12px 0 6px"><a href="index.html" style="color:var(--gold);text-decoration:none">الرئيسية</a> › <a href="secondary.html" style="color:var(--gold);text-decoration:none">فيزياء الثانوية</a> › الثالث الثانوي</p><p class="eyebrow">الصف الثالث الثانوي · نظام المسارات</p><h1>الثالث الثانوي</h1>
 <p class="lead">لماذا تتلوّن فقاعة الصابون؟ ولماذا تطفو السفينة الحديدية؟ أسئلة كتابك، تقيس إجاباتها بنفسك.</p>
 <nav class="crs" aria-label="المقرر">${[1,2].map(n=>`<a href="#c${n}" ${n===k?'aria-current="page"':''}><b>${CRS[n].t}</b><span>${CRS[n].s}</span></a>`).join('')}</nav>
 <p class="count">أنهيت <b>${done}</b> من ${mine.length} درسًا. <span>يُحسب الدرس حين تجيب عن كل أسئلة «تحقّق من فهمك».</span></p></section>
 <section class="wrap chmap">${C.ch.map(c=>`<article class="chap" style="--cc:${c.col}"><p class="cn">الفصل ${AR[c.n-1]}</p><h2>${esc(c.t)}</h2><ol>${c.l.map(([id,t])=>{const ok=S3.L[id],dn1=st[id]&&st[id].quiz;return ok?`<li><a href="#l${id}"><span class="no">${dn(id)}</span><span>${esc(t)}</span>${dn1?'<span class="ck" aria-label="أنهيته">✓</span>':'<span class="go">ابدأ ←</span>'}</a></li>`:`<li class="off"><span class="no">${dn(id)}</span><span>${esc(t)}</span><span class="sn">قريبًا</span></li>`}).join('')}</ol></article>`).join('')}</section>`;
}

function lesson(id){
 const L=S3.L[id],me=allL.find(x=>x.id===id),c=me.c,p=P(id),CR=CRS[me.k];LMETA={t:me.t,id};
 if(L.chal){const C=CHAL[L.chal.key],q=P(id);if(Array.isArray(q.chv)&&q.chv.length===C.vals.length)C.vals.splice(0,C.vals.length,...q.chv);else{q.chv=C.vals.slice();save()}}
 const i=allL.indexOf(me),prev=allL.slice(0,i).reverse().find(x=>S3.L[x.id]&&x.k===me.k),next=allL.slice(i+1).find(x=>S3.L[x.id]&&x.k===me.k);
 const steps=[['s-pred','توقّع'],['s-lab','جرّب'],['s-life','حولك'],['s-quiz','تحقّق'],...(L.chal?[['s-chal','تحدي الخبير']]:[]),['s-bridge','إلى الجامعة']];
 const no=k=>steps.findIndex(x=>x[0]===k)+1;
 app.innerHTML=`<section class="wrap lhead" style="--cc:${c.col}"><a class="back" href="#c${me.k}">← خريطة ${CR.t}</a>
 <p class="cn">${CR.t} · الفصل ${AR[c.n-1]}: ${esc(c.t)} · الدرس <bdi dir="ltr">${dn(id)}</bdi></p><h1>${esc(me.t)}</h1>
 <div class="ttools"><button class="btn2" type="button" id="presBtn">وضع العرض</button><a class="btn2" href="teacher.html#p-${id}">حزمة المعلم</a></div><div id="asgBar"></div>
 <div class="gv"><details class="goals" open><summary>الأهداف</summary><ul>${L.goals.map(g=>`<li>${fx(g)}</li>`).join('')}</ul></details>${L.vocab?`<details class="goals"><summary>المفردات</summary><dl class="voc">${L.vocab.map(v=>`<dt>${fx(v[0])}</dt><dd>${fx(v[1])}</dd>`).join('')}</dl></details>`:''}</div>
 <ol class="steps">${steps.map(s=>`<li><a href="#${s[0]}">${s[1]}</a></li>`).join('')}</ol></section>
 <section class="wrap blk" id="s-pred"><h2><span>${no('s-pred')}</span> توقّع قبل أن تجرّب</h2><div class="card"><p class="pq">${fx(L.pred.q)}</p><div class="opts" id="pred">${L.pred.o.map((o,k)=>`<button type="button" data-k="${k}" aria-pressed="${p.pred===k}">${fx(o)}</button>`).join('')}</div><div id="predOut"></div></div></section>
 <section class="wrap blk" id="s-lab"><h2><span>${no('s-lab')}</span> المعمل</h2><div id="lab"></div>${INQ[id]?`<p class="sub inqx">🔬 جرّبه بالاستقصاء: <a href="inquiry.html#${INQ[id][0]}">نشاط «${INQ[id][1]}» في المختبر الاستقصائي</a>، بمراحله الخمس من التوقّع إلى نقل المعرفة.</p>`:''}</section>
 <section class="wrap blk" id="s-life"><h2><span>${no('s-life')}</span> الفيزياء حولك</h2><div class="life">${L.life.map(x=>`<div class="lc"><h3>${esc(x.h)}</h3><p>${fx(x.p)}</p></div>`).join('')}</div></section>
 <section class="wrap blk" id="s-quiz"><h2><span>${no('s-quiz')}</span> تحقّق من فهمك</h2><p class="sub">أسئلة بنمط اختبار التحصيلي. اطلب التلميح إن احتجته قبل أن تجيب.</p><div id="quiz"></div></section>
 ${L.chal?(()=>{const C=CHAL[L.chal.key];return `<section class="wrap blk" id="s-chal"><h2><span>${no('s-chal')}</span> تحدي الخبير</h2><div class="card chal"><p>${fx(L.chal.p)}</p>${L.chal.lab?'<div id="chLab" class="chlab"></div>':''}
  <div class="chrow"><label>${esc(C.what)} <select id="chC">${C.opts.map((o,k)=>`<option value="${k}">${esc(o)}${p.chal&&p.chal[k]?' ✓':''}</option>`).join('')}</select></label>
  <label>${fx(C.label)} <input id="chV" inputmode="decimal" dir="ltr" placeholder="?"> <bdi dir="ltr">${esc(C.unit)}</bdi></label><button class="btn" type="button" id="chB">تحقّق</button></div>
  <p id="chOut" aria-live="polite"></p><button class="hint" type="button" id="chH">تلميح</button><p class="hn" id="chHt" hidden>${fx(L.chal.hint)}</p></div></section>`})():''}
 <section class="wrap blk" id="s-bridge"><h2><span>${no('s-bridge')}</span> جسر إلى الجامعة</h2><p class="sub">ما تعلمته هنا تجده أعمق في هذه المعامل الجامعية:</p>
 <div class="bridge">${L.bridge.map(b=>`<a href="${esc(BASE+b.u)}"><small>${esc(b.c)}</small><b>${esc(b.t)}</b></a>`).join('')}</div>
 ${L.trip?`<a class="tripl" href="trips.html#${esc(L.trip[0])}"><small>رحلة علمية تبدأ من هذا الدرس</small><b>${esc(L.trip[1])}</b><span>${esc(L.trip[2])}</span></a>`:''}</section>
 <nav class="wrap pn" aria-label="التنقل بين الدروس">${prev?`<a href="#l${prev.id}">→ ${esc(dn(prev.id)+' '+prev.t)}</a>`:'<span></span>'}${next?`<a href="#l${next.id}">${esc(dn(next.id)+' '+next.t)} ←</a>`:'<span></span>'}</nav>`;
 // التوقع وبنك الأخطاء المفاهيمية
 const showPred=()=>{const o=document.getElementById('predOut');if(p.pred==null){o.innerHTML='';return}
  const ok=p.pred===L.pred.k,mis=!ok&&L.pred.mis&&L.pred.mis[p.pred];
  o.innerHTML=`<p class="saved">سجّلنا توقعك. جرّب الآن في المعمل، ثم ارجع وقارن.</p>${p.predShow?`<div class="ans ${ok?'ok':'no'}"><b>${ok?'توقعك صحيح.':'توقعك يحتاج مراجعة.'}</b> ${fx(L.pred.ans)}</div>${mis?`<div class="mis"><p class="mt">خطأ مفاهيمي شائع</p><p><b>${fx(mis[0])}</b></p><p><span>لماذا نظن ذلك؟</span> ${fx(mis[1])}</p></div>`:''}`:'<button class="btn2" id="cmp" type="button">قارن توقعك بالنتيجة</button>'}`;
  const b=document.getElementById('cmp');if(b)b.onclick=()=>{p.predShow=1;save();showPred()}};
 document.querySelectorAll('#pred button').forEach(b=>b.onclick=()=>{p.pred=+b.dataset.k;p.predShow=0;save();document.querySelectorAll('#pred button').forEach(x=>x.setAttribute('aria-pressed',x===b));showPred()});
 showPred();
 document.querySelectorAll('.steps a').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView({behavior:'smooth'})});
 quiz(L,p);
 if(L.lab==='periodic')stopLab=labPeriodic(document.getElementById('lab'),L.tabs,c.col);
 else if(LABS[L.lab])stopLab=makeLab(document.getElementById('lab'),LABS[L.lab],L.tabs,c.col,fx,{t:me.t,id,k:'sec3'});
 if(L.chal&&L.chal.lab&&LABS[L.chal.lab]){const s1=stopLab,s2=makeLab(document.getElementById('chLab'),LABS[L.chal.lab],L.chal.tabs,c.col,fx,{t:me.t,id,k:'sec3'});stopLab=()=>{if(s1)s1();s2()}}
 if(L.chal)chal(L,p);
 ASGR=null;const T=window.MarsadAsg&&MarsadAsg.fromURL();if(T&&T.task.k==='t'&&T.task.a===id){const md=T.task.m||'a',n=L.quiz.length;
  ASGR=MarsadAsg.mount(document.getElementById('asgBar'),T,()=>{const ans=Object.keys(p.qa||{}).length,got=L.quiz.filter((x,i)=>(p.qa||{})[i]===x.k).length,sol=Object.keys(p.chal||{}).length;
   if(md==='q')return{done:ans===n,s:got/n*100,x:got,msg:'أجب عن كل أسئلة التحصيلي في القسم «تحقّق من فهمك».'};
   if(md==='c')return{done:sol>=1,s:sol/3*100,x:sol,msg:'حلّ حالة واحدة على الأقل في «تحدي الخبير».'};
   return{done:ans===n&&sol>=1,s:50*got/n+50*sol/3,x:got,msg:'أجب عن كل أسئلة التحصيلي، وحلّ حالة واحدة على الأقل في «تحدي الخبير».'}},{title:'الدرس '+dn(id)+': '+me.t,rule:{q:'الدرجة: نسبة إجاباتك الصحيحة في أسئلة التحصيلي.',c:'الدرجة: عدد الحالات التي حللتها في تحدي الخبير من ثلاث.',a:'الدرجة: 50 لأسئلة التحصيلي و50 لتحدي الخبير.'}[md]})}
 document.getElementById('presBtn').onclick=()=>setPresent(true,id);
 if(PRES)setPresent(true,id);
}
function chal(L,p){const C=CHAL[L.chal.key],sel=document.getElementById('chC'),inp=document.getElementById('chV'),out=document.getElementById('chOut');p.chal=p.chal||{};p.tries=p.tries||{};
 document.getElementById('chH').onclick=e=>{document.getElementById('chHt').hidden=false;e.target.remove()};
 document.getElementById('chB').onclick=()=>{const k=+sel.value,x=parseFloat(String(inp.value).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫','.').replace(',','.')),m=C.vals[k],tol=C.tol||0.03;
  if(isFinite(x)&&/×10/.test(C.unit)&&(Math.abs(x)<Math.abs(m)*1e-3||Math.abs(x)>Math.abs(m)*1e3)){out.innerHTML='اكتب العدد الذي يُضرب في <bdi dir="ltr">'+esc(C.unit.split(' ')[0].replace('×',''))+'</bdi> فقط.';return}
  if(!isFinite(x)||(x<=0&&!C.neg)){out.innerHTML='اكتب قيمة موجبة'+(C.unit?' بالوحدة <bdi dir="ltr">'+esc(C.unit)+'</bdi>':'')+'.';return}
  const e=(x-m)/m;p.tries[k]=(p.tries[k]||0)+1;
  if(Math.abs(e)<=tol){p.chal[k]=1;save();asgR();sel.options[k].text=C.opts[k]+' ✓';out.innerHTML=`<span class="okc">أحسنت! القيمة الحقيقية <bdi dir="ltr">${C.fmt?C.fmt(m):f2(m)} ${esc(C.unit)}</bdi>، وخطؤك <bdi dir="ltr">${f2(Math.abs(e)*100,1)}%</bdi>.</span> ${Object.keys(p.chal).length===C.opts.length?esc(C.done):'جرّب خيارًا آخر.'}`}
  else{save();out.innerHTML=p.tries[k]>=3?`ليست ضمن <bdi dir="ltr">${Math.round(tol*100)}%</bdi>: تقديرك ${e>0?'أكبر':'أصغر'} من القيمة الحقيقية. ${fx(C.tip||'راجع التلميح.')}`:`ليست ضمن <bdi dir="ltr">${Math.round(tol*100)}%</bdi> من القيمة الحقيقية. راجع قياسك وحسابك.`}}}
let ASGR=null;const asgR=()=>{if(ASGR)ASGR.refresh()};
let PRES=new URLSearchParams(location.search).get('present')==='1';
function setPresent(on,id){PRES=on;document.body.classList.toggle('present',on);let b=document.getElementById('pbadge');if(!on){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='pbadge';b.className='pbadge';document.body.appendChild(b)}
 const u='https://marsad.najmalhosiny.com/sec3.html#l'+id,q=qrcode(0,'M');q.addData(u);q.make();
 b.innerHTML=q.createSvgTag({cellSize:4,margin:1,scalable:true})+'<span>امسح لتفتح الدرس</span><button type="button" id="pexit">إنهاء العرض</button>';
 document.getElementById('pexit').onclick=()=>setPresent(false);window.scrollTo(0,document.getElementById('s-pred').offsetTop-10)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&PRES)setPresent(false)});

function quiz(L,p){
 const q=document.getElementById('quiz');p.qa=p.qa||{};
 const draw=()=>{const n=L.quiz.length,got=L.quiz.filter((x,i)=>p.qa[i]===x.k).length,ans=Object.keys(p.qa).length;
  q.innerHTML=L.quiz.map((x,i)=>{const a=p.qa[i];return `<div class="qc"><p class="qq"><span>${i+1}</span><span>${fx(x.q)}</span></p><div class="opts">${x.o.map((o,k)=>`<button type="button" data-i="${i}" data-k="${k}" ${a!=null?'disabled':''} class="${a!=null?(k===x.k?'right':(k===a?'wrong':'')):''}">${fx(o)}</button>`).join('')}</div>
  ${a==null?(x.hint?`<button class="hint" type="button" data-h="${i}">تلميح</button><p class="hn" id="h${i}" hidden>${fx(x.hint)}</p>`:''):`<p class="ex"><b>${a===x.k?'إجابة صحيحة.':'الإجابة الصحيحة: '+fx(x.o[x.k])+'.'}</b> ${fx(x.ex)}</p>`}</div>`}).join('')+
  (ans===n?`<div class="score"><b>${got} من ${n}</b><span>${got===n?'ممتاز! أتقنت هذا الدرس.':got>=n-2?'جيد جدًا. راجع الحلول للأسئلة التي أخطأت فيها.':'راجع المعمل والحلول، ثم أعد المحاولة.'}</span><button class="btn2" id="redo" type="button">أعد المحاولة</button></div>`:'');
  q.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{p.qa[+b.dataset.i]=+b.dataset.k;if(Object.keys(p.qa).length===n)p.quiz=1;save();draw();asgR()});
  q.querySelectorAll('button[data-h]').forEach(b=>b.onclick=()=>{document.getElementById('h'+b.dataset.h).hidden=false;b.remove()});
  const r=document.getElementById('redo');if(r)r.onclick=()=>{p.qa={};save();draw();asgR()}};
 draw();
}

// ---------- lab: periodic motion ----------
function labPeriodic(root,T,col){
 const G=9.8,SPR={a:{n:'النابض (أ)',k:25},b:{n:'النابض (ب)',k:60}};
 const S={tab:'hooke',spr:'a',m:100,ms:100,L:0.5,mp:50,amp:10,speed:1,rows:{hooke:[],spring:[],pend:[]},meas:null,t:0,x:0};
 root.innerHTML=`<div class="lab"><div class="ltabs" role="tablist">${Object.keys(T).map(k=>`<button role="tab" type="button" data-t="${k}">${esc(T[k].n)}</button>`).join('')}</div>
 <div class="lgrid"><div class="stage"><canvas id="cv" aria-label="رسم المعمل"></canvas><div class="watch" id="watch" hidden></div></div>
 <div class="side"><div class="ctl" id="ctl"></div><ol class="task" id="task"></ol></div></div>
 <div class="lgrid2"><div class="tbl" id="tbl"></div><div class="gr"><canvas id="gv" aria-label="الرسم البياني"></canvas><p id="fit" class="fit"></p></div></div></div>`;
 const cv=root.querySelector('#cv'),gv=root.querySelector('#gv'),ctl=root.querySelector('#ctl'),watch=root.querySelector('#watch');
 const fit=c=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=Math.max(1,r.width*d);c.height=Math.max(1,r.height*d)};
 const noise=()=>(Math.random()-.5)*0.12;
 const per=()=>S.tab==='spring'?2*Math.PI*Math.sqrt(S.ms/1000/SPR.a.k):2*Math.PI*Math.sqrt(S.L/G);
 function controls(){
  root.querySelectorAll('.ltabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===S.tab));
  root.querySelector('#task').innerHTML=T[S.tab].task.map(t=>`<li>${fx(t)}</li>`).join('');
  const sl=(id,lab,min,max,step,v,u)=>`<label>${lab} <output id="o${id}">${v} ${u}</output><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
  const spd=`<label>سرعة العرض <select id="spd"><option value="1">عادية</option><option value="4">أسرع ×4</option></select></label>`;
  if(S.tab==='hooke')ctl.innerHTML=`<div class="seg">${Object.keys(SPR).map(k=>`<button type="button" data-s="${k}" aria-pressed="${S.spr===k}">${SPR[k].n}</button>`).join('')}</div>${sl('m','الكتلة المعلقة',0,500,50,S.m,'g')}<p class="read" id="rd"></p><button class="btn" id="rec" type="button">سجّل القراءة</button>`;
  if(S.tab==='spring')ctl.innerHTML=`${sl('ms','الكتلة',100,500,50,S.ms,'g')}${spd}<button class="btn" id="go" type="button">قِس زمن 10 اهتزازات</button>`;
  if(S.tab==='pend')ctl.innerHTML=`${sl('L','طول الخيط l',0.2,1.5,0.05,S.L.toFixed(2),'m')}<div class="seg"><button type="button" data-p="50" aria-pressed="${S.mp===50}">ثقل البندول 50 g</button><button type="button" data-p="200" aria-pressed="${S.mp===200}">ثقل البندول 200 g</button></div>${sl('amp','زاوية انحراف الخيط',4,14,1,S.amp,'°')}${spd}<button class="btn" id="go" type="button">قِس زمن 10 اهتزازات</button>`;
  ctl.insertAdjacentHTML('beforeend',`<button class="btn2" id="clr" type="button">امسح الجدول</button>${window.MarsadNB?'<button class="btn2" id="nbb" type="button">أرسل إلى دفتر المختبر</button><p class="nbm" id="nbm" aria-live="polite"></p>':''}`);
  const nbb=ctl.querySelector('#nbb');if(nbb)nbb.onclick=()=>{const m=ctl.querySelector('#nbm'),R=S.rows[S.tab];if(!R.length){m.textContent='سجّل قراءة واحدة على الأقل أولًا.';return}
   const N=S.tab==='hooke'?{cols:[{n:'رقم النابض',u:''},{n:'m',u:'g'},{n:'F',u:'N'},{n:'x',u:'m'}],rows:R.map(r=>[r.s==='a'?1:2,r.m,+r.F.toFixed(3),+(r.x/100).toFixed(4)]),an:{x:3,y:2,m:'prop',res:[{n:'k',e:'b',u:'N/m'}]},note:'قانون هوك F = kx: ميل F مقابل x هو ثابت النابض k. النابض (أ) رقمه 1 والنابض (ب) رقمه 2: احصر الملاءمة على قراءات نابض واحد بإلغاء تحديد صفوف الآخر.'}
    :S.tab==='spring'?{cols:[{n:'m',u:'kg'},{n:'t₁₀',u:'s'},{n:'T',u:'s'}],rows:R.map(r=>[r.k/1000,r.t10,+(r.t10/10).toFixed(4)]),an:{x:0,y:2,ty:'sq',m:'prop',res:[{n:'k',e:'4*pi^2/b',u:'N/m'}]},note:'T² = (4π²/k)·m: ارسم T² مقابل m، فالميل 4π²/k.'}
    :{cols:[{n:'l',u:'m'},{n:'t₁₀',u:'s'},{n:'T',u:'s'}],rows:R.map(r=>[r.k,r.t10,+(r.t10/10).toFixed(4)]),an:{x:0,y:2,ty:'sq',m:'prop',res:[{n:'g',e:'4*pi^2/b',u:'m/s²'}],th:'9.8'},note:'T² = (4π²/g)·l: ارسم T² مقابل l، فالميل 4π²/g.'};
   const id=MarsadNB.add(Object.assign({t:(LMETA?LMETA.t+' · ':'')+T[S.tab].n,src:'sec3:'+(LMETA?LMETA.id:'')+':'+S.tab},N));MarsadNB.toast(m,id)};
  const on=(id,f)=>{const e=ctl.querySelector('#'+id);if(e)e.addEventListener('input',()=>{f(+e.value);const o=ctl.querySelector('#o'+id);if(o)o.textContent=(id==='L'?(+e.value).toFixed(2):e.value)+' '+(id==='L'?'m':id==='amp'?'°':'g')})};
  on('m',v=>S.m=v);on('ms',v=>{S.ms=v;S.meas=null});on('L',v=>{S.L=v;S.meas=null});on('amp',v=>S.amp=v);
  const sp=ctl.querySelector('#spd');if(sp){sp.value=S.speed;sp.onchange=()=>S.speed=+sp.value}
  ctl.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.spr=b.dataset.s;controls()});
  ctl.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{S.mp=+b.dataset.p;S.meas=null;controls()});
  const rec=ctl.querySelector('#rec');if(rec)rec.onclick=()=>{if(!S.m)return;const x=S.m/1000*G/SPR[S.spr].k;S.rows.hooke.push({s:S.spr,m:S.m,F:S.m/1000*G,x:Math.round(x*1000)/10});table()};
  const go=ctl.querySelector('#go');if(go)go.onclick=()=>{S.meas={t0:S.t,P:per(),key:S.tab==='spring'?S.ms:S.L,mp:S.mp};watch.hidden=false};
  ctl.querySelector('#clr').onclick=()=>{S.rows[S.tab]=[];table()};
  table();
 }
 function table(){
  const R=S.rows[S.tab],tb=root.querySelector('#tbl');let h='',pts=[],xl='',yl='';
  if(S.tab==='hooke'){h=`<table><thead><tr><th>النابض</th><th>m (g)</th><th>F = mg (N)</th><th>x (cm)</th></tr></thead><tbody>${R.map(r=>`<tr><td>${r.s==='a'?'أ':'ب'}</td><td>${r.m}</td><td>${r.F.toFixed(2)}</td><td>${r.x.toFixed(1)}</td></tr>`).join('')}</tbody></table>`;
   pts=R.map(r=>({x:r.x/100,y:r.F,g:r.s}));xl='الاستطالة x (m)';yl='القوة F (N)'}
  else{const sp=S.tab==='spring';h=`<table><thead><tr><th>${sp?'m (g)':'l (m)'}</th>${sp?'':'<th>ثقل البندول</th>'}<th>زمن 10 اهتزازات (s)</th><th>T (s)</th><th>T² (s²)</th></tr></thead><tbody>${R.map(r=>`<tr><td>${sp?r.k:r.k.toFixed(2)}</td>${sp?'':`<td>${r.mp} g</td>`}<td>${r.t10.toFixed(2)}</td><td>${(r.t10/10).toFixed(3)}</td><td>${((r.t10/10)**2).toFixed(3)}</td></tr>`).join('')}</tbody></table>`;
   pts=R.map(r=>({x:sp?r.k/1000:r.k,y:(r.t10/10)**2,g:'a'}));xl=sp?'الكتلة m (kg)':'الطول l (m)';yl='T² (s²)'}
  tb.innerHTML=R.length?h:`<p class="empty">الجدول فارغ. سجّل قراءاتك لتظهر هنا وعلى الرسم البياني.</p>`;
  plot(pts,xl,yl);
 }
 function slope(P){let a=0,b=0;P.forEach(p=>{a+=p.x*p.y;b+=p.x*p.x});return b?a/b:0}
 function plot(pts,xl,yl){
  fit(gv);const c=gv.getContext('2d'),W=gv.width,H=gv.height,d=W/Math.max(1,gv.getBoundingClientRect().width);
  c.clearRect(0,0,W,H);const l=48*d,r=W-14*d,t=14*d,b=H-38*d;
  const xm=Math.max(...pts.map(p=>p.x),S.tab==='hooke'?0.2:S.tab==='spring'?0.5:1.5)*1.1,ym=Math.max(...pts.map(p=>p.y),S.tab==='hooke'?5:S.tab==='spring'?0.8:6.5)*1.1;
  const X=x=>l+(r-l)*x/xm,Y=y=>b-(b-t)*y/ym;
  c.strokeStyle='#2B3E70';c.lineWidth=1*d;c.font=`${11*d}px "IBM Plex Sans Arabic",sans-serif`;c.fillStyle='#9FB3E0';
  for(let k=0;k<=4;k++){const yy=t+(b-t)*k/4;c.beginPath();c.moveTo(l,yy);c.lineTo(r,yy);c.stroke();c.textAlign='right';c.fillText((ym*(1-k/4)).toFixed(ym<2?2:1),l-6*d,yy+4*d);const xx=l+(r-l)*k/4;c.textAlign='center';c.fillText((xm*k/4).toFixed(xm<1?2:1),xx,b+14*d)}
  c.fillStyle='#C9D5F2';c.textAlign='center';c.fillText(xl,(l+r)/2,H-6*d);c.save();c.translate(12*d,(t+b)/2);c.rotate(-Math.PI/2);c.fillText(yl,0,0);c.restore();
  const out=[];
  ['a','b'].forEach(g=>{const P=pts.filter(p=>p.g===g);if(!P.length)return;const cc=g==='a'?col:'#6FD6FF';
   P.forEach(p=>{c.fillStyle=cc;c.beginPath();c.arc(X(p.x),Y(p.y),4.5*d,0,7);c.fill()});
   if(P.length>=3){const m=slope(P);c.strokeStyle=cc;c.setLineDash([6*d,5*d]);c.lineWidth=1.5*d;c.beginPath();c.moveTo(X(0),Y(0));const xe=Math.min(xm,ym/m);c.lineTo(X(xe),Y(m*xe));c.stroke();c.setLineDash([]);
    if(S.tab==='hooke')out.push(`ميل ${g==='a'?'النابض (أ)':'النابض (ب)'} = ثابت النابض k ≈ <b>${m.toFixed(1)} N/m</b>`);
    else if(S.tab==='spring')out.push(`للاستزادة: الميل ≈ ${m.toFixed(2)} s²/kg، ومنه k = 4π² ÷ الميل ≈ <b>${(4*Math.PI**2/m).toFixed(1)} N/m</b>`);
    else out.push(`الميل ≈ ${m.toFixed(2)} s²/m، ومنه g = 4π² ÷ الميل ≈ <b>${(4*Math.PI**2/m).toFixed(2)} m/s²</b>`)}});
  root.querySelector('#fit').innerHTML=out.length?out.join('<br>'):(pts.length?'سجّل ثلاث قراءات على الأقل ليُرسم أفضل خط ويُحسب الميل.':'');
 }
 // ---------- drawing ----------
 let last=performance.now(),stop=false;
 function frame(now){if(stop)return;const dt=Math.min(.05,(now-last)/1000);last=now;S.t+=dt*((S.meas||!RM)?S.speed:0);draw();if(S.meas){const el=S.t-S.meas.t0,n=Math.min(10,Math.floor(el/S.meas.P+1e-9));
  watch.innerHTML=`<b>${Math.min(el,10*S.meas.P).toFixed(2)} s</b><span>اهتزازات كاملة: ${n} / 10</span>`;
  if(el>=10*S.meas.P){const t10=Math.round((10*S.meas.P+noise())*100)/100;S.rows[S.tab].push({k:S.meas.key,mp:S.meas.mp,t10});S.meas=null;table();setTimeout(()=>{if(!S.meas)watch.hidden=true},1500)}}
  requestAnimationFrame(frame)}
 function draw(){fit(cv);const c=cv.getContext('2d'),W=cv.width,H=cv.height,u=Math.min(W,H),d=W/Math.max(1,cv.getBoundingClientRect().width);c.clearRect(0,0,W,H);
  const top=H*.08;c.fillStyle='#2B3E70';c.fillRect(W*.2,top-6*d,W*.6,8*d);
  if(S.tab==='hooke'||S.tab==='spring'){
   let k=S.tab==='hooke'?SPR[S.spr].k:SPR.a.k,m=(S.tab==='hooke'?S.m:S.ms)/1000;const x0=m*G/k;
   let y;if(S.tab==='hooke'){S.x+=(x0-S.x)*.12;y=S.x}else{const w=Math.sqrt(k/m),A=0.04;y=x0+A*Math.cos(w*(S.meas?S.t-S.meas.t0:S.t))}
   const scale=(H*.62)/0.3,L0=H*.16,cx=W*.5,y1=top+L0+y*scale,coils=14,wd=u*.06*(S.tab==='hooke'&&S.spr==='b'?.8:1);
   // ruler
   if(S.tab==='hooke'){const rx=W*.72;c.strokeStyle='#9FB3E0';c.fillStyle='#9FB3E0';c.lineWidth=1*d;c.beginPath();c.moveTo(rx,top+L0);c.lineTo(rx,top+L0+0.3*scale);c.stroke();c.font=`${10*d}px sans-serif`;c.textAlign='left';
    for(let i=0;i<=30;i++){const yy=top+L0+i/100*scale;c.beginPath();c.moveTo(rx,yy);c.lineTo(rx+(i%5?5:10)*d,yy);c.stroke();if(i%5===0)c.fillText(i+' cm',rx+13*d,yy+3*d)}
    c.strokeStyle=col;c.setLineDash([4*d,4*d]);c.beginPath();c.moveTo(cx,y1);c.lineTo(rx,y1);c.stroke();c.setLineDash([]);
    const rd=root.querySelector('#rd');if(rd)rd.innerHTML=`الاستطالة (الإزاحة) x = <b>${(x0*100).toFixed(1)} cm</b>`}
   c.strokeStyle=S.tab==='hooke'&&S.spr==='b'?'#6FD6FF':'#C9D5F2';c.lineWidth=2.2*d;c.beginPath();c.moveTo(cx,top);c.lineTo(cx,top+L0*.15);
   const seg=(y1-top-L0*.3)/coils;for(let i=0;i<coils;i++)c.lineTo(cx+(i%2?-wd:wd),top+L0*.15+seg*(i+.5));c.lineTo(cx,y1-L0*.15);c.lineTo(cx,y1);c.stroke();
   if(m>0){const s=u*(.07+.05*Math.sqrt(m/0.5));c.fillStyle=col;c.fillRect(cx-s/2,y1,s,s*.9);c.fillStyle='#0A1430';c.font=`${Math.max(10*d,s*.28)}px sans-serif`;c.textAlign='center';c.fillText(Math.round(m*1000)+' g',cx,y1+s*.58)}
  }else{
   const th0=S.amp*Math.PI/180,w=Math.sqrt(G/S.L),th=th0*Math.cos(w*(S.meas?S.t-S.meas.t0:S.t));const sc=(H*.78)/1.5,px=W*.5,py=top,bx=px+Math.sin(th)*S.L*sc,by=py+Math.cos(th)*S.L*sc;
   c.strokeStyle='#2B3E70';c.setLineDash([4*d,4*d]);c.beginPath();c.moveTo(px,py);c.lineTo(px,py+S.L*sc+20*d);c.stroke();c.setLineDash([]);
   c.strokeStyle='#C9D5F2';c.lineWidth=1.6*d;c.beginPath();c.moveTo(px,py);c.lineTo(bx,by);c.stroke();
   const r=(S.mp===200?13:9)*d;const g=c.createRadialGradient(bx-r*.3,by-r*.3,1,bx,by,r);g.addColorStop(0,'#FFF3CC');g.addColorStop(1,col);c.fillStyle=g;c.beginPath();c.arc(bx,by,r,0,7);c.fill();
   c.fillStyle='#9FB3E0';c.font=`${11*d}px sans-serif`;c.textAlign='center';c.fillText('l = '+S.L.toFixed(2)+' m',px,H-8*d)}
 }
 root.querySelectorAll('.ltabs button').forEach(b=>b.onclick=()=>{S.tab=b.dataset.t;S.meas=null;watch.hidden=true;controls()});
 controls();requestAnimationFrame(frame);
 addEventListener('resize',table);
 return()=>{stop=true;removeEventListener('resize',table)};
}

function route(){if(stopLab){stopLab();stopLab=null}let h=location.hash.slice(1);const T0=window.MarsadAsg&&MarsadAsg.fromURL();if(!h&&T0&&T0.task.k==='t'&&S3.L[T0.task.a]){h='l'+T0.task.a;history.replaceState(null,'','#'+h)}
 if(h.startsWith('l')&&S3.L[h.slice(1)]){lesson(h.slice(1));scrollTo(0,0)}else if(!h.startsWith('s-')){home(h==='c2'?2:1);scrollTo(0,0)}}
addEventListener('hashchange',route);route();
}
</script>
