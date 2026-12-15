#!/usr/bin/env bash
# Chạy một ca CD-<n> của hồ sơ co-diem-re-nhanh-doc-vai và ghim dòng TAP «ok … - CD-<n> …».
# node --test với mẫu tên không khớp ca nào vẫn thoát 0 — nên thiếu dòng ghim là ĐỎ, không phải xanh.
# Đường suy từ vị trí tệp. Mốc so của chiều đỏ ghim cứng trong tệp ca đo, không tính lúc chạy.
# Dùng: bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-1
set -u
GOC="$(cd "$(dirname "$0")/../../.." && pwd)"
CA="${1:?thiếu mã ca, vd CD-1}"
TEP="$GOC/tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs"
[ -f "$TEP" ] || { echo "thiếu tệp ca đo: $TEP"; exit 1; }
OUT="$(cd "$GOC" && node --test --test-reporter=tap --test-name-pattern="^${CA} " "$TEP" 2>&1)"
MA=$?
printf '%s\n' "$OUT" | grep -E "^(not )?ok [0-9]+ - ${CA} |^# (tests|pass|fail) " || true
if [ "$MA" -ne 0 ]; then printf '%s\n' "$OUT" | grep -E "^\s+(error|expected|actual|message):" | head -20; exit 1; fi
SO_OK=$(printf '%s\n' "$OUT" | grep -cE "^ok [0-9]+ - ${CA} ")
[ "$SO_OK" -ge 1 ] || { echo "thiếu ca ${CA} — không dòng «ok … - ${CA} » nào"; exit 1; }
if printf '%s\n' "$OUT" | grep -qE "^not ok [0-9]+ - ${CA} "; then exit 1; fi
echo "${CA}: ${SO_OK} ca xanh"
