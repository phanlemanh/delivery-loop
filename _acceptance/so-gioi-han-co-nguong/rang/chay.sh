#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca SG-… của một tiêu chí và ĐÒI từng tên ca có dòng TAP «ok <số> - <tên>» khớp nguyên
# dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo», hay tệp ca thoát khác 0 đều thoát 1: không có màu xanh suông.
# Bảng dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca. Không ca nào cần kho tiêu thụ trên máy.
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
TEP="$ROOT/tests/scripts/so-gioi-han.test.mjs"
case "$AC" in
  AC-1) CA=("SG-01 ghi-theo-ma" "SG-01 chen-dau" "SG-01-do dem-so-luong" "SG-01 trung-ma" "SG-01-do trung-ma" "SG-01 doi-cu-tuoi" "SG-01-do doi-cu-tuoi") ;;
  AC-2) CA=("SG-02 sau-luot-cham" "SG-02 commit-co-so" "SG-02 khong-khoa" "SG-02-do bo-buoc" "SG-02 con-moi" "SG-02 kho-kit") ;;
  AC-3) CA=("SG-03 p179-xanh" "SG-03-do xoa-hang" "SG-03-do doi-cu" "SG-03-do bat-bien" "SG-03-do khong-khoa") ;;
  AC-4) CA=("SG-04 han" "SG-04 the-qua-han" "SG-04-do bo-loc-trang-thai" "SG-04 loi-khoi" "SG-04-do loi-khoi") ;;
  AC-5) CA=("SG-05 nguong" "SG-05 chua-khai" "SG-05 the-moc" "SG-05-do lon-hon-bang") ;;
  AC-6) CA=("SG-06 quay-lai" "SG-06 sau-chet" "SG-06 mang-sang" "SG-06-do khong-dem" "SG-06 trung-cung-ho-so" "SG-06-do trung-cung-ho-so") ;;
  AC-7) CA=("SG-07 so-khoa" "SG-07-do khoa-thieu") ;;
  AC-8) CA=("SG-08 khong-khoa-byte" "SG-08 da-ky" "SG-08-do khoi-luon-in") ;;
  AC-9) CA=("SG-09 hang-cu" "SG-09 ben-doc" "SG-09-do sua-hang-cu") ;;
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
