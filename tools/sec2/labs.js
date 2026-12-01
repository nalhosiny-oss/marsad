// ===== labs =====
const LABS={};
// ---- 3-2 حفظ الزخم
const MOM={
 mu:0.006,gate:0.30,
 noise:()=>1+(Math.random()+Math.random()-1)*0.015,
 slow(v){const L=2*MOM.mu*G*MOM.gate,s=v*v-L;return s>0?Math.sign(v)*Math.sqrt(s):0},
 // نتيجة تصادم في بعد واحد مع القراءات المقيسة
 hit(mC,vC,mD,vD,type,real){
  if(vC<=vD)return{none:1};
  let vCf,vDf;
  if(type==='s'){vCf=vDf=(mC*vC+mD*vD)/(mC+mD)}
  else{vCf=((mC-mD)*vC+2*mD*vD)/(mC+mD);vDf=((mD-mC)*vD+2*mC*vC)/(mC+mD)}
  const m={vC,vD,vCf,vDf};
  if(real){m.vC=vC*MOM.noise();m.vD=vD*MOM.noise();m.vCf=MOM.slow(vCf)*MOM.noise();m.vDf=type==='s'?m.vCf:MOM.slow(vDf)*MOM.noise()}
  const r=x=>Math.round(x*1000)/1000;['vC','vD','vCf','vDf'].forEach(k=>m[k]=r(m[k]));
  m.pi=mC*m.vC+mD*m.vD;m.pf=mC*m.vCf+mD*m.vDf;m.dC=mC*(m.vCf-m.vC);m.dD=mD*(m.vDf-m.vD);
  return{vCf,vDf,m}},
 hidden:(()=>{const a=[];while(a.length<3){const x=Math.round((0.4+Math.random()*2.2)*100)/100;if(a.every(y=>Math.abs(y-x)>0.25))a.push(x)}return a})(),
 cart(c,x,y,w,h,d,cc,lab,sub){DH.rect(c,x-w/2,y-h,w,h,cc);c.strokeStyle='#0A1430';c.lineWidth=d;c.strokeRect(x-w/2,y-h,w,h);
  DH.circ(c,x-w*.3,y+3*d,4*d,'#22356A','#9FB3E0',d);DH.circ(c,x+w*.3,y+3*d,4*d,'#22356A','#9FB3E0',d);
  DH.txt(c,lab,x,y-h/2+5*d,d,{c:'#0A1430',b:1,s:14});if(sub)DH.txt(c,sub,x,y-h-8*d,d,{s:11,c:'#C9D5F2'})},
 // رسم مسار العربتين وتحريكهما
 track(c,W,H,d,t,st,o){
  const L=2.4,l=24*d,r=W-24*d,sc=(r-l)/L,y=H*.58,X=x=>l+x*sc;
  DH.rect(c,l-6*d,y+8*d,r-l+12*d,5*d,'#22356A');
  for(let k=0;k<=12;k++){const xx=X(k*0.2);DH.line(c,xx,y+13*d,xx,y+(k%5?17:21)*d,d,'#5B6FA0',1)}
  const wC=(0.14+0.05*o.mC)*sc,wD=(0.14+0.05*o.mD)*sc,h=Math.min(34*d,H*.16);
  const xc0=0.3,xd0=1.15,gap=(xd0-xc0)-(wC+wD)/2/sc;
  let xc=xc0,xd=xd0,tt=null;const R=st.m.res;
  if(st.m.go&&R&&!R.none){if(st.m.t0==null)st.m.t0=t;tt=t-st.m.t0;const tc=gap/(o.vC-o.vD);
   if(tt<tc){xc=xc0+o.vC*tt;xd=xd0+o.vD*tt}
   else{st.m.done=1;const s=tt-tc,xcc=xc0+o.vC*tc,xdc=xd0+o.vD*tc;
    const vC=o.real?(R.m.vCf):R.vCf,vD=o.real?(R.m.vDf):R.vDf;xc=xcc+vC*s;xd=xdc+vD*s}
   const cl=(x,w)=>Math.max(w/2/sc,Math.min(L-w/2/sc,x));xc=cl(xc,wC);xd=cl(xd,wD)}
  if(o.real){const gx=xd0-wD/2/sc-0.04,g2=gx+MOM.gate+0.1;[[gx,'بوابة 1'],[g2,'بوابة 2']].forEach(([g,s])=>{DH.line(c,X(g),y-h-26*d,X(g),y+6*d,d,'#FF7FA8',1.2,[4,3]);DH.txt(c,s,X(g),y-h-30*d,d,{s:10,c:'#FF7FA8'})})}
  MOM.cart(c,X(xc),y,wC,h,d,o.colC,o.letC||'C',o.labC);MOM.cart(c,X(xd),y,wD,h,d,'#6FD6FF',o.letD||'D',o.labD);
  if(!st.m.go){const ar=(x,v,cc)=>{if(Math.abs(v)<1e-6)return;const len=Math.max(14*d,Math.abs(v)*40*d)*Math.sign(v);DH.arrow(c,x,y-h-24*d,x+len,y-h-24*d,d,cc,2)};
   ar(X(xc),o.vC,o.colC);ar(X(xd),o.vD,'#6FD6FF');
   DH.txt(c,'اضغط «'+o.go+'» لتبدأ',W/2,H-10*d,d,{s:11,c:'#9FB3E0'})}
  else if(R&&R.none)DH.txt(c,'العربة C لن تلحق بالعربة D: اجعل v_Ci أكبر من v_Di',W/2,H-10*d,d,{s:12,c:'#FF7FA8'});
  else if(st.m.done)DH.txt(c,'حدث التصادم. اقرأ القياسات ثم سجّل.',W/2,H-10*d,d,{s:11,c:'#7BE495'});
 }
};
const CHAL={};
const GG=6.67e-11;
const rnd=(a,b,dp=2)=>Math.round((a+Math.random()*(b-a))*10**dp)/10**dp;
const hid=(n,a,b,dp,gap)=>{const r=[];while(r.length<n){const x=rnd(a,b,dp);if(r.every(y=>Math.abs(y-x)>(gap||(b-a)/8)))r.push(x)}return r};
const MV=(x,n=3)=>(x<0?'−':'')+f2(Math.abs(x),n);
LABS.momentum={
 stick:{anim:true,
  ctl:[{id:'type',l:'نوع التصادم',opt:[['s','ملتحم'],['e','مرن (ارتداد)']],v:'s'},{id:'mC',l:'كتلة العربة m_C',min:0.5,max:3,step:0.25,v:1,u:'kg',dec:2},{id:'vC',l:'سرعة العربة v_Ci',min:0.2,max:2,step:0.1,v:1,u:'m/s',dec:1},{id:'mD',l:'كتلة العربة m_D',min:0.5,max:3,step:0.25,v:1,u:'kg',dec:2},{id:'vD',l:'سرعة العربة v_Di',min:-0.6,max:1,step:0.1,v:0,u:'m/s',dec:1},{id:'real',l:'المعمل',opt:[[0,'معمل مثالي'],[1,'معمل حقيقي']],v:0}],
  onchange(st){st.m={}},btn:'أطلق العربتين',act(st){const v=st.v;st.m={go:1,res:MOM.hit(v.mC,v.vC,v.mD,v.vD,v.type,v.real)}},
  draw(c,v,W,H,d,t,col,st){MOM.track(c,W,H,d,t,st,{...v,colC:col,labC:f2(v.mC)+' kg',labD:f2(v.mD)+' kg',go:'أطلق العربتين'})},
  read(v,st){const pi=v.mC*v.vC+v.mD*v.vD;if(!st.m.done)return `الزخم الابتدائي للنظام p_i = m_C v_Ci + m_D v_Di = <b>${MV(pi)} kg·m/s</b>`;
   const m=st.m.res.m;return `قبل: v_Ci = ${MV(m.vC)} m/s، v_Di = ${MV(m.vD)} m/s، <b>p_i = ${MV(m.pi)} kg·m/s</b><br>بعد: v_Cf = ${MV(m.vCf)} m/s، v_Df = ${MV(m.vDf)} m/s، <b>p_f = ${MV(m.pf)} kg·m/s</b><br>Δp_C = ${MV(m.dC)} kg·m/s، Δp_D = ${MV(m.dD)} kg·m/s`},
  rec(v,st){if(!st.m.done)return null;const m=st.m.res.m;if(m.pi<=0)return null;return{type:v.type,real:v.real,mC:v.mC,mD:v.mD,...m}},
  recNo:'أطلق العربتين وانتظر حتى تتصادما ثم سجّل. ولكي تُرسم النقطة اجعل الزخم الابتدائي موجبًا (في اتجاه حركة C).',
  cols:[['النوع',r=>(r.type==='s'?'ملتحم':'مرن')+(r.real?' · حقيقي':'')],['m_C (kg)',r=>f2(r.mC)],['v_Ci (m/s)',r=>MV(r.vC)],['m_D (kg)',r=>f2(r.mD)],['v_Di (m/s)',r=>MV(r.vD)],['v_Cf (m/s)',r=>MV(r.vCf)],['v_Df (m/s)',r=>MV(r.vDf)],['p_i (kg·m/s)',r=>MV(r.pi)],['p_f (kg·m/s)',r=>MV(r.pf)]],
  xy:r=>[r.pi,r.pf,(r.type==='s'?'ملتحم':'مرن')+(r.real?' · حقيقي':' · مثالي')],xl:'p_i (kg·m/s)',yl:'p_f (kg·m/s)',fit:'o',
  fitTxt:(m,b,g)=>`${g}: الميل p_f/p_i ≈ <b>${f2(m,3)}</b>`+(Math.abs(m-1)<0.005?'، أي p_f = p_i: الزخم محفوظ.':m<1?'، أقل من 1: أثّر الاحتكاك (قوة خارجية) في العربتين قبل البوابة الثانية، فالنظام ليس معزولًا تمامًا.':'، والفرق عن 1 من عدم دقة القياس.'),
  nb:{cols:[{n:'p_i',u:'kg·m/s'},{n:'p_f',u:'kg·m/s'}],row:r=>[+r.pi.toFixed(4),+r.pf.toFixed(4)],an:{x:0,y:1,m:'prop',res:[{n:'p_f/p_i',e:'b',u:''}],th:'1'},note:'إذا كان الزخم محفوظًا فإن p_f = p_i، فيكون ميل p_f مقابل p_i مساويًا 1.'}},

 recoil:{anim:true,
  ctl:[{id:'mC',l:'كتلة المتزلج C',min:30,max:90,step:0.2,v:68,u:'kg',dec:1},{id:'mD',l:'كتلة المتزلج D',min:20,max:90,step:0.2,v:45.4,u:'kg',dec:1},{id:'J',l:'دفع C للمتزلج D',min:20,max:120,step:5,v:60,u:'N·s'}],
  onchange(st){st.m={}},btn:'ادفع',act(st){st.m={go:1}},
  draw(c,v,W,H,d,t,col,st){const y=H*.7,sc=(W-40*d)/6,cx=W/2;DH.rect(c,0,y,W,H-y,'#16264f');DH.line(c,0,y,W,y,d,'#6FD6FF',1.5);
   const vC=-v.J/v.mC,vD=v.J/v.mD;let s=0;if(st.m.go){if(st.m.t0==null)st.m.t0=t;s=Math.min(t-st.m.t0,6);if(s>0.2)st.m.done=1}
   const fig=(x,m,cc,lab,vv)=>{const k=Math.cbrt(m/60),hh=70*d*k,ww=22*d*k;x=Math.max(ww,Math.min(W-ww,x));DH.circ(c,x,y-hh-9*d*k,9*d*k,cc);DH.rect(c,x-ww/2,y-hh,ww,hh*.62,cc);DH.line(c,x-ww/4,y-hh*.38,x-ww/3,y,d,cc,3);DH.line(c,x+ww/4,y-hh*.38,x+ww/3,y,d,cc,3);
    DH.txt(c,lab,x,y-hh-24*d*k,d,{s:12,b:1});if(st.m.done){const len=Math.max(12*d,Math.abs(vv)*45*d)*Math.sign(vv);DH.arrow(c,x,y+16*d,x+len,y+16*d,d,cc,2);DH.txt(c,MV(vv,2)+' m/s',x+len/2,y+32*d,d,{s:11})}};
   fig(cx-14*d+vC*s*sc*.35,v.mC,col,'C · '+f2(v.mC,1)+' kg',vC);fig(cx+14*d+vD*s*sc*.35,v.mD,'#6FD6FF','D · '+f2(v.mD,1)+' kg',vD);
   if(!st.m.go)DH.txt(c,'المتزلجان ساكنان: الزخم الكلي صفر. اضغط «ادفع».',W/2,24*d,d,{s:12,c:'#9FB3E0'})},
  read(v,st){const vC=-v.J/v.mC,vD=v.J/v.mD;if(!st.m.done)return 'قبل الدفع: p_Ci + p_Di = <b>0 kg·m/s</b>';
   return `v_Cf = ${MV(vC)} m/s، v_Df = ${MV(vD)} m/s<br>p_Cf = ${MV(v.mC*vC,1)} kg·m/s، p_Df = ${MV(v.mD*vD,1)} kg·m/s<br>الزخم الكلي بعد الدفع = <b>${MV(v.mC*vC+v.mD*vD+0,1)} kg·m/s</b>`},
  rec(v,st){if(!st.m.done)return null;const vC=-v.J/v.mC,vD=v.J/v.mD;return{mC:v.mC,mD:v.mD,J:v.J,vC,vD}},recNo:'اضغط «ادفع» أولًا، ثم سجّل.',
  cols:[['m_C (kg)',r=>f2(r.mC,1)],['m_D (kg)',r=>f2(r.mD,1)],['J (N·s)',r=>r.J],['v_Cf (m/s)',r=>MV(r.vC)],['v_Df (m/s)',r=>MV(r.vD)],['m_C/m_D',r=>f2(r.mC/r.mD,3)],['|v_Df|/|v_Cf|',r=>f2(Math.abs(r.vD/r.vC),3)]],
  xy:r=>[r.mC/r.mD,Math.abs(r.vD/r.vC)],xl:'m_C/m_D',yl:'|v_Df| / |v_Cf|',fit:'o',fitTxt:m=>`الميل ≈ <b>${f2(m,3)}</b>: نسبة مقداري السرعتين تساوي نسبة الكتلتين معكوسة، فالمتزلج الأقل كتلة يتحرك بسرعة أكبر.`,
  nb:{cols:[{n:'m_C/m_D',u:''},{n:'|v_Df|/|v_Cf|',u:''}],row:r=>[+(r.mC/r.mD).toFixed(4),+Math.abs(r.vD/r.vC).toFixed(4)],an:{x:0,y:1,m:'prop',res:[{n:'الميل',e:'b',u:''}],th:'1'},note:'من pDf = −pCf: mD vDf = −mC vCf، فتكون |vDf|/|vCf| = mC/mD والميل 1.'}},

 space:{anim:true,
  ctl:[{id:'mC',l:'كتلة الرائد والمسدس m_C',min:60,max:120,step:1,v:84,u:'kg'},{id:'mg',l:'كتلة الغاز المنفوث m_D',min:10,max:100,step:5,v:35,u:'g'},{id:'vg',l:'سرعة الغاز v_Df',min:300,max:1500,step:25,v:875,u:'m/s'}],
  onchange(st){st.m={}},btn:'أطلق الغاز',act(st){st.m={go:1}},
  draw(c,v,W,H,d,t,col,st){c.fillStyle='#E8ECF6';for(let i=0;i<40;i++){const x=(i*97.3%1)*W,y=(i*61.7%1)*H;c.globalAlpha=.25+.5*((i*13)%7)/7;c.fillRect(x,y,1.5*d,1.5*d)}c.globalAlpha=1;
   const vA=v.mg/1000*v.vg/v.mC;let s=0;if(st.m.go){if(st.m.t0==null)st.m.t0=t;s=t-st.m.t0;if(s>0.15)st.m.done=1}
   const x0=W*.45,x=Math.min(W-30*d,x0+vA*s*60*d),y=H*.5;
   DH.circ(c,x,y-30*d,13*d,'#E8ECF6','#9FB3E0',d);DH.circ(c,x+3*d,y-30*d,7*d,'#22356A');DH.rect(c,x-15*d,y-17*d,30*d,38*d,'#E8ECF6');DH.rect(c,x-11*d,y+21*d,9*d,22*d,'#C9D5F2');DH.rect(c,x+2*d,y+21*d,9*d,22*d,'#C9D5F2');
   DH.rect(c,x-34*d,y-4*d,20*d,7*d,col);
   if(st.m.go&&s<1.2){for(let i=0;i<14;i++){const g=s*W*.9*(0.4+i/14);c.globalAlpha=Math.max(0,1-s);DH.circ(c,x-36*d-g,y+((i*7)%5-2)*3*d,(2+i%3)*d,'#FFE7A3');c.globalAlpha=1}}
   if(st.m.done){DH.arrow(c,x,y+56*d,x+Math.max(14*d,vA*90*d),y+56*d,d,'#7BE495',2);DH.txt(c,'v_Cf = +'+f2(vA,2)+' m/s',x,y+72*d,d,{s:11})}
   else DH.txt(c,'الرائد ساكن، والزخم الكلي صفر. اضغط «أطلق الغاز».',W/2,22*d,d,{s:12,c:'#9FB3E0'})},
  read(v,st){const pg=v.mg/1000*v.vg,vA=pg/v.mC;if(!st.m.done)return 'قبل الإطلاق: الزخم الابتدائي <b>0 kg·m/s</b>';
   return `زخم الغاز p_Df = m_D v_Df = ${f2(v.mg/1000,3)} × (−${v.vg}) = ${MV(-pg,2)} kg·m/s<br>p_Cf = −p_Df، إذن <b>v_Cf = ${MV(vA,2)} m/s</b> في عكس اتجاه الغاز`},
  rec(v,st){if(!st.m.done)return null;const pg=v.mg/1000*v.vg;return{mC:v.mC,mg:v.mg,vg:v.vg,pg,vA:pg/v.mC}},recNo:'أطلق الغاز أولًا، ثم سجّل.',
  cols:[['m_D (g)',r=>r.mg],['v_Df (m/s)',r=>'−'+r.vg],['m_C (kg)',r=>r.mC],['v_Cf (m/s)',r=>MV(r.vA)],['|p_Df| (kg·m/s)',r=>f2(r.pg,2)],['p_Cf (kg·m/s)',r=>f2(r.mC*r.vA,2)]],
  xy:r=>[r.pg,r.mC*r.vA],xl:'|p_Df| (kg·m/s)',yl:'p_Cf (kg·m/s)',fit:'o',fitTxt:m=>`الميل ≈ <b>${f2(m,3)}</b>: زخم الرائد يساوي زخم الغاز في المقدار ويعاكسه في الاتجاه.`,
  nb:{cols:[{n:'|p_Df|',u:'kg·m/s'},{n:'p_Cf',u:'kg·m/s'}],row:r=>[+r.pg.toFixed(4),+(r.mC*r.vA).toFixed(4)],an:{x:0,y:1,m:'prop',res:[{n:'الميل',e:'b',u:''}],th:'1'},note:'الزخم الابتدائي صفر، فيكون p_Cf = −p_Df، والميل 1.'}},

 two:{anim:true,
  ctl:[{id:'mC',l:'كتلة السيارة C (شمالًا)',min:800,max:2500,step:5,v:1325,u:'kg'},{id:'vC',l:'سرعة السيارة C',min:5,max:30,step:0.5,v:27,u:'m/s',dec:1},{id:'mD',l:'كتلة السيارة D (شرقًا)',min:800,max:2500,step:5,v:2165,u:'kg'},{id:'vD',l:'سرعة السيارة D',min:5,max:30,step:0.5,v:11,u:'m/s',dec:1}],
  onchange(st){st.m={}},btn:'أطلق السيارتين',act(st){st.m={go:1}},
  draw(c,v,W,H,d,t,col,st){const px=v.mD*v.vD,py=v.mC*v.vC,pf=Math.hypot(px,py),th=Math.atan2(py,px),vf=pf/(v.mC+v.mD);
   const sw=W*.56,cx=sw/2,cy=H*.55,rw=26*d;DH.rect(c,cx-rw,0,2*rw,H,'#16264f');DH.rect(c,0,cy-rw,sw,2*rw,'#16264f');
   DH.txt(c,'الشمال',cx+rw+24*d,16*d,d,{s:11,c:'#9FB3E0'});DH.txt(c,'الشرق',sw-26*d,cy+rw+16*d,d,{s:11,c:'#9FB3E0'});
   const sc=Math.min(sw,H)*.016,tc=1.6;let s=-tc;if(st.m.go){if(st.m.t0==null)st.m.t0=t;s=Math.min(t-st.m.t0-tc,3);if(s>=0)st.m.done=1}
   const car=(x,y,a,cc,lab)=>{c.save();c.translate(x,y);c.rotate(a);DH.rect(c,-13*d,-8*d,26*d,16*d,cc);c.restore();DH.txt(c,lab,x,y-14*d,d,{s:12,b:1})};
   if(s<0){car(cx,cy-v.vC*s*sc,-Math.PI/2,col,'C');car(cx+v.vD*s*sc,cy,0,'#6FD6FF','D')}
   else{const x=cx+vf*Math.cos(th)*s*sc,y=cy-vf*Math.sin(th)*s*sc;car(x-6*d,y,-th,col,'');car(x+6*d,y,-th,'#6FD6FF','C+D');DH.line(c,cx,cy,cx+Math.cos(th)*sw,cy-Math.sin(th)*sw,d,'#7BE495',1,[5,4])}
   // مخطط المتجهات
   const ox=sw+22*d,oy=H-30*d,vw=W-ox-14*d,vh=H-60*d,k=Math.min(vw/px,vh/py)*.9,X=ox+px*k,Y=oy-py*k;
   DH.txt(c,'مخطط متجهات الزخم',ox+vw/2,16*d,d,{s:12,b:1});
   DH.arrow(c,ox,oy,X,oy,d,'#6FD6FF',2.5);DH.txt(c,'p_Di',(ox+X)/2,oy+16*d,d,{s:11,c:'#6FD6FF'});
   DH.arrow(c,X,oy,X,Y,d,col,2.5);DH.txt(c,'p_Ci',X+20*d,(oy+Y)/2,d,{s:11,c:col});
   DH.arrow(c,ox,oy,X,Y,d,'#7BE495',2.5);DH.txt(c,'p_f',(ox+X)/2-16*d,(oy+Y)/2-6*d,d,{s:12,c:'#7BE495',b:1});
   c.strokeStyle='#FFE7A3';c.lineWidth=d;c.beginPath();c.arc(ox,oy,26*d,-th,0);c.stroke();DH.txt(c,'θ',ox+34*d,oy-8*d,d,{s:12,c:'#FFE7A3'})},
  read(v,st){const r3=x=>+x.toPrecision(3),px=r3(v.mD*v.vD),py=r3(v.mC*v.vC),pf=Math.hypot(px,py),th=Math.atan2(py,px)*180/Math.PI,vf=pf/(v.mC+v.mD),E=x=>{const e=Math.floor(Math.log10(x));return f2(x/10**e,2)+'×10'+(e===4?'⁴':e===5?'⁵':e===3?'³':'^'+e)};
   return `(نقرّب المركبتين إلى ثلاثة أرقام معنوية كما في كتابك)<br>p_f,x = p_Di = ${E(px)} kg·m/s، p_f,y = p_Ci = ${E(py)} kg·m/s<br>p_f = √(p_f,x² + p_f,y²) = <b>${E(pf)} kg·m/s</b><br>θ = tan⁻¹(p_f,y/p_f,x) = <b>${f2(th,1)}°</b> شمال الشرق، v_f = p_f/(m_C + m_D) = <b>${f2(vf,1)} m/s</b>`}},

 chal:{anim:true,
  ctl:[{id:'cart',l:'العربة المجهولة D',opt:[[0,'العربة 1'],[1,'العربة 2'],[2,'العربة 3']],v:0},{id:'mC',l:'كتلة العربة C',opt:[[0.5,'0.50 kg'],[1,'1.00 kg'],[2,'2.00 kg']],v:1},{id:'vC',l:'سرعة العربة v_Ci',min:0.2,max:2,step:0.1,v:1,u:'m/s',dec:1}],
  onchange(st){st.m={}},btn:'أطلق العربة C',act(st){const v=st.v,mD=MOM.hidden[v.cart],R=MOM.hit(v.mC,v.vC,mD,0,'s',0);const n=x=>Math.round(x*(1+(Math.random()+Math.random()-1)*0.004)*1000)/1000;R.m.vC=n(v.vC);R.m.vCf=R.m.vDf=n(R.vCf);st.m={go:1,res:R}},
  draw(c,v,W,H,d,t,col,st){MOM.track(c,W,H,d,t,st,{mC:v.mC,vC:v.vC,mD:1.2,vD:0,real:0,colC:col,labC:f2(v.mC)+' kg',labD:'? kg',go:'أطلق العربة C'})},
  read(v,st){if(!st.m.done)return 'العربة D ساكنة وكتلتها مجهولة. أطلق العربة C لتصطدم بها وتلتحم.';const m=st.m.res.m;return `البوابة 1: <b>v_Ci = ${f2(m.vC,3)} m/s</b><br>البوابة 2: <b>v_f = ${f2(m.vCf,3)} m/s</b>`},
  rec(v,st){if(!st.m.done)return null;const m=st.m.res.m;return{cart:v.cart,mC:v.mC,vC:m.vC,vf:m.vCf}},recNo:'أطلق العربة C وانتظر التصادم، ثم سجّل.',
  cols:[['العربة',r=>'العربة '+(r.cart+1)],['m_C (kg)',r=>f2(r.mC)],['v_Ci (m/s)',r=>f2(r.vC,3)],['v_f (m/s)',r=>f2(r.vf,3)]],
  xy:r=>[r.vC,r.vf,'العربة '+(r.cart+1)+' (m_C = '+f2(r.mC)+' kg)'],xl:'v_Ci (m/s)',yl:'v_f (m/s)',fit:'o',fitTxt:(m,b,g)=>`${g}: الميل ≈ <b>${f2(m,3)}</b>`,
  nb:{cols:[{n:'v_Ci',u:'m/s'},{n:'v_f',u:'m/s'}],row:r=>[r.vC,r.vf],an:{x:0,y:1,m:'prop',res:[{n:'الميل',e:'b',u:''}],th:''},note:'تحدي الخبير: الميل يساوي m_C/(m_C + m_D). احسب منه كتلة العربة المجهولة. (سجّل قراءات عربة واحدة وكتلة C واحدة في كل مجموعة.)'}}
};

CHAL.mom={what:'العربة',opts:['العربة 1','العربة 2','العربة 3'],label:'كتلة العربة D',unit:'kg',vals:MOM.hidden,tol:0.03,done:'أنهيت العربات الثلاث: أنت خبير في حفظ الزخم.',tip:'تأكد أنك تستخدم v_f بعد التصادم، وأن m_D = m_C (v_Ci − v_f) / v_f.'};
