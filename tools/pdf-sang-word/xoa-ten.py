# /// script
# dependencies = ["pymupdf", "numpy"]
# ///
# Gỡ dòng đầu trang, chân trang, dấu chìm mà Acrobat gắn chồng lên PDF (tên trung tâm, số điện thoại…), mọi thứ khác giữ nguyên.
# uv run xoa-ten.py <file.pdf>… → .lam/sach/<tên cũ>.pdf, rồi tự so từng trang với bản gốc. TIM="chữ 1|chữ 2": báo nếu mấy chữ này còn sót trong file.
import os, re, sys
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np, pymupdf

RA = Path(os.environ.get('LAM', Path(__file__).parent / '.lam')) / 'sach'
KHOI = re.compile(rb'/Artifact\s*<<(?:(?!BDC).)*?/Pagination(?:(?!BDC).)*?>>\s*BDC(?:(?!BDC).)*?EMC\s*', re.S)

def go(f):
    d, vung = pymupdf.open(f), {}
    for p in d:
        for x in p.get_contents():
            def bo(m):  # chỉ gỡ khối do Acrobat gắn thêm; đầu trang của chính tài liệu thì để nguyên
                t = re.search(rb'([-\d.]+) ([-\d.]+) cm.*?/(\w+) Do', m.group(), re.S)
                if not t: return m.group()
                khoa = 'Resources/XObject/' + t[3].decode(); o = int(d.xref_get_key(p.xref, khoa)[1].split()[0])
                if 'ADBE_CompoundType' not in d.xref_object(o): return m.group()
                b = [float(v) for v in re.findall(r'-?[\d.]+', d.xref_get_key(o, 'BBox')[1])]; X, Y, H = float(t[1]), float(t[2]), p.rect.height
                vung.setdefault(p.number, []).append((X + b[0] - 2, H - Y - b[3] - 2, X + b[2] + 2, H - Y - b[1] + 2)); d.xref_set_key(p.xref, khoa, 'null'); return b''
            s = d.xref_stream(x); m = KHOI.sub(bo, s)
            if m != s: d.update_stream(x, m)
    if not vung: return f'{Path(f).name}: không có dòng nào do Acrobat gắn, phải gỡ cách khác'
    d.xref_set_key(d.pdf_catalog(), 'OCProperties', 'null'); RA.mkdir(parents=True, exist_ok=True); r = RA / Path(f).name; n = len(d); d.save(r, garbage=4, deflate=True)
    a, b, lech, mat, sot = pymupdf.open(f), pymupdf.open(r), [], Counter(), []; tim = os.environ.get('TIM') and re.compile(os.environ['TIM'], re.I)
    for p, q in zip(a, b):
        x, y = [np.frombuffer(m.samples, np.uint8).reshape(m.h, m.w, 3).astype(int) for m in (p.get_pixmap(dpi=100), q.get_pixmap(dpi=100))]; k = np.abs(x - y).max(2) > 8
        for v in vung.get(p.number, []): c = [max(0, round(u * 100 / 72)) for u in v]; k[c[1]:c[3] + 1, c[0]:c[2] + 1] = False
        if k.any() or len(p.get_links()) != len(q.get_links()): lech.append(p.number + 1)
        moi = q.get_text().split('\n'); mat.update(t.strip() for t in p.get_text().split('\n') if t.strip() and t not in moi); sot += [(q.number + 1, t) for t in moi if tim and tim.search(t)]
    if tim: sot += [('thông tin file', w) for w in [str(b.metadata), b.get_xml_metadata()] if tim.search(w)]
    khac = [t for t, c in mat.items() if c < len(vung) * 0.5]
    return '\n'.join([f'{r.name}: {n} trang, gỡ {sum(map(len, vung.values()))} dòng trên {len(vung)} trang, nặng {r.stat().st_size / 1e6:.1f} MB', *(f'  đã gỡ: {t}' for t, c in mat.most_common(6)), f'  trang khác bản gốc ngoài chỗ đã gỡ: {lech or "không có"}', f'  chữ khác bị mất: {khac or "không có"}', f'  mục lục giống bản gốc: {a.get_toc() == b.get_toc()}', *([f'  còn sót: {sot or "không có"}'] if tim else [])])

if __name__ == '__main__':
    with ProcessPoolExecutor(3) as e: print('\n'.join(e.map(go, sys.argv[1:])))
