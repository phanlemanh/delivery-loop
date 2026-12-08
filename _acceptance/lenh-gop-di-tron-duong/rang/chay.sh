#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs và ĐÒI từng tên
# ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều thoát 1:
# không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (tên ca mở đầu bằng mã tiêu chí).
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
TEP="$ROOT/tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs"
case "$AC" in
  AC-1) CA=("AC-1 co-uy-quyen" "AC-1-do bo-ghi-dung-quyen") ;;
  AC-2) CA=("AC-2 khong-tep" "AC-2-do doi-han-khi-khong-tep" "AC-2-do dem-bo-dong-null") ;;
  AC-3) CA=("AC-3 khong-nhan-merge" "AC-3-do bo-doc-uy-quyen") ;;
  AC-4) CA=("AC-4 khong-dau-thua" "AC-4 doi-chung" "AC-4 so-hong" "AC-4-do ghi-truoc-vung-cam") ;;
  AC-5) CA=("AC-5 may-thong-trong-dot" "AC-5 lenh-ke-chay" "AC-5 may-thong-ngoai-dot" "AC-5 nhap-may-thong" "AC-5 doi-chung" "AC-5-do cau-cu" "AC-5-do san-sang-truoc-xet" "AC-5-do lenh-ke-nhap") ;;
  AC-6) CA=("AC-6 nhap-da-thong" "AC-6 xet" "AC-6 theo-loi-nhap" "AC-6 theo-quyen-nhap" "AC-6-do bo-san-sang") ;;
  AC-7) CA=("AC-7 nhap-chua-thong" "AC-7 nguoi-giu" "AC-7 dong-thoi-gian-loi" "AC-7 nhap-ngoai-hang" "AC-7-do bo-kiem-ho-so" "AC-7-do tu-chuyen-moi-nhap") ;;
  AC-8) CA=("AC-8 so-cu" "AC-8 khoa-cu" "AC-8-do them-khoa") ;;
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
