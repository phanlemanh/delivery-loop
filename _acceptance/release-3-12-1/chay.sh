#!/usr/bin/env bash
# chay.sh (release-3-12-1) — lệnh riêng của hồ sơ, một nhóm mỗi lần:
#   bash _acceptance/release-3-12-1/chay.sh <TD-1|TD-2|TD-3|TD-4|pham-vi|lop-chep> [mốc]
# Mốc mặc định = commit gắn thẻ v3.12.0 (5d38d52f5). Gốc kho suy từ vị trí tệp này.
# Đỉnh = thẻ của chính mốc khi HEAD đã chứa nó, không thì HEAD.
set -o pipefail
cd "$(dirname "$0")/../.." || exit 2
NHOM="$1"; MOC="${2:-5d38d52f5}"
git rev-parse -q --verify "$MOC^{commit}" >/dev/null || { echo "ĐỎ: mốc $MOC không phải commit"; exit 2; }
DINH=HEAD
git merge-base --is-ancestor v3.12.1 HEAD 2>/dev/null && DINH=$(git rev-parse 'v3.12.1^{commit}')
case "$NHOM" in
  TD-[1-4])
    # Đòi đúng một ca mang tên ấy, «ok», không bỏ qua: mẫu lọc không khớp ca nào thì node vẫn thoát 0.
    ra=$(node --test-reporter=tap --test-name-pattern="^$NHOM " tests/workflows/tran-doc-danh-sach.test.mjs 2>&1); ma=$?
    printf '%s\n' "$ra" | grep -E "^(not )?ok |^# (pass|fail) |quét"
    [ $ma -eq 0 ] || { printf '%s\n' "$ra" | head -60; echo "ĐỎ: ca $NHOM thoát $ma"; exit 1; }
    n=$(printf '%s\n' "$ra" | grep -E "^ok [0-9]+ - $NHOM " | grep -vcE '# (SKIP|TODO)')
    [ "$n" = 1 ] || { echo "ĐỎ: không thấy đúng một dòng ok của ca $NHOM (thấy $n)"; exit 1; }
    echo "XANH: ca $NHOM đạt" ;;
  pham-vi)
    # Ngoài năm tệp khai, mọi tệp đổi dưới plugins/ phải trùng byte với mốc sau khi bỏ đúng chuỗi trần bộ đệm; năm tệp
    # khai chỉ đổi dòng version và description; không hồ sơ nào khác được ký trong cửa sổ.
    MOC="$MOC" DINH="$DINH" node - <<'JS'
const { execFileSync } = require('node:child_process');
const g = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const { MOC, DINH } = process.env;
const TRAN = ', maxBuffer: 1 << 28';
const KHAI = ['acceptance-gate', 'dispatch', 'feature-loop', 'knowledge', 'roadmap'].map((x) => `plugins/${x}/.claude-plugin/plugin.json`);
const loi = [];
const doi = g('diff', '--name-status', '--no-renames', MOC, DINH, '--', 'plugins').split('\n').filter(Boolean).map((d) => d.split('\t'));
let cho = 0; let tep = 0;
for (const [kieu, f] of doi) {
  if (kieu !== 'M') { loi.push(`${f}: ${kieu} — tệp thêm hay xoá dưới plugins/`); continue; }
  const [cu, moi] = [g('show', `${MOC}:${f}`), g('show', `${DINH}:${f}`)];
  if (KHAI.includes(f)) {
    const bo = (s) => s.split('\n').filter((d) => !/^\s*"(version|description)":/.test(d)).join('\n');
    if (bo(cu) !== bo(moi)) loi.push(`${f}: đổi ngoài dòng version và description`);
    continue;
  }
  if (cu.split(TRAN).join('') !== moi.split(TRAN).join('')) { loi.push(`${f}: có dòng đổi ngoài trần bộ đệm`); continue; }
  tep += 1; cho += moi.split(TRAN).length - cu.split(TRAN).length;
}
const thieuKhai = KHAI.filter((f) => !doi.some((d) => d[1] === f));
if (thieuKhai.length) loi.push(`tệp khai chưa đổi số: ${thieuKhai.join(' ')}`);
if (tep !== 25 || cho !== 29) loi.push(`trần bộ đệm thêm ở ${cho} chỗ trong ${tep} tệp, hồ sơ kể 29 chỗ trong 25 tệp`);
const KY = /^status:\s*(signed-off|machine-cleared|da-cham-boi-thuc-te)\b/m;
for (const f of g('diff', '--name-only', '--no-renames', MOC, DINH, '--', '_acceptance').split('\n').filter((x) => /^_acceptance\/[^/]+\/contract\.md$/.test(x) && !x.startsWith('_acceptance/release-'))) {
  let cu = ''; let moi = '';
  try { moi = g('show', `${DINH}:${f}`); } catch { continue; }
  try { cu = execFileSync('git', ['show', `${MOC}:${f}`], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { /* hồ sơ mới */ }
  if (KY.test(moi) && !KY.test(cu)) loi.push(`${f}: hồ sơ được ký trong cửa sổ mà mốc không kể`);
}
console.log(`từ ${MOC}: ${cho} chỗ trong ${tep} tệp thêm trần bộ đệm · ${KHAI.length - thieuKhai.length} tệp khai đổi số`);
for (const l of loi) console.log(`ĐỎ: ${l}`);
if (loi.length) process.exit(1);
console.log('XANH: gói chỉ đổi trần bộ đệm và số phiên bản; không hồ sơ nào khác được ký trong cửa sổ');
JS
    ;;
  lop-chep)
    bash _acceptance/release-3-9-0/lop-chep-doi.sh "$MOC" 3.12.1 "$DINH" ;;
  *) echo "usage: chay.sh <TD-1|TD-2|TD-3|TD-4|pham-vi|lop-chep> [mốc]" >&2; exit 2 ;;
esac
