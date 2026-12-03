/* أدوات مرصد الفيزياء: دوال مشتركة (تحليل العلاقات، الأرقام المعنوية، العرض) */
(function(){
var FN={sin:'Math.sin',cos:'Math.cos',tan:'Math.tan',asin:'Math.asin',acos:'Math.acos',atan:'Math.atan',sqrt:'Math.sqrt',ln:'Math.log',log:'Math.log10',exp:'Math.exp',abs:'Math.abs',sind:'SD',cosd:'CD',tand:'TD'};
function norm(s){return String(s).replace(/×|·/g,'*').replace(/÷/g,'/').replace(/π/g,'pi').replace(/[−–]/g,'-').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√/g,'sqrt').replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)}).replace(/٫/g,'.')}
/* يحوّل علاقة نصية إلى دالة؛ names أسماء المتغيرات المسموح بها.
   محلل صغير يحسب مباشرة (بلا eval): ^ أقوى من السالب (-x^2 = -(x^2))، وضرب ضمني (2x، 2pi، 2(x+1)). */
function has(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function compile(expr,names){var s=norm(expr).replace(/(\d),(?=\d)/g,'$1.');
 var T=s.match(/\d*\.?\d+(?:e[+-]?\d+)?|[A-Za-z_]\w*|\*\*|\S/gi)||[],i=0;
 if(!T.length)throw new Error('اكتب علاقة');
 var D=Math.PI/180,F={sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,sqrt:Math.sqrt,ln:Math.log,log:Math.log10,exp:Math.exp,abs:Math.abs,sind:function(x){return Math.sin(x*D)},cosd:function(x){return Math.cos(x*D)},tand:function(x){return Math.tan(x*D)}};
 function E(m){var e=new Error(m);e.ar=1;return e}
 function peek(){return T[i]}function isNum(t){return /^\d*\.?\d+(e[+-]?\d+)?$/i.test(t)}
 function startsAtom(t){return t!=null&&(isNum(t)||/^[A-Za-z_]/.test(t)||t==='(')}
 function add(){var l=mul();while(peek()==='+'||peek()==='-'){var o=T[i++],r=mul();l=(function(l,r,o){return o==='+'?function(V){return l(V)+r(V)}:function(V){return l(V)-r(V)}})(l,r,o)}return l}
 function mul(){var l=un();for(;;){var t=peek(),o;if(t==='*'||t==='/'){o=t;i++}else if(startsAtom(t))o='*';else break;var r=un();l=(function(l,r,o){return o==='*'?function(V){return l(V)*r(V)}:function(V){return l(V)/r(V)}})(l,r,o)}return l}
 function un(){if(peek()==='-'){i++;var a=un();return function(V){return -a(V)}}if(peek()==='+'){i++;return un()}return pw()}
 function pw(){var b=atom();if(peek()==='^'||peek()==='**'){i++;var x=un();return function(V){return Math.pow(b(V),x(V))}}return b}
 function atom(){var t=T[i++];if(t==null)throw E('العلاقة ناقصة في آخرها');
  if(isNum(t)){var v=parseFloat(t);return function(){return v}}
  if(t==='('){var e=add();if(T[i++]!==')')throw E('قوس غير مغلق');return e}
  if(t==='pi')return function(){return Math.PI};
  if(t==='e'&&names.indexOf('e')<0)return function(){return Math.E};
  if(has(F,t)){if(peek()!=='(')throw E('اكتب قوسًا بعد '+t+'، مثل '+t+'(x)');var f=F[t],a=atom();return function(V){return f(a(V))}}
  if(names.indexOf(t)>=0)return function(V){return V[t]};
  if(t===')')throw E('قوس إغلاق زائد');
  if(t===',')throw E('استعمل النقطة للكسر العشري، مثل 0.5');
  if(/^[A-Za-z_]/.test(t))throw E('رمز غير معروف: '+t);
  throw E('رمز غير متوقع: '+t)}
 var root=add();if(i<T.length)throw E(T[i]===')'?'قوس إغلاق زائد':'رمز غير متوقع: '+T[i]);
 return root}
/* المتغيرات المستعملة في علاقة */
function vars(expr){var T=norm(expr).match(/[A-Za-z_]\w*/g)||[],o=[];T.forEach(function(t){if(!has(FN,t)&&t!=='pi'&&t!=='e'&&o.indexOf(t)<0)o.push(t)});return o}
/* عدد الأرقام المعنوية في نص عددي كما كُتب */
function sigCount(str){var s=norm(str).trim().replace(/(\d),(?=\d)/g,'$1.').replace(/^[+-]/,'').toLowerCase();var m=s.match(/^(\d*\.?\d*)(?:e[+-]?\d+)?$/);if(!m||!m[1]||m[1]==='.')return null;var d=m[1];
 var hasDot=d.indexOf('.')>=0,digits=d.replace('.','').replace(/^0+/,'');if(!digits)return{n:hasDot?Math.max(1,(d.split('.')[1]||'').length):1,amb:false};
 if(hasDot)return{n:digits.length,amb:false};var t=digits.replace(/0+$/,'');return{n:t.length,amb:t.length<digits.length,max:digits.length}}
function roundSig(x,n){if(!isFinite(x)||x===0)return x;return +x.toPrecision(n)}
var SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
/* عرض بعدد أرقام معنوية، علمي إذا كان كبيرًا أو صغيرًا */
function fmt(x,n,trim){n=n||4;if(!isFinite(x))return '—';if(x===0)return '0';var e=Math.floor(Math.log10(Math.abs(x)));
 if(e>=-3&&e<5)return (+x.toPrecision(n)).toString().replace(/^-/,'−');var m=x/Math.pow(10,e);m=+m.toPrecision(n);if(Math.abs(m)>=10){m/=10;e++}
 return ((trim?String(m):m.toFixed(Math.max(0,n-1)))+'×10'+String(e).replace(/./g,function(c){return SUP[c]})).replace(/^-/,'−')}
/* قيمة ± عدم يقين، مقرّبتان معًا: عدم اليقين برقم معنوي واحد (أو اثنين إذا بدأ بـ1) */
function pm(v,u){if(!isFinite(v))return '—';if(!(u>0))return fmt(v,6);var e=Math.floor(Math.log10(u)),f=u/Math.pow(10,e),nd=f<1.95?2:1,q=e-nd+1;
 var ur=Math.round(u/Math.pow(10,q))*Math.pow(10,q),vr=Math.round(v/Math.pow(10,q))*Math.pow(10,q);
 if(q<0&&q>-8&&Math.abs(vr)<1e5)return (vr.toFixed(-q)+' ± '+ur.toFixed(-q)).replace(/^-/,'−');
 if(q>=0&&Math.abs(vr)<1e5)return (vr.toFixed(0)+' ± '+ur.toFixed(0)).replace(/^-/,'−');
 var E=Math.floor(Math.log10(Math.abs(vr)||ur)),s=Math.pow(10,E),dp=Math.max(0,E-q);
 return ('('+(vr/s).toFixed(dp)+' ± '+(ur/s).toFixed(dp)+')×10'+String(E).replace(/./g,function(c){return SUP[c]})).replace(/^\(-/,'(−')}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function num(s){var v=parseFloat(norm(s).replace(/,/g,'.').replace(/\s/g,''));return v}
window.MTools={compile:compile,vars:vars,sigCount:sigCount,roundSig:roundSig,fmt:fmt,pm:pm,esc:esc,num:num,norm:norm};
})();
