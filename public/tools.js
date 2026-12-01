/* أدوات مرصد الفيزياء: دوال مشتركة (تحليل العلاقات، الأرقام المعنوية، العرض) */
(function(){
var FN={sin:'Math.sin',cos:'Math.cos',tan:'Math.tan',asin:'Math.asin',acos:'Math.acos',atan:'Math.atan',sqrt:'Math.sqrt',ln:'Math.log',log:'Math.log10',exp:'Math.exp',abs:'Math.abs',sind:'SD',cosd:'CD',tand:'TD'};
function norm(s){return String(s).replace(/×|·/g,'*').replace(/÷/g,'/').replace(/π/g,'pi').replace(/[−–]/g,'-').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√/g,'sqrt').replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)}).replace(/٫/g,'.')}
/* يحوّل علاقة نصية إلى دالة؛ names أسماء المتغيرات المسموح بها */
function compile(expr,names){var s=norm(expr),T=s.match(/\d*\.?\d+(?:e[+-]?\d+)?|[A-Za-z_]\w*|\*\*|\S/gi)||[],js='',prev='';
 for(var k=0;k<T.length;k++){var t=T[k];
  if(/^\d*\.?\d+(e[+-]?\d+)?$/i.test(t))js+=t;else if(t==='pi')js+='Math.PI';else if(t==='e'&&names.indexOf('e')<0)js+='Math.E';
  else if(FN[t])js+=FN[t];else if(names.indexOf(t)>=0)js+='V["'+t+'"]';else if(t==='^'||t==='**')js+='**';else if('+-*/(),'.indexOf(t)>=0)js+=t;
  else throw new Error(t);prev=t}
 if(!js)throw new Error('');
 var f=new Function('V','SD','CD','TD','"use strict";return ('+js+')');
 var D=Math.PI/180;return function(V){return f(V,function(x){return Math.sin(x*D)},function(x){return Math.cos(x*D)},function(x){return Math.tan(x*D)})}}
/* المتغيرات المستعملة في علاقة */
function vars(expr){var T=norm(expr).match(/[A-Za-z_]\w*/g)||[],o=[];T.forEach(function(t){if(!FN[t]&&t!=='pi'&&t!=='e'&&o.indexOf(t)<0)o.push(t)});return o}
/* عدد الأرقام المعنوية في نص عددي كما كُتب */
function sigCount(str){var s=norm(str).trim().replace(/^[+-]/,'').toLowerCase();var m=s.match(/^(\d*\.?\d*)(?:e[+-]?\d+)?$/);if(!m||!m[1]||m[1]==='.')return null;var d=m[1];
 var hasDot=d.indexOf('.')>=0,digits=d.replace('.','').replace(/^0+/,'');if(!digits)return{n:hasDot?Math.max(1,(d.split('.')[1]||'').length):1,amb:false};
 if(hasDot)return{n:digits.length,amb:false};var t=digits.replace(/0+$/,'');return{n:t.length,amb:t.length<digits.length,max:digits.length}}
function roundSig(x,n){if(!isFinite(x)||x===0)return x;return +x.toPrecision(n)}
var SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
/* عرض بعدد أرقام معنوية، علمي إذا كان كبيرًا أو صغيرًا */
function fmt(x,n){n=n||4;if(!isFinite(x))return '—';if(x===0)return '0';var e=Math.floor(Math.log10(Math.abs(x)));
 if(e>=-3&&e<5)return (+x.toPrecision(n)).toString().replace(/^-/,'−');var m=x/Math.pow(10,e);m=+m.toPrecision(n);if(Math.abs(m)>=10){m/=10;e++}
 return (m.toFixed(Math.max(0,n-1))+'×10'+String(e).replace(/./g,function(c){return SUP[c]})).replace(/^-/,'−')}
/* قيمة ± عدم يقين، مقرّبتان معًا: عدم اليقين برقم معنوي واحد (أو اثنين إذا بدأ بـ1) */
function pm(v,u){if(!isFinite(v))return '—';if(!(u>0))return fmt(v,6);var e=Math.floor(Math.log10(u)),f=u/Math.pow(10,e),nd=f<1.95?2:1,q=e-nd+1;
 var ur=Math.round(u/Math.pow(10,q))*Math.pow(10,q),vr=Math.round(v/Math.pow(10,q))*Math.pow(10,q);
 if(q<0&&q>-8&&Math.abs(vr)<1e5)return (vr.toFixed(-q)+' ± '+ur.toFixed(-q)).replace(/^-/,'−');
 var E=Math.floor(Math.log10(Math.abs(vr)||ur)),s=Math.pow(10,E),dp=Math.max(0,E-q);
 return ('('+(vr/s).toFixed(dp)+' ± '+(ur/s).toFixed(dp)+')×10'+String(E).replace(/./g,function(c){return SUP[c]})).replace(/^\(-/,'(−')}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function num(s){var v=parseFloat(norm(s).replace(/,/g,'.').replace(/\s/g,''));return v}
window.MTools={compile:compile,vars:vars,sigCount:sigCount,roundSig:roundSig,fmt:fmt,pm:pm,esc:esc,num:num,norm:norm};
})();
