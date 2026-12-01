#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca SK-… của một tiêu chí và ĐÒI từng tên ca có dòng TAP «ok <số> - <tên>» khớp nguyên
# dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo», hay tệp ca thoát khác 0 đều thoát 1: không có màu xanh suông.
# Bảng dưới là nguồn duy nhất của ánh xạ tiêu chí → tệp ca → tên ca.
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
SK="$ROOT/tests/scripts/so-khoa.test.mjs"
DP="$ROOT/tests/dieu-phoi/so-khoa-auto-merge.test.mjs"
TEP="$SK"
case "$AC" in
  AC-1) CA=("SK-01 do-phu" "SK-01 truong" "SK-01-do khoa-la") ;;
  AC-2) CA=("SK-02 ma-tran" "SK-02 dung-tung-byte" "SK-02 khong-phai-khoa" "SK-02-do bo-chu-thich" "SK-02-do bo-ten-cu") ;;
  AC-3) CA=("SK-03 hai-ten" "SK-03-do bo-so") ;;
  AC-4) CA=("SK-04 bash-js" "SK-04 pre-merge-that" "SK-04 thieu-so-khoa" "SK-04-do bo-chuan-hoa") ;;
  AC-5) CA=("SK-05 kiem" "SK-05-do loi-ich-rong") ;;
  AC-6) CA=("SK-06 khuon" "SK-06 guide" "SK-06-do bo-model-carry") ;;
  AC-7) CA=("SK-07 bat-san" "SK-07 lan-da-phe" "SK-07-do them-lan" "SK-07 vang-la-cu" "SK-07-do ghi-de") ;;
  AC-8) CA=("SK-08 s4-args" "SK-08 phan-quyet" "SK-08 args-tay" "SK-08-do bo-ve" "SK-08-do pre-merge-im") ;;
  AC-9) CA=("SK-09 kho-tieu-thu" "SK-09-do bam-lech") ;;
  AC-10) TEP="$DP"; CA=("SK-10 ghi-moi" "SK-10 doc-cu" "SK-10 hai-ten" "SK-10 trong-dot" "SK-10 so-khop" "SK-10-do bo-ten-cu") ;;
  *) echo "chay.sh: không có tiêu chí $AC"; exit 2 ;;
esac
[ -f "$TEP" ] || { echo "chay.sh $AC: chưa có tệp ca $TEP"; exit 1; }
MAU=$(printf '%s\n' "${CA[@]}" | node -e 'const l=require("fs").readFileSync(0,"utf8").trim().split("\n");process.stdout.write("^("+l.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")$")')
OUT=$(cd "$ROOT" && node --test --test-reporter=tap --test-name-pattern="$MAU" "$TEP" 2>&1); CODE=$?
printf '%s\n' "$OUT"
[ "$CODE" -eq 0 ] || { echo "chay.sh $AC: tệp ca thoát $CODE"; exit 1; }
# AC-9 trên máy không có kho tiêu thụ: ca bỏ qua với đúng lý do khai trong hợp đồng → thoát 3 (giới hạn, không phải đạt).
if [ "$AC" = AC-9 ] && printf '%s\n' "$OUT" | grep -qE "^ok [0-9]+ - SK-09 kho-tieu-thu # SKIP không đọc được kho kit và ≥1 kho tiêu thụ ở đây — thoát 3\$"; then
  echo "chay.sh $AC: không đọc được ở đây — thoát 3"; exit 3
fi
for k in fail skipped todo; do
  printf '%s\n' "$OUT" | grep -qx "# $k 0" || { echo "chay.sh $AC: thiếu dòng «# $k 0»"; exit 1; }
done
for c in "${CA[@]}"; do
  printf '%s\n' "$OUT" | grep -qE "^ok [0-9]+ - ${c}\$" || { echo "chay.sh $AC: ca «$c» thiếu dòng ok"; exit 1; }
done
echo "chay.sh $AC: đạt (${#CA[@]} ca)"
