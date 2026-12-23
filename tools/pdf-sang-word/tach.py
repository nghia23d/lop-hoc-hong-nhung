# /// script
# dependencies = ["pymupdf", "pillow"]
# ///
# Tách trang: ảnh trang có đánh số hình, chữ thô, ảnh từng hình (400 dpi). uv run tach.py [các trang]
# Ra trang/pNNN.png, .txt, .json và hinh/pNNN-k.png. Các ngưỡng trong lam() đo trên mẫu đề LaTeX có thanh "Dạng", hình thoi A B C; mẫu khác thì xem lại
import pymupdf as fitz, json, sys, io, os
from PIL import Image, ImageDraw, ImageFont
from chung import W as S, T0, T1, TRANG
d=fitz.open(S+'goc.pdf'); DPI=120; K=DPI/72
fo=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',17)
def gop(B,dx,dy):
    B=[fitz.Rect(b) for b in B]; doi=True
    while doi:
        doi=False
        for i in range(len(B)):
            for j in range(i+1,len(B)):
                a=fitz.Rect(B[i].x0-dx,B[i].y0-dy,B[i].x1+dx,B[i].y1+dy)
                if a.intersects(B[j]) : B[i]=B[i]|B[j]; B.pop(j); doi=True; break
            if doi: break
    return B
def lam(n): # n: số trang trong file, từ 1
    p=d[n-1]; ve=[]; 
    for g in p.get_drawings():
        r=g['rect']
        if r.y1<T0 or r.y0>T1 or r.height>600: continue
        if r.width>500: continue                      # khung lý thuyết, thanh Dạng, thanh Bài
        if r.x0<34 and r.width<8: continue            # vạch xanh bên trái khung
        if r.x0<34 and r.x1<70 and r.height<42: continue # hình thoi A B C, ô số mục
        if r.x0<46 and r.x1<118 and r.height<52 and r.width<90: continue # hình thoi A B C, ô số mục, ô số bài
        if r.y0>T1-8 or r.y1<T0+4: continue
        ve.append(g)
    # nét ngang mảnh ngắn (gạch phân số, dấu căn) không tính
    net=[g for g in ve if not (g['rect'].height<1.2 and g['rect'].width<70)] ; con=[g for g in ve if g not in net]
    B=gop([g['rect'] if g['rect'].height>.1 and g['rect'].width>.1 else fitz.Rect(g['rect'].x0-.3,g['rect'].y0-.3,g['rect'].x1+.3,g['rect'].y1+.3) for g in net],5,5) if net else []
    B=[b for b in B if b.width>17 and b.height>17]
    for i in p.get_image_info():
        r=fitz.Rect(i['bbox'])
        if r.y1>T0 and r.y0<T1 and r.width>17: B.append(r)
    W=[w for w in p.get_text('words') if T0-2<(w[1]+w[3])/2<T1]
    # nhãn A, B, O… quanh hình: chữ ngắn, đứng tách khỏi dòng văn
    def le(w): # khoảng trống hai bên trên cùng dòng
        t=[abs(o[0]-w[2]) if o[0]>=w[0] else abs(w[0]-o[2]) for o in W if o is not w and abs((o[1]+o[3])/2-(w[1]+w[3])/2)<5]; return min(t) if t else 99
    ra=[]
    for b0 in B:
        b=fitz.Rect(b0); tr=[g for g in net if g['rect'].intersects(b0)]; o=all(it[0] in ('l','re') and (it[0]=='re' or abs(it[1].x-it[2].x)<.3 or abs(it[1].y-it[2].y)<.3) for g in tr for it in g['items']); v=fitz.Rect(b.x0-(1 if o else 9),b.y0-(1 if o else 9),b.x1+(1 if o else 9),b.y1+(1 if o else 9))
        for w in W: # chỉ tính theo khung nét vẽ gốc, không lan dần
            r=fitz.Rect(w[:4])
            if v.intersects(r) and len(w[4])<=9 and (r.intersects(b0) or le(w)>5.5): b=b|r
        ra.append(b)
    B=gop(ra,0,0); B=[b for b in B if b.width>17 and b.height>17]; B.sort(key=lambda b:(round(b.y0/30),b.x0))
    ghi=[]; H=[]; pm=p.get_pixmap(dpi=DPI); im=Image.open(io.BytesIO(pm.tobytes('png'))).convert('RGB'); dr=ImageDraw.Draw(im)
    for k,b in enumerate(B,1):
        tr=[g for g in net if g['rect'].intersects(b) or b.contains(g['rect'].tl)]; ng=0; dc=0; cheo=0
        for g in tr:
            for it in g['items']:
                if it[0]=='l': a,c=it[1],it[2]; ng+=abs(a.y-c.y)<.3; dc+=abs(a.x-c.x)<.3; cheo+=abs(a.y-c.y)>=.3 and abs(a.x-c.x)>=.3
                elif it[0]=='c': cheo+=1
                elif it[0]=='re': ng+=it[1].height<1.2; dc+=it[1].width<1.2; 
        bang=cheo==0 and ng>=2 and dc>=2; ten=f'p{n:03d}-{k}'; b2=fitz.Rect(b.x0-2,b.y0-2,b.x1+2,b.y1+2)&p.rect; H.append(dict(ten=ten,bang=bool(bang),box=[round(v*K) for v in b2]))
        p.get_pixmap(dpi=400,clip=b2).save(f'{S}hinh/{ten}.png'); x0,y0,x1,y1=[v*K for v in b2]; mau=(0,140,0) if bang else (230,0,0); dr.rectangle((x0,y0,x1,y1),outline=mau,width=1); dr.rectangle((x0-14,y0-2,x0-1,y0+14),fill=mau); dr.text((x0-12,y0-4),str(k),fill='white',font=fo); ghi.append(((y0+y1)/2,('BẢNG ' if bang else 'HÌNH ')+str(k),mau))
    o=Image.new('RGB',(im.width+100,im.height),'white'); o.paste(im,(0,0)); dr=ImageDraw.Draw(o); yy=0
    for y,t,m in sorted(ghi): yy=max(y-10,yy+22); dr.text((im.width+4,yy),t,fill=m,font=fo) # tên hình ghi ở lề phải cho khỏi che chữ
    o.crop((0,int((T0-2)*K),o.width,int((T1+2)*K))).save(f'{S}trang/p{n:03d}.png'); json.dump(H,open(f'{S}trang/p{n:03d}.json','w'))
    L={}
    for w in W: L.setdefault(round((w[1]+w[3])/2/6),[]).append(w)
    open(f'{S}trang/p{n:03d}.txt','w').write('\n'.join(' '.join(x[4] for x in sorted(v,key=lambda x:x[0])) for _,v in sorted(L.items())))
    return len(H)
if __name__=='__main__':
    ds=[int(x) for x in sys.argv[1:]] or TRANG; print(sum(lam(n) for n in ds),'hình/bảng')
