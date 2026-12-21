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
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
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
// Bộ test của kho là khoá riêng `ks` (lệnh `suite`), không trùng lệnh eval nào.
function kho({ lenh = { k1: 'echo 1', k2: 'echo 2', k3: 'echo 3' }, suite = 'echo suite', suitePaths = null, truocCommit, evalThem = '', cfgThem = '' } = {}) {
  const d = mkdtempSync(path.join(TMP, 'k-'));
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  const khoa = Object.keys(lenh);
  W(d, '_acceptance/config.yaml', ['schema_version: 1', 'executors:', '  test:', ...khoa.map(k => `    ${k}: ${JSON.stringify(lenh[k])}`), `    ks: ${JSON.stringify(suite)}`, cfgThem.replace(/\n$/, ''),
    'feature_loop:', '  suite_keys:', '    - executors.test.ks', ...(suitePaths ? ['  suite_paths:', `    - "executors.test.ks ${suitePaths}"`] : []), 'risk_tiers:', '  t1_skip_globs:', '    - "docs/**"', ''].filter(l => l !== '').join('\n') + '\n');
  W(d, `_acceptance/${SLUG}/contract.md`, ['---', 'schema_version: 1', `slug: ${SLUG}`, 'risk_tier: T2', 'status: implemented', '---', '', `# Acceptance Contract: ${SLUG}`, '',
    '## Acceptance Criteria', '', ...khoa.map((_, i) => `- AC-${i + 1}: Given hồ sơ, When chạy, Then in ra x.`), ''].join('\n'));
  W(d, `_acceptance/${SLUG}/evals.yaml`, ['schema_version: 1', `feature_slug: ${SLUG}`, 'evals:',
    ...khoa.flatMap((k, i) => [`  - id: E${i + 1}`, `    criterion: AC-${i + 1}`, '    executor: test', `    cmd: config:executors.test.${k}`, `    paths: [src/${'abcdefgh'[i]}.js]`, '    expected: in ra x']),
    evalThem, ''].join('\n'));
  W(d, `_acceptance/${SLUG}/run-log.jsonl`, '');
  W(d, '.gitignore', 's4-args.json\n');   // như kho thật: args của lượt chấm không vào cây
  khoa.forEach((_, i) => W(d, `src/${'abcdefgh'[i]}.js`, `// ${i}\n`));
  W(d, 'src/s.js', '// s\n');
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
    if (o.tuy) { const t = o.tuy(c); if (t !== undefined) return t; }   // lời đáp riêng của ca, trước mọi mặc định
    if (l.startsWith('machine:')) return (o.may && o.may(c)) || { exitCode: 0, outputTail: 'x\n__EXIT=0', runId: `rid-r${a.round}-${Math.random().toString(36).slice(2, 8)}`, cannotRun: false };
    if (l.startsWith('ui:') || l.startsWith('ui-check:')) return (o.ui && o.ui(c)) || { exitCode: 0, outputTail: 'ok', runId: `ui-r${a.round}-${Math.random().toString(36).slice(2, 8)}`, cannotRun: false, observed: 'thấy x trên màn hình', frames: [] };
    if (l.startsWith('review:')) return { findings: (o.review && o.review(c)) || [] };
    if (l.startsWith('refute:')) return o.refute ? o.refute(c) : { refuted: true, reason: 'x' };
    if (l.startsWith('triage')) return o.triage ? o.triage(c) : { triaged: [], contractUnreadable: false };
    if (l.startsWith('baseline:')) return o.baseline ? o.baseline(c) : { results: [] };
    if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: a.invokedSha };
    if (l === 'synthesize:report') return { report: (typeof o.report === 'function' ? o.report(c) : o.report) || '# r', findings: '# f' };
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
  assert.equal((trangThaiNen(r.calls).find(m => m.cmd === 'sh xanh.sh') || {}).baseline, 'green', '(d) đối chứng dương: kịch bản chạy trọn, lệnh xanh trên đường nền');
  assert.ok(evalsKhongPhanBiet(r.res).includes('E1'), '(d) E1 luôn xanh phải đọc là không phân biệt');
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

// ═════ Mang sang theo lần chấm (AC-3 … AC-6) ═══════════════════════════════════════════════════════════════════
const CP = goi => path.join(GOI[goi], 'feature-loop', 'scripts', 'carry-plan.mjs');
// Lệnh máy của eval E<k> là `echo <k>`; hong = { <k>: 'chet' | 'do' }. Mỗi lần chạy nhận run_id mới, ghi vào ridTheoEval.
function mayEcho(hong = {}, ridTheoEval = new Map()) {
  return c => {
    const m = c.label.match(/^machine:echo (\d)\b/);
    if (!m) return null;
    const k = m[1];
    if (hong[k] === 'chet') return { exitCode: 1, outputTail: '', runId: '', cannotRun: true, reason: 'hạ tầng: hết giờ' };
    const rid = `rid-e${k}-${Math.random().toString(36).slice(2, 10)}`;
    ridTheoEval.set(`E${k}`, rid);
    return hong[k] === 'do' ? { exitCode: 1, outputTail: 'do\n__EXIT=1', runId: rid, cannotRun: false } : { exitCode: 0, outputTail: 'x\n__EXIT=0', runId: rid, cannotRun: false };
  };
}
// Báo cáo tác tử tổng hợp đóng hộp viết: mỗi eval một khối, run_id của lần này hoặc của dòng mang sang.
function baoCaoDongHop(a, rid) {
  return c => {
    const v = (String(c.prompt).match(/Verdict DA TINH SAN \(khong tu thay doi\): (\S+)/) || [])[1] || '?';
    const mang = new Map((a.carriedEvals || []).map(x => [x.id, x.runId]));
    const khoi = a.evals.map(e => [`- eval: ${e.id}`, `  run_id: ${mang.get(e.id) || rid.get(e.id) || 'khong-co'}`, '  exit_code: 0', `  verifier: ${e.ref || 'config:executors.test.k1'}`, '  verified_at: 2026-12-21T00:00:00Z'].join('\n'));
    return ['---', 'schema_version: 2', `slug: ${SLUG}`, `verdict: ${v}`, 'enforcement_mode: strict', 'bypass_used: false', `verified_commit: ${a.invokedSha}`, '---', '',
      `# Evidence Report: ${SLUG}`, '', '## Evidence', '', ...khoi, '', '## Known limits', '', '## Ngoài hợp đồng', '', '## Iterations', '', `- Round ${a.round}: ${v}`, ''].join('\n');
  };
}
// Một lần chấm: s4-args thật → lượt chấm thật → ghi sổ + báo cáo → commit (như vòng chính).
async function lan(goi, d, co = [], hong = {}, o = {}) {
  const s = s4Args(goi, d, co);
  assert.equal(s.code, 0, `s4-args (${goi}) thoát ${s.code}: ${s.stderr.split('\n').filter(Boolean).slice(-2).join(' | ')}`);
  const rid = new Map();
  const c = await cham(goi, d, s.args, { may: mayEcho(hong, rid), report: baoCaoDongHop(s.args, rid), ...o });
  writeFileSync(path.join(WS(d), 'evidence-report.md'), c.res.report);
  commitAll(d, `so luot ${s.args.round}`);
  return { args: s.args, stderr: s.stderr, res: c.res, calls: c.calls, rid, sha: s.args.invokedSha };
}
const idsMang = a => (a.carriedEvals || []).map(x => x.id).sort();
const lenhEvalGoi = calls => calls.filter(c => /^machine:echo \d\b/.test(c.label)).map(c => c.label.slice('machine:'.length)).sort();
const dongSo = d => readFileSync(path.join(WS(d), 'run-log.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
function keHoachCli(goi, d, round, them = []) {
  const r = spawnSync(process.execPath, [CP(goi), '--run-log', path.join(WS(d), 'run-log.jsonl'), '--evals', path.join(WS(d), 'evals.yaml'), '--contract', path.join(WS(d), 'contract.md'),
    '--round', String(round), '--ag-root', AG(goi), '--no-delta', ...them], { encoding: 'utf8' });
  return { code: r.status, stderr: r.stderr, plan: r.stdout.trim() ? JSON.parse(r.stdout) : null };
}
const recheck = (goi, d) => {
  const r = spawnSync(process.execPath, [path.join(AG(goi), 'scripts', 'recheck-evidence.cjs'), path.join(WS(d), 'evidence-report.md')], { encoding: 'utf8', cwd: d });
  return { code: r.status, vi: (`${r.stdout}${r.stderr}`.match(/VIOLATION/g) || []).length, out: `${r.stdout}${r.stderr}` };
};
const canh = (goi, d, verdict) => {
  const cg = createRequire(import.meta.url)(path.join(AG(goi), 'lib', 'nhan-canh-gay.cjs'));
  return cg.canhGay({ runLogText: readFileSync(path.join(WS(d), 'run-log.jsonl'), 'utf8'), verdict, nguon: cg.NGUON }).trangThai;
};

test('XG-3 thử lại sau lần bị chặn mang eval xanh của chính lần ấy', async () => {
  let hang = 0;
  // (a) lượt 1, E2 không chạy được → BLOCKED; thử lại không cờ
  const da = kho();
  const a1 = await lan('moi', da, [], { 2: 'chet' });
  assert.equal(a1.res.verdict, 'BLOCKED');
  const sa = s4Args('moi', da);
  assert.equal(sa.args.round, 1);
  assert.deepEqual(idsMang(sa.args), ['E1', 'E3'], `(a) carriedEvals — ${sa.stderr}`);
  for (const x of sa.args.carriedEvals) assert.equal(x.runId, a1.rid.get(x.id), `(a) ${x.id} phải trỏ run_id của lần bị chặn`);
  // (c) cùng sổ với --no-carry → không mang
  assert.equal(idsMang(s4Args('moi', da, ['--no-carry']).args).length, 0, '(c) --no-carry phải thắng');
  hang += 1;
  const a2 = await lan('moi', da);
  assert.deepEqual(lenhEvalGoi(a2.calls), ['echo 2'], '(a) lượt thử lại chỉ gọi lệnh của E2');
  assert.equal(a2.res.verdict, 'PASS');
  hang += 1;
  // (b) lượt 2 sau REJECT bị chặn, thử lại với --carry-anchor
  const db = kho();
  const b1 = await lan('moi', db, [], { 1: 'do' });
  assert.equal(b1.res.verdict, 'REJECT');
  W(db, 'src/a.js', '// a v2\n'); W(db, 'src/b.js', '// b v2\n'); commitAll(db, 'sua a b');
  const b2 = await lan('moi', db, ['--carry-anchor', b1.sha], { 2: 'chet' });
  assert.equal(b2.res.verdict, 'BLOCKED');
  const sb = s4Args('moi', db, ['--carry-anchor', b1.sha]);
  assert.equal(sb.args.round, 2);
  assert.deepEqual(idsMang(sb.args), ['E1', 'E3'], `(b) carriedEvals — ${sb.stderr}`);
  const e3 = sb.args.carriedEvals.find(x => x.id === 'E3');
  assert.equal(e3.fromRound, 1); assert.equal(e3.runId, b1.rid.get('E3'));
  hang += 1;
  // (d) lần chấm lượt 1 có dòng cay-doi → giữ round 1, không mang eval
  const dd = kho();
  const d1 = await lan('moi', dd);
  const tally = d1.res.runLog.map(l => JSON.parse(l)).filter(l => l.kind === 'round-tally').pop();
  appendFileSync(path.join(WS(dd), 'run-log.jsonl'), JSON.stringify({ kind: 'cay-doi', ts: tally.ts, round: 1, luot_ts: tally.ts, sha: d1.sha, tep: [], commit: [], moi: [] }) + '\n');
  commitAll(dd, 'cay doi');
  const sd = s4Args('moi', dd);
  assert.equal(sd.code, 0, sd.stderr); assert.equal(sd.args.round, 1);
  assert.equal(idsMang(sd.args).length, 0, '(d) cây đổi: không mang eval');
  hang += 1;
  // (e) đối chứng: lượt 1 PASS rồi lượt 2 thường — bằng nhau với bản trước vòng
  const de = kho();
  const e1 = await lan('moi', de);
  W(de, 'src/a.js', '// a v2\n'); commitAll(de, 'sua a');
  const sm = s4Args('moi', de, ['--carry-anchor', e1.sha]), sg = s4Args('goc', de, ['--carry-anchor', e1.sha]);
  assert.deepEqual(idsMang(sm.args), ['E2', 'E3']);
  assert.equal(JSON.stringify(sm.args.carriedEvals), JSON.stringify(sg.args.carriedEvals), '(e) lượt thường phải mang y như bản trước vòng');
  hang += 1;
  // (f) hồ sơ của lần thử lại (a) so với hồ sơ cùng kho chấm trọn bằng --no-carry
  const df = kho();
  await lan('moi', df, [], { 2: 'chet' });
  const f2 = await lan('moi', df, ['--no-carry']);
  const rcA = recheck('moi', da), rcF = recheck('moi', df);
  assert.equal(rcF.code, 0, `(f) đối chứng dương: hồ sơ --no-carry phải qua recheck — ${rcF.out.slice(-400)}`);
  assert.equal(rcA.vi, rcF.vi, `(f) số VIOLATION: thử lại ${rcA.vi}, --no-carry ${rcF.vi} — ${rcA.out.slice(-400)}`);
  assert.equal(rcA.code, rcF.code);
  assert.equal(canh('moi', da, a2.res.verdict), canh('moi', df, f2.res.verdict), '(f) trạng thái cạnh gãy');
  hang += 1;
  // Chiều đỏ: bản trước vòng hàng (a) không mang, hàng (b) thiếu E1
  const ga = kho(); await lan('goc', ga, [], { 2: 'chet' });
  assert.equal(idsMang(s4Args('goc', ga).args).length, 0, 'bản trước vòng (a): không mang gì');
  const gb = kho(); const gb1 = await lan('goc', gb, [], { 1: 'do' });
  W(gb, 'src/a.js', '// a v2\n'); W(gb, 'src/b.js', '// b v2\n'); commitAll(gb, 'sua a b');
  await lan('goc', gb, ['--carry-anchor', gb1.sha], { 2: 'chet' });
  assert.ok(!idsMang(s4Args('goc', gb, ['--carry-anchor', gb1.sha]).args).includes('E1'), 'bản trước vòng (b): thiếu E1');
  assert.equal(hang, 6);
  console.log(`${hang}/6 hàng`);
});

const LY_DO_DOI = (f, r) => `tệp ${f} đổi kể từ lượt gốc r${r}`;
test('XG-4 tệp đổi tính từ commit dòng gốc, không từ mốc người truyền', async () => {
  let hang = 0;
  // (a) mốc bị dời ở lượt thường
  const da = kho();
  const a1 = await lan('moi', da, [], { 1: 'do' });
  W(da, 'src/a.js', '// a v2\n'); W(da, 'src/b.js', '// b v2\n'); const s2 = commitAll(da, 'sua a b');
  const sa = s4Args('moi', da, ['--carry-anchor', s2]);
  assert.ok(!idsMang(sa.args).includes('E2') && idsMang(sa.args).includes('E3'), `(a) carriedEvals ${idsMang(sa.args)}`);
  assert.ok(sa.stderr.includes(`s4-args: E2 không mang sang — ${LY_DO_DOI('src/b.js', 1)}`), `(a) s4-args phải in lý do — ${sa.stderr}`);
  const kh = keHoachCli('moi', da, 2);
  assert.equal(kh.plan.reason.E2, LY_DO_DOI('src/b.js', 1), `(a) lý do của E2 — ${JSON.stringify(kh.plan.reason)}`);
  const ra = await lan('moi', da, ['--carry-anchor', s2]);
  assert.ok(lenhEvalGoi(ra.calls).includes('echo 2'), '(a) lượt chấm phải gọi lệnh của E2');
  hang += 1;
  // (b) lượt 2 mang E3 từ lượt 1 rồi bị chặn; c.js đổi; thử lại với mốc S3
  const db = kho();
  const b1 = await lan('moi', db, [], { 1: 'do' });
  W(db, 'src/a.js', '// a v2\n'); commitAll(db, 'sua a');
  const b2 = await lan('moi', db, ['--carry-anchor', b1.sha], { 1: 'chet' });
  assert.ok(idsMang(b2.args).includes('E3') && b2.res.verdict === 'BLOCKED', '(b) lần 1 lượt 2 phải mang E3 và bị chặn');
  W(db, 'src/c.js', '// c v2\n'); const s3 = commitAll(db, 'sua c');
  const sb = s4Args('moi', db, ['--carry-anchor', s3]);
  assert.ok(!idsMang(sb.args).includes('E3'), `(b) E3 không được mang — ${idsMang(sb.args)}`);
  hang += 1;
  // (c) sổ trỏ commit lượt gốc không tồn tại
  const dc = kho();
  const c1 = await lan('moi', dc, [], { 1: 'do' });
  W(dc, 'src/a.js', '// a v2\n'); const c2 = commitAll(dc, 'sua a');
  const rl = path.join(WS(dc), 'run-log.jsonl');
  writeFileSync(rl, readFileSync(rl, 'utf8').split(c1.sha).join('dead'.repeat(10)));
  commitAll(dc, 'so tro sha mat');
  const kc = keHoachCli('moi', dc, 2);
  for (const id of ['E2', 'E3']) assert.ok(kc.plan.rerun.includes(id) && /không đọc được/.test(kc.plan.reason[id]), `(c) ${id}: ${kc.plan.reason[id]}`);
  const sc = s4Args('moi', dc, ['--carry-anchor', c2]);
  assert.equal(idsMang(sc.args).length, 0);
  for (const id of ['E2', 'E3']) assert.match(sc.stderr, new RegExp(`s4-args: ${id} không mang sang — không đọc được`), `(c) s4-args phải in lý do của ${id}`);
  hang += 1;
  // Chiều đỏ: bản trước vòng mang eval đã đổi, và lượt chấm PASS mà không gọi lệnh của nó
  const ga = kho(); await lan('goc', ga, [], { 1: 'do' });
  W(ga, 'src/a.js', '// a v2\n'); W(ga, 'src/b.js', '// b v2\n'); const gs2 = commitAll(ga, 'sua a b');
  const ra2 = await lan('goc', ga, ['--carry-anchor', gs2]);
  assert.ok(idsMang(ra2.args).includes('E2') && ra2.res.verdict === 'PASS' && !lenhEvalGoi(ra2.calls).includes('echo 2'), 'bản trước vòng (a): E2 mang sang, PASS không gọi lệnh');
  const gb = kho(); const gb1 = await lan('goc', gb, [], { 1: 'do' });
  W(gb, 'src/a.js', '// a v2\n'); commitAll(gb, 'sua a');
  await lan('goc', gb, ['--carry-anchor', gb1.sha], { 1: 'chet' });
  W(gb, 'src/c.js', '// c v2\n'); const gs3 = commitAll(gb, 'sua c');
  const rb2 = await lan('goc', gb, ['--carry-anchor', gs3]);
  assert.ok(idsMang(rb2.args).includes('E3') && !lenhEvalGoi(rb2.calls).includes('echo 3'), 'bản trước vòng (b): E3 mang sang, không gọi lệnh');
  assert.equal(hang, 3);
  console.log(`${hang}/3 hàng`);
});

// Lần bị chặn chết trước khi ghi dòng eval xanh nào: chỉ còn dòng của eval không chạy được (một lần chấm không có dòng
// eval nào thì cạnh gãy không đọc nó là «hạ tầng» và không có lần thử lại cùng lượt — đường ấy không thuộc vòng này).
// Lượt chấm 1 của hồ sơ: bốn đường mà lần thử lại mang màu xanh không còn chắc, hoặc bỏ sót màu xanh còn chắc.
const themVaoE1 = dong => x => { const f = path.join(WS(x), 'evals.yaml'); const t = readFileSync(f, 'utf8'); const m = '    paths: [src/a.js]\n'; assert.ok(t.includes(m)); writeFileSync(f, t.replace(m, m + dong + '\n')); };
test('XG-3 lần thử lại: băm đầu vào, tệp chưa commit và kết quả không ổn định', async () => {
  let hang = 0;
  // (g) eval khai carry_inputs đi theo băm, không theo paths — lượt 1
  const DV = '    carry_inputs: [src/s.js]';
  const dg = kho({ evalThem: DV });
  const g1 = await lan('moi', dg, [], { 2: 'chet' });
  const g0 = s4Args('moi', dg);
  assert.deepEqual(idsMang(g0.args), ['E1', 'E3'], `(g) đối chứng dương: băm không đổi thì E3 được mang — ${g0.stderr}`);
  assert.equal(g0.args.carriedEvals.find(x => x.id === 'E3').runId, g1.rid.get('E3'));
  W(dg, 'src/s.js', '// s v2\n'); commitAll(dg, 'sua s');
  const gs = s4Args('moi', dg);
  assert.deepEqual(idsMang(gs.args), ['E1'], `(g) băm đầu vào của E3 đã đổi — ${gs.stderr}`);
  assert.match(gs.stderr, /s4-args: E3 không mang sang — .*băm đầu vào/, '(g) lý do của E3');
  hang += 1;
  // (h) cùng eval ấy ở lượt 2: E3 vừa xanh ở lần bị chặn với băm mới thì được mang
  const dh = kho({ evalThem: DV });
  const h1 = await lan('moi', dh, [], { 1: 'do' });
  W(dh, 'src/a.js', '// a v2\n'); W(dh, 'src/s.js', '// s v2\n'); commitAll(dh, 'sua a s');
  const hx = await lan('moi', dh, ['--carry-anchor', h1.sha], { 1: 'chet' });
  assert.equal(hx.res.verdict, 'BLOCKED');
  assert.ok(lenhEvalGoi(hx.calls).includes('echo 3'), '(h) lần bị chặn phải chạy thật E3 vì băm đã đổi');
  const hs = s4Args('moi', dh, ['--carry-anchor', h1.sha]);
  assert.equal(hs.args.round, 2);
  assert.equal((hs.args.carriedEvals.find(x => x.id === 'E3') || {}).runId, hx.rid.get('E3'), `(h) E3 phải được mang từ lần bị chặn — ${hs.stderr}`);
  hang += 1;
  // (i) tệp trong paths sửa mà chưa commit — lượt 1 và lượt 2
  const di = kho();
  await lan('moi', di, [], { 2: 'chet' });
  W(di, 'src/c.js', '// c do dang\n');
  const is = s4Args('moi', di);
  assert.deepEqual(idsMang(is.args), ['E1'], `(i) lượt 1: E3 có tệp sửa chưa commit — ${is.stderr}`);
  assert.ok(is.stderr.includes(`s4-args: E3 không mang sang — ${LY_DO_DOI('src/c.js', 1)}`), `(i) lý do — ${is.stderr}`);
  const di2 = kho();
  const i1 = await lan('moi', di2, [], { 1: 'do' });
  W(di2, 'src/a.js', '// a v2\n'); W(di2, 'src/b.js', '// b v2\n'); commitAll(di2, 'sua a b');
  await lan('moi', di2, ['--carry-anchor', i1.sha], { 2: 'chet' });
  assert.deepEqual(idsMang(s4Args('moi', di2, ['--carry-anchor', i1.sha]).args), ['E1', 'E3'], '(i) đối chứng dương: cây sạch');
  W(di2, 'src/c.js', '// c do dang\n');
  assert.deepEqual(idsMang(s4Args('moi', di2, ['--carry-anchor', i1.sha]).args), ['E1'], '(i) lượt 2: E3 có tệp sửa chưa commit');
  hang += 1;
  // (k) eval chạy nhiều lần đạt 4/5 không phải eval xanh
  for (const dat of [4, 5]) {
    const dk = kho({ truocCommit: themVaoE1('    runs: 5') });
    let lanGoi = 0; const goc = mayEcho({ 2: 'chet' });
    const may = c => { if (!/^machine:echo 1\b/.test(c.label)) return goc(c); lanGoi += 1; const r = goc(c); return lanGoi > dat ? { ...r, exitCode: 1, outputTail: 'do\n__EXIT=1' } : r; };
    const k1 = await lan('moi', dk, [], {}, { may });
    assert.equal(k1.res.verdict, 'BLOCKED'); assert.equal(lanGoi, 5, '(k) E1 phải chạy năm lần');
    const dong = dongSo(dk).filter(o => o.evalId === 'E1' && !o.kind).pop();
    assert.equal(dong.exit_code, 0); assert.equal(dong.passes, dat);
    const ks = s4Args('moi', dk);
    assert.equal(idsMang(ks.args).includes('E1'), dat === 5, `(k) đạt ${dat}/5 — ${ks.stderr}`);
    if (dat === 4) assert.ok(ks.stderr.includes('s4-args: E1 không mang sang — lần bị chặn đạt 4/5 lần, không phải xanh'), `(k) lý do — ${ks.stderr}`);
  }
  hang += 1;
  assert.equal(hang, 4);
  console.log(`${hang}/4 hàng bổ sung`);
});

test('XG-4 tệp đổi tên, tên có dấu và commit lượt gốc không đọc được', async () => {
  let hang = 0;
  const TEN = 'src/tệp đơn.js';
  const doiPaths = x => { const f = path.join(WS(x), 'evals.yaml'); const t = readFileSync(f, 'utf8'); assert.ok(t.includes('paths: [src/c.js]')); writeFileSync(f, t.replace('paths: [src/c.js]', `paths: ["${TEN}"]`)); W(x, TEN, '// c\n'); };
  const khuon = [
    ['đổi tên', {}, x => git(x, 'mv', 'src/c.js', 'src/zz.js'), 'src/c.js'],
    ['tên có dấu', { truocCommit: doiPaths }, x => W(x, TEN, '// c v2\n'), TEN],
  ];
  for (const [nhan, o, sua, tep] of khuon) {
    // lượt 1 thử lại
    const d = kho(o);
    await lan('moi', d, [], { 2: 'chet' });
    assert.deepEqual(idsMang(s4Args('moi', d).args), ['E1', 'E3'], `${nhan}: đối chứng dương trước khi đổi`);
    sua(d); commitAll(d, 'doi');
    const s = s4Args('moi', d);
    assert.deepEqual(idsMang(s.args), ['E1'], `${nhan}: E3 không được mang — ${s.stderr}`);
    assert.ok(s.stderr.includes(`s4-args: E3 không mang sang — ${LY_DO_DOI(tep, 1)}`), `${nhan}: lý do — ${s.stderr}`);
    // lượt 2 thường, mốc bị dời
    const d2 = kho(o);
    await lan('moi', d2, [], { 1: 'do' });
    W(d2, 'src/a.js', '// a v2\n'); sua(d2); const moc = commitAll(d2, 'doi');
    const s2 = s4Args('moi', d2, ['--carry-anchor', moc]);
    assert.deepEqual(idsMang(s2.args), ['E2'], `${nhan}: lượt 2 — ${s2.stderr}`);
    hang += 1;
  }
  // Commit lượt gốc mất. Ở đường s4-args khối «định nghĩa» đứng trước và chặn trước, nên luật «tệp đổi» đo thẳng ở
  // plan() với định nghĩa đọc được, và đầu-cuối ở khoá bộ test (planSuites không có khối định nghĩa).
  const d = kho({ suitePaths: 'src/s.js' });
  const c1 = await lan('moi', d, [], { 1: 'do' });
  const cp = await import(pathToFileURL(CP('moi')).href);
  const evalsPath = path.join(WS(d), 'evals.yaml'), rl = path.join(WS(d), 'run-log.jsonl');
  const goi = () => cp.plan({ runLogText: readFileSync(rl, 'utf8'), evalsText: readFileSync(evalsPath, 'utf8'), contractText: readFileSync(path.join(WS(d), 'contract.md'), 'utf8'),
    deltaFiles: [], round: 2, agRoot: AG('moi'), dinhNghiaTai: () => ({ evalsText: readFileSync(evalsPath, 'utf8'), contractText: readFileSync(path.join(WS(d), 'contract.md'), 'utf8') }), tepDoiTu: cp.tepDoiTuGit(evalsPath) });
  assert.deepEqual(goi().carriedEvals.map(x => x.id).sort(), ['E2', 'E3'], 'đối chứng dương: commit còn thì mang');
  W(d, 'src/a.js', '// a v2\n'); const moc = commitAll(d, 'sua a');
  assert.deepEqual(mangSuite(s4Args('moi', d, ['--carry-anchor', moc]).args), ['executors.test.ks'], 'đối chứng dương: khoá bộ test được mang');
  writeFileSync(rl, readFileSync(rl, 'utf8').split(c1.sha).join('dead'.repeat(10)));
  commitAll(d, 'so tro sha mat');
  const k = goi();
  assert.equal(k.carriedEvals.length, 0);
  for (const id of ['E2', 'E3']) assert.equal(k.reason[id], 'không đọc được commit lượt gốc r1');
  const sm = s4Args('moi', d, ['--carry-anchor', moc]);
  assert.equal(mangSuite(sm.args).length, 0);
  assert.ok(sm.stderr.includes('executors.test.ks không mang sang — không đọc được commit lượt gốc r1'), sm.stderr);
  hang += 1;
  assert.equal(hang, 3);
  console.log(`${hang}/3 hàng bổ sung`);
});

test('XG-RF-3 lần bị chặn không có dòng eval xanh nào — thử lại không mang gì, không lỗi', async () => {
  const d = kho();
  await lan('moi', d, [], { 2: 'chet' });
  const rl = path.join(WS(d), 'run-log.jsonl');
  writeFileSync(rl, readFileSync(rl, 'utf8').split('\n').filter(l => { try { const o = JSON.parse(l); return !(o.evalId && !o.kind && o.evalId !== 'E2'); } catch { return true; } }).join('\n'));
  commitAll(d, 'so chi con tally');
  const s = s4Args('moi', d);
  assert.equal(s.code, 0, s.stderr);
  assert.equal(s.args.round, 1);
  assert.equal(idsMang(s.args).length, 0);
});

test('XG-RF-4 hai lần chấm liền trong lượt 1 — nguồn chỉ là lần cuối', async () => {
  const d = kho();
  await lan('moi', d, [], { 2: 'chet' });
  const l2 = await lan('moi', d, ['--no-carry'], { 1: 'chet' });
  assert.equal(l2.res.verdict, 'BLOCKED');
  const tally = dongSo(d).filter(o => o.kind === 'round-tally').pop();
  const cp = await import(pathToFileURL(CP('moi')).href);
  const evalsPath = path.join(WS(d), 'evals.yaml');
  const k = cp.plan({ runLogText: readFileSync(path.join(WS(d), 'run-log.jsonl'), 'utf8'), evalsText: readFileSync(evalsPath, 'utf8'), contractText: readFileSync(path.join(WS(d), 'contract.md'), 'utf8'),
    deltaFiles: [], round: 1, agRoot: AG('moi'), nguonTs: tally.ts, tepDoiTu: cp.tepDoiTuGit(evalsPath) });
  assert.deepEqual(k.carriedEvals.map(x => x.id).sort(), ['E2', 'E3'], 'lần cuối: E1 hỏng, E2 E3 xanh');
  assert.equal(k.carriedEvals.find(x => x.id === 'E2').runId, l2.rid.get('E2'));
});

// ═════ Bộ test chung theo cùng hai luật (AC-5) ═════════════════════════════════════════════════════════════════
const mangSuite = a => (a.carriedSuites || []).map(x => x.key);
const ridSuite = d => (dongSo(d).filter(o => typeof o.evalId === 'string' && o.evalId.startsWith('SUITE-') && !o.kind).pop() || {}).run_id;
test('XG-5 bộ test chung mang sang theo lần chấm và commit dòng gốc', async () => {
  let hang = 0;
  // (a) thử lại sau lần bị chặn: bộ test xanh của lần ấy được mang, lượt thử lại không gọi lệnh bộ test
  const da = kho({ suitePaths: 'src/s.js' });
  await lan('moi', da, [], { 2: 'chet' });
  const rid = ridSuite(da);
  assert.ok(rid, '(a) lần bị chặn phải có dòng SUITE- xanh');
  const sa = s4Args('moi', da);
  assert.deepEqual(mangSuite(sa.args), ['executors.test.ks'], `(a) carriedSuites — ${sa.stderr}`);
  assert.equal(sa.args.carriedSuites[0].runId, rid);
  const ra = await lan('moi', da);
  assert.ok(!ra.calls.some(c => c.label === 'machine:echo suite'), `(a) lượt thử lại không gọi lệnh bộ test — carriedSuites ${JSON.stringify(ra.args.carriedSuites)}`);
  hang += 1;
  // (b) tệp của khoá đổi ở S2, lượt 2 thường với mốc dời tới S2
  const db = kho({ suitePaths: 'src/s.js' });
  await lan('moi', db, [], { 1: 'do' });
  W(db, 'src/s.js', '// s v2\n'); const s2 = commitAll(db, 'sua s');
  const sb = s4Args('moi', db, ['--carry-anchor', s2]);
  assert.equal(mangSuite(sb.args).length, 0, `(b) carriedSuites — ${sb.stderr}`);
  assert.ok(sb.stderr.includes(`executors.test.ks không mang sang — ${LY_DO_DOI('src/s.js', 1)}`), `(b) lý do — ${sb.stderr}`);
  hang += 1;
  // (c) kho không khai suite_paths: không mang, ở cả hai bản
  for (const goi of ['moi', 'goc']) {
    const dc = kho();
    await lan(goi, dc, [], { 2: 'chet' });
    assert.equal(mangSuite(s4Args(goi, dc).args).length, 0, `(c) ${goi}`);
  }
  hang += 1;
  // Chiều đỏ: bản trước vòng không mang ở (a), mang ở (b)
  const ga = kho({ suitePaths: 'src/s.js' }); await lan('goc', ga, [], { 2: 'chet' });
  assert.equal(mangSuite(s4Args('goc', ga).args).length, 0, 'bản trước vòng (a): không mang');
  const gb = kho({ suitePaths: 'src/s.js' }); await lan('goc', gb, [], { 1: 'do' });
  W(gb, 'src/s.js', '// s v2\n'); const gs2 = commitAll(gb, 'sua s');
  assert.deepEqual(mangSuite(s4Args('goc', gb, ['--carry-anchor', gs2]).args), ['executors.test.ks'], 'bản trước vòng (b): mang bộ test đã đổi');
  assert.equal(hang, 3);
  console.log(`${hang}/3 hàng`);
});

test('XG-5 bộ test chung ở lần thử lại của lượt sau, và tệp của khoá đổi sau lần bị chặn', async () => {
  let hang = 0;
  // (d) lượt 2 sau một lần sửa chạm tệp của khoá: bộ test chạy thật và xanh, rồi lượt bị chặn; thử lại không chạy lại nó
  const dd = kho({ suitePaths: 'src/s.js' });
  const d1 = await lan('moi', dd, [], { 1: 'do' });
  W(dd, 'src/a.js', '// a v2\n'); W(dd, 'src/s.js', '// s v2\n'); commitAll(dd, 'sua a s');
  const d2 = await lan('moi', dd, ['--carry-anchor', d1.sha], { 1: 'chet' });
  assert.equal(d2.res.verdict, 'BLOCKED');
  assert.ok(d2.calls.some(c => c.label === 'machine:echo suite'), '(d) lần bị chặn phải chạy thật bộ test');
  const sd = s4Args('moi', dd, ['--carry-anchor', d1.sha]);
  assert.equal(sd.args.round, 2);
  assert.deepEqual(mangSuite(sd.args), ['executors.test.ks'], `(d) carriedSuites — ${sd.stderr}`);
  assert.equal(sd.args.carriedSuites[0].runId, ridSuite(dd));
  hang += 1;
  // (e) tệp của khoá, hay cấu hình, đổi SAU lần bị chặn: khoá chạy lại — lượt 1 và lượt 2, đã commit và chưa commit
  const doi = [
    ['tệp đổi đã commit', d => { W(d, 'src/s.js', '// s v3\n'); commitAll(d, 'sua s'); }, r => LY_DO_DOI('src/s.js', r)],
    ['tệp đổi chưa commit', d => W(d, 'src/s.js', '// s v3\n'), () => 'cây có thay đổi chưa commit: src/s.js'],
    ['cấu hình đổi', d => { const f = path.join(d, '_acceptance/config.yaml'); writeFileSync(f, readFileSync(f, 'utf8') + '# ghi chu\n'); commitAll(d, 'sua config'); }, r => `_acceptance/config.yaml đổi kể từ lượt gốc r${r}`],
  ];
  for (const [nhan, sua, lyDo] of doi) for (const luot of [1, 2]) {
    const d = kho({ suitePaths: 'src/s.js' });
    let co = [];
    if (luot === 2) {
      const l1 = await lan('moi', d, [], { 1: 'do' });
      W(d, 'src/a.js', '// a v2\n'); W(d, 'src/s.js', '// s v2\n'); commitAll(d, 'sua a s');
      co = ['--carry-anchor', l1.sha];
    }
    await lan('moi', d, co, luot === 1 ? { 2: 'chet' } : { 1: 'chet' });
    assert.deepEqual(mangSuite(s4Args('moi', d, co).args), ['executors.test.ks'], `(e) ${nhan}, lượt ${luot}: đối chứng dương trước khi đổi`);
    sua(d);
    const s = s4Args('moi', d, co);
    assert.equal(s.args.round, luot);
    assert.equal(mangSuite(s.args).length, 0, `(e) ${nhan}, lượt ${luot} — ${s.stderr}`);
    assert.ok(s.stderr.includes(`executors.test.ks không mang sang — ${lyDo(luot)}`), `(e) ${nhan}, lượt ${luot}: lý do — ${s.stderr}`);
  }
  hang += 1;
  assert.equal(hang, 2);
  console.log(`${hang}/2 hàng bổ sung`);
});

// ═════ Mục trong hợp đồng của lần bị chặn (AC-6) ═══════════════════════════════════════════════════════════════
const MUC = (severity = 'medium') => ({ file: 'src/a.js', line: 1, title: 'sai lam tron so tien', severity, detail: 'lam tron sai', source: 'bugs' });
const MUC_NGOAI = { file: 'src/z.js', line: 3, title: 'thieu ghi chu o tep z', severity: 'medium', detail: 'thieu ghi chu', source: 'bugs' };
// Làn tìm lỗi trả `f` (trong hợp đồng, AC-1) rồi `ngoai` (ngoài hợp đồng) khi có; bước phân loại gán theo thứ tự ấy.
const timLoi = (f, ngoai = null) => {
  const ds = [f, ngoai].filter(Boolean);
  return {
    review: c => (c.label.includes('bugs') ? ds : []),
    refute: () => ({ refuted: false, reason: 'that' }),
    triage: c => {
      const ids = [...new Set([...String(c.prompt).matchAll(/\b(t\d+)\b/g)].map(m => m[1]))];
      return { triaged: ds.map((x, n) => ({ id: ids[n] || `t${n + 1}`, title: x.title, file: x.file, inContract: x !== ngoai, acRef: x === ngoai ? '' : 'AC-1', rationale: 'r', proposal: x === ngoai ? 'wont-fix' : '', plain: x === ngoai ? 'p' : '', can_cu: '' })), contractUnreadable: false };
    },
  };
};
const khoiTrong = txt => { const ds = String(txt || '').split('\n'); const a = ds.findIndex(l => /^## Trong hợp đồng/.test(l)); if (a < 0) return ''; let b = a + 1; while (b < ds.length && !/^## /.test(ds[b])) b += 1; return ds.slice(a + 1, b).join('\n'); };
const dongFinding = res => res.runLog.map(l => JSON.parse(l)).filter(o => o.kind === 'finding');
const goiPhanLoai = calls => calls.filter(c => c.label.startsWith('triage') || c.label.startsWith('refute:'));
const theG2 = d => {
  const r = spawnSync(process.execPath, [path.join(AG('moi'), 'scripts', 'gate-card.js'), '--root', d, '--slug', SLUG, '--gate', '2', '--extract'], { encoding: 'utf8' });
  assert.equal(r.status, 0, `gate-card --extract: ${r.stderr.slice(-300)}`);
  return JSON.parse(r.stdout);
};
function hoSoDaChamXong(d, res) {
  writeFileSync(path.join(WS(d), 'review-findings.md'), res.findings);
  const c = path.join(WS(d), 'contract.md');
  writeFileSync(c, readFileSync(c, 'utf8').replace(/^status: .*$/m, 'status: verified'));
  commitAll(d, 'ho so');
}
test('XG-6 mục trong hợp đồng mức vừa/thấp của lần bị chặn không rơi ở lần thử lại', async () => {
  let hang = 0;
  const kiemThuLai = (r, f, nhan) => {
    assert.equal(r.res.verdict, 'PENDING-JUDGMENT', `${nhan} verdict`);
    const k = khoiTrong(r.res.findings);
    assert.equal(k.split(f.title).length - 1, 1, `${nhan} khối «Trong hợp đồng» phải có đúng một mục — ${k}`);
    assert.ok(k.includes('AC-1'), `${nhan} mục thiếu AC`);
    const ds = dongFinding(r.res).filter(o => o.title === f.title);
    assert.equal(ds.length, 1, `${nhan} số dòng finding của mục`);
    assert.equal(ds[0].severity, f.severity, `${nhan} mức của mục phải bằng mức gốc`);
    assert.ok(k.includes(` · ${f.severity} · AC: AC-1`), `${nhan} khối «Trong hợp đồng» phải in đúng mức — ${k}`);
    assert.equal(ds[0].inContract, true); assert.equal(ds[0].acRef, 'AC-1'); assert.equal(ds[0].carried_from_round, 1);
    assert.equal(goiPhanLoai(r.calls).filter(c => String(c.prompt).includes(f.title)).length, 0, `${nhan} không phân loại hay bác bỏ lại mục`);
  };
  // (a) lần bị chặn có mục vừa trong hợp đồng; thử lại, làn tìm lỗi im
  const fa = MUC();
  const da = kho();
  const a1 = await lan('moi', da, [], { 2: 'chet' }, timLoi(fa));
  assert.equal(a1.res.verdict, 'BLOCKED');
  const a2 = await lan('moi', da);
  kiemThuLai(a2, fa, '(a)');
  assert.equal(goiPhanLoai(a2.calls).length, 0, '(a) không lời gọi phân loại hay bác bỏ nào');
  hang += 1;
  // (b) làn tìm lỗi trả lại đúng mục ấy
  const db = kho();
  await lan('moi', db, [], { 2: 'chet' }, timLoi(fa));
  kiemThuLai(await lan('moi', db, [], {}, timLoi(fa)), fa, '(b)');
  hang += 1;
  // (c) mục mức thấp
  const fc = MUC('low');
  const dc = kho();
  await lan('moi', dc, [], { 2: 'chet' }, timLoi(fc));
  kiemThuLai(await lan('moi', dc), fc, '(c)');
  hang += 1;
  // (d) lượt 1 REJECT kèm mục vừa trong hợp đồng; lượt 2 thường không mang mục trong hợp đồng — như bản trước vòng
  const dd = kho();
  const d1 = await lan('moi', dd, [], { 1: 'do' }, timLoi(fa, MUC_NGOAI));
  assert.equal(d1.res.verdict, 'REJECT');
  W(dd, 'src/a.js', '// a v2\n'); commitAll(dd, 'sua a');
  const sm = s4Args('moi', dd, ['--carry-anchor', d1.sha]), sg = s4Args('goc', dd, ['--carry-anchor', d1.sha]);
  assert.ok(!(sm.args.carriedFindings || []).some(c => c.inContract === true), '(d) lượt thường không mang mục trong hợp đồng');
  assert.equal(JSON.stringify((sm.args.carriedFindings || []).map(c => c.title)), JSON.stringify([MUC_NGOAI.title]), '(d) đối chứng dương: mục ngoài hợp đồng vẫn được mang');
  assert.equal(JSON.stringify(sm.args.carriedFindings), JSON.stringify(sg.args.carriedFindings), '(d) bằng bản trước vòng');
  hang += 1;
  // (e) thẻ Cổng Bằng chứng đọc hồ sơ của hàng (a); đối chứng dương: hồ sơ không mục nào
  hoSoDaChamXong(da, a2.res);
  const ta = theG2(da).trong_hop_dong_vua || [];
  assert.equal(ta.length, 1, `(e) khối mục trong hợp đồng — ${JSON.stringify(ta)}`);
  assert.equal(ta[0].title, fa.title); assert.equal(ta[0].ac, 'AC-1');
  const de = kho();
  const e1 = await lan('moi', de);
  hoSoDaChamXong(de, e1.res);
  assert.equal((theG2(de).trong_hop_dong_vua || []).length, 0, '(e) đối chứng: hồ sơ không mục thì khối rỗng');
  hang += 1;
  // Chiều đỏ: bản trước vòng ra PASS ở hàng (a)
  const ga = kho();
  await lan('goc', ga, [], { 2: 'chet' }, timLoi(fa));
  assert.equal((await lan('goc', ga)).res.verdict, 'PASS', 'bản trước vòng (a): mục rơi, lượt ra PASS');
  assert.equal(hang, 5);
  console.log(`${hang}/5 hàng`);
});

test('XG-6 bước phân loại hỏng ở lần thử lại không làm mất mục mang sang', async () => {
  const f = MUC(), moiTim = { ...MUC(), file: 'src/b.js', title: 'mot loi khac han' };
  const chay = async hong => {
    const d = kho();
    assert.equal((await lan('moi', d, [], { 2: 'chet' }, timLoi(f))).res.verdict, 'BLOCKED');
    return lan('moi', d, [], {}, { ...timLoi(moiTim), ...(hong ? { triage: () => null } : {}) });
  };
  const lanh = await chay(false);
  assert.equal(lanh.res.triageFailed, false);
  for (const t of [f.title, moiTim.title]) assert.equal(khoiTrong(lanh.res.findings).split(t).length - 1, 1, `đối chứng dương: phân loại chạy được thì có «${t}»`);
  const hong = await chay(true);
  assert.equal(hong.res.triageFailed, true, 'bước phân loại phải hỏng thật');
  assert.equal(hong.res.verdict, 'PENDING-JUDGMENT');
  const k = khoiTrong(hong.res.findings);
  assert.equal(k.split(f.title).length - 1, 1, `mục mang sang phải còn dưới «Trong hợp đồng» — ${hong.res.findings}`);
  assert.ok(!k.includes(moiTim.title), 'mục chưa phân loại không được xếp vào trong hợp đồng');
  assert.equal(JSON.stringify(hong.res.rejectFindings.map(x => x.title)), JSON.stringify([f.title]));
});

// ═════ Dòng verifier của eval ui-check do máy chốt (AC-7) ═══════════════════════════════════════════════════════
const UI_E4 = (them = '') => ['  - id: E4', '    criterion: AC-3', '    executor: ui-check', '    layer: ui-observed', '    paths: [src/c.js]', them, '    steps:', '      - mo trang', '    expected: thay x'].filter(Boolean).join('\n');
const CFG_UI = '  ui-check: "playwright (mcp)"\n';
const CFG_DEV = '  ui-check: "playwright (mcp)"\ndev_server:\n  start: "npm run dev"\n';
const SPEC = `_acceptance/${SLUG}/evidence/runner/e4.spec.ts`;
const baoCaoSpec = ['# Evidence Report', '', '## Evidence', '', '- eval: E1', '  verifier: config:executors.test.k1', '- eval: E4', `  verifier: ${SPEC}`, ''].join('\n');
const dongVerifierE4 = rep => { const ds = String(rep).split('\n'); const i = ds.findIndex(l => /^- eval: E4\s*$/.test(l)); return i < 0 ? null : (ds.slice(i + 1).find(l => /^\s+verifier:/.test(l)) || '').trim(); };
test('XG-7 eval ui-check thiếu ref lấy config:dev_server.start làm verifier', async () => {
  let hang = 0;
  const EC = createRequire(import.meta.url)(path.join(AG('moi'), 'lib', 'evidence-core.cjs'));
  // (a) kho khai dev_server.start
  const da = kho({ evalThem: UI_E4(), cfgThem: CFG_DEV });
  const sa = s4Args('moi', da);
  assert.equal(sa.code, 0, sa.stderr);
  assert.equal(sa.args.evals.find(e => e.id === 'E4').ref, 'config:dev_server.start', '(a) ref của E4');
  const ca = await cham('moi', null, sa.args, { report: baoCaoSpec });
  assert.equal(dongVerifierE4(ca.res.report), 'verifier: config:dev_server.start', `(a) dòng verifier — ${dongVerifierE4(ca.res.report)}`);
  const cfgP = path.join(da, '_acceptance', 'config.yaml'), cfgT = readFileSync(cfgP, 'utf8');
  assert.equal(EC.isAuthenticVerifier('config:dev_server.start', WS(da), cfgP, cfgT).ok, true, '(a) bên đọc nhận config:dev_server.start');
  assert.equal(EC.isAuthenticVerifier(SPEC, WS(da), cfgP, cfgT).ok, false, '(a) đối chứng: bên đọc từ chối đường dẫn spec');
  hang += 1;
  // (b) kho không khai dev_server.start
  const db = kho({ evalThem: UI_E4(), cfgThem: CFG_UI });
  const sb = s4Args('moi', db);
  assert.equal(sb.code, 0, sb.stderr);
  assert.equal(sb.args.evals.find(e => e.id === 'E4').ref, undefined, '(b) không có ref');
  assert.equal(sb.stderr.split('\n').filter(l => l.includes('E4') && l.includes('ref:')).length, 1, `(b) một dòng cảnh báo — ${sb.stderr}`);
  assert.ok(sb.stderr.includes('cách khai: thêm `ref: config:<khoá lệnh>` vào eval, hoặc khai dev_server.start trong _acceptance/config.yaml'), `(b) cảnh báo phải kèm cách khai — ${sb.stderr}`);
  // làm đúng theo cách khai ấy: hết cảnh báo, và bên đọc nhận
  const db2 = kho({ evalThem: UI_E4('    ref: config:executors.test.k1'), cfgThem: CFG_UI });
  const sb2 = s4Args('moi', db2);
  assert.equal(sb2.args.evals.find(e => e.id === 'E4').ref, 'config:executors.test.k1');
  assert.ok(!/E4.*không có ref:/.test(sb2.stderr), '(b) khai theo hướng dẫn thì hết cảnh báo');
  const cfgB = path.join(db2, '_acceptance/config.yaml');
  assert.equal(EC.isAuthenticVerifier('config:executors.test.k1', WS(db2), cfgB, readFileSync(cfgB, 'utf8')).ok, true, '(b) bên đọc nhận ref theo hướng dẫn');
  hang += 1;
  // (c) eval tự khai ref một tệp có thật
  const dc = kho({ evalThem: UI_E4('    ref: tests/e2e/e4.sh'), cfgThem: CFG_DEV, truocCommit: x => W(x, 'tests/e2e/e4.sh', 'echo 4\n') });
  const sc = s4Args('moi', dc);
  assert.equal(sc.code, 0, sc.stderr);
  assert.equal(sc.args.evals.find(e => e.id === 'E4').ref, 'tests/e2e/e4.sh', '(c) ref tự khai giữ nguyên');
  hang += 1;
  // Chiều đỏ: bản trước vòng không chốt ref, báo cáo giữ đường dẫn spec
  const ga = kho({ evalThem: UI_E4(), cfgThem: CFG_DEV });
  const sg = s4Args('goc', ga);
  assert.equal(sg.args.evals.find(e => e.id === 'E4').ref, undefined, 'bản trước vòng: E4 không có ref');
  assert.equal(dongVerifierE4((await cham('goc', null, sg.args, { report: baoCaoSpec })).res.report), `verifier: ${SPEC}`, 'bản trước vòng: báo cáo giữ đường dẫn spec');
  assert.equal(hang, 3);
  console.log(`${hang}/3 hàng`);
});

// ═════ Tệp lạ trong evidence/ của hồ sơ (AC-8) ═══════════════════════════════════════════════════════════════
const TV = goi => path.join(GOI[goi], 'feature-loop', 'scripts', 'thuoc-vat.mjs');
const thuocVat = (goi, d) => spawnSync(process.execPath, [TV(goi), '--root', d, '--slug', SLUG, '--ag-root', AG(goi), '--write'], { encoding: 'utf8' });
const EVD = `_acceptance/${SLUG}/evidence`;
const dongLa = d => dongSo(d).filter(o => o.kind === 'tep-la-ho-so');
const stderrLa = r => r.stderr.split('\n').filter(l => l.includes('tep la trong ho so'));
// Lượt chấm có eval ui-check mà tác tử giả lưu khung vào chỗ tạm theo đề bài; lời gọi chép chạy NGUYÊN VĂN lệnh kit sinh.
const uiThat = () => ({ tuy: c => {
  if (c.label.startsWith('ui:') || c.label.startsWith('ui-check:')) {
    const p = String(c.prompt);
    const tao = p.match(/TRUOC khi luu, chay nguyen van `([^`]+)`/);
    const tam = (p.match(/luu vao thu muc tam (\S+) —/) || [])[1];
    if (tao) execFileSync('bash', ['-c', tao[1]], { stdio: 'ignore' });
    const p1 = `${tam}/E4-step1.png`;
    writeFileSync(p1, 'KHUNG-E4');
    return { exitCode: 0, outputTail: `asserted\nframes: ${p1}`, runId: '', cannotRun: false, screenshotPath: p1, observed: 'thay x', networkObserved: 'clean' };
  }
  if (c.label.startsWith('chep-anh:')) {
    const p = String(c.prompt), a = p.indexOf('<<<AGK-CHEP-ANH\n'), b = p.indexOf('\nAGK-CHEP-ANH>>>');
    return { dauRa: execFileSync('bash', ['-c', p.slice(a + '<<<AGK-CHEP-ANH\n'.length, b)], { encoding: 'utf8' }) };
  }
  return undefined;
} });
test('XG-8 thuoc-vat gọi tên tệp lạ trong evidence/ của hồ sơ', async () => {
  let hang = 0;
  // (d) không ghi gì → im; mã thoát làm mốc cho các hàng khác
  const dd = kho(); s4Args('moi', dd);
  const rd = thuocVat('moi', dd);
  assert.equal(dongLa(dd).length, 0, '(d) không dòng sổ'); assert.equal(stderrLa(rd).length, 0, '(d) không dòng stderr');
  // (a) tệp lạ ghi sau khi sinh tham số
  const da = kho(); s4Args('moi', da);
  W(da, `${EVD}/runner/e4.spec.ts`, 'test()\n');
  const ra = thuocVat('moi', da);
  assert.equal(ra.status, rd.status, `(a) mã thoát bằng hàng (d) — ${ra.stderr.slice(-300)}`);
  const la = stderrLa(ra);
  assert.equal(la.length, 1, `(a) một dòng stderr — ${ra.stderr}`);
  assert.ok(la[0].includes(`${EVD}/runner/e4.spec.ts`) && la[0].includes('.acceptance-runs/'), `(a) dòng stderr — ${la[0]}`);
  assert.equal(dongLa(da).length, 1, '(a) đúng một dòng sổ');
  assert.deepEqual([...dongLa(da)[0].tep], [`${EVD}/runner/e4.spec.ts`]);
  hang += 1;
  // (b) tệp trùng từng byte với một tệp ở chỗ tạm s4-ui của lượt → im
  const db = kho(); const sb = s4Args('moi', db);
  W(db, `.acceptance-runs/${SLUG}/s4-ui/${String(sb.args.invokedAt).replace(/\D/g, '')}/E4-step1.png`, 'KHUNG');
  W(db, `${EVD}/E4-step1.png`, 'KHUNG');
  const rb = thuocVat('moi', db);
  assert.equal(dongLa(db).length, 0, '(b) không dòng sổ'); assert.equal(stderrLa(rb).length, 0, '(b) không dòng stderr');
  hang += 1;
  // (c) tệp có sẵn trước khi sinh tham số → im
  const dc = kho({ truocCommit: x => W(x, `${EVD}/E1-step1.png`, 'CU') }); s4Args('moi', dc);
  const rc = thuocVat('moi', dc);
  assert.equal(dongLa(dc).length, 0, '(c) không dòng sổ'); assert.equal(stderrLa(rc).length, 0, '(c) không dòng stderr');
  hang += 1;
  hang += 1;   // (d) đã kiểm ở đầu ca
  // Hàng năm: tệp tham số đời cũ không có khoá ảnh chụp evidence → im, không lỗi
  const d5 = kho(); s4Args('moi', d5);
  const ap = path.join(WS(d5), 's4-args.json'), a5 = JSON.parse(readFileSync(ap, 'utf8'));
  delete a5.cayChup.hoSo; writeFileSync(ap, JSON.stringify(a5));
  W(d5, `${EVD}/runner/e4.spec.ts`, 'test()\n');
  const r5 = thuocVat('moi', d5);
  assert.equal(r5.status, rd.status, `hàng năm: mã thoát — ${r5.stderr.slice(-300)}`);
  assert.equal(dongLa(d5).length, 0, 'hàng năm: không dòng sổ'); assert.equal(stderrLa(r5).length, 0, 'hàng năm: không dòng stderr');
  hang += 1;
  // Hàng sáu: lượt chấm thật có ui-check — khung kit tự chép vào evidence/ không bị gọi tên; tệp ghi tay thì bị
  const d6 = kho({ evalThem: UI_E4(), cfgThem: CFG_DEV });
  const s6 = s4Args('moi', d6);
  assert.equal(s6.code, 0, s6.stderr);
  const c6 = await cham('moi', d6, s6.args, uiThat());
  assert.ok(c6.calls.some(c => c.label.startsWith('chep-anh:')), 'hàng sáu: lượt chấm phải gọi bước chép khung');
  assert.equal(readFileSync(path.join(d6, EVD, 'E4-step1.png'), 'utf8'), 'KHUNG-E4', 'hàng sáu: khung đã vào evidence/');
  const r6 = thuocVat('moi', d6);
  assert.equal(dongLa(d6).length, 0, 'hàng sáu: khung do kit chép không bị gọi tên'); assert.equal(stderrLa(r6).length, 0, `hàng sáu: stderr — ${r6.stderr}`);
  W(d6, `${EVD}/ghi-tay.txt`, 'tay\n');
  const r6b = thuocVat('moi', d6);
  assert.equal(dongLa(d6).length, 1, `hàng sáu đối chứng: đúng một dòng — ${r6b.stderr}`);
  assert.deepEqual([...dongLa(d6)[0].tep], [`${EVD}/ghi-tay.txt`], 'hàng sáu đối chứng: chỉ nêu tệp ghi tay');
  hang += 1;
  // Hàng bảy: dòng tep-la-ho-so không đổi kết luận của recheck-evidence và cạnh gãy
  const d7 = kho();
  const l7 = await lan('moi', d7);
  const r7 = recheck('moi', d7), g7 = canh('moi', d7, l7.res.verdict);
  assert.equal(r7.code, 0, `hàng bảy đối chứng dương: hồ sơ phải qua recheck — ${r7.out.slice(-300)}`);
  appendFileSync(path.join(WS(d7), 'run-log.jsonl'), JSON.stringify({ kind: 'tep-la-ho-so', ts: '2026-12-21T00:00:00Z', round: 1, luot_ts: l7.args.invokedAt, tep: [`${EVD}/x.spec.ts`] }) + '\n');
  const r7b = recheck('moi', d7);
  assert.equal(r7b.code, r7.code); assert.equal(r7b.vi, r7.vi);
  assert.equal(canh('moi', d7, l7.res.verdict), g7, 'hàng bảy: trạng thái cạnh gãy');
  hang += 1;
  // Chiều đỏ: bản trước vòng im ở hàng (a)
  const ga = kho(); s4Args('goc', ga);
  W(ga, `${EVD}/runner/e4.spec.ts`, 'test()\n');
  const rga = thuocVat('goc', ga);
  assert.equal(stderrLa(rga).length + dongLa(ga).length, 0, 'bản trước vòng (a): không ai gọi tên tệp lạ');
  assert.equal(hang, 7);
  console.log(`${hang}/7 hàng`);
});

test('XG-RF-5 hồ sơ chưa có evidence/ lúc sinh tham số — tệp xuất hiện sau vẫn bị gọi tên', async () => {
  const d = kho();
  assert.ok(!existsSync(path.join(d, EVD)), 'đầu ca: hồ sơ chưa có evidence/');
  const s = s4Args('moi', d);
  assert.equal(JSON.stringify((s.args.cayChup || {}).hoSo), '[]', 'ảnh chụp rỗng');
  W(d, `${EVD}/moi.png`, 'x');
  thuocVat('moi', d);
  assert.deepEqual([...(dongLa(d)[0] || { tep: [] }).tep], [`${EVD}/moi.png`]);
});

// ═════ Mục nặng trong hợp đồng của lần bị chặn (AC-11) ═════════════════════════════════════════════════════════
const MUC_SOT = { file: 'src/b.js', line: 2, title: 'muc ma buoc phan loai bo sot', severity: 'medium', detail: 'bo sot', source: 'bugs' };
// Như timLoi, nhưng bước phân loại không bao giờ trả MUC_SOT (kể cả ở lần hỏi lại) — ca «phân loại trả thiếu một mục».
const timLoiSot = (f, { refuterChet = false } = {}) => {
  const g = timLoi(f, MUC_SOT);
  return { ...g, triage: c => { const r = g.triage(c); return { ...r, triaged: r.triaged.filter(x => x.title !== MUC_SOT.title) }; }, ...(refuterChet ? { refute: () => null } : {}) };
};
test('XG-11 mục nặng trong hợp đồng của lần bị chặn không rơi khi bước phân loại trả thiếu', async () => {
  let hang = 0;
  const f = MUC('high');
  // Lần bị chặn: bước phân loại hỏng một phần, mục nặng đã gắn AC-1 — dòng sổ là vật bên đọc nhận
  const kiemLanChan = (d, r, chuaKiem) => {
    assert.equal(r.res.verdict, 'BLOCKED'); assert.equal(r.res.triageFailed, true, 'lần bị chặn phải có bước phân loại trả thiếu');
    const ds = dongSo(d).filter(o => o.kind === 'finding' && o.title === f.title);
    assert.equal(ds.length, 1);
    assert.deepEqual([ds[0].inContract, ds[0].severity, ds[0].unverified === true], [true, 'high', chuaKiem], 'dòng sổ của mục nặng ở lần bị chặn');
  };
  const kiemReject = (r, luot, nhan) => {
    assert.equal(r.args.round, luot);
    assert.equal(r.res.verdict, 'REJECT', `${nhan} verdict`);
    const k = khoiTrong(r.res.findings);
    assert.equal(k.split(f.title).length - 1, 1, `${nhan} khối «Trong hợp đồng» phải có đúng một mục — ${k}`);
    assert.ok(k.includes(' · high · AC: AC-1'), `${nhan} khối phải in mức nặng và AC — ${k}`);
    const ds = dongFinding(r.res).filter(o => o.title === f.title);
    assert.equal(ds.length, 1, `${nhan} số dòng finding của mục`);
    assert.deepEqual([ds[0].inContract, ds[0].acRef, ds[0].severity, ds[0].carried_from_round], [true, 'AC-1', 'high', luot]);
    assert.equal(JSON.stringify(r.res.rejectFindings.map(x => x.title)), JSON.stringify([f.title]), `${nhan} danh sách máy phải sửa`);
    assert.equal(goiPhanLoai(r.calls).filter(c => String(c.prompt).includes(f.title)).length, 0, `${nhan} không phân loại hay bác bỏ lại mục`);
  };
  // (a) lượt 1; kèm một lần thử lại mà bước phân loại của chính nó hỏng: mục nặng mang sang vẫn kéo REJECT
  for (const o of [{}, { ...timLoi({ ...MUC(), file: 'src/c.js', title: 'mot loi khac han' }), triage: () => null }]) {
    const d = kho();
    kiemLanChan(d, await lan('moi', d, [], { 2: 'chet' }, timLoiSot(f)), false);
    const r = await lan('moi', d, [], {}, o);
    assert.equal(r.res.triageFailed, Boolean(o.triage));
    kiemReject(r, 1, `(a)${o.triage ? ' phân loại của lần thử lại hỏng' : ''}`);
  }
  hang += 1;
  // (b) lượt 2 với --carry-anchor
  const db = kho();
  const b1 = await lan('moi', db, [], { 1: 'do' });
  W(db, 'src/a.js', '// a v2\n'); commitAll(db, 'sua a');
  kiemLanChan(db, await lan('moi', db, ['--carry-anchor', b1.sha], { 1: 'chet' }, timLoiSot(f)), false);
  kiemReject(await lan('moi', db, ['--carry-anchor', b1.sha]), 2, '(b)');
  hang += 1;
  // (c) chiều im: tác tử bác bỏ chết → mục chưa ai xác nhận, không mang, không kéo phán quyết
  const dc = kho();
  kiemLanChan(dc, await lan('moi', dc, [], { 2: 'chet' }, timLoiSot(f, { refuterChet: true })), true);
  const c2 = await lan('moi', dc);
  assert.ok(!(c2.args.carriedFindings || []).some(x => x.title === f.title), '(c) mục chưa qua bác bỏ không được mang');
  assert.equal(c2.res.verdict, 'PASS', '(c) verdict');
  hang += 1;
  // (d) chiều im: lượt 1 REJECT vì mục nặng, sửa, lượt 2 thường → không mang mục trong hợp đồng, bằng bản trước vòng
  const dd = kho();
  const d1 = await lan('moi', dd, [], {}, timLoi(f, MUC_NGOAI));
  assert.equal(d1.res.verdict, 'REJECT', '(d) mục nặng tươi kéo REJECT');
  W(dd, 'src/a.js', '// a v2\n'); commitAll(dd, 'sua a');
  const sm = s4Args('moi', dd, ['--carry-anchor', d1.sha]), sg = s4Args('goc', dd, ['--carry-anchor', d1.sha]);
  assert.equal(JSON.stringify((sm.args.carriedFindings || []).map(x => x.title)), JSON.stringify([MUC_NGOAI.title]), '(d) chỉ mục ngoài hợp đồng được mang');
  assert.equal(JSON.stringify(sm.args.carriedFindings), JSON.stringify(sg.args.carriedFindings), '(d) bằng bản trước vòng');
  hang += 1;
  // Chiều đỏ: bản trước vòng ra PASS ở hàng (a)
  const ga = kho();
  await lan('goc', ga, [], { 2: 'chet' }, timLoiSot(f));
  assert.equal((await lan('goc', ga)).res.verdict, 'PASS', 'bản trước vòng (a): mục nặng rơi, lượt ra PASS');
  assert.equal(hang, 4);
  console.log(`${hang}/4 hàng`);
});

// ═════ Lệnh của eval đổi trong cấu hình (AC-10) ═══════════════════════════════════════════════════════════════
const doiCauHinh = (d, cu, moi) => { const f = path.join(d, '_acceptance/config.yaml'); const t = readFileSync(f, 'utf8'); assert.equal(t.split(cu).length, 2, `mốc «${cu}» phải có đúng một chỗ trong cấu hình`); writeFileSync(f, t.replace(cu, moi)); commitAll(d, 'doi cau hinh'); };
// Ba đường mang sang. `truoc` dựng kho tới ngay trước lúc sinh tham số và trả cờ của lần ấy; `khac` = các eval xanh khác
// phải được mang (đối chứng dương cùng lần chạy). E3 xanh ở lượt 1 trên cả ba đường.
const KHO_10 = () => kho({ cfgThem: '    kx: "echo 7"\n' });
const DUONG_10 = [
  { nhan: 'thử lại lượt 1', luot: 1, khac: ['E1'], truoc: async (goi, d) => { assert.equal((await lan(goi, d, [], { 2: 'chet' })).res.verdict, 'BLOCKED'); return []; } },
  { nhan: 'thử lại lượt 2', luot: 2, khac: ['E2'], truoc: async (goi, d) => {
    const l1 = await lan(goi, d, [], { 1: 'do' });
    W(d, 'src/a.js', '// a v2\n'); commitAll(d, 'sua a');
    const l2 = await lan(goi, d, ['--carry-anchor', l1.sha], { 1: 'chet' });
    assert.ok(l2.res.verdict === 'BLOCKED' && idsMang(l2.args).includes('E3'), 'lần bị chặn của lượt 2 phải mang E3 từ lượt 1');
    return ['--carry-anchor', l1.sha];
  } },
  { nhan: 'lượt 2 thường', luot: 2, khac: ['E2'], truoc: async (goi, d) => {
    const l1 = await lan(goi, d, [], { 1: 'do' });
    W(d, 'src/a.js', '// a v2\n'); commitAll(d, 'sua a');
    return ['--carry-anchor', l1.sha];
  } },
];
test('XG-10 lệnh của eval đổi trong cấu hình thì chạy lại, cấu hình đổi chỗ khác thì vẫn mang', async () => {
  let hang = 0;
  // (a) (b) (c): khoá của E3 đổi từ «echo 3» sang «echo 9»
  for (const g of DUONG_10) {
    const d = KHO_10();
    const co = await g.truoc('moi', d);
    assert.deepEqual(idsMang(s4Args('moi', d, co).args), [...g.khac, 'E3'], `${g.nhan}: đối chứng dương trước khi đổi lệnh`);
    doiCauHinh(d, '"echo 3"', '"echo 9"');
    const r = await lan('moi', d, co);
    assert.equal(r.args.round, g.luot);
    assert.deepEqual(idsMang(r.args), g.khac, `${g.nhan}: E3 không được mang — ${r.stderr}`);
    assert.ok(r.stderr.includes('s4-args: E3 không mang sang — lệnh đổi so với lượt gốc r1: «echo 3» → «echo 9»'), `${g.nhan}: lý do — ${r.stderr}`);
    assert.ok(lenhEvalGoi(r.calls).includes('echo 9'), `${g.nhan}: lượt chấm phải gọi lệnh mới — ${lenhEvalGoi(r.calls)}`);
    hang += 1;
  }
  // (d) chiều im: khoá không eval nào trỏ đổi → E3 vẫn được mang ở cả ba đường
  for (const g of DUONG_10) {
    const d = KHO_10();
    const co = await g.truoc('moi', d);
    doiCauHinh(d, '"echo 7"', '"echo 8"');
    const r = await lan('moi', d, co);
    assert.deepEqual(idsMang(r.args), [...g.khac, 'E3'], `(d) ${g.nhan} — ${r.stderr}`);
    assert.ok(!lenhEvalGoi(r.calls).includes('echo 3'), `(d) ${g.nhan}: không gọi lại lệnh của E3`);
  }
  // eval ui-check có khai cmd: sổ ghi nhãn «ui-check:E4», không phải lệnh — không bị đọc thành «lệnh đổi»
  const du = kho({ evalThem: UI_E4('    cmd: config:executors.test.k3'), cfgThem: CFG_UI });
  await lan('moi', du, [], { 2: 'chet' });
  const su = s4Args('moi', du);
  assert.deepEqual(idsMang(su.args), ['E1', 'E3', 'E4'], `(d) ui-check có cmd — ${su.stderr}`);
  hang += 1;
  // (e) dòng sổ lượt GỐC của E3 không ghi lệnh (dòng mang sang ở lượt 2 vẫn có) → chạy lại, lý do có tên
  for (const g of DUONG_10) {
    const d = KHO_10();
    const co = await g.truoc('moi', d);
    const rl = path.join(WS(d), 'run-log.jsonl');
    let bo = 0;
    writeFileSync(rl, readFileSync(rl, 'utf8').split('\n').map(l => { if (!l) return l; const o = JSON.parse(l); if (o.evalId !== 'E3' || o.kind || typeof o.carried_from_round === 'number') return l; bo += 1; delete o.cmd; return JSON.stringify(o); }).join('\n'));
    assert.equal(bo, 1, `(e) ${g.nhan}: đúng một dòng gốc của E3 bị bỏ lệnh`);
    commitAll(d, 'so thieu lenh');
    const s = s4Args('moi', d, co);
    assert.deepEqual(idsMang(s.args), g.khac, `(e) ${g.nhan} — ${s.stderr}`);
    assert.ok(s.stderr.includes('s4-args: E3 không mang sang — dòng lượt gốc r1 không ghi lệnh'), `(e) ${g.nhan}: lý do — ${s.stderr}`);
  }
  hang += 1;
  // Chiều đỏ: bản trước vòng, lượt 2 thường — mang E3 và ra PASS mà không gọi lệnh mới
  const dg = KHO_10();
  const cog = await DUONG_10[2].truoc('goc', dg);
  doiCauHinh(dg, '"echo 3"', '"echo 9"');
  const rg = await lan('goc', dg, cog);
  assert.ok(idsMang(rg.args).includes('E3') && rg.res.verdict === 'PASS' && !lenhEvalGoi(rg.calls).includes('echo 9'), 'bản trước vòng: E3 mang sang, PASS không gọi lệnh mới');
  assert.equal(hang, 5);
  console.log(`${hang}/5 hàng`);
});

// ═════ Chiều im trên kho không dính sự cố (AC-9) ═══════════════════════════════════════════════════════════════
const KHOA_SO = ['round', 'evals', 'carriedEvals', 'carriedFindings', 'carriedSuites'];
const chieuArgs = a => JSON.stringify(KHOA_SO.map(k => [k, a[k] === undefined ? null : a[k]]));
const dongEvalSach = res => res.runLog.map(l => JSON.parse(l)).filter(o => o.evalId && !o.kind).map(({ ts, run_id, ...r }) => r);
async function soHaiBan(d, co, nhan) {
  const m = s4Args('moi', d, co), g = s4Args('goc', d, co);
  assert.equal(m.code, 0, `${nhan} moi: ${m.stderr.slice(-300)}`); assert.equal(g.code, 0, `${nhan} goc: ${g.stderr.slice(-300)}`);
  assert.equal(chieuArgs(m.args), chieuArgs(g.args), `${nhan}: tham số lệch giữa hai bản`);
  return { m, g };
}
test('XG-9 chiều im — ba kho không dính sự cố cho cùng tham số và cùng kết quả ở hai bản', async () => {
  let so = 0;
  const chamHai = async (d, m, g, nhan) => {
    const cm = await cham('moi', null, m.args), cg = await cham('goc', null, g.args);
    assert.equal(cm.res.verdict, cg.res.verdict, `${nhan}: verdict`);
    assert.equal(JSON.stringify(dongEvalSach(cm.res)), JSON.stringify(dongEvalSach(cg.res)), `${nhan}: dòng eval của sổ`);
  };
  // (a) lượt 1 lần đầu
  const da = kho({ suitePaths: 'src/s.js' });
  const a = await soHaiBan(da, [], '(a)');
  await chamHai(da, a.m, a.g, '(a)');
  so += 1;
  // (b) lượt 2 sau REJECT, mốc = commit lượt 1
  const db = kho({ suitePaths: 'src/s.js' });
  const b1 = await lan('moi', db, [], { 1: 'do' }, timLoi(null, MUC_NGOAI));
  assert.equal(b1.res.verdict, 'REJECT');
  W(db, 'src/a.js', '// a v2\n'); commitAll(db, 'sua a');
  const b = await soHaiBan(db, ['--carry-anchor', b1.sha], '(b)');
  assert.ok(idsMang(b.m.args).length > 0 && (b.m.args.carriedSuites || []).length > 0 && (b.m.args.carriedFindings || []).length > 0, '(b) kho phải có eval, bộ test VÀ mục để mang — phép so không mù');
  await chamHai(db, b.m, b.g, '(b)');
  so += 1;
  // (c) sổ không có dòng round-tally, dòng eval thiếu sha
  const dc = kho({ truocCommit: x => {
    W(x, `_acceptance/${SLUG}/run-log.jsonl`, ['E1', 'E2', 'E3'].map((id, i) => JSON.stringify({ ts: '2026-12-01T00:00:00Z', round: 1, evalId: id, run_id: `rid-cu-${i}`, exit_code: 0, cmd: `echo ${i + 1}` })).join('\n') + '\n');
    W(x, `_acceptance/${SLUG}/evidence-report.md`, '# r\n\n## Iterations\n\n- Round 1: REJECT\n');
  } });
  const c = await soHaiBan(dc, ['--carry-anchor', git(dc, 'rev-parse', 'HEAD~1')], '(c)');
  assert.equal(c.m.args.round, 2);
  assert.equal(idsMang(c.m.args).length, 0, '(c) bản sau không mang'); assert.equal(idsMang(c.g.args).length, 0, '(c) bản trước không mang');
  so += 1;
  // Đối chứng dương: kho của XG-3 hàng (a) — cùng phép so phải KHÁC giữa hai bản
  const dx = kho();
  await lan('moi', dx, [], { 2: 'chet' });
  assert.notEqual(chieuArgs(s4Args('moi', dx).args), chieuArgs(s4Args('goc', dx).args), 'đối chứng: phép so phải thấy hai bản khác nhau trên kho dính sự cố');
  assert.equal(so, 3);
  console.log(`${so}/3 kho`);
});
