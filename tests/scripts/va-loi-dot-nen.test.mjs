// va-loi-dot-nen.test.mjs — hồ sơ va-loi-dot-nen (bảy chỗ vá của đợt nen). Tên ca = «VN-0<n> <tên>» theo AC-n;
// chiều đỏ «VN-0<n>-do <tên>». Mỗi ca đỏ chạy CHÍNH phép đo trên một bản sao gói `plugins/` bị tiêm (thay một chuỗi),
// SAU khi bản lành xanh trên cùng fixture; bước tiêm phải đổi được tệp, và thông điệp ghim nguyên văn.
// Fixture do mã sinh trong lượt (kho git tạm); đường dẫn suy từ vị trí tệp này; không ca nào so với bản kit cũ ghim cứng.
// Chạy: `node --test --test-reporter=tap tests/scripts/va-loi-dot-nen.test.mjs` (lọc bằng --test-name-pattern).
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
  const goi = banSaoTiem('acceptance-gate/lib/tep-lenh.cjs', 'return /\\bmerge-base\\b/.test(s);', 'return false;');
  assert.deepEqual(kiemMergeBase(kho, goi), ['không có cờ merge-base']);
});

// ── Thẻ Cổng Bằng chứng (dùng ở C2, C3, C6, C7, AC-9) ──────────────────────────────────────────────────────
function theTrich(d, slug, goi = GOI_LANH) {
  const r = spawnSync(process.execPath, [path.join(goi, 'acceptance-gate', 'scripts', 'gate-card.js'), '--root', d, '--slug', slug, '--gate', '2', '--extract'], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`gate-card thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return JSON.parse(r.stdout);
}
export { khoChamThu, chayS4Args, theTrich, banSaoTiem, thuMucMoi, git, KIT, GOI_LANH, ev, evalCua };
