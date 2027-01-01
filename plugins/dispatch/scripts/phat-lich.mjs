#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { veBang } from './bang.mjs';
import { docCauHinh, docHangViec, kiemCoBan, kiemDon, kiemTraLoi, kiemYeuCau } from './hinh-dang.mjs';
import { GIAY_MS, NHIP, PHUT_MS } from './cau-hinh.mjs';
import { docJson, ghiJsonNguyenTu, ghiSuKien } from './dot.mjs';
import { docPha } from './pha.mjs';
import { chuMaySong, dauXinTruoc, docChuMay, ghiDauCho, giuMay, goDauCho, khoaMayPhu, nhaMay, thuHoiMayChet } from './may.mjs';
import { docCacMayPhu, songMayPhu, tenMayChinh } from './may-phu.mjs';
import { xetHanMucNhip } from './han-muc.mjs';
import { buocBanGiao } from './ban-giao.mjs';
import { docNhomKeHoach, timHangLoTrinh } from './nguon-hang.mjs';
import { CAC_KHE_PHU, capLuot, chonHangKe, dauHangGop, hanGiaHan, laKhePhu, xetGhimDauHang, xetHanThue } from './lich.mjs';
import { bangQuyet } from './the.mjs';
import { coThuMucSong, NGUONG_SONG_MS, nhipMoiNhatCua } from './song.mjs';
import { danhGiaSucKhoe, docApLuc, docLoad, docMucTrong, docRamGb, docRssLonNhat, docSwap, docVmStat, nguongSucKhoe, tocDoSwapinMbPhut, vuaLan } from './suc-khoe.mjs';
import { batDauLuot, capNhatLuot, danhDauThuHoi, docSoDo, dongLuotDaXong, LOAI_NANG, nhuCau, TAI_NGUYEN_NANG } from './do-lan.mjs';
import { xetYeuCau } from './yeu-cau.mjs';
import { chuyenVaoCua, docCua } from './cua-tin-hieu.mjs';
import { chupNhanhMo, docChupNhanhMo, docNhanhMo, tepTheoNhanh, xetTrungTep } from './trung-tep.mjs';
import { themSau } from './khoa-hang-viec.mjs';
import { soDoGop } from './do-gop.mjs';
import { TEP_THU_TU_GOP } from './thu-tu-gop.mjs';

// `phu` (hạt giống may-cham-phu): khe máy chấm phụ — chỉ có thư mục khi đợt khai `may_phu`; vắng thì mọi vòng lặp qua
// nó là không làm gì. `phu-2`… (hạt giống nhieu-may-phu): khe của máy phụ thứ hai trở đi, cùng luật.
export const CAC_TAI_NGUYEN = ['s4', 'duong-nen', 'merge', ...CAC_KHE_PHU];
// Thư mục mã của CHÍNH bộ phát lịch đang chạy (bình thường là `<thư mục đợt>/loi/`, do `chay` chép).
// Mã đã nạp vẫn chạy khi thư mục bị xoá, nhưng không ai khởi động lại được nó và hook của cùng bản
// cũng mất — nên nhịp ngừng thu hồi/cấp khoá thay vì cấp lại khoá cho người khác.
const DAY_LOI = path.dirname(fileURLToPath(import.meta.url));
export const loiCon = () => fs.existsSync(path.join(DAY_LOI, 'phat-lich.mjs'));
const KHOA_TRONG_MS = NHIP.khoaTrongMs;
const MOT_NGAY_MS = NHIP.motNgayMs;
// Việc phụ / việc mới: sự kiện mang `chan` — đường đo của hồ sơ cua-tin-hieu-giua-chien-dich đếm ý không chặn.
const Y_MOI = new Set(['viec-phu', 'hang-moi']);
const chanCua = (y) => (Y_MOI.has(y.loai) ? { chan: y.noi_dung?.chan === true } : {});

export function trangThaiHopDong(text) {
  return text.match(/^status:\s*(\S+)/m)?.[1] ?? null;
}

// «Đã gộp» đọc từ bản hợp đồng trên nhánh chính — một nguồn cho bộ phát lịch và đơn xin lượt (hồ sơ lenh-dot-ghi-dung-hang).
// Hồ sơ T1 không qua cổng nào nên giữ `draft` mãi; có mặt trên nhánh chính là đã gộp (kit #308 c5). `text` null → chưa gộp.
export function daGopTrenNhanhChinh(text) {
  if (typeof text !== 'string') return false;
  if (DA_THONG.includes(trangThaiHopDong(text))) return true;
  return text.match(/^risk_tier:\s*(\S+)/m)?.[1] === 'T1';
}

const tuoiPhut = (p, nowMs) => {
  try {
    return (nowMs - fs.statSync(p).mtimeMs) / PHUT_MS;
  } catch {
    return null;
  }
};

// Hồ sơ sang gộp ở CHÍNH nhịp này — chưa có trong sổ `gop_da_bao` của nhịp trước (#477 lỗi 3d). Khoá của nó có từ trước
// lúc gộp nên hết việc: thu hồi ngay, không chờ hạn thuê (hook nhịp chạm mọi khoá của worktree nên nhịp không bao giờ cũ
// khi thợ làm tiếp hàng kế). Khoá cấp SAU khi bộ phát lịch đã thấy gộp là cố ý (ghim lại hồ sơ đã gộp) — giữ. Nâng từ bộ
// phát lịch chưa có sổ → rỗng, cùng luật nạp im của `suKienDem`.
function slugVuaGop(cu, tienDo) {
  if (cu.nhip_cuoi !== undefined && cu.gop_da_bao === undefined) return new Set();
  const daBao = new Set(cu.gop_da_bao ?? []);
  return new Set([...tienDo].filter(([slug, td]) => td === 'gop' && !daBao.has(slug)).map(([slug]) => slug));
}

function xuLyKhoa(thuMuc, cfg, nowMs, vuaGop = new Set()) {
  const dangGiu = {};
  for (const tn of CAC_TAI_NGUYEN) {
    const d = path.join(thuMuc, 'khoa', tn);
    dangGiu[tn] = null;
    if (!fs.existsSync(d)) continue;
    const chu = docJson(path.join(d, 'chu.json'));
    if (!chu) {
      if (nowMs - fs.statSync(d).mtimeMs > KHOA_TRONG_MS) {
        fs.rmSync(d, { recursive: true, force: true });
        ghiSuKien(thuMuc, { loai: 'thu-hoi', tai_nguyen: tn, ly_do: 'thư mục khoá trống quá 60″', can_phan: true });
      } else {
        dangGiu[tn] = { phien: '?' };
      }
      continue;
    }
    if (chu.slug && vuaGop.has(chu.slug)) {
      // Không qua danhDauThuHoi: lượt đo khép như một lần nhả, sổ hiệu chuẩn không đọc nó thành lượt hỏng.
      fs.rmSync(d, { recursive: true, force: true });
      ghiSuKien(thuMuc, { loai: 'thu-hoi', tai_nguyen: tn, phien: chu.phien, slug: chu.slug, ly_do: `hồ sơ ${chu.slug} đã gộp trên nhánh chính`, can_phan: false });
      continue;
    }
    const nhip = tuoiPhut(path.join(d, 'nhip'), nowMs);
    const kq = xetHanThue({ chu, nhipTuoiPhut: nhip, nowMs, cfg });
    if (kq.hanhDong === 'gia-han') {
      ghiJsonNguyenTu(path.join(d, 'chu.json'), { ...chu, han_thue_den: kq.hanMoi });
      ghiSuKien(thuMuc, { loai: 'gia-han', tai_nguyen: tn, phien: chu.phien, han_moi: kq.hanMoi });
      dangGiu[tn] = { ...chu, han_thue_den: kq.hanMoi };
    } else if (kq.hanhDong === 'thu-hoi') {
      danhDauThuHoi(thuMuc, tn);
      fs.rmSync(d, { recursive: true, force: true });
      ghiSuKien(thuMuc, { loai: 'thu-hoi', tai_nguyen: tn, phien: chu.phien, ly_do: 'hết hạn thuê, nhịp cũ', can_phan: true });
    } else {
      dangGiu[tn] = chu;
    }
  }
  return dangGiu;
}

function docThuMucJson(thuMuc, ten, kiem = kiemCoBan) {
  const d = path.join(thuMuc, ten);
  if (!fs.existsSync(d)) return [];
  const tot = [];
  for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.json'))) {
    const p = path.join(d, f);
    try {
      const du = kiem(JSON.parse(fs.readFileSync(p, 'utf8')));
      tot.push({ ...du, _tep: p, _ten: f.replace(/\.json$/, '') });
    } catch (e) {
      fs.mkdirSync(path.join(d, 'hong'), { recursive: true });
      fs.renameSync(p, path.join(d, 'hong', f));
      ghiSuKien(thuMuc, { loai: ten === 'xin' ? 'don-hong' : 'yeu-cau-hong', tep: f, ly_do: e.message, can_phan: true });
    }
  }
  return tot;
}

// Pha của đợt quyết tài nguyên nào được cấp (spec workflow §3): đang chạy cấp mọi thứ; đang đóng chỉ
// hoàn tất merge dở; nháp và tạm dừng không cấp gì.
export const choPhepTheoPha = (pha, taiNguyen) => pha === 'dang-chay' || (pha === 'dang-dong' && taiNguyen === 'merge');

// `may` = {ap, cho}: đợt mở từ gói (ap) xét thêm khoá s4 cấp máy trước khi cấp s4; không giữ được thì
// đơn ở lại hàng chờ và `cho` ghi kho đang giữ.
// `choDatLai` (DP4): một cửa sổ hạn mức chạm ngưỡng mà sắp đặt lại → không cấp lượt mới nào tới khi đặt lại.
const commitCua = (io, worktree) => {
  try {
    return io?.chay('git', ['-C', worktree, 'rev-parse', 'HEAD']).trim() || null;
  } catch {
    return null;
  }
};

// Hạt giống may-cham-phu. Khoá máy phụ trống (hay của chính đợt này); khoá của đợt đã chết thì thu hồi trước khi xét.
// Khoá máy đặt theo TÊN máy (`may/phu-<tên>`): hai đợt khai cùng máy dưới hai khe khác nhau vẫn tranh đúng một khoá.
function khoaMayPhuRanh(thuMuc, mayPhu, nowMs) {
  const ten = khoaMayPhu(mayPhu.ten);
  const thuHoi = thuHoiMayChet(nowMs, ten);
  if (thuHoi) ghiSuKien(thuMuc, { loai: 'thu-hoi-may', kho: thuHoi.kho, dot: thuHoi.dot, may: mayPhu.ten, ly_do: thuHoi.ly_do, can_phan: true });
  const chu = docChuMay(ten);
  return chu === null || chu.dot === fs.realpathSync(thuMuc);
}

// Trường khe của chủ khoá: đợt khai máy phụ thì mọi lượt nặng mang tên máy và khe (sổ đo so được hai khe); khe phụ thêm
// giờ xin gốc để lượt hỏng xếp lại đơn đúng chỗ. `khe` là LOẠI khe (`phu` | `chinh`) — tên khoá (`phu-2`) ở thư mục
// khoá và ở `tai_nguyen` của sự kiện. Đợt không khai → không thêm gì.
function cuaKhe(cacMay, taiNguyen, don) {
  if (cacMay.length === 0) return {};
  const may = cacMay.find((m) => m.khe === taiNguyen);
  if (may) return { may: may.ten, khe: 'phu', xin_luc: don.luc };
  return TAI_NGUYEN_NANG.includes(taiNguyen) ? { may: tenMayChinh(), khe: 'chinh' } : {};
}

// `daGop` (hạt giống ghim-ngay-truoc-gop): slug đã gộp trên nhánh chính — đơn ghim của chúng không qua luật đầu hàng gộp.
// Trả `hangCho` (khuôn ở trang-thai.json) và `nangCho`: đơn nặng còn chờ MÁY, kèm câu «thiếu chỗ» nếu có — đầu vào của
// `xetDotDung`; đơn ghim chưa tới lượt gộp chờ dãy khác, không chờ máy, nên không kể.
function capPhat(thuMuc, cfg, hangViec, dangGiu, giamTai, nowMs, pha = 'dang-chay', may = { ap: false, cho: null }, choDatLai = null, sk = null, io = null, so = [], daGop = new Set()) {
  const donXin = docThuMucJson(thuMuc, 'xin', kiemDon);
  const nhuCauLoai = new Map();
  const nhuCauCua = (loai) => {
    if (!nhuCauLoai.has(loai)) nhuCauLoai.set(loai, LOAI_NANG.includes(loai) ? nhuCau({ kho: cfg.goc_kho ?? null, loai, cfg, so }) : { gb: null, nguon: 'chua' });
    return nhuCauLoai.get(loai);
  };
  const vua = (don) => (sk ? vuaLan(don.loai, sk, nhuCauCua(don.loai), cfg) : { duoc: true, ly_do: null });
  const thuTu = docJson(path.join(thuMuc, TEP_THU_TU_GOP), null)?.thu_tu ?? null;
  const ghimDauHang = cfg.ghim_lai_chi_dau_hang_gop === true;
  const cacMay = docCacMayPhu(cfg);
  const mayCua = (tn) => cacMay.find((m) => m.khe === tn);
  const phu = cacMay.length ? cacMay.map((m) => ({ khe: m.khe, loai: m.loai, ranh: songMayPhu(thuMuc, nowMs, m.khe).song && khoaMayPhuRanh(thuMuc, m, nowMs) })) : null;
  for (const { taiNguyen, don } of capLuot({ donXin, dangGiu, giamTai, hangViec, vua, thuTu, ghimDauHang, daGop, phu })) {
    if (!choPhepTheoPha(pha, taiNguyen)) continue;
    if (choDatLai) continue;
    if (laKhePhu(taiNguyen) && !giuMay(thuMuc, { kho: cfg.goc_kho ?? null, phien: don.phien }, khoaMayPhu(mayCua(taiNguyen).ten)).duoc) continue;
    if (taiNguyen === 's4' && may.ap) {
      const thuHoi = thuHoiMayChet(nowMs);
      if (thuHoi) ghiSuKien(thuMuc, { loai: 'thu-hoi-may', kho: thuHoi.kho, dot: thuHoi.dot, ly_do: thuHoi.ly_do, can_phan: true });
      // Hàng chờ cấp máy: dấu chờ sống của đợt khác xin trước đơn này → nhường, khoá máy để trống cho đợt ấy.
      const truoc = dauXinTruoc(thuMuc, don.luc, nowMs);
      if (truoc) {
        may.cho = truoc.kho ?? '(không rõ)';
        may.don ??= { phien: don.phien, slug: don.slug, xin_luc: don.luc, vi: 'xin-truoc', kho: truoc.kho ?? null };
        continue;
      }
      const giu = giuMay(thuMuc, { kho: cfg.goc_kho ?? null, phien: don.phien });
      if (!giu.duoc) {
        may.cho = giu.chu?.kho ?? '(không rõ)';
        may.don ??= { phien: don.phien, slug: don.slug, xin_luc: don.luc, vi: 'dang-giu', kho: giu.chu?.kho ?? null };
        continue;
      }
    }
    const d = path.join(thuMuc, 'khoa', taiNguyen);
    try {
      fs.mkdirSync(d);
    } catch {
      continue;
    }
    const chu = {
      phien: don.phien,
      slug: don.slug,
      loai: don.loai,
      worktree: fs.realpathSync(don.worktree),
      cap_luc: new Date(nowMs).toISOString(),
      han_thue_den: new Date(nowMs + cfg.han_thue_phut[don.loai] * PHUT_MS).toISOString(),
      ...cuaKhe(cacMay, taiNguyen, don),
    };
    ghiJsonNguyenTu(path.join(d, 'chu.json'), chu);
    if (sk && TAI_NGUYEN_NANG.includes(taiNguyen)) batDauLuot(thuMuc, taiNguyen, chu, { sk, nguon: nhuCauCua(don.loai).nguon, commit: commitCua(io, chu.worktree), nowMs });
    // Lượt máy phụ: số đo sức khoẻ của máy chính không nói gì về nó — ghi lượt với các ô ấy rỗng.
    if (laKhePhu(taiNguyen)) batDauLuot(thuMuc, taiNguyen, chu, { sk: {}, nguon: null, commit: commitCua(io, chu.worktree), nowMs });
    fs.rmSync(don._tep, { force: true });
    ghiSuKien(thuMuc, { loai: 'cap', tai_nguyen: taiNguyen, phien: don.phien, slug: don.slug, don: don.loai, ...(laKhePhu(taiNguyen) ? { may: mayCua(taiNguyen).ten } : {}) });
  }
  // Dấu chờ ghi SAU lần thử không được (máy một đợt không đổi byte nào); nhịp không phải chờ khoá máy → gỡ dấu của đợt.
  // Dòng sổ `cho-may` chỉ ghi lúc dấu được TẠO: một dòng một quãng chờ.
  if (may.ap) {
    if (may.don) {
      const { moi } = ghiDauCho(thuMuc, { kho: cfg.goc_kho ?? null, xin_luc: may.don.xin_luc }, nowMs);
      if (moi) ghiSuKien(thuMuc, { loai: 'cho-may', ...may.don, can_phan: false });
    } else goDauCho(thuMuc);
  }
  // Lý do chờ đọc lại khoá merge SAU khi cấp: dãy vừa nhận merge ở nhịp này đã là đầu hàng, `dangGiu` đầu nhịp chưa biết.
  const conLai = docThuMucJson(thuMuc, 'xin', kiemDon);
  const dauHang = ghimDauHang ? dauHangGop({ dangGiu: { merge: docJson(path.join(thuMuc, 'khoa', 'merge', 'chu.json'), null) }, donXin: conLai, hangViec, thuTu }) : null;
  const lyDoCho = (d) => (ghimDauHang ? xetGhimDauHang({ don: d, dauHang, daGop }).ly_do : null) ?? vua({ loai: d.loai }).ly_do;
  const chuaToiLuotGop = (d) => ghimDauHang && !xetGhimDauHang({ don: d, dauHang, daGop }).duoc;
  return {
    hangCho: conLai.map((d) => ({ phien: d.phien, loai: d.loai, luc: d.luc, cho: lyDoCho(d) })),
    nangCho: conLai.filter((d) => LOAI_NANG.includes(d.loai)).filter((d) => !chuaToiLuotGop(d)).map((d) => ({ phien: d.phien, loai: d.loai, thieu: vua({ loai: d.loai }).ly_do })),
  };
}

// Đợt đứng thật (hồ sơ viec-cho-bao-dung, CH2): máy báo nặng, có đơn nặng chờ, mà không lượt nặng nào của đợt đang chạy —
// kéo dài quá `suc_khoe.dot_dung_phut` thì gọi giám sát MỘT lần, và việc còn đó tới khi hết đứng. Luật hẹp có chủ đích:
// diễn lại sổ mười đợt, bản hẹp gọi 4 lần đúng cả 4, bản rộng (không đòi máy báo nặng) gọi oan 8/8.
// Thuần: `cu` là quãng ở trạng thái nhịp trước, trả quãng mới hoặc null (không đứng). Đếm bằng khoảng giữa hai nhịp, mỗi
// khoảng nhiều nhất hai phút, nên máy ngủ giữa hai nhịp không thành «đứng».
const TRAN_DEM_DUNG_MS = 2 * PHUT_MS;
const laGio = (x) => typeof x === 'string' && Number.isFinite(Date.parse(x));
const quangHopLe = (q) => laGio(q?.tu) && Number.isFinite(q.dem_giay) && q.dem_giay >= 0 && (q.bao_luc == null || laGio(q.bao_luc));
export function xetDotDung(cu, { nowMs, nhipTruoc, nguongPhut, pha, choDatLai, giamTai, don, nangChay, dotKhacGiu }) {
  const lyDoMay = giamTai.length ? giamTai.join('; ') : don.find((d) => d.thieu)?.thieu;
  if (!lyDoMay) return null;
  if (pha !== 'dang-chay') return null;
  if (choDatLai) return null;
  if (nangChay) return null;
  if (dotKhacGiu) return null;
  if (don.length === 0) return null;
  const lyDo = `${lyDoMay} — đang chờ: ${don.map((d) => `${d.phien} ${d.loai}`).join(', ')}`;
  const cach = laGio(nhipTruoc) ? Math.max(0, nowMs - Date.parse(nhipTruoc)) : 0;
  const quang = quangHopLe(cu) ? cu : null;
  const demGiay = quang ? quang.dem_giay + Math.min(cach, TRAN_DEM_DUNG_MS) / GIAY_MS : 0;
  const nay = new Date(nowMs).toISOString();
  return { tu: quang?.tu ?? nay, dem_giay: demGiay, ly_do: lyDo, bao_luc: quang?.bao_luc ?? (demGiay * GIAY_MS >= nguongPhut * PHUT_MS ? nay : null) };
}

// PR đang mở + nhánh của từng dãy, dò lười và nhiều nhất một lần mỗi nhịp (hồ sơ ky-den-gop, hạng C). `song()` dò lại
// (xét chạm tệp cần số tươi); `gan()` dùng bản chụp trong trang-thai.json khi còn dưới một phút — chọn hàng kế chạy
// mỗi nhịp 5″, gọi gh mỗi nhịp là phí. Bản chụp mới (hoặc cũ giữ nguyên) ghi lại ở cuối nhịp cho `hang them` đọc.
const NHANH_MO_TUOI_MS = PHUT_MS;
function boNhanhMo(io, cfg, hangViec, chupCu, nowMs) {
  let nhanhDay = null;
  let daDoc = false;
  let tuoi = null;
  const layNhanhDay = () => {
    if (nhanhDay) return nhanhDay;
    nhanhDay = new Map();
    for (const d of hangViec.day) {
      let n = null;
      try {
        n = io.chay('git', ['-C', d.worktree, 'rev-parse', '--abbrev-ref', 'HEAD']).trim() || null;
      } catch {
        n = null;
      }
      nhanhDay.set(d.id, n === 'HEAD' ? null : n);
    }
    return nhanhDay;
  };
  const doc = () => {
    if (!daDoc) {
      tuoi = docNhanhMo(io, cfg);
      daDoc = true;
    }
    return tuoi;
  };
  // gh lỗi hẳn (không dò được PR nào) mà có bản chụp tốt đời trước → mọi bên đọc (xét chạm tệp lẫn chọn hàng kế) so
  // bằng bản chụp ấy, lời báo nêu tuổi; bản chụp tốt không bị bản dò hỏng ghi đè (gap-probe P0; S4-r1: nhịp có yêu cầu
  // chờ từng dò trước ở đường xét chạm tệp rồi trả bản rỗng cho lịch và ghi đè bản chụp tốt).
  const hongHan = (nm) => nm.loi && nm.theoNhanh.size === 0 && chupCu?.theo_nhanh && !chupCu.loi;
  const quaChup = (nm) => {
    if (!hongHan(nm)) return nm;
    const phut = Math.round((nowMs - Date.parse(chupCu.luc)) / PHUT_MS);
    return docChupNhanhMo(chupCu, `${nm.loi} — lịch so bằng bản chụp PR cũ ${phut}′ (${chupCu.luc})`);
  };
  return {
    song: () => quaChup(doc()),
    gan: () => (!daDoc && chupCu && nowMs - Date.parse(chupCu.luc) < NHANH_MO_TUOI_MS ? docChupNhanhMo(chupCu) : quaChup(doc())),
    nhanhDay: layNhanhDay,
    chup: () => (daDoc && !hongHan(tuoi) ? { ...chupNhanhMo(tuoi, new Date(nowMs).toISOString()), nhanh_day: Object.fromEntries(layNhanhDay()) } : chupCu ?? null),
  };
}

function xuLyYeuCau(thuMuc, cfg, hangViec, io, trangThaiCu, nowMs, bo) {
  const tatCa = docThuMucJson(thuMuc, 'yeu-cau', kiemYeuCau);
  const daBao = new Set(trangThaiCu.da_bao ?? []);
  const choXet = tatCa.filter((y) => !fs.existsSync(path.join(thuMuc, 'tra-loi', `${y._ten}.json`)) && !daBao.has(y._ten));
  if (choXet.length === 0) return [...daBao];
  const pThem = path.join(thuMuc, 'ranh-gioi-them.json');
  let nguCanh = {
    hangViec,
    ranhGioiThem: docJson(pThem, {}),
    nhanhChamTep: tepTheoNhanh(bo.song().theoNhanh),
    nhanhLoi: bo.song().loi,
    nhanhCua: (phien) => bo.nhanhDay().get(phien) ?? null,
    khoaCua: (phien) => CAC_TAI_NGUYEN.filter((tn) => docJson(path.join(thuMuc, 'khoa', tn, 'chu.json'))?.phien === phien),
    yeuCauGanDay: tatCa.filter((y) => nowMs - Date.parse(y.luc) < MOT_NGAY_MS).map((y) => ({ ...y, id: y._ten })),
    cua: docCua(cfg.goc_kho),
  };
  // Tên tệp tín hiệu mang tên đợt: mã yêu cầu `<dãy>-<số>` đếm lại từ 1 mỗi đợt, mà tệp ở cửa sống qua nhiều đợt.
  const tenDot = hangViec.dot || path.basename(thuMuc).replace(/^dieu-phoi-/, '');
  for (const y of choXet) {
    let kq = xetYeuCau({ ...y, id: y._ten }, nguCanh, cfg);
    const tenTep = `${tenDot}-${y._ten}`;
    if (kq.ket_qua === 'ghi') kq = chuyenVaoCua(nguCanh.cua, tenTep, y, kq);
    if (kq.ket_qua === 'can_phan') {
      ghiSuKien(thuMuc, { loai: 'yeu-cau', id: y._ten, phien: y.phien, kieu: y.loai, ...chanCua(y), ly_do: kq.ly_do, dich: kq.dich ?? 'giam-sat', can_phan: true });
      daBao.add(y._ten);
      continue;
    }
    ghiJsonNguyenTu(path.join(thuMuc, 'tra-loi', `${y._ten}.json`), { ...kq, luc: new Date(nowMs).toISOString() });
    if (y.loai === 'cham-tep' && kq.ket_qua === 'duyet') {
      const cu = nguCanh.ranhGioiThem;
      const moi = { ...cu, [y.phien]: [...new Set([...(cu[y.phien] ?? []), ...y.noi_dung.tep])] };
      ghiJsonNguyenTu(pThem, moi);
      nguCanh = { ...nguCanh, ranhGioiThem: moi };
    }
    ghiSuKien(thuMuc, { loai: 'yeu-cau', id: y._ten, phien: y.phien, kieu: y.loai, ...chanCua(y), ket_qua: kq.ket_qua });
  }
  return [...daBao];
}

function chonTaiNguyen(thuMuc, yc, tra) {
  const ten = tra.tai_nguyen ?? yc.noi_dung?.tai_nguyen;
  if (ten !== undefined) return { taiNguyen: ten };
  const dangGiu = CAC_TAI_NGUYEN.filter((tn) => docJson(path.join(thuMuc, 'khoa', tn, 'chu.json'))?.phien === yc.phien);
  if (dangGiu.length === 1) return { taiNguyen: dangGiu[0] };
  return { loi: dangGiu.length === 0 ? `${yc.phien} không còn giữ khoá nào` : `${yc.phien} giữ ${dangGiu.join(', ')} — tra-loi phải nêu tai_nguyen` };
}

function docTraLoi(thuMuc, ten) {
  const tep = `${ten}.json`;
  const nguon = path.join(thuMuc, 'tra-loi', tep);
  if (!fs.existsSync(nguon)) return null;
  try {
    return kiemTraLoi(JSON.parse(fs.readFileSync(nguon, 'utf8')));
  } catch (e) {
    const noiHong = path.join(thuMuc, 'tra-loi', 'hong');
    fs.mkdirSync(noiHong, { recursive: true });
    fs.renameSync(nguon, path.join(noiHong, tep));
    ghiSuKien(thuMuc, { loai: 'tra-loi-hong', tep, ly_do: `tra-loi/${tep}: ${e.message}`, can_phan: true });
    return null;
  }
}

function apGiaHan(thuMuc, nowMs, daBaoCu) {
  const daBao = new Set(daBaoCu);
  for (const y of docThuMucJson(thuMuc, 'yeu-cau', kiemYeuCau).filter((x) => x.loai === 'gia-han')) {
    const dau = `gia-han:${y._ten}`;
    if (daBao.has(dau)) continue;
    const tra = docTraLoi(thuMuc, y._ten);
    if (tra?.ket_qua !== 'duyet') continue;
    const bao = (ly_do) => {
      ghiSuKien(thuMuc, { loai: 'gia-han-khong-ap', id: y._ten, phien: y.phien, ly_do, can_phan: true });
      daBao.add(dau);
    };
    const { taiNguyen, loi } = chonTaiNguyen(thuMuc, y, tra);
    if (loi) {
      bao(loi);
      continue;
    }
    const pChu = path.join(thuMuc, 'khoa', String(taiNguyen), 'chu.json');
    const chu = CAC_TAI_NGUYEN.includes(taiNguyen) ? docJson(pChu) : null;
    if (!chu || chu.phien !== y.phien) {
      bao(`khoá ${taiNguyen} không còn do ${y.phien} giữ`);
      continue;
    }
    if (Date.parse(y.luc) < Date.parse(chu.cap_luc)) continue;
    if ((chu.gia_han_theo ?? []).includes(y._ten)) {
      daBao.add(dau);
      continue;
    }
    const phut = [tra.uoc_phut, y.noi_dung?.uoc_phut].find((v) => v !== undefined);
    if (!(Number.isFinite(phut) && phut > 0)) {
      bao('tra-loi duyệt nhưng không có số phút dương');
      continue;
    }
    const hanMoi = hanGiaHan({ hanCu: chu.han_thue_den, nowMs, phut });
    ghiJsonNguyenTu(pChu, { ...chu, han_thue_den: hanMoi, gia_han_theo: [...(chu.gia_han_theo ?? []), y._ten] });
    ghiSuKien(thuMuc, { loai: 'gia-han', tai_nguyen: taiNguyen, phien: y.phien, han_moi: hanMoi, theo_yeu_cau: y._ten });
    daBao.add(dau);
  }
  return [...daBao];
}

// Trạng thái hợp đồng «đã thông» (DP7 AC-4; hạt giống lõi chuyển nguyên, mục 4): hàng đi làn V kết ở `machine-cleared`,
// hàng reality đóng ở `da-cham-boi-thuc-te`. «Xong» cùng nghĩa với trang lộ trình — gói cài riêng nên không nạp
// được `classify` của kit; đây là bản chép có marker, ca DP7-04 tap-kit so nó với `classify` trên hồ sơ thật.
// <<<DA-THONG
export const DA_THONG = ['signed-off', 'machine-cleared', 'da-cham-boi-thuc-te'];
// DA-THONG>>>

// Chờ người có MỘT danh sách (DP7 AC-7): ngoài tệp `cho-nguoi/` do hook ghi, mỗi yêu cầu `can-nguoi` của thợ
// chưa có `tra-loi/` cũng là một lần chờ chủ kho — bảng đợt, `xem` và lệnh đếm cùng đọc danh sách này. Đọc
// không qua docThuMucJson: tệp hỏng đã do xuLyYeuCau chuyển vào `hong/` trong cùng nhịp.
function choNguoiYeuCau(thuMuc, lienKetCua) {
  const d = path.join(thuMuc, 'yeu-cau');
  if (!fs.existsSync(d)) return [];
  const ra = [];
  for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.json')).sort()) {
    if (fs.existsSync(path.join(thuMuc, 'tra-loi', f))) continue;
    let y;
    try {
      y = docJson(path.join(d, f));
    } catch {
      continue;
    }
    if (y?.loai !== 'can-nguoi' || typeof y.phien !== 'string') continue;
    const tin = typeof y.noi_dung?.cau_hoi === 'string' ? y.noi_dung.cau_hoi : JSON.stringify(y.noi_dung ?? {});
    ra.push({ phien: y.phien, loai: 'can-nguoi', tin, luc: y.luc, link: lienKetCua.get(y.phien) });
  }
  return ra;
}

export function tienDoCua(hangViec, cfg, io) {
  const td = new Map();
  for (const h of hangViec.hang) {
    let trenNhanhChinh = null;
    try {
      trenNhanhChinh = io.chay('git', ['show', `origin/${cfg.nhanh_chinh}:_acceptance/${h.slug}/contract.md`]);
    } catch {
      trenNhanhChinh = null;
    }
    if (daGopTrenNhanhChinh(trenNhanhChinh)) {
      td.set(h.slug, 'gop');
      continue;
    }
    const day = hangViec.day.find((d) => d.id === h.day);
    const p = day ? path.join(day.worktree, '_acceptance', h.slug, 'contract.md') : null;
    const st = p && fs.existsSync(p) ? trangThaiHopDong(fs.readFileSync(p, 'utf8')) : null;
    td.set(h.slug, st === null ? 'chua' : DA_THONG.includes(st) ? 'ky' : 'dang');
  }
  return td;
}

// Hồ sơ hang-cho-hang-may-kia-tu-vao (NM1): «sau» trỏ hàng NGOÀI đợt — tra tiến độ trên nhánh chính bằng cùng phép đọc
// của hàng trong đợt (`daGopTrenNhanhChinh`). Trả Map<tham chiếu, 'gop' | 'chua'>; vắng khỏi bảng = không có ở đâu (cờ
// vàng như cũ). Thứ tự tra: slug có hồ sơ trên nhánh chính → mã mà ĐÚNG MỘT ô trên nhánh chính mang `lo_trinh_ma` (phủ
// mọi lộ trình của kho) → mã trong lộ trình nguồn hàng của đợt. Ô quyết kill/park hay đã lưu kho → vắng (hàng trên sẽ
// không gộp; giữ cờ cho giám sát thấy). Không tham chiếu ngoài nào → không lệnh nào chạy, bảng rỗng: đợt không khai «sau»
// ra ngoài không đổi byte. Tham chiếu ngoài mẫu mã/slug không bao giờ vào đối số git. `hoSo` (tuỳ chọn): bảng nhận tên hồ sơ
// mà mỗi tham chiếu trỏ tới, cho bên đọc cần chính hồ sơ ấy.
const MAU_THAM_CHIEU = /^[A-Za-z0-9][A-Za-z0-9_.-]*$/;
const oDaDong = (text) => /^decision:\s*(kill|park)\s*(#.*)?$/m.test(text) || /^stage:\s*archived\s*(#.*)?$/m.test(text);
export function tienDoNgoai(hangViec, cfg, io, tienDo, hoSo = null) {
  const trongDot = new Set(hangViec.hang.flatMap((h) => [h.ma, h.slug].filter((x) => typeof x === 'string')));
  const thamChieu = new Set();
  for (const h of hangViec.hang) {
    if (tienDo.get(h.slug) === 'gop') continue;
    for (const ref of h.sau ?? []) {
      if (typeof ref !== 'string') continue;
      if (!trongDot.has(ref)) thamChieu.add(ref);
    }
  }
  const ra = new Map();
  if (thamChieu.size === 0) return ra;
  const coLoTrinh = Array.isArray(cfg.nguon_hang) && typeof cfg.goc_kho === 'string';
  const nc = `origin/${cfg.nhanh_chinh}`;
  const doc = (p) => {
    try {
      return io.chay('git', ['show', `${nc}:${p}`]);
    } catch {
      return null;
    }
  };
  // 'gop' | 'chua' | null (hàng đã đóng) | undefined (không có hồ sơ nào trên nhánh chính).
  const traSlug = (slug) => {
    const hd = doc(`_acceptance/${slug}/contract.md`);
    if (daGopTrenNhanhChinh(hd)) return 'gop';
    const o = doc(`_acceptance/${slug}/opportunity.md`);
    if (typeof o === 'string' && oDaDong(o)) return null;
    return hd !== null || o !== null ? 'chua' : undefined;
  };
  const slugTheoO = (ma) => {
    let out = '';
    try {
      out = io.chay('git', ['grep', '-l', '-E', `^lo_trinh_ma:[[:space:]]*${ma.replace(/\./g, '\\.')}[[:space:]]*(#.*)?$`, nc, '--', '_acceptance/*/opportunity.md']);
    } catch {
      return null;
    }
    const ung = [...new Set(String(out).split('\n').map((d) => d.match(/:_acceptance\/([^/]+)\/opportunity\.md$/)?.[1]).filter(Boolean))];
    return ung.length === 1 ? ung[0] : null;
  };
  const traMot = (ref) => {
    if (!MAU_THAM_CHIEU.test(ref)) return null;
    const s = traSlug(ref);
    if (s !== undefined) return s;
    const quaO = slugTheoO(ref);
    if (quaO) hoSo?.set(ref, quaO);
    if (quaO) return traSlug(quaO) ?? null;
    const lt = coLoTrinh ? timHangLoTrinh(cfg.goc_kho, cfg.nguon_hang, ref) : null;
    if (lt?.slug) {
      hoSo?.set(ref, lt.slug);
      const s2 = traSlug(lt.slug);
      return s2 === undefined ? 'chua' : s2;
    }
    return null;
  };
  for (const ref of thamChieu) {
    const td = traMot(ref);
    if (td) ra.set(ref, td);
  }
  return ra;
}

// Hồ sơ pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh (NM8): mục chờ người bấm gộp `cho-nguoi/gop-<số PR>.json` (khuôn và hàm
// ghi ở gop.mjs, nạp lười — gop.mjs nạp tĩnh bộ phát lịch). Mỗi nhịp, trước khi đọc `cho-nguoi/`:
// 1. rà mục đang có bằng `gh pr view`: MERGED/CLOSED → gỡ; OPEN mà đầu PR khác `sha` của mục → tính lại vùng cấm trên đầu
//    mới: còn chạm thì đè (giữ `luc`, tin nêu đầu cũ), hết chạm thì gỡ; đọc lỗi hay câu trả lời lạ → giữ nguyên byte;
// 2. hàng ở tiến độ `ky` chưa có mục: nhánh của worktree dãy → PR mở của nhánh → vùng cấm → chạm thì ghi `nguon: phat-lich`.
//    Chỉ ghi MỚI khi PR đã tới bước được gộp (AC-6): đợt bật tự gộp (`auto_merge`, như hai lối gộp của giám sát — đợt tắt
//    không sinh mục cho PR nào), khoá merge không ai giữ (thư mục khoá có mặt là bận — cùng phép `mkdir` của hai lối gộp ấy;
//    bận thì không hỏi gh), và CI trên đầu PR xanh theo `ciXanh` — bộ xét CI của `xetGop`, đọc `statusCheckRollup` trong
//    CHÍNH lời gọi `gh pr list --head`. Không đủ → bỏ hàng ở nhịp này. Mục đã có thì chỉ rà theo bước 1.
// Lỗi ở một hàng hay một mục chỉ bỏ nó ở nhịp này. Không hàng `ky` và không mục → không lời gọi nào. Khoá s4 đang giữ thì
// không lấy nhánh chính (cùng luật với vòng fetch của `taoVong`): chỉ gỡ mục của PR đã gộp/đóng, phần còn lại chờ nhịp sau.
// Nhịp hãm (lượt chấm 1 đo: hàng đã ký chờ gộp nhiều giờ tốn ≈720 lời gọi gh và 720 lần fetch mỗi giờ): bộ nhớ trong tiến
// trình, khoá theo thư mục đợt — không ghi gì vào thư mục đợt. Mỗi mục: `gh pr view` tối đa một lần mỗi `HAM_BAM_GOP_MS`;
// mỗi hàng `ky` chưa có mục: `gh pr list --head` cũng vậy; tệp vùng cấm nhớ theo (hàng, đầu PR) — cùng đầu không lấy nhánh
// chính lại, đầu đổi thì tính lại. Mốc hãm đặt lúc GỌI (cả khi lời gọi lỗi: gh lỗi mỗi 5″ cũng ăn hạn mức). Nhịp đầu của
// tiến trình (bộ nhớ rỗng) chạy đủ.
const MUC_BAM_GOP = /^gop-(\d+)\.json$/;
const HAM_BAM_GOP_MS = PHUT_MS;
const BO_NHO_BAM_GOP = new Map();
function boNhoBamGop(thuMuc) {
  if (!BO_NHO_BAM_GOP.has(thuMuc)) BO_NHO_BAM_GOP.set(thuMuc, { view: new Map(), list: new Map(), cam: new Map() });
  return BO_NHO_BAM_GOP.get(thuMuc);
}
// Đến lượt gọi `khoa` trong `moc` chưa: chưa gọi bao giờ, hay lần trước đã quá `HAM_BAM_GOP_MS` → đặt mốc, trả true.
function denLuot(moc, khoa, nowMs) {
  const truoc = moc.get(khoa);
  if (truoc !== undefined && nowMs - truoc < HAM_BAM_GOP_MS) return false;
  moc.set(khoa, nowMs);
  return true;
}
async function xetMucBamGop(thuMuc, cfg, hangViec, tienDo, io, nowMs) {
  const dCho = path.join(thuMuc, 'cho-nguoi');
  const tenMuc = fs.existsSync(dCho) ? fs.readdirSync(dCho).filter((f) => MUC_BAM_GOP.test(f)).sort() : [];
  const hangKy = hangViec.hang.filter((h) => tienDo.get(h.slug) === 'ky');
  const ghiMoi = docPha(thuMuc).auto_merge === true;
  if (!tenMuc.length && !(ghiMoi && hangKy.length)) return;
  const { ciXanh, ghiMucBamGop, goMucBamGop, tepCamCuaPr } = await import('./gop.mjs');
  const nhanh = cfg.nhanh_chinh;
  const duocLay = !fs.existsSync(path.join(thuMuc, 'khoa', 's4', 'chu.json'));
  const nho = boNhoBamGop(thuMuc);
  // Tệp vùng cấm của đầu `sha` thuộc hàng `slug`: nhớ một bản cho mỗi đầu đang thấy; hàng null (lối ngoài hàng) không nhớ.
  const camCua = (slug, sha) => {
    const cu = slug === null ? undefined : nho.cam.get(slug)?.get(sha);
    if (cu) return cu;
    const tepCam = tepCamCuaPr(io, { sha, nhanh });
    if (slug !== null) nho.cam.set(slug, new Map([...(nho.cam.get(slug) ?? []), [sha, tepCam]]));
    return tepCam;
  };
  const prCon = new Set(tenMuc.map((f) => Number(MUC_BAM_GOP.exec(f)[1])));
  for (const pr of nho.view.keys()) if (!prCon.has(pr)) nho.view.delete(pr);
  const hangCoMuc = new Set();
  for (const f of tenMuc) {
    const pr = Number(MUC_BAM_GOP.exec(f)[1]);
    let muc;
    try {
      muc = docJson(path.join(dCho, f));
    } catch {
      continue;
    }
    if (typeof muc?.hang === 'string') hangCoMuc.add(muc.hang);
    if (!denLuot(nho.view, pr, nowMs)) continue;
    try {
      const v = JSON.parse(io.chay('gh', ['pr', 'view', String(pr), '--json', 'state,headRefOid']));
      if (v?.state === 'MERGED' || v?.state === 'CLOSED') {
        goMucBamGop(thuMuc, pr); // PR đã vào nhánh chính hay đã đóng
        continue;
      }
      if (v?.state !== 'OPEN' || typeof v.headRefOid !== 'string' || v.headRefOid === muc.sha || !duocLay) continue;
      const tepCam = camCua(typeof muc.hang === 'string' ? muc.hang : null, v.headRefOid);
      if (tepCam.length) ghiMucBamGop(thuMuc, { pr, sha: v.headRefOid, tepCam, hang: muc.hang ?? null, nguon: muc.nguon ?? 'phat-lich' });
      else goMucBamGop(thuMuc, pr);
    } catch {
      // đọc lỗi hay câu trả lời lạ: giữ mục nguyên byte
    }
  }
  if (!duocLay || !ghiMoi) return;
  const slugKy = new Set(hangKy.map((h) => h.slug));
  for (const m of [nho.list, nho.cam]) for (const slug of m.keys()) if (!slugKy.has(slug)) m.delete(slug);
  for (const h of hangKy) {
    if (hangCoMuc.has(h.slug)) continue;
    const day = hangViec.day.find((d) => d.id === h.day);
    if (!day?.worktree) continue;
    if (fs.existsSync(path.join(thuMuc, 'khoa', 'merge'))) continue; // khoá merge đang có người giữ
    if (!denLuot(nho.list, h.slug, nowMs)) continue;
    try {
      const nhanhDay = io.chay('git', ['-C', day.worktree, 'rev-parse', '--abbrev-ref', 'HEAD']).trim();
      if (!nhanhDay || nhanhDay === 'HEAD') continue;
      const ds = JSON.parse(io.chay('gh', ['pr', 'list', '--head', nhanhDay, '--state', 'open', '--json', 'number,headRefOid,statusCheckRollup']));
      if (!Array.isArray(ds)) continue;
      // Chỉ giữ bản nhớ của các đầu PR mở đang thấy: đầu cũ của hàng rơi khỏi bộ nhớ.
      const dauMo = new Set(ds.map((p) => p?.headRefOid));
      const camHang = nho.cam.get(h.slug);
      if (camHang) for (const sha of camHang.keys()) if (!dauMo.has(sha)) camHang.delete(sha);
      for (const p of ds) {
        if (!Number.isInteger(p?.number) || typeof p.headRefOid !== 'string') continue;
        if (!ciXanh(p.statusCheckRollup).xanh) continue;
        const tepCam = camCua(h.slug, p.headRefOid);
        if (tepCam.length) ghiMucBamGop(thuMuc, { pr: p.number, sha: p.headRefOid, tepCam, hang: h.slug, nguon: 'phat-lich' });
      }
    } catch {
      // đọc lỗi ở một hàng: bỏ hàng ở nhịp này — không ghi, không ném
    }
  }
}

const KHONG_GOI_GIAM_SAT = new Set(['can-nguoi', 'bam-gop']);

// Sự kiện cho lệnh đếm (T14): một `hang-gop` khi một hàng lần đầu sang gộp, một `cho-nguoi` khi một tệp
// chờ người mới xuất hiện. Sổ đánh dấu nằm trong trang-thai.json; đợt nâng từ bộ phát lịch cũ (đã có
// trang-thai mà chưa có sổ) nạp im lặng những gì đang có, để lần nâng không đếm vống.
// Hồ sơ ky-den-gop: `hang-gop` mang thêm số đo ký → gộp đọc từ nhánh chính (`soDoGop`) — lệnh đếm trừ hai giờ đó.
function suKienDem(thuMuc, cu, tienDo, hangViec, choNguoi, day, io = null, cfg = null) {
  const nangCap = cu.nhip_cuoi !== undefined;
  const gopCu = new Set(cu.gop_da_bao ?? []);
  const gopIm = nangCap && cu.gop_da_bao === undefined;
  const gopMoi = [...gopCu];
  for (const h of hangViec.hang) {
    if (tienDo.get(h.slug) !== 'gop' || gopCu.has(h.slug)) continue;
    gopMoi.push(h.slug);
    if (!gopIm) ghiSuKien(thuMuc, { loai: 'hang-gop', hang: h.slug, ma: h.ma ?? null, phien: h.day, ...(io && cfg ? soDoGop(io, cfg, h.slug, DA_THONG) : {}) });
  }
  const choCu = new Set(cu.cho_nguoi_da_bao ?? []);
  const choIm = nangCap && cu.cho_nguoi_da_bao === undefined;
  const hangCua = new Map(day.map((d) => [d.id, d.hang]));
  const choMoi = [];
  for (const c of choNguoi) {
    const khoa = `${c.phien}|${c.luc}`;
    choMoi.push(khoa);
    if (!choCu.has(khoa) && !choIm) {
      ghiSuKien(thuMuc, {
        loai: 'cho-nguoi',
        phien: c.phien,
        hang: hangCua.get(c.phien) ?? null,
        // Thợ chờ người là việc của giám sát: Monitor lọc can_phan (design DP6 §4 C2).
        can_phan: true,
        loai_cho: c.loai ?? null,
        tin: String(c.tin ?? '').slice(0, 200),
        // Trừ hai loại: câu cần-người đã gọi bằng dòng `yeu-cau` của nó; nút gộp chỉ chủ kho bấm được (viec-cho-bao-dung).
        ...(KHONG_GOI_GIAM_SAT.has(c.loai) ? { can_phan: false } : {}),
      });
    }
  }
  return { gop_da_bao: gopMoi, cho_nguoi_da_bao: choMoi };
}

// Khoá cấp quá 10′ mà worktree giữ khoá không có nhịp sống nào kể từ lúc cấp (spec workflow §5.1): lệnh
// nền chờ khoá của thợ đã chết theo app. Một sự kiện mỗi lần cấp; đợt chưa có thư mục `song/` (hook bản
// cũ) thì im. Nhịp nối theo worktree, không theo phiên giữ (design DP3 §3 chỗ chọn 1 — giới hạn đã khai).
// DP8 (#301 điểm 8, design chỗ chọn 3): khoá còn sống khi nhịp KHOÁ (`khoa/<tn>/nhip`, do `chamNhip` hay lệnh bọc
// `giu-nhip.mjs` ghi) có từ lúc cấp; thôi chạm nhịp thì hạn thuê thu hồi như mọi khoá. DP10 (đợt thật 13/10: giám sát
// nhả nhầm khoá đang chạy): luật áp cho MỌI người giữ — việc nền ngoài dãy (kiểm chéo đêm, không bao giờ có nhịp
// phiên) và cả dãy chờ một lượt dài chạy qua `giu-nhip.mjs` như LUAT.md dặn (không lời gọi công cụ nào nên không có
// nhịp phiên). `chamNhip` chỉ chạm khoá mà cwd nằm trong `chu.worktree`, nên lệnh bọc còn sót của người giữ cũ không
// làm sống khoá của người giữ mới.
const viecNenGiuNhip = (thuMuc, tn, chu) => {
  try {
    return fs.statSync(path.join(thuMuc, 'khoa', tn, 'nhip')).mtimeMs >= Date.parse(chu.cap_luc);
  } catch {
    return false;
  }
};

function baoKhoaKhongNhip(thuMuc, cu, nowMs) {
  const daBao = new Set(cu.khoa_khong_nhip_da_bao ?? []);
  const conGiu = [];
  if (!coThuMucSong(thuMuc)) return conGiu;
  for (const tn of CAC_TAI_NGUYEN) {
    const chu = docJson(path.join(thuMuc, 'khoa', tn, 'chu.json'));
    if (!chu?.cap_luc || !chu.worktree) continue;
    const khoa = `${tn}@${chu.cap_luc}`;
    if (daBao.has(khoa)) {
      conGiu.push(khoa);
      continue;
    }
    if (nowMs - Date.parse(chu.cap_luc) < NGUONG_SONG_MS) continue;
    const nhip = nhipMoiNhatCua(thuMuc, chu.worktree);
    if (nhip && Date.parse(nhip.luc) >= Date.parse(chu.cap_luc)) continue;
    if (viecNenGiuNhip(thuMuc, tn, chu)) continue;
    ghiSuKien(thuMuc, { loai: 'khoa-khong-nhip', tai_nguyen: tn, phien: chu.phien, ly_do: `khoá cấp lúc ${chu.cap_luc}, không có nhịp sống của ${chu.worktree} hay nhịp khoá ${tn} từ đó`, can_phan: true });
    conGiu.push(khoa);
  }
  return conGiu;
}

// `gocKho` (B1): quyết của từng hàng đọc lại mỗi nhịp — ô của hàng chờ nhận chữ build SAU `mo` (bước 4 của mo-dot).
// Chỉ đợt mở từ gói truyền `gocKho`: ở đó thẻ khởi tạo đã hỏi build cho từng hàng. Đợt dựng tay và đợt cũ (khuôn
// 07/10: mọi hàng mang mã, không ô nào) giữ lối cũ — Cổng Đáng của chúng ở S0 của thợ (khối TRONG-DOT).
// Lịch biết tệp (hồ sơ ky-den-gop, hạng C): `bo` (boNhanhMo) cho tệp PR đang mở và nhánh mỗi dãy. Hàng bỏ qua vì
// trùng một hàng của đợt → ghi `sau` (themSau, một sự kiện `doi-ke-hoach`); trùng PR ngoài đợt → giữ hàng, một sự
// kiện `trung-tep` mỗi cặp hàng–nhánh; hàng giao đi mà không khai vùng tệp → một sự kiện `ranh-gioi-vang` mỗi hàng;
// không dò được PR → một sự kiện `trung-tep-mu` mỗi lỗi, lịch vẫn so phần hàng của đợt. Sổ đánh dấu ở trang-thai.json.
function capNhatHangKe(thuMuc, hangViec, tienDo, gocKho = null, bo = null, cu = {}, ngoai = null) {
  const ketQua = [];
  const quyet = gocKho ? bangQuyet(gocKho, hangViec) : null;
  const keCua = new Map();
  for (const d of hangViec.day) {
    const t = docJson(path.join(thuMuc, 'tiep', `${d.id}.json`), null);
    if (t?.hang) keCua.set(d.id, t.hang);
  }
  const daBao = { trung_pr_da_bao: new Set(cu.trung_pr_da_bao ?? []), ranh_gioi_vang_da_bao: new Set(cu.ranh_gioi_vang_da_bao ?? []), trung_mu_da_bao: new Set(cu.trung_mu_da_bao ?? []) };
  const baoMot = (so, khoa, suKien) => {
    if (daBao[so].has(khoa)) return;
    daBao[so].add(khoa);
    ghiSuKien(thuMuc, suKien);
  };
  const trung = bo
    ? (h) => {
        const nm = bo.gan();
        if (nm.loi) baoMot('trung_mu_da_bao', nm.loi.split(' — ')[0], { loai: 'trung-tep-mu', ly_do: nm.loi, can_phan: false });
        return xetTrungTep(h, { hangViec, tienDo, keCua, nhanhMo: nm, nhanhCuaDay: bo.nhanhDay() });
      }
    : null;
  for (const day of hangViec.day) {
    const ke = chonHangKe(hangViec, day.id, tienDo, quyet, trung, ngoai);
    if (ke.hang) keCua.set(day.id, ke.hang);
    else keCua.delete(day.id);
    for (const b of ke.trung ?? []) {
      const voiHang = b.voi.filter((t) => t.voi === 'hang');
      if (voiHang.length && themSau(thuMuc, b.hang, day.id, voiHang).doi) {
        const h = hangViec.hang.find((x) => x.slug === b.hang && x.day === day.id);
        if (h) h.sau = [...new Set([...(h.sau ?? []), ...voiHang.map((t) => t.khoa)])];
      }
      for (const t of b.voi.filter((x) => x.voi === 'pr')) baoMot('trung_pr_da_bao', `${b.hang}|${t.nhanh}`, { loai: 'trung-tep', hang: b.hang, phien: day.id, voi: 'pr', nhanh: t.nhanh, tep: t.tep.slice(0, 20) });
    }
    const chon = ke.moi ? hangViec.hang.find((x) => x.slug === ke.hang && x.day === day.id) : null;
    if (bo && chon && !(chon.ranh_gioi ?? []).length) baoMot('ranh_gioi_vang_da_bao', chon.slug, { loai: 'ranh-gioi-vang', hang: chon.slug, phien: day.id, ly_do: 'hàng không khai ranh_gioi — lịch không so được tệp', can_phan: false });
    const p = path.join(thuMuc, 'tiep', `${day.id}.json`);
    const cuTiep = docJson(p, null);
    if (JSON.stringify(cuTiep?.ke ?? null) !== JSON.stringify(ke)) {
      ghiJsonNguyenTu(p, { phien: day.id, ...ke, ke });
      ghiSuKien(thuMuc, { loai: 'hang-ke', phien: day.id, ...ke });
    }
    ketQua.push({ id: day.id, link: day.link, hang: ke.hang, tien_do: ke.hang ? tienDo.get(ke.hang) : ke.xong ? 'xong' : 'cho', cho: ke.cho ?? null });
  }
  return { day: ketQua, so: Object.fromEntries(Object.entries(daBao).map(([k, v]) => [k, [...v]])) };
}

// `taiLuc`: giờ lần tải origin thành công gần nhất mà vòng biết; vắng thì giữ giờ đã ghi (hồ sơ gio-gop-ca-dot).
export async function motNhip(thuMuc, io, { taiLuc = null } = {}) {
  const nowMs = io.nowMs();
  const cfg = docCauHinh(thuMuc);
  const hangViec = docHangViec(thuMuc);
  const pTrangThai = path.join(thuMuc, 'trang-thai.json');
  const cu = docJson(pTrangThai, {});

  const doc = (cmd, args) => {
    try {
      return io.chay(cmd, args);
    } catch {
      return '';
    }
  };
  const mauSwapin = { luc: nowMs, ...docVmStat(doc('vm_stat', [])) };
  const sucKhoe = danhGiaSucKhoe(
    {
      swap: docSwap(io.chay('sysctl', ['vm.swapusage'])),
      apLuc: docApLuc(io.chay('sysctl', ['-n', 'kern.memorystatus_vm_pressure_level'])),
      load: docLoad(io.chay('sysctl', ['-n', 'vm.loadavg'])),
      rssLonNhat: docRssLonNhat(io.chay('ps', ['-axo', 'rss=,comm='])),
      mucTrong: docMucTrong(doc('sysctl', ['-n', 'kern.memorystatus_level'])),
      ramGb: docRamGb(doc('sysctl', ['-n', 'hw.memsize'])),
      tocDo: tocDoSwapinMbPhut(cu.mau_swapin ?? null, mauSwapin),
    },
    cfg,
  );
  const soDo = docSoDo(thuMuc);
  const kho = cfg.goc_kho ?? null;
  if (sucKhoe.giamTai && cu.trang_thai !== 'giam-tai') ghiSuKien(thuMuc, { loai: 'giam-tai', ly_do: sucKhoe.lyDo, can_phan: false });
  if (!sucKhoe.giamTai && cu.trang_thai === 'giam-tai') ghiSuKien(thuMuc, { loai: 'het-giam-tai' });
  if (sucKhoe.canNguoi && cu.can_nguoi !== sucKhoe.canNguoi) ghiSuKien(thuMuc, { loai: 'can-nguoi', tin: sucKhoe.canNguoi, dich: 'owner', can_phan: true });

  const bo = boNhanhMo(io, cfg, hangViec, cu.nhanh_mo ?? null, nowMs);
  const daBao = apGiaHan(thuMuc, nowMs, xuLyYeuCau(thuMuc, cfg, hangViec, io, cu, nowMs, bo));
  const tienDo = tienDoCua(hangViec, cfg, io);
  const ngoai = tienDoNgoai(hangViec, cfg, io, tienDo);
  const dangGiu = xuLyKhoa(thuMuc, cfg, nowMs, slugVuaGop(cu, tienDo));
  dongLuotDaXong(thuMuc, dangGiu, { kho, nowMs });
  const dk = docPha(thuMuc);
  // DP4: xét hạn mức TRƯỚC khi cấp — chạm ngưỡng có thể đưa đợt vào bàn giao hay chờ đặt lại ngay nhịp này.
  const hm = xetHanMucNhip(thuMuc, { cfg, cu, nowMs, pha: dk.pha });
  let pha = hm.vao_ban_giao ? docPha(thuMuc).pha : dk.pha;
  // DP4: đang bàn giao → dựng ban-giao.json khi đủ điều kiện, đồng hồ chờ ở đây vì bộ phát lịch không tốn hạn mức.
  if (pha === 'dang-ban-giao') pha = buocBanGiao(thuMuc, { nowMs }).pha;
  const may = { ap: Boolean(dk.nguon_goi), cho: null };
  if (may.ap && !dangGiu.s4) nhaMay(thuMuc);
  // Hạt giống may-cham-phu: khe phụ của đợt đã nhả (hay bị thu hồi) → nhả khoá máy phụ, như khoá s4 cấp máy ở dòng trên.
  // Nhiều máy (hạt giống nhieu-may-phu): mỗi khe nhả riêng khoá máy của nó.
  for (const m of docCacMayPhu(cfg)) if (!dangGiu[m.khe]) nhaMay(thuMuc, khoaMayPhu(m.ten));
  const daGop = new Set([...tienDo].filter(([, td]) => td === 'gop').map(([slug]) => slug));
  const { hangCho, nangCho } = capPhat(thuMuc, cfg, hangViec, dangGiu, sucKhoe.giamTai, nowMs, pha, may, hm.cho_dat_lai, sucKhoe, io, soDo, daGop);
  const giuNang = TAI_NGUYEN_NANG.filter((tn) => fs.existsSync(path.join(thuMuc, 'khoa', tn, 'chu.json')));
  for (const tn of giuNang) capNhatLuot(thuMuc, tn, { sk: sucKhoe, nowMs, cfg, chong: giuNang.length > 1 });
  const chuMay = may.ap ? chuMaySong() : null;
  const dotDung = xetDotDung(cu.dot_dung, {
    nowMs,
    nhipTruoc: cu.nhip_cuoi,
    nguongPhut: nguongSucKhoe(cfg).dot_dung_phut,
    pha,
    choDatLai: hm.cho_dat_lai,
    giamTai: sucKhoe.giamTai ? sucKhoe.lyDo : [],
    don: nangCho,
    nangChay: [...TAI_NGUYEN_NANG, ...CAC_KHE_PHU].some((tn) => fs.existsSync(path.join(thuMuc, 'khoa', tn, 'chu.json'))),
    dotKhacGiu: Boolean(chuMay && chuMay.dot !== fs.realpathSync(thuMuc)),
  });
  if (dotDung?.bao_luc && dotDung.bao_luc !== cu.dot_dung?.bao_luc) ghiSuKien(thuMuc, { loai: 'dot-dung', tu: dotDung.tu, ly_do: dotDung.ly_do, can_phan: true });
  const thieuChoCu = new Set(cu.thieu_cho_da_bao ?? []);
  const thieuCho = hangCho.filter((h) => h.cho).map((h) => ({ ...h, khoa: `${h.phien}-${h.loai}` }));
  for (const h of thieuCho) {
    if (!thieuChoCu.has(h.khoa)) ghiSuKien(thuMuc, { loai: 'thieu-cho', phien: h.phien, don: h.loai, ly_do: h.cho, can_phan: false });
  }
  const chuaHieuChuan = LOAI_NANG.filter((loai) => nhuCau({ kho, loai, cfg, so: soDo }).nguon === 'chua');
  const { day, so: soTrung } = capNhatHangKe(thuMuc, hangViec, tienDo, dk.nguon_goi ? cfg.goc_kho : null, bo, cu, ngoai);
  await xetMucBamGop(thuMuc, cfg, hangViec, tienDo, io, nowMs);
  const lienKetCua = new Map(hangViec.day.map((d) => [d.id, d.link]));
  const choNguoi = [
    ...docThuMucJson(thuMuc, 'cho-nguoi').map(({ phien, loai, tin, luc }) => ({ phien, loai, tin, luc, link: lienKetCua.get(phien) })),
    ...choNguoiYeuCau(thuMuc, lienKetCua),
  ];
  const khoa = CAC_TAI_NGUYEN.flatMap((tn) => {
    const chu = docJson(path.join(thuMuc, 'khoa', tn, 'chu.json'));
    return chu ? [{ tai_nguyen: tn, phien: chu.phien, han_thue_den: chu.han_thue_den }] : [];
  });

  const dem = suKienDem(thuMuc, cu, tienDo, hangViec, choNguoi, day, io, cfg);
  const khoaKhongNhip = baoKhoaKhongNhip(thuMuc, cu, nowMs);
  const tai = taiLuc ?? cu.tai_luc ?? null;
  const tt = {
    dot: hangViec.dot,
    pha,
    trang_thai: sucKhoe.giamTai ? 'giam-tai' : 'dang-chay',
    nhip_cuoi: new Date(nowMs).toISOString(),
    suc_khoe: sucKhoe,
    can_nguoi: sucKhoe.canNguoi,
    mau_swapin: mauSwapin,
    thieu_cho_da_bao: thieuCho.map((h) => h.khoa),
    chua_hieu_chuan: chuaHieuChuan,
    day,
    khoa,
    hang_cho: hangCho,
    cho_nguoi: choNguoi,
    da_bao: daBao,
    cho_may: may.cho,
    ...dem,
    ...soTrung,
    nhanh_mo: bo.chup(),
    ...(tai ? { tai_luc: tai } : {}),
    khoa_khong_nhip_da_bao: khoaKhongNhip,
    ...(dotDung ? { dot_dung: dotDung } : {}),
    ...(hm.trang_thai ? { han_muc: hm.trang_thai, han_muc_da_bao: hm.da_bao } : {}),
    ...(hm.cho_dat_lai ? { cho_dat_lai: hm.cho_dat_lai } : {}),
  };
  ghiJsonNguyenTu(pTrangThai, tt);
  fs.writeFileSync(path.join(thuMuc, 'bang.html'), veBang(tt, { nhom: cfg.goc_kho ? docNhomKeHoach(cfg.goc_kho) : new Map(), hangViec }));
}

export function giuPid(thuMuc) {
  const p = path.join(thuMuc, 'phat-lich.pid');
  const cu = Number(fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : 0);
  if (cu && cu !== process.pid) {
    try {
      process.kill(cu, 0);
      return false;
    } catch {
    }
  }
  fs.writeFileSync(p, String(process.pid));
  return true;
}

const IO_THAT = {
  nowMs: () => Date.now(),
  chay: (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'], timeout: NHIP.lenhNgoaiMs, ...opts }),
};

export function taoVong(thuMuc, io, dongHo = () => Date.now()) {
  const BAO_LAI_MS = NHIP.baoLaiMs;
  let lanFetch = -Infinity;
  let daBoFetch = false;
  let taiLuc = null;
  const daBao = new Map();
  const bao = (loai, ly_do) => {
    const cu = daBao.get(loai);
    if (cu && cu.ly_do === ly_do && dongHo() - cu.luc < BAO_LAI_MS) return;
    daBao.set(loai, { ly_do, luc: dongHo() });
    ghiSuKien(thuMuc, { loai, ly_do, can_phan: true });
  };
  return async () => {
    if (!loiCon()) {
      bao('loi-vang', `lõi vắng: ${DAY_LOI} — chạy lại \`chay\` để chép lõi mới`);
      return;
    }
    if (dongHo() - lanFetch > NHIP.fetchMs) {
      // Khoá s4 đang giữ: một lượt chấm đang so với origin/<nhánh chính> — fetch lúc này dời mốc giữa
      // lượt. Bỏ lượt fetch (không đặt lại lanFetch, nên khoá trống là fetch ngay nhịp kế).
      // Ghi sự kiện một lần cho mỗi quãng giữ khoá, không mỗi nhịp.
      if (fs.existsSync(path.join(thuMuc, 'khoa', 's4', 'chu.json'))) {
        if (!daBoFetch) ghiSuKien(thuMuc, { loai: 'bo-fetch', ly_do: 'khoá s4 đang giữ' });
        daBoFetch = true;
      } else {
        daBoFetch = false;
        lanFetch = dongHo();
        try {
          io.chay('git', ['fetch', '-q', 'origin']);
          taiLuc = new Date(dongHo()).toISOString();
        } catch (e) {
          bao('fetch-loi', e.message);
        }
      }
    }
    try {
      await motNhip(thuMuc, io, { taiLuc });
    } catch (e) {
      bao('loi-nhip', e.message);
    }
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1])) {
  const thuMuc = fs.realpathSync(process.argv[2]);
  if (!giuPid(thuMuc)) {
    process.stderr.write(`phat-lich: đã có bộ phát lịch đang chạy cho ${thuMuc}\n`);
    process.exit(3);
  }
  let cfg;
  try {
    cfg = docCauHinh(thuMuc, { canGocKho: true });
  } catch (e) {
    process.stderr.write(`phat-lich: ${e.message}\n`);
    process.exit(1);
  }
  const io = { ...IO_THAT, chay: (cmd, args, opts) => IO_THAT.chay(cmd, args, { cwd: cfg.goc_kho, ...opts }) };
  const vong = taoVong(thuMuc, io);
  await vong();
  const hen = setInterval(vong, (cfg.tick_giay ?? NHIP.tickGiayMacDinh) * GIAY_MS);
  const dung = () => {
    clearInterval(hen);
    fs.rmSync(path.join(thuMuc, 'phat-lich.pid'), { force: true });
    process.exit(0);
  };
  process.on('SIGTERM', dung);
  process.on('SIGINT', dung);
}
