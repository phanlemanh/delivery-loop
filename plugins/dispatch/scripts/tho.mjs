// Ngữ cảnh phiên thợ trong đợt (DP7, spec workflow §16 T7) — CHỈ ĐỌC, không ghi byte nào. Bên đọc của
// `tiep/<dãy>.json` (bên viết: bộ phát lịch), `dieu-khien.json` (bên viết: `pha`) và ô/hồ sơ của hàng kế
// (`quyetCua` của the.mjs — một nguồn với thẻ khởi tạo và bộ phát lịch). Dãy của phiên = `phienCuaCwd`, cùng
// hàm hai hook dùng.
// feature-loop gọi lệnh này qua `trong-dot.mjs` từ BẢN LÕI của đợt, nên mọi import phải là tệp cùng thư mục.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { docJson, gocKhoChinh, phienCuaCwd, timThuMucDot } from './dot.mjs';
import { docHangViec } from './hinh-dang.mjs';
import { docPha } from './pha.mjs';
import { quyetCua } from './the.mjs';
import { CAC_KHE_PHU } from './lich.mjs';

// Việc kế của thợ — khối TRONG-DOT của SKILL feature-loop có đúng một dòng cho mỗi giá trị (ca DP7-08).
export const VIEC_KE = ['mo-hang', 'cho-nhip', 'bao-giam-sat', 'cho', 'xong'];

// `may_phu_mjs`: lệnh bọc của GÓI ĐÃ CÀI, không phải bản lõi — `may-phu.mjs` gọi `dung-cay.mjs` bên cạnh nó trên máy phụ
// theo đường `~/.claude/plugins/…`, mà `loi/` của đợt không có ở máy phụ. Bản lõi ghi nơi nó chép từ ở PHIEN-BAN.json.
const HERE = path.dirname(fileURLToPath(import.meta.url));
const thuMucGoi = () => docJson(path.join(HERE, 'PHIEN-BAN.json'), null)?.tu ?? HERE;
function khePhuS4(thuMuc, id) {
  for (const khe of CAC_KHE_PHU) {
    const chu = docJson(path.join(thuMuc, 'khoa', khe, 'chu.json'), null);
    if (chu?.phien === id && chu.loai === 's4') return { khe_s4: { khe, may: chu.may ?? null, may_phu_mjs: path.join(thuMucGoi(), 'may-phu.mjs') } };
  }
  return {};
}

export function ngucanhTho(cwd, { slug = null } = {}) {
  const thuMuc = timThuMucDot(cwd);
  if (!thuMuc) return { trong_dot: false, ly_do: 'khong-dot' };
  const hv = docHangViec(thuMuc);
  const id = phienCuaCwd(hv, cwd);
  if (!id) return { trong_dot: false, ly_do: 'khong-phai-tho' };
  const day = hv.day.find((d) => d.id === id);
  const dk = docPha(thuMuc);
  const tiep = docJson(path.join(thuMuc, 'tiep', `${id}.json`), null);
  const kq = {
    trong_dot: true,
    dot: hv.dot,
    thu_muc: thuMuc,
    day: id,
    luat: path.join(thuMuc, 'LUAT.md'),
    pha: dk.pha,
    // Khoá đầu ra giữ tên `tu_merge` (giao diện máy→phiên mà khối TRONG-DOT của SKILL feature-loop đọc — Hỏi-3 của hồ sơ
    // so-khoa-mot-nguon); giá trị đọc từ `auto_merge` đã chuẩn hoá của docPha.
    tu_merge: typeof dk.auto_merge === 'boolean' ? dk.auto_merge : null,
    hang_ke: { slug: tiep?.hang ?? null, moi: tiep?.moi ?? null, quyet: null },
    // Hạt giống nhieu-may-phu: dãy giữ một khe phụ cho ĐƠN CHẤM → s4-args bọc bộ suite qua may-phu.mjs. Vắng → khoá
    // không có mặt, đầu ra từng byte như trước.
    ...khePhuS4(thuMuc, id),
  };
  const ra = (viecKe, lyDo) => ({ ...kq, viec_ke: viecKe, ...(lyDo ? { ly_do: lyDo } : {}) });
  if (dk.pha !== 'dang-chay') return ra('cho', `pha ${dk.pha}`);
  if (!tiep) return ra('cho-nhip', 'bộ phát lịch chưa ghi hàng kế cho dãy');
  if (!tiep.hang) return tiep.xong ? ra('xong') : ra('cho', tiep.cho ?? 'chờ');
  if (slug && tiep.hang === slug) return ra('cho-nhip', `nhịp chưa thấy ${slug} xong`);
  const hang = hv.hang.find((h) => h.slug === tiep.hang) ?? { slug: tiep.hang };
  const q = quyetCua(gocKhoChinh(cwd), day, hang);
  kq.hang_ke.quyet = q.tt;
  if (q.tt === 'da-quyet') return ra('mo-hang');
  return ra('bao-giam-sat', q.tt === 'khong-build' ? `${hang.slug}: ô đã quyết «${q.decision}»` : `${hang.slug}: chưa có quyết build`);
}
