// يولّد public/sec3-data.js لركن المعلم من بيانات دروس الثالث الثانوي
const fs=require('fs'),path=require('path'),vm=require('vm');
const D=__dirname,R=f=>fs.readFileSync(path.join(D,f),'utf8');
const chal=fs.existsSync(path.join(D,'chal'))?fs.readdirSync(path.join(D,'chal')).filter(f=>+f.split('.')[0]<=+(process.env.SEC3_CHAL_MAX||99)).sort((a,b)=>parseInt(a)-parseInt(b)).map(f=>R(path.join('chal',f))).join('\n'):'';
const stub='const DH=new Proxy({},{get:()=>()=>{}});const G=9.8,R_GAS=8.31;const f2=(v,n=2)=>(+v).toFixed(n);const document={querySelector:()=>null};const CHAL={};const rnd=(a,b)=>a;const hid=(n,a)=>Array(n).fill(a);';
const code=stub+R('data.js')+R('labs.js')+chal+';this.OUT={S3,LABS};';
const ctx={Math,JSON,console};vm.createContext(ctx);vm.runInContext(code,ctx);
const {S3,LABS}=ctx.OUT;
const CR={1:['فيزياء 3-1',S3.ch],2:['فيزياء 3-2',S3.ch2||[]]};
const C={},L=[];
for(const k of [1,2]){const [crs,chs]=CR[k];C[k]={t:crs,ch:chs.map(c=>({n:c.n,t:c.t,col:c.col,l:c.l}))};
 chs.forEach(c=>c.l.forEach(([id,t])=>{const x=S3.L[id];if(!x)return;const lab=LABS[x.lab]||{};
  L.push({id,t,crs,ch:c.t,chn:c.n,goals:x.goals,vocab:x.vocab,pred:{q:x.pred.q,o:x.pred.o,k:x.pred.k,ans:x.pred.ans},life:x.life,quiz:x.quiz,
   tabs:Object.keys(x.tabs).map(q=>({n:x.tabs[q].n,task:x.tabs[q].task,cols:(lab[q]&&lab[q].cols||[]).map(z=>z[0])})),bridge:x.bridge,chal:x.chal?{p:x.chal.p,hint:x.chal.hint}:null})}))}
fs.writeFileSync(path.join(D,'..','..','public','sec3-data.js'),'/* مولَّد من tools/sec3 — لا تعدّله يدويًا */\nwindow.S3TD='+JSON.stringify({C,L})+';\n');
console.log('sec3-data.js:',L.length,'lessons');
