#!/bin/bash
# ./lam.sh a 1,3,4 20,21      dựng .lam/ra.docx (bản giao) và .lam/pdf/ra.pdf, kèm ảnh tờ a1.jpg (trang 1, 3, 4), a2.jpg… để xem. 180 trang hết khoảng 2 phút
# NHANH=1 TU=40 DEN=45 ./lam.sh a 1,2,3    chỉ dựng vài trang nguồn để thử một chỗ sửa, vài giây, không đụng bản giao
set -e
[ -n "$LAM" ] && export LAM="$(cd "$LAM" && pwd)"
cd "$(dirname "$0")"; W="${LAM:-$PWD/.lam}"; mkdir -p "$W/bpdf"; P="$W/bpdf/${NHANH:+thu-}ra.docx"
PDF=1 uv run -q dung.py "$P" # PDF=1: dấu cung vẽ kiểu LibreOffice hiện đúng
if [ -n "$NHANH" ]; then uv run -q xem.py "$P" "$@"; exit; fi
uv run -q xem.py "$P" t; cp "$W/sotrang.json" "$W/st1.json"
PDF=1 uv run -q dung.py "$P" "$W/sotrang.json"; uv run -q xem.py "$P" "${@:-t}"
cmp "$W/st1.json" "$W/sotrang.json" && echo "số trang mục lục ổn định"
uv run -q dung.py "$W/ra.docx" "$W/sotrang.json"
