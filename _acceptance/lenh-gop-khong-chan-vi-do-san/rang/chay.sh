#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs và ĐÒI
# từng tên ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều
# thoát 1: không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (tên ca mở đầu bằng mã
# tiêu chí).
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
TEP="$ROOT/tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs"
case "$AC" in
  AC-1) CA=("AC-1 tha" "AC-1 khuon-that" "AC-1-do bo-nhanh-tha") ;;
  AC-2) CA=("AC-2 doi-chung" "AC-2 khong-tha" "AC-2-do tha-o-bat-buoc" "AC-2-do tha-khi-dinh-khong-do" "AC-2-do moi-ket-cuc-la-do") ;;
  AC-3) CA=("AC-3 doi-chung" "AC-3 doc-loi" "AC-3-do tha-khi-doc-loi") ;;
  AC-4) CA=("AC-4 luoi" "AC-4 khong-khai" "AC-4-do bo-qua-ca-luoi" "AC-4-do khong-doc-khoa" "AC-4-do luoi-vang-van-di") ;;
  AC-5) CA=("AC-5 dong-gop" "AC-5 khong-tha" "AC-5 tha-ma-khong-gop" "AC-5-do ghi-tha-khi-khong-gop" "AC-5-do bo-ghi-tha") ;;
  AC-6) CA=("AC-6 tha-ma-ngoai-chuyen" "AC-6-do ghi-tha-khi-ngoai" "AC-6 chuyen-tha" "AC-6 doi-chung" "AC-6-do chuyen-khong-tha") ;;
  AC-7) CA=("AC-7 khoa-tat" "AC-7 theo-loi" "AC-7-do tha-khi-khoa-tat") ;;
  AC-8) CA=("AC-8 bo-doc" "AC-8 hop-thu" "AC-8 so-khoa" "AC-8 readme" "AC-8 khuon-mau" "AC-8-do nhan-gia-tri-sai") ;;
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
