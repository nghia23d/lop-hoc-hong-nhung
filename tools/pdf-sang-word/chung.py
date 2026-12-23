# Thư mục làm việc và cấu hình dùng chung. Mặc định .lam/ cạnh file này (không lên git); LAM=<thư mục> để đổi chỗ, TU= DEN= để chỉ chạy vài trang
import json, os
GOC = os.path.dirname(os.path.abspath(__file__)) + '/'
W = os.path.abspath(os.environ.get('LAM') or GOC + '.lam') + '/'
C = json.load(open(W + 'cau-hinh.json'))
T0, T1 = C['tren'], C['duoi']
TRANG = range(int(os.environ.get('TU') or C['tu']), int(os.environ.get('DEN') or C['den']) + 1)
for d in ('trang', 'hinh', 'md', 'ra-hinh', 'pdf'): os.makedirs(W + d, exist_ok=True)
