#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/scripts/the-cong-thu-tu.test.mjs và ĐÒI từng tên ca có
# dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều thoát 1: không
# có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (khớp evals.yaml của hồ sơ).
# AC-10 chạy thêm ca LM20 có sẵn của thẻ và bộ ca routing-baseline-t1.
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../../.." && pwd)"
TEP="$ROOT/tests/scripts/the-cong-thu-tu.test.mjs"
case "$AC" in
  AC-1) CA=("TT-01 ngoai-dot" "TT-01 khong-co-hang" "TT-01 da-khep" "TT-01-do bo-dieu-kien") ;;
  AC-2) CA=("TT-02 dang-lam" "TT-02 da-gop" "TT-02 da-ky" "TT-02 chua-mo" "TT-02-do bo-dong") ;;
  AC-3) CA=("TT-03 mo-coi" "TT-03 chua-co-tap-gop" "TT-03 tap-gop-rong" "TT-03 tep-hong" "TT-03-do coi-la-da-gop" "TT-03-do rong-la-chua-biet") ;;
  AC-4) CA=("TT-04 do-cung-tep" "TT-04 du-tep" "TT-04-do bo-co-do") ;;
  AC-5) CA=("TT-05 co-nhom" "TT-05 khai-roi" "TT-05-do bo-loc-ban-do" "TT-05 bang-buoc-cham" "TT-05-do bo-ngoai-le") ;;
  AC-6) CA=("TT-06 khong-giao" "TT-06 khong-giao-dien" "TT-06 da-gop" "TT-06 acceptance" "TT-06-do bo-loc-giao-dien" "TT-06-do tinh-acceptance") ;;
  AC-7) CA=("TT-07 khong-ban-do" "TT-07 khong-surface-globs" "TT-07-do bo-dieu-kien-ban-do") ;;
  AC-8) CA=("TT-08 ben-ghi-that" "TT-08 ten-lien-ket" "TT-08 ma-tran-glob" "TT-08-do doi-khoa-gop" "TT-08-do bo-nhanh-sao-sao" "TT-08 tim-hang-nhu-lich" "TT-08-do dao-ma-slug") ;;
  AC-9) CA=("TT-09 hinh-dang-2911" "TT-09 them-nhom" "TT-09 khong-du-lieu-kho-khac" "TT-09-do bo-loc-ban-do") ;;
  AC-10) CA=("TT-10 routing-bang" "TT-10-do routing-doi") ;;
  *) echo "chay.sh: không có tiêu chí $AC"; exit 2 ;;
esac
[ -f "$TEP" ] || { echo "chay.sh $AC: chưa có tệp ca $TEP"; exit 1; }
MAU=$(printf '%s\n' "${CA[@]}" | node -e 'const l=require("fs").readFileSync(0,"utf8").trim().split("\n");process.stdout.write("^("+l.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")$")')
OUT=$(cd "$ROOT" && node --test --test-reporter=tap --test-name-pattern="$MAU" "$TEP" 2>&1); CODE=$?
printf '%s\n' "$OUT" | grep -E "^(not )?ok [0-9]+ - |^# (pass|fail|skipped|todo) |^ +(error|expected|actual):" | head -80
[ "$CODE" -eq 0 ] || { echo "chay.sh $AC: tệp ca thoát $CODE"; exit 1; }
for k in fail skipped todo; do
  printf '%s\n' "$OUT" | grep -qx "# $k 0" || { echo "chay.sh $AC: thiếu dòng «# $k 0»"; exit 1; }
done
for c in "${CA[@]}"; do
  printf '%s\n' "$OUT" | grep -qE "^ok [0-9]+ - ${c}\$" || { echo "chay.sh $AC: ca «$c» thiếu dòng ok"; exit 1; }
done
if [ "$AC" = "AC-10" ]; then
  T=$(mktemp)
  (cd "$ROOT" && LMCMS_ONLY=LM20 node tests/scripts/gate-card-lmcms.test.mjs) >"$T" 2>&1 || { tail -5 "$T"; rm -f "$T"; echo "chay.sh AC-10: ca LM20 của thẻ đỏ"; exit 1; }
  grep -q "PASS: LM20" "$T" || { rm -f "$T"; echo "chay.sh AC-10: ca LM20 không chạy"; exit 1; }
  (cd "$ROOT" && node tests/scripts/routing-baseline-t1.test.mjs) >"$T" 2>&1 || { tail -5 "$T"; rm -f "$T"; echo "chay.sh AC-10: routing-baseline-t1 đỏ"; exit 1; }
  rm -f "$T"
fi
echo "chay.sh $AC: ${#CA[@]}/${#CA[@]} ca ok"
