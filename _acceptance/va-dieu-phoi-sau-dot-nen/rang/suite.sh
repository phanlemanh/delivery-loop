#!/usr/bin/env bash
# AC-10: mọi tệp ca của gói dieu-phoi xanh. Ghim: «# fail 0», số ca > 0 (glob khớp rỗng là ĐỎ), và dòng «ok» của KN-5 —
# ca ghim lệnh chờ khoá từng byte mà #53 hứa không đổi. Đường suy từ vị trí tệp.
set -u
GOC="$(cd "$(dirname "$0")/../../.." && pwd)"
OUT="$(cd "$GOC" && node --test --test-reporter=tap 'tests/dieu-phoi/**/*.test.mjs' 2>&1)"
MA=$?
printf '%s\n' "$OUT" | grep -E "^not ok |^# (tests|pass|fail) " || true
[ "$MA" -eq 0 ] || exit 1
SO=$(printf '%s\n' "$OUT" | sed -n 's/^# tests \([0-9]*\)$/\1/p' | tail -1)
[ "${SO:-0}" -gt 0 ] || { echo "không ca nào chạy"; exit 1; }
printf '%s\n' "$OUT" | grep -qE "^# fail 0$" || { echo "thiếu dòng «# fail 0»"; exit 1; }
printf '%s\n' "$OUT" | grep -qE "^\s*ok [0-9]+ - KN-5 " || { echo "thiếu dòng ok của KN-5"; exit 1; }
echo "suite dieu-phoi: ${SO} ca xanh · KN-5 xanh"
