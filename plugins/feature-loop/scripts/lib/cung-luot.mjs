// cung-luot.mjs — luật «vật không đổi thì chấm lại CÙNG lượt, MỘT lần» (hồ sơ luot-cham-chi-sinh-khi-vat-doi, M4 · AC-6).
//
// Vì sao: một lượt chấm chỉ nên sinh khi VẬT đổi. Lần REJECT mà sau nó chỉ thước của hồ sơ đổi (rang/**, evals.yaml,
// _acceptance/config.yaml) không phải lần sửa vật — đếm nó vào trần ba lượt là thước tự đốt lượt của vật (chuỗi 18d: r4,
// r7, r8 vật không đổi). Luật K8 «thử lại MỘT lần» giữ trần: lượt đã chấm lại một lần khi vật không đổi thì sang lượt kế.
//
// Một nguồn cho từng phần: lần chấm dùng được = `lanChamDungDuoc` (moc-mang-sang.mjs, đọc nhãn qua lib/nhan-canh-gay.cjs);
// lớp của tệp = `phanLoai` (lib/phan-loai.mjs); finding «sửa được» = đúng tập bộ chấm dùng để REJECT (inContract ∧ high ∧
// ¬unverified), như khối THU-LAI-CUNG-ROUND của s4-args.
//
// Tên răng: `vat-khong-doi` — điều 1 của khối LUAT-LUOT-CHAM trong khuôn luật đợt (dispatch/scripts/mau/LUAT.md) trỏ về
// đúng tệp này.
import { lanChamDungDuoc } from './moc-mang-sang.mjs';

// Bộ đọc khoá `feature_loop.cung_luot_khi_vat_khong_doi` (làn may-bat): đọc qua `kmd.docKhoa` — vắng = gia_tri_bat của sổ
// khoá; bộ máy đời cũ (kmd.cu, không có khoa-mac-dinh.cjs) trả null → tắt, đúng hành vi trước vòng. Sai kiểu → ném có tên khoá.
const K_CUNG = 'feature_loop.cung_luot_khi_vat_khong_doi';
export function docCungLuot(configText, kmd) {
  const { giaTri: v } = kmd.docKhoa(configText, K_CUNG);
  if (v == null) return false;
  const t = String(v).trim().replace(/^['"]|['"]$/g, '');
  if (t !== 'true' && t !== 'false') throw new Error(`${K_CUNG}: giá trị «${v}» không hợp lệ — dùng true | false`);
  return t === 'true';
}

// Lần chấm dùng được CUỐI của lượt `base` (dòng round-tally), hoặc null.
export function lanCuoiCuaLuot(lines, base, nhan) {
  const lan = lanChamDungDuoc(lines, nhan).filter((t) => t.round === base);
  return lan[lan.length - 1] || null;
}

// → { cungLuot, dong }. `tepDoi` = tệp đổi từ sha của lần cuối tới HEAD (null = không đọc được → không chấm cùng lượt).
// `dong` rỗng khi luật không áp; «đã chấm lại» chỉ in khi mọi điều kiện khác đều đúng mà lượt đã có hai lần REJECT.
export function xetCungLuot({ lines, base, tepDoi, bat, phanLoai, nhan }) {
  const khong = { cungLuot: false, dong: '' };
  if (!bat || !(base >= 1) || !Array.isArray(tepDoi) || typeof phanLoai !== 'function') return khong;
  const ds = (Array.isArray(lines) ? lines : []).filter((o) => o && typeof o === 'object');
  const cuoi = lanCuoiCuaLuot(ds, base, nhan);
  if (!cuoi || String(cuoi.verdict).toUpperCase() !== 'REJECT') return khong;
  const suaDuoc = ds.some((o) => o.kind === 'finding' && o.round === base && o.ts === cuoi.ts
    && o.inContract === true && o.severity === 'high' && o.unverified !== true);
  if (suaDuoc) return khong;
  if (tepDoi.some((f) => phanLoai(f) === 'vat')) return khong;
  const soReject = ds.filter((o) => o.kind === 'round-tally' && o.round === base && String(o.verdict).toUpperCase() === 'REJECT').length;
  if (soReject >= 2) return { cungLuot: false, dong: `lượt ${base} đã chấm lại một lần khi vật không đổi` };
  return { cungLuot: true, dong: `vật không đổi từ lượt ${base} — chấm lại CÙNG lượt, không đếm vào trần` };
}
