// lan-khoa.mjs — MỘT nguồn danh sách khoá config của làn ghim lại thêm ở hồ sơ gia-lan-ghim-lai
// (Vòng A), bộ đọc kiểm giá trị, và dòng tổng kết cuối lượt. Khối LAN-KHOA là thứ GUIDE §7.1 và ca
// AC-6 rút ra — thêm một khoá ở đây mà không khai ở GUIDE là ca đó đỏ.
// Mọi khoá VẮNG = hành vi trước vòng (luật «cân trên mọi kho», CLAUDE.md 26/09) — TRỪ năm khoá làn may-bat của sổ khoá
// (hồ sơ luot-cham-chi-sinh-khi-vat-doi): vắng = giá trị bật ở acceptance-gate/lib/khoa-mac-dinh.cjs, đọc qua napKhoaMacDinh.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

// <<<LAN-KHOA
export const LAN_KHOA = [
  { khoa: 'feature_loop.repin_retry', kieu: '0 | 1', mo_ta: 'chạy lại một lệnh đỏ đúng một lần, một mình, gọi tên ca chập chờn' },
  { khoa: 'feature_loop.model_evals', kieu: 'danh sách <slug>/<Eid>', mo_ta: 'eval gọi model thật — không bao giờ chạy lại, đếm ở tổng kết' },
  { khoa: 'feature_loop.repin_budget_min', kieu: 'số phút > 0', mo_ta: 'trần mỗi lượt; cờ --tran-phut thắng khoá; vượt trần thoát 4' },
  { khoa: 'feature_loop.repin_cost_cmd', kieu: 'lệnh in một số tăng theo chi tiêu', mo_ta: 'chạy trước lệnh đầu và sau lệnh cuối, tổng kết ghi chênh' },
  { khoa: 'feature_loop.repin_ci_blank_env', kieu: 'danh sách tên biến', mo_ta: 'suite chạy với các biến này đặt rỗng (giống CI); eval theo feature_loop.eval_blank_env' },
  { khoa: 'feature_loop.model_carry_cmd', kieu: 'lệnh in dấu vân tay môi trường model', mo_ta: 'bật dùng lại kết quả eval model khi băm đầu vào không đổi (hạn 7 ngày); đầu ra chỉ vào băm' },
  { khoa: 'feature_loop.eval_blank_env', kieu: 'danh sách tên biến', mo_ta: 'eval máy (lượt chấm S4 và làn ghim lại) chạy với các biến này gán rỗng, không xoá; dòng repin mang evals_env_trong' },
  { khoa: 'feature_loop.repin_scope', kieu: 'diff | full', mo_ta: 'diff: suite chung luôn chạy, eval máy chỉ chạy lại khi paths giao phần đổi từ pin cũ; eval khác giữ kết quả đạt kèm vết evals_giu; cờ --tron-bo chạy trọn' },
];
// LAN-KHOA>>>

const loi = (khoa, kieu, gia) => { const e = new Error(`config.yaml ${khoa}: "${gia}" không hợp lệ — ${kieu}`); e.khoa = khoa; return e; };
const BIEN_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;
const rong = (v) => v == null || String(v).trim() === '';

// Bộ đọc HẸP của `feature_loop.model_evals` — lượt chấm S4 (s4-args) chỉ cần khoá này, không được dừng
// vì một khoá CHỈ của làn ghim lại sai giá trị (hồ sơ lenh-dai-chay-rieng, S4-r1 finding t2/t4). docKhoa
// gọi lại đúng hàm này: một luật kiểm, hai bên gọi. Trả mảng theo thứ tự khai.
export function docModelEvals(configText, core) {
  const v = core.resolveConfigList(configText, 'feature_loop.model_evals');
  const model = Array.isArray(v) ? v.map(x => String(x).trim()).filter(Boolean) : [];
  for (const m of model) if (!/^[\w.-]+\/[\w.-]+$/.test(m)) throw loi('feature_loop.model_evals', 'mỗi mục dạng <slug>/<Eid>', m);
  return model;
}

// Bộ đọc HẸP của `feature_loop.eval_blank_env` (hồ sơ eval-chay-dung-moi-truong) — s4-args và làn ghim lại gọi cùng hàm
// này: một luật kiểm, hai bên gọi. Nghĩa «gán rỗng, không xoá» như repin_ci_blank_env (xoá thì bộ nạp .env điền lại).
// Vắng hay `[]` → mảng rỗng (hành vi trước vòng). Khai một chuỗi không phải danh sách, hay tên sai khuôn → ném lỗi gọi
// tên khoá + giá trị. Trả mảng theo thứ tự khai.
export function docEvalBlankEnv(configText, core) {
  // Tên khoá viết thẳng trong lời gọi: ca SK-01 (sổ khoá một nguồn) quét đúng hình dạng này để biết kit đọc khoá nào.
  const K = 'feature_loop.eval_blank_env';
  const v = core.resolveConfigList(configText, 'feature_loop.eval_blank_env');
  const ds = Array.isArray(v) ? v.map(x => String(x).trim()).filter(Boolean) : [];
  if (!ds.length) {
    const tho = core.resolveConfigKey(configText, 'feature_loop.eval_blank_env');
    if (!rong(tho) && !/^\[\s*\]$/.test(String(tho).trim())) throw loi(K, 'danh sách tên biến, vd [DATABASE_URL]', tho);
  }
  for (const x of ds) if (!BIEN_RE.test(x)) throw loi(K, 'tên biến môi trường (chữ, số, gạch dưới; không bắt đầu bằng số)', x);
  return ds;
}

// Nguồn giá trị mặc định của năm khoá làn may-bat: acceptance-gate/lib/khoa-mac-dinh.cjs của CHÍNH bộ máy đang chạy
// (agRoot). Bộ máy đời cũ không có tệp → lớp đệm đọc thẳng khoá, vắng = null — đúng hành vi trước vòng (đường đọc cũ),
// kèm `cu: true` để bên gọi in một dòng cờ vàng. Mọi bộ đọc của năm khoá phía feature-loop đi qua đối tượng này.
export function napKhoaMacDinh(agRoot, core) {
  const p = agRoot ? path.join(agRoot, 'lib', 'khoa-mac-dinh.cjs') : null;
  if (p && fs.existsSync(p)) return { ...createRequire(import.meta.url)(p), cu: false };
  return {
    MAC_DINH: Object.freeze({}), cu: true,
    docKhoa: (configText, khoa) => {
      const v = configText == null ? null : core.resolveConfigKey(String(configText), khoa);
      return v != null && String(v).trim() !== '' ? { giaTri: String(v).trim(), nguon: 'kho' } : { giaTri: null, nguon: 'vang' };
    },
  };
}
export const CAU_KMD_CU = 'bộ máy acceptance-gate thiếu lib/khoa-mac-dinh.cjs — năm khoá của lớp lượt chấm vắng thì đọc như trước vòng (tắt)';

// Bộ đọc `feature_loop.suites_after_evals` (s4-args): true | false; vắng = giá trị bật của kmd.
const K_SUITES = 'feature_loop.suites_after_evals';
export function docSuitesAfterEvals(configText, kmd) {
  const { giaTri: v } = kmd.docKhoa(configText, K_SUITES);
  if (v == null) return false;
  const t = String(v).trim().replace(/^['"]|['"]$/g, '');
  if (t !== 'true' && t !== 'false') throw loi(K_SUITES, 'dùng true | false', v);
  return t === 'true';
}

// core = lib/evidence-core.cjs của bộ máy (resolveConfigKey, resolveConfigList). Giá trị sai → ném
// Error gọi tên khoá + giá trị hợp lệ; làn bắt và thoát 2 (nguồn hỏng). kmd = napKhoaMacDinh(agRoot, core); bên gọi
// không truyền → lớp đệm đường đọc cũ.
const K_RETRY = 'feature_loop.repin_retry';
export function docKhoa(configText, core, kmd = napKhoaMacDinh(null, core)) {
  const k = (n) => core.resolveConfigKey(configText, n);
  const ds = (n) => { const v = core.resolveConfigList(configText, n); return Array.isArray(v) ? v.map(x => String(x).trim()).filter(Boolean) : []; };
  const { giaTri: r } = kmd.docKhoa(configText, K_RETRY);
  let retry = 0;
  if (!rong(r)) { if (!/^[01]$/.test(String(r).trim())) throw loi(K_RETRY, 'dùng 0 | 1', r); retry = Number(String(r).trim()); }
  const model = docModelEvals(configText, core);
  const b = k('feature_loop.repin_budget_min');
  let budget = null;
  if (!rong(b)) { const n = Number(String(b).trim()); if (!(Number.isFinite(n) && n > 0)) throw loi('feature_loop.repin_budget_min', 'số phút > 0', b); budget = n; }
  const cost = k('feature_loop.repin_cost_cmd');
  const blank = ds('feature_loop.repin_ci_blank_env');
  for (const x of blank) if (!BIEN_RE.test(x)) throw loi('feature_loop.repin_ci_blank_env', 'tên biến môi trường (chữ, số, gạch dưới; không bắt đầu bằng số)', x);
  // Hồ sơ eval-goi-model-that-khong-chay: rỗng = vắng (hành vi trước vòng); giá trị giữ nguyên văn.
  const carry = k('feature_loop.model_carry_cmd');
  // Hạt giống ghim-lai-theo-phan-doi: vắng = full (hành vi trước khoá).
  const sc = k('feature_loop.repin_scope');
  let scope = 'full';
  if (!rong(sc)) { scope = String(sc).trim().replace(/^['"]|['"]$/g, ''); if (scope !== 'diff' && scope !== 'full') throw loi('feature_loop.repin_scope', 'dùng diff | full', sc); }
  const evalBlank = docEvalBlankEnv(configText, core);
  return { repin_retry: retry, model_evals: new Set(model), repin_budget_min: budget, repin_cost_cmd: rong(cost) ? null : String(cost), repin_ci_blank_env: blank, model_carry_cmd: rong(carry) ? null : String(carry), repin_scope: scope, eval_blank_env: evalBlank };
}

// Chạy lệnh đo chi phí — không bao giờ ném: lỗi trả { loi } để tổng kết in «lỗi (…)».
export function doChiPhi(cmd, cwd, env) {
  try {
    const r = spawnSync('bash', ['-c', cmd], { cwd, env, encoding: 'utf8', timeout: 30000 });
    if (r.status !== 0) return { loi: `lệnh thoát ${r.status === null ? 'do hết giờ' : r.status}` };
    const m = String(r.stdout || '').match(/-?\d+(?:[.,]\d+)?/);
    if (!m) return { loi: 'lệnh không in số' };
    return Number(m[0].replace(',', '.'));
  } catch (e) { return { loi: String((e && e.message) || e).split('\n')[0] }; }
}

// → { obj (khoá tong_ket), dong (dòng stderr cuối, bắt đầu «[lane] TỔNG KẾT») }
// model_carry = số eval model dùng lại theo băm đầu vào ở lượt này (hồ sơ eval-goi-model-that-khong-chay);
// khoá model_carry_cmd vắng thì luôn 0 như Vòng A. carryLech chỉ đổi dòng in, không thêm khoá vào obj.
export function dungTongKet({ ketCuc, ms, soLenh, modelGoi, chapChon, chiPhi, modelCarry = 0, carryLech = [] }) {
  const phut = Math.round(ms / 6000) / 10;
  const obj = Object.assign({ ket_cuc: ketCuc, phut, so_lenh: soLenh, model_goi: modelGoi, model_carry: modelCarry, chap_chon: chapChon },
    chiPhi === undefined ? {} : (typeof chiPhi === 'number' ? { chi_phi: Math.round(chiPhi * 10000) / 10000 } : { chi_phi_loi: chiPhi.loi }));
  const veChiPhi = chiPhi === undefined ? ''
    : (typeof chiPhi === 'number' ? ` · chi phí đo: ${obj.chi_phi} (chênh trong khoảng làn chạy, gồm mọi phiên chạy cùng lúc)` : ` · chi phí đo: lỗi (${chiPhi.loi})`);
  const veLech = carryLech.length ? ` · carry_lech: ${carryLech.join(', ')} (cùng băm mà kết quả khác)` : '';
  const dong = `[lane] TỔNG KẾT — ${ketCuc} · ${phut} phút · ${soLenh} lệnh · eval model thật: gọi ${modelGoi}, carry ${modelCarry} · chập chờn: ${chapChon}${veChiPhi}${veLech}`;
  return { obj, dong };
}
