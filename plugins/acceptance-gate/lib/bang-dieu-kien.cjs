'use strict';
// bang-dieu-kien.cjs — bên đọc bảng điều kiện của PASS (hồ sơ xanh-phai-duoc-chung, lát B bước 1, AC-5/AC-7).
//
// Bên viết là khối DUNG-BANG của plugins/feature-loop/workflows/acceptance-verify.js: mỗi lượt chấm ghi một dòng run-log
// `kind: "bang-dieu-kien"`, mỗi thứ lượt chấm phải làm là một hàng mang đúng một trạng thái của danh sách đóng. Khối khuôn
// dưới là bản CHÉP nguyên văn khối marker của workflow (thư viện này được chép sang kho tiêu thụ, nơi không có workflow);
// ca XC-05 khuon-mot-cho so hai khối từng ký tự — sửa một bên mà quên bên kia là đỏ.
// <<<BANG-DIEU-KIEN
const BANG_TRANG_THAI = ['dat', 'do', 'mang-sang', 'khong-chay', 'chay-ma-rong', 'khong-doc']
const BANG_NHAN_TRANG_THAI = { dat: 'đạt', do: 'đỏ', 'mang-sang': 'mang sang từ vòng trước', 'khong-chay': 'không chạy', 'chay-ma-rong': 'chạy mà rỗng', 'khong-doc': 'không đọc được' }
const BANG_NHAN_LAN = { may: 'Bước chạy lệnh máy', 'giao-dien': 'Bước nhìn giao diện', 'hoi-dong': 'Hội đồng phán xét', 'duong-nen': 'Đối chứng trên code cũ', 'tim-loi': 'Bước tìm lỗi', 'soat-kho': 'Quy trình soát của kho', 'phan-loai': 'Phân loại phạm vi', 'phan-bac': 'Phản bác đối kháng' }
const BANG_NHAN_MUC = { high: 'nặng', medium: 'vừa', low: 'thấp', khac: 'mức không rõ' }
// BANG-DIEU-KIEN>>>

const NHOM_CHUA_DAT = ['do', 'khong-doc', 'chay-ma-rong'];
const NHOM_DA_KHAI = ['khong-chay', 'mang-sang'];

// Dòng bảng của LƯỢT CUỐI: cùng `round` và `ts` với dòng `round-tally` cuối của sổ chạy. Lượt cuối không ghi bảng (lượt
// BLOCKED sớm, sổ đời trước) → `hang: null`, không lỗi — thẻ đi đường cũ. Dòng bảng hỏng hay mang trạng thái ngoài danh
// sách → `hang: null` và `loi` có tên — thẻ đưa nó vào khối «Thẻ không đọc được».
function docBang(runLogText) {
  const dong = String(runLogText || '').split('\n').filter(l => l.trim());
  let tally = null;
  for (const l of dong) { if (!/"kind"\s*:\s*"round-tally"/.test(l)) continue; try { tally = JSON.parse(l); } catch (_) { /* dòng tổng kết hỏng: bỏ qua từng dòng */ } }
  if (!tally) return { hang: null, loi: null };
  let bang = null, loi = null;
  for (const l of dong) {
    if (!/"kind"\s*:\s*"bang-dieu-kien"/.test(l)) continue;
    let o;
    try { o = JSON.parse(l); } catch (e) { if (l.includes(`"ts":${JSON.stringify(tally.ts)}`)) { bang = null; loi = `dòng bang-dieu-kien không đọc được JSON: ${e.message}`; } continue; }
    if (o.round !== tally.round || o.ts !== tally.ts) continue;
    if (!Array.isArray(o.hang)) { bang = null; loi = 'dòng bang-dieu-kien thiếu mảng hang'; continue; }
    const la = o.hang.find(h => !h || !BANG_TRANG_THAI.includes(h.trang_thai));
    if (la) { bang = null; loi = `trạng thái lạ: ${la && la.trang_thai}`; continue; }
    bang = o.hang; loi = null;
  }
  return { hang: bang, loi };
}

const thuTu = h => (h.ma === 'muc:ngoai:high' ? 0 : String(h.ma).startsWith('muc:trong:') ? 1 : h.loai === 'muc' ? 2 : h.loai === 'eval' ? 3 : h.loai === 'lenh' ? 4 : 5);
function phanNhom(hang) {
  const ds = Array.isArray(hang) ? hang : [];
  const chuaDat = ds.map((h, i) => ({ h, i })).filter(x => NHOM_CHUA_DAT.includes(x.h.trang_thai))
    .sort((a, b) => thuTu(a.h) - thuTu(b.h) || a.i - b.i).map(x => x.h);
  const daKhai = ds.filter(h => NHOM_DA_KHAI.includes(h.trang_thai));
  return { chuaDat, daKhai };
}
const nhanTrangThai = h => (h.trang_thai === 'mang-sang' && typeof h.vong === 'number' ? `mang sang từ vòng ${h.vong}` : BANG_NHAN_TRANG_THAI[h.trang_thai] || h.trang_thai);

module.exports = { BANG_TRANG_THAI, BANG_NHAN_TRANG_THAI, BANG_NHAN_LAN, BANG_NHAN_MUC, docBang, phanNhom, nhanTrangThai };
