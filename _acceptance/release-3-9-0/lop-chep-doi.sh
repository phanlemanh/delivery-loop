#!/usr/bin/env bash
# lop-chep-doi.sh (release-3-9-0) — bản sao của `_acceptance/release-3-1-0/lop-chep-doi.sh` thêm tham số thứ ba (đỉnh).
# Sống ở hồ sơ mốc này, không sửa tệp chung của release-3-1-0: sửa tệp ấy làm hồ sơ đã ký release-3-1-0 hoá cũ ở lưới
# trước-gộp (sổ fix của S3). Phần dưới là chú thích của bản gốc.
# lop-chep-doi.sh (release-3-1-0) — bản của release-2-38-0 theo bố cục plugins/<tên>/ (3.0.0): khối INIT-CI-COPY-LIST
# đọc ở plugins/acceptance-gate/commands/acceptance-init.md và đường ${CLAUDE_PLUGIN_ROOT}/… so dưới plugins/acceptance-gate/.
# Bản 2.38 đọc commands/acceptance-init.md ở gốc kho — tệp không còn từ 3.0.0.
# Bản 2.29 thoát 2 khi gạch «- **Lớp chép CI:…» không kể tệp nào, nên không đo được mốc mà lớp chép đứng yên
# (2.38.0: 0/36 tệp đổi từ v2.37.0). Bản này nhận tập mong đợi RỖNG chỉ khi gạch nói đúng chữ «không chép gì»,
# và vẫn đỏ khi gạch nói thế mà có tệp đổi, hay gạch kể tệp mà nói thế.
#   bash lop-chep-doi.sh <mốc-trước> <số-mục-CHANGELOG> [đỉnh]
# Tham số thứ ba (thêm ở release-3-9-0) tuỳ chọn: đỉnh cửa sổ — thường là thẻ của chính mốc. Có nó thì tập đổi so <mốc-trước>
# tới <đỉnh> và khối INIT-CI-COPY-LIST đọc ở <đỉnh>, nên mốc đã gắn thẻ thôi đỏ vì tệp đổi ở cửa sổ SAU. Vắng nó thì
# chạy đúng như bản trước: so tới HEAD, đọc khối ở cây đang mở.
#   exit 0 khớp · 1 lệch (in thừa/thiếu) · 2 không rút được danh sách chép (< 20 tệp) hay gạch ghi chú vắng
set -o pipefail
MOC="$1"; SO="$2"; DINH="${3:-HEAD}"
[ -n "$MOC" ] && [ -n "$SO" ] || { echo "usage: lop-chep-doi.sh <mốc-trước> <số-mục-CHANGELOG> [đỉnh]" >&2; exit 2; }
INIT=plugins/acceptance-gate/commands/acceptance-init.md
if [ -n "$3" ]; then
  git rev-parse -q --verify "$DINH^{commit}" >/dev/null || { echo "ĐỎ: đỉnh $DINH không phải commit"; exit 2; }
  khoi() { git show "$DINH:$INIT"; }
else
  khoi() { cat "$INIT"; }
fi
ds=$(khoi | awk '/<<<INIT-CI-COPY-LIST/,/INIT-CI-COPY-LIST>>>/' \
  | grep -oE '\$\{CLAUDE_PLUGIN_ROOT\}/[^ `"]+' | sed 's#^\${CLAUDE_PLUGIN_ROOT}/##' | sort -u)
n=$(printf '%s\n' "$ds" | grep -c .)
[ "$n" -ge 20 ] || { echo "ĐỎ: chỉ rút được $n tệp từ INIT-CI-COPY-LIST — khối đổi khuôn?"; exit 2; }
gach=$(awk -v so="$SO" '
  $0 ~ "^## " so "( |$)" { f=1; next }  f && /^## / { exit }
  f && /^- \*\*Lớp chép CI:/ { g=1; print; next }
  g && /^  / { print; next }  g { exit }' CHANGELOG.md)
[ -n "$gach" ] || { echo "ĐỎ: mục «## $SO» của CHANGELOG không có gạch «- **Lớp chép CI:…»"; exit 2; }
mong=$(printf '%s\n' "$gach" | grep -oE '`[^`]+`' | tr -d '`' | sort -u | comm -12 - <(printf '%s\n' "$ds") | grep .)
khong=0; printf '%s\n' "$gach" | grep -q 'không chép gì' && khong=1
doi=$(for f in $ds; do git diff --quiet "$MOC" "$DINH" -- "plugins/acceptance-gate/$f" || echo "$f"; done | sort -u | grep .)
echo "lớp chép: $n tệp · đổi từ $MOC$( [ -n "$3" ] && echo " tới $DINH"): $(echo $doi)"
echo "ghi chú $SO kể: $(echo $mong)$( [ $khong -eq 1 ] && echo '(không chép gì)')"
rc=0
if [ -z "$mong" ] && [ $khong -eq 0 ]; then
  echo "ĐỎ: gạch «Lớp chép CI» của mục $SO không kể tệp nào và không nói «không chép gì»"; exit 2
fi
[ -n "$mong" ] && [ $khong -eq 1 ] && { echo "ĐỎ: gạch nói «không chép gì» mà vẫn kể tệp: $(echo $mong)"; rc=1; }
thua=$(comm -23 <(printf '%s\n' "$doi") <(printf '%s\n' "$mong") | grep .)
thieu=$(comm -13 <(printf '%s\n' "$doi") <(printf '%s\n' "$mong") | grep .)
[ -n "$thua" ] && { echo "ĐỎ: tệp đổi mà ghi chú KHÔNG kể: $(echo $thua)"; rc=1; }
[ -n "$thieu" ] && { echo "ĐỎ: ghi chú kể tệp KHÔNG đổi: $(echo $thieu)"; rc=1; }
[ $rc -eq 0 ] && echo "XANH: đúng $(printf '%s\n' "$doi" | grep -c .) tệp đổi như ghi chú $SO kể"
exit $rc
