# /// script
# dependencies = ["pymupdf"]
# ///
# Cắt lại hình: uv run cat.py 42 3 x0 y0 x1 y1   (trang 42, hình số 3 mới hoặc cũ, toạ độ pixel trên ảnh trang/p042.png). Ra hinh/p042-3.png
import pymupdf as fitz, json, sys, os
from chung import W as S, T0
n,k,*b=map(int,sys.argv[1:7]); K=120/72; d=fitz.open(S+'goc.pdf'); p=d[n-1]; oy=int((T0-2)*K); f=f'{S}trang/p{n:03d}.json'; H=json.load(open(f)); ten=f'p{n:03d}-{k}'
r=fitz.Rect(b[0]/K,(b[1]+oy)/K,b[2]/K,(b[3]+oy)/K); p.get_pixmap(dpi=400,clip=r).save(f'{S}hinh/{ten}.png'); H=[h for h in H if h['ten']!=ten]+[dict(ten=ten,bang=False,box=[round(v*K) for v in r])]; json.dump(H,open(f,'w')); print('đã cắt',f'{S}hinh/{ten}.png')
