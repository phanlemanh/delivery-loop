// PD — làn ghim lại THEO PHẦN ĐỔI (khoá feature_loop.repin_scope: diff, hạt giống
// docs/plans/2026-12-08-hat-giong-ghim-lai-theo-phan-doi.md).
//
// Mỗi phép đo có hai chiều trên CÙNG một kho git dựng bằng mã trong lượt chạy:
//   ĐỎ  — eval có `paths` giao phần đổi từ pin cũ PHẢI chạy lại; vật của nó hỏng thì làn đỏ gọi tên nó.
//   IM  — eval có `paths` không giao phần đổi KHÔNG chạy; kết quả đạt ở pin cũ được giữ, kèm vết `evals_giu`.
// «Chạy / không chạy» đo bằng DẤU VẾT: mỗi lệnh ghi tên nó vào một tệp nằm NGOÀI kho đang đo.
// Pin và mọi dòng repin do CHÍNH repin-lane.mjs --write ghi, không dựng tay theo khuôn bên đọc.
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..', '..');
const LANE = path.join(ROOT, 'plugins', 'feature-loop', 'scripts', 'repin-lane.mjs');
const AG = path.join(ROOT, 'plugins', 'acceptance-gate');
let passed = 0, failed = 0;
const check = (n, f) => { try { f(); passed++; console.log(`  PASS: ${n}`); } catch (e) { failed++; console.log(`  FAIL: ${n}\n    ${e.message}`); } };

const MARKER = path.join(mkdtempSync(path.join(tmpdir(), 'pd-marker-')), 'da-chay.txt');
const cfg = (scope) => 'schema_version: 1\nenforcement: strict\nrecheck: strict\ngap_probe: off\n'
  + `feature_loop:\n${scope ? `  repin_scope: ${scope}\n` : ''}  suite_keys:\n    - executors.test.suite\n`
  + 'executors:\n  test:\n    suite: "sh suite.sh"\n  script:\n'
  + '    rang_e1: "sh rang-e1.sh"\n    rang_e2: "sh rang-e2.sh"\n    rang_e3: "sh rang-e3.sh"\n';
const EVALS = 'schema_version: 1\nfeature_slug: feat\nevals:\n'
  + '  - id: E1\n    criterion: AC-1\n    executor: script\n    cmd: config:executors.script.rang_e1\n    expected: exit 0\n    paths: ["src/a.js"]\n'
  + '  - id: E2\n    criterion: AC-2\n    executor: script\n    cmd: config:executors.script.rang_e2\n    expected: exit 0\n    paths: ["src/b.js"]\n'
  + '  - id: E3\n    criterion: AC-3\n    executor: script\n    cmd: config:executors.script.rang_e3\n    expected: exit 0\n    paths: ["**"]\n    vung_toan_kho: "suite chung đo cả kho"\n';

// Dựng một kho mới cho mỗi kịch bản: pin ban đầu = báo cáo S4 ở H1 (khối eval E1..E3 exit 0).
function dungKho(scope = 'diff') {
  const R = mkdtempSync(path.join(tmpdir(), 'pd-lane-'));
  const git = (...a) => execFileSync('git', ['-C', R, '-c', 'user.email=t@t', '-c', 'user.name=t', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const WS = path.join(R, '_acceptance', 'feat');
  mkdirSync(WS, { recursive: true }); mkdirSync(path.join(R, 'src'), { recursive: true }); mkdirSync(path.join(R, 'docs'), { recursive: true });
  writeFileSync(path.join(R, 'suite.sh'), 'echo suite >> "$PD_MARKER"\nexit 0\n');
  writeFileSync(path.join(R, 'rang-e1.sh'), 'echo E1 >> "$PD_MARKER"\ngrep -q tot src/a.js\n');
  writeFileSync(path.join(R, 'rang-e2.sh'), 'echo E2 >> "$PD_MARKER"\ngrep -q tot src/b.js\n');
  writeFileSync(path.join(R, 'rang-e3.sh'), 'echo E3 >> "$PD_MARKER"\nexit 0\n');
  writeFileSync(path.join(R, 'src', 'a.js'), 'tot 1\n');
  writeFileSync(path.join(R, 'src', 'b.js'), 'tot 1\n');
  writeFileSync(path.join(R, 'docs', 'c.md'), 'tai lieu\n');
  writeFileSync(path.join(R, '_acceptance', 'config.yaml'), cfg(scope));
  writeFileSync(path.join(WS, 'contract.md'), '---\nschema_version: 1\nfeature: feat\nslug: feat\nrisk_tier: T2\nsurfaces: [api]\nstatus: signed-off\napproved_by: Manh Phan\n---\n');
  writeFileSync(path.join(WS, 'evals.yaml'), EVALS);
  git('init', '-q'); git('add', '-A'); git('commit', '-qm', 'impl');
  const H1 = git('rev-parse', 'HEAD');
  const khoi = ['E1', 'E2', 'E3'].map(id => `- eval: ${id}\n  run_id: r1-${id}\n  exit_code: 0\n  verifier: config:executors.script.rang_${id.toLowerCase()}\n  verified_at: 2026-12-06\n`).join('');
  writeFileSync(path.join(WS, 'run-log.jsonl'), ['E1', 'E2', 'E3'].map(id => JSON.stringify({ ts: '2026-12-06T00:00:00Z', kind: 'eval', run_id: `r1-${id}`, sha: H1, eval: id, exit_code: 0 })).join('\n') + '\n');
  writeFileSync(path.join(WS, 'evidence-report.md'),
    `---\nschema_version: 1\nfeature_slug: feat\nverdict: PASS\nverified_commit: ${H1}\nhuman_signoff: Manh 2026-12-06\n---\n\n## Evidence\n${khoi}\n## Iterations\n\nRound 1 — PASS.\n`);
  git('add', '-A'); git('commit', '-qm', 'evidence');
  const doi = (tep, noiDung) => { writeFileSync(path.join(R, tep), noiDung); git('add', '-A'); git('commit', '-qm', `doi ${tep}`); };
  const lane = (...a) => { if (existsSync(MARKER)) rmSync(MARKER); return spawnSync(process.execPath, [LANE, '--root', R, '--ag-root', AG, '--slug', 'feat', '--reason', 'main doi', ...a], { encoding: 'utf8', env: { ...process.env, PD_MARKER: MARKER } }); };
  const daChay = () => (existsSync(MARKER) ? readFileSync(MARKER, 'utf8').split('\n').filter(Boolean) : []);
  const dongRepin = () => readFileSync(path.join(WS, 'run-log.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)).filter(o => o.kind === 'repin');
  const baoCao = () => readFileSync(path.join(WS, 'evidence-report.md'), 'utf8');
  const commitGhim = () => { git('add', '-A'); git('commit', '-qm', 'repin'); };
  return { R, WS, git, H1, doi, lane, daChay, dongRepin, baoCao, commitGhim };
}

// ── PD1/PD2: main đổi src/a.js (vùng của E1) — E1 chạy, E2 giữ, E3 (phủ kho) chạy ─────────
{
  const k = dungKho();
  k.doi('src/a.js', 'tot 2\n');
  const r = k.lane('--write');
  check('PD0 doi chung duong — lan theo phan doi xanh, ghi pin', () => {
    assert.equal(r.status, 0, `exit ${r.status}\n${r.stderr}`);
    assert.match(r.stderr, /recheck-evidence xanh/, 'làn phải tự kiểm bằng bên đọc và xanh');
  });
  const chay = k.daChay();
  check('PD1 chieu do — eval co paths giao phan doi (E1) PHAI chay lai', () => {
    assert.ok(chay.includes('E1'), `E1 không chạy; dấu vết: ${chay.join(',')}`);
    assert.ok(chay.includes('suite'), 'suite chung phải luôn chạy');
    assert.ok(chay.includes('E3'), 'E3 khai paths phủ cả kho — mọi phần đổi đều chạm nó, phải chạy');
  });
  check('PD2 chieu im — eval co paths KHONG giao phan doi (E2) KHONG chay, ket qua cu duoc giu kem vet', () => {
    assert.ok(!chay.includes('E2'), `E2 không được chạy; dấu vết: ${chay.join(',')}`);
    const d = k.dongRepin().at(-1);
    assert.equal(d.pham_vi, 'phan-doi', 'dòng repin phải khai pham_vi');
    assert.equal(d.evals_exit.E2, 0, 'evals_exit phải mang mã giữ của E2 (bên đọc đòi đủ eval máy)');
    assert.deepEqual(d.evals_giu, { E2: { tu: 'r1-E2', pin_cu: k.H1 } }, `evals_giu sai: ${JSON.stringify(d.evals_giu)}`);
    const sec = k.baoCao().split('### Re-pin').at(-1);
    assert.match(sec, /giữ theo phần đổi từ [0-9a-f]{7}.*E2←r1-E2/, `mục Re-pin phải nêu E2 được giữ từ đâu:\n${sec}`);
    assert.match(sec, /chạy lại theo phần đổi: .*E1 \(vùng bị chạm: src\/a\.js\)/, `mục Re-pin phải nêu vì sao E1 chạy:\n${sec}`);
  });
  // Chuỗi: ghim lần hai sau khi main chỉ đổi src/b.js — E2 chạy, E1 giữ với nguồn là lượt vừa chạy nó.
  k.commitGhim();
  const runId1 = k.dongRepin().at(-1).run_id;
  const pin1 = k.dongRepin().at(-1).sha;
  k.doi('src/b.js', 'tot 3\n');
  const r2 = k.lane('--write');
  check('PD3 chuoi — lan hai: E2 chay, E1 giu voi nguon la luot da chay no that', () => {
    assert.equal(r2.status, 0, r2.stderr);
    const c2 = k.daChay();
    assert.ok(c2.includes('E2') && !c2.includes('E1'), `dấu vết lần hai: ${c2.join(',')}`);
    const d = k.dongRepin().at(-1);
    assert.deepEqual(d.evals_giu, { E1: { tu: runId1, pin_cu: pin1 } }, JSON.stringify(d.evals_giu));
  });
  // Lần ba: lại giữ E1 — nguồn vẫn là lượt đã CHẠY E1, không phải lượt giữ nó.
  k.commitGhim();
  const pin2 = k.dongRepin().at(-1).sha;
  k.doi('src/b.js', 'tot 4\n');
  k.lane('--write');
  check('PD4 chuoi giu hai lan — tu tro luot da chay that, pin_cu tro pin lien truoc', () => {
    const d = k.dongRepin().at(-1);
    assert.deepEqual(d.evals_giu.E1, { tu: runId1, pin_cu: pin2 });
  });
}

// ── PD5: vật của eval bị chạm hỏng → làn đỏ gọi tên nó (chạy lại là thật, không phải giữ) ──
{
  const k = dungKho();
  k.doi('src/a.js', 'hong\n');
  const r = k.lane('--write');
  check('PD5 chieu do — vat cua E1 hong thi lan DO goi ten E1', () => {
    assert.equal(r.status, 1, `phải đỏ, exit ${r.status}\n${r.stderr}`);
    assert.match(r.stderr, /LÀN ĐỎ.*feat\/E1=1/, r.stderr);
  });
}

// ── PD6: vật của eval KHÔNG bị chạm hỏng mà không qua diff — giữ là đúng ý (đo vùng, không đo cả kho) ──
// (đối chứng: cùng hỏng đó, --tron-bo thì đỏ — chứng rằng giữ là do phạm vi, không do lệnh không chạy được)
{
  const k = dungKho();
  k.doi('src/a.js', 'tot 2\n');
  writeFileSync(path.join(k.R, 'rang-e2.sh'), 'echo E2 >> "$PD_MARKER"\nexit 1\n'); // rang-e2.sh đổi — nằm trong lệnh của E2
  k.git('add', '-A'); k.git('commit', '-qm', 'hong rang e2');
  const r = k.lane();
  check('PD6 chieu do — tep lenh goi ten (rang-e2.sh) doi thi E2 chay lai du khong nam trong paths', () => {
    assert.ok(k.daChay().includes('E2'), `E2 phải chạy: ${k.daChay().join(',')}`);
    assert.equal(r.status, 1, 'E2 hỏng thì làn đỏ');
  });
}

// ── PD7: --tron-bo chạy mọi eval dù khoá bật ─────────────────────────────────
{
  const k = dungKho();
  k.doi('src/a.js', 'tot 2\n');
  const r = k.lane('--tron-bo', '--write');
  check('PD7 duong thoat --tron-bo — moi eval chay, dong repin khong mang evals_giu', () => {
    assert.equal(r.status, 0, r.stderr);
    const c = k.daChay();
    for (const id of ['E1', 'E2', 'E3']) assert.ok(c.includes(id), `${id} phải chạy: ${c.join(',')}`);
    const d = k.dongRepin().at(-1);
    assert.equal(d.evals_giu, undefined); assert.equal(d.pham_vi, undefined);
  });
}

// ── PD8: khoá vắng → hành vi cũ, mọi eval chạy, không khoá mới ────────────────
{
  const k = dungKho(null);
  k.doi('src/a.js', 'tot 2\n');
  const r = k.lane('--write');
  check('PD8 khoa vang — lan chay tron nhu truoc, khong khoa moi tren dong repin', () => {
    assert.equal(r.status, 0, r.stderr);
    const c = k.daChay();
    for (const id of ['E1', 'E2', 'E3']) assert.ok(c.includes(id), `${id} phải chạy: ${c.join(',')}`);
    const d = k.dongRepin().at(-1);
    assert.equal(d.evals_giu, undefined); assert.equal(d.pham_vi, undefined);
    assert.doesNotMatch(k.baoCao(), /theo phần đổi/);
  });
}

// ── PD9: evals.yaml của hồ sơ đổi → mọi eval của hồ sơ chạy (thước đổi là đầu vào) ──
{
  const k = dungKho();
  writeFileSync(path.join(k.WS, 'evals.yaml'), EVALS.replace('expected: exit 0\n    paths: ["src/b.js"]', 'expected: exit 0 (ghi lai)\n    paths: ["src/b.js"]'));
  k.git('add', '-A'); k.git('commit', '-qm', 'sua evals');
  k.lane();
  check('PD9 evals.yaml doi — moi eval chay', () => {
    const c = k.daChay();
    for (const id of ['E1', 'E2', 'E3']) assert.ok(c.includes(id), `${id} phải chạy: ${c.join(',')}`);
  });
}

// ── PD10: config.yaml đổi → mọi eval chạy ────────────────────────────────────
{
  const k = dungKho();
  writeFileSync(path.join(k.R, '_acceptance', 'config.yaml'), cfg('diff') + '# them dong\n');
  k.git('add', '-A'); k.git('commit', '-qm', 'sua config');
  k.lane();
  check('PD10 config.yaml doi — moi eval chay', () => {
    const c = k.daChay();
    for (const id of ['E1', 'E2', 'E3']) assert.ok(c.includes(id), `${id} phải chạy: ${c.join(',')}`);
  });
}

// ── PD11: giá trị khoá sai → nguồn hỏng (2) gọi tên khoá ─────────────────────
{
  const k = dungKho('tung-phan');
  const r = k.lane();
  check('PD11 repin_scope sai gia tri — thoat 2 goi ten khoa', () => {
    assert.equal(r.status, 2, r.stderr);
    assert.match(r.stderr, /feature_loop\.repin_scope.*tung-phan.*diff \| full/);
  });
}

// ── PD12: chỉ tệp không ai đo đổi (docs/) → chỉ suite chung + E3 (phủ kho) chạy ─
{
  const k = dungKho();
  k.doi('docs/c.md', 'tai lieu 2\n');
  const r = k.lane('--write');
  check('PD12 phan doi ngoai moi vung — E1, E2 giu; E3 phu kho van chay', () => {
    assert.equal(r.status, 0, r.stderr);
    const c = k.daChay();
    assert.ok(!c.includes('E1') && !c.includes('E2') && c.includes('E3') && c.includes('suite'), c.join(','));
    assert.deepEqual(Object.keys(k.dongRepin().at(-1).evals_giu).sort(), ['E1', 'E2']);
  });
}

console.log(`\nrepin-lane-theo-phan-doi: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
