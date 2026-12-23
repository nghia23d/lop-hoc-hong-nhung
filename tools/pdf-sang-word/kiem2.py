# /// script
# dependencies = ["pymupdf"]
# ///
# Đối chiếu ký hiệu Toán: đếm dấu, số mũ, chỉ số, gạch phân số giữa PDF và bản gõ. uv run kiem2.py [các trang]
# Chênh ở phân số, căn, độ thường do hình hoặc cách PDF lưu dấu: mở ảnh trang ra xem. Tử mẫu bị đảo thì máy không biết
import pymupdf as fitz, json, sys, re
from collections import Counter
import kiem as k
from chung import W as S, T0, T1, TRANG
d=k.d; K=k.K
DAU={'−':'-','+':'+','=':'=','<':'<','>':'>','≤':'≤','≥':'≥','⩽':'≤','⩾':'≥','√':'√','◦':'°','⊥':'⊥','∥':'∥','∈':'∈','·':'·','%':'%','∩':'∩','∪':'∪','±':'±','△':'△','△':'△','4':None}
def pdf(n,h):
    H=[x['box'] for x in json.load(open(f'{S}trang/p{n:03d}.json')) if x['ten'].split('-')[1] in h]; C=Counter(); mu=Counter(); trong=lambda x,y:T0<y<T1 and not any(b[0]-1<=x*K<=b[2]+1 and b[1]-1<=y*K<=b[3]+1 for b in H); ch=[]
    for b in d[n-1].get_text('rawdict')['blocks']:
        for l in b.get('lines',[]):
            for s in l['spans']:
                if s['font'].startswith(('TimesNew','HLBut','Tex','TeX','Vntopia','VnURW')) or 'Awesome' in s['font']: continue
                for c in s['chars']:
                    x,y=(c['bbox'][0]+c['bbox'][2])/2,(c['bbox'][1]+c['bbox'][3])/2
                    if not trong(x,y): continue
                    t=c['c']; ch.append((x,y))
                    if t=='̸' or t=='̸': C['≠']+=1; C['=']-=1
                    elif DAU.get(t): C[DAU[t]]+=1
                    if s['size']<=8.2 and s['font'][:2] in ('CM','VN') and not s['font'].startswith(('CMSY','VNBX','CMBX')) and t.isalnum() and s['size']>5.5: mu[t.lower()]+=1
    ps=0
    for g in d[n-1].get_drawings():
        r=g['rect']
        if r.height<1 and 2<r.width<130 and trong((r.x0+r.x1)/2,r.y0): 
            a=any(r.x0-2<x<r.x1+2 and 2<r.y0-y<13 for x,y in ch); b=any(r.x0-2<x<r.x1+2 and 2<y-r.y0<13 for x,y in ch); ps+=a and b
    return C,mu,ps
def md(n):
    t=open(f'{S}md/p{n:03d}.md').read(); _,h,_=k.md(n); t=re.sub(r'^%%.*$','',t,flags=re.M); t=re.sub(r'^#(ch|bai|on|muc|de|tieu|dang).*$','',t,flags=re.M); C=Counter(); mu=Counter(); t=re.sub(r'\[\[h [\d ]+','',t); t=re.sub(r'^(=>|=|-|\+) ','',t,flags=re.M)
    M=''.join(re.findall(r'\$([^$]+)\$',t.replace('$$','$'))); ng=re.sub(r'\$[^$]+\$','',t.replace('$$','$'))
    for a,b in (('\\neq','≠'),('\\ne ','≠'),('\\leqslant','≤'),('\\geqslant','≥'),('\\leq','≤'),('\\geq','≥'),('\\le ','≤'),('\\ge ','≥'),('\\sqrt','√'),('\\circ','°'),('\\perp','⊥'),('\\parallel','∥'),('\\in ','∈'),('\\cdot','·'),('\\cap','∩'),('\\cup','∪'),('\\pm','±'),('\\triangle','△'),('\\%','%')): C[b]+=len(re.findall(re.escape(a)+('(?![a-z])' if a[-1]!=' ' else ''),M))
    for c in '-+=<>': C[c]+=M.count(c)
    for c in '−+=<>≠≤≥°%√·': C[DAU.get(c,c) or c]+=ng.count(c)
    C['%']+=0
    for m in re.finditer(r'[\^_](\{(?:[^{}]|\{[^{}]*\})*\}|\\circ|[A-Za-z0-9])',M):
        x=re.sub(r'\\text|\\circ|[{}]','',m[1])
        for c in re.sub(r'\\[a-z]+','',x):
            if c.isalnum(): mu[c.lower()]+=1
    mu['2']+=t.count('²'); mu['3']+=t.count('³'); return C,mu,len(re.findall(r'\\d?frac',M)),h
xau=0
for n in (map(int,sys.argv[1:]) if len(sys.argv)>1 else TRANG):
    C,mu,ps,h=md(n); P,pm,pp=pdf(n,h); r=[]
    for c in '-+=<>≠≤≥√°⊥∥∈·%∩∪±':
        if P[c]!=C[c]: r.append(f'{c} pdf {P[c]} gõ {C[c]}')
    a,b=pm-mu,mu-pm
    if a or b: r.append('mũ/chỉ số thiếu '+' '.join(f'{x}×{v}' for x,v in a.items())+' thừa '+' '.join(f'{x}×{v}' for x,v in b.items()))
    if ps!=pp: r.append(f'phân số pdf {pp} gõ {ps}')
    if r: xau+=1; print(f'p{n:03d}',' | '.join(r))
print(xau,'trang có chênh')
