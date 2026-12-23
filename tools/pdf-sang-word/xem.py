# /// script
# dependencies = ["pymupdf", "pillow"]
# ///
# uv run xem.py <file.docx> <tiền tố> [3,4,5 20,21,22 …]: đổi sang PDF bằng LibreOffice, ghi số trang thật cho mục lục, ra ảnh mỗi tờ vài trang
import subprocess,sys,os,pymupdf,io,shutil
from PIL import Image
from chung import W as S
SO=os.environ.get('SOFFICE') or next((x for x in (S+'LibreOffice.app/Contents/MacOS/soffice','/Applications/LibreOffice.app/Contents/MacOS/soffice',shutil.which('soffice')) if x and os.path.exists(x)),None) or sys.exit('Chưa có LibreOffice: brew install --cask libreoffice, hoặc SOFFICE=<đường dẫn>')
f=sys.argv[1]
subprocess.run([SO,'-env:UserInstallation=file://'+S+'lo-ho-so','--headless','--convert-to','pdf:writer_pdf_Export:{"ExportBookmarks":{"type":"boolean","value":"true"}}','--outdir',S+'pdf',f],check=True,capture_output=True)
g=S+'pdf/'+os.path.basename(f)[:-5]+'.pdf'; d=pymupdf.open(g); print(g,len(d),'trang',round(os.path.getsize(g)/1e6,1),'MB')
def to(L,ten):
    im=[Image.open(io.BytesIO(d[i].get_pixmap(dpi=100).tobytes('png'))) for i in L if i<len(d)]; o=Image.new('RGB',(sum(x.width+8 for x in im),max(x.height for x in im)),(120,120,120)); x=0
    for a in im: o.paste(a,(x,0)); x+=a.width+8
    o.save(S+ten,quality=85)
import json
def sotrang(): # số trang thật của từng mục, lấy từ dấu trang PDF
    M=json.load(open(S+'mucluc.json')); T=d.get_toc(); o={'tong':len(d)}; k=0; ch=lambda t:''.join(c for c in t.lower() if c.isalnum())
    for cap,ten,b in M:
        while k<len(T) and ch(T[k][1])!=ch(ten): k+=1
        assert k<len(T),ten
        o[b]=T[k][2]; k+=1
    json.dump(o,open(S+'sotrang.json','w'))
sotrang()
if __name__=='__main__':
    for k,L in enumerate(sys.argv[3:]): to([int(v)-1 for v in L.split(',')],f'{sys.argv[2]}{k+1}.jpg')
