#!/usr/bin/env node
// carry-plan.mjs — biến quy tắc carry P1 (Đợt 5 + mở rộng round fix của
// delta-verify-repin) thành phép tính máy-kiểm-được. Main loop gọi ở bước
// chuẩn-bị-args S4 của ROUND FIX sau REJECT:
//
//   node carry-plan.mjs --run-log <p> --evals <p> --contract <p> \
//        --delta-files <f1,f2,...> --round <N>
//
// stdout JSON: { anchorSha, carriedEvals:[{id,runId,fromRound,verifiedAt,cmd}], carriedFindings:[{…,tepDoi}],
//               rerun:[id...], reason:{id:"vì sao"} }
// Mang sang khi ĐỦ: paths không chạm diff-fix · lượt trước xanh · định nghĩa (khối eval + chữ
// tiêu chí) ở lượt gốc BẰNG hôm nay — đọc lại bằng `git show <sha lượt gốc>` (cham-lai-khong-tu-doi) · lệnh giải từ cấu
// hình BẰNG lệnh dòng lượt gốc ghi (luot-cham-khong-xanh-gia AC-10).
// exit 0 = có kế hoạch carry; exit 3 = KHÔNG carry (dòng round trước thiếu
// field sha, hoặc sha không thuần nhất — lịch sử cũ, full re-run là mặc định
// an toàn); exit 2 = usage/file lỗi. Lệnh bộ test KHÔNG đi qua CLI này: kho khai
// `feature_loop.suite_paths` thì s4-args gọi hàm xuất `planSuites` (dưới) — kho không
// khai thì bộ test luôn chạy lại như trước. Judgment đi đường P3, không ở đây.
import fs from 'node:fs';
import path from 'node:path';
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { gocLoiTuHost } from './goc-loi-tu-host.mjs';

// MỘT bộ đọc dùng chung với `s4-args.mjs` cho CÙNG trường `paths:` của CÙNG
// `evals.yaml`. Trước 2.11.0 tệp này tự bóc nháy bằng mệnh đề cũ, nên hai bên
// trả hai chuỗi KHÁC nhau — và vì `paths` ở đây biến thành glob quyết eval nào
// được CARRY-FORWARD, một glob mang ký tự thừa không khớp file nào và eval
// được mang màu xanh cũ sang lượt mới dù file thật đã đổi (chiều FAIL-OPEN).
// Lượt chấm 1 của hồ sơ release-2-11-0 đo được; AC-10 giữ chỗ này.
// `--ag-root` là đường TƯỜNG MINH (s4-args luôn truyền). Vắng cờ thì suy từ vị
// trí CHÍNH tệp này — kho tự host có `lib/evidence-core.cjs` ngay ở gốc. Không
// tìm thấy ở đâu cả thì fail-CLOSED CÓ TÊN: thà dừng còn hơn im lặng rơi về
// một bản chép trong tệp này, vì đúng cái đó là lớp lỗi AC-10 đóng.
let SHARED = null;
function readers(agRoot) {
  if (SHARED) return SHARED;
  const HERE = path.dirname(fileURLToPath(import.meta.url));
  // Ứng viên thứ ba: lõi tìm qua tệp khai chợ của bản kéo — bố cục plugins/<tên>/ (hồ sơ goi-cheo-loi-dieu-phoi).
  const ung = [agRoot, path.resolve(HERE, '..', '..'), gocLoiTuHost(HERE)].filter(Boolean)
    .map(r => path.resolve(r, 'lib', 'evidence-core.cjs'));
  const req = createRequire(import.meta.url);
  let core = null; let corePath = null; const vet = [];
  for (const c of ung) {
    if (!fs.existsSync(c)) { vet.push(`${c} (không có)`); continue; }
    try { core = req(c); corePath = c; break; } catch (e) { vet.push(`${c} (${String(e.message).split('\n')[0]})`); }
  }
  if (!core) die3(`không nạp được lib/evidence-core.cjs — đã thử: ${vet.join(' · ')}; truyền --ag-root <gốc plugin acceptance-gate>`);
  for (const n of ['parseFlowValue', 'machineEvalIdsSkipped', 'evalListsOf'])
    if (typeof core[n] !== 'function') die3(`acceptance-gate quá cũ: lib/evidence-core.cjs không có ${n} — truyền --ag-root trỏ bản acceptance-gate có hàm ấy`);
  // Chữ tiêu chí đọc bằng CÙNG bộ bóc của thẻ và lint (lib/ac-line.cjs, cạnh evidence-core) —
  // không tự viết bộ thứ hai cho dấu vân tay định nghĩa.
  const acPath = path.join(path.dirname(corePath), 'ac-line.cjs');
  let ac = null;
  try { ac = req(acPath); } catch (e) { die3(`không nạp được ${acPath}: ${String(e.message).split('\n')[0]}`); }
  if (typeof ac.parseACBlock !== 'function') die3('acceptance-gate quá cũ: lib/ac-line.cjs không có parseACBlock');
  SHARED = { ...core, parseACBlock: ac.parseACBlock };
  return SHARED;
}
function die3(msg) { process.stderr.write(`carry-plan: ${msg}\n`); process.exit(2); }

// Luật hình dạng run_id — MỘT nguồn: khối RUN-ID-HINH của bộ chấm (feature-loop/workflows/acceptance-verify.js),
// chỗ đúc mã lượt (hồ sơ run-id-danh-sach-cho-phep, #467). Bộ chấm chạy trong hộp cát không nạp được thư viện,
// nên tệp này RÚT khối từ bộ chấm cùng gói (đường suy từ vị trí chính tệp này), không chép biểu thức. Rút không
// được → dừng có tên: thà dừng còn hơn mang sang một mã mà bộ chấm sẽ không bao giờ ghi.
let HINH = null;
export function hinhRunId() {
  if (HINH) return HINH;
  const f = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'workflows', 'acceptance-verify.js');
  let src = '';
  try { src = fs.readFileSync(f, 'utf8'); } catch (_) { /* vắng tệp → khớp rỗng → dừng có tên dưới */ }
  const m = src.match(/\/\/ <<<RUN-ID-HINH\n([\s\S]*?)\/\/ RUN-ID-HINH>>>/);
  let re = null;
  if (m) { try { re = new Function(`${m[1]}; return RUN_ID_HINH;`)(); } catch (_) { re = null; } }
  if (!(re instanceof RegExp)) die3(`không rút được luật hình dạng run_id (khối RUN-ID-HINH) từ ${f}`);
  HINH = re;
  return HINH;
}

// Cờ được nhận DIỆN — một chỗ duy nhất. Cờ lạ (kể cả gõ lệch dấu gạch, vd
// `--delta_files`) PHẢI nổ: bản trước im lặng nhận mọi tên, nên một lần gõ sai
// biến thành "không có delta" = mang sang TOÀN BỘ với mã thoát 0 (S4-r3).
const KNOWN_FLAGS = new Set(['run-log', 'evals', 'contract', 'delta-files', 'round', 'no-delta', 'ag-root', 'theo-bam', 'nguon-ts']);
function parseArgs(argv) {
  const a = {}; const unknown = [];
  for (let i = 0; i < argv.length; i += 1) {
    const tok = argv[i];
    if (!tok.startsWith('--')) return { __error: `tham số lạ (không phải cờ): ${tok}` };
    const name = tok.slice(2);
    if (!KNOWN_FLAGS.has(name)) {
      unknown.push(tok);
      // tiêu thụ giá trị đi kèm (nếu có) — không tiêu thụ thì vòng kế vấp
      // vào giá trị và báo "tham số lạ: <đường dẫn>", trỏ sai ngón tay về
      // phía file thay vì về cái cờ viết sai (AC-3 measure-teeth-cleanup)
      if (argv[i + 1] !== undefined && !argv[i + 1].startsWith('--')) i += 1;
      continue;
    }
    if (name === 'no-delta') { a[name] = true; continue; }   // cờ không nhận giá trị
    if (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) {
      return { __error: `cờ ${tok} thiếu giá trị` };
    }
    a[name] = argv[i + 1]; i += 1;
  }
  if (unknown.length) return { __error: `cờ không nhận diện được: ${unknown.join(' ')}` };
  return a;
}

// glob → RegExp: cùng ngữ nghĩa với matcher paths của kit (** xuyên thư mục,
// * trong một cấp, ? một ký tự, `[[]`/`[]]` là ngoặc thật) — anchor trọn chuỗi.
// XUẤT ra vì `s4-args.mjs` dùng CHÍNH hàm này cho bộ lọc vùng vật (T2): hai bản
// khớp glob là hai khuôn sẽ trôi, và phép đo VV4 rút từ đây để đo round-trip.
export function globToRe(g) {
  let re = '';
  for (let i = 0; i < g.length; i++) {
    const c = g[i];
    if (c === '*') {
      if (g[i + 1] === '*') { re += '.*'; i++; if (g[i + 1] === '/') i++; }
      else re += '[^/]*';
    } else if (c === '?') re += '[^/]';
    else if (c === '[' && (g.startsWith('[[]', i) || g.startsWith('[]]', i))) { re += '\\' + g[i + 1]; i += 2; }
    else if ('.+^$()[]{}|\\'.includes(c)) re += '\\' + c;
    else re += c;
  }
  return new RegExp('^' + re + '$');
}

// Parser evals.yaml tối giản cho đúng các field carry cần (id/criterion/
// executor/cmd) — cùng hình dạng subset mà eval-coverage-lint hiểu. `paths` đi qua
// MỘT bộ đọc ở lib (evalListsOf, hồ sơ evals-sat-le-doc-du): bản trước chỉ nhận
// `[...]` một dòng nên mọi `paths` dạng khối thành «thiếu paths — luôn chạy lại».
// H2c (luot-cham-khong-chay-lai-dieu-da-biet): eval máy khai `carry_inputs` mang sang theo BĂM đầu vào (planInputs,
// dưới), không theo `paths` — nên nó rời khỏi kế hoạch P1 (không mang, không chạy-lại-vì-paths). Một luật một chỗ:
// s4-args gọi đúng hàm này để biết eval nào đi nhánh băm, rồi truyền danh sách id qua cờ `--theo-bam`. Tệp này KHÔNG tự
// đọc `carry_inputs`: nó chỉ có MỘT lời gọi bộ đọc danh sách (`paths`) để lưới bên-đọc (evals-sat-le LB2) còn bắt được
// khi lời gọi ấy bị gỡ.
export const khaiDauVao = e => Boolean(e && (e.executor === 'test' || e.executor === 'script')
  && Array.isArray(e.carryInputs) && e.carryInputs.length);
function parseEvals(text, R) {
  const evals = []; let cur = null;
  for (const raw of text.split('\n')) {
    const m = raw.match(/^\s*-\s+id:\s*(\S+)/);
    if (m) { cur = { id: R.parseFlowValue(m[1]).value }; evals.push(cur); continue; }
    if (!cur) continue;
    let f;
    if ((f = raw.match(/^\s+criterion:\s*(\S+)/))) cur.criterion = f[1];
    else if ((f = raw.match(/^\s+executor:\s*(\S+)/))) cur.executor = f[1];
    else if ((f = raw.match(/^\s+cmd:\s*(\S.*)$/))) cur.cmd = R.parseFlowValue(f[1]).value;
  }
  const { byId } = R.evalListsOf(text, ['paths']);
  for (const e of evals) { const f = byId.get(e.id); if (f && Array.isArray(f.paths) && f.paths.length) e.paths = f.paths; }
  return evals;
}

// Criterion mang dấu (cross-layer) trong contract → atomic-pair. Cùng ngữ
// nghĩa với parser chuẩn (eval-coverage-lint parseACs): bullet -/*, cho phép
// thụt lề, `:` hoặc `.`, tag không phân biệt hoa thường và có thể nằm ở dòng
// NỐI của bullet (finding S4-r1: parser thứ hai lệch chuẩn → atomic-pair tắt
// im lặng — false-green).
export function crossLayerACs(contract) {
  const out = new Set();
  let cur = null, buf = '';
  const flush = () => { if (cur && /\(cross-layer\)/i.test(buf)) out.add(cur); };
  for (const line of contract.split('\n')) {
    const m = line.match(/^\s*[-*]\s*(AC-\d+)\s*[:.]/);
    if (m) { flush(); cur = m[1]; buf = line; }
    else if (/^#{1,6}\s/.test(line)) { flush(); cur = null; buf = ''; }
    else if (cur) buf += ' ' + line;
  }
  flush();
  return out;
}

// ── Dấu vân tay ĐỊNH NGHĨA của một eval (hồ sơ cham-lai-khong-tu-doi) ──────────
// Mang sang chỉ đúng khi eval lượt này HỎI CÙNG câu với lần nó thật sự chạy. `paths` trả lời
// «vật đo có đổi không», không trả lời «thước có đổi không»: crm goi-y-mo-ke-hoach (DA3b, 16/10)
// đổi `expected` của E10 21→22 cùng chữ AC-10 giữa lượt 2 và 3, paths không đổi, E10 mang màu
// xanh cũ sang và tiêu chí mới không có bằng chứng. Dấu vân tay = KHỐI eval nguyên văn (mọi
// trường — cmd · expected · executor · expected_exit · criterion · …; khoảng trắng cuối dòng
// và dòng trống không tính) + chữ tiêu chí nó phục vụ, đọc bằng bộ bóc chung. Khối đổi bất kỳ
// byte nghĩa nào → không mang: sai về phía chạy lại, không bao giờ về phía mang nhầm.
export function khoiEval(text, id, R) {
  const dong = String(text == null ? '' : text).split('\n');
  let dau = -1; let thut = 0;
  for (let i = 0; i < dong.length; i += 1) {
    const m = dong[i].replace(/\t/g, '  ').match(/^(\s*)-\s+id:\s*(\S.*?)\s*$/);
    if (m && R.parseFlowValue(m[2]).value === id) { dau = i; thut = m[1].length; break; }
  }
  if (dau === -1) return null;
  const than = [dong[dau].trimEnd()];
  for (let j = dau + 1; j < dong.length; j += 1) {
    const l = dong[j].replace(/\t/g, '  ');
    if (!l.trim()) continue;
    if (l.search(/\S/) <= thut) break;   // mục kế (`- id:`), khoá cấp trên, hay chú thích ngoài khối
    than.push(l.trimEnd());
  }
  return than.join('\n');
}
export function chuTieuChi(contractText, acId, R) {
  if (!acId) return '';
  return R.parseACBlock(String(contractText || '')).filter(a => a.id === acId).map(a => a.gwt).join(' \u2016 ');
}
// Đọc lại định nghĩa ở MỘT sha — cache theo sha, null khi không đọc được (sha không còn,
// tệp vắng ở sha ấy). Dùng cho CLI; `plan()` nhận hàm này để test thuần không cần git.
// Tệp đổi từ commit `sha` tới HEAD của kho chứa `evalsPath` — `null` khi không phải kho git, `sha` sai hình dạng hay
// không có trong kho. Không lọc «ngoài vật»: tệp khớp `paths` của một eval không bao giờ bị bộ lọc ấy bỏ.
// `--no-renames`: tệp đổi tên phải hiện cả đường CŨ (đường nằm trong `paths`); `-z`: tên có dấu không bị git bọc nháy.
// `caCay` (lần thử lại sau lần bị chặn): tính cả tệp sửa mà chưa commit và tệp chưa theo dõi — lệnh của lượt chấm chạy
// trên cây làm việc, nên cây dở là vật đã đổi.
export function tepDoiTuGit(evalsPath, { caCay = false } = {}) {
  let goc;
  try { goc = execFileSync('git', ['-C', path.dirname(path.resolve(evalsPath)), 'rev-parse', '--show-toplevel'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); }
  catch { return null; }
  const cache = new Map();
  return sha => {
    if (!/^[0-9a-f]{7,64}$/i.test(String(sha || ''))) return null;
    if (!cache.has(sha)) {
      let ds = null;
      const doc = (...a) => execFileSync('git', ['-C', goc, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 }).split('\0').filter(Boolean);
      try {
        ds = doc('diff', '--name-only', '--no-renames', '-z', caCay ? sha : `${sha}..HEAD`, '--');
        if (caCay) ds = [...new Set([...ds, ...doc('ls-files', '-z', '--others', '--exclude-standard')])];
      }
      catch { ds = null; }
      cache.set(sha, ds);
    }
    return cache.get(sha);
  };
}
export function boDocDinhNghiaGit(evalsPath, contractPath) {
  const thuMuc = path.dirname(path.resolve(evalsPath));
  let goc;
  try { goc = fs.realpathSync(execFileSync('git', ['-C', thuMuc, 'rev-parse', '--show-toplevel'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()); }
  // Không phải kho git → không có lịch sử nào để so: trả null, `plan()` bỏ phép so và CLI nói ra
  // một dòng. Ca này không có ngoài đời — s4-args đòi git (invokedSha) — chỉ fixture thuần chạm.
  catch { return null; }
  const rel = p => { try { return path.relative(goc, fs.realpathSync(p)).split(path.sep).join('/'); } catch { return null; } };
  const relEvals = rel(evalsPath); const relContract = rel(contractPath);
  const cache = new Map();
  const show = (sha, r) => {
    if (!r || !/^[0-9a-f]{7,64}$/i.test(String(sha || ''))) return null;
    try { return execFileSync('git', ['-C', goc, 'show', `${sha}:${r}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 }); }
    catch { return null; }
  };
  return sha => {
    if (!cache.has(sha)) {
      const evalsText = show(sha, relEvals);
      cache.set(sha, evalsText == null ? null : { evalsText, contractText: show(sha, relContract) || '' });
    }
    return cache.get(sha);
  };
}

// Hồ sơ luot-cham-khong-xanh-gia (AC-3, AC-4) thêm hai đầu vào, vắng thì hành vi như trước từng byte:
//   · `nguonTs` — `ts` của dòng `round-tally` của lần chấm bị chặn vì hạ tầng mà lần này thử lại CÙNG lượt. Dòng eval
//     nguồn là các dòng eval nằm GIỮA dòng tally liền trước và dòng tally ấy (theo thứ tự sổ): dòng eval mang giờ chạy
//     của từng eval, không mang `ts` của lần chấm, nên chỉ vị trí phân được hai lần chấm cùng lượt. Có nguồn thì
//     `deltaFiles` (tính từ mốc người truyền) không dùng cho eval: tệp đổi tính từ commit dòng gốc, vế dưới.
//   · `tepDoiTu(sha)` — danh sách tệp đổi từ commit `sha` tới HEAD, `null` khi không đọc được commit. Mọi eval định mang
//     sang được hỏi với sha của DÒNG GỐC (lượt eval thật sự chạy): mốc người truyền có thể bị dời sau lượt gốc, và
//     tệp đổi giữa hai mốc ấy lọt khỏi `deltaFiles` (sự cố 156 mục 4).
// Dòng eval (kể cả dòng `SUITE-`) làm nguồn mang sang. Có `nguonTs` → các dòng eval nằm GIỮA dòng `round-tally` liền
// trước và dòng `round-tally` mang `ts` ấy, theo thứ tự sổ (dòng eval không mang `ts` của lần chấm); không thấy dòng
// tally ấy → rỗng. Vắng → mọi dòng eval của lượt `prevRound`, như trước vòng. `plan()` và `planSuites()` cùng dùng.
export function dongCuaLan(lines, nguonTs, prevRound) {
  if (!nguonTs) return lines.filter(l => l.evalId && !l.kind && l.round === prevRound);
  const cuoi = lines.map((l, i) => (l.kind === 'round-tally' && l.ts === nguonTs ? i : -1)).filter(i => i >= 0).pop();
  if (cuoi === undefined) return [];
  const dau = lines.slice(0, cuoi).map((l, i) => (l.kind === 'round-tally' ? i : -1)).filter(i => i >= 0).pop() ?? -1;
  return lines.slice(dau + 1, cuoi).filter(l => l.evalId && !l.kind);
}
// Lệnh một eval giải ra HÔM NAY từ cấu hình của kho (AC-10): `(cmd) => lệnh | null` cho `cmd: config:<khoá>`. Khối eval chỉ
// ghi tên khoá nên phép so định nghĩa không thấy lệnh đổi. Đọc `_acceptance/config.yaml` cạnh hồ sơ; không đọc được → null,
// `plan()` bỏ phép so như trước (s4-args đã dừng từ sớm khi thiếu tệp này, chỉ fixture thuần chạm).
export function boGiaiLenh(evalsPath, agRoot) {
  const { resolveConfigKey } = readers(agRoot);
  if (typeof resolveConfigKey !== 'function') return null;
  let cfg;
  try { cfg = fs.readFileSync(path.join(path.dirname(path.resolve(evalsPath)), '..', 'config.yaml'), 'utf8'); } catch { return null; }
  return cmd => { try { return resolveConfigKey(cfg, String(cmd).slice('config:'.length)); } catch { return null; } };
}
export const LY_DO_LENH_DOI = (cu, moi, r) => `lệnh đổi so với lượt gốc r${r}: «${cu}» → «${moi}»`;
export const LY_DO_KHONG_GHI_LENH = r => `dòng lượt gốc r${r} không ghi lệnh`;
export const LY_DO_TEP_DOI = (f, r) => `tệp ${f} đổi kể từ lượt gốc r${r}`;
export const LY_DO_KHONG_DOC_GOC = r => `không đọc được commit lượt gốc r${r}`;
const khongOnDinh = l => typeof l.runs === 'number' && typeof l.passes === 'number' && l.passes < l.runs;
const LY_DO_KHONG_ON_DINH = l => `lần bị chặn đạt ${l.passes}/${l.runs} lần, không phải xanh`;
export function plan({ runLogText, evalsText, contractText, deltaFiles, round, agRoot, dinhNghiaTai, theoBam = [], nguonTs = null, tepDoiTu = null, giaiLenh = null }) {
  const R = readers(agRoot);
  // Ô tự khai `status: not-run` không vào kế hoạch carry: CÙNG hàm với s4-args và làn
  // ghim lại (lib/evidence-core.cjs), không chép luật. null = eval-yaml.cjs vắng → dừng có tên.
  const khongChay = R.machineEvalIdsSkipped(evalsText);
  if (khongChay === null) die3('không đọc được lời khai not-run: lib/eval-yaml.cjs vắng cạnh evidence-core.cjs — KHÔNG đoán');
  const evals = parseEvals(evalsText, R).filter(e => e.executor !== 'judgment' && !khongChay.includes(e.id) && !theoBam.includes(e.id));
  const xACs = crossLayerACs(contractText);
  const prevRound = round - 1;
  const lines = runLogText.split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch (_) { return null; } }).filter(Boolean);
  const evalLines = lines.filter(l => l.evalId && !l.kind);
  const lastOfPrev = new Map();
  for (const l of dongCuaLan(lines, nguonTs, prevRound)) lastOfPrev.set(l.evalId, l);

  // T5: MỌI finding NGOÀI hợp đồng ở lượt trước → mang sang, kể cả khi diff-fix chạm tệp
  // của nó (luot-sua-giu-du-dem-dung AC-1). Bản trước bỏ mục có tệp trong diff với giả định
  // «tệp đổi thì lượt sau tự tìm lại» — sai: tìm lỗi là LLM, không tất định, và máy KHÔNG
  // sửa mục ngoài hợp đồng trong lượt sửa. crm don-okr-nhap-sai 07/10 mất ba mục đúng cách
  // ấy, im lặng, ở chính chỗ người phải quyết. Mục trên tệp bị chạm mang `tepDoi: true` để
  // bản findings nói ra «tệp đã đổi» — người gạch nếu nó đã hết.
  // Tính TRƯỚC cửa ngõ `noCarry` bên dưới, có chủ đích: hai đường carry độc lập nhau —
  // `noCarry` nói về SHA của dòng eval, còn dòng `finding` không dùng sha.
  // Trong hợp đồng thì KHÔNG carry: chúng kéo REJECT và máy sửa chúng trong lượt này.
  // Sổ đời cũ không có dòng `finding` → mảng rỗng, không lỗi (đường đọc-cũ).
  // Nguồn mục là LẦN CHẤM, không phải số lượt (hồ sơ muc-trong-hop-dong-chan-pass AC-5/AC-6): lần chấm gần nhất (thứ
  // tự dòng trong sổ, lượt ≤ lượt này) đã tới bước phân loại — dòng `round-tally` có dòng `bang-dieu-kien` cùng `ts`.
  // Lần chạy lại cùng lượt sau BLOCKED thấy mục của lần BLOCKED; lượt có hai lần chấm chỉ góp lần cuối; lần chết sớm
  // (không có bảng) bị bỏ qua. Sổ không có lần nào như thế (đời cũ) → đọc theo `round − 1` như trước vòng.
  const tsCoBang = new Set(lines.filter(l => l.kind === 'bang-dieu-kien' && l.ts).map(l => l.ts));
  const lanCham = lines.filter(l => l.kind === 'round-tally' && typeof l.round === 'number' && l.round <= round && tsCoBang.has(l.ts));
  const tsBang = lanCham.length ? lanCham[lanCham.length - 1].ts : null;
  const thuocNguon = l => (tsBang ? l.ts === tsBang : l.round === prevRound);
  // Thử lại cùng lượt sau lần bị chặn (`nguonTs`, hồ sơ luot-cham-khong-xanh-gia AC-6, AC-11): mục TRONG hợp đồng đã
  // qua bác bỏ của lần ấy cũng mang sang — lần bị chặn không ai sửa nó, và làn tìm lỗi không tất định nên lần thử lại có
  // thể không thấy lại. Mức nặng cũng mang: lần bị chặn mà bước phân loại trả thiếu thì không ra REJECT, nên lần thử lại
  // là chỗ nó kéo REJECT. Mục chưa qua bác bỏ (refuter chết) không bao giờ kéo cổng. Lượt sửa
  // sau REJECT (không `nguonTs`) giữ đúng luật cũ: mục trong hợp đồng là việc máy sửa ở lượt ấy, không mang.
  const trongMang = l => Boolean(nguonTs) && l.inContract === true && ['high', 'medium', 'low'].includes(l.severity) && l.unverified !== true;
  const carriedFindings = lines
    .filter(l => l.kind === 'finding' && thuocNguon(l) && (l.inContract === false || trongMang(l))
      && !l.unclassified && l.file)
    .map(l => ({ file: l.file, title: l.title, severity: l.severity || '', plain: l.plain || '',
      ...(l.inContract === true ? { inContract: true, acRef: l.acRef || '' } : {}),
      can_cu: l.can_cu || '', proposal: l.proposal || '', fromRound: typeof l.carried_from_round === 'number' ? l.carried_from_round : l.round,
      tepDoi: deltaFiles.includes(l.file) }));

  // Mặc định an toàn (AC-8): BẤT KỲ dòng round trước nào thiếu sha, hoặc sha
  // không thuần nhất → không carry EVAL nào. Finding vẫn đi theo đường riêng ở trên.
  const shas = new Set([...lastOfPrev.values()].map(l => l.sha));
  if (lastOfPrev.size === 0 || shas.has(undefined) || shas.size !== 1)
    return { noCarry: true, carriedEvals: [], carriedFindings };
  const anchorSha = [...shas][0];

  const carried = []; const rerun = []; const reason = {};
  for (const e of evals) {
    const prev = lastOfPrev.get(e.id);
    if (!prev) { rerun.push(e.id); reason[e.id] = 'không có dòng round trước'; continue; }
    // Sổ cũ của kho tiêu thụ có thể mang mã rác tác tử khai (crm rang-hang-cong-cu E9: «`»). Không mang sang —
    // chạy lại, nói ra một dòng (s4-args in lý do này); không bắt kho sửa sổ (đường đọc-cũ).
    if (!hinhRunId().test(typeof prev.run_id === 'string' ? prev.run_id : '')) {
      rerun.push(e.id); reason[e.id] = `run_id lượt trước sai hình dạng (${JSON.stringify(prev.run_id ?? null)}) — chạy lại`; continue;
    }
    if (!Array.isArray(e.paths) || !e.paths.length) { rerun.push(e.id); reason[e.id] = 'thiếu paths — luôn chạy lại'; continue; }
    if (prev.exit_code !== 0) { rerun.push(e.id); reason[e.id] = 'round trước không xanh'; continue; }
    // Eval `runs: N` đạt hỗn hợp ghi mã đạt kèm `passes < runs` — người quyết ngưỡng, không phải eval xanh.
    if (nguonTs && khongOnDinh(prev)) { rerun.push(e.id); reason[e.id] = LY_DO_KHONG_ON_DINH(prev); continue; }
    const res = e.paths.map(globToRe);
    const hit = nguonTs ? null : deltaFiles.find(f => res.some(r => r.test(f)));
    if (hit) { rerun.push(e.id); reason[e.id] = `diff-fix chạm ${hit}`; continue; }
    const fromRound = typeof prev.carried_from_round === 'number' ? prev.carried_from_round : prev.round;
    let verifiedAt = prev.ts;
    // Lượt GỐC = lượt eval thật sự chạy. Dòng mang sang trỏ về nó bằng carried_from_round + run_id;
    // so định nghĩa với lượt gốc, không với lượt mang — sổ đời cũ có thể đã mang nhầm một lần
    // (DA3b: E10 mang ở lượt 3 từ lượt 2), so với lượt mang thì nhầm ấy được hợp thức hoá mãi.
    // Sổ thiếu dòng lượt gốc (cắt cụt) → so với sha của dòng mang: yếu hơn nhưng không mù.
    let shaGoc = prev.sha;
    let lenhGoc = prev.cmd;
    if (typeof prev.carried_from_round === 'number') {
      const origin = evalLines.find(l => l.evalId === e.id && l.round === prev.carried_from_round && l.run_id === prev.run_id);
      if (origin) { verifiedAt = origin.ts; if (origin.sha) shaGoc = origin.sha; lenhGoc = origin.cmd; }
    }
    // <<<DINH-NGHIA-DOI
    if (typeof dinhNghiaTai === 'function') {
      const goc = dinhNghiaTai(shaGoc);
      const khoiGoc = goc ? khoiEval(goc.evalsText, e.id, R) : null;
      if (khoiGoc == null) { rerun.push(e.id); reason[e.id] = `không đọc được định nghĩa ở lượt gốc r${fromRound}`; continue; }
      if (khoiGoc !== khoiEval(evalsText, e.id, R)) { rerun.push(e.id); reason[e.id] = `định nghĩa eval đổi so với lượt gốc r${fromRound}`; continue; }
      if (chuTieuChi(goc.contractText, e.criterion, R) !== chuTieuChi(contractText, e.criterion, R)) { rerun.push(e.id); reason[e.id] = `tiêu chí ${e.criterion} đổi chữ so với lượt gốc r${fromRound}`; continue; }
    }
    // DINH-NGHIA-DOI>>>
    // AC-10: eval trỏ lệnh qua cấu hình — so lệnh hôm nay với lệnh lượt gốc THẬT SỰ chạy, không so cả tệp cấu hình.
    // Chỉ eval test/script: `cmd` của ui-check không phải lệnh được chạy, sổ ghi nhãn `ui-check:<id>` ở chỗ ấy.
    if (typeof giaiLenh === 'function' && (e.executor === 'test' || e.executor === 'script') && /^config:/.test(e.cmd || '')) {
      if (typeof lenhGoc !== 'string' || !lenhGoc) { rerun.push(e.id); reason[e.id] = LY_DO_KHONG_GHI_LENH(fromRound); continue; }
      const lenhNay = giaiLenh(e.cmd);
      if (lenhNay !== lenhGoc) { rerun.push(e.id); reason[e.id] = LY_DO_LENH_DOI(lenhGoc, lenhNay, fromRound); continue; }
    }
    // Sau phép so định nghĩa: commit lượt gốc mất thì lý do có tên vẫn là lý do của khối trên (ca CL5).
    if (typeof tepDoiTu === 'function') {
      const doi = tepDoiTu(shaGoc);
      if (!Array.isArray(doi)) { rerun.push(e.id); reason[e.id] = LY_DO_KHONG_DOC_GOC(fromRound); continue; }
      // Tệp `deltaFiles` đã xét ở trên (lượt thường) giữ lý do «diff-fix chạm»; phép này chỉ bắt phần mốc bị dời bỏ sót.
      const daXet = nguonTs ? [] : deltaFiles;
      const hitGoc = doi.find(f => !daXet.includes(f) && res.some(r => r.test(f)));
      if (hitGoc) { rerun.push(e.id); reason[e.id] = LY_DO_TEP_DOI(hitGoc, fromRound); continue; }
    }
    carried.push({ id: e.id, runId: prev.run_id, fromRound, verifiedAt, cmd: prev.cmd || e.cmd || '' });
    reason[e.id] = nguonTs ? 'paths không chạm tệp đổi kể từ lượt gốc, lần bị chặn xanh' : 'paths không chạm diff-fix, round trước xanh';
  }

  // Atomic-pair (AC-9): criterion (cross-layer) — một thành viên rerun → CẢ CẶP.
  for (const ac of xACs) {
    const members = evals.filter(e => e.criterion === ac).map(e => e.id);
    if (members.some(id => rerun.includes(id))) {
      for (const id of members) {
        if (rerun.includes(id)) continue;
        const i = carried.findIndex(c => c.id === id);
        if (i >= 0) carried.splice(i, 1);
        rerun.push(id); reason[id] = `atomic-pair: criterion ${ac} (cross-layer) có thành viên phải chạy lại`;
      }
    }
  }
  return { anchorSha, carriedEvals: carried, rerun, reason, carriedFindings };
}

// ── H2a (luot-cham-khong-chay-lai-dieu-da-biet): khoá bộ test mang sang theo `paths` của CHÍNH nó ──────────────
// Hàm thuần — mọi sự thật về cây (lần sửa, tệp chưa commit) do s4-args tính rồi đưa vào; ở đây chỉ áp sáu điều kiện
// của thiết kế, theo thứ tự, và nói lý do cho từng khoá không mang:
//   1. khoá có ít nhất một glob trong `suitePaths`;
//   2. lượt có `--carry-anchor` (`coAnchor`); `noCarry` chỉ đổi chữ của lý do;
//   3. lượt trước có dòng `SUITE-…` của đúng lệnh ấy (so chuỗi lệnh đã giải), mã 0, không `cannot_run`, `run_id` đúng
//      hình dạng — và mọi dòng eval/SUITE của lượt trước cùng một sha (luật sẵn có của `plan`);
//   4. không tệp nào của lần sửa (`lanSua`, đã trừ hai tệp lượt chấm tự ghi) khớp một glob của khoá;
//   5. `_acceptance/config.yaml` không nằm trong lần sửa;
//   6. cây không có thay đổi chưa commit (`tepBan`, đã trừ hai tệp lượt chấm tự ghi).
// Nguồn chuỗi: dòng `SUITE-…` lượt trước tự là dòng mang sang (`carried_from_round: N`) → chép `run_id` gốc và
// `fromRound` = N, giờ = giờ của dòng lượt gốc — báo cáo luôn trỏ lượt nơi bộ test THẬT SỰ chạy.
// Hai khoá cùng một lệnh: lệnh chỉ được bỏ khi MỌI khoá của nó đủ điều kiện, không thì nó vẫn phải chạy.
// Đầu ra: { carriedSuites: [{ key, cmd, runId, fromRound, verifiedAt }], khongMang: [{ key, cmd, khai, lyDo }] } —
// `khai` = khoá có dòng `suite_paths` (bên gọi chỉ nói ra lý do của khoá có khai).
const CAU_HINH = '_acceptance/config.yaml';
// Hồ sơ luot-cham-khong-xanh-gia (AC-5): `nguonTs` và `tepDoiTu` theo đúng nghĩa của `plan()`. Có `nguonTs` (thử lại
// cùng lượt sau lần bị chặn) thì không cần mốc: lượt ấy coi như có `--carry-anchor`, và lần sửa tính từ commit dòng gốc.
export function planSuites({ runLogText = '', suites = [], suitePaths = {}, round, coAnchor = false, noCarry = false, lanSua: lanSuaVao = [], tepBan = [], nguonTs = null, tepDoiTu = null }) {
  const dong = String(runLogText).split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch (_) { return null; } }).filter(Boolean);
  const prevRound = round - 1;
  const cuaLuotTruoc = dongCuaLan(dong, nguonTs, prevRound);
  if (nguonTs && !noCarry) coAnchor = true;
  // Lần thử lại: tệp đổi từ mốc người truyền là của lần sửa TRƯỚC lần bị chặn, mà lần bị chặn đã chạy bộ test trên cây có
  // lần sửa ấy rồi. Chỉ xét tệp đổi từ commit dòng gốc (`tepDoiTu`) và cây chưa commit (`tepBan`).
  const lanSua = nguonTs ? [] : lanSuaVao;
  const shas = new Set(cuaLuotTruoc.map(l => l.sha));
  const shaThuanNhat = cuaLuotTruoc.length > 0 && !shas.has(undefined) && shas.size === 1;
  const laSuite = l => typeof l.evalId === 'string' && l.evalId.startsWith('SUITE-');
  const carriedSuites = []; const khongMang = [];
  const bo = (s, khai, lyDo) => khongMang.push({ key: s.key, cmd: s.cmd, khai, lyDo });
  for (const s of suites) {
    const globs = Array.isArray(suitePaths[s.key]) ? suitePaths[s.key] : [];
    if (!globs.length) { bo(s, false, 'khoá không khai feature_loop.suite_paths'); continue; }
    if (!coAnchor) { bo(s, true, noCarry ? 'lượt chạy --no-carry' : 'lượt không có --carry-anchor'); continue; }
    if (!shaThuanNhat) { bo(s, true, `dòng lượt ${prevRound} thiếu sha hoặc sha không thuần nhất`); continue; }
    const prev = cuaLuotTruoc.filter(l => laSuite(l) && l.cmd === s.cmd).pop();
    if (!prev) { bo(s, true, `lượt ${prevRound} không có dòng SUITE- của lệnh «${s.cmd}»`); continue; }
    if (prev.cannot_run) { bo(s, true, `lượt ${prevRound} không chạy được lệnh (cannot_run)`); continue; }
    if (prev.exit_code !== 0) { bo(s, true, `lượt ${prevRound} lệnh đỏ (mã ${prev.exit_code})`); continue; }
    if (!hinhRunId().test(typeof prev.run_id === 'string' ? prev.run_id : '')) { bo(s, true, `run_id lượt ${prevRound} sai hình dạng (${JSON.stringify(prev.run_id ?? null)})`); continue; }
    const res = globs.map(globToRe);
    const cham = lanSua.find(f => res.some(r => r.test(f)));
    if (cham) { bo(s, true, `lần sửa chạm ${cham}`); continue; }
    if (lanSua.includes(CAU_HINH)) { bo(s, true, `lần sửa đổi ${CAU_HINH}`); continue; }
    if (tepBan.length) { bo(s, true, `cây có thay đổi chưa commit: ${tepBan.join(', ')}`); continue; }
    const fromRound = typeof prev.carried_from_round === 'number' ? prev.carried_from_round : prev.round;
    let verifiedAt = prev.ts;
    let shaGoc = prev.sha;
    if (typeof prev.carried_from_round === 'number') {
      const goc = dong.find(l => laSuite(l) && !l.kind && l.round === prev.carried_from_round && l.run_id === prev.run_id && l.cmd === s.cmd);
      if (goc && goc.ts) verifiedAt = goc.ts;
      if (goc && goc.sha) shaGoc = goc.sha;
    }
    if (typeof tepDoiTu === 'function') {
      const doi = tepDoiTu(shaGoc);
      if (!Array.isArray(doi)) { bo(s, true, LY_DO_KHONG_DOC_GOC(fromRound)); continue; }
      // Tệp của lần sửa đã xét ở trên giữ lý do «lần sửa chạm»; phép này chỉ bắt phần mốc bị dời bỏ sót.
      const hitGoc = doi.find(f => !lanSua.includes(f) && res.some(r => r.test(f)));
      if (hitGoc) { bo(s, true, LY_DO_TEP_DOI(hitGoc, fromRound)); continue; }
      if (doi.includes(CAU_HINH)) { bo(s, true, `${CAU_HINH} đổi kể từ lượt gốc r${fromRound}`); continue; }
    }
    carriedSuites.push({ key: s.key, cmd: s.cmd, runId: prev.run_id, fromRound, verifiedAt });
  }
  const conChay = new Set(khongMang.map(k => k.cmd));
  const giu = carriedSuites.filter(c => !conChay.has(c.cmd));
  for (const c of carriedSuites) if (conChay.has(c.cmd)) {
    const khac = khongMang.find(k => k.cmd === c.cmd);
    bo(c, true, `lệnh chung với khoá ${khac.key} — khoá ấy chạy lại`);
  }
  return { carriedSuites: giu, khongMang };
}

// ── H2c (luot-cham-khong-chay-lai-dieu-da-biet): eval khai `carry_inputs` mang sang theo băm đầu vào ─────────────
// Băm = sha256 của: phiên bản Node · chuỗi lệnh đã giải · khối định nghĩa eval (khoiEval) · chữ tiêu chí (chuTieuChi) ·
// danh sách `<tệp>\t<blob>` đã sắp · danh sách `git:<ref>\t<sha>` đã sắp. Một mảng JSON, không nối chuỗi: ranh giới
// giữa hai phần không thể trượt. Hàm thuần — s4-args giải tệp/ref bằng git rồi đưa vào.
export function bamDauVao({ nodeVersion, cmd, khoi, chuTC, tep = [], refs = [] }) {
  const ds = [String(nodeVersion), String(cmd), String(khoi == null ? '' : khoi), String(chuTC == null ? '' : chuTC), [...tep].sort(), [...refs].sort()];
  return createHash('sha256').update(JSON.stringify(ds)).digest('hex');
}
// Hạn của nguồn mang sang (chủ kho nhận ở Cổng Phạm vi, khuyến nghị Hỏi-2): phép đo dài chạy lại tối đa một lần mỗi tuần.
const HAN_DAU_VAO_MS = 7 * 86400000;
// Nguồn mang sang = dòng MỚI NHẤT của chính hồ sơ nơi eval THẬT SỰ chạy (không `carried_from_round`) với cùng băm, ở lượt
// nhỏ hơn lượt này; dòng ấy phải: mã đúng mong đợi, không `cannot_run`, `run_id` đúng hình dạng, `ts` không quá 7 ngày
// trước `invokedAt`. Lấy dòng mới nhất CÙNG BĂM rồi mới xét — một lần chạy đỏ gần hơn không bị một lần xanh cũ hơn che.
// Không cần anchor, không cần lượt liền trước xanh; `noCarry` tắt cả nhánh. Eval có `refLoi` (ref không giải được)
// không bao giờ mang sang.
// evals: [{ id, cmd, expectedExit, hash, refLoi }] → { carried: [{ id, runId, fromRound, verifiedAt, cmd }], khongMang: [{ id, lyDo }] }
// `nguonTs` (thử lại cùng lượt sau lần bị chặn): dòng của CHÍNH lần bị chặn cũng là nguồn, dù cùng số lượt.
export function planInputs({ runLogText = '', evals = [], round, invokedAt, noCarry = false, nguonTs = null }) {
  const dong = String(runLogText).split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch (_) { return null; } }).filter(Boolean);
  const cuaLanChan = new Set(nguonTs ? dongCuaLan(dong, nguonTs, round - 1) : []);
  const bayGio = Date.parse(invokedAt);
  const carried = []; const khongMang = [];
  for (const e of evals) {
    const bo = lyDo => khongMang.push({ id: e.id, lyDo });
    if (noCarry) { bo('lượt chạy --no-carry'); continue; }
    if (e.refLoi) { bo(e.refLoi); continue; }
    const src = dong.filter(l => l.evalId === e.id && !l.kind && typeof l.carried_from_round !== 'number'
      && l.carry_inputs_hash === e.hash && typeof l.round === 'number' && (l.round < round || cuaLanChan.has(l))).pop();
    if (!src) { bo('không lượt nào trước đã chạy thật với cùng băm đầu vào'); continue; }
    const exp = Number.isInteger(e.expectedExit) ? e.expectedExit : 0;
    if (src.cannot_run) { bo(`lượt ${src.round} không chạy được lệnh (cannot_run)`); continue; }
    if (src.exit_code !== exp) { bo(`lượt ${src.round} mã ${src.exit_code}, mong ${exp}`); continue; }
    if (nguonTs && khongOnDinh(src)) { bo(LY_DO_KHONG_ON_DINH(src)); continue; }
    if (!hinhRunId().test(typeof src.run_id === 'string' ? src.run_id : '')) { bo(`run_id lượt ${src.round} sai hình dạng (${JSON.stringify(src.run_id ?? null)})`); continue; }
    const tsNguon = Date.parse(src.ts);
    if (!Number.isFinite(tsNguon) || !Number.isFinite(bayGio) || bayGio - tsNguon > HAN_DAU_VAO_MS) { bo(`dòng lượt ${src.round} quá hạn 7 ngày (ts ${src.ts ?? 'vắng'})`); continue; }
    carried.push({ id: e.id, runId: src.run_id, fromRound: src.round, verifiedAt: src.ts, cmd: src.cmd || e.cmd || '' });
  }
  return { carried, khongMang };
}

const isMain = (() => {
  try { return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1] || ''); }
  catch (_) { return false; }
})();

if (isMain) {
  const a = parseArgs(process.argv.slice(2));
  const USAGE = 'carry-plan: usage: carry-plan.mjs --run-log <p> --evals <p> --contract <p> --round <N> [--ag-root <p>] (--delta-files <f1,f2,...> | --no-delta)\n';
  if (!a || a.__error) {
    process.stderr.write(`carry-plan: ${a && a.__error ? a.__error : 'không đọc được tham số'}\n` + USAGE);
    process.exit(2);
  }
  if (!a['run-log'] || !a.evals || !a.contract || !a.round) {
    process.stderr.write(USAGE); process.exit(2);
  }
  // --delta-files BẮT BUỘC. "Bản sửa không chạm file nào" là một khẳng định
  // mạnh (nó cho phép mang sang TẤT CẢ), nên phải nói ra bằng --no-delta chứ
  // không được suy từ việc THIẾU tham số hay từ một chuỗi rỗng (S4-r3: bỏ cờ
  // hay gõ lệch tên đều cho 12/12 mang sang, chạy lại 0, mã thoát 0).
  const hasDelta = a['delta-files'] !== undefined;
  if (hasDelta === Boolean(a['no-delta'])) {
    process.stderr.write('carry-plan: phải nêu ĐÚNG MỘT trong --delta-files <danh sách> hoặc --no-delta (khai rõ bản sửa không chạm file nào)\n' + USAGE);
    process.exit(2);
  }
  if (hasDelta && !String(a['delta-files']).split(',').map(s => s.trim()).filter(Boolean).length) {
    process.stderr.write('carry-plan: --delta-files rỗng — nếu bản sửa thật sự không chạm file nào thì dùng --no-delta\n' + USAGE);
    process.exit(2);
  }
  let runLogText, evalsText, contractText;
  try {
    runLogText = fs.readFileSync(a['run-log'], 'utf8');
    evalsText = fs.readFileSync(a.evals, 'utf8');
    contractText = fs.readFileSync(a.contract, 'utf8');
  } catch (e) { process.stderr.write(`carry-plan: cannot read input: ${e.message}\n`); process.exit(2); }
  const round = parseInt(a.round, 10);
  if (!Number.isInteger(round) || round < 2) { process.stderr.write('carry-plan: --round phải là số nguyên ≥ 2 (round fix)\n'); process.exit(2); }
  const deltaFiles = (a['delta-files'] || '').split(',').map(s => s.trim()).filter(Boolean);
  const dinhNghiaTai = boDocDinhNghiaGit(a.evals, a.contract);
  if (!dinhNghiaTai) process.stderr.write('carry-plan: evals.yaml không nằm trong kho git — không so được định nghĩa eval với lượt gốc (chỉ paths quyết mang sang)\n');
  const r = plan({ runLogText, evalsText, contractText, deltaFiles, round, agRoot: a['ag-root'], dinhNghiaTai, theoBam: String(a['theo-bam'] || '').split(',').map(s => s.trim()).filter(Boolean),
    nguonTs: typeof a['nguon-ts'] === 'string' && a['nguon-ts'] ? a['nguon-ts'] : null, tepDoiTu: tepDoiTuGit(a.evals, { caCay: typeof a['nguon-ts'] === 'string' && Boolean(a['nguon-ts']) }),
    giaiLenh: boGiaiLenh(a.evals, a['ag-root']) });
  if (r.noCarry) {
    // Thông điệp phải nói ĐÚNG phạm vi: chỉ EVAL mất carry. Bản trước nói trống
    // «full re-run», đọc như thể mọi đường carry đều tắt.
    process.stderr.write(`carry-plan: dòng run-log round trước thiếu field sha (hoặc sha không thuần nhất) — EVAL chạy lại toàn bộ (mặc định an toàn); carry finding KHÔNG dùng sha nên vẫn giữ: ${r.carriedFindings.length} finding ngoài hợp đồng mang sang\n`);
    // Vẫn in JSON: mã thoát 3 là tín hiệu «eval không carry», không phải «không có gì để đọc».
    process.stdout.write(JSON.stringify(r, null, 2) + '\n');
    process.exit(3);
  }
  process.stdout.write(JSON.stringify(r, null, 2) + '\n');
}
