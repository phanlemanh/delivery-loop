#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/scripts/va-loi-dot-nen.test.mjs và ĐÒI từng tên ca có
# dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo» đều thoát 1: không
# có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (khớp evals.yaml của hồ sơ).
# AC-8 chạy rang/tai-lieu.sh; AC-9 chạy thêm hai ca có sẵn của thẻ (LM13, LM20) và bộ ca routing-baseline-t1.
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../../.." && pwd)"
TEP="$ROOT/tests/scripts/va-loi-dot-nen.test.mjs"
case "$AC" in
  AC-1) CA=("VN-01 ref-tep-lenh" "VN-01 ref-tu-khai" "VN-01 config-nhu-cu" "VN-01 khong-nguon" "VN-01 duoi-khac" "VN-01 chot-verifier" "VN-01-do bo-dat-ref" "VN-01-do bo-loc-ben-doc" "VN-01-do bo-chot") ;;
  AC-2) CA=("VN-02 khu-hoi" "VN-02 khong-pass" "VN-02 doc-cu" "VN-02-do so-dung-chu" "VN-02 tra-lai" "VN-02-do tra-lai-so-chu") ;;
  AC-3) CA=("VN-03 co-muc" "VN-03 khong-muc" "VN-03 doc-cu" "VN-03 da-ky" "VN-03-do bo-khoi") ;;
  AC-4) CA=("VN-04 ghi-nha" "VN-04 khong-khoa" "VN-04 ben-doc" "VN-04-do bo-ghi") ;;
  AC-5) CA=("VN-05 cham-paths" "VN-05 chi-chu" "VN-05 ngoai-diff" "VN-05 phan-tep" "VN-05 config-yaml" "VN-05-do bo-so-paths" "VN-05-do loc-acceptance") ;;
  AC-6) CA=("VN-06 muc-vang" "VN-06 muc-khop" "VN-06-do bo-soat") ;;
  AC-7) CA=("VN-07 tu-tinh" "VN-07 moc-dua" "VN-07 chu-thich" "VN-07 config" "VN-07-do bo-do") ;;
  AC-8) exec bash "$HERE/tai-lieu.sh" ;;
  AC-9) CA=("VN-09 ho-so-da-ky" "VN-09-do c3-moi-trang-thai" "VN-09-do c6-moi-trang-thai") ;;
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
if [ "$AC" = "AC-9" ]; then
  for ca in LM13 LM20; do
    (cd "$ROOT" && LMCMS_ONLY=$ca node tests/scripts/gate-card-lmcms.test.mjs) >/tmp/vn-lm.$$ 2>&1 || { tail -5 /tmp/vn-lm.$$; rm -f /tmp/vn-lm.$$; echo "chay.sh AC-9: ca $ca của thẻ đỏ"; exit 1; }
    grep -q "PASS: $ca" /tmp/vn-lm.$$ || { rm -f /tmp/vn-lm.$$; echo "chay.sh AC-9: ca $ca không chạy"; exit 1; }
  done
  (cd "$ROOT" && node tests/scripts/routing-baseline-t1.test.mjs) >/tmp/vn-lm.$$ 2>&1 || { tail -5 /tmp/vn-lm.$$; rm -f /tmp/vn-lm.$$; echo "chay.sh AC-9: routing-baseline-t1 đỏ"; exit 1; }
  rm -f /tmp/vn-lm.$$
fi
echo "chay.sh $AC: đạt (${#CA[@]} ca)"
