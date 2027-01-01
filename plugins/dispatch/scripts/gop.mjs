// Gộp dưới khoá merge (hồ sơ ky-den-gop, hạng I; spec hai tầng §4.4 bốn điều kiện chuyển từ lời sang mã).
// Quyết định chủ kho 23/10/2026, nguyên văn: «Chấp nhận rủi ro mục I: PR không trùng tệp với PR vừa gộp thì gộp ngay,
// không chạy lại CI; lỗi lọt qua thì CI trên nhánh chính bắt.»
//
// Bốn lối:
// · `moi-nhat`    — nhánh đã chứa đỉnh nhánh chính và CI xanh trên đúng đầu nhánh → gộp (luật cũ, không rủi ro mới);
// · `khong-trung` — nhánh chính đã tiến, nhưng tệp PR tự thêm (so với merge-base) không giao tệp của các commit vào
//                   nhánh chính kể từ merge-base → gộp ngay, không gộp nhánh chính vào nhánh, không chờ CI mới. Chỉ khi
//                   kho bật `gop_khong_chay_lai_ci` trong cấu hình đợt. Lưới: CI chạy trên nhánh chính sau gộp;
// · `cu`          — trùng tệp, hoặc khoá tắt, hoặc xung đột → như cũ: gộp nhánh chính vào nhánh, chờ CI, xét lại;
// · `cho-ci`      — CI trên đầu nhánh chưa xanh hay chưa xong.
// merge-base là base CI ĐÃ thấy hoặc cũ hơn (CI của PR chạy trên đầu nhánh hay trên bản gộp thử lúc đẩy, đều chứa
// merge-base), nên tập «tệp vào nhánh chính từ base» chỉ có thể rộng hơn cái CI chưa thấy — phép so dư về phía an toàn.
// Lệnh gộp luôn `--merge --match-head-commit <sha>`, KHÔNG `--auto`: đầu nhánh đổi sau lúc xét thì gh từ chối.
//
// Lối vào thứ hai của CHÍNH lệnh này — `gop <số PR> --theo-loi --slug <slug>` (hồ sơ loi-gop-trong-cau-ky): vòng chạy
// ngoài đợt, không khoá merge, không `tu_merge`; quyền gộp đến từ LỜI người đã gõ trong câu ký Cổng Bằng chứng, ghi
// thành một dòng sổ cùng commit với chữ ký. Lệnh vẫn qua `xetGop` rồi mới đọc sáu vế của lời ký trên ĐẦU NHÁNH của PR
// (`xetLoiKy`), và vẫn chỉ MỘT chỗ gọi `gh pr merge` (`bamGop`). Lệnh không cờ giữ nguyên hành vi trong đợt.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { docJson, ghiJsonNguyenTu, ghiSuKien, gocKhoChinh, phienCuaCwd, timThuMucDot } from './dot.mjs';
import { docCauHinh, docHangViec } from './hinh-dang.mjs';
import { docPha } from './pha.mjs';
import { DA_THONG, trangThaiHopDong } from './phat-lich.mjs';
import { xetCuaProof } from './cua-proof.mjs';
import { docUyQuyen, ghiDungQuyen, tepChamVungCam } from './uy-quyen.mjs';
import { laGiamSat } from './vai.mjs';

export const GOP_DUOC = ['moi-nhat', 'khong-trung'];
const KET_LUAN_XANH = new Set(['SUCCESS', 'NEUTRAL', 'SKIPPED']);
const CI_DO = new Set(['failure', 'timed_out', 'cancelled', 'startup_failure', 'action_required']);
const dong = (s) => String(s ?? '').split('\n').map((x) => x.trim()).filter(Boolean);

// `statusCheckRollup` của gh: CheckRun {name, status, conclusion} và StatusContext {context, state}.
export function ciXanh(rollup) {
  if (!Array.isArray(rollup) || rollup.length === 0) return { xanh: false, ly_do: 'PR chưa có check nào trên đầu nhánh' };
  const chua = [];
  for (const c of rollup) {
    const ten = c.name ?? c.context ?? '?';
    if (c.state !== undefined) {
      if (c.state !== 'SUCCESS') chua.push(`${ten}: ${c.state}`);
    } else if (c.status !== 'COMPLETED') chua.push(`${ten}: ${c.status}`);
    else if (!KET_LUAN_XANH.has(c.conclusion)) chua.push(`${ten}: ${c.conclusion}`);
  }
  return chua.length ? { xanh: false, ly_do: `check chưa xanh — ${chua.join(', ')}` } : { xanh: true };
}

// ── Tha ô đỏ sẵn (hồ sơ lenh-gop-khong-chan-vi-do-san, GD1 — khoá `gop_tha_o_do_san`) ──────────────────────────────────
// Kết cục của một ô: CheckRun {status, conclusion} · StatusContext {state}. CHỈ thất bại thật (`FAILURE`) là đỏ: ô bị huỷ,
// hết giờ, lỗi khởi động, chờ người, cũ hay StatusContext `ERROR` là «khác» — ở nhánh chính chúng không chứng gì về ô của PR.
export function ketCucO(c) {
  if (c.state !== undefined) {
    if (c.state === 'SUCCESS') return 'xanh';
    if (c.state === 'FAILURE') return 'do';
    return c.state === 'PENDING' || c.state === 'EXPECTED' ? 'chua-xong' : 'khac';
  }
  if (c.status !== 'COMPLETED') return 'chua-xong';
  if (KET_LUAN_XANH.has(c.conclusion)) return 'xanh';
  return c.conclusion === 'FAILURE' ? 'do' : 'khac';
}
const tenO = (c) => c.name ?? c.context ?? '?';

// MỘT câu hỏi graphql: cờ «bắt buộc» của từng ô trên đầu PR (`isRequired(pullRequestNumber:)` — phủ cả bộ luật nhánh lẫn
// luật bảo vệ nhánh kiểu cũ) và bảng kiểm của commit đỉnh nhánh chính. Gửi số PR và sha 40 ký tự (không gửi tên ref).
// Ca AC-1 khuon-that ghim câu này bằng đúng câu đã dùng để chụp một câu trả lời THẬT của GitHub.
export const CAU_HOI_THA = 'query($owner:String!,$repo:String!,$pr:Int!,$dinh:GitObjectID!){repository(owner:$owner,name:$repo){pullRequest(number:$pr){commits(last:1){nodes{commit{oid statusCheckRollup{contexts(first:100){pageInfo{hasNextPage} nodes{__typename ... on CheckRun{name status conclusion isRequired(pullRequestNumber:$pr)} ... on StatusContext{context state isRequired(pullRequestNumber:$pr)}}}}}}}} object(oid:$dinh){... on Commit{oid statusCheckRollup{contexts(first:100){pageInfo{hasNextPage} nodes{__typename ... on CheckRun{name status conclusion} ... on StatusContext{context state}}}}}}}}';

// Đọc câu trả lời: {ok: true, pr: [{ten, bat_buoc, ket_cuc}], dinh: [{ten, ket_cuc}]} hay {ok: false, nguyen_nhan}. Mọi chỗ
// lệch khuôn là «không đọc được» — chiều an toàn: không tha ô nào.
export function docBangKiemTha(raw, { sha, dinh }) {
  const khong = (nguyen_nhan) => ({ ok: false, nguyen_nhan });
  let j;
  try {
    j = JSON.parse(raw);
  } catch {
    return khong('câu trả lời không phải JSON');
  }
  const repo = j?.data?.repository;
  const prc = repo?.pullRequest?.commits?.nodes?.[0]?.commit;
  const bangPr = prc?.statusCheckRollup?.contexts;
  if (!prc || !Array.isArray(bangPr?.nodes)) return khong('thiếu bảng kiểm của đầu PR');
  if (prc.oid !== sha) return khong(`đầu PR trong câu trả lời (${String(prc.oid).slice(0, 7)}) khác commit đang xét (${sha.slice(0, 7)})`);
  if (bangPr.pageInfo?.hasNextPage !== false) return khong('bảng kiểm của PR còn trang sau (quá 100 ô)');
  const dc = repo?.object;
  const bangDinh = dc?.statusCheckRollup?.contexts;
  if (!dc || !Array.isArray(bangDinh?.nodes)) return khong('thiếu bảng kiểm của đỉnh nhánh chính');
  if (dc.oid !== dinh) return khong(`commit đỉnh trong câu trả lời (${String(dc.oid).slice(0, 7)}) khác sha đã gửi (${dinh.slice(0, 7)})`);
  if (bangDinh.pageInfo?.hasNextPage !== false) return khong('bảng kiểm của đỉnh nhánh chính còn trang sau (quá 100 ô)');
  return {
    ok: true,
    pr: bangPr.nodes.map((c) => ({ ten: tenO(c), bat_buoc: c.isRequired === true, ket_cuc: ketCucO(c) })),
    dinh: bangDinh.nodes.map((c) => ({ ten: tenO(c), ket_cuc: ketCucO(c) })),
  };
}

// Xét tha khi bảng kiểm của đầu PR chưa xanh. Trả {tha: true, tha_o, tha_dinh, cau} hay {tha: false, ly_do}. Chỉ đọc
// GitHub khi MỌI ô chưa xanh đã xong và đỏ thật; ô đang chạy hay xong với kết cục khác → «chờ CI» như bản trước (`lyDoCi`).
// `dinh` vắng → lấy `origin/<nhanh>` rồi `rev-parse` (chuyến gộp truyền đỉnh nó đã lấy).
export function xetThaO({ io, pr, sha, rollup, nhanh, dinh = null, lyDoCi }) {
  const doTen = new Set();
  for (const c of Array.isArray(rollup) ? rollup : []) {
    const kc = ketCucO(c);
    if (kc === 'xanh') continue;
    if (kc !== 'do') return { tha: false, ly_do: lyDoCi };
    doTen.add(tenO(c));
  }
  if (!doTen.size) return { tha: false, ly_do: lyDoCi };
  const khongDoc = (nn) => ({ tha: false, ly_do: `${lyDoCi} · không đọc được bảng kiểm để xét tha: ${nn}` });
  let d = dinh;
  if (!d) {
    io.chay('git', ['fetch', '-q', 'origin', nhanh]);
    d = io.chay('git', ['rev-parse', `origin/${nhanh}`]).trim();
  }
  let raw;
  try {
    raw = io.chay('gh', ['api', 'graphql', '-F', 'owner={owner}', '-F', 'repo={repo}', '-F', `pr=${pr}`, '-f', `dinh=${d}`, '-f', `query=${CAU_HOI_THA}`]);
  } catch (e) {
    return khongDoc(`lệnh gh lỗi (${dongDauLoi(e)})`);
  }
  const doc = docBangKiemTha(raw, { sha, dinh: d });
  if (!doc.ok) return khongDoc(doc.nguyen_nhan);
  const batBuoc = new Set(doc.pr.filter((x) => x.bat_buoc).map((x) => x.ten));
  const tha = [];
  const khong = [];
  for (const ten of [...doTen].sort()) {
    if (batBuoc.has(ten)) { khong.push({ ten, vi: 'bắt buộc' }); continue; }
    const oDinh = doc.dinh.filter((x) => x.ten === ten).map((x) => x.ket_cuc);
    if (!oDinh.length || oDinh.some((kc) => kc === 'xanh' || kc === 'khac')) {
      khong.push({ ten, vi: 'không đỏ ở đỉnh nhánh chính' });
      continue;
    }
    if (oDinh.some((kc) => kc === 'chua-xong')) { khong.push({ ten, vi: 'ô cùng tên ở đỉnh nhánh chính chưa xong' }); continue; }
    tha.push(ten);
  }
  if (khong.length) return { tha: false, ly_do: `check chưa xanh — không tha ô đỏ: ${khong.map((x) => `${x.ten} (${x.vi})`).join(', ')}` };
  return { tha: true, tha_o: tha, tha_dinh: d, cau: `tha ô không bắt buộc đỏ sẵn ở đỉnh nhánh chính ${d.slice(0, 7)}: ${tha.join(', ')}` };
}

// Dòng thời gian của PR (hồ sơ lenh-gop-di-tron-duong, Hỏi-2): có sự kiện `convert_to_draft` → người đã chuyển PR về nháp
// sau khi mở, cái giữ của người; trả câu chặn. Không có → máy mở nháp, trả null. Đọc lỗi → chặn nêu dòng lỗi, không đoán.
function nguoiGiuNhap(io, pr) {
  let ra;
  try {
    ra = io.chay('gh', ['api', `repos/{owner}/{repo}/issues/${pr}/timeline`, '--paginate', '--jq', '.[].event']);
  } catch (e) {
    return `PR #${pr} còn nháp mà không đọc được dòng thời gian của nó (${dongDauLoi(e)}) — chưa biết ai để nháp, không chuyển sẵn sàng`;
  }
  return dong(ra).includes('convert_to_draft') ? `PR #${pr} bị chuyển về nháp sau khi mở — cái giữ của người; người gỡ bằng «gh pr ready ${pr}» rồi chạy lại` : null;
}

// `boHoSo` (lối ngoài hàng, #4-6): bỏ đúng một bước — xét hồ sơ đã ký trên đầu PR; mọi bước khác giữ nguyên.
// PR nháp (hồ sơ lenh-gop-di-tron-duong, Hỏi-2): nháp có hai nghĩa — máy mở nháp cuối S3 để CI chạy sớm, hay người chuyển
// về nháp để giữ PR. Lối ngoài hàng không có hồ sơ để biết ai giữ → chặn, gọi lệnh kế. Lối có hồ sơ: chỉ khi hồ sơ trên đầu
// PR đã thông VÀ dòng thời gian chưa từng có `convert_to_draft` thì kết quả gộp mang `chuyen_san_sang` — `bamGop` chuyển
// sẵn sàng ngay trước lời gọi gộp; bước xét này không đổi trạng thái PR nào.
export function xetGop({ io, cfg, pr, slug, boHoSo = false }) {
  const git = (args) => io.chay('git', args);
  const v = JSON.parse(io.chay('gh', ['pr', 'view', String(pr), '--json', 'number,state,isDraft,mergeable,headRefOid,headRefName,baseRefName,statusCheckRollup']));
  if (v.state !== 'OPEN') return { duong: 'chan', ly_do: `PR #${pr} không mở (${v.state})` };
  if (v.isDraft && boHoSo) return { duong: 'chan', ly_do: `PR #${pr} còn nháp — PR ngoài hàng không có hồ sơ để biết máy hay người để nháp: chuyển sẵn sàng bằng «gh pr ready ${pr}» rồi chạy lại` };
  const sha = v.headRefOid;
  const docTrangThai = () => {
    try {
      return trangThaiHopDong(git(['show', `${sha}:_acceptance/${slug}/contract.md`]));
    } catch {
      return null;
    }
  };
  let nhap = false;
  if (v.isDraft && !boHoSo) {
    git(['fetch', '-q', 'origin', v.baseRefName, v.headRefName]);
    const stNhap = docTrangThai();
    if (!DA_THONG.includes(stNhap)) return { duong: 'chan', sha, ly_do: `PR #${pr} còn nháp và hồ sơ ${slug} trên đầu PR ở «${stNhap ?? 'không có'}» — chưa ký, chưa thông` };
    const giu = nguoiGiuNhap(io, pr);
    if (giu) return { duong: 'chan', sha, ly_do: giu };
    nhap = true;
  }
  const gopDuoc = (kq) => (nhap ? { ...kq, chuyen_san_sang: true } : kq);
  if (v.mergeable === 'CONFLICTING') return { duong: 'cu', sha, ly_do: 'PR xung đột với nhánh chính — gộp nhánh chính vào nhánh, gỡ xung đột' };
  const ciPr = ciXanh(v.statusCheckRollup);
  // GD1 (khoá `gop_tha_o_do_san`): bảng kiểm chưa xanh thì xét tha; khoá tắt thì không đọc gì thêm, y như bản trước.
  const tha = ciPr.xanh || cfg.gop_tha_o_do_san !== true ? null : xetThaO({ io, pr, sha, rollup: v.statusCheckRollup, nhanh: v.baseRefName, lyDoCi: ciPr.ly_do });
  const ci = tha ? { xanh: tha.tha, ly_do: tha.ly_do } : ciPr;
  if (!ci.xanh) return { duong: 'cho-ci', sha, ly_do: ci.ly_do };
  const kq = sauCi({ io, cfg, v, sha, slug, boHoSo, gopDuoc, docTrangThai });
  // Dấu tha chỉ đi theo kết quả gộp được: lần đã tha ở bước CI mà rốt cuộc chặn hay về lối cũ không phải một lần tha,
  // để «số dòng gop mang tha_o» bằng đúng số lần lệnh đi lối tha (AC-5).
  return tha && GOP_DUOC.includes(kq.duong) ? { ...kq, tha_o: tha.tha_o, tha_dinh: tha.tha_dinh, ly_do: `${kq.ly_do} · ${tha.cau}` } : kq;
}

// Phần sau bước xét CI của `xetGop` — hồ sơ, cửa proof, nhánh đã chứa đỉnh, lối nhanh — tách ra để kết quả gộp được của
// mọi lối mang dấu tha (GD1) khi bước xét CI đã tha.
function sauCi({ io, cfg, v, sha, slug, boHoSo, gopDuoc, docTrangThai }) {
  const git = (args) => io.chay('git', args);
  git(['fetch', '-q', 'origin', v.baseRefName, v.headRefName]);
  const st = boHoSo ? null : docTrangThai();
  if (!boHoSo && !DA_THONG.includes(st)) return { duong: 'chan', sha, ly_do: `hồ sơ ${slug} trên đầu PR ở «${st ?? 'không có'}» — chưa ký, chưa thông` };
  const dinh = git(['rev-parse', `origin/${v.baseRefName}`]).trim();
  const mb = git(['merge-base', sha, dinh]).trim();
  // Cửa proof (hồ sơ chuyen-gop): hồ sơ mang món mặc-ký chỉ tự gộp ở kho đã khai proof check — luật đọc ở nhánh chính.
  const cp = xetCuaProof({ io, sha, dinh, mb, slug, rollup: v.statusCheckRollup });
  if (!cp.qua) return { duong: 'chan', sha, ly_do: cp.ly_do };
  if (mb === dinh) return gopDuoc({ duong: 'moi-nhat', sha, ly_do: 'nhánh đã chứa đỉnh nhánh chính; CI xanh trên đúng đầu nhánh' });
  const tien = Number(git(['rev-list', '--count', `${mb}..${dinh}`]).trim());
  if (cfg.gop_khong_chay_lai_ci !== true) return { duong: 'cu', sha, ly_do: `nhánh chính đã tiến ${tien} commit từ base của CI; khoá gop_khong_chay_lai_ci tắt — gộp nhánh chính vào nhánh, chờ CI` };
  const tepPr = dong(git(['diff', '--name-only', '--no-renames', mb, sha]));
  const tepChinh = new Set(dong(git(['diff', '--name-only', '--no-renames', mb, dinh])));
  const trung = tepPr.filter((t) => tepChinh.has(t));
  if (trung.length) return { duong: 'cu', sha, trung, ly_do: `trùng ${trung.length} tệp với ${tien} commit vào nhánh chính từ base của CI (${trung.slice(0, 5).join(', ')}) — gộp nhánh chính vào nhánh, chờ CI` };
  // Lưới của lối nhanh là CI nhánh chính — đọc nó, không dặn bằng lời (gap-probe P1): đỉnh đã đỏ thì không gộp nhanh
  // chồng lên, lỗi sẽ khó quy về một PR. Không đọc được → lối cũ.
  let ciChinh;
  try {
    ciChinh = JSON.parse(io.chay('gh', ['run', 'list', '--branch', v.baseRefName, '--commit', dinh, '--json', 'name,status,conclusion', '--limit', '50']));
  } catch {
    return { duong: 'cu', sha, ly_do: `không đọc được CI nhánh chính ở đỉnh ${dinh.slice(0, 7)} — gộp nhánh chính vào nhánh, chờ CI` };
  }
  let doChinh = ciChinh.filter((r) => r.status === 'completed' && CI_DO.has(r.conclusion)).map((r) => r.name);
  // Lưới khai (GD2 — khoá `luoi_gop_nhanh`): chỉ luồng trong danh sách đỏ mới đưa về lối cũ; luồng lưới không có lượt nào ở
  // đỉnh thì không đọc được lưới → lối cũ (tên gõ sai không thành lối nhanh không lưới). Vắng khoá = mọi luồng đều tính.
  const luoi = cfg.luoi_gop_nhanh;
  let boQua = [];
  if (Array.isArray(luoi)) {
    const vang = luoi.filter((t) => !ciChinh.some((r) => r.name === t));
    if (vang.length) return { duong: 'cu', sha, ly_do: `luồng lưới ${vang.join(', ')} không có lượt ở đỉnh nhánh chính ${dinh.slice(0, 7)} — không đọc được lưới; gộp nhánh chính vào nhánh, chờ CI` };
    boQua = [...new Set(doChinh.filter((t) => !luoi.includes(t)))].sort();
    doChinh = doChinh.filter((t) => luoi.includes(t));
  }
  if (doChinh.length) return { duong: 'cu', sha, ly_do: `CI nhánh chính đỏ ở đỉnh ${dinh.slice(0, 7)} (${doChinh.join(', ')}) — không gộp nhanh chồng lên nhánh đỏ; gộp nhánh chính vào nhánh, chờ CI` };
  const kqNhanh = gopDuoc({ duong: 'khong-trung', sha, tep_pr: tepPr.length, tep_chinh: tepChinh.size, ly_do: `không tệp nào trùng (${tepPr.length} tệp của PR · ${tepChinh.size} tệp vào nhánh chính qua ${tien} commit) — gộp ngay, không chạy lại CI; lưới: CI trên nhánh chính sau gộp` });
  return boQua.length ? { ...kqNhanh, luong_bo_qua: boQua, ly_do: `${kqNhanh.ly_do} · bỏ qua luồng ngoài lưới đỏ ở đỉnh: ${boQua.join(', ')}` } : kqNhanh;
}

// ── Lời gộp trong câu ký (hồ sơ loi-gop-trong-cau-ky) ───────────────────────────────────────────────────────────
// Danh sách ĐÓNG các dạng lời gộp người gõ, chữ thường. Bản gốc là khối luật «danh sách đóng lời gộp» trong bản luật
// ngôn ngữ mặt người của gói nghiệm thu; gói điều phối tự đứng được nên giữ bản chép này, ca GL-5a so nó với khối luật.
export const DANG_LOI_GOP = {
  gop: ['gộp: khi ci xanh', 'gộp khi ci xanh', 'gộp: khi xanh', 'gộp khi xanh'],
  chua: ['gộp: chưa', 'chưa gộp'],
};
const TIEN_TO_O_KY = /^ký hay trả\s*:\s*/;
const VE_KY = /^ký(\s*:.*)?(\s*,\s*phút\s*\d+)?$/;
const chuanVe = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase();
function loiCuaVe(ve) {
  if (DANG_LOI_GOP.gop.includes(ve)) return 'gop';
  if (DANG_LOI_GOP.chua.includes(ve)) return 'chua-gop';
  const than = ve.replace(TIEN_TO_O_KY, '');
  if (than.startsWith('trả lại')) return 'tra-lai';
  if (VE_KY.test(than)) return 'chu-ky';
  return null;
}

// Đọc MỘT câu người gõ: chuẩn hoá NFC, tách vế bằng `;`, bỏ vế rỗng, không phân biệt hoa thường. Dạng ngoài danh sách
// không thuộc lối nào — máy không đoán. Có lời gộp ⇔ có vế gộp · không vế chưa-gộp · có vế ký · không vế trả lại.
export function docCau(cau) {
  const loi = String(cau ?? '').normalize('NFC').split(';').map(chuanVe).filter(Boolean).map(loiCuaVe);
  if (loi.includes('tra-lai')) return { co_loi_gop: false, ly_do: 'câu ghi là trả lại' };
  if (!loi.includes('chu-ky')) return { co_loi_gop: false, ly_do: 'câu ghi không mang chữ ký' };
  if (!loi.includes('gop') || loi.includes('chua-gop')) return { co_loi_gop: false, ly_do: 'câu ghi không mang lời gộp' };
  return { co_loi_gop: true, ly_do: null };
}

// Đọc sổ quyết định: dòng CUỐI có `stage: gate2` mang khoá `loi_gop`, và chỉ dòng ấy — sổ chỉ thêm nên dòng sau thay
// dòng trước; dòng cuối không đạt thì KHÔNG lùi về dòng cũ hơn. Dòng JSON hỏng bỏ qua. `co` là kết cục sau khi đọc lại
// CHÍNH câu ghi trong dòng (không tin ô `decision` của phiên đã ghi dòng).
export function docLoiGop(soText) {
  let cuoi = null;
  for (const d of String(soText ?? '').split(/\r?\n/)) {
    if (!d.trim()) continue;
    let o;
    try {
      o = JSON.parse(d);
    } catch {
      continue;
    }
    if (o !== null && typeof o === 'object' && o.stage === 'gate2' && Object.hasOwn(o, 'loi_gop')) cuoi = o;
  }
  if (!cuoi) return { co: false, ly_do: 'không có dòng lời gộp trong sổ', id: null, cau: null };
  const id = typeof cuoi.id === 'string' ? cuoi.id : null;
  const cau = cuoi.loi_gop?.cau;
  if (typeof cau !== 'string') return { co: false, ly_do: 'dòng lời gộp cuối không mang câu', id, cau: null };
  const kq = docCau(cau);
  return { co: kq.co_loi_gop, ly_do: kq.ly_do ?? 'câu ghi mang lời gộp', id, cau };
}

// Khoá kho `feature_loop.merge_on_signoff` (tên cũ `gop_theo_loi_ky` — sổ khoá, hồ sơ so-khoa-mot-nguon): đọc theo dòng
// (gói không nạp bộ đọc YAML). CHỈ `true` trần, hoặc `true` kèm chú thích đuôi, là bật; vắng, `false`, `"true"`, `True`,
// `yes`… là tắt — cùng phán quyết với bộ dựng thẻ. Khoá phải là con TRỰC TIẾP của `feature_loop`. `chuanHoa` là hàm của
// sổ khoá của LÕI (nạp cùng bộ đọc chữ ký): có thì văn bản đi qua nó và đọc tên mới (tên cũ đã được đổi thành tên mới,
// hai tên khác giá trị → tắt). Lõi đời trước không có sổ khoá → đọc tên mới, vắng thì tên cũ — kho đã đổi tên vẫn bật được
// ở lõi cũ, kho chưa đổi tên giữ hành vi cũ.
export function khoaGopTheoLoi(text, chuanHoa = null) {
  let goc = String(text ?? '');
  let ten = ['merge_on_signoff', 'gop_theo_loi_ky'];
  if (typeof chuanHoa === 'function') {
    const r = chuanHoa(goc);
    if (r.do.length) return false;
    goc = r.text;
    ten = ['merge_on_signoff'];
  }
  const dong = goc.split(/\r?\n/);
  const i = dong.findIndex((d) => /^feature_loop:\s*(#.*)?$/.test(d));
  if (i < 0) return false;
  const giaTri = {};
  let thut = null;
  for (let j = i + 1; j < dong.length; j++) {
    const d = dong[j];
    if (!d.trim() || /^\s*#/.test(d)) continue;
    if (/^\S/.test(d)) break;
    const lui = d.length - d.trimStart().length;
    thut ??= lui;
    if (lui !== thut) continue;
    for (const t of ten) {
      const m = new RegExp(`^\\s+${t}:(.*)$`).exec(d);
      if (m && !(t in giaTri)) giaTri[t] = /^\s+true(\s+#.*)?\s*$/.test(m[1]);
    }
  }
  const dau = ten.find((t) => t in giaTri);
  return dau ? giaTri[dau] : false;
}

// Bộ đọc chữ ký của LÕI (hồ sơ va-chu-ky-giu-cho-lenh-gop): vế chữ ký của lối theo lời hỏi `chuKyThat` của
// acceptance-gate — một bảng giữ chỗ với lõi và lưới trước-gộp, không chép bảng sang gói này. Gốc lõi đến từ cờ `--loi`,
// dòng lệnh ở SKILL S5 và lệnh ký giải bằng `resolve-plugin.mjs` (ADR 0003); thiếu cờ thì CHỈ thử bố cục nguồn
// `plugins/acceptance-gate/` cạnh gói (kho tự host kit). Gói không tự dò bộ đệm cài, không sắp số bản. Gốc truyền vào vẫn
// được kiểm (có tệp, xuất `chuKyThat`); không có bộ đọc dùng được → lối theo lời CHẶN, không rơi về phép hỏi-có-chữ cũ.
const TEP_BO_DOC = path.join('lib', 'evidence-core.cjs');
const GOC_NGUON = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'acceptance-gate');
const LENH_GIAI = 'AG=$(node <feature-loop>/scripts/resolve-plugin.mjs --plugin acceptance-gate --require lib/evidence-core.cjs) rồi thêm --loi "$AG"';
export function napBoDocChuKy({ cwd = process.cwd(), loi = null } = {}) {
  const goc = loi === null ? GOC_NGUON : path.resolve(cwd, loi);
  const tep = path.join(goc, TEP_BO_DOC);
  let vi = null;
  let coTep = false;
  try {
    coTep = fs.statSync(tep).isFile();
    if (coTep) vi = createRequire(import.meta.url)(tep).chuKyThat;
  } catch {
    // tệp vắng hay nạp lỗi: chặn ở dưới, không nuốt thành «có chữ là ký»
  }
  let chuanHoa = null;
  try {
    chuanHoa = createRequire(import.meta.url)(path.join(goc, 'scripts', 'so-khoa.cjs')).chuanHoa ?? null;
  } catch {
    // lõi đời trước chưa có sổ khoá: đọc tên cũ như trước vòng
  }
  if (typeof vi === 'function') return { chuKyThat: vi, chuanHoa };
  const viTri = loi === null ? 'bố cục nguồn cạnh gói' : 'cờ --loi';
  const ly = coTep ? `${tep} (${viTri}) không xuất chuKyThat` : `${tep} (${viTri})`;
  return { loi: `không tìm thấy bộ đọc chữ ký của lõi — đã thử: ${ly} · giải gốc lõi: ${LENH_GIAI}` };
}

// Vế chữ ký trên báo cáo bằng chứng: `chuKyThat` của lõi quyết ký hay chưa (kể cả giá trị giữ chỗ); ký rồi thì trả
// NGUYÊN dòng `human_signoff` — nó là mũi tìm của `git log -S` ở vế «cùng commit». `giuCho` mang giá trị giữ chỗ để
// thông điệp chặn gọi tên nó.
function dongChuKy(text, chuKyThat) {
  const ck = chuKyThat(text ?? null);
  if (!ck.signed) return { dong: null, giuCho: ck.placeholder ? ck.value : null };
  const dong = String(text ?? '').split(/\r?\n/);
  const dau = dong.findIndex((d) => d.trim() !== '');
  if (dau < 0 || !/^---\s*$/.test(dong[dau])) return { dong: null, giuCho: null };
  for (let j = dau + 1; j < dong.length && !/^---\s*$/.test(dong[j]); j++) {
    const m = /^human_signoff[ \t]*[:=](.*)$/i.exec(dong[j]);
    if (!m) continue;
    const v = m[1].replace(/^\s*#.*$/, '').replace(/\s+#.*$/, '').trim().replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1').trim();
    return { dong: v ? dong[j].trimEnd() : null, giuCho: null };
  }
  return { dong: null, giuCho: null };
}

// Sáu vế của lời ký, đọc TRÊN ĐẦU NHÁNH của PR (`git show <sha>:…`), không đọc cây làm việc. Thiếu vế nào thì trả tên
// vế ấy. Phần tử đầu của DA_THONG là trạng thái hồ sơ do NGƯỜI ký; hồ sơ máy đã thông không có câu người gõ nên không
// có lời gộp (ca GL-6b giữ cả hai chiều).
const DA_KY_NGUOI = DA_THONG[0];
export function xetLoiKy({ io, sha, slug, chuKyThat, chuanHoa = null }) {
  const doc = (tep) => {
    try {
      return io.chay('git', ['show', `${sha}:${tep}`]);
    } catch {
      return null;
    }
  };
  const khong = (ly_do) => ({ duoc: false, ly_do });
  const hs = `_acceptance/${slug}`;
  if (!khoaGopTheoLoi(doc('_acceptance/config.yaml'), chuanHoa)) return khong('kho chưa bật feature_loop.merge_on_signoff trên đầu nhánh');
  const st = trangThaiHopDong(doc(`${hs}/contract.md`) ?? '');
  // Hồ sơ máy đã thông (hồ sơ lenh-gop-di-tron-duong, GO2): giữ từ chối, đánh dấu để lệnh nối đúng một lệnh kế.
  if (st !== DA_KY_NGUOI) return { ...khong(`hồ sơ ${slug} trên đầu PR ở «${st ?? 'không có'}» — lời gộp chỉ có ở hồ sơ đã ký`), ...(st === 'machine-cleared' ? { may_thong: true } : {}) };
  const ck = dongChuKy(doc(`${hs}/evidence-report.md`), chuKyThat);
  if (ck.giuCho) return khong(`báo cáo bằng chứng trên đầu PR không có chữ ký người — «${ck.giuCho}» là chữ ký giữ chỗ`);
  const chuKy = ck.dong;
  if (!chuKy) return khong('báo cáo bằng chứng trên đầu PR không có chữ ký người');
  const loi = docLoiGop(doc(`${hs}/decisions.jsonl`));
  if (!loi.co) return khong(loi.ly_do);
  // Dòng lời gộp phải SINH CÙNG COMMIT với chữ ký hiện hành: hồ sơ chấm lại rồi ký lại mà lần ký mới không ghi dòng
  // nào thì dòng của lần ký cũ hết hiệu lực. `git log -S` trả commit gần nhất đổi số lần chuỗi có mặt trong tệp.
  // Không lần được lịch sử (git lỗi) thì coi như không cùng commit — chiều an toàn.
  const sinh = (mui, tep) => {
    try {
      return io.chay('git', ['log', '-1', '--format=%H', `-S${mui}`, sha, '--', tep]).trim();
    } catch {
      return '';
    }
  };
  const cDong = loi.id ? sinh(`"${loi.id}"`, `${hs}/decisions.jsonl`) : '';
  const cKy = sinh(chuKy, `${hs}/evidence-report.md`);
  if (!cDong || cDong !== cKy) return khong('dòng lời gộp không sinh cùng commit với chữ ký hiện hành');
  return { duoc: true, ly_do: `lời gộp trong câu ký (dòng ${loi.id}, cùng commit chữ ký ${cKy.slice(0, 7)})` };
}

// Check ĐỎ HẲN trên đầu nhánh: `CheckRun` đã xong mà kết luận không thuộc xanh, `StatusContext` ở FAILURE/ERROR. Check
// còn chạy hay còn xếp hàng không tính — chờ thêm thì có thể xanh; đỏ hẳn thì chờ vô ích.
export function ciDo(rollup) {
  if (!Array.isArray(rollup)) return [];
  const doHan = [];
  for (const c of rollup) {
    const ten = c.name ?? c.context ?? '?';
    if (c.state !== undefined) {
      if (c.state === 'FAILURE' || c.state === 'ERROR') doHan.push(ten);
    } else if (c.status === 'COMPLETED' && !KET_LUAN_XANH.has(c.conclusion)) doHan.push(ten);
  }
  return doHan;
}

// Nhịp hỏi lại trạng thái check khi lệnh tự chờ CI: 30 giây, đổi bằng biến môi trường (ca rút ngắn).
const NHIP_CHO_MS = 30_000;
const nhipCho = () => {
  const n = Number(process.env.DIEU_PHOI_NHIP_CHO_MS);
  return Number.isFinite(n) && n > 0 ? n : NHIP_CHO_MS;
};
const nguDongBo = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

// Lối theo lời ký: bốn điều kiện của `xetGop` (không cấu hình đợt nên không có lối nhanh «không trùng tệp»), rồi sáu vế
// của lời ký trên đúng sha vừa xét. `gh`/`git` lỗi → ném một dòng.
// Chờ CI là việc của LỆNH (`choCi` phút, cờ `--cho-ci`): check còn chạy và còn giờ → ngủ một nhịp rồi hỏi lại — mỗi lượt
// lấy đầu nhánh MỚI, nên các vế và lệnh gộp theo đúng sha của lượt xanh; một check đỏ hẳn → chặn ngay, không hỏi lại;
// hết giờ → lối chờ CI (mã thoát 4). `xetGop` không trả bảng check, nên lệnh nghe lại chính câu trả lời `gh pr view`.
const dongDauLoi = (e) => String(e?.stderr ?? '').split('\n').map((x) => x.trim()).find(Boolean) ?? String(e?.message ?? e).split('\n')[0];
function xetTheoLoi({ io, pr, slug, choCi, ngu, chuKyThat, chuanHoa = null }) {
  const han = Date.now() + choCi * 60_000;
  let xem = '';
  const ioNghe = {
    chay: (cmd, args) => {
      const ra = io.chay(cmd, args);
      if (cmd === 'gh' && args[0] === 'pr' && args[1] === 'view') xem = ra;
      return ra;
    },
  };
  for (;;) {
    let kq;
    let doHan = [];
    try {
      kq = xetGop({ io: ioNghe, cfg: {}, pr, slug });
      if (kq.duong === 'cho-ci') doHan = ciDo(JSON.parse(xem).statusCheckRollup);
    } catch (e) {
      throw new Error(`gop: không xét được PR #${pr} — ${dongDauLoi(e)}`);
    }
    if (kq.duong === 'cho-ci') {
      if (doHan.length) return { duong: 'chan', sha: kq.sha, ly_do: `CI đỏ trên đầu nhánh — ${doHan.join(', ')}` };
      if (!(choCi > 0)) return kq;
      if (Date.now() >= han) return { ...kq, ly_do: `hết ${choCi} phút chờ CI — ${kq.ly_do}` };
      ngu(nhipCho());
      continue;
    }
    if (!GOP_DUOC.includes(kq.duong)) return kq;
    const loi = xetLoiKy({ io, sha: kq.sha, slug, chuKyThat, chuanHoa });
    return loi.duoc ? { ...kq, ly_do: `${kq.ly_do} · ${loi.ly_do}` } : { duong: 'chan', sha: kq.sha, ly_do: loi.ly_do, ...(loi.may_thong ? { may_thong: true, ...(kq.chuyen_san_sang ? { nhap: true } : {}) } : {}) };
  }
}

// Chỗ DUY NHẤT gọi `gh pr merge` — cả lệnh trong đợt lẫn lối theo lời ký đi qua đây. PR nháp máy mở mà hồ sơ đã thông
// (`chuyen_san_sang` của `xetGop`) được chuyển sẵn sàng ngay TRƯỚC lời gọi gộp — sau mọi phép xét của mọi lối (lối theo
// lời: sau `xetLoiKy`; lối theo quyền: sau dòng `dung-quyen`).
function bamGop(io, pr, kq, xet) {
  const gopNgay = !xet && GOP_DUOC.includes(kq.duong);
  if (gopNgay) {
    if (kq.chuyen_san_sang) io.chay('gh', ['pr', 'ready', String(pr)]);
    io.chay('gh', ['pr', 'merge', String(pr), '--merge', '--match-head-commit', kq.sha]);
  }
  return gopNgay;
}

// Lời của lần chuyển sẵn sàng: gộp ngay thì câu mở đầu bằng việc đã chuyển; chỉ xét thì nói lệnh không --xet sẽ chuyển.
function voiNhap(kq, pr, xet) {
  if (!kq.chuyen_san_sang || !GOP_DUOC.includes(kq.duong)) return kq;
  return { ...kq, ly_do: xet ? `PR còn nháp — lệnh không --xet sẽ chuyển sẵn sàng trước khi gộp · ${kq.ly_do}` : `đã chuyển PR #${pr} từ nháp sang sẵn sàng · ${kq.ly_do}` };
}

// Lệnh kế của lời gộp gặp hồ sơ máy đã thông (GO2): hồ sơ ấy không có câu ký của người nên không có lời gộp (ADR 0029);
// câu từ chối gọi đúng MỘT lệnh chạy được — trong đợt: lệnh gộp theo hàng của dãy (nó tự chuyển sẵn sàng PR nháp máy mở);
// ngoài đợt: lời gọi gộp của người trên đúng đầu PR. PR còn nháp mà chưa từng rời nháp (`nhap` của `xetTheoLoi`) thì GitHub
// từ chối gộp, nên dòng lệnh của người chuyển sẵn sàng trước, trong CÙNG một dòng.
function lenhKeMayThong(cwd, pr, slug, sha, nhap) {
  const thuMuc = timThuMucDot(cwd);
  if (thuMuc) return `trong đợt, gộp bằng lệnh của dãy: giữ khoá merge rồi chạy «node ${path.join(thuMuc, 'loi', 'dieu-phoi.mjs')} gop ${pr} --slug ${slug}»`;
  const gopNguoi = `gh pr merge ${pr} --merge --match-head-commit ${sha}`;
  const lenh = nhap ? `gh pr ready ${pr} && ${gopNguoi}` : gopNguoi;
  return `hồ sơ máy đã thông không có câu ký của người — bấm gộp là của người${nhap ? ' (PR còn nháp: chuyển sẵn sàng trước)' : ''}: «${lenh}»`;
}

const IO_THAT = (cwd) => ({ chay: (cmd, args) => execFileSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'], timeout: 120_000 }) });
// Dấu vết tha (GD1) và luồng bỏ qua (GD2) cho dòng `gop` — mỗi khoá CHỈ có mặt khi lần xét có tha hay có bỏ qua; lần xét
// không tha gì ghi đúng tập khoá của bản trước.
const vetTha = (kq) => ({ ...(kq.tha_o ? { tha_o: kq.tha_o, tha_dinh: kq.tha_dinh } : {}), ...(kq.luong_bo_qua ? { luong_bo_qua: kq.luong_bo_qua } : {}) });

// ── Gộp theo quyền của giám sát (ADR 0030, hồ sơ giam-sat-doc-ban-uy-quyen) ─────────────────────────────────────────
// Lối thứ ba của CHÍNH lệnh này — `gop <số PR> --slug <slug> --theo-quyen --phien <mã giám sát>`: giám sát thành người
// gọi hợp lệ khi ô `tu_merge` của đợt bật (Hỏi-2 lối A của ADR) VÀ bản uỷ quyền ở đỉnh nhánh chính nhận `merge`. Lệnh giữ
// khoá `merge` bằng `mkdir` (nguyên tử, cùng cách bộ phát lịch cấp) để không gộp chồng lên một dãy; `xetGop` quyết KHÔNG
// ĐỔI; PR chạm vùng cấm thì bấm gộp là của người (và hộp quyết định của đợt nhận một mục — `chanVungCam`); dòng
// `dung-quyen` ghi TRƯỚC lời gọi gộp. Mọi lối sau lúc giữ khoá — chặn,
// sổ hỏng, `gh` lỗi — nhả khoá của chính giám sát trong MỘT khối `finally`.
const chanQuyen = (ly_do, sha = null) => ({ duong: 'chan', sha, ly_do, da_gop: false, nha_merge: false });
const dong2 = (s) => String(s ?? '').split('\n').map((x) => x.trim()).filter(Boolean);

// ── Mục chờ người bấm gộp (hồ sơ pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh, NM8) ─────────────────────────────────────────
// PR chạm vùng cấm thì bấm gộp là của người. Câu chặn về tay phiên gọi lệnh; hộp quyết định của đợt nhận MỘT mục cho mỗi
// PR: tệp `cho-nguoi/gop-<số PR>.json` — thư mục `cho-nguoi/` đã là nguồn của hộp quyết định (bảng, `xem`, lệnh đếm), nên
// không cần đường hiển thị mới. `phien` là «PR #<n>», không phải mã dãy: dãy đã sang hàng kế thì bảng không báo nó «chờ
// anh». Ba bên viết qua một hàm — lối gộp theo quyền, lối gộp ngoài hàng, bộ phát lịch (nạp từ đây). Lối `--theo-loi` và
// lệnh gộp của dãy không ghi mục. Đường đảo: bỏ các lời gọi `ghiMucBamGop` — lệnh gộp vẫn trả câu chặn như trước.
export const tepMucBamGop = (thuMuc, pr) => path.join(thuMuc, 'cho-nguoi', `gop-${pr}.json`);

// Tệp vùng cấm của một PR — MỘT hàm cho ba bên viết, nên bộ phát lịch và lệnh gộp kể cùng một danh sách. Lấy nhánh chính
// mới trước khi so: tệp CI đã vào nhánh chính rồi được gộp sang nhánh PR không bị kể là PR chạm vùng cấm. Xếp theo chữ.
// `daLay`: bên gọi vừa lấy nhánh chính trong CHÍNH lần chạy này (hai lối gộp — `xetGop` lấy nhánh chính và nhánh PR ngay
// trước bước vùng cấm), nên không lấy lần hai: chuỗi lời gọi git của lệnh gộp giữ như trước vòng.
export function tepCamCuaPr(io, { sha, nhanh, daLay = false }) {
  if (!daLay) {
    io.chay('git', ['fetch', '-q', 'origin', nhanh]); // lấy nhánh chính mới trước khi so
  }
  const mb = io.chay('git', ['merge-base', sha, `origin/${nhanh}`]).trim();
  const cham = tepChamVungCam(dong2(io.chay('git', ['diff', '--name-only', '--no-renames', mb, sha])));
  return cham.sort();
}

// Ghi (hay đè) mục của PR. Tệp đã có → giữ `luc` của lần ghi ĐẦU, để sự kiện `cho-nguoi` (khoá `phien|luc`) chỉ bắn một
// lần; đè phần còn lại. Đầu PR khác lần ghi trước → `tin` nêu đầu cũ. Lệnh bấm gộp ghim `--match-head-commit`: PR đẩy thêm
// commit thì GitHub từ chối lệnh cũ, không gộp nhầm bản chưa xét. Ghi nguyên tử.
export function ghiMucBamGop(thuMuc, { pr, sha, tepCam, hang = null, nguon }) {
  const p = tepMucBamGop(thuMuc, pr);
  let cu = null;
  try {
    cu = docJson(p, null);
  } catch {
    cu = null; // tệp hỏng: ghi lại như lần đầu
  }
  const lenh = `gh pr merge ${pr} --merge --match-head-commit ${sha}`;
  const goc = `PR #${pr} chạm vùng cấm: ${tepCam.join(', ')} — bấm gộp là của người: «${lenh}»`;
  const doiDau = typeof cu?.sha === 'string' && cu.sha !== sha;
  const giuTin = !doiDau && typeof cu?.tin === 'string' && cu.tin.startsWith(goc);
  const tin = doiDau ? `${goc} · đầu PR đổi từ ${cu.sha.slice(0, 7)}` : giuTin ? cu.tin : goc;
  const luc = typeof cu?.luc === 'string' ? cu.luc : new Date().toISOString();
  ghiJsonNguyenTu(p, { phien: `PR #${pr}`, loai: 'bam-gop', tin, luc, pr: Number(pr), sha, tep_cam: tepCam, lenh, hang, nguon });
}

export const goMucBamGop = (thuMuc, pr) => fs.rmSync(tepMucBamGop(thuMuc, pr), { force: true });

// Bước vùng cấm của hai lối gộp của giám sát, ngay sau khi `xetGop` đã cho gộp: chạm → ghi mục rồi trả câu chặn.
function chanVungCam(thuMuc, io, { pr, kq, nhanh, hang, nguon }) {
  const tepCam = tepCamCuaPr(io, { sha: kq.sha, nhanh, daLay: true });
  if (!tepCam.length) return kq;
  ghiMucBamGop(thuMuc, { pr, sha: kq.sha, tepCam, hang, nguon });
  return { duong: 'chan', sha: kq.sha, ly_do: `PR chạm vùng cấm: ${tepCam.join(', ')} — bấm gộp là của người` };
}

function gopTheoQuyen(cwd, pr, { slug, phien, io }) {
  if (!slug || !phien) throw new Error('gop: --theo-quyen đòi --slug <slug> và --phien <mã giám sát>');
  const thuMuc = timThuMucDot(cwd);
  if (!thuMuc) throw new Error('gop: --theo-quyen chỉ chạy trong một đợt đang chạy');
  if (laGiamSat(thuMuc, phien) !== true) return chanQuyen(`phiên ${phien} không phải giám sát của đợt`);
  if (docPha(thuMuc).auto_merge !== true) return chanQuyen('đợt không cho tự gộp (auto_merge) — quyền merge chỉ dùng khi chủ kho bật ô ấy');
  const cfg = docCauHinh(thuMuc);
  const nhanh = cfg.nhanh_chinh ?? 'main';
  const uq = docUyQuyen({ gocKho: cfg.goc_kho ?? gocKhoChinh(cwd), nhanhChinh: nhanh, io });
  if (!uq.nhan.includes('merge')) return chanQuyen(`bản uỷ quyền không nhận quyền merge — ${uq.loi ?? (uq.co ? 'delegated không có merge' : `kho không có governance/delegation.yaml ở origin/${nhanh}`)}`);
  fs.mkdirSync(path.join(thuMuc, 'khoa'), { recursive: true });
  const dKhoa = path.join(thuMuc, 'khoa', 'merge');
  const pChu = path.join(dKhoa, 'chu.json');
  try {
    fs.mkdirSync(dKhoa);
  } catch {
    return chanQuyen(`khoá merge đang do ${docJson(pChu, null)?.phien ?? '(không rõ)'} giữ`);
  }
  const nowMs = Date.now();
  ghiJsonNguyenTu(pChu, { phien, slug, loai: 'merge', worktree: fs.realpathSync(cwd), cap_luc: new Date(nowMs).toISOString(), han_thue_den: new Date(nowMs + (cfg.han_thue_phut?.merge ?? 30) * 60_000).toISOString(), theo_quyen: true });
  const chuGiu = () => docJson(pChu, null)?.phien === phien;
  let daGop = false;
  try {
    let kq = xetGop({ io, cfg, pr, slug });
    if (GOP_DUOC.includes(kq.duong)) kq = chanVungCam(thuMuc, io, { pr, kq, nhanh, hang: slug, nguon: 'gop-theo-quyen' });
    if (GOP_DUOC.includes(kq.duong)) {
      ghiDungQuyen(thuMuc, { quyen: 'merge', viec: `gộp PR #${pr} (hồ sơ ${slug}) ở ${kq.sha.slice(0, 7)}`, duong_dao: `hoàn lại commit gộp của PR #${pr}: git revert -m 1 <commit gộp>`, sha_uy_quyen: uq.sha });
      kq = voiNhap(kq, pr, false);
      daGop = bamGop(io, pr, kq, false);
    }
    ghiSuKien(thuMuc, { loai: 'gop', pr: Number(pr), hang: slug, phien, duong: kq.duong, sha: kq.sha ?? null, da_gop: daGop, nha_merge: true, ly_do: kq.ly_do, ...vetTha(kq), theo_quyen: true });
    return { ...kq, da_gop: daGop, nha_merge: true };
  } finally {
    if (chuGiu()) fs.rmSync(dKhoa, { recursive: true, force: true });
  }
}

// Lối gộp PR ngoài hàng của giám sát (hồ sơ va-dieu-phoi-sau-dot-nen, #4-6): PR việc chung (ô Cổng Đáng lên nhánh
// chính, hạt giống) không có hồ sơ để xét. Chỉ giám sát của đợt (`--phien` khớp vai); đợt cho tự gộp; giữ khoá `merge`
// bằng `mkdir` như lối theo quyền; `xetGop` bỏ đúng bước xét hồ sơ — CI xanh trên đầu nhánh và luật nhánh chính giữ nguyên;
// PR chạm vùng cấm → bấm gộp là của người, kèm một mục chờ người (`chanVungCam`). Lưới cho phần còn lại là CI của kho
// (kho kit: `pre-merge-check.sh` trong `gate.yml`). Khoá `ngoai_hang_merge` của `hang-viec.json` không được đọc — giới hạn đã khai. Khoá nhả trong `finally`.
// Bản uỷ quyền (hồ sơ lenh-gop-di-tron-duong, GO1 — Hỏi-1 «đòi khi kho có tệp, ghi khi chưa có»): đọc bằng CHÍNH bộ đọc
// của lối theo quyền, ở đỉnh nhánh chính. Kho có tệp thì tệp phải nhận `merge` — không nhận, đọc lỗi, lấy về hỏng mà ref cũ
// có tệp → chặn trước khi giữ khoá; kho chưa có tệp → ô tự gộp của thẻ khởi tạo là lời cho phép. Lối nào gộp cũng ghi một
// dòng `dung-quyen` kèm đường đảo và căn cứ (`ban-uy-quyen` · `o-tu-gop`) TRƯỚC lời gọi gộp, sau phép kiểm vùng cấm.
function gopNgoaiHang(cwd, pr, { phien, io }) {
  if (!phien) throw new Error('gop: --ngoai-hang đòi --phien <mã giám sát>');
  const thuMuc = timThuMucDot(cwd);
  if (!thuMuc) throw new Error('gop: --ngoai-hang chỉ chạy trong một đợt đang chạy');
  if (laGiamSat(thuMuc, phien) !== true) return chanQuyen(`phiên ${phien} không phải giám sát của đợt`);
  if (docPha(thuMuc).auto_merge !== true) return chanQuyen('đợt không cho tự gộp (auto_merge) — bấm gộp PR ngoài hàng là của người');
  const cfg = docCauHinh(thuMuc);
  const nhanh = cfg.nhanh_chinh ?? 'main';
  const uq = docUyQuyen({ gocKho: cfg.goc_kho ?? gocKhoChinh(cwd), nhanhChinh: nhanh, io });
  if (uq.co && !uq.nhan.includes('merge')) return chanQuyen(`bản uỷ quyền không nhận quyền merge — ${uq.loi ?? 'delegated không có merge'} — bấm gộp PR ngoài hàng là của người`);
  fs.mkdirSync(path.join(thuMuc, 'khoa'), { recursive: true });
  const dKhoa = path.join(thuMuc, 'khoa', 'merge');
  const pChu = path.join(dKhoa, 'chu.json');
  try {
    fs.mkdirSync(dKhoa);
  } catch {
    return chanQuyen(`khoá merge đang do ${docJson(pChu, null)?.phien ?? '(không rõ)'} giữ`);
  }
  const nowMs = Date.now();
  ghiJsonNguyenTu(pChu, { phien, slug: null, loai: 'merge', worktree: fs.realpathSync(cwd), cap_luc: new Date(nowMs).toISOString(), han_thue_den: new Date(nowMs + (cfg.han_thue_phut?.merge ?? 30) * 60_000).toISOString(), ngoai_hang: true });
  const chuGiu = () => docJson(pChu, null)?.phien === phien;
  try {
    let kq = xetGop({ io, cfg, pr, slug: null, boHoSo: true });
    if (GOP_DUOC.includes(kq.duong)) kq = chanVungCam(thuMuc, io, { pr, kq, nhanh, hang: null, nguon: 'gop-ngoai-hang' });
    if (GOP_DUOC.includes(kq.duong)) {
      ghiDungQuyen(thuMuc, { quyen: 'merge', viec: `gộp PR ngoài hàng #${pr} ở ${kq.sha.slice(0, 7)}`, duong_dao: `hoàn lại commit gộp của PR #${pr}: git revert -m 1 <commit gộp>`, sha_uy_quyen: uq.co ? uq.sha : null, can_cu: uq.co ? 'ban-uy-quyen' : 'o-tu-gop' });
    }
    const daGop = bamGop(io, pr, kq, false);
    ghiSuKien(thuMuc, { loai: 'gop', pr: Number(pr), hang: null, phien, duong: kq.duong, sha: kq.sha ?? null, da_gop: daGop, nha_merge: true, ly_do: kq.ly_do, ...vetTha(kq), ngoai_hang: true });
    return { ...kq, da_gop: daGop, nha_merge: true };
  } finally {
    if (chuGiu()) fs.rmSync(dKhoa, { recursive: true, force: true });
  }
}

// Lệnh `gop <số PR>`: thợ giữ khoá merge, đợt cho tự gộp. `--xet` chỉ in quyết định (giám sát, người) — không gộp,
// không đòi khoá. Mỗi lần chạy ghi một sự kiện `gop` (lệnh đếm đọc).
// `theoLoi` (cờ `--theo-loi`): lối ngoài đợt theo lời gộp trong câu ký — không đòi đợt, khoá merge hay `tu_merge`, bắt
// buộc `slug`, không ghi sự kiện đợt. `choCi` (cờ `--cho-ci <phút>`): lệnh tự chờ CI; `ngu(ms)` thay được trong ca.
// `loi` (cờ `--loi <gốc acceptance-gate>`): gốc lõi cho vế chữ ký — nạp TRƯỚC mọi lời gọi `gh`, vắng bộ đọc thì chặn ngay.
// `theoQuyen` (cờ `--theo-quyen`) + `phien` (cờ `--phien`): lối gộp theo quyền của giám sát — xem `gopTheoQuyen` ở trên.
// `ngoaiHang` (cờ `--ngoai-hang`) + `phien`: lối gộp PR ngoài hàng của giám sát — xem `gopNgoaiHang` ở trên.
export function gop(cwd, pr, { slug = null, xet = false, io = IO_THAT(cwd), theoLoi = false, choCi = 0, ngu = nguDongBo, loi = null, theoQuyen = false, phien = null, ngoaiHang = false } = {}) {
  if (!/^\d+$/.test(String(pr ?? ''))) throw new Error('gop: dùng `gop <số PR> [--slug <slug>] [--xet]`');
  if (ngoaiHang) {
    if (theoLoi || xet || theoQuyen) throw new Error('gop: --ngoai-hang không đi cùng --theo-loi, --theo-quyen hay --xet');
    return gopNgoaiHang(cwd, pr, { phien, io });
  }
  if (theoQuyen) {
    if (theoLoi || xet) throw new Error('gop: --theo-quyen không đi cùng --theo-loi hay --xet');
    return gopTheoQuyen(cwd, pr, { slug, phien, io });
  }
  if (theoLoi) {
    if (!slug) throw new Error('gop: --theo-loi đòi --slug <slug>');
    if (typeof choCi !== 'number' || !Number.isFinite(choCi) || choCi < 0) throw new Error('gop: --cho-ci <phút> phải là số không âm');
    if (loi !== null && (typeof loi !== 'string' || loi.trim() === '')) throw new Error('gop: --loi <gốc acceptance-gate> thiếu giá trị');
    const bd = napBoDocChuKy({ cwd, loi });
    if (bd.loi) return { duong: 'chan', sha: null, ly_do: bd.loi, da_gop: false, nha_merge: false };
    const kqLoi = xetTheoLoi({ io, pr, slug, choCi, ngu, chuKyThat: bd.chuKyThat, chuanHoa: bd.chuanHoa });
    const kq = kqLoi.may_thong ? { ...kqLoi, ly_do: `${kqLoi.ly_do}; ${lenhKeMayThong(cwd, pr, slug, kqLoi.sha, kqLoi.nhap === true)}` } : voiNhap(kqLoi, pr, xet);
    return { ...kq, da_gop: bamGop(io, pr, kq, xet), nha_merge: false };
  }
  const thuMuc = timThuMucDot(cwd);
  if (!thuMuc) throw new Error('gop: không có đợt nào đang chạy');
  const cfg = docCauHinh(thuMuc);
  const day = phienCuaCwd(docHangViec(thuMuc), cwd);
  const chu = docJson(path.join(thuMuc, 'khoa', 'merge', 'chu.json'), null);
  if (!xet) {
    if (!day) throw new Error('gop: cwd không thuộc dãy nào của đợt — chạy từ worktree của dãy, hoặc dùng --xet');
    if (chu?.phien !== day) throw new Error(`gop: khoá merge không do ${day} giữ (${chu?.phien ?? 'trống'}) — xin lượt merge trước`);
    if (docPha(thuMuc).auto_merge !== true) throw new Error('gop: đợt không cho tự gộp (auto_merge) — bấm gộp là của người; dùng --xet để xem quyết định');
  }
  const s = slug ?? (chu?.phien === day ? chu?.slug : null);
  if (!s) throw new Error('gop: không suy được slug hồ sơ — ghi --slug <slug>');
  const kq = voiNhap(xetGop({ io, cfg, pr, slug: s }), pr, xet);
  const gopNgay = bamGop(io, pr, kq, xet);
  // Gộp xong thì khoá merge hết việc (#477 lỗi 3c): nhả ngay, không để treo tới hết hạn thuê. Chỉ nhả khoá của CHÍNH
  // dãy — lối không gộp đã đòi chu.phien === day ở trên.
  const nhaMerge = gopNgay && chu?.phien === day;
  if (nhaMerge) fs.rmSync(path.join(thuMuc, 'khoa', 'merge'), { recursive: true, force: true });
  ghiSuKien(thuMuc, { loai: 'gop', pr: Number(pr), hang: s, phien: day, duong: kq.duong, sha: kq.sha ?? null, da_gop: gopNgay, nha_merge: nhaMerge, ly_do: kq.ly_do, ...vetTha(kq), ...(kq.trung ? { trung: kq.trung.slice(0, 20) } : {}) });
  return { ...kq, da_gop: gopNgay, nha_merge: nhaMerge };
}

export const maThoatGop = (kq) => (GOP_DUOC.includes(kq.duong) ? 0 : kq.duong === 'chan' ? 1 : 4);
