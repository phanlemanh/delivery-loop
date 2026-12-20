// luot-cham-khong-xanh-gia.test.mjs — hồ sơ luot-cham-khong-xanh-gia. Tên ca = «XG-<n> <tên>» theo AC-n; năm ca
// «XG-RF-<n>» là Review Focus của kế hoạch thi công (không có eval riêng, chạy trong bộ test chung).
// Lượt chấm chạy acceptance-verify.js THẬT qua harness với tác tử đóng hộp; s4-args.mjs và carry-plan.mjs chạy bản
// thật bằng tiến trình con; kịch bản đường nền do kit sinh chạy THẬT bằng bash trên kho git mã sinh trong thư mục tạm.
// «Bản trước vòng» = TRỌN thư mục plugins/ ở sha đường nền của hồ sơ (git archive), không chép danh sách tệp tay.
// Mỗi ma trận viết trước: số hàng in ra bằng số hàng khai. Chạy:
//   node --test --test-reporter=tap tests/workflows/luot-cham-khong-xanh-gia.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, appendFileSync, existsSync, lstatSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runWorkflow, lenhGhiBaseline, kichBanTuLenhGhi, kemGhiDung } from './harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..');
const HO_SO = 'luot-cham-khong-xanh-gia';
const TMP = mkdtempSync(path.join(tmpdir(), 'xg-'));
const SLUG = 'demo';

// ── Bản trước vòng: plugins/ trọn thư mục ở sha đường nền ───────────────────────────────────────────────────────
const GOC = (readFileSync(path.join(KIT, '_acceptance', HO_SO, 'duong-nen.md'), 'utf8').match(/^sha:\s*([0-9a-f]{40})\s*$/m) || [])[1];
if (!GOC) throw new Error('không đọc được sha gốc vòng từ duong-nen.md');
mkdirSync(path.join(TMP, 'goc'), { recursive: true });
execFileSync('bash', ['-c', `git -C "${KIT}" archive ${GOC} plugins | tar -x -C "${path.join(TMP, 'goc')}"`]);
const GOI = { moi: path.join(KIT, 'plugins'), goc: path.join(TMP, 'goc', 'plugins') };
const WF = goi => path.join(GOI[goi], 'feature-loop', 'workflows', 'acceptance-verify.js');
const S4 = goi => path.join(GOI[goi], 'feature-loop', 'scripts', 's4-args.mjs');
const AG = goi => path.join(GOI[goi], 'acceptance-gate');

// ── Kho git mã sinh ────────────────────────────────────────────────────────────────────────────────────────────
const git = (d, ...a) => execFileSync('git', ['-C', d, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const W = (d, rel, s) => { const f = path.join(d, rel); mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, s); };
const WS = d => path.join(d, '_acceptance', SLUG);
const commitAll = (d, msg) => { git(d, 'add', '-A'); git(d, 'commit', '-qm', msg, '--allow-empty'); return git(d, 'rev-parse', 'HEAD'); };
// lenh: { k1: '<cmd>', … } — mỗi khoá một eval E<n> (n theo thứ tự), paths src/<chữ>.js; suite = khoá đầu.
function kho({ lenh = { k1: 'echo 1', k2: 'echo 2', k3: 'echo 3' }, truocCommit, evalThem = '', cfgThem = '' } = {}) {
  const d = mkdtempSync(path.join(TMP, 'k-'));
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  const khoa = Object.keys(lenh);
  W(d, '_acceptance/config.yaml', ['schema_version: 1', 'executors:', '  test:', ...khoa.map(k => `    ${k}: ${JSON.stringify(lenh[k])}`), cfgThem.replace(/\n$/, ''),
    'feature_loop:', '  suite_keys:', `    - executors.test.${khoa[0]}`, 'risk_tiers:', '  t1_skip_globs:', '    - "docs/**"', ''].filter(l => l !== '').join('\n') + '\n');
  W(d, `_acceptance/${SLUG}/contract.md`, ['---', 'schema_version: 1', `slug: ${SLUG}`, 'risk_tier: T2', 'status: implemented', '---', '', `# Acceptance Contract: ${SLUG}`, '',
    '## Acceptance Criteria', '', ...khoa.map((_, i) => `- AC-${i + 1}: Given hồ sơ, When chạy, Then in ra x.`), ''].join('\n'));
  W(d, `_acceptance/${SLUG}/evals.yaml`, ['schema_version: 1', `feature_slug: ${SLUG}`, 'evals:',
    ...khoa.flatMap((k, i) => [`  - id: E${i + 1}`, `    criterion: AC-${i + 1}`, '    executor: test', `    cmd: config:executors.test.${k}`, `    paths: [src/${'abcdefgh'[i]}.js]`, '    expected: in ra x']),
    evalThem, ''].join('\n'));
  W(d, `_acceptance/${SLUG}/run-log.jsonl`, '');
  khoa.forEach((_, i) => W(d, `src/${'abcdefgh'[i]}.js`, `// ${i}\n`));
  if (truocCommit) truocCommit(d);
  commitAll(d, 'goc');
  git(d, 'checkout', '-qb', 'vong');
  W(d, 'src/a.js', '// a v1\n'); commitAll(d, 'vat');
  return d;
}
function s4Args(goi, d, co = []) {
  const out = path.join(WS(d), 's4-args.json');
  const r = spawnSync(process.execPath, [S4(goi), '--slug', SLUG, '--root', d, '--ag-root', AG(goi), '--diff-base', 'main', '--out', out, ...co], { encoding: 'utf8' });
  return { code: r.status, stderr: r.stderr, args: r.status === 0 ? JSON.parse(readFileSync(out, 'utf8')) : null };
}
// Tác tử đóng hộp. o.may(call) → kết quả lệnh máy (null = xanh mặc định) · o.baseline(call) · o.review/o.refute/o.triage.
async function cham(goi, d, a, o = {}) {
  const calls = [];
  const r = await runWorkflow(WF(goi), a, c => {
    calls.push(c);
    const l = c.label;
    if (l.startsWith('machine:')) return (o.may && o.may(c)) || { exitCode: 0, outputTail: 'x\n__EXIT=0', runId: `rid-r${a.round}-${Math.random().toString(36).slice(2, 8)}`, cannotRun: false };
    if (l.startsWith('ui:') || l.startsWith('ui-check:')) return (o.ui && o.ui(c)) || { exitCode: 0, outputTail: 'ok', runId: `ui-r${a.round}-${Math.random().toString(36).slice(2, 8)}`, cannotRun: false, observed: 'thấy x trên màn hình', frames: [] };
    if (l.startsWith('review:')) return { findings: (o.review && o.review(c)) || [] };
    if (l.startsWith('refute:')) return o.refute ? o.refute(c) : { refuted: true, reason: 'x' };
    if (l.startsWith('triage')) return o.triage ? o.triage(c) : { triaged: [], contractUnreadable: false };
    if (l.startsWith('baseline:')) return o.baseline ? o.baseline(c) : { results: [] };
    if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: a.invokedSha };
    if (l === 'synthesize:report') return { report: o.report || '# r', findings: '# f' };
    return null;
  });
  if (d) appendFileSync(path.join(WS(d), 'run-log.jsonl'), r.result.runLog.join('\n') + '\n');
  return { res: r.result, calls, logs: r.logs };
}
// Bảng kết quả máy kèm trạng thái đường nền — rút từ đề bài tác tử tổng hợp (machineForReportB), không tính lại.
function trangThaiNen(calls) {
  const p = (calls.find(c => c.label === 'synthesize:report') || {}).prompt || '';
  const a = p.indexOf('KHONG bia)): ');
  if (a < 0) return [];
  return JSON.parse(p.slice(a + 'KHONG bia)): '.length, p.indexOf('\n', a)));
}

// ── Đường nền chạy thật ────────────────────────────────────────────────────────────────────────────────────────
// Công cụ giả đầu PATH. Trên hệ không phải macOS, `cp --reflink=always` chỉ làm được trên hệ tệp có reflink — khi máy
// không làm được, cp giả bỏ cờ ấy rồi gọi cp thật để nhánh bản sao của kịch bản vẫn được đo («clone: giả»).
const CP_THAT = execFileSync('sh', ['-c', 'command -v cp'], { encoding: 'utf8' }).trim();
function thuMucGia(ten, tep) {
  const d = path.join(TMP, 'gia-' + ten);
  mkdirSync(d, { recursive: true });
  for (const [n, s] of Object.entries(tep)) { writeFileSync(path.join(d, n), s); chmodSync(path.join(d, n), 0o755); }
  return d;
}
const CLONE = (() => {
  if (process.platform === 'darwin') return { nhan: 'thật', path: null };
  const a = path.join(TMP, 'thu-reflink'), b = path.join(TMP, 'thu-reflink-b');
  mkdirSync(a, { recursive: true }); writeFileSync(path.join(a, 'x'), 'x');
  if (spawnSync('cp', ['-R', '--reflink=always', a, b]).status === 0) return { nhan: 'thật', path: null };
  return { nhan: 'giả', path: thuMucGia('reflink', { cp: `#!/bin/sh\nfor a do shift; [ "$a" = "--reflink=always" ] || set -- "$@" "$a"; done\nexec ${JSON.stringify(CP_THAT)} "$@"\n` }) };
})();
// Dò clone buộc thất bại: stat giả trả mã thiết bị khác nhau theo đường (macOS), cp giả thoát 1 với --reflink=always.
const DO_HONG = thuMucGia('do-hong', {
  stat: '#!/bin/sh\nfor a do l="$a"; done\nprintf \'%s\\n\' "$l" | cksum | cut -d" " -f1\n',
  cp: `#!/bin/sh\nfor a do [ "$a" = "--reflink=always" ] && exit 1; done\nexec ${JSON.stringify(CP_THAT)} "$@"\n`,
});
// Bản sao hỏng giữa chừng: cp giả tạo đích (tên tạm) rồi thoát 1 khi được gọi để sao kiểu clone.
const SAO_DO = thuMucGia('sao-do', {
  cp: `#!/bin/sh\nfor a do l="$a"; done\nfor a do case "$a" in -cR|--reflink=always) mkdir -p "$l"; exit 1;; esac; done\nexec ${JSON.stringify(CP_THAT)} "$@"\n`,
});
// Chạy kịch bản kit sinh bằng bash. Một dòng thăm chèn ngay trước khi kịch bản gỡ worktree: ghi ra tệp mỗi
// node_modules trong worktree là liên kết (L) hay thư mục thật (D + cksum pkg/index.js).
let demNen = 0;
function chayNen(call, pathDau) {
  demNen += 1;
  const tham = path.join(TMP, `tham-${demNen}.txt`);
  const kb = kichBanTuLenhGhi(lenhGhiBaseline(call.prompt));
  const DO = 'if [ -n "$WT" ]; then git -C "$R" worktree remove';
  assert.ok(kb.includes(DO), 'kịch bản đường nền đổi khuôn gỡ worktree — dòng thăm không chèn được');
  const kbTham = kb.replace(DO, `if [ -n "$WT" ]; then { for x in $(cd "$WT" && find . -maxdepth 3 -name node_modules -prune -print 2>/dev/null); do x=\${x#./}; if [ -L "$WT/$x" ]; then echo "L $x"; elif [ -d "$WT/$x" ]; then echo "D $x $(cksum < "$WT/$x/pkg/index.js")"; fi; done; } > '${tham}' 2>&1; git -C "$R" worktree remove`);
  const tep = path.join(TMP, `nen-${demNen}.sh`);
  writeFileSync(tep, kbTham + '\n');
  const env = { ...process.env, PATH: [pathDau, CLONE.path, process.env.PATH].filter(Boolean).join(path.delimiter) };
  const x = spawnSync('bash', [tep], { encoding: 'utf8', env });
  return { bl: kemGhiDung(call, { dauRa: x.stdout, results: [] }), dauRa: x.stdout, tham: existsSync(tham) ? readFileSync(tham, 'utf8').trim().split('\n').filter(Boolean) : [] };
}
async function chamCoNen(goi, d, pathDau = null) {
  const { args } = s4Args('moi', d);
  assert.ok(args, 's4-args không sinh tham số');
  let nen = null;
  const c = await cham(goi, null, args, { baseline: call => { nen = chayNen(call, pathDau); return nen.bl; }, may: o_mayThat(d) });
  assert.ok(nen, 'lượt chấm không gọi làn đường nền');
  return { ...c, nen };
}
// Lệnh máy ở HEAD chạy THẬT trong kho (lệnh đối chứng là sh <tệp>), để mã thoát HEAD không phải số bịa.
const o_mayThat = d => c => {
  const m = c.prompt.match(/sh (kiem|xanh|do)\.sh/);
  if (!m) return null;
  const x = spawnSync('sh', [`${m[1]}.sh`], { cwd: d, encoding: 'utf8' });
  return { exitCode: x.status, outputTail: `${x.stdout}${x.stderr}\n__EXIT=${x.status}`, runId: `rid-${Math.random().toString(36).slice(2, 10)}`, cannotRun: false };
};
const KIEM = '#!/bin/sh\n# công cụ không theo liên kết (như Turbopack): đỏ khi node_modules là liên kết\n[ ! -L node_modules ] && [ -f node_modules/pkg/index.js ]\n';
const NOI_PKG = 'module.exports = 1\n';
const khoNen = (them = () => {}) => kho({
  lenh: { k1: 'sh kiem.sh', k2: 'sh xanh.sh', k3: 'sh do.sh' },
  truocCommit: x => {
    W(x, '.gitignore', 'node_modules\n.acceptance-runs\n');
    W(x, 'node_modules/pkg/index.js', NOI_PKG);
    W(x, 'kiem.sh', KIEM); W(x, 'xanh.sh', '#!/bin/sh\nexit 0\n'); W(x, 'do.sh', '#!/bin/sh\nexit 1\n');
    them(x);
  },
});
const evalsKhongPhanBiet = res => (res.nonDiscriminating || []).flatMap(n => n.evals || []);
const dongNoi = dauRa => String(dauRa).split('\n').filter(l => /^__BL_NOI /.test(l));
const CK_PKG = execFileSync('cksum', { input: NOI_PKG, encoding: 'utf8' }).trim();

test('XG-1 đường nền sao node_modules khi dò clone qua', async () => {
  const d = khoNen();
  const moi = await chamCoNen('moi', d);
  assert.deepEqual(moi.nen.tham, [`D node_modules ${CK_PKG}`], `worktree đường nền: node_modules phải là thư mục thật có pkg/index.js trùng nội dung — thấy ${JSON.stringify(moi.nen.tham)}`);
  assert.deepEqual(dongNoi(moi.nen.dauRa), ['__BL_NOI ban-sao node_modules']);
  assert.ok(evalsKhongPhanBiet(moi.res).includes('E1'), `bản sau vòng: E1 phải ở nonDiscriminating — ${JSON.stringify(moi.res.nonDiscriminating)}`);
  const goc = await chamCoNen('goc', d);
  assert.deepEqual(goc.nen.tham, ['L node_modules'], 'bản trước vòng: node_modules của worktree là liên kết (chiều đỏ)');
  assert.ok(!evalsKhongPhanBiet(goc.res).includes('E1'), 'bản trước vòng: E1 vắng khỏi nonDiscriminating');
  console.log(`clone: ${CLONE.nhan}`);
  console.log('2/2 bản');
});

test('XG-2 dò clone thất bại thì nối liên kết và lệnh đỏ đọc «không so được»', async () => {
  const d = khoNen();
  let hang = 0;
  const hong = await chamCoNen('moi', d, DO_HONG);
  // (a) dò không qua + lệnh đỏ khi là liên kết
  assert.deepEqual(dongNoi(hong.nen.dauRa), ['__BL_NOI lien-ket node_modules']);
  assert.deepEqual(hong.nen.tham, ['L node_modules'], 'không bản sao đầy đủ nào khi dò không qua');
  const k1 = hong.res.baselineKhongDo.lenh.find(x => x.cmd === 'sh kiem.sh');
  assert.ok(k1 && /liên kết/.test(k1.ly_do), `lệnh sh kiem.sh phải ở baselineKhongDo.lenh với lý do chứa «liên kết» — ${JSON.stringify(hong.res.baselineKhongDo)}`);
  assert.ok(!evalsKhongPhanBiet(hong.res).includes('E1'));
  const bang = trangThaiNen(hong.calls);
  assert.equal((bang.find(m => m.cmd === 'sh kiem.sh') || {}).baseline, 'n-a');
  hang += 1;
  // (b) dò không qua + lệnh luôn xanh
  assert.ok(evalsKhongPhanBiet(hong.res).includes('E2'), 'lệnh luôn xanh vẫn đọc là không phân biệt');
  hang += 1;
  // (c) dò qua + lệnh luôn đỏ
  const qua = await chamCoNen('moi', d);
  assert.equal((trangThaiNen(qua.calls).find(m => m.cmd === 'sh do.sh') || {}).baseline, 'red');
  assert.equal(qua.res.baselineKhongDo.lenh.length, 0, `baselineKhongDo.lenh phải rỗng — ${JSON.stringify(qua.res.baselineKhongDo)}`);
  hang += 1;
  // (d) kho không có node_modules
  const tron = kho({ lenh: { k1: 'sh xanh.sh' }, truocCommit: x => { W(x, '.gitignore', '.acceptance-runs\n'); W(x, 'xanh.sh', '#!/bin/sh\nexit 0\n'); } });
  const r = await chamCoNen('moi', tron);
  assert.deepEqual(dongNoi(r.nen.dauRa), []);
  hang += 1;
  assert.equal(hang, 4);
  console.log(`${hang}/4 hàng`);
});

test('XG-RF-1 nhiều node_modules lồng nhau — mỗi thư mục một dòng', async () => {
  const d = khoNen(x => { W(x, 'app/index.js', '// app\n'); W(x, 'app/node_modules/pkg/index.js', NOI_PKG); });
  const r = await chamCoNen('moi', d);
  assert.deepEqual(dongNoi(r.nen.dauRa).sort(), ['__BL_NOI ban-sao app/node_modules', '__BL_NOI ban-sao node_modules']);
  assert.deepEqual(r.nen.tham.sort(), [`D app/node_modules ${CK_PKG}`, `D node_modules ${CK_PKG}`]);
});

test('XG-RF-2 bản sao hỏng giữa chừng thì nối liên kết, không để thư mục dở', async () => {
  const d = khoNen();
  const r = await chamCoNen('moi', d, SAO_DO);
  assert.deepEqual(dongNoi(r.nen.dauRa), ['__BL_NOI lien-ket node_modules']);
  assert.deepEqual(r.nen.tham, ['L node_modules']);
});
