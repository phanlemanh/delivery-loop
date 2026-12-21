#!/usr/bin/env bash
# rang/chay.sh AC-n — chạy đúng các ca của một tiêu chí trong tests/scripts/va-loi-luot-cham-issue-156.test.mjs và ĐÒI
# từng tên ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt «todo»
# đều thoát 1: không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ tiêu chí → tên ca (khớp evals.yaml
# của hồ sơ). Mọi đường dẫn suy từ vị trí tệp này.
set -u
AC="${1:?cách dùng: chay.sh AC-<n>}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../../.." && pwd)"
TEP="$ROOT/tests/scripts/va-loi-luot-cham-issue-156.test.mjs"
case "$AC" in
  AC-1) CA=("VL-01 sao-gia-lap" "VL-01 sao-that" "VL-01 khong-node-modules" "VL-01-do bo-sao") ;;
  AC-2) CA=("VL-02 lui-lien-ket" "VL-02 qua-tran-sao" "VL-02 vang" "VL-02 ngoai-darwin" "VL-02 khong-rm" "VL-02-do bo-lui") ;;
  AC-3) CA=("VL-03 lien-ket-do" "VL-03 vang-do" "VL-03 lien-ket-xanh" "VL-03 sao-do" "VL-03 doc-cu" "VL-03 khu-hoi" "VL-03 hon-hop" "VL-03 the" "VL-03-do bo-doc-dau" "VL-03-do chi-dau-dau") ;;
  AC-4) CA=("VL-04 cung-luot-mang" "VL-04 luot-1" "VL-04 suite-va-inputs" "VL-04 khong-lan-cham" "VL-04 doc-cu" "VL-04 s4-args" "VL-04-do chi-luot-truoc") ;;
  AC-5) CA=("VL-05 doi-truoc-neo" "VL-05 neo-trung-goc" "VL-05 ho-so-khong-tinh" "VL-05 sha-khong-doc-duoc" "VL-05 khong-sha" "VL-05 s4-args" "VL-05 bo-test" "VL-05-do chi-delta-neo" "VL-05-do s4-args-khong-truyen") ;;
  AC-6) CA=("VL-06 dat-ref" "VL-06 thu-tu" "VL-06 tu-khai" "VL-06 khong-khoa" "VL-06 chot-verifier" "VL-06-do bo-dat-ref" "VL-06-do khong-hoi-ben-doc") ;;
  AC-7) CA=("VL-07 loi-giao" "VL-07 tep-la" "VL-07 im" "VL-07 tep-cu" "VL-07-do bo-soat" "VL-07-do nhan-khong-toi-bao-cao") ;;
  AC-8) CA=("VL-08 phan-quyet" "VL-08-do nhan-doi-phan-quyet") ;;
  *) echo "chay.sh: không có tiêu chí $AC"; exit 2 ;;
esac
[ -f "$TEP" ] || { echo "chay.sh $AC: chưa có tệp ca $TEP"; exit 1; }
MAU=$(printf '%s\n' "${CA[@]}" | node -e 'const l=require("fs").readFileSync(0,"utf8").trim().split("\n");process.stdout.write("^("+l.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")$")')
OUT=$(cd "$ROOT" && node --test --test-reporter=tap --test-name-pattern="$MAU" "$TEP" 2>&1); CODE=$?
printf '%s\n' "$OUT" | grep -E "^(not )?ok [0-9]+ - |^# (pass|fail|skipped|todo) |^# kha-nang: |^ +(error|expected|actual):" | head -80
[ "$CODE" -eq 0 ] || { echo "chay.sh $AC: tệp ca thoát $CODE"; exit 1; }
for k in fail skipped todo; do
  printf '%s\n' "$OUT" | grep -qx "# $k 0" || { echo "chay.sh $AC: thiếu dòng «# $k 0»"; exit 1; }
done
for c in "${CA[@]}"; do
  printf '%s\n' "$OUT" | grep -qE "^ok [0-9]+ - ${c}\$" || { echo "chay.sh $AC: ca «$c» thiếu dòng ok"; exit 1; }
done
echo "chay.sh $AC: đạt (${#CA[@]} ca)"
