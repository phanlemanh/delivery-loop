// Hồ sơ eval-chay-dung-moi-truong — lượt chấm chạy mỗi eval trong đúng môi trường kho đã khai. Ca «EM-<n> …» ↔ E<n> của
// evals.yaml (AC-n của hợp đồng). Chạy: `bash _acceptance/eval-chay-dung-moi-truong/rang/chay.sh EM-<n>` (bọc
// `node --test --test-name-pattern`).
//
// Fixture do MÃ sinh trong lượt: kho git tạm, args sinh bằng s4-args.mjs THẬT (bên viết → bên đọc), lượt chấm là
// acceptance-verify.js THẬT qua harness.mjs với tác tử đóng hộp; khung lệnh RÚT từ lời gọi tác tử đã ghi rồi chạy bằng
// bash thật, bộ nạp `.env` là `node --env-file-if-exists` thật. «Trước vòng» = gốc vòng d3b22c467 (commit Gate 1): tệp
// workflow lấy bằng `git show`, s4-args/repin-lane lấy TRỌN thư mục bằng `git archive` (không danh sách tay). Mỗi ma trận
// viết trước (số ô = số assert), mỗi ca có đối chứng trên CÙNG fixture và ghim thông điệp. Mọi đường suy từ vị trí tệp.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { runWorkflow, lenhGhiBaseline, kichBanTuLenhGhi, boPhuThuocDoiChung, boTepChayUi } from './harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CAY = path.resolve(HERE, '..', '..');
const GOC_VONG = 'd3b22c467846262120a5e067c02fec7e7e5cddbb';
const WF_REL = 'plugins/feature-loop/workflows/acceptance-verify.js';
const WF = path.join(CAY, WF_REL);
const SRC = fs.readFileSync(WF, 'utf8');
const SRC_TRUOC = execFileSync('git', ['-C', CAY, 'show', `${GOC_VONG}:${WF_REL}`], { encoding: 'utf8', maxBuffer: 1 << 28 });
const VC = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
const KHOA = 'feature_loop.eval_blank_env';
const DONG_VANG = 'kho chưa khai feature_loop.eval_blank_env';
const LOI_DANG_NHAP = 'lối đăng nhập thử do kho gieo trên máy cục bộ';
const GIA_TEP = 'tu-tep';

const RAC = [];
after(() => { for (const d of RAC) fs.rmSync(d, { recursive: true, force: true }); });
const tam = (p) => { const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), p))); RAC.push(d); return d; };
const soLan = (hay, kim) => hay.split(kim).length - 1;

// Hai bộ máy: MOI = cây đang kiểm; TRUOC = gốc vòng, dựng một lần bằng git archive trọn hai gói.
const boMay = (goi) => ({
  ag: path.join(goi, 'acceptance-gate'),
  s4: path.join(goi, 'feature-loop', 'scripts', 's4-args.mjs'),
  lane: path.join(goi, 'feature-loop', 'scripts', 'repin-lane.mjs'),
});
const MOI = boMay(path.join(CAY, 'plugins'));
let truocNho = null;
function TRUOC() {
  if (truocNho) return truocNho;
  const d = tam('em-truoc-');
  execFileSync('bash', ['-c', 'git -C "$1" archive "$2" plugins/feature-loop plugins/acceptance-gate | tar -x -C "$3"', '_', CAY, GOC_VONG, d]);
  truocNho = boMay(path.join(d, 'plugins'));
  assert.ok(fs.existsSync(truocNho.s4) && fs.existsSync(truocNho.lane), 'bản trước vòng dựng hỏng');
  return truocNho;
}

// ── kho tạm cho s4-args ─────────────────────────────────────────────────────────────────────────────────────────────
const W = (d, f, s) => { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.writeFileSync(path.join(d, f), s); };
const gitIn = (d, ...a) => execFileSync('git', ['-C', d, '-c', 'user.email=t@t', '-c', 'user.name=t', '-c', 'core.hooksPath=/dev/null', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
// Lệnh in «[$DATABASE_URL|$X_Y]» sau khi bộ nạp thật nạp `.env.local` (bộ nạp không ghi đè biến ĐÃ CÓ, kể cả rỗng).
const IN = "node --env-file-if-exists=.env.local -e 'console.log(`[${process.env.DATABASE_URL??``}|${process.env.X_Y??``}]`)'";
const evalYaml = ({ id, executor = 'test', cmd, them = '' }) => `  - id: ${id}\n    criterion: AC-1\n    executor: ${executor}\n${cmd ? `    cmd: ${cmd}\n` : ''}    expected: ra dung\n${them}`;
// opts: fl = dòng thêm dưới feature_loop (thụt 2) · top = khối cấp 0 thêm · execs = {khoá: lệnh} dưới executors.test ·
// evals = [evalYaml] · tracked = {tệp: nội dung} commit vào nhánh việc · files = {tệp: nội dung} để ngoài git (gitignore).
function kho({ fl = '', top = '', execs = {}, evals, tracked = {}, files = {} }) {
  const d = tam('em-kho-');
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi: suites_after_evals vắng nay = bật — kho mẫu khai tắt tường minh để args so
  // được từng byte với gốc vòng.
  W(d, '_acceptance/config.yaml', `schema_version: 1\n${top}executors:\n  test:\n    suite: "node -e 0"\n${Object.entries(execs).map(([k, v]) => `    ${k}: ${v}\n`).join('')}feature_loop:\n  suite_keys:\n    - executors.test.suite\n  suites_after_evals: false\n${fl}`);
  W(d, '_acceptance/demo/contract.md', '---\nschema_version: 1\nslug: demo\nrisk_tier: T2\nstatus: implemented\n---\n');
  W(d, '_acceptance/demo/evals.yaml', `schema_version: 1\nfeature_slug: demo\nevals:\n${evals.join('')}`);
  W(d, '.gitignore', '.env\n.env.local\n.acceptance-runs/\n.tmp-khoa/\n');
  W(d, 'README.md', 'demo\n');
  gitIn(d, 'init', '-q', '-b', 'main'); gitIn(d, 'add', '-A'); gitIn(d, 'commit', '-qm', 'r1');
  gitIn(d, 'checkout', '-qb', 'vong');
  W(d, 'src.js', 'x\n');
  for (const [f, s] of Object.entries(tracked)) W(d, f, s);
  gitIn(d, 'add', '-A'); gitIn(d, 'commit', '-qm', 'vat');
  for (const [f, s] of Object.entries(files)) W(d, f, s);
  return d;
}
function s4(d, ban = MOI) {
  const out = path.join(tam('em-out-'), 'args.json');
  const r = spawnSync(process.execPath, [ban.s4, '--slug', 'demo', '--root', d, '--ag-root', ban.ag, '--out', out, '--diff-base', 'main'], { encoding: 'utf8' });
  return { status: r.status, stderr: r.stderr || '', out, args: fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : null };
}
// Hồ sơ của AC-1: eval thường (E1) + eval lệnh dài (E2); lượt có đường nền.
const HO_SO_1 = { execs: { e1: `${IN} thuong`, e2: `${IN} dai` }, evals: [evalYaml({ id: 'E1', cmd: 'config:executors.test.e1' }), evalYaml({ id: 'E2', cmd: 'config:executors.test.e2', them: '    long_running: 15\n' })] };
const FL_KHAI = `  eval_blank_env: [DATABASE_URL, X_Y]\n`;

// ── tác tử đóng hộp ─────────────────────────────────────────────────────────────────────────────────────────────────
const tacTu = ({ onMachine, report = '# Evidence demo\n\nthan bao cao\n' } = {}) => (call) => {
  const l = call.label;
  if (l.startsWith('machine:')) return onMachine ? onMachine(call) : { exitCode: 0, outputTail: 'ok\n__EXIT=0', runId: '', cannotRun: false };
  if (l.startsWith('ui:')) return { exitCode: 0, outputTail: 'assert ok', runId: '', screenshotPath: '', observed: '', networkObserved: 'n-a (driver)', cannotRun: false };
  if (l.startsWith('judge:')) return { verdict: 'PASS', rationale: 'fits intent' };
  if (l.startsWith('review:')) return { findings: [] };
  if (l.startsWith('refute:')) return { refuted: true, reason: 'not real' };
  if (l.startsWith('triage')) return { items: [] };
  if (l.startsWith('baseline:')) return { dauRa: '', results: [] };
  if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: VC };
  if (l === 'synthesize:report') return { report, findings: '# Findings demo' };
  throw new Error('unexpected agent label: ' + l);
};
const luot = (args, { src, onMachine } = {}) => runWorkflow(WF, args, tacTu({ onMachine }), src);

// ── khung lệnh rút từ lời gọi đã ghi ────────────────────────────────────────────────────────────────────────────────
const giua = (p, a, b) => { const i = p.indexOf(a); const j = i >= 0 ? p.indexOf(b, i + a.length) : -1; return i >= 0 && j > i ? p.slice(i + a.length, j) : ''; };
const khungThuong = (p) => giua(p, 'cua ban):\n\n', '\n\nCapture TRUNG THUC');
const khungKhoi = (p) => giua(p, 'va ket bang dong `__EXIT=<n>`:\n\n', '\n\nKHONG doc tep');
const khungCho = (p) => giua(p, '__CHUA_XONG:\n\n', '\n\nDoc ket qua');
const machineCalls = (calls) => calls.filter(c => c.label.startsWith('machine:'));
const goiCo = (calls, kim) => machineCalls(calls).find(c => c.prompt.includes(kim));
const ENV_LOT = () => ({ ...process.env, DATABASE_URL: 'lot', X_Y: 'lot' });
const bash = (lenh, env) => spawnSync('bash', ['-c', lenh], { encoding: 'utf8', env, timeout: 120000 });
const dongIn = (s) => (String(s).match(/^\[[^\]\n]*\|[^\]\n]*\]$/m) || [''])[0];
// Ba đường của MỘT lượt: thường (E1) · lệnh dài (E2) · đường nền — mỗi đường trả chuỗi «[…|…]» lệnh in ra.
function chayBaDuong(calls, env) {
  const ra = {};
  const g1 = goiCo(calls, `${IN} thuong`);
  const k1 = g1 ? khungThuong(g1.prompt) : '';
  ra.thuong = k1 ? dongIn(bash(k1, env).stdout) : '';
  const g2 = goiCo(calls, `${IN} dai`);
  const khoi = g2 ? khungKhoi(g2.prompt) : '', cho = g2 ? khungCho(g2.prompt) : '';
  if (khoi && cho) { bash(khoi, env); ra.dai = dongIn(bash(cho, env).stdout); } else ra.dai = '';
  const bl = calls.find(c => c.label.startsWith('baseline:'));
  const kb = bl ? kichBanTuLenhGhi(lenhGhiBaseline(bl.prompt)) : '';
  if (kb) {
    const f = path.join(tam('em-kb-'), 'chay.sh');
    fs.writeFileSync(f, kb + '\n');
    const r = spawnSync('bash', [f], { encoding: 'utf8', env, timeout: 120000 });
    const D = (kb.match(/^R=.*?; B=.*?; D='([^']+)'/m) || [])[1];
    const logs = D ? [1, 2].map(i => path.join(D, `${i}.log`)).filter(p => fs.existsSync(p)).map(p => dongIn(fs.readFileSync(p, 'utf8'))) : [];
    ra.nen = logs.length === 2 && logs[0] === logs[1] ? logs[0] : `(nền: ${logs.length} nhật ký ${JSON.stringify(logs)} · ${String(r.stdout).split('\n').filter(x => x.startsWith('__BL')).join(' ')})`;
  } else ra.nen = '';
  return ra;
}
const TEN_DUONG = { thuong: 'đường thường', dai: 'đường lệnh dài', nen: 'đường nền' };
// Phán một đường: «[|]» = đạt; giá trị của tệp = bộ nạp điền lại (biến bị xoá thay vì gán rỗng); khác = lọt từ phiên.
const kiemDuong = (k, ra) => ra === '[|]' ? null
  : ra.startsWith(`[${GIA_TEP}|`) ? `${TEN_DUONG[k]}: biến bị bộ nạp điền lại`
    : `${TEN_DUONG[k]}: biến lọt từ phiên chấm (ra ${ra || '(rỗng — khung không rút được)'})`;

// ═════ EM-1 (AC-1) ═══════════════════════════════════════════════════════════════════════════════════════════════════
test('EM-1 khung lệnh mọi đường chạy eval gán rỗng biến kho khai — thường · lệnh dài · đường nền; bộ test không đổi', async () => {
  const d = kho({ ...HO_SO_1, fl: FL_KHAI, files: { '.env.local': `DATABASE_URL=${GIA_TEP}\n` } });
  const s = s4(d);
  assert.equal(s.status, 0, `s4-args phải sinh tệp: ${s.stderr}`);
  assert.deepEqual(s.args.evalBlankEnv, ['DATABASE_URL', 'X_Y'], `args.evalBlankEnv phải đúng hai tên theo thứ tự khai, nhận ${JSON.stringify(s.args.evalBlankEnv)}`);
  const args = { ...s.args, runBaseline: true };

  const { calls } = await luot(args);
  const ra = chayBaDuong(calls, ENV_LOT());
  const loi = Object.keys(TEN_DUONG).map(k => kiemDuong(k, ra[k])).filter(Boolean);
  console.log(`${3 - loi.length}/3 đường · ${JSON.stringify(ra)}`);
  assert.deepEqual(loi, [], `khung lệnh không gán rỗng: ${loi.join(' ; ')}`);
  // Bộ test: khung không mang gán rỗng; đối chứng dương — khung eval CÓ mang (phép đo không rỗng).
  const suite = goiCo(calls, '&& node -e 0\n)');
  assert.ok(suite, 'không thấy lời gọi của bộ test');
  assert.ok(!suite.prompt.includes('DATABASE_URL='), 'khung lệnh bộ test mang «DATABASE_URL=» — bộ test phải giữ nguyên');
  assert.ok(khungThuong(goiCo(calls, `${IN} thuong`).prompt).includes('DATABASE_URL='), 'đối chứng: khung eval thường phải mang «DATABASE_URL=»');

  // Mutant trên bản sao: đường nền đổi gán rỗng thành unset → bộ nạp điền lại từ .env.local; đường thường vẫn đạt.
  const KIM = "${CD_GUARD('\"$WT\"')} && ${ENV_TRONG}";
  assert.equal(soLan(SRC, KIM), 1, `kim đường nền phải khớp đúng một lần trong ${WF_REL}`);
  const mutant = SRC.replace(KIM, "${CD_GUARD('\"$WT\"')} && ${ENV_TRONG.replace(/^export /, 'unset ').replace(/=/g, '')}");
  const rm = chayBaDuong((await luot(args, { src: mutant })).calls, ENV_LOT());
  assert.equal(kiemDuong('nen', rm.nen), 'đường nền: biến bị bộ nạp điền lại', `mutant unset phải làm đường nền đỏ, nhận ${rm.nen}`);
  assert.equal(rm.nen, `[${GIA_TEP}|]`);
  assert.equal(kiemDuong('thuong', rm.thuong), null, 'mutant chỉ chạm đường nền — đường thường phải vẫn đạt (chiều im)');

  // Chiều đỏ: gốc vòng, cùng args → ba đường in giá trị lọt từ phiên.
  const rt = chayBaDuong((await luot(args, { src: SRC_TRUOC })).calls, ENV_LOT());
  assert.deepEqual(rt, { thuong: '[lot|lot]', dai: '[lot|lot]', nen: '[lot|lot]' }, `gốc vòng phải in [lot|lot] ở cả ba đường, nhận ${JSON.stringify(rt)}`);
});

// ═════ EM-2 (AC-2) ═══════════════════════════════════════════════════════════════════════════════════════════════════
test('EM-2 kho không khai khoá — lời gọi và run-log trùng từng byte gốc vòng; cờ vàng đúng một dòng khi có .env/.env.local', async () => {
  const MA_TRAN = [
    { ten: 'không tệp', files: {}, vang: 0 },
    { ten: 'chỉ .env', files: { '.env': `DATABASE_URL=${GIA_TEP}\n` }, vang: 1 },
    { ten: 'chỉ .env.local', files: { '.env.local': `DATABASE_URL=${GIA_TEP}\n` }, vang: 1 },
    { ten: 'cả hai', files: { '.env': `DATABASE_URL=${GIA_TEP}\n`, '.env.local': `DATABASE_URL=${GIA_TEP}\n` }, vang: 1 },
  ];
  const loi = [];
  for (const h of MA_TRAN) {
    const d = kho({ ...HO_SO_1, files: h.files });
    const s = s4(d);
    if (s.status !== 0) { loi.push(`${h.ten}: s4-args thoát ${s.status} — ${s.stderr}`); continue; }
    const args = { ...s.args, runBaseline: true };
    const moi = await luot(args), cu = await luot(args, { src: SRC_TRUOC });
    // Đoạn phụ thuộc của kịch bản đối chứng đổi cho mọi kho ở vòng va-loi-luot-cham-issue-156 — so qua bộ chuẩn hoá.
    const goi = (r) => r.calls.map(c => `${c.label}\n${boPhuThuocDoiChung(c.prompt)}`);
    const dongS4 = s.stderr.split('\n').filter(l => l.includes(KHOA)).length;
    const dongBc = String(moi.result.report || '').split('\n').filter(l => l.includes(DONG_VANG)).length;
    const sai = [];
    if (JSON.stringify(goi(moi)) !== JSON.stringify(goi(cu))) sai.push('lời gọi tác tử lệch gốc vòng');
    if (JSON.stringify(moi.result.runLog) !== JSON.stringify(cu.result.runLog)) sai.push('run-log lệch gốc vòng');
    if (dongS4 !== h.vang) sai.push(`stderr s4-args có ${dongS4} dòng nêu ${KHOA}, mong ${h.vang}`);
    if (dongBc !== h.vang) sai.push(`báo cáo có ${dongBc} dòng «${DONG_VANG}», mong ${h.vang}`);
    if (sai.length) loi.push(`${h.ten}: ${sai.join(', ')}`);
  }
  console.log(`${MA_TRAN.length - loi.length}/${MA_TRAN.length} hàng`);
  assert.deepEqual(loi, []);
});

// ═════ EM-3 (AC-3) ═══════════════════════════════════════════════════════════════════════════════════════════════════
test('EM-3 khoá khai sai khuôn — s4-args dừng nêu khoá và giá trị, không sinh tệp; khai đúng thì sinh', () => {
  const MA_TRAN = [
    { ten: 'tên bắt đầu bằng số', fl: '  eval_blank_env: [1ABC]\n', gia: '1ABC' },
    { ten: 'tên có gạch ngang', fl: '  eval_blank_env: [A-B]\n', gia: 'A-B' },
    { ten: 'chuỗi không phải danh sách', fl: '  eval_blank_env: DATABASE_URL\n', gia: 'DATABASE_URL' },
  ];
  const loi = [];
  for (const h of MA_TRAN) {
    const s = s4(kho({ ...HO_SO_1, fl: h.fl }));
    const sai = [];
    if (s.status === 0) sai.push('thoát 0');
    if (!s.stderr.includes(KHOA)) sai.push(`stderr không nêu ${KHOA}`);
    if (!s.stderr.includes(h.gia)) sai.push(`stderr không nêu giá trị «${h.gia}»`);
    if (fs.existsSync(s.out)) sai.push('vẫn sinh tệp --out');
    if (sai.length) loi.push(`${h.ten}: ${sai.join(', ')}`);
  }
  console.log(`${MA_TRAN.length - loi.length}/${MA_TRAN.length} hàng`);
  assert.deepEqual(loi, []);
  // Đối chứng dương trên cùng hồ sơ: khai đúng → thoát 0, tệp có.
  const ok = s4(kho({ ...HO_SO_1, fl: '  eval_blank_env: [DATABASE_URL]\n' }));
  assert.equal(ok.status, 0, `khai đúng phải thoát 0: ${ok.stderr}`);
  assert.ok(fs.existsSync(ok.out), 'khai đúng phải sinh tệp --out');
});

// ═════ EM-4 (AC-4) ═══════════════════════════════════════════════════════════════════════════════════════════════════
test('EM-4 run-log — mỗi dòng eval máy mang env_trong khi kho khai; không khai thì không dòng nào', async () => {
  // Mảng run-log sinh trong realm vm của harness — chép sang mảng của realm này trước khi so sâu (assert/strict so cả prototype).
  const dongEval = (runLog) => [...runLog].map(l => JSON.parse(l)).filter(o => typeof o.evalId === 'string' && !o.evalId.startsWith('SUITE-') && 'exit_code' in o && !o.kind);
  const co = s4(kho({ ...HO_SO_1, fl: FL_KHAI }));
  assert.equal(co.status, 0, co.stderr);
  const dc = dongEval((await luot(co.args)).result.runLog);
  assert.ok(dc.length >= 2, `phải có ≥2 dòng eval máy để đo, nhận ${dc.length}`);
  const lech = dc.filter(o => JSON.stringify(o.env_trong) !== JSON.stringify(['DATABASE_URL', 'X_Y']));
  console.log(`${dc.length - lech.length}/${dc.length} dòng eval máy mang env_trong`);
  assert.deepEqual(lech.map(o => o.evalId), [], `dòng thiếu/lệch env_trong: ${JSON.stringify(lech)}`);
  // Đối chứng: kho không khai → 0 dòng mang khoá.
  const khong = s4(kho({ ...HO_SO_1 }));
  assert.equal(khong.status, 0, khong.stderr);
  const runLog = (await luot(khong.args)).result.runLog;
  assert.ok(dongEval(runLog).length >= 2, 'đối chứng phải có dòng eval máy');
  assert.equal(runLog.filter(l => 'env_trong' in JSON.parse(l)).length, 0, 'kho không khai mà run-log mang env_trong');
});

// ═════ EM-5 (AC-5) ═══════════════════════════════════════════════════════════════════════════════════════════════════
// Kho cho làn ghim lại (khuôn tests/scripts/gia-lan-fixture.mjs, eval executor test): eval và bộ test ghi biến ra tệp
// ngoài kho; pin đầu do báo cáo đã ký, làn chạy --write là writer thật của dòng repin.
function khoRepin(fl = '') {
  const root = tam('em-repin-'), dau = tam('em-dau-');
  const ws = path.join(root, '_acceptance', 'feat');
  W(root, '_acceptance/config.yaml', `schema_version: 1\nenforcement: strict\nrecheck: strict\ngap_probe: off\nfeature_loop:\n  suite_keys:\n    - executors.test.suite\n${fl}executors:\n  test:\n    suite: "sh suite.sh"\n    e1: "sh e1.sh"\nrisk_tiers:\n  t1_skip_globs:\n    - "docs/**"\n`);
  W(root, 'suite.sh', `printf '[%s]' "$DATABASE_URL" > "$EM_DAU/suite.txt"\n`);
  W(root, 'e1.sh', `printf '[%s]' "$DATABASE_URL" > "$EM_DAU/eval.txt"\n`);
  W(root, '_acceptance/feat/contract.md', '---\nschema_version: 1\nfeature: feat\nslug: feat\nrisk_tier: T2\nsurfaces: [api]\nstatus: implemented\napproved_by: Manh Phan\n---\n');
  W(root, '_acceptance/feat/evals.yaml', 'schema_version: 1\nfeature_slug: feat\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: config:executors.test.e1\n    expected: exit 0\n    evidence_required: [run_id, exit_code, verifier, verified_at, output]\n');
  gitIn(root, 'init', '-q'); gitIn(root, 'add', '-A'); gitIn(root, 'commit', '-qm', 'impl');
  const H1 = gitIn(root, 'rev-parse', 'HEAD');
  fs.writeFileSync(path.join(ws, 'run-log.jsonl'), JSON.stringify({ ts: '2026-10-01T00:00:00Z', kind: 'eval', run_id: 'r1-E1', sha: H1, eval: 'E1', exit_code: 0 }) + '\n');
  fs.writeFileSync(path.join(ws, 'evidence-report.md'), `---\nschema_version: 1\nfeature_slug: feat\nverdict: PASS\nverified_commit: ${H1}\nhuman_signoff: Manh 2026-10-01\n---\n\n## Evidence\n- eval: E1\n  run_id: r1-E1\n  exit_code: 0\n  verifier: config:executors.test.e1\n  verified_at: 2026-10-01\n\n## Iterations\n\nRound 1 — PASS.\n`);
  gitIn(root, 'add', '-A'); gitIn(root, 'commit', '-qm', 'evidence');
  const lane = (ban = MOI) => spawnSync(process.execPath, [ban.lane, '--root', root, '--ag-root', ban.ag, '--slug', 'feat', '--reason', 'em-5', '--write'],
    { encoding: 'utf8', env: { ...process.env, DATABASE_URL: 'lot', EM_DAU: dau }, timeout: 300000, maxBuffer: 1 << 28 });
  const doc = (t) => { const p = path.join(dau, t); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '(vắng)'; };
  const pin = () => fs.readFileSync(path.join(ws, 'run-log.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)).filter(o => o.kind === 'repin').pop() || null;
  return { lane, doc, pin };
}
test('EM-5 làn ghim lại — eval chạy với biến khai gán rỗng, dòng repin mang evals_env_trong; bộ test theo repin_ci_blank_env', () => {
  const MA_TRAN = [
    { ten: 'khai [DATABASE_URL]', fl: '  eval_blank_env: [DATABASE_URL]\n', eval: '[]', khoa: ['DATABASE_URL'] },
    { ten: 'không khai', fl: '', eval: '[lot]', khoa: undefined },
  ];
  const loi = [];
  for (const h of MA_TRAN) {
    const k = khoRepin(h.fl);
    const r = k.lane();
    if (r.status !== 0) { loi.push(`${h.ten}: làn thoát ${r.status} — ${String(r.stderr).split('\n').slice(-4).join(' | ')}`); continue; }
    const p = k.pin();
    const sai = [];
    if (k.doc('eval.txt') !== h.eval) sai.push(`eval thấy ${k.doc('eval.txt')}, mong ${h.eval}`);
    if (k.doc('suite.txt') !== '[lot]') sai.push(`bộ test thấy ${k.doc('suite.txt')}, mong [lot] (repin_ci_blank_env không khai)`);
    if (!p) sai.push('không có dòng repin');
    else if (JSON.stringify(p.evals_env_trong) !== JSON.stringify(h.khoa)) sai.push(`dòng repin evals_env_trong = ${JSON.stringify(p.evals_env_trong)}, mong ${JSON.stringify(h.khoa)}`);
    if (p && h.khoa === undefined && 'evals_env_trong' in p) sai.push('không khai mà dòng repin mang evals_env_trong');
    if (sai.length) loi.push(`${h.ten}: ${sai.join(', ')}`);
  }
  console.log(`${MA_TRAN.length - loi.length}/${MA_TRAN.length} hàng`);
  assert.deepEqual(loi, []);
  // Chiều đỏ: làn của gốc vòng trên kho khai → eval thấy giá trị lọt.
  const k = khoRepin(MA_TRAN[0].fl);
  const r = k.lane(TRUOC());
  assert.equal(r.status, 0, `làn gốc vòng phải chạy được: ${r.stderr}`);
  assert.equal(k.doc('eval.txt'), '[lot]', 'gốc vòng: eval phải thấy [lot] dù kho khai khoá');
});

// ═════ EM-6 (AC-6) ═══════════════════════════════════════════════════════════════════════════════════════════════════
const HO_SO_6 = (rieng) => ({
  execs: { e1: 'echo e1', e2: 'echo e2', e3: 'echo e3', e4: 'echo e4' },
  fl: '  model_evals: [demo/E2]\n',
  evals: ['E1', 'E2', 'E3', 'E4'].map(id => evalYaml({ id, cmd: `config:executors.test.${id.toLowerCase()}`, them: rieng[id] !== undefined ? `    chay_rieng: ${rieng[id]}\n` : '' })),
});
const BO_THOI_GIAN = new Set(['generated_at', 'invokedAt', 'thuocChup', 'cayChup']);
// Hồ sơ luot-cham-chi-sinh-khi-vat-doi (AC-3): nhãn nguồn nhánh chính đổi theo thiết kế (`fallback` → `cuc-bo`, không
// bên đọc nào dùng nó); tên nhánh vẫn so từng byte.
const boNhanNguon = ([k, v]) => (k === 'mainBranchInfo' && v ? [k, { ...v, source: '-' }] : [k, v]);
const argsSo = (a) => JSON.stringify(Object.fromEntries(Object.entries(a).filter(([k]) => !BO_THOI_GIAN.has(k)).map(boNhanNguon)));
test('EM-6 trường chay_rieng — hai eval khai chạy riêng tuần tự sau nhóm song song; giá trị sai dừng; không khai trùng gốc vòng', async () => {
  const s = s4(kho(HO_SO_6({ E1: 'true', E2: 'true' })));
  assert.equal(s.status, 0, s.stderr);
  assert.deepEqual(s.args.evalsChayRieng, ['E1', 'E2'], `evalsChayRieng phải là hợp [E1, E2], nhận ${JSON.stringify(s.args.evalsChayRieng)}`);
  assert.ok(s.args.evals.every(e => !('chay_rieng' in e)), 'trường chay_rieng không được đi vào eval trong args');
  // Tác tử giữ mỗi lời gọi 200 ms, ghi mốc vào/ra.
  const moc = {};
  const onMachine = (call) => {
    const ten = call.label.slice('machine:'.length);
    moc[ten] = { vao: performance.now() };
    return new Promise(r => setTimeout(() => { moc[ten].ra = performance.now(); r({ exitCode: 0, outputTail: 'ok\n__EXIT=0', runId: '', cannotRun: false }); }, 200));
  };
  await luot(s.args, { onMachine });
  const giao = (a, b) => a && b && a.vao < b.ra && b.vao < a.ra;
  const [m1, m2, m3, m4, ms] = ['echo e1', 'echo e2', 'echo e3', 'echo e4', 'node -e 0'].map(t => moc[t]);
  assert.ok(m1 && m2 && m3 && m4 && ms, `thiếu lời gọi: ${Object.keys(moc).join(', ')}`);
  assert.equal(giao(m1, m2), false, `E1 và E2 chồng nhau: ${JSON.stringify([m1, m2])}`);
  const raSongSong = Math.max(m3.ra, m4.ra, ms.ra);
  assert.ok(Math.min(m1.vao, m2.vao) >= raSongSong, 'E1/E2 phải bắt đầu sau khi mọi lời gọi nhóm song song đã ra');
  assert.equal(giao(m3, m4), true, 'đối chứng dương: E3 và E4 (không khai) phải giao nhau — phép đo chồng có thật');
  // Ma trận giá trị sai.
  const loi = [];
  for (const gia of ['yes', '1']) {
    const r = s4(kho(HO_SO_6({ E3: gia })));
    if (r.status === 0 || !r.stderr.includes('E3') || !r.stderr.includes('chay_rieng') || fs.existsSync(r.out)) loi.push(`chay_rieng: ${gia} → thoát ${r.status}, stderr «${r.stderr.trim().split('\n').pop()}»`);
  }
  console.log(`${2 - loi.length}/2 giá trị sai bị dừng`);
  assert.deepEqual(loi, []);
  // Đối chứng không khai: args và thứ tự gọi trùng s4-args/acceptance-verify của gốc vòng (cùng kho, cùng bộ máy ag).
  const d0 = kho(HO_SO_6({}));
  const moi = s4(d0), cu = s4(d0, { ...TRUOC(), ag: MOI.ag });
  assert.equal(moi.status, 0, moi.stderr); assert.equal(cu.status, 0, cu.stderr);
  assert.equal(argsSo(moi.args), argsSo(cu.args), 'không khai mà args lệch gốc vòng');
  const thuTu = async (args, src) => (await luot(args, { src })).calls.map(c => c.label);
  assert.deepEqual(await thuTu(moi.args), await thuTu(cu.args, SRC_TRUOC), 'không khai mà thứ tự gọi lệch gốc vòng');
});

// ═════ EM-7 (AC-7) ═══════════════════════════════════════════════════════════════════════════════════════════════════
test('EM-7 khoá dev_server.login — args mang đường tuyệt đối, lời gọi ui có một dòng chỉ lối đăng nhập thử; không khai trùng gốc vòng', async () => {
  const LOGIN = 'tests/e2e/dang-nhap-thu.md';
  const hoSo = (login, coTep) => ({
    top: `dev_server:\n  url: "http://localhost:4173"\n${login ? `  login: ${LOGIN}\n` : ''}`,
    evals: [evalYaml({ id: 'E1', executor: 'ui-check', them: '    steps:\n      - "mo trang"\n' })],
    tracked: coTep ? { [LOGIN]: '# Lối đăng nhập thử\nhàm thử: dangNhapThu()\n' } : {},
  });
  const loi = [];
  { // (khai, tệp có)
    const d = kho(hoSo(true, true));
    const s = s4(d);
    const tuyetDoi = path.join(d, LOGIN);
    if (s.status !== 0) loi.push(`khai, tệp có: s4-args thoát ${s.status} — ${s.stderr}`);
    else {
      const sai = [];
      if (s.args.devServerLogin !== tuyetDoi) sai.push(`devServerLogin = ${s.args.devServerLogin}, mong ${tuyetDoi}`);
      const ui = (await luot(s.args)).calls.filter(c => c.label.startsWith('ui:'));
      const dong = ui.length === 1 ? ui[0].prompt.split('\n').filter(l => l.includes(tuyetDoi) && l.includes(LOI_DANG_NHAP)) : [];
      if (dong.length !== 1) sai.push(`lời gọi ui có ${dong.length} dòng nêu đường và «${LOI_DANG_NHAP}», mong 1`);
      if (sai.length) loi.push(`khai, tệp có: ${sai.join(', ')}`);
    }
  }
  { // (khai, tệp không có)
    const s = s4(kho(hoSo(true, false)));
    if (s.status === 0 || !s.stderr.includes('dev_server.login')) loi.push(`khai, tệp không có: thoát ${s.status}, stderr «${s.stderr.trim().split('\n').pop()}»`);
  }
  { // (không khai)
    const s = s4(kho(hoSo(false, true)));
    if (s.status !== 0) loi.push(`không khai: s4-args thoát ${s.status} — ${s.stderr}`);
    else {
      const sai = [];
      if ('devServerLogin' in s.args) sai.push('args mang devServerLogin');
      const ui = async (src) => (await luot(s.args, { src })).calls.filter(c => c.label.startsWith('ui:')).map(c => boTepChayUi(c.prompt));
      const [pm, pc] = [await ui(), await ui(SRC_TRUOC)];
      if (pm.length !== 1 || JSON.stringify(pm) !== JSON.stringify(pc)) sai.push('lời gọi ui lệch gốc vòng');
      if (sai.length) loi.push(`không khai: ${sai.join(', ')}`);
    }
  }
  console.log(`${3 - loi.length}/3 hàng`);
  assert.deepEqual(loi, []);
});

// ═════ EM-8 (AC-8) ═══════════════════════════════════════════════════════════════════════════════════════════════════
const exitCua = (out) => Number((String(out).match(/__EXIT=(\d+)\s*$/m) || [])[1]);
test('EM-8 dựng lại ca thật — (a) 14a lượt 1: biến từ .env.local; (b) PR #204/#221: hai eval giẫm thư mục tạm', async () => {
  // (a) Lệnh eval chỉ đạt khi DATABASE_URL rỗng; E2 là vật đỏ thật (thoát 1 vô điều kiện).
  const d = kho({
    fl: '  eval_blank_env: [DATABASE_URL]\n',
    execs: { e1: "node --env-file-if-exists=.env.local -e 'process.exit(process.env.DATABASE_URL ? 1 : 0)'", e2: "node --env-file-if-exists=.env.local -e 'process.exit(1)'" },
    evals: [evalYaml({ id: 'E1', cmd: 'config:executors.test.e1' }), evalYaml({ id: 'E2', cmd: 'config:executors.test.e2' })],
    files: { '.env.local': 'DATABASE_URL=postgres://lot\n' },
  });
  const env = { ...process.env }; delete env.DATABASE_URL;
  const maCua = async (ban, src, kim) => {
    const s = s4(d, ban);
    assert.equal(s.status, 0, s.stderr);
    const g = goiCo((await luot(s.args, { src })).calls, kim);
    const k = g ? khungThuong(g.prompt) : '';
    assert.ok(k, `không rút được khung lệnh của «${kim}»`);
    return exitCua(bash(k, env).stdout);
  };
  const SAU = await maCua(MOI, undefined, 'DATABASE_URL ? 1 : 0');
  const TRUOC_ = await maCua(TRUOC(), SRC_TRUOC, 'DATABASE_URL ? 1 : 0');
  const DOI_CHUNG = await maCua(MOI, undefined, "process.exit(1)'");
  console.log(`(a) sau vòng ${SAU} · gốc vòng ${TRUOC_} · đối chứng vật đỏ ${DOI_CHUNG}`);
  assert.equal(TRUOC_, 1, 'gốc vòng: khung lệnh phải ra 1 (biến từ .env.local lọt vào)');
  assert.equal(SAU, 0, 'sau vòng (kho khai khoá): khung lệnh phải ra 0');
  assert.equal(DOI_CHUNG, 1, 'đối chứng: eval đỏ thật phải vẫn đỏ sau vòng');

  // (b) Hai eval cùng thư mục tạm; tác tử chạy khung lệnh bằng bash NGAY TRONG lời gọi.
  const KHOA_SH = 'D=.tmp-khoa; mkdir -p "$D"\n'
    + 'la() { for f in "$D"/*; do [ -e "$f" ] || continue; [ "$f" = "$D/$1" ] || return 0; done; return 1; }\n'
    + 'if la "$1"; then echo "thấy khoá của eval khác"; exit 1; fi\n'
    + ': > "$D/$1"; sleep 0.3\n'
    + 'if la "$1"; then rm -f "$D/$1"; echo "thấy khoá của eval khác"; exit 1; fi\n'
    + 'rm -f "$D/$1"\n';
  const db = kho({
    execs: { k1: 'sh khoa.sh E1', k2: 'sh khoa.sh E2' },
    evals: [evalYaml({ id: 'E1', cmd: 'config:executors.test.k1', them: '    chay_rieng: true\n' }), evalYaml({ id: 'E2', cmd: 'config:executors.test.k2', them: '    chay_rieng: true\n' })],
    tracked: { 'khoa.sh': KHOA_SH },
  });
  const chayB = async (ban, src) => {
    const s = s4(db, ban);
    assert.equal(s.status, 0, s.stderr);
    const kq = {};
    const onMachine = (call) => new Promise((res) => {
      const ten = call.label.slice('machine:'.length);
      kq[ten] = { vao: performance.now() };
      const p = spawn('bash', ['-c', khungThuong(call.prompt)], { env: process.env });
      let out = '';
      p.stdout.on('data', x => { out += x; }); p.stderr.on('data', x => { out += x; });
      p.on('close', () => { kq[ten].ra = performance.now(); kq[ten].ma = exitCua(out); kq[ten].out = out; res({ exitCode: kq[ten].ma, outputTail: out, runId: '', cannotRun: false }); });
    });
    await luot(s.args, { src, onMachine });
    return [kq['sh khoa.sh E1'], kq['sh khoa.sh E2']];
  };
  const [c1, c2] = await chayB(TRUOC(), SRC_TRUOC);
  assert.ok(c1 && c2, 'gốc vòng: thiếu lời gọi của E1/E2');
  const doCu = [c1, c2].filter(c => c.ma === 1 && c.out.includes('thấy khoá của eval khác'));
  const [n1, n2] = await chayB(MOI, undefined);
  assert.ok(n1 && n2, 'sau vòng: thiếu lời gọi của E1/E2');
  console.log(`(b) gốc vòng: ${doCu.length}/2 eval đỏ vì khoá lạ · sau vòng: mã ${n1.ma}, ${n2.ma}`);
  assert.ok(doCu.length >= 1, `gốc vòng: phải có ≥1 eval ra mã 1 với «thấy khoá của eval khác», nhận ${JSON.stringify([c1.ma, c2.ma])}`);
  assert.ok(n1.ra <= n2.vao || n2.ra <= n1.vao, 'sau vòng: hai lệnh chồng nhau trong thứ tự gọi');
  assert.deepEqual([n1.ma, n2.ma], [0, 0], `sau vòng (khai chay_rieng): cả hai phải ra 0 — ${n1.out} ${n2.out}`);
});
