# يبني صفحات «الأدوات» (unc, units, consts, plot) من قالب uni.html وأجزاء tools/tools-src/*.html
# التشغيل من جذر المستودع: python3 tools/build-tools.py
import os,re
D=os.path.dirname(os.path.abspath(__file__));P=lambda f:os.path.join(D,'..','public',f)
T=open(P('uni.html')).read()
head=T[:T.index('<main id="top">')+len('<main id="top">')]
foot=T[T.index('</main>'):T.index('<script src="stats.js"></script>')]
head=head.replace('<div class="dd cur"><button type="button" aria-expanded="false" aria-controls="dd-learn">','<div class="dd"><button type="button" aria-expanded="false" aria-controls="dd-learn">')
head=head.replace(' aria-current="page"','')
CSS=open(os.path.join(D,'tools-src','tools.css')).read()
for f in sorted(os.listdir(os.path.join(D,'tools-src'))):
    if not f.endswith('.html'):continue
    src=open(os.path.join(D,'tools-src',f)).read();title=re.match(r'<!--TITLE:(.*?)-->',src).group(1);body=src.split('-->',1)[1]
    h=re.sub(r'<title>[^<]*</title>','<title>'+title+' · مرصد الفيزياء</title>',head,count=1)
    solo='<!--SOLO-->' in body;body=body.replace('<!--SOLO-->','')
    if not solo:h=h.replace('<div class="dd"><button type="button" aria-expanded="false" aria-controls="dd-tools">','<div class="dd cur"><button type="button" aria-expanded="false" aria-controls="dd-tools">',1)
    h=h.replace('<a href="'+f+'">','<a href="'+f+'" aria-current="page">',1).replace('</style>',CSS+'</style>',1)
    body2=body.split('<!--SCRIPT-->')[0];scr=body.split('<!--SCRIPT-->')[1] if '<!--SCRIPT-->' in body else ''
    out=h+'\n<p class="wrap crumbs"><a href="index.html">الرئيسية</a> › '+('' if solo else 'أدوات › ')+title+'</p>\n'+body2+'\n'+foot+'<script src="stats.js"></script>\n<script src="tools.js"></script>\n<script src="nb-store.js"></script>\n'+scr+'\n</body>\n</html>\n'
    open(P(f),'w').write(out);print('built',f)
