// luot-cham-khong-xanh-gia.test.mjs — hồ sơ luot-cham-khong-xanh-gia (bản rút gọn 21/12: AC-3, 4, 6, 9, 10, 11). Tên ca =
// «XG-<n> <tên>» theo AC-n. Lượt chấm chạy acceptance-verify.js THẬT qua harness với tác tử đóng hộp; s4-args.mjs chạy
// bản thật bằng tiến trình con trên kho git mã sinh. «Bản trước vòng» = TRỌN thư mục plugins/ của main ở sha `GOC` (git
// archive), không chép danh sách tệp tay. Mang eval ở lần thử lại cần `--carry-anchor` là sha của lần bị chặn (`neo`).
// Mỗi ma trận viết trước: số hàng in ra bằng số hàng khai. Chạy:
//   node --test --test-reporter=tap tests/workflows/luot-cham-khong-xanh-gia.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, appendFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runWorkflow } from './harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..');
const TMP = mkdtempSync(path.join(tmpdir(), 'xg-'));
const SLUG = 'demo';

// ── Bản trước vòng: plugins/ trọn thư mục của `main` ngay trước vòng (đã có hồ sơ va-loi-luot-cham-issue-156) ─────
const GOC = 'b51865e5a';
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

// ═════ Mang sang theo lần chấm (AC-3, AC-4) ═══════════════════════════════════════════════════════════════════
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
async function lan(goi, d, co = [], hong = {}, o = {}, { khongCommit = false } = {}) {
  const s = s4Args(goi, d, co);
  assert.equal(s.code, 0, `s4-args (${goi}) thoát ${s.code}: ${s.stderr.split('\n').filter(Boolean).slice(-2).join(' | ')}`);
  const rid = new Map();
  const c = await cham(goi, d, s.args, { may: mayEcho(hong, rid), report: baoCaoDongHop(s.args, rid), ...o });
  writeFileSync(path.join(WS(d), 'evidence-report.md'), c.res.report);
  if (!khongCommit) commitAll(d, `so luot ${s.args.round}`);
  return { args: s.args, stderr: s.stderr, res: c.res, calls: c.calls, rid, sha: s.args.invokedSha };
}
const idsMang = a => (a.carriedEvals || []).map(x => x.id).sort();
const lenhEvalGoi = calls => calls.filter(c => /^machine:echo \d\b/.test(c.label)).map(c => c.label.slice('machine:'.length)).sort();
const dongSo = d => readFileSync(path.join(WS(d), 'run-log.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
// Lối kit khuyên ở lần thử lại: khai sha của lần bị chặn.
const neo = l => ['--carry-anchor', l.sha];
const themVaoE1 = dong => x => { const f = path.join(WS(x), 'evals.yaml'); const t = readFileSync(f, 'utf8'); const m = '    paths: [src/a.js]\n'; assert.ok(t.includes(m)); writeFileSync(f, t.replace(m, m + dong + '\n')); };
// Kho có E1 khai `runs: 5` đạt `dat`/5 và E2 không chạy được — lần chấm bị chặn vì hạ tầng.
function khoDat(dat) {
  const goc = mayEcho({ 2: 'chet' });
  const dem = { goi: 0 };
  const may = c => { const r = goc(c); if (!/^machine:echo 1\b/.test(c.label)) return r; dem.goi += 1; return dem.goi > dat ? { ...r, exitCode: 1, outputTail: 'do\n__EXIT=1' } : r; };
  return { d: kho({ truocCommit: themVaoE1('    runs: 5') }), o: { may }, dem };
}
// Dòng sổ `thuoc-vat --write` ghi khi tác tử chấm đã đổi cây giữa lần chấm.
function ghiCayDoi(d, l) {
  const tally = l.res.runLog.map(x => JSON.parse(x)).filter(x => x.kind === 'round-tally').pop();
  appendFileSync(path.join(WS(d), 'run-log.jsonl'), JSON.stringify({ kind: 'cay-doi', ts: tally.ts, round: l.args.round, luot_ts: tally.ts, sha: l.sha, tep: [], commit: [], moi: [] }) + '\n');
  commitAll(d, 'cay doi');
}
const LY_DO_CAY = r => `lần chấm lượt ${r} có nhãn cây đổi trong lượt chấm`;

test('XG-3 kết quả không chắc của lần bị chặn không được mang sang', async () => {
  let hang = 0;
  // (a) E1 đạt 4/5; đối chứng dương: đạt 5/5 thì mang
  for (const dat of [5, 4]) {
    const { d, o, dem } = khoDat(dat);
    const k1 = await lan('moi', d, [], {}, o);
    assert.equal(k1.res.verdict, 'BLOCKED'); assert.equal(dem.goi, 5, '(a) E1 phải chạy năm lần');
    const dong = dongSo(d).filter(x => x.evalId === 'E1' && !x.kind).pop();
    assert.deepEqual([dong.exit_code, dong.runs, dong.passes], [0, 5, dat], '(a) dòng sổ của E1');
    const s = s4Args('moi', d, neo(k1));
    assert.equal(s.args.round, 1);
    assert.deepEqual(idsMang(s.args), dat === 5 ? ['E1', 'E3'] : ['E3'], `(a) đạt ${dat}/5 — ${s.stderr}`);
    if (dat === 5) continue;
    assert.ok(s.stderr.includes('s4-args: E1 không mang sang — lần bị chặn đạt 4/5 lần, không phải xanh'), `(a) lý do — ${s.stderr}`);
    const r = await lan('moi', d, neo(k1));
    assert.deepEqual([...new Set(lenhEvalGoi(r.calls).map(x => x.slice(0, 6)))], ['echo 1', 'echo 2'], '(a) lần thử lại phải gọi lệnh của E1, không gọi lệnh của E3');
  }
  hang += 1;
  // (b) lần chấm có nhãn cây đổi · (c) đối chứng: cùng kho, không có dòng cay-doi. Hai dạng: lần bị chặn và lần xanh trọn.
  const dang = [{ hong: { 2: 'chet' }, mang: ['E1', 'E3'] }, { hong: {}, mang: ['E1', 'E2', 'E3'] }];
  for (const x of dang) {
    const d = kho();
    const l1 = await lan('moi', d, [], x.hong);
    const c = s4Args('moi', d, neo(l1));
    assert.deepEqual(idsMang(c.args), x.mang, `(c) đối chứng dương — ${c.stderr}`);
    ghiCayDoi(d, l1);
    const b = s4Args('moi', d, neo(l1));
    assert.equal(b.code, 0, b.stderr); assert.equal(b.args.round, 1, '(b) cây đổi thì thử lại cùng lượt');
    assert.deepEqual(idsMang(b.args), [], `(b) carriedEvals — ${b.stderr}`);
    for (const id of ['E1', 'E3']) assert.ok(b.stderr.includes(`s4-args: ${id} không mang sang — ${LY_DO_CAY(1)}`), `(b) lý do của ${id} — ${b.stderr}`);
    assert.deepEqual(lenhEvalGoi((await lan('moi', d, neo(l1))).calls), ['echo 1', 'echo 2', 'echo 3'], '(b) lần thử lại gọi lệnh của mọi eval');
  }
  hang += 2;
  // Chiều đỏ: bản trước vòng (a) mang E1, (b) mang cả ba
  const g = khoDat(4);
  const g1 = await lan('goc', g.d, [], {}, g.o);
  assert.deepEqual(idsMang(s4Args('goc', g.d, neo(g1)).args), ['E1', 'E3'], 'bản trước vòng (a): mang E1 đạt 4/5');
  const gb = kho(); const gb1 = await lan('goc', gb); ghiCayDoi(gb, gb1);
  assert.deepEqual(idsMang(s4Args('goc', gb, neo(gb1)).args), ['E1', 'E2', 'E3'], 'bản trước vòng (b): mang cả ba');
  assert.equal(hang, 3);
  console.log(`${hang}/3 hàng`);
});

const mangSuite = a => (a.carriedSuites || []).map(x => x.key);
test('XG-3 cùng luật cho eval khai carry_inputs, khoá bộ test và lượt sau', async () => {
  // E3 khai carry_inputs (đi nhánh băm) và kho có một khoá bộ test khai paths: cả hai đọc cùng một lần chấm
  const KH = { evalThem: '    carry_inputs: [src/c.js]', suitePaths: 'src/s.js' };
  const d = kho(KH);
  const l1 = await lan('moi', d, [], { 2: 'chet' });
  const c = s4Args('moi', d, neo(l1));
  assert.deepEqual([idsMang(c.args), mangSuite(c.args)], [['E1', 'E3'], ['executors.test.ks']], `đối chứng dương — ${c.stderr}`);
  ghiCayDoi(d, l1);
  const b = s4Args('moi', d, neo(l1));
  assert.deepEqual([idsMang(b.args), mangSuite(b.args)], [[], []], `cây đổi — ${b.stderr}`);
  for (const id of ['E3', 'executors.test.ks']) assert.ok(b.stderr.includes(`s4-args: ${id} không mang sang — ${LY_DO_CAY(1)}`), `lý do của ${id} — ${b.stderr}`);
  // E1 đạt 4/5 mà khai carry_inputs: nhánh băm cũng không nhận
  const goc = khoDat(4);
  const dk = kho({ truocCommit: themVaoE1('    runs: 5\n    carry_inputs: [src/a.js]') });
  const k1 = await lan('moi', dk, [], {}, goc.o);
  const ks = s4Args('moi', dk, neo(k1));
  assert.deepEqual(idsMang(ks.args), ['E3'], ks.stderr);
  assert.ok(ks.stderr.includes('s4-args: E1 không mang sang — lần bị chặn đạt 4/5 lần, không phải xanh'), ks.stderr);
  // Cây đổi ở lượt 2, sau khi lượt ấy mang E3 từ lượt 1: lần thử lại của lượt 2 không mang gì
  const d2 = kho();
  const r1 = await lan('moi', d2, [], { 1: 'do' });
  W(d2, 'src/a.js', '// a v2\n'); commitAll(d2, 'sua a');
  const r2 = await lan('moi', d2, neo(r1));
  assert.ok(idsMang(r2.args).includes('E3'));
  ghiCayDoi(d2, r2);
  const s2 = s4Args('moi', d2, neo(r2));
  assert.equal(s2.args.round, 2);
  assert.deepEqual(idsMang(s2.args), [], s2.stderr);
  assert.ok(s2.stderr.includes(`s4-args: E3 không mang sang — ${LY_DO_CAY(2)}`), s2.stderr);
});

test('XG-3 eval đạt không trọn ở lượt gốc rồi được mang vào lần bị chặn cũng chạy lại', async () => {
  for (const [dat, bam] of [[5, ''], [4, ''], [5, '\n    carry_inputs: [src/a.js]'], [4, '\n    carry_inputs: [src/a.js]']]) {
    const d = kho({ truocCommit: themVaoE1(`    runs: 5${bam}`) });
    const goc = mayEcho({ 2: 'do' });
    let goi = 0;
    const l1 = await lan('moi', d, [], {}, { may: c => { const r = goc(c); if (!/^machine:echo 1\b/.test(c.label)) return r; goi += 1; return goi > dat ? { ...r, exitCode: 1, outputTail: 'do\n__EXIT=1' } : r; } });
    assert.equal(l1.res.verdict, 'REJECT');
    W(d, 'src/b.js', '// b v2\n'); commitAll(d, 'sua b');
    const l2 = await lan('moi', d, neo(l1), { 2: 'chet' });
    assert.ok(l2.res.verdict === 'BLOCKED' && idsMang(l2.args).includes('E1'), 'lần bị chặn của lượt 2 mang E1 từ lượt 1');
    const s = s4Args('moi', d, neo(l2));
    assert.equal(s.args.round, 2);
    assert.deepEqual(idsMang(s.args), dat === 5 ? ['E1', 'E3'] : ['E3'], `đạt ${dat}/5 ở lượt gốc — ${s.stderr}`);
    if (dat === 4) assert.ok(s.stderr.includes('s4-args: E1 không mang sang — lượt gốc r1 đạt 4/5 lần, không phải xanh'), s.stderr);
  }
});

const TEN_DAU = 'src/tệp đơn.js';
const doiPathsE3 = x => { const f = path.join(WS(x), 'evals.yaml'); const t = readFileSync(f, 'utf8'); assert.ok(t.includes('paths: [src/c.js]')); writeFileSync(f, t.replace('paths: [src/c.js]', `paths: [src/c.js, "src/tệp*.js"]`)); W(x, TEN_DAU, '// c\n'); };
test('XG-4 tệp chưa commit và tệp tên có dấu tính là tệp đổi', async () => {
  // Mỗi hàng: sửa cây sau lần bị chặn của lượt 1; [mã, sửa, mang ở bản mới, tệp nêu trong lý do, mang ở bản trước vòng]
  const HANG = [
    ['a', d => { W(d, 'src/c.js', '// c do dang\n'); }, ['E1'], 'tệp src/c.js có thay đổi chưa commit', ['E1', 'E3']],
    ['b', d => { W(d, 'src/tệp mới.js', '// moi\n'); }, ['E1'], 'tệp src/tệp mới.js có thay đổi chưa commit', ['E1', 'E3']],
    ['c', d => { W(d, TEN_DAU, '// c v2\n'); return commitAll(d, 'sua tep co dau'); }, ['E1'], `tệp ${TEN_DAU} đổi sau sha gốc`, ['E1', 'E3']],
    ['d', d => { W(d, 'src/ngoai.js', '// ngoai moi paths\n'); }, ['E1', 'E3'], null, ['E1', 'E3']],
    ['e', d => { for (const t of ['run-log.jsonl', 'evidence-report.md']) appendFileSync(path.join(WS(d), t), '\n'); }, ['E1', 'E3'], null, ['E1', 'E3']],
  ];
  // Hàng (e) chỉ có nghĩa khi hai tệp ấy KHỚP paths của một eval: E3 khai cả thư mục hồ sơ.
  const khaiHoSo = x => { doiPathsE3(x); const f = path.join(WS(x), 'evals.yaml'); writeFileSync(f, readFileSync(f, 'utf8').replace('"src/tệp*.js"]', `"src/tệp*.js", "_acceptance/${SLUG}/*.jsonl", "_acceptance/${SLUG}/evidence-report.md"]`)); };
  let hang = 0;
  for (const [ma, sua, mang, lyDo, mangCu] of HANG) {
    // Lượt chấm commit sổ của nó: ở hàng (e) commit ấy là «tệp đổi» với E3, nên giữ sổ chưa commit như phiên thật.
    const d = kho({ truocCommit: ma === 'e' ? khaiHoSo : doiPathsE3 });
    const l1 = await lan('moi', d, [], { 2: 'chet' }, {}, { khongCommit: ma === 'e' });
    const truoc = s4Args('moi', d, neo(l1));
    assert.deepEqual(idsMang(truoc.args), ['E1', 'E3'], `(${ma}) đối chứng dương trước khi sửa — ${truoc.stderr}`);
    const moc = sua(d);
    // (c): mốc nằm ở chính commit đổi — phép so tính từ mốc không thấy tệp
    const co = moc ? ['--carry-anchor', moc] : neo(l1);
    const s = s4Args('moi', d, co);
    assert.deepEqual(idsMang(s.args), mang, `(${ma}) carriedEvals — ${s.stderr}`);
    if (lyDo) assert.ok(s.stderr.includes(`s4-args: E3 không mang sang — ${lyDo}`), `(${ma}) lý do — ${s.stderr}`);
    else assert.ok(!s.stderr.includes('E3 không mang sang'), `(${ma}) không được in lý do — ${s.stderr}`);
    assert.deepEqual(idsMang(s4Args('goc', d, co).args), mangCu, `(${ma}) bản trước vòng`);
    if (ma === 'a') assert.ok(lenhEvalGoi((await lan('moi', d, co)).calls).includes('echo 3'), '(a) lần thử lại phải gọi lệnh của E3');
    hang += 1;
  }
  assert.equal(hang, 5);
  console.log(`${hang}/5 hàng`);
});

test('XG-4 lượt thường với --carry-anchor theo cùng luật', async () => {
  const d = kho({ truocCommit: doiPathsE3 });
  const l1 = await lan('moi', d, [], { 1: 'do' });
  W(d, 'src/a.js', '// a v2\n'); commitAll(d, 'sua a');
  assert.deepEqual(idsMang(s4Args('moi', d, neo(l1)).args), ['E2', 'E3'], 'đối chứng dương: cây sạch');
  W(d, 'src/c.js', '// c do dang\n');
  const s = s4Args('moi', d, neo(l1));
  assert.equal(s.args.round, 2);
  assert.deepEqual(idsMang(s.args), ['E2'], s.stderr);
  assert.ok(s.stderr.includes('s4-args: E3 không mang sang — tệp src/c.js có thay đổi chưa commit'), s.stderr);
  // Tệp xoá hay đổi tên mà chưa commit: đường CŨ là đường nằm trong paths
  git(d, 'checkout', '--', 'src/c.js'); git(d, 'mv', 'src/c.js', 'src/zz.js');
  const s2 = s4Args('moi', d, neo(l1));
  assert.deepEqual(idsMang(s2.args), ['E2'], s2.stderr);
  assert.ok(s2.stderr.includes('s4-args: E3 không mang sang — tệp src/c.js có thay đổi chưa commit'), s2.stderr);
});

test('XG-4 đổi tên chưa commit rồi khai git add -N vẫn tính đường gốc', async () => {
  const d = kho({ truocCommit: doiPathsE3 });
  const l1 = await lan('moi', d, [], { 1: 'do' });
  W(d, 'src/a.js', '// a v2\n'); commitAll(d, 'sua a');
  assert.deepEqual(idsMang(s4Args('moi', d, neo(l1)).args), ['E2', 'E3'], 'đối chứng dương: cây sạch');
  execFileSync('mv', [path.join(d, 'src/c.js'), path.join(d, 'src/zz.js')]);
  // Đối chứng: đổi tên bằng mv, chưa khai gì → git báo xoá + tệp lạ, phép so đã thấy
  const s0 = s4Args('moi', d, neo(l1));
  assert.deepEqual(idsMang(s0.args), ['E2'], `mv chưa khai — ${s0.stderr}`);
  git(d, 'add', '-N', 'src/zz.js');
  const tho = execFileSync('git', ['-C', d, 'status', '--porcelain'], { encoding: 'utf8' });
  assert.ok(tho.startsWith(' R '), `git phải báo đổi tên ở cột cây làm việc — ${JSON.stringify(tho)}`);
  const s = s4Args('moi', d, neo(l1));
  assert.deepEqual(idsMang(s.args), ['E2'], `mv + add -N — ${s.stderr}`);
  assert.ok(s.stderr.includes('s4-args: E3 không mang sang — tệp src/c.js có thay đổi chưa commit'), s.stderr);
  assert.ok(idsMang(s4Args('goc', d, neo(l1)).args).includes('E3'), 'bản trước vòng: E3 mang sang');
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
    assert.equal(r.res.findings.split(f.title).length - 1, 1, `${nhan} mục chỉ được đứng ở khối «Trong hợp đồng» — ${r.res.findings}`);
    const bang = r.res.runLog.map(l => JSON.parse(l)).filter(o => o.kind === 'bang-dieu-kien').pop().hang;
    assert.deepEqual(bang.filter(h => h.loai === 'muc').map(h => [h.ma, h.so]), [[`muc:trong:${f.severity}`, 1]], `${nhan} hàng mục của bảng điều kiện`);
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
  const daNeo = kho();
  const n1 = await lan('moi', daNeo, [], { 2: 'chet' }, timLoi(fa));
  const n2 = await lan('moi', daNeo, neo(n1));
  assert.deepEqual(idsMang(n2.args), ['E1', 'E3'], '(a) có mốc: đường mang eval của main còn nguyên');
  kiemThuLai(n2, fa, '(a) có --carry-anchor');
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
  for (const coNeo of [false, true]) {
    const ga = kho();
    const g1 = await lan('goc', ga, [], { 2: 'chet' }, timLoi(fa));
    assert.equal((await lan('goc', ga, coNeo ? neo(g1) : [])).res.verdict, 'PASS', 'bản trước vòng (a): mục rơi, lượt ra PASS');
  }
  assert.equal(hang, 5);
  console.log(`${hang}/5 hàng`);
});

test('XG-6 nhãn cây đổi không làm rơi mục trong hợp đồng của lần bị chặn', async () => {
  const f = MUC();
  const conMuc = (r, nhan) => { assert.equal(r.args.round, 1, nhan); assert.equal(r.res.verdict, 'PENDING-JUDGMENT', `${nhan} verdict`); assert.equal(khoiTrong(r.res.findings).split(f.title).length - 1, 1, `${nhan} khối «Trong hợp đồng»`); };
  const da = kho();
  const a1 = await lan('moi', da, [], { 2: 'chet' }, timLoi(f));
  assert.equal(a1.res.verdict, 'BLOCKED'); ghiCayDoi(da, a1);
  conMuc(await lan('moi', da, neo(a1)), '(a)');
});

test('XG-6 làn tìm lỗi thấy lại mục ở mức nặng hơn thì mức nặng thắng, bác bỏ thì bản mang sang giữ nguyên', async () => {
  const f = MUC(); const nang = MUC('high');
  for (const [nhan, o, verdict, muc] of [
    ['thấy lại nặng hơn', timLoi(nang), 'REJECT', 'high'],
    ['nặng hơn nhưng bị bác bỏ', { ...timLoi(nang), refute: () => ({ refuted: true, reason: 'khong that' }) }, 'PENDING-JUDGMENT', 'medium'],
    ['nặng hơn nhưng không bác bỏ được', { ...timLoi(nang), refute: () => null }, 'PENDING-JUDGMENT', 'medium'],
    ['thấy lại đúng mức', timLoi(f), 'PENDING-JUDGMENT', 'medium'],
  ]) {
    const d = kho();
    const l1 = await lan('moi', d, [], { 2: 'chet' }, timLoi(f));
    const l2 = await lan('moi', d, neo(l1), {}, o);
    assert.equal(l2.args.round, 1, nhan);
    assert.equal(l2.res.verdict, verdict, `${nhan} verdict`);
    const k = khoiTrong(l2.res.findings);
    assert.equal(k.split(f.title).length - 1, 1, `${nhan} mục chỉ in một lần — ${k}`);
    assert.ok(k.includes(` · ${muc} · AC: AC-1`), `${nhan} mức in ra — ${k}`);
  }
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
  const b2 = await lan('moi', db, neo(b1), { 1: 'chet' }, timLoiSot(f));
  kiemLanChan(db, b2, false);
  kiemReject(await lan('moi', db, neo(b2)), 2, '(b)');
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

// ═════ Mục mới gắn hợp đồng ở lần thử lại khi bước phân loại trả thiếu (AC-12) ════════════════════════════════
const MUC_MOI = { file: 'src/c.js', line: 2, title: 'loi moi tim o lan thu lai', severity: 'high', detail: 'moi', source: 'bugs' };
const dongCua = (k, t) => k.split('\n').filter(l => l.includes(t));
test('XG-12 mục mới gắn hợp đồng ở lần thử lại không mất khỏi bản findings khi bước phân loại trả thiếu', async () => {
  const f = MUC();
  const chay = async (goi, o) => {
    const d = kho();
    const l1 = await lan(goi, d, [], { 2: 'chet' }, timLoi(f));
    assert.equal(l1.res.verdict, 'BLOCKED');
    return lan(goi, d, neo(l1), {}, o);
  };
  const motLan = (r, t, nhan) => assert.equal(dongCua(khoiTrong(r.res.findings), t).length, 1, `${nhan}: «${t}» đúng một lần dưới «Trong hợp đồng» — ${r.res.findings}`);
  let hang = 0;
  // Đối chứng dương: bước phân loại trả đủ → hai mục, mục mới nặng kéo REJECT
  const du = await chay('moi', timLoi(MUC_MOI));
  assert.equal(du.res.triageFailed, false); assert.equal(du.res.verdict, 'REJECT');
  motLan(du, f.title, 'phân loại đủ'); motLan(du, MUC_MOI.title, 'phân loại đủ');
  // (a) mục mới mức nặng, (b) mức vừa — bước phân loại bỏ sót một mục khác
  for (const sev of ['high', 'medium']) {
    const m = { ...MUC_MOI, severity: sev };
    const r = await chay('moi', timLoiSot(m));
    const nhan = `(${sev}) phân loại trả thiếu`;
    assert.equal(r.res.triageFailed, true, `${nhan}: bước phân loại phải trả thiếu thật`);
    motLan(r, f.title, nhan); motLan(r, m.title, nhan);
    assert.ok(dongCua(khoiTrong(r.res.findings), m.title)[0].includes(` · ${sev} · AC: AC-1`), `${nhan}: mục mới in đúng mức và AC — ${khoiTrong(r.res.findings)}`);
    assert.ok(!khoiTrong(r.res.findings).includes(MUC_SOT.title), `${nhan}: mục bị bỏ sót không vào khối «Trong hợp đồng»`);
    assert.equal(r.res.verdict, 'PENDING-JUDGMENT', `${nhan}: phán quyết giữ luật cũ — phân loại hỏng thì mục mới không kéo phán quyết`);
    assert.equal(JSON.stringify(r.res.rejectFindings.map(x => x.title)), JSON.stringify([f.title]), `${nhan}: tập kéo phán quyết không đổi`);
    assert.ok(dongFinding(r.res).some(o => o.title === m.title && o.inContract === true), `${nhan}: sổ có dòng của mục mới`);
    hang += 1;
  }
  // (c) làn tìm lỗi thấy lại chính mục mang sang ở mức nặng hơn khi phân loại trả thiếu → mục vẫn in đúng một lần
  const rc = await chay('moi', timLoiSot(MUC('high')));
  assert.equal(rc.res.triageFailed, true);
  motLan(rc, f.title, '(c) thấy lại nặng hơn');
  // (d) mục mới mà tác tử bác bỏ chết (chưa qua bác bỏ) → không vào khối «Trong hợp đồng»
  const rd = await chay('moi', timLoiSot(MUC_MOI, { refuterChet: true }));
  assert.equal(rd.res.triageFailed, true);
  motLan(rd, f.title, '(d) đối chứng dương');
  assert.ok(!khoiTrong(rd.res.findings).includes(MUC_MOI.title), `(d) mục chưa qua bác bỏ không vào khối — ${khoiTrong(rd.res.findings)}`);
  // Chiều đỏ: bản trước vòng làm rơi mục mang sang
  const g = await chay('goc', timLoiSot(MUC_MOI));
  assert.ok(!khoiTrong(g.res.findings).includes(f.title), 'bản trước vòng: mục mang sang rơi');
  assert.equal(hang, 2);
  console.log(`${hang}/2 hàng`);
});

// ═════ Lần chấm không bị chặn mà có nhãn cây đổi (AC-13) ══════════════════════════════════════════════════════
test('XG-13 lần chấm không bị chặn mà có nhãn cây đổi: chấm lại cùng lượt vẫn mang mục trong hợp đồng', async () => {
  let hang = 0;
  for (const [sev, v] of [['high', 'REJECT'], ['medium', 'PENDING-JUDGMENT']]) {
    const f = MUC(sev);
    const nhan = `(${sev})`;
    // Đối chứng: không nhãn cây đổi → lượt kế, không mang mục trong hợp đồng (như trước vòng)
    const dk = kho();
    const k1 = await lan('moi', dk, [], {}, timLoi(f));
    assert.equal(k1.res.verdict, v, `${nhan} lần chấm gốc`);
    const sk = s4Args('moi', dk, neo(k1));
    assert.equal(sk.args.round, 2, `${nhan} không nhãn: lượt kế`);
    assert.ok(!(sk.args.carriedFindings || []).some(x => x.inContract === true), `${nhan} không nhãn: không mang mục trong hợp đồng`);
    // Có nhãn cây đổi → chấm lại cùng lượt; làn tìm lỗi im
    const d = kho();
    const l1 = await lan('moi', d, [], {}, timLoi(f));
    ghiCayDoi(d, l1);
    const l2 = await lan('moi', d, neo(l1));
    assert.equal(l2.args.round, 1, `${nhan} chấm lại cùng lượt`);
    assert.equal(l2.res.verdict, v, `${nhan} phán quyết như lần trước, không phải PASS`);
    const k = khoiTrong(l2.res.findings);
    assert.equal(dongCua(k, f.title).length, 1, `${nhan} mục đúng một lần — ${k}`);
    assert.ok(dongCua(k, f.title)[0].includes(` · ${sev} · AC: AC-1`), `${nhan} mức và AC — ${k}`);
    const ds = dongFinding(l2.res).filter(o => o.title === f.title);
    // Array.from: mảng sổ sinh trong hộp chạy bộ chấm có nguyên mẫu khác, deepEqual chặt so cả nguyên mẫu
    assert.deepEqual(Array.from(ds, o => [o.inContract, o.severity, o.carried_from_round]), [[true, sev, 1]], `${nhan} dòng sổ của mục`);
    assert.equal(goiPhanLoai(l2.calls).filter(c => String(c.prompt).includes(f.title)).length, 0, `${nhan} không phân loại hay bác bỏ lại mục`);
    // Chiều im: lần chấm lại cũng có nhãn cây đổi → lượt kế (s4-args không chấm lại lần hai), không mang mục trong hợp đồng
    ghiCayDoi(d, l2);
    const s3 = s4Args('moi', d, neo(l2));
    assert.equal(s3.args.round, 2, `${nhan} nhãn cây đổi lần hai: lượt kế`);
    assert.ok(!(s3.args.carriedFindings || []).some(x => x.inContract === true), `${nhan} lượt kế không mang mục trong hợp đồng`);
    // Chiều đỏ: bản trước vòng ra PASS
    const dg = kho();
    const g1 = await lan('goc', dg, [], {}, timLoi(f));
    ghiCayDoi(dg, g1);
    const g2 = await lan('goc', dg, neo(g1));
    assert.equal(g2.args.round, 1); assert.equal(g2.res.verdict, 'PASS', `${nhan} bản trước vòng: mục rơi, lượt ra PASS`);
    hang += 1;
  }
  assert.equal(hang, 2);
  console.log(`${hang}/2 hàng`);
});

const UI_E4 = (them = '') => ['  - id: E4', '    criterion: AC-3', '    executor: ui-check', '    layer: ui-observed', '    paths: [src/c.js]', them, '    steps:', '      - mo trang', '    expected: thay x'].filter(Boolean).join('\n');
const CFG_UI = '  ui-check: "playwright (mcp)"\n';
// ═════ Lệnh của eval đổi trong cấu hình (AC-10) ═══════════════════════════════════════════════════════════════
const doiCauHinh = (d, cu, moi) => { const f = path.join(d, '_acceptance/config.yaml'); const t = readFileSync(f, 'utf8'); assert.equal(t.split(cu).length, 2, `mốc «${cu}» phải có đúng một chỗ trong cấu hình`); writeFileSync(f, t.replace(cu, moi)); commitAll(d, 'doi cau hinh'); };
// Ba đường mang sang. `truoc` dựng kho tới ngay trước lúc sinh tham số và trả cờ của lần ấy; `khac` = các eval xanh khác
// phải được mang (đối chứng dương cùng lần chạy). E3 xanh ở lượt 1 trên cả ba đường.
const KHO_10 = () => kho({ cfgThem: '    kx: "echo 7"\n' });
const DUONG_10 = [
  { nhan: 'thử lại lượt 1', luot: 1, khac: ['E1'], truoc: async (goi, d) => { const l1 = await lan(goi, d, [], { 2: 'chet' }); assert.equal(l1.res.verdict, 'BLOCKED'); return neo(l1); } },
  { nhan: 'thử lại lượt 2', luot: 2, khac: ['E2'], truoc: async (goi, d) => {
    const l1 = await lan(goi, d, [], { 1: 'do' });
    W(d, 'src/a.js', '// a v2\n'); commitAll(d, 'sua a');
    const l2 = await lan(goi, d, ['--carry-anchor', l1.sha], { 1: 'chet' });
    assert.ok(l2.res.verdict === 'BLOCKED' && idsMang(l2.args).includes('E3'), 'lần bị chặn của lượt 2 phải mang E3 từ lượt 1');
    return neo(l2);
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
  const su = s4Args('moi', du, neo(await lan('moi', du, [], { 2: 'chet' })));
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
  // Chiều đỏ: bản trước vòng, cả ba đường — mang E3 và ra PASS mà không gọi lệnh mới
  for (const g of DUONG_10) {
    const dg = KHO_10();
    const cog = await g.truoc('goc', dg);
    doiCauHinh(dg, '"echo 3"', '"echo 9"');
    const rg = await lan('goc', dg, cog);
    assert.ok(idsMang(rg.args).includes('E3') && rg.res.verdict === 'PASS' && !lenhEvalGoi(rg.calls).includes('echo 9'), `bản trước vòng, ${g.nhan}: E3 mang sang, PASS không gọi lệnh mới`);
  }
  assert.equal(hang, 5);
  console.log(`${hang}/5 hàng`);
});

test('XG-10 lệnh viết dạng khối cũng được so', async () => {
  const DONG = '    cmd: config:executors.test.k3';
  for (const [nhan, tu, thanh] of [
    ['khối gấp', DONG, '    cmd: >-\n      config:executors.test.k3'],
    ['khối giữ dòng', DONG, '    cmd: |\n      config:executors.test.k3'],
  ]) {
    const d = kho({ truocCommit: x => { const f = path.join(WS(x), 'evals.yaml'); const t = readFileSync(f, 'utf8'); assert.equal(t.split(tu).length, 2); writeFileSync(f, t.replace(tu, thanh)); } });
    const l1 = await lan('moi', d, [], { 2: 'chet' });
    assert.deepEqual(idsMang(s4Args('moi', d, neo(l1)).args), ['E1', 'E3'], `${nhan}: đối chứng dương`);
    doiCauHinh(d, '"echo 3"', '"echo 9"');
    const s = s4Args('moi', d, neo(l1));
    assert.deepEqual(idsMang(s.args), ['E1'], `${nhan} — ${s.stderr}`);
    assert.ok(s.stderr.includes('s4-args: E3 không mang sang — lệnh đổi so với lượt gốc r1: «echo 3» → «echo 9»'), `${nhan}: lý do — ${s.stderr}`);
  }
});

test('XG-10 dòng «cmd:» trong thân khối chữ của eval không thay lệnh của eval', async () => {
  // E3 là eval cuối: thân khối `expected: >` có một dòng bắt đầu bằng «cmd:» — chữ mô tả, không phải khoá của eval
  const thanKhoi = dong => x => { const f = path.join(WS(x), 'evals.yaml'); const t = readFileSync(f, 'utf8'); const m = '    expected: in ra x'; const i = t.lastIndexOf(m); assert.ok(i > 0); writeFileSync(f, t.slice(0, i) + `    expected: >\n      in ra x\n${dong}` + t.slice(i + m.length)); };
  for (const [nhan, dong] of [['thân khối có dòng «cmd:»', '      cmd: echo 3'], ['đối chứng: thân khối không có dòng ấy', '      lenh echo 3']]) {
    const d = kho({ truocCommit: thanKhoi(dong) });
    const l1 = await lan('moi', d, [], { 2: 'chet' });
    assert.deepEqual(idsMang(s4Args('moi', d, neo(l1)).args), ['E1', 'E3'], `${nhan}: đối chứng dương trước khi đổi lệnh`);
    doiCauHinh(d, '"echo 3"', '"echo 9"');
    const s = s4Args('moi', d, neo(l1));
    assert.deepEqual(idsMang(s.args), ['E1'], `${nhan} — ${s.stderr}`);
    assert.ok(s.stderr.includes('s4-args: E3 không mang sang — lệnh đổi so với lượt gốc r1: «echo 3» → «echo 9»'), `${nhan}: lý do — ${s.stderr}`);
    if (dong.includes('cmd:')) assert.ok(idsMang(s4Args('goc', d, neo(l1)).args).includes('E3'), 'bản trước vòng: E3 mang sang');
  }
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
  const dx = khoDat(4);
  const x1 = await lan('moi', dx.d, [], {}, dx.o);
  assert.notEqual(chieuArgs(s4Args('moi', dx.d, neo(x1)).args), chieuArgs(s4Args('goc', dx.d, neo(x1)).args), 'đối chứng: phép so phải thấy hai bản khác nhau trên kho dính sự cố');
  assert.equal(so, 3);
  console.log(`${so}/3 kho`);
});
