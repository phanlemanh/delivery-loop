#!/usr/bin/env bash
# chay.sh (release-3-12-0) — lệnh riêng của hồ sơ mốc, một nhóm mỗi lần (luật lệnh hồ sơ, tep-chung-khong-chan-gop):
#   bash _acceptance/release-3-12-0/chay.sh <cua-so|dd-giu|goi-doi|lop-chep|vc8> [mốc]
# Mốc mặc định = commit gắn thẻ v3.11.0 (cf27e6075). Gốc kho suy từ vị trí tệp này. Bản của release-3-11-0, đổi mốc, tập
# cửa sổ và số; bỏ nhóm `ghim-lai` (mốc này không có chiến dịch; danh sách đầu vào vẫn ở chay.sh của release-3-11-0).
# Đỉnh cửa sổ = thẻ của chính mốc khi HEAD đã chứa nó, không thì HEAD.
set -o pipefail
cd "$(dirname "$0")/../.." || exit 2
NHOM="$1"; MOC="${2:-cf27e60752e8b71c1f78662a143bb588f93ad3df}"
# Hồ sơ được ký trong cửa sổ v3.11.0..HEAD (Context của hợp đồng — #160, #173).
CUA_SO="luot-cham-khong-xanh-gia viec-cho-bao-dung"
# Gói chỉ đổi số ở cửa sổ này (AC-5).
CHI_SO="plugins/knowledge plugins/roadmap"
DA_KY='signed-off|machine-cleared|da-cham-boi-thuc-te'
# Đọc TRỌN đầu vào rồi mới lấy dòng đầu: `grep -m1` thoát sớm làm `git show` ăn SIGPIPE (141), và với `pipefail`
# một hợp đồng lớn hơn bộ đệm ống bị đọc thành «chưa ký» — E3 đỏ giả 17/300 lượt (lượt chấm 1, mục t3).
trang_thai() { git show "$1" 2>/dev/null | awk '/^status:/ && !d { print $2; d = 1 }'; }
dong_dau() { git show "$1" 2>/dev/null | awk -v m="$2" 'index($0, m) && !d { print; d = 1 }'; }
# Đỉnh cửa sổ: thẻ của chính mốc khi HEAD đã chứa nó, không thì HEAD. Thiếu dòng này thì sau khi thẻ gắn, mọi thứ đổi ở
# cửa sổ SAU cũng bị tính vào và nhóm đỏ mãi — lượt ghim lại của mốc kế không ghim được hồ sơ này (release-3-8-0).
DINH=HEAD
git merge-base --is-ancestor v3.12.0 HEAD 2>/dev/null && DINH=$(git rev-parse v3.12.0^{commit})
case "$NHOM" in
  cua-so)
    rut() {
      for f in $(GIT_GLOB_PATHSPECS=1 git log --format= --name-only "$MOC".."$DINH" -- '_acceptance/*/contract.md' | sort -u); do
        git cat-file -e "$DINH:$f" 2>/dev/null || continue
        s=$(basename "$(dirname "$f")")
        case "$s" in release-*) continue ;; esac
        [[ "$(trang_thai "$DINH:$f")" =~ ^($DA_KY)$ ]] || continue
        [[ "$(trang_thai "$MOC:$f")" =~ ^($DA_KY)$ ]] && continue
        echo "$s"
      done | sort -u
    }
    git rev-parse -q --verify "$MOC^{commit}" >/dev/null || { echo "ĐỎ: mốc $MOC không phải commit"; exit 2; }
    got=$(rut); mong=$( [ -n "$CUA_SO" ] && printf '%s\n' $CUA_SO | sort -u )
    thua=$(comm -23 <(printf '%s\n' "$got") <(printf '%s\n' "$mong") | grep .)
    thieu=$(comm -13 <(printf '%s\n' "$got") <(printf '%s\n' "$mong") | grep .)
    echo "rút từ kho: $(echo $got)"
    echo "mốc kể    : $(echo $mong)"
    rc=0
    [ -n "$thua" ] && { echo "ĐỎ: hồ sơ ĐƯỢC KÝ trong cửa sổ mà mốc KHÔNG kể: $(echo $thua)"; rc=1; }
    [ -n "$thieu" ] && { echo "ĐỎ: mốc kể hồ sơ KHÔNG được ký trong cửa sổ: $(echo $thieu)"; rc=1; }
    [ $rc -eq 0 ] && echo "XANH: hai tập bằng nhau"
    exit $rc ;;
  dd-giu)
    T=plugins/diagram-design/.claude-plugin/plugin.json
    c=$(dong_dau "$MOC:$T" '"version"'); m=$(dong_dau "$DINH:$T" '"version"')
    echo "moc: $c | HEAD: $m"
    [ -n "$c" ] || { echo "ĐỎ: mốc $MOC không có $T"; exit 1; }
    git diff --quiet "$MOC" "$DINH" -- plugins/diagram-design || { echo "ĐỎ: plugins/diagram-design có dòng đổi từ $MOC"; exit 1; }
    [ "$c" = "$m" ] || { echo "ĐỎ: số diagram-design đổi"; exit 1; }
    echo "XANH: diagram-design không đổi, giữ số" ;;
  goi-doi)
    for d in $CHI_SO; do git cat-file -e "$DINH:$d/.claude-plugin/plugin.json" 2>/dev/null || { echo "ĐỎ: không có $d/.claude-plugin/plugin.json — bố cục đổi?"; exit 2; }; done
    mong=$(for d in $CHI_SO; do echo "$d/.claude-plugin/plugin.json"; done | sort | tr '\n' ' ')
    d=$(git diff --name-only "$MOC" "$DINH" -- $CHI_SO | sort | tr '\n' ' ')
    x=$(git diff -U0 "$MOC" "$DINH" -- $CHI_SO | grep -E '^[-+][^-+]' | grep -v '"version":')
    echo "gói chỉ đổi số: $d"
    rc=0
    [ "$d" = "$mong" ] || { echo "ĐỎ: tập tệp đổi khác hai tệp khai"; rc=1; }
    [ -z "$x" ] || { echo "ĐỎ: dòng đổi ngoài \"version\":"; printf '%s\n' "$x" | sed 's/^/    /'; rc=1; }
    [ $rc -eq 0 ] && echo "XANH: hai gói chỉ đổi dòng version"
    exit $rc ;;
  # Ca VC8 (mọi hạt giống docs/plans/*-hat-giong-*.md được một hồ sơ trích tên) — đã đỏ SAU chữ ký ở hai vòng (release-3-5-0, bo-test-doc-tu-ci).
  vc8) VC_CASES=VC8 node tests/plugins/vao-co-o.test.mjs ;;
  lop-chep)
    # Bản sao có tham số đỉnh của release-3-9-0 (không sửa tệp chung); đỉnh = HEAD trước thẻ, thẻ v3.12.0 sau thẻ.
    bash _acceptance/release-3-9-0/lop-chep-doi.sh "$MOC" 3.12.0 "$DINH" ;;
  *) echo "usage: chay.sh <cua-so|dd-giu|goi-doi|lop-chep|vc8> [mốc]" >&2; exit 2 ;;
esac
