// Khoá S4 CẤP MÁY (spec workflow §16 T6): nhiều kho trên một máy (mỗi kho tiêu thụ, cả lượt chấm của
// kit) mỗi kho một khoá s4 thì hai lượt chấm có thể chồng nhau. Khoá máy nằm cạnh khoá của kho; bộ phát lịch của
// đợt mở từ gói xét cả hai trước khi cấp s4. Đợt dựng tay và đợt cũ không chạm khoá máy (design DP2 §3).
// Giữ khoá = mkdir nguyên tử, nên hai kho xin cùng nhịp thì chỉ một bên thắng.
import crypto from 'node:crypto';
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

// Đợt giữ khoá máy còn chạy không: thư mục đợt còn, và liên kết đợt hiện tại của kho ấy vẫn trỏ nó.
const conChay = (chu) => fs.existsSync(chu.dot) && thuc(path.join(chu.kho ?? '', '.acceptance-runs', TEN_LIEN_KET)) === chu.dot;

// Chủ khoá máy khi đợt của nó còn chạy, hoặc null. Chỉ đọc — không thu hồi.
export function chuMaySong(ten = 's4') {
  const chu = docChuMay(ten);
  return chu && conChay(chu) ? chu : null;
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
  if (conChay(chu)) return null;
  const conDot = fs.existsSync(chu.dot);
  fs.rmSync(dirKhoa(ten), { recursive: true, force: true });
  return { ...chu, ly_do: conDot ? 'đợt giữ khoá máy đã đóng' : 'thư mục đợt giữ khoá máy đã vắng' };
}

// Hàng chờ của khoá s4 cấp máy (hồ sơ khoa-cham-cap-may-co-hang-cho): đợt có đơn chấm mà chưa lấy được khoá để lại
// một dấu chờ mang giờ xin, cạnh — không trong — thư mục khoá, để bộ phát lịch bản cũ không thấy gì lạ. Đợt chỉ lấy
// khoá khi không có dấu chờ SỐNG nào của đợt khác xin sớm hơn; hoà giờ thì đường thư mục đợt đứng trước đi trước.
const dirCho = () => path.join(thuMucMay(), 'cho-s4');
const maDot = (thuMuc) => crypto.createHash('sha1').update(thuc(thuMuc) ?? thuMuc).digest('hex').slice(0, 16);
const tepDauCho = (thuMuc) => path.join(dirCho(), `${maDot(thuMuc)}.json`);
const docDauCho = (p) => {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
};

// Ghi (hay làm mới) dấu chờ của đợt; `moi` = tệp chưa có trước lần ghi này — một quãng chờ mới.
export function ghiDauCho(thuMuc, { kho, xin_luc }, nowMs = Date.now()) {
  const p = tepDauCho(thuMuc);
  const moi = !fs.existsSync(p);
  fs.mkdirSync(dirCho(), { recursive: true });
  ghiJsonNguyenTu(p, { kho, dot: thuc(thuMuc) ?? thuMuc, xin_luc, ghi_luc: new Date(nowMs).toISOString() });
  return { moi };
}

export function goDauCho(thuMuc) {
  fs.rmSync(tepDauCho(thuMuc), { force: true });
}

// Cùng luật sống/chết với khoá máy: đợt vắng hay liên kết đợt hiện tại của kho không còn trỏ nó → chết (gỡ tệp);
// lâu hơn 60″ không ai ghi lại → cũ (bỏ qua, giữ tệp — chủ nó sống lại thì ghi tiếp).
function dauSong(dau, nowMs) {
  if (!fs.existsSync(dau.dot) || thuc(path.join(String(dau.kho ?? ''), '.acceptance-runs', TEN_LIEN_KET)) !== dau.dot) return 'chet';
  return nowMs - Date.parse(dau.ghi_luc) <= KHOA_TRONG_MS ? 'song' : 'cu';
}

// Dấu chờ sống của đợt KHÁC xin trước đơn `xinLuc` của đợt này, hoặc null. Tệp dấu không đọc được hay giờ xin không
// phải một giờ → bỏ qua phép so ấy, không ném.
export function dauXinTruoc(thuMuc, xinLuc, nowMs = Date.now()) {
  const minh = Date.parse(xinLuc);
  if (!Number.isFinite(minh)) return null;
  const dotMinh = thuc(thuMuc) ?? thuMuc;
  let ten;
  try {
    ten = fs.readdirSync(dirCho());
  } catch {
    return null;
  }
  let truoc = null;
  for (const f of ten.filter((x) => x.endsWith('.json')).sort()) {
    const p = path.join(dirCho(), f);
    const dau = docDauCho(p);
    if (!dau || typeof dau.dot !== 'string' || dau.dot === dotMinh) continue;
    const xin = Date.parse(dau.xin_luc);
    if (!Number.isFinite(xin)) continue;
    const song = dauSong(dau, nowMs);
    if (song === 'chet') {
      fs.rmSync(p, { force: true });
      continue;
    }
    if (song !== 'song') continue;
    if (xin < minh || (xin === minh && dau.dot < dotMinh)) truoc ??= { kho: dau.kho ?? null, dot: dau.dot, xin_luc: dau.xin_luc };
  }
  return truoc;
}
