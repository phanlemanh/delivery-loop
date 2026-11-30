#!/usr/bin/env bash
# chay.sh <ca,ca,…> — chạy đúng các ca của tests/plugins/lop-nhin-thay.test.mjs mà hồ sơ anh-ui-check-tren-the-ky đo,
# và ĐỎ khi thiếu dòng «PASS: [<ca>]» của bất kỳ ca nào (lệnh xanh mà thiếu dòng ghim không được tính là đạt).
set -u
CA="${1:-}"
if [ -z "$CA" ]; then echo "chay.sh: thiếu danh sách ca (vd LNT11,LNT12)" >&2; exit 2; fi
HERE="$(cd "$(dirname "$0")" && pwd)"
GOC="$(cd "$HERE/../../.." && pwd)"
OUT="$(LNT_CASES="$CA" node "$GOC/tests/plugins/lop-nhin-thay.test.mjs" 2>&1)"; MA=$?
printf '%s\n' "$OUT"
THIEU=""
IFS=',' read -r -a DS <<< "$CA"
for c in "${DS[@]}"; do
  case "$OUT" in *"PASS: [$c]"*) ;; *) THIEU="$THIEU $c";; esac
done
if [ -n "$THIEU" ]; then echo "chay.sh: thiếu dòng PASS của:$THIEU" >&2; [ "$MA" -eq 0 ] && MA=1; fi
exit "$MA"
