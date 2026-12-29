// VP — cấm `paths` phủ cả kho trên eval MỚI (hạt giống docs/plans/2026-12-08-hat-giong-ghim-lai-theo-phan-doi.md).
//
// Một vị từ (acceptance-gate/scripts/vung-phu-kho.cjs), hai bên gọi: lệnh CLI cho CI / kiem-vung của kho tiêu thụ và
// s4-args.mjs (lượt chấm không sinh args cho eval mới mang vùng phủ cả kho). Mỗi ca đỏ có đối chứng dương trên cùng kho
// và ghim đúng thông điệp. Kho git dựng bằng mã trong lượt chạy; đường dẫn suy từ vị trí tệp này.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..', '..');
const AG = path.join(ROOT, 'plugins', 'acceptance-gate');
const VPK = path.join(AG, 'scripts', 'vung-phu-kho.cjs');
const S4ARGS = path.join(ROOT, 'plugins', 'feature-loop', 'scripts', 's4-args.mjs');
let passed = 0, failed = 0;
const check = (n, f) => { try { f(); passed++; console.log(`  PASS: ${n}`); } catch (e) { failed++; console.log(`  FAIL: ${n}\n    ${e.message}`); } };

const V = createRequire(import.meta.url)(VPK);
const TEP = ['src/a.js', 'src/b/c.js', 'docs/x.md', 'README.md', '_acceptance/demo/evals.yaml'];

// ── Mô-đun: mục nào là «phủ cả kho» ──────────────────────────────────────────
check('VP1 laMucPhuKho — ** va **/* phu ca kho; src/**, **/*.js, tep cu the thi khong', () => {
  assert.equal(V.laMucPhuKho('**', TEP), true);
  assert.equal(V.laMucPhuKho('**/*', TEP), true);
  assert.equal(V.laMucPhuKho('src/**', TEP), false, 'có thư mục cố định đứng đầu');
  assert.equal(V.laMucPhuKho('**/*.js', TEP), false, 'không khớp mọi tệp');
  assert.equal(V.laMucPhuKho('src/a.js', TEP), false);
  assert.equal(V.laMucPhuKho('*', TEP), false, '* chỉ khớp tệp ở gốc');
});

const evals = (pathsE1, them = '') => 'schema_version: 1\nfeature_slug: demo\nevals:\n'
  + `  - id: E1\n    criterion: AC-1\n    executor: script\n    cmd: config:executors.script.cli\n    expected: exit 0\n    paths: ${pathsE1}\n${them}`
  + '  - id: E2\n    criterion: AC-2\n    executor: script\n    cmd: config:executors.script.cli\n    expected: exit 0\n    paths: ["src/a.js"]\n';

check('VP2 evalPhuKhoMoi — eval moi mang ** bi goi ten; doi chung duong: paths cu the thi rong', () => {
  assert.deepEqual(V.evalPhuKhoMoi({ evalsText: evals('["src/a.js"]'), evalsGoc: null, files: TEP }), [], 'đối chứng dương');
  assert.deepEqual(V.evalPhuKhoMoi({ evalsText: evals('["**"]'), evalsGoc: null, files: TEP }), [{ id: 'E1', muc: '**' }]);
});
check('VP3 ngoai le co ten — vung_toan_kho: "<ly do>" thi khong goi ten; gia tri rong van goi ten', () => {
  assert.deepEqual(V.evalPhuKhoMoi({ evalsText: evals('["**"]', '    vung_toan_kho: "suite chung — make check"\n'), evalsGoc: null, files: TEP }), []);
  assert.deepEqual(V.evalPhuKhoMoi({ evalsText: evals('["**"]', '    vung_toan_kho: ""\n'), evalsGoc: null, files: TEP }), [{ id: 'E1', muc: '**' }]);
});
check('VP4 ho so cu khong vo — muc da co o ban goc cua chinh eval do thi giu; muc moi them vao eval cu thi goi ten', () => {
  assert.deepEqual(V.evalPhuKhoMoi({ evalsText: evals('["**"]'), evalsGoc: evals('["**"]'), files: TEP }), []);
  assert.deepEqual(V.evalPhuKhoMoi({ evalsText: evals('["src/a.js", "**"]'), evalsGoc: evals('["src/a.js"]'), files: TEP }), [{ id: 'E1', muc: '**' }]);
});
check('VP5 o not-run khong bi xet', () => {
  assert.deepEqual(V.evalPhuKhoMoi({ evalsText: evals('["**"]', '    status: not-run\n'), evalsGoc: null, files: TEP }), []);
});
check('VP6 batLuat — chi bat khi kho khai stale_scope: paths hoac repin_scope: diff', () => {
  assert.equal(V.batLuat('risk_tiers:\n  stale_scope: paths\n'), true);
  assert.equal(V.batLuat('feature_loop:\n  repin_scope: diff\n'), true);
  // stale_scope khai all để ô này chỉ đo vế repin_scope (vắng nay = paths — hồ sơ luot-cham-chi-sinh-khi-vat-doi).
  assert.equal(V.batLuat('risk_tiers:\n  stale_scope: all\nfeature_loop:\n  repin_scope: full\n'), false);
  assert.equal(V.batLuat('risk_tiers:\n  stale_scope: all\nfeature_loop:\n  repin_scope: diff\n'), true);
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi: stale_scope vắng nay = paths (luật bật); kho khai all tường minh thì im.
  assert.equal(V.batLuat('schema_version: 1\n'), true);
  assert.equal(V.batLuat('risk_tiers:\n  stale_scope: all\n'), false);
});

// ── Kho git cho CLI và s4-args ───────────────────────────────────────────────
function dungKho({ cfgThem = 'risk_tiers:\n  stale_scope: paths\n', evalsMain = evals('["src/a.js"]'), evalsNhanh }) {
  const d = mkdtempSync(path.join(tmpdir(), 'vpk-'));
  const git = (...a) => execFileSync('git', ['-C', d, '-c', 'user.email=t@t', '-c', 'user.name=t', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  mkdirSync(path.join(d, '_acceptance', 'demo'), { recursive: true }); mkdirSync(path.join(d, 'src'), { recursive: true });
  writeFileSync(path.join(d, '_acceptance', 'config.yaml'),
    `schema_version: 1\nexecutors:\n  script:\n    cli: "echo x"\nfeature_loop:\n  suite_keys:\n    - executors.script.cli\n${cfgThem}`);
  writeFileSync(path.join(d, '_acceptance', 'demo', 'contract.md'), '---\nschema_version: 1\nslug: demo\nrisk_tier: T2\nstatus: implemented\n---\n');
  writeFileSync(path.join(d, '_acceptance', 'demo', 'evals.yaml'), evalsMain);
  writeFileSync(path.join(d, 'src', 'a.js'), 'a\n'); writeFileSync(path.join(d, 'README.md'), 'r\n');
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git('add', '-A'); git('commit', '-qm', 'main');
  git('checkout', '-qb', 'vong');
  writeFileSync(path.join(d, '_acceptance', 'demo', 'evals.yaml'), evalsNhanh);
  writeFileSync(path.join(d, 'src', 'b.js'), 'b\n');
  git('add', '-A'); git('commit', '-qm', 'vong');
  return d;
}
const cli = (d, ...a) => spawnSync(process.execPath, [VPK, '--root', d, ...a], { encoding: 'utf8' });
const s4 = (d) => spawnSync(process.execPath, [S4ARGS, '--slug', 'demo', '--root', d, '--ag-root', AG, '--out', path.join(d, 'args.json'), '--diff-base', 'main'], { encoding: 'utf8' });

{
  const lanh = dungKho({ evalsNhanh: evals('["src/a.js"]') });
  const hong = dungKho({ evalsNhanh: evals('["**"]') });
  const cu = dungKho({ evalsMain: evals('["**"]'), evalsNhanh: evals('["**"]') });
  const ngoaiLe = dungKho({ evalsNhanh: evals('["**"]', '    vung_toan_kho: "suite chung — make check"\n') });
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi: stale_scope vắng nay = paths — «không bật» phải khai all tường minh.
  const khongBat = dungKho({ cfgThem: 'risk_tiers:\n  stale_scope: all\n', evalsNhanh: evals('["**"]') });

  check('VP7 CLI — doi chung duong thoat 0; eval moi mang ** thoat 1 voi dong ghim ten ho so/eval/muc', () => {
    const a = cli(lanh, '--base', 'main');
    assert.equal(a.status, 0, a.stdout + a.stderr);
    const b = cli(hong, '--base', 'main');
    assert.equal(b.status, 1, b.stdout + b.stderr);
    assert.match(b.stdout, /^VUNG-PHU-KHO demo\/E1: «\*\*» phủ cả kho/m);
  });
  check('VP8 CLI — muc da co o --base giu nguyen (ho so da ky khong vo)', () => {
    const r = cli(cu, '--base', 'main');
    assert.equal(r.status, 0, r.stdout + r.stderr);
  });

  check('VP9 s4-args — doi chung duong sinh args; eval moi mang ** thi thoat 2 goi ten eval, KHONG sinh tep', () => {
    const a = s4(lanh);
    assert.equal(a.status, 0, a.stderr);
    const b = s4(hong);
    assert.equal(b.status, 2, b.stderr);
    assert.match(b.stderr, /eval E1: paths «\*\*» phủ cả kho.*vung_toan_kho/);
  });
  check('VP10 s4-args — ngoai le co ten va muc da co o nhanh chinh thi sinh args', () => {
    const a = s4(ngoaiLe); assert.equal(a.status, 0, a.stderr);
    const b = s4(cu); assert.equal(b.status, 0, b.stderr);
  });
  check('VP11 s4-args — kho khong bat stale_scope: paths / repin_scope: diff thi luat im', () => {
    const r = s4(khongBat);
    assert.equal(r.status, 0, r.stderr);
  });
}

console.log(`\nvung-phu-kho: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
