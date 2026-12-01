<script>
{
const BASE='https://vl.najmalhosiny.com/';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fx=s=>esc(s).replace(/[A-Za-z0-9π√½(lλθΔαβ−|][A-Za-z0-9 .=×÷+\-−²³⁻¹⁰⁴⁵⁶⁷⁸⁹√()πθλΔαβ/½≈°_'′₀₁₂ₛₚ·,%|]*[A-Za-z0-9)²³⁻¹⁰⁴⁵⁶⁷⁸⁹°₀₁₂ₛₚ'′%|]|[A-Za-z0-9]/g,m=>'<bdi dir="ltr">'+m+'</bdi>');
let st={};try{st=JSON.parse(localStorage.getItem('marsad-sec2')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('marsad-sec2',JSON.stringify(st))}catch(e){}};
const P=id=>st[id]||(st[id]={});
const app=document.getElementById('app');
let stopLab=null;
const AR=['الأول','الثاني','الثالث','الرابع','الخامس','السادس'];
const CRS={t:'فيزياء <bdi dir="ltr">2</bdi>',s:'الفصل الدراسي الأول'};
const allL=[];S2.ch.forEach(c=>c.l.forEach(l=>allL.push({id:l[0],t:l[1],c})));

function home(){const total=allL.length,ready=allL.filter(x=>S2.L[x.id]).length;
 app.innerHTML=`<section class="wrap s3intro"><p class="eyebrow">الصف الثاني الثانوي · نظام المسارات</p><h1>الثاني الثانوي</h1>
 <p class="lead">دروس كتاب ${CRS.t} للفصل الدراسي الأول، الذي يدرسه طلاب المسار العام ومسار علوم الحاسب والهندسة ومسار الصحة والحياة. لكل درس صفحة فيها: سؤال تتوقع إجابته، ومعمل تفاعلي تقيس فيه بنفسك وترسل قراءاته إلى دفتر المختبر، والفيزياء من حولك، وأسئلة بنمط اختبار التحصيلي بتلميحات وحلول، وتحدي الخبير، وجسر يريك أين يقودك الدرس في الجامعة.</p>
 <p class="count"><b>${ready}</b> من ${total} درسًا جاهز${ready<total?'، والبقية تُضاف تباعًا':''}.</p></section>
 <section class="wrap chmap">${S2.ch.map(c=>`<article class="chap" style="--cc:${c.col}"><p class="cn">الفصل ${AR[c.n-1]}</p><h2>${esc(c.t)}</h2><ol>${c.l.map(([id,t])=>{const ok=S2.L[id],done=st[id]&&st[id].quiz;return ok?`<li><a href="#l${id}"><span class="no">${id}</span><span>${esc(t)}</span>${done?'<span class="ck" aria-label="أنهيته">✓</span>':'<span class="go">ابدأ ←</span>'}</a></li>`:`<li class="off"><span class="no">${id}</span><span>${esc(t)}</span><span class="sn">قريبًا</span></li>`}).join('')}</ol></article>`).join('')}</section>`;
}

function lesson(id){
 const L=S2.L[id],me=allL.find(x=>x.id===id),c=me.c,p=P(id);
 const i=allL.indexOf(me),prev=allL.slice(0,i).reverse().find(x=>S2.L[x.id]),next=allL.slice(i+1).find(x=>S2.L[x.id]);
 const steps=[['s-pred','توقّع'],['s-lab','جرّب'],['s-life','حولك'],['s-quiz','تحقّق'],...(L.chal?[['s-chal','تحدي الخبير']]:[]),['s-bridge','إلى الجامعة']];
 const no=k=>steps.findIndex(x=>x[0]===k)+1;
 app.innerHTML=`<section class="wrap lhead" style="--cc:${c.col}"><a class="back" href="#">← خريطة ${CRS.t}</a>
 <p class="cn">${CRS.t} · الفصل ${AR[c.n-1]}: ${esc(c.t)} · الدرس <bdi dir="ltr">${id}</bdi></p><h1>${esc(me.t)}</h1>
 <div class="ttools"><button class="btn2" type="button" id="presBtn">وضع العرض</button></div>
 <div class="gv"><details class="goals" open><summary>الأهداف</summary><ul>${L.goals.map(g=>`<li>${fx(g)}</li>`).join('')}</ul></details>${L.vocab?`<details class="goals"><summary>المفردات</summary><dl class="voc">${L.vocab.map(v=>`<dt>${fx(v[0])}</dt><dd>${fx(v[1])}</dd>`).join('')}</dl></details>`:''}</div>
 <ol class="steps">${steps.map(s=>`<li><a href="#${s[0]}">${s[1]}</a></li>`).join('')}</ol></section>
 <section class="wrap blk" id="s-pred"><h2><span>${no('s-pred')}</span> توقّع قبل أن تجرّب</h2><div class="card"><p class="pq">${fx(L.pred.q)}</p><div class="opts" id="pred">${L.pred.o.map((o,k)=>`<button type="button" data-k="${k}" aria-pressed="${p.pred===k}">${fx(o)}</button>`).join('')}</div><div id="predOut"></div></div></section>
 <section class="wrap blk" id="s-lab"><h2><span>${no('s-lab')}</span> المعمل</h2><div id="lab"></div></section>
 <section class="wrap blk" id="s-life"><h2><span>${no('s-life')}</span> الفيزياء حولك</h2><div class="life">${L.life.map(x=>`<div class="lc"><h3>${esc(x.h)}</h3><p>${fx(x.p)}</p></div>`).join('')}</div></section>
 <section class="wrap blk" id="s-quiz"><h2><span>${no('s-quiz')}</span> تحقّق من فهمك</h2><p class="sub">أسئلة بنمط اختبار التحصيلي. اطلب التلميح إن احتجته قبل أن تجيب.</p><div id="quiz"></div></section>
 ${L.chal?`<section class="wrap blk" id="s-chal"><h2><span>${no('s-chal')}</span> تحدي الخبير</h2><div class="card chal"><p>${fx(L.chal.p)}</p>
  <div class="chrow"><label>العربة <select id="chC">${[0,1,2].map(k=>`<option value="${k}">العربة ${k+1}${p.chal&&p.chal[k]?' ✓':''}</option>`).join('')}</select></label>
  <label>كتلة العربة D <input id="chV" inputmode="decimal" dir="ltr" placeholder="0.00"> <bdi dir="ltr">kg</bdi></label><button class="btn" type="button" id="chB">تحقّق</button></div>
  <p id="chOut" aria-live="polite"></p><button class="hint" type="button" id="chH">تلميح</button><p class="hn" id="chHt" hidden>${fx(L.chal.hint)}</p></div></section>`:''}
 <section class="wrap blk" id="s-bridge"><h2><span>${no('s-bridge')}</span> جسر إلى الجامعة</h2><p class="sub">ما تعلمته هنا تجده أعمق في هذه المعامل الجامعية:</p>
 <div class="bridge">${L.bridge.map(b=>`<a href="${esc(BASE+b.u)}"><small>${esc(b.c)}</small><b>${esc(b.t)}</b></a>`).join('')}</div>
 ${L.trip?`<a class="tripl" href="trips.html#${esc(L.trip[0])}"><small>رحلة علمية تبدأ من هذا الدرس</small><b>${esc(L.trip[1])}</b><span>${esc(L.trip[2])}</span></a>`:''}</section>
 <nav class="wrap pn" aria-label="التنقل بين الدروس">${prev?`<a href="#l${prev.id}">→ ${esc(prev.id+' '+prev.t)}</a>`:'<span></span>'}${next?`<a href="#l${next.id}">${esc(next.id+' '+next.t)} ←</a>`:'<span></span>'}</nav>`;
 // التوقع وبنك الأخطاء المفاهيمية
 const showPred=()=>{const o=document.getElementById('predOut');if(p.pred==null){o.innerHTML='';return}
  const ok=p.pred===L.pred.k,mis=!ok&&L.pred.mis&&L.pred.mis[p.pred];
  o.innerHTML=`<p class="saved">سجّلنا توقعك. جرّب الآن في المعمل، ثم ارجع وقارن.</p>${p.predShow?`<div class="ans ${ok?'ok':'no'}"><b>${ok?'توقعك صحيح.':'توقعك يحتاج مراجعة.'}</b> ${fx(L.pred.ans)}</div>${mis?`<div class="mis"><p class="mt">خطأ مفاهيمي شائع</p><p><b>${fx(mis[0])}</b></p><p><span>لماذا نظن ذلك؟</span> ${fx(mis[1])}</p></div>`:''}`:'<button class="btn2" id="cmp" type="button">قارن توقعك بالنتيجة</button>'}`;
  const b=document.getElementById('cmp');if(b)b.onclick=()=>{p.predShow=1;save();showPred()}};
 document.querySelectorAll('#pred button').forEach(b=>b.onclick=()=>{p.pred=+b.dataset.k;p.predShow=0;save();document.querySelectorAll('#pred button').forEach(x=>x.setAttribute('aria-pressed',x===b));showPred()});
 showPred();
 document.querySelectorAll('.steps a').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView({behavior:'smooth'})});
 quiz(L,p);
 if(LABS[L.lab])stopLab=makeLab(document.getElementById('lab'),LABS[L.lab],L.tabs,c.col,fx,{t:me.t,id});
 if(L.chal)chal(L,p);
 document.getElementById('presBtn').onclick=()=>setPresent(true,id);
 if(PRES)setPresent(true,id);
}
function chal(L,p){const sel=document.getElementById('chC'),inp=document.getElementById('chV'),out=document.getElementById('chOut');p.chal=p.chal||{};p.tries=p.tries||{};
 document.getElementById('chH').onclick=e=>{document.getElementById('chHt').hidden=false;e.target.remove()};
 document.getElementById('chB').onclick=()=>{const k=+sel.value,x=parseFloat(String(inp.value).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫','.').replace(',','.')),m=MOM.hidden[k];
  if(!isFinite(x)||x<=0){out.innerHTML='اكتب كتلة موجبة بالكيلوجرام.';return}
  const e=(x-m)/m;p.tries[k]=(p.tries[k]||0)+1;
  if(Math.abs(e)<=0.03){p.chal[k]=1;save();sel.options[k].text='العربة '+(k+1)+' ✓';out.innerHTML=`<span class="okc">أحسنت! كتلة العربة ${k+1} الحقيقية <bdi dir="ltr">${f2(m)} kg</bdi>، وخطؤك <bdi dir="ltr">${f2(Math.abs(e)*100,1)}%</bdi>.</span>${Object.keys(p.chal).length===3?' أنهيت العربات الثلاث: أنت خبير في حفظ الزخم.':' جرّب عربة أخرى.'}`}
  else{save();out.innerHTML=`ليست ضمن 3%: تقديرك ${e>0?'أكبر':'أصغر'} من الكتلة الحقيقية.${p.tries[k]>=3?' راجع التلميح، وتأكد أنك تستخدم v_f بعد التصادم لا قبله.':''}`}
  out.innerHTML=fx2(out.innerHTML)}}
const fx2=h=>h.replace(/v_f/g,'<bdi dir="ltr">v_f</bdi>');
let PRES=new URLSearchParams(location.search).get('present')==='1';
function setPresent(on,id){PRES=on;document.body.classList.toggle('present',on);let b=document.getElementById('pbadge');if(!on){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='pbadge';b.className='pbadge';document.body.appendChild(b)}
 const u='https://marsad.najmalhosiny.com/sec2.html#l'+id,q=qrcode(0,'M');q.addData(u);q.make();
 b.innerHTML=q.createSvgTag({cellSize:4,margin:1,scalable:true})+'<span>امسح لتفتح الدرس</span><button type="button" id="pexit">إنهاء العرض</button>';
 document.getElementById('pexit').onclick=()=>setPresent(false);window.scrollTo(0,document.getElementById('s-pred').offsetTop-10)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&PRES)setPresent(false)});

function quiz(L,p){
 const q=document.getElementById('quiz');p.qa=p.qa||{};
 const draw=()=>{const n=L.quiz.length,got=L.quiz.filter((x,i)=>p.qa[i]===x.k).length,ans=Object.keys(p.qa).length;
  q.innerHTML=L.quiz.map((x,i)=>{const a=p.qa[i];return `<div class="qc"><p class="qq"><span>${i+1}</span><span>${fx(x.q)}</span></p><div class="opts">${x.o.map((o,k)=>`<button type="button" data-i="${i}" data-k="${k}" ${a!=null?'disabled':''} class="${a!=null?(k===x.k?'right':(k===a?'wrong':'')):''}">${fx(o)}</button>`).join('')}</div>
  ${a==null?(x.hint?`<button class="hint" type="button" data-h="${i}">تلميح</button><p class="hn" id="h${i}" hidden>${fx(x.hint)}</p>`:''):`<p class="ex"><b>${a===x.k?'إجابة صحيحة.':'الإجابة الصحيحة: '+fx(x.o[x.k])+'.'}</b> ${fx(x.ex)}</p>`}</div>`}).join('')+
  (ans===n?`<div class="score"><b>${got} من ${n}</b><span>${got===n?'ممتاز! أتقنت هذا الدرس.':got>=n-2?'جيد جدًا. راجع الحلول للأسئلة التي أخطأت فيها.':'راجع المعمل والحلول، ثم أعد المحاولة.'}</span><button class="btn2" id="redo" type="button">أعد المحاولة</button></div>`:'');
  q.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{p.qa[+b.dataset.i]=+b.dataset.k;if(Object.keys(p.qa).length===n)p.quiz=1;save();draw()});
  q.querySelectorAll('button[data-h]').forEach(b=>b.onclick=()=>{document.getElementById('h'+b.dataset.h).hidden=false;b.remove()});
  const r=document.getElementById('redo');if(r)r.onclick=()=>{p.qa={};save();draw()}};
 draw();
}

function route(){if(stopLab){stopLab();stopLab=null}const h=location.hash.slice(1);
 if(h.startsWith('l')&&S2.L[h.slice(1)]){lesson(h.slice(1));scrollTo(0,0)}else if(!h.startsWith('s-')){home();scrollTo(0,0)}}
addEventListener('hashchange',route);route();
}
</script>
