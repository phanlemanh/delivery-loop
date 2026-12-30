export const GIAY_MS = 1_000;
export const PHUT_MS = 60 * GIAY_MS;

export const NHIP = {
  khoaTrongMs: PHUT_MS,
  motNgayMs: 24 * 60 * PHUT_MS,
  baoLaiMs: 30 * PHUT_MS,
  fetchMs: 5 * PHUT_MS,
  lenhNgoaiMs: 30 * GIAY_MS,
  tickGiayMacDinh: 5,
  giuNhipMs: PHUT_MS,
};

export const DOC_DAU_BYTE = 64 * 1024;

export const SUC_KHOE_MAC_DINH = { he_so_cho: 1.5, duoi_tai_phut: 2, mau_hieu_chuan: 5, dot_dung_phut: 20 };

// Máy chấm phụ (hạt giống may-cham-phu, nhieu-may-phu-va-s4-tren-may-phu): tên khe của máy thứ i và loại đơn máy phụ nhận.
// Sống ở đây — không ở lich.mjs — vì bộ kiểm cấu hình (hinh-dang.mjs) cũng đọc chúng, và bản sao hộp thư của nó ở
// acceptance-gate chỉ có cau-hinh.mjs và dot.mjs bên cạnh. lich.mjs xuất lại.
export const CAC_KHE_PHU = ['phu', 'phu-2', 'phu-3', 'phu-4'];
export const LOAI_MAY_PHU = ['ghim-lai', 'duong-nen'];
export const LOAI_MAY_PHU_DUOC = [...LOAI_MAY_PHU, 's4'];
