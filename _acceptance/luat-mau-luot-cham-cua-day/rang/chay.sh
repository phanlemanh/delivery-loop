#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs và ĐÒI
# từng tên ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều
# thoát 1: không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (tên ca mở đầu bằng mã
# tiêu chí). AC-6 không có ca riêng: nó chạy ba bộ ca đang đọc khuôn luật.
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
TEP="$ROOT/tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs"

# Số ca «# skipped» của `node --test tests/dieu-phoi/**/*.test.mjs` ở gốc vòng 526cad2b1: lượt đo 21/12/2026 (bắt đầu
# trước khi vòng sửa tệp nào) in «# tests 1072 · # pass 1072 · # skipped 0». AC-6 đòi số sau vòng không lớn hơn số này.
BO_QUA_GOC=0

if [ "$AC" = "AC-6" ]; then
  cd "$ROOT" || exit 1
  OUT=$(node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs" 2>&1); CODE=$?
  printf '%s\n' "$OUT" | grep -E '^ *not ok|^# (tests|pass|fail|skipped|todo) '
  [ "$CODE" -eq 0 ] || { echo "chay.sh AC-6: lệnh «node --test tests/dieu-phoi/**/*.test.mjs» thoát $CODE"; exit 1; }
  printf '%s\n' "$OUT" | grep -qx "# fail 0" || { echo "chay.sh AC-6: thiếu dòng «# fail 0»"; exit 1; }
  DAT=$(printf '%s\n' "$OUT" | sed -n 's/^# pass \([0-9][0-9]*\)$/\1/p' | tail -1)
  BO=$(printf '%s\n' "$OUT" | sed -n 's/^# skipped \([0-9][0-9]*\)$/\1/p' | tail -1)
  [ -n "$DAT" ] && [ "$DAT" -gt 0 ] || { echo "chay.sh AC-6: không đọc được số ca đạt (# pass)"; exit 1; }
  [ -n "$BO" ] || { echo "chay.sh AC-6: không đọc được số ca bỏ qua (# skipped)"; exit 1; }
  [ "$BO" -le "$BO_QUA_GOC" ] || { echo "chay.sh AC-6: $BO ca bị bỏ qua, ở gốc vòng là $BO_QUA_GOC"; exit 1; }
  echo "chay.sh AC-6: tests/dieu-phoi — đạt $DAT, bỏ qua $BO (gốc vòng $BO_QUA_GOC)"
  for T in tests/scripts/moi-cong-khong-qua-nut.test.mjs tests/scripts/cua-tin-hieu-giua-chien-dich.test.mjs; do
    node "$T"; CODE=$?
    [ "$CODE" -eq 0 ] || { echo "chay.sh AC-6: lệnh «node $T» thoát $CODE"; exit 1; }
  done
  echo "chay.sh AC-6: đạt (3 lệnh)"
  exit 0
fi

case "$AC" in
  AC-1) CA=("AC-1 muc-va-ba-dieu" "AC-1-im luat-rieng-khac" "AC-1-do go-mot-dieu" "AC-1-do muc-sai-cho" "AC-1-do mat-so-dem" "AC-1-do luat-rieng-phu-ca-ba") ;;
  AC-2) CA=("AC-2 chay-thu-mot-cau" "AC-2-im xuong-dong-khac" "AC-2-do lech-than" "AC-2-do sach-vong-thieu" "AC-2-do ngoai-trong-dot") ;;
  AC-3) CA=("AC-3 loai-eval-va-ten-chan" "AC-3-do them-loai-may" "AC-3-do loai-la" "AC-3-do sai-ten-chan") ;;
  AC-4) CA=("AC-4 chu-dinh-tuyen" "AC-4-do doi-cho" "AC-4-do chu-la" "AC-4-do nguon-doi") ;;
  AC-5) CA=("AC-5 dinh-danh-cua-kit" "AC-5-do dinh-danh-la") ;;
  AC-7) CA=("AC-7 dem-kho-kit-goc-vong" "AC-7 chuoi-luot-liet-ke-tay" "AC-7 muoi-luot-dau" "AC-7 chua-du-mau" "AC-7 tu-ngay-giua" "AC-7 long-running-tach-o" "AC-7 kho-trong" "AC-7 doi-so-sai" "AC-7-im tep-khac" "AC-7-do mat-luot-dat" "AC-7-do mat-dong-so" "AC-7-do dong-hong") ;;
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
