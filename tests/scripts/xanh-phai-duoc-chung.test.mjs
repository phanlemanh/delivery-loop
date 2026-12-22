// xanh-phai-duoc-chung.test.mjs — hồ sơ xanh-phai-duoc-chung (vòng gốc: lát A bên đọc ba trạng thái, lát B bước 1 bảng
// điều kiện của PASS). Tên ca = «XC-0<n> …» theo AC-n («XC-10 …» cho AC-10); chiều đỏ «XC-0<n>-do …». Mỗi ca đỏ chạy CHÍNH
// phép đo trên một bản sao gói `plugins/` bị tiêm (thay một chuỗi), SAU khi bản lành xanh trên cùng fixture; bước tiêm phải
// đổi được tệp, và thông điệp ghim nguyên văn. Fixture do mã sinh trong lượt; đường dẫn suy từ vị trí tệp này; không ca
// nào so với bản kit cũ ghim cứng.
// Chạy: `node --test --test-reporter=tap tests/scripts/xanh-phai-duoc-chung.test.mjs` (lọc bằng --test-name-pattern).
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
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
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', 'const DA_KY_RE = new RegExp(`^(${require(\'../lib/workspace-record.cjs\').DA_THONG_CONG_2.join(\'|\')})$`, \'i\');', 'const DA_KY_RE = /^$^/;');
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
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', "const biThayG2 = /^(implemented|verified)$/i.test(status) ? WR_BI_THAY.idBiThay(ledger.entries) : new Set();", 'const biThayG2 = new Set();');
  assert.ok(kiemBiThay(goi).includes('d-1 in như còn hiệu lực'), kiemBiThay(goi).join(' | '));
});
test('XC-04-do lib-so-nham', () => {
  assert.deepEqual(kiemMotLuat(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/lib/workspace-record.cjs', 'if (e && e.supersedes != null && String(e.supersedes) !== String(e.id)) s.add(String(e.supersedes));', 'if (e && e.supersedes != null && String(e.supersedes) !== String(e.id)) s.add(String(e.id));');
  assert.ok(kiemMotLuat(goi).includes('nghỉ không bị mở lại'), kiemMotLuat(goi).join(' | '));
});

// ══ AC-5 / AC-6 — bảng điều kiện của PASS: bên viết (workflow qua harness) và bên đọc (lib) ═══════════════
const { runWorkflow } = await import(path.join(KIT, 'tests', 'workflows', 'harness.mjs'));
const WF_REL = 'feature-loop/workflows/acceptance-verify.js';
const rutKhoi = (src, ten) => { const m = src.match(new RegExp(`// <<<${ten}\\n([\\s\\S]*?)\\n// ${ten}>>>`)); if (!m) throw new Error(`thiếu marker ${ten}`); return m[1]; };

// Kho thử cho s4-args (args THẬT do bên viết của kit sinh, rồi mỗi ô vá đúng phần của nó).
// Hồ sơ luot-cham-chi-sinh-khi-vat-doi: suites_after_evals vắng nay = bật — kho mẫu khai tắt tường minh; hàng nào cần
// bật thì tự thêm trường vào args (hàng `lenh-chung-khong-chay`).
const CONFIG_KHO = 'schema_version: 1\nexecutors:\n  test:\n    suite: "true"\nfeature_loop:\n  suite_keys:\n    - executors.test.suite\n  suites_after_evals: false\n';
const EVALS_KHO = 'schema_version: 1\nfeature_slug: x\nevals:\n'
  + '  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: bash scripts/a.sh\n    expected: thoat 0\n'
  + '  - id: E2\n    criterion: AC-2\n    executor: test\n    cmd: bash scripts/b.sh\n    expected: thoat 0\n';
function khoS4({ evals = EVALS_KHO, tepThem = {} } = {}) {
  const d = thuMucMoi('kho');
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  const tep = { 'scripts/a.sh': '#!/usr/bin/env bash\nexit 0\n', 'scripts/b.sh': '#!/usr/bin/env bash\nexit 0\n', 'src/a.js': 'a\n', ...tepThem };
  for (const [f, s] of Object.entries(tep)) { mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); writeFileSync(path.join(d, f), s); }
  mkdirSync(path.join(d, '_acceptance', 'x'), { recursive: true });
  writeFileSync(path.join(d, '_acceptance', 'config.yaml'), CONFIG_KHO);
  writeFileSync(path.join(d, '_acceptance', 'x', 'contract.md'), '---\nschema_version: 1\nslug: x\nrisk_tier: T2\nstatus: implemented\n---\n\n## Criteria\n\n- **AC-1** — Given a, When b, Then c.\n- **AC-2** — Given a, When b, Then d.\n');
  writeFileSync(path.join(d, '_acceptance', 'x', 'evals.yaml'), evals);
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'goc');
  const goc = git(d, 'rev-parse', 'HEAD');
  writeFileSync(path.join(d, 'src', 'a.js'), 'b\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'vat');
  return { d, goc, slug: 'x' };
}
function s4Args(kho, goi = GOI_LANH) {
  const out = path.join(kho.d, 'args.json');
  const r = spawnSync(process.execPath, [path.join(goi, 'feature-loop', 'scripts', 's4-args.mjs'), '--slug', kho.slug, '--root', kho.d,
    '--ag-root', path.join(goi, 'acceptance-gate'), '--out', out, '--diff-base', kho.goc], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`s4-args thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return { args: JSON.parse(readFileSync(out, 'utf8')), stderr: r.stderr };
}
let ARGS_GOC = null;
const argsGoc = () => (ARGS_GOC ||= s4Args(khoS4()).args);

// Trả lời giả của mọi tác tử. `o` đè từng nhãn: o.may[cmd] = {exitCode} | null · o.ui[id] · o.judge[id] = [verdict…] ·
// o.review[key] = findings | null · o.triage = rows | null · o.refute = null (chết) · o.baseline = trả lời.
function baoCaoGiaWf(args) {
  const ids = (args.evals || []).map(e => e.id);
  return ['---', 'feature_slug: x', 'verdict: PASS', `verified_commit: ${VC}`, '---', '', '# Evidence Report: x', '', '| Eval | Criterion | Executor | Verdict |', '|---|---|---|---|',
    ...ids.map(id => `| ${id} | AC-1 | test | PASS |`), '', '## Evidence', '', ...ids.flatMap(id => [`- eval: ${id}`, `  run_id: run-${id}-0001`, '  exit_code: 0', '  verifier: script', '']), ''].join('\n');
}
function traLoi(args, o = {}) {
  const dem = new Map();
  return (call) => {
    const l = call.label;
    if (l.startsWith('machine:')) {
      const cmdNhan = l.slice('machine:'.length).replace(/#\d+$/, '');
      const k = Object.keys(o.may || {}).find(c => cmdNhan === c.slice(0, 40) || cmdNhan.includes(' ' + c));
      if (k) {
        const v = o.may[k];
        if (typeof v === 'function') { const n = (dem.get(k) || 0) + 1; dem.set(k, n); return v(n); }
        return v === null ? null : { outputTail: 'x', runId: '', cannotRun: false, ...v };
      }
      return { exitCode: 0, outputTail: 'ok\n__EXIT=0', runId: '', cannotRun: false };
    }
    if (l.startsWith('ui:')) { const id = l.slice(3); const v = (o.ui || {})[id]; return v === null ? null : { exitCode: 0, outputTail: 'ok', screenshotPath: '', observed: 'thấy đủ màn', cannotRun: false, ...(v || {}) }; }
    if (l.startsWith('judge:')) { const [, id, lens] = l.split(':'); const ds = (o.judge || {})[id]; if (ds === null) return null; const i = ['domain-correctness', 'operational-feasibility', 'spec-alignment'].indexOf(lens); return { verdict: ds ? ds[i] : 'PASS', rationale: 'ok' }; }
    if (l.startsWith('review:')) { const key = l.slice(7); const v = (o.review || {})[key]; if (v === null) return null; return { findings: v || o.findings || [] }; }
    if (l === 'triage') return o.triage === null ? null : { triaged: o.triage || [] };
    if (l.startsWith('refute:')) return o.refute === null ? null : { refuted: false, reason: 'that' };
    if (l.startsWith('baseline:') || l === 'baseline') return o.baseline === undefined ? { results: [] } : o.baseline;
    if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: VC };
    if (l === 'synthesize:report') return o.baoCao === undefined ? { report: baoCaoGiaWf(args), findings: '# Findings\n' } : o.baoCao;
    return null;
  };
}
async function chayWf(args, o = {}, goi = GOI_LANH) {
  const src = readFileSync(path.join(goi, WF_REL), 'utf8');
  const { result } = await runWorkflow(path.join(goi, WF_REL), args, traLoi(args, o), src);
  return result;
}
const dongBang = r => (r.runLog || []).map(l => JSON.parse(l)).filter(o => o.kind === 'bang-dieu-kien');
const bangCua = r => { const d = dongBang(r); return d.length === 1 ? Object.fromEntries(d[0].hang.map(h => [h.ma, h.trang_thai])) : { __so_dong: d.length }; };

const FD = (title, severity, file = 'src/a.js') => ({ title, file, line: 1, severity, detail: 'chi tiết', source: 'bugs' });
const TR = (f, inContract, extra = {}) => ({ title: f.title, file: f.file, inContract, acRef: inContract ? 'AC-1' : null, rationale: 'vì', proposal: inContract ? null : 'known-limits', plain: inContract ? null : 'người dùng gặp', can_cu: 'căn cứ', ...extra });
const JE = { id: 'E5', criterion: 'AC-2', executor: 'judgment', question: 'đủ chưa?', inputs: ['/tmp/x.md'], expected: 'đủ' };
const UE = { id: 'E4', criterion: 'AC-2', executor: 'ui-check', steps: ['mở'], expected: 'thấy', paths: [] };
const KHONG_NEN = { runBaseline: false, carriedAnalyst: { fromRound: 1, nonDiscriminating: [] } };
// Hàng của ô gốc (args do s4-args sinh, không đường nền, mọi tác tử trả lành) — viết TRƯỚC; mỗi ô chỉ ghi phần khác.
const GOC = { E1: 'dat', E2: 'dat', 'lenh:true': 'dat', may: 'dat', 'duong-nen': 'mang-sang', 'tim-loi:conventions': 'dat', 'tim-loi:bugs': 'dat', 'tim-loi:measurement': 'khong-chay', 'soat-kho': 'khong-chay' };
// Ma trận: một ô cho mỗi nhánh luật của bảng ở design doc §4. `mong` đè GOC (null = hàng không được có).
const MA_TRAN = [
  { ten: 'goc', mong: {} },
  { ten: 'eval-do', o: { may: { 'scripts/b.sh': { exitCode: 1 } } }, mong: { E2: 'do' }, verdict: 'REJECT' },
  { ten: 'eval-khong-chay-duoc', o: { may: { 'scripts/b.sh': { cannotRun: true, reason: 'thiếu môi trường' } } }, mong: { E2: 'khong-doc', may: 'khong-doc' } },
  { ten: 'eval-tac-tu-chet', o: { may: { 'scripts/b.sh': null } }, mong: { E2: 'khong-doc', may: 'khong-doc' } },
  { ten: 'eval-pass-rate', a: a => ({ ...a, evals: a.evals.map(e => (e.id === 'E2' ? { ...e, runs: 3 } : e)) }), o: { may: { 'scripts/b.sh': n => ({ exitCode: n === 2 ? 1 : 0, outputTail: 'x', runId: '', cannotRun: false }) } }, mong: { E2: 'do' } },
  { ten: 'eval-mang-sang', a: a => ({ ...a, carriedEvals: [{ id: 'E2', runId: 'run-goc-E2', fromRound: 2, verifiedAt: '2026-11-01T00:00:00Z', cmd: 'bash scripts/b.sh' }] }), mong: { E2: 'mang-sang' } },
  { ten: 'eval-not-run', a: a => ({ ...a, evalsNotRun: ['E9'] }), mong: { E9: 'khong-chay' } },
  { ten: 'co-c6', a: a => ({ ...a, coVangEval: { pathsVang: [{ id: 'E1', muc: 'src/vang.js' }], mergeBase: [] } }), mong: { E1: 'chay-ma-rong' } },
  { ten: 'co-c7', a: a => ({ ...a, coVangEval: { pathsVang: [], mergeBase: [{ id: 'E2', tep: 'scripts/b.sh' }] } }), mong: { E2: 'chay-ma-rong' } },
  { ten: 'ui-dat', a: a => ({ ...a, evals: [...a.evals, UE] }), mong: { E4: 'dat', 'giao-dien': 'dat' } },
  { ten: 'ui-do', a: a => ({ ...a, evals: [...a.evals, UE] }), o: { ui: { E4: { exitCode: 1 } } }, mong: { E4: 'do', 'giao-dien': 'dat' }, verdict: 'REJECT' },
  { ten: 'ui-chet', a: a => ({ ...a, evals: [...a.evals, UE] }), o: { ui: { E4: null } }, mong: { E4: 'khong-doc', 'giao-dien': 'khong-doc' } },
  { ten: 'ui-mang-sang', a: a => ({ ...a, evals: [...a.evals, UE], carriedEvals: [{ id: 'E4', runId: 'run-goc-E4', fromRound: 1, verifiedAt: '2026-11-01T00:00:00Z' }] }), mong: { E4: 'mang-sang' } },
  { ten: 'hoi-dong-pass', a: a => ({ ...a, evals: [...a.evals, JE] }), mong: { E5: 'dat', 'hoi-dong': 'dat' } },
  { ten: 'hoi-dong-fail', a: a => ({ ...a, evals: [...a.evals, JE] }), o: { judge: { E5: ['FAIL', 'FAIL', 'PASS'] } }, mong: { E5: 'do', 'hoi-dong': 'dat' } },
  { ten: 'hoi-dong-khong-da-so', a: a => ({ ...a, evals: [...a.evals, JE] }), o: { judge: { E5: ['PASS', 'FAIL', 'UNCERTAIN'] } }, mong: { E5: 'khong-doc', 'hoi-dong': 'dat' } },
  { ten: 'hoi-dong-chet', a: a => ({ ...a, evals: [...a.evals, JE] }), o: { judge: { E5: null } }, mong: { E5: 'khong-doc', 'hoi-dong': 'khong-doc' } },
  { ten: 'hoi-dong-khong-input', a: a => ({ ...a, evals: [...a.evals, { ...JE, inputs: [] }] }), mong: { E5: 'khong-doc', 'hoi-dong': 'dat' } },
  { ten: 'hoi-dong-mang-sang', a: a => ({ ...a, evals: [...a.evals, JE], carriedPanels: [{ evalId: 'E5', proposal: 'PASS', votes: [], fromRound: 1 }] }), mong: { E5: 'mang-sang', 'hoi-dong': 'mang-sang' } },
  { ten: 'tim-loi-chet', o: { review: { bugs: null } }, mong: { 'tim-loi:bugs': 'khong-doc' } },
  { ten: 'soat-kho-co', a: a => ({ ...a, reviewSkillPath: '/kho/.claude/skills/soat/SKILL.md' }), mong: { 'tim-loi:conventions': null, 'tim-loi:invariants': 'dat', 'soat-kho': 'dat' } },
  { ten: 'soat-kho-chet', a: a => ({ ...a, reviewSkillPath: '/kho/.claude/skills/soat/SKILL.md' }), o: { review: { invariants: null } }, mong: { 'tim-loi:conventions': null, 'tim-loi:invariants': 'khong-doc', 'soat-kho': 'khong-doc' } },
  { ten: 'tim-loi-khong-spawn', a: a => ({ ...a, vungVat: [] }), mong: { 'tim-loi:conventions': 'khong-chay', 'tim-loi:bugs': 'khong-chay' } },
  { ten: 'soat-kho-vung-vat-rong', a: a => ({ ...a, vungVat: [], reviewSkillPath: '/kho/.claude/skills/soat/SKILL.md' }), mong: { 'tim-loi:conventions': null, 'tim-loi:invariants': 'khong-chay', 'tim-loi:bugs': 'khong-chay', 'soat-kho': 'khong-chay' } },
  { ten: 'phan-loai-hong', o: { findings: [FD('lỗi a', 'medium')], triage: null }, mong: { 'phan-loai': 'khong-doc', 'phan-bac': 'dat', 'muc:chua-phan-loai': 'do' }, verdict: 'PENDING-JUDGMENT' },
  { ten: 'refuter-chet', o: { findings: [FD('lỗi a', 'medium')], triage: [TR(FD('lỗi a', 'medium'), true)], refute: null }, mong: { 'phan-loai': 'dat', 'phan-bac': 'khong-doc', 'muc:chua-bac-bo': 'khong-doc' } },
  { ten: 'muc-trong-vua-thap', o: { findings: [FD('lỗi v', 'medium'), FD('lỗi t', 'low')], triage: [TR(FD('lỗi v', 'medium'), true), TR(FD('lỗi t', 'low'), true)] }, mong: { 'phan-loai': 'dat', 'phan-bac': 'dat', 'muc:trong:medium': 'do', 'muc:trong:low': 'do' }, verdict: 'PENDING-JUDGMENT' },
  { ten: 'muc-ngoai-nang-vua', o: { findings: [FD('lỗi n', 'high'), FD('lỗi v', 'medium')], triage: [TR(FD('lỗi n', 'high'), false), TR(FD('lỗi v', 'medium'), false)] }, mong: { 'phan-loai': 'dat', 'muc:ngoai:high': 'do', 'muc:ngoai:medium': 'do' }, verdict: 'PASS' },
  { ten: 'muc-mang-sang', a: a => ({ ...a, round: 2, carriedFindings: [{ file: 'src/a.js', title: 'lỗi cũ', severity: 'medium', fromRound: 1, plain: 'p', can_cu: 'c', proposal: 'known-limits' }] }), mong: { 'muc:ngoai:mang-sang': 'mang-sang' } },
  { ten: 'nen-do-tron', a: a => ({ ...a, runBaseline: true }), o: { baseline: { results: [{ cmd: 'bash scripts/a.sh', baselineExit: 1 }, { cmd: 'bash scripts/b.sh', baselineExit: 1 }] } }, mong: { 'duong-nen': 'dat' } },
  { ten: 'nen-khong-phan-biet', a: a => ({ ...a, runBaseline: true }), o: { baseline: { results: [{ cmd: 'bash scripts/a.sh', baselineExit: 0 }, { cmd: 'bash scripts/b.sh', baselineExit: 1 }] } }, mong: { 'duong-nen': 'chay-ma-rong' } },
  { ten: 'nen-ha-tang', a: a => ({ ...a, runBaseline: true }), o: { baseline: null }, mong: { 'duong-nen': 'khong-doc' } },
  { ten: 'lenh-chung-do', o: { may: { true: { exitCode: 1 } } }, mong: { 'lenh:true': 'do' }, verdict: 'REJECT' },
  { ten: 'lenh-chung-chet', o: { may: { true: null } }, mong: { 'lenh:true': 'khong-doc', may: 'khong-doc' } },
  { ten: 'lenh-chung-khong-chay-duoc', o: { may: { true: { cannotRun: true, reason: 'thiếu môi trường' } } }, mong: { 'lenh:true': 'khong-doc', may: 'khong-doc' } },
  { ten: 'ui-khong-chay-duoc', a: a => ({ ...a, evals: [...a.evals, UE] }), o: { ui: { E4: { cannotRun: true, reason: 'không mở được trình duyệt' } } }, mong: { E4: 'khong-doc', 'giao-dien': 'dat' } },
  { ten: 'nen-thieu-lenh', a: a => ({ ...a, runBaseline: true }), o: { baseline: { results: [{ cmd: 'bash scripts/a.sh', baselineExit: 1 }] } }, mong: { 'duong-nen': 'khong-doc' } },
  { ten: 'eval-het-gioi-han', a: a => ({ ...a, evals: a.evals.map(e => (e.id === 'E2' ? { ...e, expected_exit: 2 } : e)) }), mong: { E2: 'dat' } },
  { ten: 'muc-trong-nang', o: { findings: [FD('lỗi n', 'high')], triage: [TR(FD('lỗi n', 'high'), true)] }, mong: { 'phan-loai': 'dat', 'phan-bac': 'dat', 'muc:trong:high': 'do' }, verdict: 'REJECT' },
  // Hồ sơ luot-cham-khong-chay-lai-dieu-da-biet: khoá bộ test mang sang theo suite_paths (H2a) và chuỗi bộ test không mở
  // khi một lệnh eval đỏ dưới suites_after_evals (H2b) — hai nhánh `them(` mới của hàng `lenh`.
  { ten: 'lenh-chung-mang-sang', a: a => ({ ...a, carriedSuites: [{ key: 'executors.test.x', cmd: 'true', runId: 'run-goc-true-0001', fromRound: 1, verifiedAt: '2026-11-01T00:00:00Z' }] }), mong: { 'lenh:true': 'mang-sang' } },
  { ten: 'lenh-chung-khong-chay', a: a => ({ ...a, suitesAfterEvals: true }), o: { may: { 'scripts/b.sh': { exitCode: 1 } } }, mong: { E2: 'do', 'lenh:true': 'khong-chay' }, verdict: 'REJECT' },
];
const argsO = (o) => { const a0 = JSON.parse(JSON.stringify(argsGoc())); const a1 = { ...a0, ...KHONG_NEN }; return o.a ? o.a(a1) : a1; };

// Danh sách nhánh RÚT TỪ BÊN VIẾT (không từ ma trận): mỗi lời gọi `them(` trong khối DUNG-BANG là một chỗ ghi hàng,
// và mỗi trạng thái đóng viết nguyên văn trên dòng ấy là một nhánh. Bản đo gắn số chỗ ghi `_nhanh` vào từng hàng
// (đổi tên lời gọi, không đổi hành vi), nên ma trận biết ô nào chạm nhánh nào — thêm một nhánh vào bên viết mà
// không thêm ô là đỏ.
const TRANG_THAI_DONG = ['dat', 'do', 'mang-sang', 'khong-chay', 'chay-ma-rong', 'khong-doc'];
function nhanhBenViet(src) {
  const i = src.indexOf('// <<<DUNG-BANG'), j = src.indexOf('// DUNG-BANG>>>');
  if (i < 0 || j < 0) throw new Error('thiếu hai chú thích DUNG-BANG');
  const khoi = src.slice(i, j);
  const nhanh = []; let k = 0;
  const doMa = khoi.split('\n').map((dong) => {
    const so = (dong.match(/\bthem\(/g) || []).length;
    if (!so) return dong;
    if (so > 1) throw new Error(`một dòng có ${so} lời gọi them( — không gán được nhánh: ${dong.trim()}`);
    k += 1;
    const tt = [...dong.matchAll(/'([a-z-]+)'/g)].map(m => m[1]).filter(s => TRANG_THAI_DONG.includes(s));
    if (!tt.length) throw new Error(`chỗ ghi hàng ${k} không có trạng thái đóng viết nguyên văn: ${dong.trim()}`);
    for (const t of new Set(tt)) nhanh.push(`${k}:${t}`);
    return dong.replace(/\bthem\(/, `themN(${k})(`);
  }).join('\n').replace(/(const them = [^\n]*\n)/, '$1  const themN = n => (l, m, nh, t, x = {}) => them(l, m, nh, t, { ...x, _nhanh: n })\n');
  if (!/const themN = /.test(doMa)) throw new Error('không chèn được bộ gắn số nhánh');
  return { nhanh, srcDo: src.slice(0, i) + doMa + src.slice(j) };
}
async function kiemMaTran(goi = GOI_LANH, maTran = MA_TRAN) {
  const loi = [];
  const { nhanh, srcDo } = nhanhBenViet(readFileSync(path.join(goi, WF_REL), 'utf8'));
  const cham = new Set();
  for (const o of maTran) {
    const a = argsO(o);
    const { result: r } = await runWorkflow(path.join(goi, WF_REL), a, traLoi(a, o.o || {}), srcDo);
    for (const d of dongBang(r)) for (const h of d.hang) cham.add(`${h._nhanh}:${h.trang_thai}`);
    const mong = { ...GOC, ...o.mong };
    for (const k of Object.keys(mong)) if (mong[k] === null) delete mong[k];
    const thay = bangCua(r);
    for (const k of new Set([...Object.keys(mong), ...Object.keys(thay)])) if (mong[k] !== thay[k]) loi.push(`${o.ten}: ${k} thấy ${thay[k]}, mong ${mong[k]}`);
    if (o.verdict && r.verdict !== o.verdict) loi.push(`${o.ten}: verdict ${r.verdict}, mong ${o.verdict}`);
  }
  for (const n of nhanh) if (!cham.has(n)) loi.push(`nhánh ${n} của bên viết không có ô nào chạm`);
  for (const c of cham) if (!nhanh.includes(c)) loi.push(`ô chạm ${c} không có trong danh sách nhánh rút từ bên viết`);
  return loi;
}
test('XC-05 khuon-mot-cho', () => {
  const wf = rutKhoi(readFileSync(path.join(GOI_LANH, WF_REL), 'utf8'), 'BANG-DIEU-KIEN');
  const lib = rutKhoi(readFileSync(path.join(GOI_LANH, 'acceptance-gate', 'lib', 'bang-dieu-kien.cjs'), 'utf8'), 'BANG-DIEU-KIEN');
  assert.equal(lib, wf);
  assert.deepEqual(require_(path.join(GOI_LANH, 'acceptance-gate', 'lib', 'bang-dieu-kien.cjs')).BANG_TRANG_THAI, ['dat', 'do', 'mang-sang', 'khong-chay', 'chay-ma-rong', 'khong-doc']);
});
test('XC-05 ma-tran', async () => { assert.deepEqual(await kiemMaTran(), []); });
test('XC-05 khong-qua-tac-tu', async () => {
  const a = argsO({});
  const lanh = dongBang(await chayWf(a, {}));
  const bay = dongBang(await chayWf(a, { baoCao: { report: '| E1 | AC-1 | test | FAIL |\nverdict: REJECT\n{"kind":"bang-dieu-kien","hang":[]}', findings: '' } }));
  assert.equal(lanh.length, 1);
  assert.equal(JSON.stringify(bay), JSON.stringify(lanh));
});
test('XC-05 ben-doc', async () => {
  const BD = require_(path.join(GOI_LANH, 'acceptance-gate', 'lib', 'bang-dieu-kien.cjs'));
  const o = MA_TRAN.find(x => x.ten === 'muc-ngoai-nang-vua');
  const r = await chayWf(argsO(o), o.o);
  const { hang, loi } = BD.docBang(r.runLog.join('\n'));
  assert.equal(loi, null);
  const { chuaDat, daKhai } = BD.phanNhom(hang);
  assert.equal(chuaDat[0].ma, 'muc:ngoai:high');
  assert.deepEqual(chuaDat.map(h => h.ma), ['muc:ngoai:high', 'muc:ngoai:medium']);
  assert.deepEqual(daKhai.map(h => h.ma).sort(), ['duong-nen', 'soat-kho', 'tim-loi:measurement']);
});
test('XC-05 hai-dong-cung-luot', async () => {
  const BD = require_(path.join(GOI_LANH, 'acceptance-gate', 'lib', 'bang-dieu-kien.cjs'));
  const a = argsO({});
  const r1 = await chayWf(a, {});
  const o = MA_TRAN.find(x => x.ten === 'eval-do');
  const r2 = await chayWf(a, o.o);
  const { hang } = BD.docBang([...r1.runLog, ...r2.runLog].join('\n'));
  assert.equal(hang.find(h => h.ma === 'E2').trang_thai, 'do', 'phải lấy dòng cuối cùng lượt');
});
test('XC-05 muc-la', async () => {
  const f = FD('lỗi lạ', 'critical');
  const r = await chayWf(argsO({}), { findings: [f], triage: [TR(f, false)] });
  assert.equal(bangCua(r)['muc:ngoai:khac'], 'do');
});
test('XC-05-do bo-soat-kho', async () => {
  assert.deepEqual(await kiemMaTran(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem(WF_REL, "  } else them('lan', 'soat-kho', BANG_NHAN_LAN['soat-kho'], 'khong-chay', { ly_do: 'thiếu tham số reviewSkillPath — làn soát theo quy ước chung chạy thay' })", '  }');
  const loi = await kiemMaTran(goi);
  assert.ok(loi.includes('goc: soat-kho thấy undefined, mong khong-chay'), `thiếu hàng soat-kho — ${loi.slice(0, 3).join(' | ')}`);
});
test('XC-05 gan-so-khong-doi-hanh-vi', async () => {
  // Bản đo chỉ đổi tên lời gọi: bảng của nó (bỏ `_nhanh`) phải bằng bảng của bản gốc trên cùng ô.
  const { srcDo } = nhanhBenViet(readFileSync(path.join(GOI_LANH, WF_REL), 'utf8'));
  for (const ten of ['goc', 'muc-ngoai-nang-vua', 'nen-thieu-lenh']) {
    const o = MA_TRAN.find(x => x.ten === ten); const a = argsO(o);
    const goc = dongBang(await chayWf(a, o.o || {}))[0].hang;
    const { result } = await runWorkflow(path.join(GOI_LANH, WF_REL), a, traLoi(a, o.o || {}), srcDo);
    const doHang = dongBang(result)[0].hang.map(({ _nhanh, ...h }) => { assert.ok(Number.isInteger(_nhanh), `${ten}: hàng ${h.ma} thiếu số nhánh`); return h; });
    assert.equal(JSON.stringify(doHang), JSON.stringify(goc), ten);
  }
});
test('XC-05-do nhanh-khong-o', async () => {
  assert.deepEqual(await kiemMaTran(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem(WF_REL, "  if (args.reviewSkillPath) {\n    // Làn không spawn", "  if (args.__nhanhMoi) them('lan', 'moi', 'moi', 'chay-ma-rong')\n  if (args.reviewSkillPath) {\n    // Làn không spawn");
  const loi = await kiemMaTran(goi);
  assert.equal(loi.length, 1, loi.join(' | '));
  assert.match(loi[0], /^nhánh \d+:chay-ma-rong của bên viết không có ô nào chạm$/);
});
test('XC-05-do bo-o', async () => {
  assert.deepEqual(await kiemMaTran(), [], 'bản lành phải xanh trước');
  const loi = await kiemMaTran(GOI_LANH, MA_TRAN.filter(o => o.ten !== 'nen-thieu-lenh'));
  assert.equal(loi.length, 1, loi.join(' | '));
  assert.match(loi[0], /^nhánh \d+:khong-doc của bên viết không có ô nào chạm$/);
});
test('XC-05-do khong-doc-thanh-do', async () => {
  assert.deepEqual(await kiemMaTran(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem(WF_REL, "else if (m.cannotRun) them('eval', e.id, nhanEval(e), 'khong-doc', { ly_do: String(m.reason || 'không chạy được') })\n    else if (m.variance)", "else if (m.cannotRun) them('eval', e.id, nhanEval(e), 'do', { ly_do: String(m.reason || 'không chạy được') })\n    else if (m.variance)");
  const loi = await kiemMaTran(goi);
  assert.ok(loi.includes('eval-khong-chay-duoc: E2 thấy do, mong khong-doc'), `E2 mong khong-doc — ${loi.join(' | ')}`);
});
test('XC-05-do trang-thai-la', async () => {
  const BD = require_(path.join(GOI_LANH, 'acceptance-gate', 'lib', 'bang-dieu-kien.cjs'));
  const lanh = await chayWf(argsO({}), {});
  assert.equal(BD.docBang(lanh.runLog.join('\n')).loi, null, 'bản lành phải xanh trước');
  const goi = banSaoTiem(WF_REL, "them('lan', 'may', BANG_NHAN_LAN.may, chet.length ? 'khong-doc' : 'dat'", "them('lan', 'may', BANG_NHAN_LAN.may, chet.length ? 'khong-doc' : 'xanh'");
  const r = await chayWf(argsO({}), {}, goi);
  assert.equal(BD.docBang(r.runLog.join('\n')).loi, 'trạng thái lạ: xanh');
});

// AC-6 — phán quyết bằng nhau có/không khối dựng bảng.
const goiKhongBang = () => {
  const src = readFileSync(path.join(GOI_LANH, WF_REL), 'utf8');
  const i = src.indexOf('// <<<DUNG-BANG'), j = src.indexOf('// DUNG-BANG>>>');
  if (i < 0 || j < 0) throw new Error('thiếu hai chú thích DUNG-BANG');
  return banSaoTiem(WF_REL, src.slice(i, j + '// DUNG-BANG>>>'.length), '');
};
async function kiemPhanQuyet(goiSo) {
  const loi = []; const coVerdict = new Set();
  for (const o of MA_TRAN) {
    const a = await chayWf(argsO(o), o.o || {});
    const b = await chayWf(argsO(o), o.o || {}, goiSo);
    coVerdict.add(a.verdict);
    for (const k of ['verdict', 'failedEvals', 'rejectFindings']) if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) loi.push(`${o.ten}: ${k} đổi ${JSON.stringify(a[k])} → ${JSON.stringify(b[k])}`);
  }
  return { loi, coVerdict };
}
test('XC-06 phan-quyet-giu', async () => {
  const { loi, coVerdict } = await kiemPhanQuyet(goiKhongBang());
  assert.deepEqual(loi, []);
  for (const v of ['PASS', 'REJECT', 'PENDING-JUDGMENT']) assert.ok(coVerdict.has(v), `ma trận thiếu ô verdict ${v}`);
});
test('XC-06 khong-khoa-moi', async () => {
  const src = readFileSync(path.join(GOI_LANH, WF_REL), 'utf8');
  const khoi = src.slice(src.indexOf('// <<<DUNG-BANG'), src.indexOf('// DUNG-BANG>>>'));
  const khoa = [...khoi.matchAll(/args\.([A-Za-z_]+)/g)].map(m => m[1]);
  assert.deepEqual([...new Set(khoa)].sort(), ['coVangEval', 'evals', 'reviewSkillPath', 'round'].sort(), 'khối chỉ đọc các args đã có');
  assert.ok(!/\bverdict\s*=/.test(khoi), 'khối không được gán verdict');
});
test('XC-06-do hang-do-keo-reject', async () => {
  assert.deepEqual((await kiemPhanQuyet(goiKhongBang())).loi, [], 'bản lành phải xanh trước');
  const goi = banSaoTiem(WF_REL, "  runLogLines.push(JSON.stringify({ ts: invokedAt, ...(invokedSha ? { sha: invokedSha } : {}), round: args.round, kind: 'bang-dieu-kien', hang }))",
    "  runLogLines.push(JSON.stringify({ ts: invokedAt, ...(invokedSha ? { sha: invokedSha } : {}), round: args.round, kind: 'bang-dieu-kien', hang }))\n  if (hang.some(h => h.trang_thai === 'do')) verdict = 'REJECT'");
  const goiSo = goiKhongBang();
  const loi = [];
  for (const o of MA_TRAN.filter(x => x.ten === 'muc-trong-vua-thap')) {
    const a = await chayWf(argsO(o), o.o || {}, goi);
    const b = await chayWf(argsO(o), o.o || {}, goiSo);
    if (a.verdict !== b.verdict) loi.push(`${o.ten}: verdict đổi ${b.verdict} → ${a.verdict}`);
  }
  assert.deepEqual(loi, ['muc-trong-vua-thap: verdict đổi PENDING-JUDGMENT → REJECT']);
});

// ══ AC-7 / AC-8 — khối «Điều kiện của PASS» trên thẻ; khứ hồi bên viết (workflow qua harness) → bên đọc (thẻ) ═══════
const CO_C2 = 'eval mang kết quả từ lượt trước', CO_C7 = 'Tệp lệnh tự tính điểm rẽ nhánh';
const khoiBang = html => { const i = html.indexOf('data-khoi="bang-dieu-kien"'); if (i < 0) return ''; const j = html.indexOf('</div></div>', i); return html.slice(i, j); };
// Ghi kết quả lượt chấm (do workflow viết) vào hồ sơ của kho rồi dựng thẻ.
function theTuLuot(kho, r, { status = 'verified', boBang = false, sua = null } = {}) {
  const ws = path.join(kho.d, '_acceptance', kho.slug);
  let log = r.runLog.filter(l => !(boBang && JSON.parse(l).kind === 'bang-dieu-kien'));
  if (sua) log = log.map(l => (JSON.parse(l).kind === 'bang-dieu-kien' ? sua(l) : l));
  writeFileSync(path.join(ws, 'run-log.jsonl'), log.join('\n') + '\n');
  writeFileSync(path.join(ws, 'evidence-report.md'), r.report);
  writeFileSync(path.join(ws, 'review-findings.md'), r.findings || '# Findings\n');
  const c = path.join(ws, 'contract.md');
  writeFileSync(c, readFileSync(c, 'utf8').replace(/^status: .*$/m, `status: ${status}`));
  return { d: kho.d, slug: kho.slug };
}
async function luotO(ten, { argsVa = a => a, goi = GOI_LANH } = {}) {
  const o = MA_TRAN.find(x => x.ten === ten);
  return chayWf(argsVa(argsO(o)), o.o || {}, goi);
}
function kiemKhoi(goi = GOI_LANH) {
  return luotO('muc-ngoai-nang-vua').then(r => {
    const hs = theTuLuot(khoS4(), r);
    const html = chayThe(hs, { gate: 2, goi });
    const loi = [];
    if (html.split('data-khoi="bang-dieu-kien"').length - 1 !== 1) return ['khối bang-dieu-kien vắng'];
    const k = khoiBang(html);
    const iNang = k.indexOf('ngoài hợp đồng, mức nặng'), iVua = k.indexOf('ngoài hợp đồng, mức vừa'), iKhai = k.indexOf('Đã khai — không chạy hoặc mang sang');
    if (iNang < 0 || iVua < 0 || iNang > iVua) loi.push('hàng mức nặng không đứng đầu');
    if (iKhai < 0 || k.indexOf('Quy trình soát của kho') < iKhai) loi.push('hàng không chạy lọt vào nhóm chưa đạt');
    const ex = chayThe(hs, { gate: 2, extract: true, goi });
    if (!ex.bang_dieu_kien || ex.bang_dieu_kien.chua_dat[0].ma !== 'muc:ngoai:high') loi.push(`--extract ${JSON.stringify(ex.bang_dieu_kien)}`);
    return loi;
  });
}
test('XC-07 khoi', async () => { assert.deepEqual(await kiemKhoi(), []); });
test('XC-07 tat-ca-dat', async () => {
  const va = a => { const b = { ...a, reviewSkillPath: '/kho/.claude/skills/soat/SKILL.md' }; delete b.fileDoTrongDiff; return b; };
  const r = await luotO('nen-do-tron', { argsVa: va });
  const bang = bangCua(r);
  assert.ok(Object.values(bang).every(s => s === 'dat'), `ô phải toàn đạt: ${JSON.stringify(bang)}`);
  const a = theTuLuot(khoS4(), r), b = theTuLuot(khoS4(), r, { boBang: true });
  const chuan = s => s.split(a.d).join('<goc>').split(b.d).join('<goc>');
  assert.equal(chuan(chayThe(a, { gate: 2 })), chuan(chayThe(b, { gate: 2 })));
});
// Hồ sơ có đủ bốn điều cờ rời nói: mục trong hợp đồng (C3), eval mang sang (C2), paths vắng (C6), tệp lệnh tự tính (C7).
const EVALS_BON = 'schema_version: 1\nfeature_slug: x\nevals:\n'
  + '  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: bash scripts/a.sh\n    expected: thoat 0\n    paths: [src/vang.js]\n'
  + '  - id: E2\n    criterion: AC-2\n    executor: test\n    cmd: bash scripts/tu-tinh.sh\n    expected: thoat 0\n';
const TU_TINH = { 'scripts/tu-tinh.sh': '#!/usr/bin/env bash\nBASE=$(git merge-base origin/main HEAD)\ngit diff --name-only "$BASE" HEAD\n' };
async function hoSoBon(goi = GOI_LANH) {
  const kho = khoS4({ evals: EVALS_BON, tepThem: TU_TINH });
  const { args } = s4Args(kho, goi);
  const f = [FD('lỗi v', 'medium')];
  const r = await chayWf({ ...args, ...KHONG_NEN, round: 2, carriedEvals: [{ id: 'E1', runId: 'run-goc-E1', fromRound: 1, verifiedAt: '2026-11-01T00:00:00Z', cmd: 'bash scripts/a.sh' }] },
    { findings: f, triage: [TR(f[0], true)], baoCao: { report: baoCao(['E1', 'E2'], id => (id === 'E1' ? 'PASS (mang từ vòng 1)' : 'PASS')), findings: '# Findings\n' } }, goi);
  return { kho, r };
}
const bonCo = html => ({ c3: html.includes('data-khoi="trong-hop-dong"'), c2: html.includes(CO_C2), c6: html.includes(CO_C6), c7: html.includes(CO_C7) });
async function kiemMotLan(goi = GOI_LANH) {
  const { kho, r } = await hoSoBon(goi);
  const html = chayThe(theTuLuot(kho, r), { gate: 2, goi });
  // C3: khối «Trong hợp đồng» in cả khi có bảng (hồ sơ muc-trong-hop-dong-chan-pass AC-4) — «in hai lần» là cùng mục
  // vừa ở hàng của bảng vừa ở khối.
  const co = { ...bonCo(html), c3: bonCo(html).c3 && khoiBang(html).includes('lỗi v') };
  return Object.entries(co).filter(([, v]) => v).map(([k]) => `cờ ${k.toUpperCase()} in hai lần`);
}
test('XC-07 mot-lan', async () => { assert.deepEqual(await kiemMotLan(), []); });
test('XC-07 khong-bang', async () => {
  const { kho, r } = await hoSoBon();
  assert.deepEqual(bonCo(chayThe(theTuLuot(kho, r, { boBang: true }), { gate: 2 })), { c3: true, c2: true, c6: true, c7: true });
});
test('XC-07 bang-hong', async () => {
  const { kho, r } = await hoSoBon();
  for (const sua of [l => l.slice(0, -5), l => l.replace('"trang_thai":"dat"', '"trang_thai":"xanh"')]) {
    const hs = theTuLuot(kho, r, { sua });
    const ex = chayThe(hs, { gate: 2, extract: true });
    assert.ok((ex.khong_doc || []).some(k => k.nguon === 'run-log.jsonl: bảng điều kiện'), JSON.stringify(ex.khong_doc));
    assert.deepEqual(bonCo(chayThe(hs, { gate: 2 })), { c3: true, c2: true, c6: true, c7: true });
  }
});
test('XC-07 bang-luot-cu', async () => {
  const { kho, r } = await hoSoBon();
  const tally = r.runLog.map(l => JSON.parse(l)).find(o => o.kind === 'round-tally');
  const r2 = { ...r, runLog: [...r.runLog, JSON.stringify({ ...tally, ts: '2026-12-01T00:00:00Z', round: 3, verdict: 'BLOCKED' })] };
  const html = chayThe(theTuLuot(kho, r2), { gate: 2 });
  assert.equal(khoiBang(html), '', 'không được in bảng của lượt trước');
});
test('XC-07-do khong-doc-bang', async () => {
  assert.deepEqual(await kiemKhoi(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', "const bangDK = hienMucMo && BDK ? BDK.docBang(read(path.join(dir, 'run-log.jsonl'))) : { hang: null, loi: null };", 'const bangDK = { hang: null, loi: null };');
  assert.ok((await kiemKhoi(goi)).includes('khối bang-dieu-kien vắng'));
});
test('XC-07-do in-hai-lan', async () => {
  assert.deepEqual(await kiemMotLan(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', 'if (coVang.pathsVang.length && !coBang)', 'if (coVang.pathsVang.length)');
  assert.ok((await kiemMotLan(goi)).includes('cờ C6 in hai lần'), (await kiemMotLan(goi)).join(' | '));
});

// AC-8 — bốn ca issue, mỗi ca có đối chứng dương trên cùng fixture.
async function khoiCuaO(ten, argsVa) { const r = await luotO(ten, { argsVa }); return { r, k: khoiBang(chayThe(theTuLuot(khoS4(), r), { gate: 2 })) }; }
test('XC-08 i43', async () => {
  const { r, k } = await khoiCuaO('muc-trong-vua-thap');
  assert.equal(r.verdict, 'PENDING-JUDGMENT');   // muc-trong-hop-dong-chan-pass: mục vừa/thấp trong hợp đồng chờ người quyết
  // muc-trong-hop-dong-chan-pass AC-4: mục trong hợp đồng mức vừa/thấp lên khối «Trong hợp đồng» (tên · tệp · AC · hai lối),
  // hàng của bảng nhường chỗ để mục không in hai lần.
  const html = chayThe(theTuLuot(khoS4(), r), { gate: 2 });
  const c3 = (html.match(/<div data-khoi="trong-hop-dong">[\s\S]*?<!--\/trong-hop-dong-->/) || [''])[0];
  assert.ok(c3.includes('ghi giới hạn rồi ký') && c3.includes('lỗi v') && c3.includes('lỗi t'), c3 || 'thẻ không có khối «Trong hợp đồng»');
  assert.ok(!k.includes('trong hợp đồng, mức vừa') && !k.includes('trong hợp đồng, mức thấp'), k);
  assert.ok(!(await khoiCuaO('goc')).k.includes('trong hợp đồng'), 'không mục thì không hàng');
});
test('XC-08 i44', async () => {
  const { k } = await khoiCuaO('goc');
  const iKhai = k.indexOf('Đã khai');
  assert.ok(iKhai >= 0 && k.slice(iKhai).includes('Quy trình soát của kho') && k.slice(iKhai).includes('không chạy') && k.slice(iKhai).includes('reviewSkillPath'), k);
  const co = (await khoiCuaO('soat-kho-co')).k;
  assert.ok(!co.includes('Quy trình soát của kho'), 'có reviewSkillPath thì hàng soát kho đạt, không lên khối');
});
test('XC-08 i45', async () => {
  const { k } = await khoiCuaO('muc-ngoai-nang-vua');
  const dau = k.match(/class="flag f(?:red|warn)">([^<]*)/);
  assert.ok(dau && dau[1].includes('ngoài hợp đồng, mức nặng'), `hàng đầu: ${dau && dau[1]}`);
  const f = [FD('lỗi v', 'medium')];
  const r = await chayWf(argsO({}), { findings: f, triage: [TR(f[0], false)] });
  assert.ok(!khoiBang(chayThe(theTuLuot(khoS4(), r), { gate: 2 })).includes('mức nặng'));
});
test('XC-08 c6c7', async () => {
  const kho = khoS4({ evals: EVALS_BON, tepThem: TU_TINH });
  const { args } = s4Args(kho);
  assert.deepEqual(args.coVangEval, { pathsVang: [{ id: 'E1', muc: 'src/vang.js' }], mergeBase: [{ id: 'E2', tep: 'scripts/tu-tinh.sh' }] });
  const r = await chayWf({ ...args, ...KHONG_NEN }, {});
  assert.equal(bangCua(r).E1, 'chay-ma-rong'); assert.equal(bangCua(r).E2, 'chay-ma-rong');
  const html = chayThe(theTuLuot(kho, r), { gate: 2 });
  const k = khoiBang(html);
  assert.ok(k.includes('E1 (AC-1) — chạy mà rỗng') && k.includes('E2 (AC-2) — chạy mà rỗng'), k);
  assert.ok(!html.includes(CO_C6) && !html.includes(CO_C7), 'cờ C6/C7 rời không được in');
  const lanh = khoS4();
  const r2 = await chayWf({ ...s4Args(lanh).args, ...KHONG_NEN }, {});
  assert.equal(s4Args(lanh).args.coVangEval, undefined);
  assert.equal(bangCua(r2).E1, 'dat');
});

// ══ AC-9 — máy không tự định tuyến mục ngoài hợp đồng mức nặng (#45) ════════════════════════════════
// Mục ngoài hợp đồng dựng từ khuôn OOC-ITEM-TEMPLATE của bên viết thật (workflow lượt chấm).
const OOC_KHUON = (() => { const m = readFileSync(path.join(GOI_LANH, WF_REL), 'utf8').match(/<<<OOC-ITEM-TEMPLATE\\n([\s\S]*?)\\nOOC-ITEM-TEMPLATE>>>/); if (!m) throw new Error('thiếu khuôn OOC-ITEM-TEMPLATE'); return m[1].replace(/\\n/g, '\n'); })();
const mucNgoai = (title, severity) => OOC_KHUON.replace('{title}', title).replace('{plain}', `người dùng gặp ${title}`).replace('{can_cu}', 'căn cứ').replace('{file}', 'src/a.js').replace('{severity}', severity).replace('{proposal}', 'known-limits');
function hoSoDinhTuyen(sevNgoai1) {
  const findings = ['# Review findings', '', '## Ngoài hợp đồng — người quyết ở Gate 2', '',
    'Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.', '',
    mucNgoai('lỗi một', sevNgoai1), '', mucNgoai('lỗi hai', 'medium'), ''].join('\n');
  const hs = hoSo({ tep: { 'review-findings.md': findings } });
  writeFileSync(path.join(hs.d, '_acceptance', 'config.yaml'), CONFIG + '  ngoai_n_tu_dinh_tuyen: true\n');
  return hs;
}
function chayDinhTuyen(hs, goi = GOI_LANH) {
  return spawnSync(process.execPath, [path.join(goi, 'acceptance-gate', 'scripts', 'dinh-tuyen-may.cjs'), '--write', '--root', hs.d, '--slug', hs.slug], { encoding: 'utf8' });
}
const dongMayCua = hs => { try { return readFileSync(path.join(hs.ws, 'decisions.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)).filter(e => e.may === 'dinh-tuyen-ngoai-n'); } catch (_) { return []; } };
function kiemMucNang(goi = GOI_LANH) {
  const hs = hoSoDinhTuyen('high');
  const r = chayDinhTuyen(hs, goi);
  const loi = [];
  if (r.status !== 0) return [`thoát ${r.status}: ${r.stderr}`];
  const may = dongMayCua(hs);
  if (may.some(d => d.decision.startsWith('Ngoài-1:'))) loi.push('Ngoài-1 bị máy định tuyến');
  if (!may.some(d => d.decision.startsWith('Ngoài-2:'))) loi.push('Ngoài-2 không được định tuyến');
  if (!r.stdout.includes('không định tuyến: Ngoài-1 mức nặng — người quyết')) loi.push(`thiếu dòng báo: ${r.stdout}`);
  const html = chayThe(hs, { gate: 2, goi });
  const iCan = html.indexOf('Cần anh quyết'), iMot = html.indexOf('>Ngoài-1<'), iMay = html.indexOf('Máy đã định tuyến');
  if (!(iCan >= 0 && iMot > iCan && (iMay < 0 || iMot < iMay))) loi.push('Ngoài-1 không ở nhóm «Cần anh quyết»');
  return loi;
}
test('XC-09 muc-nang', () => { assert.deepEqual(kiemMucNang(), []); });
test('XC-09 khong-nang', () => {
  const hs = hoSoDinhTuyen('medium');
  const r = chayDinhTuyen(hs);
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(dongMayCua(hs).map(d => d.decision.split(':')[0]).sort(), ['Ngoài-1', 'Ngoài-2']);
});
test('XC-09-do bo-ve-nang', () => {
  assert.deepEqual(kiemMucNang(), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/dinh-tuyen-may.cjs', 'if (laNang(f)) nang.push(i + 1); else ghi.push(', 'ghi.push(');
  assert.ok(kiemMucNang(goi).includes('Ngoài-1 bị máy định tuyến'), kiemMucNang(goi).join(' | '));
});

// ══ AC-10 — hồ sơ đã ký giữ thẻ, bảng số bốn kho, hạt giống ═════════════════════════════════════════
const HS_DIR = path.join(KIT, '_acceptance', 'xanh-phai-duoc-chung');
test('XC-10 ho-so-da-ky', async () => {
  const acc = path.join(KIT, '_acceptance');
  const { readdirSync } = await import('node:fs');
  const daKy = readdirSync(acc, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).filter(s => {
    try { return new RegExp(`^status:\\s*(${DA_THONG_CONG_2.join('|')})\\s*$`, 'm').test(readFileSync(path.join(acc, s, 'contract.md'), 'utf8')); } catch (_) { return false; }
  });
  assert.ok(daKy.length > 50, `chỉ thấy ${daKy.length} hồ sơ đã ký`);
  const { spawn } = await import('node:child_process');
  const mot = s => new Promise(res => {
    const p = spawn(process.execPath, [path.join(GOI_LANH, 'acceptance-gate', 'scripts', 'gate-card.js'), '--root', KIT, '--slug', s, '--extract'], { stdio: ['ignore', 'pipe', 'ignore'] });
    let out = ''; p.stdout.on('data', d => { out += d; }); p.on('close', () => { try { res({ s, ex: JSON.parse(out) }); } catch (_) { res({ s, ex: null }); } });
  });
  const loi = [];
  for (let i = 0; i < daKy.length; i += 12) {
    for (const { s, ex } of await Promise.all(daKy.slice(i, i + 12).map(mot))) {
      if (!ex) { loi.push(`${s}: --extract không đọc được`); continue; }
      // Hồ sơ máy đã thông in bảng điều kiện từ muc-trong-hop-dong-chan-pass (AC-4) — người còn ký sau được; chỉ hồ sơ có
      // chữ ký người giữ thẻ như cũ.
      const coChuKy = new RegExp(`^status:\\s*${DA_THONG_CONG_2[0]}\\s*$`, 'm').test(readFileSync(path.join(acc, s, 'contract.md'), 'utf8'));
      for (const k of ['bang_dieu_kien', 'bi_thay', 'khong_doc']) if (k in ex && (k !== 'bang_dieu_kien' || coChuKy)) loi.push(`${s}: có khoá ${k}`);
    }
  }
  assert.deepEqual(loi, []);
});
const PASS_CU = path.join(HS_DIR, 'do', 'pass-cu.md');
async function kiemSoDo(mdText) {
  const { doKho, LOAI } = await import(path.join(HS_DIR, 'do', 'pass-cu.mjs'));
  const hang = mdText.split('\n').filter(l => /^\| [^-|]/.test(l) && !l.startsWith('| Kho |')).map(l => l.split('|').slice(1, -1).map(c => c.trim()));
  const loi = [];
  for (const ten of ['kit', 'Inventory', 'crm', 'Quỹ hàng']) if (!hang.some(h => h[0] === ten)) loi.push(`thiếu kho ${ten}`);
  const kit = hang.find(h => h[0] === 'kit');
  if (kit) {
    const ref = kit[1].replace(/`/g, '');
    const k = doKho({ duong: KIT, ref });
    const so = c => Number(String(c).split(' ')[0]);
    const mong = [k.pass, k.coHang, k.coHangLoi, ...LOAI.map(([key]) => k.dem[key])];
    const thay = [so(kit[2]), so(kit[3]), so(kit[4]), ...kit.slice(5).map(so)];
    if (JSON.stringify(mong) !== JSON.stringify(thay)) loi.push(`hàng kit ${JSON.stringify(thay)} ≠ đo lại ${JSON.stringify(mong)}`);
  }
  // Kho riêng tư: không tên hồ sơ nào của nó được nằm trong tệp (kiểm khi bản sao có trên máy; CI không có kho ấy).
  const qh = path.join(process.env.HOME || '', 'dev', 'onehub-quy-hang');
  if (existsSync(path.join(qh, '.git'))) {
    const ref = (hang.find(h => h[0] === 'Quỹ hàng') || [])[1];
    const ten = execFileSync('git', ['-C', qh, 'ls-tree', '-d', '--name-only', String(ref || '').replace(/`/g, ''), '_acceptance/'], { encoding: 'utf8' }).split('\n').filter(Boolean).map(p => p.split('/')[1]).filter(s => s && s.length >= 8);
    const lo = ten.filter(s => mdText.includes(s));
    if (lo.length) loi.push(`lộ ${lo.length} tên hồ sơ của kho riêng tư`);
  }
  return loi;
}
test('XC-10 so-do', async () => { assert.deepEqual(await kiemSoDo(readFileSync(PASS_CU, 'utf8')), []); });
test('XC-10-do so-do-thieu-kho', async () => {
  const md = readFileSync(PASS_CU, 'utf8');
  assert.deepEqual(await kiemSoDo(md), [], 'bản lành phải xanh trước');
  const bo = md.split('\n').filter(l => !l.startsWith('| crm |')).join('\n');
  assert.notEqual(bo, md, 'bước tiêm không đổi tệp');
  assert.ok((await kiemSoDo(bo)).includes('thiếu kho crm'));
});
test('XC-10 hat-giong', () => {
  const hd = readFileSync(path.join(HS_DIR, 'contract.md'), 'utf8');
  for (const tep of ['2026-11-29-hat-giong-bang-dieu-kien-buoc-2-dao-mac-dinh.md', '2026-11-29-hat-giong-bao-cao-do-ma-dung.md']) {
    const p = path.join(KIT, 'docs', 'plans', tep);
    assert.ok(existsSync(p), `thiếu ${tep}`);
    const goc = readFileSync(p, 'utf8').match(/^Gốc:\s*`?(_acceptance\/[\w-]+)\//m);
    assert.ok(goc && existsSync(path.join(KIT, goc[1])), `${tep}: dòng Gốc: không trỏ một thư mục _acceptance/ có thật`);
    assert.ok(hd.includes(tep), `hợp đồng không trích ${tep}`);
  }
});

// ══ AC-11 — bên đọc của thẻ nhận mọi dạng ô mang sang (#49) ══════════════════════════════════════════════
// Tập dạng do lệnh do/o-mang-sang.mjs rút từ báo cáo thật của bốn kho (ref cố định) — không viết tay.
const DANG_MANG_SANG = readFileSync(path.join(HS_DIR, 'do', 'o-mang-sang.txt'), 'utf8').split('\n').filter(Boolean);
const demDat = html => { const m = html.match(/<b>(\d+)\/(\d+) phép kiểm máy/); return m ? `${m[1]}/${m[2]}` : null; };
const datCuaO = (o, goi = GOI_LANH) => demDat(chayThe(hoSo({ tep: { 'evidence-report.md': baoCao(['E1', 'E2'], id => (id === 'E2' ? o : 'PASS')) } }), { gate: 2, goi }));
function kiemMoiDang(goi = GOI_LANH) {
  const loi = []; let so = 0;
  for (const d of DANG_MANG_SANG) { so += 1; const dat = datCuaO(d.replace(/N/g, '2'), goi); if (dat !== '2/2') loi.push(`«${d}» đếm ${dat}, mong 2/2`); }
  if (so !== DANG_MANG_SANG.length || so < 10) loi.push(`chỉ thử ${so} dạng`);
  return loi;
}
test('XC-11 moi-dang', () => { assert.deepEqual(kiemMoiDang(), []); });
test('XC-11 khong-dat', () => {
  for (const o of ['FAIL (mang từ vòng 2)', 'UNCERTAIN (carried r1)']) assert.equal(datCuaO(o), '1/2', o);
});
test('XC-11 gioi-han', () => { assert.equal(datCuaO('PASS (đạt có giới hạn)'), '1/2', 'ô không phải mang sang giữ cách đếm cũ'); });
test('XC-11-do hai-dang-cu', () => {
  assert.deepEqual(kiemMoiDang(), [], 'bản lành phải xanh trước');
  const src = theTextCua();
  const dong = src.split('\n').find(l => l.startsWith('const O_MANG_SANG_RE_MOI = '));
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', dong, 'const O_MANG_SANG_RE_MOI = /^PASS\\s*\\((mang từ vòng \\d+|carry-forward r\\d+)\\)$/iu;');
  const loi = kiemMoiDang(goi);
  assert.ok(loi.includes('«PASS (carry-forward từ round N)» đếm 1/2, mong 2/2'), loi.join(' | '));
});
test('XC-11 da-ky', () => {
  // Hồ sơ đã ký giữ bộ đọc cũ: dạng mới vẫn đếm như trước vòng (thẻ đã ký không đổi).
  const hs = hoSo({ status: DA_KY, tep: { 'evidence-report.md': baoCao(['E1', 'E2'], id => (id === 'E2' ? 'PASS (carry-forward từ round 2)' : 'PASS')) } });
  assert.equal(demDat(chayThe(hs, { gate: 2 })), '1/2');
});
