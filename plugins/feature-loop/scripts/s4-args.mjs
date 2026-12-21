#!/usr/bin/env node
// s4-args.mjs — sinh TRỌN args cho workflow S4 (acceptance-verify.js) bằng máy.
// Vì sao tồn tại: workflow script không có filesystem nên args phải chuẩn bị
// từ ngoài; bản soạn-tay-theo-văn-xuôi là lớp lỗi có đo (điều tra 29/08 —
// https://github.com/phanlemanh/acceptance-gate-kit/blob/0fe48c145d7ff6d230a736b1852dfbe3ecc0295b/docs/findings/2026-08-29-dieu-tra-luat-hoi-tu.md). Script này fail-CLOSED:
// bất kỳ nguồn nào thiếu/ref nào không giải được → exit 2 kèm tên phần hỏng,
// KHÔNG sinh tệp, KHÔNG đoán.
//
//   node s4-args.mjs --slug <slug> --root <repoRoot> [--round N]
//        [--carry-anchor <sha> | --no-carry] [--diff-base <ref>]
//        [--ag-root <path>] [--out <file>]
//
// exit 0 = tệp args (hoặc stdout) sinh xong · exit 2 = nguồn thiếu/hỏng ·
// exit 3 = usage (mã 4 «trần nhát sửa thước» đã gỡ 21/09 — nhan-trang-thai-va-reality
// AC-2; thay bằng thước chỉ-đọc trong lượt chấm). Chuỗi lệnh trong args giữ SẠCH (không nướng `cd` — ghim chỗ
// đứng là việc của từng LANE trong acceptance-verify.js; nướng vào lệnh sẽ phá
// lane baseline chạy worktree — xem design doc 2026-08-29, quyết định 2).
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { plan as lapKeHoachMang, globToRe, planSuites, boDocTepDoiGit, planInputs, bamDauVao, khaiDauVao, khoiEval, chuTieuChi, crossLayerACs } from './carry-plan.mjs';
import { TEP_LAN_GHI } from './lib/dung-lai-model.mjs';
import { DO_GLOBS, HO_SO_VAN_BAN_GLOBS, phanLoai } from './lib/phan-loai.mjs';
import { docCungLuot, lanCuoiCuaLuot, xetCungLuot } from './lib/cung-luot.mjs';
import { demThuocVat } from './thuoc-vat.mjs';
import { chupThuoc } from './chup-ho-so-da-thong.mjs';
import { hoiNgoaiInputs } from './lib/hoi-ngoai-inputs.mjs';
import { chupCay } from './lib/cay-doi.mjs';
import { mocMangSang, chonMoc } from './lib/moc-mang-sang.mjs';
import { docModelEvals } from './lib/lan-khoa.mjs';
import { napKhoaMacDinh, docSuitesAfterEvals, CAU_KMD_CU } from './lib/lan-khoa.mjs';
// Dòng riêng: ca SC5 (s4-args-lenh-dai-chay-rieng) dựng bản sao bằng cách thay NGUYÊN VĂN dòng import ngay trên.
import { docEvalBlankEnv } from './lib/lan-khoa.mjs';
import { nhanBiet } from './trong-dot.mjs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KNOWN = new Set(['slug', 'root', 'round', 'carry-anchor', 'no-carry', 'diff-base', 'ag-root', 'out', 'nhan-cay-moi']);

function usage(msg) { console.error(`s4-args: ${msg}\nusage: s4-args.mjs --slug <slug> --root <repoRoot> [--round N] [--carry-anchor <sha>|--no-carry] [--diff-base <ref>] [--ag-root <path>] [--out <file>] [--nhan-cay-moi]`); process.exit(3); }
function die(msg) { console.error(`s4-args: ${msg}`); process.exit(2); }

const flags = {};
{
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i += 1) {
    const tok = argv[i];
    if (!tok.startsWith('--')) usage(`tham số lạ (không phải cờ): ${tok}`);
    const name = tok.slice(2);
    if (!KNOWN.has(name)) usage(`cờ không nhận diện được: ${tok}`);
    if (name === 'no-carry' || name === 'nhan-cay-moi') { flags[name] = true; continue; }
    if (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) usage(`cờ ${tok} thiếu giá trị`);
    flags[name] = argv[i + 1]; i += 1;
  }
}
if (!flags.slug || !flags.root) usage('thiếu --slug hoặc --root');

const root = (() => { try { return fs.realpathSync(flags.root); } catch { return die(`--root không tồn tại: ${flags.root}`); } })();
const ws = path.join(root, '_acceptance', flags.slug);
const readOr = (p, what) => { try { return fs.readFileSync(p, 'utf8'); } catch { return die(`${what} không đọc được: ${p}`); } };
const configText = readOr(path.join(root, '_acceptance', 'config.yaml'), 'config.yaml');
const evalsText = readOr(path.join(ws, 'evals.yaml'), 'evals.yaml');
const contractPath = path.join(ws, 'contract.md');
const contractText = readOr(contractPath, 'contract.md');

// ── resolve acceptance-gate root (self-host: --ag-root; thường: resolve-plugin) ──
const AG_REQUIRES = [
  'skills/acceptance/references/judge-personas.md',
  'skills/acceptance/references/evidence-report-template.md',
  'skills/acceptance/references/tool-kill-rule.md',
  'lib/evidence-core.cjs',
  'lib/eval-yaml.cjs',
  'lib/nhan-canh-gay.cjs',
];
let agRoot = flags['ag-root'];
if (!agRoot) {
  try {
    const rp = path.join(HERE, 'resolve-plugin.mjs');
    const out = execFileSync(process.execPath, [rp, '--plugin', 'acceptance-gate', ...AG_REQUIRES.flatMap(r => ['--require', r])], { encoding: 'utf8' });
    agRoot = out.trim().split('\n').pop();
  } catch (e) { die(`không resolve được plugin acceptance-gate: ${String(e.message || e).split('\n')[0]}`); }
}
agRoot = (() => { try { return fs.realpathSync(agRoot); } catch { return die(`--ag-root không tồn tại: ${agRoot}`); } })();
for (const r of AG_REQUIRES) if (!fs.existsSync(path.join(agRoot, r))) die(`acceptance-gate root thiếu ${r} (root: ${agRoot})`);

const require_ = createRequire(import.meta.url);
const { resolveConfigKey, resolveConfigList, frontmatterField, parseFlowValue, machineEvalIdsSkipped, evalListsOf, moTaCanhBao } = require_(path.join(agRoot, 'lib', 'evidence-core.cjs'));
if (typeof resolveConfigList !== 'function') die('acceptance-gate quá cũ: lib/evidence-core.cjs không có resolveConfigList (cần ≥ 2.9.0) — cập nhật plugin');
if (typeof machineEvalIdsSkipped !== 'function') die('acceptance-gate quá cũ: lib/evidence-core.cjs không có machineEvalIdsSkipped (cần ≥ 2.12.0) — cập nhật plugin');
// MỘT bộ bóc nháy dùng chung cho mọi đường giá-trị-bị-thi-hành (hồ sơ
// release-2-11-0). Thiếu hàm = plugin cũ hơn 2.11.0: fail-CLOSED có tên, KHÔNG
// rơi về mệnh đề cũ — rơi về nó chính là đường xanh-giả vòng này đóng.
// MỘT cổng tách token dùng chung cho mọi giá trị YAML một dòng (hồ sơ
// release-2-11-0, đường A). Thiếu nó = plugin cũ hơn 2.11.0: fail-CLOSED có
// tên, KHÔNG rơi về biểu thức tự viết — rơi về đó chính là khuôn sai mà
// STOP-PATCHING đã bắt.
if (typeof parseFlowValue !== 'function') die('acceptance-gate quá cũ: lib/evidence-core.cjs không có parseFlowValue (cần ≥ 2.11.0) — cập nhật plugin');
// MỘT bộ đọc trường danh sách (hồ sơ evals-sat-le-doc-du): thiếu = plugin cũ — fail-CLOSED có tên, KHÔNG
// rơi về bộ đọc tự viết (bộ ấy chỉ nhận khoá cột 4 và đánh rơi im lặng tệp sát lề).
if (typeof evalListsOf !== 'function' || typeof moTaCanhBao !== 'function') die('acceptance-gate quá cũ: lib/evidence-core.cjs không có evalListsOf (cần bản có hồ sơ evals-sat-le-doc-du) — cập nhật plugin');
const { parseEvals, expectedExits } = require_(path.join(agRoot, 'lib', 'eval-yaml.cjs'));
// Bên đọc DUY NHẤT của nhãn cạnh gãy (chet · mu · vat) — s4-args GỌI nó, không chép luật.
const nhanCanhGay = require_(path.join(agRoot, 'lib', 'nhan-canh-gay.cjs'));
// Hồ sơ va-loi-dot-nen: tệp lệnh của eval (C1), paths vắng (C6), tự tính điểm rẽ (C7) — một nguồn với thẻ Cổng Bằng
// chứng. Gốc acceptance-gate đời cũ không có lib → bỏ qua ba việc ấy, args như trước.
const tepLenh = fs.existsSync(path.join(agRoot, 'lib', 'tep-lenh.cjs')) ? require_(path.join(agRoot, 'lib', 'tep-lenh.cjs')) : null;

// ── Bảng trường bắt buộc: RÚT TỪ CHÍNH BÊN ĐỌC, không gõ tay ──────────────
// Bên viết (script này) và bên đọc (acceptance-verify.js) từng trôi khỏi nhau:
// danh sách field gõ tay ở đây thiếu `steps`, nên hồ sơ có eval ui-check sinh
// ra args mà workflow chắc chắn BLOCK — script vẫn exit 0 (S4-r1, AC-1). Nay
// đọc khối marker EVAL-REQUIRED-FIELDS của workflow làm nguồn DUY NHẤT.
const wfPath = path.join(HERE, '..', 'workflows', 'acceptance-verify.js');
const EVAL_REQUIRED = (() => {
  let src; try { src = fs.readFileSync(wfPath, 'utf8'); } catch { return die(`không đọc được ${wfPath} để rút bảng trường bắt buộc`); }
  const lines = src.split('\n');
  const a = lines.findIndex(l => l.includes('<<<EVAL-REQUIRED-FIELDS'));
  const b = lines.findIndex(l => l.includes('EVAL-REQUIRED-FIELDS>>>'));
  if (a === -1 || b === -1 || b <= a) die(`không rút được khối marker EVAL-REQUIRED-FIELDS trong ${wfPath} — bên đọc đổi khuôn, KHÔNG đoán`);
  const out = {};
  for (const l of lines.slice(a + 1, b)) {
    const m = l.match(/^\s*'([\w-]+)':\s*\{\s*str:\s*\[([^\]]*)\],\s*arr:\s*\[([^\]]*)\]/);
    if (!m) continue;
    const pick = s => s.split(',').map(x => x.trim().replace(/^'|'$/g, '')).filter(Boolean);
    out[m[1]] = { str: pick(m[2]), arr: pick(m[3]) };
  }
  if (!Object.keys(out).length) die(`khối EVAL-REQUIRED-FIELDS rỗng trong ${wfPath}`);
  return out;
})();
const uniq = a => [...new Set(a)];
const REQ_STR = uniq(Object.values(EVAL_REQUIRED).flatMap(v => v.str)).filter(k => k !== 'id');
const REQ_ARR = uniq(Object.values(EVAL_REQUIRED).flatMap(v => v.arr));
// Khoảng hợp lệ của `long_running` RÚT từ khối LONG-RUNNING-RANGE của bên đọc (lenh-dai-chay-rieng
// AC-1) — bên viết kiểm cùng khoảng, không chép số.
const LONG_RUNNING = (() => {
  const src = fs.readFileSync(wfPath, 'utf8');
  const m = src.match(/<<<LONG-RUNNING-RANGE([\s\S]*?)LONG-RUNNING-RANGE>>>/);
  const so = k => Number(((m && m[1].match(new RegExp(`const ${k} = (\\d+)`))) || [])[1]);
  const r = { min: so('LONG_RUNNING_MIN'), max: so('LONG_RUNNING_MAX') };
  if (!Number.isInteger(r.min) || !Number.isInteger(r.max)) die(`không rút được khối LONG-RUNNING-RANGE trong ${wfPath} — bên đọc đổi khuôn, KHÔNG đoán`);
  return r;
})();

// ── evals: scalar qua parser dùng chung + list fields quét cục bộ ──────────
const evals = parseEvals(evalsText, uniq([...REQ_STR, 'executor', 'expected', 'runs', 'long_running', 'ref', 'chay_rieng']));
if (!evals.length) die('evals.yaml không có eval nào (hoặc không parse được)');
// ── ô tự khai `status: not-run`: CÙNG hàm với làn ghim lại và bên đọc pin
// (lib/evidence-core.cjs). Lượt chấm không thi hành ô ấy; tệp args GỌI TÊN nó để
// báo cáo nói ra, không im. Khoá vắng hẳn khi không ô nào khai (cùng luật evals_not_run).
const evalsNotRun = machineEvalIdsSkipped(evalsText);
if (evalsNotRun === null) die('không đọc được lời khai not-run: lib/eval-yaml.cjs vắng ở gốc acceptance-gate — KHÔNG đoán');
if (evalsNotRun.length) {
  for (let i = evals.length - 1; i >= 0; i--) if (evalsNotRun.includes(evals[i].id)) evals.splice(i, 1);
  if (!evals.length) die('mọi eval đều khai status: not-run — không còn gì để chấm');
  console.error(`s4-args: không chạy theo hồ sơ: ${evalsNotRun.join(', ')}`);
}

// ── kỳ vọng mã thoát: nguồn DUY NHẤT là expectedExits (lib/eval-yaml.cjs).
// Workflow chạy không có filesystem nên không tự đọc evals.yaml được — script
// này là nơi RÚT kỳ vọng và mang vào tệp args, dưới tên đã đổi dạng
// `expectedExit` trên từng phần tử `evals[]`. errs không rỗng → fail-CLOSED
// ngay, không đoán, không sinh tệp.
const { byId: expById, errs: expErrs } = expectedExits(evalsText);
if (expErrs.length) {
  console.error(`s4-args: evals.yaml khai mã thoát mong đợi sai luật —\n  ${expErrs.join('\n  ')}`);
  process.exit(2);
}
for (const e of evals) e.expectedExit = expById.get(e.id) || 0;
let canhBaoDanhSach = [];
{ // list fields — MỘT bộ đọc ở lib (evalListsOf, hồ sơ evals-sat-le-doc-du): sát lề, thụt, khối, một dòng, neo.
  // Danh sách không đọc được (bí danh, khối chữ, ánh xạ, khoá trống) lên MỘT dòng gọi tên — không im.
  const LIST_KEYS = uniq([...REQ_ARR, 'inputs', 'paths', 'evidence_required']);
  const { byId, canhBao } = evalListsOf(evalsText, LIST_KEYS);
  for (const e of evals) { const f = byId.get(e.id); if (f) for (const k of LIST_KEYS) if (Array.isArray(f[k])) e[k] = f[k].slice(); }
  const con = new Set(evals.map(e => e.id));
  canhBaoDanhSach = canhBao.filter(c => con.has(c.id)).map(moTaCanhBao);
  if (canhBaoDanhSach.length) console.error(`s4-args: danh sách không đọc được: ${canhBaoDanhSach.join(', ')}`);
}
// `inputs` của judgment tính từ GỐC KHO — cùng gốc với `paths` và mọi đường dẫn
// khác trong evals.yaml. Bản cũ giải theo thư mục hồ sơ `_acceptance/<slug>/`
// trong khi skill sinh evals viết theo gốc kho: args sinh xong, exit 0, mà mọi
// input trỏ vào file không có, hội đồng đọc file rỗng (crm, 05/09). Input vắng
// trên đĩa là lỗi hồ sơ → exit 2 gọi tên, KHÔNG sinh tệp; nếu file lại có ở
// đường cũ (theo hồ sơ) thì nói luôn cách viết lại — máy suy được thì máy điền.
// Ngoại lệ duy nhất: bằng chứng của CHÍNH hồ sơ đang chấm (`_acceptance/<slug>/
// evidence/…`) do ui-check sinh TRONG lúc chấm nên chưa có lúc sinh args — vẫn
// giải thành đường tuyệt đối, khai một dòng; vắng lúc chấm thì hội đồng trả
// UNCERTAIN theo luật sẵn có. Hồ sơ khác không sinh gì trong vòng này: vắng là
// lỗi thật. Đường tồn tại mà là thư mục cũng là lỗi thật — hội đồng không đọc
// được thư mục, và khối P3 sẽ băm lại mỗi vòng mà không ai biết vì sao.
const EVIDENCE_PREFIX = path.posix.join('_acceptance', flags.slug, 'evidence') + '/';
function resolveJudgmentInput(e, p) {
  const abs = path.isAbsolute(p) ? p : path.resolve(root, p);
  const st = fs.statSync(abs, { throwIfNoEntry: false });
  if (st && st.isFile()) return abs;
  if (st) return die(`eval ${e.id} (judgment): input là thư mục, không phải file: ${p} (${abs}) — hội đồng không đọc được thư mục, KHÔNG sinh tệp`);
  const norm = path.posix.normalize(p.split(path.sep).join('/'));
  if (!path.isAbsolute(p) && norm.startsWith(EVIDENCE_PREFIX)) {
    console.error(`s4-args: eval ${e.id}: input ${p} chưa có — nằm trong evidence/ của chính hồ sơ, được phép sinh trong lúc chấm; vắng lúc chấm thì hội đồng trả UNCERTAIN`);
    return abs;
  }
  const legacy = path.isAbsolute(p) ? null : path.resolve(ws, p);
  const hint = legacy && fs.existsSync(legacy)
    ? ` — file này CÓ ở ${legacy}: inputs tính từ GỐC KHO như paths, viết lại thành «${path.relative(root, legacy)}»`
    : '';
  return die(`eval ${e.id} (judgment): input không tồn tại trên đĩa: ${p} (tìm ở ${abs})${hint} — hội đồng sẽ đọc file rỗng, KHÔNG sinh tệp`);
}
const chayRiengKhai = new Set(); // id eval khai `chay_rieng: true` — xem vòng dưới
for (const e of evals) {
  if (e.runs) { const n = parseInt(e.runs, 10); if (Number.isFinite(n) && n > 1) e.runs = n; else delete e.runs; } else delete e.runs;
  // `long_running: <phút>` (lenh-dai-chay-rieng AC-1): lệnh dài hơn trần công cụ — workflow chạy nền và
  // chờ. Sai thì DỪNG có tên: đoán một số khác là hoặc chờ quá ngắn (BLOCKED giả) hoặc treo lượt chấm.
  if (e.long_running !== undefined && String(e.long_running).trim() !== '') {
    const raw = String(e.long_running).trim();
    if (!/^\d+$/.test(raw) || Number(raw) < LONG_RUNNING.min || Number(raw) > LONG_RUNNING.max) die(`eval ${e.id}: long_running "${raw}" không hợp lệ — số phút nguyên ${LONG_RUNNING.min}..${LONG_RUNNING.max} (thời lượng tối đa dự kiến của lệnh), KHÔNG sinh tệp`);
    if (e.executor !== 'test' && e.executor !== 'script') die(`eval ${e.id}: long_running chỉ dành cho eval test/script (đang là ${e.executor || '(vắng)'}), KHÔNG sinh tệp`);
    e.longRunning = Number(raw);
  }
  delete e.long_running;
  // `chay_rieng: true` (hồ sơ eval-chay-dung-moi-truong AC-6): hồ sơ tự nói eval này dựng tài nguyên chung (cơ sở dữ liệu,
  // thư mục tạm, cổng) — lệnh của nó vào chuỗi CHẠY RIÊNG đã có (tuần tự, sau nhóm song song và chuỗi bộ test), cùng chỗ
  // với eval trong feature_loop.model_evals. Chỉ nhận true/false; khác → dừng có tên, KHÔNG đoán. Trường không đi vào eval
  // trong args (vắng → args như trước vòng từng byte).
  if (e.chay_rieng !== undefined && String(e.chay_rieng).trim() !== '') {
    const raw = String(e.chay_rieng).trim().replace(/^['"]|['"]$/g, '');
    if (raw !== 'true' && raw !== 'false') die(`eval ${e.id}: chay_rieng "${raw}" không hợp lệ — chỉ nhận true hoặc false, KHÔNG sinh tệp`);
    if (raw === 'true') chayRiengKhai.add(e.id);
  }
  delete e.chay_rieng;
  if (e.cmd && e.cmd.startsWith('config:')) {
    const ref = e.cmd;
    const val = resolveConfigKey(configText, ref.slice('config:'.length));
    if (!val) die(`ref không giải được trong config.yaml: ${ref} (eval ${e.id})`);
    e.ref = ref; e.cmd = val;
  } else if (e.cmd && !e.ref) {
    // C1 (hồ sơ va-loi-dot-nen): eval lệnh chữ mang `ref` = tệp lệnh mà CHÍNH bên đọc L2 nhận (lib/tep-lenh.cjs hỏi
    // isAuthenticVerifier) — bước tổng hợp chép `verifier:` từ đây, không tự điền. `ref:` tự khai thì giữ. Không tệp nào
    // được nhận → nói thẳng «không có nguồn» (workflow chốt đúng chữ ấy), không để bước tổng hợp bịa.
    const t = tepLenh ? tepLenh.tepLenhCua(e.cmd, root) : { tep: null };
    if (t.tep) e.ref = t.tep;
    else if (tepLenh) {
      e.refKhongNguon = true;
      console.error(`s4-args: cảnh báo: eval ${e.id} là lệnh chữ không trỏ tệp lệnh nào bên đọc nhận — verifier sẽ ghi «không có nguồn»`);
    }
  } else if (e.executor === 'ui-check' && !e.ref && tepLenh && typeof tepLenh.refGiaoDienCua === 'function') {
    // L4a (hồ sơ va-loi-luot-cham-issue-156): eval giao diện không khai `ref` nhận khoá cấu hình đầu tiên mà CHÍNH bên đọc
    // L2 nhận (lib/tep-lenh.cjs hỏi isAuthenticVerifier) — bước tổng hợp chép `verifier:` từ đây, không tự điền. Không
    // khoá nào → để như cũ (không `ref`, không `refKhongNguon` — bên đọc không nhận chữ ấy) và nói cách sửa; không dừng.
    const refUi = tepLenh.refGiaoDienCua(path.join(root, '_acceptance', 'config.yaml'), configText);
    if (refUi) e.ref = refUi;
    else console.error(`s4-args: cảnh báo: eval ${e.id} (ui-check) không khai ref và config không có khoá nào trong executors.ui-check, executors.design.ui_check, capture.ui — khai «ref: config:<khoá>» cho eval`);
  }
  // Răng hỏi-ngoài-inputs (hồ sơ thuoc-biet-truoc-khong-phan-duoc): hội đồng chỉ
  // đọc đúng các tệp trong `inputs` — không diff, không lệnh (lời giao việc ở
  // acceptance-verify.js) — nên câu hỏi đòi diff của lượt hay bảo chạy lệnh có
  // phán quyết biết trước: UNCERTAIN, bất kể vật. Chặn TRƯỚC lượt chấm, không tốn
  // giám khảo nào. Chạy trước khi giải inputs: tệp tên «diff» không miễn — diff là
  // lịch sử đóng băng, P3 băm inputs sẽ mang phán quyết cũ sang mã mới.
  if (e.executor === 'judgment') {
    const hoi = hoiNgoaiInputs(e.question);
    if (hoi) die(`eval ${e.id} (judgment): câu hỏi đòi thứ hội đồng không đọc được — «${hoi}». Hội đồng chỉ đọc đúng các tệp trong inputs: không đọc diff, không chạy lệnh — phán quyết biết trước là UNCERTAIN, bất kể vật. KHÔNG sinh tệp. Tách câu hỏi theo từng vế: (a) vế đo được bằng lệnh → eval script/test của kho đo TRẠNG THÁI cây, không đo diff (sau gộp diff rỗng, phép đo xanh rỗng), và phải xanh trên cây hiện tại trước khi nhận (eval máy đỏ → REJECT, baseline không cứu); (b) vế cần phán → viết lại câu hỏi về TỆP có trong inputs (tệp mã nguồn được, diff/patch không). Luật: eval-executors.md «Pick the grader per clause»`);
  }
  if (e.executor === 'judgment' && Array.isArray(e.inputs)) e.inputs = e.inputs.map(p => resolveJudgmentInput(e, p));
  for (const k of Object.keys(e)) if (e[k] === '' || e[k] == null) delete e[k];
}
// Fail-CLOSED theo ĐÚNG bảng của bên đọc: sinh tệp thiếu trường bắt buộc là
// đẩy một lượt BLOCKED chắc chắn xuống workflow, trong khi SKILL cấm soạn tay
// — tức ngõ cụt đốt round. Thà exit 2 có tên ngay ở đây.
for (const e of evals) {
  const need = EVAL_REQUIRED[e.executor];
  if (!need) die(`eval ${e.id}: executor "${e.executor || '(vắng)'}" không có trong bảng EVAL-REQUIRED-FIELDS của workflow (${Object.keys(EVAL_REQUIRED).join(' | ')})`);
  for (const k of need.str) if (typeof e[k] !== 'string' || !e[k].trim()) die(`eval ${e.id} (${e.executor}): thiếu trường bắt buộc "${k}" — workflow sẽ BLOCKED, không sinh tệp`);
  for (const k of need.arr) if (!Array.isArray(e[k]) || !e[k].length || e[k].some(x => typeof x !== 'string' || !x.trim())) die(`eval ${e.id} (${e.executor}): thiếu/hỏng trường mảng bắt buộc "${k}" — workflow sẽ BLOCKED, không sinh tệp`);
}

// ── suiteCommands từ feature_loop.suite_keys — reader dùng chung với làn re-pin
// (resolveConfigList trong evidence-core): hai làn không được đọc suite_keys khác nhau.
const suiteKeysKhai = resolveConfigList(configText, 'feature_loop.suite_keys');
if (!suiteKeysKhai.length) die('config.yaml thiếu feature_loop.suite_keys (hoặc rỗng) — khai danh sách suite chạy mỗi lượt rồi chạy lại');
// ── Bộ test đọc từ CI (bo-test-doc-tu-ci): khoá khai trong `feature_loop.suites_from_ci` KHÔNG chạy trong lượt chấm —
// CI của PR chạy chúng, `doc-ci.mjs` đọc kết quả sau lượt. Một bộ đọc với doc-ci, thẻ và bước máy đã thông. Khoá vắng
// hay rỗng → `bat: false`: args như bản trước từng byte. Khai sai khuôn → dừng có tên trước khi ghi tệp.
const khaiCi = (() => {
  const p = path.join(agRoot, 'scripts', 'doc-ci-trang-thai.cjs');
  return fs.existsSync(p) ? require_(p).docKhaiCi(configText, { resolveConfigKey, resolveConfigList }) : { bat: false };
})();
if (khaiCi.bat && khaiCi.loi) die(`feature_loop.suites_from_ci khai sai khuôn — ${khaiCi.loi}`);
const tuCi = new Set(khaiCi.bat ? khaiCi.dong.map(d => d.key) : []);
const suiteKeys = suiteKeysKhai.filter(k => !tuCi.has(k));
const suiteCommands = suiteKeys.map(k => resolveConfigKey(configText, k) || die(`suite_keys trỏ key không giải được: ${k}`));
const suitesFromCi = khaiCi.bat
  ? [...tuCi].map(key => ({ key, cmd: resolveConfigKey(configText, key) || die(`suites_from_ci trỏ key không giải được: ${key}`), jobs: khaiCi.dong.filter(d => d.key === key).map(d => d.mau) }))
  : null;
// ── bo-bai-chung-khai-duoc-lenh-dai: `feature_loop.suite_long_running` = danh sách chuỗi "<khoá bộ test> <phút>" (cùng
// khuôn và cùng bộ đọc với suite_paths — tên khoá bộ test có dấu chấm nên không làm khoá con được). Khoảng phút là khối
// LONG-RUNNING-RANGE của bên đọc (LONG_RUNNING ở trên). Dòng sai khuôn/khoảng hay khoá khai hai lần → dừng có tên; khoá
// không có trong suite_keys → cảnh báo rồi bỏ qua (lệ suite_paths); khoá đọc từ CI → một dòng rồi bỏ qua (không chạy
// trong lượt). `cmd` lấy từ CHÍNH suiteCommands cùng chỉ số, nên bên đọc kiểm «cmd thuộc suiteCommands» không chặn oan.
// Khoá vắng hay không còn phần tử → không trường: args như bản trước từng byte.
const suitesLongRunning = (() => {
  const dong = resolveConfigList(configText, 'feature_loop.suite_long_running');
  if (!dong.length) return null;
  const phutCua = new Map();
  for (const raw of dong) {
    const m = String(raw).trim().match(/^(\S+)\s+(\S+)$/);
    if (!m || !/^\d+$/.test(m[2]) || Number(m[2]) < LONG_RUNNING.min || Number(m[2]) > LONG_RUNNING.max) die(`feature_loop.suite_long_running có dòng sai «${raw}» — khuôn đúng là "<khoá bộ test> <phút>", phút nguyên ${LONG_RUNNING.min}..${LONG_RUNNING.max}, KHÔNG sinh tệp`);
    if (phutCua.has(m[1])) die(`feature_loop.suite_long_running khai ${m[1]} hai lần — một bộ bài một số phút, KHÔNG sinh tệp`);
    phutCua.set(m[1], Number(m[2]));
  }
  for (const k of phutCua.keys()) {
    if (tuCi.has(k)) console.error(`s4-args: feature_loop.suite_long_running khai ${k} — khoá đọc từ CI (feature_loop.suites_from_ci), không chạy trong lượt chấm, bỏ qua`);
    else if (!suiteKeys.includes(k)) console.error(`s4-args: cảnh báo: feature_loop.suite_long_running khai ${k} — khoá không có trong feature_loop.suite_keys, bỏ qua`);
  }
  const ra = suiteKeys.map((key, i) => ({ key, cmd: suiteCommands[i], phut: phutCua.get(key) })).filter(x => x.phut !== undefined);
  return ra.length ? ra : null;
})();
// ── H2b (luot-cham-khong-chay-lai-dieu-da-biet): `feature_loop.suites_after_evals: true` — chuỗi lệnh bộ test chỉ mở
// sau nhánh eval, và không mở khi một lệnh eval đỏ. Khai `false` → args không có trường, lượt như bản trước. Vắng = bật
// (hồ sơ luot-cham-chi-sinh-khi-vat-doi: khoá làn may-bat, giá trị ở lib/khoa-mac-dinh.cjs; bộ máy đời cũ thiếu tệp → tắt
// như trước vòng, một dòng cờ vàng). Giá trị khác true/false → dừng có tên: đoán một nghĩa là đổi thời lượng hay độ phủ
// lượt chấm mà không ai khai.
const kmd = napKhoaMacDinh(agRoot, { resolveConfigKey });
if (kmd.cu) console.error(`s4-args: cảnh báo: ${CAU_KMD_CU}`);
const suitesAfterEvals = (() => {
  try { return docSuitesAfterEvals(configText, kmd); } catch (e) { return die(`${e.message} — KHÔNG sinh tệp`); }
})();
// Khoá làn may-bat thứ ba (M4 · AC-6): đọc ở đây cho mọi lần sinh — giá trị sai dừng có tên, kể cả khi nhánh không áp.
const cungLuotBat = (() => {
  try { return docCungLuot(configText, kmd); } catch (e) { return die(`${e.message} — KHÔNG sinh tệp`); }
})();

// ── models (optional block feature_loop.models) ────────────────────────────
const models = (() => {
  const lines = configText.split('\n'); const out = {};
  let inFl = false; let inModels = false;
  for (const raw of lines) {
    const line = raw.replace(/\t/g, '  ');
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const indent = line.length - line.trimStart().length;
    if (indent === 0) { inFl = line.trim() === 'feature_loop:'; inModels = false; continue; }
    if (!inFl) continue;
    if (indent === 2) { inModels = line.trim() === 'models:'; continue; }
    if (inModels && indent >= 4) { const m = line.trim().match(/^([\w-]+):\s*(.*)$/); if (m) out[m[1]] = parseFlowValue(m[2]).value; }   // `(.*)$` cả phần còn lại — `(\S+)` cắt `"sonnet 4.6"` thành `"sonnet` còn nháy MỞ; cắt chú thích là việc của cổng chung
  }
  return Object.keys(out).length ? out : null;
})();

// ── contract / git facts ───────────────────────────────────────────────────
const riskTier = frontmatterField(contractText, 'risk_tier');
if (!riskTier) die('contract.md thiếu risk_tier trong frontmatter');
// Trần thời gian cho lệnh git CÓ MẠNG (hỏi remote chạy mỗi lần sinh args):
// remote sau tường lửa bị nuốt gói sẽ treo, và bước chuẩn bị args treo theo cho
// tới khi công cụ giết — đúng lớp REJECT-giả. 10 giây đủ cho remote lành.
const REMOTE_TIMEOUT_MS = 10_000;
// Mọi lệnh git đi qua MỘT cửa fail-closed: ref hỏng phải cho exit 2 kèm tên
// phần hỏng như mọi nguồn khác, không phải stack trace Node + exit 1 (mã không
// nằm trong bảng script tự khai, và SKILL bắt trình NGUYÊN VĂN cho người) — S4-r2.
const git = (...a) => {
  try { return execFileSync('git', ['-C', root, ...a], { encoding: 'utf8' }).trim(); }
  catch (e) { return die(`lệnh git thất bại: git ${a.join(' ')} — ${String((e && e.stderr) || (e && e.message) || '').split('\n')[0].trim() || 'không rõ nguyên nhân'}`); }
};
// HAI VAI của một lệnh git, hai hàm có tên riêng. `git()` ở trên là ĐỌC BẮT
// BUỘC: hỏng thì die() → thoát tiến trình. `gitTry()` dưới đây là phép DÒ:
// hỏng là chuyện bình thường, trả null và đi tiếp. Trộn hai vai chính là lỗi
// đã nổ: vòng dò gọi `git()` trong try/catch, mà thoát-tiến-trình KHÔNG ném,
// nên catch là mã chết và danh sách tên chỉ còn hiệu lực cho tên đầu.
const gitTry = (...a) => {
  try { return execFileSync('git', ['-C', root, ...a], { encoding: 'utf8', timeout: REMOTE_TIMEOUT_MS }).trim(); }
  catch { return null; }
};
// <<<MAIN-BRANCH-CANDIDATES
const MAIN_BRANCH_CANDIDATES = ['main', 'master', 'develop', 'trunk'];
// MAIN-BRANCH-CANDIDATES>>>
// <<<PROBE-REGION
// Vùng DÒ tên nhánh chính. Mọi lời gọi git trong vùng này PHẢI là gitTry —
// phép đo neo vào chính hai marker này, không vào hình dạng mã quanh nó.
let mainBranch = null;
let mainBranchSource = 'none';
let remoteDeclared = null;
{
  const out = gitTry('remote', 'show', 'origin');
  const m = out && out.match(/HEAD branch:\s*(\S+)/);
  // Tên remote khai chỉ dùng được khi nó GIẢI ĐƯỢC ở cây này. Checkout
  // single-branch/shallow (mặc định của nhiều bộ CI) chỉ có ref nhánh feature:
  // `refs/heads/main` vắng dù remote vẫn khai «HEAD branch: main». Đưa thẳng tên
  // đó vào phép đọc bắt buộc là chết với ĐÚNG thông điệp mà AC-2 gọi là sai loại.
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi (M2 · AC-3): `origin/<tên>` thử TRƯỚC ref cục bộ. Ref cục bộ cũ (không kéo về từ
  // lâu) làm merge-base lùi xa, vùng vật phình ra mọi tệp nhánh chính đã gộp (PR 164: 280 tệp). Nhãn nguồn nói đúng ref đã
  // dùng: `remote` cho `origin/<tên>`, `cuc-bo` cho ref cục bộ.
  if (m && m[1] !== '(unknown)') {
    remoteDeclared = m[1];
    for (const cand of [`origin/${m[1]}`, m[1]]) {
      if (gitTry('rev-parse', '--verify', '--quiet', cand) !== null) { mainBranch = cand; mainBranchSource = cand.startsWith('origin/') ? 'remote' : 'cuc-bo'; break; }
    }
  }
}
// Vòng dò tên quen chỉ chạy khi remote KHÔNG khai gì. Remote đã khai một tên mà
// tên đó không giải được ⇒ nhận bừa tên khác là đổi một tiếng kêu to thành một
// câu trả lời SAI êm ru: mốc so sánh lấy từ nhánh không liên quan, exit 0, và cả
// lượt chấm chạy trên diff sai. Hồi quy do chính S4-r1/r2 đẻ ra, đóng ở S4-r4.
if (!mainBranch && !remoteDeclared) {
  for (const b of MAIN_BRANCH_CANDIDATES) {
    for (const cand of [`origin/${b}`, b]) {
      if (gitTry('rev-parse', '--verify', '--quiet', cand) !== null) { mainBranch = cand; mainBranchSource = cand.startsWith('origin/') ? 'remote' : 'cuc-bo'; break; }
    }
    if (mainBranch) break;
  }
}
// PROBE-REGION>>>
let diffBase;
if (flags['diff-base']) diffBase = git('rev-parse', flags['diff-base']);
else if (mainBranch) diffBase = git('merge-base', mainBranch, 'HEAD');
else if (remoteDeclared) die(`remote khai nhánh chính «${remoteDeclared}» nhưng cây này không giải được ref đó (thử cả «origin/${remoteDeclared}») — KHÔNG đoán sang tên khác; truyền --diff-base <ref>`);
else die(`không nhận diện được nhánh chính (không remote, không ${MAIN_BRANCH_CANDIDATES.join('/')}) — truyền --diff-base <ref>`);
const invokedSha = git('rev-parse', 'HEAD');

// ── T2 (khoi-tim-loi-tra-phi-theo-vat): VÙNG VẬT — tên máy đọc cho «vật được giao» ──
// <<<NGOAI-VAT
// Ngoài-vật = lời khai `risk_tiers.t1_skip_globs` của repo («tệp mà một thay đổi chỉ
// chạm nó thì không phải hành vi» — chính là phần bù của vùng vật) + VĂN BẢN hồ sơ
// vòng (.md/.jsonl trong thư mục hồ sơ). KHÔNG thêm khoá config nào.
//
// Ở LẠI vùng vật, có chủ đích:
//   · mã răng trong thư mục hồ sơ, evals.yaml, config.yaml — «thước tự dối» là lớp lỗi
//     tỉ lệ cao nhất kit đo được; 17/94 finding trong hợp đồng của crm-onehub nằm trên
//     mã răng, và chỉ 2 trong số đó đến từ lens đo.
//   · MỌI tệp được khai trong `paths` của một eval, bất kể đuôi — một fixture văn bản
//     là ĐẦU VÀO CỦA THƯỚC. Loại nó khỏi delta thì sửa fixture xong eval vẫn được carry
//     màu xanh CŨ, và chiều đỏ mà eval tự hứa không bao giờ nổ (chiều FAIL-OPEN,
//     gap-probe 14/09 bắt trên chính hồ sơ này).
//
// MỘT hàm cho CẢ `vungVat` LẪN `deltaFiles`: trước T2 hai chỗ lọc bằng hai mệnh đề
// khác nhau (`deltaFiles` lọc thô theo tiền tố `_acceptance/`), và hai khuôn thì trôi.
const t1SkipGlobs = (() => {
  try { const v = resolveConfigList(configText, 'risk_tiers.t1_skip_globs'); return Array.isArray(v) ? v : []; }
  catch { return []; }   // repo không khai → chỉ bỏ văn bản hồ sơ
})();
const ngoaiVatGlobs = [...t1SkipGlobs, ...HO_SO_VAN_BAN_GLOBS];
const ngoaiVatRes = ngoaiVatGlobs.map(globToRe);
const pathsKhaiRes = evals.flatMap(e => (Array.isArray(e.paths) ? e.paths : [])).map(globToRe);
const laNgoaiVat = f => !pathsKhaiRes.some(re => re.test(f)) && ngoaiVatRes.some(re => re.test(f));
// NGOAI-VAT>>>
const diffTatCa = git('diff', '--name-only', `${diffBase}..HEAD`).split('\n').filter(Boolean);
// ── Lệnh riêng của hồ sơ thêm vào tệp cấu hình chung (hồ sơ tep-chung-khong-chan-gop, AC-8): một dòng cảnh báo, không
// chặn. Khoá `config:` của eval mà gốc vòng chưa có VÀ không hồ sơ nào khác dùng là lệnh riêng của hồ sơ này nằm sai
// chỗ — mỗi PR thêm khoá kiểu ấy là một chỗ xung đột khi gộp. Câu luật rút từ khối LENH-HO-SO của SKILL cùng gói.
{
  const cfgGoc = gitTry('show', `${diffBase}:_acceptance/config.yaml`);
  if (cfgGoc != null) {
    const accDir = path.join(root, '_acceptance');
    const khacDung = khoa => fs.readdirSync(accDir, { withFileTypes: true })
      .filter(x => x.isDirectory() && x.name !== flags.slug)
      .some(x => { try { return new RegExp(`config:${khoa.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w.-])`).test(fs.readFileSync(path.join(accDir, x.name, 'evals.yaml'), 'utf8')); } catch { return false; } });
    let cau = '';
    try { const m = fs.readFileSync(path.join(path.dirname(decodeURIComponent(new URL(import.meta.url).pathname)), '..', 'skills', 'feature-loop', 'SKILL.md'), 'utf8').match(/<!-- <<<LENH-HO-SO -->\n([\s\S]*?)\n[ \t]*<!-- LENH-HO-SO>>> -->/); if (m) cau = ' ' + m[1].trim(); } catch { /* vắng khối: chỉ dòng đầu */ }
    for (const e of evals) {
      if (!e.ref || !e.ref.startsWith('config:')) continue;
      const khoa = e.ref.slice('config:'.length);
      if (resolveConfigKey(cfgGoc, khoa) || khacDung(khoa)) continue;
      process.stderr.write(`s4-args: cảnh báo: eval ${e.id} dùng ${e.ref} — khoá thêm trong vòng này và chỉ hồ sơ này dùng.${cau}\n`);
    }
  }
}
// ── Cờ vàng C6/C7 (hồ sơ va-loi-dot-nen): mục paths không khớp tệp nào; tệp lệnh tự tính điểm rẽ nhánh. Không chặn —
// thẻ Cổng Bằng chứng tính lại bằng CÙNG hàm trên cây sẽ ký.
// Hai cờ ấy cũng đi sang lượt chấm (hồ sơ xanh-phai-duoc-chung, lát B): bảng điều kiện của PASS ghi eval mang cờ là
// «chạy mà rỗng» thay vì «đạt». Không cờ nào thì khoá vắng hẳn — args như trước.
let coVangChoBang = null;
if (tepLenh) {
  const cv = tepLenh.coVangEval({ root, slug: flags.slug, evalsText, configText });
  // Hồ sơ co-diem-re-nhanh-doc-vai: eval lên cờ qua hàm nhập mang `qua`; chữ «qua hàm … của …» do lib dựng. Workflow chấm
  // tự chứa (không require được lib) nên `tep` trong args của bảng điều kiện mang sẵn chữ ấy — khối DUNG-BANG không đổi.
  const chuQua = m => (typeof tepLenh.chuQua === 'function' ? tepLenh.chuQua(m) : '');
  if (cv.pathsVang.length || cv.mergeBase.length) coVangChoBang = { pathsVang: cv.pathsVang, mergeBase: cv.mergeBase.map(m => (m.qua ? { ...m, tep: m.tep + chuQua(m) } : m)) };
  if (cv.khongDoc) console.error(`s4-args: cảnh báo: không kiểm được paths — ${cv.khongDoc}`);
  for (const v of cv.pathsVang) console.error(`s4-args: cảnh báo: eval ${v.id} khai paths «${v.muc}» không khớp tệp nào`);
  for (const m of cv.mergeBase) console.error(`s4-args: cảnh báo: eval ${m.id} — tệp lệnh ${m.tep}${chuQua(m)} tự tính điểm rẽ nhánh (merge-base); sau khi gộp phép đo có thể xanh rỗng — đưa mốc so vào lệnh`);
  // Hồ sơ luoi-sau-chu-ky-chan-oan: khai báo làm bộ lọc theo paths lùi về luật cũ — không chặn, không đổi tệp args.
  for (const v of cv.pathsSaiDang || []) {
    console.error(v.ma === 'thieu-paths'
      ? `s4-args: cảnh báo: eval ${v.id} ngoài làn máy không khai paths và không tự khai status: not-run — CI sau ký sẽ coi mọi vật đổi là cũ; khai paths cho eval này`
      : `s4-args: cảnh báo: eval ${v.id} khai paths «${v.muc}» sai dạng (gạch chéo cuối, ./, khoảng trắng hay glob khớp thư mục) — CI sau ký sẽ coi mọi vật đổi là cũ; viết đường tệp hay glob tương đối gốc kho`);
  }
}
// ── Vùng phủ cả kho trên eval MỚI (hạt giống ghim-lai-theo-phan-doi): kho khai `risk_tiers.stale_scope: paths` hay
// `feature_loop.repin_scope: diff` thì eval mới mang mục `paths` phủ cả kho vô hiệu đúng bộ lọc kho đã bật — dừng, không
// sinh tệp, gọi tên eval. Mục đã có ở mốc so (nhánh chính) của cùng eval được giữ: hồ sơ đã ký không vỡ. Ngoại lệ có tên:
// `vung_toan_kho: "<lý do>"`. Vị từ một nguồn ở acceptance-gate/scripts/vung-phu-kho.cjs; bộ máy đời cũ không có tệp →
// một dòng cảnh báo, không chặn.
{
  const vpkPath = path.join(agRoot, 'scripts', 'vung-phu-kho.cjs');
  if (!fs.existsSync(vpkPath)) console.error('s4-args: cảnh báo: bộ máy acceptance-gate thiếu scripts/vung-phu-kho.cjs — không kiểm vùng phủ cả kho trên eval mới');
  else {
    const VPK = require_(vpkPath);
    if (VPK.batLuat(configText)) {
      const files = execFileSync('git', ['-C', root, 'ls-files', '-z'], { encoding: 'utf8', maxBuffer: 1 << 30 }).split('\0').filter(Boolean);
      const evalsGoc = gitTry('show', `${diffBase}:_acceptance/${flags.slug}/evals.yaml`);
      const vi = VPK.evalPhuKhoMoi({ evalsText, evalsGoc, files });
      if (vi.length) die(`${vi.map(v => VPK.cauLoi(v.id, v.muc)).join('\n  ')} — KHÔNG sinh tệp`);
    }
  }
}
// ── Lưới khuôn (hồ sơ khuon-loi, AC-11): kho khai bản đồ khuôn, vòng chạm vùng một nhóm mà evals.yaml không có eval
// mang config:executors.design.khuon → dừng, không sinh tệp. Nhờ đó «màn ngoài khuôn bị trả lại» không phụ thuộc tác tử
// S1 nhớ chép khối eval, và không đụng vị từ còn-cần-người. Gốc kit đời cũ không có bộ đọc → bỏ qua; kho không khai
// bản đồ → không đổi gì.
{
  const docKhuon = path.join(agRoot, 'scripts', 'ban-do-khuon.cjs');
  if (fs.existsSync(docKhuon)) {
    const K = require_(docKhuon);
    const bd = K.docThuMuc(root);
    if (bd.co_thu_muc) {
      // Tệp bản đồ hỏng làm nhóm mất thì câu trả lời «không chạm nhóm nào» bên dưới là câu trả lời của một lưới mù: dừng.
      // Lỗi không làm mất nhóm thì lưới vẫn đúng — nói ra một dòng, bước chấm khuôn báo chúng ở vòng có eval khuôn.
      const matNhom = bd.mat_nhom || [];
      if (matNhom.length) die(`bản đồ khuôn hỏng nên không biết hồ sơ ${flags.slug} có chạm nhóm trong tệp đó không — ${matNhom.join('; ')} — sửa tệp bản đồ rồi sinh lại, KHÔNG sinh tệp`);
      for (const s of bd.sai) console.error(`s4-args: bản đồ khuôn có lỗi (bước chấm khuôn sẽ báo): ${s}`);
      const cham = [...new Set(diffTatCa.filter(f => !f.startsWith('_acceptance/')).flatMap(f => K.nhomCuaTep(bd, f).map(n => n.nhom)))];
      const thieuEvalKhuon = cham.length > 0 && !evals.some(e => e.ref === 'config:executors.design.khuon');
      if (thieuEvalKhuon) die(`hồ sơ ${flags.slug} chạm vùng nhóm ${cham.join(', ')} mà evals.yaml không có eval mang config:executors.design.khuon — thêm khối từ design-floor-khuon.mjs --goi-y-eval --nhom <nhóm>, KHÔNG sinh tệp`);
    }
  }
}
const vungVat = diffTatCa.filter(f => !laNgoaiVat(f));
// ── ĐỔI KHUÔN (owner quyết 14/09, STOP-PATCHING) ────────────────────────────
// Lớp «writer/reader trôi» tái phát BA lần trong hai lượt sửa: `laNgoaiVat` thiếu vế
// eval.paths ở bên đọc · hai bản `globToRe` trôi ở ký tự `?` · `laFileDo` bỏ quên
// `_acceptance/config.yaml`. Gốc chung: bên VIẾT đã tính xong vùng vật rồi vẫn chỉ
// truyền MẪU GLOB, buộc bên ĐỌC chép hàm khớp và DỰNG LẠI vị từ — mỗi vế mới thêm ở
// đây là một cơ hội bên kia không theo.
//
// Nay truyền KẾT QUẢ ĐÃ TÍNH: bên đọc chỉ kiểm thuộc-tập, không khớp glob nữa.
// `ngoaiVatFiles` = tệp TRONG DIFF bị loại.
//
// SỬA KHUNG (owner quyết 14/09 sau DỪNG-VÁ lần hai, lượt chấm 3). Bản ĐỔI KHUÔN đầu
// nói «finding ở tệp NGOÀI diff tự nhiên đi tiếp — không cần vế miễn trừ nào». Sai:
// nó gộp hai lớp khác hẳn nhau. Tệp SẢN PHẨM ngoài diff PHẢI đi tiếp (lớp liên-file);
// tệp KHÔNG-PHẢI-VẬT ngoài diff (docs/**, CLAUDE.md, gap-probe.md chưa commit) phải
// IM — và một TẬP tính trên diff không trả lời được câu hỏi đó, vì miền câu hỏi là MỞ
// (finder báo được bất kỳ đường dẫn nào).
//
// Nên chia theo MIỀN, không theo cơ chế: miền ĐÓNG (tệp có trong diff) trả lời bằng
// KẾT QUẢ đã tính — không có vị từ nào để trôi; miền MỞ (mọi đường dẫn khác) trả lời
// bằng MẪU. Rủi ro trôi writer/reader mà ĐỔI KHUÔN sinh ra để chặn nay đã có răng
// canh: VV4b so hai bản khớp glob trên ma trận 9 ô, VV4 rút hàm của bên đọc từ nguồn.
// `diffFiles` là thứ cho bên đọc biết mình đang ở miền nào.
const ngoaiVatFiles = diffTatCa.filter(laNgoaiVat);
// `fileDoTrongDiff` = tệp trong vùng vật được coi là MÃ ĐO. Định nghĩa sống ở ĐÂY, một
// chỗ: mẫu tệp kiểm thử repo khai (hoặc mặc định engine) · mã trong thư mục hồ sơ ·
// `_acceptance/config.yaml` (nơi mọi `cmd` của eval thật sự sống) · tệp trong eval.paths.
// KHONG co khoa config cho tap nay — hop dong vong nay khai dich danh «khoa config moi
// cho vung vat» la Out of scope, va toi da mo lai no trong mot luot SUA (luot cham 2 bat).
// Mau co dinh trong engine; kho tieu thu dat rang o cho la van duoc phu boi hai ve duoi
// (moi tep khong .md/.jsonl trong thu muc ho so · tep khai trong eval.paths).
const doRes = DO_GLOBS.map(globToRe);
const laFileDo = f => doRes.some(re => re.test(f))
  || f === '_acceptance/config.yaml'
  || (/^_acceptance\/[^/]+\//.test(f) && !/\.(md|jsonl)$/.test(f))
  || pathsKhaiRes.some(re => re.test(f));
const fileDoTrongDiff = vungVat.filter(laFileDo);
// `coverageFiles` = tệp (trong diff) được ÍT NHẤT một eval khai `paths`. Cùng phép chia
// miền như trên: bên đọc dùng tập này cho tệp TRONG diff và khớp `eval.paths` cho tệp
// ngoài diff. Không chia miền thì một finding trên tệp ĐÃ được eval phủ nhưng ngoài
// diff bị đếm là «ngoài vùng phủ», và cờ cụm bật GIẢ — một lượt gọi người giả ở Cổng
// Bằng chứng (lượt chấm 3 dính đúng ca này: cụm 3/12, cả ba tệp đều ngoài diff).
const coverageFiles = diffTatCa.filter(f => pathsKhaiRes.some(re => re.test(f)));
const coEvalPaths = evals.some(e => Array.isArray(e.paths) && e.paths.length);
console.error(`s4-args: vùng vật ${vungVat.length}/${diffTatCa.length} tệp (ngoài-vật: ${ngoaiVatGlobs.length} mẫu khớp, trong đó ${t1SkipGlobs.length} do repo khai)`);
// Hai ca «vùng vật rỗng» KHÁC HẲN nhau và phải nói ra khác nhau — nếu không, một mốc
// so SAI trông y hệt một vòng chỉ-đổi-tài-liệu, và làn chấm bỏ finder vì lý do sai:
//   · diff TỔNG rỗng  → mốc so trùng HEAD (hay gặp khi làm thẳng trên nhánh chính,
//     vì merge-base(main, HEAD) = HEAD). Đây là HẠ TẦNG neo sai, không phải sự thật
//     về vật — fail-LOUD, người truyền --diff-base tường minh rồi chạy lại.
//   · diff tổng KHÁC rỗng mà vùng vật rỗng → vòng chỉ chạm tài liệu/hồ sơ. Hợp lệ.
if (!diffTatCa.length) {
  // Phân biệt AI nói ra mốc so. Người KHAI tường minh `--diff-base` là hành động có chủ
  // đích (ca thật: bộ đo chỉ cần tệp args để rút chuỗi lệnh, không cần vật) → nói một
  // dòng rồi đi tiếp. Mốc TỰ TÍNH từ merge-base mà ra rỗng thì không ai chọn nó cả —
  // đó là hạ tầng neo sai, fail-LOUD.
  if (flags['diff-base']) {
    console.error(`s4-args: diff rỗng — mốc so «${diffBase}» do người khai tường minh trùng HEAD; làn tìm-lỗi sẽ không có vật để soi.`);
  } else {
    console.error(`s4-args: DIFF RỖNG — mốc so TỰ TÍNH «${diffBase}» trùng HEAD, nên không có vật nào để chấm.`);
    console.error('s4-args: làm thẳng trên nhánh chính thì merge-base(nhánh-chính, HEAD) = HEAD — truyền --diff-base <mốc trước vòng> rồi chạy lại.');
    process.exit(2);
  }
}
if (!vungVat.length) console.error(`s4-args: vùng vật rỗng nhưng diff có ${diffTatCa.length} tệp — vòng này chỉ chạm tài liệu/hồ sơ; làn tìm-lỗi sẽ không spawn (đúng thiết kế).`);
// Nguồn giải được tên nhánh chính — vật để phép đo phân biệt đường remote với
// đường dò tên quen (không có nó, hai đường cho cùng kết quả nên không đo được).
// Nguồn giải được tên nhánh đi VÀO ĐẦU RA (args + một dòng khai trên stderr):
// biến chỉ gán rồi chết là lời hứa không có vật, và phép đo bám vào nó sẽ phải
// đo fixture thay vì đo đầu ra. Trường optional — bên đọc đời cũ bỏ qua.
const mainBranchInfo = { branch: mainBranch, source: mainBranchSource };
console.error(`s4-args: nhánh chính «${mainBranch}» giải bằng ${mainBranchSource}`);
const invokedAt = new Date().toISOString().slice(0, 19) + 'Z';

// ── round: đếm từ ## Iterations của evidence-report.md — KHÔNG đoán ────────
let round;
if (flags.round) { round = parseInt(flags.round, 10); if (!Number.isFinite(round) || round < 1) usage('--round phải là số ≥ 1'); }
else {
  const evPath = path.join(ws, 'evidence-report.md');
  if (!fs.existsSync(evPath)) round = 1;
  else {
    const ev = fs.readFileSync(evPath, 'utf8');
    const secM = ev.match(/^##\s+Iterations\s*$([\s\S]*?)(?=^##\s|(?![\s\S]))/m);
    if (!secM) die('evidence-report.md có mặt nhưng không thấy section "## Iterations" — không đếm được round (round sai là mint trùng run_id); sửa report hoặc truyền --round tường minh');
    const nums = [...secM[1].matchAll(/\bround\s+(\d+)/gi)].map(m => parseInt(m[1], 10));
    if (!nums.length) die('section "## Iterations" không chứa dòng "Round <n>" nào — không đếm được round; truyền --round tường minh');
    round = Math.max(...nums) + 1;
  }
  // <<<THU-LAI-CUNG-ROUND — ha-tang-khong-dot-luot AC-4 · khối ĐỊNH VỊ K8 («hệ thống chết → thử
  // lại MỘT lần») · luật S4 «BLOCKED → chạy lại CÙNG round». Lượt BLOCKED mà mọi mục chặn mang
  // nhãn hạ tầng (`chet`/`mu`, phân bởi canhGay — không chép luật), chưa thử lại, và không có
  // finding TRONG hợp đồng mức nặng ở cùng lượt → thử lại CÙNG round, không đếm vào trần. Còn finding
  // trong hợp đồng mức nặng → REJECT về bản chất: máy sửa vật, round kế đếm. Mục mức vừa/thấp không
  // kéo REJECT (hồ sơ muc-trong-hop-dong-chan-pass) nên không chặn lần thử lại — người quyết chúng ở Cổng Bằng chứng. Base đọc cả Iterations lẫn
  // dòng round-tally: lượt BLOCKED sớm không soạn báo cáo nên Iterations có thể thiếu round cuối.
  {
    const rlPath = path.join(ws, 'run-log.jsonl');
    const rl = fs.existsSync(rlPath) ? fs.readFileSync(rlPath, 'utf8') : '';
    const dong = nhanCanhGay.docDong(rl);
    const tallies = dong.filter(o => o.kind === 'round-tally' && typeof o.round === 'number');
    const base = Math.max(round - 1, ...tallies.map(o => o.round));
    round = base + 1;
    const cuoi = tallies[tallies.length - 1];
    // Cây đổi trong lượt chấm (luot-cham-ghi-vao-cay AC-5): lượt ấy không dùng được BẤT KỂ verdict
    // → CÙNG round, MỘT lần. Nhãn hỏi canhGay (một nguồn với thẻ/lưới), không chép luật khớp lượt.
    const cgCay = base >= 1 && cuoi && cuoi.round === base ? nhanCanhGay.canhGay({ runLogText: rl, verdict: cuoi.verdict, nguon: nhanCanhGay.NGUON }) : null;
    if (cgCay && cgCay.trangThai === 'cay-doi') {
      const lanCay = tallies.filter(t => t.round === base && dong.some(o => o.kind === 'cay-doi' && o.round === base && o.luot_ts === t.ts)).length;
      if (lanCay < 2) {
        round = base;
        console.error(`s4-args: cay doi trong luot cham — thu lai CUNG round ${base}, không đếm vào trần`);
      } else console.error(`s4-args: round ${base} da thu lai mot lan van cay doi — trình thẻ Cổng Bằng chứng, không chấm tiếp`);
    } else if (base >= 1 && cuoi && cuoi.round === base && String(cuoi.verdict).toUpperCase() === 'BLOCKED') {
      const expMap = Object.fromEntries([...expById].filter(([, v]) => Number.isInteger(v)));   // mã đạt đã khai (ADR 0016)
      const cg = nhanCanhGay.canhGay({ runLogText: rl, verdict: 'BLOCKED', expectedExit: expMap, nguon: nhanCanhGay.NGUON });
      const haTang = cg.trangThai === 'chet-lan-dau' || cg.trangThai === 'mo';
      // Finding «sửa-được» = ĐÚNG tập bộ chấm dùng để REJECT (acceptance-verify.js triageHighInContract:
      // triageFailed ? [] : inContract ∧ severity high ∧ ¬unverified). Triage không đủ để lại ≥ 1 dòng `unclassified` trong lượt; bộ bác bỏ
      // chết để lại `unverified` — cả hai là hạ tầng hỏng, không phải việc sửa vật (AC-11).
      const findingLuot = dong.filter(o => o.kind === 'finding' && o.round === base && o.ts === cuoi.ts);
      const trieuHong = findingLuot.some(o => o.unclassified === true);
      const findingTrong = !trieuHong && findingLuot.some(o => o.inContract === true && o.severity === 'high' && o.unverified !== true);
      if (haTang && !findingTrong && !cg.daThuLai) {
        round = base;
        // Sha của lần bị chặn (dòng round-tally mang invokedSha), ĐỦ 40 ký tự (luot-cham-chi-sinh-khi-vat-doi AC-2: sha ngắn
        // có thể trùng tiền tố). Mốc mang sang của lần thử lại do máy tính từ sổ (khối MOC-MANG-SANG dưới) — eval đã xanh
        // của lần bị chặn mang sang, kể cả ở lượt 1. Sổ đời cũ không có sha → câu như cũ.
        const neoThuLai = typeof cuoi.sha === 'string' && /^[0-9a-f]{7,64}$/i.test(cuoi.sha) ? ` — lần bị chặn ở sha ${cuoi.sha}` : '';
        console.error(`s4-args: round ${base} BLOCKED vì hạ tầng (${cg.muc.map(m => m.nhan).join(', ')}) — thử lại CÙNG round, không đếm vào trần${neoThuLai}`);
      } else if (haTang && !findingTrong && cg.daThuLai) {
        console.error(`s4-args: round ${base} đã thử lại một lần vẫn chặn vì hạ tầng — trình thẻ Cổng Bằng chứng (cạnh gãy), không chấm tiếp`);
      }
    } else if (base >= 1 && cuoi && cuoi.round === base) {
      // Nhánh thứ ba (luot-cham-chi-sinh-khi-vat-doi M4 · AC-6): lần REJECT dùng được cuối của lượt base, không finding
      // trong hợp đồng mức nặng, và từ sha của nó tới cây hiện tại không tệp nào thuộc lớp `vat` → chấm lại CÙNG lượt, MỘT
      // lần (lượt đã có hai lần REJECT thì sang lượt kế). Tệp đổi gồm cả thay đổi chưa commit; không đọc được → không áp.
      const lanCuoi = lanCuoiCuaLuot(dong, base, nhanCanhGay);
      const shaCuoi = lanCuoi && typeof lanCuoi.sha === 'string' && /^[0-9a-f]{7,64}$/i.test(lanCuoi.sha) ? lanCuoi.sha : null;
      const raTep = shaCuoi ? gitTry('diff', '--name-only', shaCuoi) : null;
      const tepDoi = raTep == null ? null : raTep.split('\n').map(x => x.trim()).filter(Boolean);
      const cl = xetCungLuot({ lines: dong, base, tepDoi, bat: cungLuotBat, phanLoai: (f) => phanLoai(f, { t1SkipGlobs }), nhan: nhanCanhGay });
      if (cl.cungLuot) {
        round = base;
        console.error(`s4-args: ${cl.dong}`);
      } else if (cl.dong) console.error(`s4-args: ${cl.dong}`);
    }
  }
  // THU-LAI-CUNG-ROUND>>>
}

// <<<KIEM-HOAN-LAI — luot-cham-ghi-vao-cay AC-5. Lượt trước có «cây đổi trong lượt chấm» mà chưa
// lượt nào chạy sau nó (kể cả dòng mồ côi — lượt chết không ghi round-tally) → commit lạ phải
// không còn là tổ tiên của HEAD và tệp bị chạm phải về lại. Còn → KHÔNG sinh tệp: ảnh chụp mới
// sẽ lấy chính commit của tác tử làm mốc và chấm vật tác tử đã sửa (doer = grader). Lối có tên
// `--nhan-cay-moi` cho thay đổi có chủ đích (phiên khác gộp) — ghi vào args, không im.
let cayNhanMoi = null;
{
  const rlPath = path.join(ws, 'run-log.jsonl');
  const dong = nhanCanhGay.docDong(fs.existsSync(rlPath) ? fs.readFileSync(rlPath, 'utf8') : '');
  const L = dong.filter(o => o.kind === 'cay-doi').pop();
  const daThay = L && dong.some(o => o.kind === 'round-tally' && typeof o.ts === 'string' && o.ts > String(L.luot_ts || ''));
  if (L && !daThay) {
    const conCommit = (Array.isArray(L.commit) ? L.commit : []).filter(c => gitTry('merge-base', '--is-ancestor', String(c), 'HEAD') !== null);
    const conTep = (Array.isArray(L.tep) ? L.tep : []).filter(t => t && t.doi !== 'commit' && typeof t.tep === 'string').filter(t => {
      if (t.truoc) return bamTep(t.tep) !== t.truoc;   // tệp bẩn SẴN trước lượt: phải về đúng nội dung lúc chụp
      return (gitTry('diff', '--name-only', 'HEAD', '--', t.tep) || '') !== '';
    }).map(t => t.tep);
    if (conCommit.length || conTep.length) {
      const ke = `commit ${conCommit.join(', ') || '—'} · tệp ${conTep.join(', ') || '—'}`;
      if (!flags['nhan-cay-moi']) die(`cay doi chua hoan lai — lượt round ${L.round} (${L.luot_ts}) còn ${ke}. Hoàn lại (commit chưa đẩy: git reset --keep ${L.sha}; tệp: git checkout -- <tệp>) rồi sinh lại; thay đổi có chủ đích của phiên khác → --nhan-cay-moi`);
      cayNhanMoi = [...conCommit, ...conTep];
      console.error(`s4-args: --nhan-cay-moi — chấm trên cây mới, giữ ${ke}`);
    }
  }
}
function bamTep(rel) { try { return createHash('sha256').update(fs.readFileSync(path.join(root, rel))).digest('hex'); } catch { return 'vang'; } }
// KIEM-HOAN-LAI>>>

// ── bộ đếm vật · thước · nhát: CHẠY, không CHẶN (nhan-trang-thai-va-reality AC-2, Đ3) ──
// Trần 3 nhát + ba lối (thuoc-co-cua AC-12) đã gỡ 21/09: nổ 5 lần, miễn 5 lần, và lối (3)
// chỉ đường quay lại chính vòng đang thoát. Phanh thay thế là vật-máy-giữ: thước của hồ sơ
// CHỈ-ĐỌC trong lượt chấm (ảnh chụp ngay dưới, so ở thuoc-vat.mjs --write). Bộ đếm vẫn chạy
// để lỗi của nó dừng có tên — không để hỏng lặng — và số của nó vẫn lên thẻ qua thuoc-vat.
try { demThuocVat({ root, slug: flags.slug, t1SkipGlobs, frontmatterField }); }
catch (e) { die(`bộ đếm nhát sửa thước lỗi: ${String((e && (e.stderr || e.message)) || e).split('\n')[0]}`); }

// ── carry-forward: bước GỌI nằm trong máy, không còn là bước tay ───────────
// Mốc mang sang do MÁY tính từ sổ (khối MOC-MANG-SANG): «quên khai mốc» không còn là một trạng thái.
const sha256 = s => createHash('sha256').update(s).digest('hex');
const runLogPath = path.join(ws, 'run-log.jsonl');
const runLogLines = fs.existsSync(runLogPath)
  ? fs.readFileSync(runLogPath, 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean)
  : [];
let carriedEvals;
let carriedFindings;
let deltaForArgs;
// <<<MOC-MANG-SANG — hồ sơ luot-cham-chi-sinh-khi-vat-doi, M1 (AC-1, AC-2). Lượt ≥ 2, hay lượt 1 có sổ (lần thử lại cùng
// lượt sau BLOCKED / cây đổi), mà không `--no-carry` → máy tính mốc từ run-log bằng CÙNG bộ chọn lần chấm với nguồn mang
// sang của carry-plan (lib/moc-mang-sang.mjs): sha của lần chấm dùng được cuối, hay của dòng ghim lại mới hơn. Lời khai
// `--carry-anchor` vẫn nhận (đường đọc cũ): khai là hậu duệ của mốc máy tính và tổ tiên của HEAD → dùng khai; khác thế →
// dùng mốc máy tính, một dòng báo. Máy không tính được mốc (sổ không sha · không lần nào dùng được · mốc không phải tổ tiên
// của HEAD) → chạy lại mọi eval, một dòng nói vì sao — không chết, không lùi về một lần cũ hơn.
let carryAnchor = null;
if (!flags['no-carry']) {
  const khai = flags['carry-anchor'] ? git('rev-parse', flags['carry-anchor']) : null;
  const coSo = runLogLines.some(o => o.kind === 'round-tally');
  if (round >= 2 || coSo || khai) {
    const laToTien = (a, b) => gitTry('merge-base', '--is-ancestor', a, b) !== null;
    let may;
    try { may = round >= 2 || coSo ? mocMangSang({ lines: runLogLines, round, laToTien, nhan: nhanCanhGay }) : { sha: null, lyDo: 'khong-sha', bo: [] }; }
    catch (e) { die(String((e && e.message) || e)); }
    for (const b of may.bo || []) console.error(`s4-args: bỏ lần chấm ${b.lyDo === 'cay-doi' ? 'cây đổi' : 'thước lệch'} lượt ${b.round} (${b.ts}) — không làm nguồn mang sang`);
    const chon = chonMoc({ khai, may, laToTien });
    carryAnchor = chon.sha;
    if (chon.dongBao) console.error(`s4-args: ${chon.dongBao}`);
    if (may.sha && carryAnchor === may.sha) console.error(`s4-args: mốc mang sang ${may.sha.slice(0, 12)} — tự tính từ run-log (lượt ${may.round}${may.nguon === 'repin' ? ', dòng ghim lại' : ''})`);
    else if (carryAnchor) console.error(`s4-args: mốc mang sang ${carryAnchor.slice(0, 12)} — theo --carry-anchor${may.sha ? ` (hậu duệ của mốc máy tính ${may.sha.slice(0, 12)})` : ''}`);
    else if (may.lyDo === 'khong-to-tien') console.error(`s4-args: mốc ${may.moc.slice(0, 12)} không phải tổ tiên của HEAD — chạy lại mọi eval`);
    else if (may.lyDo === 'khong-lan') console.error('s4-args: không lần chấm nào dùng được làm nguồn mang sang — chạy lại mọi eval');
    else console.error('s4-args: sổ không có sha — chạy lại mọi eval');
  }
}
// MOC-MANG-SANG>>>
if (carryAnchor) {
  const anchor = carryAnchor;
  // T2: CÙNG bộ lọc với vungVat. Bản trước lọc thô theo tiền tố `_acceptance/` nên mã
  // răng và fixture khai trong eval.paths rơi khỏi delta → eval của chúng được carry
  // màu xanh cũ dù vật đo đã đổi (fail-open).
  const deltaFiles = git('diff', '--name-only', `${anchor}..HEAD`).split('\n').filter(f => f && !laNgoaiVat(f));
  // K8 (gom-duc-ket-2-10-0, AC-10): danh sách này cũng là thứ làn review «conventions» cần —
  // file CHỮ không đổi so round trước thì không phải chấm lại (13/34 finding của một vòng là
  // góp ý về chữ lặp lại mỗi round). Cùng MỘT nguồn với carry-forward P1, không tính lần hai.
  deltaForArgs = deltaFiles;
  const cpArgs = ['--run-log', runLogPath, '--evals', path.join(ws, 'evals.yaml'), '--contract', contractPath, '--round', String(round), '--ag-root', agRoot];
  cpArgs.push(...(deltaFiles.length ? ['--delta-files', deltaFiles.join(',')] : ['--no-delta']));
  // H2c: eval test/script khai `carry_inputs` đi nhánh băm, không vào kế hoạch P1 — s4-args đọc trường (carry-plan không đọc).
  { const { byId } = evalListsOf(evalsText, ['carry_inputs']); const ids = evals.filter(e => { const f = byId.get(e.id); return khaiDauVao({ ...e, carryInputs: f && f.carry_inputs }); }).map(e => e.id); if (ids.length) cpArgs.push('--theo-bam', ids.join(',')); }
  try {
    const out = execFileSync(process.execPath, [path.join(HERE, 'carry-plan.mjs'), ...cpArgs], { encoding: 'utf8' });
    const plan = JSON.parse(out);
    if (Array.isArray(plan.carriedEvals) && plan.carriedEvals.length) carriedEvals = plan.carriedEvals;
    // Eval paths không chạm mà vẫn chạy lại vì ĐỊNH NGHĨA đổi (cham-lai-khong-tu-doi) hay vì sổ cũ mang run_id
    // sai hình dạng (run-id-danh-sach-cho-phep), hay vì tệp trong paths đổi từ sha gốc tới HEAD / sha gốc không đọc
    // được (va-loi-luot-cham-issue-156 AC-5): nói ra từng eval một dòng — không thì người đọc thấy một eval
    // «đáng lẽ mang sang» chạy lại mà không biết vì sao.
    // Hồ sơ luot-cham-chi-sinh-khi-vat-doi (M3): thêm thước của hồ sơ đổi và lệnh config đổi; dòng vàng thư mục trần.
    for (const [id, lyDo] of Object.entries(plan.reason || {}))
      if (/^(định nghĩa eval đổi|tiêu chí .* đổi chữ|không đọc được định nghĩa|run_id lượt trước sai hình dạng|tệp .+ đổi sau sha gốc|không đọc được sha gốc|tệp thước .+ của hồ sơ đổi|lệnh đã đổi)/.test(lyDo)) console.error(`s4-args: ${id} không mang sang — ${lyDo}`);
    for (const v of plan.vang || []) console.error(`s4-args: cảnh báo: ${v}`);
    if (Array.isArray(plan.carriedFindings) && plan.carriedFindings.length) carriedFindings = plan.carriedFindings;  // T5
  } catch (e) {
    const code = e && typeof e.status === 'number' ? e.status : null;
    if (code === 3) {
      // Exit 3 = «EVAL không carry», KHÔNG phải «không có gì để đọc». carry-plan vẫn in
      // JSON trên stdout vì carry FINDING (T5) không dựa vào sha — bản trước bỏ luôn cả
      // hai, nên một sổ thiếu sha làm mọi finding ngoài hợp đồng bị chấm lại từ đầu.
      let nFinding = 0;
      try {
        const p3 = JSON.parse(String(e.stdout || ''));
        if (Array.isArray(p3.carriedFindings) && p3.carriedFindings.length) { carriedFindings = p3.carriedFindings; nFinding = p3.carriedFindings.length; }
      } catch { /* stdout rỗng (carry-plan đời cũ) → không carry finding, đúng mặc định an toàn */ }
      console.error(`s4-args: carry-plan exit 3 — run-log cũ chưa có sha, EVAL chạy lại toàn bộ (mặc định an toàn); carry finding vẫn giữ: ${nFinding}`);
    }
    else die(`carry-plan.mjs lỗi (exit ${code}): ${String(e.stderr || e.message || '').split('\n')[0]}`);
  }
}
// Lượt 1 chạy lại (sau BLOCKED, hay cây đổi trong lượt chấm) — hồ sơ muc-trong-hop-dong-chan-pass AC-5. Lượt 1 KHÔNG khai
// --carry-anchor thì khối trên không chạy (khai thì carry-plan nhận lượt 1 và mang cả eval — va-loi-luot-cham-issue-156
// AC-4). Mang MỤC ngoài hợp đồng không cần sha: gọi thẳng plan() và CHỈ lấy carriedFindings. Sổ chưa có lần chấm nào tới bước phân loại
// (không dòng bang-dieu-kien) → không làm gì, args y như trước.
if (round === 1 && !flags['no-carry'] && !carriedFindings && runLogLines.some(o => o.kind === 'bang-dieu-kien')) {
  const k1 = lapKeHoachMang({ runLogText: fs.readFileSync(runLogPath, 'utf8'), evalsText, contractText, deltaFiles: [], round: 1, agRoot });
  if (Array.isArray(k1.carriedFindings) && k1.carriedFindings.length) {
    carriedFindings = k1.carriedFindings;
    console.error(`s4-args: lượt 1 chạy lại — mang ${carriedFindings.length} mục ngoài hợp đồng của lần chấm trước`);
  }
}
// ── H2a (luot-cham-khong-chay-lai-dieu-da-biet): khoá bộ test mang sang theo `paths` của chính nó ──────────────
// `feature_loop.suite_paths` = danh sách chuỗi "<khoá bộ test> <glob>" (bộ đọc cấu hình chỉ nhận khoá [\w-]+, tên khoá bộ
// test có dấu chấm nên không làm khoá con được). Kho không khai → không làm gì: args và stderr y như bản trước.
// Sáu điều kiện sống ở planSuites (carry-plan.mjs); ở đây chỉ tính hai sự thật về cây mà hàm thuần không tự đọc:
//   · lần sửa = `git diff --name-only <anchor>..HEAD` trừ ĐÚNG hai tệp lượt chấm tự ghi của hồ sơ đang chấm
//     (TEP_LAN_GHI) — KHÔNG qua laNgoaiVat: bộ test của kho đọc cả hồ sơ thật, nên tệp hồ sơ khác vẫn tính;
//   · tệp chưa commit = `git status --porcelain` (gồm tệp chưa theo dõi) trừ đúng hai tệp ấy.
let carriedSuites;
{
  const dongKhai = resolveConfigList(configText, 'feature_loop.suite_paths');
  if (dongKhai.length) {
    const suitePaths = {};
    for (const raw of dongKhai) {
      const m = String(raw).trim().match(/^(\S+)\s+(\S+)$/);
      if (!m) die(`feature_loop.suite_paths có dòng sai khuôn «${raw}» — khuôn đúng là "<khoá bộ test> <glob>", một glob mỗi dòng`);
      if (tuCi.has(m[1])) continue; // khoá đọc từ CI không chạy trong lượt — không có gì để mang sang
      if (!suiteKeys.includes(m[1])) { console.error(`s4-args: cảnh báo: feature_loop.suite_paths khai ${m[1]} — khoá không có trong feature_loop.suite_keys, bỏ qua`); continue; }
      (suitePaths[m[1]] = suitePaths[m[1]] || []).push(m[2]);
    }
    const laTepLanGhi = f => TEP_LAN_GHI.some(t => f === `_acceptance/${flags.slug}/${t}`);
    let lanSua = [];
    let tepBan = [];
    if (carryAnchor) {
      lanSua = git('diff', '--name-only', `${carryAnchor}..HEAD`).split('\n').filter(f => f && !laTepLanGhi(f));
      let st = '';
      try { st = execFileSync('git', ['-C', root, 'status', '--porcelain', '-z', '--untracked-files=all'], { encoding: 'utf8' }); }
      catch (e) { die(`lệnh git thất bại: git status --porcelain — ${String((e && e.stderr) || (e && e.message) || '').split('\n')[0].trim() || 'không rõ nguyên nhân'}`); }
      const muc = st.split('\0');
      for (let i = 0; i < muc.length; i += 1) {
        if (!muc[i]) continue;
        const tt = muc[i].slice(0, 2);
        tepBan.push(muc[i].slice(3));
        if (/[RC]/.test(tt[0])) { i += 1; if (muc[i]) tepBan.push(muc[i]); }   // đổi tên/chép: mục kế là đường gốc
      }
      tepBan = [...new Set(tepBan)].filter(f => !laTepLanGhi(f));
    }
    const docTepDoi = boDocTepDoiGit(root);
    const ke = planSuites({
      runLogText: fs.existsSync(runLogPath) ? fs.readFileSync(runLogPath, 'utf8') : '',
      suites: suiteKeys.map((key, i) => ({ key, cmd: suiteCommands[i] })),
      suitePaths, round, coAnchor: Boolean(carryAnchor), noCarry: Boolean(flags['no-carry']), lanSua, tepBan, agRoot,
      // L3 (va-loi-luot-cham-issue-156 AC-5): tệp đổi từ sha của dòng gốc — trừ CÙNG hai tệp lượt chấm tự ghi như lần sửa.
      tepDoiTu: docTepDoi ? sha => { const d = docTepDoi(sha); return d && d.filter(f => !laTepLanGhi(f)); } : undefined,
    });
    if (ke.carriedSuites.length) carriedSuites = ke.carriedSuites;
    if (round >= 2 || carryAnchor) for (const k of ke.khongMang) if (k.khai) console.error(`s4-args: ${k.key} không mang sang — ${k.lyDo}`);
  }
}
// ── H2c (luot-cham-khong-chay-lai-dieu-da-biet): eval máy khai `carry_inputs: [<glob> | git:<ref>]` ─────────────────
// Mỗi eval test/script khai trường mang `carryInputsHash` trên phần tử evals[] của args (bamDauVao, carry-plan.mjs); workflow
// ghi băm lên dòng run-log của eval. Glob khớp trên `git ls-files -co --exclude-standard` bằng globToRe, blob = `git
// hash-object` NỘI DUNG trên đĩa; `git:<ref>` giải bằng `git rev-parse --verify <ref>^{commit}` — không giải được thì eval
// không mang sang, lý do có tên. Từ lượt 2 (trừ --no-carry) planInputs chọn nguồn; hợp với carriedEvals của P1, rồi luật
// cặp (cross-layer) áp trên HỢP hai nhánh. Không eval nào khai → không làm gì: args và stderr y như bản trước.
{
  const { byId: dsDauVao } = evalListsOf(evalsText, ['carry_inputs']);
  for (const e of evals) { const f = dsDauVao.get(e.id); if (f && Array.isArray(f.carry_inputs) && f.carry_inputs.length) e.carryInputs = f.carry_inputs.slice(); }
  for (const e of evals) if (e.carryInputs && !khaiDauVao(e)) console.error(`s4-args: cảnh báo: eval ${e.id} (${e.executor}) khai carry_inputs — chỉ eval test/script mang sang theo băm, bỏ qua`);
  const khai = evals.filter(khaiDauVao);
  if (khai.length) {
    let parseACBlock;
    try { ({ parseACBlock } = require_(path.join(agRoot, 'lib', 'ac-line.cjs'))); } catch (e) { die(`không nạp được lib/ac-line.cjs của acceptance-gate (cần cho carry_inputs): ${String((e && e.message) || e).split('\n')[0]}`); }
    if (typeof parseACBlock !== 'function') die('acceptance-gate quá cũ: lib/ac-line.cjs không có parseACBlock (cần cho carry_inputs)');
    const R = { parseFlowValue, parseACBlock };
    const tepKho = git('ls-files', '-z', '-co', '--exclude-standard').split('\0').filter(Boolean);
    const vao = [];
    for (const e of khai) {
      const globs = e.carryInputs.filter(x => !x.startsWith('git:'));
      const res = globs.map(globToRe);
      const tep = [...new Set(tepKho.filter(f => res.some(r => r.test(f))))].sort()
        .filter(f => { const st = fs.statSync(path.join(root, f), { throwIfNoEntry: false }); return st && st.isFile(); });
      const blob = tep.length ? git('hash-object', '--', ...tep).split('\n') : [];
      if (blob.length !== tep.length) die(`git hash-object trả ${blob.length} dòng cho ${tep.length} tệp (eval ${e.id})`);
      let refLoi = '';
      const refs = e.carryInputs.filter(x => x.startsWith('git:')).map(x => {
        const ten = x.slice('git:'.length);
        const sha = ten && !ten.startsWith('-') ? gitTry('rev-parse', '--verify', '--quiet', `${ten}^{commit}`) : null;
        if (!sha && !refLoi) refLoi = `${x} không giải được thành commit (không có ref ấy)`;
        return `${x}\t${sha || '?'}`;
      });
      e.carryInputsHash = bamDauVao({
        nodeVersion: process.version, cmd: e.cmd, khoi: khoiEval(evalsText, e.id, R), chuTC: chuTieuChi(contractText, e.criterion, R),
        tep: tep.map((f, i) => `${f}\t${blob[i]}`), refs,
      });
      vao.push({ id: e.id, cmd: e.cmd, expectedExit: e.expectedExit, hash: e.carryInputsHash, refLoi });
    }
    for (const e of evals) delete e.carryInputs;
    // Lượt 1 có mốc mang sang = lần thử lại cùng lượt sau BLOCKED (va-loi-luot-cham-issue-156 AC-4): cũng chọn nguồn.
    if (round >= 2 || carryAnchor) {
      const ke = planInputs({ runLogText: fs.existsSync(runLogPath) ? fs.readFileSync(runLogPath, 'utf8') : '', evals: vao, round, invokedAt, noCarry: Boolean(flags['no-carry']) });
      for (const k of ke.khongMang) console.error(`s4-args: ${k.id} không mang sang — ${k.lyDo}`);
      const coBam = new Set(vao.map(v => v.id));
      let hop = [...(carriedEvals || []).filter(c => !coBam.has(c.id)), ...ke.carried];
      // Luật cặp nguyên tử (cross-layer) trên HỢP hai nhánh: một thành viên chạy lại → cả cặp chạy lại.
      for (const ac of crossLayerACs(contractText)) {
        const tv = evals.filter(e => e.executor !== 'judgment' && e.criterion === ac).map(e => e.id);
        if (!tv.some(id => !hop.some(c => c.id === id))) continue;
        for (const id of tv) if (hop.some(c => c.id === id)) console.error(`s4-args: ${id} không mang sang — atomic-pair: criterion ${ac} (cross-layer) có thành viên phải chạy lại`);
        hop = hop.filter(c => !tv.includes(c.id));
      }
      carriedEvals = hop.length ? hop : undefined;
    }
  } else for (const e of evals) delete e.carryInputs;
}
// ── Khung của eval ui-check CARRY (luot-sua-giu-du-dem-dung AC-4) ─────────
// Khối carry trong báo cáo lượt mới phải giữ ảnh + mô tả của lượt gốc; thiếu chúng thì thẻ
// Cổng 2 đếm «bằng chứng nhìn-thấy: KHÔNG có» dù khung còn nguyên (crm don-okr-nhap-sai
// 07/10, E12). Nguồn: `evidence-report.md` đang nằm trong hồ sơ — bản của lượt TRƯỚC, lượt
// này chưa ghi đè. Chỉ gắn khi chắc là CÙNG lần chấm: khối mang đúng run_id của dòng carry,
// ảnh có thật trên đĩa, observed thực chất. Lệch thì không gắn và nói ra một dòng — thẻ báo
// «không có» là đúng sự thật, máy không bịa khung.
function khoiEvalBaoCao(text, id) {
  const dong = String(text || '').split('\n');
  const dau = dong.findIndex(l => new RegExp(`^-\\s+eval:\\s*${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`).test(l));
  if (dau === -1) return null;
  let het = dau + 1;
  while (het < dong.length && !/^(-\s|#)/.test(dong[het])) het += 1;
  const than = dong.slice(dau + 1, het);
  const o = {};
  for (let i = 0; i < than.length; i += 1) {
    const m = than[i].match(/^(\s+)(run_id|screenshot|observed|network_observed):\s*(.*)$/);
    if (!m) continue;
    const [, thut, khoa, giaTri] = m;
    if (/^[|>][-+]?\s*$/.test(giaTri)) {   // khối vô hướng: các dòng thụt sâu hơn khoá
      const noi = [];
      let j = i + 1;
      for (; j < than.length; j += 1) {
        if (than[j].trim() === '') { noi.push(''); continue; }
        if (than[j].match(/^(\s*)/)[1].length <= thut.length) break;
        noi.push(than[j]);
      }
      while (noi.length && noi[noi.length - 1] === '') noi.pop();
      const lui = Math.min(...noi.filter(Boolean).map(l => l.match(/^(\s*)/)[1].length));
      o[khoa] = noi.map(l => l.slice(Number.isFinite(lui) ? lui : 0)).join('\n');
      i = j - 1;
    } else o[khoa] = giaTri.trim();
  }
  return o;
}
if (carriedEvals) {
  const evalTheoId = new Map(evals.map(e => [e.id, e]));
  const baoCaoTruoc = (() => { try { return fs.readFileSync(path.join(ws, 'evidence-report.md'), 'utf8'); } catch { return ''; } })();
  for (const c of carriedEvals) {
    const e = evalTheoId.get(c.id);
    if (!e || e.executor !== 'ui-check') continue;
    const k = khoiEvalBaoCao(baoCaoTruoc, c.id);
    const khongMang = lyDo => console.error(`s4-args: khung ui-check ${c.id} không mang sang — ${lyDo}; khối carry sẽ không có ảnh, thẻ báo đúng là không có`);
    if (!k) { khongMang('báo cáo lượt trước không có khối của eval'); continue; }
    // <<<KHUNG-CUNG-RUN-ID
    if (k.run_id !== c.runId) { khongMang(`run_id lệch (khối ${k.run_id || 'vắng'} ≠ carry ${c.runId})`); continue; }
    // KHUNG-CUNG-RUN-ID>>>
    if (!k.screenshot) { khongMang('ảnh vắng (khối không có screenshot)'); continue; }
    // Báo cáo thật ghi cả đường tương đối hồ sơ lẫn đường TUYỆT ĐỐI (crm 07/10: 20/172 khối ảnh) —
    // `resolve` giữ nguyên đường tuyệt đối, `join` sẽ ghép nó vào sau ws và báo vắng oan (AC-11).
    // <<<DUONG-ANH
    const anhCo = [path.resolve(ws, k.screenshot), path.resolve(root, k.screenshot)].some(p => { try { return fs.statSync(p).isFile(); } catch { return false; } });
    // DUONG-ANH>>>
    if (!anhCo) { khongMang(`ảnh vắng (${k.screenshot} không có trên đĩa)`); continue; }
    if (!k.observed || k.observed.replace(/\s+/g, ' ').trim().length < 20) { khongMang('thiếu observed'); continue; }
    c.screenshot = k.screenshot;
    c.observed = k.observed;
    if (k.network_observed) c.networkObserved = k.network_observed;
    console.error(`s4-args: khung ui-check ${c.id} mang sang từ báo cáo lượt trước (${k.screenshot})`);
  }
}
// P2 (mọi round): baseline-once theo evalsHash
const evalsHash = sha256(evalsText);
const lastBaseline = [...runLogLines].reverse().find(l => l.kind === 'baseline');
let runBaseline; let carriedAnalyst;
if (lastBaseline && lastBaseline.evals_hash === evalsHash) {
  runBaseline = false;
  carriedAnalyst = { fromRound: lastBaseline.carried_from_round ?? lastBaseline.round, nonDiscriminating: lastBaseline.non_discriminating || [] };
} else runBaseline = true;
// P3 (round ≥2): panel memo theo inputsHash — input có trên đĩa mà không đọc được (thư mục, quyền) → hash mới, judge fresh
let carriedPanels;
if (round >= 2) {
  for (const e of evals) {
    if (e.executor !== 'judgment') continue;
    let blob = String(e.question || '');
    let readable = true;
    for (const p of e.inputs || []) { try { blob += fs.readFileSync(p, 'utf8'); } catch { readable = false; } }
    const ih = readable ? sha256(blob) : sha256(blob + ':inputs-missing:' + invokedAt);
    const lastPanel = [...runLogLines].reverse().find(l => l.kind === 'panel' && l.evalId === e.id);
    if (readable && lastPanel && lastPanel.inputs_hash === ih) {
      (carriedPanels = carriedPanels || []).push({ evalId: e.id, proposal: lastPanel.proposal, votes: lastPanel.votes, fromRound: lastPanel.carried_from_round ?? lastPanel.round, inputsHash: ih });
    } else e.inputsHash = ih;
  }
}

// Eval «nặng» chạy riêng (lenh-dai-chay-rieng AC-5): `feature_loop.model_evals` đọc bằng bộ đọc HẸP mà
// docKhoa của làn ghim lại cũng gọi — một luật kiểm. CHỈ khoá này: khoá riêng của làn ghim lại sai giá
// trị không được dừng lượt chấm (S4-r1 finding t2/t4). Giá trị sai → dừng với thông điệp của bộ đọc.
let modelEvals;
try { modelEvals = new Set(docModelEvals(configText, { resolveConfigKey, resolveConfigList })); } catch (e) { die(String((e && e.message) || e)); }
// Hợp có thứ tự (theo evals.yaml), không trùng: eval model của kho ∪ eval hồ sơ khai `chay_rieng: true`.
const evalsChayRieng = evals.filter(e => (e.executor === 'test' || e.executor === 'script') && (modelEvals.has(`${flags.slug}/${e.id}`) || chayRiengKhai.has(e.id))).map(e => e.id);

// Biến gán rỗng cho lệnh eval (hồ sơ eval-chay-dung-moi-truong): bộ đọc HẸP dùng chung với làn ghim lại. Khai → args mang
// `evalBlankEnv` và lượt chấm gán rỗng các biến ấy trong khung của MỌI đường chạy lệnh eval. Sai → dừng có tên. Không khai
// mà gốc kho có `.env`/`.env.local` → đúng MỘT dòng cờ vàng và cờ `coVangMoiTruong` (báo cáo mang một dòng máy chèn);
// không tệp nào → không gì thêm (args như trước vòng từng byte).
let evalBlankEnv = [];
try { evalBlankEnv = docEvalBlankEnv(configText, { resolveConfigKey, resolveConfigList }); } catch (e) { die(String((e && e.message) || e)); }
const tepEnvGoc = evalBlankEnv.length ? [] : ['.env', '.env.local'].filter(t => fs.existsSync(path.join(root, t)));
if (tepEnvGoc.length) console.error(`s4-args: cảnh báo: gốc kho có ${tepEnvGoc.join(' và ')} mà config chưa khai feature_loop.eval_blank_env — lệnh eval chạy với môi trường của phiên chấm (biến của phiên, và biến bộ nạp .env điền vào, lọt vào lệnh); khai danh sách biến cần gán rỗng để lượt chấm chạy như CI`);

// URL bản dev cho người chấm ui-check (#477 lỗi 5): workflow không đọc được config.yaml, nên giá trị ĐÃ GIẢI của
// `config:dev_server.url` đi qua args. Chỉ khi hồ sơ có eval ui-check; config không khai → khoá vắng hẳn, không dừng
// (workflow tự nói «chưa khai» trong lời gọi). Không thêm trường nào vào eval — `target` là CỘNG chưa phê.
const devServerUrl = evals.some(e => e.executor === 'ui-check') ? resolveConfigKey(configText, 'dev_server.url') : null;
// Lối đăng nhập thử cho người chấm ui-check (hồ sơ eval-chay-dung-moi-truong AC-7): `dev_server.login` là CON TRỎ tới một
// tệp của kho (đường tương đối gốc kho) mô tả lối đăng nhập thử — hàm thử, người dùng gieo, hộp thư thử; không chứa mã hay
// bí mật. Chỉ khi hồ sơ có eval ui-check: giải thành đường tuyệt đối; khai mà tệp không có → dừng có tên. Vắng → không
// trường nào (lời gọi người chấm như trước vòng).
let devServerLogin = null;
if (evals.some(e => e.executor === 'ui-check')) {
  const khai = resolveConfigKey(configText, 'dev_server.login');
  if (khai && String(khai).trim()) {
    const p = path.resolve(root, String(khai).trim());
    if (!fs.existsSync(p) || !fs.statSync(p).isFile()) die(`dev_server.login trỏ tệp không có: ${String(khai).trim()} (tìm ở ${p}) — sửa đường hay xoá khoá, KHÔNG sinh tệp`);
    devServerLogin = p;
  }
}
// Quy trình soát của kho (hồ sơ so-khoa-mot-nguon, #44): kho khai `feature_loop.review_skill` → tệp args mang đường tuyệt
// đối + cờ khai; lượt chấm thấy cờ mà thiếu đường thì BLOCKED. Khai mà tệp không có → dừng, không sinh args. Khoá vắng →
// không trường nào (như trước vòng).
let reviewSkill = null;
{
  let khai = null;
  try { khai = resolveConfigKey(configText, 'feature_loop.review_skill'); } catch (e) { die(String((e && e.message) || e)); }
  if (khai) {
    const p = path.resolve(root, String(khai));
    if (!fs.existsSync(p) || !fs.statSync(p).isFile()) die(`feature_loop.review_skill trỏ tệp không có: ${khai} — sửa đường hay xoá khoá`);
    reviewSkill = p;
  }
}

const args = {
  generated_at: invokedAt,
  generated_sha: invokedSha,
  mainBranchInfo,
  slug: flags.slug,
  round,
  riskTier,
  evals,
  ...(evalsNotRun.length ? { evalsNotRun } : {}),
  ...(coVangChoBang ? { coVangEval: coVangChoBang } : {}),
  ...(canhBaoDanhSach.length ? { canhBaoDanhSach } : {}),
  ...(evalsChayRieng.length ? { evalsChayRieng } : {}),
  ...(evalBlankEnv.length ? { evalBlankEnv } : {}),
  ...(tepEnvGoc.length ? { coVangMoiTruong: true } : {}),
  ...(typeof devServerUrl === 'string' && devServerUrl.trim() ? { devServerUrl: devServerUrl.trim() } : {}),
  ...(devServerLogin ? { devServerLogin } : {}),
  suiteCommands,
  ...(suitesLongRunning ? { suitesLongRunning } : {}),
  ...(suitesAfterEvals ? { suitesAfterEvals: true } : {}),
  ...(suitesFromCi ? { suitesFromCi } : {}),
  ...(suitesFromCi && khaiCi.workflow ? { suitesFromCiWorkflow: khaiCi.workflow } : {}),
  diffBase,
  repoRoot: root,
  personasPath: path.join(agRoot, 'skills/acceptance/references/judge-personas.md'),
  templatePath: path.join(agRoot, 'skills/acceptance/references/evidence-report-template.md'),
  toolKillRule: fs.readFileSync(path.join(agRoot, 'skills/acceptance/references/tool-kill-rule.md'), 'utf8'),
  contractPath,
  invokedAt,
  invokedSha,
  vungVat,
  ngoaiVatGlobs,        // giữ để người đọc hồ sơ biết mẫu nào đang áp (KHÔNG còn là đầu vào phép khớp của bên đọc)
  ngoaiVatFiles,
  diffFiles: diffTatCa,
  fileDoTrongDiff,
  coverageFiles,
  coEvalPaths,
  evalsHash,
  runBaseline,
  ...(carriedAnalyst ? { carriedAnalyst } : {}),
  ...(carriedEvals ? { carriedEvals } : {}),
  ...(carriedSuites ? { carriedSuites } : {}),
  ...(carriedFindings ? { carriedFindings } : {}),
  ...(deltaForArgs && deltaForArgs.length ? { deltaFiles: deltaForArgs } : {}),
  ...(carriedPanels ? { carriedPanels } : {}),
  ...(models ? { models } : {}),
  ...(reviewSkill ? { reviewSkillPath: reviewSkill, reviewSkillDeclared: true } : {}),
};

// ── ảnh chụp thước chỉ-đọc (nhan-trang-thai-va-reality AC-3) ──────────────
// Sống TRONG tệp args (không tệp riêng: kho tiêu thụ chưa gitignore .acceptance-runs/
// sẽ có cây bẩn và làn ghim lại từ chối). thuoc-vat.mjs --write chụp lại sau lượt và so.
try {
  const tep = chupThuoc(root, flags.slug, DO_GLOBS.map(globToRe));
  args.thuocChup = { sha: invokedSha, n: Object.keys(tep).length, digest: sha256(JSON.stringify(tep)), tep };
} catch (e) { die(`không chụp được thước: ${String((e && (e.stderr || e.message)) || e).split('\n')[0]}`); }
// ── ảnh chụp cây (luot-cham-ghi-vao-cay AC-1): so ở thuoc-vat.mjs --write ngay sau lượt ──
try { args.cayChup = chupCay(root, flags.slug, t1SkipGlobs, invokedSha); }
catch (e) { die(`không chụp được cây: ${String((e && (e.stderr || e.message)) || e).split('\n')[0]}`); }
if (cayNhanMoi) args.cayNhanMoi = cayNhanMoi;
// ── máy phụ cho bộ suite (hạt giống nhieu-may-phu-va-s4-tren-may-phu) ──────
// Dãy của đợt giữ một khe máy phụ cho đơn chấm → `tho --json` (qua trong-dot) báo `khe_s4`; acceptance-verify.js bọc bộ
// suite qua `may-phu.mjs --xuat-xu` của gói dispatch đã cài. Kit tự sinh, không ai gõ tay — lượt chấm vẫn là đường
// chính thức của kit, máy chạy ghi vào run-log. Ngoài đợt / không giữ khe phụ → không có khoá, args từng byte như trước.
{
  const dong = nhanBiet(root, flags.slug).trim();
  let tho = null;
  try { tho = dong.startsWith('{') ? JSON.parse(dong) : null; } catch { tho = null; }
  const k = tho && tho.khe_s4;
  if (k && typeof k.may_phu_mjs === 'string' && path.isAbsolute(k.may_phu_mjs) && !/['\n]/.test(k.may_phu_mjs)) {
    args.mayPhuS4 = { boc: `node '${k.may_phu_mjs}' --xuat-xu --`, may: k.may ?? null, khe: k.khe ?? null };
    console.error(`s4-args: bộ suite chạy ở máy phụ ${k.may ?? '?'} (khe ${k.khe ?? '?'}) qua may-phu.mjs — lệnh eval ở lại máy này`);
  }
}

const json = JSON.stringify(args, null, 2);
if (flags.out) { fs.writeFileSync(flags.out, json); console.error(`s4-args: đã sinh ${flags.out} (round ${round}, ${evals.length} eval, ${suiteCommands.length} suite)`); }
else process.stdout.write(json + '\n');
