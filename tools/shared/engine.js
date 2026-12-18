<script>// ===== generic lab engine =====
function bidiH(h){const C="A-Za-z0-9Ω^∝ₑ .=×÷+\\-−²³⁻¹⁰⁴⁵⁶⁷⁸⁹√()πθλΔαβωτγρμε/½≈°_'′₀₁₂ₛₚ·,%|",S="A-Za-z0-9π√½(λθΔαβωτγρμε−+\\-|",E="A-Za-z0-9Ωₑ½)²³⁻¹⁰⁴⁵⁶⁷⁸⁹°₀₁₂ₛₚ'′%θωατγρμβπλΔε";
 const re=new RegExp(`(?:[${S}]|<b>)(?:[${C}]|</?b>)*(?:[${E}]|</b>)`,'g');
 return h.split(/(<br>|<span[^>]*>[^<]*<\/span>)/).map((p,k)=>k%2?p:p.replace(re,m=>{const plain=m.replace(/<\/?b>/g,'');if(!/[A-Za-z=]/.test(plain)&&!/^[−\-]\s?\d/.test(plain))return m;let o=(m.match(/<b>/g)||[]).length,c=(m.match(/<\/b>/g)||[]).length;let x=m;while(c>o&&x.startsWith('</b>')){x=x.slice(4);c--}return (m.length>x.length?'</b>':'')+'<bdi dir="ltr">'+x+(o>c?'</b>':'')+'</bdi>'+(o>c?'<b>':'')})).join('')}
function bidi(el){el.innerHTML=bidiH(el.innerHTML)}
const GC=['#F0C35A','#6FD6FF','#FF7FA8','#7BE495','#D4A5FF'];
// إرسال إلى دفتر المختبر: يُستعمل sp.nb إن وُجد، وإلا يُبنى تلقائيًا من أعمدة الجدول ومحوري الرسم
const NB_SUP={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9};
function nbNum(v){if(typeof v==='number')return v;const s=String(v).replace(/<[^>]*>/g,'').replace(/[−–]/g,'-').replace(/\s+/g,'').replace(/,/g,'');
 const m=s.match(/^(-?[\d.]+)×10([⁻-]?)([⁰¹²³⁴⁵⁶⁷⁸⁹\d]+)$/);if(m){const e=+[...m[3]].map(c=>NB_SUP[c]!=null?NB_SUP[c]:c).join('');return +m[1]*Math.pow(10,m[2]?-e:e)}
 const x=parseFloat(s);return isFinite(x)&&/^-?[\d.]+(e-?\d+)?$/i.test(s)?x:String(v).replace(/<[^>]*>/g,'')}
function nbSplit(h){h=String(h).replace(/<[^>]*>/g,'');const m=h.match(/^(.*?)\s*\(([^()]*)\)\s*$/);return m?{n:m[1].trim(),u:m[2].trim()}:{n:h.trim(),u:''}}
function nbOf(sp){if(sp.nb)return sp.nb;if(!sp.rec||!sp.cols||!sp.cols.length)return null;
 const base=sp.cols.map(c=>nbSplit(c[0])),plot=!!(sp.xy&&sp.xl&&sp.yl);
 return{make(R){let cols=base.slice(),rows=R.map(r=>sp.cols.map(c=>nbNum(c[1](r))));const tags=[];
  // الأعمدة النصية (اسم الوسط أو النظير...) لا يحللها الدفتر: تُحذف وتُذكر في الملاحظة
  for(let ci=cols.length-1;ci>=0;ci--)if(rows.some(r=>typeof r[ci]!=='number')){const vs=[...new Set(rows.map(r=>String(r[ci])))];
   if(vs.length>1){const nm=cols[ci].n;rows.forEach(r=>r[ci]=vs.indexOf(String(r[ci]))+1);cols[ci]={n:'رقم '+nm,u:''};tags.unshift(nm+': '+vs.map((x,i)=>(i+1)+' = '+x).join('، ')+'. ألغِ تحديد صفوف المجموعات الأخرى لتلائم مجموعة واحدة')}
   else{tags.unshift(cols[ci].n+': '+vs[0]);cols.splice(ci,1);rows.forEach(r=>r.splice(ci,1))}}
  const tg=tags.length?' ('+tags.join('؛ ')+')':'';if(!cols.length)return{cols:[{n:'—',u:''}],rows:rows.map(()=>[0]),an:{x:0,y:0,m:'none',res:[]},note:tg};if(!plot)return{cols,rows,an:{x:0,y:Math.min(1,cols.length-1),m:'none',res:[]},note:tg.trim()};
  const P=R.map(r=>sp.xy(r)),ax=[0,1].map(k=>{const v=P.map(q=>+q[k]);
   const j=cols.findIndex((_,ci)=>rows.every((row,ri)=>typeof row[ci]==='number'&&Math.abs(row[ci]-v[ri])<=0.006*Math.max(Math.abs(v[ri]),1e-12)));
   if(j>=0)return j;cols.push(nbSplit(k?sp.yl:sp.xl));rows.forEach((row,ri)=>row.push(+v[ri].toPrecision(6)));return cols.length-1});
  return{cols,rows,an:{x:ax[0],y:ax[1],m:sp.fit==='o'?'prop':sp.fit?'lin':'none',res:[]},note:'الرسم في المعمل: '+String(sp.yl).replace(/<[^>]*>/g,'')+' مقابل '+String(sp.xl).replace(/<[^>]*>/g,'')+'.'+tg}}}}
// ===== مشاركة التجربة برابط: يحفظ تبويب المعمل وقيم الضوابط وقراءات الجدول وسؤالًا لصديق في الرابط نفسه (لا يُرسل شيء إلى أي خادم) =====
const SHARE_OK=/^[A-Za-z0-9؀-ۿ _.,\-+%()°]{0,40}$/;
function shB64(o){const b=new TextEncoder().encode(JSON.stringify(o));let t='';b.forEach(x=>t+=String.fromCharCode(x));return btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function shUnB64(s){try{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const t=atob(s),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return JSON.parse(new TextDecoder().decode(u))}catch(e){return null}}
const shVal=v=>typeof v==='number'?(isFinite(v)?+v.toPrecision(6):null):typeof v==='boolean'?v:typeof v==='string'&&SHARE_OK.test(v)?v:null;
function shRow(r){if(!r||typeof r!=='object'||Array.isArray(r))return null;const o={};for(const k of Object.keys(r).slice(0,20)){if(!/^\w{1,20}$/.test(k))continue;const v=shVal(r[k]);if(v!==null)o[k]=v}return o}
function mtrack(k){let n=0;const f=()=>{if(window.MarsadFX&&MarsadFX.track)MarsadFX.track(k);else if(n++<20)setTimeout(f,500)};f()}
function shareIn(meta){if(!meta)return null;let x=null;try{x=new URLSearchParams(location.search).get('x')}catch(e){}if(!x)return null;const o=shUnB64(x);
 if(!o||o.l!==meta.id||o.k!==((meta&&meta.k)||'sec2'))return null;return o}
function makeLab(root,spec,T,col,fx,meta){
 const keys=Object.keys(spec),S={};
 keys.forEach(k=>{const v={};(spec[k].ctl||[]).forEach(c=>v[c.id]=c.v);S[k]={v,rows:[],m:{}}});
 let tab=keys[0],t0=performance.now(),stop=false,dirty=true;
 const SH=root.id==='lab'?shareIn(meta):null;
 if(SH&&S[SH.t]){tab=SH.t;const sp=spec[tab],st=S[tab];(sp.ctl||[]).forEach(c=>{const v=SH.v&&SH.v[c.id];if(v==null)return;if(c.opt){if(c.opt.some(o=>o[0]==v))st.v[c.id]=v}else if(typeof v==='number'&&isFinite(v))st.v[c.id]=Math.min(c.max,Math.max(c.min,v))});
  if(Array.isArray(SH.r))st.rows=SH.r.slice(0,15).map(shRow).filter(r=>{if(!r)return false;try{(sp.cols||[]).forEach(c=>c[1](r));if(sp.xy){const a=sp.xy(r);if(!isFinite(a[0])||!isFinite(a[1]))return false}return true}catch(e){return false}});if(sp.onchange)try{sp.onchange(st)}catch(e){}
  try{const u=new URL(location.href);u.searchParams.delete('x');history.replaceState(null,'',u.pathname+u.search+u.hash)}catch(e){}
  mtrack('shared')}
 root.innerHTML=`<div class="lab"><div class="ltabs" role="tablist">${keys.map(k=>`<button role="tab" type="button" data-t="${k}">${T[k].n}</button>`).join('')}</div>
 <div class="lgrid"><div class="stage"><canvas class="cv" aria-label="رسم المعمل"></canvas><div class="watch" hidden></div></div>
 <div class="side"><div class="ctl"></div><ol class="task"></ol></div></div>
 <div class="lgrid2"><div class="tbl"></div><div class="gr"><canvas class="gv" aria-label="الرسم البياني"></canvas><p class="fit"></p></div></div></div>`;
 if(SH&&S[SH.t]){const bn=document.createElement('div');bn.className='shr';bn.innerHTML='<b>أرسل لك صديقك هذه التجربة بإعداداته وقراءاته</b><p></p><small>جرّب بنفسك: غيّر القيم وراقب ما يحدث، ثم أرسل له تفسيرك.</small>';bn.querySelector('p').textContent='«'+(typeof SH.q==='string'&&SH.q.trim()?SH.q.trim().slice(0,140):'هل تستطيع تفسير ما يحدث هنا؟')+'»';root.prepend(bn);setTimeout(()=>bn.scrollIntoView({behavior:'smooth',block:'start'}),300)}
 const cv=root.querySelector('.cv'),gv=root.querySelector('.gv'),ctl=root.querySelector('.ctl'),g2=root.querySelector('.lgrid2');
 const fit=c=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=Math.max(1,r.width*d);c.height=Math.max(1,r.height*d);return r.width?c.width/r.width:1};
 const fmtV=(c,v)=>c.opt?'':(c.dec!=null?(+v).toFixed(c.dec):v)+(c.u?' '+c.u:'');
 function controls(){
  const sp=spec[tab],st=S[tab];
  root.querySelectorAll('.ltabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===tab));
  root.querySelector('.task').innerHTML=T[tab].task.map(t=>`<li>${fx(t)}</li>`).join('');
  ctl.innerHTML=(sp.ctl||[]).map(c=>c.opt?`<div class="sl"><span class="sll">${c.l}</span><div class="seg">${c.opt.map(o=>`<button type="button" data-c="${c.id}" data-v="${o[0]}" aria-pressed="${st.v[c.id]==o[0]}">${o[1]}</button>`).join('')}</div></div>`
   :`<label>${c.l} <output data-o="${c.id}">${fmtV(c,st.v[c.id])}</output><input data-i="${c.id}" type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${st.v[c.id]}"></label>`).join('')
   +`<p class="read"></p>`+(sp.rec?`<button class="btn rec" type="button">${sp.recL||'سجّل القراءة'}</button><button class="btn2 clr" type="button">امسح الجدول</button>`:'')+(sp.btn?`<button class="btn2 act" type="button">${sp.btn}</button>`:'')+(root.id==='lab'?`<button class="btn2 shb" type="button">شارك هذه التجربة مع صديق</button><div class="shp" hidden><label>سؤالك لصديقك<input maxlength="140" value="هل تستطيع تفسير ما يحدث هنا؟"></label><div class="shbt"><button class="btn shgo" type="button">شارك الرابط</button><button class="btn2 shcp" type="button">انسخ الرابط</button></div><p class="shm" aria-live="polite"></p></div>`:'')+(nbOf(sp)&&window.MarsadNB?`<button class="btn2 nbb" type="button">أرسل إلى دفتر المختبر</button><p class="nbm" aria-live="polite"></p>`:'');
  ctl.querySelectorAll('input[data-i]').forEach(e=>e.oninput=()=>{const c=sp.ctl.find(x=>x.id===e.dataset.i);st.v[c.id]=+e.value;ctl.querySelector(`[data-o="${c.id}"]`).textContent=fmtV(c,e.value);if(sp.onchange)sp.onchange(st);dirty=true;if(sp.graph)plot()});
  ctl.querySelectorAll('button[data-c]').forEach(b=>b.onclick=()=>{const id=b.dataset.c,raw=b.dataset.v;st.v[id]=isNaN(+raw)?raw:+raw;ctl.querySelectorAll(`button[data-c="${id}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));if(sp.onchange)sp.onchange(st);dirty=true;if(sp.graph)plot()});
  const r=ctl.querySelector('.rec');if(r)r.onclick=()=>{const row=sp.rec(st.v,st);if(row){st.rows.push(row);table()}else{const f=root.querySelector('.fit');f.innerHTML=(sp.recNo||'لا تُقبل هذه القراءة في هذه الحالة.');bidi(f)}};
  const cl=ctl.querySelector('.clr');if(cl)cl.onclick=()=>{st.rows=[];table()};
  const shb=ctl.querySelector('.shb');if(shb){const P=ctl.querySelector('.shp'),M=P.querySelector('.shm'),Q=P.querySelector('input');shb.onclick=()=>{P.hidden=!P.hidden;M.textContent='';if(!P.hidden)Q.focus()};
   const link=()=>{const v={};Object.keys(st.v).forEach(k=>{const x=shVal(st.v[k]);if(x!==null)v[k]=x});const o={k:(meta&&meta.k)||'sec2',l:meta.id,t:tab,v,r:st.rows.slice(-12).map(shRow).filter(Boolean),q:Q.value.trim().slice(0,140)};
    return location.origin+location.pathname+'?x='+shB64(o)+location.hash};
   const done=()=>mtrack('share');
   P.querySelector('.shcp').onclick=()=>{const u=link();try{navigator.clipboard.writeText(u).then(()=>{M.textContent='نُسخ الرابط. ألصقه لصديقك في أي تطبيق.';done()},()=>{M.textContent=u})}catch(e){M.textContent=u}};
   P.querySelector('.shgo').onclick=()=>{const u=link(),t='جرّب هذه التجربة في مرصد الفيزياء: '+(Q.value.trim()||'');if(navigator.share)navigator.share({title:'تجربة من مرصد الفيزياء',text:t,url:u}).then(done,()=>{});else P.querySelector('.shcp').click()}}
  const a=ctl.querySelector('.act');if(a)a.onclick=()=>{sp.act(st);dirty=true};
  const nb=ctl.querySelector('.nbb');if(nb)nb.onclick=()=>{const m=ctl.querySelector('.nbm');if(!st.rows.length){m.textContent='سجّل قراءة واحدة على الأقل أولًا.';return}
   const N=nbOf(sp),O=N.make?N.make(st.rows):{cols:N.cols,rows:st.rows.map(N.row),an:JSON.parse(JSON.stringify(N.an)),note:N.note},id=MarsadNB.add(Object.assign({t:(meta?meta.t+' · ':'')+T[tab].n,src:((meta&&meta.k)||'sec2')+':'+(meta?meta.id:'')+':'+tab},O));MarsadNB.toast(m,id)};
  g2.hidden=!sp.rec&&!sp.graph;
  table();dirty=true;
 }
 function table(){
  const sp=spec[tab],R=S[tab].rows,tb=root.querySelector('.tbl');
  if(sp.cols)tb.innerHTML=R.length?`<table><thead><tr>${sp.cols.map(c=>`<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${R.map(r=>`<tr>${sp.cols.map(c=>`<td>${c[1](r)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:`<p class="empty">الجدول فارغ. سجّل قراءاتك لتظهر هنا وعلى الرسم البياني.</p>`;
  else tb.innerHTML='';
  plot();
 }
 function plot(){
  const sp=spec[tab],st=S[tab],fitp=root.querySelector('.fit');if(!sp.rec&&!sp.graph){fitp.innerHTML='';return}
  const d=fit(gv),c=gv.getContext('2d'),W=gv.width,H=gv.height;c.clearRect(0,0,W,H);
  if(sp.graph){fitp.innerHTML=sp.graph(c,W,H,d,st)||'';bidi(fitp);return}
  const pts=st.rows.map(r=>{const a=sp.xy(r);return{x:a[0],y:a[1],g:a[2]==null?0:a[2]}});
  const l=52*d,r=W-14*d,t=14*d,b=H-38*d;
  /* المحوران يبدآن من الصفر، ويمتدان إلى القيم السالبة إن وُجدت (مثل الزخم في التصادم وجهًا لوجه) */
  let xm=Math.max(sp.xmax||0,...pts.map(p=>p.x))*1.1||1,x0=Math.min(0,...pts.map(p=>p.x))*1.1,ym=Math.max(sp.ymax||0,...pts.map(p=>p.y))*1.1||1,y0=Math.min(0,...pts.map(p=>p.y))*1.1;
  if(xm<=0)xm=Math.abs(x0)*.1||1;if(ym<=0)ym=Math.abs(y0)*.1||1;
  const X=x=>l+(r-l)*(x-x0)/(xm-x0),Y=y=>b-(b-t)*(y-y0)/(ym-y0);
  c.direction='ltr';c.strokeStyle='#2B3E70';c.lineWidth=d;c.font=`${11*d}px "IBM Plex Sans Arabic",sans-serif`;c.fillStyle='#9FB3E0';
  const nf=(v,s)=>Math.abs(s)<0.01?v.toExponential(1):Math.abs(s)<1?v.toFixed(2):Math.abs(s)<10?v.toFixed(1):v.toFixed(0);
  for(let k=0;k<=4;k++){const yy=t+(b-t)*k/4,yv=ym-(ym-y0)*k/4;c.beginPath();c.moveTo(l,yy);c.lineTo(r,yy);c.stroke();c.textAlign='right';c.fillText(nf(yv,ym-y0),l-6*d,yy+4*d);c.textAlign='center';c.fillText(nf(x0+(xm-x0)*k/4,xm-x0),l+(r-l)*k/4,b+14*d)}
  if(y0<0){c.strokeStyle='#5B6FA0';c.beginPath();c.moveTo(l,Y(0));c.lineTo(r,Y(0));c.stroke()}
  if(x0<0){c.strokeStyle='#5B6FA0';c.beginPath();c.moveTo(X(0),t);c.lineTo(X(0),b);c.stroke()}
  c.fillStyle='#C9D5F2';const dir=s=>c.direction=/[؀-ۿ]/.test(s)?'rtl':'ltr';dir(sp.xl);c.fillText(sp.xl,(l+r)/2,H-6*d);c.save();c.translate(12*d,(t+b)/2);c.rotate(-Math.PI/2);dir(sp.yl);c.fillText(sp.yl,0,0);c.restore();c.direction='ltr';
  const out=[],groups=[...new Set(pts.map(p=>p.g))];
  groups.forEach((g,gi)=>{const P=pts.filter(p=>p.g===g),cc=GC[gi%GC.length];
   P.forEach(p=>{c.fillStyle=cc;c.beginPath();c.arc(X(p.x),Y(p.y),4.5*d,0,7);c.fill()});
   if(sp.fit&&P.length>=(sp.minPts||3)&&new Set(P.map(p=>+(+p.x).toPrecision(9))).size<2){out.push(`<span style="color:${cc}">●</span> ${g}: كل القراءات عند قيمة واحدة على المحور الأفقي (${sp.xl})؛ غيّرها لتحصل على خط.`)}
   else if(sp.fit&&P.length>=(sp.minPts||3)){let m,bb=0;
    if(sp.fit==='o'){let a=0,s=0;P.forEach(p=>{a+=p.x*p.y;s+=p.x*p.x});m=s?a/s:0}
    else{const n=P.length,sx=P.reduce((a,p)=>a+p.x,0),sy=P.reduce((a,p)=>a+p.y,0),sxx=P.reduce((a,p)=>a+p.x*p.x,0),sxy=P.reduce((a,p)=>a+p.x*p.y,0);m=(n*sxy-sx*sy)/(n*sxx-sx*sx||1);bb=(sy-m*sx)/n}
    c.strokeStyle=cc;c.setLineDash([6*d,5*d]);c.lineWidth=1.5*d;c.beginPath();const xa=sp.fit==='o'?Math.min(0,...P.map(p=>p.x)):Math.min(...P.map(p=>p.x)),x1=Math.max(...P.map(p=>p.x),sp.fit==='o'?0:-Infinity);c.moveTo(X(xa),Y(m*xa+bb));c.lineTo(X(x1),Y(m*x1+bb));c.stroke();c.setLineDash([]);
    if(sp.fitTxt)out.push(`<span style="color:${cc}">●</span> `+sp.fitTxt(m,bb,g))}});
  fitp.innerHTML=out.length?out.join('<br>'):(pts.length&&sp.fit?(sp.minPts===2?'سجّل قراءتين على الأقل':'سجّل ثلاث قراءات على الأقل')+' ليُرسم أفضل خط ويُحسب الميل.':'');bidi(fitp);
 }
 function frame(now){if(stop)return;const sp=spec[tab];if(S[tab].rows.length!==S[tab].n){S[tab].n=S[tab].rows.length;table()}
  if(sp.anim||dirty){const d=fit(cv),c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);c.save();sp.draw(c,S[tab].v,cv.width,cv.height,d,(now-t0)/1000,col,S[tab]);c.restore();
   const rd=ctl.querySelector('.read');if(rd&&sp.read){const h=sp.read(S[tab].v,S[tab]);if(h!==rd._h){rd._h=h;rd.innerHTML=bidiH(h)}}dirty=false}
  requestAnimationFrame(frame)}
 root.querySelectorAll('.ltabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;controls()});
 controls();requestAnimationFrame(frame);
 const rs=()=>{dirty=true;plot()};addEventListener('resize',rs);
 return()=>{stop=true;removeEventListener('resize',rs)};
}
// ===== drawing helpers =====
const DH={
 txt(c,s,x,y,d,o={}){c.direction=/[\u0600-\u06FF]/.test(s)?'rtl':'ltr';let fs=(o.s||12)*d;const fnt=z=>`${o.b?'600 ':''}${z}px "IBM Plex Sans Arabic",sans-serif`;c.font=fnt(fs);c.fillStyle=o.c||'#C9D5F2';const al=o.a||'center';c.textAlign=al;
  const T=c.getTransform();if(T.a===1&&T.b===0&&T.c===0&&T.d===1&&T.e===0&&T.f===0){const W=c.canvas.width,m=3*d;let w=c.measureText(s).width;if(w>W-2*m){fs=Math.max(7*d,fs*(W-2*m)/w);c.font=fnt(fs);w=c.measureText(s).width}let l=al==='center'?x-w/2:al==='right'?x-w:x;if(l<m)x+=m-l;else if(l+w>W-m)x-=l+w-(W-m)}
  c.fillText(s,x,y)},
 ico(c,k,x,y,d,s=16){s*=d;const cy=y-s*.35;c.save();c.lineWidth=1.6*d;c.lineCap=c.lineJoin='round';
  if(k==='flame'){const g=c.createLinearGradient(0,cy+s*.5,0,cy-s*.6);g.addColorStop(0,'#FF6A3D');g.addColorStop(1,'#FFD36A');c.fillStyle=g;c.beginPath();c.moveTo(x,cy-s*.55);c.bezierCurveTo(x+s*.45,cy-s*.1,x+s*.38,cy+s*.45,x,cy+s*.45);c.bezierCurveTo(x-s*.38,cy+s*.45,x-s*.45,cy-s*.1,x,cy-s*.55);c.fill()}
  else if(k==='spk'){c.fillStyle=c.strokeStyle='#C9D5F2';c.beginPath();c.moveTo(x-s*.5,cy-s*.15);c.lineTo(x-s*.25,cy-s*.15);c.lineTo(x,cy-s*.4);c.lineTo(x,cy+s*.4);c.lineTo(x-s*.25,cy+s*.15);c.lineTo(x-s*.5,cy+s*.15);c.closePath();c.fill();for(const r of[.25,.45])  {c.beginPath();c.arc(x+s*.02,cy,s*r,-.7,.7);c.stroke()}}
  else if(k==='eye'){c.strokeStyle='#C9D5F2';c.beginPath();c.moveTo(x-s*.5,cy);c.quadraticCurveTo(x,cy-s*.45,x+s*.5,cy);c.quadraticCurveTo(x,cy+s*.45,x-s*.5,cy);c.stroke();c.fillStyle='#6FD6FF';c.beginPath();c.arc(x,cy,s*.15,0,7);c.fill()}
  else if(k==='gnd'){c.strokeStyle='#C9D5F2';c.beginPath();c.moveTo(x,cy-s*.4);c.lineTo(x,cy);for(let i=0;i<3;i++){const w=s*(.45-i*.15);c.moveTo(x-w,cy+i*s*.16);c.lineTo(x+w,cy+i*s*.16)}c.stroke()}
  else if(k==='rad'){c.fillStyle='#2A2A2A';for(let i=0;i<3;i++){const a=-Math.PI/2+i*2*Math.PI/3;c.beginPath();c.moveTo(x,cy);c.arc(x,cy,s*.48,a-.52,a+.52);c.closePath();c.fill()}c.beginPath();c.arc(x,cy,s*.1,0,7);c.fill()}
  c.restore()},
 arrow(c,x1,y1,x2,y2,d,cc,w=2){c.strokeStyle=cc;c.fillStyle=cc;c.lineWidth=w*d;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();const a=Math.atan2(y2-y1,x2-x1),h=8*d;c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-h*Math.cos(a-.4),y2-h*Math.sin(a-.4));c.lineTo(x2-h*Math.cos(a+.4),y2-h*Math.sin(a+.4));c.fill()},
 line(c,x1,y1,x2,y2,d,cc,w=1.5,dash){c.strokeStyle=cc;c.lineWidth=w*d;c.setLineDash(dash?dash.map(v=>v*d):[]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([])},
 rect(c,x,y,w,h,cc,st){c.fillStyle=cc;c.fillRect(x,y,w,h);if(st){c.strokeStyle=st;c.strokeRect(x,y,w,h)}},
 circ(c,x,y,r,cc,st,d){c.beginPath();c.arc(x,y,r,0,7);if(cc){c.fillStyle=cc;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=(d||1)*1.5;c.stroke()}},
 bar(c,x,y,w,h,frac,cc,d,lab){c.strokeStyle='#2B3E70';c.lineWidth=d;c.strokeRect(x,y,w,h);c.fillStyle=cc;const f=Math.max(0,Math.min(1,frac));c.fillRect(x,y+h*(1-f),w,h*f);if(lab)DH.txt(c,lab,x+w/2,y+h+14*d,d,{s:11})}
};
const f2=(v,n=2)=>(+v).toFixed(n);
const R_GAS=8.31,G=9.8;
// تحدي الخبير: سجل التحديات وقيم مخفية عشوائية
const CHAL={};
const rnd=(a,b,dp=2)=>Math.round((a+Math.random()*(b-a))*10**dp)/10**dp;
const hid=(n,a,b,dp,gap)=>{const r=[];while(r.length<n){const x=rnd(a,b,dp);if(r.every(y=>Math.abs(y-x)>(gap||(b-a)/8)))r.push(x)}return r};
