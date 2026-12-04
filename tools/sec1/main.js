<script>
{
const BASE='https://vl.najmalhosiny.com/';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fx=s=>esc(s).replace(/[+°A-Za-z0-9π√½(lλθΔαβωτεγμρφ−|][A-Za-z0-9Ω^∝ₑ½ .=×÷+\-−²³⁻¹⁰⁴⁵⁶⁷⁸⁹√()πθλΔαβωτεγμρφ/½≈°_'′₀₁₂ₛₚ·,%|]*[A-Za-z0-9Ωₑ½)²³⁻¹⁰⁴⁵⁶⁷⁸⁹°₀₁₂ₛₚ'′%θωατγλρμβπφΔ|]|[A-Za-z0-9]/g,m=>'<bdi dir="ltr">'+m+'</bdi>');
let st={};try{st=JSON.parse(localStorage.getItem('marsad-sec1')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('marsad-sec1',JSON.stringify(st))}catch(e){}};
const P=id=>st[id]||(st[id]={});
const app=document.getElementById('app');
let stopLab=null;
const AR=['الأول','الثاني','الثالث','الرابع','الخامس','السادس'];
const CRS={t:'فيزياء <bdi dir="ltr">1</bdi>'};
const allL=[];S1.ch.forEach(c=>c.l.forEach(l=>allL.push({id:l[0],t:l[1],c})));

function home(){const total=allL.length,ready=allL.filter(x=>S1.L[x.id]).length;
 app.innerHTML=`<section class="wrap s3intro"><p class="crumb" style="color:var(--mute);font-size:14px;margin:12px 0 6px"><a href="index.html" style="color:var(--gold);text-decoration:none">الرئيسية</a> › <a href="secondary.html" style="color:var(--gold);text-decoration:none">فيزياء الثانوية</a> › الأول الثانوي</p><p class="eyebrow">الصف الأول الثانوي · نظام المسارات · السنة الأولى المشتركة</p><h1>الأول الثانوي</h1>
 <p class="lead">كيف تعرف سرعة سيارة من صورها المتتابعة؟ ولماذا تصل القطرة إلى سرعة لا تزيد عليها؟ وأين تسقط الكرة المقذوفة؟ دروس فيزياء 1 تجيبك بالقياس.</p>
 <p class="count">أنهيت <b>${allL.filter(x=>S1.L[x.id]&&st[x.id]&&st[x.id].quiz).length}</b> من ${ready} درسًا. <span>يُحسب الدرس حين تجيب عن كل أسئلة «تحقّق من فهمك».</span></p></section>
 <section class="wrap chmap">${S1.ch.map(c=>`<article class="chap" style="--cc:${c.col}"><p class="cn">الفصل ${AR[c.n-1]}</p><h2>${esc(c.t)}</h2><ol>${c.l.map(([id,t])=>{const ok=S1.L[id],done=st[id]&&st[id].quiz;return ok?`<li><a href="#l${id}"><span class="no">${id}</span><span>${esc(t)}</span>${done?'<span class="ck" aria-label="أنهيته">✓</span>':'<span class="go">ابدأ ←</span>'}</a></li>`:`<li class="off"><span class="no">${id}</span><span>${esc(t)}</span><span class="sn">قريبًا</span></li>`}).join('')}</ol></article>`).join('')}</section>`;
}

function lesson(id){
 const L=S1.L[id],me=allL.find(x=>x.id===id),c=me.c,p=P(id);
 if(L.chal){const C=CHAL[L.chal.key],q=P(id);if(Array.isArray(q.chv)&&q.chv.length===C.vals.length)C.vals.splice(0,C.vals.length,...q.chv);else{q.chv=C.vals.slice();save()}}
 const i=allL.indexOf(me),prev=allL.slice(0,i).reverse().find(x=>S1.L[x.id]),next=allL.slice(i+1).find(x=>S1.L[x.id]);
 const steps=[['s-pred','توقّع'],['s-lab','جرّب'],['s-life','حولك'],['s-quiz','تحقّق'],...(L.chal?[['s-chal','تحدي الخبير']]:[]),['s-bridge','إلى الجامعة']];
 const no=k=>steps.findIndex(x=>x[0]===k)+1;
 app.innerHTML=`<section class="wrap lhead" style="--cc:${c.col}"><a class="back" href="#">← خريطة ${CRS.t}</a>
 <p class="cn">${CRS.t} · الفصل ${AR[c.n-1]}: ${esc(c.t)} · الدرس <bdi dir="ltr">${id}</bdi></p><h1>${esc(me.t)}</h1>
 <div class="ttools"><button class="btn2" type="button" id="presBtn">وضع العرض</button><a class="btn2" href="teacher.html#p-f${id}">حزمة المعلم</a></div><div id="asgBar"></div>
 <div class="gv"><details class="goals" open><summary>الأهداف</summary><ul>${L.goals.map(g=>`<li>${fx(g)}</li>`).join('')}</ul></details>${L.vocab?`<details class="goals"><summary>المفردات</summary><dl class="voc">${L.vocab.map(v=>`<dt>${fx(v[0])}</dt><dd>${fx(v[1])}</dd>`).join('')}</dl></details>`:''}</div>
 <ol class="steps">${steps.map(s=>`<li><a href="#${s[0]}">${s[1]}</a></li>`).join('')}</ol></section>
 <section class="wrap blk" id="s-pred"><h2><span>${no('s-pred')}</span> توقّع قبل أن تجرّب</h2><div class="card"><p class="pq">${fx(L.pred.q)}</p><div class="opts" id="pred">${L.pred.o.map((o,k)=>`<button type="button" data-k="${k}" aria-pressed="${p.pred===k}">${fx(o)}</button>`).join('')}</div><div id="predOut"></div></div></section>
 <section class="wrap blk" id="s-lab"><h2><span>${no('s-lab')}</span> المعمل</h2><div id="lab"></div></section>
 <section class="wrap blk" id="s-life"><h2><span>${no('s-life')}</span> الفيزياء حولك</h2><div class="life">${L.life.map(x=>`<div class="lc"><h3>${esc(x.h)}</h3><p>${fx(x.p)}</p></div>`).join('')}</div></section>
 <section class="wrap blk" id="s-quiz"><h2><span>${no('s-quiz')}</span> تحقّق من فهمك</h2><p class="sub">أسئلة بنمط اختبار التحصيلي. اطلب التلميح إن احتجته قبل أن تجيب.</p><div id="quiz"></div></section>
 ${L.chal?(()=>{const C=CHAL[L.chal.key];return `<section class="wrap blk" id="s-chal"><h2><span>${no('s-chal')}</span> تحدي الخبير</h2><div class="card chal"><p>${fx(L.chal.p)}</p>
  <div class="chrow"><label>${esc(C.what)} <select id="chC">${C.opts.map((o,k)=>`<option value="${k}">${esc(o)}${p.chal&&p.chal[k]?' ✓':''}</option>`).join('')}</select></label>
  <label>${fx(C.label)} <input id="chV" inputmode="decimal" dir="ltr" placeholder="?"> <bdi dir="ltr">${esc(C.unit)}</bdi></label><button class="btn" type="button" id="chB">تحقّق</button></div>
  <p id="chOut" aria-live="polite"></p><button class="hint" type="button" id="chH">تلميح</button><p class="hn" id="chHt" hidden>${fx(L.chal.hint)}</p></div></section>`})():''}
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
 if(LABS[L.lab])stopLab=makeLab(document.getElementById('lab'),LABS[L.lab],L.tabs,c.col,fx,{t:me.t,id,k:'sec1'});
 if(L.chal)chal(L,p);
 ASGR=null;const T=window.MarsadAsg&&MarsadAsg.fromURL();if(T&&T.task.k==='f'&&T.task.a===id){const md=T.task.m||'a',n=L.quiz.length;
  ASGR=MarsadAsg.mount(document.getElementById('asgBar'),T,()=>{const ans=Object.keys(p.qa||{}).length,got=L.quiz.filter((x,i)=>(p.qa||{})[i]===x.k).length,sol=Object.keys(p.chal||{}).length;
   if(md==='q')return{done:ans===n,s:got/n*100,x:got,msg:'أجب عن كل أسئلة التحصيلي في القسم «تحقّق من فهمك».'};
   if(md==='c')return{done:sol>=1,s:sol/3*100,x:sol,msg:'حلّ حالة واحدة على الأقل في «تحدي الخبير».'};
   return{done:ans===n&&sol>=1,s:50*got/n+50*sol/3,x:got,msg:'أجب عن كل أسئلة التحصيلي، وحلّ حالة واحدة على الأقل في «تحدي الخبير».'}},{title:'الدرس '+id+': '+me.t,rule:{q:'الدرجة: نسبة إجاباتك الصحيحة في أسئلة التحصيلي.',c:'الدرجة: عدد الحالات التي حللتها في تحدي الخبير من ثلاث.',a:'الدرجة: 50 لأسئلة التحصيلي و50 لتحدي الخبير.'}[md]})}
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
 const u='https://marsad.najmalhosiny.com/sec1.html#l'+id,q=qrcode(0,'M');q.addData(u);q.make();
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

function route(){if(stopLab){stopLab();stopLab=null}let h=location.hash.slice(1);const T0=window.MarsadAsg&&MarsadAsg.fromURL();if(!h&&T0&&T0.task.k==='f'&&S1.L[T0.task.a]){h='l'+T0.task.a;history.replaceState(null,'','#'+h)}
 if(h.startsWith('l')&&S1.L[h.slice(1)]){lesson(h.slice(1));scrollTo(0,0)}else if(!h.startsWith('s-')){home();scrollTo(0,0)}}
addEventListener('hashchange',route);route();
}
</script>
