#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs và ĐÒI từng tên
# ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều thoát 1:
# không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (tên ca mở đầu bằng mã tiêu chí).
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
TEP="$ROOT/tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs"
case "$AC" in
  AC-1) CA=("AC-1 dau-cho" "AC-1-do bo-ghi-dau") ;;
  AC-2) CA=("AC-2 nhuong" "AC-2-do bo-xet-dau") ;;
  AC-3) CA=("AC-3 xin-som-hon" "AC-3 cung-gio" "AC-3-do dao-chieu-so" "AC-3-do bo-pha-hoa") ;;
  AC-4) CA=("AC-4 mot-dot-bang-byte" "AC-4-do ghi-dau-truoc") ;;
  AC-5) CA=("AC-5 goi-cu-cung-may" "AC-5-do dau-trong-thu-muc-khoa") ;;
  AC-6) CA=("AC-6 dau-chet" "AC-6 tu-go-dau" "AC-6-do bo-kiem-song" "AC-6-do bo-tu-go" "AC-6-do bo-nhanh-dau-hong") ;;
  AC-7) CA=("AC-7 duong-do" "AC-7-do ghi-moi-nhip" "AC-7-do chi-ghi-lan-dau") ;;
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
