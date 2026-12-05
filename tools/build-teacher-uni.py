#!/usr/bin/env python3
"""يحدّث قائمة المقررات الجامعية (UNI) في ركن المعلم teacher.html.

الاستعمال:
    python3 tools/build-teacher-uni.py <مسار نسخة مستودع vl>

- الوحدات (U) والتجارب العملية (P) ورابط المقرر تُؤخذ من DATA في public/index.html.
- صفحة مواءمة الأنشطة مع المخرجات (map) تُضاف تلقائيًا إذا وُجد public/<s>/clo-map.html في vl
- مخرجات التعلم (clo) والألوان تُؤخذ من مستودع vl للمقررات الجديدة فقط
  (assets/<s>/clo.html و COURSES في public/index.html)؛ المقررات الموجودة تحتفظ بمخرجاتها.
- لا يعدّل مستودع vl.
"""
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, 'public')


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def data():
    s = read(os.path.join(PUB, 'index.html'))
    i = s.index('const DATA=') + 11
    j = s.index('</script>', i)
    return json.loads(s[i:j].strip().rstrip(';'))


def vl_courses(vl):
    s = read(os.path.join(vl, 'public', 'index.html'))
    out = {}
    for obj in re.findall(r'\{[^{}]*href:"[^"]*"[^{}]*\}', s):
        f = dict(re.findall(r'(\w+):"([^"]*)"', obj))
        if 'href' in f and 'col' in f:
            out[f['href'].split('/')[0]] = {'n': f.get('name', ''), 'code': f.get('code', ''), 'col': f['col'], 'acc': f.get('acc', f['col'])}
    return out


def clo(vl, slug):
    p = os.path.join(vl, 'public', 'assets', slug, 'clo.html')
    if not os.path.exists(p):
        return []
    s = read(p)
    groups = []
    for g in re.findall(r'<(?:div|section) class="g">(.*?)</ul>', s, re.S):
        h = re.search(r'<h3>(.*?)</h3>', g, re.S)
        items = re.findall(r'<li><span class="c">(.*?)</span><span>(.*?)</span></li>', g, re.S)
        if h and items:
            groups.append([html.unescape(h.group(1).strip()),
                           [[html.unescape(c.strip()), html.unescape(re.sub(r'<[^>]+>', '', t).strip())] for c, t in items]])
    return groups


def main():
    vl = sys.argv[1] if len(sys.argv) > 1 else None
    tp = os.path.join(PUB, 'teacher.html')
    t = read(tp)
    a = t.index('const UNI=') + 10
    b = t.index('];', a) + 1
    uni = json.loads(t[a:b])
    by = {u['s']: u for u in uni}
    D = data()
    vc = vl_courses(vl) if vl else {}
    added = []
    for c in D['C']:
        s = c['href'].split('/')[0]
        U = sorted([x for x in D['L'] if x['u'].startswith(s + '/') and '/lab/' not in x['u']], key=lambda x: x.get('n', 0))
        U = [{'t': x['t'], 'u': x['u'], 'x': x.get('x', '')} for x in U]
        P = [{'t': x['t'], 'u': x['u']} for x in D['P'] if x['u'].startswith(s + '/lab/')]
        if s in by:
            e = by[s]
            e.update({'n': c['name'], 'code': c['code'], 'U': U, 'P': P, 'cu': c['href']})
            if c.get('lv'):
                e['lv'] = c['lv']
            if vl and os.path.exists(os.path.join(vl, 'public', s, 'clo-map.html')):
                e['map'] = s + '/clo-map.html'
            if vl and not e.get('clo'):
                e['clo'] = clo(vl, s)
                if s in vc:
                    e['col'], e['acc'] = vc[s]['col'], vc[s]['acc']
                added.append(c['name'] + ' (مخرجات التعلم)' if e['clo'] else c['name'] + ' (بلا مخرجات تعلم)')
        else:
            if not vl:
                print('تخطّي مقرر جديد (يحتاج مسار vl):', c['name'])
                continue
            v = vc.get(s, {})
            e = {'s': s, 'g': c.get('g', 'msc'), 'lv': c.get('lv'), 'n': c['name'], 'code': c['code'],
                 'col': v.get('col', '#3d3a8c'), 'acc': v.get('acc', '#7fd1c7'), 'en': bool(c.get('en')),
                 'clo': clo(vl, s), 'U': U, 'P': P, 'cu': c['href']}
            uni.append(e)
            added.append(c['name'] + ('' if e['clo'] else ' (بلا مخرجات تعلم)'))
    t = t[:a] + json.dumps(uni, ensure_ascii=False) + t[b:]
    with open(tp, 'w', encoding='utf-8') as f:
        f.write(t)
    print('ركن المعلم:', len(uni), 'مقررًا', '؛ أُضيف:', '، '.join(added) if added else 'لا شيء')


if __name__ == '__main__':
    main()
