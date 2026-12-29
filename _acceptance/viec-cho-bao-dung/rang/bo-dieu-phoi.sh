#!/usr/bin/env bash
# E11: trọn bộ kiểm của gói Điều phối và ca giữ hai bản chép bằng nhau, tối đa ba tiến trình.
# Đỏ khi một ca «not ok», khi node thoát khác 0, hay khi số ca xanh ít hơn mốc đếm ở gốc vòng (bộ kiểm bị rút bớt).
# Đường suy từ vị trí tệp. Dùng: bash _acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh
set -u
GOC="$(cd "$(dirname "$0")/../../.." && pwd)"
# Số dòng ca xanh khi chạy đúng lệnh dưới ở gốc vòng e37111991.
MOC="1106"
[ -n "$MOC" ] || { echo "bộ điều phối: chưa đếm mốc ở gốc vòng"; exit 1; }
cd "$GOC" || exit 1
OUT="$(node --test --test-reporter=tap --test-concurrency=3 tests/dieu-phoi/*.test.mjs tests/dieu-phoi/loi/*.test.mjs tests/scripts/mot-nguon-ten-va-hop-thu.test.mjs 2>&1)"
MA=$?
N=$(printf '%s\n' "$OUT" | grep -cE '^\s*ok [0-9]+ - ')
DO=$(printf '%s\n' "$OUT" | grep -cE '^\s*not ok [0-9]+ - ')
if [ "$DO" -gt 0 ] || [ "$MA" -ne 0 ]; then
  printf '%s\n' "$OUT" | grep -E '^\s*not ok [0-9]+ - |^\s+error:' | head -40
  echo "bộ điều phối: $N ca xanh · $DO đỏ (mã $MA)"
  exit 1
fi
if [ "$N" -lt "$MOC" ]; then echo "bộ điều phối: $N ca xanh, ít hơn mốc $MOC ở gốc vòng"; exit 1; fi
echo "bộ điều phối: $N ca xanh · 0 đỏ"
