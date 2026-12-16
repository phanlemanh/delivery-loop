#!/usr/bin/env bash
# chay.sh (release-3-8-0) — lệnh riêng của hồ sơ mốc, một nhóm mỗi lần (luật lệnh hồ sơ, tep-chung-khong-chan-gop):
#   bash _acceptance/release-3-8-0/chay.sh <cua-so|dd-giu|goi-doi|lop-chep|ghim-lai|vc8> [mốc]
# Mốc mặc định = commit gắn thẻ v3.7.0 (b80a7fe3). Gốc kho suy từ vị trí tệp này.
# Bản của release-3-7-0, đổi mốc, tập cửa sổ, tập ghim lại và số. Logic các nhóm không đổi.
# Nhóm `goi-doi` so hai gói chỉ đổi số của cửa sổ này (`roadmap`, `knowledge` — `dispatch` đổi vật ở #123, #124, #125, #127, #131, #134, #135)
# ngay trong tệp này: tập tệp đổi BẰNG đúng các tệp khai, mọi dòng đổi là dòng "version".
# Dùng lại `release-3-1-0/lop-chep-doi.sh` (lớp chép CI) và vị từ «bằng chứng còn mới» sẵn có của kit
# (`pr-san-sang.mjs --chi-xet`) cho nhóm `ghim-lai`. Thẻ gắn vào commit gộp PR mốc nên mọi nhóm đo ở HEAD.
# Nhóm `cua-so` giữ phép rút theo QUAN HỆ của release-3-4-0 (trạng thái hợp đồng ở HEAD so với ở mốc), tập trạng thái đã
# ký = signed-off · machine-cleared · da-cham-boi-thuc-te.
set -o pipefail
cd "$(dirname "$0")/../.." || exit 2
NHOM="$1"; MOC="${2:-b80a7fe3caf7e447ed41e1fcf7c95d8a27031899}"
# Tám hồ sơ được ký trong cửa sổ v3.7.0..HEAD (Context của hợp đồng).
CUA_SO="bo-bai-chung-khai-duoc-lenh-dai hang-cho-hang-may-kia-tu-vao khoa-cham-cap-may-co-hang-cho khuon-luat-dot-khop-goi lenh-gop-khong-chan-vi-do-san pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh soat-may-phu-luc-mo-dot thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky"
# Hồ sơ mà làn ghim lại của mốc đã ghim (Context của hợp đồng, mục 3). Hồ sơ không ghim lại: Notes của hợp đồng.
GHIM="${GHIM_LAI:-anh-ui-check-tren-the-ky anh-ui-cho-lenh-may-xong bo-bai-chung-khai-duoc-lenh-dai bo-test-doc-tu-ci chan-doan-va-giam-tai-khong-oan co-qua-timebox-nhom-da-xong dac-ta-ux-doc-so-man doi-ten-ban-uy-quyen duong-nen-mot-lan-cho-mot-commit ghim-lai-tren-lop-cu giam-sat-doc-ban-uy-quyen hang-cho-hang-may-kia-tu-vao khoa-cham-cap-may-co-hang-cho khuon-luat-dot-khop-goi lenh-gop-di-tron-duong lenh-gop-khong-chan-vi-do-san pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh premerge-nhu-ci-truoc-khi-mo-pr release-3-7-0 s4-scope-triage so-gioi-han-co-nguong so-khoa-mot-nguon soat-may-phu-luc-mo-dot tep-chung-khong-chan-gop thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky va-dieu-phoi-sau-dot-nen va-loi-dot-nen xanh-phai-duoc-chung}"   # chốt ở S3 (Notes «Chiến dịch ghim lại» của hợp đồng)
# Gói chỉ đổi số ở cửa sổ này (AC-5).
CHI_SO="plugins/knowledge plugins/roadmap"
DA_KY='signed-off|machine-cleared|da-cham-boi-thuc-te'
case "$NHOM" in
  cua-so)
    # Đỉnh cửa sổ: thẻ của chính mốc khi HEAD đã chứa nó, không thì HEAD. Thiếu dòng này thì sau khi thẻ gắn, mọi hồ sơ
    # ký ở cửa sổ SAU cũng bị rút vào và nhóm đỏ mãi — lượt ghim lại của mốc kế không ghim được hồ sơ này (release-3-8-0).
    DINH=HEAD
    git merge-base --is-ancestor v3.8.0 HEAD 2>/dev/null && DINH=$(git rev-parse v3.8.0^{commit})
    rut() {
      for f in $(GIT_GLOB_PATHSPECS=1 git log --format= --name-only "$MOC".."$DINH" -- '_acceptance/*/contract.md' | sort -u); do
        git cat-file -e "$DINH:$f" 2>/dev/null || continue
        s=$(basename "$(dirname "$f")")
        case "$s" in release-*) continue ;; esac
        git show "$DINH:$f" | grep -m1 '^status:' | awk '{print $2}' | grep -qxE "$DA_KY" || continue
        git show "$MOC:$f" 2>/dev/null | grep -m1 '^status:' | awk '{print $2}' | grep -qxE "$DA_KY" && continue
        echo "$s"
      done | sort -u
    }
    git rev-parse -q --verify "$MOC^{commit}" >/dev/null || { echo "ĐỎ: mốc $MOC không phải commit"; exit 2; }
    got=$(rut); mong=$(printf '%s\n' $CUA_SO | sort -u)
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
    c=$(git show "$MOC:$T" 2>/dev/null | grep -m1 '"version"'); m=$(grep -m1 '"version"' "$T")
    echo "moc: $c | HEAD: $m"
    [ -n "$c" ] || { echo "ĐỎ: mốc $MOC không có $T"; exit 1; }
    git diff --quiet "$MOC" HEAD -- plugins/diagram-design || { echo "ĐỎ: plugins/diagram-design có dòng đổi từ $MOC"; exit 1; }
    [ "$c" = "$m" ] || { echo "ĐỎ: số diagram-design đổi"; exit 1; }
    echo "XANH: diagram-design không đổi, giữ số" ;;
  goi-doi)
    for d in $CHI_SO; do [ -f "$d/.claude-plugin/plugin.json" ] || { echo "ĐỎ: không có $d/.claude-plugin/plugin.json — bố cục đổi?"; exit 2; }; done
    mong=$(for d in $CHI_SO; do echo "$d/.claude-plugin/plugin.json"; done | sort | tr '\n' ' ')
    d=$(git diff --name-only "$MOC" HEAD -- $CHI_SO | sort | tr '\n' ' ')
    x=$(git diff -U0 "$MOC" HEAD -- $CHI_SO | grep -E '^[-+][^-+]' | grep -v '"version":')
    echo "gói chỉ đổi số: $d"
    rc=0
    [ "$d" = "$mong" ] || { echo "ĐỎ: tập tệp đổi khác hai tệp khai"; rc=1; }
    [ -z "$x" ] || { echo "ĐỎ: dòng đổi ngoài \"version\":"; printf '%s\n' "$x" | sed 's/^/    /'; rc=1; }
    [ $rc -eq 0 ] && echo "XANH: hai gói chỉ đổi dòng version"
    exit $rc ;;
  # Ca VC8 (mọi hạt giống docs/plans/*-hat-giong-*.md được một hồ sơ trích tên) — hai vòng liền trước đỏ ca này SAU chữ ký.
  vc8) VC_CASES=VC8 node tests/plugins/vao-co-o.test.mjs ;;
  lop-chep)
    # Đỉnh cửa sổ như nhóm cua-so (release-3-9-0): đo tới HEAD thì mọi tệp lớp chép đổi ở cửa sổ SAU thẻ cũng bị tính,
    # nên E6 đỏ mãi sau thẻ không vì vật (Ngoài-1 / Ngoài-6 của hồ sơ này). Trước khi thẻ có, chạy đúng như bản trước.
    if git merge-base --is-ancestor v3.8.0 HEAD 2>/dev/null; then
      bash _acceptance/release-3-9-0/lop-chep-doi.sh "$MOC" 3.8.0 "$(git rev-parse v3.8.0^{commit})"
    else
      bash _acceptance/release-3-1-0/lop-chep-doi.sh "$MOC" 3.8.0
    fi ;;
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
