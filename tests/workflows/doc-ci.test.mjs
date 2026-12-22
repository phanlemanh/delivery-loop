// doc-ci.test.mjs — ca đo của hồ sơ bo-test-doc-tu-ci (tên ca = tên AC: DCn ↔ AC-n; DC0 là ca đơn vị của vị từ chung).
// Chọn ca bằng biến DC_CA=DC1,DC2 — vắng thì chạy mọi ca. Mỗi ca in đúng dòng tóm tắt mà evals.yaml của hồ sơ ghim,
// rồi «PASS: [DCn]» chỉ khi MỌI khẳng định của ca đạt (rang/chay.sh đỏ khi thiếu dòng ấy).
//
// Kho mẫu = kho git do mã sinh trong thư mục tạm, ba khoá bộ test a, b, c; `gh` GIẢ đặt đầu PATH đọc kịch bản lượt CI
// từ DOC_CI_GH_KICH_BAN và ghi mọi lời gọi vào DOC_CI_GH_NHAT_KY. Mọi script chạy từ một «bản dựng» (`ban.goc` chứa
// `plugins/`): mặc định là cây này; DC1/DC3 dùng thêm bản gốc vòng (git archive trọn plugins/ của merge-base); DC9 dùng
// bản sao có tiêm. Mọi đường dẫn suy từ vị trí tệp này.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, mkdirSync, readFileSync, existsSync, realpathSync, cpSync, chmodSync, symlinkSync, unlinkSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { runWorkflow } from './harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..');
const require_ = createRequire(import.meta.url);
const BAN_CAY = { goc: KIT, ten: 'cây' };
const S = (ban, ...r) => path.join(ban.goc, 'plugins', ...r);
const tepCua = ban => ({
  s4: S(ban, 'feature-loop', 'scripts', 's4-args.mjs'),
  ag: S(ban, 'acceptance-gate'),
  wf: S(ban, 'feature-loop', 'workflows', 'acceptance-verify.js'),
  docci: S(ban, 'feature-loop', 'scripts', 'doc-ci.mjs'),
  prss: S(ban, 'feature-loop', 'scripts', 'pr-san-sang.mjs'),
  card: S(ban, 'acceptance-gate', 'scripts', 'gate-card.js'),
  kcn: S(ban, 'acceptance-gate', 'scripts', 'khong-can-nguoi.mjs'),
  tt: S(ban, 'acceptance-gate', 'scripts', 'doc-ci-trang-thai.cjs'),
});

const CHON = process.env.DC_CA ? new Set(process.env.DC_CA.split(',').map(s => s.trim()).filter(Boolean)) : null;
const chon = ma => !CHON || CHON.has(ma);
let CA_DO = 0;
const TMP = realpathSync(mkdtempSync(path.join(tmpdir(), 'doc-ci-dc-')));
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const ngauNhien = () => Math.random().toString(36).slice(2, 9);

// ── gh giả ──────────────────────────────────────────────────────────────────
const BIN = path.join(TMP, 'bin');
mkdirSync(BIN, { recursive: true });
writeFileSync(path.join(BIN, 'gh'), `#!/usr/bin/env node
const fs = require('fs');
const kbP = process.env.DOC_CI_GH_KICH_BAN;
const kb = JSON.parse(fs.readFileSync(kbP, 'utf8'));
const a = process.argv.slice(2);
fs.appendFileSync(process.env.DOC_CI_GH_NHAT_KY, JSON.stringify(a) + '\\n');
const ra = x => { process.stdout.write(JSON.stringify(x)); process.exit(0); };
if (a[0] === 'run' && a[1] === 'list') ra(kb.runs || []);
if (a[0] === 'run' && a[1] === 'view') ra({ jobs: (kb.jobs || {})[a[2]] || [] });
if (a[0] === 'pr' && a[1] === 'view') { if (!kb.pr) { process.stderr.write('no pull requests found for branch'); process.exit(1); } ra(kb.pr); }
if (a[0] === 'pr' && a[1] === 'create') { kb.pr = { number: 7, isDraft: a.includes('--draft'), state: 'OPEN', url: 'https://x/pr/7', headRefOid: '' }; fs.writeFileSync(kbP, JSON.stringify(kb)); process.stdout.write('https://x/pr/7\\n'); process.exit(0); }
if (a[0] === 'pr' && a[1] === 'ready') { kb.pr.isDraft = false; fs.writeFileSync(kbP, JSON.stringify(kb)); process.exit(0); }
process.stderr.write('gh gia: lenh la ' + a.join(' ')); process.exit(9);
`);
chmodSync(path.join(BIN, 'gh'), 0o755);

// Môi trường của một kho: kịch bản + nhật ký gh riêng.
function moiTruong(d, kichBan) {
  const kb = path.join(d, '.gh-kich-ban.json');
  const nk = path.join(d, '.gh-nhat-ky.jsonl');
  writeFileSync(kb, JSON.stringify(kichBan || {}));
  writeFileSync(nk, '');
  return {
    kb, nk,
    env: { ...process.env, PATH: `${BIN}:${process.env.PATH}`, DOC_CI_GH_KICH_BAN: kb, DOC_CI_GH_NHAT_KY: nk, DOC_CI_NHIP_MS: '5' },
    datKb: x => writeFileSync(kb, JSON.stringify(x)),
    nhatKy: () => readFileSync(nk, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)),
  };
}

// ── kho mẫu ─────────────────────────────────────────────────────────────────
function cauHinh({ ci = null } = {}) {
  return [
    'schema_version: 1',
    'executors:',
    '  test:',
    '    a: "bo-a"',
    '    b: "bo-b"',
    '    c: "bo-c"',
    '  script:',
    '    e1: "do-1"',
    'feature_loop:',
    '  suite_keys:',
    '    - executors.test.a',
    '    - executors.test.b',
    '    - executors.test.c',
    // Hồ sơ luot-cham-chi-sinh-khi-vat-doi: suites_after_evals vắng nay = bật — kho mẫu khai tắt tường minh để args so
    // được từng byte với gốc vòng.
    '  suites_after_evals: false',
    ...(ci === null ? [] : ci.length ? ['  suites_from_ci:', ...ci.map(k => `    - "${k}"`)] : ['  suites_from_ci: []']),
    '',
  ].join('\n');
}
const KHAI_AB = ['executors.test.a tests · a', 'executors.test.a tests · a-phu*', 'executors.test.b tests · b'];
const EVALS = ['schema_version: 1', 'feature_slug: demo', 'evals:',
  '  - id: E1', '    criterion: AC-1', '    executor: script', '    cmd: config:executors.script.e1', '    expected: ok', ''].join('\n');
const hopDong = status => ['---', 'schema_version: 1', 'slug: demo', 'feature: demo', 'risk_tier: T2', `status: ${status}`,
  'approved_by: T', 'approved_at: 2026-12-01', '---', '', '# Acceptance Contract: demo', '', '## Criteria', '',
  '- AC-1: Given kho mẫu, When chạy, Then xanh.', '', '## Out of scope', '', '- không có', ''].join('\n');
const baoCao = (sha, verdict = 'PASS') => ['---', 'schema_version: 1', 'slug: demo', `verdict: ${verdict}`, `verified_commit: ${sha}`,
  'bypass_used: false', 'enforcement_mode: strict', '---', '', '# Evidence demo', '', '## Evidence', '',
  '- eval: E1', '  verifier: config:executors.script.e1', '  run_id: r-e1-0001', '  exit_code: 0', '', '## Known limits', '', '## Ngoài hợp đồng', ''].join('\n');

// Kho có nhánh `vong` (một commit vật) và — `hoSo` — hồ sơ đã có lượt chấm ghim đúng HEAD lúc dựng.
// `dau` = lượt chấm mang dòng `kind: suites-from-ci` (bên viết là acceptance-verify.js — khứ hồi đo ở DC13); kho khai khoá
// mặc định có dấu, `dau: false` là hồ sơ chấm trước khi kho bật khoá (đường đọc cũ).
function dungKho({ ci = null, status = 'verified', verdict = 'PASS', hoSo = true, dau = !!(ci && ci.length) } = {}) {
  const d = path.join(TMP, `k-${ngauNhien()}`);
  mkdirSync(path.join(d, '_acceptance', 'demo'), { recursive: true });
  mkdirSync(path.join(d, 'src'), { recursive: true });
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  writeFileSync(path.join(d, '.gitignore'), '.gh-*\n.acceptance-runs/\n');
  writeFileSync(path.join(d, '_acceptance', 'config.yaml'), cauHinh({ ci }));
  writeFileSync(path.join(d, '_acceptance', 'demo', 'evals.yaml'), EVALS);
  writeFileSync(path.join(d, '_acceptance', 'demo', 'contract.md'), hopDong(hoSo ? status : 'implemented'));
  writeFileSync(path.join(d, 'src', 'x.js'), 'x\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'goc');
  git(d, 'checkout', '-qb', 'vong');
  writeFileSync(path.join(d, 'src', 'x.js'), 'x\nvat\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'vat');
  const sha = git(d, 'rev-parse', 'HEAD');
  if (hoSo) {
    writeFileSync(path.join(d, '_acceptance', 'demo', 'evidence-report.md'), baoCao(sha, verdict));
    writeFileSync(path.join(d, '_acceptance', 'demo', 'run-log.jsonl'),
      `${JSON.stringify({ ts: '2026-12-05T00:00:00Z', sha, round: 1, evalId: 'E1', run_id: 'r-e1-0001', exit_code: 0, cmd: 'do-1' })}\n`
      + (dau ? `${JSON.stringify({ ts: '2026-12-05T00:00:00Z', sha, round: 1, kind: 'suites-from-ci', keys: [...new Set(ci.map(k => k.split(' ')[0]))] })}\n` : ''));
    git(d, 'add', '-A'); git(d, 'commit', '-qm', 'luot 1');
  }
  return { d, sha };
}
const tep = (d, rel) => { try { return readFileSync(path.join(d, '_acceptance', 'demo', rel), 'utf8'); } catch { return null; } };
const chup = d => `${tep(d, 'run-log.jsonl')}\u0000${tep(d, 'evidence-report.md')}`;
const verdictCua = d => (String(tep(d, 'evidence-report.md')).match(/^verdict:\s*(\S+)/m) || [])[1];
const dongSuite = (d, key) => String(tep(d, 'run-log.jsonl')).split('\n').filter(Boolean).map(l => JSON.parse(l)).filter(o => o.evalId === `SUITE-${key}`);

// ── kịch bản lượt CI ────────────────────────────────────────────────────────
const job = (name, conclusion = 'success') => ({ name, status: conclusion ? 'completed' : 'in_progress', conclusion });
const JOB_XANH = [job('tests · a'), job('tests · a-phu 1/2'), job('tests · b'), job('tests · c'), job('gate', 'failure')];
const luot = (id, headSha, { status = 'completed', conclusion = 'failure', at = '2026-12-05T01:00:00Z', wf = 'gate' } = {}) =>
  ({ databaseId: id, headSha, status, conclusion: status === 'completed' ? conclusion : null, updatedAt: at, workflowName: wf, event: 'pull_request' });

// ── chạy script của một bản dựng ────────────────────────────────────────────
const chay = (file, argv, env, cwd) => {
  const r = spawnSync(process.execPath, [file, ...argv], { encoding: 'utf8', env: env || process.env, cwd: cwd || KIT });
  return { ma: r.status, out: r.stdout || '', err: r.stderr || '' };
};
const docCi = (ban, d, mt, ...co) => chay(tepCua(ban).docci, ['--root', d, '--slug', 'demo', '--ag-root', tepCua(ban).ag, ...co], mt.env);
const theCard = (ban, d, mt, ...co) => chay(tepCua(ban).card, ['--root', d, '--slug', 'demo', ...co], mt ? mt.env : undefined);
const mayThong = (ban, d) => chay(tepCua(ban).kcn, ['--check', '--root', d, '--slug', 'demo']);
const khoiCi = html => (String(html).match(/<div data-khoi="doc-ci">[\s\S]*?<!--\/doc-ci-->/) || [''])[0];

// ── tác tử giả cho lượt chấm giả (dryRun) ───────────────────────────────────
const traLoi = args => (call) => {
  const l = call.label;
  if (l.startsWith('machine:')) return { exitCode: 0, outputTail: 'xanh\n__EXIT=0', runId: '', cannotRun: false };
  if (l.startsWith('judge:')) return { verdict: 'PASS', rationale: 'khop y dinh' };
  if (l.startsWith('review:')) return { findings: [] };
  if (l.startsWith('refute:')) return { refuted: true, reason: 'khong that' };
  if (l.startsWith('triage')) return { items: [] };
  if (l.startsWith('baseline:')) return { results: [] };
  if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: args.invokedSha };
  if (l === 'synthesize:report') return { report: '# Evidence demo\n', findings: '# Findings demo\n' };
  return null;
};
function sinhArgs(ban, d) {
  const out = path.join(TMP, `args-${ngauNhien()}.json`);
  const r = chay(tepCua(ban).s4, ['--slug', 'demo', '--root', d, '--ag-root', tepCua(ban).ag, '--diff-base', 'main', '--round', '1', '--out', out]);
  return { ...r, out, text: existsSync(out) ? readFileSync(out, 'utf8') : null };
}
async function dryRun(ban, args) {
  const { calls } = await runWorkflow(tepCua(ban).wf, args, traLoi(args));
  return calls.map(c => c.label).filter(l => l.startsWith('machine:'));
}
function chuanArgs(text, ban) {
  let t = text;
  const p = path.join(ban.goc, 'plugins');
  for (const g of [...new Set([realpathSync(p), p])]) t = t.split(g).join('<PLUGINS>');
  const o = JSON.parse(t);
  for (const k of ['generated_at', 'invokedAt', 'cayChup']) delete o[k];
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi (AC-3): nhãn nguồn nhánh chính đổi theo thiết kế (`fallback` → `cuc-bo`, không
  // bên đọc nào dùng nó); tên nhánh vẫn so từng byte.
  if (o.mainBranchInfo) delete o.mainBranchInfo.source;
  return JSON.stringify(o, null, 2);
}

// ── bản gốc vòng, bản sao để tiêm ───────────────────────────────────────────
function mergeBase() {
  for (const n of ['origin/main', 'main']) { try { return git(KIT, 'merge-base', 'HEAD', n); } catch { /* thử nhánh kế */ } }
  throw new Error('không tìm được merge-base của HEAD với origin/main hay main');
}
let _goc = null;
function banGoc() {
  if (_goc) return _goc;
  const goc = path.join(TMP, 'ban-goc');
  mkdirSync(goc, { recursive: true });
  execFileSync('sh', ['-c', 'git -C "$1" archive "$2" plugins | tar -x -C "$3"', 'sh', KIT, mergeBase(), goc]);
  _goc = { goc, ten: 'gốc vòng' };
  return _goc;
}
// Bản sao trọn `plugins/` của cây (kể cả thay đổi chưa commit), tiêm một chỗ: `[tệp tương đối, chuỗi cũ, chuỗi mới]`.
function banTiem(ten, tiem) {
  const goc = path.join(TMP, `ban-${ten}-${ngauNhien()}`);
  cpSync(path.join(KIT, 'plugins'), path.join(goc, 'plugins'), { recursive: true });
  if (tiem) {
    const [rel, cu, moi] = tiem;
    const p = path.join(goc, 'plugins', rel);
    const s = readFileSync(p, 'utf8');
    if (s.split(cu).length !== 2) throw new Error(`tiêm không trúng: «${cu}» xuất hiện ${s.split(cu).length - 1} lần trong ${rel}`);
    writeFileSync(p, s.replace(cu, moi));
  }
  return { goc, ten };
}

// ── bộ ghi khẳng định ───────────────────────────────────────────────────────
function boCa() {
  const hong = [];
  return { hong, ok(dieu, thongDiep, chiTiet = '') { if (!dieu) hong.push(chiTiet ? `${thongDiep} (${String(chiTiet).slice(0, 400)})` : thongDiep); return !!dieu; } };
}
function inCa(ma, { tom, hong }) {
  console.log(tom);
  for (const h of hong) console.log(`  ${h}`);
  if (hong.length) { CA_DO += 1; console.log(`  FAIL: [${ma}]`); } else console.log(`  PASS: [${ma}]`);
}
async function boc(ten, fn) {
  try { return await fn(); } catch (e) { return { tom: `${ten} (không chạy được)`, hong: [`${ten} lỗi: ${String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')}`] }; }
}

// ── DC0 — vị từ chung ───────────────────────────────────────────────────────
function caDC0(ban = BAN_CAY) {
  const t = boCa();
  const tt = require_(tepCua(ban).tt);
  const core = require_(path.join(tepCua(ban).ag, 'lib', 'evidence-core.cjs'));
  const cap = [['tests · a', 'tests · a', true], ['tests · a*', 'tests · a-phu 1/2', true], ['tests · hooks + workflows*', 'tests · hooks + workflows + ban do', true],
    ['tests · a', 'tests · ab', false], ['a.b', 'axb', false], ['tests · scripts mjs *', 'tests · scripts mjs 3/7', true]];
  const khop = cap.filter(([m, n, k]) => tt.khopMau(m, n) === k).length;
  t.ok(khop === cap.length, 'DC0 khopMau sai', JSON.stringify(cap.filter(([m, n, k]) => tt.khopMau(m, n) !== k)));
  const vang = tt.docKhaiCi(cauHinh(), core).bat === false && tt.docKhaiCi(cauHinh({ ci: [] }), core).bat === false;
  t.ok(vang, 'DC0 khoá vắng/rỗng phải là bat:false');
  const thieu = tt.docKhaiCi(cauHinh({ ci: ['executors.test.a'] }), core);
  const ngoai = tt.docKhaiCi(cauHinh({ ci: ['executors.test.z tests · z'] }), core);
  t.ok(thieu.bat && /executors\.test\.a/.test(thieu.loi || '') && /executors\.test\.z/.test(ngoai.loi || ''), 'DC0 sai khuôn không gọi tên dòng', JSON.stringify([thieu, ngoai]));
  const sha = 'a'.repeat(40);
  const cfg = cauHinh({ ci: KHAI_AB });
  const log = (k, ma, id = '9') => JSON.stringify({ evalId: `SUITE-${k}`, run_id: `ci-${id}-${k}`, exit_code: ma, ci_run_id: id });
  const fm = extra => `---\nverdict: PASS\nverified_commit: ${sha}\n${extra}---\n`;
  const ca = {
    vangCi: tt.trangThaiCi({ configText: cfg, reportText: fm(''), runLogText: JSON.stringify({ sha, kind: tt.KIND_RUT, keys: ['executors.test.a', 'executors.test.b'] }), core }),
    lechSha: tt.trangThaiCi({ configText: cfg, reportText: fm(`ci_run: 9 ${'b'.repeat(40)}\n`), runLogText: '', core }),
    xanh: tt.trangThaiCi({ configText: cfg, reportText: fm(`ci_run: 9 ${sha}\n`), runLogText: [log('executors.test.a', 0), log('executors.test.b', 0)].join('\n'), core }),
    do: tt.trangThaiCi({ configText: cfg, reportText: fm(`ci_run: 9 ${sha}\n`), runLogText: [log('executors.test.a', 0), log('executors.test.b', 1)].join('\n'), core }),
    chua: tt.trangThaiCi({ configText: cfg, reportText: fm(`ci_run: 9 ${sha}\n`), runLogText: log('executors.test.a', 0), core }),
    khongVc: tt.trangThaiCi({ configText: cfg, reportText: '---\nverdict: BLOCKED\n---\n', runLogText: '', core }),
  };
  t.ok(ca.vangCi.cho && ca.lechSha.cho && ca.khongVc.cho, 'DC0 thiếu ci_run / sha lệch / không verified_commit phải là chờ', JSON.stringify(ca));
  t.ok(ca.xanh.mau === 'xanh' && !ca.xanh.cho && ca.xanh.k === 2, 'DC0 đủ SUITE mã 0 phải xanh', JSON.stringify(ca.xanh));
  t.ok(ca.do.mau === 'do' && ca.do.khoaDo.join() === 'executors.test.b' && !/xanh/.test(tt.dongThe(ca.do)), 'DC0 một khoá mã 1 phải đỏ gọi tên khoá', JSON.stringify(ca.do));
  t.ok(ca.chua.mau === 'chua-doc' && ca.chua.khoaChua.join() === 'executors.test.b', 'DC0 thiếu dòng khoá phải chưa đọc được', JSON.stringify(ca.chua));
  return { tom: `DC0 khop ${khop}/${cap.length} · vang-rong bat:false · trang-thai 6/6`, hong: t.hong };
}

// ── DC1 — AC-1: không khai / khai rỗng → giống gốc vòng từng byte ───────────
async function caDC1() {
  const t = boCa();
  const goc = banGoc();
  const ket = {};
  for (const [ten, ci] of [['vang', null], ['rong', []]]) {
    const giong = { args: false, dry: false, the: false, may: false };
    const { d } = dungKho({ ci });
    const mt = moiTruong(d, {});
    const aC = sinhArgs(BAN_CAY, d); const aG = sinhArgs(goc, d);
    if (aC.ma !== 0 || aG.ma !== 0) throw new Error(`${ten}: s4-args thoát ${aC.ma}/${aG.ma}: ${aC.err.slice(-200)} ${aG.err.slice(-200)}`);
    giong.args = chuanArgs(aC.text, BAN_CAY) === chuanArgs(aG.text, goc);
    const aJ = JSON.parse(aC.text);
    giong.dry = JSON.stringify(await dryRun(BAN_CAY, aJ)) === JSON.stringify(await dryRun(goc, JSON.parse(aG.text)));
    const cC = theCard(BAN_CAY, d, mt); const cG = theCard(goc, d, mt);
    giong.the = cC.ma === cG.ma && cC.out === cG.out && cC.ma === 0 && cC.out.length > 1000;
    const mC = mayThong(BAN_CAY, d); const mG = mayThong(goc, d);
    giong.may = mC.ma === mG.ma && mC.out === mG.out && mC.err === mG.err;
    ket[ten] = giong;
    for (const [k, v] of Object.entries(giong)) t.ok(v, `DC1 ${ten}: ${k} khác gốc vòng`, k === 'the' ? `${cC.ma}/${cG.ma} ${cC.err.slice(0, 200)}` : k === 'may' ? `${mC.ma}/${mG.ma} ${mC.err}|${mG.err}` : '');
  }
  const g = k => (ket.vang && ket.vang[k] ? 'giong' : 'khac');
  const rong = ket.rong ? Object.values(ket.rong).filter(Boolean).length : 0;
  return { tom: `DC1 args ${g('args')} · dryRun ${g('dry')} · the ${g('the')} · may-thong ${g('may')} · rong ${rong}/4 giong`, hong: t.hong };
}

// ── DC2 — AC-2: khai a, b → lượt chấm không chạy a, b; sai khuôn → 2 ──────
async function caDC2(ban = BAN_CAY) {
  const t = boCa();
  const { d } = dungKho({ ci: KHAI_AB });
  const a = sinhArgs(ban, d);
  if (a.ma !== 0) throw new Error(`s4-args thoát ${a.ma}: ${a.err.slice(-300)}`);
  const args = JSON.parse(a.text);
  const suite = (args.suiteCommands || []).map(c => c.replace(/^bo-/, '')).join(',');
  const tuCi = (args.suitesFromCi || []).map(x => x.key.replace('executors.test.', '')).join(',');
  t.ok(suite === 'c', 'DC2 suiteCommands phải chỉ còn bo-c', JSON.stringify(args.suiteCommands));
  const jobsA = ((args.suitesFromCi || []).find(x => x.key === 'executors.test.a') || {}).jobs || [];
  t.ok(tuCi === 'a,b' && jobsA.length === 2, 'DC2 suitesFromCi phải mang a, b kèm mẫu', JSON.stringify(args.suitesFromCi));
  const calls = await dryRun(ban, args);
  const goi = calls.filter(c => /^machine:bo-[ab](#\d+)?$/.test(c)).length;
  t.ok(goi === 0, 'DC2 lượt chấm gọi lệnh của a/b', JSON.stringify(calls));
  t.ok(calls.some(c => /^machine:bo-c/.test(c)), 'DC2 doi-chung: lượt chấm không gọi bo-c', JSON.stringify(calls));
  let saiKhuon = 0;
  for (const [khai, ten] of [[['executors.test.a'], 'executors.test.a'], [['executors.test.z tests · z'], 'executors.test.z']]) {
    const k = dungKho({ ci: khai, hoSo: false });
    const r = sinhArgs(ban, k.d);
    if (t.ok(r.ma === 2 && r.err.includes(ten) && !existsSync(r.out), `DC2 sai khuôn «${khai}» không thoát 2 gọi tên / vẫn ghi tệp`, `${r.ma} ${r.err.slice(-200)}`)) saiKhuon += 1;
  }
  // Review Focus 5: khai cả ba khoá → suiteCommands rỗng, args vẫn sinh, lượt chấm vẫn chạy.
  const ca3 = dungKho({ ci: ['executors.test.a tests · a', 'executors.test.b tests · b', 'executors.test.c tests · c'] });
  const r3 = sinhArgs(ban, ca3.d);
  const ok3 = r3.ma === 0 && JSON.parse(r3.text).suiteCommands.length === 0;
  t.ok(ok3, 'DC2 khai cả ba khoá: args phải sinh với suiteCommands rỗng', `${r3.ma} ${r3.err.slice(-200)}`);
  if (ok3) await dryRun(ban, JSON.parse(r3.text));
  return { tom: `DC2 suite ${suite || '-'} · tu-ci ${tuCi || '-'} · goi ${goi} · sai-khuon ${saiKhuon}/2`, hong: t.hong };
}

// ── DC3 — AC-3: --cuoi-s3 đẩy + PR nháp; đã có PR chỉ đẩy; Cổng 2 như gốc ──
function khoCoRemote(opt) {
  const k = dungKho(opt);
  const bare = path.join(TMP, `remote-${ngauNhien()}.git`);
  execFileSync('git', ['init', '-q', '--bare', bare]);
  git(k.d, 'remote', 'add', 'origin', bare);
  git(k.d, 'push', '-q', 'origin', 'main');
  return { ...k, bare };
}
const shaTrenRemote = (bare, nhanh) => { try { return git(bare, 'rev-parse', `refs/heads/${nhanh}`); } catch { return null; } };
function caDC3() {
  const t = boCa();
  const prss = (ban, d, mt, ...co) => chay(tepCua(ban).prss, ['--root', d, '--slug', 'demo', '--base', 'main', ...co], mt.env, d);
  // (1) chưa có PR
  const k1 = khoCoRemote({ status: 'implemented', hoSo: false });
  const m1 = moiTruong(k1.d, { pr: null });
  const r1 = prss(BAN_CAY, k1.d, m1, '--cuoi-s3');
  const nk1 = m1.nhatKy();
  const day1 = r1.ma === 0 && shaTrenRemote(k1.bare, 'vong') === k1.sha;
  const create1 = nk1.filter(a => a[0] === 'pr' && a[1] === 'create');
  const ready1 = nk1.filter(a => a[0] === 'pr' && a[1] === 'ready').length;
  t.ok(day1, 'DC3 chưa có PR: nhánh không được đẩy', `${r1.ma} ${r1.err}`);
  t.ok(create1.length === 1 && create1[0].includes('--draft'), 'DC3 chưa có PR: không mở PR nháp', JSON.stringify(nk1));
  t.ok(ready1 === 0, 'DC3 chưa có PR: --cuoi-s3 chuyển PR sẵn sàng');
  // (2) đã có PR nháp
  const k2 = khoCoRemote({ status: 'implemented', hoSo: false });
  const m2 = moiTruong(k2.d, { pr: { number: 5, isDraft: true, state: 'OPEN', url: 'u', headRefOid: '' } });
  const r2 = prss(BAN_CAY, k2.d, m2, '--cuoi-s3');
  const nk2 = m2.nhatKy();
  const day2 = r2.ma === 0 && shaTrenRemote(k2.bare, 'vong') === k2.sha;
  const create2 = nk2.filter(a => a[1] === 'create').length;
  const ready2 = nk2.filter(a => a[1] === 'ready').length;
  t.ok(day2 && create2 === 0 && ready2 === 0, 'DC3 đã có PR: phải chỉ đẩy', `${r2.ma} ${r2.err} ${JSON.stringify(nk2)}`);
  // (3) Cổng 2: bước PR sẵn sàng như gốc vòng — cùng lời gọi gh, cùng dòng in.
  const goc = banGoc();
  const chayCong2 = ban => {
    const k = khoCoRemote({ status: 'verified' });
    const m = moiTruong(k.d, { pr: { number: 5, isDraft: true, state: 'OPEN', url: 'u', headRefOid: '' } });
    const r = prss(ban, k.d, m, '--ag-root', tepCua(ban).ag);
    return { ma: r.ma, out: r.out.replace(/@[0-9a-f]{7}/g, '@<sha>'), nk: JSON.stringify(m.nhatKy()) };
  };
  const c2C = chayCong2(BAN_CAY); const c2G = chayCong2(goc);
  const cong2 = c2C.ma === c2G.ma && c2C.out === c2G.out && c2C.nk === c2G.nk && c2C.ma === 0;
  t.ok(cong2, 'DC3 bước PR sẵn sàng ở Cổng 2 khác gốc vòng', JSON.stringify([c2C, c2G]));
  return { tom: `DC3 chua-co-pr ${day1 && create1.length === 1 ? 'day+create-draft' : 'sai'} · ready ${ready1} · da-co-pr ${day2 ? 'day' : 'khong-day'} · create ${create2} · ready ${ready2} · cong2 ${cong2 ? 'giong-goc' : 'khac-goc'}`, hong: t.hong };
}

// ── DC4 — AC-4: CI xanh (ô gate đỏ, cả lượt failure) → 0, run-log + báo cáo + thẻ xanh ──
function caDC4(ban = BAN_CAY) {
  const t = boCa();
  const { d, sha } = dungKho({ ci: KHAI_AB });
  const mt = moiTruong(d, { runs: [luot(101, sha, { conclusion: 'failure' })], jobs: { 101: JOB_XANH }, pr: { headRefOid: sha } });
  const r = docCi(ban, d, mt, '--write');
  const r2 = docCi(ban, d, mt, '--write'); // Review Focus 4: chạy lại không nhân đôi
  const dA = dongSuite(d, 'executors.test.a'); const dB = dongSuite(d, 'executors.test.b');
  const suiteOk = [dA, dB].filter(x => x.length === 1 && x[0].exit_code === 0 && x[0].ci_run_id === '101' && x[0].sha === sha).length;
  t.ok(r.ma === 0 && r2.ma === 0, 'DC4 doc-ci phải thoát 0', `${r.ma} ${r.out} ${r.err}`);
  t.ok(suiteOk === 2, 'DC4 run-log phải có đúng một dòng SUITE- mã 0 mỗi khoá', JSON.stringify([dA, dB]));
  const rep = tep(d, 'evidence-report.md');
  const ciRun = new RegExp(`^ci_run: 101 ${sha}$`, 'm').test(rep) && (rep.match(/^### Bộ test đọc từ CI$/gm) || []).length === 1;
  t.ok(ciRun, 'DC4 báo cáo thiếu ci_run 101 <sha> hay khối bị nhân đôi', rep);
  const rc = chay(path.join(tepCua(ban).ag, 'scripts', 'recheck-evidence.cjs'), [path.join(d, '_acceptance', 'demo', 'evidence-report.md')]);
  t.ok(rc.ma === 0, 'DC4 bộ đối chiếu bằng chứng không xanh', rc.err);
  const c = theCard(ban, d, mt);
  const dong = khoiCi(c.out);
  const theOk = c.ma === 0 && dong.includes(`Bộ test đọc từ CI: xanh · lượt 101 trên ${sha.slice(0, 7)}`);
  t.ok(theOk, 'DC4 thẻ không in dòng bộ test xanh kèm mã lượt', `${c.ma} ${c.err.slice(0, 200)} ${dong}`);
  return { tom: `DC4 thoat ${r.ma} · suite ${suiteOk}/2 ma 0 · ci_run ${ciRun ? 'khop' : 'lech'} · recheck ${rc.ma === 0 ? 'xanh' : 'do'} · the ${theOk ? 'in luot' : 'thieu'} · chi-gate-do ${r.ma === 0 ? 'xanh' : 'do'}`, hong: t.hong };
}

// ── DC5 — AC-5: ô b đỏ → 1, REJECT, thẻ đỏ gọi tên b, không «xanh» ─────────
function caDC5(ban = BAN_CAY) {
  const t = boCa();
  const { d, sha } = dungKho({ ci: KHAI_AB });
  const jobs = JOB_XANH.map(j => (j.name === 'tests · b' ? job('tests · b', 'failure') : j));
  const mt = moiTruong(d, { runs: [luot(102, sha)], jobs: { 102: jobs }, pr: { headRefOid: sha } });
  const truoc = verdictCua(d);
  const r = docCi(ban, d, mt, '--write');
  const goiTen = r.out.includes('«tests · b»') && r.out.includes('executors.test.b') && tep(d, 'evidence-report.md').includes('executors.test.b');
  const dB = dongSuite(d, 'executors.test.b');
  const sau = verdictCua(d);
  t.ok(r.ma === 1, 'DC5 doc-ci phải thoát 1', `${r.ma} ${r.out} ${r.err}`);
  t.ok(goiTen, 'DC5 dòng in / báo cáo không gọi tên ô và khoá b', r.out);
  t.ok(dB.length === 1 && dB[0].exit_code === 1, 'DC5 SUITE-b phải mang mã 1', JSON.stringify(dB));
  t.ok(truoc === 'PASS' && sau === 'REJECT', 'DC5 verdict phải PASS→REJECT', `${truoc}→${sau}`);
  const c = theCard(ban, d, mt);
  const dong = khoiCi(c.out);
  const theDo = dong.includes('Bộ test đọc từ CI: đỏ') && dong.includes('executors.test.b');
  t.ok(c.ma === 0 && theDo, 'DC5 thẻ không in dòng bộ test đỏ gọi tên b', `${c.ma} ${c.err.slice(0, 200)} ${dong}`);
  t.ok(dong && !dong.includes('xanh'), 'DC5 thẻ in «xanh» khi CI đỏ', dong);
  return { tom: `DC5 thoat ${r.ma} · goi-ten «tests · b» ${goiTen ? 'b' : '-'} · SUITE-b ma ${dB.length ? dB[0].exit_code : '-'} · verdict ${truoc}→${sau} · the ${theDo ? 'do b' : 'sai'} · the ${dong && !dong.includes('xanh') ? 'khong-xanh' : 'co-xanh'}`, hong: t.hong };
}

// ── DC6 — AC-6: lượt trên đúng sha chưa xong, sha khác đã xanh → chờ cả ba ──
function caDC6(ban = BAN_CAY) {
  const t = boCa();
  const { d, sha } = dungKho({ ci: KHAI_AB });
  const khac = 'c'.repeat(40);
  const kb = { runs: [luot(201, sha, { status: 'in_progress', at: '2026-12-05T02:00:00Z' }), luot(202, khac, { conclusion: 'success', at: '2026-12-05T01:00:00Z' })], jobs: { 201: [], 202: JOB_XANH }, pr: { headRefOid: sha } };
  const mt = moiTruong(d, kb);
  const truoc = chup(d);
  const r = docCi(ban, d, mt, '--write');
  const khongGhi = chup(d) === truoc;
  t.ok(r.ma === 3 && `${r.out}${r.err}`.includes(`đang chờ lượt CI trên ${sha.slice(0, 7)}`), 'DC6 doc-ci phải thoát 3 nói chờ trên sha', `${r.ma} ${r.out} ${r.err}`);
  t.ok(khongGhi, 'DC6 doc-ci ghi byte khi chờ');
  const c = theCard(ban, d, mt);
  t.ok(c.ma === 2 && c.err.includes('gate-card: chờ lượt CI') && c.err.includes(sha.slice(0, 7)), 'DC6 thẻ phải thoát 2 «gate-card: chờ lượt CI» gọi tên sha', `${c.ma} ${c.err.slice(0, 300)}`);
  const m = mayThong(ban, d);
  t.ok(m.ma === 2 && m.err.includes('còn cần đọc CI'), 'DC6 bước máy đã thông phải thoát 2', `${m.ma} ${m.err}`);
  // Đối chứng dương: thêm lượt đã xong xanh trên đúng sha → cả ba đi tiếp.
  mt.datKb({ ...kb, runs: [...kb.runs, luot(203, sha, { conclusion: 'success', at: '2026-12-05T01:30:00Z' })], jobs: { ...kb.jobs, 203: JOB_XANH } });
  const r2 = docCi(ban, d, mt, '--write');
  const c2 = theCard(ban, d, mt);
  const m2 = mayThong(ban, d);
  t.ok(r2.ma === 0 && c2.ma === 0 && m2.ma === 0, 'DC6 doi-chung: lượt xanh trên đúng sha mà ba bước không đi tiếp', `${r2.ma} ${r2.out} / ${c2.ma} ${c2.err.slice(0, 200)} / ${m2.ma} ${m2.err}`);
  return { tom: `DC6 cho ${r.ma} · ${khongGhi ? 'khong-ghi' : 'co-ghi'} · the ${c.ma} · may-thong ${m.ma} · doi-chung ${r2.ma}/${c2.ma}/${m2.ma}`, hong: t.hong };
}

// ── DC7 — AC-7: hai lượt cùng sha → lượt đã xong mới nhất ──────────────────
function caDC7(ban = BAN_CAY) {
  const t = boCa();
  const doB = JOB_XANH.map(j => (j.name === 'tests · b' ? job('tests · b', 'failure') : j));
  const doc = runs => {
    const { d, sha } = dungKho({ ci: KHAI_AB });
    const kb = runs(sha);
    const mt = moiTruong(d, kb);
    const r = docCi(ban, d, mt);
    return { ma: r.ma, id: (r.out.match(/lượt (\d+)/) || [])[1], raw: `${r.out}${r.err}` };
  };
  const a = doc(sha => ({ runs: [luot(302, sha, { at: '2026-12-05T02:00:00Z' }), luot(301, sha, { at: '2026-12-05T01:00:00Z' })], jobs: { 301: doB, 302: JOB_XANH } }));
  const b = doc(sha => ({ runs: [luot(302, sha, { at: '2026-12-05T02:00:00Z' }), luot(301, sha, { at: '2026-12-05T01:00:00Z' })], jobs: { 301: JOB_XANH, 302: doB } }));
  const c = doc(sha => ({ runs: [luot(302, sha, { status: 'in_progress', at: '2026-12-05T02:00:00Z' }), luot(301, sha, { at: '2026-12-05T01:00:00Z' })], jobs: { 301: JOB_XANH, 302: doB } }));
  t.ok(a.ma === 0 && a.id === '302', 'DC7 cũ đỏ mới xanh phải xanh lượt mới', a.raw);
  t.ok(b.ma === 1 && b.id === '302', 'DC7 cũ xanh mới đỏ phải đỏ lượt mới', b.raw);
  t.ok(c.ma === 0 && c.id === '301', 'DC7 lượt mới đang chạy phải đọc lượt đã xong trước nó', c.raw);
  const nhan = x => (x.id === '302' ? 'moi' : x.id === '301' ? 'cu' : '-');
  return { tom: `DC7 do-roi-xanh ${a.ma} ${nhan(a)} · xanh-roi-do ${b.ma} ${nhan(b)} · dang-chay-moi ${c.ma} ${nhan(c)}`, hong: t.hong };
}

// ── DC8 — AC-8: ô bỏ qua / huỷ / không khớp → 4, BLOCKED, thẻ chưa đọc được ──
function caDC8(ban = BAN_CAY) {
  const t = boCa();
  const ket = {}; let ma0 = 0; let blocked = 0; let theChua = 0;
  const bien = { skipped: j => (j.name === 'tests · b' ? job('tests · b', 'skipped') : j), cancelled: j => (j.name === 'tests · b' ? job('tests · b', 'cancelled') : j), 'khong-khop': j => (j.name === 'tests · b' ? job('tests · bb') : j) };
  for (const [ten, f] of Object.entries(bien)) {
    const { d, sha } = dungKho({ ci: KHAI_AB });
    const mt = moiTruong(d, { runs: [luot(401, sha)], jobs: { 401: JOB_XANH.map(f) }, pr: { headRefOid: sha } });
    const r = docCi(ban, d, mt, '--write');
    ket[ten] = r.ma;
    t.ok(r.ma === 4 && r.out.includes('executors.test.b') && r.out.includes('tests · b'), `DC8 ${ten}: phải thoát 4 gọi tên khoá và mẫu`, `${r.ma} ${r.out} ${r.err}`);
    ma0 += dongSuite(d, 'executors.test.b').filter(o => o.exit_code === 0).length;
    if (verdictCua(d) === 'BLOCKED') blocked += 1;
    const dong = khoiCi(theCard(ban, d, mt).out);
    if (dong.includes('Bộ test đọc từ CI: chưa đọc được') && dong.includes('executors.test.b') && !dong.includes('xanh')) theChua += 1;
  }
  t.ok(ma0 === 0, 'DC8 có dòng SUITE-b mã 0 khi ô không đọc được');
  t.ok(blocked === 3, 'DC8 verdict phải BLOCKED cả ba ca', String(blocked));
  t.ok(theChua === 3, 'DC8 thẻ phải in «chưa đọc được» gọi tên b, không «xanh»', String(theChua));
  // Không bao giờ nâng: báo cáo REJECT sẵn → doc-ci không đổi thành BLOCKED.
  const { d, sha } = dungKho({ ci: KHAI_AB, status: 'implemented', verdict: 'REJECT' });
  const mt = moiTruong(d, { runs: [luot(402, sha)], jobs: { 402: JOB_XANH.map(bien.skipped) }, pr: { headRefOid: sha } });
  docCi(ban, d, mt, '--write');
  const khongNang = verdictCua(d) === 'REJECT' ? 1 : 0;
  t.ok(khongNang === 1, 'DC8 doc-ci nâng phán quyết REJECT', verdictCua(d));
  return { tom: `DC8 skipped ${ket.skipped} · cancelled ${ket.cancelled} · khong-khop ${ket['khong-khop']} · ma0 ${ma0} · BLOCKED ${blocked}/3 · the chua-doc ${theChua}/3 · khong-nang ${khongNang}`, hong: t.hong };
}

// ── DC11 — AC-11: không lượt nào, sha chưa lên PR → 4 không ghi; đầu PR → 3 ──
function caDC11(ban = BAN_CAY) {
  const t = boCa();
  const ca = pr => {
    const { d, sha } = dungKho({ ci: KHAI_AB });
    const mt = moiTruong(d, { runs: [], jobs: {}, pr: pr === 'dung' ? { headRefOid: sha } : pr });
    const truoc = chup(d);
    const r = docCi(ban, d, mt, '--write');
    return { ma: r.ma, ghi: chup(d) !== truoc, ok: `${r.out}${r.err}`.includes(`sha ${sha.slice(0, 7)} chưa lên PR`), raw: `${r.out}${r.err}` };
  };
  const khongPr = ca(null); const dauKhac = ca({ headRefOid: 'd'.repeat(40) }); const dung = ca('dung');
  t.ok(khongPr.ma === 4 && khongPr.ok, 'DC11 nhánh chưa có PR phải thoát 4 «chưa lên PR»', khongPr.raw);
  t.ok(dauKhac.ma === 4 && dauKhac.ok, 'DC11 sha không phải đầu PR phải thoát 4 «chưa lên PR»', dauKhac.raw);
  const khongGhi = [khongPr, dauKhac].filter(x => !x.ghi).length;
  t.ok(khongGhi === 2, 'DC11 ghi byte khi sha chưa lên PR');
  t.ok(dung.ma === 3, 'DC11 doi-chung: sha là đầu PR chưa có lượt phải chờ (3)', dung.raw);
  return { tom: `DC11 khong-pr ${khongPr.ma} · pr-dau-khac ${dauKhac.ma} · khong-ghi ${khongGhi}/2 · doi-chung pr-dau-dung ${dung.ma}`, hong: t.hong };
}

// ── DC12 — AC-12: thợ còn giữ khoá s4 → 2, không gọi gh, không ghi ─────────
function dungDot(d, { phien }) {
  const dot = path.join(d, '.acceptance-runs', 'dieu-phoi-x');
  mkdirSync(path.join(dot, 'loi'), { recursive: true });
  writeFileSync(path.join(dot, 'loi', 'dieu-phoi.mjs'), `process.stdout.write(JSON.stringify({ trong_dot: true, thu_muc: ${JSON.stringify(dot)}, day: 'd1' }));\n`);
  if (phien) { mkdirSync(path.join(dot, 'khoa', 's4'), { recursive: true }); writeFileSync(path.join(dot, 'khoa', 's4', 'chu.json'), JSON.stringify({ phien })); }
  const lk = path.join(d, '.acceptance-runs', 'dieu-phoi-hien-tai');
  try { unlinkSync(lk); } catch { /* chưa có */ }
  symlinkSync(dot, lk);
}
function caDC12(ban = BAN_CAY) {
  const t = boCa();
  const ca = phien => {
    const { d, sha } = dungKho({ ci: KHAI_AB });
    if (phien !== 'ngoai') dungDot(d, { phien });
    const mt = moiTruong(d, { runs: [luot(501, sha)], jobs: { 501: JOB_XANH }, pr: { headRefOid: sha } });
    const truoc = chup(d);
    const r = docCi(ban, d, mt, '--write');
    return { ma: r.ma, gh: mt.nhatKy().length, ghi: chup(d) !== truoc, raw: `${r.out}${r.err}` };
  };
  const giu = ca('d1'); const trong = ca(null); const khac = ca('d2'); const ngoai = ca('ngoai');
  t.ok(giu.ma === 2 && giu.raw.includes('đang giữ khoá s4 — nhả trước khi đọc CI'), 'DC12 giữ khoá s4 phải thoát 2 với thông điệp', giu.raw);
  t.ok(giu.gh === 0 && !giu.ghi, 'DC12 giữ khoá s4 mà vẫn gọi gh / ghi byte', JSON.stringify(giu));
  for (const [ten, x] of [['trong', trong], ['khac', khac], ['ngoai-dot', ngoai]]) t.ok(x.ma === 0 && x.gh > 0, `DC12 doi-chung ${ten}: phải đi tiếp tới gh và xanh`, x.raw);
  return { tom: `DC12 giu-khoa ${giu.ma} · gh ${giu.gh} · ${giu.ghi ? 'co-ghi' : 'khong-ghi'} · doi-chung trong ${trong.ma}/khac ${khac.ma}/ngoai-dot ${ngoai.ma}`, hong: t.hong };
}

// ── DC9 — AC-9: bảy nhát phá trên bản sao; ca đích đỏ đúng thông điệp ghim ──
const NHAT = [
  ['bo-loc-sha', ['feature-loop/scripts/doc-ci.mjs', 'r.headSha === sha && ', ''], caDC6, 'DC6 doc-ci phải thoát 3 nói chờ trên sha'],
  ['luot-dau', ['feature-loop/scripts/doc-ci.mjs', 'luot: xong[0] || null', 'luot: xong[xong.length - 1] || null'], caDC7, 'DC7 cũ đỏ mới xanh phải xanh lượt mới'],
  ['ket-luan-ca-luot', ['feature-loop/scripts/doc-ci.mjs', "const ma = kl.some(k => k.kq === 'do') ? 1 :", "const ma = luot.conclusion === 'failure' ? 1 :"], caDC4, 'DC4 doc-ci phải thoát 0'],
  ['go-chot-the', ['acceptance-gate/scripts/gate-card.js', 'if (ttCi.bat && ttCi.cho) {', 'if (false) {'], caDC6, 'DC6 thẻ phải thoát 2 «gate-card: chờ lượt CI» gọi tên sha'],
  ['go-chot-may-thong', ['acceptance-gate/scripts/khong-can-nguoi.mjs', 'if (ttCi.bat && ttCi.cho) {', 'if (false) {'], caDC6, 'DC6 bước máy đã thông phải thoát 2'],
  ['the-xanh-tu-ci-run', ['acceptance-gate/scripts/doc-ci-trang-thai.cjs', "const mau = khoaDo.length ? 'do' : khoaChua.length ? 'chua-doc' : 'xanh';", "const mau = 'xanh';"], caDC5, 'DC5 thẻ in «xanh» khi CI đỏ'],
  ['go-rut-lenh', ['feature-loop/scripts/s4-args.mjs', 'const suiteKeys = suiteKeysKhai.filter(k => !tuCi.has(k));', 'const suiteKeys = suiteKeysKhai;'], caDC2, 'DC2 suiteCommands phải chỉ còn bo-c'],
];
async function caDC9() {
  const t = boCa();
  let doDung = 0; let doiChung = 0;
  const nguyen = banTiem('nguyen', null);
  for (const [ten, tiem, ca, ghim] of NHAT) {
    const dc = await boc(ten, () => ca(nguyen));
    if (t.ok(!dc.hong.length, `DC9 ${ten}: bản nguyên vẹn không xanh`, dc.hong.join(' | '))) doiChung += 1;
    let ban;
    try { ban = banTiem(ten, tiem); } catch (e) { t.ok(false, `DC9 ${ten}: ${e.message}`); continue; }
    const kq = await boc(ten, () => ca(ban));
    if (t.ok(kq.hong.some(h => h.startsWith(ghim)), `DC9 ${ten}: ca đích không đỏ đúng thông điệp «${ghim}»`, kq.hong.join(' | '))) doDung += 1;
  }
  return { tom: `DC9 nhat ${doDung}/${NHAT.length} do · doi-chung ${doiChung}/${NHAT.length} xanh`, hong: t.hong };
}

// ── DC13 — đường đọc cũ: hồ sơ chấm trước khi kho bật khoá không bị chốt; dấu khứ hồi từ bên viết ──
async function caDC13(ban = BAN_CAY) {
  const t = boCa();
  const tt = require_(tepCua(ban).tt);
  const core = require_(path.join(tepCua(ban).ag, 'lib', 'evidence-core.cjs'));
  // Khứ hồi: dòng dấu do CHÍNH Workflow sinh (lượt chấm giả, khoá bật / tắt), bộ đọc của thẻ rút nó ra.
  const sinhLog = async ci => {
    const { d, sha } = dungKho({ ci, hoSo: false });
    const a = sinhArgs(ban, d);
    if (!a.text) return { sha, log: null, err: a.err };
    const args = JSON.parse(a.text);
    const { result } = await runWorkflow(tepCua(ban).wf, args, traLoi(args));
    return { sha: args.invokedSha, log: ((result && result.runLog) || []).join('\n') };
  };
  const cfg = cauHinh({ ci: KHAI_AB });
  const fm = sha => `---\nverdict: PASS\nverified_commit: ${sha}\n---\n`;
  const bat = await sinhLog(KHAI_AB);
  const tat = await sinhLog(null);
  const ttBat = bat.log === null ? null : tt.trangThaiCi({ configText: cfg, reportText: fm(bat.sha), runLogText: bat.log, core });
  const ttTat = tat.log === null ? null : tt.trangThaiCi({ configText: cfg, reportText: fm(tat.sha), runLogText: tat.log, core });
  t.ok(ttBat && ttBat.cho && !ttBat.cu, 'DC13 lượt chấm khoá bật mà bộ đọc không chốt «chờ lượt CI»', JSON.stringify(ttBat) || bat.err);
  t.ok(ttTat && ttTat.cu && !ttTat.cho, 'DC13 lượt chấm khoá tắt mà bộ đọc không đi đường đọc cũ', JSON.stringify(ttTat) || tat.err);
  // Hồ sơ thật kiểu cũ: kho đã bật khoá, lượt chấm không dấu, chưa ci_run → thẻ và làn V đi tiếp, thẻ in «không áp».
  const { d, sha } = dungKho({ ci: KHAI_AB, dau: false });
  const c = theCard(ban, d, null);
  const m = mayThong(ban, d);
  const dong = khoiCi(c.out);
  t.ok(c.ma === 0 && dong.includes(`Bộ test đọc từ CI: không áp · lượt chấm trên ${sha.slice(0, 7)}`) && !dong.includes('Bộ test đọc từ CI: xanh'), 'DC13 thẻ hồ sơ cũ phải dựng được và in «không áp»', `${c.ma} ${c.err.slice(0, 200)} ${dong}`);
  t.ok(m.ma !== 2 || !m.err.includes('còn cần đọc CI'), 'DC13 bước máy đã thông chốt oan hồ sơ cũ', `${m.ma} ${m.err}`);
  // Đối chứng: cùng kho, lượt CÓ dấu → thẻ thoát 2 chờ lượt CI.
  const k2 = dungKho({ ci: KHAI_AB });
  const c2 = theCard(ban, k2.d, null);
  t.ok(c2.ma === 2 && c2.err.includes('gate-card: chờ lượt CI'), 'DC13 doi-chung: lượt có dấu mà thẻ không chốt', `${c2.ma} ${c2.err.slice(0, 200)}`);
  return { tom: `DC13 khu-hoi bat ${ttBat && ttBat.cho ? 'cho' : 'khong'} · tat ${ttTat && ttTat.cu ? 'cu' : 'khong'} · the-cu ${c.ma} khong-ap · may-thong-cu ${m.ma} · doi-chung ${c2.ma}`, hong: t.hong };
}

// ── chạy ────────────────────────────────────────────────────────────────────
const CA = [['DC0', caDC0], ['DC1', caDC1], ['DC2', caDC2], ['DC3', caDC3], ['DC4', caDC4], ['DC5', caDC5], ['DC6', caDC6],
  ['DC7', caDC7], ['DC8', caDC8], ['DC11', caDC11], ['DC12', caDC12], ['DC13', caDC13], ['DC9', caDC9]];
try {
  for (const [ma, fn] of CA) if (chon(ma)) inCa(ma, await boc(ma, () => fn()));
} finally {
  if (!process.env.DC_GIU_TMP) rmSync(TMP, { recursive: true, force: true });
}
process.exit(CA_DO ? 1 : 0);
