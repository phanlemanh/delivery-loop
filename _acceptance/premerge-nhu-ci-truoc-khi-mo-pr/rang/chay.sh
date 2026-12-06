#!/usr/bin/env bash
# chay.sh <ca,ca,…> — chạy đúng các ca của hồ sơ premerge-nhu-ci-truoc-khi-mo-pr và ĐỎ khi thiếu dòng «PASS: [<ca>]» của
# bất kỳ ca nào (lệnh xanh mà thiếu dòng ghim không được tính là đạt). TK1–TK10 sống ở tests/workflows/truoc-khi-day.test.mjs
# (chọn ca bằng biến TK_CA).
set -u
CA="${1:-}"
if [ -z "$CA" ]; then echo "chay.sh: thiếu danh sách ca (vd TK1,TK2)" >&2; exit 2; fi
HERE="$(cd "$(dirname "$0")" && pwd)"
GOC="$(cd "$HERE/../../.." && pwd)"
OUT="$(TK_CA="$CA" node "$GOC/tests/workflows/truoc-khi-day.test.mjs" 2>&1)"; MA=$?
printf '%s\n' "$OUT"
THIEU=""
IFS=',' read -r -a DS <<< "$CA"
for c in "${DS[@]}"; do
  case "$OUT" in *"PASS: [$c]"*) ;; *) THIEU="$THIEU $c";; esac
done
if [ -n "$THIEU" ]; then echo "chay.sh: thiếu dòng PASS của:$THIEU" >&2; [ "$MA" -eq 0 ] && MA=1; fi
exit "$MA"
