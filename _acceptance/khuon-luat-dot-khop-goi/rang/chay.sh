#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/dieu-phoi/khuon-luat-dot-khop-goi.test.mjs và ĐÒI từng tên
# ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều thoát 1:
# không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (tên ca mở đầu bằng mã tiêu chí).
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
TEP="$ROOT/tests/dieu-phoi/khuon-luat-dot-khop-goi.test.mjs"
case "$AC" in
  AC-1) CA=("AC-1 bang-loi-gop" "AC-1-do bo-hang" "AC-1-do nhac-hai-cho" "AC-1-do ma-them-co" "AC-1-do o-lenh-co-la") ;;
  AC-2) CA=("AC-2 kho-chua-co-ban-uy-quyen" "AC-2 doi-chung-co-ban-uy-quyen" "AC-2 o-tu-gop-tat" "AC-2-do bang-noi-sai" "AC-2-do ma-doi-ban-uy-quyen") ;;
  AC-3) CA=("AC-3 khong-tro-muc-trong" "AC-3 thu-tu-mac-dinh" "AC-3 thoat-4-giu-khoa" "AC-3-do muc-trong" "AC-3-do thu-tu-doi" "AC-3-do nha-khoa-khi-thoat-4") ;;
  AC-4) CA=("AC-4 ba-buoc-hai-tep" "AC-4 tien-de-khoa-la" "AC-4 chay-nang-loi" "AC-4-do dao-buoc" "AC-4-do hai-ban-lech" "AC-4-do tien-de-doi" "AC-4-do chay-giu-loi-cu") ;;
  AC-5) CA=("AC-5 chieu-im" "AC-5-do ma-doi-ly-do") ;;
  *) echo "chay.sh: không có tiêu chí $AC"; exit 2 ;;
esac
[ -f "$TEP" ] || { echo "chay.sh $AC: chưa có tệp ca $TEP"; exit 1; }
MAU=$(printf '%s\n' "${CA[@]}" | node -e 'const l=require("fs").readFileSync(0,"utf8").trim().split("\n");process.stdout.write("^("+l.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")$")')
OUT=$(cd "$ROOT" && node --test --test-reporter=tap --test-name-pattern="$MAU" "$TEP" 2>&1); CODE=$?
printf '%s\n' "$OUT"
[ "$CODE" -eq 0 ] || { echo "chay.sh $AC: tệp ca thoát $CODE"; exit 1; }
for k in fail skipped todo; do
  printf '%s\n' "$OUT" | grep -qx "# $k 0" || { echo "chay.sh $AC: thiếu dòng «# $k 0»"; exit 1; }
done
for c in "${CA[@]}"; do
  printf '%s\n' "$OUT" | grep -qE "^ok [0-9]+ - ${c}\$" || { echo "chay.sh $AC: ca «$c» thiếu dòng ok"; exit 1; }
done
echo "chay.sh $AC: đạt (${#CA[@]} ca)"
