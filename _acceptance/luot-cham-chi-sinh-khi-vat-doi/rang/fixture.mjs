// fixture.mjs — trợ thủ dựng kho mẫu cho tệp ca tests/scripts/luot-cham-chi-sinh-khi-vat-doi.test.mjs (hồ sơ
// luot-cham-chi-sinh-khi-vat-doi). Không mang đuôi .test.mjs nên bộ chạy không gom nó thành một tệp ca riêng.
//
// Mọi thứ do mã sinh TRONG lần chạy, dưới một thư mục tạm của os.tmpdir(); dọn bằng `donTam()`. Mọi đường suy từ vị
// trí tệp này, không từ cwd.
//
// «Kho mẫu» (contract.md, mục Context): kho git có `_acceptance/config.yaml` (một khoá bộ test), hồ sơ `demo` ở
// `implemented` với ba eval máy E1 (`paths: [src/a/**]`), E2 (`paths: [src/b/**]`), E3 (`cmd` gọi
// `_acceptance/demo/rang/chay.sh`, `paths: [_acceptance/demo/rang/**]`), và remote `origin` là một kho trần cũng do mã sinh.
// Kho mẫu KHÔNG khai khoá nào của sổ khoá ngoài `feature_loop.suite_keys`; ca cần khai thêm thì truyền `config`.
//
// Export: ROOT · AG · FL · TMP · donTam() · dungKhoMau(opts) · ghiLuot(dir, luot) · sinhArgs(dir, co, opts) · banSaoAg(tiem) ·
//         banSaoPlugins(tiem) · banSaoHead(tiem) · banGoc()
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, '..', '..', '..');
export const AG = path.join(ROOT, 'plugins', 'acceptance-gate');
export const FL = path.join(ROOT, 'plugins', 'feature-loop');
// Bản gốc trước vòng — sha ghim cứng (evals.yaml E7, E12), không tính merge-base.
export const SHA_GOC = 'b51865e5a';

export const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'agk-lcsk-'));
export function donTam() { try { fs.rmSync(TMP, { recursive: true, force: true }); } catch { /* dọn tạm */ } }
const thuMuc = (tien) => fs.mkdtempSync(path.join(TMP, tien));

const ghiTep = (d, rel, s) => { const p = path.join(d, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); return p; };

export const EVALS_MAU = [
  { id: 'E1', cmd: 'config:executors.test.api', paths: ['src/a/**'] },
  { id: 'E2', cmd: 'config:executors.test.api', paths: ['src/b/**'] },
  { id: 'E3', cmd: 'bash _acceptance/demo/rang/chay.sh', paths: ['_acceptance/demo/rang/**'] },
];

const evalsYaml = (evals) => `schema_version: 1\nfeature_slug: demo\nevals:\n${evals.map((e) => [
  `  - id: ${e.id}`, `    criterion: AC-${e.id.slice(1)}`, `    executor: ${e.executor || 'test'}`, `    cmd: ${e.cmd}`,
  ...(e.paths ? [`    paths: [${e.paths.join(', ')}]`] : []), '    expected: thoát 0',
  '    evidence_required: [run_id, exit_code, verifier, verified_at, output]',
].join('\n')).join('\n')}\n`;

const contractMd = (ids) => `---\nschema_version: 1\nfeature: demo\nslug: demo\nrisk_tier: T2\nsurfaces: [cli]\nstatus: implemented\napproved_by: Chu Kho\n---\n\n# Acceptance Contract: demo\n\n## Criteria\n\n${ids.map((id) => `- AC-${id.slice(1)}: Given a, When b, Then c.`).join('\n')}\n`;

// opts: { coOrigin = true, evals = EVALS_MAU, config = '' (dòng YAML thêm vào cuối config.yaml) }
// → { dir, git(...a), ghi(rel, text), commit(msg) → sha, origin }
export function dungKhoMau({ coOrigin = true, evals = EVALS_MAU, config = '' } = {}) {
  const dir = thuMuc('kho-');
  const git = (...a) => execFileSync('git', ['-C', dir, '-c', 'user.email=t@t', '-c', 'user.name=t', '-c', 'commit.gpgsign=false', ...a],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const ghi = (rel, text) => ghiTep(dir, rel, text);
  const commit = (msg) => { git('add', '-A'); git('commit', '-qm', msg); return git('rev-parse', 'HEAD'); };
  git('init', '-q', '-b', 'main');
  ghi('_acceptance/config.yaml', `schema_version: 1\nexecutors:\n  test:\n    api: "node --version"\nfeature_loop:\n  suite_keys:\n    - executors.test.api\n${config}`);
  ghi('_acceptance/demo/contract.md', contractMd(evals.map((e) => e.id)));
  ghi('_acceptance/demo/evals.yaml', evalsYaml(evals));
  ghi('_acceptance/demo/run-log.jsonl', '');
  ghi('_acceptance/demo/rang/chay.sh', '#!/usr/bin/env bash\necho ok\n');
  ghi('src/a/x.js', '// a\n');
  ghi('src/b/y.js', '// b\n');
  ghi('README.md', 'kho mau\n');
  commit('goc');
  let origin = null;
  if (coOrigin) {
    origin = thuMuc('origin-');
    execFileSync('git', ['init', '-q', '--bare', '-b', 'main', origin]);
    git('remote', 'add', 'origin', origin);
    git('push', '-q', 'origin', 'main');
    git('fetch', '-q', 'origin');
  }
  return { dir, git, ghi, commit, origin };
}

// Ghi một lần chấm vào `_acceptance/demo/run-log.jsonl` theo khuôn bộ chấm ghi (feature-loop/workflows/acceptance-verify.js):
// mỗi eval một dòng `{ ts, sha, round, evalId, run_id, exit_code, cmd }` (KHÔNG có `kind`), rồi dòng `round-tally`
// `{ ts, sha, round, kind, verdict, … }`; `them` là các dòng thêm (đối tượng) nối sau. `sha` vắng (null) = sổ đời cũ: dòng
// không mang khoá `sha`. Giá trị của một eval là mã thoát, hoặc một đối tượng trường gộp đè (vd `{ exit_code: null,
// cannot_run: true, killed_by_tool: true, reason: '…' }`); `tally` gộp đè vào dòng tổng kết (vd `{ blocked: 1 }`).
// luot: { round, sha, verdict, ts, evals: { E1: 0, … }, them: [], tally: {} }
export function ghiLuot(dir, { round, sha, verdict, ts, evals = {}, them = [], tally = {} }) {
  const p = path.join(dir, '_acceptance', 'demo', 'run-log.jsonl');
  const coSha = sha ? { sha } : {};
  const dong = [
    ...Object.entries(evals).map(([id, v]) => ({
      ts, ...coSha, round, evalId: id, run_id: `r${round}-${id}-${ts}`,
      ...(typeof v === 'object' && v !== null ? { exit_code: 0, cmd: 'node --version', ...v } : { exit_code: v, cmd: 'node --version' }),
    })),
    { ts, ...coSha, round, kind: 'round-tally', verdict, expected: Object.keys(evals).length, returned: Object.keys(evals).length, blocked: 0, ...tally },
    ...them,
  ];
  const cu = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
  fs.writeFileSync(p, cu + (cu && !cu.endsWith('\n') ? '\n' : '') + dong.map((o) => JSON.stringify(o)).join('\n') + '\n');
}

// Bản sao TRỌN thư mục plugins/acceptance-gate của cây đang chấm (gồm thay đổi chưa commit), tiêm theo
// { '<đường tương đối gói>': [kim, thay] }. Mỗi kim phải khớp ĐÚNG một lần — không thì ném có tên.
// → đường gốc bản sao (thư mục acceptance-gate).
export function banSaoAg(tiem = {}) {
  const d = path.join(thuMuc('ag-'), 'acceptance-gate');
  fs.cpSync(AG, d, { recursive: true });
  for (const [rel, [kim, thay]] of Object.entries(tiem)) {
    const p = path.join(d, rel);
    const s = fs.readFileSync(p, 'utf8');
    const n = s.split(kim).length - 1;
    if (n !== 1) throw new Error(`kim tiêm khớp ${n} lần ở ${rel} (cần đúng 1): ${kim.slice(0, 80)}`);
    fs.writeFileSync(p, s.replace(kim, thay));
  }
  return d;
}

// Sinh args: chạy `feature-loop/scripts/s4-args.mjs` của một cây plugins (mặc định cây đang chấm) trên kho mẫu, hồ sơ `demo`,
// `--ag-root` = acceptance-gate của CÙNG cây. Tệp args ghi ra thư mục tạm NGOÀI kho (cây kho không bẩn thêm).
// co = cờ thêm (vd ['--carry-anchor', sha]). → { status, stderr, args (null khi không sinh tệp) }
export function sinhArgs(dir, co = [], { plugins = path.join(ROOT, 'plugins') } = {}) {
  const out = path.join(thuMuc('args-'), 'args.json');
  const r = spawnSync(process.execPath, [path.join(plugins, 'feature-loop', 'scripts', 's4-args.mjs'), '--slug', 'demo', '--root', dir,
    '--out', out, '--ag-root', path.join(plugins, 'acceptance-gate'), ...co], { encoding: 'utf8' });
  let args = null;
  try { args = JSON.parse(fs.readFileSync(out, 'utf8')); } catch { args = null; }
  return { status: r.status, stderr: r.stderr || '', args };
}

// Bản sao TRỌN hai thư mục plugins/acceptance-gate và plugins/feature-loop của cây đang chấm, tiêm theo
// { '<đường tương đối plugins/>': [kim, thay] } — mỗi kim khớp ĐÚNG một lần, không thì ném có tên. → thư mục plugins/ bản sao.
export function banSaoPlugins(tiem = {}) {
  const d = path.join(thuMuc('pl-'), 'plugins');
  for (const g of ['acceptance-gate', 'feature-loop']) fs.cpSync(path.join(ROOT, 'plugins', g), path.join(d, g), { recursive: true });
  for (const [rel, [kim, thay]] of Object.entries(tiem)) {
    const p = path.join(d, rel);
    const s = fs.readFileSync(p, 'utf8');
    const n = s.split(kim).length - 1;
    if (n !== 1) throw new Error(`kim tiêm khớp ${n} lần ở ${rel} (cần đúng 1): ${kim.slice(0, 80)}`);
    fs.writeFileSync(p, s.replace(kim, thay));
  }
  return d;
}

// Bản sao TRỌN thư mục plugins/ của HEAD (`git archive HEAD plugins`; thay đổi chưa vào HEAD không có mặt) — dùng cho
// ca đột biến CM-DOT (evals.yaml E11). Tiêm theo { '<đường tương đối plugins/>': [kim, thay] }; mỗi kim phải khớp ĐÚNG một
// lần trong tệp đích, không thì ném có tên. → thư mục plugins/ bản sao.
export function banSaoHead(tiem = {}) {
  const goc = thuMuc('head-');
  const tar = execFileSync('git', ['-C', ROOT, 'archive', 'HEAD', 'plugins'], { maxBuffer: 1 << 30 });
  const x = spawnSync('tar', ['-x', '-C', goc], { input: tar });
  if (x.status !== 0) throw new Error(`bung bản HEAD thất bại: ${String(x.stderr)}`);
  const d = path.join(goc, 'plugins');
  for (const [rel, [kim, thay]] of Object.entries(tiem)) {
    const p = path.join(d, rel);
    const s = fs.readFileSync(p, 'utf8');
    const n = s.split(kim).length - 1;
    if (n !== 1) throw new Error(`kim tiêm khớp ${n} lần ở ${rel} (cần đúng 1): ${kim.slice(0, 80)}`);
    fs.writeFileSync(p, s.replace(kim, thay));
  }
  return d;
}

// Bản gốc `b51865e5a`: `git archive <sha> plugins` trọn thư mục, bung MỘT lần mỗi tiến trình. → thư mục chứa plugins/
let _goc = null;
export function banGoc() {
  if (_goc) return _goc;
  const d = thuMuc('goc-');
  const tar = execFileSync('git', ['-C', ROOT, 'archive', SHA_GOC, 'plugins'], { maxBuffer: 1 << 30 });
  const x = spawnSync('tar', ['-x', '-C', d], { input: tar });
  if (x.status !== 0) throw new Error(`bung bản gốc ${SHA_GOC} thất bại: ${String(x.stderr)}`);
  _goc = d;
  return d;
}
