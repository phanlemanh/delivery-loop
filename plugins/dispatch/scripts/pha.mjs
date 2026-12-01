// Vòng đời đợt (spec workflow §3) — MỘT bên viết của `dieu-khien.json`. Mọi lần đặt pha đi qua `datPha`;
// không phiên nào sửa tay tệp này. Bảng chuyển là của DP2 (bốn pha); DP4 thêm hai pha ★ vào CÙNG bảng.
import path from 'node:path';
import { docJson, ghiJsonNguyenTu } from './dot.mjs';
import { bayGio } from './song.mjs';

export const TEP_DIEU_KHIEN = 'dieu-khien.json';
export const PHA = ['nhap', 'dang-chay', 'tam-dung', 'dang-dong', 'dang-ban-giao', 'cho-tiep-tuc'];
export const PHA_SAO = ['dang-ban-giao', 'cho-tiep-tuc'];
export const CHUYEN = {
  nhap: ['dang-chay'],
  'dang-chay': ['tam-dung', 'dang-dong', 'dang-ban-giao'],
  'tam-dung': ['dang-chay', 'dang-dong', 'dang-ban-giao'],
  'dang-dong': [],
  // DP4 (design chỗ chọn 1): vào bàn giao từ đang chạy hoặc tạm dừng; mọi lối rời đi qua cho-tiep-tuc — một chỗ
  // dựng và lưu bàn giao — rồi về đúng pha trước bàn giao.
  'dang-ban-giao': ['cho-tiep-tuc'],
  'cho-tiep-tuc': ['dang-chay', 'tam-dung', 'dang-dong'],
};

const maBanGiao = (ms) => `bg-${new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z')}`;

// Quyền tự gộp của đợt: tên khoá `auto_merge` (sổ khoá, hồ sơ so-khoa-mot-nguon); tên cũ `tu_merge` — tệp do bản gói
// trước ghi — vẫn đọc được, kèm cờ vàng ở `chan-doan`. Dòng sổ `auto_merge` của
// plugins/acceptance-gate/scripts/so-khoa.cjs mang đúng mảng này (ca SK-10 so-khop giữ hai bên khớp): lõi đợt chép rời
// vào thư mục đợt lúc `chay` nên không nạp được sổ của gói acceptance-gate.
export const KHOA_TU_GOP = 'auto_merge';
export const TEN_CU_TU_GOP = ['tu_merge'];

// Đợt không có tệp (đợt dựng bằng bản cũ trước gói) đọc là đang chạy — đường đọc-cũ, không bắt migrate.
// Tệp mang cả tên cũ lẫn tên mới mà khác giá trị → ném, gọi tên cả hai (không đoán quyền gộp).
export function docPha(thuMuc) {
  const dk = docJson(path.join(thuMuc, TEP_DIEU_KHIEN), null);
  if (!dk) return { pha: 'dang-chay', nguon_goi: null, lich_su: [], cu: true };
  const ra = { ...dk };
  const vang = [];
  for (const cu of TEN_CU_TU_GOP) {
    if (!(cu in ra)) continue;
    if (KHOA_TU_GOP in ra && ra[KHOA_TU_GOP] !== ra[cu]) {
      throw new Error(`pha: ${TEP_DIEU_KHIEN} mang ${KHOA_TU_GOP}: ${JSON.stringify(ra[KHOA_TU_GOP])} ≠ ${cu}: ${JSON.stringify(ra[cu])} — sửa một trong hai`);
    }
    if (!(KHOA_TU_GOP in ra)) ra[KHOA_TU_GOP] = ra[cu];
    delete ra[cu];
    vang.push(`${cu} là tên cũ của ${KHOA_TU_GOP} trong ${TEP_DIEU_KHIEN} — đọc như ${KHOA_TU_GOP}; lần đổi pha kế ghi tên mới`);
  }
  if (vang.length) Object.defineProperty(ra, 'co_vang', { value: vang, enumerable: false });
  return ra;
}

export function khoiTaoPha(thuMuc, { pha, nguonGoi = null, boi = 'mo', lyDo = 'mở đợt' }) {
  if (!PHA.includes(pha)) throw new Error(`pha: «${pha}» không phải một pha (${PHA.join(', ')})`);
  const luc = new Date().toISOString();
  ghiJsonNguyenTu(path.join(thuMuc, TEP_DIEU_KHIEN), {
    pha,
    nguon_goi: nguonGoi,
    dat_boi: boi,
    dat_luc: luc,
    ly_do: lyDo,
    lich_su: [{ pha, dat_boi: boi, dat_luc: luc, ly_do: lyDo }],
  });
}

// Cùng pha → không làm gì (chạy lại được). Ngoài bảng → ném, tệp không đổi. Vào dang-ban-giao ghi khối `ban_giao`
// (mã, pha trước, lúc vào, lý do, ai đặt); khối giữ qua cho-tiep-tuc và gỡ khi rời hai pha ★.
// `tuMerge` (DP7 AC-5): quyền tự merge người trả ở thẻ khởi tạo — chỉ đặt được khi chuyển sang `dang-chay`,
// rồi sống qua mọi lần đổi pha sau. Vắng trường = null ở bên đọc (`tho`) = không tự merge.
export function datPha(thuMuc, sang, { boi = 'cli', lyDo = '', nowMs = null, tuMerge } = {}) {
  if (!PHA.includes(sang)) throw new Error(`pha: «${sang}» không phải một pha (${PHA.join(', ')})`);
  if (tuMerge !== undefined && typeof tuMerge !== 'boolean') throw new Error(`pha: ${KHOA_TU_GOP} phải là true/false, nhận «${tuMerge}»`);
  if (tuMerge !== undefined && sang !== 'dang-chay') throw new Error('pha: --tu-merge chỉ đặt khi chuyển sang dang-chay');
  const cu = docPha(thuMuc);
  const giuMerge = tuMerge !== undefined ? { [KHOA_TU_GOP]: tuMerge } : typeof cu[KHOA_TU_GOP] === 'boolean' ? { [KHOA_TU_GOP]: cu[KHOA_TU_GOP] } : {};
  if (cu.pha === sang) {
    if (tuMerge !== undefined && cu[KHOA_TU_GOP] !== tuMerge && !cu.cu) ghiJsonNguyenTu(path.join(thuMuc, TEP_DIEU_KHIEN), { ...cu, ...giuMerge });
    return { doi: false, pha: sang };
  }
  if (!(CHUYEN[cu.pha] ?? []).includes(sang)) throw new Error(`pha: ${cu.pha} → ${sang} không có trong bảng chuyển`);
  const ms = bayGio(nowMs);
  const luc = new Date(ms).toISOString();
  let banGiao = cu.ban_giao ?? null;
  if (sang === 'dang-ban-giao') banGiao = { ma: maBanGiao(ms), pha_truoc: cu.pha, vao_luc: luc, ly_do: lyDo, boi };
  else if (!PHA_SAO.includes(sang)) banGiao = null;
  ghiJsonNguyenTu(path.join(thuMuc, TEP_DIEU_KHIEN), {
    pha: sang,
    nguon_goi: cu.nguon_goi ?? null,
    ...giuMerge,
    dat_boi: boi,
    dat_luc: luc,
    ly_do: lyDo,
    ...(banGiao ? { ban_giao: banGiao } : {}),
    lich_su: [...(cu.lich_su ?? []), { pha: sang, dat_boi: boi, dat_luc: luc, ly_do: lyDo }],
  });
  return { doi: true, pha: sang, tu: cu.pha };
}
