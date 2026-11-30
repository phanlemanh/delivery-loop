'use strict';
// doc-tep.cjs — bộ đọc tệp hồ sơ ba trạng thái (hồ sơ xanh-phai-duoc-chung, lát A, AC-1).
//
// Trước bộ đọc này, hàm đọc của thẻ trả chuỗi rỗng cho cả ba ca «tệp chưa có», «tệp quá cỡ» và «lỗi đọc», nên mọi
// phần thẻ đọc từ một tệp hỏng im lặng y như tệp chưa tới bước ấy (issue #48: sổ chạy 2 MB làm câm dòng ghim, cạnh
// gãy, lối ra). Ở đây ba ca tách bạch:
//   co        — đọc được, `noi_dung` là toàn văn;
//   vang      — tệp không có (ENOENT, ENOTDIR — hồ sơ chưa tới bước ấy): hợp lệ, không ai cần biết;
//   khong-doc — tệp có mà không đọc được (quá trần, quyền, là thư mục, lỗi khác), `ly_do` gọi tên nguyên nhân.
// Bên gọi quyết in gì; bộ đọc không in, không ném.
const fs = require('fs');
const path = require('path');

// <<<DOC-TEP-CO — trần đọc, MỘT chỗ. Tệp chữ giữ trần 1 MB như thẻ đời trước; tệp nhật ký dòng (*.jsonl) đọc trọn tới
// 16 MB vì dòng ghim, dòng định tuyến, dòng vật/thước nằm ở CUỐI sổ chạy (đo 28/11: sổ lớn nhất ở bốn kho 1,99 MB).
const CO_CHU = 1048576;
const CO_NHAT_KY = 16777216;
// DOC-TEP-CO>>>

const VANG = new Set(['ENOENT', 'ENOTDIR']);

function tranCua(p) {
  return path.extname(String(p || '')).toLowerCase() === '.jsonl' ? CO_NHAT_KY : CO_CHU;
}

function docTep(p, opts = {}) {
  const max = Number.isInteger(opts.max) && opts.max > 0 ? opts.max : tranCua(p);
  let st;
  try { st = fs.statSync(p); } catch (e) {
    if (e && VANG.has(e.code)) return { trang_thai: 'vang', noi_dung: '', ly_do: '' };
    return { trang_thai: 'khong-doc', noi_dung: '', ly_do: `lỗi đọc ${(e && e.code) || ''} ${(e && e.message) || e}`.replace(/\s+/g, ' ').trim() };
  }
  if (st.isDirectory()) return { trang_thai: 'khong-doc', noi_dung: '', ly_do: 'lỗi đọc EISDIR — đường dẫn là một thư mục' };
  if (st.size > max) return { trang_thai: 'khong-doc', noi_dung: '', ly_do: `quá cỡ — ${st.size} byte, trần ${max} byte` };
  try { return { trang_thai: 'co', noi_dung: fs.readFileSync(p, 'utf8'), ly_do: '' }; } catch (e) {
    if (e && VANG.has(e.code)) return { trang_thai: 'vang', noi_dung: '', ly_do: '' };
    return { trang_thai: 'khong-doc', noi_dung: '', ly_do: `lỗi đọc ${(e && e.code) || ''} ${(e && e.message) || e}`.replace(/\s+/g, ' ').trim() };
  }
}

module.exports = { docTep, tranCua, CO_CHU, CO_NHAT_KY };
