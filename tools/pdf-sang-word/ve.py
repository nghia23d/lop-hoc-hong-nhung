# Đồ nghề vẽ lại hình sai hoặc thiếu. Trong .lam/ve-lai.py viết: import sys; sys.path.insert(0, '<thư mục này>'); from ve import *
# rồi chạy: LAM=<thư mục làm việc> uv run -q --with matplotlib,pillow,numpy <LAM>/ve-lai.py. Hình mới đặt số từ 21 để không đè hình gốc
import json, math, numpy as np, matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, Ellipse, Polygon
from PIL import Image
from chung import W
plt.rcParams.update({'mathtext.fontset': 'cm', 'font.family': 'Times New Roman', 'font.size': 12}); PT = 28.35 / .648 # cm trong Word → đơn vị khung hình
def _h(trang): return json.load(open(f'{W}trang/p{trang:03d}.json'))
def hinh(trang, k): return Image.open(f'{W}hinh/p{trang:03d}-{k}.png').convert('RGB')
def rong(trang, k): b = [h for h in _h(trang) if h['ten'] == f'p{trang:03d}-{k}'][0]['box']; return (b[2] - b[0]) / PT
def ghi(im, trang, k, cm): # lưu ảnh thành hình số k của trang, bề ngang cm trong file Word
    ten = f'p{trang:03d}-{k}'; im.convert('RGB').save(f'{W}hinh/{ten}.png'); H = [h for h in _h(trang) if h['ten'] != ten]
    H.append(dict(ten=ten, bang=False, box=[0, 0, round(cm * PT), round(cm * PT * im.height / im.width)])); json.dump(H, open(f'{W}trang/p{trang:03d}.json', 'w')); print(ten, im.size)
def anh(fig, trang, k, cm): # xén viền trắng rồi lưu
    fig.savefig(W + 'tam.png', dpi=500, facecolor='white'); plt.close(fig); im = Image.open(W + 'tam.png').convert('RGB'); a = np.asarray(im.convert('L')) < 250
    y, x = np.where(a.any(1))[0], np.where(a.any(0))[0]; ghi(im.crop((x[0] - 12, y[0] - 12, x[-1] + 13, y[-1] + 13)), trang, k, cm)
def khung(w, h): f = plt.figure(figsize=(w, h)); ax = f.add_axes([0, 0, 1, 1]); ax.set_aspect('equal'); ax.axis('off'); return f, ax
def doan(ax, p, q, **k): ax.plot([p[0], q[0]], [p[1], q[1]], **{'color': 'black', 'lw': 1.1, 'solid_capstyle': 'round', **k}) # nét đứt: ls=(0,(5,3))
def cham(ax, *P): ax.plot([p[0] for p in P], [p[1] for p in P], 'o', color='black', ms=3.6)
def ten(ax, chu, p, dx=0, dy=0, co=15): ax.text(p[0] + dx, p[1] + dy, chu, fontsize=co, ha='center', va='center') # chu: '$A$'
