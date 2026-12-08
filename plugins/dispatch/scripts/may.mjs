// Khoá S4 CẤP MÁY (spec workflow §16 T6): nhiều kho trên một máy (mỗi kho tiêu thụ, cả lượt chấm của
// kit) mỗi kho một khoá s4 thì hai lượt chấm có thể chồng nhau. Khoá máy nằm cạnh khoá của kho; bộ phát lịch của
// đợt mở từ gói xét cả hai trước khi cấp s4. Đợt dựng tay và đợt cũ không chạm khoá máy (design DP2 §3).
// Giữ khoá = mkdir nguyên tử, nên hai kho xin cùng nhịp thì chỉ một bên thắng.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { docJson, ghiJsonNguyenTu, TEN_LIEN_KET } from './dot.mjs';

const KHOA_TRONG_MS = 60_000;

export const thuMucMay = () => process.env.DIEU_PHOI_MAY_DIR || path.join(os.homedir(), '.claude', 'dieu-phoi', 'may');
// Hạt giống may-cham-phu: mỗi máy chấm phụ có khoá máy riêng cạnh khoá s4 (`phu-<tên>`), cùng luật mkdir — nhiều đợt trên
// máy chính không đẩy hai lượt nặng sang cùng một máy phụ. Tham số `ten` vắng = khoá s4 như trước.
export const khoaMayPhu = (tenMay) => `phu-${String(tenMay).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
const dirKhoa = (ten = 's4') => path.join(thuMucMay(), ten);
export const docChuMay = (ten = 's4') => docJson(path.join(dirKhoa(ten), 'chu.json'), null);

const thuc = (p) => {
  try {
    return fs.realpathSync(p);
  } catch {
    return null;
  }
};

export function giuMay(thuMuc, { kho, phien }, ten = 's4') {
  const dot = thuc(thuMuc) ?? thuMuc;
  fs.mkdirSync(thuMucMay(), { recursive: true });
  try {
    fs.mkdirSync(dirKhoa(ten));
  } catch (e) {
    if (e.code !== 'EEXIST') throw e;
    const chu = docChuMay(ten);
    return { duoc: chu?.dot === dot, chu };
  }
  ghiJsonNguyenTu(path.join(dirKhoa(ten), 'chu.json'), { kho, dot, phien, cap_luc: new Date().toISOString() });
  return { duoc: true, chu: docChuMay(ten) };
}

// Chỉ chủ mới gỡ được.
export function nhaMay(thuMuc, ten = 's4') {
  const chu = docChuMay(ten);
  if (chu && chu.dot === (thuc(thuMuc) ?? thuMuc)) {
    fs.rmSync(dirKhoa(ten), { recursive: true, force: true });
    return true;
  }
  return false;
}

// Khoá của một đợt không còn chạy: thư mục đợt vắng, hoặc symlink đợt hiện tại của kho ấy không còn trỏ
// đợt đó (đợt đã đóng mà bộ phát lịch dừng trước khi gỡ). Thư mục khoá rỗng quá 60″ (một bên chết giữa
// mkdir và ghi chủ) cũng thu hồi. Trả chủ cũ, hoặc null khi không thu gì.
export function thuHoiMayChet(nowMs = Date.now(), ten = 's4') {
  if (!fs.existsSync(dirKhoa(ten))) return null;
  const chu = docChuMay(ten);
  if (!chu) {
    if (nowMs - fs.statSync(dirKhoa(ten)).mtimeMs > KHOA_TRONG_MS) {
      fs.rmSync(dirKhoa(ten), { recursive: true, force: true });
      return { kho: null, dot: null, ly_do: 'thư mục khoá máy rỗng quá 60″' };
    }
    return null;
  }
  const conDot = fs.existsSync(chu.dot);
  const dangTro = thuc(path.join(chu.kho ?? '', '.acceptance-runs', TEN_LIEN_KET));
  if (conDot && dangTro === chu.dot) return null;
  fs.rmSync(dirKhoa(ten), { recursive: true, force: true });
  return { ...chu, ly_do: conDot ? 'đợt giữ khoá máy đã đóng' : 'thư mục đợt giữ khoá máy đã vắng' };
}
