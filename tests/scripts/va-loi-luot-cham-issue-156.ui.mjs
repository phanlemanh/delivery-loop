// va-loi-luot-cham-issue-156.ui.mjs — trợ giúp cho ca AC-6 (L4a), AC-7 (L4b) và AC-8 của hồ sơ va-loi-luot-cham-issue-156:
// kho git tạm có eval giao diện để chạy `s4-args.mjs` thật, bản sao trọn một gói plugin (để tiêm lỗi), các vai giả của
// lượt chấm có eval giao diện. Không mang đuôi .test.mjs nên bộ chạy không gom nó. Mọi đường suy từ vị trí tệp này; mọi
// thư mục tạm nằm dưới TMP của tệp fixture (dọn một chỗ).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { ROOT, TMP, VC, INVOKED, WF, ghi, buildArgs } from './va-loi-luot-cham-issue-156.fixture.mjs';
import { runWorkflow, kemGhiDung } from '../workflows/harness.mjs';
import { AG, S4_REL, khoS4, chayS4 } from './va-loi-luot-cham-issue-156.carry.mjs';

export const TL_REL = 'plugins/acceptance-gate/lib/tep-lenh.cjs';
export { S4_REL };
export const RECHECK = 'scripts/recheck-evidence.cjs';

// Bản sao TRỌN một gói plugin (`goiRel`, tương đối gốc kho) rồi thay chuỗi trong các tệp. Chuỗi không có → ném lỗi
// «tiêm không đổi gì»: ca đỏ có tên. Trả thư mục gốc của bản sao (chứa `plugins/<gói>`).
export function banSaoGoi(goiRel, tiem = []) {
  const goc = fs.mkdtempSync(path.join(TMP, 'sao-goi-'));
  fs.cpSync(path.join(ROOT, goiRel), path.join(goc, goiRel), { recursive: true });
  for (const { tep, kim, thay } of tiem) {
    const p = path.join(goc, tep);
    const truoc = fs.readFileSync(p, 'utf8');
    const sau = truoc.split(kim).join(thay);
    if (sau === truoc) throw new Error(`tiêm không đổi gì: «${kim.slice(0, 80)}» không có trong ${tep}`);
    fs.writeFileSync(p, sau);
  }
  return goc;
}

// ── kho có eval giao diện cho `s4-args.mjs` ────────────────────────────────────
// Ba khoá giao diện theo thứ tự của bên viết; `khoa` chọn khoá nào có trong cấu hình.
export const BA_KHOA = ['executors.ui-check', 'executors.design.ui_check', 'capture.ui'];
export function configUi(khoa = []) {
  const co = k => khoa.includes(k);
  return [
    'schema_version: 1', 'executors:', '  test:', '    e2: "echo e2"', '    x: "echo x"', '    y: "echo y"',
    ...(co('executors.ui-check') ? ['  ui-check: "npx playwright test"'] : []),
    ...(co('executors.design.ui_check') ? ['  design:', '    ui_check: "npm run ui:check"'] : []),
    ...(co('capture.ui') ? ['capture:', '  ui: "npm run ui:capture"'] : []),
    'feature_loop:', '  suite_keys:', '    - executors.test.x', '    - executors.test.y', '',
  ].join('\n');
}
export function evalsUi({ ref } = {}) {
  return [
    'schema_version: 1', 'feature_slug: mau', 'evals:',
    '  - id: E1', '    criterion: AC-1', '    executor: ui-check', ...(ref ? [`    ref: ${ref}`] : []),
    '    steps: ["mo trang /", "chup man"]', '    paths: [src/a.js]', '    expected: thay bang',
    '  - id: E2', '    criterion: AC-2', '    executor: test', '    cmd: config:executors.test.e2', '    paths: [src/b.js]', '    expected: x',
    '',
  ].join('\n');
}
export const khoUi = ({ khoa = [], ref } = {}) => khoS4({ config: configUi(khoa), evals: evalsUi({ ref }) });
// Chạy s4-args thật trên kho; `goc` = gốc bản sao feature-loop, `ag` = bộ máy acceptance-gate (mặc định cây đang kiểm).
export function chayUi(kho, { goc, ag = AG } = {}) {
  const r = chayS4(kho.root, [], goc, ag);
  const e1 = ((r.args && r.args.evals) || []).find(e => e.id === 'E1') || null;
  return { ...r, e1 };
}
export const CANH_BAO_UI = id => `s4-args: cảnh báo: eval ${id} (ui-check) không khai ref và config không có khoá nào trong executors.ui-check, executors.design.ui_check, capture.ui — khai «ref: config:<khoá>» cho eval`;

// Hỏi CHÍNH bên đọc L2 (isAuthenticVerifier của bộ máy `ag`) một giá trị verifier trên cấu hình của kho.
const createRequireFrom = dir => createRequire(path.join(dir, 'x.cjs'));
export function benDocNhan(kho, ref, ag = AG) {
  const EC = createRequireFrom(ag)('./lib/evidence-core.cjs');
  const cfg = path.join(kho.root, '_acceptance', 'config.yaml');
  return EC.isAuthenticVerifier(String(ref), path.dirname(cfg), cfg, fs.readFileSync(cfg, 'utf8'));
}

// ── lượt chấm có eval giao diện qua harness ─────────────────────────────────────
// Tác tử tổng hợp giả: mỗi eval một khối; eval giao diện ghi `verifier` bằng chữ tác tử tự điền (`verifierUi`), eval
// lệnh ghi đúng `ref` của nó. Phán quyết chép từ đề bài như tác tử thật.
export function baoCaoUi(prompt, evals, { verifierUi = 'ui-check' } = {}) {
  const verdict = (String(prompt).match(/Verdict DA TINH SAN \(khong tu thay doi\): (\S+)/) || [])[1] || 'PASS';
  const khoi = evals.map(e => `- eval: ${e.id}\n  run_id: r${e.id}xyz\n  exit_code: 0\n  verifier: ${e.executor === 'ui-check' ? verifierUi : e.ref}\n  verified_at: ${INVOKED}\n`);
  return `---\nslug: mau\nround: 1\nverdict: ${verdict}\nenforcement_mode: strict\nbypass_used: false\nverified_commit: ${VC}\n---\n\n# Evidence Report: mau\n\n## Results\n\n| Eval | Criterion | Executor | Verdict |\n|---|---|---|---|\n${evals.map(e => `| ${e.id} | ${e.criterion} | ${e.executor} | PASS |`).join('\n')}\n\n${khoi.join('\n')}`;
}

// Chạy bộ kiểm bằng chứng đã commit của kit (recheck-evidence.cjs — cùng mã với lưới lúc ghi) trên báo cáo ghi vào hồ
// sơ của kho. → { code, err }.
export function kiemBangChung(kho, report, ag = AG) {
  const p = ghi(kho.root, '_acceptance/mau/evidence-report.md', report);
  const r = spawnSync(process.execPath, [path.join(ag, RECHECK), p], { encoding: 'utf8' });
  return { code: r.status, err: (r.stderr || '') + (r.stdout || '') };
}

// Bộ trả lời của mọi vai cho lượt có eval giao diện: máy và giao diện xanh; `ui(call)` thay vai giao diện, `chep(call)`
// thay vai chép khung; `tongHop(call, evals)` thay tác tử tổng hợp. Vai lạ → ném lỗi có tên.
// `khac(call)` (tuỳ chọn) trả lời trước mọi vai — trả `undefined` thì rơi về mặc định; `baseline(call)` thay vai đối chứng.
export const responderUi = ({ evals, ui, chep, tongHop, verifierUi, khac, baseline } = {}) => async (call) => {
  const l = call.label;
  const r = khac ? khac(call) : undefined;
  if (r !== undefined) return r;
  if (l.startsWith('machine:')) return { exitCode: 0, outputTail: 'xanh\n__EXIT=0', runId: '', cannotRun: false };
  if (l.startsWith('ui:')) return ui ? ui(call) : { exitCode: 0, outputTail: 'asserted: bang hien', runId: '', cannotRun: false, networkObserved: 'n-a (driver)' };
  if (l.startsWith('chep-anh:')) return chep ? chep(call) : { dauRa: '' };
  if (l.startsWith('review:')) return { findings: [] };
  if (l.startsWith('refute:')) return { refuted: true, reason: 'khong that' };
  if (l.startsWith('triage')) return { items: [] };
  if (l.startsWith('baseline:')) return baseline ? baseline(call) : { dauRa: '', results: [] };
  if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: VC };
  if (l === 'synthesize:report') return tongHop ? tongHop(call, evals) : { report: baoCaoUi(call.prompt, evals, { verifierUi }), findings: '# Findings mau' };
  throw new Error('nhãn tác tử lạ: ' + l);
};
// Dòng `verifier:` của khối `- eval: <id>` trong báo cáo.
export function verifierCua(report, id) {
  const m = String(report || '').match(new RegExp(`^- eval: ${id}\\s*\\n(?:[ \\t]+.*\\n)*?[ \\t]+verifier:\\s*(.*)$`, 'm'));
  return m ? m[1].trim() : null;
}

// ── AC-7: lượt chấm có eval giao diện trên kho git thật ────────────────────────
// Kho của khoUi + một tệp ĐÃ THEO DÕI dưới evidence/ của hồ sơ. Vai giao diện giả chạy THẬT lệnh dựng chỗ tạm rút từ đề
// bài của nó, lưu khung vào đường đề bài gọi tên, rồi gọi `lam(ctx)` để tạo tệp theo kịch bản của ca. Vai chép khung
// chạy THẬT lệnh chép rút từ đề bài (`<<<AGK-CHEP-ANH`). `src` = bản nguồn workflow bị tiêm.
export const lenhChepTu = prompt => {
  const p = String(prompt), a = p.indexOf('<<<AGK-CHEP-ANH\n'), b = p.indexOf('\nAGK-CHEP-ANH>>>');
  return a >= 0 && b > a ? p.slice(a + '<<<AGK-CHEP-ANH\n'.length, b) : '';
};
const duongKhung = (prompt, id, duoi) => (String(prompt).match(new RegExp(`(/[^\\s'"\`]+/${id}-${duoi})`)) || [])[1] || null;
export const datMtime = (p, giayLech) => { const t = Date.now() / 1000 + giayLech; fs.utimesSync(p, t, t); };
export async function chamUi({ lam = () => {}, src, khac, baseline } = {}) {
  const kho = khoUi({ khoa: ['executors.ui-check'] });
  ghi(kho.root, '_acceptance/mau/evidence/cu.txt', 'cu\n');
  kho.g('add', '-A'); kho.g('commit', '-qm', 'bang chung cu');
  const EVD = path.join(kho.root, '_acceptance/mau/evidence');
  const evals = [
    { id: 'E1', criterion: 'AC-1', executor: 'ui-check', ref: 'config:executors.ui-check', steps: ['mo trang /', 'chup man'], expected: 'thay bang' },
    { id: 'E2', criterion: 'AC-2', executor: 'test', cmd: 'echo e2', ref: 'config:executors.test.e2', expected: 'x' },
  ];
  const ra = { dauRa: '', lenhChep: '', loiUi: null };
  const ui = (call) => {
    const tao = (String(call.prompt).match(/TRUOC khi luu, chay nguyen van `([^`]+)`/) || [])[1];
    const p1 = duongKhung(call.prompt, 'E1', 'step1.png');
    try {
      if (tao) spawnSync('bash', ['-c', tao]);
      if (p1) { fs.mkdirSync(path.dirname(p1), { recursive: true }); fs.writeFileSync(p1, 'PNG-gia'); datMtime(p1, 5); }
      lam({ kho, EVD, prompt: call.prompt });
    } catch (e) { ra.loiUi = String(e && e.message || e); }
    return { exitCode: 0, outputTail: `asserted\nframes: ${p1}`, runId: '', cannotRun: false, screenshotPath: p1, observed: 'thay bang dung expected', networkObserved: 'clean' };
  };
  const chep = (call) => {
    ra.lenhChep = lenhChepTu(call.prompt);
    const r = spawnSync('bash', ['-c', ra.lenhChep], { encoding: 'utf8' });
    ra.dauRa = r.stdout || '';
    return { dauRa: ra.dauRa };
  };
  const out = await runWorkflow(WF, buildArgs({ repoRoot: kho.root, evals, contractPath: path.join(kho.root, '_acceptance/mau/contract.md') }), responderUi({ evals, ui, chep, khac, baseline }), src);
  const pUi = (out.calls.find(c => c.label === 'ui:E1') || {}).prompt || '';
  const pSyn = (out.calls.find(c => c.label === 'synthesize:report') || {}).prompt || '';
  return { ...out, ...ra, kho, EVD, pUi, pSyn };
}

// ── AC-8: một bộ trả lời của tác tử tìm lỗi, phản bác, phân loại cho mọi biến thể ─
// Hai bộ: PASS (chỉ một mục ngoài hợp đồng) và REJECT (một mục trong hợp đồng mức vừa, một mức nặng, một ngoài hợp đồng)
// — phép so không xanh suông trên một phán quyết.
const F_VUA = { title: 'thieu kiem tra rong', file: 'src/a.js', line: 3, severity: 'medium', detail: 'AC-1 hong khi danh sach rong' };
const F_NANG = { title: 'sai tong tien', file: 'src/a.js', line: 9, severity: 'high', detail: 'AC-1 cong sai tong' };
const F_NGOAI = { title: 'nut lech mau', file: 'src/b.js', line: 1, severity: 'low', detail: 'khong AC nao noi ve mau nut' };
export const BO_TRA_LOI = {
  PASS: { findings: [F_NGOAI], trong: [] },
  REJECT: { findings: [F_VUA, F_NANG, F_NGOAI], trong: [F_VUA.title, F_NANG.title] },
};
export const khacTheoBo = ({ findings, trong }) => (call) => {
  const l = call.label;
  if (l === 'review:bugs') return { findings };
  if (l.startsWith('review:')) return { findings: [] };
  if (l.startsWith('refute:')) return { refuted: false, reason: 'loi that' };
  if (l.startsWith('triage')) {
    const ds = (() => { try { return JSON.parse((String(call.prompt).match(/^Findings: (\[.*\])$/m) || [])[1]); } catch { return []; } })();
    return {
      contractUnreadable: false,
      triaged: ds.map(f => {
        const tr = trong.includes(f.title);
        return { tid: f.tid, title: f.title, file: f.file, inContract: tr, acRef: tr ? 'AC-1' : '', rationale: 'x', proposal: tr ? '' : 'known-limits', plain: tr ? '' : 'nut khac mau', can_cu: tr ? '' : 'nhe, nguoi dung khong mat gi' };
      }),
    };
  }
  return undefined;
};
// Đầu ra đối chứng dựng sẵn: dấu phụ thuộc `mt` (null = không dấu), lệnh 1 đỏ.
export const dauRaDo = mt => `__BL_BAT_DAU 1\n${mt ? `__BL_MT ${mt} node_modules\n` : ''}__BL 1 xong 1\n__BL_XONG`;

// Tệp chạy lạc của AC-7: chưa theo dõi, dưới evidence/ của hồ sơ, ghi sau mốc của lượt (mtime +5 giây).
export const taoTepLa = ({ EVD }) => { const p = path.join(EVD, 'runner/x.spec.ts'); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, 'test()\n'); datMtime(p, 5); };
// Bốn biến thể chỉ khác nhãn: đối chứng đỏ trên `sao` · đỏ trên `lien-ket` · đỏ không dấu · không dấu + tệp lạ dưới evidence/.
export const BIEN_THE = ['sao', 'lien-ket', 'khong-dau', 'tep-la'];
export async function chamBienThe({ bo, bien, src }) {
  const mt = bien === 'sao' || bien === 'lien-ket' ? bien : null;
  const baseline = call => kemGhiDung(call, { dauRa: dauRaDo(mt), results: [] });
  return chamUi({ lam: bien === 'tep-la' ? taoTepLa : () => {}, src, khac: khacTheoBo(bo), baseline });
}
// Phán quyết + danh sách mục trong / ngoài hợp đồng (chép ra khỏi realm của vm).
export const phanQuyetCua = res => JSON.stringify({
  verdict: res.verdict,
  trong: (res.rejectFindings || []).map(f => f.title),
  ngoai: (res.triaged || []).filter(f => !f.inContract).map(f => f.title),
});
