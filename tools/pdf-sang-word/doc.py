# Đọc các trang md/pNNN.md thành danh sách mẩu (loại, trang gốc, chữ, …); ký hiệu xem QUY-TAC-GO.md
import os, re
from chung import W as S, TRANG as CAC_TRANG

# Nối câu bị ngắt giữa hai trang, đưa nhãn "Ví dụ 5." vào cạnh hình
def doc_trang():
    T=[]; 
    for n in CAC_TRANG:
        f=f'{S}md/p{n:03d}.md'
        if not os.path.exists(f): continue
        L=[l.strip() for l in open(f).read().split('\n')]; L=[l for l in L if l and not l.startswith('%%')]; dau=len(T)
        for i,l in enumerate(L):
            if l=='<<<' : T.append(('dong',n,'')); continue
            if l=='>>>':
                if i==0 and T and T[-1][0]=='dong': T.pop(); continue
                T.append(('mo',n,'')); continue
            if l.startswith('~'):
                j=len(T)-1
                while j>=0 and T[j][0] in ('dong','hinh','het'): j-=1
                if j>=0 and T[j][0] in ('chu','nhan','y','gach','cham','da','giua'): T[j]=(T[j][0],T[j][1],T[j][2].rstrip()+' '+l[1:].strip())+T[j][3:]; continue
                l=l[1:].strip()
            m=re.match(r'#(ch|bai|on|muc|de|tieu|dang)\s*([^|]*)\|(.*)',l)
            if m: T.append(('tieude',n,m[3].strip(),m[1],m[2].strip())); continue
            m=re.match(r'@(vd|bai|cau|nx|cy|lg)\s*([^|]*?)\s*(?:\|(.*))?$',l)
            if m: T.append(('nhan',n,(m[3] or '').strip(),m[1],m[2].strip())); continue
            m=re.match(r'\[\[h ([\d ]+)((?:\|[^\]]*)?)\]\]$',l)
            if m: T.append(('hinh',n,'',m[1].split(),[c.strip() for c in m[2].split('|')[1:]])); continue
            m=re.match(r'\{\{ph ([\d ]+)',l)
            if m: T.append(('ph',n,'',m[1].split())); continue
            if l=='}}': T.append(('het',n,'')); continue
            if l.startswith('|'): T.append(('hang',n,l)); continue
            if l.startswith('$$'): T.append(('toan',n,l.strip('$').strip())); continue
            if l.startswith('=>'): T.append(('phai',n,l[2:].strip())); continue
            if l.startswith('= '): T.append(('giua',n,l[2:].strip())); continue
            if l.startswith('!'): T.append(('da',n,l[1:])); continue
            if re.match(r'(\+|-|–) ',l): T.append(('gach' if l[0]=='+' else 'cham',n,l[2:].strip())); continue
            if re.match(r'(\(?([a-zđ]|[ivx]+|\d{1,2})\)) ?',l): T.append(('y',n,l)); continue
            T.append(('chu',n,l))
    def dep(t):
        t=re.sub(r'\$(\d{1,2})\s*([A-H]\d?)\$',r'\1\2',t); t=re.sub(r'\$(\d{4})\s*-\s*(\d{4})\$',r'\1–\2',t); t=re.sub(r'\s*\$\(\\%\)\$',' (%)',t)
        P=re.split(r'(\$[^$]+\$)',t); return ''.join(x if x.startswith('$') else re.sub(r'(^|[\s(:])"',r'\1“',x).replace('"','”') for x in P)
    T=[(x[0],x[1],dep(x[2]))+x[3:] for x in T]; i=0
    while i<len(T)-2: # nhãn "Ví dụ 5." đứng ngay trước khối có hình bên phải thì nằm chung dòng với chữ
        if T[i][0]=='nhan' and not T[i][2] and T[i+1][0]=='ph':
            if T[i+2][0]=='chu': T[i:i+3]=[T[i+1],('nhan',T[i+2][1],T[i+2][2])+T[i][3:]]
            else: T[i:i+2]=[T[i+1],T[i]]
        elif T[i][0]=='nhan' and not T[i][2] and T[i][3] in ('vd','bai','cau') and T[i+1][0]=='chu': T[i:i+2]=[('nhan',T[i+1][1],T[i+1][2])+T[i][3:]]
        i+=1
    return T
