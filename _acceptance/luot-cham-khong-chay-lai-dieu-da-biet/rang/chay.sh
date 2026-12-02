#!/usr/bin/env bash
# chay.sh <ca,ca,…> — chạy đúng các ca của hồ sơ luot-cham-khong-chay-lai-dieu-da-biet và ĐỎ khi thiếu dòng «PASS: [<ca>]»
# của bất kỳ ca nào (lệnh xanh mà thiếu dòng ghim không được tính là đạt). LC1–LC8 sống ở
# tests/workflows/luot-cham-khong-chay-lai.test.mjs (chọn ca bằng biến LC_CA); LC9–LC10 sống ở rang/do.mjs.
set -u
CA="${1:-}"
if [ -z "$CA" ]; then echo "chay.sh: thiếu danh sách ca (vd LC1,LC2)" >&2; exit 2; fi
HERE="$(cd "$(dirname "$0")" && pwd)"
GOC="$(cd "$HERE/../../.." && pwd)"
TEST="$GOC/tests/workflows/luot-cham-khong-chay-lai.test.mjs"
CA_TEST=""; CA_HS=""
IFS=',' read -r -a DS <<< "$CA"
for c in "${DS[@]}"; do
  case "$c" in LC9|LC10) CA_HS="${CA_HS:+$CA_HS,}$c";; *) CA_TEST="${CA_TEST:+$CA_TEST,}$c";; esac
done
OUT=""; MA=0
if [ -n "$CA_TEST" ]; then
  O="$(LC_CA="$CA_TEST" node "$TEST" 2>&1)"; M=$?; OUT="$OUT$O"$'\n'; [ "$M" -ne 0 ] && MA=$M
fi
if [ -n "$CA_HS" ]; then
  O="$(node "$HERE/do.mjs" "$CA_HS" 2>&1)"; M=$?; OUT="$OUT$O"$'\n'; [ "$M" -ne 0 ] && MA=$M
fi
printf '%s' "$OUT"
THIEU=""
for c in "${DS[@]}"; do
  case "$OUT" in *"PASS: [$c]"*) ;; *) THIEU="$THIEU $c";; esac
done
if [ -n "$THIEU" ]; then echo "chay.sh: thiếu dòng PASS của:$THIEU" >&2; [ "$MA" -eq 0 ] && MA=1; fi
exit "$MA"
