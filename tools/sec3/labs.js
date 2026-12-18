// ===== labs =====
const LABS={};
// ---- 1-1 خصائص الموائع
LABS.fluids={
 press:{ctl:[{id:'F',l:'القوة (الوزن) F',min:100,max:1000,step:50,v:400,u:'N'},{id:'A',l:'مساحة سطح التلامس A',opt:[[0.01,'0.01 m²'],[0.02,'0.02 m²'],[0.05,'0.05 m²'],[0.1,'0.10 m²']],v:0.02}],
  draw(c,v,W,H,d){const P=v.F/v.A,gy=H*.62;DH.rect(c,0,gy,W,H-gy,'#3A2E1E');const sink=Math.min(H*.25,P/100000*H*.25*1.2);DH.rect(c,0,gy,W,4*d,'#8A6B3E');
   const bw=Math.sqrt(v.A/0.1)*W*.5,bh=Math.max(20*d,(v.F/1000)*H*.3),x=W/2-bw/2,y=gy-bh+sink;DH.rect(c,x,y,bw,bh,col0(c));DH.rect(c,x,gy,bw,sink,'#1d1509');
   DH.txt(c,'F = '+v.F+' N',W/2,y+bh/2+5*d,d,{c:'#0A1430',b:1,s:13});for(let i=0;i<5;i++)DH.arrow(c,x+bw*(i+.5)/5,gy+sink+4*d,x+bw*(i+.5)/5,gy+sink+4*d+Math.min(60,P/2500)*d,d,'#FF7FA8',1.5);
   DH.txt(c,'كلما صغرت المساحة زاد الضغط، فغاص الجسم أعمق',W/2,H-10*d,d,{s:11,c:'#9FB3E0'})},
  read:v=>`الضغط P = F/A = <b>${f2(v.F/v.A/1000,1)} kPa</b>`,
  rec:v=>({F:v.F,A:v.A,P:v.F/v.A}),cols:[['A (m²)',r=>r.A],['F (N)',r=>r.F],['P (kPa)',r=>f2(r.P/1000,1)]],
  xy:r=>[r.F,r.P/1000,r.A],xl:'القوة F (N)',yl:'الضغط P (kPa)',fit:'o',fitTxt:(m,b,g)=>`A = ${g} m²: الميل ≈ ${f2(m,3)} kPa/N، ومقلوبه ≈ <b>${f2(1/m/1000,3)} m²</b> = المساحة`},
 boyle:{ctl:[{id:'V',l:'حجم الغاز V',min:1,max:5,step:0.25,v:2.5,u:'L',dec:2}],
  draw(c,v,W,H,d,t){gasCyl(c,W,H,d,v.V/5,300,t,'T = 300 K ثابتة')},
  read:v=>{const P=0.1*R_GAS*300/(v.V/1000);return `عدد المولات n = 0.100 mol، T = 300 K<br>الضغط P = <b>${f2(P/1000,1)} kPa</b>، و PV = ${f2(P*v.V/1000,1)} J`},
  rec:v=>({V:v.V,P:0.1*R_GAS*300/(v.V/1000)}),cols:[['V (L)',r=>f2(r.V)],['P (kPa)',r=>f2(r.P/1000,1)],['1/V (L⁻¹)',r=>f2(1/r.V,3)],['PV (J)',r=>f2(r.P*r.V/1000,1)]],
  xy:r=>[1/r.V,r.P/1000],xl:'1/V (L⁻¹)',yl:'الضغط P (kPa)',fit:'o',fitTxt:m=>`الميل = PV ≈ <b>${f2(m,1)} kPa·L = ${f2(m,1)} J</b> ثابت، وهذا قانون بويل`},
 charles:{ctl:[{id:'T',l:'درجة حرارة الغاز T',min:200,max:450,step:10,v:300,u:'K'}],
  draw(c,v,W,H,d,t){const V=0.1*R_GAS*v.T/100000;gasCyl(c,W,H,d,V*1000/5,v.T,t,'P = 100 kPa ثابت')},
  read:v=>{const V=0.1*R_GAS*v.T/100000;return `الحجم V = <b>${f2(V*1000)} L</b> عند T = ${v.T} K (${v.T-273} °C)<br>V/T = ${f2(V*1000/v.T*1000,2)}×10⁻³ L/K`},
  rec:v=>({T:v.T,V:0.1*R_GAS*v.T/100}),cols:[['T (K)',r=>r.T],['T (°C)',r=>r.T-273],['V (L)',r=>f2(r.V)]],
  xy:r=>[r.T,r.V],xl:'درجة الحرارة T (K)',yl:'الحجم V (L)',fit:'o',fitTxt:m=>`الخط يمر بنقطة الأصل: إذا مددناه إلى الوراء (استقراء) يصل الحجم نظريًا إلى الصفر عند 0 K. هذا لا يحدث فعلًا لأن الغاز الحقيقي يتحول إلى سائل قبل ذلك بكثير، لكن هذا الاستقراء هو ما قاد العلماء إلى فكرة الصفر المطلق. الميل ≈ ${f2(m*1000,2)}×10⁻³ L/K`}
};
function col0(c){return '#F0C35A'}
function gasCyl(c,W,H,d,frac,T,t,lab){const x=W*.3,w=W*.4,bot=H*.85,top=H*.1,h=(bot-top)*Math.max(.08,Math.min(1,frac)),y=bot-h;
 DH.line(c,x,top,x,bot,d,'#9FB3E0',2);DH.line(c,x+w,top,x+w,bot,d,'#9FB3E0',2);DH.line(c,x,bot,x+w,bot,d,'#9FB3E0',2);
 DH.rect(c,x+2*d,y-14*d,w-4*d,14*d,'#6B7FB0');DH.rect(c,x+w/2-4*d,top-10*d,8*d,y-14*d-top+10*d,'#6B7FB0');
 const sp=Math.sqrt(T/300);let s=7;for(let i=0;i<26;i++){const a=(Math.sin(i*12.9898+s)*43758.5)%1,b=(Math.sin(i*78.233+s)*12345.6)%1;const px=x+6*d+((Math.abs(a)+t*sp*.15*(1+i%3))%1)*(w-12*d),py=y+6*d+((Math.abs(b)+t*sp*.11*(1+i%2))%1)*(h-12*d);DH.circ(c,px,py,3*d,T>350?'#FF9A6B':T<250?'#6FD6FF':'#F0C35A')}
 DH.txt(c,lab,W/2,H-6*d,d,{s:11,c:'#9FB3E0'})}
// ---- 1-2 القوى داخل السوائل
LABS.liquids={
 cap:{ctl:[{id:'r',l:'نصف قطر الأنبوب الشعري r',opt:[[0.25,'0.25 mm'],[0.5,'0.5 mm'],[1,'1 mm'],[2,'2 mm']],v:0.5},{id:'liq',l:'السائل',opt:[['w','ماء'],['hg','زئبق']],v:'w'}],
  draw(c,v,W,H,d){const h=capH(v),lvl=H*.6,bot=H*.9,sc=H*.07,wc=v.liq==='w'?'rgba(111,214,255,.55)':'rgba(200,210,225,.9)';DH.rect(c,W*.08,lvl,W*.84,bot-lvl,wc);
   const tw=Math.max(6*d,v.r*16*d),tx=W*.4-tw/2,top=lvl-h*sc;DH.rect(c,tx,lvl-2,tw,bot-lvl+2,'#0B1736');DH.rect(c,tx,top,tw,bot-top,wc);
   c.strokeStyle='#C9D5F2';c.lineWidth=1.5*d;c.strokeRect(tx,H*.06,tw,bot-H*.06);
   DH.line(c,tx+tw+6*d,lvl,W*.72,lvl,d,'#9FB3E0',1,[3,3]);DH.line(c,tx+tw+6*d,top,W*.72,top,d,'#F0C35A',1,[3,3]);DH.line(c,W*.7,lvl,W*.7,top,d,'#F0C35A',1.5);
   DH.txt(c,(h>=0?'ارتفاع ':'انخفاض ')+f2(Math.abs(h),2)+' cm',W*.72,(lvl+top)/2+4*d,d,{a:'left',c:'#F0C35A',b:1})},
  read:v=>v.liq==='w'?'قوى التلاصق بين الماء والزجاج أكبر من قوى التماسك بين جزيئات الماء، فيرتفع الماء في الأنبوب.':'قوى التماسك بين جزيئات الزئبق أكبر من قوى التلاصق مع الزجاج، فينخفض الزئبق في الأنبوب.',
  rec:v=>({r:v.r,liq:v.liq,h:capH(v)}),cols:[['السائل',r=>r.liq==='w'?'ماء':'زئبق'],['r (mm)',r=>r.r],['1/r (mm⁻¹)',r=>f2(1/r.r)],['h (cm)',r=>f2(r.h)]],
  xy:r=>[1/r.r,r.h,r.liq==='w'?'ماء':'زئبق'],xl:'1/r (mm⁻¹)',yl:'h (cm)',fit:'o',fitTxt:(m,b,g)=>`${g}: كلما صغر نصف قطر الأنبوب زاد الارتفاع (أو الانخفاض)، والخط المستقيم يعني أن h تتناسب مع 1/r`},
 evap:{ctl:[{id:'liq',l:'السائل الذي بُلّلت به قطعة القماش حول مستودع الترمومتر',opt:[['w','ماء'],['e','إيثانول'],['a','أسيتون']],v:'w'}],recL:'ابدأ القياس (60 s)',
  onchange(st){},
  draw(c,v,W,H,d,t,col,st){const run=st.m.run;const el=run?Math.min(60,(performance.now()-run.t)/1000*6):0;const Tm=run?evT(run.liq,el):25;
   const x=W*.25,y0=H*.1,y1=H*.8;DH.rect(c,x-5*d,y0,10*d,y1-y0,'#22325e');const fr=(Tm-0)/30;DH.rect(c,x-3*d,y1-(y1-y0)*fr,6*d,(y1-y0)*fr,'#FF6B6B');DH.circ(c,x,y1+8*d,11*d,'#FF6B6B');
   if(run)DH.circ(c,x,y1+8*d,14*d,null,'rgba(111,214,255,.8)',d);for(let k=0;k<=30;k+=5){const yy=y1-(y1-y0)*k/30;DH.line(c,x+6*d,yy,x+14*d,yy,d,'#9FB3E0',1);DH.txt(c,k+'°C',x+18*d,yy+4*d,d,{a:'left',s:10})}
   DH.txt(c,f2(Tm,1)+' °C',W*.65,H*.35,d,{s:26,b:1,c:'#F0C35A'});DH.txt(c,run?('الزمن '+f2(el,0)+' s'):'اضغط «ابدأ القياس»',W*.65,H*.47,d,{s:13});
   if(run&&el>=60&&!run.done){run.done=1;st.rows.push({liq:run.liq,dT:25-evT(run.liq,60),curve:run.liq})}
   if(run&&!run.done)this.anim=true;else this.anim=false},
  rec(v,st){st.m.run={liq:v.liq,t:performance.now()};this.anim=true;return null},
  read:()=>'كلما ضعفت قوى التماسك بين جزيئات السائل تبخّر أسرع، فبرّد مستودع الترمومتر أكثر.',
  cols:[['السائل',r=>({w:'ماء',e:'إيثانول',a:'أسيتون'})[r.liq]],['الانخفاض في درجة الحرارة (°C)',r=>f2(r.dT,1)]],
  graph(c,W,H,d,st){const l=46*d,r=W-12*d,t=12*d,b=H-34*d;const X=s=>l+(r-l)*s/60,Y=T=>b-(b-t)*(T-0)/30;c.strokeStyle='#2B3E70';c.lineWidth=d;for(let k=0;k<=3;k++){const yy=Y(k*10);c.beginPath();c.moveTo(l,yy);c.lineTo(r,yy);c.stroke();DH.txt(c,k*10+'',l-6*d,yy+4*d,d,{a:'right',s:10})}
   DH.txt(c,'الزمن (s)',(l+r)/2,H-4*d,d,{s:11});DH.txt(c,'0',l,b+14*d,d,{s:10});DH.txt(c,'60',r,b+14*d,d,{s:10});
   const L=['w','e','a'];L.forEach((q,i)=>{if(!st.rows.some(x=>x.liq===q))return;c.strokeStyle=GC[i];c.lineWidth=2*d;c.beginPath();for(let s=0;s<=60;s+=1){const yy=Y(evT(q,s));s?c.lineTo(X(s),yy):c.moveTo(X(s),yy)}c.stroke();DH.txt(c,({w:'ماء',e:'إيثانول',a:'أسيتون'})[q],X(60)-4*d,Y(evT(q,60))-6*d,d,{a:'right',c:GC[i],s:11})});
   return st.rows.length?'منحنى درجة الحرارة مع الزمن لكل سائل جربته.':''}}
};
function capH(v){const r=v.r/1000;return v.liq==='w'?2*0.073/(1000*9.8*r)*100:2*0.465*Math.cos(140*Math.PI/180)/(13600*9.8*r)*100}
function evT(q,s){const m={w:4,e:9,a:16}[q];return 25-m*(1-Math.exp(-s/15))}
// ---- 1-3 الموائع الساكنة والمتحركة
LABS.fluids2={
 pascal:{ctl:[{id:'F1',l:'القوة على المكبس الصغير F₁',min:50,max:500,step:25,v:200,u:'N'},{id:'k',l:'نسبة المساحتين A₂/A₁',opt:[[5,'5'],[10,'10'],[20,'20'],[50,'50']],v:10}],
  draw(c,v,W,H,d){const F2=v.F1*v.k,base=H*.8,lvl=H*.5;const w1=W*.08,w2=w1*Math.sqrt(v.k)*.9,x1=W*.12,x2=W*.5;
   DH.rect(c,x1,lvl,w1,base-lvl,'rgba(111,214,255,.4)');DH.rect(c,x2,lvl,w2,base-lvl,'rgba(111,214,255,.4)');DH.rect(c,x1,base-14*d,x2+w2-x1,14*d,'rgba(111,214,255,.4)');
   DH.rect(c,x1,lvl-8*d,w1,8*d,'#9FB3E0');DH.rect(c,x2,lvl-8*d,w2,8*d,'#9FB3E0');DH.arrow(c,x1+w1/2,lvl-70*d,x1+w1/2,lvl-10*d,d,'#FF7FA8',2.5);DH.txt(c,'F₁ = '+v.F1+' N',x1+w1/2,lvl-76*d,d,{c:'#FF7FA8',b:1});
   DH.arrow(c,x2+w2/2,lvl-10*d,x2+w2/2,lvl-70*d,d,'#7BE495',2.5);DH.txt(c,'F₂ = '+F2+' N',x2+w2/2,lvl-76*d,d,{c:'#7BE495',b:1});
   DH.txt(c,'الضغط نفسه P = F/A ينتقل إلى كل نقاط المائع',W/2,H-8*d,d,{s:11,c:'#9FB3E0'})},
  read:v=>`F₂ = F₁ × A₂/A₁ = <b>${v.F1*v.k} N</b>`,
  rec:v=>({F1:v.F1,k:v.k,F2:v.F1*v.k}),cols:[['A₂/A₁',r=>r.k],['F₁ (N)',r=>r.F1],['F₂ (N)',r=>r.F2]],xy:r=>[r.F1,r.F2,r.k],xl:'F₁ (N)',yl:'F₂ (N)',fit:'o',fitTxt:(m,b,g)=>`A₂/A₁ = ${g}: الميل ≈ <b>${f2(m,1)}</b> = نسبة المساحتين`},
 depth:{ctl:[{id:'h',l:'العمق h',min:0,max:10,step:0.5,v:3,u:'m',dec:1},{id:'rho',l:'المائع',opt:[[1000,'ماء'],[1030,'ماء البحر'],[800,'زيت']],v:1000}],
  draw(c,v,W,H,d){const top=H*.12,bot=H*.9;DH.rect(c,W*.1,top,W*.8,bot-top,v.rho==800?'rgba(240,195,90,.3)':'rgba(111,214,255,'+(v.rho>1000?.45:.3)+')');
   for(let k=0;k<=10;k+=2){const yy=top+(bot-top)*k/10;DH.line(c,W*.1,yy,W*.16,yy,d,'#9FB3E0',1);DH.txt(c,k+' m',W*.17,yy+4*d,d,{a:'left',s:10})}
   const y=top+(bot-top)*v.h/10;DH.circ(c,W*.55,y,10*d,'#F0C35A');const P=v.rho*G*v.h;const L=Math.min(40,8+P/3000)*d;[0,1,2,3].forEach(i=>{const a=i*Math.PI/2;DH.arrow(c,W*.55+Math.cos(a)*(L+12*d),y+Math.sin(a)*(L+12*d),W*.55+Math.cos(a)*12*d,y+Math.sin(a)*12*d,d,'#FF7FA8',1.5)})},
  read:v=>`ضغط المائع P = ρhg = <b>${f2(v.rho*G*v.h/1000,1)} kPa</b><br>(وإذا أضفت الضغط الجوي 101 kPa تحصل على الضغط الكلي)`,
  rec:v=>({h:v.h,rho:v.rho,P:v.rho*G*v.h}),cols:[['المائع',r=>({1000:'ماء',1030:'ماء البحر',800:'زيت'})[r.rho]],['h (m)',r=>r.h],['P (kPa)',r=>f2(r.P/1000,1)]],
  xy:r=>[r.h,r.P/1000,({1000:'ماء',1030:'ماء البحر',800:'زيت'})[r.rho]],xl:'العمق h (m)',yl:'P (kPa)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = ρg ≈ ${f2(m,2)} kPa/m، فالكثافة ρ ≈ <b>${f2(m*1000/G,0)} kg/m³</b>`},
 buoy:{ctl:[{id:'mat',l:'مادة المكعب (حجمه 1.0×10⁻³ m³)',opt:[[600,'خشب'],[917,'جليد'],[2700,'ألومنيوم'],[7800,'فولاذ']],v:2700},{id:'fl',l:'المائع',opt:[[1000,'ماء'],[1030,'ماء البحر']],v:1000}],
  draw(c,v,W,H,d){const V=1e-3,Wt=v.mat*V*G,lvl=H*.5,bot=H*.92;DH.rect(c,W*.15,lvl,W*.7,bot-lvl,'rgba(111,214,255,.3)');const s=W*.16;
   let y;const fl=v.mat<v.fl;if(fl){const f=v.mat/v.fl;y=lvl-s*(1-f)}else y=lvl+20*d;DH.rect(c,W/2-s/2,y,s,s,({600:'#B07A45',917:'#CFEFFF',2700:'#AEB8C8',7800:'#6B7280'})[v.mat]);
   if(!fl){DH.line(c,W/2,H*.05,W/2,y,d,'#C9D5F2',1);DH.rect(c,W/2-24*d,H*.05,48*d,22*d,'#22325e','#9FB3E0');DH.txt(c,f2(Wt-v.fl*V*G,1)+' N',W/2,H*.05+15*d,d,{b:1,c:'#F0C35A'})}
   DH.arrow(c,W/2+s/2+18*d,y+s/2,W/2+s/2+18*d,y+s/2+Math.min(80,Wt)*d*.8,d,'#FF7FA8',2);DH.arrow(c,W/2-s/2-18*d,y+s/2,W/2-s/2-18*d,y+s/2-Math.min(80,fl?Wt:v.fl*V*G)*d*.8,d,'#7BE495',2);
   DH.txt(c,'الوزن',W/2+s/2+22*d,y+s/2-4*d,d,{a:'left',c:'#FF7FA8',s:11});DH.txt(c,'قوة الطفو',W/2-s/2-22*d,y+s/2+14*d,d,{a:'right',c:'#7BE495',s:11})},
  read:v=>{const V=1e-3,Wt=v.mat*V*G,Fb=v.fl*V*G;return v.mat<v.fl?`الوزن = ${f2(Wt,1)} N أقل من أقصى قوة طفو ${f2(Fb,1)} N، فيطفو المكعب، والجزء المغمور ${f2(v.mat/v.fl*100,0)}% من حجمه.`:`الوزن = ${f2(Wt,1)} N، وقوة الطفو = ρVg = ${f2(Fb,1)} N<br>الوزن الظاهري = <b>${f2(Wt-Fb,1)} N</b>، فيغطس المكعب.`},
  rec:v=>{const V=1e-3;return{mat:v.mat,fl:v.fl,W:v.mat*V*G,Fb:v.mat<v.fl?v.mat*V*G:v.fl*V*G}},cols:[['المادة',r=>({600:'خشب',917:'جليد',2700:'ألومنيوم',7800:'فولاذ'})[r.mat]],['ρ (kg/m³)',r=>r.mat],['الوزن (N)',r=>f2(r.W,1)],['قوة الطفو (N)',r=>f2(r.Fb,1)],['الوزن الظاهري (N)',r=>f2(r.W-r.Fb,1)]],
  xy:r=>[r.mat,r.W-r.Fb],xl:'كثافة المادة (kg/m³)',yl:'الوزن الظاهري (N)'},
 bern:{ctl:[{id:'k',l:'نسبة مساحة المقطع الواسع إلى الضيق A₁/A₂',min:1,max:4,step:0.25,v:2,dec:2},{id:'v1',l:'سرعة المائع في المقطع الواسع v₁',min:0.5,max:3,step:0.25,v:1,u:'m/s',dec:2}],anim:true,
  draw(c,v,W,H,d,t,col,st){const cy=H*.62,h1=H*.22,h2=h1/v.k,x1=W*.08,x2=W*.4,x3=W*.6,x4=W*.92;c.fillStyle='rgba(111,214,255,.3)';c.beginPath();c.moveTo(x1,cy-h1/2);c.lineTo(x2,cy-h1/2);c.lineTo(x2+20*d,cy-h2/2);c.lineTo(x3-20*d,cy-h2/2);c.lineTo(x3,cy-h1/2);c.lineTo(x4,cy-h1/2);c.lineTo(x4,cy+h1/2);c.lineTo(x3,cy+h1/2);c.lineTo(x3-20*d,cy+h2/2);c.lineTo(x2+20*d,cy+h2/2);c.lineTo(x2,cy+h1/2);c.lineTo(x1,cy+h1/2);c.closePath();c.fill();
   for(let i=-2;i<=2;i++){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=d;c.beginPath();for(let x=x1;x<=x4;x+=4*d){const nar=x>x2+20*d&&x<x3-20*d;const hh=nar?h2:h1;const y=cy+i*hh/5.5;x===x1?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}
   const now=t,dt=Math.min(.05,now-(st.m.lt||now));st.m.lt=now;st.m.p=st.m.p||Array.from({length:18},(_,i)=>({x:Math.random(),y:(i%5)-2}));
   st.m.p.forEach(q=>{const x=x1+(x4-x1)*q.x,nar=x>x2+10*d&&x<x3-10*d;q.x+=dt*v.v1*.06*(nar?v.k:1);if(q.x>1)q.x-=1;const hh=nar?h2:h1;DH.circ(c,x,cy+q.y*hh/6,2.5*d,'#F0C35A')});
   const P1=1,P2=Math.max(.12,1-v.v1*v.v1*(v.k*v.k-1)/50);[[W*.22,P1],[W*.5,P2],[W*.78,P1]].forEach(([x,p])=>{const hh=Math.max(4*d,H*.36*p);DH.rect(c,x-5*d,cy-h1/2-H*.42,10*d,H*.42,'#0B1736','#9FB3E0');DH.rect(c,x-4*d,cy-h1/2-hh,8*d,hh,'rgba(111,214,255,.7)')});
   DH.txt(c,'أنابيب قياس الضغط',W/2,H*.08,d,{s:11,c:'#9FB3E0'})},
  read:v=>`السرعة في المقطع الضيق v₂ = v₁ × A₁/A₂ = <b>${f2(v.v1*v.k,2)} m/s</b><br>عندما تزداد سرعة المائع يقل ضغطه: هذا مبدأ برنولي.`}
};
// ---- 1-4 المواد الصلبة
const ALPHA={al:[25e-6,'ألومنيوم'],cu:[16e-6,'نحاس'],con:[12e-6,'أسمنت'],gl:[9e-6,'زجاج ناعم'],py:[3e-6,'زجاج واقي الفرن']};
LABS.solids={
 lin:{ctl:[{id:'m',l:'المادة',opt:Object.keys(ALPHA).map(k=>[k,ALPHA[k][1]]),v:'al'},{id:'L',l:'الطول الأصلي L₁',min:0.5,max:2,step:0.25,v:1,u:'m',dec:2},{id:'dT',l:'التغير في درجة الحرارة ΔT',min:0,max:100,step:10,v:50,u:'°C'}],
  draw(c,v,W,H,d){const a=ALPHA[v.m][0],dL=a*v.L*v.dT;const x=W*.08,y=H*.45,len=W*.6*v.L/2;DH.rect(c,x,y,len,14*d,'#AEB8C8');DH.rect(c,x+len,y,Math.max(1,dL*1000*W*.02),14*d,'#FF7FA8');DH.rect(c,x-8*d,y-20*d,8*d,54*d,'#4B5A85');
   for(let i=0;i<8;i++){const fx=x+len*(i+.5)/8;DH.ico(c,'flame',fx,y+46*d,d,Math.min(16,6+v.dT/10))}
   const gx=W*.82,gy=H*.4;DH.circ(c,gx,gy,34*d,'#0B1736','#9FB3E0',d);const ang=-Math.PI/2+dL*1000/5*Math.PI*2;DH.line(c,gx,gy,gx+Math.cos(ang)*28*d,gy+Math.sin(ang)*28*d,d,'#F0C35A',2);DH.txt(c,'مقياس الإزاحة',gx,gy+50*d,d,{s:10});DH.line(c,x+len+dL*1000*W*.02,y+7*d,gx-34*d,gy,d,'#9FB3E0',1,[3,3])},
  read:v=>{const a=ALPHA[v.m][0];return `α = ${a*1e6}×10⁻⁶ °C⁻¹<br>ΔL = αL₁ΔT = <b>${f2(a*v.L*v.dT*1000,3)} mm</b>`},
  rec:v=>({m:v.m,L:v.L,dT:v.dT,dL:ALPHA[v.m][0]*v.L*v.dT}),cols:[['المادة',r=>ALPHA[r.m][1]],['L₁ (m)',r=>r.L],['ΔT (°C)',r=>r.dT],['ΔL (mm)',r=>f2(r.dL*1000,3)]],
  xy:r=>[r.dT,r.dL*1000,ALPHA[r.m][1]+' L₁='+r.L],xl:'ΔT (°C)',yl:'ΔL (mm)',fit:'o',fitTxt:(m,b,g)=>`${g} m: الميل = αL₁ ≈ ${f2(m,4)} mm/°C، فإذا قسمته على L₁ حصلت على α ≈ <b>${f2(m/1000/(+g.split('=')[1])*1e6,1)}×10⁻⁶ °C⁻¹</b>`},
 bim:{ctl:[{id:'T',l:'درجة حرارة الغرفة',min:5,max:40,step:1,v:22,u:'°C'},{id:'set',l:'درجة الحرارة المضبوطة في المنظم',min:15,max:28,step:1,v:22,u:'°C'}],
  draw(c,v,W,H,d){const k=(v.T-v.set)*0.045,x0=W*.15,y0=H*.5,L=W*.55;for(let s=0;s<2;s++){c.strokeStyle=s?'#B87333':'#C9D5F2';c.lineWidth=7*d;c.beginPath();for(let i=0;i<=40;i++){const xx=i/40*L,th=k*xx/L;const y=y0-(k? (1-Math.cos(th*1.5))/(k*1.5)*L*.6*Math.sign(1):0)+(s?4:-4)*d;i?c.lineTo(x0+xx,y):c.moveTo(x0+xx,y)}c.stroke()}
   const tipY=y0-(k?(1-Math.cos(k*1.5))/(k*1.5)*L*.6:0);DH.rect(c,x0-14*d,y0-30*d,14*d,60*d,'#4B5A85');DH.circ(c,x0+L+14*d,y0+20*d,6*d,'#F0C35A');const on=tipY>y0+10*d;
   DH.txt(c,on?'تلامس: المدفأة تعمل':'لا تلامس: المدفأة متوقفة',W/2,H*.88,d,{b:1,c:on?'#FF9A6B':'#9FB3E0',s:14});DH.txt(c,'نحاس (يتمدد أكثر)',x0+L/2,y0+30*d,d,{s:10,c:'#B87333'});DH.txt(c,'فولاذ',x0+L/2,y0-22*d,d,{s:10})},
  read:v=>v.T<v.set?'الغرفة أبرد من المضبوط: يتقلص النحاس أكثر من الفولاذ، فينحني الشريط نحو جهة النحاس ويلامس نقطة التوصيل.':'الغرفة أدفأ: يتمدد النحاس أكثر، فينحني الشريط بعيدًا ويفصل الدائرة.'}
};
// ---- 2-2 خصائص الموجات
const MED={1.5:'حبل ثقيل',2.5:'حبل متوسط',4:'حبل خفيف'};
LABS.waves={
 rope:{ctl:[{id:'f',l:'التردد f',min:0.5,max:3,step:0.25,v:1,u:'Hz',dec:2},{id:'A',l:'سعة الموجة',min:0.2,max:1,step:0.1,v:0.6,dec:1},{id:'vm',l:'الوسط (يحدد سرعة الموجة)',opt:[[1.5,'حبل ثقيل'],[2.5,'حبل متوسط'],[4,'حبل خفيف']],v:2.5}],anim:true,
  draw(c,v,W,H,d,t){const L=6,x0=W*.06,x1=W*.94,sc=(x1-x0)/L,cy=H*.48,lam=v.vm/v.f;
   for(let m=0;m<=L;m++){DH.line(c,x0+m*sc,H*.82,x0+m*sc,H*.86,d,'#9FB3E0',1);DH.txt(c,m+' m',x0+m*sc,H*.92,d,{s:10})}DH.line(c,x0,H*.84,x1,H*.84,d,'#9FB3E0',1);
   c.strokeStyle='#C9D5F2';c.lineWidth=2.5*d;c.beginPath();for(let x=0;x<=L;x+=0.02){const y=cy-v.A*H*.25*Math.sin(2*Math.PI*(v.f*t-x/lam));x?c.lineTo(x0+x*sc,y):c.moveTo(x0+x*sc,y)}c.stroke();
   const xp=2;DH.circ(c,x0+xp*sc,cy-v.A*H*.25*Math.sin(2*Math.PI*(v.f*t-xp/lam)),6*d,'#FF7FA8');DH.txt(c,'جسيم من الوسط يتحرك إلى أعلى وأسفل فقط',x0+xp*sc,H*.12,d,{s:11,c:'#FF7FA8'});
   const ph=((v.f*t)%1)*lam;let xc=(0.25*lam+ph)%lam;const ys=cy-v.A*H*.25-12*d;if(xc+lam<=L){DH.line(c,x0+xc*sc,ys,x0+(xc+lam)*sc,ys,d,'#F0C35A',1.5);DH.txt(c,'λ',x0+(xc+lam/2)*sc,ys-6*d,d,{c:'#F0C35A',b:1,s:14})}},
  read:v=>`سرعة الموجة في ${MED[v.vm]}: v = ${v.vm} m/s<br>الطول الموجي λ = v/f = <b>${f2(v.vm/v.f)} m</b>، والزمن الدوري T = 1/f = ${f2(1/v.f)} s`,
  rec:v=>({f:v.f,vm:v.vm,l:v.vm/v.f}),cols:[['الوسط',r=>MED[r.vm]],['f (Hz)',r=>r.f],['λ (m)',r=>f2(r.l)],['1/f (s)',r=>f2(1/r.f)]],
  xy:r=>[1/r.f,r.l,MED[r.vm]],xl:'1/f (s)',yl:'λ (m)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = سرعة الموجة v ≈ <b>${f2(m)} m/s</b>`},
 kinds:{ctl:[{id:'k',l:'نوع الموجة',opt:[['t','مستعرضة'],['l','طولية']],v:'t'}],anim:true,
  draw(c,v,W,H,d,t){const n=40,x0=W*.05,x1=W*.95,cy=H*.45,lam=(x1-x0)/2.5;for(let i=0;i<n;i++){const xe=x0+(x1-x0)*i/(n-1),ph=2*Math.PI*(t*.8-(xe-x0)/lam);let x=xe,y=cy;if(v.k==='t')y=cy-H*.15*Math.sin(ph);else x=xe+lam*.12*Math.sin(ph);
    DH.circ(c,x,y,(i===12?6:3.5)*d,i===12?'#FF7FA8':'#F0C35A')}
   DH.arrow(c,W*.3,H*.82,W*.7,H*.82,d,'#7BE495',2);DH.txt(c,'اتجاه انتقال الموجة (الطاقة)',W/2,H*.9,d,{s:11,c:'#7BE495'});
   DH.txt(c,v.k==='t'?'الجسيمات تهتز عموديًا على اتجاه الانتقال':'الجسيمات تهتز في اتجاه الانتقال نفسه: تضاغطات وتخلخلات',W/2,H*.12,d,{s:12})},
  read:v=>v.k==='t'?'مثال: موجة في حبل، وموجات الضوء.':'مثال: موجات الصوت، وموجة في نابض لولبي حين تدفع طرفه وتسحبه.'}
};
// ---- 2-3 سلوك الموجات
LABS.wavebeh={
 sup:{ctl:[{id:'a1',l:'سعة النبضة اليسرى',min:-1,max:1,step:0.25,v:1,dec:2},{id:'a2',l:'سعة النبضة اليمنى',min:-1,max:1,step:0.25,v:1,dec:2}],btn:'أطلق النبضتين',anim:true,
  act(st){st.m.t0=performance.now()},
  draw(c,v,W,H,d,t,col,st){const el=st.m.t0?(performance.now()-st.m.t0)/1000:0,x0=W*.04,x1=W*.96,L=x1-x0,cy=H*.5,s=L*.06;const p1=x0+L*.15+el*L*.12,p2=x1-L*.15-el*L*.12;const A=H*.18;
   const g=(x,p)=>Math.exp(-(((x-p)/s)**2));const draw1=(fn,cc,w,dash)=>{c.strokeStyle=cc;c.lineWidth=w*d;c.setLineDash(dash?[5*d,4*d]:[]);c.beginPath();for(let x=x0;x<=x1;x+=2*d){const y=cy-fn(x);x===x0?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();c.setLineDash([])};
   draw1(x=>v.a1*A*g(x,p1),'rgba(111,214,255,.6)',1.2,1);draw1(x=>v.a2*A*g(x,p2),'rgba(255,127,168,.6)',1.2,1);draw1(x=>v.a1*A*g(x,p1)+v.a2*A*g(x,p2),'#F0C35A',3);
   if(el>7)st.m.t0=0;DH.txt(c,'الخط الذهبي = المجموع الجبري للإزاحتين',W/2,H*.92,d,{s:11,c:'#9FB3E0'})},
  read:v=>{const s=v.a1+v.a2;return `عند التقاء النبضتين: الإزاحة = ${f2(v.a1)} + (${f2(v.a2)}) = <b>${f2(s)}</b><br>${v.a1*v.a2>0?'تداخل بنّاء: الإزاحة أكبر من كل منهما.':v.a1*v.a2<0?(Math.abs(s)<1e-9?'تداخل هدّام تام: تختفي الإزاحة لحظيًا.':'تداخل هدّام غير تام.'):''}`}},
 stand:{ctl:[{id:'f',l:'تردد المهتز f',min:1,max:30,step:0.5,v:5,u:'Hz',dec:1}],anim:true,recL:'سجّل تردد الرنين',
  draw(c,v,W,H,d,t){const L=1.2,vv=12,x0=W*.08,x1=W*.92,cy=H*.48,f0=vv/(2*L);const n=Math.max(1,Math.round(v.f/f0)),off=Math.abs(v.f-n*f0);const amp=H*.3/(1+(off/0.35)**2);
   DH.rect(c,x0-10*d,cy-30*d,10*d,60*d,'#4B5A85');DH.rect(c,x1,cy-30*d,10*d,60*d,'#4B5A85');c.strokeStyle='#C9D5F2';c.lineWidth=2.5*d;c.beginPath();for(let i=0;i<=200;i++){const x=i/200,y=cy-amp*Math.sin(n*Math.PI*x)*Math.cos(2*Math.PI*v.f*t*.25);i?c.lineTo(x0+(x1-x0)*x,y):c.moveTo(x0,y)}c.stroke();
   c.strokeStyle='rgba(201,213,242,.25)';c.lineWidth=d;[1,-1].forEach(sg=>{c.beginPath();for(let i=0;i<=200;i++){const x=i/200;i?c.lineTo(x0+(x1-x0)*x,cy-sg*amp*Math.sin(n*Math.PI*x)):c.moveTo(x0,cy)}c.stroke()});
   if(amp>H*.15)for(let k=0;k<=n;k++)DH.circ(c,x0+(x1-x0)*k/n,cy,5*d,'#FF7FA8');DH.txt(c,'طول الوتر 1.2 m، وسرعة الموجة فيه 12 m/s',W/2,H*.92,d,{s:11,c:'#9FB3E0'})},
  read:v=>{const f0=5,n=Math.round(v.f/f0),on=Math.abs(v.f-n*f0)<0.3&&n>=1;return on?`رنين: موجة موقوفة فيها <b>${n+1} عقد</b> و<b>${n} بطون</b>، والطول الموجي λ = 2L/${n} = ${f2(2.4/n)} m`:'لا تتكوّن موجة موقوفة واضحة عند هذا التردد. غيّر التردد ببطء.'},
  rec:v=>{const n=Math.round(v.f/5);return Math.abs(v.f-n*5)<0.3&&n>=1?{n,f:v.f}:null},cols:[['عدد البطون n',r=>r.n],['f (Hz)',r=>r.f],['λ (m)',r=>f2(2.4/r.n)]],
  xy:r=>[r.n,r.f],xl:'عدد البطون n',yl:'f (Hz)',fit:'o',fitTxt:m=>`الميل ≈ ${f2(m,1)} Hz = v/2L، فسرعة الموجة v ≈ <b>${f2(m*2.4,1)} m/s</b>`},
 refl:{ctl:[{id:'b',l:'النبضة تنتقل من حبل خفيف إلى:',opt:[['h','حبل أثقل'],['l','حبل أخف'],['w','جدار ثابت']],v:'h'}],btn:'أطلق النبضة',anim:true,
  act(st){st.m.t0=performance.now()},
  draw(c,v,W,H,d,t,col,st){const el=st.m.t0?(performance.now()-st.m.t0)/1000:0,x0=W*.05,xb=W*.55,x1=W*.95,cy=H*.5,A=H*.2,s=W*.04,sp=W*.14;
   const R=v.b==='h'?-0.5:v.b==='l'?0.5:-1,Tt=v.b==='h'?0.5:v.b==='l'?1.5:0,sp2=v.b==='h'?sp*.6:sp*1.5;const pi=x0+W*.05+el*sp,arrive=(xb-x0-W*.05)/sp;
   const g=(x,p)=>Math.exp(-(((x-p)/s)**2));c.lineWidth=2*d;
   [[x0,xb,v.b==='l'?2:2],[xb,x1,v.b==='h'?5:v.b==='l'?1.2:0]].forEach(([a,bb,w],k)=>{if(!w)return;c.strokeStyle=k?'#6FD6FF':'#C9D5F2';c.lineWidth=w*d;c.beginPath();for(let x=a;x<=bb;x+=2*d){let y=cy;if(k===0){y-=A*g(x,pi);if(el>arrive)y-=R*A*g(x,2*xb-pi)}else if(el>arrive)y-=Tt*A*g(x,xb+(el-arrive)*sp2);x===a?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()});
   if(v.b==='w')DH.rect(c,xb,cy-60*d,12*d,120*d,'#4B5A85');else DH.line(c,xb,cy-50*d,xb,cy+50*d,d,'#9FB3E0',1,[4,4]);if(el>9)st.m.t0=0;DH.txt(c,'الحد الفاصل',xb,cy-56*d,d,{s:11,c:'#9FB3E0'})},
  read:v=>v.b==='h'?'عند الانتقال إلى وسط أكثف (أثقل) تنعكس النبضة مقلوبة، وتنفذ نبضة أصغر.':v.b==='l'?'عند الانتقال إلى وسط أخف تنعكس النبضة غير مقلوبة، وتنفذ نبضة أكبر سعة.':'عند جدار ثابت تنعكس النبضة كلها تقريبًا مقلوبة، بالسعة نفسها تقريبًا.'}
};
// ---- 3-1 خصائص الصوت
LABS.sound={
 spd:{ctl:[{id:'f',l:'تردد مصدر الصوت f',min:200,max:1000,step:50,v:400,u:'Hz'},{id:'T',l:'درجة حرارة الهواء',min:0,max:40,step:5,v:20,u:'°C'}],anim:true,
  draw(c,v,W,H,d,t){const vs=331+0.6*v.T,lam=vs/v.f,x0=W*.12,x1=W*.95,sc=(x1-x0)/2.0,cy=H*.45;DH.rect(c,x0-28*d,cy-26*d,20*d,52*d,'#4B5A85');c.fillStyle='#6B7FB0';c.beginPath();c.moveTo(x0-8*d,cy-14*d);c.lineTo(x0,cy-30*d);c.lineTo(x0,cy+30*d);c.lineTo(x0-8*d,cy+14*d);c.fill();
   for(let x=0;x<=2;x+=0.004){const p=Math.cos(2*Math.PI*(x/lam-v.f*t*.004));c.fillStyle=`rgba(240,195,90,${0.1+0.45*(p+1)/2})`;c.fillRect(x0+x*sc,cy-H*.2,sc*0.0045,H*.4)}
   for(let m=0;m<=20;m++){DH.line(c,x0+m*.1*sc,H*.8,x0+m*.1*sc,H*.8+(m%5?4:8)*d,d,'#9FB3E0',1);if(m%5===0)DH.txt(c,f2(m*.1,1)+' m',x0+m*.1*sc,H*.9,d,{s:10})}
   DH.txt(c,'المناطق الفاتحة تضاغطات، والداكنة تخلخلات',W/2,H*.12,d,{s:11,c:'#9FB3E0'})},
  read:v=>{const vs=331+0.6*v.T;return `سرعة الصوت في الهواء عند ${v.T} °C ≈ ${f2(vs,0)} m/s (تقريب خطي بين قيمتي الكتاب: 331 m/s عند 0 °C و343 m/s عند 20 °C)<br>الطول الموجي λ = v/f = <b>${f2(vs/v.f,3)} m</b>`},
  rec:v=>({f:v.f,T:v.T,l:(331+0.6*v.T)/v.f}),cols:[['T (°C)',r=>r.T],['f (Hz)',r=>r.f],['λ (m)',r=>f2(r.l,3)],['1/f (ms)',r=>f2(1000/r.f,2)]],
  xy:r=>[1/r.f,r.l,r.T+' °C'],xl:'1/f (s)',yl:'λ (m)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = سرعة الصوت ≈ <b>${f2(m,0)} m/s</b>`},
 dop:{ctl:[{id:'vs',l:'سرعة المصدر v_s (الموجب: نحو المراقب)',min:-60,max:60,step:5,v:30,u:'m/s'},{id:'vd',l:'سرعة المراقب v_d (الموجب: مبتعدًا عن المصدر)',min:-60,max:60,step:5,v:0,u:'m/s'}],anim:true,
  draw(c,v,W,H,d,t,col,st){const sc=W/900,cy=H*.48,per=0.25,now=t;st.m.e=st.m.e||[];const srcX=W*.3,obsX=W*.82;
   const vsnd=343*sc*.5;const T=now%(per*12);const fr=[];for(let k=0;k<12;k++){const te=k*per,age=T-te;if(age<0)continue;fr.push([srcX-v.vs*4*sc*.5*age,age*vsnd])}
   fr.forEach(([x,r])=>DH.circ(c,x,cy,r,null,'rgba(240,195,90,.55)',d));DH.circ(c,srcX,cy,9*d,'#FF7FA8');DH.txt(c,'المصدر',srcX,cy+26*d,d,{s:11,c:'#FF7FA8'});
   DH.rect(c,obsX-6*d,cy-14*d,12*d,28*d,'#6FD6FF');DH.txt(c,'المراقب',obsX,cy+30*d,d,{s:11,c:'#6FD6FF'});if(v.vs)DH.arrow(c,srcX,cy-24*d,srcX+Math.sign(v.vs)*30*d,cy-24*d,d,'#FF7FA8',2);if(v.vd)DH.arrow(c,obsX,cy-24*d,obsX+Math.sign(v.vd)*30*d,cy-24*d,d,'#6FD6FF',2);
   DH.txt(c,'(إزاحة المقدمات مكبّرة في الرسم للتوضيح)',W/2,H*.08,d,{s:10,c:'#9FB3E0'});DH.arrow(c,W*.1,H*.9,W*.25,H*.9,d,'#9FB3E0',1);DH.txt(c,'الاتجاه الموجب: من المصدر إلى المراقب',W*.27,H*.9+4*d,d,{a:'left',s:10})},
  read:v=>{const fd=500*(343-v.vd)/(343-v.vs);return `f_s = 500 Hz، و v = 343 m/s<br>f_d = f_s (v − v_d)/(v − v_s) = <b>${f2(fd,0)} Hz</b> ${fd>500.5?'(أعلى حدة)':fd<499.5?'(أقل حدة)':''}`},
  rec:v=>({vs:v.vs,vd:v.vd,fd:500*(343-v.vd)/(343-v.vs)}),cols:[['v_s (m/s)',r=>r.vs],['v_d (m/s)',r=>r.vd],['f_d (Hz)',r=>f2(r.fd,0)]],graph(c,W,H,d,st){const l=46*d,r=W-12*d,t=12*d,b=H-34*d,X=x=>l+(r-l)*(x+60)/120,Y=f=>b-(b-t)*(f-400)/220;c.strokeStyle='#2B3E70';c.lineWidth=d;
   for(let f=400;f<=620;f+=55){c.beginPath();c.moveTo(l,Y(f));c.lineTo(r,Y(f));c.stroke();DH.txt(c,f+'',l-5*d,Y(f)+4*d,d,{a:'right',s:10})}for(let x=-60;x<=60;x+=30)DH.txt(c,x+'',X(x),b+14*d,d,{s:10});DH.txt(c,'v_s (m/s)',(l+r)/2,H-4*d,d,{s:11});
   c.strokeStyle='rgba(240,195,90,.5)';c.beginPath();for(let x=-60;x<=60;x+=2){const y=Y(500*343/(343-x));x===-60?c.moveTo(X(x),y):c.lineTo(X(x),y)}c.stroke();
   st.rows.forEach(q=>DH.circ(c,X(q.vs),Y(q.fd),4.5*d,q.vd?'#6FD6FF':'#F0C35A'));return st.rows.length?'المنحنى: التردد المسموع لمراقب ساكن. النقاط: قراءاتك (الزرقاء والمراقب متحرك).':''}},
 db:{ctl:[{id:'L',l:'مستوى الصوت',min:0,max:140,step:10,v:60,u:'dB'}],
  draw(c,v,W,H,d){const ex=[[0,'أضعف صوت مسموع'],[10,'تنفس هادئ'],[30,'همس'],[50,'غرفة هادئة'],[70,'محادثة'],[80,'شارع مزدحم'],[100,'جزازة عشب'],[110,'حفل صاخب'],[140,'إقلاع طائرة نفاثة']];const x0=W*.15,y0=H*.08,y1=H*.92;
   DH.rect(c,x0,y0,18*d,y1-y0,'#22325e');const g=c.createLinearGradient(0,y1,0,y0);g.addColorStop(0,'#7BE495');g.addColorStop(.6,'#F0C35A');g.addColorStop(1,'#FF6B6B');c.fillStyle=g;const yy=y1-(y1-y0)*v.L/140;c.fillRect(x0,yy,18*d,y1-yy);
   ex.forEach(([L,n])=>{const y=y1-(y1-y0)*L/140;DH.line(c,x0+20*d,y,x0+32*d,y,d,'#9FB3E0',1);DH.txt(c,L+' dB  '+n,x0+38*d,y+4*d,d,{a:'left',s:11,c:Math.abs(L-v.L)<6?'#F0C35A':'#9FB3E0'})})},
  read:v=>`سعة تغير الضغط أكبر من سعة أضعف صوت مسموع بـ <b>${v.L/20>=3?'10^'+f2(v.L/20,1):f2(Math.pow(10,v.L/20),0)}</b> مرة.<br>كل زيادة 20 dB تعني سعة ضغط أكبر 10 مرات، وكل زيادة 10 dB يدركها أغلب الناس كأن علو الصوت تضاعف.${v.L>=80?'<br><b>التعرض الطويل لهذا المستوى يضر بالسمع.</b>':''}`}
};
// ---- 3-2 الرنين في الأعمدة الهوائية والأوتار
LABS.reson={
 closed:{ctl:[{id:'f',l:'تردد الشوكة الرنانة',opt:[[256,'256 Hz'],[392,'392 Hz'],[512,'512 Hz']],v:392},{id:'L',l:'طول عمود الهواء فوق الماء L',min:5,max:95,step:0.5,v:15,u:'cm',dec:1}],anim:true,recL:'سجّل طول الرنين',minPts:2,
  draw(c,v,W,H,d,t){const lam=34300/v.f,x=W*.32,w=W*.12,top=H*.08,bot=H*.92,sc=(bot-top)/100,wl=top+v.L*sc;DH.rect(c,x,wl,w,bot-wl,'rgba(111,214,255,.5)');c.strokeStyle='#C9D5F2';c.lineWidth=2*d;c.beginPath();c.moveTo(x,top);c.lineTo(x,bot);c.lineTo(x+w,bot);c.lineTo(x+w,top);c.stroke();
   for(let k=0;k<=100;k+=10){DH.line(c,x-6*d,top+k*sc,x,top+k*sc,d,'#9FB3E0',1);DH.txt(c,k+'',x-9*d,top+k*sc+4*d,d,{a:'right',s:10})}
   const loud=resLoud(v.L,lam);c.strokeStyle='rgba(240,195,90,.7)';c.lineWidth=1.5*d;c.beginPath();for(let y=top;y<=wl;y+=2*d){const s=(wl-y)/sc,a=Math.abs(Math.sin(2*Math.PI*s/lam))*w*.4*loud;y===top?c.moveTo(x+w/2+a,y):c.lineTo(x+w/2+a,y)}c.stroke();
   DH.ico(c,'spk',W*.7,H*.35,d,18+40*loud);DH.bar(c,W*.82,H*.15,16*d,H*.55,loud,'#F0C35A',d,'علو الصوت');DH.rect(c,x+w*.3,top-26*d,w*.4,14*d,'#9FB3E0');DH.txt(c,v.f+' Hz',x+w/2,top-30*d,d,{s:10})},
  read:v=>{const lam=34300/v.f,lo=resLoud(v.L,lam);return lo>0.8?'<b>رنين!</b> الصوت أعلى ما يكون. سجّل هذا الطول.':lo>0.3?'الصوت يقوى… حرّك مستوى الماء ببطء.':'الصوت ضعيف.'},
  rec:v=>{const lam=34.3e3/v.f;if(resLoud(v.L,lam)<0.8)return null;return{f:v.f,L:v.L,n:Math.round((4*v.L/lam+1)/2)}},cols:[['f (Hz)',r=>r.f],['رقم الرنين n',r=>r.n],['L (cm)',r=>f2(r.L,1)]],
  xy:r=>[r.n,r.L,r.f+' Hz'],xl:'رقم الرنين n',yl:'L (cm)',fit:'l',fitTxt:(m,b,g)=>`${g}: المسافة بين رنينين متتاليين = λ/2 ≈ ${f2(m,1)} cm، فسرعة الصوت v = λf ≈ <b>${f2(2*m/100*parseFloat(g),0)} m/s</b>`},
 pipes:{ctl:[{id:'k',l:'نوع الأنبوب',opt:[['c','مغلق'],['o','مفتوح']],v:'c'},{id:'L',l:'طول الأنبوب L',min:0.2,max:1,step:0.05,v:0.5,u:'m',dec:2},{id:'n',l:'الرنين',opt:[[1,'الأساسي'],[2,'الثاني'],[3,'الثالث']],v:1}],anim:true,
  draw(c,v,W,H,d,t){const x0=W*.12,x1=W*.88,cy=H*.45,h=H*.22;c.strokeStyle='#C9D5F2';c.lineWidth=2.5*d;DH.line(c,x0,cy-h/2,x1,cy-h/2,d,'#C9D5F2',2.5);DH.line(c,x0,cy+h/2,x1,cy+h/2,d,'#C9D5F2',2.5);if(v.k==='c')DH.line(c,x1,cy-h/2,x1,cy+h/2,d,'#C9D5F2',5);
   const q=v.k==='c'?(2*v.n-1)/4:v.n/2;c.strokeStyle='#F0C35A';c.lineWidth=2*d;[1,-1].forEach(sg=>{c.beginPath();for(let i=0;i<=200;i++){const x=i/200,a=Math.cos(2*Math.PI*q*x)*Math.cos(t*4)*h*.42*sg;i?c.lineTo(x0+(x1-x0)*x,cy+a):c.moveTo(x0,cy+a)}c.stroke()});
   DH.txt(c,'المنحنى يمثل سعة اهتزاز جزيئات الهواء: بطن عند الطرف المفتوح'+(v.k==='c'?'، وعقدة عند الطرف المغلق':''),W/2,H*.85,d,{s:11,c:'#9FB3E0'})},
  read:v=>{const vs=343,lam=v.k==='c'?4*v.L/(2*v.n-1):2*v.L/v.n;return `λ = ${v.k==='c'?(v.n===1?'4L':'4L/'+(2*v.n-1)):(v.n===1?'2L':'2L/'+v.n)} = ${f2(lam)} m<br>تردد الرنين f = v/λ = <b>${f2(vs/lam,0)} Hz</b> (v = 343 m/s)`}},
 str:{ctl:[{id:'L',l:'طول الوتر L',min:0.3,max:1,step:0.05,v:0.65,u:'m',dec:2},{id:'n',l:'نمط الاهتزاز',opt:[[1,'1'],[2,'2'],[3,'3'],[4,'4']],v:1}],anim:true,
  draw(c,v,W,H,d,t){const x0=W*.1,x1=x0+(W*.8)*v.L,cy=H*.45;DH.rect(c,x0-6*d,cy-20*d,6*d,40*d,'#4B5A85');DH.rect(c,x1,cy-20*d,6*d,40*d,'#4B5A85');c.strokeStyle='#C9D5F2';c.lineWidth=2*d;c.beginPath();for(let i=0;i<=200;i++){const x=i/200,y=cy-H*.18*Math.sin(v.n*Math.PI*x)*Math.cos(t*5);i?c.lineTo(x0+(x1-x0)*x,y):c.moveTo(x0,y)}c.stroke();
   DH.txt(c,'سرعة الموجة في الوتر 260 m/s',W/2,H*.85,d,{s:11,c:'#9FB3E0'})},
  read:v=>`λ = 2L/${v.n} = ${f2(2*v.L/v.n)} m، و f = v/λ = <b>${f2(260*v.n/(2*v.L),0)} Hz</b>`,
  rec:v=>({L:v.L,n:v.n,f:260*v.n/(2*v.L)}),cols:[['L (m)',r=>r.L],['n',r=>r.n],['f (Hz)',r=>f2(r.f,0)]],xy:r=>[r.n,r.f,'L = '+r.L+' m'],xl:'نمط الاهتزاز n',yl:'f (Hz)',fit:'o',fitTxt:(m,b,g)=>`${g}: الترددات مضاعفات للتردد الأساسي ≈ <b>${f2(m,0)} Hz</b>`}
};
function resLoud(L,lam){let best=0;for(let n=1;n<6;n++){const Ln=(2*n-1)*lam/4;best=Math.max(best,1/(1+((L-Ln)/0.7)**2))}return best}
// ===== ray optics helper =====
function rayDiag(c,W,H,d,o){// o:{kind:'lens'|'mirror', f(cm), dO(cm), hO(cm), span(cm)}
 const cx=o.kind==='mirror'?W*.78:W*.5,ay=H*.55,s=(o.kind==='mirror'?W*.72:W*.46)/o.span,hs=H*.3/Math.max(o.hO*2.2,1),f=o.f,dO=o.dO;
 DH.line(c,0,ay,W,ay,d,'#4B5A85',1);
 const di=Math.abs(dO-f)<1e-6?Infinity:1/(1/f-1/dO),m=-di/dO,hI=m*o.hO;
 // element
 if(o.kind==='lens'){c.strokeStyle='#6FD6FF';c.lineWidth=2*d;c.beginPath();const hh=H*.4;if(f>0){c.ellipse(cx,ay,8*d,hh,0,0,7)}else{c.moveTo(cx-8*d,ay-hh);c.quadraticCurveTo(cx,ay,cx-8*d,ay+hh);c.lineTo(cx+8*d,ay+hh);c.quadraticCurveTo(cx,ay,cx+8*d,ay-hh);c.closePath()}c.stroke();c.fillStyle='rgba(111,214,255,.12)';c.fill()}
 else{c.strokeStyle='#C9D5F2';c.lineWidth=3*d;c.beginPath();const R=Math.abs(2*f)*s,hh=H*.4,a=Math.asin(Math.min(.95,hh/R));if(f>0)c.arc(cx-R,ay,R,-a,a);else c.arc(cx+R,ay,R,Math.PI-a,Math.PI+a);c.stroke()}
 [[f,'F'],[2*f,o.kind==='mirror'?'C':'2F']].forEach(([x,lab])=>{const px=o.kind==='mirror'?cx-x*s:cx-x*s;DH.circ(c,px,ay,3.5*d,'#F0C35A');DH.txt(c,lab,px,ay+16*d,d,{s:11,c:'#F0C35A'});if(o.kind==='lens'){const qx=cx+x*s;DH.circ(c,qx,ay,3.5*d,'#F0C35A');DH.txt(c,lab,qx,ay+16*d,d,{s:11,c:'#F0C35A'})}});
 const xo=cx-dO*s,yo=ay-o.hO*hs;DH.arrow(c,xo,ay,xo,yo,d,'#FF7FA8',3);
 if(!isFinite(di)){DH.txt(c,'الجسم في البؤرة: لا تتكوّن صورة (الأشعة المنعكسة أو النافذة متوازية)',W/2,H*.08,d,{s:12,c:'#F0C35A'});return{di,m}}
 const xi=o.kind==='mirror'?cx-di*s:cx+di*s,yi=ay-hI*hs,real=di>0;
 const outDir=o.kind==='mirror'?-1:1;
 [yo,ay,ay-(yo-ay)*0.0+(yo-ay)*-0.0].slice(0,2).concat([ (()=>{const fx=cx-f*s;const t=(cx-xo)/((fx-xo)||1);return f>0&&dO>f?yo+(ay-yo)*((cx-xo)/(fx-xo)):null})()]).forEach((yh,k)=>{if(yh==null||!isFinite(yh))return;const cc=['#F0C35A','#7BE495','#D4A5FF'][k];
  DH.line(c,xo,yo,cx,yh,d,cc,1.6);let dx,dy;if(real){dx=xi-cx;dy=yi-yh}else{dx=cx-xi;dy=yh-yi}if(o.kind==='lens'&&!real){dx=Math.abs(dx)}if(o.kind==='mirror'&&!real){dx=-Math.abs(dx)}
  if(real&&Math.sign(dx)!==outDir)dx=-dx;const L=W*2/Math.hypot(dx,dy);DH.line(c,cx,yh,cx+dx*L,yh+dy*L,d,cc,1.6);if(!real)DH.line(c,cx,yh,xi,yi,d,cc,1,[4,4])});
 if(Math.abs(xi)<W*3&&Math.abs(yi)<H*3){c.globalAlpha=real?1:.6;DH.arrow(c,xi,ay,xi,yi,d,'#6FD6FF',3);c.globalAlpha=1;DH.txt(c,real?'صورة حقيقية':'صورة خيالية',xi,(yi<ay?yi-8*d:yi+16*d),d,{s:11,c:'#6FD6FF'})}
 return{di,m}}
function imgTxt(r,kindNote){if(!isFinite(r.di))return 'الجسم في البؤرة: لا تتكوّن صورة.';return `d_i = ${f2(r.di,1)} cm، والتكبير m = −d_i/d_o = ${f2(r.m,2)}<br>الصورة <b>${r.di>0?'حقيقية':'خيالية'}</b>، <b>${r.m<0?'مقلوبة':'معتدلة'}</b>، و<b>${Math.abs(r.m)>1.001?'مكبّرة':Math.abs(r.m)<0.999?'مصغّرة':'بالحجم نفسه'}</b>`}
// ---- 4-1 أساسيات الضوء
LABS.illum={
 lux:{ctl:[{id:'P',l:'التدفق الضوئي للمصباح P',opt:[[875,'875 lm'],[1750,'1750 lm'],[3500,'3500 lm']],v:1750},{id:'r',l:'بعد السطح عن المصباح r',min:0.5,max:3,step:0.25,v:1,u:'m',dec:2}],
  draw(c,v,W,H,d){const E=v.P/(4*Math.PI*v.r*v.r),lx=W*.12,ly=H*.45,sx=lx+(W*.8)*v.r/3;const g=c.createRadialGradient(lx,ly,2,lx,ly,W*.9);g.addColorStop(0,`rgba(255,240,180,${.25*v.P/1750})`);g.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
   DH.circ(c,lx,ly,12*d,'#FFF3B0');const b=Math.min(1,E/300);DH.rect(c,sx,ly-H*.25,10*d,H*.5,`rgb(${60+195*b},${60+180*b},${80+100*b})`);DH.line(c,lx,ly+H*.32,sx,ly+H*.32,d,'#9FB3E0',1);DH.txt(c,'r = '+f2(v.r)+' m',(lx+sx)/2,ly+H*.32-6*d,d,{s:11});
   DH.txt(c,'الاستضاءة على السطح تقل كلما ابتعد عن المصدر',W/2,H*.92,d,{s:11,c:'#9FB3E0'})},
  read:v=>`E = P/(4πr²) = <b>${f2(v.P/(4*Math.PI*v.r*v.r),1)} lx</b>`,
  rec:v=>({P:v.P,r:v.r,E:v.P/(4*Math.PI*v.r*v.r)}),cols:[['P (lm)',r=>r.P],['r (m)',r=>r.r],['E (lx)',r=>f2(r.E,1)],['1/r² (m⁻²)',r=>f2(1/r.r/r.r,3)]],
  xy:r=>[1/r.r/r.r,r.E,r.P+' lm'],xl:'1/r² (m⁻²)',yl:'E (lx)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = P/4π ≈ ${f2(m,1)}، فالتدفق الضوئي P ≈ <b>${f2(m*4*Math.PI,0)} lm</b>`},
 media:{ctl:[{id:'m',l:'الوسط',opt:[['t','شفاف'],['s','شبه شفاف'],['o','غير شفاف (معتم)']],v:'t'}],
  draw(c,v,W,H,d){const x=W*.5,ay=H*.45;DH.rect(c,x-12*d,ay-H*.3,24*d,H*.6,v.m==='t'?'rgba(111,214,255,.25)':v.m==='s'?'rgba(220,220,230,.55)':'#4B5A85');
   for(let i=-3;i<=3;i++){const y=ay+i*H*.06;DH.line(c,W*.05,y,x-12*d,y,d,'#F0C35A',2);if(v.m==='t')DH.line(c,x+12*d,y,W*.95,y,d,'#F0C35A',2);if(v.m==='s')for(let k=-1;k<=1;k++)DH.line(c,x+12*d,y,W*.95,y+k*H*.07+i*H*.03,d,'rgba(240,195,90,.35)',1)}
   DH.circ(c,W*.83,ay,26*d,v.m==='t'?'#FF7FA8':v.m==='s'?'rgba(255,127,168,.35)':null,v.m==='o'?'#22325e':null,d);DH.txt(c,'جسم خلف الوسط',W*.83,ay+44*d,d,{s:10})},
  read:v=>v.m==='t'?'الوسط الشفاف ينفذ الضوء، فترى الأجسام خلفه بوضوح (الهواء، الزجاج).':v.m==='s'?'الوسط شبه الشفاف ينفذ بعض الضوء ويشتته، فلا ترى الأجسام خلفه بوضوح (زجاج المصابيح المصنفر).':'الوسط غير الشفاف لا ينفذ الضوء، بل يمتصه أو يعكسه (الطوب، الخشب).'}
};
// ---- 4-2 الطبيعة الموجية للضوء
LABS.wavelight={
 mix:{ctl:[{id:'R',l:'الأحمر',opt:[[1,'مضاء'],[0,'مطفأ']],v:1},{id:'G',l:'الأخضر',opt:[[1,'مضاء'],[0,'مطفأ']],v:1},{id:'B',l:'الأزرق',opt:[[1,'مضاء'],[0,'مطفأ']],v:0}],
  draw(c,v,W,H,d){c.fillStyle='#000';c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';const r=Math.min(W,H)*.25,cx=W/2,cy=H*.5;[['R','#FF0000',-r*.55,-r*.3],['G','#00FF00',r*.55,-r*.3],['B','#0000FF',0,r*.5]].forEach(([k,cc,dx,dy])=>{if(v[k])DH.circ(c,cx+dx,cy+dy,r,cc)});c.globalCompositeOperation='source-over'},
  read:v=>{const k=''+v.R+v.G+v.B,n={'111':'أبيض','110':'أصفر','011':'سماوي (أزرق مخضر)','101':'أرجواني (أحمر مزرق)','100':'أحمر','010':'أخضر','001':'أزرق','000':'لا ضوء: أسود'}[k];return `اللون الناتج في المنطقة المشتركة: <b>${n}</b><br>الألوان الأساسية للضوء: الأحمر والأخضر والأزرق، وجمعها معًا يعطي الضوء الأبيض.`}},
 pol:{ctl:[{id:'th',l:'الزاوية بين محوري مرشحي الاستقطاب θ',min:0,max:90,step:10,v:30,u:'°'}],
  draw(c,v,W,H,d){const ay=H*.5,x1=W*.35,x2=W*.65,I1=1,I2=Math.cos(v.th*Math.PI/180)**2;DH.line(c,W*.03,ay,x1,ay,d,'rgba(240,195,90,1)',6);DH.line(c,x1,ay,x2,ay,d,'rgba(240,195,90,.8)',4);DH.line(c,x2,ay,W*.97,ay,d,`rgba(240,195,90,${0.05+0.95*I2})`,4);
   [[x1,0],[x2,v.th]].forEach(([x,a])=>{DH.circ(c,x,ay,H*.22,'rgba(111,214,255,.12)','#6FD6FF',d);const r=H*.2,t=a*Math.PI/180;DH.line(c,x-Math.sin(t)*r,ay-Math.cos(t)*r,x+Math.sin(t)*r,ay+Math.cos(t)*r,d,'#6FD6FF',2.5)});
   DH.txt(c,'المرشح الأول',x1,ay+H*.3,d,{s:11});DH.txt(c,'المرشح الثاني',x2,ay+H*.3,d,{s:11});DH.txt(c,'ضوء غير مستقطب',W*.15,ay-14*d,d,{s:10})},
  read:v=>`قانون مالوس: I₂ = I₁ cos²θ = I₁ × ${f2(Math.cos(v.th*Math.PI/180)**2,3)}<br>إذا كانت I₁ = 100 وحدة، فإن <b>I₂ = ${f2(100*Math.cos(v.th*Math.PI/180)**2,1)}</b>`,
  rec:v=>({th:v.th,I2:100*Math.cos(v.th*Math.PI/180)**2}),cols:[['θ (°)',r=>r.th],['cos²θ',r=>f2(Math.cos(r.th*Math.PI/180)**2,3)],['I₂',r=>f2(r.I2,1)]],xy:r=>[Math.cos(r.th*Math.PI/180)**2,r.I2],xl:'cos²θ',yl:'I₂',fit:'o',fitTxt:m=>`الميل = I₁ ≈ <b>${f2(m,1)}</b>`},
 dop:{ctl:[{id:'v',l:'سرعة المجرة بالنسبة إلينا (الموجب: مبتعدة)',min:-6000,max:30000,step:2000,v:10000,u:'km/s'}],
  draw(c,v,W,H,d){const x0=W*.06,x1=W*.94,y=H*.3,h=H*.16,lam=(l)=>x0+(x1-x0)*(l-400)/300;for(let l=400;l<=700;l+=2){c.fillStyle=`hsl(${270-(l-400)*.9},90%,55%)`;c.fillRect(lam(l),y,(x1-x0)/150+1,h);c.fillRect(lam(l),y+H*.32,(x1-x0)/150+1,h)}
   const L0=656.3,Lo=L0*(1+v.v/3e5);[[y,L0,'طيف الهيدروجين في المختبر'],[y+H*.32,Lo,'طيف المجرة']].forEach(([yy,l,t])=>{DH.rect(c,lam(l)-1.5*d,yy,3*d,h,'#000');DH.txt(c,t,W/2,yy-8*d,d,{s:11})});
   for(let l=400;l<=700;l+=50)DH.txt(c,l+' nm',lam(l),H*.95,d,{s:10})},
  read:v=>{const dl=656.3*v.v/3e5;return `Δλ = (v/c)λ = <b>${f2(dl,1)} nm</b> ${v.v>0?'(انزياح نحو الأحمر: المجرة تبتعد)':v.v<0?'(انزياح نحو الأزرق: المجرة تقترب)':''}`},
  rec:v=>({v:v.v,dl:656.3*v.v/3e5}),cols:[['v (km/s)',r=>r.v],['Δλ (nm)',r=>f2(r.dl,1)]],xy:r=>[r.v,r.dl],xl:'v (km/s)',yl:'Δλ (nm)',fit:'o',fitTxt:m=>`الميل = λ/c، فسرعة الضوء c ≈ <b>${f2(656.3/m,0)} km/s</b>`}
};
// ---- 5-1 المرايا المستوية
LABS.plane={
 law:{ctl:[{id:'th',l:'زاوية السقوط θ₁',min:0,max:80,step:5,v:30,u:'°'},{id:'s',l:'السطح',opt:[['r','أملس (انعكاس منتظم)'],['d','خشن (انعكاس غير منتظم)']],v:'r'}],
  draw(c,v,W,H,d){const px=W/2,py=H*.78,L=H*.6,t=v.th*Math.PI/180;DH.rect(c,W*.1,py,W*.8,6*d,'#C9D5F2');if(v.s==='d'){c.fillStyle='#C9D5F2';for(let x=W*.1;x<W*.9;x+=8*d){c.beginPath();c.moveTo(x,py);c.lineTo(x+4*d,py-5*d);c.lineTo(x+8*d,py);c.fill()}}
   DH.line(c,px,py,px,py-L,d,'#9FB3E0',1,[5,4]);DH.txt(c,'العمود المقام',px,py-L-6*d,d,{s:10});
   const n=v.s==='d'?5:1;for(let i=0;i<n;i++){const off=(i-(n-1)/2)*24*d;const hx=px+off;DH.arrow(c,hx-Math.sin(t)*L,py-Math.cos(t)*L,hx,py,d,'#F0C35A',2);const t2=v.s==='d'?t+(Math.sin(i*7.3)*0.9):t;DH.arrow(c,hx,py,hx+Math.sin(t2)*L*.9,py-Math.cos(t2)*L*.9,d,'#7BE495',2)}
   if(v.s==='r'){c.strokeStyle='#F0C35A';c.lineWidth=d;c.beginPath();c.arc(px,py,40*d,-Math.PI/2-t,-Math.PI/2);c.stroke();c.strokeStyle='#7BE495';c.beginPath();c.arc(px,py,46*d,-Math.PI/2,-Math.PI/2+t);c.stroke();DH.txt(c,v.th+'°',px-30*d,py-50*d,d,{s:11,c:'#F0C35A'});DH.txt(c,v.th+'°',px+30*d,py-50*d,d,{s:11,c:'#7BE495'})}},
  read:v=>v.s==='r'?`زاوية السقوط θ₁ = ${v.th}° ، وزاوية الانعكاس θ₂ = <b>${v.th}°</b>`:'كل شعاع يحقق قانون الانعكاس عند نقطة سقوطه، لكن السطح الخشن يجعل الأعمدة المقامة في اتجاهات مختلفة، فتتشتت الأشعة المنعكسة.',
  rec:v=>v.s==='r'?{a:v.th,b:v.th}:null,cols:[['θ₁ (°)',r=>r.a],['θ₂ (°)',r=>r.b]],xy:r=>[r.a,r.b],xl:'زاوية السقوط θ₁ (°)',yl:'زاوية الانعكاس θ₂ (°)',fit:'o',fitTxt:m=>`الميل ≈ <b>${f2(m,2)}</b>: زاوية الانعكاس تساوي زاوية السقوط`},
 img:{ctl:[{id:'dO',l:'بعد الجسم عن المرآة d_o',min:5,max:40,step:5,v:20,u:'cm'},{id:'hO',l:'طول الجسم h_o',min:4,max:12,step:2,v:8,u:'cm'}],
  draw(c,v,W,H,d){const mx=W/2,ay=H*.75,s=(W*.42)/45;DH.rect(c,mx-3*d,H*.1,6*d,H*.75,'#C9D5F2');for(let y=H*.1;y<H*.85;y+=8*d)DH.line(c,mx+3*d,y,mx+9*d,y+6*d,d,'#4B5A85',1);
   const xo=mx-v.dO*s,xi=mx+v.dO*s,top=ay-v.hO*s;DH.line(c,W*.02,ay,W*.98,ay,d,'#4B5A85',1);DH.arrow(c,xo,ay,xo,top,d,'#FF7FA8',3);c.globalAlpha=.6;DH.arrow(c,xi,ay,xi,top,d,'#6FD6FF',3);c.globalAlpha=1;
   const ex=W*.06,ey=H*.25;DH.ico(c,'eye',ex,ey,d,18);[top,ay-v.hO*s*.3].forEach(yy=>{const hitY=yy+(ey-yy)*(v.dO*s)/((v.dO*s)+(mx-ex));DH.line(c,xo,yy,mx,hitY,d,'#F0C35A',1.5);DH.line(c,mx,hitY,ex+10*d,ey,d,'#F0C35A',1.5);DH.line(c,mx,hitY,xi,yy,d,'#F0C35A',1,[4,4])});
   DH.txt(c,'الجسم',xo,ay+16*d,d,{s:11,c:'#FF7FA8'});DH.txt(c,'الصورة (خيالية)',xi,ay+16*d,d,{s:11,c:'#6FD6FF'})},
  read:v=>`d_i = −d_o = <b>−${v.dO} cm</b>، و h_i = h_o = <b>${v.hO} cm</b><br>الصورة خيالية، معتدلة، بالحجم نفسه، وتبدو خلف المرآة على بعد يساوي بعد الجسم أمامها.`,
  rec:v=>({o:v.dO,i:v.dO}),cols:[['d_o (cm)',r=>r.o],['بعد الصورة خلف المرآة (cm)',r=>r.i]],xy:r=>[r.o,r.i],xl:'d_o (cm)',yl:'|d_i| (cm)',fit:'o',fitTxt:m=>`الميل ≈ <b>${f2(m,2)}</b>: بعد الصورة يساوي بعد الجسم`}
};
// ---- 5-2 المرايا الكروية
LABS.curved={
 cc:{ctl:[{id:'f',l:'البعد البؤري للمرآة المقعرة f',opt:[[10,'10 cm'],[15,'15 cm']],v:10},{id:'dO',l:'بعد الجسم d_o',min:4,max:50,step:1,v:30,u:'cm'}],
  draw(c,v,W,H,d){this._r=rayDiag(c,W,H,d,{kind:'mirror',f:v.f,dO:v.dO,hO:3,span:60})},read(v){return imgTxt(this._r||{di:1/(1/v.f-1/v.dO),m:0})},
  rec:v=>{const di=1/(1/v.f-1/v.dO);return isFinite(di)&&Math.abs(di)<500?{f:v.f,o:v.dO,i:di}:null},cols:[['f (cm)',r=>r.f],['d_o (cm)',r=>r.o],['d_i (cm)',r=>f2(r.i,1)],['1/d_o',r=>f2(1/r.o,3)],['1/d_i',r=>f2(1/r.i,3)]],
  xy:r=>[1/r.o,1/r.i,'f = '+r.f+' cm'],xl:'1/d_o (cm⁻¹)',yl:'1/d_i (cm⁻¹)',fit:'l',fitTxt:(m,b,g)=>`${g}: الميل ≈ ${f2(m,2)}، والمقطع = 1/f ≈ ${f2(b,3)}، فالبعد البؤري f ≈ <b>${f2(1/b,1)} cm</b>`},
 cv:{ctl:[{id:'dO',l:'بعد الجسم d_o',min:4,max:50,step:1,v:25,u:'cm'}],
  draw(c,v,W,H,d){this._r=rayDiag(c,W,H,d,{kind:'mirror',f:-12,dO:v.dO,hO:3,span:60})},read(v){return 'f = −12 cm (المرآة المحدبة بعدها البؤري سالب)<br>'+imgTxt(this._r||{di:0,m:0})}}
};
// ---- 6-1 انكسار الضوء
const NM={1.33:'الماء',1.52:'الزجاج',2.42:'الألماس'};
LABS.refr={
 snell:{ctl:[{id:'n2',l:'الوسط الثاني',opt:[[1.33,'ماء'],[1.52,'زجاج'],[2.42,'ألماس']],v:1.52},{id:'t1',l:'زاوية السقوط θ₁ (في الهواء)',min:0,max:80,step:5,v:40,u:'°'}],
  draw(c,v,W,H,d){const px=W/2,py=H/2,L=Math.min(W,H)*.45,t1=v.t1*Math.PI/180,t2=Math.asin(Math.sin(t1)/v.n2);DH.rect(c,0,py,W,H-py,'rgba(111,214,255,'+(0.12+0.1*(v.n2-1))+')');DH.line(c,px,py-L,px,py+L,d,'#9FB3E0',1,[5,4]);
   DH.arrow(c,px-Math.sin(t1)*L,py-Math.cos(t1)*L,px,py,d,'#F0C35A',2.5);DH.arrow(c,px,py,px+Math.sin(t2)*L,py+Math.cos(t2)*L,d,'#F0C35A',2.5);DH.line(c,px,py,px+Math.sin(t1)*L*.6,py-Math.cos(t1)*L*.6,d,'rgba(240,195,90,.3)',1.5);
   DH.txt(c,'هواء n₁ = 1.00',W*.12,py-10*d,d,{a:'left',s:11});DH.txt(c,NM[v.n2]+' n₂ = '+v.n2,W*.12,py+20*d,d,{a:'left',s:11});DH.txt(c,'θ₂ = '+f2(t2*180/Math.PI,1)+'°',px+40*d,py+L*.5,d,{a:'left',s:12,c:'#F0C35A'})},
  read:v=>{const t2=Math.asin(Math.sin(v.t1*Math.PI/180)/v.n2)*180/Math.PI;return `n₁ sinθ₁ = n₂ sinθ₂ ⇒ θ₂ = <b>${f2(t2,1)}°</b><br>ينكسر الشعاع مقتربًا من العمود المقام لأن الوسط الثاني معامل انكساره أكبر. وسرعة الضوء فيه v = c/n = ${f2(3/v.n2,2)}×10⁸ m/s`},
  rec:v=>{const s1=Math.sin(v.t1*Math.PI/180);return{n:v.n2,s1,s2:s1/v.n2,t1:v.t1}},cols:[['الوسط',r=>NM[r.n]],['θ₁ (°)',r=>r.t1],['sinθ₁',r=>f2(r.s1,3)],['sinθ₂',r=>f2(r.s2,3)]],
  xy:r=>[r.s2,r.s1,NM[r.n]],xl:'sinθ₂',yl:'sinθ₁',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = معامل الانكسار n₂ ≈ <b>${f2(m,2)}</b>`},
 tir:{ctl:[{id:'n1',l:'الضوء يخرج من',opt:[[1.33,'الماء إلى الهواء'],[1.52,'الزجاج إلى الهواء']],v:1.52},{id:'t1',l:'زاوية السقوط θ₁',min:0,max:80,step:1,v:30,u:'°'}],
  draw(c,v,W,H,d){const px=W/2,py=H/2,L=Math.min(W,H)*.45,t1=v.t1*Math.PI/180,sn=v.n1*Math.sin(t1);DH.rect(c,0,py,W,H-py,'rgba(111,214,255,.25)');DH.line(c,px,py-L,px,py+L,d,'#9FB3E0',1,[5,4]);
   DH.arrow(c,px-Math.sin(t1)*L,py+Math.cos(t1)*L,px,py,d,'#F0C35A',2.5);const R=sn>=1?1:0.15+0.85*Math.pow(sn,6);DH.arrow(c,px,py,px+Math.sin(t1)*L,py+Math.cos(t1)*L,d,`rgba(240,195,90,${R})`,2.5);
   if(sn<1){const t2=Math.asin(sn);DH.arrow(c,px,py,px+Math.sin(t2)*L,py-Math.cos(t2)*L,d,`rgba(240,195,90,${1-R*.8})`,2.5)}DH.txt(c,'هواء',W*.1,py-10*d,d,{a:'left',s:11});DH.txt(c,v.n1===1.33?'ماء':'زجاج',W*.1,py+20*d,d,{a:'left',s:11})},
  read:v=>{const tc=Math.asin(1/v.n1)*180/Math.PI;return `الزاوية الحرجة θc = sin⁻¹(1/${v.n1}) = <b>${f2(tc,1)}°</b><br>${v.t1>tc?'<b>انعكاس كلي داخلي:</b> لا يخرج أي ضوء إلى الهواء.':'جزء من الضوء ينكسر خارجًا، وجزء ينعكس.'}`}},
 disp:{ctl:[{id:'a',l:'زاوية سقوط الضوء الأبيض على المنشور',min:30,max:70,step:5,v:50,u:'°'}],
  draw(c,v,W,H,d){const cx=W*.5,cy=H*.6,s=H*.32;c.fillStyle='rgba(201,213,242,.18)';c.strokeStyle='#C9D5F2';c.lineWidth=1.5*d;c.beginPath();c.moveTo(cx,cy-s);c.lineTo(cx+s*.95,cy+s*.6);c.lineTo(cx-s*.95,cy+s*.6);c.closePath();c.fill();c.stroke();
   const ex=cx-s*.48,ey=cy-s*.2;DH.line(c,W*.03,ey+(v.a-50)*2*d,ex,ey,d,'#fff',3);const cols=['#FF3B3B','#FF9A3C','#F7E14B','#3BE37F','#2B6BFF','#7B2CFF'];cols.forEach((cc,i)=>{const ox=cx+s*.45,oy=cy-s*.15+i*4*d;DH.line(c,ex,ey,ox,oy,d,cc,1);DH.line(c,ox,oy,W*.97,oy+(i*0.09+0.25+(v.a-50)*.004)*W*.4,d,cc,2)})},
  read:()=>'التفريق: معامل انكسار الزجاج يختلف قليلًا باختلاف الطول الموجي، فينحني الضوء البنفسجي أكثر من الأحمر، وينفصل الضوء الأبيض إلى ألوانه. وهكذا يتكون قوس المطر في قطرات الماء.'}
};
// ---- 6-2 العدسات
LABS.lens={
 cvx:{ctl:[{id:'f',l:'البعد البؤري للعدسة المحدبة f',opt:[[10,'10 cm'],[15,'15 cm']],v:10},{id:'dO',l:'بعد الجسم d_o',min:4,max:45,step:1,v:25,u:'cm'}],
  draw(c,v,W,H,d){this._r=rayDiag(c,W,H,d,{kind:'lens',f:v.f,dO:v.dO,hO:3,span:50})},read(v){return imgTxt(this._r||{di:1/(1/v.f-1/v.dO),m:0})},
  rec:v=>{const di=1/(1/v.f-1/v.dO);return isFinite(di)&&di>0&&di<500?{f:v.f,o:v.dO,i:di}:null},cols:[['f (cm)',r=>r.f],['d_o (cm)',r=>r.o],['d_i (cm)',r=>f2(r.i,1)],['1/d_o',r=>f2(1/r.o,3)],['1/d_i',r=>f2(1/r.i,3)]],
  xy:r=>[1/r.o,1/r.i,'f = '+r.f+' cm'],xl:'1/d_o (cm⁻¹)',yl:'1/d_i (cm⁻¹)',fit:'l',fitTxt:(m,b,g)=>`${g}: المقطع = 1/f ≈ ${f2(b,3)}، فالبعد البؤري f ≈ <b>${f2(1/b,1)} cm</b>`},
 ccv:{ctl:[{id:'dO',l:'بعد الجسم d_o',min:4,max:45,step:1,v:20,u:'cm'}],
  draw(c,v,W,H,d){this._r=rayDiag(c,W,H,d,{kind:'lens',f:-12,dO:v.dO,hO:3,span:50})},read(v){return 'f = −12 cm (العدسة المقعرة بعدها البؤري سالب)<br>'+imgTxt(this._r||{di:0,m:0})}}
};
// ---- 6-3 تطبيقات العدسات
LABS.eye={
 eye:{ctl:[{id:'e',l:'العين',opt:[['n','سليمة'],['m','قصر النظر'],['h','طول النظر']],v:'m'},{id:'g',l:'النظارة',opt:[['0','بدون'],['c','عدسة مقعرة'],['x','عدسة محدبة']],v:'0'},{id:'o',l:'الجسم',opt:[['far','بعيد'],['near','قريب']],v:'far'}],
  draw(c,v,W,H,d){const ex=W*.62,ey=H*.5,R=H*.3;DH.circ(c,ex+R*.6,ey,R,'rgba(255,255,255,.06)','#C9D5F2',d);DH.txt(c,'الشبكية',ex+R*1.6+4*d,ey-R*.6,d,{a:'left',s:10,c:'#FF7FA8'});c.strokeStyle='#FF7FA8';c.lineWidth=3*d;c.beginPath();c.arc(ex+R*.6,ey,R,-.6,.6);c.stroke();
   c.strokeStyle='#6FD6FF';c.lineWidth=2*d;c.beginPath();c.ellipse(ex,ey,7*d,R*.45,0,0,7);c.stroke();
   const ret=ex+R*1.6;let focus={n:ret,m:ret-R*.35,h:ret+R*.35}[v.e];const near=v.o==='near';if(near)focus+=R*.25*(v.e==='h'?1.4:1)-(v.e==='n'?R*.25:0);
   const corr=v.g==='c'?R*.35:v.g==='x'?-R*.35-(near?R*.25:0)*0:0;focus+=corr;const gx=W*.42;
   if(v.g!=='0'){c.strokeStyle='#F0C35A';c.lineWidth=2*d;c.beginPath();if(v.g==='x')c.ellipse(gx,ey,6*d,R*.5,0,0,7);else{c.moveTo(gx-6*d,ey-R*.5);c.quadraticCurveTo(gx,ey,gx-6*d,ey+R*.5);c.moveTo(gx+6*d,ey-R*.5);c.quadraticCurveTo(gx,ey,gx+6*d,ey+R*.5)}c.stroke()}
   [-1,1].forEach(sg=>{const y0=ey+sg*R*.35;const sx=near?W*.1:0,sy=near?ey:y0;DH.line(c,sx,sy,ex,y0,d,'#F0C35A',1.5);const fx=Math.min(focus,ret+R*.6);DH.line(c,ex,y0,fx,ey,d,'#F0C35A',1.5);if(focus<ret){DH.line(c,focus,ey,ret,ey+sg*(ret-focus)*.35*R/(focus-ex),d,'#F0C35A',1.5)}});
   if(near)DH.arrow(c,W*.1,ey+20*d,W*.1,ey-20*d,d,'#FF7FA8',2.5);const ok=Math.abs(focus-ret)<R*.08;DH.txt(c,ok?'الصورة واضحة على الشبكية':focus<ret?'تتجمع الأشعة أمام الشبكية: صورة غير واضحة':'تتجمع الأشعة خلف الشبكية: صورة غير واضحة',W/2,H*.92,d,{s:13,b:1,c:ok?'#7BE495':'#FF9A6B'})},
  read:v=>v.e==='m'?'قصر النظر: يرى الشخص القريب بوضوح، أما الأجسام البعيدة فتتجمع أشعتها أمام الشبكية. يُصحَّح بعدسة مقعرة.':v.e==='h'?'طول النظر: يرى الشخص البعيد بوضوح، أما القريبة فتتجمع أشعتها خلف الشبكية. يُصحَّح بعدسة محدبة.':'العين السليمة تضبط شكل عدستها لتجمّع الضوء على الشبكية.'},
 tel:{ctl:[{id:'fo',l:'البعد البؤري للشيئية f_o',min:40,max:120,step:10,v:80,u:'cm'},{id:'fe',l:'البعد البؤري للعينية f_e',min:2,max:10,step:1,v:4,u:'cm'}],
  draw(c,v,W,H,d){const ay=H*.5,s=W*.75/(v.fo+v.fe),x1=W*.1,x2=x1+v.fo*s,x3=x2+v.fe*s;DH.line(c,0,ay,W,ay,d,'#4B5A85',1);[[x1,H*.32],[x3,H*.14]].forEach(([x,h])=>{c.strokeStyle='#6FD6FF';c.lineWidth=2*d;c.beginPath();c.ellipse(x,ay,6*d,h,0,0,7);c.stroke()});
   const a=0.06;[-1,0,1].forEach(k=>{const y1=ay+k*H*.2;DH.line(c,0,y1-a*x1,x1,y1,d,'#F0C35A',1.3);const yf=ay+a*v.fo*s;DH.line(c,x1,y1,x2,yf,d,'#F0C35A',1.3);const ye=yf+(yf-y1)/(x2-x1)*(x3-x2);DH.line(c,x2,yf,x3,ye,d,'#F0C35A',1.3);DH.line(c,x3,ye,W,ye-(a*v.fo/v.fe)*(W-x3),d,'#F0C35A',1.3)});
   DH.txt(c,'الشيئية',x1,ay+H*.38,d,{s:11});DH.txt(c,'العينية',x3,ay+H*.2,d,{s:11})},
  read:v=>`المسافة بين العدستين ≈ f_o + f_e = ${v.fo+v.fe} cm<br>للاستزادة (ليس في الكتاب): التكبير ≈ f_o/f_e = <b>${f2(v.fo/v.fe,0)}</b> مرة`}
};
// ===== wavelength color
function wlRGB(l){let r=0,g=0,b=0;if(l<440){r=-(l-440)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=-(l-510)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=-(l-645)/65}else r=1;return[r,g,b]}
function wlCol(l,a=1){const[r,g,b]=wlRGB(l);return `rgba(${r*255|0},${g*255|0},${b*255|0},${a})`}
function screenPattern(c,W,H,d,I,lam,y0,h,xs){// I(xm) intensity fn over screen coordinate in m; xs half-width m
 const [r,g,b]=wlRGB(lam);for(let px=0;px<W;px+=1){const xm=(px-W/2)/(W/2)*xs,i=Math.min(1,I(xm));c.fillStyle=`rgb(${r*255*i|0},${g*255*i|0},${b*255*i|0})`;c.fillRect(px,y0,1.5,h)}
 c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.2*d;c.beginPath();for(let px=0;px<W;px+=2){const xm=(px-W/2)/(W/2)*xs,y=y0-8*d-Math.min(1,I(xm))*h*.9;px?c.lineTo(px,y):c.moveTo(px,y)}c.stroke()}
// ---- 7-1 التداخل
LABS.interf={
 ys:{ctl:[{id:'lam',l:'الطول الموجي للضوء λ',min:400,max:700,step:10,v:630,u:'nm'},{id:'dd',l:'المسافة بين الشقين d',opt:[[0.1,'0.10 mm'],[0.2,'0.20 mm'],[0.25,'0.25 mm']],v:0.2},{id:'L',l:'بعد الشاشة L',min:0.5,max:2,step:0.25,v:1,u:'m',dec:2}],
  draw(c,v,W,H,d){const lam=v.lam*1e-9,dd=v.dd*1e-3,x1=lam*v.L/dd,xs=0.012;const I=x=>Math.cos(Math.PI*dd*x/(lam*v.L))**2*Math.exp(-((x/(xs*1.4))**2));
   DH.txt(c,'نمط التداخل على الشاشة',W/2,H*.08,d,{s:11});screenPattern(c,W,H,d,I,v.lam,H*.45,H*.22,xs);
   const s=W/2/xs,cx=W/2;DH.line(c,cx,H*.72,cx+x1*s,H*.72,d,'#F0C35A',2);DH.txt(c,'x = '+f2(x1*1000,2)+' mm',cx+x1*s/2,H*.8,d,{c:'#F0C35A',s:12,b:1});
   for(let m=-10;m<=10;m+=2){DH.line(c,cx+m*1e-3*s,H*.88,cx+m*1e-3*s,H*.9,d,'#9FB3E0',1);DH.txt(c,m+'',cx+m*1e-3*s,H*.96,d,{s:9})}DH.txt(c,'mm',W*.97,H*.96,d,{s:9})},
  read:v=>{const x=v.lam*1e-9*v.L/(v.dd*1e-3);return `x = λL/d = <b>${f2(x*1000,2)} mm</b> (المسافة بين الهدب المركزي والهدب المضيء الأول)<br>ومنها λ = xd/L`},
  rec:v=>({lam:v.lam,d:v.dd,L:v.L,x:v.lam*1e-9*v.L/(v.dd*1e-3)}),cols:[['λ (nm)',r=>r.lam],['d (mm)',r=>r.d],['L (m)',r=>r.L],['x (mm)',r=>f2(r.x*1000,2)]],
  xy:r=>[r.L,r.x*1000,`λ=${r.lam} d=${r.d}`],xl:'L (m)',yl:'x (mm)',fit:'o',fitTxt:(m,b,g)=>{const dd=+g.split('d=')[1];return `${g}: الميل = λ/d، فـ λ ≈ <b>${f2(m*1e-3*dd*1e-3*1e9,0)} nm</b>`}},
 film:{ctl:[{id:'t',l:'سمك غشاء الصابون t',min:0,max:800,step:20,v:300,u:'nm'}],
  draw(c,v,W,H,d){const n=1.33,col=t=>{let R=0,G=0,B=0;for(let l=400;l<=700;l+=10){const ph=2*Math.PI*2*n*t/l+Math.PI,I=(1+Math.cos(ph))/2;const[r,g,b]=wlRGB(l);R+=r*I;G+=g*I;B+=b*I}return[R/12,G/12,B/12]};
   for(let y=0;y<H*.7;y+=2){const t=y/(H*.7)*800;const[r,g,b]=col(t);c.fillStyle=`rgb(${Math.min(255,r*255)|0},${Math.min(255,g*255)|0},${Math.min(255,b*255)|0})`;c.fillRect(W*.1,H*.05+y,W*.3,2)}
   const yy=H*.05+v.t/800*H*.7;DH.arrow(c,W*.47,yy,W*.41,yy,d,'#fff',2);DH.txt(c,'غشاء صابون رأسي: أرق في الأعلى وأسمك في الأسفل',W*.25,H*.85,d,{s:10});
   const[r,g,b]=col(v.t);DH.rect(c,W*.6,H*.2,W*.3,H*.35,`rgb(${Math.min(255,r*255)|0},${Math.min(255,g*255)|0},${Math.min(255,b*255)|0})`,'#9FB3E0');DH.txt(c,'اللون المنعكس عند t = '+v.t+' nm',W*.75,H*.62,d,{s:11})},
  read:v=>v.t<40?'الغشاء رقيق جدًا: الموجتان المنعكستان متعاكستان فتهدم إحداهما الأخرى، فيبدو الغشاء معتمًا.':'تتداخل الموجة المنعكسة عن السطح الأمامي للغشاء مع المنعكسة عن سطحه الخلفي، فيقوى بعض الألوان ويضعف بعضها بحسب السمك.'}
};
// ---- 7-2 الحيود
LABS.diff={
 single:{ctl:[{id:'w',l:'عرض الشق w',min:0.04,max:0.2,step:0.02,v:0.1,u:'mm',dec:2},{id:'lam',l:'الطول الموجي λ',min:400,max:700,step:10,v:630,u:'nm'}],
  draw(c,v,W,H,d){const L=1,lam=v.lam*1e-9,w=v.w*1e-3,xs=0.025;const I=x=>{const b=Math.PI*w*x/(lam*L);return b===0?1:(Math.sin(b)/b)**2*1.4};screenPattern(c,W,H,d,I,v.lam,H*.45,H*.22,xs);const x1=lam*L/w,s=W/2/xs;
   DH.line(c,W/2-x1*s,H*.72,W/2+x1*s,H*.72,d,'#F0C35A',2);DH.txt(c,'2x₁ = '+f2(2*x1*1000,1)+' mm',W/2,H*.8,d,{c:'#F0C35A',s:12,b:1});DH.txt(c,'الشاشة على بعد L = 1.00 m',W/2,H*.08,d,{s:11})},
  read:v=>`عرض الهدب المركزي 2x₁ = 2λL/w = <b>${f2(2*v.lam*1e-9/(v.w*1e-3)*1000,1)} mm</b><br>كلما ضاق الشق اتسع نمط الحيود.`,
  rec:v=>({w:v.w,lam:v.lam,x:2*v.lam*1e-9/(v.w*1e-3)}),cols:[['λ (nm)',r=>r.lam],['w (mm)',r=>r.w],['1/w (mm⁻¹)',r=>f2(1/r.w,1)],['2x₁ (mm)',r=>f2(r.x*1000,1)]],
  xy:r=>[1/r.w,r.x*1000,'λ = '+r.lam+' nm'],xl:'1/w (mm⁻¹)',yl:'2x₁ (mm)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = 2λL، فـ λ ≈ <b>${f2(m/2*1e6,0)} nm</b>`},
 grat:{ctl:[{id:'N',l:'عدد الشقوق في كل ملّيمتر',opt:[[300,'300'],[600,'600'],[1000,'1000']],v:600},{id:'lam',l:'الطول الموجي λ',min:400,max:700,step:10,v:550,u:'nm'}],
  draw(c,v,W,H,d){const dd=1e-3/v.N,s1=v.lam*1e-9/dd,cx=W/2,cy=H*.8,R=H*.7;DH.rect(c,cx-30*d,cy-2*d,60*d,4*d,'#9FB3E0');DH.txt(c,'المحزوز',cx,cy+18*d,d,{s:10});
   c.strokeStyle='#22325e';c.lineWidth=d;c.beginPath();c.arc(cx,cy,R,Math.PI,2*Math.PI);c.stroke();
   for(let m=-3;m<=3;m++){const s=m*s1;if(Math.abs(s)>=1)continue;const th=Math.asin(s),x=cx+R*Math.sin(th),y=cy-R*Math.cos(th);DH.line(c,cx,cy,x,y,d,wlCol(v.lam,m?0.6:0.9),m?2:3);DH.circ(c,x,y,6*d,wlCol(v.lam));DH.txt(c,'m = '+m+(m?'  θ='+f2(th*180/Math.PI,1)+'°':''),x,y-12*d,d,{s:10})}},
  read:v=>{const dd=1e-3/v.N,s=v.lam*1e-9/dd;return `d = 1/${v.N} mm = ${f2(dd*1e9,0)} nm<br>${s<1?`زاوية الرتبة الأولى: sinθ = λ/d = ${f2(s,3)}، θ = <b>${f2(Math.asin(s)*180/Math.PI,1)}°</b>`:'لا تظهر رتبة أولى: λ أكبر من d.'}`},
  rec:v=>{const dd=1e-3/v.N,s=v.lam*1e-9/dd;return s<1?{N:v.N,lam:v.lam,s}:null},cols:[['شقوق/mm',r=>r.N],['λ (nm)',r=>r.lam],['sinθ',r=>f2(r.s,3)]],
  xy:r=>[r.s,r.lam,r.N+' /mm'],xl:'sinθ',yl:'λ (nm)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = d ≈ <b>${f2(m,0)} nm</b>، و λ = d sinθ`},
 ray:{ctl:[{id:'sep',l:'المسافة بين النجمين (زاوية)',min:1,max:10,step:0.5,v:4,dec:1},{id:'D',l:'قطر فتحة العدسة D',min:1,max:10,step:1,v:3,u:'cm'}],
  draw(c,v,W,H,d){const wd=12/v.D*W*.012,cx=W/2,cy=H*.45;const f=u=>{const q=u/wd*Math.PI;return Math.abs(q)<1e-6?1:(Math.sin(q)/q)**2};const I=x=>f(x+v.sep*W*.012/2)+f(x-v.sep*W*.012/2);
   for(let px=0;px<W;px+=1){const i=Math.min(1,I(px-cx)*.8);c.fillStyle=`rgba(255,250,220,${i})`;c.fillRect(px,cy-H*.15,1.5,H*.3)}
   c.strokeStyle='#F0C35A';c.lineWidth=1.5*d;c.beginPath();for(let px=0;px<W;px+=2){const y=H*.9-Math.min(1.6,I(px-cx))*H*.22;px?c.lineTo(px,y):c.moveTo(px,y)}c.stroke()},
  read:v=>{const ok=v.sep>=12/v.D;return ok?'<b>يمكن التمييز بين النجمين:</b> المسافة بين مركزي النمطين أكبر من معيار رايلي.':'<b>لا يمكن التمييز:</b> نمطا الحيود متداخلان. زد قطر الفتحة D.'}}
};
// ---- 8-1 الشحنة الكهربائية
LABS.charge={
 rub:{ctl:[{id:'p',l:'المادتان',opt:[['pw','مسطرة بلاستيك وصوف'],['gs','قضيب زجاج وحرير']],v:'pw'}],btn:'ادلك المادتين',
  act(st){st.m.n=Math.min(12,(st.m.n||0)+2)},onchange(st){st.m.n=0},
  draw(c,v,W,H,d,t,col,st){const n=st.m.n||0,neg=v.p==='pw';DH.rect(c,W*.1,H*.25,W*.35,H*.14,neg?'#6B7FB0':'rgba(201,213,242,.5)');DH.rect(c,W*.55,H*.2,W*.33,H*.24,neg?'#B07A45':'#E8D7F0');
   DH.txt(c,neg?'البلاستيك':'الزجاج',W*.27,H*.52,d,{s:12});DH.txt(c,neg?'الصوف':'الحرير',W*.71,H*.52,d,{s:12});
   for(let i=0;i<n;i++){DH.txt(c,neg?'−':'+',W*.13+i*W*.025,H*.34,d,{s:16,b:1,c:neg?'#6FD6FF':'#FF7FA8'});DH.txt(c,neg?'+':'−',W*.58+i*W*.022,H*.34,d,{s:16,b:1,c:neg?'#FF7FA8':'#6FD6FF'})}
   DH.txt(c,`الشحنة على ${neg?'البلاستيك':'الزجاج'}: ${neg?'−':'+'}${n} وحدة`,W*.27,H*.65,d,{s:12,c:'#F0C35A'});DH.txt(c,`الشحنة على ${neg?'الصوف':'الحرير'}: ${neg?'+':'−'}${n} وحدة`,W*.71,H*.65,d,{s:12,c:'#F0C35A'});DH.txt(c,'مجموع الشحنات = صفر',W/2,H*.82,d,{s:14,b:1})},
  read:v=>v.p==='pw'?'تنتقل إلكترونات من الصوف إلى البلاستيك، فيصبح البلاستيك سالب الشحنة والصوف موجبها. الشحن فصل للشحنات وليس إنتاجًا لها.':'تنتقل إلكترونات من الزجاج إلى الحرير، فيصبح الزجاج موجب الشحنة والحرير سالبها.'},
 cond:{ctl:[{id:'m',l:'مادة القضيب',opt:[['metal','فلز (موصل)'],['plast','بلاستيك (عازل)']],v:'metal'}],btn:'ضع شحنة عند الطرف الأيسر',anim:true,
  act(st){st.m.t0=performance.now()},onchange(st){st.m.t0=0},
  draw(c,v,W,H,d,t,col,st){const x0=W*.1,x1=W*.9,y=H*.45;DH.rect(c,x0,y-H*.07,x1-x0,H*.14,v.m==='metal'?'#AEB8C8':'#6B4E8A');if(!st.m.t0){DH.txt(c,'اضغط الزر لوضع شحنة سالبة',W/2,H*.8,d,{s:12});return}
   const el=(performance.now()-st.m.t0)/1000;for(let i=0;i<10;i++){const target=v.m==='metal'?x0+(x1-x0)*(i+.5)/10:x0+15*d+i*4*d;const x=x0+15*d+(target-x0-15*d)*Math.min(1,el/1.5);DH.txt(c,'−',x,y+6*d,d,{s:18,b:1,c:'#0A1430'})}},
  read:v=>v.m==='metal'?'في الموصل تتحرك الشحنات بحرية فتنتشر على سطحه كله.':'في العازل لا تتحرك الشحنات بسهولة، فتبقى في مكان وضعها.'}
};
// ---- 8-2 القوة الكهربائية
const KC=9e9;
LABS.coulomb={
 law:{ctl:[{id:'qa',l:'الشحنة q_A',min:-5,max:5,step:1,v:3,u:'μC'},{id:'qb',l:'الشحنة q_B',min:-5,max:5,step:1,v:-2,u:'μC'},{id:'r',l:'البعد بين الشحنتين r',min:0.1,max:1,step:0.05,v:0.3,u:'m',dec:2}],
  draw(c,v,W,H,d){const cy=H*.45,s=W*.75,xa=W*.12,xb=xa+v.r*s;const F=KC*v.qa*v.qb*1e-12/(v.r*v.r);[[xa,v.qa],[xb,v.qb]].forEach(([x,q])=>{DH.circ(c,x,cy,(10+Math.abs(q)*3)*d,q>0?'#FF7FA8':q<0?'#6FD6FF':'#4B5A85');DH.txt(c,(q>0?'+':'')+q+' μC',x,cy+5*d,d,{s:11,b:1,c:'#0A1430'})});
   const L=Math.min(W*.25,Math.abs(F)*W*.05)*Math.sign(F);if(v.qa&&v.qb){DH.arrow(c,xa,cy-40*d,xa-L,cy-40*d,d,'#F0C35A',2.5);DH.arrow(c,xb,cy-40*d,xb+L,cy-40*d,d,'#F0C35A',2.5)}
   DH.line(c,xa,cy+50*d,xb,cy+50*d,d,'#9FB3E0',1);DH.txt(c,'r = '+f2(v.r)+' m',(xa+xb)/2,cy+66*d,d,{s:11});DH.txt(c,F>0?'تنافر':F<0?'تجاذب':'',W/2,H*.12,d,{s:14,b:1,c:'#F0C35A'})},
  read:v=>{const F=KC*v.qa*v.qb*1e-12/(v.r*v.r);return `F = K q_A q_B / r² = <b>${f2(Math.abs(F),2)} N</b> ${F>0?'(تنافر)':F<0?'(تجاذب)':''}<br>K = 9.0×10⁹ N·m²/C²`},
  rec:v=>({qa:v.qa,qb:v.qb,r:v.r,F:Math.abs(KC*v.qa*v.qb*1e-12/(v.r*v.r))}),cols:[['q_A (μC)',r=>r.qa],['q_B (μC)',r=>r.qb],['r (m)',r=>r.r],['F (N)',r=>f2(r.F,2)]],
  xy:r=>[1/r.r/r.r,r.F,`qA·qB=${r.qa*r.qb}`],xl:'1/r² (m⁻²)',yl:'F (N)',fit:'o',fitTxt:(m,b,g)=>{const p=Math.abs(+g.split('=')[1]);return `${g} μC²: الميل = K|q_A q_B|، فـ K ≈ <b>${p?f2(m/(p*1e-12)/1e9,2):'—'}×10⁹ N·m²/C²</b>`}},
 scope:{ctl:[{id:'s',l:'شحنة القضيب',opt:[[1,'موجبة'],[-1,'سالبة']],v:-1},{id:'pos',l:'موضع القضيب',opt:[['far','بعيد'],['near','قريب'],['touch','يلامس القرص']],v:'far'},{id:'g',l:'التأريض (لمس القرص بإصبعك)',opt:[[0,'لا'],[1,'نعم']],v:0}],btn:'أفرغ الكشّاف',
  onchange(st){const v=st.v,m=st.m;m.Q=m.Q||0;if(v.pos==='touch')m.Q=v.s*2;if(v.g==1)m.Q=v.pos==='near'?-v.s*2:v.pos==='touch'?0:0},act(st){st.m.Q=0},
  draw(c,v,W,H,d,t,col,st){const Q=st.m.Q||0;const leaf=v.g==1&&v.pos!=='touch'?(v.pos==='near'?0:0):Q+(v.pos==='near'?v.s*2:0);const cx=W*.5,top=H*.25;
   DH.circ(c,cx,top,16*d,'#AEB8C8');DH.rect(c,cx-3*d,top,6*d,H*.35,'#AEB8C8');c.strokeStyle='#9FB3E0';c.lineWidth=1.5*d;c.beginPath();c.arc(cx,H*.65,H*.25,0,7);c.stroke();
   const a=Math.min(0.9,Math.abs(leaf)*0.15);[1,-1].forEach(sg=>{c.save();c.translate(cx,top+H*.35);c.rotate(sg*a);DH.rect(c,-2*d,0,4*d,H*.18,'#F0C35A');c.restore()});
   const rx=v.pos==='far'?W*.85:v.pos==='near'?cx+50*d:cx+18*d;DH.rect(c,rx,top-60*d,14*d,70*d,v.s>0?'#E8D7F0':'#6B7FB0');DH.txt(c,v.s>0?'+ + +':'− − −',rx+7*d,top-66*d,d,{s:12,b:1,c:v.s>0?'#FF7FA8':'#6FD6FF'});
   if(v.g==1)DH.ico(c,'gnd',cx-62*d,top-20*d,d,14);DH.txt(c,'تأريض',cx-40*d,top-20*d,d,{s:12});DH.txt(c,leaf?(`ورقتا الكشّاف متباعدتان (شحنتهما ${leaf>0?'موجبة':'سالبة'})`):'ورقتا الكشّاف منطبقتان',W/2,H*.95,d,{s:12,b:1})},
  read:(v,st)=>{const Q=st.m.Q||0;return `شحنة الكشّاف الكلية الآن: <b>${Q>0?'موجبة':Q<0?'سالبة':'متعادل'}</b>.<br>للشحن بالحث: قرّب القضيب، ثم أرّض الكشّاف، ثم ارفع التأريض، ثم أبعد القضيب.`}}
};
// ---- 9-1 المجالات الكهربائية
LABS.efield={
 pt:{ctl:[{id:'q',l:'الشحنة المولّدة للمجال q',min:-5,max:5,step:1,v:4,u:'μC'},{id:'r',l:'بعد شحنة الاختبار r',min:0.1,max:0.6,step:0.05,v:0.3,u:'m',dec:2}],
  draw(c,v,W,H,d){const cx=W*.3,cy=H*.5,s=W*.6/0.6;for(let k=0;k<16;k++){const a=k*Math.PI/8;if(!v.q)break;const x1=cx+Math.cos(a)*20*d,y1=cy+Math.sin(a)*20*d,x2=cx+Math.cos(a)*W*.6,y2=cy+Math.sin(a)*W*.6;v.q>0?DH.arrow(c,x1,y1,x1+(x2-x1)*.35,y1+(y2-y1)*.35,d,'rgba(255,127,168,.4)',1):DH.arrow(c,x1+(x2-x1)*.35,y1+(y2-y1)*.35,x1,y1,d,'rgba(111,214,255,.4)',1);DH.line(c,x1,y1,x2,y2,d,v.q>0?'rgba(255,127,168,.25)':'rgba(111,214,255,.25)',1)}
   DH.circ(c,cx,cy,16*d,v.q>0?'#FF7FA8':v.q<0?'#6FD6FF':'#4B5A85');DH.txt(c,(v.q>0?'+':'')+v.q,cx,cy+5*d,d,{s:11,b:1,c:'#0A1430'});const tx=cx+v.r*s;DH.circ(c,tx,cy,6*d,'#F0C35A');DH.txt(c,"q'",tx,cy-12*d,d,{s:11,c:'#F0C35A'});
   const E=KC*v.q*1e-6/(v.r*v.r),L=Math.min(W*.3,Math.abs(E)/4e5*W*.05)*Math.sign(E);if(v.q)DH.arrow(c,tx,cy+20*d,tx+L,cy+20*d,d,'#F0C35A',2.5);DH.txt(c,'E',tx+L/2,cy+36*d,d,{s:12,b:1,c:'#F0C35A'})},
  read:v=>{const E=KC*v.q*1e-6/(v.r*v.r);return `E = Kq/r² = <b>${f2(Math.abs(E)/1e5,2)}×10⁵ N/C</b> ${E>0?'(متجه بعيدًا عن الشحنة)':E<0?'(متجه نحو الشحنة)':''}<br>اتجاه المجال هو اتجاه القوة على شحنة اختبار موجبة.`},
  rec:v=>({q:v.q,r:v.r,E:Math.abs(KC*v.q*1e-6/(v.r*v.r))}),cols:[['q (μC)',r=>r.q],['r (m)',r=>r.r],['E (×10⁵ N/C)',r=>f2(r.E/1e5,2)]],xy:r=>[1/r.r/r.r,r.E/1e5,'q = '+r.q+' μC'],xl:'1/r² (m⁻²)',yl:'E (×10⁵ N/C)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = K|q| ≈ ${f2(m,2)}×10⁵ N·m²/C`},
 lines:{ctl:[{id:'k',l:'التوزيع',opt:[['one','شحنة موجبة'],['dip','شحنتان مختلفتان'],['same','شحنتان متشابهتان'],['pl','لوحان متوازيان']],v:'dip'}],
  draw(c,v,W,H,d){const Q=v.k==='one'?[[W*.5,H*.5,1]]:v.k==='dip'?[[W*.32,H*.5,1],[W*.68,H*.5,-1]]:v.k==='same'?[[W*.32,H*.5,1],[W*.68,H*.5,1]]:null;
   if(!Q){DH.rect(c,W*.2,H*.15,W*.6,8*d,'#FF7FA8');DH.rect(c,W*.2,H*.85-8*d,W*.6,8*d,'#6FD6FF');for(let i=0;i<9;i++){const x=W*.24+i*W*.065;DH.arrow(c,x,H*.15+10*d,x,H*.85-10*d,d,'rgba(240,195,90,.8)',1.5)}DH.txt(c,'+ + + + + + +',W/2,H*.12,d,{s:12,c:'#FF7FA8'});DH.txt(c,'− − − − − − −',W/2,H*.95,d,{s:12,c:'#6FD6FF'});return}
   const Ef=(x,y)=>{let ex=0,ey=0;Q.forEach(([qx,qy,q])=>{const dx=x-qx,dy=y-qy,r2=dx*dx+dy*dy+1,r=Math.sqrt(r2);ex+=q*dx/(r2*r);ey+=q*dy/(r2*r)});return[ex,ey]};
   Q.filter(q=>q[2]>0).forEach(([qx,qy])=>{for(let k=0;k<16;k++){let x=qx+Math.cos(k*Math.PI/8)*14*d,y=qy+Math.sin(k*Math.PI/8)*14*d;c.strokeStyle='rgba(240,195,90,.7)';c.lineWidth=1.3*d;c.beginPath();c.moveTo(x,y);for(let s=0;s<600;s++){const[ex,ey]=Ef(x,y),m=Math.hypot(ex,ey)||1;x+=ex/m*3*d;y+=ey/m*3*d;c.lineTo(x,y);if(x<0||y<0||x>W||y>H||Q.some(([a,b,q])=>q<0&&Math.hypot(x-a,y-b)<12*d))break;if(s===60){c.stroke();DH.arrow(c,x-ex/m*3*d,y-ey/m*3*d,x,y,d,'rgba(240,195,90,.9)',1.3);c.beginPath();c.moveTo(x,y)}}c.stroke()}});
   Q.forEach(([x,y,q])=>{DH.circ(c,x,y,12*d,q>0?'#FF7FA8':'#6FD6FF');DH.txt(c,q>0?'+':'−',x,y+5*d,d,{s:14,b:1,c:'#0A1430'})})},
  read:v=>v.k==='pl'?'بين لوحين متوازيين مشحونين بشحنتين متساويتين ومختلفتين يكون المجال منتظمًا: خطوطه متوازية ومتساوية التباعد.':'تخرج خطوط المجال من الشحنة الموجبة وتدخل في السالبة، ولا تتقاطع، وتتقارب حيث يكون المجال أقوى.'}
};
// ---- 9-2 تطبيقات المجالات الكهربائية
const QE=1.6e-19;
LABS.potential={
 plates:{ctl:[{id:'V',l:'فرق الجهد بين اللوحين ΔV',min:0,max:500,step:50,v:200,u:'V'},{id:'dd',l:'المسافة بين اللوحين d',min:1,max:5,step:0.5,v:2,u:'cm',dec:1}],
  draw(c,v,W,H,d){const top=H*.15,bot=top+(H*.7)*v.dd/5;DH.rect(c,W*.15,top-8*d,W*.7,8*d,'#FF7FA8');DH.rect(c,W*.15,bot,W*.7,8*d,'#6FD6FF');const E=v.V/(v.dd/100);
   for(let i=0;i<8;i++){const x=W*.2+i*W*.085;DH.arrow(c,x,top+4*d,x,bot-4*d,d,`rgba(240,195,90,${0.2+0.8*Math.min(1,E/50000)})`,1.5)}for(let k=1;k<4;k++){const y=top+(bot-top)*k/4;DH.line(c,W*.15,y,W*.85,y,d,'rgba(201,213,242,.35)',1,[4,4]);DH.txt(c,f2(v.V*(1-k/4),0)+' V',W*.9,y+4*d,d,{a:'left',s:9})}DH.txt(c,v.V+' V',W*.9,top,d,{a:'left',s:10,c:'#FF7FA8'});DH.txt(c,'0 V',W*.9,bot+6*d,d,{a:'left',s:10,c:'#6FD6FF'});DH.txt(c,'الخطوط المتقطعة: أسطح تساوي الجهد',W/2,H*.96,d,{s:10,c:'#9FB3E0'})},
  read:v=>`المجال المنتظم E = ΔV/d = <b>${f2(v.V/(v.dd/100),0)} N/C</b> (V/m)<br>الشغل لنقل شحنة 1 μC من اللوح السالب إلى الموجب W = qΔV = ${f2(v.V*1e-6*1e3,3)} mJ`,
  rec:v=>({V:v.V,d:v.dd,E:v.V/(v.dd/100)}),cols:[['d (cm)',r=>r.d],['ΔV (V)',r=>r.V],['E (N/C)',r=>f2(r.E,0)]],xy:r=>[r.V,r.E,'d = '+r.d+' cm'],xl:'ΔV (V)',yl:'E (N/C)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = 1/d، فـ d ≈ <b>${f2(100/m,2)} cm</b>`},
 mill:{ctl:[{id:'V',l:'فرق الجهد بين اللوحين ΔV',min:100,max:1000,step:2,v:400,u:'V'}],btn:'قطرة زيت جديدة',anim:true,recL:'سجّل شحنة القطرة المتزنة',
  act(st){st.m.n=1+Math.floor(Math.random()*5);st.m.y=0.5},
  draw(c,v,W,H,d,t,col,st){st.m.n=st.m.n||3;st.m.y=st.m.y==null?0.5:st.m.y;const m=1.2e-15,dd=0.012,q=st.m.n*QE,F=q*v.V/dd-m*G,vel=F/(m*G)*0.15;const now=t,dt=Math.min(.05,now-(st.m.lt||now));st.m.lt=now;st.m.y=Math.max(0.03,Math.min(0.97,st.m.y-vel*dt));
   const top=H*.12,bot=H*.82;DH.rect(c,W*.15,top-8*d,W*.7,8*d,'#FF7FA8');DH.rect(c,W*.15,bot,W*.7,8*d,'#6FD6FF');const y=top+(bot-top)*st.m.y;DH.circ(c,W/2,y,7*d,'#F0C35A');
   DH.arrow(c,W/2+20*d,y,W/2+20*d,y+30*d,d,'#FF7FA8',2);DH.txt(c,'mg',W/2+34*d,y+26*d,d,{s:10,c:'#FF7FA8'});DH.arrow(c,W/2-20*d,y,W/2-20*d,y-30*d*Math.min(2,q*v.V/dd/(m*G)),d,'#7BE495',2);DH.txt(c,'qE',W/2-34*d,y-20*d,d,{s:10,c:'#7BE495'});
   DH.txt(c,Math.abs(vel)<0.02?'القطرة متزنة تقريبًا':vel>0?'القطرة تصعد':'القطرة تهبط',W/2,H*.95,d,{s:12,b:1,c:Math.abs(vel)<0.02?'#7BE495':'#9FB3E0'})},
  read:v=>`كتلة القطرة m = 1.2×10⁻¹⁵ kg، والمسافة بين اللوحين d = 1.2 cm<br>عند الاتزان: qE = mg، فـ q = mg d/ΔV`,
  rec:(v,st)=>{const m=1.2e-15,dd=0.012,q=st.m.n*QE,F=q*v.V/dd-m*G;if(Math.abs(F)/(m*G)>0.02)return null;const qm=m*G*dd/v.V;return{V:v.V,q:qm,n:Math.round(qm/QE)}},cols:[['ΔV (V)',r=>r.V],['q (×10⁻¹⁹ C)',r=>f2(r.q/1e-19,2)],['q/e',r=>f2(r.q/QE,2)]],
  xy:r=>[r.n,r.q/1e-19],xl:'n (عدد الشحنات الأساسية)',yl:'q (×10⁻¹⁹ C)',fit:'o',minPts:2,fitTxt:m=>`الميل = الشحنة الأساسية e ≈ <b>${f2(m,2)}×10⁻¹⁹ C</b>`},
 cap:{ctl:[{id:'C',l:'سعة المكثف C',opt:[[10,'10 μF'],[22,'22 μF'],[47,'47 μF']],v:22},{id:'V',l:'فرق الجهد ΔV',min:0,max:12,step:1,v:6,u:'V'}],
  draw(c,v,W,H,d){const q=v.C*v.V,cx=W/2,cy=H*.45,g=H*.12;DH.rect(c,cx-g-8*d,cy-H*.25,8*d,H*.5,'#FF7FA8');DH.rect(c,cx+g,cy-H*.25,8*d,H*.5,'#6FD6FF');const n=Math.min(12,Math.round(q/20));for(let i=0;i<n;i++){DH.txt(c,'+',cx-g-18*d,cy-H*.22+i*H*.04,d,{s:12,c:'#FF7FA8',b:1});DH.txt(c,'−',cx+g+18*d,cy-H*.22+i*H*.04,d,{s:12,c:'#6FD6FF',b:1})}
   DH.line(c,cx-g-4*d,cy-H*.25,cx-g-4*d,H*.08,d,'#9FB3E0',1.5);DH.line(c,cx+g+4*d,cy-H*.25,cx+g+4*d,H*.08,d,'#9FB3E0',1.5);DH.line(c,cx-g-4*d,H*.08,cx-15*d,H*.08,d,'#9FB3E0',1.5);DH.line(c,cx+15*d,H*.08,cx+g+4*d,H*.08,d,'#9FB3E0',1.5);DH.line(c,cx-15*d,H*.04,cx-15*d,H*.12,d,'#9FB3E0',2);DH.line(c,cx-5*d,H*.06,cx-5*d,H*.1,d,'#9FB3E0',3);DH.txt(c,v.V+' V',cx+10*d,H*.05,d,{a:'left',s:11})},
  read:v=>`الشحنة q = CΔV = <b>${v.C*v.V} μC</b>`,
  rec:v=>({C:v.C,V:v.V,q:v.C*v.V}),cols:[['C (μF)',r=>r.C],['ΔV (V)',r=>r.V],['q (μC)',r=>r.q]],xy:r=>[r.V,r.q,'C = '+r.C+' μF'],xl:'ΔV (V)',yl:'q (μC)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = السعة C ≈ <b>${f2(m,1)} μF</b>`}
};
// ===================== فيزياء 3-2 =====================
// circuit helpers
const CK={
 res(c,x1,y,x2,d,cc='#C9D5F2',lab){const n=6,w=(x2-x1),zx=x1+w*.2,zw=w*.6;c.strokeStyle=cc;c.lineWidth=2*d;c.beginPath();c.moveTo(x1,y);c.lineTo(zx,y);for(let i=0;i<n;i++){c.lineTo(zx+zw*(i+.5)/n,y+(i%2?6:-6)*d)}c.lineTo(zx+zw,y);c.lineTo(x2,y);c.stroke();if(lab)DH.txt(c,lab,(x1+x2)/2,y-12*d,d,{s:11,c:cc})},
 resV(c,x,y1,y2,d,cc='#C9D5F2',lab){const n=6,h=y2-y1,zy=y1+h*.2,zh=h*.6;c.strokeStyle=cc;c.lineWidth=2*d;c.beginPath();c.moveTo(x,y1);c.lineTo(x,zy);for(let i=0;i<n;i++)c.lineTo(x+(i%2?6:-6)*d,zy+zh*(i+.5)/n);c.lineTo(x,zy+zh);c.lineTo(x,y2);c.stroke();if(lab)DH.txt(c,lab,x+12*d,(y1+y2)/2+4*d,d,{s:11,c:cc,a:'left'})},
 bat(c,x,y1,y2,d,lab){const m=(y1+y2)/2;DH.line(c,x,y1,x,m-6*d,d,'#C9D5F2',2);DH.line(c,x,m+6*d,x,y2,d,'#C9D5F2',2);DH.line(c,x-14*d,m-6*d,x+14*d,m-6*d,d,'#FF7FA8',3);DH.line(c,x-8*d,m+6*d,x+8*d,m+6*d,d,'#6FD6FF',3);if(lab)DH.txt(c,lab,x-18*d,m+4*d,d,{s:11,a:'right'})},
 meter(c,x,y,d,ch,val){DH.circ(c,x,y,13*d,'#0B1736','#F0C35A',d);DH.txt(c,ch,x,y+5*d,d,{s:13,b:1,c:'#F0C35A'});if(val)DH.txt(c,val,x,y-18*d,d,{s:11,c:'#F0C35A',b:1})},
 flow(c,pts,t,I,d,cc='#F0C35A'){// moving dots along polyline, speed ∝ I
  const seg=[];let L=0;for(let i=0;i<pts.length-1;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push([L,l,pts[i],pts[i+1]]);L+=l}
  const n=Math.max(6,Math.round(L/(28*d))),sh=(t*I*40*d)%L;for(let k=0;k<n;k++){let s=(k*L/n+sh)%L;const q=seg.find(z=>s>=z[0]&&s<=z[0]+z[1])||seg[0];const f=(s-q[0])/q[1];DH.circ(c,q[2][0]+(q[3][0]-q[2][0])*f,q[2][1]+(q[3][1]-q[2][1])*f,2.6*d,cc)}}
};
// ---- b1-1
LABS.circ1={
 ohm:{ctl:[{id:'V',l:'فرق جهد البطارية V',min:0,max:12,step:1.5,v:6,u:'V',dec:1},{id:'R',l:'المقاومة R',opt:[[10,'10 Ω'],[20,'20 Ω'],[50,'50 Ω']],v:20}],anim:true,
  draw(c,v,W,H,d,t){const x1=W*.18,x2=W*.82,y1=H*.25,y2=H*.75,I=v.V/v.R;DH.line(c,x1,y1,x2*.55+x1*.45,y1,d,'#C9D5F2',2);CK.res(c,x2*.55+x1*.45,y1,x2,d,'#F0C35A','R = '+v.R+' Ω');DH.line(c,x2,y1,x2,y2,d,'#C9D5F2',2);DH.line(c,x2,y2,x1,y2,d,'#C9D5F2',2);CK.bat(c,x1,y2,y1,d,v.V+' V');
   CK.meter(c,(x1+x2)/2,y2,d,'A',f2(I,2)+' A');CK.meter(c,(x2*.55+x1*.45+x2)/2,y1-50*d,d,'V',v.V+' V');DH.line(c,x2*.55+x1*.45,y1,x2*.55+x1*.45+10*d,y1-50*d,d,'#9FB3E0',1,[3,3]);DH.line(c,x2,y1,x2-10*d,y1-50*d,d,'#9FB3E0',1,[3,3]);
   CK.flow(c,[[x1,y1],[x2,y1],[x2,y2],[x1,y2],[x1,y1]],t,I*3,d);DH.txt(c,'النقاط: اتجاه التيار الاصطلاحي من القطب الموجب إلى السالب خارج البطارية',W/2,H*.95,d,{s:10,c:'#9FB3E0'})},
  read:v=>`I = V/R = <b>${f2(v.V/v.R,3)} A</b>`,
  rec:v=>({V:v.V,R:v.R,I:v.V/v.R}),cols:[['R (Ω)',r=>r.R],['V (V)',r=>r.V],['I (A)',r=>f2(r.I,3)]],xy:r=>[r.V,r.I,'R = '+r.R+' Ω'],xl:'V (V)',yl:'I (A)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = 1/R ≈ ${f2(m,3)}، فالمقاومة R ≈ <b>${f2(1/m,1)} Ω</b>`},
 pow:{ctl:[{id:'V',l:'فرق الجهد V',min:0,max:120,step:10,v:120,u:'V'},{id:'b',l:'المصباح (مقنن عند 120 V)',opt:[[240,'60 W'],[144,'100 W']],v:240}],
  draw(c,v,W,H,d){const I=v.V/v.b,P=I*v.V,cx=W/2,cy=H*.4,g=Math.min(1,P/100);const gr=c.createRadialGradient(cx,cy,4,cx,cy,H*.45);gr.addColorStop(0,`rgba(255,240,170,${.9*g})`);gr.addColorStop(1,'rgba(255,240,170,0)');c.fillStyle=gr;c.fillRect(0,0,W,H);
   DH.circ(c,cx,cy,H*.14,`rgba(255,250,210,${.15+.85*g})`,'#C9D5F2',d);DH.rect(c,cx-H*.06,cy+H*.13,H*.12,H*.1,'#6B7280');DH.txt(c,'P = '+f2(P,1)+' W',cx,H*.88,d,{s:16,b:1,c:'#F0C35A'})},
  read:v=>{const I=v.V/v.b;return `R = ${v.b} Ω، I = V/R = ${f2(I,3)} A<br>القدرة P = IV = <b>${f2(I*v.V,1)} W</b>`},
  rec:v=>({V:v.V,R:v.b,P:v.V*v.V/v.b}),cols:[['V (V)',r=>r.V],['P (W)',r=>f2(r.P,1)],['V² (V²)',r=>r.V*r.V]],xy:r=>[r.V*r.V,r.P,'R = '+r.R+' Ω'],xl:'V² (V²)',yl:'P (W)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = 1/R، فـ R ≈ <b>${f2(1/m,0)} Ω</b>، و P = V²/R`}
};
// ---- b1-2
LABS.energy={
 heat:{ctl:[{id:'I',l:'التيار I',min:0.5,max:5,step:0.5,v:2,u:'A',dec:1},{id:'R',l:'مقاومة السخان R',opt:[[10,'10 Ω'],[20,'20 Ω']],v:10},{id:'t',l:'الزمن t',min:0,max:600,step:60,v:300,u:'s'}],
  draw(c,v,W,H,d){const E=v.I*v.I*v.R*v.t,dT=E/(4180*0.5);const x=W*.3,w=W*.4,top=H*.25,bot=H*.85;DH.rect(c,x,top+H*.1,w,bot-top-H*.1,`rgba(${111+Math.min(144,dT*3)},${214-Math.min(120,dT*2)},${255-Math.min(200,dT*4)},.5)`);c.strokeStyle='#C9D5F2';c.lineWidth=2*d;c.strokeRect(x,top,w,bot-top);
   c.strokeStyle='#FF9A6B';c.lineWidth=3*d;c.beginPath();for(let i=0;i<=12;i++){const xx=x+w*.15+w*.7*i/12,yy=bot-H*.12+(i%2?-8:8)*d;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke();DH.txt(c,'ماء 0.50 kg',W/2,top+H*.2,d,{s:12});DH.txt(c,'ΔT ≈ '+f2(dT,1)+' °C',W/2,H*.95,d,{s:14,b:1,c:'#F0C35A'})},
  read:v=>{const E=v.I*v.I*v.R*v.t;return `القدرة P = I²R = ${f2(v.I*v.I*v.R,0)} W<br>الطاقة الحرارية E = I²Rt = <b>${f2(E/1000,1)} kJ</b>`},
  rec:v=>({I:v.I,R:v.R,t:v.t,E:v.I*v.I*v.R*v.t}),cols:[['I (A)',r=>r.I],['R (Ω)',r=>r.R],['t (s)',r=>r.t],['E (kJ)',r=>f2(r.E/1000,1)]],xy:r=>[r.t,r.E/1000,`I=${r.I} R=${r.R}`],xl:'t (s)',yl:'E (kJ)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = القدرة I²R ≈ <b>${f2(m*1000,0)} W</b>`},
 trans:{ctl:[{id:'V',l:'جهد خطوط النقل',opt:[[1000,'1 kV'],[10000,'10 kV'],[100000,'100 kV']],v:10000}],
  draw(c,v,W,H,d,t){const P=1e6,R=5,I=P/v.V,loss=I*I*R;const y=H*.4;[W*.12,W*.88].forEach(x=>{DH.rect(c,x-20*d,y-30*d,40*d,60*d,'#4B5A85');});DH.txt(c,'المحطة',W*.12,y+46*d,d,{s:11});DH.txt(c,'المدينة',W*.88,y+46*d,d,{s:11});
   DH.line(c,W*.12+20*d,y,W*.88-20*d,y,d,`rgb(${120+Math.min(135,loss/1e3)},${120},${120})`,3);CK.flow(c,[[W*.12+20*d,y],[W*.88-20*d,y]],t,Math.min(4,I/100),d,'#FF9A6B');
   DH.bar(c,W*.3,H*.62,W*.4*0+30*d,H*.25,Math.min(1,loss/P),'#FF6B6B',d,'الضائع');DH.txt(c,'القدرة المنقولة 1.0 MW، ومقاومة الأسلاك 5 Ω',W*.6,H*.75,d,{s:11})},
  read:v=>{const P=1e6,R=5,I=P/v.V,loss=I*I*R;return `التيار في الخطوط I = P/V = ${f2(I,0)} A<br>القدرة الضائعة حرارةً I²R = <b>${loss>=1e3?f2(loss/1e3,1)+' kW':f2(loss,1)+' W'}</b> (${f2(loss/P*100,3)}%)${v.V===1000?'<br>الجهد المنخفض يجعل التيار كبيرًا جدًا فيضيع معظم القدرة!':''}`},
  rec:v=>{const I=1e6/v.V;return{V:v.V,loss:I*I*5}},cols:[['V (kV)',r=>r.V/1000],['القدرة الضائعة (kW)',r=>f2(r.loss/1000,2)]],xy:r=>[1/(r.V/1000)**2,r.loss/1000],xl:'1/V² (kV⁻²)',yl:'القدرة الضائعة (kW)',fit:'o',fitTxt:()=>'القدرة الضائعة تتناسب عكسيًا مع مربع جهد النقل'},
 kwh:{ctl:[{id:'P',l:'الجهاز',opt:[[60,'مصباح 60 W'],[150,'تلفاز 150 W'],[1000,'مكواة 1000 W'],[2000,'مكيف 2000 W']],v:150},{id:'h',l:'ساعات التشغيل يوميًّا',min:1,max:24,step:1,v:5,u:'h'}],
  draw(c,v,W,H,d){const kwh=v.P*v.h*30/1000;DH.txt(c,f2(kwh,1)+' kWh',W/2,H*.45,d,{s:34,b:1,c:'#F0C35A'});DH.txt(c,'الاستهلاك في 30 يومًا',W/2,H*.28,d,{s:13});DH.txt(c,'التكلفة ≈ '+f2(kwh*0.18,2)+' ريال',W/2,H*.65,d,{s:20,b:1,c:'#7BE495'});DH.txt(c,'(بسعر 0.18 ريال للكيلوواط.ساعة كما في مسائل الكتاب)',W/2,H*.78,d,{s:11,c:'#9FB3E0'})},
  read:v=>`الطاقة = P × t = ${v.P/1000} kW × ${v.h*30} h = <b>${f2(v.P*v.h*30/1000,1)} kWh</b><br>والكيلوواط.ساعة = 3.6×10⁶ J`}
};
// ---- b2-1
LABS.series={
 ser:{ctl:[{id:'R1',l:'R₁',min:5,max:50,step:5,v:10,u:'Ω'},{id:'R2',l:'R₂',min:5,max:50,step:5,v:20,u:'Ω'}],anim:true,
  draw(c,v,W,H,d,t){const V=12,R=v.R1+v.R2,I=V/R,x1=W*.15,x2=W*.85,y1=H*.3,y2=H*.75,xm=(x1+x2)/2;CK.res(c,x1,y1,xm,d,'#F0C35A','R₁');CK.res(c,xm,y1,x2,d,'#6FD6FF','R₂');DH.line(c,x2,y1,x2,y2,d,'#C9D5F2',2);DH.line(c,x2,y2,x1,y2,d,'#C9D5F2',2);CK.bat(c,x1,y2,y1,d,'12 V');
   CK.flow(c,[[x1,y1],[x2,y1],[x2,y2],[x1,y2],[x1,y1]],t,I*8,d);DH.txt(c,f2(I*v.R1,2)+' V',(x1+xm)/2,y1+24*d,d,{s:12,b:1,c:'#F0C35A'});DH.txt(c,f2(I*v.R2,2)+' V',(xm+x2)/2,y1+24*d,d,{s:12,b:1,c:'#6FD6FF'});CK.meter(c,(x1+x2)/2,y2,d,'A',f2(I,3)+' A')},
  read:v=>{const R=v.R1+v.R2,I=12/R;return `المقاومة المكافئة R = R₁ + R₂ = <b>${R} Ω</b><br>التيار نفسه في كل المقاومات I = V/R = <b>${f2(I,3)} A</b><br>الهبوط في الجهد: ${f2(I*v.R1,2)} V + ${f2(I*v.R2,2)} V = 12 V`}},
 par:{ctl:[{id:'R1',l:'R₁',min:5,max:50,step:5,v:10,u:'Ω'},{id:'R2',l:'R₂',min:5,max:50,step:5,v:20,u:'Ω'}],anim:true,
  draw(c,v,W,H,d,t){const V=12,I1=V/v.R1,I2=V/v.R2,x1=W*.15,xa=W*.5,xb=W*.78,y1=H*.2,y2=H*.8;DH.line(c,x1,y1,xb,y1,d,'#C9D5F2',2);DH.line(c,x1,y2,xb,y2,d,'#C9D5F2',2);CK.bat(c,x1,y2,y1,d,'12 V');CK.resV(c,xa,y1,y2,d,'#F0C35A','R₁');CK.resV(c,xb,y1,y2,d,'#6FD6FF','R₂');
   CK.flow(c,[[xa,y1],[xa,y2]],t,I1*4,d,'#F0C35A');CK.flow(c,[[xb,y1],[xb,y2]],t,I2*4,d,'#6FD6FF');DH.txt(c,f2(I1,2)+' A',xa-12*d,H*.5,d,{s:12,b:1,c:'#F0C35A',a:'right'});DH.txt(c,f2(I2,2)+' A',xb-12*d,H*.5,d,{s:12,b:1,c:'#6FD6FF',a:'right'})},
  read:v=>{const I1=12/v.R1,I2=12/v.R2,R=1/(1/v.R1+1/v.R2);return `فرق الجهد نفسه 12 V على كل فرع<br>I = I₁ + I₂ = ${f2(I1,2)} + ${f2(I2,2)} = <b>${f2(I1+I2,2)} A</b><br>1/R = 1/R₁ + 1/R₂ ⇒ R = <b>${f2(R,2)} Ω</b> (أصغر من أصغر مقاومة)`}},
 div:{ctl:[{id:'R1',l:'R₁',min:10,max:100,step:10,v:50,u:'Ω'},{id:'R2',l:'R₂',min:10,max:100,step:10,v:50,u:'Ω'}],
  draw(c,v,W,H,d){const x1=W*.2,x2=W*.6,y1=H*.12,ym=H*.5,y2=H*.88;CK.bat(c,x1,y2,y1,d,'9.0 V');DH.line(c,x1,y1,x2,y1,d,'#C9D5F2',2);DH.line(c,x1,y2,x2,y2,d,'#C9D5F2',2);CK.resV(c,x2,y1,ym,d,'#F0C35A','R₁');CK.resV(c,x2,ym,y2,d,'#6FD6FF','R₂');DH.line(c,x2,ym,W*.8,ym,d,'#9FB3E0',1.5);DH.line(c,x2,y2,W*.8,y2,d,'#9FB3E0',1.5);CK.meter(c,W*.8,(ym+y2)/2,d,'V',f2(9*v.R2/(v.R1+v.R2),2)+' V')},
  read:v=>`مجزئ الجهد: V_B = V R₂/(R₁ + R₂) = <b>${f2(9*v.R2/(v.R1+v.R2),2)} V</b>`,
  rec:v=>({R1:v.R1,R2:v.R2,f:v.R2/(v.R1+v.R2),VB:9*v.R2/(v.R1+v.R2)}),cols:[['R₁ (Ω)',r=>r.R1],['R₂ (Ω)',r=>r.R2],['R₂/(R₁+R₂)',r=>f2(r.f,3)],['V_B (V)',r=>f2(r.VB,2)]],xy:r=>[r.f,r.VB],xl:'R₂/(R₁+R₂)',yl:'V_B (V)',fit:'o',fitTxt:m=>`الميل = جهد المصدر ≈ <b>${f2(m,2)} V</b>`}
};
// ---- b2-2
const APL=[['l','6 مصابيح 100 W',600],['h','مدفأة 1200 W',1200],['k','غلاية 1500 W',1500],['t','تلفاز 150 W',150]];
LABS.apps={
 fuse:{ctl:APL.map(a=>({id:a[0],l:a[1],opt:[[1,'تعمل'],[0,'مطفأة']],v:a[0]==='l'?1:0})),anim:true,
  draw(c,v,W,H,d,t){const P=APL.reduce((s,a)=>s+v[a[0]]*a[2],0),I=P/120,blown=I>15;const x1=W*.1,x2=W*.92,y1=H*.2,y2=H*.85;DH.line(c,x1,y1,x2,y1,d,'#C9D5F2',2);DH.line(c,x1,y2,x2,y2,d,'#C9D5F2',2);DH.txt(c,'120 V',x1,(y1+y2)/2,d,{s:12,b:1});
   DH.rect(c,W*.2,y1-8*d,40*d,16*d,blown?'#FF6B6B':'#F0C35A');DH.txt(c,blown?'انصهر!':'منصهر 15 A',W*.2+20*d,y1-14*d,d,{s:11,b:1,c:blown?'#FF6B6B':'#F0C35A'});
   APL.forEach((a,i)=>{const x=W*.38+i*W*.15;DH.line(c,x,y1,x,y2,d,v[a[0]]&&!blown?'#C9D5F2':'#4B5A85',2);DH.circ(c,x,(y1+y2)/2,14*d,v[a[0]]&&!blown?'#F0C35A':'#22325e','#9FB3E0',d);DH.txt(c,a[1].split(' ')[0]+' '+a[1].split(' ')[1],x,y2+16*d,d,{s:9})});
   if(!blown)CK.flow(c,[[x1,y1],[x2,y1]],t,I/3,d)},
  read:v=>{const P=APL.reduce((s,a)=>s+v[a[0]]*a[2],0),I=P/120;return `القدرة الكلية = ${P} W، والتيار الكلي I = P/V = <b>${f2(I,1)} A</b><br>${I>15?'<b>التيار أكبر من 15 A: ينصهر المنصهر وتنفتح الدائرة، فتُحمى الأسلاك من السخونة الزائدة.</b>':'التيار أقل من 15 A: الدائرة آمنة.'}`}},
 comb:{ctl:[{id:'R1',l:'R₁ (على التوالي)',min:5,max:30,step:5,v:10,u:'Ω'},{id:'R2',l:'R₂',min:10,max:60,step:10,v:30,u:'Ω'},{id:'R3',l:'R₃',min:10,max:60,step:10,v:60,u:'Ω'}],anim:true,
  draw(c,v,W,H,d,t){const Rp=1/(1/v.R2+1/v.R3),R=v.R1+Rp,I=12/R,Vp=I*Rp;const x1=W*.12,xm=W*.45,xa=W*.62,xb=W*.86,y1=H*.2,y2=H*.82;CK.bat(c,x1,y2,y1,d,'12 V');CK.res(c,x1,y1,xm,d,'#F0C35A','R₁');DH.line(c,xm,y1,xb,y1,d,'#C9D5F2',2);DH.line(c,x1,y2,xb,y2,d,'#C9D5F2',2);CK.resV(c,xa,y1,y2,d,'#6FD6FF','R₂');CK.resV(c,xb,y1,y2,d,'#FF7FA8','R₃');
   CK.flow(c,[[x1,y1],[xm,y1]],t,I*6,d);CK.flow(c,[[xa,y1],[xa,y2]],t,Vp/v.R2*6,d,'#6FD6FF');CK.flow(c,[[xb,y1],[xb,y2]],t,Vp/v.R3*6,d,'#FF7FA8')},
  read:v=>{const Rp=1/(1/v.R2+1/v.R3),R=v.R1+Rp,I=12/R,Vp=I*Rp;return `مقاومة جزء التوازي R₂₃ = ${f2(Rp,2)} Ω، والمقاومة المكافئة R = R₁ + R₂₃ = <b>${f2(R,2)} Ω</b><br>I = ${f2(I,3)} A، وجهد R₁ = ${f2(I*v.R1,2)} V، وجهد جزء التوازي = ${f2(Vp,2)} V<br>I₂ = ${f2(Vp/v.R2,3)} A، I₃ = ${f2(Vp/v.R3,3)} A`}},
 meters:{ctl:[{id:'a',l:'توصيل الأميتر',opt:[['s','على التوالي'],['p','على التوازي']],v:'s'},{id:'vm',l:'توصيل الفولتمتر',opt:[['p','على التوازي'],['s','على التوالي']],v:'p'}],
  draw(c,v,W,H,d){const x1=W*.15,x2=W*.85,y1=H*.3,y2=H*.78,xr=W*.45,xr2=W*.68;CK.bat(c,x1,y2,y1,d,'12 V');CK.res(c,xr,y1,xr2,d,'#F0C35A','R = 20 Ω');DH.line(c,xr2,y1,x2,y1,d,'#C9D5F2',2);DH.line(c,x2,y1,x2,y2,d,'#C9D5F2',2);DH.line(c,x2,y2,x1,y2,d,'#C9D5F2',2);
   if(v.a==='s'){DH.line(c,x1,y1,W*.25,y1,d,'#C9D5F2',2);CK.meter(c,W*.3,y1,d,'A');DH.line(c,W*.35,y1,xr,y1,d,'#C9D5F2',2)}else{DH.line(c,x1,y1,xr,y1,d,'#C9D5F2',2);CK.meter(c,(xr+xr2)/2,y1-46*d,d,'A');DH.line(c,xr,y1,(xr+xr2)/2-13*d,y1-46*d,d,'#FF6B6B',1.5);DH.line(c,xr2,y1,(xr+xr2)/2+13*d,y1-46*d,d,'#FF6B6B',1.5)}
   if(v.vm==='p'){CK.meter(c,(xr+xr2)/2,y1+52*d,d,'V');DH.line(c,xr,y1,(xr+xr2)/2-13*d,y1+52*d,d,'#9FB3E0',1.5);DH.line(c,xr2,y1,(xr+xr2)/2+13*d,y1+52*d,d,'#9FB3E0',1.5)}else{CK.meter(c,x2,(y1+y2)/2,d,'V')}},
  read:v=>{const a=v.a==='s'?'الأميتر على التوالي: يقيس التيار المار في الدائرة (0.60 A)، ومقاومته صغيرة جدًا فلا يغيّر التيار.':'<b>خطأ:</b> الأميتر على التوازي مع المقاومة: مقاومته صغيرة جدًا فيمر فيه تيار كبير قد يتلفه، ولا يقيس تيار الدائرة.';const b=v.vm==='p'?'الفولتمتر على التوازي: يقيس الهبوط في الجهد عبر المقاومة (12 V)، ومقاومته كبيرة جدًا فلا يسحب تيارًا يذكر.':'<b>خطأ:</b> الفولتمتر على التوالي: مقاومته كبيرة جدًا فيكاد يوقف التيار في الدائرة.';return a+'<br>'+b}}
};
// ---- b3-1 المغانط
const MG={
 bar(c,x,y,w,h,ang,d){c.save();c.translate(x,y);c.rotate(ang);DH.rect(c,-w/2,-h/2,w/2,h,'#4A90E2');DH.rect(c,0,-h/2,w/2,h,'#E5484D');DH.txt(c,'S',-w/4,5*d,d,{s:13,b:1,c:'#fff'});DH.txt(c,'N',w/4,5*d,d,{s:13,b:1,c:'#fff'});c.restore()},
 field(poles,x,y){let bx=0,by=0;poles.forEach(p=>{const dx=x-p[0],dy=y-p[1],r=Math.hypot(dx,dy)+1e-6,k=p[2]/(r*r*r);bx+=k*dx;by+=k*dy});return[bx,by]},
 needle(c,x,y,bx,by,d,s=9){const a=Math.atan2(by,bx);c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#E5484D';c.beginPath();c.moveTo(s*d,0);c.lineTo(0,-2.6*d);c.lineTo(0,2.6*d);c.fill();c.fillStyle='#C9D5F2';c.beginPath();c.moveTo(-s*d,0);c.lineTo(0,-2.6*d);c.lineTo(0,2.6*d);c.fill();c.restore()},
 dot(c,x,y,d,out,cc='#7BE495'){DH.circ(c,x,y,7*d,null,cc,d);if(out)DH.circ(c,x,y,2.2*d,cc);else{DH.line(c,x-4*d,y-4*d,x+4*d,y+4*d,d,cc,1.6);DH.line(c,x+4*d,y-4*d,x-4*d,y+4*d,d,cc,1.6)}}
};
LABS.magnets={
 bar:{ctl:[{id:'m',l:'الترتيب',opt:[[1,'مغناطيس واحد'],[2,'قطبان مختلفان متقابلان'],[3,'قطبان شماليان متقابلان']],v:1}],
  draw(c,v,W,H,d){const cy=H*.5,w=Math.min(W*.22,120*d),h=26*d;let poles=[],mags=[];
   if(v.m==1){mags=[[W/2,0]];poles=[[W/2+w/2,cy,1],[W/2-w/2,cy,-1]]}
   else if(v.m==2){const xa=W*.28,xb=W*.72;mags=[[xa,0],[xb,0]];poles=[[xa+w/2,cy,1],[xa-w/2,cy,-1],[xb+w/2,cy,1],[xb-w/2,cy,-1]]}
   else{const xa=W*.27,xb=W*.73;mags=[[xa,0],[xb,Math.PI]];poles=[[xa+w/2,cy,1],[xa-w/2,cy,-1],[xb-w/2,cy,1],[xb+w/2,cy,-1]]}
   const sp=26*d;for(let y=sp/2;y<H*.9;y+=sp)for(let x=sp/2;x<W;x+=sp){if(mags.some(m=>Math.abs(x-m[0])<w/2+6*d&&Math.abs(y-cy)<h/2+6*d))continue;const[bx,by]=MG.field(poles,x,y);MG.needle(c,x,y,bx,by,d,8)}
   mags.forEach(m=>MG.bar(c,m[0],cy,w,h,m[1],d));DH.txt(c,'كل إبرة تشير بطرفها الأحمر (الشمالي) في اتجاه المجال المغناطيسي',W/2,H*.96,d,{s:10,c:'#9FB3E0'})},
  read:v=>['خطوط المجال تخرج من القطب الشمالي وتدخل في القطب الجنوبي، وتشكّل حلقات مقفلة.','بين قطبين مختلفين تتجه الخطوط مباشرة من أحدهما إلى الآخر: <b>تجاذب</b>.','بين قطبين متشابهين تتباعد الخطوط ويضعف المجال في المنتصف: <b>تنافر</b>.'][v.m-1]},
 wire:{ctl:[{id:'I',l:'التيار I',min:1,max:10,step:1,v:5,u:'A'},{id:'r',l:'بعد البوصلة عن السلك r',min:1,max:5,step:0.5,v:2,u:'cm',dec:1},{id:'dir',l:'اتجاه التيار',opt:[[1,'خارج من الصفحة ⊙'],[-1,'داخل إلى الصفحة ⊗']],v:1}],anim:true,
  draw(c,v,W,H,d,t){const cx=W/2,cy=H*.47,sc=Math.min(W,H)*.085;for(let k=1;k<=5;k++){DH.circ(c,cx,cy,k*sc,null,'rgba(123,228,149,.35)',d);
    const a0=t*v.I*.15*v.dir;for(let j=0;j<4;j++){const a=a0+j*Math.PI/2+k;const x=cx+k*sc*Math.cos(a),y=cy-k*sc*Math.sin(a),tx=-Math.sin(a)*v.dir,ty=-Math.cos(a)*v.dir;DH.arrow(c,x-tx*5*d,y-ty*5*d,x+tx*5*d,y+ty*5*d,d,'#7BE495',1.5)}}
   MG.dot(c,cx,cy,d,v.dir>0,'#F0C35A');const px=cx+v.r*sc,py=cy;MG.needle(c,px,py,0,-v.dir,d,12);DH.txt(c,'البوصلة',px,py+26*d,d,{s:10});
   const B=2e-7*v.I/(v.r/100);DH.bar(c,W*.9,H*.15,14*d,H*.55,B/2e-4,'#7BE495',d,'B');DH.txt(c,'القاعدة الأولى لليد اليمنى: الإبهام مع التيار، والأصابع تلتف مع المجال',W/2,H*.95,d,{s:10,c:'#9FB3E0'})},
  read:v=>{const B=2e-7*v.I/(v.r/100);return `المجال دوائر متحدة المركز حول السلك، ويضعف كلما ابتعدنا عنه.<br>للاستزادة (ليس في الكتاب): B = μ₀I/(2πr) = <b>${f2(B*1e6,1)} μT</b>`},
  rec:v=>({I:v.I,r:v.r,B:2e-7*v.I/(v.r/100)*1e6}),cols:[['I (A)',r=>r.I],['r (cm)',r=>r.r],['1/r (cm⁻¹)',r=>f2(1/r.r,3)],['B (μT)',r=>f2(r.B,1)]],xy:r=>[1/r.r,r.B,'I = '+r.I+' A'],xl:'1/r (cm⁻¹)',yl:'B (μT)',fit:'o',fitTxt:(m,b,g)=>`${g}: B يتناسب طرديًا مع 1/r؛ فمضاعفة البعد تجعل المجال نصف قيمته.`},
 sol:{ctl:[{id:'I',l:'التيار I',min:0,max:3,step:0.25,v:1.5,u:'A',dec:2},{id:'N',l:'عدد اللفات',opt:[[10,'10'],[20,'20'],[40,'40']],v:20},{id:'k',l:'القلب',opt:[[1,'هواء'],[20,'مسمار حديد']],v:20}],anim:true,
  draw(c,v,W,H,d,t){const x1=W*.25,x2=W*.75,cy=H*.4,rh=H*.13,n=Math.round(v.N/2);if(v.k>1)DH.rect(c,x1-20*d,cy-rh*.35,x2-x1+40*d,rh*.7,'#6B7280');
   for(let i=0;i<n;i++){const x=x1+(x2-x1)*(i+.5)/n;c.strokeStyle='#F0C35A';c.lineWidth=2*d;c.beginPath();c.ellipse(x,cy,5*d,rh,0,0,7);c.stroke();if(v.I>0&&i%2==0)DH.arrow(c,x+5*d,cy+rh*.45,x+5*d,cy+rh*.95,d,'#FF7FA8',2)}DH.txt(c,'الأسهم الوردية: اتجاه التيار في الجهة الأمامية من اللفات',W/2,H*.12,d,{s:10,c:'#FF7FA8'});
   const S=v.N*v.I*(v.k>1?1:0.05);if(v.I>0){for(let j=-1;j<=1;j++){DH.arrow(c,x1+10*d,cy+j*rh*.3,x2-10*d,cy+j*rh*.3,d,'rgba(123,228,149,.8)',1.5)}DH.txt(c,'N',x2+34*d,cy+5*d,d,{s:16,b:1,c:'#E5484D'});DH.txt(c,'S',x1-34*d,cy+5*d,d,{s:16,b:1,c:'#4A90E2'})}
   const clips=Math.floor(S/3);for(let i=0;i<Math.min(clips,24);i++){const col=i%6,row=Math.floor(i/6);DH.rect(c,x2+12*d+col*7*d,cy+rh*.4+row*13*d,4*d,10*d,'#C9D5F2')}
   DH.txt(c,'مشابك ورق مرفوعة: '+clips,W/2,H*.8,d,{s:14,b:1,c:'#F0C35A'});DH.txt(c,'القاعدة الثانية لليد اليمنى: الأصابع مع التيار في اللفات، والإبهام يشير إلى القطب الشمالي',W/2,H*.95,d,{s:10,c:'#9FB3E0'})},
  read:v=>{const S=v.N*v.I*(v.k>1?1:0.05);return `المجال داخل الملف اللولبي يتناسب مع التيار ومع عدد اللفات، والقلب الحديدي يقوّيه كثيرًا.<br>عدد مشابك الورق المرفوعة ≈ <b>${Math.floor(S/3)}</b>`},
  rec:v=>({I:v.I,N:v.N,k:v.k,c:Math.floor(v.N*v.I*(v.k>1?1:0.05)/3)}),cols:[['N',r=>r.N],['القلب',r=>r.k>1?'حديد':'هواء'],['I (A)',r=>r.I],['المشابك',r=>r.c]],xy:r=>[r.I,r.c,'N = '+r.N+(r.k>1?'، حديد':'، هواء')],xl:'I (A)',yl:'عدد المشابك',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل ≈ ${f2(m,1)} مشبك لكل أمبير`}
};
// ---- b3-2 القوى الناتجة عن المجالات المغناطيسية
LABS.mforce={
 wire:{ctl:[{id:'I',l:'التيار I',min:0,max:10,step:1,v:5,u:'A'},{id:'L',l:'طول السلك داخل المجال L',min:0.05,max:0.30,step:0.05,v:0.10,u:'m',dec:2},{id:'B',l:'المجال B',min:0.1,max:1.0,step:0.1,v:0.4,u:'T',dec:1},{id:'th',l:'الزاوية بين السلك والمجال θ',min:0,max:90,step:15,v:90,u:'°'}],
  draw(c,v,W,H,d){const x1=W*.2,x2=W*.8,y1=H*.12,y2=H*.78,F=v.I*v.L*v.B*Math.sin(v.th*Math.PI/180);DH.rect(c,x1,y1,x2-x1,y2-y1,'rgba(111,214,255,.06)','#2B3E70');
   for(let y=y1+18*d;y<y2;y+=34*d)for(let x=x1+18*d;x<x2;x+=34*d)MG.dot(c,x,y,d,false,'rgba(111,214,255,.6)');DH.txt(c,'B داخل إلى الصفحة ⊗',x1+4*d,y1-6*d,d,{s:10,a:'left',c:'#6FD6FF'});
   const cy=(y1+y2)/2,hw=(x2-x1)*.45*v.L/0.3+20*d,a=-(90-v.th)*Math.PI/180*0;DH.line(c,W/2-hw,cy,W/2+hw,cy,d,'#F0C35A',4);if(v.I>0)DH.arrow(c,W/2+hw-30*d,cy,W/2+hw,cy,d,'#F0C35A',3);DH.txt(c,'I',W/2+hw+12*d,cy+4*d,d,{s:13,b:1,c:'#F0C35A'});
   if(F>0){const len=Math.min(H*.32,F/2*H*.32+8*d);DH.arrow(c,W/2,cy,W/2,cy-len,d,'#FF7FA8',4);DH.txt(c,'F',W/2+14*d,cy-len,d,{s:14,b:1,c:'#FF7FA8'})}
   DH.txt(c,'القاعدة الثالثة لليد اليمنى: الإبهام مع I، والأصابع مع B، وراحة اليد تدفع في اتجاه F',W/2,H*.93,d,{s:10,c:'#9FB3E0'})},
  read:v=>{const F=v.I*v.L*v.B*Math.sin(v.th*Math.PI/180);return `F = ILB sin θ = ${v.I} × ${f2(v.L,2)} × ${f2(v.B,1)} × ${f2(Math.sin(v.th*Math.PI/180),2)} = <b>${f2(F,3)} N</b>`},
  rec:v=>({I:v.I,L:v.L,B:v.B,th:v.th,F:v.I*v.L*v.B*Math.sin(v.th*Math.PI/180)}),cols:[['I (A)',r=>r.I],['L (m)',r=>f2(r.L,2)],['B (T)',r=>f2(r.B,1)],['θ',r=>r.th+'°'],['F (N)',r=>f2(r.F,3)]],xy:r=>[r.I,r.F,'L='+f2(r.L,2)+' B='+f2(r.B,1)+' θ='+r.th+'°'],xl:'I (A)',yl:'F (N)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = LB sin θ ≈ <b>${f2(m,3)} N/A</b>`},
 charge:{ctl:[{id:'p',l:'الجسيم',opt:[[1,'بروتون (+e)'],[-1,'إلكترون (−e)']],v:-1},{id:'v',l:'السرعة v',min:1,max:5,step:0.5,v:3,u:'×10⁶ m/s',dec:1},{id:'B',l:'المجال B',min:0.01,max:0.05,step:0.01,v:0.04,u:'T',dec:2}],anim:true,
  draw(c,v,W,H,d,t){for(let y=22*d;y<H*.85;y+=36*d)for(let x=22*d;x<W;x+=36*d)MG.dot(c,x,y,d,false,'rgba(111,214,255,.5)');
   const F=1.6e-19*v.v*1e6*v.B,x0=W*.12,y0=H*.45,s=((t*60)%((W*.75)))*1,k=v.p*(v.B/0.04)*(3/v.v)*2*H*.22/((W*.75)**2);c.strokeStyle=v.p>0?'#FF7FA8':'#6FD6FF';c.lineWidth=2*d;c.setLineDash([4*d,4*d]);c.beginPath();for(let x=0;x<=W*.75;x+=4){const y=y0-k*x*x*.5;c.lineTo(x0+x,y)}c.stroke();c.setLineDash([]);
   const y=y0-k*s*s*.5;DH.circ(c,x0+s,y,6*d,v.p>0?'#FF7FA8':'#6FD6FF');DH.txt(c,v.p>0?'+':'−',x0+s,y+4*d,d,{s:11,b:1,c:'#0B1736'});DH.arrow(c,x0+s,y,x0+s+26*d,y-k*s*26*d,d,'#F0C35A',2);DH.arrow(c,x0+s,y,x0+s,y-v.p*30*d,d,'#7BE495',2.5);
   DH.txt(c,'الأخضر: اتجاه القوة F، والأصفر: اتجاه السرعة v. المسار مبالغ فيه للتوضيح',W/2,H*.95,d,{s:10,c:'#9FB3E0'})},
  read:v=>{const F=1.6e-19*v.v*1e6*v.B;return `F = qvB = (1.60×10⁻¹⁹)(${f2(v.v,1)}×10⁶)(${f2(v.B,2)}) = <b>${f2(F*1e14,2)}×10⁻¹⁴ N</b><br>${v.p>0?'للشحنة الموجبة: الاتجاه حسب القاعدة الثالثة لليد اليمنى.':'للإلكترون: القوة <b>عكس</b> الاتجاه الذي تعطيه القاعدة الثالثة لليد اليمنى.'}`},
  rec:v=>({v:v.v,B:v.B,F:1.6e-19*v.v*1e6*v.B*1e14}),cols:[['v (×10⁶ m/s)',r=>f2(r.v,1)],['B (T)',r=>f2(r.B,2)],['F (×10⁻¹⁴ N)',r=>f2(r.F,2)]],xy:r=>[r.v,r.F,'B = '+f2(r.B,2)+' T'],xl:'v (×10⁶ m/s)',yl:'F (×10⁻¹⁴ N)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = qB، فالشحنة q ≈ <b>${f2(m*1e-14/1e6/parseFloat(g.split('= ')[1])*1e19,2)}×10⁻¹⁹ C</b>`},
 motor:{ctl:[{id:'I',l:'التيار I',min:0,max:5,step:0.5,v:2,u:'A',dec:1},{id:'cm',l:'عاكس التيار',opt:[[1,'موجود'],[0,'غير موجود']],v:1}],anim:true,
  draw(c,v,W,H,d,t,col,st){st.a=st.a||0.3;st.w=st.w||0;st.tp=st.tp||t;const dt=Math.min(.05,t-st.tp);st.tp=t;let s=Math.cos(st.a);if(v.cm)s=Math.abs(s)*1;const tq=v.I*s*3-st.w*.8;st.w+=tq*dt;st.a+=st.w*dt;
   const cx=W/2,cy=H*.42,R=Math.min(W*.22,H*.28);DH.rect(c,cx-R-60*d,cy-R*.8,40*d,R*1.6,'#E5484D');DH.txt(c,'N',cx-R-40*d,cy+5*d,d,{s:15,b:1,c:'#fff'});DH.rect(c,cx+R+20*d,cy-R*.8,40*d,R*1.6,'#4A90E2');DH.txt(c,'S',cx+R+40*d,cy+5*d,d,{s:15,b:1,c:'#fff'});
   for(let j=-1;j<=1;j++)DH.arrow(c,cx-R-16*d,cy+j*R*.5,cx+R+16*d,cy+j*R*.5,d,'rgba(111,214,255,.35)',1.2);
   const hx=R*Math.cos(st.a);c.strokeStyle='#F0C35A';c.lineWidth=4*d;c.strokeRect(cx-Math.abs(hx),cy-R*.6,Math.max(2*d,2*Math.abs(hx)),R*1.2);
   DH.txt(c,'سرعة الدوران ≈ '+f2(Math.abs(st.w)*60/(2*Math.PI),0)+' دورة/دقيقة (نسبية)',W/2,H*.86,d,{s:12,b:1,c:'#F0C35A'});DH.txt(c,v.cm?'عاكس التيار يعكس التيار في الملف كل نصف دورة، فيستمر الدوران':'من دون عاكس: يتأرجح الملف حول وضع الاتزان ولا يكمل الدورة',W/2,H*.95,d,{s:10,c:'#9FB3E0'})},
  read:v=>v.cm?'المحرك الكهربائي يحوّل الطاقة الكهربائية إلى طاقة حركية. زد التيار تزدد سرعة الدوران.':'من دون عاكس التيار تنعكس القوة على جانبي الملف بعد نصف دورة، فلا يكمل الملف دورته.'},
 galv:{ctl:[{id:'m',l:'التحويل إلى',opt:[[1,'أميتر (مجزئ تيار على التوازي)'],[2,'فولتمتر (مضاعف على التوالي)']],v:1},{id:'X',l:'أقصى قراءة مطلوبة',min:1,max:20,step:1,v:10,u:'A أو V'}],
  draw(c,v,W,H,d){const Rg=500,Ig=1e-4,cx=W/2,cy=H*.4;DH.rect(c,cx-50*d,cy-34*d,100*d,68*d,'#0B1736','#F0C35A');DH.txt(c,'G',cx,cy+6*d,d,{s:18,b:1,c:'#F0C35A'});DH.txt(c,'R_G = 500 Ω، I_G = 100 μA',cx,cy+56*d,d,{s:11});
   if(v.m==1){DH.line(c,cx-120*d,cy,cx-50*d,cy,d,'#C9D5F2',2);DH.line(c,cx+50*d,cy,cx+120*d,cy,d,'#C9D5F2',2);DH.line(c,cx-90*d,cy,cx-90*d,cy-70*d,d,'#C9D5F2',2);DH.line(c,cx+90*d,cy,cx+90*d,cy-70*d,d,'#C9D5F2',2);CK.res(c,cx-90*d,cy-70*d,cx+90*d,d,'#7BE495','مجزئ التيار R_s')}
   else{DH.line(c,cx+50*d,cy,cx+70*d,cy,d,'#C9D5F2',2);CK.res(c,cx+70*d,cy,cx+170*d,d,'#7BE495','المضاعف R_m');DH.line(c,cx-120*d,cy,cx-50*d,cy,d,'#C9D5F2',2)}},
  read:v=>{const Rg=500,Ig=1e-4;if(v.m==1){const Rs=Ig*Rg/(v.X-Ig);return `جهد الجلفانومتر عند أقصى انحراف: V = I_G R_G = 0.050 V<br>مجزئ التيار: R_s = V/(I − I_G) = <b>${(Rs*1000).toFixed(2)} mΩ</b> (صغيرة جدًا)`}const Rm=v.X/Ig-Rg;return `المقاومة الكلية = V/I_G = ${f2(v.X/Ig,0)} Ω<br>المضاعف: R_m = V/I_G − R_G = <b>${f2(Rm,0)} Ω</b> (كبيرة جدًا)`}}
};
// ---- b4-1 الحث الكهرومغناطيسي
const wave=(c,x0,y0,w,h,fn,d,cc,t0)=>{c.strokeStyle=cc;c.lineWidth=2*d;c.beginPath();for(let i=0;i<=w;i+=2){const y=y0-fn(i/w)*h;i?c.lineTo(x0+i,y):c.moveTo(x0+i,y)}c.stroke()};
LABS.induct={
 rod:{ctl:[{id:'v',l:'سرعة السلك v',min:0,max:10,step:1,v:7,u:'m/s'},{id:'B',l:'المجال B',min:0.02,max:0.10,step:0.02,v:0.08,u:'T',dec:2},{id:'L',l:'طول السلك L',min:0.10,max:0.50,step:0.10,v:0.20,u:'m',dec:2},{id:'th',l:'الزاوية بين v و B',min:0,max:90,step:15,v:90,u:'°'}],anim:true,
  draw(c,v,W,H,d,t,col,st){const x1=W*.12,x2=W*.88,yT=H*.2,yB=H*.2+H*.45*v.L/0.5+20*d,E=v.B*v.L*v.v*Math.sin(v.th*Math.PI/180),I=E/0.5;
   for(let y=H*.08;y<H*.82;y+=32*d)for(let x=x1;x<x2;x+=32*d)MG.dot(c,x,y,d,false,'rgba(111,214,255,.45)');
   DH.line(c,x1,yT,x2,yT,d,'#C9D5F2',3);DH.line(c,x1,yB,x2,yB,d,'#C9D5F2',3);CK.resV(c,x1,yT,yB,d,'#F0C35A','R');
   const span=x2-x1-60*d,px=x1+40*d+((t*v.v*18*d)%span);DH.line(c,px,yT-8*d,px,yB+8*d,d,'#FF7FA8',5);if(v.v>0)DH.arrow(c,px,(yT+yB)/2,px+40*d,(yT+yB)/2,d,'#7BE495',2.5);
   if(I>0)CK.flow(c,[[px,yB],[px,yT],[x1,yT],[x1,yB],[px,yB]],t,I*4,d);CK.meter(c,W*.5,H*.9,d,'A',f2(I,2)+' A');
   DH.txt(c,'القاعدة الرابعة لليد اليمنى: الإبهام مع v، والأصابع مع B، وراحة اليد في اتجاه التيار',W/2,H*.98,d,{s:10,c:'#9FB3E0'})},
  read:v=>{const E=v.B*v.L*v.v*Math.sin(v.th*Math.PI/180);return `EMF = BLv sin θ = <b>${f2(E,3)} V</b><br>مقاومة الدائرة 0.50 Ω، فالتيار I = EMF/R = <b>${f2(E/0.5,3)} A</b>`},
  rec:v=>({v:v.v,B:v.B,L:v.L,th:v.th,E:v.B*v.L*v.v*Math.sin(v.th*Math.PI/180)}),cols:[['v (m/s)',r=>r.v],['B (T)',r=>f2(r.B,2)],['L (m)',r=>f2(r.L,2)],['θ',r=>r.th+'°'],['EMF (V)',r=>f2(r.E,3)]],xy:r=>[r.v,r.E,'B='+f2(r.B,2)+' L='+f2(r.L,2)+' θ='+r.th+'°'],xl:'v (m/s)',yl:'EMF (V)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = BL sin θ ≈ <b>${f2(m,4)} V·s/m</b>`},
 faraday:{ctl:[{id:'m',l:'حركة المغناطيس',opt:[[1,'يقترب من الملف'],[0,'ساكن'],[-1,'يبتعد عن الملف']],v:1},{id:'s',l:'سرعة المغناطيس',min:1,max:5,step:1,v:3},{id:'N',l:'عدد لفات الملف',opt:[[10,'10'],[30,'30']],v:10}],anim:true,
  draw(c,v,W,H,d,t,col,st){const cx=W*.62,cy=H*.4,rh=H*.16;const ph=(t*v.s*.4)%1,pos=v.m==0?.5:(v.m>0?ph:1-ph);const mx=W*.08+pos*(cx-W*.08-90*d);
   const n=v.N==10?6:14;for(let i=0;i<n;i++){const x=cx+i*(110*d)/n;c.strokeStyle='#F0C35A';c.lineWidth=2*d;c.beginPath();c.ellipse(x,cy,5*d,rh,0,0,7);c.stroke()}
   MG.bar(c,mx,cy,90*d,24*d,0,d);const i=v.m*v.s*v.N/10*(0.3+pos);const gx=cx+55*d,gy=H*.82;DH.circ(c,gx,gy,34*d,'#0B1736','#F0C35A',d);const a=-Math.PI/2+Math.max(-1.2,Math.min(1.2,i*.12));DH.line(c,gx,gy,gx+28*d*Math.cos(a),gy+28*d*Math.sin(a),d,'#FF7FA8',2.5);DH.txt(c,'G',gx,gy+20*d,d,{s:11,c:'#F0C35A'});
   DH.line(c,cx,cy+rh,gx-20*d,gy-20*d,d,'#9FB3E0',1.2);DH.line(c,cx+110*d,cy+rh,gx+20*d,gy-20*d,d,'#9FB3E0',1.2);DH.txt(c,v.m==0?'لا تغير في المجال، فلا يتولد تيار':'المجال داخل الملف يتغير، فيتولد تيار حثي',W*.3,H*.82,d,{s:12,b:1,c:'#7BE495'})},
  read:v=>v.m==0?'المغناطيس ساكن: مؤشر الجلفانومتر عند الصفر.':`ينحرف المؤشر ${v.m>0?'إلى اليمين':'إلى اليسار (الاتجاه المعاكس)'}. زيادة السرعة أو عدد اللفات تزيد الانحراف.`},
 gen:{ctl:[{id:'Vm',l:'الجهد الأعظمي V_max',min:50,max:340,step:10,v:170,u:'V'},{id:'R',l:'مقاومة الحمل R',min:10,max:100,step:10,v:50,u:'Ω'},{id:'f',l:'سرعة الدوران',min:0.2,max:1.5,step:0.1,v:0.5,u:'دورة/ث',dec:1}],anim:true,
  draw(c,v,W,H,d,t){const cx=W*.17,R=Math.min(W*.08,H*.2),cy=H*.38,a=t*v.f*2*Math.PI;DH.rect(c,cx-R-36*d,cy-R,22*d,2*R,'#E5484D');DH.rect(c,cx+R+14*d,cy-R,22*d,2*R,'#4A90E2');DH.txt(c,'N',cx-R-25*d,cy+5*d,d,{s:12,b:1,c:'#fff'});DH.txt(c,'S',cx+R+25*d,cy+5*d,d,{s:12,b:1,c:'#fff'});
   const hx=R*Math.cos(a);c.strokeStyle='#F0C35A';c.lineWidth=3*d;c.strokeRect(cx-Math.abs(hx),cy-R*.7,Math.max(2*d,2*Math.abs(hx)),R*1.4);
   const gx=W*.4,gw=W*.56,gy=cy,gh=H*.28;DH.line(c,gx,gy,gx+gw,gy,d,'#2B3E70',1);const Ve=0.707;DH.line(c,gx,gy-gh*Ve,gx+gw,gy-gh*Ve,d,'#7BE495',1,[4,4]);DH.txt(c,'V_eff',gx+gw-6*d,gy-gh*Ve-5*d,d,{s:10,a:'right',c:'#7BE495'});
   wave(c,gx,gy,gw,gh,u=>Math.sin(2*Math.PI*(u*2-t*v.f)),d,'#F0C35A');wave(c,gx,H*.88,gw,gh*.5,u=>Math.sin(2*Math.PI*(u*2-t*v.f))**2,d,'#FF7FA8');DH.line(c,gx,H*.88-gh*.25,gx+gw,H*.88-gh*.25,d,'#FF7FA8',1,[4,4]);
   DH.txt(c,'الجهد V(t)',gx+gw/2,gy-gh-6*d,d,{s:10});DH.txt(c,'القدرة P(t)، والمتقطع متوسطها ½P_max',gx+gw/2,H*.88-gh*.5-6*d,d,{s:10,c:'#FF7FA8'})},
  read:v=>{const Ve=0.707*v.Vm,Im=v.Vm/v.R,Ie=0.707*Im;return `V_eff = 0.707 V_max = <b>${f2(Ve,0)} V</b>، و I_eff = 0.707 I_max = <b>${f2(Ie,2)} A</b><br>القدرة العظمى ${f2(v.Vm*Im,0)} W، ومتوسط القدرة P = ½P_max = <b>${f2(v.Vm*Im/2,0)} W</b>`},
  rec:v=>({Vm:v.Vm,Ve:0.707*v.Vm}),cols:[['V_max (V)',r=>r.Vm],['V_eff (V)',r=>f2(r.Ve,1)]],xy:r=>[r.Vm,r.Ve,'المولد'],xl:'V_max (V)',yl:'V_eff (V)',fit:'o',fitTxt:(m,b,g)=>`الميل ≈ <b>${f2(m,3)}</b> = 1/√2`}
};
// ---- b4-2 لنز والمحولات
LABS.lenz={
 lenz:{ctl:[{id:'p',l:'القطب المقابل للملف',opt:[[1,'الشمالي N'],[-1,'الجنوبي S']],v:1},{id:'m',l:'الحركة',opt:[[1,'يقترب'],[-1,'يبتعد']],v:1}],anim:true,
  draw(c,v,W,H,d,t){const cx=W*.6,cy=H*.42,rh=H*.17,ph=(t*.35)%1,pos=v.m>0?ph:1-ph,mx=W*.1+pos*(cx-W*.1-110*d);
   for(let i=0;i<7;i++){const x=cx+i*14*d;c.strokeStyle='#F0C35A';c.lineWidth=2*d;c.beginPath();c.ellipse(x,cy,5*d,rh,0,0,7);c.stroke()}
   MG.bar(c,mx,cy,90*d,24*d,v.p>0?0:Math.PI,d);const face=v.p*v.m;// face>0: coil face shows N (repel)
   DH.txt(c,face>0?'N':'S',cx-18*d,cy-rh-8*d,d,{s:18,b:1,c:face>0?'#E5484D':'#4A90E2'});DH.txt(c,'قطب الملف المتولد',cx-18*d,cy-rh-30*d,d,{s:10});
   DH.arrow(c,mx+(v.m>0?50:-50)*d,cy+30*d,mx+(v.m>0?90:-90)*d,cy+30*d,d,'#7BE495',2);DH.txt(c,'الحركة',mx+(v.m>0?70:-70)*d,cy+48*d,d,{s:10,c:'#7BE495'});
   DH.txt(c,v.m>0?'الملف يتنافر مع المغناطيس المقترب: يقاوم الزيادة في المجال':'الملف يجذب المغناطيس المبتعد: يقاوم النقصان في المجال',W/2,H*.88,d,{s:12,b:1,c:'#F0C35A'})},
  read:v=>`قانون لنز: المجال المغناطيسي الناشئ عن التيار الحثي يعاكس التغير في المجال الذي سبّبه.<br>طرف الملف المقابل للمغناطيس يصبح قطبًا <b>${v.p*v.m>0?'شماليًا':'جنوبيًا'}</b>.`},
 eddy:{ctl:[{id:'k',l:'الصفيحة المتأرجحة بين قطبي المغناطيس',opt:[[0,'من البلاستيك'],[1,'من الألومنيوم مُقطَّعة شقوقًا'],[2,'من الألومنيوم مصمتة']],v:2}],btn:'أطلق البندول',act(st){st.m.t0=null},onchange(st){st.m.t0=null},anim:true,
  draw(c,v,W,H,d,t,col,st){if(st.m.t0==null)st.m.t0=t;const tt=t-st.m.t0,g=[0.03,0.25,1.1][v.k],A=0.7*Math.exp(-g*tt),a=A*Math.cos(2.6*tt);const px=W/2,py=H*.08,Lr=H*.62;const bx=px+Lr*Math.sin(a),by=py+Lr*Math.cos(a);
   DH.rect(c,W/2-120*d,H*.6,50*d,H*.2,'#E5484D');DH.rect(c,W/2+70*d,H*.6,50*d,H*.2,'#4A90E2');DH.line(c,px,py,bx,by,d,'#C9D5F2',2);
   c.save();c.translate(bx,by);c.rotate(-a);DH.rect(c,-34*d,-10*d,68*d,40*d,v.k?'#B8C2D6':'#F4A6CD');if(v.k==1)for(let i=-2;i<=2;i++)DH.line(c,i*12*d,-4*d,i*12*d,30*d,d,'#0B1736',2);c.restore();
   DH.txt(c,'سعة التأرجح: '+f2(Math.abs(A)/0.7*100,0)+'%',W/2,H*.95,d,{s:13,b:1,c:'#F0C35A'})},
  read:v=>['البلاستيك عازل: لا تتولد فيه تيارات دوامية، فيتأرجح طويلًا.','الشقوق تقطع مسارات التيارات الدوامية فتضعف، ويقل الإخماد. ولهذا تُصنع قلوب المحولات من صفائح معزولة.','تتولد في الألومنيوم تيارات دوامية تعاكس الحركة (قانون لنز)، فيتوقف البندول سريعًا: هذا هو «التيار الدوامي المخامد».'][v.k]},
 self:{ctl:[{id:'L',l:'الملف',opt:[[0.02,'بلا قلب حديدي (حث صغير)'],[0.3,'بقلب حديدي (حث كبير)']],v:0.3}],btn:'أغلق المفتاح',act(st){st.m.t0=null},onchange(st){st.m.t0=null},anim:true,
  draw(c,v,W,H,d,t,col,st){if(st.m.t0==null)st.m.t0=t;const tt=t-st.m.t0,tau=v.L/0.1*0.3,I=1-Math.exp(-tt/tau);const cx=W*.25,cy=H*.4,g=Math.min(1,I);
   const gr=c.createRadialGradient(cx,cy,4,cx,cy,H*.3);gr.addColorStop(0,`rgba(255,240,170,${.85*g})`);gr.addColorStop(1,'rgba(255,240,170,0)');c.fillStyle=gr;c.fillRect(0,0,W*.5,H*.8);DH.circ(c,cx,cy,H*.09,`rgba(255,250,210,${.15+.85*g})`,'#C9D5F2',d);
   const gx=W*.55,gw=W*.4,gy=H*.75,gh=H*.5;DH.line(c,gx,gy,gx+gw,gy,d,'#2B3E70',1);DH.line(c,gx,gy,gx,gy-gh,d,'#2B3E70',1);c.strokeStyle='#F0C35A';c.lineWidth=2*d;c.beginPath();const T=6;for(let i=0;i<=gw;i+=2){const s=i/gw*T;if(s>tt)break;const y=gy-gh*(1-Math.exp(-s/tau));i?c.lineTo(gx+i,y):c.moveTo(gx+i,y)}c.stroke();
   DH.txt(c,'I(t)',gx+4*d,gy-gh-6*d,d,{s:11,a:'left'});DH.txt(c,'t',gx+gw,gy+14*d,d,{s:11});DH.txt(c,'التيار: '+f2(I*100,0)+'% من قيمته النهائية',W/2,H*.93,d,{s:13,b:1,c:'#F0C35A'})},
  read:v=>v.L>0.1?'القلب الحديدي يزيد الحث الذاتي، فتتولد قوة دافعة كهربائية عكسية أكبر تقاوم زيادة التيار، فيصل المصباح إلى أقصى إضاءته ببطء.':'الحث الذاتي صغير، فيصل التيار إلى قيمته النهائية بسرعة تقريبًا.'},
 trans:{ctl:[{id:'Np',l:'لفات الملف الابتدائي N_p',min:100,max:1000,step:100,v:500},{id:'Ns',l:'لفات الملف الثانوي N_s',min:50,max:2000,step:50,v:250},{id:'R',l:'مقاومة الحمل',min:10,max:200,step:10,v:60,u:'Ω'}],anim:true,
  draw(c,v,W,H,d,t){const Vp=120,Vs=Vp*v.Ns/v.Np,Is=Vs/v.R,Ip=Is*Vs/Vp;const x1=W*.3,x2=W*.7,y1=H*.15,y2=H*.7;c.strokeStyle='#6B7280';c.lineWidth=18*d;c.strokeRect(x1,y1,x2-x1,y2-y1);
   const coil=(x,n,cc)=>{const k=Math.max(3,Math.min(16,Math.round(n/60)));for(let i=0;i<k;i++){const y=y1+20*d+(y2-y1-40*d)*i/(k-1);c.strokeStyle=cc;c.lineWidth=2.5*d;c.beginPath();c.ellipse(x,y,16*d,4*d,0,0,7);c.stroke()}};coil(x1,v.Np,'#FF7FA8');coil(x2,v.Ns,'#7BE495');
   DH.txt(c,'الابتدائي',x1,y2+30*d,d,{s:12,b:1,c:'#FF7FA8'});DH.txt(c,'V_p = 120 V، I_p = '+f2(Ip,2)+' A',x1,y2+48*d,d,{s:11,c:'#FF7FA8'});DH.txt(c,'الثانوي',x2,y2+30*d,d,{s:12,b:1,c:'#7BE495'});DH.txt(c,'V_s = '+f2(Vs,1)+' V، I_s = '+f2(Is,2)+' A',x2,y2+48*d,d,{s:11,c:'#7BE495'});
   DH.txt(c,v.Ns>v.Np?'محول رافع':v.Ns<v.Np?'محول خافض':'نسبة 1:1',W/2,H*.07,d,{s:15,b:1,c:'#F0C35A'})},
  read:v=>{const Vs=120*v.Ns/v.Np,Is=Vs/v.R,Ip=Is*Vs/120;return `V_s/V_p = N_s/N_p ⇒ V_s = 120 × ${v.Ns}/${v.Np} = <b>${f2(Vs,1)} V</b><br>في المحول المثالي P_p = P_s: ${f2(120*Ip,1)} W = ${f2(Vs*Is,1)} W، و I_s/I_p = V_p/V_s`},
  rec:v=>({Np:v.Np,Ns:v.Ns,Vs:120*v.Ns/v.Np}),cols:[['N_p',r=>r.Np],['N_s',r=>r.Ns],['V_s (V)',r=>f2(r.Vs,1)]],xy:r=>[r.Ns,r.Vs,'N_p = '+r.Np],xl:'N_s',yl:'V_s (V)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = V_p/N_p ≈ <b>${f2(m,3)} V/لفة</b>`}
};
// ---- b5-1 تومسون ومطياف الكتلة
LABS.thomson={
 sel:{ctl:[{id:'v',l:'سرعة الإلكترونات v',min:1,max:5,step:0.5,v:2,u:'×10⁶ m/s',dec:1},{id:'B',l:'المجال المغناطيسي B',min:1,max:5,step:0.5,v:3,u:'mT',dec:1},{id:'E',l:'المجال الكهربائي E',min:0,max:25,step:0.5,v:4,u:'kN/C',dec:1}],anim:true,
  draw(c,v,W,H,d,t){const x0=W*.06,xp1=W*.3,xp2=W*.62,xs=W*.92,cy=H*.45;const Fe=v.E*1e3,Fb=v.v*1e6*v.B*1e-3,net=(Fe-Fb)/(Math.max(Fe,Fb)+1);// + up (toward + plate)
   DH.rect(c,x0-4*d,cy-14*d,20*d,28*d,'#6B7280');DH.txt(c,'المهبط',x0+6*d,cy+30*d,d,{s:9});DH.rect(c,xp1,cy-H*.22,xp2-xp1,6*d,'#FF7FA8');DH.txt(c,'+',xp1-8*d,cy-H*.2,d,{s:14,b:1,c:'#FF7FA8'});DH.rect(c,xp1,cy+H*.22-6*d,xp2-xp1,6*d,'#6FD6FF');DH.txt(c,'−',xp1-8*d,cy+H*.24,d,{s:14,b:1,c:'#6FD6FF'});
   for(let x=xp1+14*d;x<xp2;x+=30*d)for(let y=cy-H*.14;y<=cy+H*.15;y+=H*.14)MG.dot(c,x,y,d,false,'rgba(123,228,149,.5)');DH.line(c,xs,H*.08,xs,H*.82,d,'#F0C35A',4);
   const dy=-net*H*.3;c.strokeStyle='#6FD6FF';c.lineWidth=2.5*d;c.beginPath();c.moveTo(x0+16*d,cy);c.lineTo(xp1,cy);c.quadraticCurveTo((xp1+xp2)/2,cy,xp2,cy+dy*.45);c.lineTo(xs,cy+dy);c.stroke();
   const g=c.createRadialGradient(xs,cy+dy,1,xs,cy+dy,14*d);g.addColorStop(0,'rgba(180,255,190,1)');g.addColorStop(1,'rgba(180,255,190,0)');c.fillStyle=g;c.fillRect(xs-14*d,cy+dy-14*d,28*d,28*d);
   DH.txt(c,Math.abs(net)<0.02?'الحزمة لا تنحرف: qE = Bqv':(net>0?'القوة الكهربائية أكبر: تنحرف الحزمة نحو الصفيحة الموجبة':'القوة المغناطيسية أكبر: تنحرف الحزمة إلى أسفل'),W/2,H*.93,d,{s:12,b:1,c:Math.abs(net)<0.02?'#7BE495':'#F0C35A'})},
  read:v=>{const Fe=v.E*1e3*QE,Fb=v.v*1e6*v.B*1e-3*QE;return `القوة الكهربائية qE = ${f2(Fe*1e16,2)}×10⁻¹⁶ N، والمغناطيسية Bqv = ${f2(Fb*1e16,2)}×10⁻¹⁶ N<br>شرط الاتزان v = E/B ⇒ E المطلوب = <b>${f2(v.v*v.B,1)} kN/C</b>`},
  recL:'سجّل (عند الاتزان)',recNo:'لم تُسجَّل القراءة: الحزمة ما زالت تنحرف. اضبط E حتى تصبح مستقيمة (E = vB).',rec:v=>Math.abs(v.E-v.v*v.B)<0.26?{B:v.B,E:v.E,v:v.v}:null,cols:[['v (×10⁶ m/s)',r=>f2(r.v,1)],['B (mT)',r=>f2(r.B,1)],['E (kN/C)',r=>f2(r.E,1)]],xy:r=>[r.B,r.E,'v = '+f2(r.v,1)+'×10⁶ m/s'],xl:'B (mT)',yl:'E (kN/C)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = E/B = v ≈ <b>${f2(m,2)}×10⁶ m/s</b>`},
 circ:{ctl:[{id:'p',l:'الجسيم',opt:[[0,'إلكترون'],[1,'بروتون']],v:0},{id:'v',l:'السرعة v',min:1,max:8,step:1,v:2,u:'×10⁵ m/s'},{id:'B',l:'المجال B',opt:[[0.035,'3.5×10⁻² T'],[0.07,'7.0×10⁻² T'],[0.6,'0.60 T']],v:0.035}],
  draw(c,v,W,H,d){const m=v.p?1.67e-27:9.11e-31,r=m*v.v*1e5/(v.B*QE);for(let y=20*d;y<H*.86;y+=34*d)for(let x=20*d;x<W;x+=34*d)MG.dot(c,x,y,d,false,'rgba(111,214,255,.4)');
   const R=Math.max(6*d,H*.36*v.v/8);const cx=W*.5,cy=H*.45;DH.circ(c,cx,cy,R,null,v.p?'#FF7FA8':'#6FD6FF',d*1.5);DH.circ(c,cx,cy-R,6*d,v.p?'#FF7FA8':'#6FD6FF');DH.arrow(c,cx,cy-R,cx+(v.p?-1:1)*34*d,cy-R,d,'#F0C35A',2);DH.arrow(c,cx,cy-R,cx,cy-R+30*d,d,'#7BE495',2);
   DH.txt(c,'r = '+(r<0.01?f2(r*1000,2)+' mm':f2(r*100,2)+' cm')+' (مقياس الرسم يتغير مع الجسيم والمجال)',W/2,H*.93,d,{s:12,b:1,c:'#F0C35A'})},
  read:v=>{const m=v.p?1.67e-27:9.11e-31,r=m*v.v*1e5/(v.B*QE);return `Bqv = mv²/r ⇒ r = mv/(Bq) = <b>${r<0.01?f2(r*1000,3)+' mm':f2(r*100,3)+' cm'}</b><br>q/m = v/(Br) = ${fmtE(QE/m)} C/kg`},
  rec:v=>{const m=v.p?1.67e-27:9.11e-31;return{p:v.p,B:v.B,v:v.v,r:m*v.v*1e5/(v.B*QE)*1000}},cols:[['الجسيم',r=>r.p?'بروتون':'إلكترون'],['B (T)',r=>r.B],['v (×10⁵ m/s)',r=>r.v],['r (mm)',r=>f2(r.r,3)]],xy:r=>[r.v,r.r,(r.p?'بروتون':'إلكترون')+'، B = '+r.B+' T'],xl:'v (×10⁵ m/s)',yl:'r (mm)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل = m/(Bq)، فنصف القطر يتناسب طرديًا مع السرعة`},
 ms:{ctl:[{id:'el',l:'العنصر',opt:[['Ne','النيون (20، 22)'],['Cr','الكروم (50، 52، 53، 54)']],v:'Ne'},{id:'V',l:'فرق جهد التسريع V',min:100,max:1000,step:100,v:500,u:'V'},{id:'B',l:'المجال B',min:0.05,max:0.30,step:0.05,v:0.15,u:'T',dec:2}],
  draw(c,v,W,H,d){const iso=v.el=='Ne'?[[20,'#FFE08A'],[22,'#FF7FA8']]:[[50,'#6FD6FF'],[52,'#FFE08A'],[53,'#7BE495'],[54,'#FF7FA8']];const u=1.6605e-27,sx=W*.12,sy=H*.82;const rs=iso.map(([A])=>Math.sqrt(2*A*u*v.V/QE)/v.B);const rmax=Math.sqrt(2*iso[iso.length-1][0]*u*1000/QE)/v.B,k=Math.min(W*.4,H*.72)/rmax;
   DH.rect(c,0,sy,W,4*d,'#9FB3E0');DH.txt(c,'الفيلم الحساس',W*.8,sy+18*d,d,{s:10});DH.rect(c,sx-10*d,sy,20*d,H*.12,'#6B7280');DH.txt(c,'مصدر الأيونات',sx,H*.99,d,{s:9});
   iso.forEach(([A,cc],i)=>{const R=rs[i]*k;c.strokeStyle=cc;c.lineWidth=2*d;c.beginPath();c.arc(sx+R,sy,R,Math.PI,2*Math.PI);c.stroke();DH.circ(c,sx+2*R,sy,4*d,cc);DH.txt(c,String(A),sx+2*R,sy-8*d-(i%2)*12*d,d,{s:10,b:1,c:cc})})},
  read:v=>{const iso=v.el=='Ne'?[20,22]:[50,52,53,54],u=1.6605e-27;return 'r = (1/B)√(2mV/q):<br>'+iso.map(A=>`${A}: r = <b>${f2(Math.sqrt(2*A*u*v.V/QE)/v.B*100,2)} cm</b>`).join('، ')+'<br>q/m = 2V/(B²r²)'},
  rec:v=>{const u=1.6605e-27,A=v.el=='Ne'?20:52;return{el:v.el,A,V:v.V,B:v.B,r:Math.sqrt(2*A*u*v.V/QE)/v.B*100}},cols:[['النظير',r=>(r.el=='Ne'?'نيون-':'كروم-')+r.A],['V (V)',r=>r.V],['B (T)',r=>f2(r.B,2)],['r (cm)',r=>f2(r.r,2)],['r² (cm²)',r=>f2(r.r*r.r,1)]],xy:r=>[r.V,r.r*r.r,(r.el=='Ne'?'نيون-':'كروم-')+r.A+'، B = '+f2(r.B,2)+' T'],xl:'V (V)',yl:'r² (cm²)',fit:'o',fitTxt:(m,b,g)=>{const B=parseFloat(g.split('B = ')[1]);const qm=2/(B*B*m*1e-4);return `${g}: الميل = 2/(B²·q/m)، فـ q/m ≈ <b>${(qm/1e6).toFixed(2)}×10⁶ C/kg</b>`}}
};
// ---- b5-2 الموجات الكهرومغناطيسية
const BANDS=[[1e8,'راديو FM'],[1e10,'ميكروويف'],[3e13,'تحت الحمراء'],[5.5e14,'ضوء مرئي'],[1.5e15,'فوق البنفسجية'],[3e17,'أشعة سينية'],[3e19,'أشعة جاما']];
const fmtE=x=>{const e=Math.floor(Math.log10(x)),m=x/10**e;return f2(m,2)+'×10'+String(e).split('').map(ch=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(ch)]||'⁻').join('')};
LABS.emw={
 wave:{ctl:[{id:'b',l:'نوع الموجة',opt:BANDS.map((b,i)=>[i,b[1]]),v:0}],anim:true,
  draw(c,v,W,H,d,t){const x0=W*.06,x1=W*.94,cy=H*.38,A=H*.2;DH.line(c,x0,cy,x1,cy,d,'#2B3E70',1);for(let x=x0;x<x1;x+=6*d){const ph=2*Math.PI*((x-x0)/(W*.3)-t*.5),e=Math.sin(ph);DH.line(c,x,cy,x,cy-e*A,d,'rgba(255,127,168,.8)',1.4);const bx=e*A*.5;DH.line(c,x,cy,x+bx*.5,cy+bx*.35,d,'rgba(111,214,255,.8)',1.4)}
   DH.txt(c,'E',x0+8*d,cy-A-6*d,d,{s:13,b:1,c:'#FF7FA8'});DH.txt(c,'B',x0+30*d,cy+A*.5,d,{s:13,b:1,c:'#6FD6FF'});DH.arrow(c,x1-60*d,cy+A+14*d,x1,cy+A+14*d,d,'#F0C35A',2);DH.txt(c,'c',x1-30*d,cy+A+30*d,d,{s:12,c:'#F0C35A'});
   const sy=H*.86,sw=x1-x0;for(let i=0;i<sw;i+=2){const lf=8+12*i/sw;const f=10**lf;c.fillStyle=f>4e14&&f<7.5e14?wlCol(3e17/f):`hsl(${220-i/sw*200},40%,${30+i/sw*15}%)`;c.fillRect(x0+i,sy,2,12*d)}const f=BANDS[v.b][0],px=x0+sw*(Math.log10(f)-8)/12;DH.arrow(c,px,sy-22*d,px,sy-2*d,d,'#F0C35A',2);DH.txt(c,'طول موجي أكبر ←',x1,sy+28*d,d,{s:9,a:'right',c:'#9FB3E0'});DH.txt(c,'→ تردد أكبر',x0,sy+28*d,d,{s:9,a:'left',c:'#9FB3E0'})},
  read:v=>{const f=BANDS[v.b][0],l=3e8/f;return `التردد f = ${fmtE(f)} Hz<br>λ = c/f = <b>${l>=1?f2(l,2)+' m':l>=1e-3?f2(l*1e3,2)+' mm':l>=1e-6?f2(l*1e6,2)+' μm':l>=1e-9?f2(l*1e9,1)+' nm':fmtE(l)+' m'}</b>`},
  rec:v=>{const f=BANDS[v.b][0];return{n:BANDS[v.b][1],f,l:3e8/f}},cols:[['الموجة',r=>r.n],['f (Hz)',r=>fmtE(r.f)],['λ (m)',r=>fmtE(r.l)],['λf (m/s)',r=>fmtE(r.l*r.f)]],xy:r=>[Math.log10(r.f),Math.log10(r.l),'الموجات'],xl:'log f',yl:'log λ',fit:'l',fitTxt:(m,b,g)=>`الميل ≈ ${f2(m,2)}: كلما زاد التردد قلّ الطول الموجي، و λf = 10^${f2(b,2)} ≈ <b>${fmtE(10**b)} m/s</b> = c`},
 diel:{ctl:[{id:'K',l:'ثابت العزل الكهربائي النسبي K',min:1,max:4,step:0.01,v:1.77,dec:2}],anim:true,
  draw(c,v,W,H,d,t){const x0=W*.06,x1=W*.94,mid=W*.4,cy=H*.42,A=H*.13,n=Math.sqrt(v.K);DH.rect(c,mid,H*.12,x1-mid,H*.6,'rgba(111,214,255,'+(0.06*n)+')','#2B3E70');DH.txt(c,'الفراغ K = 1',(x0+mid)/2,H*.1,d,{s:11});DH.txt(c,'العازل K = '+f2(v.K,2),(mid+x1)/2,H*.1,d,{s:11,c:'#6FD6FF'});
   const lam=W*.18;c.strokeStyle='#FF7FA8';c.lineWidth=2*d;c.beginPath();for(let x=x0;x<=x1;x+=2){const ph=x<mid?(x-x0)/lam:(mid-x0)/lam+(x-mid)/(lam/n);const y=cy-A*Math.sin(2*Math.PI*(ph-t*.6));x==x0?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();
   DH.txt(c,'الطول الموجي يقصر في العازل لأن السرعة تقل والتردد ثابت',W/2,H*.9,d,{s:11,c:'#9FB3E0'})},
  read:v=>`v = c/√K = 3.00×10⁸ ÷ √${f2(v.K,2)} = <b>${f2(3/Math.sqrt(v.K),2)}×10⁸ m/s</b>`,
  rec:v=>({K:v.K,v:3/Math.sqrt(v.K)}),cols:[['K',r=>f2(r.K,2)],['1/√K',r=>f2(1/Math.sqrt(r.K),3)],['v (×10⁸ m/s)',r=>f2(r.v,3)]],xy:r=>[1/Math.sqrt(r.K),r.v,'العوازل'],xl:'1/√K',yl:'v (×10⁸ m/s)',fit:'o',fitTxt:(m,b,g)=>`الميل = سرعة الضوء في الفراغ c ≈ <b>${f2(m,2)}×10⁸ m/s</b>`},
 ant:{ctl:[{id:'f',l:'تردد المحطة f',min:50,max:600,step:10,v:100,u:'MHz'},{id:'L',l:'طول الهوائي L',min:0.10,max:3.00,step:0.05,v:1.00,u:'m',dec:2},{id:'o',l:'اتجاه الهوائي',opt:[[1,'موازٍ للمجال الكهربائي'],[0,'عمودي على المجال الكهربائي']],v:1}],anim:true,
  draw(c,v,W,H,d,t){const lam=300/v.f,r=v.L/(lam/2),S=v.o*1/(1+((r-1)/0.12)**2);const ax=W*.25,ay=H*.45,len=Math.min(H*.6,H*.2*v.L);
   if(v.o)DH.line(c,ax,ay-len/2,ax,ay+len/2,d,'#F0C35A',5);else DH.line(c,ax-len/2,ay,ax+len/2,ay,d,'#F0C35A',5);for(let k=0;k<5;k++){const x=W*.45+k*W*.1,e=Math.sin(2*Math.PI*(k*.25-t*.8));DH.arrow(c,x,ay,x,ay-e*H*.15,d,'rgba(255,127,168,.8)',2)}DH.txt(c,'المجال الكهربائي للموجة رأسي',W*.7,H*.12,d,{s:10,c:'#FF7FA8'});
   DH.bar(c,W*.9,H*.2,16*d,H*.5,S,'#7BE495',d,'الإشارة');DH.txt(c,'λ/2 = '+f2(lam/2,2)+' m',ax,H*.9,d,{s:13,b:1,c:'#F0C35A'})},
  read:v=>{const lam=300/v.f;return `λ = c/f = ${f2(lam,2)} m، وأفضل طول للهوائي L = λ/2 = <b>${f2(lam/2,2)} m</b>${v.o?'':'<br>الهوائي عمودي على المجال الكهربائي: لا تتسارع إلكتروناته على طوله، فالإشارة ضعيفة جدًا.'}`},
  recNo:'لم تُسجَّل القراءة: أدر الهوائي موازيًا للمجال الكهربائي أولًا.',rec:v=>v.o?{f:v.f,L:v.L,S:1/(1+((v.L/(150/v.f)-1)/0.12)**2)}:null,cols:[['f (MHz)',r=>r.f],['L (m)',r=>f2(r.L,2)],['شدة الإشارة',r=>f2(r.S*100,0)+'%']],xy:r=>[r.L,r.S*100,'f = '+r.f+' MHz'],xl:'L (m)',yl:'شدة الإشارة (%)'}
};
// ---- b6-1 النموذج الجسيمي للموجات
const planck=(f,T)=>f**3/(Math.exp(4.8e-11*f/T)-1);// h/k = 4.8e-11 s·K
const METALS={Na:[1240/536,'الصوديوم'],X:[4.50,'فلز دالة شغله 4.50 eV']};
LABS.quantum={
 body:{ctl:[{id:'T',l:'درجة حرارة الجسم T',min:3000,max:9000,step:500,v:5500,u:'K'}],
  draw(c,v,W,H,d){const x0=W*.12,x1=W*.94,y0=H*.8,y1=H*.1,fmax=2e15,Tm=9000,pmax=planck(5.88e10*Tm,Tm);DH.line(c,x0,y0,x1,y0,d,'#9FB3E0',1);DH.line(c,x0,y0,x0,y1,d,'#9FB3E0',1);
   const vx0=x0+(x1-x0)*4e14/fmax,vx1=x0+(x1-x0)*7.5e14/fmax;for(let x=vx0;x<vx1;x+=2){const f=fmax*(x-x0)/(x1-x0);c.fillStyle=wlCol(3e17/f,.35);c.fillRect(x,y1,2,y0-y1)}
   [[3000,'rgba(201,213,242,.35)'],[6000,'rgba(201,213,242,.35)'],[v.T,'#F0C35A']].forEach(([T,cc],k)=>{c.strokeStyle=cc;c.lineWidth=(k==2?2.5:1)*d;c.beginPath();for(let x=x0;x<=x1;x+=2){const f=fmax*(x-x0)/(x1-x0)+1e10,y=y0-(y0-y1)*planck(f,T)/pmax;x==x0?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()});
   const fp=5.88e10*v.T,px=x0+(x1-x0)*fp/fmax;DH.line(c,px,y0,px,y1,d,'#FF7FA8',1,[4,4]);DH.txt(c,'التردد (Hz)',(x0+x1)/2,y0+18*d,d,{s:10});DH.txt(c,'شدة الإشعاع',x0+4*d,y1-6*d,d,{s:10,a:'left'});
   const g=Math.min(1,(v.T-2500)/5000),r=255,gg=Math.round(120+135*g),b=Math.round(40+215*Math.max(0,g-.3)/.7);DH.circ(c,W*.85,H*.22,18*d,`rgb(${r},${gg},${b})`);DH.txt(c,'لون التوهج',W*.85,H*.22+32*d,d,{s:9})},
  read:v=>`يزداد تردد قمة الطيف بارتفاع درجة الحرارة، وتزداد القدرة الكلية المنبعثة كثيرًا (تتناسب مع T⁴).<br>القدرة الكلية نسبةً إلى 5500 K: <b>${f2((v.T/5500)**4,2)}</b> مرة. للاستزادة (ليس في الكتاب): f_قمة ≈ 5.88×10¹⁰ T = ${fmtE(5.88e10*v.T)} Hz`,
  rec:v=>({T:v.T,fp:5.88e10*v.T/1e14,P:(v.T/5500)**4}),cols:[['T (K)',r=>r.T],['f_قمة (×10¹⁴ Hz)',r=>f2(r.fp,2)],['القدرة النسبية',r=>f2(r.P,2)]],xy:r=>[r.T,r.fp,'الجسم المتوهج'],xl:'T (K)',yl:'f_قمة (×10¹⁴ Hz)',fit:'o',fitTxt:(m,b,g)=>`تردد القمة يتناسب طرديًا مع درجة الحرارة المطلقة.`},
 photo:{ctl:[{id:'M',l:'فلز المهبط',opt:Object.entries(METALS).map(([k,x])=>[k,x[1]]),v:'Na'},{id:'L',l:'الطول الموجي للضوء الساقط λ',min:150,max:700,step:2,v:348,u:'nm'},{id:'I',l:'شدة الضوء',min:1,max:5,step:1,v:3}],anim:true,
  draw(c,v,W,H,d,t){const Wf=METALS[v.M][0],E=1240/v.L,KE=E-Wf,cx=W*.22,cy=H*.45;const col=v.L>=380&&v.L<=750?wlCol(v.L):(v.L<380?'#B48CFF':'#8B0000');
   DH.rect(c,cx-8*d,cy-H*.25,16*d,H*.5,'#9FB3E0');DH.txt(c,'المهبط',cx,cy+H*.25+16*d,d,{s:10});DH.rect(c,W*.8,cy-H*.25,10*d,H*.5,'#6B7280');DH.txt(c,'المصعد',W*.8+5*d,cy+H*.25+16*d,d,{s:10});
   for(let k=0;k<v.I*2;k++){const ph=((t*1.2+k/(v.I*2))%1),x=W*.02+ph*(cx-W*.02),y=cy-H*.2+k*H*.4/(v.I*2);const wv=8*d;c.strokeStyle=col;c.lineWidth=2*d;c.beginPath();for(let s=-wv*2;s<=0;s+=2)c.lineTo(x+s,y-s*.3+3*d*Math.sin(s/3));c.stroke()}
   if(KE>0){const sp=Math.sqrt(KE)*.5;for(let k=0;k<v.I*2;k++){const ph=((t*sp+k/(v.I*2))%1),x=cx+8*d+ph*(W*.8-cx-8*d),y=cy-H*.18+k*H*.36/(v.I*2);DH.circ(c,x,y,4*d,'#6FD6FF')}}
   DH.txt(c,'طاقة الفوتون hf = '+f2(E,2)+' eV',W*.5,H*.08,d,{s:12,b:1,c:'#F0C35A'});DH.txt(c,KE>0?'تتحرر إلكترونات: KE = '+f2(KE,2)+' eV':'لا تتحرر إلكترونات مهما زادت الشدة (التردد أقل من تردد العتبة)',W*.5,H*.92,d,{s:12,b:1,c:KE>0?'#7BE495':'#FF7FA8'})},
  read:v=>{const Wf=METALS[v.M][0],E=1240/v.L,KE=E-Wf,f=3e17/v.L;return `دالة الشغل hf₀ = ${f2(Wf,2)} eV، وطول موجة العتبة λ₀ = 1240/hf₀ = ${f2(1240/Wf,0)} nm<br>E = 1240/λ = ${f2(E,2)} eV، و KE = hf − hf₀ = <b>${KE>0?f2(KE,2)+' eV':'لا انبعاث'}</b>${KE>0?`، وجهد الإيقاف V₀ = <b>${f2(KE,2)} V</b>`:''}<br>التردد f = ${fmtE(f)} Hz`},
  rec:v=>{const Wf=METALS[v.M][0],KE=1240/v.L-Wf;return KE>0?{M:v.M,f:3e17/v.L/1e14,KE}:null},recL:'سجّل (عند انبعاث إلكترونات)',recNo:'لم تُسجَّل القراءة: لا تتحرر إلكترونات عند هذا الطول الموجي.',cols:[['الفلز',r=>METALS[r.M][1]],['f (×10¹⁴ Hz)',r=>f2(r.f,2)],['KE (eV)',r=>f2(r.KE,2)]],xy:r=>[r.f,r.KE,METALS[r.M][1]],xl:'f (×10¹⁴ Hz)',yl:'KE (eV)',fit:'l',fitTxt:(m,b,g)=>`${g}: الميل = h ≈ <b>${f2(m/1e14*1e15,2)}×10⁻¹⁵ eV·s</b> (= ${f2(m/1e14*1.602e-19*1e34,2)}×10⁻³⁴ J·s)، وتردد العتبة f₀ = ${f2(-b/m,2)}×10¹⁴ Hz`},
 compton:{ctl:[{id:'a',l:'زاوية تشتت الفوتون θ',min:0,max:180,step:15,v:90,u:'°'}],anim:true,
  draw(c,v,W,H,d,t){const cx=W*.45,cy=H*.45,ph=(t*.4)%1,a=v.a*Math.PI/180;const l0=0.0710,dl=0.002426*(1-Math.cos(a));
   const sq=(x1,y1,x2,y2,lam,cc)=>{const L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;c.strokeStyle=cc;c.lineWidth=2*d;c.beginPath();for(let s=0;s<=L;s+=2){const o=6*d*Math.sin(s/(lam*120*d));c.lineTo(x1+ux*s-uy*o,y1+uy*s+ux*o)}c.stroke()};
   DH.txt(c,'هدف الجرافيت',cx,cy+60*d,d,{s:10});DH.rect(c,cx-20*d,cy-40*d,40*d,80*d,'rgba(107,114,128,.4)');
   if(ph<.5){const x=W*.04+(cx-W*.04)*ph*2;sq(W*.04,cy,x,cy,l0,'#FF7FA8')}else{const s=(ph-.5)*2,R=W*.38;sq(W*.04,cy,cx,cy,l0,'rgba(255,127,168,.25)');sq(cx,cy,cx+R*s*Math.cos(a),cy-R*s*Math.sin(a),l0+dl*8,'#B48CFF');const be=Math.atan2(Math.sin(a),(1-Math.cos(a))+.3);DH.circ(c,cx+R*.6*s*Math.cos(-be),cy-R*.6*s*Math.sin(-be),6*d,'#6FD6FF')}
   DH.txt(c,'الفوتون المشتت طوله الموجي أكبر (طاقته وزخمه أقل)',W/2,H*.93,d,{s:12,b:1,c:'#F0C35A'})},
  read:v=>{const dl=0.002426*(1-Math.cos(v.a*Math.PI/180));return `يفقد الفوتون جزءًا من طاقته وزخمه (p = h/λ) لصالح الإلكترون، كتصادم كرتي بلياردو، فيزداد طوله الموجي.<br>للاستزادة (ليس في الكتاب): Δλ = (h/mc)(1 − cos θ) = <b>${f2(dl*1000,2)} pm</b>`}}
};
// ---- b6-2 موجات المادة
const HP=6.63e-34,ME=9.11e-31,MP=1.67e-27;
LABS.matter={
 db:{ctl:[{id:'p',l:'الجسيم',opt:[[0,'إلكترون'],[1,'بروتون']],v:0},{id:'V',l:'فرق جهد التسريع V',min:25,max:500,step:25,v:75,u:'V'}],
  draw(c,v,W,H,d){const m=v.p?MP:ME,vel=Math.sqrt(2*QE*v.V/m),lam=HP/(m*vel);const cx=W*.1,cy=H*.45,L=W*.8,n=Math.max(2,Math.min(40,6*(lam/1.4e-10)));c.strokeStyle=v.p?'#FF7FA8':'#6FD6FF';c.lineWidth=2*d;c.beginPath();for(let x=0;x<=L;x+=2){const y=cy-H*.12*Math.exp(-(((x-L*.5)/(L*.3))**2))*Math.sin(2*Math.PI*x/(L/n*2/1));x?c.lineTo(cx+x,y):c.moveTo(cx+x,y)}c.stroke();
   DH.txt(c,'λ = '+(lam*1e9>=0.01?f2(lam*1e9,3)+' nm':f2(lam*1e12,3)+' pm'),W/2,H*.8,d,{s:16,b:1,c:'#F0C35A'});DH.txt(c,'موجة المادة المصاحبة للجسيم (الرسم توضيحي)',W/2,H*.92,d,{s:10,c:'#9FB3E0'})},
  read:v=>{const m=v.p?MP:ME,vel=Math.sqrt(2*QE*v.V/m),lam=HP/(m*vel);return `KE = qV = ½mv² ⇒ v = ${fmtE(vel)} m/s<br>λ = h/(mv) = <b>${fmtE(lam)} m</b>`},
  rec:v=>{const m=v.p?MP:ME,lam=HP/(m*Math.sqrt(2*QE*v.V/m));return{p:v.p,V:v.V,l:lam*1e12}},cols:[['الجسيم',r=>r.p?'بروتون':'إلكترون'],['V (V)',r=>r.V],['1/√V',r=>f2(1/Math.sqrt(r.V),3)],['λ (pm)',r=>f2(r.l,2)]],xy:r=>[1/Math.sqrt(r.V),r.l,r.p?'بروتون':'إلكترون'],xl:'1/√V (V^-½)',yl:'λ (pm)',fit:'o',fitTxt:(m,b,g)=>`${g}: λ يتناسب عكسيًا مع √V؛ الميل ≈ ${f2(m,1)} pm·V^½`},
 slit:{ctl:[{id:'V',l:'فرق جهد تسريع الإلكترونات',min:25,max:400,step:25,v:100,u:'V'},{id:'r',l:'معدل وصول الإلكترونات',min:1,max:20,step:1,v:8}],btn:'ابدأ من جديد',act(st){st.m.h=[]},onchange(st){st.m.h=[]},anim:true,
  draw(c,v,W,H,d,t,col,st){st.m.h=st.m.h||[];const lam=HP/Math.sqrt(2*ME*QE*v.V),sp=Math.max(.08,Math.min(.5,.22*lam/1.23e-10));const sx=W*.85,dy=H*.75;
   DH.rect(c,W*.35,H*.08,6*d,H*.34,'#9FB3E0');DH.rect(c,W*.35,H*.46,6*d,H*.08,'#9FB3E0');DH.rect(c,W*.35,H*.58,6*d,H*.34,'#9FB3E0');DH.txt(c,'شقّان',W*.35,H*.05,d,{s:10});DH.line(c,sx,H*.06,sx,H*.94,d,'#F0C35A',3);
   for(let k=0;k<v.r;k++){if(st.m.h.length>4000)break;let y;for(let tries=0;tries<20;tries++){y=(Math.random()-.5)*1.6;const env=Math.exp(-((y/.55)**2)),I=env*Math.cos(Math.PI*y/sp)**2;if(Math.random()<I)break}st.m.h.push(y)}
   c.fillStyle='#6FD6FF';st.m.h.forEach((y,i)=>{c.fillRect(sx-14*d+((i*37)%28)*d,H/2+y*H*.42,2*d,2*d)});if(st.m.h.length>200){const nb=60,bins=new Array(nb).fill(0);st.m.h.forEach(y=>{const b=Math.floor((y+.8)/1.6*nb);if(b>=0&&b<nb)bins[b]++});const mx=Math.max(...bins);c.strokeStyle='#F0C35A';c.lineWidth=1.5*d;c.beginPath();bins.forEach((n,b)=>{const y=H/2+((b+.5)/nb*1.6-.8)*H*.42,x=sx+8*d+n/mx*W*.1;b?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()}DH.txt(c,'عدد الإلكترونات: '+st.m.h.length,W*.6,H*.97,d,{s:11,c:'#6FD6FF'})},
  read:v=>{const lam=HP/Math.sqrt(2*ME*QE*v.V);return `كل إلكترون يصل نقطةً واحدة كالجسيم، لكن تجمّع النقاط يرسم نمط تداخل كالموجة: الطبيعة المزدوجة.<br>λ = h/(mv) = ${f2(lam*1e12,1)} pm؛ وزيادة الجهد تقصّر الطول الموجي فتتقارب الهدب.`}},
 heis:{ctl:[{id:'w',l:'عرض الشق Δx',min:1,max:10,step:1,v:5,u:'وحدة'}],anim:true,
  draw(c,v,W,H,d,t){const cx=W*.4,cy=H*.48,half=v.w*H*.035;DH.rect(c,cx,H*.06,6*d,cy-half-H*.06,'#9FB3E0');DH.rect(c,cx,cy+half,6*d,H*.94-cy-half,'#9FB3E0');const spread=Math.min(1.2,0.9/v.w);
   for(let k=0;k<30;k++){const ph=((t*.5+k/30)%1);if(ph<.45){const x=W*.05+(cx-W*.05)*ph/.45;DH.circ(c,x,cy+(((k*13)%9)-4)/4*half*.8,2.5*d,'#6FD6FF')}else{const s=(ph-.45)/.55,ang=(((k*7)%11)-5)/5*spread,yy=cy+(((k*13)%9)-4)/4*half*.8;DH.circ(c,cx+s*W*.55*Math.cos(ang),yy+s*W*.55*Math.sin(ang),2.5*d,'#6FD6FF')}}
   DH.txt(c,'Δx صغير ⇒ انتشار زخم أكبر Δp',W*.7,H*.95,d,{s:12,b:1,c:'#F0C35A'})},
  read:v=>`كلما ضاق الشق (زادت دقة تحديد الموقع) انتشرت الجسيمات أكثر بعده (زاد عدم التحديد في الزخم). هذا جوهر مبدأ عدم التحديد لهيزنبرج.`}
};
// ---- b7-1 نموذج بور
const EN=n=>-13.6/(n*n);
const SER={1:'سلسلة ليمان (فوق بنفسجية)',2:'سلسلة بالمر (مرئية في معظمها)',3:'سلسلة باشن (تحت حمراء)'};
LABS.bohr={
 ruth:{ctl:[{id:'m',l:'نموذج الذرة',opt:[[1,'نموذج رذرفورد (نواة صغيرة)'],[0,'نموذج تومسون (شحنة موزعة)']],v:1}],btn:'أعد العد',act(st){st.m.p=[];st.m.n=0;st.m.big=0},onchange(st){st.m.p=[];st.m.n=0;st.m.big=0},anim:true,
  draw(c,v,W,H,d,t,col,st){st.m.p=st.m.p||[];st.m.n=st.m.n||0;st.m.big=st.m.big||0;const cx=W*.55,cy=H*.48,sc=H*.42;
   if(v.m)DH.circ(c,cx,cy,4*d,'#F0C35A');else DH.circ(c,cx,cy,sc*.6,'rgba(240,195,90,.15)','rgba(240,195,90,.4)',d);DH.txt(c,v.m?'النواة':'شحنة موجبة موزعة',cx,cy+(v.m?20*d:sc*.6+14*d),d,{s:10,c:'#F0C35A'});
   if(Math.random()<.5){const b=(Math.random()*2-1);st.m.p.push({x:-1.3,y:b,vx:1,vy:0})}
   const dt=.03;st.m.p.forEach(p=>{if(v.m){for(let k=0;k<6;k++){const r2=p.x*p.x+p.y*p.y+1e-4,r=Math.sqrt(r2),F=0.0005/r2;p.vx+=F*p.x/r*dt*20;p.vy+=F*p.y/r*dt*20;p.x+=p.vx*dt/6*3;p.y+=p.vy*dt/6*3}}else{p.x+=p.vx*dt*3;p.y+=(Math.random()-.5)*.002}});
   st.m.p=st.m.p.filter(p=>{const out=Math.abs(p.x)>1.4||Math.abs(p.y)>1.2;if(out){st.m.n++;if(p.vx<0)st.m.big++}return !out});
   st.m.p.forEach(p=>DH.circ(c,cx+p.x*sc,cy+p.y*sc,2.5*d,'#FF7FA8'));DH.txt(c,'جسيمات ألفا: '+st.m.n+'، المرتدة إلى الخلف: '+st.m.big,W/2,H*.96,d,{s:12,b:1,c:'#F0C35A'})},
  read:v=>v.m?'معظم جسيمات ألفا تعبر دون انحراف تقريبًا لأن معظم حجم الذرة فراغ، وقليل منها يرتد بزاوية كبيرة لاقترابه من نواة صغيرة جدًا موجبة الشحنة. (المحاكاة نوعية: القوة فيها مبسطة، فالنسب لا تطابق تجربة رذرفورد الحقيقية حيث ارتد جسيم واحد تقريبًا من كل ثمانية آلاف.)':'لو كانت الشحنة الموجبة موزعة على الذرة كلها لعبرت جسيمات ألفا جميعها بانحراف ضئيل، ولما ارتد أي منها. وهذا يخالف نتائج رذرفورد.'},
 lev:{ctl:[{id:'a',l:'المستوى الابتدائي n',min:2,max:7,step:1,v:3},{id:'b',l:'المستوى النهائي',opt:[[1,'n = 1'],[2,'n = 2'],[3,'n = 3']],v:2}],anim:true,
  draw(c,v,W,H,d,t){const x0=W*.12,x1=W*.62,y0=H*.88,y1=H*.08,Y=E=>y1+(y0-y1)*(-E/13.6);for(let n=1;n<=7;n++){const y=Y(EN(n));DH.line(c,x0,y,x1,y,d,'#9FB3E0',n==1?2:1);if(n<=4)DH.txt(c,'n = '+n+'   '+f2(EN(n),2)+' eV',x1+8*d,y+4*d,d,{s:10,a:'left'})}DH.txt(c,'n = 5، 6، 7 …',x1+8*d,Y(EN(6))-2*d,d,{s:9,a:'left',c:'#9FB3E0'});
   const nb=Math.min(v.b,v.a-1),dE=EN(v.a)-EN(nb),lam=1240/dE,col=lam>=380&&lam<=750?wlCol(lam):(lam<380?'#B48CFF':'#C0504D');const x=(x0+x1)/2,ph=(t*.7)%1;DH.arrow(c,x,Y(EN(v.a)),x,Y(EN(nb))-2*d,d,'#F0C35A',2.5);
   if(ph>.3){const s=(ph-.3)/.7,px=x+s*(W*.5);c.strokeStyle=col;c.lineWidth=2.5*d;c.beginPath();for(let k=0;k<30;k++){c.lineTo(px-k*2*d,(Y(EN(v.a))+Y(EN(nb)))/2+5*d*Math.sin(k/2))}c.stroke()}
   DH.txt(c,SER[nb],x,H*.98,d,{s:11,b:1,c:'#F0C35A'})},
  read:v=>{const nb=Math.min(v.b,v.a-1),dE=EN(v.a)-EN(nb),lam=1240/dE;return `E_n = −13.6 eV/n²: E${v.a} = ${f2(EN(v.a),2)} eV، و E${nb} = ${f2(EN(nb),2)} eV<br>طاقة الفوتون hf = E${v.a} − E${nb} = <b>${f2(dE,2)} eV</b>، و λ = 1240/E = <b>${f2(lam,1)} nm</b>${v.b>=v.a?'<br>(المستوى النهائي يجب أن يكون أدنى، فاستُخدم n = '+nb+')':''}`},
  rec:v=>{const nb=Math.min(v.b,v.a-1),dE=EN(v.a)-EN(nb);return{a:v.a,b:nb,E:dE,l:1240/dE}},cols:[['من n',r=>r.a],['إلى n',r=>r.b],['E (eV)',r=>f2(r.E,2)],['λ (nm)',r=>f2(r.l,1)],['1/n²',r=>f2(1/(r.a*r.a),4)]],xy:r=>[1/(r.a*r.a),r.E,'إلى n = '+r.b],xl:'1/n² (للمستوى الابتدائي)',yl:'طاقة الفوتون (eV)',fit:'l',fitTxt:(m,b,g)=>`${g}: الميل ≈ <b>${f2(m,1)} eV</b> (= −13.6)، والمقطع ≈ ${f2(b,2)} eV`},
 orb:{ctl:[{id:'n',l:'عدد الكم الرئيس n',min:1,max:5,step:1,v:2}],anim:true,
  draw(c,v,W,H,d,t){const cx=W*.4,cy=H*.5,sc=Math.min(W*.36,H*.44)/25;DH.circ(c,cx,cy,5*d,'#F0C35A');for(let n=1;n<=5;n++)DH.circ(c,cx,cy,n*n*sc,null,n==v.n?'#6FD6FF':'rgba(159,179,224,.25)',d);const a=t*3/(v.n**3)*2;DH.circ(c,cx+v.n*v.n*sc*Math.cos(a),cy-v.n*v.n*sc*Math.sin(a),5*d,'#6FD6FF');
   DH.txt(c,'r'+v.n+' = '+f2(0.053*v.n*v.n,3)+' nm',W*.85,H*.15,d,{s:14,b:1,c:'#6FD6FF'});DH.txt(c,'E'+v.n+' = '+f2(EN(v.n),2)+' eV',W*.85,H*.25,d,{s:14,b:1,c:'#F0C35A'})},
  read:v=>`r_n = 0.053 nm × n² = <b>${f2(0.053*v.n*v.n,3)} nm</b>، و E_n = −13.6 eV/n² = <b>${f2(EN(v.n),2)} eV</b>`,
  rec:v=>({n:v.n,r:0.053*v.n*v.n,E:EN(v.n)}),cols:[['n',r=>r.n],['n²',r=>r.n*r.n],['r (nm)',r=>f2(r.r,3)],['E (eV)',r=>f2(r.E,2)]],xy:r=>[r.n*r.n,r.r,'ذرة الهيدروجين'],xl:'n²',yl:'r (nm)',fit:'o',fitTxt:(m,b,g)=>`الميل = نصف قطر بور ≈ <b>${f2(m,3)} nm</b>`},
 spec:{ctl:[{id:'k',l:'نوع الطيف',opt:[[0,'طيف مستمر (جسم متوهج)'],[1,'طيف انبعاث خطي (غاز هيدروجين مثار)'],[2,'طيف امتصاص (ضوء أبيض عبر غاز الهيدروجين)']],v:1}],
  draw(c,v,W,H,d){const x0=W*.06,x1=W*.94,y=H*.3,h=H*.3,L=n=>1240/(EN(n)-EN(2));const lines=[3,4,5,6].map(L);for(let x=x0;x<x1;x+=1){const lam=380+(x-x0)/(x1-x0)*370;let a=v.k==1?0:1;if(v.k!=0)lines.forEach(l=>{if(Math.abs(lam-l)<1.6)a=v.k==1?1:0});c.fillStyle=a?wlCol(lam):'#05070f';c.fillRect(x,y,1.5,h)}
   lines.forEach(l=>{const x=x0+(l-380)/370*(x1-x0);DH.txt(c,f2(l,0),x,y+h+16*d,d,{s:9})});DH.txt(c,'الطول الموجي (nm)',W/2,y+h+34*d,d,{s:10});DH.txt(c,['جميع الأطوال الموجية','خطوط ساطعة على خلفية معتمة','خطوط معتمة في الأماكن نفسها'][v.k],W/2,H*.15,d,{s:13,b:1,c:'#F0C35A'})},
  read:v=>['الجسم الصلب المتوهج يبعث طيفًا مستمرًا.','كل عنصر يبعث أطوالًا موجية مميزة له، وخطوط بالمر المرئية للهيدروجين تنتج عن الانتقال إلى n = 2.','الغاز يمتص الأطوال الموجية نفسها التي يبعثها عندما يُثار، فتظهر خطوط معتمة كخطوط فرنهوفر في طيف الشمس.'][v.k]}
};
// ---- b7-2 الليزر
const LASERS=[['KrF',248,'كريبتون-فلوريد (غاز)'],['N2',337,'نيتروجين (غاز)'],['InGaN',420,'نيتريد الجاليوم والإنديوم (بلورة)'],['Ar',514.5,'أيون الأرجون (غاز)'],['Ne',632.8,'النيون (غاز)'],['GaAlAs',680,'زرنيخات الجاليوم والألومنيوم (بلورة)'],['NdYAG',1064,'نيوديميوم (بلورة Nd:YAG)'],['CO2',10600,'ثاني أكسيد الكربون (غاز)']];
LABS.laser={
 cav:{ctl:[{id:'P',l:'شدة الضخ',min:0,max:10,step:1,v:6},{id:'mr',l:'المرايا',opt:[[1,'موجودة'],[0,'غير موجودة']],v:1}],btn:'أعد',act(st){st.m.at=null},onchange(st){},anim:true,
  draw(c,v,W,H,d,t,col,st){const N=40,x0=W*.12,x1=W*.88,cy=H*.42,hh=H*.18;if(!st.m.at){st.m.at=[...Array(N)].map((_,i)=>({x:x0+(x1-x0)*(i%20+.5)/20,y:cy+(Math.floor(i/20)-.5)*hh*.8,e:0}));st.m.ph=[];st.m.out=0}
   const A=st.m.at,P=st.m.ph;A.forEach(a=>{if(!a.e&&Math.random()<v.P*.004)a.e=1;if(a.e&&Math.random()<.006){a.e=0;const an=Math.random()*2*Math.PI;P.push({x:a.x,y:a.y,vx:Math.cos(an),vy:Math.sin(an),c:0})}});
   P.forEach(p=>{p.x+=p.vx*4*d;p.y+=p.vy*4*d;A.forEach(a=>{if(a.e&&Math.abs(a.x-p.x)<5*d&&Math.abs(a.y-p.y)<7*d&&Math.random()<.8){a.e=0;P.push({x:a.x,y:a.y+(Math.random()-.5)*4*d,vx:p.vx,vy:p.vy,c:1})}});if(v.mr&&p.x<x0&&p.vx<0&&Math.abs(p.vy)<.15){p.vx*=-1}if(v.mr&&p.x>x1&&p.vx>0&&Math.abs(p.vy)<.15){if(Math.random()<.9)p.vx*=-1;else{p.out=1;st.m.out++}}});
   st.m.ph=P.filter(p=>p.x>x0-10*d&&p.x<x1+10*d&&p.y>cy-hh*1.4&&p.y<cy+hh*1.4).slice(-400);
   DH.rect(c,x0-14*d,cy-hh,8*d,hh*2,v.mr?'#C9D5F2':'rgba(0,0,0,0)');DH.rect(c,x1+6*d,cy-hh,8*d,hh*2,v.mr?'rgba(201,213,242,.6)':'rgba(0,0,0,0)');c.strokeStyle='#2B3E70';c.strokeRect(x0,cy-hh,x1-x0,hh*2);
   A.forEach(a=>DH.circ(c,a.x,a.y,4*d,a.e?'#FF7FA8':'#3A4A78'));st.m.ph.forEach(p=>DH.circ(c,p.x,p.y,2*d,'#F0C35A'));const beam=st.m.ph.filter(p=>Math.abs(p.vy)<.15).length;
   DH.txt(c,'الوردي: ذرة مثارة، والأصفر: فوتون. فوتونات على المحور: '+beam,W/2,H*.85,d,{s:11,c:'#F0C35A'})},
  read:v=>v.mr?'الفوتونات الموازية للمحور ترتد بين المرآتين وتحفز الذرات المثارة على إطلاق فوتونات مماثلة لها في الطاقة والطور والاتجاه، فيتضخم الضوء. المرآة اليمنى تسمح بمرور جزء صغير هو شعاع الليزر.':'بلا مرايا يغلب الانبعاث التلقائي في جميع الاتجاهات، فلا يتكون شعاع ليزر.'},
 coh:{ctl:[{id:'k',l:'نوع الضوء',opt:[[1,'مترابط (الطور نفسه)'],[0,'غير مترابط (أطوار مختلفة)']],v:1}],anim:true,
  draw(c,v,W,H,d,t){const ph=[0,1.7,3.9,.8,5.1],x0=W*.05,x1=W*.95;for(let i=0;i<5;i++){const y=H*(.12+i*.12);c.strokeStyle=['#FF7FA8','#F0C35A','#7BE495','#6FD6FF','#D4A5FF'][i];c.lineWidth=1.6*d;c.beginPath();for(let x=x0;x<=x1;x+=2){const yy=y-H*.04*Math.sin((x-x0)/(W*.08)-t*3+(v.k?0:ph[i]));x==x0?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}
   const y=H*.82;c.strokeStyle='#fff';c.lineWidth=2.5*d;c.beginPath();for(let x=x0;x<=x1;x+=2){let s=0;for(let i=0;i<5;i++)s+=Math.sin((x-x0)/(W*.08)-t*3+(v.k?0:ph[i]));const yy=y-H*.025*s;x==x0?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke();DH.txt(c,'المحصلة',x1,y-H*.15,d,{s:11,a:'right'})},
  read:v=>v.k?'الموجات المترابطة لها الطور نفسه، فتتراكب بنّاءً وتعطي محصلة كبيرة: هذا ضوء الليزر.':'الموجات غير المترابطة أطوارها مختلفة، فتلغي بعضها جزئيًا: هذا ضوء المصابيح العادية.'},
 types:{ctl:[{id:'i',l:'مصدر الليزر',opt:LASERS.map((x,i)=>[i,x[0]]),v:4}],
  draw(c,v,W,H,d){const L=LASERS[v.i],lam=L[1],col=lam>=380&&lam<=750?wlCol(lam):(lam<380?'rgba(180,140,255,.5)':'rgba(192,80,77,.5)');DH.rect(c,W*.06,H*.38,W*.22,H*.16,'#3A4A78','#9FB3E0');DH.txt(c,L[0],W*.17,H*.48,d,{s:13,b:1});
   DH.rect(c,W*.28,H*.45,W*.66,4*d,col);DH.txt(c,L[2],W/2,H*.2,d,{s:13,b:1,c:'#F0C35A'});DH.txt(c,'λ = '+lam+' nm',W/2,H*.7,d,{s:15,b:1,c:'#F0C35A'});DH.txt(c,lam<380?'غير مرئي (فوق بنفسجي)':lam>750?'غير مرئي (تحت أحمر)':'ضوء مرئي',W/2,H*.8,d,{s:11})},
  read:v=>{const L=LASERS[v.i];return `${L[2]}: λ = ${L[1]} nm (من جدول 7-1 في الكتاب)<br>طاقة الفوتون E = 1240/λ = <b>${f2(1240/L[1],3)} eV</b>`},
  rec:v=>({i:v.i,l:LASERS[v.i][1],E:1240/LASERS[v.i][1]}),cols:[['الليزر',r=>LASERS[r.i][0]],['λ (nm)',r=>r.l],['E (eV)',r=>f2(r.E,3)]],xy:r=>[1/r.l*1000,r.E,'مصادر الليزر'],xl:'1/λ (μm⁻¹)',yl:'E (eV)',fit:'o',fitTxt:(m,b,g)=>`الميل ≈ <b>${f2(m*1000,0)} eV·nm</b> = hc`}
};
// ---- b8-1 التوصيل في المواد الصلبة
const MATS={cu:['موصل (نحاس)',0],ge:['الجرمانيوم',0.7],si:['السليكون',1.1],di:['عازل (الماس)',5.5]};
LABS.band={
 bands:{ctl:[{id:'m',l:'المادة',opt:Object.entries(MATS).map(([k,x])=>[k,x[0]]),v:'si'},{id:'T',l:'درجة الحرارة',min:100,max:600,step:50,v:300,u:'K'}],anim:true,
  draw(c,v,W,H,d,t,col,st){const Eg=MATS[v.m][1],x0=W*.2,x1=W*.7,yv1=H*.62,yv0=H*.88,gap=Eg==0?-H*.06:Math.min(H*.36,Eg*H*.1),yc0=yv1-gap,yc1=yc0-H*.22;
   DH.rect(c,x0,yv1,x1-x0,yv0-yv1,'rgba(111,214,255,.25)','#6FD6FF');DH.rect(c,x0,yc1,x1-x0,yc0-yc1,'rgba(240,195,90,.12)','#F0C35A');DH.txt(c,'حزمة التكافؤ',x1+8*d,(yv1+yv0)/2,d,{s:11,a:'left',c:'#6FD6FF'});DH.txt(c,'حزمة التوصيل',x1+8*d,(yc1+yc0)/2,d,{s:11,a:'left',c:'#F0C35A'});
   if(Eg>0){DH.arrow(c,x0-14*d,yv1,x0-14*d,yc0,d,'#FF7FA8',1.5);DH.txt(c,'Eg = '+Eg+' eV',(x0+x1)/2,(yv1+yc0)/2+4*d,d,{s:11,b:1,c:'#FF7FA8'})}
   const kT=8.617e-5*v.T,frac=Eg==0?1:Math.exp(-Eg/(2*kT))/Math.exp(-1.1/(2*8.617e-5*300)),ne=Eg==0?24:Math.min(24,Math.round(Math.log10(1+frac)*6));
   for(let i=0;i<24;i++){const x=x0+(x1-x0)*(i+.5)/24;DH.circ(c,x,yv1+(yv0-yv1)*.5,4*d,i<ne&&Eg>0?'rgba(0,0,0,0)':'#6FD6FF',i<ne&&Eg>0?'#6FD6FF':null,d)}
   for(let i=0;i<ne;i++){const x=x0+(x1-x0)*(((i+.5)/24+t*.05*(i%3+1))%1);DH.circ(c,x,(yc0+yc1)/2,4*d,'#F0C35A')}
   DH.txt(c,Eg==0?'الموصل: حزمة التوصيل مملوءة جزئيًا، فيوصل جيدًا':ne>0?'إلكترونات في حزمة التوصيل: '+ne+' (رسم نسبي)':'لا إلكترونات تقريبًا في حزمة التوصيل: عازل',W/2,H*.07,d,{s:12,b:1,c:'#F0C35A'})},
  read:v=>{const Eg=MATS[v.m][1];if(!Eg)return 'في الموصل تتحرك الإلكترونات بحرية لأن حزمة التوصيل مملوءة جزئيًا.';const kT=8.617e-5*v.T;const r=Math.exp(-Eg/(2*kT))/Math.exp(-1.1/(2*8.617e-5*300));return `فجوة الطاقة ${Eg} eV${v.m=='ge'||v.m=='di'?' (القيمة للاستزادة)':''}. كلما ارتفعت درجة الحرارة اكتسبت إلكترونات أكثر طاقة كافية لعبور الفجوة فتزداد الموصلية.<br>عدد الإلكترونات الحرة نسبةً إلى السليكون عند 300 K ≈ <b>${r<1e-3||r>1e4?fmtE(r):f2(r,3)}</b> (تقدير للاستزادة)`}},
 dope:{ctl:[{id:'k',l:'الشائبة',opt:[[0,'سليكون نقي'],[1,'زرنيخ (مانحة) ⇐ النوع n'],[2,'جاليوم (مستقبلة) ⇐ النوع p']],v:1},{id:'c',l:'تركيز الشائبة: ذرة لكل',opt:[[6,'10⁶ ذرة سليكون'],[8,'10⁸ ذرة سليكون'],[10,'10¹⁰ ذرة سليكون']],v:6}],anim:true,
  draw(c,v,W,H,d,t){const nx=9,ny=5,x0=W*.1,y0=H*.12,dx=W*.8/(nx-1),dy=H*.6/(ny-1);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=x0+i*dx,y=y0+j*dy;if(i<nx-1)DH.line(c,x,y,x+dx,y,d,'#2B3E70',2);if(j<ny-1)DH.line(c,x,y,x,y+dy,d,'#2B3E70',2)}
   const dop=[[2,1],[6,3]];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const isD=v.k&&dop.some(p=>p[0]==i&&p[1]==j);DH.circ(c,x0+i*dx,y0+j*dy,11*d,isD?(v.k==1?'#7BE495':'#FF7FA8'):'#3A4A78');DH.txt(c,isD?(v.k==1?'As':'Ga'):'Si',x0+i*dx,y0+j*dy+4*d,d,{s:9,b:1,c:'#fff'})}
   if(v.k)dop.forEach((p,q)=>{const s=((t*.15+q*.5)%1);const x=x0+(p[0]+(v.k==1?s*3:-s*3))*dx,y=y0+p[1]*dy+dy*.5;if(v.k==1)DH.circ(c,x,y,4*d,'#6FD6FF');else{DH.circ(c,x,y,5*d,null,'#FF7FA8',d);DH.txt(c,'+',x,y+3*d,d,{s:9,c:'#FF7FA8'})}});
   DH.arrow(c,W*.35,H*.9,W*.65,H*.9,d,'#F0C35A',2);DH.txt(c,'المجال الكهربائي',W/2,H*.97,d,{s:10,c:'#F0C35A'})},
  read:v=>{const nSi=4.99e22,pure=1.45e10;if(!v.k)return `في السليكون النقي عند درجة حرارة الغرفة: ${fmtE(pure)} إلكترون حر لكل cm³ فقط، فتوصيله ضعيف.`;const n=nSi/10**v.c;return `${v.k==1?'الزرنيخ خماسي التكافؤ: يمنح كل ذرة إلكترونًا حرًا (النوع n، والإلكترونات تتحرك عكس المجال).':'الجاليوم ثلاثي التكافؤ: ينشئ كل ذرة فجوة (النوع p، والفجوات تتحرك مع المجال).'}<br>عدد ناقلات الشحنة = ${fmtE(nSi)} ÷ 10^${v.c} = <b>${fmtE(n)} لكل cm³</b>، أي ${fmtE(n/pure)} ضعف السليكون النقي`},
  recNo:'لم تُسجَّل القراءة: اختر شائبة (زرنيخ أو جاليوم) أولًا.',rec:v=>v.k?{k:v.k,c:v.c,n:4.99e22/10**v.c}:null,cols:[['النوع',r=>r.k==1?'n':'p'],['ذرة شائبة لكل',r=>'10^'+r.c],['ناقلات/cm³',r=>fmtE(r.n)],['النسبة إلى النقي',r=>fmtE(r.n/1.45e10)]],xy:r=>[r.c,Math.log10(r.n),r.k==1?'النوع n':'النوع p'],xl:'k (ذرة شائبة لكل 10^k)',yl:'log (ناقلات/cm³)'}
};
// ---- b8-2 الأدوات الإلكترونية
const LEDS=[[0,'أحمر',650],[1,'أصفر',590],[2,'أخضر',525],[3,'أزرق',470]];
LABS.diode={
 iv:{ctl:[{id:'V',l:'جهد المصدر V',min:-6,max:8,step:0.25,v:6.25,u:'V',dec:2},{id:'R',l:'المقاومة R',opt:[[470,'470 Ω'],[1000,'1.0 kΩ']],v:470}],anim:true,
  draw(c,v,W,H,d,t){const I=v.V>0.7?(v.V-0.7)/v.R:0;const x0=W*.13,x1=W*.42,y1=H*.25,y2=H*.7;DH.line(c,x0,y1,x1,y1,d,'#C9D5F2',2);DH.line(c,x1,y1,x1,y2,d,'#C9D5F2',2);DH.line(c,x1,y2,x0,y2,d,'#C9D5F2',2);CK.bat(c,x0,y2,y1,d,f2(v.V,2)+' V');
   const dx=(x0+x1)/2,dyy=y1;c.fillStyle='#F0C35A';c.beginPath();c.moveTo(dx-10*d,dyy-10*d);c.lineTo(dx-10*d,dyy+10*d);c.lineTo(dx+8*d,dyy);c.fill();DH.line(c,dx+9*d,dyy-10*d,dx+9*d,dyy+10*d,d,'#F0C35A',3);CK.resV(c,x1,y1+10*d,y2-10*d,d,'#C9D5F2',v.R+' Ω');if(I>0)CK.flow(c,[[x0,y1],[x1,y1],[x1,y2],[x0,y2],[x0,y1]],t,I*100,d);
   const gx=W*.55,gw=W*.4,gy=H*.8,gh=H*.65,Vx=V=>gx+gw*(V+6)/14,Iy=i=>gy-gh*i/0.02;DH.line(c,gx,gy,gx+gw,gy,d,'#9FB3E0',1);DH.line(c,Vx(0),gy,Vx(0),gy-gh,d,'#9FB3E0',1);c.strokeStyle='#7BE495';c.lineWidth=2*d;c.beginPath();for(let V=-6;V<=8;V+=.05){const i=V>0.7?(V-0.7)/v.R:0;const p=[Vx(V),Iy(Math.min(.02,i))];V==-6?c.moveTo(...p):c.lineTo(...p)}c.stroke();
   DH.circ(c,Vx(v.V),Iy(Math.min(.02,I)),5*d,'#FF7FA8');DH.txt(c,'V المصدر',gx+gw,gy+14*d,d,{s:10,a:'right'});DH.txt(c,'I',Vx(0)+8*d,gy-gh,d,{s:11});DH.txt(c,'0.7 V',Vx(0.7),gy+14*d,d,{s:9,c:'#FF7FA8'})},
  read:v=>{const I=v.V>0.7?(v.V-0.7)/v.R:0;return v.V<0?'انحياز عكسي: تتسع طبقة النضوب فلا يسري تيار تقريبًا.':v.V<=0.7?'انحياز أمامي غير كافٍ: الجهد أقل من 0.7 V اللازمة لدايود السليكون.':`انحياز أمامي: الهبوط عبر الدايود ≈ 0.70 V، والهبوط عبر المقاومة ${f2(v.V-0.7,2)} V<br>I = (V − 0.70)/R = <b>${f2(I*1000,1)} mA</b>`},
  rec:v=>({V:v.V,R:v.R,I:(v.V>0.7?(v.V-0.7)/v.R:0)*1000}),cols:[['V (V)',r=>f2(r.V,2)],['R (Ω)',r=>r.R],['I (mA)',r=>f2(r.I,1)]],xy:r=>[r.V,r.I,'R = '+r.R+' Ω'],xl:'جهد المصدر (V)',yl:'I (mA)'},
 rect:{ctl:[{id:'k',l:'الدائرة',opt:[[0,'بدون دايود'],[1,'مع دايود (مقوِّم)']],v:1},{id:'A',l:'الجهد الأعظمي للمصدر المتناوب',min:2,max:10,step:1,v:6,u:'V'}],anim:true,
  draw(c,v,W,H,d,t){const x0=W*.06,w=W*.88,yin=H*.3,yout=H*.75,a=H*.16;const sc=a/10;[[yin,'#9FB3E0','الجهد الداخل (متناوب)'],[yout,'#7BE495','الجهد عبر المقاومة']].forEach(([y,cc,l],k)=>{DH.line(c,x0,y,x0+w,y,d,'#2B3E70',1);DH.txt(c,l,x0+w,y-a-6*d,d,{s:10,a:'right',c:cc});c.strokeStyle=cc;c.lineWidth=2*d;c.beginPath();for(let x=0;x<=w;x+=2){let V=v.A*Math.sin(2*Math.PI*(x/w*3-t*.5));if(k&&v.k)V=V>0.7?V-0.7:0;const p=[x0+x,y-V*sc];x?c.lineTo(...p):c.moveTo(...p)}c.stroke()})},
  read:v=>v.k?`يسمح الدايود بمرور التيار في اتجاه واحد فقط، فيتحول الجهد المتناوب إلى جهد بقطبية واحدة (مقوَّم)، وقمته ≈ ${f2(v.A-0.7,1)} V.`:'بلا دايود يمر التيار في الاتجاهين، فيبقى الجهد متناوبًا.'},
 led:{ctl:[{id:'i',l:'لون الدايود المشع للضوء',opt:LEDS.map(x=>[x[0],x[1]]),v:0},{id:'V',l:'جهد المصدر',min:0,max:4,step:0.05,v:1.5,u:'V',dec:2}],
  draw(c,v,W,H,d){const L=LEDS[v.i],Vt=1240/L[2],on=v.V>=Vt,g=on?Math.min(1,(v.V-Vt)/.5+.3):0,cx=W*.4,cy=H*.4;const gr=c.createRadialGradient(cx,cy,3,cx,cy,H*.3);gr.addColorStop(0,wlCol(L[2],.9*g));gr.addColorStop(1,wlCol(L[2],0));c.fillStyle=gr;c.fillRect(0,0,W*.8,H*.8);
   DH.circ(c,cx,cy,22*d,on?wlCol(L[2]):'#3A4A78','#C9D5F2',d);DH.rect(c,cx-22*d,cy,44*d,26*d,on?wlCol(L[2]):'#3A4A78');DH.line(c,cx-8*d,cy+26*d,cx-8*d,cy+60*d,d,'#C9D5F2',2);DH.line(c,cx+8*d,cy+26*d,cx+8*d,cy+70*d,d,'#C9D5F2',2);
   DH.txt(c,on?'يتوهج':'لا يتوهج',cx,H*.9,d,{s:14,b:1,c:on?'#7BE495':'#FF7FA8'});DH.txt(c,'λ ≈ '+L[2]+' nm',W*.82,H*.3,d,{s:12})},
  read:v=>{const L=LEDS[v.i],Vt=1240/L[2];return `يبدأ الدايود ال${L[1]} في التوهج عند جهد ≈ <b>${f2(Vt,2)} V</b>.<br>للاستزادة (ليس في الكتاب): طاقة الفوتون المنبعث eV ≈ 1240/λ، فاللون الأزرق يحتاج إلى جهد أكبر من الأحمر.`},
  rec:v=>{const L=LEDS[v.i];return{n:L[1],l:L[2],V:1240/L[2]}},cols:[['اللون',r=>r.n],['λ (nm)',r=>r.l],['جهد التوهج (V)',r=>f2(r.V,2)]],xy:r=>[1000/r.l,r.V,'الدايودات المشعة للضوء'],xl:'1/λ (μm⁻¹)',yl:'جهد التوهج (V)',fit:'o',fitTxt:(m,b,g)=>`الميل ≈ ${f2(m*1000,0)} V·nm، أي أن eV ≈ hc/λ`},
 tr:{ctl:[{id:'IB',l:'تيار القاعدة I_B',min:0,max:100,step:5,v:40,u:'μA'},{id:'b',l:'كسب التيار',opt:[[50,'50'],[100,'100'],[200,'200']],v:100}],anim:true,
  draw(c,v,W,H,d,t){const Vc=12,Rc=1000,IC=Math.min(v.b*v.IB*1e-6,Vc/Rc),VR=IC*Rc;const tx=W*.45,ty=H*.5;DH.circ(c,tx,ty,30*d,null,'#C9D5F2',d);DH.line(c,tx-10*d,ty-18*d,tx-10*d,ty+18*d,d,'#C9D5F2',3);DH.line(c,tx-10*d,ty-6*d,tx+14*d,ty-24*d,d,'#C9D5F2',2);DH.arrow(c,tx-10*d,ty+6*d,tx+14*d,ty+24*d,d,'#C9D5F2',2);
   DH.txt(c,'القاعدة B',tx-60*d,ty+4*d,d,{s:10});DH.txt(c,'الجامع C',tx+30*d,ty-40*d,d,{s:10});DH.txt(c,'الباعث E',tx+30*d,ty+46*d,d,{s:10});DH.line(c,tx-40*d,ty,tx-10*d,ty,d,'#FF7FA8',1+v.IB/40);DH.line(c,tx+14*d,ty-24*d,tx+14*d,H*.12,d,'#F0C35A',1+IC*1000/2);
   DH.bar(c,W*.75,H*.15,16*d,H*.55,IC/(Vc/Rc),'#F0C35A',d,'I_C');DH.bar(c,W*.88,H*.15,16*d,H*.55,v.IB/100,'#FF7FA8',d,'I_B');DH.txt(c,'I_C = '+f2(IC*1000,2)+' mA',W*.3,H*.9,d,{s:13,b:1,c:'#F0C35A'})},
  read:v=>{const IC=Math.min(v.b*v.IB*1e-6,0.012);return `تغير صغير في تيار القاعدة يُحدث تغيرًا كبيرًا في تيار الجامع: I_C ≈ ${v.b} × I_B = <b>${f2(IC*1000,2)} mA</b>${v.b*v.IB*1e-6>0.012?' (وصل الترانزستور إلى أقصى تيار تسمح به الدائرة)':''}<br>والهبوط في الجهد عبر مقاومة الجامع 1 kΩ = ${f2(IC*1000,2)} V، وبذلك تتضخم تغيرات الجهد.`},
  rec:v=>({IB:v.IB,b:v.b,IC:Math.min(v.b*v.IB*1e-6,0.012)*1000}),cols:[['الكسب',r=>r.b],['I_B (μA)',r=>r.IB],['I_C (mA)',r=>f2(r.IC,2)]],xy:r=>[r.IB,r.IC,'الكسب '+r.b],xl:'I_B (μA)',yl:'I_C (mA)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل ≈ ${f2(m,3)} mA/μA، أي أن I_C/I_B ≈ <b>${f2(m*1000,0)}</b>`}
};
// ---- b9-1 النواة
const ELS=['n','H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
const ELN=['','الهيدروجين','الهيليوم','الليثيوم','البريليوم','البورون','الكربون','النيتروجين','الأكسجين','الفلور','النيون','الصوديوم','المغنيسيوم','الألومنيوم','السليكون','الفوسفور','الكبريت','الكلور','الأرجون','البوتاسيوم','الكالسيوم'];
const MH=1.007825,MN=1.008665,UMEV=931.49;
const NUC=[['H-2',1,2,2.014102],['He-4',2,4,4.002603],['Li-7',3,7,7.016004],['C-12',6,12,12.000000],['O-16',8,16,15.994915],['Fe-56',26,56,55.934942],['U-235',92,235,235.043930],['U-238',92,238,238.050788]];
LABS.nucleus={
 build:{ctl:[{id:'Z',l:'عدد البروتونات Z',min:1,max:20,step:1,v:6},{id:'N',l:'عدد النيوترونات N',min:0,max:24,step:1,v:6}],
  draw(c,v,W,H,d){const A=v.Z+v.N,cx=W*.38,cy=H*.48,r=7*d;const R=r*Math.cbrt(A)*1.25;let k=0;const pts=[];for(let i=0;i<A;i++){const a=i*2.39996,rr=R*Math.sqrt((i+.5)/A);pts.push([cx+rr*Math.cos(a),cy+rr*Math.sin(a)])}
   const idx=pts.map((_,i)=>i);idx.forEach(i=>{const isP=(i*7)%A<v.Z;DH.circ(c,pts[i][0],pts[i][1],r,isP?'#FF7FA8':'#9FB3E0','#0B1736',d)});
   DH.txt(c,A+'',W*.74,H*.36,d,{s:16,b:1});DH.txt(c,v.Z+'',W*.74,H*.56,d,{s:16,b:1});DH.txt(c,ELS[v.Z]||'?',W*.82,H*.48,d,{s:34,b:1,c:'#F0C35A'});DH.txt(c,ELN[v.Z],W*.8,H*.7,d,{s:13,c:'#F0C35A'});
   DH.circ(c,W*.1,H*.9,6*d,'#FF7FA8');DH.txt(c,'بروتون',W*.1+12*d,H*.9+4*d,d,{s:10,a:'left'});DH.circ(c,W*.32,H*.9,6*d,'#9FB3E0');DH.txt(c,'نيوترون',W*.32+12*d,H*.9+4*d,d,{s:10,a:'left'})},
  read:v=>{const A=v.Z+v.N;return `العدد الذري Z = ${v.Z} (${ELN[v.Z]})، والعدد الكتلي A = Z + N = <b>${A}</b>، فالنويدة: ${ELS[v.Z]}-${A}<br>شحنة النواة = Ze = ${fmtE(v.Z*1.602e-19)} C، وكتلتها التقريبية ≈ A u = ${A} u = ${fmtE(A*1.6605e-27)} kg`}},
 be:{ctl:[{id:'i',l:'النواة',opt:NUC.map((x,i)=>[i,x[0]]),v:1}],
  draw(c,v,W,H,d){const x0=W*.12,x1=W*.94,y0=H*.85,y1=H*.1,X=A=>x0+(x1-x0)*A/240,Y=e=>y0-(y0-y1)*e/9.5;DH.line(c,x0,y0,x1,y0,d,'#9FB3E0',1);DH.line(c,x0,y0,x0,y1,d,'#9FB3E0',1);DH.txt(c,'العدد الكتلي A',(x0+x1)/2,y0+18*d,d,{s:10});DH.txt(c,'طاقة الربط لكل نيوكليون (MeV)',x0+4*d,y1-4*d,d,{s:10,a:'left'});
   c.strokeStyle='rgba(159,179,224,.4)';c.lineWidth=1.5*d;c.beginPath();for(let A=2;A<=240;A++){const Z=A/(1.98+0.0155*A**(2/3)),B=15.75*A-17.8*A**(2/3)-0.711*Z*Z/A**(1/3)-23.7*(A-2*Z)**2/A;const e=Math.max(0,B/A);A==2?c.moveTo(X(A),Y(e)):c.lineTo(X(A),Y(e))}c.stroke();
   NUC.forEach((n,i)=>{const dm=n[1]*MH+(n[2]-n[1])*MN-n[3],e=dm*UMEV/n[2];DH.circ(c,X(n[2]),Y(e),(i==v.i?6:3.5)*d,i==v.i?'#F0C35A':'#6FD6FF');if(i==v.i)DH.txt(c,n[0],X(n[2])+(n[2]>200?-8:8)*d,Y(e)-10*d,d,{s:11,b:1,c:'#F0C35A',a:n[2]>200?'right':'left'})})},
  read:v=>{const n=NUC[v.i],Z=n[1],N=n[2]-Z,dm=Z*MH+N*MN-n[3];return `مجموع كتل النيوكليونات (كذرات هيدروجين ونيوترونات) = ${Z}×${MH} + ${N}×${MN} = ${f2(Z*MH+N*MN,6)} u، وكتلة الذرة ${f2(n[3],6)} u<br>فرق الكتلة = <b>${f2(dm,6)} u</b>، وطاقة الربط = ${f2(dm,6)} × 931.49 = <b>${f2(dm*UMEV,1)} MeV</b>، ولكل نيوكليون ${f2(dm*UMEV/n[2],2)} MeV`},
  rec:v=>{const n=NUC[v.i],dm=n[1]*MH+(n[2]-n[1])*MN-n[3];return{n:n[0],A:n[2],dm,E:dm*UMEV}},cols:[['النواة',r=>r.n],['A',r=>r.A],['فرق الكتلة (u)',r=>f2(r.dm,5)],['طاقة الربط (MeV)',r=>f2(r.E,1)],['لكل نيوكليون',r=>f2(r.E/r.A,2)]],xy:r=>[r.A,r.E/r.A,'الأنوية'],xl:'A',yl:'طاقة الربط لكل نيوكليون (MeV)'}
};
// ---- b9-2 الاضمحلال والتفاعلات
const ISO=[['I-131','اليود-131',8.07,'يوم'],['Po-210','البولونيوم-210',138,'يوم'],['Ra-226','الراديوم-226',1600,'سنة'],['C-14','الكربون-14',5730,'سنة']];
const DEC=[['α','U',92,238,'Th',90,234,'⁴₂He'],['β','Th',90,234,'Pa',91,234,'⁰₋₁e + ضديد النيوترينو'],['γ','Ba',56,137,'Ba',56,137,'γ']];
LABS.decay={
 types:{ctl:[{id:'k',l:'نوع الاضمحلال',opt:[[0,'ألفا α'],[1,'بيتا β'],[2,'جاما γ']],v:0}],anim:true,
  draw(c,v,W,H,d,t){const D=DEC[v.k],cx=W*.3,cy=H*.42,ph=(t*.4)%1;DH.circ(c,cx,cy,30*d,'rgba(255,127,168,.25)','#FF7FA8',d);DH.txt(c,D[1]+'-'+D[3],cx,cy+5*d,d,{s:13,b:1});
   const px=cx+ph*W*.55,py=cy-ph*H*.2;if(v.k==0){DH.circ(c,px,py,8*d,'#F0C35A');DH.txt(c,'α',px,py+4*d,d,{s:10,b:1,c:'#0B1736'})}else if(v.k==1){DH.circ(c,px,py,4*d,'#6FD6FF');DH.txt(c,'e⁻',px+10*d,py,d,{s:10,c:'#6FD6FF'})}else{c.strokeStyle='#D4A5FF';c.lineWidth=2*d;c.beginPath();for(let s=0;s<40;s++)c.lineTo(px-s*2*d,py+s*.36*d*2+5*d*Math.sin(s));c.stroke()}
   DH.txt(c,D[3]+' '+D[1]+' ('+D[2]+')  →  '+D[6]+' '+D[4]+' ('+D[5]+')  +  '+D[7],W/2,H*.85,d,{s:13,b:1,c:'#F0C35A'})},
  read:v=>['اضمحلال ألفا: تفقد النواة جسيم ألفا (نواة هيليوم)، فيقل العدد الذري 2 والعدد الكتلي 4: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He','اضمحلال بيتا: يتحول نيوترون إلى بروتون وإلكترون، فيزداد العدد الذري 1 ولا يتغير العدد الكتلي، ويرافقه ضديد النيوترينو: ²³⁴₉₀Th → ²³⁴₉₁Pa + ⁰₋₁e + ضديد النيوترينو','اضمحلال جاما: فوتونات عالية الطاقة ناتجة عن إعادة توزيع الطاقة داخل النواة، فلا يتغير العدد الذري ولا الكتلي. (المثال للتوضيح.)'][v.k]},
 half:{ctl:[{id:'i',l:'النظير',opt:ISO.map((x,i)=>[i,x[1]]),v:0},{id:'n',l:'عدد أعمار النصف المنقضية',min:0,max:6,step:0.5,v:1,dec:1}],
  draw(c,v,W,H,d){const I=ISO[v.i],N0=400,N=N0*0.5**v.n;let k=0;const cols=25;for(let i=0;i<N0;i++){const x=W*.05+(i%cols)*W*.022,y=H*.08+Math.floor(i/cols)*H*.04;const alive=((i*7919)%N0)<N;DH.circ(c,x,y,3*d,alive?'#F0C35A':'#3A4A78')}
   const gx=W*.64,gw=W*.32,gy=H*.8,gh=H*.6;DH.line(c,gx,gy,gx+gw,gy,d,'#9FB3E0',1);DH.line(c,gx,gy,gx,gy-gh,d,'#9FB3E0',1);c.strokeStyle='#F0C35A';c.lineWidth=2*d;c.beginPath();for(let x=0;x<=gw;x+=2){const n=6*x/gw;const y=gy-gh*0.5**n;x?c.lineTo(gx+x,y):c.moveTo(gx+x,y)}c.stroke();DH.circ(c,gx+gw*v.n/6,gy-gh*0.5**v.n,5*d,'#FF7FA8');
   DH.txt(c,'t = '+f2(v.n*I[2],v.n*I[2]<100?2:0)+' '+I[3],gx+gw/2,gy+18*d,d,{s:11});DH.txt(c,'N/N₀',gx-4*d,gy-gh-6*d,d,{s:10,a:'left'})},
  read:v=>{const I=ISO[v.i],f=0.5**v.n;return `عمر النصف لنظير ${I[1]} = ${I[2]} ${I[3]}. بعد t = ${f2(v.n*I[2],1)} ${I[3]}: n = t/T = ${f2(v.n,1)}<br>N = N₀(1/2)ⁿ ⇒ الكمية المتبقية = <b>${f2(f*100,2)}%</b>، والنشاط الإشعاعي يقل بالنسبة نفسها`},
  rec:v=>({i:v.i,n:v.n,f:0.5**v.n*100}),cols:[['النظير',r=>ISO[r.i][1]],['n',r=>f2(r.n,1)],['t',r=>f2(r.n*ISO[r.i][2],1)+' '+ISO[r.i][3]],['N/N₀ (%)',r=>f2(r.f,2)]],xy:r=>[r.n,r.f,ISO[r.i][1]],xl:'عدد أعمار النصف n',yl:'N/N₀ (%)'},
 chain:{ctl:[{id:'k',l:'قضبان التحكم (الكادميوم)',opt:[[0.7,'مُدخلة كثيرًا'],[1,'مضبوطة (تفاعل مستقر)'],[2,'مسحوبة (بلا تحكم)']],v:1}],btn:'أطلق نيوترونًا',act(st){st.m.g=[10];st.m.t=0},onchange(st){st.m.g=[10];st.m.t=0},anim:true,
  draw(c,v,W,H,d,t,col,st){if(!st.m.g)st.m.g=[10];st.m.t=(st.m.t||0)+1;if(st.m.t%40==0&&st.m.g.length<10){st.m.g.push(st.m.g[st.m.g.length-1]*v.k)}
   const G=st.m.g.map(Math.round),x0=W*.1,w=W*.8,y0=H*.85,mx=Math.max(...G,4);G.forEach((n,i)=>{const bw=w/10*.7,x=x0+i*w/10,h=(H*.65)*n/mx;DH.rect(c,x,y0-h,bw,h,v.k>1?'#FF7FA8':v.k<1?'#6FD6FF':'#7BE495');DH.txt(c,String(n),x+bw/2,y0-h-6*d,d,{s:10})});
   DH.txt(c,'عدد الانشطارات في كل جيل',W/2,H*.08,d,{s:12,b:1,c:'#F0C35A'});DH.txt(c,'الجيل',W/2,y0+18*d,d,{s:10})},
  read:v=>v.k>1?'كل انشطار لليورانيوم-235 يحرر نحو ثلاثة نيوترونات، فإذا لم تُمتص يتضاعف عدد الانشطارات بسرعة: تفاعل متسلسل غير متحكم فيه.':v.k<1?'تمتص قضبان الكادميوم نيوترونات كثيرة، فيتناقص عدد الانشطارات ويتوقف التفاعل.':'تُضبط قضبان الكادميوم بحيث يسبب كل انشطار انشطارًا واحدًا جديدًا في المتوسط، فيبقى معدل تحرير الطاقة ثابتًا كما في المفاعل النووي.'}
};
// ---- b9-3 وحدات بناء المادة
const QK={u:[2/3,'u (علوي)'],d:[-1/3,'d (سفلي)'],ub:[-2/3,'ضديد u'],db:[1/3,'ضديد d']};
LABS.particles={
 qk:{ctl:[{id:'a',l:'الكوارك الأول',opt:Object.entries(QK).map(([k,x])=>[k,x[1]]),v:'u'},{id:'b',l:'الكوارك الثاني',opt:Object.entries(QK).map(([k,x])=>[k,x[1]]),v:'u'},{id:'c',l:'الكوارك الثالث',opt:[['-','بلا'],...Object.entries(QK).map(([k,x])=>[k,x[1]])],v:'d'}],
  draw(c,v,W,H,d){const qs=[v.a,v.b,v.c].filter(x=>x!='-'),cx=W*.4,cy=H*.45;DH.circ(c,cx,cy,H*.28,'rgba(240,195,90,.08)','#F0C35A',d);qs.forEach((q,i)=>{const a=-Math.PI/2+i*2*Math.PI/qs.length,x=cx+H*.13*Math.cos(a),y=cy+H*.13*Math.sin(a);DH.circ(c,x,y,18*d,q.startsWith('u')?'#FF7FA8':'#6FD6FF');DH.txt(c,q.replace('b','̄'),x,y+5*d,d,{s:13,b:1,c:'#0B1736'})});
   const Q=qs.reduce((s,q)=>s+QK[q][0],0);DH.txt(c,'Q = '+(Math.abs(Q-Math.round(Q))<1e-9?(Q>0?'+':'')+String(Math.round(Q)):f2(Q,2))+' e',W*.82,H*.4,d,{s:15,b:1,c:'#F0C35A'})},
  read:v=>{const qs=[v.a,v.b,v.c].filter(x=>x!='-'),Q=qs.reduce((s,q)=>s+QK[q][0],0),key=qs.slice().sort().join('');const name={duu:'بروتون (uud)',ddu:'نيوترون (udd)'}[key];return `مجموع الشحنات = ${qs.map(q=>(QK[q][0]>0?'+':'')+(Math.abs(QK[q][0])==1/3?(QK[q][0]>0?'1/3':'−1/3'):(QK[q][0]>0?'2/3':'−2/3'))).join(' ')} = <b>${Math.abs(Q-Math.round(Q))<1e-9?Math.round(Q):f2(Q,2)} e</b>${(()=>{const nb=qs.filter(q=>q.endsWith('b')).length,nq=qs.length-nb;if(name)return '<br>هذا تركيب <b>'+name+'</b>.';if(qs.length===3&&nb===3)return '<br>ثلاثة أضداد كواركات: هذا جسيم مضاد'+(key==='dbubub'?' هو <b>ضديد البروتون</b>':key==='dbdbub'?' هو <b>ضديد النيوترون</b>':'')+'.';if(qs.length===3&&nb===0)return '<br>ثلاثة كواركات تكوّن جسيمًا من عائلة البروتون والنيوترون (للاستزادة: يسمى باريون).';if(qs.length===2&&nb===1)return '<br>جسيم من كوارك وضديد كوارك (للاستزادة: يسمى ميزون).';return '<br><b>هذا التركيب لا يوجد في الطبيعة:</b> الكواركات تجتمع ثلاثة معًا، أو كواركًا مع ضديد كوارك.'})()}`}},
 pair:{ctl:[{id:'E',l:'طاقة أشعة جاما',min:0.5,max:3,step:0.02,v:1.5,u:'MeV',dec:2}],anim:true,
  draw(c,v,W,H,d,t){const cx=W*.4,cy=H*.5,ph=(t*.4)%1;for(let y=20*d;y<H*.9;y+=36*d)for(let x=20*d;x<W;x+=36*d)MG.dot(c,x,y,d,false,'rgba(111,214,255,.25)');DH.circ(c,cx,cy,6*d,'#9FB3E0');DH.txt(c,'نواة',cx,cy+20*d,d,{s:9});
   if(ph<.4){const x=W*.04+(cx-W*.04)*ph/.4;c.strokeStyle='#D4A5FF';c.lineWidth=2*d;c.beginPath();for(let s=0;s<30;s++)c.lineTo(x-s*2*d,cy+5*d*Math.sin(s));c.stroke()}else if(v.E>=1.022){const s=(ph-.4)/.6,K=(v.E-1.022)/2,R=H*.12+K*H*.25;[[1,'#FF7FA8','e⁺'],[-1,'#6FD6FF','e⁻']].forEach(([sg,cc,l])=>{c.strokeStyle=cc;c.lineWidth=2*d;c.beginPath();c.arc(cx,cy-sg*R,R,sg>0?Math.PI/2:-Math.PI/2,(sg>0?Math.PI/2:-Math.PI/2)+sg*s*2.2,sg<0);c.stroke();DH.txt(c,l,cx+R*.8,cy-sg*R*1.6,d,{s:12,b:1,c:cc})})}else DH.txt(c,'الطاقة غير كافية: لا ينتج زوج',W*.7,H*.5,d,{s:12,b:1,c:'#FF7FA8'})},
  read:v=>v.E>=1.022?`طاقة الكتلة السكونية للإلكترون والبوزترون معًا = 2mc² = 2 × 0.511 = 1.022 MeV. الطاقة الزائدة ${f2(v.E-1.022,3)} MeV تظهر طاقةً حركية للجسيمين.<br>ينحني مسارا الجسيمين في اتجاهين متعاكسين في المجال المغناطيسي لأن شحنتيهما متعاكستان. ولا يحدث إنتاج الزوج في الفراغ: يلزم جسم ثالث قريب، كالنواة هنا، يأخذ جزءًا صغيرًا من الزخم.`:'يلزم لإنتاج زوج إلكترون-بوزترون أن تكون طاقة أشعة جاما 1.022 MeV على الأقل (ضعف طاقة الكتلة السكونية للإلكترون 0.511 MeV)، وأن يحدث قرب نواة.'},
 sm:{ctl:[{id:'k',l:'العائلة',opt:[[0,'الكواركات'],[1,'الليبتونات'],[2,'حاملات القوة']],v:0}],
  draw(c,v,W,H,d){const F=[[['u','العلوي','+2/3'],['c','الفاتن','+2/3'],['t','القمي','+2/3'],['d','السفلي','−1/3'],['s','الغريب','−1/3'],['b','القاعي','−1/3']],[['e','الإلكترون','−1'],['μ','الميون','−1'],['τ','التاو','−1'],['νₑ','نيوترينو الإلكترون','0'],['ν_μ','نيوترينو الميون','0'],['ν_τ','نيوترينو التاو','0']],[['γ','الفوتون: الكهرومغناطيسية','0'],['g','الجلون: النووية القوية','0'],['W, Z','البوزونات: النووية الضعيفة','±1، 0'],['H','بوزون هيغز: يمنح الجسيمات كتلها','0']]][v.k];const cc=['#FF7FA8','#6FD6FF','#7BE495'][v.k];
   F.forEach((p,i)=>{const col=i%3,row=Math.floor(i/3),x=W*(.2+col*.3),y=H*(.25+row*.4);DH.rect(c,x-W*.13,y-H*.15,W*.26,H*.32,'rgba(255,255,255,.04)',cc);DH.txt(c,p[0],x,y,d,{s:24,b:1,c:cc});DH.txt(c,p[1],x,y+H*.08,d,{s:10});DH.txt(c,'q = '+p[2].replace('،',',')+' e',x,y+H*.13,d,{s:9,c:'#9FB3E0'})})},
  read:v=>['الكواركات ستة أنواع، وتتحد لتكوّن البروتونات والنيوترونات وغيرها. (أسماء الكواركات بالعربية للاستزادة.)','الليبتونات ستة، منها الإلكترون، وهي جسيمات أولية لا تتأثر بالقوة النووية القوية.','تتفاعل المادة عن طريق حاملات القوة: الفوتون للقوة الكهرومغناطيسية، والجلونات للقوة النووية القوية، وبوزونات W و Z للقوة النووية الضعيفة. ومعها بوزون هيغز (اكتُشف عام 2012) الذي يكتسب منه كثير من الجسيمات كتلته. أما الجاذبية فلا يصفها النموذج القياسي، و«الجرافيتون» الذي يُفترض أنه يحملها جسيم افتراضي لم يُكتشف.'][v.k]}
};
