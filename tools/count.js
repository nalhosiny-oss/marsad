// يستخرج مصفوفة باسمها من صفحة ويعيد عدد عناصرها
const fs=require('fs'),vm=require('vm');
function arr(file,name){const t=fs.readFileSync(file,'utf8');const k='const '+name+'=[';let i=t.indexOf(k);if(i<0)return null;i+=k.length-1;let d=0,q=null,j=i;for(;j<t.length;j++){const c=t[j];if(q){if(c==='\\'){j++;continue}if(c===q)q=null;continue}if(c==='"'||c==="'"||c==='`'){q=c;continue}if(c==='['||c==='{'||c==='(')d++;else if(c===']'||c==='}'||c===')'){d--;if(d===0){j++;break}}}
 try{return vm.runInNewContext('('+t.slice(i,j)+')',{Math,B:x=>x,nf:x=>x,String,Number})}catch(e){return 'ERR '+e.message}}
module.exports={arr};
if(require.main===module){const [f,n]=process.argv.slice(2);const a=arr(f,n);console.log(Array.isArray(a)?a.length:a)}
