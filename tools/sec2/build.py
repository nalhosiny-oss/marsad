# يجمع sec2.html من أجزائه: head.html + data.js + engine.js + labs.js + main.js
import os
D=os.path.dirname(os.path.abspath(__file__));R=lambda f:open(os.path.join(D,f)).read()
h=R('head.html')
h=h.replace('<title>الثالث الثانوي · مرصد الفيزياء</title>','<title>الثاني الثانوي · مرصد الفيزياء</title>')
old='<a href="sec3.html" aria-current="page">الثالث الثانوي<small>دروس فيزياء 3 بمعاملها</small></a>'
h=h.replace(old,'<a href="sec2.html" aria-current="page">الثاني الثانوي<small>دروس فيزياء 2 بمعاملها</small></a><a href="sec3.html">الثالث الثانوي<small>دروس فيزياء 3 بمعاملها</small></a>')
h=h.replace('</style>',R('extra.css')+'</style>')
out=h+'\n<script>'+R('data.js')+'</script>\n'+R('engine.js')+'\n'+R('labs.js')+''.join(R(os.path.join('lessons',f)) for f in sorted(os.listdir(os.path.join(D,'lessons'))))+'</script>\n<script src="nb-store.js"></script>\n<script src="asg.js"></script>\n'+R('main.js')+'</body>\n</html>\n'
open(os.path.join(D,'..','..','public','sec2.html'),'w').write(out)
import subprocess
subprocess.run(['node',os.path.join(D,'export.js')],check=True)
