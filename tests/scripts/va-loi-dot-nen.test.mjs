// va-loi-dot-nen.test.mjs — hồ sơ va-loi-dot-nen (bảy chỗ vá của đợt nen). Tên ca = «VN-0<n> <tên>» theo AC-n;
// chiều đỏ «VN-0<n>-do <tên>». Mỗi ca đỏ chạy CHÍNH phép đo trên một bản sao gói `plugins/` bị tiêm (thay một chuỗi),
// SAU khi bản lành xanh trên cùng fixture; bước tiêm phải đổi được tệp, và thông điệp ghim nguyên văn.
// Fixture do mã sinh trong lượt (kho git tạm); đường dẫn suy từ vị trí tệp này; không ca nào so với bản kit cũ ghim cứng.
// Chạy: `node --test --test-reporter=tap tests/scripts/va-loi-dot-nen.test.mjs` (lọc bằng --test-name-pattern).
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, cpSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..');
const TMP = mkdtempSync(path.join(tmpdir(), 'vn-'));
const require_ = createRequire(import.meta.url);
const git = (d, ...a) => execFileSync('git', ['-C', d, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
let dem = 0;
const thuMucMoi = (ten) => { dem += 1; const d = path.join(TMP, `${ten}-${dem}`); mkdirSync(d, { recursive: true }); return d; };

// ── Bản sao gói bị tiêm ────────────────────────────────────────────────────────────────────────────────────
// Chép trọn `plugins/` (luật bản base trọn thư mục), thay đúng một chuỗi trong một tệp; chuỗi không có → ném (bước
// tiêm hỏng không được trông như một lượt đỏ thật).
function banSaoTiem(tepTuongDoi, cu, moi) {
  const goc = thuMucMoi('tiem');
  cpSync(path.join(KIT, 'plugins'), path.join(goc, 'plugins'), { recursive: true });
  const p = path.join(goc, 'plugins', tepTuongDoi);
  const truoc = readFileSync(p, 'utf8');
  if (!truoc.includes(cu)) throw new Error(`bước tiêm hỏng: không thấy chuỗi trong ${tepTuongDoi}: ${cu.slice(0, 60)}`);
  const sau = truoc.split(cu).join(moi);
  writeFileSync(p, sau);
  assert.notEqual(readFileSync(p, 'utf8'), truoc, 'bước tiêm không đổi tệp');
  return path.join(goc, 'plugins');
}
const GOI_LANH = path.join(KIT, 'plugins');
// Tên trạng thái «đã thông Cổng Bằng chứng» lấy từ nguồn một chỗ (lib/workspace-record.cjs), không viết chữ trong tệp ca
// (luật RT13: tệp lạ chứa chữ trạng thái ký phải là ca của lưới, không phải bản chép thứ hai).
const { DA_THONG_CONG_2 } = require_(path.join(KIT, 'plugins/acceptance-gate/lib/workspace-record.cjs'));
const DA_KY = DA_THONG_CONG_2[0];

// ── Kho thử cho lượt chấm (C1, C6, C7) ─────────────────────────────────────────────────────────────────────
const CONFIG = 'schema_version: 1\nexecutors:\n  test:\n    suite: "true"\n    tu_tinh: "bash scripts/tu-tinh.sh"\n'
  + 'feature_loop:\n  suite_keys:\n    - executors.test.suite\n';
const TEP_KHO = {
  'scripts/chay.sh': '#!/usr/bin/env bash\nexit 0\n',
  'scripts/tu-tinh.sh': '#!/usr/bin/env bash\nBASE=$(git merge-base origin/main HEAD)\ngit diff --name-only "$BASE" HEAD\n',
  'scripts/moc-dua.sh': '#!/usr/bin/env bash\n# đừng tự tính bằng git merge-base: mốc được đưa vào\nBASE="${1:?can moc so}"\ngit diff --name-only "$BASE" HEAD\n',
  't/y.test.mjs': 'process.exit(0)\n',
  't/z.cjs': 'process.exit(0)\n',
  'src/a.js': 'a\n',
};
const ev = (id, cmd, extra = '') => `  - id: ${id}\n    criterion: AC-1\n    executor: test\n    cmd: ${cmd}\n    expected: thoat 0\n${extra}`;

function khoChamThu(evalsBody, { slug = 'x', status = 'implemented' } = {}) {
  const d = thuMucMoi('kho');
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  for (const [f, s] of Object.entries(TEP_KHO)) { mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); writeFileSync(path.join(d, f), s); }
  mkdirSync(path.join(d, '_acceptance', slug, 'rang'), { recursive: true });
  writeFileSync(path.join(d, '_acceptance', 'config.yaml'), CONFIG);
  writeFileSync(path.join(d, '_acceptance', slug, 'rang', 'chay.sh'), '#!/usr/bin/env bash\nexit 0\n');
  writeFileSync(path.join(d, '_acceptance', slug, 'contract.md'), `---\nschema_version: 1\nslug: ${slug}\nrisk_tier: T2\nstatus: ${status}\n---\n\n## Criteria\n\n- **AC-1** — Given x, When y, Then z.\n`);
  writeFileSync(path.join(d, '_acceptance', slug, 'evals.yaml'), `schema_version: 1\nfeature_slug: ${slug}\nevals:\n${evalsBody}`);
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'goc');
  const goc = git(d, 'rev-parse', 'HEAD');
  writeFileSync(path.join(d, 'src', 'a.js'), 'b\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'vat');
  return { d, goc, slug };
}

function chayS4Args(kho, goi = GOI_LANH) {
  const out = path.join(kho.d, 'args.json');
  const r = spawnSync(process.execPath, [path.join(goi, 'feature-loop', 'scripts', 's4-args.mjs'), '--slug', kho.slug, '--root', kho.d,
    '--ag-root', path.join(goi, 'acceptance-gate'), '--out', out, '--diff-base', kho.goc], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`s4-args thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return { args: JSON.parse(readFileSync(out, 'utf8')), stderr: r.stderr };
}
const evalCua = (args, id) => (args.evals || []).find(e => e.id === id) || {};

const EVALS_C1 = ev('E1', 'config:executors.test.suite')
  + ev('E2', 'bash scripts/chay.sh AC-1')
  + ev('E3', 'env TH_CASES=a node t/y.test.mjs')
  + ev('E4', 'true && echo x')
  + ev('E5', 'node t/z.cjs')
  + ev('E6', 'bash scripts/chay.sh', '    ref: _acceptance/x/rang/chay.sh\n')
  + ev('E7', 'bash _acceptance/x/rang/chay.sh AC-7');

// Khứ hồi C1: mọi eval lệnh chữ có ref thì ref ấy phải được CHÍNH bên đọc L2 nhận, đứng từ thư mục hồ sơ.
function khuHoiRef(kho, args) {
  const EC = require_(path.join(KIT, 'plugins/acceptance-gate/lib/evidence-core.cjs'));
  const loi = [];
  for (const id of ['E2', 'E3', 'E7']) {
    const e = evalCua(args, id);
    if (!e.ref) { loi.push(`${id} thiếu ref`); continue; }
    const r = EC.isAuthenticVerifier(e.ref, path.join(kho.d, '_acceptance', kho.slug), null, null);
    if (!r.ok) loi.push(`${id} ref «${e.ref}» bên đọc không nhận: ${r.reason}`);
  }
  for (const id of ['E4', 'E5']) if (evalCua(args, id).ref) loi.push(`${id} mang ref bên đọc không nhận`);
  return loi;
}

test('VN-01 ref-tep-lenh', () => {
  const kho = khoChamThu(EVALS_C1);
  const { args } = chayS4Args(kho);
  assert.equal(evalCua(args, 'E2').ref, 'scripts/chay.sh');
  assert.equal(evalCua(args, 'E3').ref, 't/y.test.mjs');
  assert.equal(evalCua(args, 'E7').ref, '_acceptance/x/rang/chay.sh');
  assert.deepEqual(khuHoiRef(kho, args), []);
});

test('VN-01 ref-tu-khai', () => {
  const { args } = chayS4Args(khoChamThu(EVALS_C1));
  assert.equal(evalCua(args, 'E6').ref, '_acceptance/x/rang/chay.sh');
  assert.equal(evalCua(args, 'E6').refKhongNguon, undefined);
});

test('VN-01 config-nhu-cu', () => {
  const { args } = chayS4Args(khoChamThu(EVALS_C1));
  const e = evalCua(args, 'E1');
  assert.equal(e.ref, 'config:executors.test.suite');
  assert.equal(e.cmd, 'true');
  assert.equal(e.refKhongNguon, undefined);
});

test('VN-01 khong-nguon', () => {
  const { args, stderr } = chayS4Args(khoChamThu(EVALS_C1));
  const e = evalCua(args, 'E4');
  assert.equal(e.ref, undefined);
  assert.equal(e.refKhongNguon, true);
  assert.match(stderr, /s4-args: cảnh báo: eval E4 là lệnh chữ không trỏ tệp lệnh nào bên đọc nhận — verifier sẽ ghi «không có nguồn»/);
});

test('VN-01 duoi-khac', () => {
  const { args, stderr } = chayS4Args(khoChamThu(EVALS_C1));
  const e = evalCua(args, 'E5');
  assert.equal(e.ref, undefined);
  assert.equal(e.refKhongNguon, true);
  assert.match(stderr, /cảnh báo: eval E5 là lệnh chữ không trỏ tệp lệnh nào bên đọc nhận/);
});

test('VN-01-do bo-dat-ref', () => {
  const kho = khoChamThu(EVALS_C1);
  assert.deepEqual(khuHoiRef(kho, chayS4Args(kho).args), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('feature-loop/scripts/s4-args.mjs', 'if (t.tep) e.ref = t.tep;', 'if (false) e.ref = t.tep;');
  const loi = khuHoiRef(kho, chayS4Args(kho, goi).args);
  assert.ok(loi.includes('E2 thiếu ref'), `mong «E2 thiếu ref», được: ${loi.join(' | ')}`);
});

test('VN-01-do bo-loc-ben-doc', () => {
  const kho = khoChamThu(EVALS_C1);
  assert.deepEqual(khuHoiRef(kho, chayS4Args(kho).args), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/tep-lenh.cjs', 'if (EC.isAuthenticVerifier(rel, goc, null, null).ok)', 'if (true)');
  const loi = khuHoiRef(kho, chayS4Args(kho, goi).args);
  assert.ok(loi.includes('E5 mang ref bên đọc không nhận'), `mong «E5 mang ref bên đọc không nhận», được: ${loi.join(' | ')}`);
});

// ── C6 — mục paths vắng ────────────────────────────────────────────────────────────────────────────────────
const EVALS_C6 = ev('E1', 'bash scripts/chay.sh', '    paths: [src/khong-co.ts, src/a.js, _acceptance/x/evidence/E1-1.png, scripts/**]\n');
const dongPathsVang = (stderr) => stderr.split('\n').filter(l => l.includes('không khớp tệp nào'));

test('VN-06 muc-vang', () => {
  const kho = khoChamThu(EVALS_C6);
  const { stderr } = chayS4Args(kho);
  assert.deepEqual(dongPathsVang(stderr), ['s4-args: cảnh báo: eval E1 khai paths «src/khong-co.ts» không khớp tệp nào']);
  const the = theTrich(kho.d, kho.slug);
  assert.deepEqual(the.paths_vang, [{ id: 'E1', muc: 'src/khong-co.ts' }]);
});

test('VN-06 muc-khop', () => {
  const kho = khoChamThu(ev('E1', 'bash scripts/chay.sh', '    paths: [src/a.js, _acceptance/x/evidence/E1-1.png, scripts/**]\n'));
  assert.deepEqual(dongPathsVang(chayS4Args(kho).stderr), []);
});

function kiemPathsVang(kho, goi) {
  const dong = dongPathsVang(chayS4Args(kho, goi).stderr);
  return dong.length === 1 && dong[0].includes('E1') ? [] : ['không có dòng paths vắng'];
}
test('VN-06-do bo-soat', () => {
  const kho = khoChamThu(EVALS_C6);
  assert.deepEqual(kiemPathsVang(kho), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/tep-lenh.cjs', "if (EC.phanLoaiMucPaths(v, cay).ma === 'paths-khong-tro-toi-tep')", 'if (false)');
  assert.deepEqual(kiemPathsVang(kho, goi), ['không có dòng paths vắng']);
});

// ── C7 — tệp lệnh tự tính điểm rẽ ─────────────────────────────────────────────────────────────────────────
const EVALS_C7 = ev('E1', 'bash scripts/tu-tinh.sh') + ev('E2', 'bash scripts/moc-dua.sh abc123') + ev('E3', 'config:executors.test.tu_tinh');
const dongMergeBase = (stderr) => stderr.split('\n').filter(l => l.includes('tự tính điểm rẽ nhánh'));

test('VN-07 tu-tinh', () => {
  const kho = khoChamThu(EVALS_C7);
  const dong = dongMergeBase(chayS4Args(kho).stderr);
  assert.ok(dong.includes('s4-args: cảnh báo: eval E1 — tệp lệnh scripts/tu-tinh.sh tự tính điểm rẽ nhánh (merge-base); sau khi gộp phép đo có thể xanh rỗng — đưa mốc so vào lệnh'), dong.join(' | '));
  const the = theTrich(kho.d, kho.slug);
  assert.deepEqual(the.merge_base_tu_tinh, [{ id: 'E1', tep: 'scripts/tu-tinh.sh' }, { id: 'E3', tep: 'scripts/tu-tinh.sh' }]);
});

test('VN-07 moc-dua', () => {
  const dong = dongMergeBase(chayS4Args(khoChamThu(EVALS_C7)).stderr);
  assert.equal(dong.filter(l => l.includes('eval E2 ')).length, 0, dong.join(' | '));
});

test('VN-07 chu-thich', () => {
  const T = require_(path.join(KIT, 'plugins/acceptance-gate/lib/tep-lenh.cjs'));
  assert.equal(T.tuTinhMergeBase('# git merge-base origin/main HEAD\n// merge-base\nBASE="$1"\n'), false);
  assert.equal(T.tuTinhMergeBase('  BASE=$(git merge-base origin/main HEAD)\n'), true);
});

test('VN-07 config', () => {
  const dong = dongMergeBase(chayS4Args(khoChamThu(EVALS_C7)).stderr);
  assert.equal(dong.filter(l => l.includes('eval E3 — tệp lệnh scripts/tu-tinh.sh')).length, 1, dong.join(' | '));
});

function kiemMergeBase(kho, goi) {
  const dong = dongMergeBase(chayS4Args(kho, goi).stderr);
  return dong.some(l => l.includes('eval E1 — tệp lệnh scripts/tu-tinh.sh')) ? [] : ['không có cờ merge-base'];
}
test('VN-07-do bo-do', () => {
  const kho = khoChamThu(EVALS_C7);
  assert.deepEqual(kiemMergeBase(kho), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/tep-lenh.cjs', '  return hinhA(ma) || hinhB(ma);', 'return false;');
  assert.deepEqual(kiemMergeBase(kho, goi), ['không có cờ merge-base']);
});

// ── Thẻ Cổng Bằng chứng (dùng ở C2, C3, C6, C7, AC-9) ──────────────────────────────────────────────────────
function theTrich(d, slug, goi = GOI_LANH) {
  const r = spawnSync(process.execPath, [path.join(goi, 'acceptance-gate', 'scripts', 'gate-card.js'), '--root', d, '--slug', slug, '--gate', '2', '--extract'], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`gate-card thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return JSON.parse(r.stdout);
}


// ── Workflow thật qua harness (C1 chốt verifier, C2 ô mang sang, C3 mục trong hợp đồng) ───────────────────────
const { runWorkflow } = await import(path.join(KIT, 'tests', 'workflows', 'harness.mjs'));
const WF_REL = 'feature-loop/workflows/acceptance-verify.js';
const VC = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
const rutMarker = (src, ten) => { const m = src.match(new RegExp(`<<<${ten}\\n([\\s\\S]*?)\\n// ${ten}>>>`)); if (!m) throw new Error(`thiếu marker ${ten}`); return m[1]; };
const khuonO = (goi = GOI_LANH) => { const k = rutMarker(readFileSync(path.join(goi, WF_REL), 'utf8'), 'CARRY-VERDICT-CELL').match(/'([^']+)'/); if (!k) throw new Error('khuôn ô rỗng'); return k[1]; };

// Báo cáo tác tử tổng hợp giả viết: mỗi eval một hàng bảng + một khối, verifier ghi bừa «script».
function baoCaoGia(args, oCua = () => 'PASS') {
  const ids = (args.evals || []).map(e => e.id);
  return ['---', `feature_slug: ${args.slug}`, 'verdict: PASS', `verified_commit: ${VC}`, '---', '', `# Evidence Report: ${args.slug}`, '',
    '| Eval | Criterion | Executor | Verdict |', '|---|---|---|---|', ...ids.map(id => `| ${id} | AC-1 | test | ${oCua(id)} |`), '', '## Evidence', '',
    ...ids.flatMap(id => [`- eval: ${id}`, `  run_id: run-${id}-0001`, '  exit_code: 0', '  verifier: script', '']), '## Known limits', '', '- không có', ''].join('\n');
}
function traLoiGia({ args, oCua, findings = '# Findings\n', review = [], triage = [] }) {
  return (call) => {
    const l = call.label;
    if (l.startsWith('machine:')) return { exitCode: 0, outputTail: 'ok\n__EXIT=0', runId: '', cannotRun: false };
    if (l.startsWith('review:')) return { findings: review };
    if (l.startsWith('refute:')) return { refuted: false, reason: 'that' };
    if (l.startsWith('triage')) return { triaged: triage };
    if (l.startsWith('baseline:')) return { results: [] };
    if (l.startsWith('judge:')) return { verdict: 'PASS', rationale: 'ok' };
    if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: VC };
    if (l === 'synthesize:report') return { report: baoCaoGia(args, oCua), findings };
    return null;
  };
}
async function chayWf(args, opts = {}, goi = GOI_LANH) {
  const src = readFileSync(path.join(goi, WF_REL), 'utf8');
  const { result } = await runWorkflow(path.join(goi, WF_REL), args, traLoiGia({ args, ...opts }), src);
  return result;
}
const verifierCua = (report) => { const out = {}; let id = null; for (const l of String(report).split('\n')) { const m = l.match(/^- eval:\s*(\S+)/); if (m) { id = m[1]; continue; } const v = l.match(/^\s+verifier:\s*(.*)$/); if (v && id) out[id] = v[1].trim(); } return out; };

const MONG_VERIFIER = { E1: 'config:executors.test.suite', E2: 'scripts/chay.sh', E3: 't/y.test.mjs', E4: 'không có nguồn', E5: 'không có nguồn', E6: '_acceptance/x/rang/chay.sh', E7: '_acceptance/x/rang/chay.sh' };
async function kiemChotVerifier(goi) {
  const { args } = chayS4Args(khoChamThu(EVALS_C1));
  const r = await chayWf(args, {}, goi);
  const v = verifierCua(r.report);
  return Object.entries(MONG_VERIFIER).filter(([id, m]) => v[id] !== m).map(([id]) => `${id} verifier: ${v[id]}`);
}
test('VN-01 chot-verifier', async () => { assert.deepEqual(await kiemChotVerifier(), []); });
test('VN-01-do bo-chot', async () => {
  assert.deepEqual(await kiemChotVerifier(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem(WF_REL, 'chotVerifier(chuanHoaOMangSang(chot.text, carriedForReport), args.evals).text', 'chuanHoaOMangSang(chot.text, carriedForReport)');
  const loi = await kiemChotVerifier(goi);
  assert.ok(loi.includes('E2 verifier: script'), loi.join(' | '));
});

// ── Hồ sơ đang trình ký trên đĩa, để thẻ đọc (C2, C3) ─────────────────────────────────────────────────────
const EVALS_C2 = ev('E1', 'config:executors.test.suite') + ev('E2', 'bash scripts/chay.sh');
function ghiHoSo(kho, { report, findings, status = 'verified' }) {
  const ws = path.join(kho.d, '_acceptance', kho.slug);
  if (report != null) writeFileSync(path.join(ws, 'evidence-report.md'), report);
  if (findings != null) writeFileSync(path.join(ws, 'review-findings.md'), findings);
  const c = path.join(ws, 'contract.md');
  writeFileSync(c, readFileSync(c, 'utf8').replace(/^status: .*$/m, `status: ${status}`));
}
function theHtml(d, slug, goi = GOI_LANH) {
  const r = spawnSync(process.execPath, [path.join(goi, 'acceptance-gate', 'scripts', 'gate-card.js'), '--root', d, '--slug', slug, '--gate', '2'], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`gate-card thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return r.stdout;
}
const demDat = (html) => { const m = html.match(/<b>(\d+)\/(\d+) phép kiểm máy/); return m ? `${m[1]}/${m[2]}` : null; };
const CARRY_E2 = [{ id: 'E2', runId: 'run-goc-E2', fromRound: 2, verifiedAt: '2026-11-01T00:00:00Z' }];

async function kiemKhuHoi(goi = GOI_LANH) {
  const kho = khoChamThu(EVALS_C2);
  const { args } = chayS4Args(kho);
  const r = await chayWf({ ...args, carriedEvals: CARRY_E2 }, { oCua: id => (id === 'E2' ? 'PASS (carry)' : 'PASS') });
  const o = khuonO().replace('{N}', '2');
  const loi = [];
  if (!r.report.split('\n').some(l => l.startsWith('| E2 |') && l.includes(`| ${o} |`))) loi.push(`ô E2 không đúng khuôn «${o}»`);
  ghiHoSo(kho, { report: r.report, findings: '# Findings\n' });
  const dat = demDat(theHtml(kho.d, kho.slug, goi));
  if (dat !== '2/2') loi.push(`đạt ${dat}, mong 2/2`);
  const ms = theTrich(kho.d, kho.slug, goi).mang_sang;
  if (!ms || ms.n !== 1 || ms.ids[0] !== 'E2') loi.push(`cờ mang sang ${JSON.stringify(ms)}`);
  return loi;
}
test('VN-02 khu-hoi', async () => { assert.deepEqual(await kiemKhuHoi(), []); });
test('VN-02 khong-pass', () => {
  const kho = khoChamThu(EVALS_C2);
  const { args } = chayS4Args(kho);
  ghiHoSo(kho, { report: baoCaoGia(args, id => (id === 'E2' ? 'FAIL (mang từ vòng 2)' : 'PASS')), findings: '# Findings\n' });
  assert.equal(demDat(theHtml(kho.d, kho.slug)), '1/2');
});
test('VN-02 doc-cu', () => {
  const kho = khoChamThu(EVALS_C2);
  const { args } = chayS4Args(kho);
  ghiHoSo(kho, { report: baoCaoGia(args, id => (id === 'E2' ? 'PASS (mang từ vòng 3)' : 'PASS')), findings: '# Findings\n' });
  assert.equal(demDat(theHtml(kho.d, kho.slug)), '2/2');
  // Dạng tiếng Anh mà báo cáo đời cũ ghi (issue #49, hàng 11 của onehub-inventory): cũng là đạt.
  ghiHoSo(kho, { report: baoCaoGia(args, id => (id === 'E2' ? 'PASS (carry-forward r3)' : 'PASS')) });
  assert.equal(demDat(theHtml(kho.d, kho.slug)), '2/2');
});
// Lượt chấm 1 (finding t1/t5, AC-2): thẻ trả lại liệt «Eval chưa đạt» bằng một chỗ so khác — nó phải dùng chung
// điều kiện đạt, không thì eval mang sang (đã đạt) bị chỉ là chỗ phải sửa.
function chuaDatTraLai(goi = GOI_LANH) {
  const kho = khoChamThu(EVALS_C2);
  const { args } = chayS4Args(kho);
  const rp = baoCaoGia(args, id => (id === 'E2' ? khuonO().replace('{N}', '2') : 'FAIL')).replace('verdict: PASS', 'verdict: REJECT');
  ghiHoSo(kho, { report: rp, findings: '# Findings\n', status: 'implemented' });
  const m = theHtml(kho.d, kho.slug, goi).match(/Eval chưa đạt: (.*?) — quay lại sửa code/);
  return m ? m[1].split(', ').map(x => x.split(' ')[0]) : null;
}
test('VN-02 tra-lai', () => { assert.deepEqual(chuaDatTraLai(), ['E1']); });
test('VN-02-do tra-lai-so-chu', () => {
  assert.deepEqual(chuaDatTraLai(), ['E1'], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', 'machineRows.filter(r => !laDat(r.verdict) ||', 'machineRows.filter(r => r.verdict !== \'PASS\' ||');
  assert.deepEqual(chuaDatTraLai(goi), ['E1', 'E2']);
});
test('VN-02-do so-dung-chu', async () => {
  assert.deepEqual(await kiemKhuHoi(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', 'const laDat = v => v === \'PASS\' || O_MANG_SANG_RE.test(v);', 'const laDat = v => v === \'PASS\';');
  assert.ok((await kiemKhuHoi(goi)).includes('đạt 1/2, mong 2/2'));
});

// ── C3 — mục trong hợp đồng mức vừa ────────────────────────────────────────────────────────────────────────
const F_VUA = { title: 'so chuoi tho', file: 'src/a.js', line: 3, severity: 'medium', detail: 'so sanh chuoi tho thay vi chuan hoa' };
const F_THAP = { title: 'dong cuoi dong lan nhap som', file: 'src/a.js', line: 7, severity: 'low', detail: 'phan cuoi dong duoc lan nhap khi phan truoc chua ghi' };
const TRI_VUA = [F_VUA, F_THAP].map(f => ({ title: f.title, file: f.file, inContract: true, acRef: 'AC-1', rationale: 'cham AC-1', proposal: '', plain: '', can_cu: '' }));
const KHOI_RE = /<div data-khoi="trong-hop-dong">[\s\S]*?<\/div><!--\/trong-hop-dong-->/;
async function hoSoCoMuc(status = 'verified') {
  const kho = khoChamThu(EVALS_C2);
  const { args } = chayS4Args(kho);
  const r = await chayWf(args, { review: [F_VUA, F_THAP], triage: TRI_VUA, findings: '# Findings\n\n## Trong hợp đồng\n\n- (tác tử viết tự do)\n' });
  ghiHoSo(kho, { report: r.report, findings: r.findings, status });
  return { kho, r };
}
async function kiemCoMuc(goi = GOI_LANH) {
  const { kho, r } = await hoSoCoMuc();
  const loi = [];
  // Từ muc-trong-hop-dong-chan-pass: mục trong hợp đồng mức vừa/thấp → chờ người quyết, không PASS.
  if (r.verdict !== 'PENDING-JUDGMENT') loi.push(`phán quyết đổi: ${r.verdict}`);
  if (!r.findings.includes('- **so chuoi tho** — `src/a.js:3` · medium · AC: AC-1')) loi.push('review-findings không có mục theo khuôn');
  const html = theHtml(kho.d, kho.slug, goi);
  const k = html.match(KHOI_RE);
  if (!k || !k[0].includes('so chuoi tho') || !k[0].includes('AC-1') || !k[0].includes('src/a.js:3')) loi.push('thẻ không in mục trong hợp đồng');
  // Mức thấp cũng không kéo REJECT (issue #43, vòng 11 của hàng 11) — khối in cả nó.
  else if (!k[0].includes('dong cuoi dong lan nhap som') || !k[0].includes('src/a.js:7')) loi.push('thẻ không in mục mức thấp');
  return loi;
}
test('VN-03 co-muc', async () => { assert.deepEqual(await kiemCoMuc(), []); });
test('VN-03 khong-muc', async () => {
  const { kho } = await hoSoCoMuc();
  const coMuc = theHtml(kho.d, kho.slug);
  assert.match(coMuc, KHOI_RE);
  writeFileSync(path.join(kho.d, '_acceptance', kho.slug, 'review-findings.md'), '# Findings\n');
  // Khối là một phần tử của thẻ (các phần tử nối bằng xuống dòng) — bỏ khối là bỏ cả dấu nối của nó.
  assert.equal(theHtml(kho.d, kho.slug), coMuc.replace(new RegExp(KHOI_RE.source + '\\n'), ''));
});
test('VN-03 doc-cu', () => {
  const O = require_(path.join(KIT, 'plugins/acceptance-gate/lib/out-of-contract.cjs'));
  const ds = O.parseTrongHopDong('# F\n\n## Trong hợp đồng\n\n- **a** — `x.js:1` · medium · AC: AC-2\n  chi tiet\n- loi viet tu do khong theo khuon\n\n## Ngoài hợp đồng — người quyết ở Gate 2\n\n- **b**\n');
  assert.equal(ds.length, 2);
  assert.deepEqual(ds[0], { title: 'a', file: 'x.js:1', ac: 'AC-2' });
});
test('VN-03 da-ky', async () => {
  const { kho } = await hoSoCoMuc(DA_KY);
  assert.doesNotMatch(theHtml(kho.d, kho.slug), KHOI_RE);
  assert.equal(theTrich(kho.d, kho.slug).trong_hop_dong_vua, undefined);
});
test('VN-03-do bo-khoi', async () => {
  assert.deepEqual(await kiemCoMuc(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', 'if (trongHopDongVua.length) P.push(', 'if (false) P.push(');
  assert.ok((await kiemCoMuc(goi)).includes('thẻ không in mục trong hợp đồng'));
});

// ── AC-9 — hồ sơ đã ký giữ nguyên thẻ ──────────────────────────────────────────────────────────────────────
const KHOA_MOI = ['trong_hop_dong_vua', 'paths_vang', 'merge_base_tu_tinh'];
test('VN-09 ho-so-da-ky', () => {
  const A = path.join(KIT, '_acceptance');
  const loi = []; let n = 0;
  for (const slug of require_('fs').readdirSync(A)) {
    const c = path.join(A, slug, 'contract.md');
    if (!existsSync(c) || !existsSync(path.join(A, slug, 'evidence-report.md'))) continue;
    const st = (readFileSync(c, 'utf8').match(/^status:\s*(\S+)\s*$/m) || [])[1];
    if (!DA_THONG_CONG_2.includes(st)) continue;
    n += 1;
    const x = theTrich(KIT, slug);
    // Hồ sơ máy đã thông in khối «Trong hợp đồng» (hồ sơ muc-trong-hop-dong-chan-pass AC-4): chỉ hồ sơ có chữ ký người giữ thẻ cũ.
    for (const k of KHOA_MOI) if (k in x && !(k === 'trong_hop_dong_vua' && st === 'machine-cleared')) loi.push(`${slug} mang ${k}`);
    const coMangSang = /^\|\s*E\w+\s*\|[^|]*\|[^|]*\|\s*PASS\s*\((mang từ vòng \d+|carry-forward r\d+)\)\s*\|/im.test(readFileSync(path.join(A, slug, 'evidence-report.md'), 'utf8'));
    if (('mang_sang' in x) !== coMangSang) loi.push(`${slug} mang_sang lệch hàng bảng`);
  }
  console.log(`# VN-09 đã quét ${n} hồ sơ đã ký`);
  assert.ok(n > 0, 'không quét được hồ sơ đã ký nào');
  assert.deepEqual(loi, []);
});
async function hoSoDaKyCoDieuKien(goi) {
  const kho = khoChamThu(ev('E1', 'bash scripts/tu-tinh.sh', '    paths: [src/khong-co.ts]\n') + ev('E2', 'bash scripts/chay.sh'));
  const { args } = chayS4Args(kho);
  const r = await chayWf(args, { review: [F_VUA], triage: TRI_VUA, findings: '# Findings\n' });
  ghiHoSo(kho, { report: r.report, findings: r.findings, status: DA_KY });
  const x = theTrich(kho.d, kho.slug, goi);
  return KHOA_MOI.filter(k => k in x).map(k => `một hồ sơ đã ký mang ${k}`);
}
test('VN-09-do c3-moi-trang-thai', async () => {
  assert.deepEqual(await hoSoDaKyCoDieuKien(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', 'const trongHopDongVua = hienMucMo ?', 'const trongHopDongVua = true ?');
  assert.ok((await hoSoDaKyCoDieuKien(goi)).includes('một hồ sơ đã ký mang trong_hop_dong_vua'));
});
test('VN-09-do c6-moi-trang-thai', async () => {
  assert.deepEqual(await hoSoDaKyCoDieuKien(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', 'const coVang = dangTrinhKy ?', 'const coVang = true ?');
  assert.ok((await hoSoDaKyCoDieuKien(goi)).includes('một hồ sơ đã ký mang paths_vang'));
});

// ── C4 — nhả khoá ghi sự kiện vào sổ đợt ───────────────────────────────────────────────────────────────────
// Đợt thử theo khuôn tests/dieu-phoi/sua-loi-dau-chu-dong-vao.test.mjs: kho git tạm, đợt dưới .acceptance-runs/, khoá do
// bộ phát lịch THẬT cấp (motNhip), nhả bằng CLI thật. Env sạch biến GIT_* và NODE_TEST_CONTEXT cho tiến trình con.
const { CFG_PHAT_LICH } = await import(path.join(KIT, 'tests', 'dieu-phoi', 'loi', 'mau-thu.mjs'));
const envSach = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT'));
const NOW_DOT = Date.parse('2026-10-05T12:00:00Z');
const ioLich = () => ({
  nowMs: () => NOW_DOT,
  chay: (cmd, a) => {
    if (cmd === 'sysctl' && a[0] === 'vm.swapusage') return 'total = 24576.00M  used = 1024.00M  free = 1.00M';
    if (cmd === 'sysctl' && a.includes('kern.memorystatus_vm_pressure_level')) return '1';
    if (cmd === 'sysctl') return '{ 3.00 2.00 1.00 }';
    if (cmd === 'ps') return '102400 node\n';
    if (cmd === 'gh') return '[]';
    if (cmd === 'git' && a[0] === 'show') throw new Error('not found');
    return '';
  },
});
function dotThu() {
  const k = require_('fs').realpathSync(thuMucMoi('dot'));
  execFileSync('git', ['init', '-q', '-b', 'main', k], { env: envSach() });
  const d = path.join(k, '.acceptance-runs', 'dot-thu');
  for (const t of ['khoa', 'xin', 'yeu-cau', 'tra-loi', 'cho-nguoi', 'tiep']) mkdirSync(path.join(d, t), { recursive: true });
  require_('fs').symlinkSync(d, path.join(k, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify({ ...CFG_PHAT_LICH, nhanh_chinh: 'main' }));
  writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify({ dot: 'thu', day: [{ id: 'P1', worktree: k }], hang: [{ slug: 's', day: 'P1' }] }));
  return { k, d: require_('fs').realpathSync(d) };
}
const cliDot = (goi, cwd, ...a) => { const r = spawnSync(process.execPath, [path.join(goi, 'dispatch', 'scripts', 'dieu-phoi.mjs'), ...a], { cwd, env: envSach(), encoding: 'utf8' }); return { ma: r.status, out: r.stdout, err: r.stderr }; };
const dongSo = (d) => { const p = path.join(d, 'su-kien.jsonl'); return existsSync(p) ? readFileSync(p, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)) : []; };
async function capRoiNha(goi = GOI_LANH) {
  const { k, d } = dotThu();
  const x = cliDot(goi, k, 'xin', 's4', '--slug', 's');
  if (x.ma !== 0) throw new Error(`xin s4: ${x.err}`);
  const { motNhip } = await import(path.join(goi, 'dispatch', 'scripts', 'phat-lich.mjs'));
  await motNhip(d, ioLich());
  if (!existsSync(path.join(d, 'khoa', 's4', 'chu.json'))) throw new Error('bộ phát lịch không cấp khoá s4');
  const n = cliDot(goi, k, 'nha', 's4', '--ma', '0');
  if (n.ma !== 0) throw new Error(`nha s4: ${n.err}`);
  return { k, d };
}
const kiemGhiNha = async (goi) => { const { d } = await capRoiNha(goi); const nha = dongSo(d).filter(e => e.loai === 'nha'); return nha.length === 1 ? [] : ['không có dòng nha']; };
test('VN-04 ghi-nha', async () => {
  const { d } = await capRoiNha();
  const nha = dongSo(d).filter(e => e.loai === 'nha');
  assert.equal(nha.length, 1);
  assert.equal(nha[0].tai_nguyen, 's4');
  assert.equal(nha[0].phien, 'P1');
  assert.equal(nha[0].slug, 's');
  assert.equal(nha[0].ma, 0);
  assert.ok(Number.isFinite(Date.parse(nha[0].luc)), 'thiếu giờ');
});
test('VN-04 khong-khoa', async () => {
  const { k, d } = await capRoiNha();
  const truoc = dongSo(d).length;
  const r = cliDot(GOI_LANH, k, 'nha', 's4');
  assert.equal(r.ma, 0, r.err);
  assert.match(r.out, /không có — không làm gì/);
  assert.equal(dongSo(d).length, truoc);
});
test('VN-04 ben-doc', async () => {
  const { k, d } = await capRoiNha();
  const { demDot } = await import(path.join(KIT, 'plugins/dispatch/scripts/dem.mjs'));
  const { viecCho } = await import(path.join(KIT, 'plugins/dispatch/scripts/viec-cho.mjs'));
  const { hoiMo } = await import(path.join(KIT, 'plugins/dispatch/scripts/hoi.mjs'));
  const doc = () => JSON.stringify({ dem: demDot(d), cho: viecCho(d), hoi: hoiMo(d), the: cliDot(GOI_LANH, k, 'the', 'khoi-tao', '--json').out });
  const p = path.join(d, 'su-kien.jsonl');
  assert.ok(readFileSync(p, 'utf8').includes('"loai":"nha"'), 'sổ phải có dòng nha trước khi so');
  const coNha = doc();
  writeFileSync(p, readFileSync(p, 'utf8').split('\n').filter(l => !l.includes('"loai":"nha"')).join('\n'));
  assert.equal(doc(), coNha);
});
test('VN-04-do bo-ghi', async () => {
  assert.deepEqual(await kiemGhiNha(GOI_LANH), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('dispatch/scripts/ghi.mjs', "ghiSuKien(thuMuc, { loai: 'nha',", "void ({ loai: 'nha',");
  assert.deepEqual(await kiemGhiNha(goi), ['không có dòng nha']);
});

// ── C8 nửa hẹp — PR chạm paths của hồ sơ đã ký cùng tệp chữ của nó thì xét lại ──────────────────────────────
// Kho thử theo khuôn tests/scripts/chi-tep-vat-keo-xet-lai.test.mjs: hồ sơ `old` đã ký, bằng chứng ghim commit đầu;
// nhánh `basepoint` là gốc của PR. Lưới chạy CHÍNH pre-merge-check.sh của gói (bản lành hoặc bản sao bị tiêm).
const MSG_STALE = 'evidence is stale';
const MSG_NOTE_CHU = 'sửa tệp chữ, không xét bằng chứng cũ — PR chỉ đổi ';
function khoC8(paths) {
  const R = thuMucMoi('c8');
  execFileSync('git', ['init', '-q', '-b', 'main', R]);
  git(R, 'config', 'user.email', 'x@y.z'); git(R, 'config', 'user.name', 'x');
  const d = path.join(R, '_acceptance', 'old');
  mkdirSync(d, { recursive: true }); mkdirSync(path.join(R, 'src'), { recursive: true });
  writeFileSync(path.join(R, '_acceptance', 'config.yaml'), 'schema_version: 1\nrisk_tiers:\n  t1_skip_globs:\n    - "docs/**"\n');
  writeFileSync(path.join(R, 'verify.sh'), '#!/bin/sh\nexit 0\n');
  writeFileSync(path.join(R, 'src', 'a.js'), 'v1\n');
  writeFileSync(path.join(d, 'contract.md'), `---\nschema_version: 1\nfeature: old\nslug: old\nrisk_tier: T2\nsurfaces: [api]\nstatus: ${DA_KY}\napproved_by: Manh Phan\napproved_at: 2026-06-10\n---\n\n# old\n`);
  writeFileSync(path.join(d, 'decisions.jsonl'), '');
  writeFileSync(path.join(d, 'evals.yaml'), `schema_version: 1\nfeature_slug: old\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: script\n    cmd: verify.sh\n    paths: [${paths.join(', ')}]\n`);
  git(R, 'add', '-A'); git(R, 'commit', '-qm', 'c1');
  const c1 = git(R, 'rev-parse', 'HEAD');
  writeFileSync(path.join(d, 'evidence-report.md'), `---\nschema_version: 1\nfeature_slug: old\nverdict: PASS\nverified_commit: ${c1}\nhuman_signoff: Manh 2026-08-01\n---\n\n## Evidence\n- eval: E1\n  run_id: old-E1-001\n  exit_code: 0\n  verifier: verify.sh\n  verified_at: 2026-08-01\n`);
  git(R, 'add', '-A'); git(R, 'commit', '-qm', 'c2');
  git(R, 'branch', 'basepoint');
  return R;
}
function prC8(R, tep) {
  for (const t of tep) { const p = path.join(R, t); writeFileSync(p, readFileSync(p, 'utf8') + (t.endsWith('.jsonl') ? '{"id":"d-1","type":"approach"}\n' : '# sửa\n')); }
  git(R, 'add', '-A'); git(R, 'commit', '-qm', 'pr');
  return R;
}
function luoiC8(R, goi = GOI_LANH) {
  const o = spawnSync('bash', [path.join(goi, 'acceptance-gate', 'scripts', 'pre-merge-check.sh'), R, '--base', 'basepoint'],
    { cwd: TMP, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, env: { ...process.env, PRE_MERGE_BASE: '' } });
  const out = (o.stdout || '') + (o.stderr || '');
  const dong = out.split('\n').filter(l => l.includes('[old]'));
  return { status: o.status, dong, stale: dong.some(l => l.startsWith(`VIOLATION [old]: ${MSG_STALE}`)), note: dong.filter(l => l.startsWith(`NOTE [old]: ${MSG_NOTE_CHU}`)) };
}
const kiemChamPaths = (goi) => { const o = luoiC8(prC8(khoC8(['src/a.js']), ['src/a.js', '_acceptance/old/decisions.jsonl']), goi); return o.stale && !o.note.length && o.status !== 0 ? [] : ['hồ sơ được miễn xét']; };
const kiemConfigYaml = (goi) => { const o = luoiC8(prC8(khoC8(['_acceptance/config.yaml']), ['_acceptance/config.yaml', '_acceptance/old/decisions.jsonl']), goi); return o.note.length ? ['hồ sơ được miễn xét'] : []; };
test('VN-05 cham-paths', () => { assert.deepEqual(kiemChamPaths(), []); });
test('VN-05 chi-chu', () => {
  const o = luoiC8(prC8(khoC8(['src/a.js']), ['_acceptance/old/decisions.jsonl']));
  assert.equal(o.status, 0, o.dong.join(' | '));
  assert.equal(o.stale, false);
  assert.equal(o.note.length, 1, o.dong.join(' | '));
  assert.ok(o.note[0].includes('decisions.jsonl'));
});
test('VN-05 ngoai-diff', () => {
  const o = luoiC8(prC8(khoC8(['src/a.js']), ['src/a.js']));
  assert.equal(o.stale, false, o.dong.join(' | '));
  assert.equal(o.note.length, 0);
});
test('VN-05 phan-tep', () => {
  const EC = require_(path.join(KIT, 'plugins/acceptance-gate/lib/evidence-core.cjs'));
  const ev = 'schema_version: 1\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: script\n    cmd: verify.sh\n    paths: [src/a.js]\n';
  const r = EC.phanTepHoSo(['src/a.js', '_acceptance/old/decisions.jsonl', 'src/b.js'], 'old', ev);
  assert.ok(r.vat.includes('src/a.js'), JSON.stringify(r));
  assert.ok(!r.vat.includes('src/b.js'), JSON.stringify(r));
  const chiChu = EC.phanTepHoSo(['_acceptance/old/decisions.jsonl', 'src/b.js'], 'old', ev);
  assert.deepEqual(chiChu, { vat: [], chu: ['decisions.jsonl'] });
});
test('VN-05 config-yaml', () => {
  // Lối A (Cổng Phạm vi): tệp dưới _acceptance/ ngoài hồ sơ mà paths khai cũng kéo hồ sơ vào xét — hết dòng NOTE miễn
  // xét. Phép «bằng chứng cũ» vốn bỏ qua _acceptance/** (stale_files), nên xét mà không thành VIOLATION ở ca này.
  assert.deepEqual(kiemConfigYaml(), []);
});
test('VN-05-do bo-so-paths', () => {
  assert.deepEqual(kiemChamPaths(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/evidence-core.cjs', 'if (ngoaiHoSo && phu(rel)) { vat.push(rel); continue; }', 'if (false) { vat.push(rel); continue; }');
  assert.deepEqual(kiemChamPaths(goi), ['hồ sơ được miễn xét']);
});
test('VN-05-do loc-acceptance', () => {
  assert.deepEqual(kiemConfigYaml(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/evidence-core.cjs', 'if (ngoaiHoSo && phu(rel)) { vat.push(rel); continue; }', "if (ngoaiHoSo && !rel.startsWith('_acceptance/') && phu(rel)) { vat.push(rel); continue; }");
  assert.deepEqual(kiemConfigYaml(goi), ['hồ sơ được miễn xét']);
});
