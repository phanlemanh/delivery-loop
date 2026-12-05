#!/usr/bin/env bash
# chay.sh <ca,ca,…> — chạy đúng các ca của hồ sơ bo-test-doc-tu-ci và ĐỎ khi thiếu dòng «PASS: [<ca>]» của bất kỳ ca nào
# (lệnh xanh mà thiếu dòng ghim không được tính là đạt). DC0–DC9, DC11, DC12 sống ở tests/workflows/doc-ci.test.mjs (chọn ca
# bằng biến DC_CA); DC10 đọc kho kit thật và lượt CI thật nên sống ở rang/kho-kit.mjs.
set -u
CA="${1:-}"
if [ -z "$CA" ]; then echo "chay.sh: thiếu danh sách ca (vd DC1,DC2)" >&2; exit 2; fi
HERE="$(cd "$(dirname "$0")" && pwd)"
GOC="$(cd "$HERE/../../.." && pwd)"
TEST="$GOC/tests/workflows/doc-ci.test.mjs"
CA_TEST=""; CA_KIT=""
IFS=',' read -r -a DS <<< "$CA"
for c in "${DS[@]}"; do
  case "$c" in DC10) CA_KIT="DC10";; *) CA_TEST="${CA_TEST:+$CA_TEST,}$c";; esac
done
OUT=""; MA=0
if [ -n "$CA_TEST" ]; then
  O="$(DC_CA="$CA_TEST" node "$TEST" 2>&1)"; M=$?; OUT="$OUT$O"$'\n'; [ "$M" -ne 0 ] && MA=$M
fi
if [ -n "$CA_KIT" ]; then
  O="$(node "$HERE/kho-kit.mjs" 2>&1)"; M=$?; OUT="$OUT$O"$'\n'; [ "$M" -ne 0 ] && MA=$M
fi
printf '%s' "$OUT"
THIEU=""
for c in "${DS[@]}"; do
  case "$OUT" in *"PASS: [$c]"*) ;; *) THIEU="$THIEU $c";; esac
done
if [ -n "$THIEU" ]; then echo "chay.sh: thiếu dòng PASS của:$THIEU" >&2; [ "$MA" -eq 0 ] && MA=1; fi
exit "$MA"
