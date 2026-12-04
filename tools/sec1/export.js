// يولّد public/sec1-data.js لركن المعلم من بيانات دروس الأول الثانوي
const fs=require('fs'),path=require('path'),vm=require('vm');
const D=__dirname,R=f=>fs.readFileSync(path.join(D,f),'utf8');
const lessons=fs.readdirSync(path.join(D,'lessons')).sort().map(f=>R(path.join('lessons',f))).join('\n');
const stub='const DH=new Proxy({},{get:()=>()=>{}});const G=9.8,R_GAS=8.31;const f2=(v,n=2)=>(+v).toFixed(n);const document={querySelector:()=>null};const CHAL={};const rnd=(a,b)=>a;const hid=(n,a)=>Array(n).fill(a);';
const code=stub+R('data.js')+R('labs.js')+lessons+';this.OUT={S1,LABS};';
const ctx={Math,JSON,console};vm.createContext(ctx);vm.runInContext(code,ctx);
const {S1,LABS}=ctx.OUT,crs='فيزياء 1';
const C={t:crs,ch:S1.ch.map(c=>({n:c.n,t:c.t,col:c.col,l:c.l.map(([id,t])=>['f'+id,t])}))};
const L=[];S1.ch.forEach(c=>c.l.forEach(([id,t])=>{const x=S1.L[id];if(!x)return;const lab=LABS[x.lab]||{};
 L.push({id:'f'+id,t,crs,ch:c.t,chn:c.n,goals:x.goals,vocab:x.vocab,pred:{q:x.pred.q,o:x.pred.o,k:x.pred.k,ans:x.pred.ans},life:x.life,quiz:x.quiz,
  tabs:Object.keys(x.tabs).map(k=>({n:x.tabs[k].n,task:x.tabs[k].task,cols:(lab[k]&&lab[k].cols||[]).map(q=>q[0])})),chal:x.chal?{p:x.chal.p,hint:x.chal.hint}:null})}));
fs.writeFileSync(path.join(D,'..','..','public','sec1-data.js'),'/* مولَّد من tools/sec1 — لا تعدّله يدويًا */\nwindow.S1TD='+JSON.stringify({C,L})+';\n');
console.log('sec1-data.js:',L.length,'lessons');
