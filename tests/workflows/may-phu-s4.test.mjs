// Hạt giống 2026-12-19-hat-giong-nhieu-may-phu-va-s4-tren-may-phu — lượt chấm đẩy bộ suite sang máy phụ qua
// `may-phu.mjs --xuat-xu`, máy chạy ghi vào run-log. Ca «MP-<n> …».
//
// Fixture do MÃ sinh trong lượt: kho git tạm, args sinh bằng s4-args.mjs THẬT, lượt chấm là acceptance-verify.js THẬT
// qua harness.mjs với tác tử đóng hộp. Khung lệnh rút từ lời gọi đã ghi rồi chạy bằng bash thật với may-phu.mjs THẬT
// của cây (ngoài đợt → rơi về máy chính và in dòng xuất xứ) — bên VIẾT dòng xuất xứ là may-phu.mjs, bên ĐỌC là workflow.
// «Trước vòng» = b79207ccf (main lúc mở nhánh): tệp workflow lấy bằng `git show`. Mọi đường suy từ vị trí tệp.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runWorkflow, boPhuThuocDoiChung } from './harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CAY = path.resolve(HERE, '..', '..');
const GOC_VONG = 'b79207ccf73090d5623083a62a8894e42410047e';
const WF_REL = 'plugins/feature-loop/workflows/acceptance-verify.js';
const WF = path.join(CAY, WF_REL);
const SRC_TRUOC = execFileSync('git', ['-C', CAY, 'show', `${GOC_VONG}:${WF_REL}`], { encoding: 'utf8', maxBuffer: 1 << 28 });
const AG = path.join(CAY, 'plugins', 'acceptance-gate');
const S4 = path.join(CAY, 'plugins', 'feature-loop', 'scripts', 's4-args.mjs');
const MAY_PHU = path.join(CAY, 'plugins', 'dispatch', 'scripts', 'may-phu.mjs');
const VC = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
const SUITE = 'node -e 0';
const EVAL = "node -e 'console.log(1)'";

const RAC = [];
after(() => { for (const d of RAC) fs.rmSync(d, { recursive: true, force: true }); });
const tam = (p) => { const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), p))); RAC.push(d); return d; };
const W = (d, f, s) => { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.writeFileSync(path.join(d, f), s); };
const sachEnv = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT'));
const gitIn = (d, ...a) => execFileSync('git', ['-C', d, '-c', 'user.email=t@t', '-c', 'user.name=t', '-c', 'core.hooksPath=/dev/null', ...a], { encoding: 'utf8', env: sachEnv(), stdio: ['ignore', 'pipe', 'pipe'] }).trim();

function kho() {
  const d = tam('mp-kho-');
  W(d, '_acceptance/config.yaml', `schema_version: 1\nexecutors:\n  test:\n    suite: "${SUITE}"\n    e1: "${EVAL}"\nfeature_loop:\n  suite_keys:\n    - executors.test.suite\n`);
  W(d, '_acceptance/demo/contract.md', '---\nschema_version: 1\nslug: demo\nrisk_tier: T2\nstatus: implemented\n---\n');
  W(d, '_acceptance/demo/evals.yaml', 'schema_version: 1\nfeature_slug: demo\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: config:executors.test.e1\n    expected: ra dung\n');
  W(d, '.gitignore', '.acceptance-runs/\n');
  W(d, 'README.md', 'demo\n');
  gitIn(d, 'init', '-q', '-b', 'main'); gitIn(d, 'add', '-A'); gitIn(d, 'commit', '-qm', 'r1');
  gitIn(d, 'checkout', '-qb', 'vong');
  W(d, 'src.js', 'x\n');
  gitIn(d, 'add', '-A'); gitIn(d, 'commit', '-qm', 'vat');
  return d;
}
function s4(d) {
  const out = path.join(tam('mp-out-'), 'args.json');
  const r = spawnSync(process.execPath, [S4, '--slug', 'demo', '--root', d, '--ag-root', AG, '--out', out, '--diff-base', 'main'], { encoding: 'utf8', env: sachEnv() });
  return { status: r.status, stderr: r.stderr || '', args: fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : null };
}

const tacTu = (onMachine) => (call) => {
  const l = call.label;
  if (l.startsWith('machine:')) return onMachine ? onMachine(call) : { exitCode: 0, outputTail: 'ok\n__EXIT=0', runId: '', cannotRun: false };
  if (l.startsWith('ui:')) return { exitCode: 0, outputTail: 'assert ok', runId: '', screenshotPath: '', observed: '', networkObserved: 'n-a (driver)', cannotRun: false };
  if (l.startsWith('judge:')) return { verdict: 'PASS', rationale: 'fits intent' };
  if (l.startsWith('review:')) return { findings: [] };
  if (l.startsWith('refute:')) return { refuted: true, reason: 'not real' };
  if (l.startsWith('triage')) return { items: [] };
  if (l.startsWith('baseline:')) return { dauRa: '', results: [] };
  if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: VC };
  if (l === 'synthesize:report') return { report: '# Evidence demo\n\nthan\n', findings: '# Findings demo' };
  throw new Error('unexpected agent label: ' + l);
};
const luot = (args, { src, onMachine } = {}) => runWorkflow(WF, args, tacTu(onMachine), src);
const giua = (p, a, b) => { const i = p.indexOf(a); const j = i >= 0 ? p.indexOf(b, i + a.length) : -1; return i >= 0 && j > i ? p.slice(i + a.length, j) : ''; };
const khungThuong = (p) => giua(p, 'cua ban):\n\n', '\n\nCapture TRUNG THUC');
const goiCo = (calls, kim) => calls.filter(c => c.label.startsWith('machine:')).find(c => c.prompt.includes(kim));
const dongLog = (r, evalId) => (r.result.runLog || []).map(l => JSON.parse(l)).find(x => x.evalId === evalId);
const dongSuite = (r) => (r.result.runLog || []).map(l => JSON.parse(l)).find(x => String(x.evalId).startsWith('SUITE-'));
const BOC = `node '${MAY_PHU}' --xuat-xu --`;

let argsNho = null;
const argsGoc = () => {
  if (argsNho) return argsNho;
  const s = s4(kho());
  assert.equal(s.status, 0, `s4-args phải sinh tệp: ${s.stderr}`);
  assert.equal(Object.hasOwn(s.args, 'mayPhuS4'), false, 'kho ngoài đợt: args không có mayPhuS4');
  argsNho = s.args;
  return argsNho;
};

test('MP-1 vắng mayPhuS4 (và mayPhuS4 sai khuôn): lời gọi tác tử và run-log trùng từng byte gốc vòng', async () => {
  const args = argsGoc();
  // Đoạn phụ thuộc của kịch bản đối chứng đổi cho mọi kho ở vòng va-loi-luot-cham-issue-156 — so qua bộ chuẩn hoá.
  const goi = (r) => r.calls.map(c => `${c.label}\n${boPhuThuocDoiChung(c.prompt)}`);
  const cu = await luot(args, { src: SRC_TRUOC });
  const MA_TRAN = [
    { ten: 'vắng', a: args },
    { ten: 'khuôn sai: lệnh lạ', a: { ...args, mayPhuS4: { boc: 'rm -rf / --', may: 'x', khe: 'phu' } } },
    { ten: 'khuôn sai: thiếu --xuat-xu', a: { ...args, mayPhuS4: { boc: `node '${MAY_PHU}' --`, may: 'x', khe: 'phu' } } },
  ];
  const loi = [];
  for (const h of MA_TRAN) {
    const moi = await luot(h.a);
    if (JSON.stringify(goi(moi)) !== JSON.stringify(goi(cu))) loi.push(`${h.ten}: lời gọi tác tử lệch gốc vòng`);
    if (JSON.stringify(moi.result.runLog) !== JSON.stringify(cu.result.runLog)) loi.push(`${h.ten}: run-log lệch gốc vòng`);
  }
  assert.deepEqual(loi, []);
  // Đối chứng dương: khuôn đúng thì lời gọi KHÁC gốc vòng (phép so không mù).
  const dung = await luot({ ...args, mayPhuS4: { boc: BOC, may: 'Mini Hai', khe: 'phu-2' } });
  assert.notEqual(JSON.stringify(goi(dung)), JSON.stringify(goi(cu)), 'đối chứng: khuôn đúng phải đổi khung lệnh suite');
});

test('MP-2 khuôn đúng: CHỈ lệnh suite được bọc may-phu.mjs; lệnh eval ở lại; may_chay đọc từ dòng xuất xứ, vắng dòng → khong_ro', async () => {
  const args = { ...argsGoc(), mayPhuS4: { boc: BOC, may: 'Mini Hai', khe: 'phu-2' } };
  const tail = (cmd) => cmd === SUITE ? 'pass 12\nmay-phu-xuat-xu: Mini Hai phu-2\n__EXIT=0' : '1\n__EXIT=0';
  const r = await luot(args, { onMachine: (c) => ({ exitCode: 0, outputTail: tail(c.prompt.includes(SUITE) ? SUITE : EVAL), runId: '', cannotRun: false }) });
  const suite = goiCo(r.calls, SUITE);
  const ev = goiCo(r.calls, EVAL);
  assert.ok(suite && ev, 'phải có lời gọi máy cho cả suite và eval');
  assert.ok(khungThuong(suite.prompt).includes(`|| exit 97 && ${BOC} sh -c '${SUITE}'`), `khung suite phải bọc may-phu.mjs, nhận:\n${khungThuong(suite.prompt)}`);
  assert.ok(!ev.prompt.includes('may-phu.mjs'), 'lệnh eval không được bọc may-phu.mjs');
  assert.deepEqual(dongSuite(r).may_chay, { may: 'Mini Hai', khe: 'phu-2' });
  assert.equal(Object.hasOwn(dongLog(r, 'E1'), 'may_chay'), false, 'dòng eval không mang may_chay');
  // Chiều đỏ: gốc vòng, cùng args + cùng đầu ra → suite không bọc, run-log không có may_chay.
  const cu = await luot(args, { src: SRC_TRUOC, onMachine: (c) => ({ exitCode: 0, outputTail: tail(c.prompt.includes(SUITE) ? SUITE : EVAL), runId: '', cannotRun: false }) });
  assert.ok(!goiCo(cu.calls, SUITE).prompt.includes('may-phu.mjs'), 'gốc vòng không bọc suite');
  assert.equal(Object.hasOwn(dongSuite(cu), 'may_chay'), false, 'gốc vòng không ghi may_chay');
  // Vắng dòng xuất xứ (tác tử cắt đuôi, lệnh bọc chết sớm) → nói thẳng là không rõ, không đoán máy.
  const r2 = await luot(args);
  assert.deepEqual(dongSuite(r2).may_chay, { khong_ro: true });
});

test('MP-3 round-trip: khung suite chạy bằng bash với may-phu.mjs THẬT (ngoài đợt → máy chính) — workflow đọc đúng máy từ đầu ra thật', async () => {
  const args = { ...argsGoc(), mayPhuS4: { boc: BOC, may: 'Mini Hai', khe: 'phu-2' } };
  const r = await luot(args);
  const khung = khungThuong(goiCo(r.calls, SUITE).prompt);
  assert.ok(khung, 'không rút được khung lệnh suite');
  const chay = spawnSync('bash', ['-c', khung], { encoding: 'utf8', env: sachEnv(), timeout: 60000 });
  assert.equal(chay.status, 0, `khung suite phải chạy xanh: ${chay.stdout}${chay.stderr}`);
  const may = os.hostname().replace(/\.local$/, '');
  assert.match(chay.stdout, new RegExp(`may-phu-xuat-xu: ${may.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} chinh\\n\\s*\\n?__EXIT=0`));
  const r2 = await luot(args, { onMachine: (c) => (c.prompt.includes(SUITE) ? { exitCode: 0, outputTail: chay.stdout, runId: '', cannotRun: false } : { exitCode: 0, outputTail: '1\n__EXIT=0', runId: '', cannotRun: false }) });
  const s = dongSuite(r2);
  assert.deepEqual(s.may_chay, { may, khe: 'chinh' });
  assert.equal(s.exit_code, 0);
});

test('MP-4 s4-args: đợt báo khe_s4 → args.mayPhuS4 đúng khuôn workflow nhận; không báo → không có khoá', () => {
  const MA_TRAN = [
    { ten: 'có khe_s4', tho: { trong_dot: true, khe_s4: { khe: 'phu-2', may: 'Mini Hai', may_phu_mjs: MAY_PHU } }, mong: { boc: BOC, may: 'Mini Hai', khe: 'phu-2' } },
    { ten: 'trong đợt, không khe_s4', tho: { trong_dot: true }, mong: undefined },
    { ten: 'đường có nháy đơn', tho: { trong_dot: true, khe_s4: { khe: 'phu', may: 'M', may_phu_mjs: "/x/it's/may-phu.mjs" } }, mong: undefined },
  ];
  const loi = [];
  for (const h of MA_TRAN) {
    const d = kho();
    const dot = tam('mp-dot-');
    W(dot, 'loi/dieu-phoi.mjs', `process.stdout.write(${JSON.stringify(JSON.stringify(h.tho))} + '\\n');\n`);
    fs.mkdirSync(path.join(d, '.acceptance-runs'), { recursive: true });
    fs.symlinkSync(dot, path.join(d, '.acceptance-runs', 'dieu-phoi-hien-tai'));
    const s = s4(d);
    if (s.status !== 0) { loi.push(`${h.ten}: s4-args thoát ${s.status} — ${s.stderr}`); continue; }
    if (JSON.stringify(s.args.mayPhuS4) !== JSON.stringify(h.mong)) loi.push(`${h.ten}: mayPhuS4 ${JSON.stringify(s.args.mayPhuS4)} ≠ ${JSON.stringify(h.mong)}`);
  }
  assert.deepEqual(loi, []);
});
