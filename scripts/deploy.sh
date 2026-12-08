#!/usr/bin/env bash
# Build và đưa web lên GitHub Pages qua nhánh gh-pages (không cần GitHub Actions).
# Chạy: npm run deploy   → web cập nhật sau ~1 phút tại https://nghia23d.github.io/lop-hoc-hong-nhung/
set -euo pipefail
OWNER=nghia23d
REPO=lop-hoc-hong-nhung

SITE_URL="https://$OWNER.github.io" BASE_PATH="/$REPO" npx astro build
OUT=$(mktemp -d)
cp -R dist/. "$OUT"
touch "$OUT/.nojekyll"
cd "$OUT"
git init -q -b gh-pages
git add -A
git commit -qm "Deploy $(date '+%Y-%m-%d %H:%M')"
git push -q -f "https://github.com/$OWNER/$REPO.git" gh-pages
echo "Đã đưa lên: https://$OWNER.github.io/$REPO/"
