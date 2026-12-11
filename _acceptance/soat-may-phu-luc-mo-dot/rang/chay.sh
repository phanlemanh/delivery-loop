#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/dieu-phoi/soat-may-phu-luc-mo-dot.test.mjs và ĐÒI từng tên
# ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều thoát 1:
# không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (tên ca mở đầu bằng mã tiêu chí).
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
TEP="$ROOT/tests/dieu-phoi/soat-may-phu-luc-mo-dot.test.mjs"
case "$AC" in
  AC-1) CA=("AC-1 kho-vang-node-vang" "AC-1-do bo-soat-kho") ;;
  AC-2) CA=("AC-2 du-dieu-kien" "AC-2-do bo-nhay-kho") ;;
  AC-3) CA=("AC-3 khong-khai-giu-nguyen" "AC-3-do soat-ca-khi-khong-khai") ;;
  AC-4) CA=("AC-4 kho-khong-phai-git" "AC-4-do bo-soat-git") ;;
  AC-5) CA=("AC-5 thieu-ban-goi" "AC-5-do doc-duong-may-chinh") ;;
  AC-6) CA=("AC-6 khong-noi-duoc" "AC-6-do chan-doan-chan") ;;
  AC-7) CA=("AC-7 khong-tra-loi" "AC-7-do bo-tran" "AC-7-do cli-khong-tran") ;;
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
