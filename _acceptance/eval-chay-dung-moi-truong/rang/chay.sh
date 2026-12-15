#!/usr/bin/env bash
# Chạy một ca EM-<n> của hồ sơ eval-chay-dung-moi-truong và ghim dòng TAP «ok … - EM-<n> …».
# node --test với mẫu tên không khớp ca nào vẫn thoát 0 — nên thiếu dòng ghim là ĐỎ, không phải xanh.
# Đường suy từ vị trí tệp. Dùng: bash _acceptance/eval-chay-dung-moi-truong/rang/chay.sh EM-1
set -u
GOC="$(cd "$(dirname "$0")/../../.." && pwd)"
CA="${1:?thiếu mã ca, vd EM-1}"
TEP="$GOC/tests/workflows/eval-chay-dung-moi-truong.test.mjs"
OUT="$(cd "$GOC" && node --test --test-reporter=tap --test-name-pattern="^${CA} " "$TEP" 2>&1)"
MA=$?
printf '%s\n' "$OUT" | grep -E "^(not )?ok [0-9]+ - ${CA} |^# (tests|pass|fail) " || true
if [ "$MA" -ne 0 ]; then printf '%s\n' "$OUT" | grep -E "^\s+(error|expected|actual|message):" | head -20; exit 1; fi
SO_OK=$(printf '%s\n' "$OUT" | grep -cE "^ok [0-9]+ - ${CA} ")
[ "$SO_OK" -ge 1 ] || { echo "thiếu ca ${CA} — không dòng «ok … - ${CA} » nào"; exit 1; }
if printf '%s\n' "$OUT" | grep -qE "^not ok [0-9]+ - ${CA} "; then exit 1; fi
echo "${CA}: ${SO_OK} ca xanh"
