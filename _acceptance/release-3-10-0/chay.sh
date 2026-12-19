#!/usr/bin/env bash
# chay.sh (release-3-10-0) — lệnh riêng của hồ sơ mốc, một nhóm mỗi lần (luật lệnh hồ sơ, tep-chung-khong-chan-gop):
#   bash _acceptance/release-3-10-0/chay.sh <cua-so|dd-giu|goi-doi|lop-chep|ghim-lai|vc8> [mốc]
# Mốc mặc định = commit gắn thẻ v3.9.0 (ed50752f — chính commit gộp PR #150). Gốc kho suy từ vị trí tệp này.
# Bản của release-3-9-0, đổi mốc, tập cửa sổ (RỖNG — cửa sổ không có hồ sơ được ký), tập ghim lại, gói chỉ đổi số và số.
# Đỉnh cửa sổ (thẻ của chính mốc khi HEAD đã chứa nó, không thì HEAD) dùng cho `cua-so`, `dd-giu`, `goi-doi`, `lop-chep`
# như bản trước; `ghim-lai` đo ở HEAD (vị từ «bằng chứng còn mới» của kit — câu hỏi vốn của HEAD).
# Nhóm `goi-doi` so HAI gói chỉ đổi số của cửa sổ này (`roadmap`, `knowledge`): tập tệp đổi BẰNG đúng các tệp khai, mọi
# dòng đổi là dòng "version". Nhóm `lop-chep` sau thẻ gọi bản sao có tham số đỉnh của release-3-9-0 (không sửa tệp chung).
# Nhóm `cua-so` giữ phép rút theo QUAN HỆ của release-3-4-0, tập trạng thái đã ký = signed-off · machine-cleared ·
# da-cham-boi-thuc-te. Tập mong đợi RỖNG: hai tập bằng nhau khi kho cũng rút ra rỗng.
set -o pipefail
cd "$(dirname "$0")/../.." || exit 2
NHOM="$1"; MOC="${2:-ed50752fd6acba3afdadc0122649b15c99055660}"
# Hồ sơ được ký trong cửa sổ v3.9.0..HEAD: KHÔNG có (Context của hợp đồng — #153 đổi vật mà không kèm hồ sơ).
CUA_SO=""
# Hồ sơ mà làn ghim lại của mốc đã ghim (Context của hợp đồng, mục 3). Hồ sơ không ghim lại: Notes của hợp đồng.
GHIM="${GHIM_LAI:-anh-ui-check-tren-the-ky anh-ui-cho-lenh-may-xong bo-bai-chung-khai-duoc-lenh-dai bo-test-doc-tu-ci chan-doan-va-giam-tai-khong-oan co-diem-re-nhanh-doc-vai co-qua-timebox-nhom-da-xong dac-ta-ux-doc-so-man doi-ten-ban-uy-quyen duong-nen-mot-lan-cho-mot-commit eval-chay-dung-moi-truong ghim-lai-tren-lop-cu giam-sat-doc-ban-uy-quyen hang-cho-hang-may-kia-tu-vao khoa-cham-cap-may-co-hang-cho khuon-luat-dot-khop-goi lenh-gop-di-tron-duong lenh-gop-khong-chan-vi-do-san luoi-sau-chu-ky-chan-oan muc-trong-hop-dong-chan-pass pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh premerge-nhu-ci-truoc-khi-mo-pr s4-scope-triage so-gioi-han-co-nguong so-khoa-mot-nguon soat-may-phu-luc-mo-dot tep-chung-khong-chan-gop thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky va-dieu-phoi-sau-dot-nen va-loi-dot-nen xanh-phai-duoc-chung release-3-7-0 release-3-8-0 release-3-9-0}"   # chốt ở S3 tại commit nâng số 2ddd45a2: 34 hồ sơ còn mới ở thẻ v3.9.0, cả 34 cũ ở commit nâng số; ba hồ sơ mốc xếp cuối (E7 của chúng đọc độ mới của danh sách)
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
git merge-base --is-ancestor v3.10.0 HEAD 2>/dev/null && DINH=$(git rev-parse v3.10.0^{commit})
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
    # Trước khi thẻ có: so tới HEAD, đọc khối ở cây đang mở. Sau thẻ: so tới thẻ (bản sao có tham số đỉnh của release-3-9-0).
    if [ "$DINH" = HEAD ]; then bash _acceptance/release-3-1-0/lop-chep-doi.sh "$MOC" 3.10.0
    else bash _acceptance/release-3-9-0/lop-chep-doi.sh "$MOC" 3.10.0 "$DINH"; fi ;;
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
  *) echo "usage: chay.sh <cua-so|dd-giu|goi-doi|lop-chep|ghim-lai|vc8> [mốc]" >&2; exit 2 ;;
esac
