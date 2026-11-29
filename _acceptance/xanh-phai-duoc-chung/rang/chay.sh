#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/scripts/xanh-phai-duoc-chung.test.mjs và ĐÒI từng tên
# ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều thoát 1:
# không có màu xanh suông (ca XC-01 quyen-000 được phép «# SKIP» khi chạy dưới root — dòng ok vẫn phải có).
# Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (khớp evals.yaml của hồ sơ). AC-10 chạy thêm hai ca có sẵn
# của thẻ (LM13, LM20) và bộ ca routing-baseline-t1.
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../../.." && pwd)"
TEP="$ROOT/tests/scripts/xanh-phai-duoc-chung.test.mjs"
case "$AC" in
  AC-1) CA=("XC-01 ba-trang-thai" "XC-01 vang-im" "XC-01 qua-co" "XC-01 loi-doc" "XC-01 so-chay-2mb" "XC-01 so-chay-tren-tran" "XC-01 mot-dong-moi-tep" "XC-01 quyen-000" "XC-01-do qua-co-rong" "XC-01-do loi-doc-gop-vang" "XC-01-do tran-1mb-nhat-ky") ;;
  AC-2) CA=("XC-02 mot-khoi" "XC-02 khong-hong" "XC-02 bang-ra-soat" "XC-02-do catch-moi" "XC-02-do bo-ghi-loi") ;;
  AC-3) CA=("XC-03 git-hong" "XC-03 git-lanh" "XC-03 co-vang-nem" "XC-03-do git-hong-rong") ;;
  AC-4) CA=("XC-04 bi-thay" "XC-04 mot-luat" "XC-04 da-ky" "XC-04-do the-khong-goi" "XC-04-do lib-so-nham") ;;
  AC-5) CA=("XC-05 khuon-mot-cho" "XC-05 ma-tran" "XC-05 khong-qua-tac-tu" "XC-05 ben-doc" "XC-05 hai-dong-cung-luot" "XC-05 muc-la" "XC-05 gan-so-khong-doi-hanh-vi" "XC-05-do nhanh-khong-o" "XC-05-do bo-o" "XC-05-do bo-soat-kho" "XC-05-do khong-doc-thanh-do" "XC-05-do trang-thai-la") ;;
  AC-6) CA=("XC-06 phan-quyet-giu" "XC-06 khong-khoa-moi" "XC-06-do hang-do-keo-reject") ;;
  AC-7) CA=("XC-07 khoi" "XC-07 tat-ca-dat" "XC-07 mot-lan" "XC-07 khong-bang" "XC-07 bang-hong" "XC-07 bang-luot-cu" "XC-07-do khong-doc-bang" "XC-07-do in-hai-lan") ;;
  AC-8) CA=("XC-08 i43" "XC-08 i44" "XC-08 i45" "XC-08 c6c7") ;;
  AC-9) CA=("XC-09 muc-nang" "XC-09 khong-nang" "XC-09-do bo-ve-nang") ;;
  AC-10) CA=("XC-10 ho-so-da-ky" "XC-10 da-ky-doc-cu" "XC-10 so-do" "XC-10 hat-giong" "XC-10-do da-ky-doc-moi" "XC-10-do so-do-thieu-kho") ;;
  AC-11) CA=("XC-11 moi-dang" "XC-11 khong-dat" "XC-11 gioi-han" "XC-11 da-ky" "XC-11-do hai-dang-cu") ;;
  *) echo "chay.sh: không có tiêu chí $AC"; exit 2 ;;
esac
[ -f "$TEP" ] || { echo "chay.sh $AC: chưa có tệp ca $TEP"; exit 1; }
MAU=$(printf '%s\n' "${CA[@]}" | node -e 'const l=require("fs").readFileSync(0,"utf8").trim().split("\n");process.stdout.write("^("+l.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")$")')
OUT=$(cd "$ROOT" && node --test --test-reporter=tap --test-name-pattern="$MAU" "$TEP" 2>&1); CODE=$?
printf '%s\n' "$OUT" | grep -E "^(not )?ok [0-9]+ - |^# (pass|fail|skipped|todo) |^ +(error|expected|actual):" | head -80
[ "$CODE" -eq 0 ] || { echo "chay.sh $AC: tệp ca thoát $CODE"; exit 1; }
for k in fail todo; do
  printf '%s\n' "$OUT" | grep -qx "# $k 0" || { echo "chay.sh $AC: thiếu dòng «# $k 0»"; exit 1; }
done
# Chỉ ca quyền 000 được phép SKIP (dưới root); mọi SKIP khác là đỏ.
if printf '%s\n' "$OUT" | grep -E "^ok [0-9]+ - .*# SKIP" | grep -qv "XC-01 quyen-000"; then echo "chay.sh $AC: có ca bị bỏ qua"; exit 1; fi
for c in "${CA[@]}"; do
  printf '%s\n' "$OUT" | grep -qE "^ok [0-9]+ - ${c}( # SKIP.*)?\$" || { echo "chay.sh $AC: ca «$c» thiếu dòng ok"; exit 1; }
done
if [ "$AC" = "AC-10" ]; then
  T=$(mktemp)
  for ca in LM13 LM20; do
    (cd "$ROOT" && LMCMS_ONLY=$ca node tests/scripts/gate-card-lmcms.test.mjs) >"$T" 2>&1 || { tail -5 "$T"; rm -f "$T"; echo "chay.sh AC-10: ca $ca của thẻ đỏ"; exit 1; }
    grep -q "PASS: $ca" "$T" || { rm -f "$T"; echo "chay.sh AC-10: ca $ca không chạy"; exit 1; }
  done
  (cd "$ROOT" && node tests/scripts/routing-baseline-t1.test.mjs) >"$T" 2>&1 || { tail -5 "$T"; rm -f "$T"; echo "chay.sh AC-10: routing-baseline-t1 đỏ"; exit 1; }
  rm -f "$T"
fi
echo "chay.sh $AC: đạt (${#CA[@]} ca)"
