# お知らせ・空室カレンダーの日本語のうち、tr.js に訳がないものと、使われていない訳を出す。 python3 tools/check.py
import json,re,pathlib
R=pathlib.Path(__file__).resolve().parent.parent
st=lambda p:json.loads(re.search(r'<script id="state"[^>]*>(.*?)</script>',(R/p/'index.html').read_text(),re.S)[1])
T=json.loads('{'+(R/'tr.js').read_text().split('{',1)[1].rsplit('}',1)[0]+'}')
bad=[k for k,v in T.items() if not(isinstance(v,list) and len(v)==3 and all(isinstance(x,str) and x for x in v))]
use=[]
for x in st('news')['items']:
    a,*r=re.split(r'\n\s*\n',x['t'].replace('\r',''))
    use+=[x['n'],a,x.get('w','')]
    for l in '\n'.join(r).split('\n'):
        l=l.strip()
        if l.startswith('■'):use.append(l[1:])
        elif '｜' in l:
            p=l.split('｜');use+=[p[0]]+p[2:3]
        else:use.append(l)
for e in st('vacancy')['events']:use+=[e['n']]+[d[1] for d in e['d'] if len(d[0])<10]
ja=re.compile('[ぁ-んァ-ヶ一-龠]')
miss=[u for u in dict.fromkeys(use) if u and ja.search(u) and u not in T]
print('訳がない:',json.dumps(miss,ensure_ascii=False,indent=1));print('形がおかしい:',bad);print('使っていない:',[k for k in T if k not in use])
raise SystemExit(bool(miss or bad))
