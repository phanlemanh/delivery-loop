// Ca đo của hồ sơ release-3-13-0: lệnh của kit đọc trọn đầu ra của git mà không đặt trần bộ đệm thì hỏng khi đầu ra vượt
// 1 MiB (mặc định của Node). Kho mẫu do mã sinh trong lượt: danh sách tệp dựng bằng index, không ghi tệp đệm ra đĩa. Mỗi ca
// TD-1…TD-3 chạy ba lần: kho dưới trần (đối chứng dương), kho trên trần với gói đang kiểm (xanh), kho trên trần với bản sao gỡ
// trần bộ đệm (đỏ, ghim đúng triệu chứng). TD-4 quét cả lớp, kèm mẫu tự thử hai chiều.
//   node tests/workflows/tran-doc-danh-sach.test.mjs
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const GOI = path.join(KIT, 'plugins');
const MIB = 1024 * 1024;
const TRAN = /, maxBuffer: 1 << 28/g;

const canDon = [];
after(() => { for (const d of canDon) fs.rmSync(d, { recursive: true, force: true }); });
const tam = (ten) => { const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `td-${ten}-`))); canDon.push(d); return d; };

const ENV = { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && !k.startsWith('CLAUDE_') && k !== 'NODE_TEST_CONTEXT')) };
const git = (cwd, a, input) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', '-c', 'maintenance.auto=false', '-c', 'gc.auto=0', ...a],
  { cwd, env: ENV, encoding: 'utf8', input, maxBuffer: 1 << 28, stdio: ['pipe', 'pipe', 'pipe'] }).trim();
const chay = (goi, tep, doiSo) => {
  const r = spawnSync(process.execPath, [path.join(goi, tep), ...doiSo], { env: ENV, encoding: 'utf8', maxBuffer: 1 << 28 });
  return { ma: r.status, ra: `${r.stdout}${r.stderr}` };
};
const ghi = (p, chu) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, chu); };

// Bản sao gói với trần bộ đệm của MỘT tệp bị gỡ — chiều đỏ. Không gỡ được gì là bước tiêm hỏng, không phải xanh.
function banGoTran(tep) {
  const d = tam('goi');
  for (const g of ['acceptance-gate', 'feature-loop']) fs.cpSync(path.join(GOI, g), path.join(d, g), { recursive: true });
  const p = path.join(d, tep);
  const cu = fs.readFileSync(p, 'utf8');
  const moi = cu.replace(TRAN, '');
  assert.notEqual(moi, cu, `${tep}: không có trần bộ đệm nào để gỡ`);
  fs.writeFileSync(p, moi);
  return d;
}

// Kho mẫu: một hồ sơ thật nhỏ cộng `dem` đường dẫn đệm dưới _acceptance/, mỗi đường 99 byte cộng dấu ngăn.
function kho(ten, dem, { runLog = '' } = {}) {
  const r = tam(ten);
  git(r, ['init', '-q', '-b', 'main']);
  ghi(path.join(r, 'src', 'a.js'), 'x\n');
  ghi(path.join(r, '_acceptance', 'config.yaml'), 'schema_version: 1\nrisk_tiers:\n  t1_skip_globs:\n    - "docs/**"\n  stale_scope: paths\nexecutors:\n  test:\n    unit: "true"\nfeature_loop:\n  suite_keys: [executors.test.unit]\n');
  const hs = path.join(r, '_acceptance', 'thu');
  ghi(path.join(hs, 'contract.md'), '---\nschema_version: 1\nfeature: "thu"\nslug: thu\nrisk_tier: T2\nsurfaces: [cli]\nstatus: implemented\napproved_by: t\napproved_at: 2026-12-01\n---\n\n## Acceptance criteria\n\n- AC-1: Given a, When b, Then c\n\n## Out of scope\n\n- x\n- y\n');
  ghi(path.join(hs, 'evals.yaml'), 'schema_version: 1\nfeature_slug: thu\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: config:executors.test.unit\n    expected: "exit 0"\n    paths: ["src/**"]\n    carry_inputs: ["src/**"]\n');
  ghi(path.join(hs, 'decisions.jsonl'), '');
  if (runLog) ghi(path.join(hs, 'run-log.jsonl'), runLog);
  git(r, ['add', '-A']);
  git(r, ['commit', '-q', '-m', 'goc']);
  const blob = git(r, ['rev-parse', 'HEAD:src/a.js']);
  const dong = Array.from({ length: dem }, (_, i) => `100644 ${blob}\t${`_acceptance/dem/${String(i).padStart(6, '0')}-`.padEnd(99, 'x')}`);
  if (dem > 0) {
    git(r, ['update-index', '--add', '--index-info'], `${dong.join('\n')}\n`);
    git(r, ['commit', '-q', '-m', 'dem']);
  }
  ghi(path.join(hs, 'evidence-report.md'), `---\nschema_version: 2\nfeature_slug: thu\nverdict: PASS\nverified_commit: ${git(r, ['rev-parse', 'HEAD'])}\nhuman_signoff:\n---\n`);
  return { r, byte: git(r, ['ls-files', '-z']).length };
}
const DUOI = 10_470;
const TREN = 10_500;
let duoi;
let tren;
const haiKho = () => {
  duoi ??= kho('duoi', DUOI);
  tren ??= kho('tren', TREN);
  assert.ok(duoi.byte < MIB && MIB - duoi.byte < 4096, `kho dưới trần: ${duoi.byte} byte`);
  assert.ok(tren.byte > MIB && tren.byte - MIB < 4096, `kho trên trần: ${tren.byte} byte`);
  return { duoi: duoi.r, tren: tren.r };
};

test('TD-1 buoc kiem truoc the chay duoc tren kho vuot 1 MiB', () => {
  const k = haiKho();
  const tep = 'feature-loop/scripts/pr-san-sang.mjs';
  const goi = (g, r) => chay(g, tep, ['--root', r, '--slug', 'thu', '--chi-xet', '--ag-root', path.join(g, 'acceptance-gate')]);
  for (const [ten, r] of Object.entries(k)) {
    const x = goi(GOI, r);
    assert.equal(x.ma, 0, `${ten}: ${x.ra}`);
    assert.match(x.ra, /bằng chứng còn mới — 0 tệp vật đổi/, ten);
  }
  // Bộ lọc theo `paths` vẫn làm việc trên kho lớn: tệp ngoài `paths` đổi thì im, tệp trong `paths` đổi thì gọi tên.
  const doi = (tepDoi) => {
    ghi(path.join(k.tren, tepDoi), `${Math.random()}\n`);
    git(k.tren, ['add', '--', tepDoi]);
    git(k.tren, ['commit', '-q', '-m', 'doi', '--', tepDoi]);
    return goi(GOI, k.tren);
  };
  const ngoai = doi('khac/b.js');
  assert.equal(ngoai.ma, 0, ngoai.ra);
  const trong = doi('src/a.js');
  assert.equal(trong.ma, 2, trong.ra);
  assert.match(trong.ra, /bằng chứng cũ: src\/a\.js$/m);
  const g = banGoTran(tep);
  const x = goi(g, k.tren);
  assert.equal(x.ma, 3, x.ra);
  assert.match(x.ra, /ENOBUFS/);
  assert.equal(goi(g, k.duoi).ma, 0, 'bản gỡ trần vẫn chạy được trên kho dưới trần');
});

test('TD-2 buoc soan dau vao luot cham chay duoc khi ho so khai carry_inputs', () => {
  const k = haiKho();
  const tep = 'feature-loop/scripts/s4-args.mjs';
  const goi = (g, r) => {
    const out = path.join(tam('args'), 'args.json');
    const x = chay(g, tep, ['--root', r, '--slug', 'thu', '--ag-root', path.join(g, 'acceptance-gate'), '--diff-base', 'HEAD', '--round', '1', '--no-carry', '--out', out]);
    return { ...x, bam: x.ma === 0 ? JSON.parse(fs.readFileSync(out, 'utf8')).evals.find((e) => e.id === 'E1').carryInputsHash : null };
  };
  const b = { duoi: goi(GOI, k.duoi), tren: goi(GOI, k.tren) };
  for (const [ten, x] of Object.entries(b)) {
    assert.equal(x.ma, 0, `${ten}: ${x.ra}`);
    assert.match(x.bam, /^[0-9a-f]{64}$/, ten);
  }
  const g = banGoTran(tep);
  const x = goi(g, k.tren);
  assert.equal(x.ma, 2, x.ra);
  assert.match(x.ra, /ls-files -z -co --exclude-standard — spawnSync git ENOBUFS/);
  assert.equal(goi(g, k.duoi).bam, b.duoi.bam, 'dưới trần: bản có trần và bản gỡ trần cho cùng một băm');
});

test('TD-3 so do suc khoe dem du khi so chay hay danh sach vuot 1 MiB', () => {
  const tep = 'acceptance-gate/scripts/loop-health.mjs';
  const dong = (i) => `{"ts":"2026-12-01T00:00:00Z","kind":"repin","run_id":"r${i}","chu":"${'x'.repeat(300)}"}`;
  const soChay = (n) => `${Array.from({ length: n }, (_, i) => dong(i)).join('\n')}\n`;
  const goi = (g, r) => chay(g, tep, ['--root', r, '--at', 'HEAD']);
  const dem = (x) => Number(/vòng bị hạ-tầng đốt: (\d+)/.exec(x.ra)?.[1] ?? NaN);
  const lon = kho('so-lon', 0, { runLog: soChay(3000) });
  const nho = kho('so-nho', 0, { runLog: soChay(5) });
  assert.ok(Buffer.byteLength(soChay(3000)) > MIB);
  assert.equal(dem(goi(GOI, nho.r)), 5);
  assert.equal(dem(goi(GOI, lon.r)), 3000, 'sổ chạy vượt 1 MiB phải được đếm đủ');
  const dai = haiKho().tren;
  assert.equal(goi(GOI, dai).ma, 0, 'danh sách hồ sơ vượt 1 MiB vẫn đọc được');
  const g = banGoTran(tep);
  assert.equal(dem(goi(g, lon.r)), 0, 'bản gỡ trần bỏ qua sổ lớn, im lặng');
  assert.equal(dem(goi(g, nho.r)), 5);
  assert.match(goi(g, dai).ra, /không đọc được cây tại HEAD/);
});

// ── TD-4: quét cả lớp ───────────────────────────────────────────────────────────────────────────────────────────────
// Lời gọi phải đặt trần khi nó đọc đầu ra của git và đầu ra ấy dài theo kho: lệnh con liệt kê, hoặc hàm bọc (tham số là biến).
const LIET_KE = new Set(['ls-files', 'ls-tree', 'diff', 'status', 'show', 'log', 'grep', 'worktree']);
const MOT_DONG = /'(--error-unmatch|--quiet|-q|-1|add|remove|prune)'/;
// Chỗ để lại, mỗi chỗ một lý do. Chỗ nào thôi thiếu trần thì dòng của nó phải gỡ — ca đỏ nếu còn.
const DE_LAI = {
  'acceptance-gate/lib/chan-lo-trinh.cjs': 'lõi, hạng T3 — vòng riêng; chạm trần khi riêng danh sách dưới _acceptance/ vượt 1 MiB và kho bật lo_trinh.chan',
  'acceptance-gate/lib/do-san-tren-nen.cjs': 'lõi, hạng T3 — hàm bọc chỉ đọc đầu ra một dòng',
  'acceptance-gate/lib/workspace-record.cjs': 'lõi, hạng T3 — hàm bọc chỉ đọc vài dòng của một hồ sơ',
  'acceptance-gate/scripts/ho-so-tom-tat.cjs': 'lớp chép CI — đọc rev-list, 41 byte một commit: chạm trần ở khoảng 25 nghìn commit',
  'acceptance-gate/scripts/product-map.mjs': 'lớp chép CI — hàm bọc chỉ đọc đầu ra vài dòng',
  'acceptance-gate/scripts/tin-hieu.mjs': 'lớp chép CI — chỉ liệt một thư mục tín hiệu',
  'acceptance-gate/scripts/tri-thuc.mjs': 'lớp chép CI — chỉ liệt trang .md của kho tri thức',
  'feature-loop/scripts/tai-may.mjs': 'hàm bọc không chạy git',
};
function loiGoi(chu) {
  const ma = chu.split('\n').map((d) => (/^\s*(\/\/|\*)/.test(d) ? '' : d)).join('\n');
  const ra = [];
  for (const m of ma.matchAll(/\b(?:execFileSync|spawnSync|execSync)\(/g)) {
    let i = m.index + m[0].length;
    const dau = i;
    let nhay = null;
    for (let sau = 1; i < ma.length && sau > 0; i += 1) {
      const c = ma[i];
      if (nhay) { if (c === '\\') i += 1; else if (c === nhay) nhay = null; continue; }
      if (c === "'" || c === '"' || c === '`') nhay = c;
      else if (c === '(') sau += 1;
      else if (c === ')') sau -= 1;
    }
    ra.push({ dong: ma.slice(0, m.index).split('\n').length, chu: ma.slice(dau, i - 1) });
  }
  return ra;
}
// Trần ghi bằng số phải từ 16 MiB; trần ghi bằng tên hằng (TRAN_GIT…) thì nhận.
function duTran(c) {
  const m = /maxBuffer:\s*([^,}]+)/.exec(c);
  if (!m) return false;
  const so = m[1].trim();
  return /^[\d\s*<_]+$/.test(so) ? Number(vm.runInNewContext(so)) >= 16 * MIB : true;
}
function thieuTran(chu) {
  return loiGoi(chu).filter(({ chu: c }) => {
    if (/^\s*['"`]git\s/.test(c)) return [...LIET_KE].some((x) => new RegExp(`^\\s*['"\`]git\\s.*\\b${x}\\b`).test(c)) && !duTran(c);
    const git_ = /^\s*'git'\s*,/.test(c);
    if (!git_ && !/^\s*(cmd|lenh)\s*,/.test(c)) return false;
    if (duTran(c) || /stdio:\s*('ignore'|\['(ignore|pipe)',\s*'ignore')/.test(c)) return false;
    const mang = /^\s*[^,]+,\s*(\[[\s\S]*?\]|[\w.]+)/.exec(c)?.[1] ?? '';
    if (!mang.startsWith('[') || /\.\.\./.test(mang)) return true;
    const con = [...mang.matchAll(/'([^']*)'/g)].map((x) => x[1]).find((x) => LIET_KE.has(x));
    return Boolean(con) && !MOT_DONG.test(mang);
  }).map((x) => x.dong);
}
test('TD-4 moi loi goi git doc danh sach deu dat tran bo dem', () => {
  const MAU = [
    ["execFileSync('git', ['-C', r, 'ls-files', '-z'], { encoding: 'utf8' })", 1],
    ["const git = (...a) => execFileSync('git', ['-C', r, ...a], {\n  encoding: 'utf8' })", 1],
    ["const io = (cmd, args) => spawnSync(cmd, args, { encoding: 'utf8' })", 1],
    ["execFileSync('git', ['-C', r, 'ls-files', '-z'], { encoding: 'utf8', maxBuffer: 1 << 28 })", 0],
    ["execFileSync('git', ['ls-files'], { encoding: 'utf8', maxBuffer: 2 * 1024 * 1024 })", 1],
    ["execSync('git ls-files -z', { encoding: 'utf8' })", 1],
    ["execSync('git rev-parse HEAD', { encoding: 'utf8' })", 0],
    ["execFileSync('git', ['ls-files'], { encoding: 'utf8', maxBuffer: TRAN_GIT })", 0],
    ["spawnSync('git', ['ls-files', '--error-unmatch', '--', f], { encoding: 'utf8' })", 0],
    ["execFileSync('git', ['diff', '--name-only', a], { stdio: 'ignore' })", 0],
    ["execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' })", 0],
    ["// execFileSync('git', ['ls-files'], { encoding: 'utf8' })", 0],
  ];
  for (const [chu, mong] of MAU) assert.equal(thieuTran(chu).length, mong, `mẫu tự thử: ${chu}`);
  const thieu = {};
  let soTep = 0;
  const quet = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (!['vendor', 'evals', 'node_modules'].includes(e.name)) quet(p); continue; }
      if (!/\.(mjs|cjs|js)$/.test(e.name)) continue;
      soTep += 1;
      const ds = thieuTran(fs.readFileSync(p, 'utf8'));
      if (ds.length) thieu[path.relative(GOI, p).split(path.sep).join('/')] = ds;
    }
  };
  quet(GOI);
  assert.ok(soTep > 100, `chỉ quét được ${soTep} tệp`);
  const ngoaiSo = Object.entries(thieu).filter(([f]) => !DE_LAI[f]).map(([f, ds]) => `${f}:${ds.join(',')}`);
  assert.deepEqual(ngoaiSo, [], 'lời gọi git đọc danh sách mà không đặt trần bộ đệm');
  assert.deepEqual(Object.keys(DE_LAI).filter((f) => !thieu[f]), [], 'chỗ để lại đã có trần — gỡ dòng khỏi DE_LAI');
  console.log(`  quét ${soTep} tệp · để lại ${Object.keys(DE_LAI).length} tệp có tên`);
});
