/* مهام المعلم ورموز الإنجاز في مرصد الفيزياء — بلا خادم ولا تسجيل دخول.
   المهمة تُحمل كاملة في الرابط (?t=…). رمز الإنجاز يحمل الدرجة والنتيجة والتاريخ، ومعه بصمة مرتبطة بالمهمة وباسم الطالب،
   فلا يصلح رمز طالب لطالب آخر ولا لمهمة أخرى. هو رادع للنسخ والتعديل العابر، وليس نظام امتحانات. */
(function(){
var A32='0123456789ABCDEFGHJKMNPQRSTVWXYZ',te=new TextEncoder(),td=new TextDecoder(),DAY0=Date.UTC(2026,0,1);
function b32(bytes){var bits=0,v=0,o='';for(var k=0;k<bytes.length;k++){v=(v<<8)|bytes[k];bits+=8;while(bits>=5){o+=A32[(v>>>(bits-5))&31];bits-=5}v&=(1<<bits)-1}if(bits)o+=A32[(v<<(5-bits))&31];return o}
function unb32(s){var bits=0,v=0,o=[];for(var k=0;k<s.length;k++){var i=A32.indexOf(s[k]);if(i<0)return null;v=(v<<5)|i;bits+=5;if(bits>=8){o.push((v>>>(bits-8))&255);bits-=8}v&=(1<<bits)-1}return new Uint8Array(o)}
function h32(str,seed){var h=seed>>>0,b=te.encode(str);for(var k=0;k<b.length;k++){h^=b[k];h=Math.imul(h,16777619)>>>0}return h>>>0}
function check(str){var a=h32(str,2166136261),b=h32(str+'#',0x9747b28c),o='';for(var i=0;i<6;i++){o+=A32[a&31];a>>>=5}return o+A32[b&31]}
function canon(s){return String(s||'').toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/U/g,'V').replace(/[^0-9A-Z]/g,'')}
function b64u(s){var b=te.encode(s),bin='';for(var k=0;k<b.length;k++)bin+=String.fromCharCode(b[k]);return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function unb64u(s){try{s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var bin=atob(s),u=new Uint8Array(bin.length);for(var k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return td.decode(u)}catch(e){return null}}
function rid(n){var a=new Uint8Array(n||6),o='';try{crypto.getRandomValues(a)}catch(e){for(var k=0;k<a.length;k++)a[k]=Math.random()*256}for(var j=0;j<a.length;j++)o+=A32[a[j]&31];return o}
/* توحيد الاسم: تُتجاهل الحركات والتطويل والهمزات والتاء المربوطة والمسافات الزائدة */
function norm(n){return String(n||'').normalize('NFC').replace(/[ً-ْـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)}).replace(/\s+/g,' ').trim().toLowerCase()}
function makeTask(o){o.v=1;o.id=o.id||rid(6);return b64u(JSON.stringify(o))}
function readTask(tok){var s=unb64u(tok||'');if(!s)return null;try{var o=JSON.parse(s);return o&&o.v===1&&o.a&&o.k?o:null}catch(e){return null}}
var F={REAL:1,DEMO:2,REVEAL:4,METHOD:8};
function makeCode(tok,name,r){var d=Math.floor((Date.now()-DAY0)/864e5),x=(typeof r.x==='number'&&isFinite(r.x))?String(+r.x.toPrecision(5)):'';
 var p=[Math.max(0,Math.min(100,Math.round(r.s||0))),x,r.f|0,d].join('~');return (b32(te.encode(p))+check(tok+'|'+norm(name)+'|'+p)).match(/.{1,4}/g).join('-')}
function readCode(tok,name,code){var s=canon(code);if(s.length<10)return{ok:false,why:'الرمز قصير'};var body=s.slice(0,-7),c=s.slice(-7),by=unb32(body);if(!by)return{ok:false,why:'رموز غير صالحة'};
 var p;try{p=td.decode(by)}catch(e){return{ok:false,why:'رمز تالف'}}var q=p.split('~');if(q.length!==4||!/^\d+$/.test(q[0])||!/^\d+$/.test(q[2])||!/^\d+$/.test(q[3]))return{ok:false,why:'رمز تالف'};
 if(check(tok+'|'+norm(name)+'|'+p)!==c)return{ok:false,why:'لا يطابق اسم الطالب أو هذه المهمة'};
 return{ok:true,s:+q[0],x:q[1]===''?NaN:+q[1],f:+q[2],date:new Date(DAY0+(+q[3])*864e5)}}
function fromURL(){try{var t=new URLSearchParams(location.search).get('t');var o=readTask(t);return o?{tok:t,task:o}:null}catch(e){return null}}
var KEY='marsad-asg-v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

/* شريط المهمة في صفحة الطالب. getRes() تعيد {done,s,x,f,msg} */
function mount(el,T,getRes,opts){opts=opts||{};var t=T.task,st=load(),me=st[t.id]||{};
 if(!document.getElementById('asgCss')){var cs=document.createElement('style');cs.id='asgCss';cs.textContent='.asg{background:linear-gradient(180deg,#1B2C5C,#111E42);border:1px solid var(--gold,#F0C35A);border-radius:16px;padding:14px 16px;margin:14px 0}.asg h2{margin:0 0 4px;font-size:clamp(19px,2.2vw,23px);color:var(--gold2,#FFE7A3)}.asg p{margin:4px 0}.asg .m{color:var(--soft,#B5C2E2);font-size:14.5px}.asg .r{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:10px}.asg label{display:inline-flex;align-items:center;gap:8px;font-size:15px}.asg input{font:inherit;font-size:16px;background:#0F1B3C;color:var(--ink,#E8ECF6);border:1px solid #2B3E70;border-radius:10px;padding:6px 10px;min-height:42px;width:14em}.asg .go{font:inherit;font-size:15px;font-weight:600;border:0;background:var(--gold,#F0C35A);color:#0A1430;border-radius:10px;padding:8px 16px;min-height:42px;cursor:pointer}.asg .go:disabled{opacity:.45;cursor:not-allowed}.asg .cp{font:inherit;font-size:14px;border:1px solid #2B3E70;background:#13224A;color:var(--ink,#E8ECF6);border-radius:10px;padding:6px 12px;min-height:40px;cursor:pointer}.asg .out{display:block;background:#0A1430;border:1px dashed var(--gold,#F0C35A);border-radius:10px;padding:10px 12px;margin-top:10px;font-size:17px;font-weight:600;word-break:break-all;user-select:all}.asg .st{font-size:15px}.asg .ok{color:#8FE3B5}.asg .no{color:#F1DDB0}';document.head.appendChild(cs)}
 el.innerHTML='<div class="asg" role="region" aria-label="مهمة المعلم"><h2>مهمة من '+esc(t.n||'المعلم')+(t.c?' · '+esc(t.c):'')+'</h2>'+
  '<p>'+esc(opts.title||'')+(t.d?' · <b>التسليم: '+esc(t.d)+'</b>':'')+'</p>'+(t.x?'<p class="m">'+esc(t.x)+'</p>':'')+(opts.rule?'<p class="m">'+opts.rule+'</p>':'')+
  '<div class="r"><label>اسمك الكامل <input id="asgN" autocomplete="off"></label><span class="st" id="asgS" aria-live="polite"></span></div>'+
  (opts.extra?'<div class="r">'+opts.extra+'</div>':'')+'<div class="r"><button type="button" class="go" id="asgG">أنشئ رمز الإنجاز</button><span class="m">يُنشأ الرمز على جهازك، ولا يُرسل شيء. انسخ السطر وسلّمه لمعلمك كما يطلب.</span></div><div id="asgO"></div><p class="m">لا يُحفظ اسمك. تُحفظ درجة أفضل محاولة على هذا الجهاز فقط. <button type="button" class="cp" id="asgX">امسح بياناتي من هذا الجهاز</button></p></div>';
 var N=el.querySelector('#asgN'),S=el.querySelector('#asgS'),G=el.querySelector('#asgG'),O=el.querySelector('#asgO');
 el.querySelector('#asgX').onclick=function(){var s=load();delete s[t.id];save(s);N.value='';O.innerHTML='';refresh();S.innerHTML+=' <span class="m">مُسحت.</span>'};
 function refresh(){var r=getRes()||{};var b=(load()[t.id]||{}).best;S.innerHTML=r.done?'<span class="ok">أكملت المطلوب'+(isFinite(r.s)?' · درجتك الآن '+Math.round(r.s)+'/100':'')+'</span>':'<span class="no">'+esc(r.msg||'لم تُكمل المطلوب بعد.')+'</span>';
  if(b&&isFinite(b.s))S.innerHTML+=' <span class="m">(أفضل رمز أنشأته: '+b.s+'/100)</span>';G.disabled=!r.done}
 G.onclick=function(){var nm=N.value.trim();if(nm.replace(/\s/g,'').length<3){O.innerHTML='<p class="no">اكتب اسمك الكامل أولًا، كما يعرفه معلمك.</p>';N.focus();return}
  var r=getRes();if(!r||!r.done)return;var code=makeCode(T.tok,nm,r);if(window.MarsadFX&&MarsadFX.track)MarsadFX.track('codes');var line=nm+' — '+code,s=load();s[t.id]=s[t.id]||{};delete s[t.id].name;if(!s[t.id].best||r.s>=s[t.id].best.s)s[t.id].best={s:Math.round(r.s),code:code};save(s);
  O.innerHTML='<span class="out" id="asgL" dir="rtl">'+esc(line)+'</span><div class="r"><button type="button" class="cp" id="asgC">انسخ السطر</button><span class="m" id="asgCm" aria-live="polite"></span></div><p class="m">الرمز مرتبط باسمك بالحرف تقريبًا: اكتب اسمك لمعلمك كما كتبته هنا. يمكنك أن تحسّن عملك وتنشئ رمزًا جديدًا، ويعتمد المعلم آخر رمز تسلّمه.</p>';
  el.querySelector('#asgC').onclick=function(){var m=el.querySelector('#asgCm');try{navigator.clipboard.writeText(line).then(function(){m.textContent='نُسخ.'},function(){m.textContent='حدّد السطر وانسخه يدويًا.'})}catch(e){m.textContent='حدّد السطر وانسخه يدويًا.'}};refresh()};
 refresh();return{refresh:refresh}}
window.MarsadAsg={makeTask:makeTask,readTask:readTask,readCode:readCode,norm:norm,F:F,fromURL:fromURL,mount:mount,rid:rid,esc:esc};
})();
