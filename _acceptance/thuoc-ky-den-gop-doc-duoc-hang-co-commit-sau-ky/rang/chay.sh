#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/dieu-phoi/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky.test.mjs và ĐÒI từng tên
# ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều thoát 1:
# không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (tên ca mở đầu bằng mã tiêu chí).
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
TEP="$ROOT/tests/dieu-phoi/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky.test.mjs"
case "$AC" in
  AC-1) CA=("AC-1 commit-thuong-sau-ky" "AC-1-do them-lai-cha-dau") ;;
  AC-2) CA=("AC-2 keo-chinh-sau-ky" "AC-2-do them-lai-cha-dau") ;;
  AC-3) CA=("AC-3 so-cu-giu-nguyen" "AC-3-do coi-ky-thang-la-nhanh") ;;
  AC-4) CA=("AC-4 chua-gop-van-rong" "AC-4-do doc-nhanh-dang-dung") ;;
  AC-5) CA=("AC-5 gop-som-roi-gop-lai" "AC-5-do bo-ancestry-path") ;;
  AC-6) CA=("AC-6 gio-commit-lech" "AC-6-do bo-topo-order") ;;
  AC-7) CA=("AC-7 phat-lich-va-dem" "AC-7-do them-lai-cha-dau") ;;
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
