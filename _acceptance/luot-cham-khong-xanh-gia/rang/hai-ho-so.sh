#!/usr/bin/env bash
# Vế cuối của AC-9: mọi ca kiểm của hai hồ sơ đã ký dùng chung vùng mang sang vẫn xanh trên cây này.
# Ghim số ca xanh lớn hơn 0 của TỪNG tệp và 0 ca đỏ, 0 ca bỏ qua. Đường suy từ vị trí tệp.
set -u
GOC="$(cd "$(dirname "$0")/../../.." && pwd)"
HONG=0
for TEN in luot-cham-chi-sinh-khi-vat-doi va-loi-luot-cham-issue-156; do
  OUT="$(cd "$GOC" && node --test --test-reporter=tap "tests/scripts/$TEN.test.mjs" 2>&1)"; MA=$?
  so() { printf '%s\n' "$OUT" | sed -n "s/^# $1 \([0-9][0-9]*\)$/\1/p" | tail -1; }
  XANH="$(so pass)"; DO="$(so fail)"; BO="$(so skipped)"
  echo "$TEN: ${XANH:-?} ca xanh, ${DO:-?} ca đỏ, ${BO:-?} ca bỏ qua"
  if [ "$MA" -ne 0 ] || [ "${XANH:-0}" -lt 1 ] || [ "${DO:-1}" -ne 0 ] || [ "${BO:-1}" -ne 0 ]; then
    printf '%s\n' "$OUT" | grep -E '^not ok ' | head -10; HONG=1
  fi
done
exit $HONG
