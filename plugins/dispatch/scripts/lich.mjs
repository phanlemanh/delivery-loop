import path from 'node:path';
import { CAC_KHE_PHU, LOAI_MAY_PHU, LOAI_MAY_PHU_DUOC, PHUT_MS } from './cau-hinh.mjs';
import { nhayDoiSo } from './nhay.mjs';

export const TAI_NGUYEN = { s4: 's4', 'ghim-lai': 's4', 'duong-nen': 'duong-nen', merge: 'merge' };
// MỘT bộ giải tên khoá cho bên cấp (capLuot) và bên thợ (`xin` in lệnh chờ, `nha` nhả) — #477 lỗi 3/4: `ghim-lai`
// cố ý dùng chung khoá `s4`, nên thợ gõ tên loại phải tới đúng thư mục bộ phát lịch tạo. Tên lạ → null.
export const giaiTaiNguyen = (ten) => (Object.hasOwn(TAI_NGUYEN, ten) ? TAI_NGUYEN[ten] : null);
// Thợ chạy NGUYÊN VĂN dòng này (LUAT.md), và lệnh nuốt lỗi của jq: đối số ghép trần mà hỏng thì vòng chờ treo im lặng.
// `phu` (hạt giống may-cham-phu): đợt có máy chấm phụ và loại đi được khe phụ → chờ khoá chính HOẶC khoá `phu`.
// Vế khoá chính giữ nguyên văn biểu thức cũ: các ca KN phá bản sao bằng kim khớp đúng chuỗi nguồn này.
// `phu`: `true` (dạng cũ — một khe `phu`) hoặc danh sách tên khe phụ nhận loại này (hạt giống nhieu-may-phu).
export const lenhChoKhoa = (thuMuc, phien, loai, { phu = false } = {}) => {
  const chinh = `jq -e ${nhayDoiSo(`.phien==${JSON.stringify(phien)}`)} ${nhayDoiSo(path.join(thuMuc, 'khoa', giaiTaiNguyen(loai), 'chu.json'))} >/dev/null 2>&1`;
  const khePhu = (khe) => `jq -e ${nhayDoiSo(`.phien==${JSON.stringify(phien)}`)} ${nhayDoiSo(path.join(thuMuc, 'khoa', khe, 'chu.json'))} >/dev/null 2>&1`;
  const cacKhe = phu === true ? [KHE_PHU] : Array.isArray(phu) ? phu : [];
  return `until ${chinh}${cacKhe.map((k) => ` || ${khePhu(k)}`).join('')}; do sleep 15; done`;
};

// ── Máy chấm phụ (hạt giống 2026-12-08-hat-giong-may-cham-phu) ──────────────────────────────────────────────────────
// Khe nặng thứ hai, khoá `khoa/phu` của đợt (+ khoá máy `may/phu-<tên>`). Mặc định hai loại chạy được bằng máy, không
// cần ô trình duyệt, đi khe phụ: ghim lại và đường nền. `merge` luôn ở máy chính.
// Hạt giống 2026-12-19-hat-giong-nhieu-may-phu-va-s4-tren-may-phu: tối đa bốn máy, máy thứ i giữ khe `CAC_KHE_PHU[i]`
// (máy đầu giữ `phu` như bản một máy). Máy khai `loai` có `s4` thì nhận cả đơn chấm: lượt chấm vẫn ở phiên máy chính
// (tác tử, giao diện, hội đồng), chỉ bộ suite nặng của lượt chạy ở máy phụ qua `may-phu.mjs` do kit tự bọc.
export const KHE_PHU = CAC_KHE_PHU[0];
export { CAC_KHE_PHU, LOAI_MAY_PHU, LOAI_MAY_PHU_DUOC };
export const laKhePhu = (tn) => CAC_KHE_PHU.includes(tn);
// `phu`: dạng cũ `{ranh}` = một máy ở khe `phu`, loại mặc định; dạng mới là danh sách `{khe, ranh, loai}`.
const cacKhePhu = (phu) => (Array.isArray(phu) ? phu : phu ? [{ khe: KHE_PHU, ranh: phu.ranh, loai: LOAI_MAY_PHU }] : []);
// Đơn s4 trên khe phụ vẫn tốn máy chính (phần giao diện + hội đồng): giảm tải của máy chính chặn nó.
const khePhuCho = (don, phu, ban, giamTai) =>
  don.khong_phu === true || (don.loai === 's4' && giamTai)
    ? null
    : cacKhePhu(phu).find((k) => k.ranh === true && !ban.has(k.khe) && (k.loai ?? LOAI_MAY_PHU).includes(don.loai))?.khe ?? null;
const MOC_XA = '9999-12-31';

const mocCua = (hangViec, slug) => hangViec?.hang?.find((h) => h.slug === slug)?.moc ?? MOC_XA;
export const PHIEN_MANG_MOC = new Set(['kiem-cheo']);
const mocDon = (d, hangViec) => (PHIEN_MANG_MOC.has(d.phien) && d.moc) || mocCua(hangViec, d.slug);

// `thuTu` (hồ sơ giam-sat-doc-ban-uy-quyen, lệnh `thu-tu-gop`): danh sách dãy giám sát đã xếp cho đơn `merge` — đơn merge
// của dãy có trong danh sách lấy vị trí làm khoá đầu; đơn ngoài danh sách và đơn loại khác đứng sau, giữ khoá cũ. Vắng
// (null) → khoá y như trước.
// `dauHang` (hạt giống ghim-ngay-truoc-gop): đơn ghim của dãy đứng đầu hàng gộp đứng trước mọi đơn s4 như đơn `--mo-merge`
// — dãy ấy đang (hoặc sắp) giữ khoá merge, mọi phút chờ s4 là phút cả hàng gộp đứng.
export function xepHang(donXin, hangViec, thuTu = null, { dauHang = null } = {}) {
  const viTri = (d) => (thuTu && d.loai === 'merge' && thuTu.includes(d.phien) ? thuTu.indexOf(d.phien) : thuTu ? thuTu.length : 0);
  const ghimTruoc = (d) => d.loai === 'ghim-lai' && (d.mo_merge || (dauHang !== null && d.phien === dauHang));
  const khoa = (d) => [...(thuTu ? [viTri(d)] : []), ghimTruoc(d) ? 0 : 1, mocDon(d, hangViec), d.luc];
  return [...donXin].sort((a, b) => {
    const ka = khoa(a);
    const kb = khoa(b);
    for (let i = 0; i < ka.length; i++) {
      if (ka[i] < kb[i]) return -1;
      if (ka[i] > kb[i]) return 1;
    }
    return 0;
  });
}

// ── Ghim lại ngay trước khi gộp (hạt giống 2026-12-08-hat-giong-ghim-ngay-truoc-gop) ───────────────────────────────────
// Khoá cấu hình `ghim_lai_chi_dau_hang_gop` (vắng = tắt). Bật thì đơn `ghim-lai` chỉ được cấp cho dãy ĐỨNG ĐẦU HÀNG GỘP:
// dãy đang giữ khoá merge; không ai giữ thì dãy có đơn merge đứng trước theo đúng thứ tự cấp (thứ tự giám sát xếp, rồi mốc,
// rồi giờ xin). Hàng đã ký chờ gộp không ghim lại mỗi lần nhánh chính dời — nó ghim một lần, lúc tới lượt, và giữ khoá
// merge suốt lượt ghim nên nhánh chính không kịp dời thêm. Đợt studio 06–08/12: 13 lượt ghim sau ký, 693′; luật này giữ
// nhiều nhất 5.
export function dauHangGop({ dangGiu, donXin, hangViec, thuTu = null }) {
  if (dangGiu?.merge?.phien) return dangGiu.merge.phien;
  return xepHang(donXin.filter((d) => d.loai === 'merge'), hangViec, thuTu)[0]?.phien ?? null;
}

// Một dòng lý do cho đơn bị giữ (bảng đợt, `hang_cho`, sự kiện `thieu-cho`). Hồ sơ đã gộp thì không chặn: ghim lại hồ
// sơ đã gộp là cố ý (`slugVuaGop` của bộ phát lịch).
export function xetGhimDauHang({ don, dauHang, daGop = new Set() }) {
  if (don.loai !== 'ghim-lai' || daGop.has(don.slug) || don.phien === dauHang) return { duoc: true, ly_do: null };
  const ly_do = dauHang === null
    ? 'chưa vào hàng gộp — xin merge trước; ghim lại chỉ cấp ngay trước lượt gộp'
    : `chưa đứng đầu hàng gộp (đầu hàng: ${dauHang}) — ghim lại chỉ cấp ngay trước lượt gộp`;
  return { duoc: false, ly_do };
}

// Bên lệnh `xin ghim-lai`: dãy không giữ merge và không có đơn merge thì đơn ghim không bao giờ được cấp — từ chối ngay.
// Có đơn merge mà chưa tới lượt: nhận đơn, kèm một dòng chờ.
export function xetXinGhimLai({ phien, dangGiu, donXin, hangViec, thuTu = null }) {
  const dau = dauHangGop({ dangGiu, donXin, hangViec, thuTu });
  if (dau === phien) return { duoc: true, ly_do: null };
  if (!donXin.some((d) => d.loai === 'merge' && d.phien === phien)) {
    return { duoc: false, ly_do: `xin: ghim-lai chỉ cấp cho dãy đứng đầu hàng gộp — ${phien} không giữ khoá merge và chưa có đơn merge; xin merge trước, ghim khi tới lượt gộp` };
  }
  return { duoc: true, ly_do: `chờ: chưa đứng đầu hàng gộp (đầu hàng: ${dau}) — đơn ghim được cấp khi ${phien} tới lượt gộp` };
}

// `phu` = {ranh} (hạt giống may-cham-phu) hay danh sách {khe, ranh, loai} (hạt giống nhieu-may-phu): khe phụ trống và
// máy phụ không bị đánh dấu chết. Đơn ghim/đường nền vào khe
// phụ TRƯỚC; khe phụ bận hay chết thì về khe chính ngay như cũ. Khe phụ không tốn máy chính, nên giảm tải và phép vừa bộ
// nhớ của máy chính không chặn nó. Vắng (null) → y như trước.
export function capLuot({ donXin, dangGiu, giamTai, hangViec, vua = () => ({ duoc: true }), thuTu = null, ghimDauHang = false, daGop = new Set(), phu = null }) {
  const cap = [];
  const ban = new Set(Object.entries(dangGiu).filter(([, chu]) => chu).map(([tn]) => tn));
  const dauHang = ghimDauHang ? dauHangGop({ dangGiu, donXin, hangViec, thuTu }) : null;
  for (const don of xepHang(donXin, hangViec, thuTu, { dauHang })) {
    if (ghimDauHang && !xetGhimDauHang({ don, dauHang, daGop }).duoc) continue;
    const khe = khePhuCho(don, phu, ban, giamTai);
    if (khe) {
      cap.push({ taiNguyen: khe, don });
      ban.add(khe);
      continue;
    }
    const tn = TAI_NGUYEN[don.loai];
    if (!tn || ban.has(tn)) continue;
    if (giamTai && tn !== 'merge') continue;
    if (!vua(don).duoc) continue;
    cap.push({ taiNguyen: tn, don });
    ban.add(tn);
  }
  return cap;
}

export function xetHanThue({ chu, nhipTuoiPhut, nowMs, cfg }) {
  if (nowMs <= Date.parse(chu.han_thue_den)) return { hanhDong: 'giu' };
  if (nhipTuoiPhut !== null && nhipTuoiPhut < cfg.nhip_cu_phut) {
    const them = cfg.han_thue_phut[chu.loai] * PHUT_MS;
    return { hanhDong: 'gia-han', hanMoi: new Date(nowMs + them).toISOString() };
  }
  return { hanhDong: 'thu-hoi' };
}

export function hanGiaHan({ hanCu, nowMs, phut }) {
  return new Date(Math.max(Date.parse(hanCu), nowMs) + phut * PHUT_MS).toISOString();
}

// `quyet` (hồ sơ dieu-phoi-sua-truoc-dot-thu, B1): bảng slug → 'da-quyet' | 'cho' | 'khong-build' do bộ phát
// lịch dựng mỗi nhịp bằng `bangQuyet` (the.mjs — một nguồn với thẻ khởi tạo và thợ). Hàng chưa bắt đầu chỉ được
// giao khi đã quyết; vắng bảng (ca đơn vị cũ) thì mọi hàng coi là đã quyết.
// `trung` (hồ sơ ky-den-gop, hạng C): hàm hàng → {trung: [...]} (`xetTrungTep`). Hàng sẵn sàng mà trùng tệp với việc
// đang dở ở chỗ khác thì bị bỏ qua; hàng sau nó không trùng thì được giao. Trả `trung` liệt các hàng đã bỏ qua để bộ
// phát lịch ghi phụ thuộc `sau`; mọi hàng sẵn sàng đều trùng → `cho: 'trung-tep'`. Vắng hàm thì như cũ.
// `ngoai` (hồ sơ hang-cho-hang-may-kia-tu-vao): bảng tham chiếu «sau» KHÔNG khớp hàng nào trong đợt → 'gop' | 'chua',
// do `tienDoNgoai` của bộ phát lịch đọc trên nhánh chính. Hàng trong đợt thắng khi trùng tên; tham chiếu vắng khỏi bảng là
// «không có ở đâu» (cờ vàng như cũ). Vắng bảng (mọi lời gọi cũ) thì như trước.
export function chonHangKe(hangViec, phien, tienDo, quyet = null, trung = null, ngoai = null) {
  // Dãy được cho nghỉ (§4.6 «Cho P4 nghỉ») không nhận hàng kế nào.
  if (hangViec.day?.find((d) => d.id === phien)?.nghi === true) return { hang: null, cho: 'nghi' };
  const cua = hangViec.hang.filter((h) => h.day === phien);
  const dangLam = cua.find((h) => tienDo.get(h.slug) === 'dang');
  if (dangLam) return { hang: dangLam.slug, moi: false };
  const quyetCua = (h) => quyet?.get(h.slug) ?? 'da-quyet';
  const chua = (h) => (tienDo.get(h.slug) ?? 'chua') === 'chua';
  // `sau` khai bằng mã hay bằng slug đều được (#477 lỗi 2): tra mã trước, rồi slug bất kể hàng đích có mã hay không.
  // Chuỗi không khớp hàng nào → hàng vẫn chờ như cũ (không đổi phán quyết của kho cũ), nhưng gọi tên ở `sau_khong_co`.
  const hangTruoc = (ma) => hangViec.hang.find((x) => x.ma === ma) ?? hangViec.hang.find((x) => x.slug === ma);
  const duPhuThuoc = (h) =>
    (h.sau ?? []).every((ma) => {
      const truoc = hangTruoc(ma);
      return truoc !== undefined ? tienDo.get(truoc.slug) === 'gop' : ngoai?.get(ma) === 'gop';
    });
  const sauKhongCo = cua.filter(chua).flatMap((h) => (h.sau ?? []).filter((ma) => hangTruoc(ma) === undefined && !ngoai?.has(ma)).map((ma) => `${h.slug}→${ma}`));
  const coThe = cua.filter((h) => chua(h) && duPhuThuoc(h));
  const sanSang = coThe.filter((h) => quyetCua(h) === 'da-quyet').sort((a, b) => (a.uu_tien ?? 99) - (b.uu_tien ?? 99));
  const boQua = [];
  for (const h of sanSang) {
    const voi = trung ? trung(h).trung : [];
    if (voi.length === 0) return { hang: h.slug, moi: true, ...(boQua.length ? { trung: boQua } : {}) };
    boQua.push({ hang: h.slug, voi });
  }
  if (boQua.length > 0) return { hang: null, cho: 'trung-tep', trung: boQua };
  // Hàng chưa bắt đầu mà ô đã quyết khác build không vào đợt — không tính là việc còn lại của dãy.
  const conViec = cua.some((h) => !(chua(h) && quyetCua(h) === 'khong-build') && !['ky', 'gop'].includes(tienDo.get(h.slug) ?? 'chua'));
  if (!conViec) return { hang: null, xong: true };
  const cho = coThe.some((h) => quyetCua(h) === 'cho') ? 'cong-dang' : 'phu-thuoc';
  return { hang: null, cho, ...(cho === 'phu-thuoc' && sauKhongCo.length ? { sau_khong_co: sauKhongCo } : {}) };
}

// Bên đọc của `tiep/<dãy>.json` (bên viết: `capNhatHangKe` của bộ phát lịch ghi `ke` do `chonHangKe` trả) — MỘT
// chỗ cho lời ghi danh của `tiep-tuc`/`chan-doan` (hồ sơ dieu-phoi-sua-truoc-dot-thu, D1). Trả `{hang}` hoặc
// `{hang: null, ly_do}`. Tệp vắng (bộ phát lịch chưa chạy nhịp nào) → hàng ưu tiên đầu của dãy, như trước.
export function hangKeTuTiep(tiep, hangViec, id) {
  if (hangViec.day?.find((d) => d.id === id)?.nghi === true) return { hang: null, ly_do: 'nghi' };
  // Cờ vàng `sau` mồ côi (#477 lỗi 2) đi kèm lý do chờ — chỉ thêm chữ, không đổi lối.
  if (tiep && !tiep.hang && tiep.sau_khong_co?.length) return { hang: null, ly_do: `${tiep.cho ?? 'cho'} — sau trỏ hàng không có: ${tiep.sau_khong_co.join(', ')}` };
  if (tiep) return tiep.hang ? { hang: tiep.hang } : { hang: null, ly_do: tiep.xong ? 'xong' : tiep.cho ?? 'cho' };
  const dau = (hangViec.hang ?? []).filter((h) => h.day === id).sort((a, b) => (a.uu_tien ?? 99) - (b.uu_tien ?? 99))[0];
  return dau ? { hang: dau.slug } : { hang: null, ly_do: 'khong-co-hang' };
}
