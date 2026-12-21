#!/usr/bin/env bash
# rang/chay.sh CM<n>[,CM<m>…] — chạy đúng các ca của từng mã ca trong tests/scripts/luot-cham-chi-sinh-khi-vat-doi.test.mjs
# và ĐÒI từng tên ca có dòng TAP «ok <số> - <tên>» khớp nguyên dòng. Mẫu lọc không khớp ca nào, ca bị bỏ qua hay đặt
# «todo» đều thoát 1: không có màu xanh suông. Bảng CA dưới là nguồn duy nhất của ánh xạ mã ca → tên ca (khớp
# evals.yaml của hồ sơ); mã ca của task chưa làm để trống thì thoát 1 với câu «chưa có ca». In mọi dòng chẩn đoán
# TAP «# CM…» và «# 18d …» của lần chạy, và mỗi mã ca đạt một dòng «PASS: [CM<n>]». Mọi đường dẫn suy từ vị trí tệp này.
set -u
DS="${1:?cách dùng: chay.sh CM<n>[,CM<m>…]}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../../.." && pwd)"
TEP="$ROOT/tests/scripts/luot-cham-chi-sinh-khi-vat-doi.test.mjs"
ca_cua() {
  case "$1" in
    CM1) CA=("CM1 a" "CM1 b" "CM1-do b" "CM1 c" "CM1 d" "CM1 e" "CM1 khong-to-tien" "CM1 tron-doi" "CM1 tong") ;;
    CM2) CA=("CM2 a" "CM2-do a" "CM2 b" "CM2 c" "CM2 sha40" "CM2 tong") ;;
    CM3) CA=("CM3 origin" "CM3-do origin") ;;
    CM4) CA=("CM4 thu-muc" "CM4-do thu-muc") ;;
    CM5) CA=("CM5 a-b-c" "CM5-do thuoc-ho-so" "CM5-do lenh-doi") ;;
    CM6) CA=("CM6 a" "CM6 b" "CM6 c" "CM6 d" "CM6 e" "CM6 f" "CM6 g" "CM6 hai-lan" "CM6-do a" "CM6 tong") ;;
    CM7) CA=("CM7 18d" "CM7 de-bai") ;;
    CM8) CA=("CM8 kiem" "CM8-do kiem" "CM8 mac-dinh-mot-nguon" "CM8 bo-doc" "CM8 doc-thang" "CM8-do doc-thang" "CM8 tong") ;;
    CM9) CA=("CM9 nang" "CM9 bat" "CM9-do bat" "CM9 tep-khac" "CM9 khoa-la" "CM9 tong") ;;
    CM10) CA=("CM10 tu-luat" "CM10-do skill") ;;
    CM11) CA=("CM11 mac-dinh" "CM11 khai-cu" "CM11 sai-kieu" "CM11 kho-kit" "CM11 hai-nguon" "CM11-do hai-nguon" "CM11 tong") ;;
    CM-DOT) CA=("CM-DOT nguyen-ven" "CM-DOT a" "CM-DOT b" "CM-DOT c" "CM-DOT d" "CM-DOT e" "CM-DOT f" "CM-DOT g" "CM-DOT h" "CM-DOT h2" "CM-DOT tong") ;;
    *) echo "chay.sh: không có mã ca $1"; exit 2 ;;
  esac
}
IFS=',' read -r -a MA <<<"$DS"
[ -f "$TEP" ] || { echo "chay.sh $DS: chưa có tệp ca $TEP"; exit 1; }
TAT=()
for m in "${MA[@]}"; do
  ca_cua "$m"
  [ "${#CA[@]}" -gt 0 ] || { echo "chay.sh $m: chưa có ca"; exit 1; }
  TAT+=("${CA[@]}")
done
MAU=$(printf '%s\n' "${TAT[@]}" | node -e 'const l=require("fs").readFileSync(0,"utf8").trim().split("\n");process.stdout.write("^("+l.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")$")')
OUT=$(cd "$ROOT" && CM_CA="$DS" node --test --test-reporter=tap --test-name-pattern="$MAU" "$TEP" 2>&1); CODE=$?
printf '%s\n' "$OUT" | grep -E "^(not )?ok [0-9]+ - |^# (pass|fail|skipped|todo) |^ +(error|expected|actual):" | head -80
printf '%s\n' "$OUT" | grep -E "^# (CM|18d )" | head -80
[ "$CODE" -eq 0 ] || { echo "chay.sh $DS: tệp ca thoát $CODE"; exit 1; }
for k in fail skipped todo; do
  printf '%s\n' "$OUT" | grep -qx "# $k 0" || { echo "chay.sh $DS: thiếu dòng «# $k 0»"; exit 1; }
done
for m in "${MA[@]}"; do
  ca_cua "$m"
  for c in "${CA[@]}"; do
    printf '%s\n' "$OUT" | grep -qE "^ok [0-9]+ - ${c}\$" || { echo "chay.sh $m: ca «$c» thiếu dòng ok"; exit 1; }
  done
done
for m in "${MA[@]}"; do echo "PASS: [$m]"; done
