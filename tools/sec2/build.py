# يجمع sec2.html: tools/shared/head.html + data.js + tools/shared/engine.js + labs.js + lessons + main.js
import os,subprocess
D=os.path.dirname(os.path.abspath(__file__));SH=os.path.join(D,'..','shared')
R=lambda f:open(os.path.join(D,f),encoding='utf-8').read()
RS=lambda f:open(os.path.join(SH,f),encoding='utf-8').read()
h=RS('head.html')
h=h.replace('<title>الثالث الثانوي · مرصد الفيزياء</title>','<title>الثاني الثانوي · مرصد الفيزياء</title>')
h=h.replace('<a href="sec3.html" aria-current="page">','<a href="sec3.html">').replace('<a href="sec2.html">الثاني','<a href="sec2.html" aria-current="page">الثاني')
h=h.replace('</style>',RS('extra.css')+'</style>')
out=h+'\n<script>'+R('data.js')+'</script>\n'+RS('engine.js')+'\n'+R('labs.js')+''.join(R(os.path.join('lessons',f)) for f in sorted(os.listdir(os.path.join(D,'lessons'))))+'</script>\n<script src="nb-store.js"></script>\n<script src="asg.js"></script>\n'+R('main.js')+'</body>\n</html>\n'
open(os.path.join(D,'..','..','public','sec2.html'),'w',encoding='utf-8').write(out)
subprocess.run(['node',os.path.join(D,'export.js')],check=True)
