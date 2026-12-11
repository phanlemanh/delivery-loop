#!/usr/bin/env bash
# rang/doc-ci-dieu-phoi.sh [sha] — E9 đọc kết quả bộ ca điều phối của kho từ ô CI «tests · dieu-phoi» (luồng gate) trên đúng
# commit đang kiểm, thay vì chạy lại bộ ca ở máy chấm (chủ kho chọn ở vòng 4: ba ca của bộ chỉ đỏ khi máy tải cao). Ô ấy chạy
# đúng lệnh `node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs"`. Đòi: ô đã xong và thành công, nhật ký có
# «# pass <n>» với n > 0, «# fail 0», «# skipped 0», «# todo 0» và không dòng «not ok» nào.
# Thoát 0 = xanh · 1 = ô đỏ hay nhật ký lệch · 4 = không đọc được (chưa có lượt, chờ quá 30 phút, gh lỗi).
# Nhật ký đọc theo TỪNG Ô qua API (actions/jobs/<id>/logs): `gh run view --job --log` từ chối khi lượt còn ô khác đang
# chạy, nên lượt chấm vòng 4 đọc lúc ô gom cuối chưa xong thì thoát 4 dù ô dieu-phoi đã xanh. Lời gọi gh lỗi thì thoát 4
# ngay, kèm dòng lỗi — không ngủ chờ tới hạn.
set -u
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
SHA="${1:-$(git -C "$ROOT" rev-parse HEAD)}"
JOB="tests · dieu-phoi"
HAN=$(( $(date +%s) + 1800 ))
LOI=$(mktemp); trap 'rm -f "$LOI"' EXIT
gh_hong() { echo "doc-ci-dieu-phoi: lời gọi gh lỗi ($1): $(tail -1 "$LOI")"; exit 4; }
cd "$ROOT" || exit 4
while :; do
  DS=$(gh run list --workflow gate --commit "$SHA" --json databaseId,createdAt --limit 20 2>"$LOI") || gh_hong "run list"
  RUN=$(printf '%s' "$DS" | node -e 'const r=JSON.parse(require("fs").readFileSync(0,"utf8")||"[]").sort((a,b)=>b.createdAt.localeCompare(a.createdAt));process.stdout.write(r[0]?String(r[0].databaseId):"")')
  if [ -n "$RUN" ]; then
    JS=$(gh run view "$RUN" --json jobs 2>"$LOI") || gh_hong "run view $RUN"
    J=$(printf '%s' "$JS" | node -e 'const j=(JSON.parse(require("fs").readFileSync(0,"utf8")||"{}").jobs||[]).find(x=>x.name===process.argv[1]);process.stdout.write(j?`${j.databaseId} ${j.status} ${j.conclusion||"-"}`:"")' "$JOB")
    set -- $J
    if [ "${2:-}" = "completed" ]; then JID=$1; KL=$3; break; fi
  fi
  [ "$(date +%s)" -lt "$HAN" ] || { echo "doc-ci-dieu-phoi: chưa có ô «$JOB» xong trên $SHA sau 30 phút (lượt ${RUN:-không có})"; exit 4; }
  sleep 30
done
LOG=$(gh api "repos/{owner}/{repo}/actions/jobs/$JID/logs" 2>"$LOI") || gh_hong "nhật ký ô $JID"
TOM=$(printf '%s\n' "$LOG" | grep -oE '# (pass|fail|skipped|todo) [0-9]+$' | tail -4 | paste -sd'|' -)
NOTOK=$(printf '%s\n' "$LOG" | grep -cE '[[:space:]]not ok [0-9]+ - ')
echo "ci lượt $RUN ô $JID ($JOB) trên $SHA: kết luận $KL · $TOM · not ok: $NOTOK"
[ "$KL" = "success" ] || exit 1
for k in fail skipped todo; do printf '%s\n' "$TOM" | grep -q "# $k 0" || { echo "doc-ci-dieu-phoi: thiếu «# $k 0»"; exit 1; }; done
printf '%s\n' "$TOM" | grep -qE '# pass [1-9][0-9]*' || { echo "doc-ci-dieu-phoi: không có ca nào đạt"; exit 1; }
[ "$NOTOK" -eq 0 ] || { echo "doc-ci-dieu-phoi: nhật ký có $NOTOK dòng «not ok»"; exit 1; }
