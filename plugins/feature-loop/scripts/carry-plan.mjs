#!/usr/bin/env node
// carry-plan.mjs — biến quy tắc carry P1 (Đợt 5 + mở rộng round fix của
// delta-verify-repin) thành phép tính máy-kiểm-được. Main loop gọi ở bước
// chuẩn-bị-args S4 của ROUND FIX sau REJECT, và của lần thử lại CÙNG lượt sau BLOCKED
// vì hạ tầng (kể cả lượt 1 — nguồn là lần chấm gần nhất, xem nguonLanCham):
//
//   node carry-plan.mjs --run-log <p> --evals <p> --contract <p> \
//        --delta-files <f1,f2,...> --round <N>
//
// stdout JSON: { anchorSha, carriedEvals:[{id,runId,fromRound,verifiedAt,cmd}], carriedFindings:[{…,tepDoi}],
//               rerun:[id...], reason:{id:"vì sao"} }
// Mang sang khi ĐỦ: paths không chạm diff-fix LẪN tệp đổi từ sha gốc tới HEAD · lượt trước xanh · định nghĩa (khối eval + chữ
// tiêu chí) ở lượt gốc BẰNG hôm nay — đọc lại bằng `git show <sha lượt gốc>` (cham-lai-khong-tu-doi) · không tệp chưa commit
// nào khớp paths · khi chấm lại cùng lượt, eval nhiều lần chạy phải đạt trọn (luot-cham-khong-xanh-gia).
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
import { TEP_LAN_GHI } from './lib/dung-lai-model.mjs';
import { phanLanCham } from './lib/moc-mang-sang.mjs';
import { phanLoai } from './lib/phan-loai.mjs';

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
  for (const n of ['parseFlowValue', 'machineEvalIdsSkipped', 'evalListsOf', 'resolveConfigKey'])
    if (typeof core[n] !== 'function') die3(`acceptance-gate quá cũ: lib/evidence-core.cjs không có ${n} — truyền --ag-root trỏ bản acceptance-gate có hàm ấy`);
  // Chữ tiêu chí đọc bằng CÙNG bộ bóc của thẻ và lint (lib/ac-line.cjs, cạnh evidence-core) —
  // không tự viết bộ thứ hai cho dấu vân tay định nghĩa.
  const acPath = path.join(path.dirname(corePath), 'ac-line.cjs');
  let ac = null;
  try { ac = req(acPath); } catch (e) { die3(`không nạp được ${acPath}: ${String(e.message).split('\n')[0]}`); }
  if (typeof ac.parseACBlock !== 'function') die3('acceptance-gate quá cũ: lib/ac-line.cjs không có parseACBlock');
  // `cmd` viết dạng khối (`>-`, `|`) đọc bằng CÙNG bộ đọc với s4-args (lib/eval-yaml.cjs) — bộ quét dòng của tệp này không
  // hiểu khối, nên lệnh ấy từng lọt phép so lệnh LENH-DOI (hồ sơ luot-cham-khong-xanh-gia AC-10).
  const eyPath = path.join(path.dirname(corePath), 'eval-yaml.cjs');
  let ey = null;
  try { ey = req(eyPath); } catch (e) { die3(`không nạp được ${eyPath}: ${String(e.message).split('\n')[0]}`); }
  if (typeof ey.parseEvals !== 'function' || !ey.BLOCK_RE) die3('acceptance-gate quá cũ: lib/eval-yaml.cjs không có parseEvals hay BLOCK_RE');
  // Nhãn «cây đổi trong lượt chấm» / «thước lệch» của một lần chấm: CÙNG bộ đọc với thẻ và lưới (lib/nhan-canh-gay.cjs,
  // cạnh evidence-core) — nguồn mang sang bỏ lần chấm mang nhãn ấy (hồ sơ luot-cham-chi-sinh-khi-vat-doi, M1).
  const nhanPath = path.join(path.dirname(corePath), 'nhan-canh-gay.cjs');
  let nhan = null;
  try { nhan = req(nhanPath); } catch (e) { die3(`không nạp được ${nhanPath}: ${String(e.message).split('\n')[0]}`); }
  if (typeof nhan.canhGay !== 'function') die3('acceptance-gate quá cũ: lib/nhan-canh-gay.cjs không có canhGay');
  SHARED = { ...core, parseACBlock: ac.parseACBlock, nhan, docTruongEval: ey.parseEvals, BLOCK_RE: ey.BLOCK_RE };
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
const KNOWN_FLAGS = new Set(['run-log', 'evals', 'contract', 'delta-files', 'round', 'no-delta', 'ag-root', 'theo-bam']);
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
  // Mọi khoá của eval đọc bằng bộ đọc chung (lib/eval-yaml.cjs): nó nuốt thân khối chữ (`expected: >`, `cmd: |`), nên một
  // dòng «cmd:» hay «executor:» nằm trong thân mô tả không thay khoá của eval (hồ sơ luot-cham-khong-xanh-gia AC-10, lỗ
  // lượt chấm 3 tìm ra). Giá trị một dòng giữ cách đọc cũ: token đầu cho id/criterion/executor, giá trị dòng cho cmd;
  // `cmd` dạng khối lấy nguyên chữ thân khối.
  const dau = s => (String(s).trim().match(/^\S+/) || [''])[0];
  const lenh = R.docTruongEval(text, ['cmd'], v => R.parseFlowValue(v).value);
  const khoa = R.docTruongEval(text, ['criterion', 'executor'], dau);
  const evals = khoa.map((k, i) => {
    const cur = { id: R.parseFlowValue(dau(k.id)).value };
    if (k.criterion) cur.criterion = k.criterion;
    if (k.executor) cur.executor = k.executor;
    if (lenh[i] && lenh[i].cmd) cur.cmd = lenh[i].cmd;
    return cur;
  });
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
export function boDocDinhNghiaGit(evalsPath, contractPath) {
  const thuMuc = path.dirname(path.resolve(evalsPath));
  let goc;
  try { goc = fs.realpathSync(execFileSync('git', ['-C', thuMuc, 'rev-parse', '--show-toplevel'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()); }
  // Không phải kho git → không có lịch sử nào để so: trả null, `plan()` bỏ phép so và CLI nói ra
  // một dòng. Ca này không có ngoài đời — s4-args đòi git (invokedSha) — chỉ fixture thuần chạm.
  catch { return null; }
  const rel = p => { try { return path.relative(goc, fs.realpathSync(p)).split(path.sep).join('/'); } catch { return null; } };
  const relEvals = rel(evalsPath); const relContract = rel(contractPath);
  // config.yaml của kho cạnh thư mục hồ sơ: lệnh `config:<khoá>` đã giải ở sha gốc (luot-cham-chi-sinh-khi-vat-doi, M3).
  const relConfig = rel(path.join(thuMuc, '..', 'config.yaml'));
  const cache = new Map();
  const show = (sha, r) => {
    if (!r || !/^[0-9a-f]{7,64}$/i.test(String(sha || ''))) return null;
    try { return execFileSync('git', ['-C', goc, 'show', `${sha}:${r}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 }); }
    catch { return null; }
  };
  return sha => {
    if (!cache.has(sha)) {
      const evalsText = show(sha, relEvals);
      cache.set(sha, evalsText == null ? null : { evalsText, contractText: show(sha, relContract) || '', configText: show(sha, relConfig) });
    }
    return cache.get(sha);
  };
}

// ── Tệp đổi từ SHA GỐC của dòng nguồn tới HEAD (hồ sơ va-loi-luot-cham-issue-156, L3 · AC-5) ─────────────────────────
// Neo (`--carry-anchor`) có thể khác sha nơi eval thật sự chạy — hồ sơ ghim lại rồi mở lượt delta, hay neo gõ tay. Xét
// riêng tệp đổi từ neo thì một eval có tệp trong `paths` đổi giữa sha gốc và neo vẫn được mang: xanh không còn chứng cho
// cây hiện tại. Hàm trả `(sha) => string[] | null` — `git diff --name-only --no-renames <sha> HEAD` (đổi tên tính cả
// đường cũ), cache theo sha, null khi sha không đọc được. Thư mục không nằm trong kho git → trả null (cùng nếp với
// boDocDinhNghiaGit): bên gọi không truyền gì, `plan()`/`planSuites()` chỉ xét tệp đổi từ neo như trước vòng.
// Không lọc vật-ngoài-hồ-sơ: tệp khớp `paths` của eval thì theo định nghĩa không phải ngoài vật (laNgoaiVat của s4-args).
export function boDocTepDoiGit(cwd) {
  let goc;
  try { goc = execFileSync('git', ['-C', cwd, 'rev-parse', '--show-toplevel'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); }
  catch { return null; }
  const cache = new Map();
  return sha => {
    const k = String(sha || '');
    if (!cache.has(k)) {
      let ds = null;
      if (/^[0-9a-f]{7,64}$/i.test(k)) {
        try { ds = execFileSync('git', ['-C', goc, 'diff', '--name-only', '--no-renames', '-z', k, 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 }).split('\0').filter(Boolean); }   // -z: git không bọc nháy tên có dấu
        catch { ds = null; }
      }
      cache.set(k, ds);
    }
    return cache.get(k);
  };
}
// ── Tệp chưa commit của cây (hồ sơ luot-cham-khong-xanh-gia, AC-4) — MỘT bộ đọc cho eval (CLI dưới) và bộ test (s4-args) ──
// Lệnh của lượt chấm chạy trên cây làm việc, nên tệp sửa dở hay chưa theo dõi là vật đã đổi mà `git diff <sha> HEAD` không
// thấy. Đổi tên/chép tính cả đường gốc. `boQua(tệp)` = tệp lượt chấm tự ghi. git hỏng → ném, bên gọi dừng có tên.
export function docTepBanGit(cwd, boQua = () => false) {
  const muc = execFileSync('git', ['-C', cwd, 'status', '--porcelain', '-z', '--untracked-files=all'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).split('\0');
  const ds = [];
  for (let i = 0; i < muc.length; i += 1) {
    if (!muc[i]) continue;
    ds.push(muc[i].slice(3));
    // đổi tên/chép: mục kế là đường gốc. Xét CẢ HAI cột — `mv` rồi `git add -N` cho chữ R ở cột cây làm việc.
    if (/[RC]/.test(muc[i].slice(0, 2))) { i += 1; if (muc[i]) ds.push(muc[i]); }
  }
  return [...new Set(ds)].filter(f => !boQua(f));
}
// Tệp git theo dõi ở HEAD của kho chứa `cwd` — cây để đọc mục `paths` bằng `phanLoaiMucPaths` (thư mục trần → `<dir>/**`).
// Không phải kho git → null: `plan()` dùng mục nguyên văn như trước vòng.
export function cayTepGit(cwd) {
  try {
    const goc = execFileSync('git', ['-C', cwd, 'rev-parse', '--show-toplevel'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return execFileSync('git', ['-C', goc, 'ls-files', '-z'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 30 }).split('\0').filter(Boolean);
  } catch { return null; }
}
// Lý do chạy lại theo tệp đổi từ sha gốc — MỘT chỗ cho eval (plan) và bộ test (planSuites). `doi` = kết quả của
// tepDoiTu (undefined = bên gọi không truyền → không xét; null = sha không đọc được). `daXet` = tệp đổi từ neo mà phép so
// đứng trước đã xét (deltaFiles / lanSua): bỏ khỏi phép này để lý do sẵn có giữ nguyên chữ và phép so ấy vẫn đo được
// riêng (gỡ nó thì eval/khoá mang sang, không bị phép này che).
function lyDoDoiTuGoc(doi, sha, res, daXet = []) {
  if (doi === undefined) return null;
  const sha7 = String(sha || '').slice(0, 7);
  if (doi === null) return `không đọc được sha gốc ${sha7}`;
  const f = doi.find(x => !daXet.includes(x) && res.some(r => r.test(x)));
  return f ? `tệp ${f} đổi sau sha gốc ${sha7}` : null;
}

// ── Nguồn mang sang của EVAL và BỘ TEST = LẦN CHẤM gần nhất DÙNG ĐƯỢC (hồ sơ va-loi-luot-cham-issue-156, L2 · AC-4;
// luot-cham-chi-sinh-khi-vat-doi, M1) ──────────────────────────────────────────────────────────────────────────────────
// Lần chấm = dòng `round-tally` có ≥ 1 dòng eval (evalId, không kind) cùng `ts` và cùng lượt; chọn lần cuối (thứ tự dòng
// trong sổ) có lượt ≤ lượt đang lập kế hoạch. Lần thử lại của chính lượt N sau BLOCKED vì hạ tầng thấy eval đã xanh của lần
// bị chặn — kể cả N = 1; lần chết trước khi ghi dòng eval nào bị bỏ qua. Bộ chọn là `phanLanCham` của lib/moc-mang-sang.mjs
// — CÙNG bộ chọn với mốc mang sang của s4-args: lần chấm mang nhãn «cây đổi trong lượt chấm» (dòng `cay-doi` cùng `luot_ts`)
// hay «thước lệch» (dòng `thuoc-lech` ghi sau nó) không làm nguồn; nguồn lùi về lần dùng được trước nó. Mọi lần chấm đều bị
// bỏ → `khong: true` (không dòng nào làm nguồn, mọi eval chạy lại). Sổ đời cũ (không `round-tally`, hay dòng eval không `ts`)
// → `{ ts: null, round: round − 1 }`: đọc theo lượt trước như trước vòng.
// lines: các object đã parse của run-log.jsonl · nhan: lib/nhan-canh-gay.cjs (vắng → nạp cạnh evidence-core qua readers).
export function nguonLanCham(lines, round, nhan = readers().nhan) {
  const { dung, bo } = phanLanCham(lines, nhan);
  const lan = dung.filter(l => typeof l.round === 'number' && l.round <= round);
  const cuoi = lan[lan.length - 1];
  if (cuoi) return { ts: cuoi.ts, round: cuoi.round };
  if (bo.some(b => typeof b.dong.round === 'number' && b.dong.round <= round)) return { ts: null, round: round - 1, khong: true };
  return { ts: null, round: round - 1 };
}
// Eval `runs: N` đạt hỗn hợp ghi mã đạt kèm `passes < runs` — người quyết ngưỡng, không phải eval xanh. Chỉ xét khi chấm lại
// CÙNG lượt (nguồn cùng lượt với lần đang lập kế hoạch); lượt sau giữ luật cũ (hồ sơ luot-cham-khong-xanh-gia, AC-3).
const khongTron = l => typeof l.runs === 'number' && typeof l.passes === 'number' && l.passes < l.runs;
const lyDoKhongTron = (l, luotNay) => `${l.round === luotNay ? 'lần chấm trước' : `lượt gốc r${l.round}`} đạt ${l.passes}/${l.runs} lần, không phải xanh`;
// Lần chấm mang nhãn «cây đổi trong lượt chấm»: chỉ để biết lần này có phải chấm lại cùng lượt của nó không (mục trong hợp
// đồng, dưới). Nguồn của EVAL và BỘ TEST bỏ lần ấy bằng nguonLanCham ở trên.
const coCayDoi = (lines, lan) => Boolean(lan.ts) && lines.some(l => l && l.kind === 'cay-doi' && l.round === lan.round && l.luot_ts === lan.ts);
const thuocLanCham = nguon => l => (nguon.khong ? false : nguon.ts ? l.ts === nguon.ts && l.round === nguon.round : l.round === nguon.round);

// Hồ sơ luot-cham-chi-sinh-khi-vat-doi (M3 · AC-4, AC-5) thêm ba đầu vào, mỗi cái vắng thì luật như trước vòng:
//   cayTep     — tệp git theo dõi ở HEAD: mục `paths` là thư mục trần đọc như `<dir>/**` (phanLoaiMucPaths của lib, cùng
//                bộ đọc với lưới ghim lại) kèm một dòng vàng trong `vang`;
//   slug       — hồ sơ đang chấm: eval có lệnh trỏ vào `_acceptance/<slug>/` không mang sang khi một tệp lớp `thuoc`
//                (phan-loai.mjs) dưới thư mục ấy đổi — tệp lớp `ho-so` (báo cáo, luat-cham.json, sổ) không chặn;
//   configText — config.yaml hôm nay: eval `cmd: config:<khoá>` không mang sang khi lệnh đã giải khác lệnh ở sha gốc
//                (đọc qua dinhNghiaTai(sha).configText).
// tepBan — tệp chưa commit của cây (docTepBanGit, hồ sơ luot-cham-khong-xanh-gia AC-4): khớp `paths` thì eval chạy lại.
export function plan({ runLogText, evalsText, contractText, deltaFiles, round, agRoot, dinhNghiaTai, tepDoiTu, theoBam = [], cayTep, slug, configText, tepBan = [] }) {
  const R = readers(agRoot);
  const vang = [];
  const cay = Array.isArray(cayTep) && typeof R.dungCayPaths === 'function' && typeof R.phanLoaiMucPaths === 'function' ? R.dungCayPaths(cayTep) : null;
  const hoSo = slug ? `_acceptance/${slug}/` : null;
  const lenhCua = e => (e.cmd && e.cmd.startsWith('config:') && configText != null ? R.resolveConfigKey(configText, e.cmd.slice('config:'.length)) : null);
  const troVaoHoSo = e => [e.cmd, lenhCua(e)].some(c => typeof c === 'string' && c.includes(hoSo));
  // Ô tự khai `status: not-run` không vào kế hoạch carry: CÙNG hàm với s4-args và làn
  // ghim lại (lib/evidence-core.cjs), không chép luật. null = eval-yaml.cjs vắng → dừng có tên.
  const khongChay = R.machineEvalIdsSkipped(evalsText);
  if (khongChay === null) die3('không đọc được lời khai not-run: lib/eval-yaml.cjs vắng cạnh evidence-core.cjs — KHÔNG đoán');
  const evals = parseEvals(evalsText, R).filter(e => e.executor !== 'judgment' && !khongChay.includes(e.id) && !theoBam.includes(e.id));
  const xACs = crossLayerACs(contractText);
  const prevRound = round - 1;
  const lines = runLogText.split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch (_) { return null; } }).filter(Boolean);
  const evalLines = lines.filter(l => l.evalId && !l.kind);
  // Dòng nguồn của eval: lần chấm gần nhất (nguonLanCham); luật sha thuần nhất bên dưới áp trên đúng các dòng này.
  const lastOfPrev = new Map();
  const nguon = nguonLanCham(lines, round, R.nhan);
  const laNguon = thuocLanCham(nguon);
  for (const l of evalLines) if (laNguon(l)) lastOfPrev.set(l.evalId, l);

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
  const lanMuc = lanCham.length ? lanCham[lanCham.length - 1] : null;
  const nguonTs = lanMuc ? lanMuc.ts : null;
  const thuocNguon = l => (nguonTs ? l.ts === nguonTs : l.round === prevRound);
  // Thử lại CÙNG lượt sau lần bị chặn vì hạ tầng (hồ sơ luot-cham-khong-xanh-gia AC-6, AC-11): mục TRONG hợp đồng đã qua bác
  // bỏ của lần ấy cũng mang sang — không ai sửa nó giữa hai lần, và làn tìm lỗi không tất định nên lần thử lại có thể không
  // thấy lại. Mức nặng cũng mang: lần bị chặn mà bước phân loại trả thiếu thì không ra REJECT, lần thử lại là chỗ nó kéo
  // REJECT. Mục chưa qua bác bỏ không bao giờ kéo cổng. Lượt sửa sau REJECT (nguồn ở lượt trước) giữ luật cũ ở trên.
  // Nhãn cây đổi làm kết quả eval hết tin được, không làm lỗi đã tìm ra biến mất: mục của lần ấy vẫn mang — cả khi lần ấy
  // không bị chặn mà ra REJECT hay PENDING-JUDGMENT: s4-args chấm lại CÙNG lượt (khối THU-LAI-CUNG-ROUND), không ai sửa
  // mục giữa hai lần (AC-13).
  const thuLai = Boolean(lanMuc) && lanMuc.round === round
    && (String(lanMuc.verdict).toUpperCase() === 'BLOCKED' || coCayDoi(lines, lanMuc));
  const trongMang = l => thuLai && l.inContract === true && ['high', 'medium', 'low'].includes(l.severity) && l.unverified !== true;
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
    return { noCarry: true, carriedEvals: [], carriedFindings, ...(vang.length ? { vang } : {}) };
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
    // Lượt GỐC = lượt eval thật sự chạy; dòng mang sang không chở runs/passes nên phải xét dòng gốc.
    const dongGoc = typeof prev.carried_from_round === 'number'
      ? evalLines.find(l => l.evalId === e.id && l.round === prev.carried_from_round && l.run_id === prev.run_id) : null;
    const lung = nguon.round === round ? [prev, dongGoc].find(l => l && khongTron(l)) : null;
    if (lung) { rerun.push(e.id); reason[e.id] = lyDoKhongTron(lung, round); continue; }
    // <<<THU-MUC-TRAN — mục không glob mà là thư mục có thật đọc như `<dir>/**` (globToRe khớp nguyên văn thì không tệp nào
    // khớp, eval mang màu xanh cũ dù tệp trong thư mục đổi). Bộ đọc khoan dung + cờ vàng (luật 26/09).
    const globs = e.paths.map(muc => {
      const pl = cay ? R.phanLoaiMucPaths(muc, cay) : null;
      if (pl && pl.nhan && pl.glob !== muc) { vang.push(`${e.id}: mục paths «${muc}» là thư mục — đọc như ${pl.glob}`); return pl.glob; }
      return muc;
    });
    // THU-MUC-TRAN>>>
    const res = globs.map(globToRe);
    const hit = deltaFiles.find(f => res.some(r => r.test(f)));
    if (hit) { rerun.push(e.id); reason[e.id] = `diff-fix chạm ${hit}`; continue; }
    const ban = tepBan.find(f => res.some(r => r.test(f)));
    if (ban) { rerun.push(e.id); reason[e.id] = `tệp ${ban} có thay đổi chưa commit`; continue; }
    const fromRound = typeof prev.carried_from_round === 'number' ? prev.carried_from_round : prev.round;
    let verifiedAt = prev.ts;
    // Lượt GỐC = lượt eval thật sự chạy. Dòng mang sang trỏ về nó bằng carried_from_round + run_id;
    // so định nghĩa với lượt gốc, không với lượt mang — sổ đời cũ có thể đã mang nhầm một lần
    // (DA3b: E10 mang ở lượt 3 từ lượt 2), so với lượt mang thì nhầm ấy được hợp thức hoá mãi.
    // Sổ thiếu dòng lượt gốc (cắt cụt) → so với sha của dòng mang: yếu hơn nhưng không mù.
    let shaGoc = prev.sha;
    if (dongGoc) { verifiedAt = dongGoc.ts; if (dongGoc.sha) shaGoc = dongGoc.sha; }
    // <<<DINH-NGHIA-DOI
    if (typeof dinhNghiaTai === 'function') {
      const goc = dinhNghiaTai(shaGoc);
      const khoiGoc = goc ? khoiEval(goc.evalsText, e.id, R) : null;
      if (khoiGoc == null) { rerun.push(e.id); reason[e.id] = `không đọc được định nghĩa ở lượt gốc r${fromRound}`; continue; }
      if (khoiGoc !== khoiEval(evalsText, e.id, R)) { rerun.push(e.id); reason[e.id] = `định nghĩa eval đổi so với lượt gốc r${fromRound}`; continue; }
      if (chuTieuChi(goc.contractText, e.criterion, R) !== chuTieuChi(contractText, e.criterion, R)) { rerun.push(e.id); reason[e.id] = `tiêu chí ${e.criterion} đổi chữ so với lượt gốc r${fromRound}`; continue; }
    }
    // DINH-NGHIA-DOI>>>
    // <<<TEP-DOI-TU-GOC — paths không chạm CẢ tệp đổi từ neo (deltaFiles, trên) LẪN tệp đổi từ sha gốc (L3 · AC-5).
    // Đứng SAU khối DINH-NGHIA-DOI: sha gốc không còn thì lý do sẵn có («không đọc được định nghĩa…») vẫn thắng.
    const doiTuGoc = typeof tepDoiTu === 'function' ? tepDoiTu(shaGoc) : undefined;
    const lyDoGoc = lyDoDoiTuGoc(doiTuGoc, shaGoc, res, deltaFiles);
    if (lyDoGoc) { rerun.push(e.id); reason[e.id] = lyDoGoc; continue; }
    // TEP-DOI-TU-GOC>>>
    // <<<THUOC-HO-SO — vân tay định nghĩa chỉ gồm khối eval và chữ tiêu chí; mã đo của hồ sơ (script, rang/**, evals.yaml)
    // nằm ngoài `paths` thì đổi mà eval vẫn mang màu xanh cũ. Xét tệp đổi từ neo LẪN từ sha gốc.
    const tepThuoc = hoSo && troVaoHoSo(e)
      ? [...deltaFiles, ...(Array.isArray(doiTuGoc) ? doiTuGoc : [])].find(f => f.startsWith(hoSo) && phanLoai(f) === 'thuoc') : null;
    if (tepThuoc) { rerun.push(e.id); reason[e.id] = `tệp thước ${tepThuoc} của hồ sơ đổi`; continue; }
    // THUOC-HO-SO>>>
    // <<<LENH-DOI — lệnh `config:<khoá>` đã giải hôm nay khác lệnh ở sha gốc (không đọc được config ở sha gốc → bỏ phép so).
    if (e.cmd && e.cmd.startsWith('config:') && configText != null && typeof dinhNghiaTai === 'function') {
      const goc = dinhNghiaTai(shaGoc);
      if (goc && goc.configText != null) {
        const khoa = e.cmd.slice('config:'.length);
        const truoc = R.resolveConfigKey(goc.configText, khoa); const nay = R.resolveConfigKey(configText, khoa);
        if (truoc !== nay) { rerun.push(e.id); reason[e.id] = `lệnh đã đổi (${khoa})`; continue; }
      }
    }
    // LENH-DOI>>>
    carried.push({ id: e.id, runId: prev.run_id, fromRound, verifiedAt, cmd: prev.cmd || e.cmd || '' });
    reason[e.id] = 'paths không chạm diff-fix, round trước xanh';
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
  // `vang` chỉ có mặt khi có dòng: đầu ra của sổ/cấu hình đời cũ giữ đúng khuôn trước vòng.
  return { anchorSha, carriedEvals: carried, rerun, reason, carriedFindings, ...(vang.length ? { vang } : {}) };
}

// ── H2a (luot-cham-khong-chay-lai-dieu-da-biet): khoá bộ test mang sang theo `paths` của CHÍNH nó ──────────────
// Hàm thuần — mọi sự thật về cây (lần sửa, tệp chưa commit) do s4-args tính rồi đưa vào; ở đây chỉ áp sáu điều kiện
// của thiết kế, theo thứ tự, và nói lý do cho từng khoá không mang:
//   1. khoá có ít nhất một glob trong `suitePaths`;
//   2. lượt có `--carry-anchor` (`coAnchor`); `noCarry` chỉ đổi chữ của lý do;
//   3. lần chấm nguồn (nguonLanCham — lần chấm gần nhất, kể cả lần bị chặn của chính lượt này; sổ đời cũ: lượt trước)
//      có dòng `SUITE-…` của đúng lệnh ấy (so chuỗi lệnh đã giải), mã 0, không `cannot_run`, `run_id` đúng hình dạng —
//      và mọi dòng eval/SUITE của lần chấm ấy cùng một sha (luật sẵn có của `plan`);
//   4. không tệp nào của lần sửa (`lanSua`, đã trừ hai tệp lượt chấm tự ghi) khớp một glob của khoá — và (khi bên gọi
//      truyền `tepDoiTu`) không tệp nào đổi từ sha của dòng gốc tới HEAD khớp glob ấy (va-loi-luot-cham-issue-156 AC-5);
//   5. `_acceptance/config.yaml` không nằm trong lần sửa;
//   6. cây không có thay đổi chưa commit (`tepBan`, đã trừ hai tệp lượt chấm tự ghi).
// Nguồn chuỗi: dòng `SUITE-…` lượt trước tự là dòng mang sang (`carried_from_round: N`) → chép `run_id` gốc và
// `fromRound` = N, giờ = giờ của dòng lượt gốc — báo cáo luôn trỏ lượt nơi bộ test THẬT SỰ chạy.
// Hai khoá cùng một lệnh: lệnh chỉ được bỏ khi MỌI khoá của nó đủ điều kiện, không thì nó vẫn phải chạy.
// Đầu ra: { carriedSuites: [{ key, cmd, runId, fromRound, verifiedAt }], khongMang: [{ key, cmd, khai, lyDo }] } —
// `khai` = khoá có dòng `suite_paths` (bên gọi chỉ nói ra lý do của khoá có khai).
const CAU_HINH = '_acceptance/config.yaml';
export function planSuites({ runLogText = '', suites = [], suitePaths = {}, round, coAnchor = false, noCarry = false, lanSua = [], tepBan = [], tepDoiTu, agRoot }) {
  const dong = String(runLogText).split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch (_) { return null; } }).filter(Boolean);
  // Nguồn = lần chấm gần nhất (nguonLanCham, cùng luật với plan); `prevRound` giữ tên cũ cho chữ lý do = lượt của nguồn.
  const nguon = nguonLanCham(dong, round, readers(agRoot).nhan);
  const prevRound = nguon.round;
  const cuaLuotTruoc = dong.filter(l => l.evalId && !l.kind).filter(thuocLanCham(nguon));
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
    // Dòng GỐC = lần lệnh thật sự chạy (dòng mang trỏ về nó); sha của nó là mốc cho tệp đổi từ sha gốc (L3 · AC-5).
    const gocSuite = typeof prev.carried_from_round === 'number'
      ? dong.find(l => laSuite(l) && !l.kind && l.round === prev.carried_from_round && l.run_id === prev.run_id && l.cmd === s.cmd) : null;
    const shaGocSuite = (gocSuite && gocSuite.sha) || prev.sha;
    const lyDoGocSuite = lyDoDoiTuGoc(typeof tepDoiTu === 'function' ? tepDoiTu(shaGocSuite) : undefined, shaGocSuite, res, lanSua);
    if (lyDoGocSuite) { bo(s, true, lyDoGocSuite); continue; }
    if (lanSua.includes(CAU_HINH)) { bo(s, true, `lần sửa đổi ${CAU_HINH}`); continue; }
    if (tepBan.length) { bo(s, true, `cây có thay đổi chưa commit: ${tepBan.join(', ')}`); continue; }
    const fromRound = typeof prev.carried_from_round === 'number' ? prev.carried_from_round : prev.round;
    const verifiedAt = gocSuite && gocSuite.ts ? gocSuite.ts : prev.ts;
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
// không lớn hơn lượt này (kể cả lần bị chặn của chính lượt này); dòng ấy phải: mã đúng mong đợi, không `cannot_run`, `run_id` đúng hình dạng, `ts` không quá 7 ngày
// trước `invokedAt`. Lấy dòng mới nhất CÙNG BĂM rồi mới xét — một lần chạy đỏ gần hơn không bị một lần xanh cũ hơn che.
// Không cần anchor, không cần lượt liền trước xanh; `noCarry` tắt cả nhánh. Eval có `refLoi` (ref không giải được)
// không bao giờ mang sang.
// evals: [{ id, cmd, expectedExit, hash, refLoi }] → { carried: [{ id, runId, fromRound, verifiedAt, cmd }], khongMang: [{ id, lyDo }] }
export function planInputs({ runLogText = '', evals = [], round, invokedAt, noCarry = false, agRoot }) {
  const dong = String(runLogText).split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch (_) { return null; } }).filter(Boolean);
  const bayGio = Date.parse(invokedAt);
  const laThuLai = nguonLanCham(dong, round, readers(agRoot).nhan).round === round;
  const carried = []; const khongMang = [];
  for (const e of evals) {
    const bo = lyDo => khongMang.push({ id: e.id, lyDo });
    if (noCarry) { bo('lượt chạy --no-carry'); continue; }
    if (e.refLoi) { bo(e.refLoi); continue; }
    // `<=`: lần thử lại cùng lượt sau BLOCKED thấy eval đã chạy thật ở lần bị chặn (va-loi-luot-cham-issue-156 AC-4).
    const src = dong.filter(l => l.evalId === e.id && !l.kind && typeof l.carried_from_round !== 'number'
      && l.carry_inputs_hash === e.hash && typeof l.round === 'number' && l.round <= round).pop();
    if (!src) { bo('không lượt nào trước đã chạy thật với cùng băm đầu vào'); continue; }
    const exp = Number.isInteger(e.expectedExit) ? e.expectedExit : 0;
    if (src.cannot_run) { bo(`lượt ${src.round} không chạy được lệnh (cannot_run)`); continue; }
    if (src.exit_code !== exp) { bo(`lượt ${src.round} mã ${src.exit_code}, mong ${exp}`); continue; }
    if (laThuLai && khongTron(src)) { bo(lyDoKhongTron(src, round)); continue; }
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
  if (!Number.isInteger(round) || round < 1) { process.stderr.write('carry-plan: --round phải là số nguyên ≥ 1\n'); process.exit(2); }
  const deltaFiles = (a['delta-files'] || '').split(',').map(s => s.trim()).filter(Boolean);
  const dinhNghiaTai = boDocDinhNghiaGit(a.evals, a.contract);
  // L3 (AC-5): tệp đổi từ sha gốc của dòng nguồn — cùng thư mục kho với evals.yaml. Không phải kho git → không truyền.
  const tepDoiTu = boDocTepDoiGit(path.dirname(path.resolve(a.evals)));
  // Tệp chưa commit (luot-cham-khong-xanh-gia AC-4), trừ đúng hai tệp lượt chấm tự ghi của hồ sơ đang chấm.
  let tepBan = [];
  if (tepDoiTu) {
    const slug = path.basename(path.dirname(path.resolve(a.evals)));
    try { tepBan = docTepBanGit(path.dirname(path.resolve(a.evals)), f => TEP_LAN_GHI.some(t => f === `_acceptance/${slug}/${t}`)); }
    catch (e) { process.stderr.write(`carry-plan: không đọc được tệp chưa commit: ${String((e && (e.stderr || e.message)) || e).split('\n')[0]}\n`); process.exit(2); }
  }
  if (!dinhNghiaTai) process.stderr.write('carry-plan: evals.yaml không nằm trong kho git — không so được định nghĩa eval với lượt gốc (chỉ paths quyết mang sang)\n');
  // M3 (luot-cham-chi-sinh-khi-vat-doi): cây HEAD cho thư mục trần · slug cho thước của hồ sơ · config.yaml hôm nay cho lệnh đổi.
  const thuMucHoSo = path.dirname(path.resolve(a.evals));
  let configText = null;
  try { configText = fs.readFileSync(path.join(thuMucHoSo, '..', 'config.yaml'), 'utf8'); } catch { configText = null; }
  const r = plan({ runLogText, evalsText, contractText, deltaFiles, round, agRoot: a['ag-root'], dinhNghiaTai, tepDoiTu, theoBam: String(a['theo-bam'] || '').split(',').map(s => s.trim()).filter(Boolean),
    cayTep: cayTepGit(thuMucHoSo), slug: path.basename(thuMucHoSo), configText, tepBan });
  if (r.noCarry) {
    // Thông điệp phải nói ĐÚNG phạm vi: chỉ EVAL mất carry. Bản trước nói trống
    // «full re-run», đọc như thể mọi đường carry đều tắt.
    process.stderr.write(`carry-plan: dòng run-log round trước thiếu field sha (hoặc sha không thuần nhất) — EVAL chạy lại toàn bộ (mặc định an toàn); carry finding KHÔNG dùng sha nên vẫn giữ: ${r.carriedFindings.length} finding mang sang\n`);
    // Vẫn in JSON: mã thoát 3 là tín hiệu «eval không carry», không phải «không có gì để đọc».
    process.stdout.write(JSON.stringify(r, null, 2) + '\n');
    process.exit(3);
  }
  process.stdout.write(JSON.stringify(r, null, 2) + '\n');
}
