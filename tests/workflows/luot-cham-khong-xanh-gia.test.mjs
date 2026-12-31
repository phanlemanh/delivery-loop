// luot-cham-khong-xanh-gia.test.mjs — hồ sơ luot-cham-khong-xanh-gia. Tên ca = «XG-<n> <tên>» theo AC-n. Lượt chấm chạy
// acceptance-verify.js THẬT qua harness với tác tử đóng hộp; s4-args.mjs chạy bản thật bằng tiến trình con trên kho git mã
// sinh. «Bản trước vòng» = TRỌN thư mục plugins/ của thẻ v3.11.0 (sha `GOC`, git archive), không chép danh sách tệp tay. Mốc
// mang sang do s4-args tự tính như phiên thật; hàng nào khai `--carry-anchor` thì nói rõ.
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

// ── Bản trước vòng: plugins/ trọn thư mục của `main` ở thẻ v3.11.0 ──────────────────────────────────────────────
const GOC = 'cf27e6075';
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
// Lần chấm nhận bằng `ts` chính xác tới giây; lượt thật dài nhiều phút nên không trùng. Ca chạy nhanh hơn một giây thì đợi sang
// giây kế — hai lần chấm cùng `ts` là hình dạng không có thật.
const giay = () => new Date().toISOString().slice(0, 19) + 'Z';
async function lan(goi, d, co = [], hong = {}, o = {}, { khongCommit = false } = {}) {
  while (dongSo(d).some(x => x.kind === 'round-tally' && x.ts === giay())) await new Promise(r => setTimeout(r, 50));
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
const themVaoE1 = dong => x => { const f = path.join(WS(x), 'evals.yaml'); const t = readFileSync(f, 'utf8'); const m = '    paths: [src/a.js]\n'; assert.ok(t.includes(m)); writeFileSync(f, t.replace(m, m + dong + '\n')); };
// Kho có E1 khai `runs: 5` đạt `dat`/5 và E2 không chạy được (`chet` — lần chấm bị chặn vì hạ tầng) hay đỏ (`do`).
function khoDat(dat, e2 = 'chet') {
  const goc = mayEcho({ 2: e2 });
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
const LY_DO_45 = 'E1 không mang sang — lần chấm trước đạt 4/5 lần, không phải xanh';
// Chỉ thước của hồ sơ đổi sau lần chấm — 3.11.0 chấm lại CÙNG lượt (lib/cung-luot.mjs), không cần cờ nào.
const suaThuoc = d => { W(d, `_acceptance/${SLUG}/rang/x.sh`, 'echo 1\n'); return commitAll(d, 'sua thuoc'); };
const CUNG_LUOT = 'vật không đổi từ lượt 1 — chấm lại CÙNG lượt, không đếm vào trần';

test('XG-3 kết quả đạt không trọn không được mang khi chấm lại cùng lượt', async () => {
  // [nhãn, E2 ở lần đầu, verdict, việc giữa hai lần]: hai đường chấm lại cùng lượt của s4-args
  const HANG = [
    ['(a) lần bị chặn vì hạ tầng', 'chet', 'BLOCKED', () => {}],
    ['(b) REJECT rồi chỉ sửa thước', 'do', 'REJECT', suaThuoc],
  ];
  let hang = 0;
  for (const [nhan, e2, v, sua] of HANG) {
    // đối chứng dương: đạt 5/5 thì mang; 4/5 thì chạy lại
    for (const dat of [5, 4]) {
      const { d, o, dem } = khoDat(dat, e2);
      const k1 = await lan('moi', d, [], {}, o);
      assert.equal(k1.res.verdict, v, nhan); assert.equal(dem.goi, 5, `${nhan} E1 phải chạy năm lần`);
      const dong = dongSo(d).filter(x => x.evalId === 'E1' && !x.kind).pop();
      assert.deepEqual([dong.exit_code, dong.runs, dong.passes], [0, 5, dat], `${nhan} dòng sổ của E1`);
      sua(d);
      const s = s4Args('moi', d);
      assert.equal(s.args.round, 1, `${nhan} chấm lại cùng lượt — ${s.stderr}`);
      assert.deepEqual(idsMang(s.args), dat === 5 ? ['E1', 'E3'] : ['E3'], `${nhan} đạt ${dat}/5 — ${s.stderr}`);
      if (dat === 5) continue;
      assert.ok(s.stderr.includes(`s4-args: ${LY_DO_45}`), `${nhan} lý do — ${s.stderr}`);
      // Chiều đỏ: bản trước vòng mang E1 đạt 4/5 trên cùng kho
      assert.deepEqual(idsMang(s4Args('goc', d).args), ['E1', 'E3'], `${nhan} bản trước vòng: mang E1 đạt 4/5`);
      const r = await lan('moi', d);
      assert.deepEqual([...new Set(lenhEvalGoi(r.calls).map(x => x.slice(0, 6)))], ['echo 1', 'echo 2'], `${nhan} lần chấm lại phải gọi lệnh của E1, không gọi lệnh của E3`);
    }
    hang += 1;
  }
  assert.equal(hang, 2);
  console.log(`${hang}/2 hàng`);
});

const mangSuite = a => (a.carriedSuites || []).map(x => x.key);
test('XG-3 cùng luật cho eval khai carry_inputs', async () => {
  for (const dat of [5, 4]) {
    const goc = khoDat(dat);
    const d = kho({ truocCommit: themVaoE1('    runs: 5\n    carry_inputs: [src/a.js]') });
    await lan('moi', d, [], {}, goc.o);
    const s = s4Args('moi', d);
    assert.deepEqual(idsMang(s.args), dat === 5 ? ['E1', 'E3'] : ['E3'], `đạt ${dat}/5 — ${s.stderr}`);
    if (dat === 5) continue;
    assert.ok(s.stderr.includes(`s4-args: ${LY_DO_45}`), s.stderr);
    assert.deepEqual(idsMang(s4Args('goc', d).args), ['E1', 'E3'], 'bản trước vòng: mang E1 đạt 4/5');
  }
});

test('XG-3 eval đạt không trọn ở lượt gốc rồi được mang vào lần bị chặn cũng chạy lại', async () => {
  for (const [dat, bam] of [[5, ''], [4, ''], [5, '\n    carry_inputs: [src/a.js]'], [4, '\n    carry_inputs: [src/a.js]']]) {
    const d = kho({ truocCommit: themVaoE1(`    runs: 5${bam}`) });
    const goc = mayEcho({ 2: 'do' });
    let goi = 0;
    const l1 = await lan('moi', d, [], {}, { may: c => { const r = goc(c); if (!/^machine:echo 1\b/.test(c.label)) return r; goi += 1; return goi > dat ? { ...r, exitCode: 1, outputTail: 'do\n__EXIT=1' } : r; } });
    assert.equal(l1.res.verdict, 'REJECT');
    W(d, 'src/b.js', '// b v2\n'); commitAll(d, 'sua b');
    const l2 = await lan('moi', d, [], { 2: 'chet' });
    assert.ok(l2.res.verdict === 'BLOCKED' && idsMang(l2.args).includes('E1'), 'lần bị chặn của lượt 2 mang E1 từ lượt 1');
    const s = s4Args('moi', d);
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
    const truoc = s4Args('moi', d);
    assert.deepEqual(idsMang(truoc.args), ['E1', 'E3'], `(${ma}) đối chứng dương trước khi sửa — ${truoc.stderr}`);
    const moc = sua(d);
    // (c): mốc nằm ở chính commit đổi — phép so tính từ mốc không thấy tệp
    const co = moc ? ['--carry-anchor', moc] : [];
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

test('XG-4 tệp tên có dấu đã commit, mốc máy tự tính: chấm lại cùng lượt và lượt kế', async () => {
  const HANG = [
    ['cùng lượt', { 2: 'chet' }, () => {}, 1, 'E1'],
    ['lượt kế', { 1: 'do' }, d => W(d, 'src/a.js', '// a v2\n'), 2, 'E2'],
  ];
  let hang = 0;
  for (const [nhan, hong, suaVat, luot, giu] of HANG) {
    // Đối chứng dương cùng kho: tệp có dấu NGOÀI paths đổi → E3 vẫn mang
    for (const [tep, mang] of [['src/ngoài.js', [giu, 'E3']], [TEN_DAU, [giu]]]) {
      const d = kho({ truocCommit: doiPathsE3 });
      await lan('moi', d, [], hong);
      suaVat(d); W(d, tep, '// v2\n'); commitAll(d, 'sua tep co dau');
      const s = s4Args('moi', d);
      assert.equal(s.args.round, luot, `${nhan} — ${s.stderr}`);
      assert.deepEqual(idsMang(s.args), mang, `${nhan} ${tep} — ${s.stderr}`);
      if (tep === TEN_DAU) assert.ok(s.stderr.includes(`s4-args: E3 không mang sang — tệp ${TEN_DAU} đổi sau sha gốc`), `${nhan} lý do — ${s.stderr}`);
      assert.deepEqual(idsMang(s4Args('goc', d).args), [giu, 'E3'], `${nhan} ${tep}: bản trước vòng mang E3`);
    }
    hang += 1;
  }
  assert.equal(hang, 2);
  console.log(`${hang}/2 hàng`);
});
test('XG-4 lượt thường theo cùng luật', async () => {
  const d = kho({ truocCommit: doiPathsE3 });
  const l1 = await lan('moi', d, [], { 1: 'do' });
  W(d, 'src/a.js', '// a v2\n'); commitAll(d, 'sua a');
  assert.deepEqual(idsMang(s4Args('moi', d).args), ['E2', 'E3'], 'đối chứng dương: cây sạch');
  W(d, 'src/c.js', '// c do dang\n');
  const s = s4Args('moi', d);
  assert.equal(s.args.round, 2);
  assert.deepEqual(idsMang(s.args), ['E2'], s.stderr);
  assert.ok(s.stderr.includes('s4-args: E3 không mang sang — tệp src/c.js có thay đổi chưa commit'), s.stderr);
  // Tệp xoá hay đổi tên mà chưa commit: đường CŨ là đường nằm trong paths
  git(d, 'checkout', '--', 'src/c.js'); git(d, 'mv', 'src/c.js', 'src/zz.js');
  const s2 = s4Args('moi', d);
  assert.deepEqual(idsMang(s2.args), ['E2'], s2.stderr);
  assert.ok(s2.stderr.includes('s4-args: E3 không mang sang — tệp src/c.js có thay đổi chưa commit'), s2.stderr);
});

test('XG-4 đổi tên chưa commit rồi khai git add -N vẫn tính đường gốc', async () => {
  const d = kho({ truocCommit: doiPathsE3 });
  const l1 = await lan('moi', d, [], { 1: 'do' });
  W(d, 'src/a.js', '// a v2\n'); commitAll(d, 'sua a');
  assert.deepEqual(idsMang(s4Args('moi', d).args), ['E2', 'E3'], 'đối chứng dương: cây sạch');
  execFileSync('mv', [path.join(d, 'src/c.js'), path.join(d, 'src/zz.js')]);
  // Đối chứng: đổi tên bằng mv, chưa khai gì → git báo xoá + tệp lạ, phép so đã thấy
  const s0 = s4Args('moi', d);
  assert.deepEqual(idsMang(s0.args), ['E2'], `mv chưa khai — ${s0.stderr}`);
  git(d, 'add', '-N', 'src/zz.js');
  const tho = execFileSync('git', ['-C', d, 'status', '--porcelain'], { encoding: 'utf8' });
  assert.ok(tho.startsWith(' R '), `git phải báo đổi tên ở cột cây làm việc — ${JSON.stringify(tho)}`);
  const s = s4Args('moi', d);
  assert.deepEqual(idsMang(s.args), ['E2'], `mv + add -N — ${s.stderr}`);
  assert.ok(s.stderr.includes('s4-args: E3 không mang sang — tệp src/c.js có thay đổi chưa commit'), s.stderr);
  assert.ok(idsMang(s4Args('goc', d).args).includes('E3'), 'bản trước vòng: E3 mang sang');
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
  const n2 = await lan('moi', daNeo, ['--carry-anchor', n1.sha]);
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
    assert.equal((await lan('goc', ga, coNeo ? ['--carry-anchor', g1.sha] : [])).res.verdict, 'PASS', 'bản trước vòng (a): mục rơi, lượt ra PASS');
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
  conMuc(await lan('moi', da), '(a)');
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
    const l2 = await lan('moi', d, [], {}, o);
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
  // (b) lượt 2
  const db = kho();
  const b1 = await lan('moi', db, [], { 1: 'do' });
  W(db, 'src/a.js', '// a v2\n'); commitAll(db, 'sua a');
  const b2 = await lan('moi', db, [], { 1: 'chet' }, timLoiSot(f));
  kiemLanChan(db, b2, false);
  kiemReject(await lan('moi', db), 2, '(b)');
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
    return lan(goi, d, [], {}, o);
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

// Lượt chấm 5 tìm ra: khối in ra khử trùng mục thấy lại, còn sổ và bảng điều kiện thì không, nên lần chấm lại kế mang hai bản.
test('XG-6 mục thấy lại ở mức nặng hơn khi bước phân loại trả thiếu chỉ có một bản trong sổ, trong bảng và ở lần chấm lại kế', async () => {
  const f = MUC();
  const d = kho();
  const l1 = await lan('moi', d, [], { 2: 'chet' }, timLoi(f));
  assert.equal(l1.res.verdict, 'BLOCKED');
  const l2 = await lan('moi', d, [], {}, timLoiSot(MUC('high')));
  assert.equal(l2.res.triageFailed, true, 'bước phân loại phải trả thiếu thật');
  assert.equal(l2.res.verdict, 'PENDING-JUDGMENT', 'phán quyết giữ luật cũ: phân loại hỏng thì bản mới không kéo REJECT');
  assert.deepEqual(Array.from(l2.res.rejectFindings, x => [x.title, x.severity]), [[f.title, 'medium']], 'tập kéo phán quyết vẫn là bản mang sang, đúng mức cũ');
  const so = r => Array.from(dongFinding(r.res).filter(o => o.title === f.title && o.inContract === true), o => o.severity);
  assert.deepEqual(so(l2), ['high'], 'sổ có đúng một dòng của mục, ở mức nặng hơn');
  const bang = l2.res.runLog.map(x => JSON.parse(x)).find(o => o.kind === 'bang-dieu-kien');
  const dem = (JSON.stringify(bang).match(new RegExp(`"title":"${f.title}"`, 'g')) || []).length;
  assert.equal(dem, 1, `bảng điều kiện đếm mục đúng một lần — ${JSON.stringify(bang)}`);
  const k2 = dongCua(khoiTrong(l2.res.findings), f.title);
  assert.equal(k2.length, 1); assert.ok(k2[0].includes(' · high · AC: AC-1'), `khối in cùng mức với sổ — ${k2[0]}`);
  // Lần chấm lại kế (nhãn cây đổi): mang một bản, in một lần, mức nặng kéo REJECT
  ghiCayDoi(d, l2);
  const l3 = await lan('moi', d);
  assert.equal(l3.args.round, 1);
  assert.deepEqual(Array.from(l3.args.carriedFindings.filter(x => x.title === f.title), x => x.severity), ['high'], 'lần chấm lại kế mang đúng một bản');
  assert.equal(dongCua(khoiTrong(l3.res.findings), f.title).length, 1);
  assert.equal(l3.res.rejectFindings.length, 1); assert.equal(l3.res.verdict, 'REJECT');
  // Đối chứng: thấy lại ở CÙNG mức → bản mang sang giữ nguyên, vẫn một dòng
  const dc = kho();
  await lan('moi', dc, [], { 2: 'chet' }, timLoi(f));
  assert.deepEqual(so(await lan('moi', dc, [], {}, timLoiSot(f))), ['medium'], 'đối chứng: cùng mức vẫn một dòng');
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
    const sk = s4Args('moi', dk);
    assert.equal(sk.args.round, 2, `${nhan} không nhãn: lượt kế`);
    assert.ok(!(sk.args.carriedFindings || []).some(x => x.inContract === true), `${nhan} không nhãn: không mang mục trong hợp đồng`);
    // Có nhãn cây đổi → chấm lại cùng lượt; làn tìm lỗi im
    const d = kho();
    const l1 = await lan('moi', d, [], {}, timLoi(f));
    ghiCayDoi(d, l1);
    const l2 = await lan('moi', d);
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
    const s3 = s4Args('moi', d);
    assert.equal(s3.args.round, 2, `${nhan} nhãn cây đổi lần hai: lượt kế`);
    assert.ok(!(s3.args.carriedFindings || []).some(x => x.inContract === true), `${nhan} lượt kế không mang mục trong hợp đồng`);
    // Chiều đỏ: bản trước vòng ra PASS
    const dg = kho();
    const g1 = await lan('goc', dg, [], {}, timLoi(f));
    ghiCayDoi(dg, g1);
    const g2 = await lan('goc', dg);
    assert.equal(g2.args.round, 1); assert.equal(g2.res.verdict, 'PASS', `${nhan} bản trước vòng: mục rơi, lượt ra PASS`);
    hang += 1;
  }
  assert.equal(hang, 2);
  console.log(`${hang}/2 hàng`);
});

test('XG-13 ở lượt 2 sau lượt 1 sạch: eval lùi về lượt 1, mục lấy từ chính lần có nhãn cây đổi', async () => {
  const CU = { file: 'src/b.js', line: 1, title: 'muc cua luot mot', severity: 'high', detail: 'd', source: 'bugs' };
  let hang = 0;
  for (const [sev, v] of [['high', 'REJECT'], ['medium', 'PENDING-JUDGMENT']]) {
    const f = MUC(sev);
    const chay = async goi => {
      const d = kho();
      const l1 = await lan(goi, d, [], {}, timLoi(CU));
      assert.equal(l1.res.verdict, 'REJECT');
      W(d, 'src/b.js', '// b v2\n'); commitAll(d, 'sua b');
      const l2 = await lan(goi, d, [], {}, timLoi(f));
      assert.deepEqual([l2.args.round, l2.res.verdict], [2, v], `(${sev}) lần có nhãn`);
      ghiCayDoi(d, l2);
      return lan(goi, d);
    };
    const l3 = await chay('moi');
    assert.deepEqual([l3.args.round, l3.res.verdict], [2, v], `(${sev}) phán quyết như lần trước`);
    assert.deepEqual(l3.args.carriedEvals.map(x => [x.id, x.fromRound]), [['E1', 1], ['E3', 1]], `(${sev}) eval lùi về lượt 1 sạch`);
    assert.deepEqual(l3.args.carriedFindings.filter(x => x.inContract === true).map(x => [x.title, x.fromRound]), [[f.title, 2]], `(${sev}) chỉ mục của lượt 2, không mục lượt 1 đã sửa`);
    const g3 = await chay('goc');
    assert.deepEqual([g3.args.round, g3.res.verdict], [2, 'PASS'], `(${sev}) bản trước vòng: mục rơi, ra PASS`);
    hang += 1;
  }
  assert.equal(hang, 2);
  console.log(`${hang}/2 hàng`);
});

// ═════ Chấm lại cùng lượt vì vật không đổi (AC-14) ═════════════════════════════════════════════════════════════
// 3.11.0 chấm lại CÙNG lượt khi lần REJECT không có mục trong hợp đồng mức nặng và chỉ thước đổi. Lỗ: mục mức vừa/thấp của
// lần ấy không được mang, nên làn tìm lỗi không thấy lại thì lần chấm lại ra PASS và mục biến mất.
test('XG-14 chiều im: chấm lại cùng lượt mà không có mục nào thì vẫn mang màu xanh như bản trước vòng', async () => {
  const d = kho();
  const l1 = await lan('moi', d, [], { 1: 'do' });
  assert.equal(l1.res.verdict, 'REJECT');
  suaThuoc(d);
  const { m, g } = await soHaiBan(d, [], 'không mục');
  assert.ok(m.stderr.includes(CUNG_LUOT), m.stderr);
  assert.deepEqual([m.args.round, idsMang(m.args), (m.args.carriedFindings || []).length], [1, ['E2', 'E3'], 0], m.stderr);
  const cm = await cham('moi', null, m.args), cg = await cham('goc', null, g.args);
  assert.deepEqual([cm.res.verdict, cg.res.verdict], ['PASS', 'PASS'], 'không mục: lần chấm lại vẫn ra PASS ở hai bản');
  assert.deepEqual([lenhEvalGoi(cm.calls), lenhEvalGoi(cg.calls)], [['echo 1'], ['echo 1']], 'không mục: chỉ chạy lại eval đỏ');
});

test('XG-14 mục vừa/thấp trong hợp đồng không rơi khi chấm lại cùng lượt vì vật không đổi', async () => {
  let hang = 0;
  // Lần đầu: E1 đỏ + mục `f` trong hợp đồng → REJECT; rồi `sua` cây.
  const dau = async (goi, f, sua, o = {}) => {
    const d = kho();
    const l1 = await lan(goi, d, [], { 1: 'do' }, { ...timLoi(f), ...o });
    assert.equal(l1.res.verdict, 'REJECT', 'lần đầu');
    sua(d);
    return d;
  };
  const trongMang = a => (a.carriedFindings || []).filter(x => x.inContract === true).map(x => x.title);
  // Chiều đỏ trước: bản trước vòng chấm lại cùng lượt, mục mất, ra PASS
  for (const sev of ['medium', 'low']) {
    const f = MUC(sev);
    const g2 = await lan('goc', await dau('goc', f, suaThuoc));
    assert.ok(g2.stderr.includes(CUNG_LUOT), `bản trước vòng (${sev}): đường cùng lượt — ${g2.stderr}`);
    assert.deepEqual([g2.args.round, g2.res.verdict, khoiTrong(g2.res.findings).includes(f.title), dongFinding(g2.res).length], [1, 'PASS', false, 0], `bản trước vòng (${sev}): mục mất, ra PASS`);
  }
  // (a) mức vừa · (b) mức thấp · (c) làn tìm lỗi thấy lại đúng mục ấy
  for (const [nhan, sev, o] of [['(a)', 'medium', {}], ['(b)', 'low', {}], ['(c)', 'medium', timLoi(MUC())]]) {
    const f = MUC(sev);
    const l2 = await lan('moi', await dau('moi', f, suaThuoc), [], {}, o);
    assert.ok(l2.stderr.includes(CUNG_LUOT), `${nhan} đường cùng lượt — ${l2.stderr}`);
    assert.deepEqual([l2.args.round, l2.res.verdict], [1, 'PENDING-JUDGMENT'], `${nhan} chấm lại cùng lượt: chờ người quyết, không PASS`);
    const k = dongCua(khoiTrong(l2.res.findings), f.title);
    assert.equal(k.length, 1, `${nhan} mục đúng một lần dưới «Trong hợp đồng» — ${l2.res.findings}`);
    assert.ok(k[0].includes(` · ${sev} · AC: AC-1`), `${nhan} mức và AC — ${k[0]}`);
    assert.deepEqual(Array.from(dongFinding(l2.res).filter(x => x.title === f.title), x => [x.inContract, x.severity, x.carried_from_round]), [[true, sev, 1]], `${nhan} dòng sổ của mục`);
    assert.equal(goiPhanLoai(l2.calls).filter(c => String(c.prompt).includes(f.title)).length, 0, `${nhan} không phân loại hay bác bỏ lại mục`);
    assert.deepEqual([idsMang(l2.args), lenhEvalGoi(l2.calls)], [['E2', 'E3'], ['echo 1']], `${nhan} eval xanh vẫn mang, chỉ chạy lại eval đỏ`);
    hang += 1;
  }
  // (d) chiều im: vật đổi → lượt kế, không mang mục trong hợp đồng, tham số bằng bản trước vòng
  const dv = await dau('moi', MUC(), x => { W(x, 'src/a.js', '// a v2\n'); commitAll(x, 'sua vat'); });
  const v = await soHaiBan(dv, [], '(d)');
  assert.deepEqual([v.m.args.round, trongMang(v.m.args), idsMang(v.m.args)], [2, [], ['E2', 'E3']], `(d) — ${v.m.stderr}`);
  hang += 1;
  // (e) chiều im: mục chưa qua bác bỏ (tác tử bác bỏ chết) → không mang
  const dn = await dau('moi', MUC(), suaThuoc, { refute: () => null });
  assert.equal(dongSo(dn).filter(x => x.kind === 'finding' && x.inContract === true && x.unverified === true).length, 1, '(e) mục có trong sổ, chưa qua bác bỏ');
  const n = s4Args('moi', dn);
  assert.deepEqual([n.args.round, trongMang(n.args)], [1, []], `(e) — ${n.stderr}`);
  hang += 1;
  // (f) lần chấm lại lại bị chặn vì hạ tầng rồi thử lại, vẫn cùng lượt: mục đi hết chuỗi; bản trước vòng ra PASS
  const chuoi = async goi => {
    const d = await dau(goi, MUC(), suaThuoc);
    const l2 = await lan(goi, d, [], { 1: 'chet' });
    assert.deepEqual([l2.args.round, l2.res.verdict], [1, 'BLOCKED'], `(f) ${goi} lần hai bị chặn`);
    return lan(goi, d);
  };
  const g3 = await chuoi('goc');
  assert.deepEqual([g3.args.round, g3.res.verdict], [1, 'PASS'], '(f) bản trước vòng');
  const m3 = await chuoi('moi');
  assert.deepEqual([m3.args.round, m3.res.verdict, dongCua(khoiTrong(m3.res.findings), MUC().title).length], [1, 'PENDING-JUDGMENT', 1], '(f) mục đi hết chuỗi');
  hang += 1;
  assert.equal(hang, 6);
  console.log(`${hang}/6 hàng`);
});

// ═════ Lệnh của eval viết dạng khối khi cấu hình đổi (AC-10) ══════════════════════════════════════════════════
const doiCauHinh = (d, cu, moi) => { const f = path.join(d, '_acceptance/config.yaml'); const t = readFileSync(f, 'utf8'); assert.equal(t.split(cu).length, 2, `mốc «${cu}» phải có đúng một chỗ trong cấu hình`); writeFileSync(f, t.replace(cu, moi)); commitAll(d, 'doi cau hinh'); };
const LY_DO_LENH = 's4-args: E3 không mang sang — lệnh đã đổi (executors.test.k3)';
test('XG-10 lệnh viết dạng khối cũng được so khi cấu hình đổi', async () => {
  const DONG = '    cmd: config:executors.test.k3';
  let hang = 0;
  for (const [nhan, thanh] of [
    ['khối gấp', '    cmd: >-\n      config:executors.test.k3'],
    ['khối giữ dòng', '    cmd: |\n      config:executors.test.k3'],
  ]) {
    const d = kho({ cfgThem: '    kx: "echo 7"\n', truocCommit: x => { const f = path.join(WS(x), 'evals.yaml'); const t = readFileSync(f, 'utf8'); assert.equal(t.split(DONG).length, 2); writeFileSync(f, t.replace(DONG, thanh)); } });
    await lan('moi', d, [], { 2: 'chet' });
    // Chiều im: khoá không eval nào trỏ đổi → E3 vẫn được mang
    doiCauHinh(d, '"echo 7"', '"echo 8"');
    const im = s4Args('moi', d);
    assert.deepEqual(idsMang(im.args), ['E1', 'E3'], `${nhan}: cấu hình đổi chỗ khác — ${im.stderr}`);
    doiCauHinh(d, '"echo 3"', '"echo 9"');
    assert.ok(idsMang(s4Args('goc', d).args).includes('E3'), `${nhan}: bản trước vòng mang E3`);
    const r = await lan('moi', d);
    assert.deepEqual(idsMang(r.args), ['E1'], `${nhan} — ${r.stderr}`);
    assert.ok(r.stderr.includes(LY_DO_LENH), `${nhan}: lý do — ${r.stderr}`);
    assert.ok(lenhEvalGoi(r.calls).includes('echo 9'), `${nhan}: lượt chấm phải gọi lệnh mới — ${lenhEvalGoi(r.calls)}`);
    hang += 1;
  }
  assert.equal(hang, 2);
  console.log(`${hang}/2 hàng`);
});

test('XG-10 dòng «cmd:» trong thân khối chữ của eval không thay lệnh của eval', async () => {
  // E3 là eval cuối: thân khối `expected: >` có một dòng bắt đầu bằng «cmd:» — chữ mô tả, không phải khoá của eval
  const thanKhoi = dong => x => { const f = path.join(WS(x), 'evals.yaml'); const t = readFileSync(f, 'utf8'); const m = '    expected: in ra x'; const i = t.lastIndexOf(m); assert.ok(i > 0); writeFileSync(f, t.slice(0, i) + `    expected: >\n      in ra x\n${dong}` + t.slice(i + m.length)); };
  for (const [nhan, dong] of [['thân khối có dòng «cmd:»', '      cmd: echo 3'], ['đối chứng: thân khối không có dòng ấy', '      lenh echo 3']]) {
    const d = kho({ truocCommit: thanKhoi(dong) });
    const l1 = await lan('moi', d, [], { 2: 'chet' });
    assert.deepEqual(idsMang(s4Args('moi', d).args), ['E1', 'E3'], `${nhan}: đối chứng dương trước khi đổi lệnh`);
    doiCauHinh(d, '"echo 3"', '"echo 9"');
    const s = s4Args('moi', d);
    assert.deepEqual(idsMang(s.args), ['E1'], `${nhan} — ${s.stderr}`);
    assert.ok(s.stderr.includes(LY_DO_LENH), `${nhan}: lý do — ${s.stderr}`);
    if (dong.includes('cmd:')) assert.ok(idsMang(s4Args('goc', d).args).includes('E3'), 'bản trước vòng: E3 mang sang');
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
test('XG-9 chiều im — năm kho không dính sự cố cho cùng tham số và cùng kết quả ở hai bản', async () => {
  let so = 0;
  const chamHai = async (m, g, nhan) => {
    const cm = await cham('moi', null, m.args), cg = await cham('goc', null, g.args);
    assert.equal(cm.res.verdict, cg.res.verdict, `${nhan}: verdict`);
    assert.equal(JSON.stringify(dongEvalSach(cm.res)), JSON.stringify(dongEvalSach(cg.res)), `${nhan}: dòng eval của sổ`);
  };
  const soMuc = a => (a.carriedFindings || []).length;
  const soSuite = d => dongSo(d).filter(x => /^SUITE-/.test(x.evalId || '') && !x.kind).length;
  const KH = { suitePaths: 'src/s.js' };
  // (a) lượt 1 lần đầu
  const da = kho(KH);
  const a = await soHaiBan(da, [], '(a)');
  await chamHai(a.m, a.g, '(a)');
  so += 1;
  // (b) lượt 2 sau REJECT vì mục nặng: mọi eval xanh nên bộ test có chạy → có eval, bộ test VÀ mục để mang
  const db = kho(KH);
  const b1 = await lan('moi', db, [], {}, timLoi(MUC('high'), MUC_NGOAI));
  assert.deepEqual([b1.res.verdict, soSuite(db)], ['REJECT', 1], '(b) lần đầu');
  W(db, 'src/a.js', '// a v2\n'); commitAll(db, 'sua a');
  const b = await soHaiBan(db, [], '(b)');
  assert.deepEqual([b.m.args.round, idsMang(b.m.args), mangSuite(b.m.args), soMuc(b.m.args)], [2, ['E2', 'E3'], ['executors.test.ks'], 1], `(b) phép so không mù — ${b.m.stderr}`);
  await chamHai(b.m, b.g, '(b)');
  so += 1;
  // (c) lượt 2 sau REJECT vì eval đỏ: mặc định suites_after_evals của 3.11.0 không chạy bộ test khi một eval đỏ → không
  // dòng SUITE nào, không khoá nào để mang; eval và mục vẫn mang. Đối chứng dương của vế bộ test là (b).
  const dc = kho(KH);
  const c1 = await lan('moi', dc, [], { 1: 'do' }, timLoi(null, MUC_NGOAI));
  assert.deepEqual([c1.args.suitesAfterEvals, c1.res.verdict, soSuite(dc)], [true, 'REJECT', 0], '(c) lần đầu');
  W(dc, 'src/a.js', '// a v2\n'); commitAll(dc, 'sua a');
  const c = await soHaiBan(dc, [], '(c)');
  assert.deepEqual([c.m.args.round, idsMang(c.m.args), mangSuite(c.m.args), soMuc(c.m.args)], [2, ['E2', 'E3'], [], 1], `(c) phép so không mù — ${c.m.stderr}`);
  await chamHai(c.m, c.g, '(c)');
  so += 1;
  // (d) lượt 2 có nhãn cây đổi: nguồn của eval lùi về lượt 1 sạch (AC-2 của hồ sơ luot-cham-chi-sinh-khi-vat-doi)
  const dd = kho();
  const d1 = await lan('moi', dd, [], { 1: 'do' });
  W(dd, 'src/a.js', '// a v2\n'); commitAll(dd, 'sua a');
  const d2 = await lan('moi', dd);
  ghiCayDoi(dd, d2);
  const dx2 = await soHaiBan(dd, [], '(d)');
  assert.equal(dx2.m.args.round, 2, '(d) chấm lại cùng lượt');
  assert.deepEqual((dx2.m.args.carriedEvals || []).map(x => [x.id, x.fromRound, x.runId === d1.rid.get(x.id)]), [['E2', 1, true], ['E3', 1, true]], `(d) mang từ lượt 1 sạch — ${dx2.m.stderr}`);
  await chamHai(dx2.m, dx2.g, '(d)');
  so += 1;
  // (e) sổ không có dòng round-tally, dòng eval thiếu sha
  const de = kho({ truocCommit: x => {
    W(x, `_acceptance/${SLUG}/run-log.jsonl`, ['E1', 'E2', 'E3'].map((id, i) => JSON.stringify({ ts: '2026-12-01T00:00:00Z', round: 1, evalId: id, run_id: `rid-cu-${i}`, exit_code: 0, cmd: `echo ${i + 1}` })).join('\n') + '\n');
    W(x, `_acceptance/${SLUG}/evidence-report.md`, '# r\n\n## Iterations\n\n- Round 1: REJECT\n');
  } });
  const e = await soHaiBan(de, ['--carry-anchor', git(de, 'rev-parse', 'HEAD~1')], '(e)');
  assert.deepEqual([e.m.args.round, idsMang(e.m.args), idsMang(e.g.args)], [2, [], []], '(e) hai bản không mang');
  so += 1;
  // Đối chứng dương: kho của XG-3 hàng (a) — cùng phép so phải KHÁC giữa hai bản
  const dx = khoDat(4);
  await lan('moi', dx.d, [], {}, dx.o);
  assert.notEqual(chieuArgs(s4Args('moi', dx.d).args), chieuArgs(s4Args('goc', dx.d).args), 'đối chứng: phép so phải thấy hai bản khác nhau trên kho dính sự cố');
  assert.equal(so, 5);
  console.log(`${so}/5 kho`);
});
