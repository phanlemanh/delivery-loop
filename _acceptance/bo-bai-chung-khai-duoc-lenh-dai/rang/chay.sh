#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng phần của một tiêu chí trong tests/workflows/bo-bai-chung-khai-duoc-lenh-dai.test.mjs (biến
# BBC_AC) và ĐÒI từng tên phép kiểm có dòng «PASS: <tên>» khớp nguyên dòng, không dòng «FAIL:» nào. Tên thiếu thì thoát 1:
# không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên phép kiểm (tên mở đầu bằng mã tiêu chí).
# AC-9 chạy thêm tệp ca của sổ khoá (tests/scripts/so-khoa.test.mjs): bảng GUIDE và khuôn init khớp sổ từng byte.
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
TEP="$ROOT/tests/workflows/bo-bai-chung-khai-duoc-lenh-dai.test.mjs"
case "$AC" in
  AC-1) CA=("AC-1 ghi-khoa" "AC-1 vang-bang-goc" "AC-1-do vang-ma-doi") ;;
  AC-2) CA=("AC-2 gia-tri-sai" "AC-2 bien-hop-le" "AC-2-do bo-kiem-khoang") ;;
  AC-3) CA=("AC-3 khoa-la" "AC-3 khoa-doc-tu-ci" "AC-3 khoa-hai-lan" "AC-3-do bo-canh-bao") ;;
  AC-4) CA=("AC-4 bo-bai-dai" "AC-4 thu-tu" "AC-4 dry-run" "AC-4-do bo-qua-khoa") ;;
  AC-5) CA=("AC-5 lay-lon-nhat" "AC-5-do lay-nho-nhat") ;;
  AC-6) CA=("AC-6 args-hong" "AC-6-do bo-kiem-nguyen" "AC-6-do bo-kiem-mang") ;;
  AC-7) CA=("AC-7 vi-phan-goc-vong" "AC-7-do moi-bo-bai-dai") ;;
  AC-8) CA=("AC-8 vong-tron" "AC-8-do doi-ten-truong" "AC-8-do bo-loc-ci") ;;
  AC-9) CA=("AC-9 so-khoa-mot-dong") ;;
  *) echo "chay.sh: không có tiêu chí $AC"; exit 2 ;;
esac
[ -f "$TEP" ] || { echo "chay.sh $AC: chưa có tệp ca $TEP"; exit 1; }
OUT=$(cd "$ROOT" && BBC_AC="$AC" node "$TEP" 2>&1); CODE=$?
printf '%s\n' "$OUT"
[ "$CODE" -eq 0 ] || { echo "chay.sh $AC: tệp ca thoát $CODE"; exit 1; }
if printf '%s\n' "$OUT" | grep -q '^  FAIL: '; then echo "chay.sh $AC: có dòng FAIL"; exit 1; fi
for c in "${CA[@]}"; do
  printf '%s\n' "$OUT" | grep -qxF "  PASS: $c" || { echo "chay.sh $AC: phép kiểm «$c» thiếu dòng PASS"; exit 1; }
done
if [ "$AC" = AC-9 ]; then
  (cd "$ROOT" && node --test tests/scripts/so-khoa.test.mjs) || { echo "chay.sh AC-9: tệp ca của sổ khoá đỏ"; exit 1; }
fi
echo "chay.sh $AC: đạt (${#CA[@]} phép kiểm)"
