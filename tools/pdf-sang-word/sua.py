# Áp danh sách sửa đề vào .lam/md: python3 sua.py <sua.json> chỉ thử khớp; thêm chữ ghi ở cuối thì mới sửa. Mỗi danh sách chỉ ghi một lần
# sua.json là kết quả của soat-de.js hoặc tự viết: [{"trang": 25, "cu": "chữ đang có, đúng một chỗ trong trang", "moi": "chữ thay vào"}]
import json, sys
from chung import W
def tach(n):
    f = f'{W}md/p{n:03d}.md'; L = open(f).read().rstrip('\n').split('\n'); k = [l.startswith('%%') for l in L]
    return f, '\n'.join(l for l, g in zip(L, k) if not g), [l for l, g in zip(L, k) if g]
L = json.load(open(sys.argv[1])); hong = 0
for x in L:
    c = tach(x['trang'])[1].count(x['cu'])
    if c != 1 or x['cu'] == x['moi']: print(f"trang {x['trang']}: thấy {c} chỗ | {x['cu'][:90]!r}"); hong += 1
print(f'{len(L) - hong}/{len(L)} chỗ khớp')
if 'ghi' in sys.argv[2:]:
    if hong: sys.exit('Còn chỗ chưa khớp, chưa sửa gì.')
    for x in L:
        f, s, g = tach(x['trang']); assert s.count(x['cu']) == 1, x
        g.append('%% sửa đề: ' + ' → '.join(x[k].replace('\n', ' ⏎ ') for k in ('cu', 'moi'))); open(f, 'w').write('\n'.join([s.replace(x['cu'], x['moi']), *g]) + '\n')
    print('đã sửa', len(L), 'chỗ')
