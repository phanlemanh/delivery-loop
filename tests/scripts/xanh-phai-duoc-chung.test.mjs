// xanh-phai-duoc-chung.test.mjs — hồ sơ xanh-phai-duoc-chung (vòng gốc: lát A bên đọc ba trạng thái, lát B bước 1 bảng
// điều kiện của PASS). Tên ca = «XC-0<n> …» theo AC-n («XC-10 …» cho AC-10); chiều đỏ «XC-0<n>-do …». Mỗi ca đỏ chạy CHÍNH
// phép đo trên một bản sao gói `plugins/` bị tiêm (thay một chuỗi), SAU khi bản lành xanh trên cùng fixture; bước tiêm phải
// đổi được tệp, và thông điệp ghim nguyên văn. Fixture do mã sinh trong lượt; đường dẫn suy từ vị trí tệp này; không ca
// nào so với bản kit cũ ghim cứng.
// Chạy: `node --test --test-reporter=tap tests/scripts/xanh-phai-duoc-chung.test.mjs` (lọc bằng --test-name-pattern).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, cpSync, chmodSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..');
const TMP = mkdtempSync(path.join(tmpdir(), 'xc-'));
const require_ = createRequire(import.meta.url);
const git = (d, ...a) => execFileSync('git', ['-C', d, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
let dem = 0;
const thuMucMoi = (ten) => { dem += 1; const d = path.join(TMP, `${ten}-${dem}`); mkdirSync(d, { recursive: true }); return d; };

// ── Bản sao gói bị tiêm ───────────────────────────────────────────────────────────────────────
// Chép trọn `plugins/` (luật bản base trọn thư mục), thay đúng một chuỗi trong một tệp; chuỗi không có → ném (bước tiêm
// hỏng không được trông như một lượt đỏ thật).
function banSaoTiem(tepTuongDoi, cu, moi) {
  const goc = thuMucMoi('tiem');
  cpSync(path.join(KIT, 'plugins'), path.join(goc, 'plugins'), { recursive: true });
  const p = path.join(goc, 'plugins', tepTuongDoi);
  const truoc = readFileSync(p, 'utf8');
  if (!truoc.includes(cu)) throw new Error(`bước tiêm hỏng: không thấy chuỗi trong ${tepTuongDoi}: ${cu.slice(0, 60)}`);
  writeFileSync(p, truoc.split(cu).join(moi));
  assert.notEqual(readFileSync(p, 'utf8'), truoc, 'bước tiêm không đổi tệp');
  return path.join(goc, 'plugins');
}
const GOI_LANH = path.join(KIT, 'plugins');
const { DA_THONG_CONG_2 } = require_(path.join(KIT, 'plugins/acceptance-gate/lib/workspace-record.cjs'));
const DA_KY = DA_THONG_CONG_2[0];

// ── Hồ sơ trên đĩa cho thẻ ────────────────────────────────────────────────────────────────────
const VC = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
const CONFIG = 'schema_version: 1\nexecutors:\n  test:\n    suite: "true"\nfeature_loop:\n  suite_keys:\n    - executors.test.suite\n';
const EVALS2 = 'schema_version: 1\nfeature_slug: x\nevals:\n'
  + '  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: config:executors.test.suite\n    expected: thoat 0\n'
  + '  - id: E2\n    criterion: AC-1\n    executor: test\n    cmd: bash scripts/chay.sh\n    expected: thoat 0\n';
const baoCao = (ids = ['E1', 'E2'], o = () => 'PASS') => ['---', 'feature_slug: x', 'verdict: PASS', `verified_commit: ${VC}`,
  'enforcement_mode: strict', 'bypass_used: false', '---', '', '# Evidence Report: x', '', '| Eval | Criterion | Executor | Verdict |', '|---|---|---|---|',
  ...ids.map(id => `| ${id} | AC-1 | test | ${o(id)} |`), '', '## Evidence', '',
  ...ids.flatMap(id => [`- eval: ${id}`, `  run_id: run-${id}-0001`, '  exit_code: 0', '  verifier: config:executors.test.suite', `  verified_at: 2026-11-29T00:00:00Z`, '']),
  '## Known limits', '', '- không có', ''].join('\n');
const THUOC_VAT = JSON.stringify({ ts: '2026-11-29T00:00:00Z', round: 1, kind: 'thuoc-vat', vat: [7, 3], thuoc: [2, 1], nhat: 0, lan: 0 });

function hoSo({ status = 'verified', tep = {} } = {}) {
  const d = thuMucMoi('ho-so');
  const ws = path.join(d, '_acceptance', 'x');
  mkdirSync(ws, { recursive: true });
  writeFileSync(path.join(d, '_acceptance', 'config.yaml'), CONFIG);
  writeFileSync(path.join(ws, 'contract.md'), `---\nschema_version: 1\nfeature: Thử\nslug: x\nrisk_tier: T2\nstatus: ${status}\n---\n\n## Criteria\n\n- **AC-1** — Given x, When y, Then z.\n\n## Out of scope\n\n- a\n- b\n`);
  writeFileSync(path.join(ws, 'evals.yaml'), EVALS2);
  const mac = status === 'draft' || status === 'approved' ? {} : { 'evidence-report.md': baoCao(), 'review-findings.md': '# Findings\n', 'run-log.jsonl': THUOC_VAT + '\n' };
  for (const [f, s] of Object.entries({ ...mac, ...tep })) {
    if (s === null) continue;
    const p = path.join(ws, f);
    if (s && typeof s === 'object' && s.thuMuc) { rmSync(p, { force: true }); mkdirSync(p, { recursive: true }); continue; }
    writeFileSync(p, s);
  }
  return { d, ws, slug: 'x' };
}
function chayThe(hs, { goi = GOI_LANH, gate, extract = false } = {}) {
  const a = [path.join(goi, 'acceptance-gate', 'scripts', 'gate-card.js'), '--root', hs.d, '--slug', hs.slug];
  if (gate) a.push('--gate', String(gate));
  if (extract) a.push('--extract');
  const r = spawnSync(process.execPath, a, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) throw new Error(`gate-card thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return extract ? JSON.parse(r.stdout) : r.stdout;
}
// Sổ chạy cỡ `byte` do mã sinh: dòng đệm rồi dòng `thuoc-vat` ở CUỐI.
function soChay(byte) {
  const dong = JSON.stringify({ kind: 'dem', x: 'x'.repeat(1000) }) + '\n';
  const n = Math.ceil(byte / dong.length);
  return dong.repeat(n) + THUOC_VAT + '\n';
}
const tenKhongDoc = ex => (ex.khong_doc || []).map(k => k.nguon);

// ══ AC-1 — bộ đọc ba trạng thái ════════════════════════════════════════════════════════════════
function kiemBaTrangThai(goi = GOI_LANH) {
  const { docTep, CO_CHU } = require_(path.join(goi, 'acceptance-gate', 'lib', 'doc-tep.cjs'));
  const d = thuMucMoi('ba');
  writeFileSync(path.join(d, 'co.md'), 'xin chào');
  mkdirSync(path.join(d, 'thu-muc.md'));
  writeFileSync(path.join(d, 'lon.md'), 'x'.repeat(CO_CHU + 1));
  const loi = [];
  const xet = (ten, mong, chua) => {
    const r = docTep(path.join(d, ten));
    if (r.trang_thai !== mong) loi.push(`${ten}: ${r.trang_thai}, mong ${mong}`);
    if (chua && !r.ly_do.includes(chua)) loi.push(`${ten}: lý do «${r.ly_do}» thiếu «${chua}»`);
  };
  xet('co.md', 'co'); xet('vang.md', 'vang'); xet('thu-muc.md', 'khong-doc', 'EISDIR'); xet('lon.md', 'khong-doc', 'quá cỡ');
  return loi;
}
test('XC-01 ba-trang-thai', () => { assert.deepEqual(kiemBaTrangThai(), []); });

test('XC-01 vang-im', () => {
  for (const [status, gate] of [['draft', 1], ['verified', 2]]) {
    const ex = chayThe(hoSo({ status, tep: { 'review-findings.md': null } }), { gate, extract: true });
    assert.equal(ex.khong_doc, undefined, `Cổng ${gate}: ${JSON.stringify(ex.khong_doc)}`);
  }
});

function kiemQuaCo(goi = GOI_LANH) {
  const ex = chayThe(hoSo({ tep: { 'review-findings.md': '# Findings\n' + 'x'.repeat(1048577) } }), { gate: 2, extract: true, goi });
  const k = (ex.khong_doc || []).filter(x => x.nguon.endsWith('review-findings.md'));
  if (k.length !== 1) return [`review-findings.md thiếu dòng khong-doc (${JSON.stringify(ex.khong_doc)})`];
  return k[0].ly_do.includes('quá cỡ') ? [] : [`lý do «${k[0].ly_do}»`];
}
test('XC-01 qua-co', () => { assert.deepEqual(kiemQuaCo(), []); });
test('XC-01-do qua-co-rong', () => {
  assert.deepEqual(kiemQuaCo(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/doc-tep.cjs', "return { trang_thai: 'khong-doc', noi_dung: '', ly_do: `quá cỡ", "return { trang_thai: 'co', noi_dung: '', ly_do: `quá cỡ");
  assert.ok(kiemQuaCo(goi).some(l => l.startsWith('review-findings.md thiếu dòng khong-doc')), kiemQuaCo(goi).join(' | '));
});

function kiemLoiDoc(goi = GOI_LANH) {
  const ex = chayThe(hoSo({ tep: { 'decisions.jsonl': { thuMuc: true } } }), { gate: 2, extract: true, goi });
  const k = (ex.khong_doc || []).filter(x => x.nguon.endsWith('decisions.jsonl'));
  if (k.length !== 1) return [`decisions.jsonl thiếu dòng khong-doc (${JSON.stringify(ex.khong_doc)})`];
  return /EISDIR/.test(k[0].ly_do) && k[0].phan ? [] : [`dòng ${JSON.stringify(k[0])}`];
}
test('XC-01 loi-doc', () => { assert.deepEqual(kiemLoiDoc(), []); });
test('XC-01-do loi-doc-gop-vang', () => {
  assert.deepEqual(kiemLoiDoc(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/doc-tep.cjs', "if (st.isDirectory()) return { trang_thai: 'khong-doc'", "if (st.isDirectory()) return { trang_thai: 'vang'");
  assert.ok(kiemLoiDoc(goi).some(l => l.startsWith('decisions.jsonl thiếu dòng khong-doc')), kiemLoiDoc(goi).join(' | '));
});

function kiemSoChay2mb(goi = GOI_LANH) {
  const hs = hoSo({ tep: { 'run-log.jsonl': soChay(2 * 1048576) } });
  const loi = [];
  if (!/Vật \+7\/−3/.test(chayThe(hs, { gate: 2, goi }))) loi.push('dòng vật/thước vắng');
  const ex = chayThe(hs, { gate: 2, extract: true, goi });
  if (ex.khong_doc) loi.push(`khong_doc thừa: ${JSON.stringify(ex.khong_doc)}`);
  return loi;
}
test('XC-01 so-chay-2mb', () => { assert.deepEqual(kiemSoChay2mb(), []); });
test('XC-01-do tran-1mb-nhat-ky', () => {
  assert.deepEqual(kiemSoChay2mb(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/doc-tep.cjs', 'const CO_NHAT_KY = 16777216;', 'const CO_NHAT_KY = 1048576;');
  assert.ok(kiemSoChay2mb(goi).includes('dòng vật/thước vắng'), kiemSoChay2mb(goi).join(' | '));
});

test('XC-01 so-chay-tren-tran', () => {
  const { CO_NHAT_KY } = require_(path.join(KIT, 'plugins/acceptance-gate/lib/doc-tep.cjs'));
  const ex = chayThe(hoSo({ tep: { 'run-log.jsonl': soChay(CO_NHAT_KY + 1) } }), { gate: 2, extract: true });
  assert.deepEqual(tenKhongDoc(ex).filter(n => n.endsWith('run-log.jsonl')).length, 1, JSON.stringify(ex.khong_doc));
});

test('XC-01 mot-dong-moi-tep', () => {
  const ex = chayThe(hoSo({ tep: { 'run-log.jsonl': soChay(16777216 + 1), 'evals.yaml': { thuMuc: true } } }), { gate: 2, extract: true });
  const ten = tenKhongDoc(ex);
  assert.equal(ten.length, new Set(ten).size, `một tệp nhiều dòng: ${ten.join(', ')}`);
  assert.ok(ten.some(n => n.endsWith('evals.yaml')) && ten.some(n => n.endsWith('run-log.jsonl')), ten.join(', '));
});

test('XC-01 quyen-000', { skip: typeof process.getuid === 'function' && process.getuid() === 0 ? 'chạy dưới root: quyền 000 vẫn đọc được' : false }, () => {
  const hs = hoSo();
  const p = path.join(hs.ws, 'review-findings.md');
  chmodSync(p, 0o000);
  try {
    const k = (chayThe(hs, { gate: 2, extract: true }).khong_doc || []).filter(x => x.nguon.endsWith('review-findings.md'));
    assert.equal(k.length, 1);
    assert.match(k[0].ly_do, /EACCES/);
  } finally { chmodSync(p, 0o644); }
});

// ══ AC-2 — MỘT khối, bảng rà chỗ bắt lỗi ═══════════════════════════════════════════════════════
const TIEM_LUAT = ['acceptance-gate/scripts/luat-san-pham.cjs', 'function theCong2(', "function theCong2() { throw new Error('tiem luat'); }\nfunction theCong2Cu("];
test('XC-02 mot-khoi', () => {
  const goi = banSaoTiem(...TIEM_LUAT);
  const hs = hoSo({ tep: { 'review-findings.md': '# Findings\n' + 'x'.repeat(1048577), 'decisions.jsonl': { thuMuc: true } } });
  const html = chayThe(hs, { gate: 2, goi });
  assert.equal(html.split('data-khoi="khong-doc"').length - 1, 1, 'phải đúng một khối');
  const ex = chayThe(hs, { gate: 2, extract: true, goi });
  assert.equal((ex.khong_doc || []).length, 3, JSON.stringify(ex.khong_doc));
  for (const k of ex.khong_doc) assert.ok(k.nguon && k.ly_do && k.phan, JSON.stringify(k));
  assert.ok(ex.khong_doc.some(k => /tiem luat/.test(k.ly_do)), 'lỗi tiêm phải có dòng');
});
test('XC-02 khong-hong', () => {
  for (const [status, gate] of [['draft', 1], ['verified', 2]]) {
    const hs = hoSo({ status });
    assert.ok(!chayThe(hs, { gate }).includes('data-khoi="khong-doc"'), `Cổng ${gate} có khối`);
    assert.equal(chayThe(hs, { gate, extract: true }).khong_doc, undefined);
  }
});

const RA_SOAT = path.join(KIT, '_acceptance', 'xanh-phai-duoc-chung', 'ra-soat-catch.md');
// Bảng rà: `| <mã> | `<chuỗi nhận diện>` | nối khối | im đúng | <lý do> |`. Trả danh sách lỗi; rỗng = khớp hai chiều.
function kiemRaSoat(theText, bangText) {
  const hang = [];
  for (const l of bangText.split('\n')) {
    const m = l.match(/^\|\s*([a-z0-9-]+)\s*\|\s*`([^`]+)`\s*\|\s*(nối khối|im đúng)\s*\|\s*(.+?)\s*\|\s*$/);
    if (m) hang.push({ ma: m[1], chuoi: m[2], ket: m[3], ly_do: m[4] });
  }
  const loi = [];
  if (!hang.length) return ['bảng rà không có hàng nào'];
  const dong = theText.split('\n').map((t, i) => ({ t, n: i + 1 })).filter(x => /\bcatch\s*[({]/.test(x.t));
  for (const x of dong) {
    const khop = hang.filter(h => x.t.includes(h.chuoi));
    if (khop.length !== 1) { loi.push(`dòng ${x.n} ${khop.length ? 'khớp ' + khop.length + ' hàng' : 'không có hàng trong bảng rà'}`); continue; }
    const h = khop[0];
    const goi = x.t.includes(`ghiLoi('${h.ma}'`);
    if (h.ket === 'nối khối' && !goi) loi.push(`${h.ma}: chỗ nối khối không gọi ghiLoi('${h.ma}')`);
    if (h.ket === 'im đúng' && /ghiLoi\(/.test(x.t)) loi.push(`${h.ma}: chỗ im đúng lại gọi ghiLoi`);
  }
  for (const h of hang) if (dong.filter(x => x.t.includes(h.chuoi)).length !== 1) loi.push(`hàng ${h.ma} khớp ${dong.filter(x => x.t.includes(h.chuoi)).length} dòng`);
  return loi;
}
const theTextCua = (goi = GOI_LANH) => readFileSync(path.join(goi, 'acceptance-gate', 'scripts', 'gate-card.js'), 'utf8');
test('XC-02 bang-ra-soat', () => { assert.deepEqual(kiemRaSoat(theTextCua(), readFileSync(RA_SOAT, 'utf8')), []); });
test('XC-02-do catch-moi', () => {
  assert.deepEqual(kiemRaSoat(theTextCua(), readFileSync(RA_SOAT, 'utf8')), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', "const loiKhuon = e =>", "try { void 0; } catch (_) { }\nconst loiKhuon = e =>");
  const loi = kiemRaSoat(theTextCua(goi), readFileSync(RA_SOAT, 'utf8'));
  assert.ok(loi.some(l => /^dòng \d+ không có hàng trong bảng rà$/.test(l)), loi.join(' | '));
});
test('XC-02-do bo-ghi-loi', () => {
  assert.deepEqual(kiemRaSoat(theTextCua(), readFileSync(RA_SOAT, 'utf8')), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', "ghiLoi('ma-thoat-khai'", "void ('ma-thoat-khai'");
  const loi = kiemRaSoat(theTextCua(goi), readFileSync(RA_SOAT, 'utf8'));
  assert.ok(loi.includes("ma-thoat-khai: chỗ nối khối không gọi ghiLoi('ma-thoat-khai')"), loi.join(' | '));
});

// ══ AC-10 (a) — hồ sơ đã ký giữ cách đọc cũ ════════════════════════════════════════════════════
function kiemDaKyDocCu(goi = GOI_LANH) {
  const lon = { 'run-log.jsonl': soChay(2 * 1048576), 'evidence-report.md': baoCao() + '\n<!-- ' + 'x'.repeat(1048577) + ' -->\n' };
  const a = hoSo({ status: DA_KY, tep: lon });
  const b = hoSo({ status: DA_KY, tep: { 'run-log.jsonl': null, 'evidence-report.md': null } });
  const loi = [];
  const exA = chayThe(a, { gate: 2, extract: true, goi });
  if (exA.khong_doc) loi.push('khong_doc thừa ở hồ sơ đã ký');
  const chuan = s => s.split(a.d).join('<goc>').split(b.d).join('<goc>');
  if (chuan(chayThe(a, { gate: 2, goi })) !== chuan(chayThe(b, { gate: 2, goi }))) loi.push('HTML khác bản bỏ hai tệp');
  if (chuan(JSON.stringify(exA)) !== chuan(JSON.stringify(chayThe(b, { gate: 2, extract: true, goi })))) loi.push('--extract khác bản bỏ hai tệp');
  return loi;
}
test('XC-10 da-ky-doc-cu', () => { assert.deepEqual(kiemDaKyDocCu(), []); });
test('XC-10-do da-ky-doc-moi', () => {
  assert.deepEqual(kiemDaKyDocCu(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', 'const DA_KY_RE = /^(signed-off|machine-cleared)$/i;', 'const DA_KY_RE = /^$^/;');
  assert.ok(kiemDaKyDocCu(goi).includes('khong_doc thừa ở hồ sơ đã ký'), kiemDaKyDocCu(goi).join(' | '));
});

// ══ AC-3 — git hỏng không bị trình như «mọi tệp đo vắng» (vòng vá Ngoài-4, Ngoài-7, Ngoài-8) ═══════
const EVALS_PATHS = 'schema_version: 1\nfeature_slug: x\nevals:\n'
  + '  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: config:executors.test.suite\n    expected: thoat 0\n    paths: [src/a.js, src/vang.js]\n'
  + '  - id: E2\n    criterion: AC-1\n    executor: test\n    cmd: bash scripts/chay.sh\n    expected: thoat 0\n    paths: [src/a.js]\n';
const CO_C6 = 'Phép đo khai đo tệp không có trong kho';
function hoSoPaths({ coGit }) {
  const hs = hoSo({ tep: { 'evals.yaml': EVALS_PATHS } });
  mkdirSync(path.join(hs.d, 'src'), { recursive: true });
  writeFileSync(path.join(hs.d, 'src', 'a.js'), 'a\n');
  if (coGit) {
    execFileSync('git', ['init', '-q', '-b', 'main', hs.d]);
    git(hs.d, 'config', 'user.email', 't@t.t'); git(hs.d, 'config', 'user.name', 'T');
    git(hs.d, 'add', '-A'); git(hs.d, 'commit', '-qm', 'goc');
  }
  return hs;
}
function kiemGitHong(goi = GOI_LANH) {
  const hs = hoSoPaths({ coGit: false });
  const TL = require_(path.join(goi, 'acceptance-gate', 'lib', 'tep-lenh.cjs'));
  const cv = TL.coVangEval({ root: hs.d, slug: 'x', evalsText: EVALS_PATHS, configText: CONFIG });
  const loi = [];
  if (cv.pathsVang.length) loi.push('mọi mục báo vắng');
  if (!cv.khongDoc || !/git ls-files/.test(cv.khongDoc)) loi.push(`khongDoc «${cv.khongDoc}»`);
  const ex = chayThe(hs, { gate: 2, extract: true, goi });
  if (!(ex.khong_doc || []).some(k => /git ls-files/.test(k.ly_do))) loi.push(`thẻ thiếu dòng git ls-files: ${JSON.stringify(ex.khong_doc)}`);
  if (chayThe(hs, { gate: 2, goi }).includes(CO_C6)) loi.push('thẻ vẫn in cờ C6');
  return loi;
}
test('XC-03 git-hong', () => { assert.deepEqual(kiemGitHong(), []); });
test('XC-03 git-lanh', () => {
  const hs = hoSoPaths({ coGit: true });
  const html = chayThe(hs, { gate: 2 });
  assert.ok(html.includes(CO_C6) && html.includes('E1 → src/vang.js'), 'cờ C6 phải in như cũ');
  assert.equal(chayThe(hs, { gate: 2, extract: true }).khong_doc, undefined);
});
test('XC-03 co-vang-nem', () => {
  const goi = banSaoTiem('acceptance-gate/lib/tep-lenh.cjs', 'function coVangEval({ root, slug, evalsText, configText, files }) {', "function coVangEval({ root, slug, evalsText, configText, files }) { throw new Error('tiem co vang');");
  const ex = chayThe(hoSoPaths({ coGit: true }), { gate: 2, extract: true, goi });
  assert.ok((ex.khong_doc || []).some(k => k.nguon.endsWith('co-vang') && /tiem co vang/.test(k.ly_do)), JSON.stringify(ex.khong_doc));
});
test('XC-03-do git-hong-rong', () => {
  assert.deepEqual(kiemGitHong(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/tep-lenh.cjs', "if (!g.ds) return { pathsVang: [], mergeBase, khongDoc: g.loi };", '');
  assert.ok(kiemGitHong(goi).includes('mọi mục báo vắng'), kiemGitHong(goi).join(' | '));
});

// ══ AC-4 — luật supersedes dùng chung (#50) ═══════════════════════════════════════════════════════
const dongSo = (id, extra = {}) => JSON.stringify({ id, type: 'approach', stage: 'S3', at: '2026-11-29T00:00:00Z', decision: `quyết định ${id} riêng`, why: 'vì thử', cost_if_wrong: 'không', ...extra });
const SO_THAY = [JSON.stringify({ id: 'd-0', type: 'seal', gate: 1, at: '2026-11-29T00:00:00Z' }), dongSo('d-1'), dongSo('d-2'),
  dongSo('d-3', { supersedes: 'd-1' }), dongSo('d-4'), dongSo('d-5', { supersedes: 'd-4' }), dongSo('d-6', { supersedes: 'd-5' })].join('\n') + '\n';
const khoiTreo = html => { const i = html.indexOf('Quyết định CHƯA duyệt'); if (i < 0) return ''; const j = html.indexOf('class="lab"', i + 30); return html.slice(i, j < 0 ? undefined : j); };
function kiemBiThay(goi = GOI_LANH) {
  const html = chayThe(hoSo({ tep: { 'decisions.jsonl': SO_THAY } }), { gate: 2, goi });
  const treo = khoiTreo(html);
  const loi = [];
  for (const id of ['d-1', 'd-4', 'd-5']) if (treo.includes(`quyết định ${id} riêng`)) loi.push(`${id} in như còn hiệu lực`);
  for (const id of ['d-2', 'd-3', 'd-6']) if (!treo.includes(`quyết định ${id} riêng`)) loi.push(`${id} vắng khỏi Treo`);
  const k = (html.split('data-khoi="bi-thay"')[1] || '').split('</div>')[0];
  for (const c of ['d-1 → d-3', 'd-4 → d-5', 'd-5 → d-6']) if (!k.includes(c)) loi.push(`khối bị thay thiếu «${c}»`);
  return loi;
}
test('XC-04 bi-thay', () => { assert.deepEqual(kiemBiThay(), []); });
function kiemMotLuat(goi = GOI_LANH) {
  const WR = require_(path.join(goi, 'acceptance-gate', 'lib', 'workspace-record.cjs'));
  const loi = [];
  if (typeof WR.idBiThay !== 'function') return ['workspace-record không xuất idBiThay'];
  const s = WR.idBiThay([{ id: 'a' }, { id: 'b', supersedes: 'a' }, { id: 'c', supersedes: 'c' }]);
  if (!s.has('a') || s.has('b') || s.has('c')) loi.push(`idBiThay ra ${JSON.stringify([...s])}`);
  const nghi = JSON.stringify({ id: 'n-1', type: 'nghi', by: 'A', at: '2026-11-29T00:00:00Z', decision: 'nghỉ' });
  if (!WR.hoSoNghi({ ledgerText: nghi })) loi.push('dòng nghỉ không được đọc');
  if (WR.hoSoNghi({ ledgerText: nghi + '\n' + JSON.stringify({ id: 'm-1', supersedes: 'n-1' }) })) loi.push('nghỉ không bị mở lại');
  const tt = JSON.stringify({ id: 't-1', type: 'thuc-te', by: 'A', at: '2026-11-29T00:00:00Z', build_sha: 'abc', decision: 'xong' });
  if (WR.thucTe(tt + '\n' + JSON.stringify({ id: 'm-2', supersedes: 't-1' }))) loi.push('quan sát không bị mở lại');
  const src = readFileSync(path.join(goi, 'acceptance-gate', 'lib', 'workspace-record.cjs'), 'utf8');
  if ((src.match(/e\.supersedes && String\(e\.supersedes\)/g) || []).length) loi.push('còn vị từ supersedes viết tay trong thư viện');
  return loi;
}
test('XC-04 mot-luat', () => { assert.deepEqual(kiemMotLuat(), []); });
test('XC-04 da-ky', () => {
  const coKhoa = hoSo({ status: DA_KY, tep: { 'decisions.jsonl': SO_THAY } });
  const boKhoa = hoSo({ status: DA_KY, tep: { 'decisions.jsonl': SO_THAY.replace(/,"supersedes":"d-\d"/g, '') } });
  const exA = chayThe(coKhoa, { gate: 2, extract: true });
  assert.equal(exA.bi_thay, undefined);
  const chuan = s => s.split(coKhoa.d).join('<goc>').split(boKhoa.d).join('<goc>');
  assert.equal(chuan(chayThe(coKhoa, { gate: 2 })), chuan(chayThe(boKhoa, { gate: 2 })), 'thẻ đã ký phải như khi sổ không có supersedes');
});
test('XC-04-do the-khong-goi', () => {
  assert.deepEqual(kiemBiThay(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', 'const biThayG2 = dangTrinhKyG2 ? WR_BI_THAY.idBiThay(ledger.entries) : new Set();', 'const biThayG2 = new Set();');
  assert.ok(kiemBiThay(goi).includes('d-1 in như còn hiệu lực'), kiemBiThay(goi).join(' | '));
});
test('XC-04-do lib-so-nham', () => {
  assert.deepEqual(kiemMotLuat(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/workspace-record.cjs', 'if (e && e.supersedes != null && String(e.supersedes) !== String(e.id)) s.add(String(e.supersedes));', 'if (e && e.supersedes != null && String(e.supersedes) !== String(e.id)) s.add(String(e.id));');
  assert.ok(kiemMotLuat(goi).includes('nghỉ không bị mở lại'), kiemMotLuat(goi).join(' | '));
});
