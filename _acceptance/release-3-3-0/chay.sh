#!/usr/bin/env bash
# chay.sh (release-3-3-0) — lệnh riêng của hồ sơ mốc, một nhóm mỗi lần (luật lệnh hồ sơ, tep-chung-khong-chan-gop):
#   bash _acceptance/release-3-3-0/chay.sh <cua-so|dd-giu|goi-doi|lop-chep|ghim-lai> [mốc]
# Mốc mặc định = commit gắn thẻ v3.2.0 (c3ecef50). Gốc kho suy từ vị trí tệp này.
# Bản của release-3-2-0, đổi mốc, tập cửa sổ, tập ghim lại và số mục CHANGELOG; bỏ nhóm `khoa-bat` (khoá đã bật ở 3.2.0,
# không thuộc vật của mốc này). Dùng lại công cụ của release-2-39-0 (cua-so.sh) và release-3-1-0 (goi-chi-doi-so.sh,
# lop-chep-doi.sh) — không dựng đường thứ hai. Nhóm `ghim-lai` gọi vị từ «bằng chứng còn mới» sẵn có của kit
# (pr-san-sang.mjs --chi-xet) cho từng hồ sơ của chiến dịch; không tự so tệp. Thẻ gắn vào commit gộp PR mốc nên mọi nhóm
# đo ở HEAD.
set -o pipefail
cd "$(dirname "$0")/../.." || exit 2
NHOM="$1"; MOC="${2:-c3ecef50ae97333db4f2375304869371d5987b5c}"
# Hai hồ sơ được ký trong cửa sổ v3.2.0..HEAD (Context của hợp đồng).
CUA_SO="va-loi-dot-nen xanh-phai-duoc-chung"
# Hồ sơ mà làn ghim lại của mốc đã ghim (Context của hợp đồng, mục 3). Hồ sơ không ghim lại: Notes của hợp đồng.
GHIM="${GHIM_LAI:-dac-ta-ux-doc-so-man doi-ten-ban-uy-quyen giam-sat-doc-ban-uy-quyen s4-scope-triage tep-chung-khong-chan-gop va-loi-dot-nen xanh-phai-duoc-chung}"
case "$NHOM" in
  cua-so)  GIT_GLOB_PATHSPECS=1 bash _acceptance/release-2-39-0/cua-so.sh "$MOC" $CUA_SO ;;
  dd-giu)
    T=plugins/diagram-design/.claude-plugin/plugin.json
    c=$(git show "$MOC:$T" 2>/dev/null | grep -m1 '"version"'); m=$(grep -m1 '"version"' "$T")
    echo "moc: $c | HEAD: $m"
    [ -n "$c" ] || { echo "ĐỎ: mốc $MOC không có $T"; exit 1; }
    git diff --quiet "$MOC" HEAD -- plugins/diagram-design || { echo "ĐỎ: plugins/diagram-design có dòng đổi từ $MOC"; exit 1; }
    [ "$c" = "$m" ] || { echo "ĐỎ: số diagram-design đổi"; exit 1; }
    echo "XANH: diagram-design không đổi, giữ số" ;;
  goi-doi) bash _acceptance/release-3-1-0/goi-chi-doi-so.sh "$MOC" ;;
  lop-chep) bash _acceptance/release-3-1-0/lop-chep-doi.sh "$MOC" 3.3.0 ;;
  ghim-lai)
    rc=0; n=0
    for s in $GHIM; do
      n=$((n+1))
      out=$(node plugins/feature-loop/scripts/pr-san-sang.mjs --root . --slug "$s" --chi-xet --ag-root plugins/acceptance-gate 2>&1); m=$?
      if [ $m -eq 0 ]; then echo "còn mới: $s"
      else rc=1; echo "ĐỎ: bằng chứng của $s không còn mới ở HEAD (mã $m): $(printf '%s' "$out" | tail -1 | cut -c1-200)"; fi
    done
    [ $n -gt 0 ] || { echo "ĐỎ: danh sách chiến dịch rỗng"; exit 2; }
    [ $rc -eq 0 ] && echo "XANH: $n/$n hồ sơ của chiến dịch ghim lại còn mới ở HEAD"
    exit $rc ;;
  *) echo "usage: chay.sh <cua-so|dd-giu|goi-doi|lop-chep|ghim-lai> [mốc]" >&2; exit 2 ;;
esac
