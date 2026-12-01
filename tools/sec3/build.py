# يجمع sec3.html: tools/shared/head.html + data.js + tools/shared/engine.js + labs.js + chal/*.js + main.js
import os,subprocess
D=os.path.dirname(os.path.abspath(__file__));SH=os.path.join(D,'..','shared')
R=lambda f:open(os.path.join(D,f),encoding='utf-8').read()
RS=lambda f:open(os.path.join(SH,f),encoding='utf-8').read()
h=RS('head.html').replace('</style>',RS('extra.css')+'</style>')
CD=os.path.join(D,'chal')
# SEC3_CHAL_MAX=n يبني تحديات الفصول حتى n فقط (لنشر الدفعات المراجعة وحدها)
MX=int(os.environ.get('SEC3_CHAL_MAX','99'))
chal=''.join(R(os.path.join('chal',f)) for f in sorted(os.listdir(CD),key=lambda x:int(x.split('.')[0])) if int(f.split('.')[0])<=MX) if os.path.isdir(CD) else ''
out=h+'<script>'+R('data.js')+'</script>\n'+RS('engine.js')+'\n'+R('labs.js')+'\n'+chal+'</script>\n<script src="nb-store.js"></script>\n<script src="asg.js"></script>\n'+R('main.js')+'</body>\n</html>\n'
open(os.path.join(D,'..','..','public','sec3.html'),'w',encoding='utf-8').write(out)
subprocess.run(['node',os.path.join(D,'export.js')],check=True)
