// luot-cham-khong-chay-lai.test.mjs — ca đo của hồ sơ luot-cham-khong-chay-lai-dieu-da-biet (tên ca = tên AC).
// Chọn ca bằng biến LC_CA=LC1,LC2 — vắng thì chạy mọi ca có trong tệp. Mỗi ca in đúng dòng tóm tắt mà evals.yaml của
// hồ sơ ghim, rồi «PASS: [LCn]» chỉ khi MỌI khẳng định của ca đạt (rang/chay.sh đỏ khi thiếu dòng ấy).
//
// «Chạy lượt» như vòng thật: kho mẫu là kho git do mã sinh trong thư mục tạm; args sinh bằng s4-args.mjs CỦA CÂY NÀY
// (`--ag-root` = plugins/acceptance-gate của cây này), workflow acceptance-verify.js của cây này chạy qua harness với tác
// tử giả trả kết quả định sẵn theo nhãn `machine:<lệnh>`; dòng run-log của lượt được nối vào hồ sơ, báo cáo được ghi,
// rồi commit — đúng hai tệp lượt chấm tự ghi. Mọi đường dẫn suy từ vị trí tệp này.
//
// LC1–LC3: nhánh H2a — khoá bộ test mang sang theo `feature_loop.suite_paths` của chính nó.
// LC4–LC5: nhánh H2b — `feature_loop.suites_after_evals: true`: lệnh eval đỏ thì bộ test không chạy. Thứ tự đo bằng
// mảng sự kiện start/end của tác tử giả (mẫu suite-tuan-tu.test.mjs), không bằng đồng hồ.
// LC6: nhánh H2c — eval khai `carry_inputs` mang sang theo băm đầu vào, không theo `paths`.
// LC7: kho không khai gì → args và lượt chấm bằng commit gốc vòng (git archive trọn plugins/ của merge-base).
// LC8: chiều đỏ của LC1–LC6 — bảy kim tiêm trên bản sao trọn gói feature-loop / srcOverride của harness.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, mkdirSync, readFileSync, appendFileSync, realpathSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { runWorkflow } from './harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..');
const S4ARGS = path.join(KIT, 'plugins', 'feature-loop', 'scripts', 's4-args.mjs');
const AG = path.join(KIT, 'plugins', 'acceptance-gate');
const WF = path.join(KIT, 'plugins', 'feature-loop', 'workflows', 'acceptance-verify.js');
const BAN_CAY = { s4: S4ARGS, ag: AG, wf: WF, src: undefined };

const CHON = process.env.LC_CA ? new Set(process.env.LC_CA.split(',').map(s => s.trim()).filter(Boolean)) : null;
const chon = ma => !CHON || CHON.has(ma);
let CA_DO = 0;

const TMP = mkdtempSync(path.join(tmpdir(), 'luot-cham-lc-'));
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

// ── kho mẫu ─────────────────────────────────────────────────────────────────
const KHAI_HEP = ['executors.test.a src/a/**', 'executors.test.b src/b/**'];
function cauHinh({ khai = KHAI_HEP, lenhB = 'bo-b', them = '' } = {}) {
  return [
    'schema_version: 1',
    'executors:',
    '  test:',
    '    a: "bo-a"',
    `    b: "${lenhB}"`,
    '  script:',
    '    e1: "do-1"',
    '    e2: "do-2"',
    '    e3: "do-3"',
    'feature_loop:',
    '  suite_keys:',
    '    - executors.test.a',
    '    - executors.test.b',
    ...(khai && khai.length ? ['  suite_paths:', ...khai.map(k => `    - "${k}"`)] : []),
    // Hồ sơ luot-cham-chi-sinh-khi-vat-doi: suites_after_evals và stale_scope vắng nay = bật — kho mẫu khai tắt tường
    // minh; ca bật suites_after_evals tự khai qua `them`.
    ...(/suites_after_evals/.test(them) ? [] : ['  suites_after_evals: false']),
    them,
    'risk_tiers:',
    '  stale_scope: all',
    '',
  ].join('\n');
}
// Một eval máy không khai `paths` → luôn chạy lại (carry-plan): lượt nào cũng có lệnh chạy mới, nên chặn «không có gì
// FRESH» không che kết quả của khoá bộ test.
const EVALS = [
  'schema_version: 1', 'feature_slug: demo', 'evals:',
  '  - id: E1', '    criterion: AC-1', '    executor: script', '    cmd: config:executors.script.e1', '    expected: ok', '',
].join('\n');
const CONTRACT = [
  '---', 'schema_version: 1', 'slug: demo', 'risk_tier: T2', 'status: implemented', '---', '',
  '# Acceptance Contract: demo', '', '## Criteria', '', '- AC-1: Given kho mẫu, When chạy, Then xanh.',
  '- AC-2: Given kho mẫu, When chạy lệnh thứ hai, Then xanh.', '- AC-3: Given đầu vào cố định, When đo, Then xanh.', '',
].join('\n');

function dungKho(opt = {}) {
  const d = path.join(TMP, 'k-' + Math.random().toString(36).slice(2));
  mkdirSync(path.join(d, '_acceptance', 'demo'), { recursive: true });
  for (const t of ['src/a', 'src/b', 'docs']) mkdirSync(path.join(d, t), { recursive: true });
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  writeFileSync(path.join(d, '_acceptance', 'config.yaml'), cauHinh(opt));
  writeFileSync(path.join(d, '_acceptance', 'demo', 'evals.yaml'), opt.evals || EVALS);
  writeFileSync(path.join(d, '_acceptance', 'demo', 'contract.md'), CONTRACT);
  for (const [rel, nd] of Object.entries(opt.tep || {})) { mkdirSync(path.dirname(path.join(d, rel)), { recursive: true }); writeFileSync(path.join(d, rel), nd); }
  writeFileSync(path.join(d, 'src', 'a', 'x.js'), 'a\n');
  writeFileSync(path.join(d, 'src', 'b', 'y.js'), 'b\n');
  writeFileSync(path.join(d, 'docs', 'ghi.md'), 'ghi\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'goc');
  // Móc sau commit đầu: ca cần sha của chính commit ấy (vd evals.yaml khai `git:<sha goc>`) viết tệp ở đây.
  if (opt.sauGoc) opt.sauGoc(d, git(d, 'rev-parse', 'HEAD'));
  // Nhánh của vòng: mốc so `main` khác HEAD như đời thật.
  git(d, 'checkout', '-qb', 'vong');
  writeFileSync(path.join(d, 'src', 'a', 'x.js'), 'a\nvat\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'vat');
  return d;
}
const sua = (d, rel, noiDung, commit = true) => {
  mkdirSync(path.dirname(path.join(d, rel)), { recursive: true });
  writeFileSync(path.join(d, rel), noiDung);
  if (commit) { git(d, 'add', '-A'); git(d, 'commit', '-qm', `sua ${rel}`); }
};

// ── tác tử giả ──────────────────────────────────────────────────────────────
// ketQua: map lệnh → kết quả máy; vắng → xanh. suKien (tuỳ chọn): mảng nhận cờ thứ tự {cmd, ev: start|end} — có
// mảng thì lời gọi máy trả sau một nhịp setTimeout, để hai khoảng [start,end] chồng hay không là quan hệ thứ tự.
const traLoi = (ketQua, args, suKien) => (call) => {
  const l = call.label;
  if (l.startsWith('machine:')) {
    const cmd = l.slice('machine:'.length).replace(/#\d+$/, '');
    const kq = ketQua[cmd] || { exitCode: 0, outputTail: 'xanh\n__EXIT=0', runId: '', cannotRun: false };
    if (!suKien) return kq;
    suKien.push({ cmd, ev: 'start' });
    return new Promise(r => setTimeout(() => { suKien.push({ cmd, ev: 'end' }); r(kq); }, 30));
  }
  if (l.startsWith('judge:')) return { verdict: 'PASS', rationale: 'khop y dinh' };
  if (l.startsWith('review:')) return { findings: [] };
  if (l.startsWith('refute:')) return { refuted: true, reason: 'khong that' };
  if (l.startsWith('triage')) return { items: [] };
  if (l.startsWith('baseline:')) return { results: [] };
  if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: args.invokedSha };
  if (l === 'synthesize:report') return { report: `# Evidence demo\n\n## Iterations\n\n- Round ${args.round}\n`, findings: '# Findings demo\n' };
  return null;
};
const DO = { exitCode: 1, outputTail: 'do\n__EXIT=1', runId: '', cannotRun: false };
const KHONG_CHAY = { exitCode: 1, outputTail: '', runId: '', cannotRun: true, reason: 'thieu moi truong' };

// Một lượt chấm: sinh args → chạy workflow → nối run-log + ghi báo cáo → commit hai tệp lượt tự ghi.
// `ban` = bản dựng chạy lượt: s4-args + gốc acceptance-gate + workflow (+ srcOverride cho kim tiêm workflow). Mặc định
// là cây này; LC7 truyền bản gốc vòng, LC8 truyền bản tiêm. Ba bước tách thành hàm để LC7 sinh args và chạy workflow
// bằng HAI bản dựng trên cùng một trạng thái kho, rồi chỉ ghi lượt của một bản.
function sinhArgs(d, { round, co = [], ban = BAN_CAY }) {
  const out = path.join(TMP, `args-${path.basename(d)}-r${round}-${Math.random().toString(36).slice(2)}.json`);
  const r = spawnSync(process.execPath, [ban.s4, '--slug', 'demo', '--root', d, '--ag-root', ban.ag, '--diff-base', 'main',
    '--round', String(round), '--out', out, ...co], { encoding: 'utf8' });
  if (r.status !== 0) return { loi: `s4-args thoát ${r.status}: ${String(r.stderr).trim().split('\n').slice(-2).join(' | ')}`, stderr: r.stderr };
  const text = readFileSync(out, 'utf8');
  return { text, args: JSON.parse(text), stderr: r.stderr };
}
async function chayWf(args, { ketQua = {}, suKien, ban = BAN_CAY }) {
  const { result, calls } = await runWorkflow(ban.wf, args, traLoi(ketQua, args, suKien), ban.src);
  return { result, calls: calls.map(c => c.label), baoCao: (calls.find(c => c.label === 'synthesize:report') || {}).prompt || '' };
}
function ghiLuot(d, round, result) {
  appendFileSync(path.join(d, '_acceptance', 'demo', 'run-log.jsonl'), (result.runLog || []).map(s => s + '\n').join(''));
  writeFileSync(path.join(d, '_acceptance', 'demo', 'evidence-report.md'), result.report || '# Evidence demo\n');
  git(d, 'add', '_acceptance/demo'); git(d, 'commit', '-qm', `luot ${round}`);
}
async function chayLuot(d, { round, co = [], ketQua = {}, suKien, ban = BAN_CAY }) {
  const a = sinhArgs(d, { round, co, ban });
  if (a.loi) return a;
  const sha = git(d, 'rev-parse', 'HEAD');
  const { result, calls, baoCao } = await chayWf(a.args, { ketQua, suKien, ban });
  const dong = (result.runLog || []).map(s => JSON.parse(s));
  ghiLuot(d, round, result);
  return { args: a.args, stderr: a.stderr, calls, baoCao, dong, sha, result, suKien };
}

const goiLenh = (l, cmd) => l.calls.filter(x => x === `machine:${cmd}`).length;
const mang = l => (Array.isArray(l.args.carriedSuites) ? l.args.carriedSuites : []);
const khoaMang = l => mang(l).map(c => c.key).sort();
const dongSuite = (l, cmd) => l.dong.filter(o => typeof o.evalId === 'string' && o.evalId.startsWith('SUITE-') && o.cmd === cmd);
const dongBang = l => l.dong.find(o => o.kind === 'bang-dieu-kien') || { hang: [] };
// Mảng mang sang trong lời gọi tổng hợp — đọc thành JSON, so cặp lệnh–lượt (không so chuỗi có mặt).
function mangTrongBaoCao(prompt) {
  const m = String(prompt).match(/^LENH SUITE MANG SANG[^\n]*?: (\[.*\])$/m);
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch { return null; }
}

// Bộ ghi khẳng định của MỘT ca: dòng thất bại giữ kèm chi tiết. Mỗi ca là một hàm nhận bản dựng và TRẢ { tom, hong } —
// không in: LC8 chạy lại đúng các hàm ấy trên bản tiêm rồi đọc `hong` (thông điệp ghim). inCa in tóm tắt + dòng hỏng,
// rồi «PASS: [ma]» chỉ khi mọi khẳng định đạt.
function boCa() {
  const hong = [];
  return {
    hong,
    ok(dieu, thongDiep, chiTiet = '') { if (!dieu) hong.push(chiTiet ? `${thongDiep} (${chiTiet})` : thongDiep); return !!dieu; },
  };
}
function inCa(ma, { tom, hong }) {
  console.log(tom);
  for (const h of hong) console.log(`  ${h}`);
  if (hong.length) { CA_DO += 1; console.log(`  FAIL: [${ma}]`); } else console.log(`  PASS: [${ma}]`);
}

// ── LC1 — AC-1: lần sửa ngoài paths của cả hai khoá → cả hai mang sang; chuỗi ba lượt trỏ lượt chạy thật ──
async function caLC1(ban = BAN_CAY) {
  const t = boCa();
  let tom = 'LC1 (không chạy được)';
  try {
    const d = dungKho();
    const l1 = await chayLuot(d, { ban, round: 1 });
    if (l1.loi) throw new Error(`lượt 1: ${l1.loi}`);
    // Đối chứng dương: lượt 1 thật sự gọi cả hai lệnh — «goi 0» ở lượt 2 mới có nghĩa.
    t.ok(goiLenh(l1, 'bo-a') === 1 && goiLenh(l1, 'bo-b') === 1, 'LC1 doi-chung: lượt 1 không gọi đủ bo-a, bo-b', JSON.stringify(l1.calls));
    const rid1 = { 'bo-a': (dongSuite(l1, 'bo-a')[0] || {}).run_id, 'bo-b': (dongSuite(l1, 'bo-b')[0] || {}).run_id };
    t.ok(rid1['bo-a'] && rid1['bo-b'] && rid1['bo-a'] !== rid1['bo-b'], 'LC1 doi-chung: lượt 1 thiếu dòng SUITE- của bo-a/bo-b', JSON.stringify(rid1));
    sua(d, 'docs/ghi.md', 'ghi\nsua\n');
    const l2 = await chayLuot(d, { ban, round: 2, co: ['--carry-anchor', l1.sha] });
    if (l2.loi) throw new Error(`lượt 2: ${l2.loi}`);
    const nMang = ['executors.test.a', 'executors.test.b'].filter(k => khoaMang(l2).includes(k)).length;
    t.ok(nMang === 2 && mang(l2).length === 2, 'LC1 carriedSuites không đúng hai khoá a, b', JSON.stringify(l2.args.carriedSuites));
    const goi = goiLenh(l2, 'bo-a') + goiLenh(l2, 'bo-b');
    if (goiLenh(l2, 'bo-a')) t.ok(false, 'LC1 bo-a chạy khi đã mang sang');
    if (goiLenh(l2, 'bo-b')) t.ok(false, 'LC1 bo-b chạy khi đã mang sang');
    const tu = ['bo-a', 'bo-b'].map(c => dongSuite(l2, c)).map((ds, i) => ds.length === 1 && ds[0].run_id === rid1[['bo-a', 'bo-b'][i]] && ds[0].carried_from_round === 1);
    const nTu = tu.filter(Boolean).length;
    t.ok(nTu === 2, 'LC1 dòng SUITE- lượt 2 không mang run_id lượt 1 + carried_from_round 1', JSON.stringify(l2.dong.filter(o => String(o.evalId || '').startsWith('SUITE-'))));
    const bang = dongBang(l2).hang.filter(h => h.loai === 'lenh' && h.trang_thai === 'mang-sang' && h.vong === 1);
    t.ok(bang.length === 2 && ['bo-a', 'bo-b'].every(c => bang.some(h => h.ma === `lenh:${c}`)), 'LC1 bảng điều kiện thiếu hàng lenh mang-sang vòng 1', JSON.stringify(dongBang(l2).hang.filter(h => h.loai === 'lenh')));
    const bc = mangTrongBaoCao(l2.baoCao);
    const nBc = bc ? ['bo-a', 'bo-b'].filter(c => bc.some(x => x.cmd === c && x.carried_from_round === 1)).length : 0;
    t.ok(nBc === 2, 'LC1 prompt tổng hợp không ghép bo-a, bo-b với lượt 1', bc ? JSON.stringify(bc) : 'không thấy mảng LENH SUITE MANG SANG');
    // Lượt 3: anchor = commit lượt 2 chạy trên; lần sửa chỉ đổi docs/ghi2.md.
    sua(d, 'docs/ghi2.md', 'ghi2\n');
    const l3 = await chayLuot(d, { ban, round: 3, co: ['--carry-anchor', l2.sha] });
    if (l3.loi) throw new Error(`lượt 3: ${l3.loi}`);
    const tu3 = ['bo-a', 'bo-b'].map(c => dongSuite(l3, c)).map((ds, i) => ds.length === 1 && ds[0].run_id === rid1[['bo-a', 'bo-b'][i]] && ds[0].carried_from_round === 1);
    const n3 = tu3.filter(Boolean).length;
    const tro2 = l3.dong.some(o => String(o.evalId || '').startsWith('SUITE-') && o.carried_from_round === 2)
      || (mangTrongBaoCao(l3.baoCao) || []).some(x => x.carried_from_round === 2) || mang(l3).some(c => c.fromRound === 2);
    t.ok(n3 === 2 && !tro2, 'LC1 lượt 3 không trỏ về lượt 1 (hoặc có cặp trỏ lượt 2)', JSON.stringify(l3.dong.filter(o => String(o.evalId || '').startsWith('SUITE-'))));
    t.ok(goiLenh(l3, 'bo-a') + goiLenh(l3, 'bo-b') === 0, 'LC1 lượt 3 vẫn gọi bộ test đã mang sang', JSON.stringify(l3.calls));
    const vong = [...new Set(dongSuite(l2, 'bo-a').concat(dongSuite(l2, 'bo-b')).map(o => o.carried_from_round))];
    const vong3 = [...new Set(dongSuite(l3, 'bo-a').concat(dongSuite(l3, 'bo-b')).map(o => o.carried_from_round))];
    tom = `LC1 mang ${nMang}/2 · goi ${goi} · tu luot ${vong.join(',') || '-'} · bang ${bang.length} mang-sang · bao-cao ${nBc}/2 · luot3 tu ${vong3.join(',') || '-'} ${n3}/2`;
  } catch (e) { t.ok(false, `LC1 lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  return { tom, hong: t.hong };
}
if (chon('LC1')) inCa('LC1', await caLC1());

// ── LC2 — AC-2: lần sửa chạm paths của khoá a → a chạy lại, b vẫn mang sang, s4-args nói vì sao ──
async function caLC2(ban = BAN_CAY) {
  const t = boCa();
  let tom = 'LC2 (không chạy được)';
  try {
    const d = dungKho();
    const l1 = await chayLuot(d, { ban, round: 1 });
    if (l1.loi) throw new Error(`lượt 1: ${l1.loi}`);
    const rid1a = (dongSuite(l1, 'bo-a')[0] || {}).run_id;
    sua(d, 'src/a/x.js', 'a\nvat\nsua\n');
    const l2 = await chayLuot(d, { ban, round: 2, co: ['--carry-anchor', l1.sha] });
    if (l2.loi) throw new Error(`lượt 2: ${l2.loi}`);
    const nA = goiLenh(l2, 'bo-a');
    const dA = dongSuite(l2, 'bo-a');
    const aChay = nA === 1 && dA.length === 1 && dA[0].run_id !== rid1a && !('carried_from_round' in dA[0]) && !khoaMang(l2).includes('executors.test.a');
    t.ok(aChay, 'LC2 bo-a mang sang khi lần sửa chạm paths', `goi=${nA} dong=${JSON.stringify(dA)} mang=${JSON.stringify(khoaMang(l2))}`);
    // Đối chứng dương trong cùng lượt: khoá b (paths không chạm) vẫn mang sang.
    const bMang = goiLenh(l2, 'bo-b') === 0 && khoaMang(l2).includes('executors.test.b') && dongSuite(l2, 'bo-b').some(o => o.carried_from_round === 1);
    t.ok(bMang, 'LC2 bo-b không mang sang dù lần sửa không chạm paths của nó', JSON.stringify(mang(l2)));
    const lyDo = String(l2.stderr).split('\n').filter(x => x.includes('executors.test.a không mang sang — lần sửa chạm src/a/x.js'));
    t.ok(lyDo.length === 1, 'LC2 stderr không có đúng một dòng «executors.test.a không mang sang — lần sửa chạm src/a/x.js»', JSON.stringify(String(l2.stderr).split('\n').filter(x => /không mang sang/.test(x))));
    const lyDoB = String(l2.stderr).split('\n').filter(x => x.includes('executors.test.b không mang sang'));
    t.ok(lyDoB.length === 0, 'LC2 stderr có dòng lý do cho khoá b đã mang sang', JSON.stringify(lyDoB));
    tom = `LC2 bo-a chay ${nA} · bo-b ${bMang ? 'mang' : 'chay'} · ly-do ${lyDo.length}`;
  } catch (e) { t.ok(false, `LC2 lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  return { tom, hong: t.hong };
}
if (chon('LC2')) inCa('LC2', await caLC2());

// ── LC3 — AC-3: ma trận mười một ca viết trước, số khẳng định = số phần tử ──
// Mỗi phần tử: cách dựng kho, kết quả lượt 1, lần sửa, cờ lượt 2, và điều đòi: khoá b chạy lại (b nằm ngoài
// carriedSuites + có lời gọi lệnh của b) hay mang sang cả hai (đối chứng dương), và dòng lý do nêu khoá b có/không.
const KHAI_RONG = ['executors.test.a **', 'executors.test.b **'];
const MA_TRAN = [
  { ca: 'a', mo: 'khoá b không có dòng suite_paths', kho: { khai: ['executors.test.a src/a/**'] },
    sua: d => sua(d, 'docs/ghi.md', 'ghi\nsua\n'), doi: 'chay', lyDo: false },
  { ca: 'b', mo: 'SUITE- của bo-b lượt 1 mã 1', ketQua1: { 'bo-b': DO },
    sua: d => sua(d, 'docs/ghi.md', 'ghi\nsua\n'), doi: 'chay', lyDo: true },
  { ca: 'c', mo: 'lượt 1 bo-b cannot_run', ketQua1: { 'bo-b': KHONG_CHAY },
    sua: d => sua(d, 'docs/ghi.md', 'ghi\nsua\n'), doi: 'chay', lyDo: true },
  { ca: 'd', mo: 'lệnh của khoá b đổi thành bo-b2', lenhB2: 'bo-b2',
    sua: d => sua(d, '_acceptance/config.yaml', cauHinh({ lenhB: 'bo-b2' })), doi: 'chay', lyDo: true },
  { ca: 'e', mo: 'lần sửa đổi _acceptance/config.yaml',
    sua: d => sua(d, '_acceptance/config.yaml', cauHinh({ them: '# them mot dong' })), doi: 'chay', lyDo: true },
  { ca: 'f', mo: 'cây còn tệp chưa commit src/c.js',
    sua: d => { sua(d, 'docs/ghi.md', 'ghi\nsua\n'); sua(d, 'src/c.js', 'c\n', false); }, doi: 'chay', lyDo: true, thongDiep: 'LC3 khoá b mang sang khi cây bẩn' },
  { ca: 'g', mo: 'lượt 2 chạy --no-carry', co2: ['--no-carry'],
    sua: d => sua(d, 'docs/ghi.md', 'ghi\nsua\n'), doi: 'chay', lyDo: true },
  { ca: 'h', mo: 'dòng lượt 1 mang hai sha khác nhau',
    sua: d => {
      const p = path.join(d, '_acceptance', 'demo', 'run-log.jsonl');
      const ds = readFileSync(p, 'utf8').split('\n').filter(Boolean).map(s => JSON.parse(s));
      const i = ds.findIndex(o => o.evalId === 'E1');
      ds[i] = { ...ds[i], sha: '0'.repeat(40) };
      writeFileSync(p, ds.map(o => JSON.stringify(o)).join('\n') + '\n');
      sua(d, 'docs/ghi.md', 'ghi\nsua\n');
    }, doi: 'chay', lyDo: true },
  { ca: 'i', mo: 'cả hai khoá khai ** và lần sửa đổi _acceptance/demo/evals.yaml', kho: { khai: KHAI_RONG },
    sua: d => sua(d, '_acceptance/demo/evals.yaml', EVALS + '# sua evals\n'), doi: 'chay', lyDo: true, thongDiep: 'LC3 khoá b mang sang khi hồ sơ đổi' },
  { ca: 'j', mo: 'cả hai khoá khai ** và lần sửa chỉ là run-log.jsonl + evidence-report.md', kho: { khai: KHAI_RONG },
    sua: () => {}, doi: 'mang', lyDo: false },
  { ca: 'k', mo: 'cả hai khoá khai ** và evals.yaml sửa mà chưa commit', kho: { khai: KHAI_RONG },
    sua: d => sua(d, '_acceptance/demo/evals.yaml', EVALS + '# sua evals chua commit\n', false), doi: 'chay', lyDo: true, thongDiep: 'LC3 khoá b mang sang khi cây bẩn' },
];

async function caLC3(ban = BAN_CAY) {
  const t = boCa();
  let nChay = 0, nMang = 0, nLyDo = 0, imA = false;
  const nChayCan = MA_TRAN.filter(c => c.doi === 'chay').length;
  const nLyDoCan = MA_TRAN.filter(c => c.lyDo).length;
  for (const c of MA_TRAN) {
    try {
      const d = dungKho(c.kho || {});
      const l1 = await chayLuot(d, { ban, round: 1, ketQua: c.ketQua1 || {} });
      if (l1.loi) throw new Error(`lượt 1: ${l1.loi}`);
      c.sua(d);
      const l2 = await chayLuot(d, { ban, round: 2, co: c.co2 || ['--carry-anchor', l1.sha] });
      if (l2.loi) throw new Error(`lượt 2: ${l2.loi}`);
      const lenhB = c.lenhB2 || 'bo-b';
      const dongErr = String(l2.stderr).split('\n');
      // Đối chứng dương của mọi ca: lượt 1 thật sự gọi bo-b, và stderr của lượt 2 được đọc (dòng vùng vật luôn có).
      const doiChung = goiLenh(l1, 'bo-b') === 1 && dongErr.some(x => x.startsWith('s4-args: vùng vật'));
      const coLyDoB = dongErr.filter(x => x.startsWith('s4-args: executors.test.b không mang sang — ')).length === 1;
      const neuB = dongErr.some(x => x.includes('executors.test.b'));
      let dat;
      let chiTiet = `goi ${lenhB}=${goiLenh(l2, lenhB)} mang=${JSON.stringify(khoaMang(l2))} ly-do=${JSON.stringify(dongErr.filter(x => /không mang sang/.test(x)))}`;
      if (c.doi === 'chay') {
        const chay = goiLenh(l2, lenhB) === 1 && !khoaMang(l2).includes('executors.test.b');
        if (chay) nChay += 1;
        const lyDoDung = c.lyDo ? coLyDoB : !neuB;
        if (c.lyDo && coLyDoB) nLyDo += 1;
        if (c.ca === 'a') imA = !neuB;
        dat = doiChung && chay && lyDoDung;
        if (!chay && c.thongDiep) chiTiet = `${c.thongDiep} — ${chiTiet}`;
      } else {
        const ca2 = goiLenh(l2, 'bo-a') + goiLenh(l2, 'bo-b') === 0 && khoaMang(l2).join(',') === 'executors.test.a,executors.test.b';
        if (ca2) nMang += 2;
        dat = doiChung && ca2 && !neuB;
      }
      t.ok(dat, `LC3 (${c.ca}) ${c.mo}: sai`, chiTiet);
    } catch (e) { t.ok(false, `LC3 (${c.ca}) lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  }
  return { tom: `LC3 ma-tran ${MA_TRAN.length} · chay-lai ${nChay}/${nChayCan} · doi-chung mang ${nMang}/2 · ly-do ${nLyDo}/${nLyDoCan} · khong-khai ${imA ? 'im' : 'noi'}`, hong: t.hong };
}
if (chon('LC3')) inCa('LC3', await caLC3());

// ── LC4 — AC-4: khoá suites_after_evals bật, lệnh eval do-2 đỏ → REJECT, không lời gọi bộ test nào ──
const EVALS_HAI = [
  'schema_version: 1', 'feature_slug: demo', 'evals:',
  '  - id: E1', '    criterion: AC-1', '    executor: script', '    cmd: config:executors.script.e1', '    expected: ok',
  '  - id: E2', '    criterion: AC-2', '    executor: script', '    cmd: config:executors.script.e2', '    expected: ok', '',
].join('\n');
const KHO_SAU_EVAL = { khai: [], evals: EVALS_HAI, them: '  suites_after_evals: true' };
const BO_TEST = ['bo-a', 'bo-b'];
const DO_EVAL = ['do-1', 'do-2'];

async function caLC4(ban = BAN_CAY) {
  const t = boCa();
  let tom = 'LC4 (không chạy được)';
  try {
    const d = dungKho(KHO_SAU_EVAL);
    const l1 = await chayLuot(d, { ban, round: 1, ketQua: { 'do-2': DO } });
    if (l1.loi) throw new Error(`lượt 1: ${l1.loi}`);
    // Đối chứng dương: hai lệnh eval thật sự chạy (đỏ đến từ một lời gọi có thật), và args mang khoá.
    t.ok(goiLenh(l1, 'do-1') === 1 && goiLenh(l1, 'do-2') === 1, 'LC4 doi-chung: lượt không gọi đủ do-1, do-2', JSON.stringify(l1.calls));
    t.ok(l1.args.suitesAfterEvals === true, 'LC4 args không mang suitesAfterEvals: true', JSON.stringify(Object.keys(l1.args)));
    const verdict = l1.result.verdict;
    t.ok(verdict === 'REJECT', 'LC4 verdict không phải REJECT', verdict);
    const goi = BO_TEST.reduce((n, c) => n + goiLenh(l1, c), 0);
    t.ok(goi === 0, 'LC4 bộ test chạy khi eval đỏ', JSON.stringify(l1.calls.filter(x => x.startsWith('machine:'))));
    const boQua = l1.dong.filter(o => o.kind === 'suite-bo-qua');
    const bq = boQua[0] || {};
    const lenhBq = Array.isArray(bq.lenh) ? [...bq.lenh].sort() : [];
    t.ok(boQua.length === 1 && bq.ly_do === 'eval-do' && lenhBq.join(',') === BO_TEST.join(',') && bq.round === 1 && typeof bq.ts === 'string',
      'LC4 run-log không có đúng một dòng suite-bo-qua (ly_do eval-do, lenh = bo-a, bo-b)', JSON.stringify(boQua));
    const evalsDo = Array.isArray(bq.evals_do) ? bq.evals_do : [];
    t.ok(evalsDo.join(',') === 'E2', 'LC4 evals_do không đúng [E2]', JSON.stringify(bq.evals_do));
    const hang = dongBang(l1).hang.filter(h => h.loai === 'lenh' && h.trang_thai === 'khong-chay' && String(h.ly_do || '').includes('E2'));
    t.ok(hang.length === 2 && BO_TEST.every(c => hang.some(h => h.ma === `lenh:${c}`)), 'LC4 bảng điều kiện thiếu hai hàng lenh khong-chay nêu E2', JSON.stringify(dongBang(l1).hang.filter(h => h.loai === 'lenh')));
    t.ok(!(l1.result.blocked || []).length, 'LC4 lệnh bộ test bỏ qua bị đếm là BLOCKED thiếu kết quả', JSON.stringify(l1.result.blocked));
    tom = `LC4 ${verdict} · goi-bo-test ${goi} · bo-qua ${boQua.length} · evals_do ${evalsDo.join(',') || '-'} · bang khong-chay ${hang.length}`;
  } catch (e) { t.ok(false, `LC4 lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  return { tom, hong: t.hong };
}
if (chon('LC4')) inCa('LC4', await caLC4());

// ── LC5 — AC-5: (a) mọi eval xanh → bộ test bắt đầu sau khi mọi lệnh eval kết thúc · (b) do-2 cannot_run → bộ test
// vẫn chạy, BLOCKED · (c) khoá vắng, do-2 đỏ → bộ test chồng lên nhánh eval (hành vi cũ — đối chứng của phép so thứ tự) ──
const viTri = (ev, cmd, loai) => ev.findIndex(e => e.cmd === cmd && e.ev === loai);
async function caLC5(ban = BAN_CAY) {
  const t = boCa();
  let tom = 'LC5 (không chạy được)';
  try {
    // (a)
    const da = dungKho(KHO_SAU_EVAL);
    const la = await chayLuot(da, { ban, round: 1, suKien: [] });
    if (la.loi) throw new Error(`(a): ${la.loi}`);
    const ketThucEval = Math.max(...DO_EVAL.map(c => viTri(la.suKien, c, 'end')));
    const evalDuHai = DO_EVAL.every(c => viTri(la.suKien, c, 'start') !== -1 && viTri(la.suKien, c, 'end') !== -1);
    const sauEval = BO_TEST.filter(c => { const s = viTri(la.suKien, c, 'start'); return evalDuHai && s !== -1 && s > ketThucEval; }).length;
    t.ok(sauEval === 2, 'LC5 (a) bộ test bắt đầu trước khi nhánh eval xong', JSON.stringify(la.suKien));
    t.ok(la.result.verdict === 'PASS', 'LC5 (a) verdict không phải PASS', la.result.verdict);
    // (b)
    const db = dungKho(KHO_SAU_EVAL);
    const lb = await chayLuot(db, { ban, round: 1, ketQua: { 'do-2': KHONG_CHAY } });
    if (lb.loi) throw new Error(`(b): ${lb.loi}`);
    const bChay = BO_TEST.every(c => goiLenh(lb, c) === 1);
    t.ok(bChay, 'LC5 (b) bộ test không chạy khi eval chỉ cannot_run', JSON.stringify(lb.calls.filter(x => x.startsWith('machine:'))));
    t.ok(lb.result.verdict === 'BLOCKED', 'LC5 (b) verdict không phải BLOCKED', lb.result.verdict);
    t.ok(!lb.dong.some(o => o.kind === 'suite-bo-qua'), 'LC5 (b) có dòng suite-bo-qua khi không eval nào đỏ', JSON.stringify(lb.dong.filter(o => o.kind === 'suite-bo-qua')));
    // (c) khoá khai false — hành vi cũ: chuỗi bộ test mở cùng lúc nhánh eval (hồ sơ luot-cham-chi-sinh-khi-vat-doi: vắng
    // nay = bật, nên đối chứng khai tắt tường minh).
    const dc = dungKho({ ...KHO_SAU_EVAL, them: '  suites_after_evals: false' });
    const lc = await chayLuot(dc, { ban, round: 1, ketQua: { 'do-2': DO }, suKien: [] });
    if (lc.loi) throw new Error(`(c): ${lc.loi}`);
    t.ok(!('suitesAfterEvals' in lc.args), 'LC5 (c) args mang suitesAfterEvals khi khoá vắng', JSON.stringify(lc.args.suitesAfterEvals));
    const cChay = BO_TEST.every(c => goiLenh(lc, c) === 1);
    const ketThucDo2 = viTri(lc.suKien, 'do-2', 'end');
    const chong = BO_TEST.filter(c => { const s = viTri(lc.suKien, c, 'start'); return s !== -1 && ketThucDo2 !== -1 && s < ketThucDo2; }).length;
    t.ok(cChay && chong >= 1, 'LC5 (c) khoá vắng mà bộ test không chồng lên nhánh eval (phép so thứ tự không phân biệt được)', JSON.stringify(lc.suKien));
    tom = `LC5 xanh: sau-eval ${sauEval}/2 · ${la.result.verdict} · cannot-run: bo-test ${bChay ? 'chay' : 'khong'} · ${lb.result.verdict} · tat: chong ${chong >= 1 ? '1+' : '0'}`;
  } catch (e) { t.ok(false, `LC5 lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  return { tom, hong: t.hong };
}
if (chon('LC5')) inCa('LC5', await caLC5());

// ── LC6 — AC-6: eval E3 khai carry_inputs [rang/dau-vao.txt, git:<sha goc>] và paths ["**"] → lượt 2, 3 mang sang theo
// băm (paths luôn chạm nên mang sang theo paths là không thể); tám biến thể viết trước, mỗi biến thể đúng một lời gọi do-3 ──
const evalsE3 = refs => [
  'schema_version: 1', 'feature_slug: demo', 'evals:',
  '  - id: E1', '    criterion: AC-1', '    executor: script', '    cmd: config:executors.script.e1', '    expected: ok',
  '  - id: E3', '    criterion: AC-3', '    executor: script', '    cmd: config:executors.script.e3', '    expected: ok',
  '    paths: ["**"]', `    carry_inputs: [rang/dau-vao.txt, "${refs}"]`, '',
].join('\n');
// Kho của LC6: evals.yaml ghi SAU commit đầu để khai được sha của chính commit ấy (hoặc ref khác do biến thể chọn).
const khoLC6 = (ref = goc => `git:${goc}`, them = () => {}) => dungKho({
  khai: [], tep: { 'rang/dau-vao.txt': 'dau vao co dinh\n' },
  sauGoc: (d, goc) => { them(d, goc); writeFileSync(path.join(d, '_acceptance', 'demo', 'evals.yaml'), evalsE3(ref(goc))); },
});
const dongEval = (l, id) => l.dong.filter(o => o.evalId === id && !o.kind);
const BIEN_THE_LC6 = [
  { ca: 'a', mo: 'đổi một byte rang/dau-vao.txt', thongDiep: 'LC6 do-3 mang sang khi đầu vào đổi',
    sua: d => sua(d, 'rang/dau-vao.txt', 'dau vao co dinH\n') },
  { ca: 'b', mo: 'đổi ref thành git:HEAD',
    sua: d => sua(d, '_acceptance/demo/evals.yaml', evalsE3('git:HEAD')) },
  { ca: 'c', mo: 'đổi chữ tiêu chí AC-3 trong hợp đồng',
    sua: d => sua(d, '_acceptance/demo/contract.md', CONTRACT.replace('Given đầu vào cố định', 'Given đầu vào cố định đã đổi')) },
  { ca: 'd', mo: 'lượt 1 E3 mã 1', ketQua1: { 'do-3': DO } },
  { ca: 'e', mo: 'lượt 2 chạy --no-carry', co2: ['--no-carry'] },
  { ca: 'f', mo: 'E3 khai git:nhanh-do, evals.yaml giữ nguyên, nhánh tiến một commit', thongDiep: 'LC6 do-3 mang sang khi ref đổi',
    ref: () => 'git:nhanh-do', them: d => git(d, 'branch', 'nhanh-do'),
    sua: d => {
      const c = git(d, 'commit-tree', git(d, 'rev-parse', 'nhanh-do^{tree}'), '-p', 'nhanh-do', '-m', 'tien');
      git(d, 'update-ref', 'refs/heads/nhanh-do', c);
    } },
  { ca: 'g', mo: 'E3 khai git:khong-co (ref không giải được)', ref: () => 'git:khong-co' },
  { ca: 'h', mo: 'dòng lượt 1 của E3 có ts sớm hơn lượt 2 tám ngày',
    sua: d => {
      const p = path.join(d, '_acceptance', 'demo', 'run-log.jsonl');
      const ds = readFileSync(p, 'utf8').split('\n').filter(Boolean).map(x => JSON.parse(x));
      const cu = new Date(Date.now() - 8 * 24 * 3600 * 1000).toISOString().slice(0, 19) + 'Z';
      writeFileSync(p, ds.map(o => JSON.stringify(o.evalId === 'E3' && !o.kind ? { ...o, ts: cu } : o)).join('\n') + '\n');
      git(d, 'add', '-A'); git(d, 'commit', '-qm', 'luot 1 cu tam ngay');
    } },
];

async function caLC6(ban = BAN_CAY) {
  const t = boCa();
  let tom = 'LC6 (không chạy được)';
  let mang2 = false, mang3 = false, nBienThe = 0, lyDoKhongCo = false, hex = false;
  try {
    const d = khoLC6();
    const l1 = await chayLuot(d, { ban, round: 1 });
    if (l1.loi) throw new Error(`lượt 1: ${l1.loi}`);
    const e3a = (l1.args.evals || []).find(e => e.id === 'E3') || {};
    // Đối chứng dương: lượt 1 thật sự chạy do-3, và args mang băm của E3 (không mang cho E1 — không khai).
    t.ok(goiLenh(l1, 'do-3') === 1, 'LC6 doi-chung: lượt 1 không gọi do-3', JSON.stringify(l1.calls));
    t.ok(!('carryInputsHash' in ((l1.args.evals || []).find(e => e.id === 'E1') || {})), 'LC6 E1 không khai carry_inputs mà args mang carryInputsHash');
    const d1 = dongEval(l1, 'E3');
    hex = d1.length === 1 && /^[0-9a-f]{64}$/.test(String(d1[0].carry_inputs_hash || '')) && d1[0].carry_inputs_hash === e3a.carryInputsHash;
    t.ok(hex, 'LC6 dòng E3 lượt 1 không mang carry_inputs_hash 64 hex bằng băm của args', JSON.stringify({ dong: d1, args: e3a.carryInputsHash }));
    t.ok(!dongEval(l1, 'E1').some(o => 'carry_inputs_hash' in o), 'LC6 dòng E1 mang carry_inputs_hash dù không khai');
    const rid1 = (d1[0] || {}).run_id;
    sua(d, 'src/a/x.js', 'a\nvat\nsua\n');
    const l2 = await chayLuot(d, { ban, round: 2, co: ['--carry-anchor', l1.sha] });
    if (l2.loi) throw new Error(`lượt 2: ${l2.loi}`);
    const d2 = dongEval(l2, 'E3');
    mang2 = goiLenh(l2, 'do-3') === 0 && d2.length === 1 && d2[0].run_id === rid1 && d2[0].carried_from_round === 1;
    t.ok(mang2, 'LC6 lượt 2 không mang E3 sang theo băm', JSON.stringify({ goi: goiLenh(l2, 'do-3'), dong: d2, err: String(l2.stderr).split('\n').filter(x => /E3/.test(x)) }));
    sua(d, 'src/b/y.js', 'b\nsua\n');
    const l3 = await chayLuot(d, { ban, round: 3, co: ['--carry-anchor', l2.sha] });
    if (l3.loi) throw new Error(`lượt 3: ${l3.loi}`);
    const d3 = dongEval(l3, 'E3');
    mang3 = goiLenh(l3, 'do-3') === 0 && d3.length === 1 && d3[0].run_id === rid1 && d3[0].carried_from_round === 1;
    t.ok(mang3, 'LC6 lượt 3 không mang E3 từ lượt 1', JSON.stringify({ goi: goiLenh(l3, 'do-3'), dong: d3 }));
  } catch (e) { t.ok(false, `LC6 lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  for (const b of BIEN_THE_LC6) {
    try {
      const d = khoLC6(b.ref, b.them);
      const l1 = await chayLuot(d, { ban, round: 1, ketQua: b.ketQua1 || {} });
      if (l1.loi) throw new Error(`lượt 1: ${l1.loi}`);
      sua(d, 'src/a/x.js', 'a\nvat\nsua\n');
      if (b.sua) b.sua(d);
      const l2 = await chayLuot(d, { ban, round: 2, co: b.co2 || ['--carry-anchor', l1.sha] });
      if (l2.loi) throw new Error(`lượt 2: ${l2.loi}`);
      const n = goiLenh(l2, 'do-3');
      const dat = goiLenh(l1, 'do-3') === 1 && n === 1;
      if (dat) nBienThe += 1;
      if (b.ca === 'g') {
        lyDoKhongCo = String(l2.stderr).split('\n').some(x => x.startsWith('s4-args: E3 không mang sang — ') && x.includes('khong-co'));
        t.ok(lyDoKhongCo, 'LC6 (g) stderr không có dòng lý do nêu khong-co', JSON.stringify(String(l2.stderr).split('\n').filter(x => /không mang sang/.test(x))));
      }
      t.ok(dat, b.thongDiep && n === 0 ? b.thongDiep : `LC6 (${b.ca}) ${b.mo}: sai`, `lượt 1 goi=${goiLenh(l1, 'do-3')} lượt 2 goi=${n}`);
    } catch (e) { t.ok(false, `LC6 (${b.ca}) lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  }
  tom = `LC6 luot2 ${mang2 ? 'mang' : 'chay'} · luot3 ${mang3 ? 'mang tu 1' : 'chay'} · bien the chay ${nBienThe}/${BIEN_THE_LC6.length} · ly-do ${lyDoKhongCo ? 'khong-co' : 'vang'} · bam ${hex ? '64hex' : 'sai'}`;
  return { tom, hong: t.hong };
}
if (chon('LC6')) inCa('LC6', await caLC6());

// ── LC7 — AC-7: kho không khai gì → args và lượt chấm giống commit gốc vòng từng byte ──
// Bản gốc vòng = `git archive <merge-base> plugins` trọn thư mục vào thư mục tạm (không chép danh sách tệp tay); s4-args
// của nó chạy với `--ag-root` = acceptance-gate CỦA CHÍNH bản archive. Hai bản sinh args trên CÙNG trạng thái kho, mỗi bản
// chạy workflow của nó với cùng tác tử giả; chỉ lượt của bản cây được ghi vào kho (lượt kế đọc cùng một run-log).
// Trường mang giờ chạy bị bỏ trước khi so: `invokedAt`, `cayChup` (AC-7) và `generated_at` — s4-args đặt nó bằng chính
// `invokedAt` (cùng một giá trị giờ, cùng tinh thần «trường mang giờ chạy»; hợp đồng chỉ nêu hai trường).
const TRUONG_GIO = ['invokedAt', 'cayChup', 'generated_at'];
function mergeBase() {
  for (const nhanh of ['origin/main', 'main']) {
    try { return git(KIT, 'merge-base', 'HEAD', nhanh); } catch { /* thử nhánh kế */ }
  }
  throw new Error('không tìm được merge-base của HEAD với origin/main hay main');
}
function dungBanGoc() {
  const sha = mergeBase();
  const goc = path.join(TMP, 'ban-goc');
  mkdirSync(goc, { recursive: true });
  execFileSync('sh', ['-c', 'git -C "$1" archive "$2" plugins | tar -x -C "$3"', 'sh', KIT, sha, goc]);
  const p = path.join(goc, 'plugins');
  return { sha, plugins: p, ban: { s4: path.join(p, 'feature-loop', 'scripts', 's4-args.mjs'), ag: path.join(p, 'acceptance-gate'), wf: path.join(p, 'feature-loop', 'workflows', 'acceptance-verify.js'), src: undefined } };
}
// Thay đường gốc `plugins/` của bản dựng (cả dạng realpath — s4-args realpath --ag-root) bằng cùng một nhãn, bỏ trường giờ.
function chuanArgs(text, pluginsDir) {
  let t = text;
  for (const g of [...new Set([realpathSync(pluginsDir), pluginsDir])]) t = t.split(g).join('<PLUGINS>');
  const o = JSON.parse(t);
  for (const k of TRUONG_GIO) delete o[k];
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi (AC-3): nhãn nguồn nhánh chính `fallback` đổi tên thành `cuc-bo` (ref cục bộ) —
  // cùng một nhánh, cùng một mốc; bản gốc vòng còn tên cũ nên so theo tên mới.
  if (o.mainBranchInfo && o.mainBranchInfo.source === 'fallback') o.mainBranchInfo = { ...o.mainBranchInfo, source: 'cuc-bo' };
  return JSON.stringify(o, null, 2);
}
const khoaLech = (a, b) => {
  const x = JSON.parse(a), y = JSON.parse(b);
  return [...new Set([...Object.keys(x), ...Object.keys(y)])].filter(k => JSON.stringify(x[k]) !== JSON.stringify(y[k]));
};
// Dòng run-log so sau khi thay giờ lượt (ts = invokedAt của chính args) bằng nhãn.
const chuanDong = (runLog, gio) => (runLog || []).map(s => s.split(gio).join('<GIO>'));

async function caLC7() {
  const t = boCa();
  let tom = 'LC7 (không chạy được)';
  let doiChung = 'LC7 doi-chung (không chạy)';
  const bang = { args: true, nhan: true, runlog: true, verdict: true };
  try {
    const goc = dungBanGoc();
    const runLogTheoCa = {};
    for (const [ten, ketQua] of [['xanh', {}], ['do', { 'do-2': DO }]]) {
      const d = dungKho({ khai: [], evals: EVALS_HAI });
      let anchor = null;
      for (const round of [1, 2]) {
        if (round === 2) sua(d, 'docs/ghi.md', 'ghi\nsua\n');
        const co = anchor ? ['--carry-anchor', anchor] : [];
        const aCay = sinhArgs(d, { round, co });
        const aGoc = sinhArgs(d, { round, co, ban: goc.ban });
        if (aCay.loi || aGoc.loi) throw new Error(`${ten} lượt ${round}: ${aCay.loi || aGoc.loi}`);
        const cCay = chuanArgs(aCay.text, path.join(KIT, 'plugins'));
        const cGoc = chuanArgs(aGoc.text, goc.plugins);
        const lech = khoaLech(cCay, cGoc);
        if (!t.ok(cCay === cGoc, `LC7 args lệch (${ten}, lượt ${round})`, `khoá lệch: ${lech.join(', ') || '(chỉ thứ tự/định dạng)'}`)) bang.args = false;
        // Đối chứng của phép so args (một lần): tiêm một khoá lạ vào args bản cây → phép so phải thấy đúng MỘT khoá lệch.
        if (ten === 'xanh' && round === 1) {
          const tiem = JSON.stringify({ ...JSON.parse(cCay), khoaLaTiem: 1 }, null, 2);
          const n = tiem === cGoc ? 0 : khoaLech(tiem, cGoc).length;
          doiChung = `LC7 doi-chung lech ${n}`;
          t.ok(n === 1, 'LC7 phép so args không phân biệt được args có khoá lạ', doiChung);
        }
        const sha = git(d, 'rev-parse', 'HEAD');
        const rCay = await chayWf(aCay.args, { ketQua });
        const rGoc = await chayWf(aGoc.args, { ketQua, ban: goc.ban });
        if (!t.ok(JSON.stringify(rCay.calls) === JSON.stringify(rGoc.calls), `LC7 dãy nhãn lời gọi lệch (${ten}, lượt ${round})`, `${JSON.stringify(rCay.calls)} ≠ ${JSON.stringify(rGoc.calls)}`)) bang.nhan = false;
        const dCay = chuanDong(rCay.result.runLog, aCay.args.invokedAt);
        const dGoc = chuanDong(rGoc.result.runLog, aGoc.args.invokedAt);
        if (!t.ok(dCay.length > 0 && JSON.stringify(dCay) === JSON.stringify(dGoc), `LC7 dòng run-log lệch (${ten}, lượt ${round})`, dCay.filter((x, i) => x !== dGoc[i]).slice(0, 2).join(' | ') || `số dòng ${dCay.length}/${dGoc.length}`)) bang.runlog = false;
        if (!t.ok(rCay.result.verdict === rGoc.result.verdict, `LC7 verdict lệch (${ten}, lượt ${round})`, `${rCay.result.verdict} ≠ ${rGoc.result.verdict}`)) bang.verdict = false;
        (runLogTheoCa[ten] = runLogTheoCa[ten] || []).push(...dCay);
        ghiLuot(d, round, rCay.result);
        if (round === 1) { anchor = sha; t.ok(rCay.result.verdict === (ten === 'xanh' ? 'PASS' : 'REJECT'), `LC7 doi-chung: verdict lượt 1 ca ${ten} không như mong`, rCay.result.verdict); }
      }
    }
    // Đối chứng của phép so run-log: hai ca (xanh, đỏ) phải cho run-log khác nhau — phép so phân biệt được hai lượt khác.
    t.ok(JSON.stringify(runLogTheoCa.xanh) !== JSON.stringify(runLogTheoCa.do), 'LC7 doi-chung: run-log ca xanh và ca đỏ giống nhau — phép so run-log không phân biệt được');
    const b = k => (bang[k] ? 'bang' : 'lech');
    tom = `LC7 args ${b('args')} · nhan ${b('nhan')} · runlog ${b('runlog')} · verdict ${b('verdict')} (xanh, do)\n${doiChung}`;
  } catch (e) { t.ok(false, `LC7 lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  return { tom, hong: t.hong };
}
if (chon('LC7')) inCa('LC7', await caLC7());

// ── LC8 — AC-8: chiều đỏ của LC1–LC6 — bảy kim tiêm, mỗi kim đỏ đúng thông điệp ghim ──
// Kim script dựng trên bản sao TRỌN thư mục `plugins/feature-loop` (scripts + workflows + skills cạnh nhau: s4-args rút
// khối marker từ workflow cùng gói, carry-plan rút RUN-ID-HINH từ đó) trong thư mục tạm — không ghi đè tệp thật. Kim
// workflow đi qua `srcOverride` của harness (bản sao trong bộ nhớ). Mỗi kim khớp ĐÚNG MỘT lần trong nguồn trước khi tin
// màu đỏ: kim không khớp thì bản «tiêm» là bản lành và màu đỏ (nếu có) không nói gì về vật.
const GOI_FL = path.join(KIT, 'plugins', 'feature-loop');
const KIM = [
  { ca: 'a', tep: 'scripts/carry-plan.mjs', do: () => caLC2, ghim: 'LC2 bo-a mang sang khi lần sửa chạm paths',
    tim: 'const cham = lanSua.find(f => res.some(r => r.test(f)));', thay: 'const cham = undefined;' },
  { ca: 'b', tep: 'workflows/acceptance-verify.js', do: () => caLC1, ghim: 'LC1 bo-a chạy khi đã mang sang',
    tim: '  if (SUITE_MANG.has(cmd)) continue // H2a: khoá mang sang — lệnh không chạy lượt này\n', thay: '' },
  { ca: 'c', tep: 'workflows/acceptance-verify.js', do: () => caLC4, ghim: 'LC4 bộ test chạy khi eval đỏ',
    tim: '? parallel(nhanhSongSong()).then(async ss => [ss, await chuoiTuanTu(ss)])', thay: '? Promise.all([parallel(nhanhSongSong()), chuoiTuanTu(null)])' },
  { ca: 'd', tep: 'scripts/s4-args.mjs', do: () => caLC6, ghim: 'LC6 do-3 mang sang khi đầu vào đổi',
    tim: 'tep: tep.map((f, i) => `${f}\\t${blob[i]}`), refs,', thay: 'tep: tep.map(f => f), refs,' },
  { ca: 'e', tep: 'scripts/s4-args.mjs', do: () => caLC3, ghim: 'LC3 khoá b mang sang khi hồ sơ đổi',
    tim: 'const laTepLanGhi = f => TEP_LAN_GHI.some(t => f === `_acceptance/${flags.slug}/${t}`);', thay: 'const laTepLanGhi = f => f.startsWith(`_acceptance/${flags.slug}/`);' },
  { ca: 'f', tep: 'scripts/carry-plan.mjs', do: () => caLC3, ghim: 'LC3 khoá b mang sang khi cây bẩn',
    tim: '    if (tepBan.length) { bo(s, true, `cây có thay đổi chưa commit: ${tepBan.join(\', \')}`); continue; }\n', thay: '' },
  { ca: 'g', tep: 'scripts/carry-plan.mjs', do: () => caLC6, ghim: 'LC6 do-3 mang sang khi ref đổi',
    tim: '[...tep].sort(), [...refs].sort()]', thay: '[...tep].sort(), []]' },
];
const soLan = (src, kim) => src.split(kim).length - 1;
// Bản sao trọn gói feature-loop; `sua` (tuỳ chọn) đổi một tệp script của bản sao. Workflow của bản dựng luôn đi qua
// srcOverride (nội dung đọc từ bản sao), nên bản chưa tiêm đi CÙNG hai đường nạp với bản tiêm.
function dungBanSao(ten, sua) {
  const goi = path.join(TMP, `ban-sao-${ten}`, 'plugins', 'feature-loop');
  cpSync(GOI_FL, goi, { recursive: true });
  if (sua) { const f = path.join(goi, sua.tep); writeFileSync(f, readFileSync(f, 'utf8').replace(sua.tim, () => sua.thay)); }
  const wf = path.join(goi, 'workflows', 'acceptance-verify.js');
  return { s4: path.join(goi, 'scripts', 's4-args.mjs'), ag: AG, wf, src: readFileSync(wf, 'utf8') };
}

async function caLC8() {
  const t = boCa();
  let tom = 'LC8 (không chạy được)';
  try {
    // Bản chưa tiêm: mọi phép đo LC1–LC6 xanh trên bản sao (đối chứng dương của cả bảy kim).
    const lanh = dungBanSao('lanh');
    const doLanh = [];
    for (const [ma, f] of [['LC1', caLC1], ['LC2', caLC2], ['LC3', caLC3], ['LC4', caLC4], ['LC5', caLC5], ['LC6', caLC6]]) {
      const r = await f(lanh);
      if (r.hong.length) doLanh.push(`${ma}: ${r.hong[0]}`);
    }
    t.ok(!doLanh.length, 'LC8 bản chưa tiêm không xanh', doLanh.join(' | '));
    let motLan = 0;
    const mau = [];
    for (const k of KIM) {
      const goc = readFileSync(path.join(GOI_FL, k.tep), 'utf8');
      const n = soLan(goc, k.tim);
      if (!t.ok(n === 1, `LC8 (${k.ca}) kim khớp ${n} lần trong ${k.tep} (phải đúng 1)`)) { mau.push(`(${k.ca}) kim`); continue; }
      motLan += 1;
      const laWf = k.tep.startsWith('workflows/');
      const ban = laWf ? { ...dungBanSao(`kim-${k.ca}`), src: goc.replace(k.tim, () => k.thay) } : dungBanSao(`kim-${k.ca}`, k);
      // Bản tiêm phải KHÁC bản lành ở đúng tệp bị tiêm — không thì «đỏ» là của thứ khác.
      const tiem = laWf ? ban.src : readFileSync(path.join(path.dirname(path.dirname(ban.s4)), k.tep), 'utf8');
      t.ok(tiem !== goc && soLan(tiem, k.tim) === 0, `LC8 (${k.ca}) bản tiêm không đổi ${k.tep}`);
      const r = await k.do()(ban);
      const dung = r.hong.some(h => h.includes(k.ghim));
      t.ok(dung, `LC8 (${k.ca}) không đỏ với «${k.ghim}»`, r.hong.length ? `đỏ với: ${r.hong.slice(0, 2).join(' | ')}` : 'bản tiêm XANH');
      mau.push(`(${k.ca}) ${dung ? 'do' : (r.hong.length ? 'do-sai-thong-diep' : 'xanh')}`);
    }
    tom = `LC8 nguyen-ven ${doLanh.length ? 'do' : 'xanh'} · kim ${motLan}/${KIM.length} mot-lan · ${mau.join(' · ')}`;
  } catch (e) { t.ok(false, `LC8 lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  return { tom, hong: t.hong };
}
if (chon('LC8')) inCa('LC8', await caLC8());

rmSync(TMP, { recursive: true, force: true });
process.exit(CA_DO ? 1 : 0);
