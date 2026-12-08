// ghim-theo-phan-doi.mjs — MỘT vị từ «eval nào của hồ sơ được GIỮ kết quả ở pin cũ khi ghim lại» (khoá
// feature_loop.repin_scope: diff; hạt giống docs/plans/2026-12-08-hat-giong-ghim-lai-theo-phan-doi.md).
//
// Vì sao: đợt studio của onehub-inventory (06–08/12) tốn 922 phút ghim lại sau chữ ký — 46 % giờ khoá nặng — vì làn
// chạy MỌI eval máy mỗi lần main dời, kể cả khi phần đổi không chạm `paths` của eval nào.
//
// Đóng mặc định: một eval chỉ được giữ khi chứng được ĐỦ các vế dưới; vế đầu tiên không chứng được là lý do chạy lại
// (khối GHIM-PHAN-DOI-LY-DO, thứ tự = thứ tự xét). Hàm thuần: không đọc đĩa, không gọi git — bên gọi đưa danh sách tệp
// đổi (tương đối --root), cây git (core.dungCayPaths) và kết quả ở pin cũ.

// <<<GHIM-PHAN-DOI-LY-DO
export const LY_DO = Object.freeze({
  pinCu: 'pin cũ không giải được',
  cauHinhDoi: 'config.yaml đổi so pin cũ',
  evalsDoi: 'evals.yaml của hồ sơ đổi so pin cũ',
  hoSoDoi: 'tệp trong thư mục hồ sơ đổi so pin cũ',
  laSuite: 'lệnh trùng một suite chung — suite luôn chạy',
  khongPaths: 'không khai paths',
  pathsKhongChung: 'mục paths không chứng được',
  bienShell: 'lệnh mang biến shell — không biết lệnh đọc tệp nào',
  vungBiCham: 'vùng bị chạm',
  khongKetQuaCu: 'không có kết quả đạt ở pin cũ',
  boMayThieu: 'bộ máy acceptance-gate thiếu hàm',
});
// GHIM-PHAN-DOI-LY-DO>>>

// Tệp trong thư mục hồ sơ mà đổi KHÔNG kéo cả hồ sơ chạy lại: sổ do chính làn / lượt chấm ghi, và hai tệp chữ
// (TEP-CHU-HO-SO của evidence-core). Chúng vẫn kéo một eval chạy lại khi `paths` của eval ấy phủ chúng.
const TEP_SO_HO_SO = ['run-log.jsonl', 'evidence-report.md', 'decisions.jsonl', 'opportunity.md'];
const HAM_CAN = ['evalPathsOf', 'phanLoaiMucPaths', 'pathGlobToRe'];

// Mã thoát ở pin cũ đạt kỳ vọng — cùng luật «đạt» của làn (đúng mã đã khai, hoặc 0 khi khai mã khác 0).
const dat = (exit, expected) => exit === expected || (expected !== 0 && exit === 0);

/**
 * @param {object} a
 * @param {string} a.slug
 * @param {{id:string, cmd:string, expected:number}[]} a.evals  eval máy của hồ sơ, cmd đã giải
 * @param {string} a.evalsText                                  evals.yaml ở HEAD
 * @param {string[]|null} a.doi                                 tệp đổi so pin cũ (tương đối --root); null = pin cũ không giải được
 * @param {{tep:Set<string>}} a.cay                             core.dungCayPaths(git ls-files) ở HEAD
 * @param {object} a.core                                       lib/evidence-core.cjs của bộ máy
 * @param {string[]} a.suiteCmds                                lệnh suite chung đã giải
 * @param {Map<string,{exit:number, tu:string}>} a.ketQuaCu     kết quả ở pin cũ theo id eval
 * @param {(cmd:string, tep:Set<string>)=>string[]} a.tepGoiTen tệp lệnh gọi tên (lib/dung-lai-model.mjs)
 * @param {(cmd:string)=>boolean} a.coBienShell
 * @returns {Map<string, {giu:true, exit:number, tu:string} | {giu:false, lyDo:string}>}
 */
export function keHoachGhim({ slug, evals, evalsText, doi, cay, core, suiteCmds, ketQuaCu, tepGoiTen, coBienShell }) {
  const ra = new Map();
  const chayHet = (lyDo) => { for (const e of evals) ra.set(e.id, { giu: false, lyDo }); return ra; };
  const thieu = HAM_CAN.find(n => typeof core[n] !== 'function');
  if (thieu) return chayHet(`${LY_DO.boMayThieu} ${thieu}`);
  if (!Array.isArray(doi)) return chayHet(LY_DO.pinCu);
  if (doi.includes('_acceptance/config.yaml')) return chayHet(LY_DO.cauHinhDoi);
  const goc = `_acceptance/${slug}/`;
  if (doi.includes(`${goc}evals.yaml`)) return chayHet(LY_DO.evalsDoi);
  const hoSo = doi.find(f => f.startsWith(goc) && !TEP_SO_HO_SO.includes(f.slice(goc.length)));
  if (hoSo) return chayHet(`${LY_DO.hoSoDoi}: ${hoSo}`);
  for (const e of evals) ra.set(e.id, xetMot(e));
  return ra;

  function xetMot(e) {
    if (suiteCmds.includes(e.cmd)) return { giu: false, lyDo: LY_DO.laSuite };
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
    const cu = ketQuaCu.get(e.id);
    if (!cu || !Number.isInteger(cu.exit) || !dat(cu.exit, e.expected)) return { giu: false, lyDo: LY_DO.khongKetQuaCu };
    return { giu: true, exit: cu.exit, tu: cu.tu };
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
