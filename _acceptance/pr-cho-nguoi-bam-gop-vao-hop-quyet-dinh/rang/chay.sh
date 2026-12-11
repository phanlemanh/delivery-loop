#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs và ĐÒI
# từng tên ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều
# thoát 1: không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (tên ca mở đầu bằng mã
# tiêu chí).
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
TEP="$ROOT/tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs"
case "$AC" in
  AC-1) CA=("AC-1 theo-quyen" "AC-1 ngoai-hang" "AC-1-do khong-ghi-muc") ;;
  AC-2) CA=("AC-2 ghi-lai" "AC-2 dau-moi" "AC-2 mot-su-kien" "AC-2 dau-moi-phat-lich" "AC-2-do doi-luc" "AC-2-do bo-qua-hang-co-muc") ;;
  AC-3) CA=("AC-3 phat-lich" "AC-3 cung-danh-sach" "AC-3-do bo-qua-hang-ky" "AC-3-do khong-fetch") ;;
  AC-4) CA=("AC-4 go" "AC-4 giu" "AC-4-do go-khi-doc-loi" "AC-4-do khong-go") ;;
  AC-5) CA=("AC-5 khong-vung-cam" "AC-5-do ghi-moi-pr") ;;
  AC-6) CA=("AC-6 chua-toi-buoc-gop" "AC-6 hang-dang-lam" "AC-6 doc-loi" "AC-6-do ghi-truoc-xet" "AC-6-do nem-loi" "AC-6 tat-tu-gop" "AC-6-do phat-lich-bo-qua-ci") ;;
  AC-7) CA=("AC-7 ngoai-dot" "AC-7 khong-doi-byte" "AC-7-do ghi-ngoai-dot") ;;
  AC-8) CA=("AC-8 bang" "AC-8 xem" "AC-8 readme") ;;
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
