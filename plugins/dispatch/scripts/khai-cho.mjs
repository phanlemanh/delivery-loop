// Lời khai «việc này đang chờ gì» của phiên giám sát (hồ sơ gio-gop-ca-dot). Máy biết sẵn nhiều điều đang chờ (câu hỏi, chữ
// ký, đơn xin lượt…); lời khai chỉ dành cho điều chưa nằm ở chỗ nào. Bên ghi là lệnh `cho`/`cho-xong`, bên đọc là `tien-do.mjs`.
// Kiểu sự kiện riêng mang `can_phan:false`, nên không bên đọc nào đang có coi nó là câu hỏi hay việc chờ: khung, bảng, chẩn
// đoán và đánh thức giữ từng byte. Câu chủ kho phải trả lời vẫn khai bằng lệnh `hoi`.
import fs from 'node:fs';
import path from 'node:path';
import { ghiSuKien } from './dot.mjs';
import { bayGio } from './song.mjs';

export const LOAI_KHAI = 'cho-viec';
export const LOAI_KHAI_XONG = 'cho-viec-xong';
const DAI_CAU = 200;

const loi2 = (cau) => Object.assign(new Error(cau), { ma: 2 });
// Ô của lệnh mẫu còn nguyên (`<điều đang chờ>`): người chạy quên thay, không phải một câu thật.
export const laOTrong = (s) => /^<[^<>]*>$/.test(String(s).trim());

// Mọi lời khai theo thứ tự ghi, kể cả đã đóng: {id, hang, toi: {kieu, ho_so} | null, cau, ai, luc, dong_luc}. Dòng hỏng bỏ qua.
export function docKhai(thuMuc) {
  let tho;
  try {
    tho = fs.readFileSync(path.join(thuMuc, 'su-kien.jsonl'), 'utf8');
  } catch {
    return [];
  }
  const ra = new Map();
  for (const dong of tho.split('\n')) {
    if (!dong.includes(LOAI_KHAI)) continue;
    let e;
    try {
      e = JSON.parse(dong);
    } catch {
      continue;
    }
    if (e?.loai === LOAI_KHAI && typeof e.id === 'string') ra.set(e.id, { id: e.id, hang: e.hang, toi: e.toi ?? null, cau: e.cau ?? null, ai: e.ai ?? null, luc: e.luc ?? null, dong_luc: null });
    else if (e?.loai === LOAI_KHAI_XONG && ra.has(e.id)) ra.get(e.id).dong_luc ??= e.luc ?? null;
  }
  return [...ra.values()];
}

const gonUtc = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

// Ghi một lời khai; trả mã. Điều máy tự biết lúc xong đi bằng `toi`; điều khác đi bằng câu và người gỡ. Sai → lỗi mã 2, không
// ghi byte nào. `hang` và `toi.ho_so` do bên gọi kiểm (nó có danh sách việc).
export function ghiKhai(thuMuc, { hang, toi = null, cau = null, ai = null, phien = null, nowMs = null }) {
  const c = typeof cau === 'string' ? cau.trim() : '';
  const a = typeof ai === 'string' ? ai.trim() : '';
  if (!toi) {
    if (!c) throw loi2('cho: câu rỗng — không ghi gì');
    if (laOTrong(c)) throw loi2(`cho: câu còn nguyên ô mẫu «${c}» — không ghi gì`);
    if (!a || laOTrong(a)) throw loi2('cho: thiếu --ai <ai gỡ được điều này> — không ghi gì');
  }
  const n = docKhai(thuMuc).length + 1;
  const luc = new Date(bayGio(nowMs));
  const id = `c-${gonUtc(luc)}-${n}`;
  ghiSuKien(thuMuc, { luc: luc.toISOString(), loai: LOAI_KHAI, id, hang, ...(toi ? { toi } : { cau: c.slice(0, DAI_CAU), ai: a.slice(0, DAI_CAU) }), phien, can_phan: false });
  return id;
}

// Đóng một lời khai đang mở. Mã chưa từng có hay đã đóng → lỗi mã 2, không ghi byte nào.
export function dongKhai(thuMuc, id, { phien = null, nowMs = null } = {}) {
  if (!docKhai(thuMuc).some((k) => k.id === id && !k.dong_luc)) throw loi2(`cho-xong: không có lời khai đang mở mang mã ${id}`);
  ghiSuKien(thuMuc, { luc: new Date(bayGio(nowMs)).toISOString(), loai: LOAI_KHAI_XONG, id, phien, can_phan: false });
  return id;
}
