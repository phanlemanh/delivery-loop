#!/usr/bin/env bash
# rang/tai-lieu.sh — AC-8 của hồ sơ va-loi-dot-nen: ba điều tài liệu của vòng.
#   (1) ADR 0028 có mục «## Sửa 2026-11-28» và mọi chữ TRƯỚC mục ấy bằng hệt bản ở c3ecef50 (gốc vòng — tổ tiên của nhánh
#       chính sau khi gộp, nên phép so chạy được ở mọi mốc sau);
#   (2) đúng một hạt giống docs/plans/*-hat-giong-*resume*.md có dòng «Gốc:» mà mọi đường trong `…` của dòng ấy tồn tại;
#   (3) eval-executors.md có câu chứa «merge-base» và «cờ vàng».
# Trước khi in đạt, tự chạy ba bản tiêm trong thư mục tạm (mỗi bản phá đúng một điều) và đòi mỗi bản đỏ đúng thông điệp.
# Không có đối số: đo cây đang đứng. `--goc <thư mục>`: đo một bản sao (bên trong dùng cho bản tiêm).
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
KHO="$(cd "$HERE/../../.." && pwd)"
GOC="$KHO"
[ "${1:-}" = "--goc" ] && GOC="$2"
ADR=docs/adr/0028-bang-chung-cu-chi-keo-ho-so-khi-cham-tep-vat.md
EE=plugins/acceptance-gate/skills/acceptance/references/eval-executors.md
GOC_VONG=c3ecef50

kiem() { # in dòng lỗi đầu tiên, thoát 1; đủ ba điều thì thoát 0
  local g="$1" tieu cu dau hg goc_dong
  grep -qx '## Sửa 2026-11-28 — .*' "$g/$ADR" 2>/dev/null || { echo "AC-8: ADR 0028 thiếu mục «Sửa 2026-11-28»"; return 1; }
  cu="$(git -C "$KHO" show "$GOC_VONG:$ADR" 2>/dev/null)" || { echo "AC-8: không đọc được ADR 0028 ở $GOC_VONG"; return 1; }
  dau="$(awk '/^## Sửa 2026-11-28/{exit} {print}' "$g/$ADR")"
  [ "$(printf '%s' "$dau" | sed -e :a -e '/^\n*$/{$d;N;ba' -e '}')" = "$(printf '%s' "$cu" | sed -e :a -e '/^\n*$/{$d;N;ba' -e '}')" ] || { echo "AC-8: ADR 0028 đoạn cũ bị sửa"; return 1; }
  hg="$(ls "$g"/docs/plans/*-hat-giong-*resume*.md 2>/dev/null)"
  [ "$(printf '%s\n' "$hg" | grep -c .)" -eq 1 ] || { echo "AC-8: không có đúng một hạt giống C5 (*-hat-giong-*resume*.md)"; return 1; }
  goc_dong="$(grep -m1 '^Gốc:' "$hg")" || { echo "AC-8: hạt giống C5 thiếu dòng Gốc:"; return 1; }
  for p in $(printf '%s\n' "$goc_dong" | grep -o '`[^`]*`' | tr -d '`' | grep '/'); do
    case "$p" in migration/*) continue ;; esac   # đề bài sống ở nhánh chuyen-nha, không ở cây này
    [ -e "$g/$p" ] || { echo "AC-8: dòng Gốc: của hạt giống C5 trỏ đường không có: $p"; return 1; }
  done
  grep -q 'merge-base' "$g/$EE" && grep 'merge-base' -A3 "$g/$EE" | grep -q 'cờ' || { echo "AC-8: eval-executors.md thiếu câu cờ vàng merge-base"; return 1; }
  return 0
}

if [ "$GOC" != "$KHO" ]; then kiem "$GOC"; exit $?; fi
kiem "$KHO" || exit 1
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
banSao() { local d="$TMP/$1"; mkdir -p "$d/docs/adr" "$d/docs/plans" "$(dirname "$d/$EE")"; cp "$KHO/$ADR" "$d/$ADR"; cp "$KHO/$EE" "$d/$EE"; cp "$KHO"/docs/plans/*-hat-giong-*resume*.md "$d/docs/plans/"; mkdir -p "$d/_acceptance/va-loi-dot-nen"; cp "$KHO/_acceptance/va-loi-dot-nen/contract.md" "$d/_acceptance/va-loi-dot-nen/"; echo "$d"; }
doDung() { # <tên> <thông điệp mong>
  local ra; ra="$(bash "$0" --goc "$TMP/$1")" && { echo "AC-8: bản tiêm $1 vẫn xanh"; exit 1; }
  [ "$ra" = "$2" ] || { echo "AC-8: bản tiêm $1 đỏ sai thông điệp: $ra"; exit 1; }
}
d="$(banSao bo-sua)"; sed -i.bak 's/^## Sửa 2026-11-28 — /## Ghi chú — /' "$d/$ADR"
doDung bo-sua "AC-8: ADR 0028 thiếu mục «Sửa 2026-11-28»"
d="$(banSao goc-chet)"; f="$(ls "$d"/docs/plans/*-hat-giong-*resume*.md)"; sed -i.bak 's|^Gốc: `_acceptance/va-loi-dot-nen/contract.md`|Gốc: `_acceptance/khong-co/contract.md`|' "$f"
doDung goc-chet "AC-8: dòng Gốc: của hạt giống C5 trỏ đường không có: _acceptance/khong-co/contract.md"
d="$(banSao bo-co)"; sed -i.bak 's/cờ$/flag/; s/raise a cờ/raise a flag/; s/^  vàng (yellow flag)/  (yellow flag)/' "$d/$EE"
doDung bo-co "AC-8: eval-executors.md thiếu câu cờ vàng merge-base"
echo "AC-8: đạt (3 điều, 3 bản tiêm đỏ đúng thông điệp)"
