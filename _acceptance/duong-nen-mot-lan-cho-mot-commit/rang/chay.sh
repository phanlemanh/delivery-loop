#!/usr/bin/env bash
# Chạy một ca AC-<n> của hồ sơ duong-nen-mot-lan-cho-mot-commit và ghim dòng «PASS: AC-<n> ».
# Tệp ca lọc theo biến DL_CA; mẫu không khớp ca nào thì tệp in «0 passed» — thiếu dòng ghim là ĐỎ, không phải xanh.
# Đường suy từ vị trí tệp. Dùng: bash _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh AC-1
set -u
GOC="$(cd "$(dirname "$0")/../../.." && pwd)"
CA="${1:?thiếu mã ca, vd AC-1}"
TEP="$GOC/tests/scripts/duong-nen-doc-lai.test.mjs"
OUT="$(cd "$GOC" && DL_CA="$CA" node "$TEP" 2>&1)"
MA=$?
printf '%s\n' "$OUT" | grep -E "^  (PASS|FAIL): ${CA} |^Results:" || true
if [ "$MA" -ne 0 ]; then printf '%s\n' "$OUT" | grep -E "^    " | head -20; exit 1; fi
SO_OK=$(printf '%s\n' "$OUT" | grep -cE "^  PASS: ${CA} ")
[ "$SO_OK" -ge 1 ] || { echo "thiếu ca ${CA} — không dòng «PASS: ${CA} » nào"; exit 1; }
if printf '%s\n' "$OUT" | grep -qE "^  FAIL: ${CA} "; then exit 1; fi
echo "${CA}: ${SO_OK} ca xanh"
