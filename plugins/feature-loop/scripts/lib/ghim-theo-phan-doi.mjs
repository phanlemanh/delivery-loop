// ghim-theo-phan-doi.mjs — MỘT vị từ «eval nào của hồ sơ được GIỮ kết quả ở pin cũ khi ghim lại» (khoá
// feature_loop.repin_scope: diff; hạt giống docs/plans/2026-12-08-hat-giong-ghim-lai-theo-phan-doi.md).
//
// Vì sao: đợt studio của onehub-inventory (06–08/12) tốn khoảng 15 giờ máy ghim lại sau chữ ký — 46 % giờ khoá nặng — vì làn
// chạy MỌI eval máy mỗi lần main dời, kể cả khi phần đổi không chạm `paths` của eval nào.
//
// Đóng mặc định: một eval chỉ được giữ khi chứng được ĐỦ các vế dưới; vế đầu tiên không chứng được là lý do chạy lại
// (khối GHIM-PHAN-DOI-LY-DO, thứ tự = thứ tự xét). Hàm thuần: không đọc đĩa, không gọi git — bên gọi đưa danh sách tệp
// đổi (tương đối --root), cây git (core.dungCayPaths) và kết quả ở pin cũ.

// <<<GHIM-PHAN-DOI-LY-DO
export const LY_DO = Object.freeze({
  pinCu: 'pin cũ không giải được',
  khoaLanDoi: 'khoá làn đổi môi trường chạy eval so pin cũ',
  maHoSoDoi: 'mã trong thư mục hồ sơ đổi so pin cũ',
  laSuite: 'lệnh trùng một suite chung — suite luôn chạy',
  banGhiDoi: 'bản ghi eval đổi so pin cũ',
  khongPaths: 'không khai paths',
  pathsKhongChung: 'mục paths không chứng được',
  bienShell: 'lệnh mang biến shell — không biết lệnh đọc tệp nào',
  vungBiCham: 'vùng bị chạm',
  khongKetQuaCu: 'không có kết quả đạt ở pin cũ',
  boMayThieu: 'bộ máy acceptance-gate thiếu hàm',
});
// GHIM-PHAN-DOI-LY-DO>>>

// So ở mức BẢN GHI ĐÃ GIẢI, không so cả tệp (đo trên 19 lượt ghim thật của đợt studio 05–08/12: so cả tệp thì
// config.yaml — mỗi hồ sơ thêm khoá executors riêng —, evals.yaml — sửa paths, bước ui-check — và các tệp do lượt
// ký ghi vào thư mục hồ sơ làm MỌI lượt «chạy cả», vị từ giữ được 0–3 eval mỗi lượt).
//
// Mã trong thư mục hồ sơ là đầu vào NGẦM của mọi eval của hồ sơ (răng `rang/chay.sh` nạp tệp anh em mà lệnh
// không gọi tên): một tệp ở thư mục con khác `evidence/`, hoặc tệp cấp một mang đuôi mã. Văn bản và dữ liệu cấp
// một (contract.md, card.html, *.json, sổ của làn) và `evidence/**` thì không — chúng chỉ kéo một eval chạy lại
// khi `paths` của eval ấy phủ chúng, như mọi tệp khác.
const DUOI_MA = /\.(sh|bash|zsh|py|mjs|cjs|js|ts|tsx|jsx|rb|go|sql|pl)$/i;
export function laMaHoSo(tuongDoi) {
  const tang = tuongDoi.split('/');
  if (tang.length > 1) return tang[0] !== 'evidence';
  return DUOI_MA.test(tuongDoi);
}
// Phần khoá làn làm đổi MÔI TRƯỜNG chạy một eval (lib/lan-khoa.mjs docKhoa). Ngân sách, thử lại, lệnh đo chi phí
// và chính repin_scope không đổi kết quả của eval nên không tính.
export function vanTayMoiTruong(khoa) {
  if (!khoa) return null;
  return JSON.stringify({
    repin_ci_blank_env: [...(khoa.repin_ci_blank_env || [])].sort(),
    model_evals: [...(khoa.model_evals || [])].sort(),
    model_carry_cmd: khoa.model_carry_cmd || null,
    // eval_blank_env (hồ sơ eval-chay-dung-moi-truong) đổi môi trường chạy eval — chỉ vào vân tay khi khai, nên kho không
    // khai giữ vân tay trước vòng từng byte (không «chạy cả» oan ở lượt ghim lại đầu sau khi nâng kit).
    ...((khoa.eval_blank_env || []).length ? { eval_blank_env: [...khoa.eval_blank_env].sort() } : {}),
  });
}
const HAM_CAN = ['evalPathsOf', 'phanLoaiMucPaths', 'pathGlobToRe'];

// Mã thoát ở pin cũ đạt kỳ vọng — cùng luật «đạt» của làn (đúng mã đã khai, hoặc 0 khi khai mã khác 0).
const dat = (exit, expected) => exit === expected || (expected !== 0 && exit === 0);

/**
 * @param {object} a
 * @param {string} a.slug
 * @param {{id:string, cmd:string, expected:number}[]} a.evals  eval máy của hồ sơ ở HEAD, cmd đã giải
 * @param {string} a.evalsText                                  evals.yaml ở HEAD
 * @param {{evals:{id:string, cmd:string, expected:number}[], evalsText:string, moiTruong:string|null}|null} a.truoc
 *        cùng ba thứ ở pin cũ (cmd giải bằng config.yaml của pin; moiTruong = vanTayMoiTruong(docKhoa(config pin)));
 *        null = không đọc được ở pin
 * @param {string|null} a.moiTruong                             vanTayMoiTruong(khoa ở HEAD)
 * @param {string[]|null} a.doi                                 tệp đổi so pin cũ (tương đối --root); null = pin cũ không giải được
 * @param {{tep:Set<string>}} a.cay                             core.dungCayPaths(git ls-files) ở HEAD
 * @param {object} a.core                                       lib/evidence-core.cjs của bộ máy
 * @param {string[]} a.suiteCmds                                lệnh suite chung đã giải
 * @param {Map<string,{exit:number, tu:string}>} a.ketQuaCu     kết quả ở pin cũ theo id eval
 * @param {(cmd:string, tep:Set<string>)=>string[]} a.tepGoiTen tệp lệnh gọi tên (lib/dung-lai-model.mjs)
 * @param {(cmd:string)=>boolean} a.coBienShell
 * @returns {Map<string, {giu:true, exit:number, tu:string} | {giu:false, lyDo:string}>}
 */
export function keHoachGhim({ slug, evals, evalsText, truoc, moiTruong, doi, cay, core, suiteCmds, ketQuaCu, tepGoiTen, coBienShell }) {
  const ra = new Map();
  const chayHet = (lyDo) => { for (const e of evals) ra.set(e.id, { giu: false, lyDo }); return ra; };
  const thieu = HAM_CAN.find(n => typeof core[n] !== 'function');
  if (thieu) return chayHet(`${LY_DO.boMayThieu} ${thieu}`);
  if (!Array.isArray(doi) || !truoc) return chayHet(LY_DO.pinCu);
  if (!moiTruong || truoc.moiTruong !== moiTruong) return chayHet(LY_DO.khoaLanDoi);
  const goc = `_acceptance/${slug}/`;
  const ma = doi.find(f => f.startsWith(goc) && laMaHoSo(f.slice(goc.length)));
  if (ma) return chayHet(`${LY_DO.maHoSoDoi}: ${ma}`);
  const cuTheoId = new Map(truoc.evals.map(e => [e.id, e]));
  for (const e of evals) ra.set(e.id, xetMot(e));
  return ra;

  function banGhi(e, text) { return JSON.stringify([e.cmd, e.expected, core.evalPathsOf(text, e.id) || null]); }
  function xetMot(e) {
    if (suiteCmds.includes(e.cmd)) return { giu: false, lyDo: LY_DO.laSuite };
    const cu = cuTheoId.get(e.id);
    if (!cu || banGhi(cu, truoc.evalsText) !== banGhi(e, evalsText)) return { giu: false, lyDo: LY_DO.banGhiDoi };
    const gl = core.evalPathsOf(evalsText, e.id);
    if (!gl || !gl.length) return { giu: false, lyDo: LY_DO.khongPaths };
    const pl = gl.map(m => core.phanLoaiMucPaths(m, cay));
    const hong = pl.findIndex(x => !x.nhan);
    if (hong >= 0) return { giu: false, lyDo: `${LY_DO.pathsKhongChung}: ${gl[hong]}` };
    if (coBienShell(e.cmd)) return { giu: false, lyDo: LY_DO.bienShell };
    const res = pl.map(x => core.pathGlobToRe(x.glob));
    const goiTen = new Set(tepGoiTen(e.cmd, cay.tep));
    const cham = doi.find(f => goiTen.has(f) || res.some(r => r.test(f)));
    if (cham) return { giu: false, lyDo: `${LY_DO.vungBiCham}: ${cham}` };
    const kq = ketQuaCu.get(e.id);
    if (!kq || !Number.isInteger(kq.exit) || !dat(kq.exit, e.expected)) return { giu: false, lyDo: LY_DO.khongKetQuaCu };
    return { giu: true, exit: kq.exit, tu: kq.tu };
  }
}

// Mã run_id của khối `- eval: <id>` trong báo cáo đã ký (khuôn Evidence của S4). Vắng → null.
function runIdKhoi(report, id) {
  let trong = false;
  for (const l of String(report).split('\n')) {
    const mo = l.match(/^\s*-\s+eval\s*[:=]\s*(.+?)\s*$/i);
    if (mo) { trong = mo[1].replace(/^['"]|['"]$/g, '') === id; continue; }
    if (trong && !/^\s+\S/.test(l)) trong = false;
    if (!trong) continue;
    const m = l.match(/^\s+run_id\s*[:=]\s*(.+?)\s*$/i);
    if (m) return m[1].replace(/\s+#.*$/, '').replace(/^['"]|['"]$/g, '').trim() || null;
  }
  return null;
}

/**
 * Kết quả ở pin cũ `vc` của một hồ sơ: dòng `kind: repin` MỚI NHẤT có `sha === vc` (mã của nó, nguồn = run_id của nó, hoặc
 * nguồn gốc mà nó đã giữ); không có dòng ấy thì khối eval của báo cáo đã ký (pin do lượt chấm đặt).
 * @returns {Map<string,{exit:number, tu:string}>}
 */
export function ketQuaTaiPin({ runLog, report, vc, core }) {
  const ra = new Map();
  let dong = null;
  for (const l of String(runLog || '').split('\n')) {
    if (!l.trim()) continue;
    let o; try { o = JSON.parse(l); } catch { continue; }
    if (o && o.kind === 'repin' && o.sha === vc && o.evals_exit && typeof o.evals_exit === 'object') dong = o;
  }
  if (dong) {
    for (const [id, exit] of Object.entries(dong.evals_exit)) {
      const g = dong.evals_giu && dong.evals_giu[id];
      ra.set(id, { exit, tu: g && g.tu ? g.tu : dong.run_id });
    }
    return ra;
  }
  if (typeof core.extractEvalBlockExits !== 'function') return ra;
  for (const [id, exit] of core.extractEvalBlockExits(report)) ra.set(id, { exit, tu: runIdKhoi(report, id) || `evidence-report@${String(vc).slice(0, 7)}` });
  return ra;
}
