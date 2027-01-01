// Phần tất định của «tiếp tục» (spec workflow §4.2, design DP3 §3): nhận vai giám sát, ghi lúc thức, chạy
// lại bộ phát lịch nếu đã chết, và kế hoạch từng dãy. Phiên chỉ làm việc của app theo đúng hành động CLI
// trả — không tự suy. KHÔNG đổi `pha` (chỗ chọn 5: hai trạng thái ★ thuộc DP4).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { docJson, timThuMucDot } from './dot.mjs';
import { docHangViec } from './hinh-dang.mjs';
import { docPha, PHA_SAO } from './pha.mjs';
import { banGiaoGanNhat, docBanGiaoMo, roiBanGiao } from './ban-giao.mjs';
import { doiSoatBanGiao, khongBanTruoc } from './doi-soat.mjs';
import { mucDay } from './muc-day.mjs';
import { docDau } from './dau.mjs';
import { giaiTaiNguyen, hangKeTuTiep } from './lich.mjs';
import { trangThaiHopDong } from './phat-lich.mjs';
import { bayGio, conSong, coThuMucSong, laMaPhien, nhipCuaPhien, nhipMoiNhatCua } from './song.mjs';
import { loiGiaoViec, suyLoiGiaoDot } from './tin-giao.mjs';
import { choMayTraLoi } from './yeu-cau.mjs';
import { dotCoPhanNay, viecChuaKhai } from './tien-do.mjs';
import { docVai, ghiHookThieu, ghiThucLuc, laGiamSat, nhanVaiGiamSat } from './vai.mjs';

// Bảy hành động của một dãy — MỘT nguồn cho chẩn đoán, tiep-tuc và thân lệnh người.
export const HANH_DONG = {
  khong: 'khong',
  nhanGiangLai: 'nhan-giang-lai',
  moChip: 'mo-chip',
  worktreeMat: 'worktree-mat',
  choNguoi: 'cho-nguoi',
  chuaBiet: 'chua-biet',
  khongHang: 'khong-hang',
};

export const VIEC_HANH_DONG = {
  khong: 'dãy có phiên sống hoặc đang giữ khoá — không làm gì',
  'nhan-giang-lai': 'dãy có phiên sống nhưng còn đơn, khoá hay yêu cầu chờ — nhắn dãy «tiếp tục: giăng lại lệnh chờ»',
  'mo-chip': 'dãy không còn phiên sống — mở phiên với lời ghi danh (phiên vừa mở mà chưa ghi danh xong thì không mở lại)',
  'worktree-mat': 'worktree của dãy không còn — người quyết dựng lại hay cho dãy nghỉ',
  'cho-nguoi': 'phiên của dãy đang đứng chờ người — không mở phiên mới, đưa vào việc chờ anh',
  'chua-biet': 'đợt chưa có nhịp sống (hook bản cũ, hoặc phiên chưa nạp lại gói) — kiểm thanh bên trước khi mở phiên',
  'khong-hang': 'dãy không có hàng để giao lúc này (nghỉ · hết hàng · chờ phụ thuộc hay Cổng Đáng) — không mở phiên',
};

// Trạng thái chẩn đoán của mục `day:<id>` theo hành động — MỘT nguồn cho `chan-doan` (hồ sơ
// dieu-phoi-sua-truoc-dot-thu, D4). `thieu` = phiên còn việc phải làm. `mo-chip` là `du`: việc của phiên (mở phiên thợ)
// làm MỘT lần ở bước 6 của mo-dot hay bước 4 của tiep-tuc, sau đó chỉ còn chờ phiên ấy ghi danh — xếp `thieu` thì vòng kiểm
// cuối mở phiên lần hai. `nhan-giang-lai` giữ `thieu`: dạng `--nhe` nhắn lại dãy ở bước 5 qua đúng mục này.
export const TRANG_THAI_HANH_DONG = {
  khong: 'du',
  'mo-chip': 'du',
  'khong-hang': 'du',
  'nhan-giang-lai': 'thieu',
  'worktree-mat': 'thieu',
  'cho-nguoi': 'thieu',
  'chua-biet': 'thieu',
};

// Dấu «dãy chưa ghi danh» (DP8): bên viết là `ghiDauChoGhiDanh`/`ghiDanhWorktree` của hang.mjs.
export const THU_MUC_CHO_GHI_DANH = 'cho-ghi-danh';

const coTep = (thuMuc, ten, tienTo) => {
  const d = path.join(thuMuc, ten);
  return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.startsWith(tienTo) && f.endsWith('.json')) : [];
};
const laThuMuc = (p) => {
  try {
    return fs.statSync(p).isDirectory();
  } catch {
    return false;
  }
};

// Lệnh chờ khoá còn sống (hồ sơ va-dieu-phoi-sau-dot-nen, #53): một tiến trình trên máy này có dòng lệnh mang đường
// `khoa/<tài nguyên>/chu.json` của đợt VÀ bộ lọc `.phien=="<dãy>"` — đúng hai mảnh mà `lenhChoKhoa` (lich.mjs) in. Lệnh
// chờ không đổi một byte (ca KN-5 ghim nó); bên đọc bỏ `\` khỏi dòng lệnh trước khi so (ca VD-2b). Đọc bảng tiến
// trình MỘT lần mỗi lượt xét; `ps` lỗi → không thấy lệnh nào (hành vi cũ). Lệnh chờ chạy ở máy khác không thấy được —
// giới hạn đã khai.
export function docBangTienTrinh() {
  try {
    return execFileSync('ps', ['-A', '-ww', '-o', 'args='], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 5000 }).split('\n');
  } catch {
    return [];
  }
}
export function lenhChoSong(bang, thuMuc, dayId, loai) {
  const tn = giaiTaiNguyen(loai);
  if (!tn) return false;
  const duong = path.join(thuMuc, 'khoa', tn, 'chu.json');
  const loc = `.phien==${JSON.stringify(dayId)}`;
  // Bỏ `\` trước khi so: thợ hay bọc lệnh chờ trong `bash -c '…'` và viết lại bộ lọc bằng nháy kép đã thoát — jq vẫn chờ
  // đúng, nhưng dòng lệnh của tiến trình mang `.phien==\"<dãy>\"` (ca VD-2b, đợt studio 19/12).
  return bang.some((l) => {
    const tron = l.replaceAll('\\', '');
    return tron.includes(duong) && tron.includes(loc);
  });
}

// Hồ sơ đứng ở cổng người (#4-4): hợp đồng của hàng kế trong worktree ở `draft` (Cổng Phạm vi) hay `verified` (Cổng
// Bằng chứng). Gate 1.5 và lối ra sau trần lượt không suy được từ trạng thái — giới hạn đã khai.
export const TRANG_THAI_CHO_NGUOI = ['draft', 'verified'];
function trangThaiHoSo(worktree, slug) {
  try {
    return trangThaiHopDong(fs.readFileSync(path.join(worktree, '_acceptance', slug, 'contract.md'), 'utf8'));
  } catch {
    return null;
  }
}

// Hành động của MỘT dãy. Thứ tự xét: worktree mất → giữ khoá → chờ người → nhịp sống → không có hàng → đợt chưa
// có nhịp → mở phiên. Hàng kế đọc bằng `hangKeTuTiep` (lich.mjs): dãy nghỉ, hết hàng hay đang chờ không được mời mở phiên.
// DP4 (design chỗ chọn 12): `bgGan` = bàn giao gần nhất; nhịp của các phiên đã bàn giao dãy không tính là phiên sống.
function xetDay(thuMuc, d, { hangViec, coSong, khoaGiu, nowMs, bgGan = null, bangTienTrinh = docBangTienTrinh }) {
  const mucBg = bgGan?.day?.find((m) => m.id === d.id) ?? null;
  // Phiên đã bàn giao dãy: phiên báo xong, và phiên chết vì hạn mức (dấu đã lưu hay đang mở). Chỉ bỏ nhịp ghi tới lúc
  // tiếp tục — nhịp ghi sau đó là phiên sống lại thật (review I1).
  const phienCu = new Set([
    ...(mucBg?.ban_giao === 'xong' ? mucBg.phien_cu ?? [] : []),
    ...[...(bgGan?.dau ?? []), ...docDau(thuMuc)].filter((x) => x?.day === d.id && x.phien).map((x) => x.phien),
  ]);
  const moc = bgGan?.tiep_tuc_luc ? Date.parse(bgGan.tiep_tuc_luc) : null;
  const nhip = nhipMoiNhatCua(thuMuc, d.worktree, { boQua: phienCu, denLuc: moc });
  const nen = { day: d.id, worktree: d.worktree, song: conSong(nhip, nowMs) ? nhip.phien : null };
  const giuKhoa = khoaGiu.has(d.id);
  // Yêu cầu `can-nguoi` không tính là «còn chờ» (BO1): nó đã ở hàng việc chờ chủ kho, không có tệp trả lời để chờ.
  // Đơn có lệnh chờ khoá còn sống không tính là «còn chờ» (#53): dãy đang chờ lượt đúng cách, nhắn giăng lại là báo động oan.
  const donCho = coTep(thuMuc, 'xin', `${d.id}-`).filter((f) => {
    const loai = docJson(path.join(thuMuc, 'xin', f), null)?.loai ?? f.slice(d.id.length + 1, -'.json'.length);
    return !lenhChoSong(bangTienTrinh(), thuMuc, d.id, loai);
  });
  const conCho = donCho.length > 0
    || coTep(thuMuc, 'yeu-cau', `${d.id}-`).some((f) => !fs.existsSync(path.join(thuMuc, 'tra-loi', f)) && choMayTraLoi(path.join(thuMuc, 'yeu-cau', f)));
  // DP8 (design chỗ chọn 2c): worktree không phải thư mục mà dãy mang dấu chưa ghi danh (chỗ giữ của gói) → đi tiếp như
  // dãy không phiên sống; không dấu (đã ghi danh rồi mất, hay đợt mở bằng bản gói cũ) → worktree-mat như cũ.
  const chuaGhiDanh = !laThuMuc(d.worktree) && fs.existsSync(path.join(thuMuc, THU_MUC_CHO_GHI_DANH, `${d.id}.json`));
  if (!laThuMuc(d.worktree) && !chuaGhiDanh) return { ...nen, hanh_dong: HANH_DONG.worktreeMat };
  if (giuKhoa) return { ...nen, hanh_dong: conCho ? HANH_DONG.nhanGiangLai : HANH_DONG.khong };
  if (fs.existsSync(path.join(thuMuc, 'cho-nguoi', `${d.id}.json`))) return { ...nen, hanh_dong: HANH_DONG.choNguoi };
  if (nen.song) return { ...nen, hanh_dong: conCho ? HANH_DONG.nhanGiangLai : HANH_DONG.khong };
  const ke = hangKeTuTiep(docJson(path.join(thuMuc, 'tiep', `${d.id}.json`), null), hangViec, d.id);
  if (!ke.hang) return { ...nen, hanh_dong: HANH_DONG.khongHang, ly_do: ke.ly_do };
  // Dãy đã ghi danh, không phiên sống, hồ sơ của hàng kế đứng ở cổng người → chờ người, không mời phiên thứ hai (#4-4).
  if (!chuaGhiDanh) {
    const st = trangThaiHoSo(d.worktree, ke.hang);
    if (TRANG_THAI_CHO_NGUOI.includes(st)) return { ...nen, hanh_dong: HANH_DONG.choNguoi, ly_do: `hồ sơ ${ke.hang} ở «${st}» — dãy đứng ở cổng chờ người (phiên đã tắt thì kiểm thanh bên trước khi mở phiên)` };
  }
  if (!coSong) return { ...nen, hanh_dong: HANH_DONG.chuaBiet };
  // Lời ghi danh dựng từ MỘT hàm mục dãy (git + thư mục đợt, dùng chung với ban-giao.json), cộng lớp phủ bàn giao.
  const m = mucDay(thuMuc, d, { hangViec, maBanGiao: bgGan?.ma ?? null });
  const slug = m.slug;
  // Lời giao sáu trường (hồ sơ vong-mo-co-chu-giu, AC-9): MỘT hàm với `tin GIAO`; thiếu Kết quả thì không mở phiên.
  const lg = suyLoiGiaoDot(thuMuc, hangViec, d.id, { hang: slug, tronHang: true });
  if (lg.loi) return { ...nen, hanh_dong: HANH_DONG.khongHang, ly_do: `lời giao thiếu Kết quả — ${lg.loi}` };
  const phu = mucBg ? ` · bàn giao ${bgGan.ma}: ${mucBg.ban_giao}${mucBg.co_wip ? ' (có commit WIP)' : ''}` : '';
  return {
    ...nen,
    hanh_dong: HANH_DONG.moChip,
    da_ban_giao: phienCu.size > 0,
    muc: m,
    // DP8 (chỗ chọn 2d): app mở phiên luôn dựng worktree MỚI, nên mọi lời ghi danh mang lệnh `ghi-danh` của lõi đợt.
    ghi_danh: `thư mục đợt ${thuMuc} · dãy ${d.id} · việc đầu tiên, từ worktree của phiên: node ${path.join(thuMuc, 'loi', 'dieu-phoi.mjs')} ghi-danh ${d.id} · ${chuaGhiDanh ? 'worktree chưa ghi danh' : `worktree ${d.worktree} · nhánh ${m.nhanh ?? '?'} @ ${(m.dinh ?? '').slice(0, 7)}`}${slug ? ` · hồ sơ ${slug} (${m.trang_thai_ho_so ?? 'chưa có'})` : ''}${phu} · đọc LUAT.md trước S1 · ${slug ? `/feature-loop:feature-loop ${slug}` : 'dãy chưa có hàng kế — hỏi giám sát'}\n${loiGiaoViec(lg.truong)}`,
  };
}

// Kế hoạch từng dãy — MỘT hàm cho chẩn đoán (mục day:<id>) và tiep-tuc (ke_hoach).
export function keHoachDay(thuMuc, { nowMs = null } = {}) {
  const hangViec = docHangViec(thuMuc);
  const khoaGiu = new Set();
  const dKhoa = path.join(thuMuc, 'khoa');
  if (fs.existsSync(dKhoa)) {
    for (const tn of fs.readdirSync(dKhoa)) {
      const chu = docJson(path.join(dKhoa, tn, 'chu.json'), null);
      if (chu?.phien) khoaGiu.add(chu.phien);
    }
  }
  let bang = null;
  const bangTienTrinh = () => (bang ??= docBangTienTrinh());
  const nguCanh = { hangViec, coSong: coThuMucSong(thuMuc), khoaGiu, nowMs, bgGan: banGiaoGanNhat(thuMuc), bangTienTrinh };
  return hangViec.day.map((d) => {
    const ket = xetDay(thuMuc, d, nguCanh);
    return { ...ket, viec: VIEC_HANH_DONG[ket.hanh_dong] };
  });
}

// `chay(cwd)` do CLI truyền vào (hàm chayPhatLich) để mô-đun này không nạp CLI.
export function tiepTuc(cwd, { phien, nhe = false, nowMs = null, chay = null }) {
  const thuMuc = timThuMucDot(cwd);
  if (!thuMuc) throw new Error('tiep-tuc: không có đợt nào đang chạy');
  if (typeof phien !== 'string' || phien.trim() === '') throw new Error('tiep-tuc: cần --phien <mã phiên này>');
  if (nhe) {
    if (laGiamSat(thuMuc, phien) === false) return { dot: thuMuc, thoi_vai: true };
    ghiThucLuc(thuMuc, phien, { nowMs });
  }
  const vaiDoi = nhe ? false : nhanVaiGiamSat(thuMuc, { phien, worktree: cwd, nowMs }).doi;
  // Hồ sơ doi-soat-ban-giao: đối soát bản bàn giao đang mở với hiện trạng TRƯỚC khi rời bàn giao (sau bước rời, bản mở
  // đã chuyển vào lịch sử và thợ chạy tiếp). Chỉ ở dạng đầy đủ, chỉ trong hai pha ★.
  const dkDau = docPha(thuMuc);
  const phaDau = dkDau.pha;
  const bgMo = PHA_SAO.includes(phaDau) ? docBanGiaoMo(thuMuc) : null;
  const doiSoat = nhe ? null : bgMo ? doiSoatBanGiao(thuMuc, bgMo) : khongBanTruoc(dkDau.ban_giao?.ma ?? null);
  // DP4 (§4.2 bước 1, 6): rời hai pha ★ khi có lần đọc mức dùng của chính phiên này và tài khoản chưa vượt ngưỡng báo trước.
  const roi = nhe ? {} : roiBanGiao(thuMuc, { phien, nowMs });
  const coDoiSoat = {};
  if (doiSoat && PHA_SAO.includes(phaDau) && !roi.can_doc_han_muc) coDoiSoat.doi_soat = doiSoat;
  const pha = docPha(thuMuc).pha;
  // Trước khi bật lại bộ phát lịch: phần này hỏi git và GitHub nhiều giây, mà lệnh nối lại phải trả ngay sau khi bật — nhịp đầu
  // không được chen vào giữa. Đợt vừa được chép lõi mới ở lần này thì nhận lời nhắc từ lần thức kế.
  const nhac = nhacKhai(thuMuc, { nowMs, im: Boolean(roi.khuyen_cho) });
  const phatLich = pha === 'nhap' || !chay ? 'khong-chay' : chay(cwd);
  const { pha: _p, ...thongTinRoi } = roi;
  const hook = xetHookPhien(thuMuc, phien, { nowMs });
  let keHoach = keHoachDay(thuMuc, { nowMs });
  // Khuyên chờ (tài khoản này cũng quá ngưỡng báo trước): không trả kế hoạch — phiên chỉ mở theo kế hoạch này (bước 4 của
  // thân lệnh nối lại), nên kế hoạch rỗng là không phiên nào được mở trên tài khoản sắp hết hạn mức.
  if (roi.khuyen_cho) keHoach = [];
  return { dot: thuMuc, thoi_vai: false, vai_doi: vaiDoi, pha, phat_lich: phatLich, ...thongTinRoi, ...coDoiSoat, ...hook, ke_hoach: keHoach, ...nhac };
}

// Việc đang đứng mà chưa ai nói vì sao (hồ sơ gio-gop-ca-dot). Khoá chỉ có mặt khi có việc để nhắc hoặc không đọc đủ được;
// lỗi đọc không làm hỏng lần nối lại.
function nhacKhai(thuMuc, { nowMs, im }) {
  if (im || !dotCoPhanNay(thuMuc)) return {};
  try {
    const kq = viecChuaKhai(thuMuc, { nowMs });
    return kq ? { viec_chua_khai: kq } : {};
  } catch (e) {
    return { viec_chua_khai: { viec: [], loi: e.message } };
  }
}

// Hook của gói có nạp trong phiên giám sát không (TC1). Lệnh chạy trong Bash của chính phiên nên `CLAUDE_CODE_SESSION_ID`
// là mã CLI của nó; lời dặn đặt bước đọc hạn mức (một lời gọi công cụ) trước lệnh này, nên hook đã nạp thì tệp nhịp đã có.
// Ngoài app (biến vắng) không xét gì.
export const CAU_HOOK_THIEU = 'hook của gói chưa nạp trong phiên này — mở phiên giám sát mới rồi chạy /dispatch:resume';
function xetHookPhien(thuMuc, phien, { nowMs = null, phienCli = process.env.CLAUDE_CODE_SESSION_ID } = {}) {
  if (!laMaPhien(phienCli)) return {};
  const gs = docVai(thuMuc)?.giam_sat;
  if (gs?.phien !== phien) return {};
  if (nhipCuaPhien(thuMuc, { phien, phienCli })) {
    if (gs.hook_thieu_luc) ghiHookThieu(thuMuc, phien, null);
    return {};
  }
  if (!gs.hook_thieu_luc) ghiHookThieu(thuMuc, phien, new Date(bayGio(nowMs)).toISOString());
  return { hook_thieu: true, hook_thieu_cau: CAU_HOOK_THIEU };
}
