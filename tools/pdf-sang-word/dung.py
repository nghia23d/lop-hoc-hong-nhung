# /// script
# dependencies = ["pymupdf", "pillow", "python-docx", "lxml", "numpy", "pypandoc_binary"]
# ///
# Dựng file Word từ các trang md/pNNN.md. uv run dung.py [ra.docx] [sotrang.json]. Thường gọi qua lam.sh
import re, os, sys, json, io, subprocess, zipfile, uuid, html, glob
from docx import Document
from docx.shared import Cm, Pt, Emu
from docx.opc.part import Part
from docx.opc.packuri import PackURI
from lxml import etree
from PIL import Image
import numpy as np
from chung import W as S, C, GOC
from doc import doc_trang
WEB=GOC+'../../public/assets/'
# thông tin cô Nhung lấy từ src/config.mjs, không chép lại ở đây
CO=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {SITE as s} from '"+GOC+"../../src/config.mjs'; console.log(JSON.stringify([s.phoneText,s.address,s.teacher,s.name]))"]))
RA=sys.argv[1] if len(sys.argv)>1 else S+'ra.docx'; TRANG=json.load(open(sys.argv[2])) if len(sys.argv)>2 else {}
XANH,XANHD,MUC,VANG,VANGN,NHAT,NEN,VIEN,DO='2563EB','1D4FCC','17203D','FFC21F','FFE9A6','EAF1FF','F3F8FF','A9C0EE','E1272C'
SDT,DIACHI,GV,LOP=CO
PDF=os.environ.get('PDF') # bản chỉ để xuất PDF
RONG=17.4 # cm, bề ngang phần chữ (A4 trừ lề 1,8)
NS={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main','m':'http://schemas.openxmlformats.org/officeDocument/2006/math','r':'http://schemas.openxmlformats.org/officeDocument/2006/relationships','wp':'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing','a':'http://schemas.openxmlformats.org/drawingml/2006/main','pic':'http://schemas.openxmlformats.org/drawingml/2006/picture'}
XN=' '.join(f'xmlns:{k}="{v}"' for k,v in NS.items()); W='{%s}'%NS['w']; M='{%s}'%NS['m']
esc=lambda t:html.escape(t,quote=False)

# ---------- 2. Công thức LaTeX → công thức Word ----------
TOAN={}
def sach(t):
    t=t.strip(); t=re.sub(r'\\overset\{\\(?:frown|smile)\}',r'\\overparen',t); t=t.replace('\\wideparen','\\overparen').replace('\\dfrac','\\frac').replace('\\tfrac','\\frac').replace('\\varDelta','\\Delta').replace('−','-').replace('°','^\\circ '); t=re.sub(r'(\d),\s*(?=\d)',r'\1{,}',t) if not re.search(r'[;(]\s*-?\d+,\d+\s*[;)]',t) or True else t
    return t
def so(t): return re.fullmatch(r'[-−+]?\s?\d[\d  ]*(,\d+)?\s*[%°]?',do_(t).replace('\\%','%').strip())
def do_(t): return re.sub(r'\s*\^\{?\\circ\}?\s*','°',t)
def gom(T):
    K=set()
    for x in T:
        for s in [x[2]]:
            if x[0]=='toan': K.add(sach(s)); continue
            K|={sach(a) for a in re.findall(r'\$([^$]+)\$',s) if not so(a)}
        if x[0]=='hinh':
            for c in x[4]: K|={sach(a) for a in re.findall(r'\$([^$]+)\$',c) if not so(a)}
    K=sorted(K); open(S+'ct.md','w').write('\n\n'.join(f'${k}$' for k in K)); import pypandoc
    subprocess.run([pypandoc.get_pandoc_path(),'-f','markdown+tex_math_dollars',S+'ct.md','-o',S+'ct.docx'],check=True,capture_output=True)
    R=etree.fromstring(zipfile.ZipFile(S+'ct.docx').read('word/document.xml')); P=[p for p in R.iter(W+'p')]; assert len(P)==len(K),(len(P),len(K)); hong=[]
    for k,p in zip(K,P):
        o=p.find(M+'oMath')
        if o is None or p.find(W+'r') is not None: hong.append(k)
        if o is not None: TOAN[k]=etree.tostring(lam_dep(o),encoding='unicode')
    if hong: print('CÔNG THỨC KHÔNG ĐỔI ĐƯỢC:',*hong,sep='\n  ')
def lam_dep(o):
    # gộp các mảnh liền nhau (A,B,C → ABC; 0 , 75 → 0,75), phân số để cỡ lớn, chữ dùng Cambria Math
    for e in list(o.iter()):
        if e.tag in (M+'oMath',M+'e',M+'num',M+'den',M+'sup',M+'sub',M+'lim',M+'fName'):
            i=0; C=list(e)
            while i<len(C)-1:
                a,b=C[i],C[i+1]
                if a.tag==b.tag==M+'r':
                    ta,tb=a.find(M+'t'),b.find(M+'t'); ka,kb=[x.find(f'{M}rPr/{M}sty') for x in (a,b)]; ka,kb=[(k.get(M+'val') if k is not None else '') for k in (ka,kb)]; sa,sb=ta.text or '',tb.text or ''; na,nb=re.fullmatch(r'[\d,.]+',sa),re.fullmatch(r'[\d,.]+',sb)
                    if all(x.find(M+'rPr/'+M+q) is None for x in (a,b) for q in ('nor','scr')) and ((ka==kb and bool(na)==bool(nb)) or (na and nb and not (sb==',' and i+2<len(C) and not re.match(r'\d',''.join(C[i+2].itertext()) or ' ')))): ta.text=sa+sb; e.remove(b); C.pop(i+1); continue
                i+=1
    for r in o.iter(M+'r'):
        t=r.find(M+'t'); t.set('{http://www.w3.org/XML/1998/namespace}space','preserve'); p=etree.SubElement(r,W+'rPr'); r.remove(p); r.insert(1 if r.find(M+'rPr') is not None else 0,p); f=etree.SubElement(p,W+'rFonts'); f.set(W+'ascii','Cambria Math'); f.set(W+'hAnsi','Cambria Math')
    for q in o.iter(M+'rPr'): # đúng thứ tự Word quy định
        if q.find(M+'nor') is not None:
            for e in q.findall(M+'sty'): q.remove(e)
    for u in list(o.iter(M+'sSup')):
        if ''.join(u.find(M+'sup').itertext())!='∘': continue
        C=list(u.find(M+'e')); d=etree.fromstring(f'<m:r xmlns:m="{NS["m"]}"><m:rPr><m:sty m:val="p"/></m:rPr><m:t>°</m:t></m:r>'); g=u.getparent(); k=g.index(u); g.remove(u)
        if len(C)==1 and C[0].tag==M+'r' and re.fullmatch(r'[\d,]+',C[0].find(M+'t').text): C[0].find(M+'t').text+='°'; g.insert(k,C[0])
        else:
            for e in C+[d]: g.insert(k,e); k+=1
    if PDF: # LibreOffice vẽ dấu cung bị lệch, bản PDF dùng dấu ghép
        for u in list(o.iter(M+'groupChr')):
            c=''.join(u.find(M+'e').itertext())
            if len(c)==2: u.getparent().replace(u,etree.fromstring(f'<m:r xmlns:m="{NS["m"]}"><m:t>{c[0]}\u0361{c[1]}</m:t></m:r>'))
    for q in o.iter(M+'mcPr'): q.insert(0,q.find(M+'count'))
    for f in o.iter(M+'f'):
        if any(a.tag in (M+'sup',M+'sub') or a.tag==M+'f' for a in f.iterancestors()): continue
        for k in ('num','den'):
            e=f.find(M+k); g=etree.Element(M+'argPr'); s=etree.SubElement(g,M+'argSz'); s.set(M+'val','1'); e.insert(0,g)
    return o

# ---------- 3. Chữ, đoạn ----------
def r(t,b=0,i=0,mau='',nen='',co=0,phong='',them=''):
    if not t: return ''
    pr=(f'<w:rFonts w:ascii="{phong}" w:hAnsi="{phong}" w:cs="{phong}"/>' if phong else '')+('<w:b/>' if b else '')+('<w:i/>' if i else '')+(f'<w:color w:val="{mau}"/>' if mau else '')+(f'<w:sz w:val="{int(co*2)}"/>' if co else '')+(f'<w:shd w:val="clear" w:color="auto" w:fill="{nen}"/>' if nen else '')+them
    return f'<w:r>{"<w:rPr>"+pr+"</w:rPr>" if pr else ""}'+''.join('<w:tab/>' if x=='\t' else f'<w:t xml:space="preserve">{esc(x)}</w:t>' for x in re.split('(\t)',t) if x)+'</w:r>'
def chu(t,b=0,i=0,mau=''):
    # **đậm**, *nghiêng*, $công thức$
    o=''
    for x in re.split(r'(\$[^$]+\$)',t):
        if x.startswith('$') and len(x)>2:
            k=x[1:-1]
            if so(k): o+=do_(k).replace('\\%','%').replace('-','−').strip()
            else: o+='\x01'+sach(k)+'\x01'
        else: o+=x
    kq=''; D,N=b,i
    for x in re.split('(\x01[^\x01]*\x01|\\*\\*|\\*)',o):
        if x.startswith('\x01'): kq+=TOAN.get(x[1:-1],r(x[1:-1],mau='FF0000'))
        elif x=='**': D=not D
        elif x=='*': N=not N
        else: kq+=r(x,D,N,mau)
    return kq
def p(kieu,ruot,them=''): return f'<w:p><w:pPr><w:pStyle w:val="{kieu}"/>{them}</w:pPr>{ruot}</w:p>'
def phang(t): # công thức trong tiêu đề → chữ thường để mục lục gọn
    def f(m):
        k=m[1]; k=re.sub(r'\\(neq|ne)\b','≠',k); k=re.sub(r'\\geq?\b','≥',k); k=k.replace('\\Delta','Δ').replace('\\pi','π'); k=re.sub(r'\^\{?2\}?','²',k); k=re.sub(r'\^\{?3\}?','³',k); k=re.sub(r'\s*([=≠≥])\s*',r' \1 ',k); return re.sub(r'\\[a-z]+|[{}]','',k).strip()
    return re.sub(r'\s+',' ',re.sub(r'\$([^$]+)\$',f,t)).replace('**','').replace('*','')
def dai(t): # ước bề ngang (cm) của một mẩu chữ có công thức, cỡ 12
    if t.startswith('[[h '): return 2.9
    def f(m):
        k=m[1]
        for _ in range(3): k=re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}',lambda g:max(g[1],g[2],key=len)+' ',k)
        k=re.sub(r'\\(widehat|overparen|text|mathbb|overline|sqrt|left|right|begin\{cases\}|end\{cases\})','',k); k=re.sub(r'\\[a-zA-Z]+','x',k); return re.sub(r'[{}^_\\]','',k)+' '
    t=re.sub(r'\$([^$]+)\$',f,t).replace('*',''); return sum(.36 if c.isupper() or c in 'mw—≠=' else .11 if c in ' .,;:il|()' else .215 for c in t)
ID=[0]
def nhay(t): return re.split(r'\s*\|\|\s*',t)

# ---------- 4. Hình ----------
HINH={}
def anh(n,k,trong):
    kh=(n,k,trong)
    if kh in HINH: return HINH[kh]
    ten=f'p{n:03d}-{k}'; H=[h for h in json.load(open(f'{S}trang/p{n:03d}.json')) if h['ten']==ten]
    if not H: print('THIẾU HÌNH',ten); return None
    b=H[0]['box']; pt=((b[2]-b[0])*.6*1.08,(b[3]-b[1])*.6*1.08); im=Image.open(f'{S}hinh/{ten}.png').convert('RGB'); A=np.asarray(im); nho=np.asarray(im.resize((max(1,im.width//4),max(1,im.height//4)))); mau=len(np.unique(nho.reshape(-1,3)//8,axis=0)); buf=io.BytesIO()
    if mau>900: im.thumbnail((int(pt[0]/72*240),int(pt[1]/72*240))); im.save(buf,'JPEG',quality=86); duoi='jpg'
    else:
        # nền: màu gặp nhiều nhất ở mép; trong khung lý thuyết thì cho nền trong suốt
        me=np.concatenate([A[0],A[-1],A[:,0],A[:,-1]]); u,c=np.unique(me,axis=0,return_counts=True); nen=u[c.argmax()].astype(float)
        if trong and nen.min()>225:
            a=np.clip(((nen-A)/nen).max(2),0,1); C=np.where(a[...,None]>.004,(A-(1-a[...,None])*nen)/np.maximum(a[...,None],.004),0); im=Image.fromarray(np.dstack([np.clip(C,0,255),a*255]).astype(np.uint8),'RGBA')
            im=im.quantize(128,method=Image.Quantize.FASTOCTREE)
        else:
            if nen.min()>225 and nen.min()<255: A=np.clip(A.astype(float)*255/nen,0,255).astype(np.uint8); im=Image.fromarray(A)
            im=im.quantize(64 if mau<200 else 200,dither=0)
        im.save(buf,'PNG',optimize=True); duoi='png'
    f=f'{S}ra-hinh/{ten}{"-t" if trong else ""}.{duoi}'; os.makedirs(S+'ra-hinh',exist_ok=True); open(f,'wb').write(buf.getvalue()); rid,_=doc.part.get_or_add_image(f); HINH[kh]=(rid,pt); return HINH[kh]
def ve(n,k,trong,toida): # toida: bề ngang lớn nhất (cm)
    a=anh(n,k,trong)
    if not a: return '',0
    rid,(w,h)=a; s=min(1,toida*28.35/w,20*28.35/h); w,h=w*s,h*s; ID[0]+=1; cx,cy=int(w*12700),int(h*12700)
    return f'<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="{cx}" cy="{cy}"/><wp:docPr id="{ID[0]}" name="Hình {ID[0]}" descr="Hình minh họa"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="{ID[0]}" name="hinh-{n}-{k}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="{rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>',w/28.35

# ---------- 5. Bảng ----------
KHONG='<w:tblBorders>'+''.join(f'<w:{c} w:val="nil"/>' for c in ('top','left','bottom','right','insideH','insideV'))+'</w:tblBorders>'
tw=lambda cm:int(round(cm*567))
def o_bang(ruot,w,them=''): return f'<w:tc><w:tcPr><w:tcW w:w="{tw(w)}" w:type="dxa"/>{them}</w:tcPr>{ruot}</w:tc>'
def bang(H,rong,tr=0): # H: các dòng "| a | b |", tr: trang gốc (để tìm hình nằm trong ô)
    L=[[c.strip() for c in re.split(r'(?<!\\)\|',h.strip().strip('|').strip() if h.strip().endswith('|') else h.strip().lstrip('|'))] for h in H]; L=[]
    for h in H:
        x=h.strip(); x=x[1:] if x.startswith('|') else x; x=x[:-1] if x.endswith('|') else x; c=[y.strip() for y in x.split('|')]
        if all(re.fullmatch(r':?-{2,}:?',y) for y in c): continue
        L.append(c)
    m=max(map(len,L)); L=[c+['']*(m-len(c)) for c in L]
    w=[max([.75]+[dai(c[j])+.45 for c in L if c[j] not in ('<<','^^') and not (j+1<m and c[j+1]=='<<')]) for j in range(m)]; hep=[max([0.9]+[max([dai(x)+.4 for x in c[j].split()] or [0]) if '$' not in c[j] else min(dai(c[j])+.4,3.2) for c in L if c[j] not in('<<','^^')]) for j in range(m)]
    # hàng gộp dài hơn tổng các cột thì nới đều
    for c in L:
        j=0
        while j<m:
            k=j+1
            while k<m and c[k]=='<<': k+=1
            can=dai(c[j])+.45
            if k-j>1 and can>sum(w[j:k]) and can<rong: d=(can-sum(w[j:k]))/(k-j); w[j:k]=[v+d for v in w[j:k]]
            j=k
    if sum(w)>rong:
        t=sum(w); h=[min(a,b) for a,b in zip(hep,w)]; du=max(0,rong-sum(h)); th=sum(w)-sum(h) or 1; w=[a+(b-a)*du/th for a,b in zip(h,w)]; s=rong/sum(w) if sum(w)>rong else 1; w=[v*s for v in w]
    tho=all(re.fullmatch(r'[-−\d,.\s$;%]*',y) for c in L for y in c); cot=m>2 and all(len(re.sub(r'[\s$?]','',c[0]))>0 for c in L) and len(L)<=3; o=''
    for i,c in enumerate(L):
        hg=''; j=0
        while j<m:
            k=j+1
            while k<m and c[k]=='<<': k+=1
            g=(f'<w:gridSpan w:val="{k-j}"/>' if k-j>1 else ''); 
            if c[j]=='^^': g+='<w:vMerge/>'
            elif i+1<len(L) and L[i+1][j]=='^^': g+='<w:vMerge w:val="restart"/>'
            dam=not tho and (j==0 if cot else i==0); g+=(f'<w:shd w:val="clear" w:color="auto" w:fill="{NHAT}"/>' if dam else '')+'<w:vAlign w:val="center"/>'; t='' if c[j]=='^^' else c[j]
            hc=re.fullmatch(r'\[\[h (\d+)\]\]',t)
            hg+=o_bang(p('Hinh',ve(tr,hc[1],False,sum(w[j:k])-.2)[0]) if hc else p('OBang',chu(t),('<w:keepNext/>' if i<len(L)-1 and len(L)<=12 else '')+('<w:jc w:val="left"/>' if len(t)>60 else '')),sum(w[j:k]),g); j=k
        o+=f'<w:tr><w:trPr><w:cantSplit/><w:jc w:val="center"/></w:trPr>{hg}</w:tr>'
    return f'<w:tbl><w:tblPr><w:tblW w:w="{tw(sum(w))}" w:type="dxa"/><w:jc w:val="center"/><w:tblBorders>'+''.join(f'<w:{c} w:val="single" w:sz="6" w:space="0" w:color="{VIEN}"/>' for c in ('top','left','bottom','right','insideH','insideV'))+f'</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="40" w:type="dxa"/><w:left w:w="70" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+''.join(f'<w:gridCol w:w="{tw(v)}"/>' for v in w)+f'</w:tblGrid>{o}</w:tbl>'
DEM=p('Dem','')

# ---------- 6. Dựng từng phần ----------
NHAN={'vd':('ViDu','Ví dụ {}.',dict(mau=XANH)),'bai':('BaiTap','Bài {}.',dict(mau=MUC,nen=VANGN)),'cau':('CauHoi','Câu {}.',dict(mau=XANHD,nen=NHAT)),'nx':('GhiChu','Nhận xét.',dict(mau=DO,i=1)),'cy':('GhiChu','Chú ý.',dict(mau=DO,i=1)),'lg':('GhiChu','Lời giải.',dict(mau=XANH,i=1))}
MUCLUC=[]
def y_nhieu(t,rong,dapan,lui):
    # nhiều ý trên một hàng: chia cột bằng điểm dừng tab; ý dài quá thì xuống bớt cột
    L=nhay(t); n=len(L); c=(rong-lui)/n; o=[]
    def nhan(x):
        m=re.match(r'(\(?(?:[a-zđ]|[ivx]+|\d{1,2})\)|[A-D][.)]?)\s*(.*)$',x.strip(),re.S); a,b=(m[1],m[2]) if m else ('',x)
        return (r(a.rstrip('.)')+'.',1,mau=XANH)+r(' ')+chu(b)) if dapan else (r(a+' ')+chu(b))
    if n==1:
        m=re.match(r'(\(?(?:[a-zđ]|[ivx]+|\d{1,2})\)|[A-D][.)]?)\s*(.*)$',L[0].strip(),re.S); a,b=(m[1],m[2]) if m else ('',L[0]); return p('DapAn' if dapan else 'YNho',(r(a.rstrip('.)')+'.\t',1,mau=XANH) if dapan else r(a+'\t'))+chu(b))
    d=max(dai(x)+.35 for x in L)
    k=n if d<c else 2 if n==4 and d<(rong-lui)/2 else 1
    if k==1: return ''.join(y_nhieu(x,rong,dapan,lui) for x in L)
    c=(rong-lui)/k; tab='<w:tabs>'+''.join(f'<w:tab w:val="left" w:pos="{tw(lui+c*j)}"/>' for j in range(1,k))+f'</w:tabs><w:ind w:left="{tw(lui)}" w:firstLine="0"/><w:jc w:val="left"/>'
    return ''.join(p('DapAn' if dapan else 'YNho',r('\t').join(nhan(x) for x in L[i:i+k]),tab) for i in range(0,n,k))
def dung(T,rong=RONG,trong=False):
    o=[]; i=0
    while i<len(T):
        x=T[i]; k,n,t=x[:3]
        if k=='mo':
            j=i+1
            while j<len(T) and T[j][0]!='dong': j+=1
            o.append(khung(dung(T[i+1:j],rong-.75,True),rong)+DEM); i=j+1; continue
        if k=='ph':
            j=i+1
            while j<len(T) and T[j][0]!='het': j+=1
            # hình bên phải chữ
            td=rong*.52; H=[ve(n,h,trong,td) for h in x[3]]; ngang=sum(h[1] for h in H)+.3*(len(H)-1); xep=ngang>rong*.55; wh=(max(h[1] for h in H) if xep else ngang)+.35 if H and any(h[0] for h in H) else 0
            if not wh: o.append(dung(T[i+1:j],rong,trong)); i=j+1; continue
            trai=dung(T[i+1:j],rong-wh,trong) or p('Than',''); trai+=('' if not trai.endswith('</w:tbl>') else DEM); phai=''.join(p('Hinh',h[0]) for h in H) if xep else p('Hinh',r('  ').join(h[0] for h in H))
            o.append(f'<w:tbl><w:tblPr><w:tblW w:w="{tw(rong)}" w:type="dxa"/>{KHONG}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="{tw(rong-wh)}"/><w:gridCol w:w="{tw(wh)}"/></w:tblGrid><w:tr><w:trPr><w:cantSplit/></w:trPr>{o_bang(trai,rong-wh,"<w:tcMar><w:right w:w=%s w:type=%s/></w:tcMar>"%(chr(34)+"113"+chr(34),chr(34)+"dxa"+chr(34)))}{o_bang(phai,wh)}</w:tr></w:tbl>'+DEM); i=j+1; continue
        if k=='hang':
            j=i
            while j<len(T) and T[j][0]=='hang': j+=1
            o.append(bang([a[2] for a in T[i:j]],rong,n)+DEM); i=j; continue
        if k=='hinh':
            if len(x[3])>1 and not any(x[4]):
                K=x[3]; be=lambda a:(anh(n,a,trong) or (0,(0,0)))[1][0]/28.35; h_=-(-sum(map(be,K))//(rong*1.45)); c=int(-(-len(K)//max(1,h_))); hg=[K[j:j+c] for j in range(0,len(K),c)]; s=min([1]+[(rong-.45*len(g))/sum(map(be,g)) for g in hg])
                o.append(''.join(p('Hinh',r('    ').join(ve(n,a,trong,be(a)*s)[0] for a in g),'<w:keepNext/>' if g is not hg[-1] else '') for g in hg)); i+=1; continue
            H=[ve(n,h,trong,rong/len(x[3])-.3 if len(x[3])>1 else rong) for h in x[3]]
            if any(x[4]) and len(H)>1: # mỗi hình một ô, chú thích dưới hình
                w=rong/len(H); cc=x[4]+['']*(len(H)-len(x[4])); o.append(f'<w:tbl><w:tblPr><w:tblW w:w="{tw(rong)}" w:type="dxa"/>{KHONG}<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>'+f'<w:gridCol w:w="{tw(w)}"/>'*len(H)+'</w:tblGrid><w:tr><w:trPr><w:cantSplit/></w:trPr>'+''.join(o_bang(p('Hinh',h[0],'<w:keepNext/>')+(p('ChuThich',chu(c)) if c else ''),w,'<w:vAlign w:val="bottom"/>') for h,c in zip(H,cc))+'</w:tr></w:tbl>'+DEM)
            else: o.append(p('Hinh',r('      ').join(h[0] for h in H),'<w:keepNext/>' if any(x[4]) else '')+''.join(p('ChuThich',chu(c)) for c in x[4] if c))
            i+=1; continue
        if k=='tieude':
            lo,so_=x[3],x[4]; tx=phang(t); cap,ten={'ch':('Heading1',f'Chương {so_}. {tx}'),'bai':('Heading2',f'Bài {so_}. {tx}'),'on':('Heading2',tx),'muc':('Heading3',f'{so_}. {tx}'),'dang':('Heading4',f'Dạng {so_}. {tx}'),'de':('Heading5',f'{so_}. {tx}'),'tieu':('Heading6',f'{so_}. {tx}')}[lo]; them=''
            if cap=='Heading1' and not any(m[0]==1 for m in MUCLUC): them='<w:pageBreakBefore w:val="0"/>' # chương đầu đã đứng đầu phần mới
            if cap=='Heading2' and i and T[i-1][0]=='tieude' and T[i-1][3]=='ch': them='<w:pageBreakBefore w:val="0"/>'
            if cap in ('Heading1','Heading2','Heading3','Heading4'):
                b=f'_Toc{900000+len(MUCLUC)}'; MUCLUC.append((int(cap[-1]),ten,b)); o.append(p(cap,f'<w:bookmarkStart w:id="{len(MUCLUC)}" w:name="{b}"/>{r(ten)}<w:bookmarkEnd w:id="{len(MUCLUC)}"/>',them))
            else: o.append(p(cap,r(ten)))
        elif k=='nhan':
            kieu,nh,f=NHAN[x[3]]; kn='' if t else '<w:keepNext/>'; nh=nh.format(x[4]); lb=r((' '+nh[:-1]+' ') if f.get('nen') else nh,1,**f)
            o.append(p(kieu,lb+(r('  ')+chu(t,i=x[3]=='cy') if t else ''),kn))
        elif k=='y': o.append(y_nhieu(t,rong,False,.55))
        elif k=='da':
            y=y_nhieu(t,rong,True,.55); kn='<w:pStyle w:val="DapAn"/>'; m=y.count(kn)-(0 if i+1<len(T) and T[i+1][0]=='da' else 1); o.append(y.replace(kn,kn+'<w:keepNext/>',m) if m>0 else y)
        elif k=='gach': o.append(p('GachTich',chu(t)))
        elif k=='cham': o.append(p('GachNgang',chu(t)))
        elif k=='toan': o.append(p('CongThuc',TOAN.get(sach(t),r(t,mau='FF0000'))))
        elif k=='giua': o.append(p('Giua',chu(t)))
        elif k=='phai': o.append(p('Than',chu(t),'<w:jc w:val="right"/>'))
        elif k=='chu': o.append(p('Than',chu(t)))
        i+=1
    return ''.join(dinh(o))
def dinh(o):
    # đoạn đứng ngay trước bảng hay hình phải nằm cùng trang với nó
    for i in range(len(o)-1):
        if o[i].startswith('<w:p>') and o[i].count('<w:p>')==1 and (o[i+1].startswith('<w:tbl>') or '<w:pStyle w:val="Hinh"/>' in o[i+1][:60]) and '<w:keepNext/>' not in o[i]: o[i]=re.sub(r'(<w:pStyle w:val="[^"]*"/>)',r'\1<w:keepNext/>',o[i],count=1)
    return o
def khung(ruot,rong):
    if ruot.endswith('</w:tbl>'): ruot+=DEM
    if ruot.endswith(DEM): pass
    return f'<w:tbl><w:tblPr><w:tblW w:w="{tw(rong)}" w:type="dxa"/><w:tblBorders><w:top w:val="nil"/><w:left w:val="single" w:sz="24" w:space="0" w:color="{XANH}"/><w:bottom w:val="nil"/><w:right w:val="nil"/></w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="100" w:type="dxa"/><w:left w:w="200" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="200" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="{tw(rong)}"/></w:tblGrid><w:tr>{o_bang(ruot or p("Than",""),rong,f"<w:shd w:val={chr(34)}clear{chr(34)} w:color={chr(34)}auto{chr(34)} w:fill={chr(34)}{NEN}{chr(34)}/>")}</w:tr></w:tbl>'

# ---------- 7. Kiểu chữ ----------
TD='Be Vietnam Pro'
def kieu(id,ten,ppr='',rpr='',goc='Normal',sau='',lo=''): return f'<w:style w:type="paragraph" {"" if id.startswith("Heading") or id.startswith("TOC") else "w:customStyle=%s1%s "%(chr(34),chr(34))}w:styleId="{id}"><w:name w:val="{ten}"/><w:basedOn w:val="{goc}"/>{f"<w:next w:val={chr(34)}{sau}{chr(34)}/>" if sau else ""}<w:uiPriority w:val="1"/><w:qFormat/><w:pPr>{ppr}</w:pPr><w:rPr>{rpr}</w:rPr></w:style>'
ph=f'<w:rFonts w:ascii="{TD}" w:hAnsi="{TD}" w:cs="{TD}" w:eastAsia="{TD}"/>'
c=lambda co,mau,dam=1,ng=0: ph+('<w:b/>' if dam else '<w:b w:val="0"/>')+('<w:i/>' if ng else '')+f'<w:color w:val="{mau}"/><w:sz w:val="{int(co*2)}"/><w:szCs w:val="{int(co*2)}"/>'
vien=lambda ds:'<w:pBdr>'+''.join(f'<w:{a} w:val="single" w:sz="{b}" w:space="{s}" w:color="{m}"/>' for a,b,s,m in ds)+'</w:pBdr>'
KIEU=[
 kieu('Heading1','heading 1',f'<w:keepNext/><w:keepLines/><w:pageBreakBefore/>{vien([("top",48,4,XANH),("left",48,4,XANH),("bottom",48,4,XANH),("right",48,4,XANH)])}<w:shd w:val="clear" w:color="auto" w:fill="{XANH}"/><w:spacing w:before="0" w:after="280" w:line="264" w:lineRule="auto"/><w:ind w:left="200" w:right="200"/><w:jc w:val="left"/><w:outlineLvl w:val="0"/>',c(20,'FFFFFF'),sau='Than'),
 kieu('Heading2','heading 2',f'<w:keepNext/><w:keepLines/><w:pageBreakBefore/>{vien([("bottom",18,5,VANG)])}<w:spacing w:before="120" w:after="180" w:line="264" w:lineRule="auto"/><w:jc w:val="left"/><w:outlineLvl w:val="1"/>',c(17,XANH),sau='Than'),
 kieu('Heading3','heading 3','<w:keepNext/><w:keepLines/><w:spacing w:before="260" w:after="110"/><w:jc w:val="left"/><w:outlineLvl w:val="2"/>',c(14,MUC),sau='Than'),
 kieu('Heading4','heading 4',f'<w:keepNext/><w:keepLines/>{vien([("top",4,3,NHAT),("left",36,6,XANH),("bottom",4,3,NHAT)])}<w:shd w:val="clear" w:color="auto" w:fill="{NHAT}"/><w:spacing w:before="240" w:after="130"/><w:ind w:left="170"/><w:jc w:val="left"/><w:outlineLvl w:val="3"/>',c(12,XANHD),sau='Than'),
 kieu('Heading5','heading 5','<w:keepNext/><w:keepLines/><w:spacing w:before="200" w:after="90"/><w:jc w:val="left"/><w:outlineLvl w:val="4"/>',c(12.5,XANH),sau='Than'),
 kieu('Heading6','heading 6','<w:keepNext/><w:keepLines/><w:spacing w:before="160" w:after="80"/><w:jc w:val="left"/><w:outlineLvl w:val="5"/>',c(11.5,XANHD),sau='Than'),
 kieu('Than','Thân bài',''), kieu('ViDu','Ví dụ','<w:spacing w:before="120"/>',sau='Than'), kieu('BaiTap','Bài tập','<w:spacing w:before="120"/>',sau='Than'), kieu('CauHoi','Câu hỏi','<w:keepNext/><w:spacing w:before="120"/>',sau='DapAn'), kieu('GhiChu','Ghi chú','<w:spacing w:before="80"/>',sau='Than'),
 kieu('YNho','Ý a b c',f'<w:tabs><w:tab w:val="left" w:pos="{tw(1.2)}"/></w:tabs><w:ind w:left="{tw(1.2)}" w:hanging="{tw(.65)}"/>'), kieu('DapAn','Đáp án A B C D',f'<w:tabs><w:tab w:val="left" w:pos="{tw(1.2)}"/></w:tabs><w:ind w:left="{tw(1.2)}" w:hanging="{tw(.65)}"/>'),
 kieu('GachTich','Gạch đầu dòng',f'<w:numPr><w:ilvl w:val="0"/><w:numId w:val="90"/></w:numPr><w:ind w:left="{tw(1.1)}" w:hanging="{tw(.55)}"/>'), kieu('GachNgang','Gạch ngang',f'<w:numPr><w:ilvl w:val="1"/><w:numId w:val="90"/></w:numPr><w:ind w:left="{tw(1.65)}" w:hanging="{tw(.5)}"/>'),
 kieu('CongThuc','Công thức','<w:spacing w:before="60" w:after="100"/><w:jc w:val="center"/>'), kieu('Giua','Canh giữa','<w:jc w:val="center"/>'), kieu('Hinh','Hình','<w:spacing w:before="60" w:after="60" w:line="240" w:lineRule="auto"/><w:jc w:val="center"/>'), kieu('ChuThich','Chú thích hình','<w:spacing w:after="80"/><w:jc w:val="center"/>','<w:i/><w:sz w:val="22"/>'),
 kieu('OBang','Ô bảng','<w:spacing w:before="0" w:after="0" w:line="252" w:lineRule="auto"/><w:jc w:val="center"/>','<w:sz w:val="23"/>'), kieu('Dem','Đệm sau bảng','<w:spacing w:before="0" w:after="0" w:line="110" w:lineRule="exact"/>','<w:sz w:val="8"/>'),
 kieu('TenSach','Tên tài liệu','<w:spacing w:before="0" w:after="40" w:line="252" w:lineRule="auto"/><w:jc w:val="left"/>',c(26,XANH)), kieu('PhuDe','Dòng phụ','<w:spacing w:before="0" w:after="40"/><w:jc w:val="left"/>',c(11.5,MUC,0)), kieu('TenMucLuc','Tên mục lục',f'<w:keepNext/>{vien([("bottom",18,4,VANG)])}<w:spacing w:before="260" w:after="120"/><w:jc w:val="left"/>',c(16,XANH)),
 kieu('DauTrang','Đầu trang','<w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/><w:jc w:val="right"/>',c(9,MUC,0)), kieu('Nguon','Nguồn','<w:spacing w:before="200" w:after="0"/><w:jc w:val="left"/>',f'<w:color w:val="5A6485"/><w:sz w:val="18"/>')]
for i,(t,co,mau,dam,tr,sau) in enumerate(((0,11.5,XANH,1,130,30),(.45,10.5,MUC,1,50,10),(.95,10,MUC,0,0,0),(1.5,9.5,'3D4770',0,0,0)),1): KIEU.append(kieu(f'TOC{i}',f'toc {i}',f'<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="{tw(RONG)}"/></w:tabs><w:spacing w:before="{tr}" w:after="{sau}" w:line="250" w:lineRule="auto"/><w:ind w:left="{tw(t)}" w:right="{tw(1)}"/><w:jc w:val="left"/>',c(co,mau,dam)))

# ---------- 8. Gói file ----------
doc=Document(); body=doc.element.body
for e in list(body): 
    if e.tag!=W+'sectPr': body.remove(e)
T=doc_trang(); gom(T); NOI=dung(T)
xml=lambda s:etree.fromstring(f'<x {XN}>{s}</x>')
def truong(ma,chu_='1',**k): return f'<w:r><w:rPr>{k.get("pr","")}</w:rPr><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:rPr>{k.get("pr","")}</w:rPr><w:instrText xml:space="preserve"> {ma} </w:instrText></w:r><w:r><w:rPr>{k.get("pr","")}</w:rPr><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:rPr>{k.get("pr","")}</w:rPr><w:t>{esc(chu_)}</w:t></w:r><w:r><w:rPr>{k.get("pr","")}</w:rPr><w:fldChar w:fldCharType="end"/></w:r>'
ml=''
for i,(cap,ten,b) in enumerate(MUCLUC):
    dau='<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> TOC \\o "1-4" \\h \\z \\u </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>' if i==0 else ''; cuoi='<w:r><w:fldChar w:fldCharType="end"/></w:r>' if i==len(MUCLUC)-1 else ''
    ml+=p(f'TOC{cap}',f'{dau}<w:hyperlink w:anchor="{b}" w:history="1">{r(ten)}<w:r><w:tab/></w:r>{truong(f"PAGEREF {b} "+chr(92)+"h",str(TRANG.get(b,"")))}</w:hyperlink>{cuoi}')
logo,_=doc.part.get_or_add_image(WEB+'logo-full.png')
def hinh_logo(rid,cao,idx): cx,cy=int(cao*1722/408*360000),int(cao*360000); return f'<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="{cx}" cy="{cy}"/><wp:docPr id="{idx}" name="Logo" descr="Logo {LOP}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="{idx}" name="logo"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="{rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>'
DAU=p('PhuDe',hinh_logo(logo,2.1,90001),'<w:spacing w:before="0" w:after="260"/>')+p('TenSach',r(C['ten']))+p('PhuDe',r(C['phu']))+p('PhuDe',r('Giáo viên: ')+r(GV,1)+r('     SĐT/Zalo: ')+r(SDT,1,mau=XANH))+p('PhuDe',r('Địa chỉ: '+DIACHI))+p('TenMucLuc',r('Mục lục'))+ml+p('Nguon',r(C['nguon']),'<w:sectPr/>')
for e in xml(DAU+NOI): body.insert(len(body)-1,e)
from docx.enum.section import WD_SECTION
so_=f'<w:b/><w:color w:val="FFFFFF"/><w:shd w:val="clear" w:color="auto" w:fill="{XANH}"/>'
def hai(trai,phai,wt,ben): return f'<w:tbl><w:tblPr><w:tblW w:w="{tw(RONG)}" w:type="dxa"/><w:tblBorders><w:{ben} w:val="single" w:sz="12" w:space="0" w:color="{XANH}"/></w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="{tw(wt)}"/><w:gridCol w:w="{tw(RONG-wt)}"/></w:tblGrid><w:tr>{o_bang(trai,wt,"<w:tcMar><w:top w:w=%s60%s w:type=%sdxa%s/><w:bottom w:w=%s60%s w:type=%sdxa%s/></w:tcMar><w:vAlign w:val=%scenter%s/>"%((chr(34),)*10))}{o_bang(phai,RONG-wt,"<w:vAlign w:val=%scenter%s/>"%((chr(34),)*2))}</w:tr></w:tbl>'+p('Dem','')
assert len(doc.sections)==2
for k,sec in enumerate(doc.sections):
    sec.start_type=WD_SECTION.NEW_PAGE; sec.page_width,sec.page_height=Cm(21),Cm(29.7); sec.left_margin=sec.right_margin=Cm(1.8); sec.top_margin,sec.bottom_margin=Cm(2.5),Cm(2.0); sec.header_distance,sec.footer_distance,sec.gutter=Cm(.8),Cm(.75),0; hd=sec.header; hd.is_linked_to_previous=False
    for q in list(hd._element): hd._element.remove(q)
    lh,_=hd.part.get_or_add_image(WEB+'logo-full.png')
    ben=p('DauTrang',r('GV: ')+r(GV,1)+r('   SĐT/Zalo: ')+r(SDT,1,mau=XANH))+(p('DauTrang',truong('STYLEREF "heading 2"',MUCLUC[1][1] if len(MUCLUC)>1 else '',pr=f'<w:color w:val="5A6485"/><w:sz w:val="16"/>')) if k else p('DauTrang',r(C['ten'],mau='5A6485',co=8)))
    for e in xml(hai(p('DauTrang',hinh_logo(lh,.95,90002+k),'<w:jc w:val="left"/>'),ben,4.4,'bottom')): hd._element.append(e)
    if k: sec.footer.is_linked_to_previous=True; continue
    ft=sec.footer; ft.is_linked_to_previous=False
    for q in list(ft._element): ft._element.remove(q)
    for e in xml(hai(p('DauTrang',r('Địa chỉ: '+DIACHI),'<w:jc w:val="left"/>'),p('DauTrang',f'<w:r><w:rPr>{so_}</w:rPr><w:t xml:space="preserve">  </w:t></w:r>'+truong('PAGE','1',pr=so_)+f'<w:r><w:rPr>{so_}</w:rPr><w:t xml:space="preserve"> / </w:t></w:r>'+truong('NUMPAGES',str(TRANG.get('tong',1)),pr=so_)+f'<w:r><w:rPr>{so_}</w:rPr><w:t xml:space="preserve">  </w:t></w:r>'),13,'top')): ft._element.append(e)
# kiểu chữ
st=doc.styles.element
for s in xml(''.join(KIEU)):
    for cu in st.findall(W+'style'):
        if cu.get(W+'styleId')==s.get(W+'styleId') or (cu.find(W+'name') is not None and cu.find(W+'name').get(W+'val').lower()==s.find(W+'name').get(W+'val').lower()): st.remove(cu)
    st.append(s)
dd=st.find(W+'docDefaults'); st.replace(dd,xml('<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman" w:eastAsia="Times New Roman"/><w:sz w:val="24"/><w:szCs w:val="24"/><w:lang w:val="vi-VN" w:eastAsia="vi-VN" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:before="0" w:after="80" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>')[0])
nm=[s for s in st.findall(W+'style') if s.get(W+'styleId')=='Normal'][0]
for q in ('pPr','rPr'):
    for e in nm.findall(W+q): nm.remove(e)
nm.append(xml('<w:pPr><w:jc w:val="both"/></w:pPr>')[0])
# gạch đầu dòng
nu=doc.part.numbering_part.element; ab=xml(f'<w:abstractNum w:abstractNumId="90"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="{tw(1.1)}" w:hanging="{tw(.55)}"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:b/><w:color w:val="{XANH}"/></w:rPr></w:lvl><w:lvl w:ilvl="1"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="–"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="{tw(1.65)}" w:hanging="{tw(.5)}"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:color w:val="{XANH}"/></w:rPr></w:lvl></w:abstractNum>')[0]
nu.insert(0,ab); nu.append(xml('<w:num w:numId="90"><w:abstractNumId w:val="90"/></w:num>')[0])
# cài đặt: bản Word mới, phông công thức, nhúng phông tiêu đề
se=doc.settings.element
for t in ('compat','mathPr'):
    for e in se.findall((W if t=='compat' else M)+t): se.remove(e)
vt=[e for e in se if e.tag in (W+'rsids',M+'mathPr',W+'themeFontLang',W+'clrSchemeMapping',W+'shapeDefaults',W+'decimalSymbol',W+'listSeparator')]; k=list(se).index(vt[0]) if vt else len(se)
for e in reversed(list(xml('<w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat>'))): se.insert(k,e)
rs=[i for i,e in enumerate(se) if e.tag==W+'rsids']; k=(rs[0]+1) if rs else k+1; se.insert(k,xml('<m:mathPr><m:mathFont m:val="Cambria Math"/><m:brkBin m:val="before"/><m:brkBinSub m:val="--"/><m:smallFrac m:val="0"/><m:dispDef/><m:lMargin m:val="0"/><m:rMargin m:val="0"/><m:defJc m:val="centerGroup"/><m:wrapIndent m:val="1440"/><m:intLim m:val="subSup"/><m:naryLim m:val="undOvr"/></m:mathPr>')[0])
se.find(W+'zoom').set(W+'percent','100')
em=xml('<w:embedTrueTypeFonts/><w:saveSubsetFonts/>'); vt=[i for i,e in enumerate(se) if e.tag in (W+'writeProtection',W+'view',W+'zoom',W+'removePersonalInformation',W+'removeDateAndTime',W+'doNotDisplayPageBoundaries',W+'displayBackgroundShape',W+'printPostScriptOverText',W+'printFractionalCharacterWidth',W+'printFormsData')]; k=max(vt)+1 if vt else 0
for e in reversed(list(em)): se.insert(k,e)
fp=[q for q in doc.part.package.iter_parts() if str(q.partname)=='/word/fontTable.xml'][0]; fx=etree.fromstring(fp.blob); f=etree.SubElement(fx,W+'font'); f.set(W+'name',TD)
for tag,v in (('charset','00'),('family','swiss'),('pitch','variable')): e=etree.SubElement(f,W+tag); e.set(W+'val',v)
for ten,tag in (('Regular','embedRegular'),('Bold','embedBold'),('Italic','embedItalic'),('BoldItalic','embedBoldItalic')):
    g=uuid.uuid5(uuid.NAMESPACE_URL,'bvp'+ten); kh=bytes.fromhex(g.hex)[::-1]; bl=bytearray(open(f'{GOC}phong/BeVietnamPro-{ten}.ttf','rb').read())
    for i in range(32): bl[i]^=kh[i%16]
    q=Part(PackURI(f'/word/fonts/bvp-{ten}.odttf'),'application/vnd.openxmlformats-officedocument.obfuscatedFont',bytes(bl),doc.part.package); rid=fp.relate_to(q,'http://schemas.openxmlformats.org/officeDocument/2006/relationships/font'); e=etree.SubElement(f,W+tag); e.set('{%s}id'%NS['r'],rid); e.set(W+'fontKey','{'+str(g).upper()+'}')
fp._blob=etree.tostring(fx,xml_declaration=True,encoding='UTF-8',standalone=True)
cp=doc.core_properties; cp.title=C['ten']; cp.author=LOP; cp.comments=''; cp.keywords=''; cp.last_modified_by=''
doc.save(RA); json.dump(MUCLUC,open(S+'mucluc.json','w'),ensure_ascii=False); print(RA,round(os.path.getsize(RA)/1e6,1),'MB,',len(MUCLUC),'mục,',len(TOAN),'công thức khác nhau,',len(HINH),'hình')
