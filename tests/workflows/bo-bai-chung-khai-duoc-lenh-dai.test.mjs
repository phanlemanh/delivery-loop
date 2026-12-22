// bo-bai-chung-khai-duoc-lenh-dai.test.mjs — ca đo của hồ sơ bo-bai-chung-khai-duoc-lenh-dai (tên phép kiểm = tên AC).
//
// Khoá `feature_loop.suite_long_running` («<khoá bộ test> <phút>»): bên VIẾT là s4-args.mjs THẬT chạy trên kho git mẫu do
// mã dựng trong lượt; bên ĐỌC là acceptance-verify.js THẬT nạp qua harness với tác tử giả. Chọn phần bằng biến
// BBC_AC=AC-1,AC-4 — vắng thì chạy mọi phần. Mỗi phép kiểm in «PASS: <tên>» / «FAIL: <tên>»; rang/chay.sh của hồ sơ đòi
// từng tên ghim có dòng PASS và không dòng FAIL nào.
//
// Chiều đỏ: kim bên viết tiêm trên BẢN SAO TRỌN plugins/feature-loop (s4-args rút khối LONG-RUNNING-RANGE từ workflow cùng
// gói); kim bên đọc đi qua srcOverride của harness. Mỗi kim phải khớp ĐÚNG MỘT lần trong nguồn thật trước khi tin màu đỏ.
// Gốc vòng = commit 65b4ce4a1 (đỉnh nhánh chính lúc mở vòng): `git archive` trọn plugins/ cho bên viết, `git show` cho bên
// đọc — không lấy được commit ấy thì phép kiểm ĐỎ với tên hạ tầng. Mọi đường dẫn suy từ vị trí tệp này.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, readFileSync, existsSync, cpSync, appendFileSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { runWorkflow, check, summary, TOOL_KILL_RULE_LINES } from './harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..');
const FL = path.join(KIT, 'plugins', 'feature-loop');
const AG = path.join(KIT, 'plugins', 'acceptance-gate');
const S4 = path.join(FL, 'scripts', 's4-args.mjs');
const WF = path.join(FL, 'workflows', 'acceptance-verify.js');
const SRC = readFileSync(WF, 'utf8');
const S4SRC = readFileSync(S4, 'utf8');
const GOC_VONG = '65b4ce4a1';
const VC = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
const KHOA = 'feature_loop.suite_long_running';

const CHON = process.env.BBC_AC ? new Set(process.env.BBC_AC.split(',').map(s => s.trim()).filter(Boolean)) : null;
const chon = ac => !CHON || CHON.has(ac);
const TMP = mkdtempSync(path.join(tmpdir(), 'bbc-'));
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const soLan = (hay, kim) => hay.split(kim).length - 1;
const rid = () => Math.random().toString(36).slice(2);

// ── bên viết: kho mẫu + chạy s4-args ───────────────────────────────────────
// Ba khoá bộ test (a, e2e, b) — thứ tự khai a, e2e, b. `ci` = dòng suites_from_ci, `paths` = dòng suite_paths, `slr` = dòng
// suite_long_running (vắng → không có khoá). `lenh` đổi lệnh của từng khoá (hàng hai khoá một lệnh).
function cauHinh({ slr = null, ci = null, paths = null, lenh = {} } = {}) {
  const L = { a: 'bo-a', e2e: 'bo-e2e', b: 'bo-b', ...lenh };
  return [
    'schema_version: 1', 'executors:', '  test:', `    a: "${L.a}"`, `    e2e: "${L.e2e}"`, `    b: "${L.b}"`,
    '  script:', '    e1: "do-1"',
    'feature_loop:', '  suite_keys:', '    - executors.test.a', '    - executors.test.e2e', '    - executors.test.b',
    // Hồ sơ luot-cham-chi-sinh-khi-vat-doi: suites_after_evals vắng nay = bật — kho mẫu khai tắt tường minh để «vắng»
    // của ca này chỉ là vắng suite_long_running.
    '  suites_after_evals: false',
    ...(paths ? ['  suite_paths:', ...paths.map(k => `    - "${k}"`)] : []),
    ...(ci ? ['  suites_from_ci:', ...ci.map(k => `    - "${k}"`)] : []),
    ...(slr ? ['  suite_long_running:', ...slr.map(k => `    - "${k}"`)] : []),
    '',
  ].join('\n');
}
const EVALS = ['schema_version: 1', 'feature_slug: demo', 'evals:',
  '  - id: E1', '    criterion: AC-1', '    executor: script', '    cmd: config:executors.script.e1', '    expected: ok', ''].join('\n');
const CONTRACT = ['---', 'schema_version: 1', 'slug: demo', 'risk_tier: T2', 'status: implemented', '---', '',
  '# Acceptance Contract: demo', '', '## Criteria', '', '- AC-1: Given kho mẫu, When chạy, Then xanh.', ''].join('\n');
function dungKho(opt = {}) {
  const d = path.join(TMP, 'k-' + rid());
  mkdirSync(path.join(d, '_acceptance', 'demo'), { recursive: true });
  for (const t of ['src/a', 'src/b', 'src/e2e']) mkdirSync(path.join(d, t), { recursive: true });
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  writeFileSync(path.join(d, '_acceptance', 'config.yaml'), cauHinh(opt));
  writeFileSync(path.join(d, '_acceptance', 'demo', 'evals.yaml'), EVALS);
  writeFileSync(path.join(d, '_acceptance', 'demo', 'contract.md'), CONTRACT);
  for (const t of ['src/a/x.js', 'src/b/y.js', 'src/e2e/z.js']) writeFileSync(path.join(d, t), 'x\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'goc');
  git(d, 'checkout', '-qb', 'vong');
  writeFileSync(path.join(d, 'src', 'a', 'x.js'), 'x\nvat\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'vat');
  return d;
}
// → { status, text, args|null, stderr, coTep }. ban = { s4, ag } (cây, gốc vòng hay bản sao).
function sinhArgs(d, { round = 1, co = [], ban = { s4: S4, ag: AG } } = {}) {
  const out = path.join(TMP, `args-${rid()}.json`);
  const r = spawnSync(process.execPath, [ban.s4, '--slug', 'demo', '--root', d, '--ag-root', ban.ag, '--diff-base', 'main',
    '--round', String(round), '--out', out, ...co], { encoding: 'utf8' });
  const coTep = existsSync(out);
  const text = coTep ? readFileSync(out, 'utf8') : '';
  return { status: r.status, text, args: coTep ? JSON.parse(text) : null, stderr: String(r.stderr || ''), coTep };
}
// Dòng stderr có ở `a` mà không có ở `b` (đếm theo bội số). Đường tệp args mỗi lần chạy một khác (dòng «đã sinh <tệp>»)
// nên thay bằng cùng một nhãn trước khi so.
function dongThem(a0, b0) {
  const chuan = t => t.split(TMP).join('<TMP>').replace(/<TMP>\/args-\w+\.json/g, '<ARGS>');
  const a = chuan(a0), b = chuan(b0);
  const con = new Map();
  for (const l of b.split('\n')) con.set(l, (con.get(l) || 0) + 1);
  const them = [];
  for (const l of a.split('\n')) { const n = con.get(l) || 0; if (n) con.set(l, n - 1); else if (l.trim()) them.push(l); }
  return them;
}
// Bản sao trọn plugins/feature-loop với các phép thay trong một tệp; mỗi kim khớp đúng một lần.
function banSaoFL(tep, cap) {
  const dst = path.join(TMP, 'fl-' + rid());
  cpSync(FL, dst, { recursive: true });
  const f = path.join(dst, tep);
  let src = readFileSync(f, 'utf8');
  for (const [kim, thay] of cap) {
    if (soLan(src, kim) !== 1) return { loi: `kim khớp ${soLan(src, kim)} lần trong ${tep}: ${kim.slice(0, 60)}` };
    src = src.replace(kim, thay);
  }
  writeFileSync(f, src);
  return { ban: { s4: path.join(dst, 'scripts', 's4-args.mjs'), ag: AG, wf: path.join(dst, 'workflows', 'acceptance-verify.js') } };
}
// Bản gốc vòng: git archive trọn plugins/ của GOC_VONG.
let GOC = null, gocLoi = '';
function banGoc() {
  if (GOC || gocLoi) return GOC;
  try {
    const goc = path.join(TMP, 'ban-goc');
    mkdirSync(goc, { recursive: true });
    execFileSync('sh', ['-c', 'git -C "$1" archive "$2" plugins | tar -x -C "$3"', 'sh', KIT, GOC_VONG, goc], { stdio: ['ignore', 'pipe', 'pipe'] });
    const p = path.join(goc, 'plugins');
    if (!existsSync(path.join(p, 'feature-loop', 'scripts', 's4-args.mjs'))) throw new Error('archive rỗng');
    GOC = { plugins: p, s4: path.join(p, 'feature-loop', 'scripts', 's4-args.mjs'), ag: path.join(p, 'acceptance-gate') };
  } catch (e) { gocLoi = `không lấy được bản gói ở gốc vòng ${GOC_VONG}: ${String((e && e.stderr) || e.message || e).split('\n')[0]}`; }
  return GOC;
}
const TRUONG_GIO = ['invokedAt', 'cayChup', 'generated_at'];
function chuanArgs(text, pluginsDir) {
  let t = text;
  for (const g of [...new Set([realpathSync(pluginsDir), pluginsDir])]) t = t.split(g).join('<PLUGINS>');
  const o = JSON.parse(t);
  for (const k of TRUONG_GIO) delete o[k];
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi (AC-3): nhãn nguồn nhánh chính đổi theo thiết kế (`fallback` → `cuc-bo`, không
  // bên đọc nào dùng nó); tên nhánh vẫn so từng byte.
  if (o.mainBranchInfo) delete o.mainBranchInfo.source;
  return JSON.stringify(o, null, 2);
}
const khoaLech = (a, b) => {
  const x = JSON.parse(a), y = JSON.parse(b);
  return [...new Set([...Object.keys(x), ...Object.keys(y)])].filter(k => JSON.stringify(x[k]) !== JSON.stringify(y[k]));
};

// ── bên đọc: args tay + tác tử giả ─────────────────────────────────────────
const buildArgs = (over = {}) => ({
  slug: 'demo', round: 1, riskTier: 'T2', evals: [], suiteCommands: [],
  diffBase: 'main', repoRoot: '/repo', personasPath: '/refs/judge-personas.md',
  templatePath: '/refs/evidence-report-template.md', invokedAt: '2026-12-11T00:00:00Z', ...over,
});
const ev = (id, cmd, extra = {}) => ({ id, criterion: 'AC-' + id.slice(1), executor: 'script', cmd, ref: `config:executors.script.${id}`, expected: 'ok', ...extra });
const responder = ({ events = [], vc = VC } = {}) => (call) => {
  const l = call.label;
  if (l.startsWith('machine:')) {
    const cmd = l.slice('machine:'.length).replace(/#\d+$/, '');
    events.push({ cmd, ev: 'start' });
    return new Promise(r => setTimeout(() => { events.push({ cmd, ev: 'end' }); r({ exitCode: 0, outputTail: 'green\n__EXIT=0', runId: '', cannotRun: false }); }, 20));
  }
  if (l.startsWith('ui:')) return { exitCode: 0, outputTail: 'assert ok', runId: '', screenshotPath: '', observed: '', networkObserved: 'n-a (driver)', cannotRun: false };
  if (l.startsWith('judge:')) return { verdict: 'PASS', rationale: 'fits intent' };
  if (l.startsWith('review:')) return { findings: [] };
  if (l.startsWith('refute:')) return { refuted: true, reason: 'not real' };
  if (l.startsWith('triage')) return { items: [] };
  if (l.startsWith('baseline:')) return { results: [] };
  if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: vc };
  if (l === 'synthesize:report') return { report: '# Evidence demo\n', findings: '# Findings demo\n' };
  return null;
};
const goiMay = (calls, cmd) => calls.filter(c => c.label.replace(/#\d+$/, '') === 'machine:' + cmd.slice(0, 40));
const promptCua = (calls, cmd) => (goiMay(calls, cmd)[0] || {}).prompt || '';
const hanPhut = p => (p.match(/HAN_PHUT=(\d+)/) || [])[1];
// Prompt đường lệnh dài đúng khuôn cho `phut`; trả danh sách lỗi.
function loiLenhDai(p, phut) {
  const loi = [];
  const tran = Number((p.match(/TRAN_LAN=(\d+)/) || [])[1]);
  if (!p.includes(`${phut} phut`)) loi.push(`câu mở không nêu «${phut} phut»`);
  if (!p.includes('/repo/.acceptance-runs/demo/s4-lenh-dai/')) loi.push('thiếu đường nhật ký cố định');
  if (hanPhut(p) !== String(phut)) loi.push(`HAN_PHUT lệch: ${hanPhut(p)}`);
  if (!(tran > 0 && tran <= 110)) loi.push(`TRAN_LAN ${tran} ngoài 1..110`);
  if (p.includes('mktemp')) loi.push('lệnh dài còn khung bọc thường');
  const thieu = TOOL_KILL_RULE_LINES.filter(l => !p.includes(l));
  if (thieu.length) loi.push(`thiếu ${thieu.length} dòng luật TOOL-KILL`);
  return loi;
}
const laThuong = p => p.includes('mktemp') && !p.includes('HAN_PHUT');
const mutWf = (kim, thay) => (soLan(SRC, kim) === 1 ? SRC.replace(kim, thay) : null);

// ── kim của vật (ghim ở đây để kiểm khớp đúng một lần) ──────────────────────
const KIM_S4_GHI = '...(suitesLongRunning ? { suitesLongRunning } : {}),';
const KIM_S4_KHOANG = ' || Number(m[2]) < LONG_RUNNING.min || Number(m[2]) > LONG_RUNNING.max)';
const KIM_S4_CANH_BAO = "console.error(`s4-args: cảnh báo: feature_loop.suite_long_running khai ${k} — khoá không có trong feature_loop.suite_keys, bỏ qua`);";
const KIM_S4_LOC = 'suiteKeys.map((key, i) => ({ key, cmd: suiteCommands[i], phut: phutCua.get(key) }))';
const KIM_WF_PHUT = 'SUITE_PHUT.get(cmd) || 0';
const KIM_WF_MAX = '[cmd, Math.max(SUITE_PHUT.get(cmd) || 0, ';
const KIM_WF_NGUYEN = '!Number.isInteger(s.phut)';
const KIM_WF_MANG = 'const suitesLongRunning = args.suitesLongRunning === undefined ? [] : args.suitesLongRunning';

// ═════ AC-1 — bên viết ghi khoá; khoá vắng = gốc vòng ════════════════════════
if (chon('AC-1')) {
  console.log('AC-1 bên viết: suitesLongRunning đúng phần tử; khoá vắng → args bằng gốc vòng');
  {
    const co = sinhArgs(dungKho({ slr: ['executors.test.e2e 25'] }));
    const khong = sinhArgs(dungKho());
    const loi = [];
    if (co.status !== 0) loi.push(`s4-args thoát ${co.status}: ${co.stderr.trim().split('\n').pop()}`);
    else {
      const ky = [{ key: 'executors.test.e2e', cmd: 'bo-e2e', phut: 25 }];
      if (JSON.stringify(co.args.suitesLongRunning) !== JSON.stringify(ky)) loi.push(`suitesLongRunning = ${JSON.stringify(co.args.suitesLongRunning)}`);
      if (!khong.args || JSON.stringify(co.args.suiteCommands) !== JSON.stringify(khong.args.suiteCommands)) loi.push('suiteCommands đổi khi khai');
    }
    check('AC-1 ghi-khoa', loi.length === 0, loi.join(' ; '));
  }
  // Khoá vắng: so args của cây với args của gốc vòng trên CÙNG kho (đường gói chuẩn hoá, trường giờ bỏ).
  const soVangVoiGoc = (ban) => {
    const g = banGoc();
    if (!g) return { loi: [gocLoi] };
    const d = dungKho();
    const aCay = sinhArgs(d, { ban });
    const aGoc = sinhArgs(d, { ban: { s4: g.s4, ag: g.ag } });
    if (aCay.status !== 0 || aGoc.status !== 0) return { loi: [`s4-args thoát cây ${aCay.status} / gốc ${aGoc.status}: ${(aCay.stderr || aGoc.stderr).trim().split('\n').pop()}`] };
    const cCay = chuanArgs(aCay.text, path.join(KIT, 'plugins'));
    const cGoc = chuanArgs(aGoc.text, g.plugins);
    const loi = [];
    if (readFileSync(g.s4, 'utf8') === readFileSync(ban.s4, 'utf8')) loi.push('base trùng cây — vi phân rỗng');
    if ('suitesLongRunning' in JSON.parse(cCay)) loi.push('khoá vắng mà args có suitesLongRunning');
    const lech = khoaLech(cCay, cGoc);
    if (lech.length) loi.push(`khoá vắng mà args đổi: ${lech.join(', ')}`);
    return { loi };
  };
  {
    const { loi } = soVangVoiGoc({ s4: S4, ag: AG });
    check('AC-1 vang-bang-goc', loi.length === 0, loi.join(' ; '));
  }
  {
    const b = banSaoFL('scripts/s4-args.mjs', [[KIM_S4_GHI, 'suitesLongRunning: suitesLongRunning || [],']]);
    const { loi } = b.loi ? { loi: [b.loi] } : soVangVoiGoc(b.ban);
    if (loi.length) console.log('  (mutant luôn ghi []) ' + loi.join(' ; '));
    check('AC-1-do vang-ma-doi', !b.loi && loi.some(l => l.startsWith('khoá vắng mà args đổi')), loi.join(' ; '));
  }
}

// ═════ AC-2 — giá trị sai bị từ chối (bảng 7 ca viết trước) ══════════════════
if (chon('AC-2')) {
  console.log('AC-2 bảng viết trước: 0 · 241 · 2.5 · abc · -3 · thiếu phút · thừa chữ');
  const HONG = ['executors.test.e2e 0', 'executors.test.e2e 241', 'executors.test.e2e 2.5', 'executors.test.e2e abc',
    'executors.test.e2e -3', 'executors.test.e2e', 'executors.test.e2e 25 30'];
  const chamBang = (ban) => HONG.map(dong => {
    const r = sinhArgs(dungKho({ slr: [dong] }), { ban });
    const dung = r.status === 2 && r.stderr.includes(KHOA) && r.stderr.includes(`«${dong}»`) && !r.coTep;
    return { dong, dung, r };
  });
  {
    const kq = chamBang({ s4: S4, ag: AG });
    const sai = kq.filter(x => !x.dung).map(x => `${x.dong} → ${x.r.status}${x.r.coTep ? ' (sinh tệp)' : ''}`);
    console.log(`  ${kq.length - sai.length}/${HONG.length} ca bị từ chối có tên`);
    check('AC-2 gia-tri-sai', sai.length === 0, sai.join(' ; '));
  }
  {
    const loi = [];
    for (const v of [1, 240]) {
      const r = sinhArgs(dungKho({ slr: [`executors.test.e2e ${v}`] }));
      const p = r.args && (r.args.suitesLongRunning || [])[0];
      if (r.status !== 0 || !p || p.phut !== v) loi.push(`${v} → ${r.status} ${JSON.stringify(p)}`);
    }
    check('AC-2 bien-hop-le', loi.length === 0, loi.join(' ; '));
  }
  {
    const b = banSaoFL('scripts/s4-args.mjs', [[KIM_S4_KHOANG, ')']]);
    let lot = false;
    if (!b.loi) {
      const r = sinhArgs(dungKho({ slr: ['executors.test.e2e 0'] }), { ban: b.ban });
      lot = r.coTep;
      if (lot) console.log('  (mutant bỏ kiểm khoảng) giá trị sai lọt: executors.test.e2e 0');
    }
    check('AC-2-do bo-kiem-khoang', !b.loi && lot, b.loi || 'ca 0 không lọt');
  }
}

// ═════ AC-3 — khoá lạ, khoá đọc từ CI, khoá hai lần ══════════════════════════
if (chon('AC-3')) {
  console.log('AC-3 mỗi ca so stderr với chính cấu hình bỏ dòng suite_long_running');
  const CI = ['executors.test.b ci-b'];
  const khoaLa = (ban) => {
    const r = sinhArgs(dungKho({ slr: ['executors.test.khong-co 30'] }), { ban });
    const dc = sinhArgs(dungKho(), { ban });
    const them = dongThem(r.stderr, dc.stderr);
    const loi = [];
    if (r.status !== 0 || !r.coTep) loi.push(`thoát ${r.status}`);
    if (r.args && (r.args.suitesLongRunning || []).some(x => x.key === 'executors.test.khong-co')) loi.push('khoá lạ vào suitesLongRunning');
    if (them.length !== 1) loi.push(them.length ? `thêm ${them.length} dòng` : 'bỏ qua im lặng');
    else if (!(them[0].includes(KHOA) && them[0].includes('executors.test.khong-co') && them[0].includes('feature_loop.suite_keys'))) loi.push(`dòng thêm thiếu tên: ${them[0]}`);
    return loi;
  };
  {
    const loi = khoaLa({ s4: S4, ag: AG });
    check('AC-3 khoa-la', loi.length === 0, loi.join(' ; '));
  }
  {
    const r = sinhArgs(dungKho({ ci: CI, slr: ['executors.test.b 30'] }));
    const dc = sinhArgs(dungKho({ ci: CI }));
    const them = dongThem(r.stderr, dc.stderr);
    const loi = [];
    if (r.status !== 0 || !r.coTep) loi.push(`thoát ${r.status}: ${r.stderr.trim().split('\n').pop()}`);
    if (r.args && (r.args.suitesLongRunning || []).some(x => x.key === 'executors.test.b')) loi.push('khoá đọc từ CI vào suitesLongRunning');
    if (them.length !== 1) loi.push(`thêm ${them.length} dòng`);
    else if (!(them[0].includes(KHOA) && them[0].includes('executors.test.b') && them[0].includes('CI'))) loi.push(`dòng thêm thiếu tên: ${them[0]}`);
    check('AC-3 khoa-doc-tu-ci', loi.length === 0, loi.join(' ; '));
  }
  {
    const r = sinhArgs(dungKho({ slr: ['executors.test.e2e 20', 'executors.test.e2e 30'] }));
    check('AC-3 khoa-hai-lan', r.status === 2 && r.stderr.includes('hai lần') && r.stderr.includes(KHOA) && !r.coTep, `${r.status} ${r.stderr.trim().split('\n').pop()}`);
  }
  {
    const b = banSaoFL('scripts/s4-args.mjs', [[KIM_S4_CANH_BAO, 'void 0;']]);
    const loi = b.loi ? [b.loi] : khoaLa(b.ban);
    if (loi.length) console.log('  (mutant bỏ cảnh báo) ' + loi.join(' ; '));
    check('AC-3-do bo-canh-bao', !b.loi && loi.includes('bỏ qua im lặng'), loi.join(' ; '));
  }
}

// ═════ AC-4 — bộ bài dài đi đường lệnh dài, vẫn tuần tự ══════════════════════
const argsAC4 = (over = {}) => buildArgs({
  suiteCommands: ['s-a', 'e2e', 's-c'], suitesLongRunning: [{ key: 'executors.test.e2e', cmd: 'e2e', phut: 40 }], ...over,
});
const loiAC4 = (calls) => {
  const loi = [];
  if (goiMay(calls, 'e2e').length !== 1) loi.push(`${goiMay(calls, 'e2e').length} lời gọi máy cho e2e`);
  const p = promptCua(calls, 'e2e');
  const ld = loiLenhDai(p, 40);
  if (ld.length) loi.push(laThuong(p) ? 'bộ bài dài đi đường thường' : ld.join(', '));
  for (const c of ['s-a', 's-c']) if (!laThuong(promptCua(calls, c))) loi.push(`${c} mất khung thường`);
  return loi;
};
if (chon('AC-4')) {
  console.log('AC-4 suiteCommands [s-a, e2e, s-c], e2e khai 40 phút');
  const events = [];
  const { calls } = await runWorkflow(WF, argsAC4(), responder({ events }));
  {
    const loi = loiAC4(calls);
    check('AC-4 bo-bai-dai', loi.length === 0, loi.join(' ; '));
  }
  {
    const i = (cmd, e) => events.findIndex(x => x.cmd === cmd && x.ev === e);
    const dung = i('s-a', 'end') >= 0 && i('e2e', 'start') > i('s-a', 'end') && i('e2e', 'end') >= 0 && i('s-c', 'start') > i('e2e', 'end');
    check('AC-4 thu-tu', dung, JSON.stringify(events));
  }
  {
    const { result: dry } = await runWorkflow(WF, argsAC4({ dryRun: true }), responder());
    const dung = JSON.stringify((dry.commandGroups || {}).tuanTu) === JSON.stringify(['s-a', 'e2e', 's-c'])
      && JSON.stringify(dry.longRunningPerCommand) === JSON.stringify({ e2e: 40 });
    check('AC-4 dry-run', dung, JSON.stringify({ tuanTu: (dry.commandGroups || {}).tuanTu, lr: dry.longRunningPerCommand }));
  }
  {
    const mut = mutWf(KIM_WF_PHUT, '0');
    let loi = ['kim không khớp đúng một lần'];
    if (mut) loi = loiAC4((await runWorkflow(WF, argsAC4(), responder(), mut)).calls);
    if (loi.length) console.log('  (mutant bỏ qua suitesLongRunning) ' + loi.join(' ; '));
    check('AC-4-do bo-qua-khoa', !!mut && loi.includes('bộ bài dài đi đường thường'), loi.join(' ; '));
  }
}

// ═════ AC-5 — lệnh chung bộ bài + eval: lấy số lớn nhất ══════════════════════
if (chon('AC-5')) {
  console.log('AC-5 e2e: bộ bài 25 phút + eval 40 → 40; eval 10 → 25');
  const han = async (lrEval, src) => {
    const a = buildArgs({ evals: [ev('E1', 'e2e', { longRunning: lrEval })], suiteCommands: ['e2e'], suitesLongRunning: [{ key: 'executors.test.e2e', cmd: 'e2e', phut: 25 }] });
    return hanPhut(promptCua((await runWorkflow(WF, a, responder(), src)).calls, 'e2e'));
  };
  const chay = async (src) => {
    const h40 = await han(40, src), h10 = await han(10, src);
    const loi = [];
    if (h40 !== '40') loi.push(`HAN_PHUT lệch: ${h40} (eval 40)`);
    if (h10 !== '25') loi.push(`HAN_PHUT lệch: ${h10} (eval 10)`);
    return loi;
  };
  {
    const loi = await chay(undefined);
    check('AC-5 lay-lon-nhat', loi.length === 0, loi.join(' ; '));
  }
  {
    const mut = mutWf(KIM_WF_MAX, '[cmd, ((a, b) => (a && b) ? Math.min(a, b) : Math.max(a, b))(SUITE_PHUT.get(cmd) || 0, ');
    const loi = mut ? await chay(mut) : ['kim không khớp đúng một lần'];
    if (loi.length) console.log('  (mutant lấy số nhỏ nhất) ' + loi.join(' ; '));
    check('AC-5-do lay-nho-nhat', !!mut && loi.some(l => l.startsWith('HAN_PHUT lệch')), loi.join(' ; '));
  }
}

// ═════ AC-6 — args hỏng → BLOCKED (args) (bảng 7 ca viết trước) ═════════════
if (chon('AC-6')) {
  console.log('AC-6 bảng viết trước: phut 0 · 300 · "30" · 2.5 · cmd lạ · phần tử không phải object · không phải mảng');
  const phan = (o) => ({ key: 'executors.test.e2e', cmd: 'e2e', phut: 25, ...o });
  const HONG = [
    { ten: 'phut 0', slr: [phan({ phut: 0 })], gia: '0' },
    { ten: 'phut 300', slr: [phan({ phut: 300 })], gia: '300' },
    { ten: 'phut "30"', slr: [phan({ phut: '30' })], gia: '"30"' },
    { ten: 'phut 2.5', slr: [phan({ phut: 2.5 })], gia: '2.5' },
    { ten: 'cmd lạ', slr: [phan({ cmd: 'khong-co' })], gia: '"khong-co"' },
    { ten: 'không phải object', slr: ['x'], gia: '"x"' },
    { ten: 'không phải mảng', slr: { e2e: 25 }, gia: '{"e2e":25}' },
  ];
  const cham = async (src) => {
    const out = [];
    for (const c of HONG) {
      const { result, calls } = await runWorkflow(WF, buildArgs({ suiteCommands: ['e2e'], suitesLongRunning: c.slr }), responder(), src);
      const b = (result.blocked || [])[0] || {};
      const dung = result.verdict === 'BLOCKED' && b.cmd === '(args)' && /suitesLongRunning/.test(b.reason || '') && (b.reason || '').includes(c.gia) && calls.length === 0;
      out.push({ ten: c.ten, dung, mo: `${result.verdict}/${b.cmd}/${calls.length} gọi` });
    }
    return out;
  };
  {
    const kq = await cham(undefined);
    const sai = kq.filter(x => !x.dung);
    console.log(`  ${kq.length - sai.length}/${HONG.length} ca bị chặn có tên`);
    check('AC-6 args-hong', sai.length === 0, sai.map(x => `${x.ten} → ${x.mo}`).join(' ; '));
  }
  for (const [ten, kim, thay, ca, nhan] of [
    ['AC-6-do bo-kiem-nguyen', KIM_WF_NGUYEN, "typeof s.phut !== 'number'", 'phut 2.5', 'phut 2.5'],
    ['AC-6-do bo-kiem-mang', KIM_WF_MANG, 'const suitesLongRunning = Array.isArray(args.suitesLongRunning) ? args.suitesLongRunning : []', 'không phải mảng', 'không phải mảng'],
  ]) {
    const mut = mutWf(kim, thay);
    const lot = mut ? (await cham(mut)).filter(x => !x.dung).map(x => x.ten) : [];
    if (lot.length) console.log(`  (mutant) args hỏng lọt: ${lot.join(', ')}`);
    check(ten, !!mut && lot.includes(ca), mut ? `lọt: ${lot.join(', ') || '(không)'} — mong ${nhan}` : 'kim không khớp đúng một lần');
  }
}

// ═════ AC-7 — vi phân với gốc vòng khi không khai ════════════════════════════
if (chon('AC-7')) {
  console.log(`AC-7 cùng args không khai: lane máy của cây BẰNG HỆT gốc vòng ${GOC_VONG}`);
  let BASE = null, baseLoi = '';
  try { BASE = execFileSync('git', ['-C', KIT, 'show', `${GOC_VONG}:plugins/feature-loop/workflows/acceptance-verify.js`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
  catch (e) { baseLoi = `không lấy được workflow ở gốc vòng ${GOC_VONG}: ${String((e && e.stderr) || e).split('\n')[0]}`; }
  const argsVP = (over = {}) => buildArgs({
    evals: [ev('E1', 'eval-1'), ev('E2', 'dai', { longRunning: 30 }),
      { id: 'E3', criterion: 'AC-3', executor: 'judgment', question: 'ro rang?', inputs: ['/repo/a.md'] },
      { id: 'E4', criterion: 'AC-4', executor: 'ui-check', expected: 'trang len', steps: ['mo trang'] }],
    suiteCommands: ['s-a', 's-b'], ...over,
  });
  const vet = async (src) => {
    const { result, calls } = await runWorkflow(WF, argsVP(), responder(), src);
    const { result: dry } = await runWorkflow(WF, argsVP({ dryRun: true }), responder(), src);
    const may = calls.filter(c => c.label.startsWith('machine:'));
    const { distinctCommands, commandGroups, evalsPerCommand, runsPerCommand } = dry;
    return {
      goi: JSON.stringify(may.map(c => [c.label, c.prompt])),
      kq: JSON.stringify({ verdict: result.verdict, failedEvals: result.failedEvals, blocked: result.blocked }),
      dry: JSON.stringify({ distinctCommands, commandGroups, evalsPerCommand, runsPerCommand }),
      verdict: result.verdict, soMay: may.length,
    };
  };
  const soVoiBase = (v, b) => {
    const loi = [];
    for (const [ten, x] of [['base', b], ['cây', v]]) if (x.verdict !== 'PASS' || x.soMay !== 4) loi.push(`vi phân rỗng: kết cục ${ten} sai (${x.verdict}, ${x.soMay} machine)`);
    if (v.goi !== b.goi) loi.push('lời gọi máy khác base');
    if (v.kq !== b.kq) loi.push('kết quả khác base');
    if (v.dry !== b.dry) loi.push('dry-run khác base');
    return loi;
  };
  if (!BASE) {
    check('AC-7 vi-phan-goc-vong', false, baseLoi);
    check('AC-7-do moi-bo-bai-dai', false, baseLoi);
  } else {
    const vBase = await vet(BASE);
    const loi = soVoiBase(await vet(undefined), vBase);
    if (BASE === SRC) loi.unshift('base trùng cây');
    check('AC-7 vi-phan-goc-vong', loi.length === 0, loi.join(' ; '));
    const mut = mutWf(KIM_WF_PHUT, '(SUITE_SET.has(cmd) ? 30 : 0)');
    const lMut = mut ? soVoiBase(await vet(mut), vBase) : ['kim không khớp đúng một lần'];
    if (lMut.length) console.log('  (mutant mọi bộ bài dài 30 phút) ' + lMut.join(' ; '));
    check('AC-7-do moi-bo-bai-dai', !!mut && lMut.includes('lời gọi máy khác base'), lMut.join(' ; '));
  }
}

// ═════ AC-8 — vòng tròn bên viết thật → bên đọc thật (ma trận 4 hàng) ═══════
if (chon('AC-8')) {
  console.log('AC-8 ma trận: (i) chỉ khai · (ii) mang sang · (iii) khoá đọc từ CI · (iv) hai khoá một lệnh');
  const chayLuot = async (d, { round = 1, co = [], ban } = {}) => {
    const a = sinhArgs(d, { round, co, ...(ban ? { ban } : {}) });
    if (a.status !== 0) return { loi: `s4-args thoát ${a.status}: ${a.stderr.trim().split('\n').pop()}` };
    const { result, calls } = await runWorkflow(ban ? ban.wf : WF, a.args, responder({ vc: a.args.invokedSha }));
    return { a, result, calls };
  };
  const chanArgs = r => r.result && r.result.verdict === 'BLOCKED' && ((r.result.blocked || [])[0] || {}).cmd === '(args)';
  const ghiLuot = (d, round, result) => {
    appendFileSync(path.join(d, '_acceptance', 'demo', 'run-log.jsonl'), (result.runLog || []).map(s => s + '\n').join(''));
    writeFileSync(path.join(d, '_acceptance', 'demo', 'evidence-report.md'), result.report || '# Evidence demo\n');
    git(d, 'add', '_acceptance/demo'); git(d, 'commit', '-qm', `luot ${round}`);
  };
  const MA_TRAN = {
    i: async (ban) => {
      const r = await chayLuot(dungKho({ slr: ['executors.test.e2e 35'] }), { ban });
      if (r.loi) return [r.loi];
      if (chanArgs(r)) return ['lệnh dài không có trong đề bài'];
      return hanPhut(promptCua(r.calls, 'bo-e2e')) === '35' ? [] : ['bên viết bên đọc trôi'];
    },
    ii: async (ban) => {
      const d = dungKho({ slr: ['executors.test.b 30'], paths: ['executors.test.a src/a/**', 'executors.test.e2e src/e2e/**', 'executors.test.b src/b/**'] });
      const l1 = await chayLuot(d, { ban });
      if (l1.loi) return [l1.loi];
      if (chanArgs(l1)) return ['lượt 1: lệnh dài không có trong đề bài'];
      if (hanPhut(promptCua(l1.calls, 'bo-b')) !== '30') return ['lượt 1: bên viết bên đọc trôi'];
      const sha = git(d, 'rev-parse', 'HEAD');
      ghiLuot(d, 1, l1.result);
      const l2 = await chayLuot(d, { ban, round: 2, co: ['--carry-anchor', sha] });
      if (l2.loi) return [l2.loi];
      if (chanArgs(l2)) return ['lượt 2: lệnh dài không có trong đề bài'];
      const loi = [];
      if (!(l2.a.args.carriedSuites || []).some(c => c.key === 'executors.test.b')) loi.push('lượt 2 không mang bo-b sang (hạ tầng ca)');
      if (goiMay(l2.calls, 'bo-b').length) loi.push('lượt 2 vẫn gọi máy cho bo-b');
      return loi;
    },
    iii: async (ban) => {
      const r = await chayLuot(dungKho({ ci: ['executors.test.b ci-b'], slr: ['executors.test.e2e 35', 'executors.test.b 45'] }), { ban });
      if (r.loi) return [r.loi];
      if (chanArgs(r)) return ['lệnh dài không có trong đề bài'];
      const loi = [];
      if (hanPhut(promptCua(r.calls, 'bo-e2e')) !== '35') loi.push('bên viết bên đọc trôi');
      if (goiMay(r.calls, 'bo-b').length || r.calls.some(c => (c.prompt || '').includes('HAN_PHUT=45'))) loi.push('khoá đọc từ CI nhận HAN_PHUT');
      return loi;
    },
    iv: async (ban) => {
      const r = await chayLuot(dungKho({ lenh: { a: 'bo-chung', b: 'bo-chung' }, slr: ['executors.test.a 20', 'executors.test.b 50'] }), { ban });
      if (r.loi) return [r.loi];
      if (chanArgs(r)) return ['lệnh dài không có trong đề bài'];
      const loi = [];
      if (goiMay(r.calls, 'bo-chung').length !== 1) loi.push(`${goiMay(r.calls, 'bo-chung').length} lời gọi máy cho bo-chung`);
      if (hanPhut(promptCua(r.calls, 'bo-chung')) !== '50') loi.push(`HAN_PHUT ${hanPhut(promptCua(r.calls, 'bo-chung'))} ≠ 50`);
      return loi;
    },
  };
  {
    const sai = [];
    for (const [hang, f] of Object.entries(MA_TRAN)) { const l = await f(undefined); if (l.length) sai.push(`(${hang}) ${l.join(', ')}`); }
    console.log(`  ${4 - sai.length}/4 hàng đạt`);
    check('AC-8 vong-tron', sai.length === 0, sai.join(' ; '));
  }
  {
    const b = banSaoFL('scripts/s4-args.mjs', [[KIM_S4_GHI, '...(suitesLongRunning ? { suitesLongRunningX: suitesLongRunning } : {}),']]);
    const loi = b.loi ? [b.loi] : await MA_TRAN.i(b.ban);
    if (loi.length) console.log('  (mutant đổi tên trường) ' + loi.join(' ; '));
    check('AC-8-do doi-ten-truong', !b.loi && loi.includes('bên viết bên đọc trôi'), loi.join(' ; '));
  }
  {
    const b = banSaoFL('scripts/s4-args.mjs', [[KIM_S4_LOC, 'suiteKeysKhai.map(key => ({ key, cmd: resolveConfigKey(configText, key), phut: phutCua.get(key) }))']]);
    const loi = b.loi ? [b.loi] : await MA_TRAN.iii(b.ban);
    if (loi.length) console.log('  (mutant bỏ lọc CI) ' + loi.join(' ; '));
    check('AC-8-do bo-loc-ci', !b.loi && loi.includes('lệnh dài không có trong đề bài'), loi.join(' ; '));
  }
}

// ═════ AC-9 — sổ khoá + bảng GUIDE ═══════════════════════════════════════════
if (chon('AC-9')) {
  console.log('AC-9 sổ khoá có đúng một dòng; bảng khoá ở GUIDE có hàng của khoá');
  const so = readFileSync(path.join(AG, 'scripts', 'so-khoa.cjs'), 'utf8');
  const guide = readFileSync(path.join(KIT, 'GUIDE.md'), 'utf8');
  const nSo = soLan(so, `kb('${KHOA}'`);
  const nBang = guide.split('\n').filter(l => l.startsWith('|') && l.includes(`\`${KHOA}\``)).length;
  check('AC-9 so-khoa-mot-dong', nSo === 1 && nBang >= 1, `sổ ${nSo} dòng · bảng GUIDE ${nBang} hàng`);
}

// Kim phải khớp đúng một lần trong nguồn thật (in để người đọc nhật ký thấy; phép kiểm từng mutant đã đòi điều này).
for (const [ten, src, kim] of [['s4 ghi', S4SRC, KIM_S4_GHI], ['s4 khoảng', S4SRC, KIM_S4_KHOANG], ['s4 cảnh báo', S4SRC, KIM_S4_CANH_BAO],
  ['s4 lọc', S4SRC, KIM_S4_LOC], ['wf phút', SRC, KIM_WF_PHUT], ['wf max', SRC, KIM_WF_MAX], ['wf nguyên', SRC, KIM_WF_NGUYEN], ['wf mảng', SRC, KIM_WF_MANG]]) {
  if (soLan(src, kim) !== 1) console.log(`  (kim ${ten} khớp ${soLan(src, kim)} lần)`);
}
summary('bo-bai-chung-khai-duoc-lenh-dai');
