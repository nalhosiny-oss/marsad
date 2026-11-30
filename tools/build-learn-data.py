"""يبني public/learn-data.js من مستودع موقع المعامل (vl).
التشغيل:  python3 tools/build-learn-data.py /path/to/vl
يقرأ كل صفحة فصل فيها تبويب «توقّع ثم جرّب»، ويستخرج أسئلة ما قبل المعمل
ومواقف «توقّع ثم جرّب» وأسئلة ما بعد المعمل، ثم يكتب فهرسًا مختصرًا للمرصد.
لا يغيّر شيئًا في موقع المعامل."""
import sys, os, re, json, glob, html

vl = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/nalhosiny-oss/vl'
pub = os.path.join(vl, 'public')
out = os.path.join(os.path.dirname(__file__), '..', 'public', 'learn-data.js')

def plain(s):
    s = re.sub(r'<[^>]+>', '', s or '')
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()

def chap_num(p):
    m = re.search(r'/(\d+)\.html$', p)
    return int(m.group(1)) if m else 0

courses = {}
for page in sorted(glob.glob(os.path.join(pub, '*', '[0-9]*.html')), key=lambda p: (p.split(os.sep)[-2], chap_num(p))):
    t = open(page, encoding='utf-8').read()
    m = re.search(r'data-src="\.\./(assets/[^"#]+/pp/[^"#]+\.html)#poe"', t)
    if not m:
        continue
    pp = os.path.join(pub, m.group(1))
    if not os.path.exists(pp):
        continue
    s = open(pp, encoding='utf-8').read()
    dm = re.search(r'const D=(\{.*?\});\n', s, re.S)
    if not dm:
        continue
    try:
        D = json.loads(dm.group(1))
    except Exception:
        continue
    code = page.split(os.sep)[-2]
    h1 = re.search(r'<h1>(.*?)</h1>', t, re.S)
    c = courses.setdefault(code, {'k': code, 'n': plain(D.get('course', code)), 'code': D.get('code', ''), 'ch': []})
    c['ch'].append({
        'u': code + '/' + os.path.basename(page),
        't': plain(h1.group(1)) if h1 else plain(D.get('title', '')),
        'pre': len(D.get('pre', [])),
        'post': len(D.get('post', [])),
        'poe': [{'t': plain(x.get('t', '')), 'q': plain(x.get('q', ''))} for x in D.get('poe', [])],
    })

data = sorted(courses.values(), key=lambda c: c['code'])
tot = {'courses': len(data), 'chapters': sum(len(c['ch']) for c in data),
       'pre': sum(x['pre'] for c in data for x in c['ch']),
       'poe': sum(len(x['poe']) for c in data for x in c['ch']),
       'post': sum(x['post'] for c in data for x in c['ch'])}
with open(out, 'w', encoding='utf-8') as f:
    f.write('/* يُولَّد بالأمر: python3 tools/build-learn-data.py <مسار مستودع vl> — لا تعدّله يدويًا */\n')
    f.write('window.LEARN=' + json.dumps({'tot': tot, 'courses': data}, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(tot, os.path.getsize(out), 'bytes')
