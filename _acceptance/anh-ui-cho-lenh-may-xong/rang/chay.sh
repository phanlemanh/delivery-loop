#!/usr/bin/env bash
# chay.sh <E> — chạy tests/workflows/ui-anh-ngoai-ho-so.test.mjs và ĐỎ khi thiếu dòng «PASS: <ca>» mà eval <E> của hồ sơ
# anh-ui-cho-lenh-may-xong ghim (lệnh xanh mà thiếu dòng ghim không được tính là đạt).
set -u
E="${1:-}"
case "$E" in
  E1) CA=("UA-1 người chấm ui lưu khung ngoài hồ sơ" "UA-1 bước chép chạy sau lệnh máy") ;;
  E2) CA=("UA-1 sau lượt: evidence/E1-step1.png và E1-network.txt có mặt") ;;
  E3) CA=("UA-1 báo cáo mang đường tương đối evidence/E1-step1.png") ;;
  E4) CA=("UA-2 tác tử chép chết") ;;
  E5) CA=("UA-3 kết quả ui không nhắc chỗ tạm") ;;
  E6) CA=("UA-1-do-a bản sao cho người chấm ui ghi thẳng vào evidence/" "UA-1-do-b bản sao bỏ bước chép"
          "UA-4-do bản sao «một tệp khớp là đủ»" "UA-5-do bản sao không chờ nhóm chạy riêng"
          "UA-3-do bản sao gỡ điều kiện nhắc chỗ tạm") ;;
  E7) CA=("UA-4 hai eval ui") ;;
  E8) CA=("UA-5 ba nhóm lệnh máy") ;;
  *) echo "chay.sh: eval lạ «$E» (E1..E8)" >&2; exit 2 ;;
esac
HERE="$(cd "$(dirname "$0")" && pwd)"
GOC="$(cd "$HERE/../../.." && pwd)"
OUT="$(node "$GOC/tests/workflows/ui-anh-ngoai-ho-so.test.mjs" 2>&1)"; MA=$?
printf '%s\n' "$OUT"
THIEU=""
for c in "${CA[@]}"; do
  case "$OUT" in *"PASS: $c"*) ;; *) THIEU="$THIEU [$c]";; esac
done
if [ -n "$THIEU" ]; then echo "chay.sh: thiếu dòng PASS của:$THIEU" >&2; [ "$MA" -eq 0 ] && MA=1; fi
# E5 thêm hai vế hồi quy: cả bộ kiểm workflow của kit xanh, và không ca hiện có nào bị xoá hay sửa so với gốc vòng.
if [ "$E" = E5 ]; then
  BO="$(bash "$GOC/tests/workflows/run-tests.sh" 2>&1)"; MB=$?
  printf '%s\n' "$BO" | grep -E '^(=== |Results:)|[0-9]+ failed' || true
  if [ "$MB" -ne 0 ]; then echo "chay.sh: bộ kiểm workflow đỏ (thoát $MB)" >&2; [ "$MA" -eq 0 ] && MA=1; fi
  # Vế này đo DIFF CỦA VÒNG: gốc vòng 7aa140200 → commit vòng được chấm 74fc6f972 (verified_commit lúc ký 07/12). Bản đầu
  # so với HEAD nên đỏ ở mọi commit sau khi nhánh chính sửa tests/ (chiến dịch ghim lại mốc 3.7.0, 09/12): ghim cố định
  # đầu mút để vế đo đúng điều đã ký; vế bộ kiểm workflow ở trên vẫn chạy tại HEAD.
  DOI="$(git -C "$GOC" diff --name-only --diff-filter=DMR 7aa140200 74fc6f972 -- tests/ | grep -v '^tests/workflows/ui-anh-ngoai-ho-so.test.mjs$' || true)"
  if [ -n "$DOI" ]; then echo "chay.sh: tests/ có ca bị xoá hay sửa trong vòng (7aa140200 → 74fc6f972):" >&2; printf '%s\n' "$DOI" >&2; [ "$MA" -eq 0 ] && MA=1
  else echo "chay.sh: tests/ không ca nào bị xoá hay sửa trong vòng (7aa140200 → 74fc6f972)"; fi
fi
exit "$MA"
