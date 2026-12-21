// va-loi-luot-cham-issue-156.carry.mjs — trợ giúp cho ca AC-4 (L2) và AC-5 (L3) của hồ sơ va-loi-luot-cham-issue-156:
// sổ chạy dựng bằng mã, bản sao trọn `plugins/feature-loop` (để tiêm lỗi), bản trước vòng rút bằng `git archive` ở commit
// kế hoạch, kho git tạm có hồ sơ để chạy `s4-args.mjs` thật. Không mang đuôi .test.mjs nên bộ chạy không gom nó.
// Mọi đường suy từ vị trí tệp này; mọi thư mục tạm nằm dưới TMP của tệp fixture (dọn một chỗ).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { ROOT, TMP, ghi } from './va-loi-luot-cham-issue-156.fixture.mjs';

export const FL = path.join(ROOT, 'plugins/feature-loop');
export const AG = path.join(ROOT, 'plugins/acceptance-gate');
export const CP_REL = 'plugins/feature-loop/scripts/carry-plan.mjs';
export const S4_REL = 'plugins/feature-loop/scripts/s4-args.mjs';
// Commit kế hoạch S2 của vòng — đứng trước mọi sửa mã của vòng: «bản trước vòng» cho các ca đọc-cũ.
export const SHA_TRUOC_VONG = 'f305e75af';

// ── bản sao để tiêm lỗi · bản trước vòng ─────────────────────────────────────────
// Chép TRỌN `plugins/feature-loop` (scripts cần `../workflows/acceptance-verify.js` để rút luật run_id), rồi thay chuỗi
// trong tệp `tep` (đường tương đối gốc kho). Chuỗi không có trong tệp → ném lỗi «tiêm không đổi gì»: ca đỏ có tên.
export function banSao(tiem = []) {
  const goc = fs.mkdtempSync(path.join(TMP, 'sao-fl-'));
  fs.cpSync(FL, path.join(goc, 'plugins/feature-loop'), { recursive: true });
  for (const { tep, kim, thay } of tiem) {
    const p = path.join(goc, tep);
    const truoc = fs.readFileSync(p, 'utf8');
    const sau = truoc.split(kim).join(thay);
    if (sau === truoc) throw new Error(`tiêm không đổi gì: «${kim.slice(0, 80)}» không có trong ${tep}`);
    fs.writeFileSync(p, sau);
  }
  return goc;
}
let truocVong = null;
export function banTruocVong() {
  if (truocVong) return truocVong;
  const goc = fs.mkdtempSync(path.join(TMP, 'truoc-vong-'));
  const tar = execFileSync('git', ['-C', ROOT, 'archive', SHA_TRUOC_VONG, 'plugins/feature-loop'], { maxBuffer: 64 * 1024 * 1024 });
  execFileSync('tar', ['-x', '-C', goc], { input: tar });
  truocVong = goc;
  return goc;
}
export const napCP = goc => import(pathToFileURL(path.join(goc || ROOT, CP_REL)).href);

// ── sổ chạy ──────────────────────────────────────────────────────────────────────
// Khuôn dòng theo bên VIẾT (acceptance-verify.js: dòng eval/SUITE- và tallyLine của ROUND-TALLY-SCHEMA).
export const S0 = '1'.repeat(40);
export const S1 = '2'.repeat(40);
export const T0 = '2026-12-20T01:00:00Z';
export const T1 = '2026-12-20T02:00:00Z';
export const T2 = '2026-12-20T03:00:00Z';
export const INVOKED_CARRY = '2026-12-21T05:00:00Z';
export const rid = (id, round, ts) => `minted-mau-${id}-r${round}-${ts.slice(11, 13)}`;
export const DEAD = 'agent bi skip/chet';
export function dongEval({ ts, sha, round, id, exit = 0, cannot = false, cmd, runId, carriedFrom, hash }) {
  return JSON.stringify({
    ...(ts ? { ts } : {}), ...(sha ? { sha } : {}), round, evalId: id, run_id: runId || rid(id, round, ts || 'xxxxxxxxxxx00'),
    exit_code: cannot ? null : exit, cmd: cmd || `cmd-${id}`,
    ...(hash ? { carry_inputs_hash: hash } : {}),
    ...(cannot ? { cannot_run: true, reason: DEAD } : {}),
    ...(typeof carriedFrom === 'number' ? { carried_from_round: carriedFrom } : {}),
  });
}
export function dongTally({ ts, sha, round, verdict, blocked = 0 }) {
  return JSON.stringify({ ts, ...(sha ? { sha } : {}), round, kind: 'round-tally', verdict, expected: 2, returned: 2 - blocked, blocked });
}
export const so = dong => dong.join('\n') + '\n';

// Hồ sơ thuần cho `plan()`: hai eval máy, mỗi eval một tệp trong `paths`.
export const EVALS_TEXT = [
  'schema_version: 1', 'feature_slug: mau', 'evals:',
  '  - id: E1', '    criterion: AC-1', '    executor: test', '    cmd: "cmd-E1"', '    paths: ["src/a.js"]', '    expected: x',
  '  - id: E2', '    criterion: AC-2', '    executor: test', '    cmd: "cmd-E2"', '    paths: ["src/b.js"]', '    expected: x',
  '',
].join('\n');
export const CONTRACT_TEXT = '---\nschema_version: 1\nslug: mau\nrisk_tier: T2\nstatus: implemented\n---\n\n## Criteria\n\n- AC-1: Given a, When b, Then c.\n- AC-2: Given a, When b, Then d.\n';
export const SUITE = { key: 'executors.test.x', cmd: 'cmd-suite-x' };
export const SUITE_ID = 'SUITE-x';
export const goiPlan = (mod, over) => mod.plan({ evalsText: EVALS_TEXT, contractText: CONTRACT_TEXT, deltaFiles: [], agRoot: AG, ...over });
export const goiSuites = (mod, over) => mod.planSuites({
  suites: [SUITE], suitePaths: { [SUITE.key]: ['src/**'] }, coAnchor: true, lanSua: [], tepBan: [], ...over,
});

// Chạy CLI carry-plan (bản của `goc`, mặc định cây đang kiểm) trên hồ sơ thuần ghi ra thư mục tạm.
export function chayCPCli({ runLog, round, goc, them = ['--no-delta'] }) {
  const d = fs.mkdtempSync(path.join(TMP, 'cp-cli-'));
  ghi(d, 'run-log.jsonl', runLog); ghi(d, 'evals.yaml', EVALS_TEXT); ghi(d, 'contract.md', CONTRACT_TEXT);
  const r = spawnSync(process.execPath, [path.join(goc || ROOT, CP_REL), '--run-log', path.join(d, 'run-log.jsonl'),
    '--evals', path.join(d, 'evals.yaml'), '--contract', path.join(d, 'contract.md'), '--round', String(round), '--ag-root', AG, ...them], { encoding: 'utf8' });
  let json = null; try { json = JSON.parse(r.stdout); } catch { /* không JSON */ }
  return { code: r.status, json, err: r.stderr || '' };
}

// ── kho git tạm có hồ sơ cho `s4-args.mjs` ─────────────────────────────────────
// main: «goc» (hồ sơ + src/a.js, src/b.js, src/c.js) → nhánh vong: các commit `buoc` (mỗi bước: { tep: nội dung }).
// Trả { root, g, base, sha: [sha sau từng bước] }. Hồ sơ commit ở «goc» và không đổi về sau: định nghĩa eval ở mọi sha
// bằng hôm nay (khối DINH-NGHIA-DOI không chen vào phép đo).
export const CONFIG_S4 = [
  'schema_version: 1', 'executors:', '  test:', '    e1: "echo e1"', '    e2: "echo e2"', '    x: "echo x"', '    y: "echo y"',
  'feature_loop:', '  suite_keys:', '    - executors.test.x', '    - executors.test.y', '',
].join('\n');
export const EVALS_S4 = [
  'schema_version: 1', 'feature_slug: mau', 'evals:',
  '  - id: E1', '    criterion: AC-1', '    executor: test', '    cmd: config:executors.test.e1', '    paths: [src/a.js]', '    expected: x',
  '  - id: E2', '    criterion: AC-2', '    executor: test', '    cmd: config:executors.test.e2', '    paths: [src/b.js]', '    expected: x',
  '',
].join('\n');
export function khoS4({ buoc = [], config = CONFIG_S4, evals = EVALS_S4 } = {}) {
  const root = fs.mkdtempSync(path.join(TMP, 's4kho-'));
  const g = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  execFileSync('git', ['init', '-q', '-b', 'main', root]);
  g('config', 'user.email', 't@t'); g('config', 'user.name', 't'); g('config', 'commit.gpgsign', 'false');
  ghi(root, '_acceptance/config.yaml', config);
  ghi(root, '_acceptance/mau/contract.md', CONTRACT_TEXT);
  ghi(root, '_acceptance/mau/evals.yaml', evals);
  for (const f of ['a', 'b', 'c', 'd']) ghi(root, `src/${f}.js`, `${f}\n`);
  g('add', '-A'); g('commit', '-qm', 'goc');
  const base = g('rev-parse', 'HEAD');
  g('checkout', '-qb', 'vong');
  const sha = [];
  for (const [k, b] of buoc.entries()) {
    for (const [tep, nd] of Object.entries(b)) ghi(root, tep, nd);
    g('add', '-A'); g('commit', '-qm', `buoc ${k + 1}`);
    sha.push(g('rev-parse', 'HEAD'));
  }
  return { root, g, base, sha };
}
export const ghiSo = (root, text) => ghi(root, '_acceptance/mau/run-log.jsonl', text);
// Kho ba commit trên nhánh vòng: S (sha gốc của lần chấm, đổi src/d.js) → A (neo, đổi `doiA`) → HEAD (đổi src/c.js).
// `doiA` mặc định src/a.js — tệp trong `paths` của E1; đổi nó thành tệp khác cho đối chứng dương.
export function khoBaBuoc({ doiA = { 'src/a.js': 'a2\n' }, config } = {}) {
  const kho = khoS4({ config, buoc: [{ 'src/d.js': 'd2\n' }, doiA, { 'src/c.js': 'c2\n' }] });
  const [S, A, H] = kho.sha;
  const diff = (tu, den = 'HEAD') => kho.g('diff', '--name-only', tu, den).split('\n').filter(Boolean);
  return { ...kho, S, A, H, diff };
}
// Sổ một lần chấm lượt 1 (REJECT) ở sha `sha`: E1, E2 xanh (+ dòng SUITE- cho từng lệnh trong `suites`).
export const soLuot1 = (sha, { suites = [], ts = T0 } = {}) => so([
  dongEval({ ts, sha, round: 1, id: 'E1', cmd: 'echo e1' }),
  dongEval({ ts, sha, round: 1, id: 'E2', cmd: 'echo e2' }),
  ...suites.map(c => dongEval({ ts, sha, round: 1, id: `SUITE-${c.replace(/\W+/g, '-')}`, cmd: c })),
  dongTally({ ts, sha, round: 1, verdict: 'REJECT' }),
]);
// Chạy s4-args (bản của `goc`, mặc định cây đang kiểm; bộ máy acceptance-gate ở `ag`, mặc định cây đang kiểm) — args ghi
// NGOÀI kho để không thành tệp chưa commit của cây.
export function chayS4(root, them = [], goc, ag = AG) {
  const out = path.join(fs.mkdtempSync(path.join(TMP, 's4out-')), 'args.json');
  const r = spawnSync(process.execPath, [path.join(goc || ROOT, S4_REL), '--slug', 'mau', '--root', root, '--ag-root', ag,
    '--out', out, '--diff-base', 'main', ...them], { encoding: 'utf8' });
  let args = null; try { args = JSON.parse(fs.readFileSync(out, 'utf8')); } catch { /* không sinh */ }
  return { code: r.status, args, err: r.stderr || '' };
}
export const idMang = args => ((args && args.carriedEvals) || []).map(c => c.id);
