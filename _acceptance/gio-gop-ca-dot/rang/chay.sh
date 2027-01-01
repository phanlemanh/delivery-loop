#!/usr/bin/env bash
# Chạy một ca GC-<n> của hồ sơ gio-gop-ca-dot và ghim dòng TAP «ok … - GC-<n> …».
# node --test với mẫu tên không khớp ca nào vẫn thoát 0 — nên thiếu dòng ghim là ĐỎ. Ca bị bỏ (# SKIP, # TODO) cũng là ĐỎ:
# nơi không đọc được phép đo thì nói ra, không tính là đạt. Đường suy từ vị trí tệp.
# Dùng: bash _acceptance/gio-gop-ca-dot/rang/chay.sh GC-1
set -u
GOC="$(cd "$(dirname "$0")/../../.." && pwd)"
CA="${1:?thiếu mã ca, vd GC-1}"
TEP="$GOC/tests/dieu-phoi/gio-gop-ca-dot.test.mjs"
OUT="$(cd "$GOC" && node --test --test-reporter=tap --test-name-pattern="^${CA} " "$TEP" 2>&1)"
MA=$?
printf '%s\n' "$OUT" | grep -E "^(not )?ok [0-9]+ - ${CA} |^# (tests|pass|fail) |^#   +[0-9]+(/| dòng ngoài sổ )" || true
if [ "$MA" -ne 0 ]; then printf '%s\n' "$OUT" | grep -A6 -E "^\s+(error|expected|actual|message):" | head -40; exit 1; fi
if printf '%s\n' "$OUT" | grep -qE "^not ok [0-9]+ - ${CA} "; then exit 1; fi
if printf '%s\n' "$OUT" | grep -E "^ok [0-9]+ - ${CA} .*# (SKIP|TODO)"; then echo "${CA}: không đọc được ở đây — ca bị bỏ, không tính là đạt"; exit 1; fi
SO_OK=$(printf '%s\n' "$OUT" | grep -cE "^ok [0-9]+ - ${CA} ")
[ "$SO_OK" -ge 1 ] || { echo "thiếu ca ${CA} — không dòng «ok … - ${CA} » nào"; exit 1; }
echo "${CA}: ${SO_OK} ca xanh"
