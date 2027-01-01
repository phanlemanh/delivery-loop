#!/usr/bin/env bash
# chay.sh (release-3-13-0) — lệnh riêng của hồ sơ, một nhóm mỗi lần:
#   bash _acceptance/release-3-13-0/chay.sh <TD-1|TD-2|TD-3|TD-4|pham-vi|lop-chep> [mốc]
# Mốc mặc định = commit gắn thẻ v3.12.0 (5d38d52f5). Gốc kho suy từ vị trí tệp này.
# Đỉnh = thẻ của chính mốc khi HEAD đã chứa nó, không thì HEAD.
set -o pipefail
cd "$(dirname "$0")/../.." || exit 2
NHOM="$1"; MOC="${2:-5d38d52f5}"
git rev-parse -q --verify "$MOC^{commit}" >/dev/null || { echo "ĐỎ: mốc $MOC không phải commit"; exit 2; }
DINH=HEAD
git merge-base --is-ancestor v3.13.0 HEAD 2>/dev/null && DINH=$(git rev-parse 'v3.13.0^{commit}')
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
    # Ba vế của AC-7. NEN = nhánh chính đã gộp vào nhánh (gộp #177): bản vá đo từ đó. Cửa sổ hồ sơ và gói đổi đo từ MOC.
    MOC="$MOC" DINH="$DINH" NEN=c6a8c709d node - <<'JS'
const { execFileSync } = require('node:child_process');
const g = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] });
const { MOC, DINH, NEN } = process.env;
const TRAN = ', maxBuffer: 1 << 28';
const KE = ['gio-gop-ca-dot'];
const KHAI = ['acceptance-gate', 'dispatch', 'feature-loop', 'knowledge', 'roadmap'].map((x) => `plugins/${x}/.claude-plugin/plugin.json`);
const loi = [];
// (i) bản vá chỉ thêm trần bộ đệm và đổi số
const doi = g('diff', '--name-status', '--no-renames', NEN, DINH, '--', 'plugins').split('\n').filter(Boolean).map((d) => d.split('\t'));
let cho = 0; let tep = 0;
for (const [kieu, f] of doi) {
  if (kieu !== 'M') { loi.push(`${f}: ${kieu} — tệp thêm hay xoá dưới plugins/`); continue; }
  const [cu, moi] = [g('show', `${NEN}:${f}`), g('show', `${DINH}:${f}`)];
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
if (tep !== 26 || cho !== 30) loi.push(`trần bộ đệm thêm ở ${cho} chỗ trong ${tep} tệp, hồ sơ kể 30 chỗ trong 26 tệp`);
// (ii) ngoài bản vá, cửa sổ chỉ đổi gói dispatch
for (const f of g('diff', '--name-only', '--no-renames', MOC, NEN, '--', 'plugins').split('\n').filter(Boolean)) {
  if (!f.startsWith('plugins/dispatch/')) loi.push(`${f}: đổi trong cửa sổ, ngoài plugins/dispatch/`);
}
// (iii) tập hồ sơ được ký
const KY = /^status:\s*(signed-off|machine-cleared|da-cham-boi-thuc-te)\b/m;
const doc = (ref, f) => { try { return g('show', `${ref}:${f}`); } catch { return ''; } };
const ky = g('diff', '--name-only', '--no-renames', MOC, DINH, '--', '_acceptance').split('\n')
  .filter((x) => /^_acceptance\/[^/]+\/contract\.md$/.test(x) && !x.startsWith('_acceptance/release-'))
  .filter((f) => KY.test(doc(DINH, f)) && !KY.test(doc(MOC, f))).map((f) => f.split('/')[1]).sort();
for (const s of ky.filter((x) => !KE.includes(x))) loi.push(`${s}: hồ sơ được ký trong cửa sổ mà mốc không kể`);
for (const s of KE.filter((x) => !ky.includes(x))) loi.push(`${s}: mốc kể mà không được ký trong cửa sổ`);
console.log(`từ ${NEN}: ${cho} chỗ trong ${tep} tệp thêm trần bộ đệm · ${KHAI.length - thieuKhai.length} tệp khai đổi số`);
console.log(`hồ sơ được ký từ ${MOC === '5d38d52f5' ? 'v3.12.0' : MOC}: ${ky.join(' ') || '(không)'}`);
for (const l of loi) console.log(`ĐỎ: ${l}`);
if (loi.length) process.exit(1);
console.log('XANH: bản vá chỉ thêm trần bộ đệm và đổi số; cửa sổ chỉ đổi gói dispatch; đúng tập hồ sơ đã kể');
JS
    ;;
  lop-chep)
    bash _acceptance/release-3-9-0/lop-chep-doi.sh "$MOC" 3.13.0 "$DINH" ;;
  *) echo "usage: chay.sh <TD-1|TD-2|TD-3|TD-4|pham-vi|lop-chep> [mốc]" >&2; exit 2 ;;
esac
