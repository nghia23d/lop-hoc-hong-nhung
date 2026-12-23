# /// script
# dependencies = ["pymupdf", "python-docx"]
# ///
# Danh sách những chỗ đã sửa trong đề, để cô Nhung soát → .lam/ds.docx. Chạy sau lam.sh: uv run ds.py
# .lam/ds.json: {"moDau": "…", "khoi": [{"ten": "…", "hang": [[trang gốc, "Ví dụ 10", "bản gốc sai gì", "đã sửa thành"]]}], "cuoi": ["sửa nhỏ khác"]}
import json, pymupdf
from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from chung import W as S, C, GOC
from doc import doc_trang
XANH,MUC=RGBColor(0x25,0x63,0xEB),RGBColor(0x17,0x20,0x3D)
J=json.load(open(S+'ds.json'))
# ---- tìm bài học và trang trong bản PDF ----
T=doc_trang(); d=pymupdf.open(S+'pdf/ra.pdf'); ST=json.load(open(S+'sotrang.json')); ML=json.load(open(S+'mucluc.json'))
def cho(tr,nhan):
    k0={'Ví dụ':'vd','Bài':'bai','Câu':'cau'}; a,so=nhan.rsplit(' ',1); bai=None
    for x in T:
        if x[0]=='tieude' and x[3] in ('bai','on'): bai=(x[4],x[2])
        if x[0]=='nhan' and x[1]==tr and x[3]==k0[a] and x[4]==so: break
    else: raise SystemExit(f'không thấy {tr} {nhan}')
    ten=f'Bài {bai[0]}' if bai[0] else bai[1].replace('Ôn tập chương','Ôn tập ch.').replace('ÔN TẬP CHƯƠNG','Ôn tập ch.')
    M=[(i,q) for i,q in enumerate(ML) if q[0]==2]; j=[i for i,(_,q) in enumerate(M) if (q[1].startswith(f'Bài {bai[0]}.') if bai[0] else q[1].lower()==bai[1].lower())][0]
    dau=ST[M[j][1][2]]; cuoi=ST[M[j+1][1][2]] if j+1<len(M) else len(d)+1
    for n in range(dau,cuoi):
        w=[y[4] for y in d[n-1].get_text('words')]
        for i in range(len(w)-2):
            if a=='Ví dụ' and w[i:i+3]==['Ví','dụ',so+'.'] or a!='Ví dụ' and w[i:i+2]==[a,so] :
                # nhãn thật nằm sát lề trái
                y=d[n-1].get_text('words')[i]
                if y[0]<70: return ten,n
    raise SystemExit(f'không thấy trang của {ten} {nhan}')
# ---- viết ----
D=Document(); s=D.sections[0]; s.page_width,s.page_height=Cm(21),Cm(29.7); s.left_margin=s.right_margin=Cm(1.8); s.top_margin=s.bottom_margin=Cm(1.5)
st=D.styles['Normal']; st.font.name='Times New Roman'; st.element.rPr.rFonts.set(qn('w:eastAsia'),'Times New Roman'); st.font.size=Pt(11.5); st.paragraph_format.space_after=Pt(4); st.paragraph_format.space_before=Pt(0)
def doan(t,co=11.5,dam=False,mau=None,sau=4,truoc=0,kieu=None):
    p=D.add_paragraph(style=kieu); p.paragraph_format.space_after=Pt(sau); p.paragraph_format.space_before=Pt(truoc); r=p.add_run(t); r.font.size=Pt(co); r.bold=dam
    if mau is not None: r.font.color.rgb=mau
    return p
def nen(o,mau):
    q=OxmlElement('w:shd'); q.set(qn('w:val'),'clear'); q.set(qn('w:color'),'auto'); q.set(qn('w:fill'),mau); o._tc.get_or_add_tcPr().append(q)
def bang(cot,rong,hang):
    b=D.add_table(rows=1,cols=len(cot)); b.style='Table Grid'; b.alignment=WD_TABLE_ALIGNMENT.CENTER; b.autofit=False
    def dien(o,t,dam=False):
        p=o.paragraphs[0]; p.paragraph_format.space_after=Pt(1); p.paragraph_format.space_before=Pt(1); r=p.add_run(t); r.bold=dam; r.font.size=Pt(10.5)
    for o,t in zip(b.rows[0].cells,cot): dien(o,t,True); nen(o,'EAF1FF')
    q=OxmlElement('w:tblHeader'); q.set(qn('w:val'),'true'); b.rows[0]._tr.get_or_add_trPr().append(q)
    for h in hang:
        R=b.add_row(); q=OxmlElement('w:cantSplit'); R._tr.get_or_add_trPr().append(q)
        for i,(o,t) in enumerate(zip(R.cells,h)): dien(o,t,i==0)
    for R in b.rows:
        for o,w in zip(R.cells,rong): o.width=Cm(w)
    for i,w in enumerate(rong): b.columns[i].width=Cm(w)
D.add_picture(GOC+'../../public/assets/logo-full.png',height=Cm(1.5)); D.paragraphs[-1].paragraph_format.space_after=Pt(8)
doan(C['ten']+': những chỗ đã sửa trong đề',16,True,XANH,4)
doan(J['moDau'],sau=8)
for k,x in enumerate(J['khoi']):
    doan(x['ten'],13,True,MUC,4,12 if k else 0)
    bang(['Bài học','Đề','Trang','Bản gốc','Đã sửa'],[3.0,1.7,1.4,5.5,5.8],[(t,n,str(g),v,y) for tr,n,v,y in x['hang'] for t,g in [cho(tr,n)]])
doan('Sửa nhỏ khác',13,True,MUC,4,12)
for t in J['cuoi']: doan(t,11,sau=2,kieu='List Bullet')
D.core_properties.title=C['ten']+': những chỗ đã sửa trong đề'; D.core_properties.author='Lớp học luyện thi Hồng Nhung'; D.core_properties.comments=''
z=D.settings.element.find(qn('w:zoom'));
if z is not None: z.set(qn('w:percent'),'100')
D.save(S+'ds.docx'); print('xong ds.docx')
