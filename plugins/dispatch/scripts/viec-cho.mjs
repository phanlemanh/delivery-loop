// Việc chờ của đợt (hợp đồng DP3 AC-14) — MỘT hàm cho mục `viec-cho` của chẩn đoán và cho `danh-thuc`.
// Bốn nguồn: (i) yêu cầu chưa có tệp trả lời · (ii) tệp `cho-nguoi/<dãy>.json` · (iii) sự kiện `can_phan`
// ghi SAU lúc thức của giám sát hiện tại · (iv) quãng đứng đã quá ngưỡng ở `trang-thai.json` (`dot_dung.bao_luc`).
// «Đã xử» = có trả lời · tệp chờ người đã gỡ · giám sát đã thức sau sự kiện · quãng đứng đã hết. Sự kiện loại
// `yeu-cau` và `cho-nguoi` bỏ qua vì đã có nguồn (i), (ii) phủ.
// Hồ sơ viec-cho-bao-dung: danh sách này là căn cứ gọi giám sát dậy, nên thứ giám sát không làm gì được thì không vào:
//   · giảm tải tự hết khi máy nhẹ; đợt đứng thật thì nguồn (iv) giữ việc tới khi hết đứng, không mất vì giám sát thức;
//   · câu chỉ chủ kho trả lời được (`can-nguoi`) gọi giám sát một lần để chuyển lời, thức rồi thì thôi;
//   · nút gộp chỉ người bấm được (`bam-gop`) nằm ở bảng của chủ kho, không nằm đây;
//   · dãy đứng rảnh với một câu cần-người quên đóng (`con_cau`) cũng gọi một lần: máy không biết câu ấy đã được trả lời chưa.
// Thứ bị bớt ở đây vì chỉ chủ kho xử được thì `viecChuKho` liệt đủ: lời báo cho chủ kho đọc hàm ấy, không đọc `viecCho`.
import fs from 'node:fs';
import path from 'node:path';
import { hoiMo } from './hoi.mjs';

const LOAI_TRUNG_NGUON = new Set(['yeu-cau', 'cho-nguoi']);
// Dòng sổ không tự thành việc chờ: giảm tải tự hết (sổ của gói cũ còn mang `can_phan: true`), quãng đứng đọc ở nguồn (iv).
const LOAI_TU_HET = new Set(['giam-tai', 'dot-dung']);

// Loại của một việc chờ, máy đọc được: `yeu-cau:can-nguoi`, `cho-nguoi:idle_prompt`, `su-kien:fetch-loi`, `dot-dung`.
export const loaiViec = (v) => (v.con ? `${v.loai}:${v.con}` : v.loai);

// Quãng đứng đã báo mà chưa hết. Tệp vắng, hỏng hay chưa tới ngưỡng → null.
function docDotDung(thuMuc) {
  const d = docTrangThai(thuMuc)?.dot_dung;
  return typeof d?.bao_luc === 'string' && Number.isFinite(Date.parse(d.bao_luc)) ? d : null;
}

function docTrangThai(thuMuc) {
  try {
    return JSON.parse(fs.readFileSync(path.join(thuMuc, 'trang-thai.json'), 'utf8'));
  } catch {
    return null;
  }
}

function docThuMuc(thuMuc, ten) {
  const d = path.join(thuMuc, ten);
  if (!fs.existsSync(d)) return [];
  return fs
    .readdirSync(d)
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      const p = path.join(d, f);
      let du = null;
      try {
        du = JSON.parse(fs.readFileSync(p, 'utf8'));
      } catch {
        du = null;
      }
      const luc = typeof du?.luc === 'string' && Number.isFinite(Date.parse(du.luc)) ? du.luc : fs.statSync(p).mtime.toISOString();
      return { ten: f.slice(0, -5), du, luc };
    });
}

export function viecCho(thuMuc, { thucLuc = null } = {}) {
  const ra = [];
  const thucMs = thucLuc ? Date.parse(thucLuc) : null;
  const daThuc = (luc) => thucMs != null && Date.parse(luc) <= thucMs;
  for (const y of docThuMucJsonChuaTraLoi(thuMuc)) {
    if (y.du?.loai === 'can-nguoi' && daThuc(y.luc)) continue;
    ra.push({ loai: 'yeu-cau', con: y.du?.loai ?? '?', id: y.ten, luc: y.luc, mo_ta: `${y.du?.phien ?? '?'} xin ${y.du?.loai ?? '?'}` });
  }
  for (const c of docThuMuc(thuMuc, 'cho-nguoi')) {
    if (c.du?.loai === 'bam-gop') continue;
    if (c.du?.con_cau === true && daThuc(c.luc)) continue;
    ra.push({ loai: 'cho-nguoi', con: c.du?.loai ?? '?', id: c.ten, luc: c.luc, mo_ta: `${c.ten} chờ người (${c.du?.loai ?? '?'})` });
  }
  const dung = docDotDung(thuMuc);
  if (dung) ra.push({ loai: 'dot-dung', id: `dot-dung@${dung.tu}`, luc: dung.bao_luc, mo_ta: `đợt đứng từ ${dung.tu}: ${dung.ly_do}` });
  const p = path.join(thuMuc, 'su-kien.jsonl');
  const dong = fs.existsSync(p) ? fs.readFileSync(p, 'utf8').split('\n').filter(Boolean) : [];
  for (const d of dong) {
    let e;
    try {
      e = JSON.parse(d);
    } catch {
      continue;
    }
    if (LOAI_TU_HET.has(e.loai)) continue;
    if (e.can_phan !== true || LOAI_TRUNG_NGUON.has(e.loai) || !Number.isFinite(Date.parse(e.luc))) continue;
    if (thucMs != null && Date.parse(e.luc) <= thucMs) continue;
    ra.push({ loai: 'su-kien', con: e.loai, id: `${e.loai}@${e.luc}`, luc: e.luc, mo_ta: `${e.loai}${e.ly_do ? `: ${e.ly_do}` : ''}` });
  }
  return ra.sort((a, b) => Date.parse(a.luc) - Date.parse(b.luc));
}

// MỌI việc đang chờ chủ kho, cũ nhất trước — cùng tập với `canAnh` của khung đợt, đọc thẳng thư mục đợt nên không trễ một
// nhịp. Không phụ thuộc giám sát đã thức hay chưa: thức không làm chủ kho hết việc.
const CHU_CHO = { idle_prompt: 'đứng chờ người', permission_prompt: 'xin quyền', 'bam-gop': 'chờ bấm gộp' };
export function viecChuKho(thuMuc) {
  const ra = [];
  for (const y of docThuMucJsonChuaTraLoi(thuMuc)) {
    if (y.du?.loai !== 'can-nguoi') continue;
    const cau = y.du.noi_dung?.cau_hoi;
    ra.push({ loai: 'can-nguoi', id: y.ten, luc: y.luc, mo_ta: `${y.du.phien ?? '?'} hỏi: ${typeof cau === 'string' ? cau : JSON.stringify(y.du.noi_dung ?? {})}` });
  }
  for (const c of docThuMuc(thuMuc, 'cho-nguoi')) ra.push({ loai: c.du?.loai ?? '?', id: c.ten, luc: c.luc, mo_ta: `${c.du?.phien ?? c.ten} ${CHU_CHO[c.du?.loai] ?? 'chờ người'}${c.du?.tin ? `: ${c.du.tin}` : ''}` });
  for (const h of hoiMo(thuMuc)) ra.push({ loai: 'hoi', id: h.id, luc: h.luc, mo_ta: `giám sát hỏi: ${h.cau}` });
  const may = docTrangThai(thuMuc);
  if (may?.can_nguoi) ra.push({ loai: 'may', id: 'may', luc: may.nhip_cuoi ?? null, mo_ta: `máy cần người xem: ${may.can_nguoi}` });
  const ms = (v) => (Number.isFinite(Date.parse(v.luc ?? '')) ? Date.parse(v.luc) : Infinity);
  return ra.sort((a, b) => (ms(a) === ms(b) ? 0 : ms(a) - ms(b)));
}

function docThuMucJsonChuaTraLoi(thuMuc) {
  return docThuMuc(thuMuc, 'yeu-cau').filter((y) => !fs.existsSync(path.join(thuMuc, 'tra-loi', `${y.ten}.json`)));
}
