// Hạt giống 2026-12-08-hat-giong-ghim-ngay-truoc-gop, mục 3c: vệ sinh trước khi ghim. Ca VS-<n>. Kho thử do git sinh
// trong lượt; lệnh con là một script node ghi ra những gì nó thấy, nên phép đo đọc ĐẦU RA của lệnh thật, không đọc lời.
//   node --test tests/dieu-phoi/loi/ve-sinh-ghim.test.mjs
await import('../../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'plugins', 'dispatch', 'scripts', 've-sinh-ghim.mjs');
const sachEnv = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT'));
const git = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd, env: sachEnv(), encoding: 'utf8' }).trim();
const ghi = (p, s) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, s);
};

// Kho có: .env.example (git theo dõi), .env.local + apps/web/.env (không theo dõi), .next ở gốc và apps/web, một tệp
// theo dõi tên `.next-ghi-chu.md` (không phải thư mục sinh). Lệnh con `thay.mjs` ghi danh sách tệp nó thấy vào `thay.json`.
function kho() {
  const k = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'vs-')));
  git(k, 'init', '-q', '-b', 'main');
  ghi(path.join(k, '.gitignore'), '.env*\n!.env.example\n.next/\nthay.json\n');
  ghi(path.join(k, '.env.example'), 'A=mau\n');
  ghi(path.join(k, '.next-ghi-chu.md'), 'giu\n');
  ghi(path.join(k, 'thay.mjs'), `import fs from 'node:fs';
const co = (p) => fs.existsSync(p);
fs.writeFileSync('thay.json', JSON.stringify({ envLocal: co('.env.local'), envWeb: co('apps/web/.env'), envMau: co('.env.example'), next: co('.next'), nextWeb: co('apps/web/.next'), ghiChu: co('.next-ghi-chu.md'), argv: process.argv.slice(2) }));
process.exit(Number(process.env.MA_THOAT ?? 0));
`);
  git(k, 'add', '-A');
  git(k, 'commit', '-q', '-m', 'goc');
  ghi(path.join(k, '.env.local'), 'DB=that\n');
  ghi(path.join(k, 'apps', 'web', '.env'), 'X=1\n');
  ghi(path.join(k, '.next', 'types', 'cu.d.ts'), 'cu\n');
  ghi(path.join(k, 'apps', 'web', '.next', 'cache', 'x'), 'cu\n');
  return k;
}
const chay = (k, doiSo, env = {}) => spawnSync(process.execPath, [SCRIPT, ...doiSo], { cwd: k, env: { ...sachEnv(), ...env }, encoding: 'utf8' });
const thay = (k) => JSON.parse(fs.readFileSync(path.join(k, 'thay.json'), 'utf8'));

test('VS-1 xoá .next, cất .env* không theo dõi trong lúc lệnh con chạy, trả lại sau; giữ tệp theo dõi', () => {
  const k = kho();
  const r = chay(k, ['--', process.execPath, 'thay.mjs', '--slug', 'a']);
  assert.equal(r.status, 0, r.stderr);
  const t = thay(k);
  assert.deepEqual([t.envLocal, t.envWeb, t.next, t.nextWeb], [false, false, false, false], 'lệnh con không thấy rác');
  assert.deepEqual([t.envMau, t.ghiChu], [true, true], 'tệp git theo dõi giữ nguyên');
  assert.deepEqual(t.argv, ['--slug', 'a']);
  assert.equal(fs.readFileSync(path.join(k, '.env.local'), 'utf8'), 'DB=that\n', '.env.local trả lại nguyên');
  assert.equal(fs.readFileSync(path.join(k, 'apps', 'web', '.env'), 'utf8'), 'X=1\n');
  assert.equal(fs.existsSync(path.join(k, '.next')), false);
  assert.match(r.stderr, /ve-sinh-ghim: xoá 2 thư mục \.next · cất tạm 2 tệp \.env\*/);
});

test('VS-2 lệnh con đỏ: trả đúng mã thoát và vẫn trả .env* lại', () => {
  const k = kho();
  const r = chay(k, ['--', process.execPath, 'thay.mjs'], { MA_THOAT: '3' });
  assert.equal(r.status, 3);
  assert.equal(fs.existsSync(path.join(k, '.env.local')), true);
});

test('VS-3 lượt trước bị giết giữa chừng: chỗ cất còn tệp thì trả lại trước khi làm gì khác', () => {
  const k = kho();
  const gitDir = git(k, 'rev-parse', '--absolute-git-dir');
  fs.rmSync(path.join(k, '.env.local'));
  ghi(path.join(gitDir, 've-sinh-ghim', 'env', '.env.local'), 'DB=sot\n');
  const r = chay(k, ['--', process.execPath, '-e', '0']);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(fs.readFileSync(path.join(k, '.env.local'), 'utf8'), 'DB=sot\n');
  assert.match(r.stderr, /trả lại 1 tệp \.env\* còn cất từ lượt trước/);
});

function soDo(k, slug, dongs) {
  ghi(path.join(k, '_acceptance', slug, 'run-log.jsonl'), dongs.map((d) => JSON.stringify(d)).join('\n') + '\n');
}

test('VS-4 lượt ghim trước đỏ: chạy lẻ lệnh đỏ trước; còn đỏ thì dừng, KHÔNG chạy lệnh ghim cả bộ', () => {
  const k = kho();
  soDo(k, 'a', [
    { kind: 'repin', sha: 'x' },
    { kind: 'repin-do', lan_id: 'L2', lenh_do: [{ eval: 'E15', cmd: 'test -f co-roi.txt', exit: 1 }, { suite: 0, cmd: 'true', exit: 1 }] },
  ]);
  const r = chay(k, ['--', process.execPath, 'thay.mjs', '--root', '.', '--slug', 'a']);
  assert.equal(r.status, 1);
  assert.equal(fs.existsSync(path.join(k, 'thay.json')), false, 'lệnh ghim cả bộ không được chạy');
  assert.match(r.stderr, /ve-sinh-ghim: a: chạy lẻ 2 lệnh đỏ của lượt ghim trước \(L2\)/);
  assert.match(r.stderr, /ve-sinh-ghim: a: còn đỏ 1\/2 — test -f co-roi\.txt \(mã 1\); sửa cho xanh rồi mới ghim cả bộ/);
  assert.equal(fs.existsSync(path.join(k, '.env.local')), true, 'dừng sớm vẫn trả .env*');
  // Sửa vật → lệnh đỏ xanh → lệnh ghim chạy.
  ghi(path.join(k, 'co-roi.txt'), '1');
  const r2 = chay(k, ['--', process.execPath, 'thay.mjs', '--root', '.', '--slug', 'a']);
  assert.equal(r2.status, 0, r2.stderr);
  assert.match(r2.stderr, /a: 2\/2 lệnh đỏ đã xanh — ghim cả bộ/);
  assert.equal(thay(k).argv.includes('--slug'), true);
});

test('VS-5 đối chứng: lượt ghim gần nhất xanh (dòng repin sau repin-do) thì không chạy lẻ gì', () => {
  const k = kho();
  soDo(k, 'a', [{ kind: 'repin-do', lan_id: 'L1', lenh_do: [{ cmd: 'false', exit: 1 }] }, { kind: 'repin', sha: 'y' }]);
  const r = chay(k, ['--', process.execPath, 'thay.mjs', '--slug', 'a']);
  assert.equal(r.status, 0, r.stderr);
  assert.doesNotMatch(r.stderr, /chạy lẻ/);
});

test('VS-6 --bo-chay-le bỏ bước chạy lẻ (eval khai mã thoát khác 0); thiếu lệnh con thì thoát 2', () => {
  const k = kho();
  soDo(k, 'a', [{ kind: 'repin-do', lan_id: 'L1', lenh_do: [{ cmd: 'false', exit: 1 }] }]);
  const r = chay(k, ['--bo-chay-le', '--', process.execPath, 'thay.mjs', '--slug', 'a']);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stderr, /bỏ chạy lẻ/);
  const r2 = chay(k, []);
  assert.equal(r2.status, 2);
  assert.match(r2.stderr, /dùng: ve-sinh-ghim\.mjs/);
});
