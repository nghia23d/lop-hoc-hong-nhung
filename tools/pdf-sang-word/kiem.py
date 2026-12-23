# /// script
# dependencies = ["pymupdf"]
# ///
# Đối chiếu bản gõ với chữ trong PDF: uv run kiem.py 7 8 9 (bỏ trống là hết các trang) → in chỗ thiếu, thừa. PDF quét ảnh thì không dùng được
import pymupdf as fitz, json, sys, re, unicodedata, difflib, os
from collections import Counter
from chung import W as S, T0, T1, TRANG
d=fitz.open(S+'goc.pdf'); K=120/72
HY=dict(alpha='α',beta='β',gamma='γ',delta='δ',Delta='Δ',varphi='φ',phi='φ',pi='π',Omega='Ω',omega='ω',theta='θ',lambda_='λ',mu='μ',ell='ℓ',varOmega='Ω')
def chuan(t): t=unicodedata.normalize('NFKC',t).replace('∆','Δ').replace('ϕ','φ').replace('ı','i').replace('Ð','Đ'); return ''.join(c for c in unicodedata.normalize('NFC',t).lower() if c.isalnum())
def md(n):
    t=open(f'{S}md/p{n:03d}.md').read(); hinh=set(); sua=re.findall(r'^%%.*$',t,re.M); t=re.sub(r'^%%.*$','',t,flags=re.M)
    for m in re.finditer(r'\[\[h ([\d ]+)|\{\{ph ([\d ]+)',t): hinh|=set((m[1] or m[2]).split())
    t=re.sub(r'\[\[h [\d ]+',' ',t); t=re.sub(r'\{\{ph [\d ]+',' ',t)
    t=re.sub(r'^#(ch|bai) [^|]*\|','',t,flags=re.M); t=re.sub(r'^#on \|','',t,flags=re.M); t=re.sub(r'^#muc [^|]*\|','',t,flags=re.M); t=re.sub(r'^#(de|tieu) ([^|]*)\|',r'\2 ',t,flags=re.M); t=re.sub(r'^#dang ([^|]*)\|',r'Dạng \1 ',t,flags=re.M)
    for a,b in (('vd','Ví dụ'),('bai','Bài'),('cau','Câu')): t=re.sub(rf'^@{a} ([^|]*)\|',rf'{b} \1 ',t,flags=re.M)
    t=re.sub(r'^@nx *\|?','Nhận xét ',t,flags=re.M); t=re.sub(r'^@cy *\|?','',t,flags=re.M); t=re.sub(r'^@lg *\|?','Lời giải ',t,flags=re.M)
    t=re.sub(r'\\(begin|end)\{[^}]*\}(\{[^}]*\})?',' ',t); t=re.sub(r'\\(mathbb|mathrm|text|textbf|textit|mathbf|operatorname|widehat|overline|frac|dfrac|sqrt)\b',' ',t)
    t=re.sub(r'\\([A-Za-z]+)',lambda m:HY.get(m[1],' '),t); return chuan(t),hinh,sua
def pdf(n,hinh):
    H=[h['box'] for h in json.load(open(f'{S}trang/p{n:03d}.json')) if h['ten'].split('-')[1] in hinh]; tat='' ; doan=[]
    for b in d[n-1].get_text('rawdict')['blocks']:
        for l in b.get('lines',[]):
            cu=''; x1=None
            for s in l['spans']:
                if 'Awesome' in s['font'] or s['font'].startswith(('HLBut','TimesNew')) or (len(s['chars'])==1 and s['size']>14 and s['chars'][0]['c'] in 'ABCDE'): continue
                chu=s['font'].startswith(('VN','TeXG','Vn'))
                for c in s['chars']:
                    x,y=(c['bbox'][0]+c['bbox'][2])/2,(c['bbox'][1]+c['bbox'][3])/2
                    if not T0<y<T1 or any(h[0]-1<=x*K<=h[2]+1 and h[1]-1<=y*K<=h[3]+1 for h in H): continue
                    tat+=c['c']
                    if chu and not (x1 is not None and c['bbox'][0]-x1>9): cu+=c['c']
                    else: doan.append(cu); cu=c['c'] if chu else ''
                    x1=c['bbox'][2]
            doan.append(cu)
    return chuan(tat),[a for a in doan if len(chuan(a))>=5]
def kiem(n):
    if not os.path.exists(f'{S}md/p{n:03d}.md'): print(f'p{n:03d}: CHƯA CÓ'); return False
    m,h,sua=md(n); p,doan=pdf(n,h); thieu,thua=Counter(p)-Counter(m),Counter(m)-Counter(p); sai=[]
    for a in doan:
        c=chuan(a)
        if c not in m:
            i=max(range(0,max(1,len(m)-len(c)+1),1),key=lambda i:sum(x==y for x,y in zip(m[i:i+len(c)],c))) if len(m)<6000 else 0; sai.append((a.strip(),m[max(0,i-2):i+len(c)+2]))
    ok=not sai and sum(thieu.values())+sum(thua.values())==0
    print(f'p{n:03d}: {"KHỚP" if ok else "LỆCH"}  ({len(p)} ký tự, thiếu {sum(thieu.values())}, thừa {sum(thua.values())})')
    if not ok:
        if thieu: print('   trong PDF có mà bản gõ thiếu:',' '.join(f'{k}×{v}' for k,v in thieu.most_common(25)))
        if thua: print('   bản gõ thừa:',' '.join(f'{k}×{v}' for k,v in thua.most_common(25)))
        for a,b in sai[:12]: print('   PDF:',a,'\n   gõ :',b)
        for x in sua: print('   ',x)
    return ok
if __name__=='__main__': r=[kiem(int(x)) for x in sys.argv[1:] or TRANG]; print(f'{sum(r)}/{len(r)} trang khớp hoàn toàn')
