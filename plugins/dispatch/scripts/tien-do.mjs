// Khối trả lời «tiến độ» (hồ sơ gio-gop-ca-dot, hàng DP15). Máy giữ phần sự thật: việc nào chưa gộp, việc nào đang chạy, việc
// nào đứng và đứng vì điều gì, việc nào nằm ngoài sổ. Giám sát giữ phần phán đoán: giờ gộp, việc kế, vì sao máy trống — máy
// không bao giờ tự điền giờ, và không in lại giờ của câu trước. Mô-đun chỉ đọc; ba chỗ ghi là một dòng đếm mỗi lần in có
// điền, và hai lệnh khai (`khai-cho.mjs`).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NHIP, PHUT_MS } from './cau-hinh.mjs';
import { docJson, ghiSuKien } from './dot.mjs';
import { soDoGop } from './do-gop.mjs';
import { TAI_NGUYEN_NANG } from './do-lan.mjs';
import { docCauHinh, docHangViec } from './hinh-dang.mjs';
import { hoiMo } from './hoi.mjs';
import { docKhai, ghiKhai, laOTrong } from './khai-cho.mjs';
import { hangKeTuTiep, laKhePhu } from './lich.mjs';
import { docTenViec } from './nguon-hang.mjs';
import { nhayDoiSo } from './nhay.mjs';
import { docPha } from './pha.mjs';
import { CAC_TAI_NGUYEN, DA_THONG, daGopTrenNhanhChinh, tienDoCua, tienDoNgoai, trangThaiHopDong } from './phat-lich.mjs';
import { bayGio, NGUONG_SONG_MS, nhipMoiNhatCua } from './song.mjs';
import { bangQuyet, truongFm } from './the.mjs';
import { docChupNhanhMo, docNhanhMo } from './trung-tep.mjs';

const DAY = path.dirname(fileURLToPath(import.meta.url));
// Việc ngoài sổ không có nhịp để đọc: nhánh có bản ghi trong bốn giờ trước lần tải cuối thì coi là đang chạy.
const NGUONG_NGOAI_MS = 240 * PHUT_MS;
const DA_DUYET = ['approved', 'implemented', 'verified', ...DA_THONG];
// Lúc một điều khai tay được coi là xong, theo trạng thái hồ sơ nó trỏ tới (`gop` đọc trên nhánh chính).
const XONG_KHI = {
  ky: DA_THONG,
  duyet: DA_DUYET,
};
const MAU_SLUG = /^\w[\w.-]*$/;
const CHUA_UOC = 'chưa ước';
const MAY_TRONG = 'trống, chưa ghi vì sao';
const KHONG_RO_LUC = ', không rõ từ lúc nào';
const CHU_LUOT = { s4: 'đang chấm', 'ghim-lai': 'đang ghim lại', 'duong-nen': 'đang đo nền', merge: 'đang gộp' };
const CHU_DON = { s4: 'chấm', 'ghim-lai': 'ghim lại', 'duong-nen': 'đo đường nền' };

const loi2 = (cau) => Object.assign(new Error(cau), { ma: 2 });
const gon = (s, dai) => {
  const t = String(s ?? '').replace(/\s+/g, ' ').trim();
  return t.length > dai ? `${t.slice(0, dai - 1)}…` : t;
};
const coGio = (luc) => typeof luc === 'string' && Number.isFinite(Date.parse(luc));
const isoCua = (luc) => (coGio(luc) ? new Date(luc).toISOString() : null);

// Lõi của đợt chép từ bản gói trước vòng này thì đợt không có khối: mọi lệnh ở đây im, `tiep-tuc` trả như cũ. Đợt chưa chép
// lõi (chưa `chay`) chạy bằng chính gói này.
export function dotCoPhanNay(thuMuc) {
  const loi = path.join(thuMuc, 'loi');
  return !fs.existsSync(loi) || fs.existsSync(path.join(loi, 'tien-do.mjs'));
}

// ── Điều đang chờ: mười hai nguồn đã có sẵn ─────────────────────────────────────────────────────────────────────────
// Mỗi nguồn: (c, v) → [{nguon, chu, luc, xong?, xong_luc?, chu_kho?}]. `luc` lấy từ chính chỗ ghi điều ấy; không có thì null,
// không mượn giờ khác. Phiên đứng rảnh không phải là nguồn: nó nói phiên im, không nói im vì gì.
const NGUON = [
  nDoiGop,
  nOChuaDuyet,
  nViecTruoc,
  nDayNghi,
  nChoDuyet,
  nChoKy,
  nCauGiamSat,
  nCauCanNguoi,
  nXinQuyen,
  nNutGop,
  nDonXinLuot,
  nDonGop,
];

const khopHang = (v, khoa) => typeof khoa === 'string' && (khoa === v.slug || khoa === v.ma);

// Hàng chưa bắt đầu khai phải đợi việc khác vào nhánh chính. Xong rồi vẫn giữ, để nói «đã xong từ …, chưa chạy».
function nDoiGop(c, v) {
  if (!v.chua) return [];
  return (v.hang.sau ?? []).filter((x) => typeof x === 'string').map((ref) => {
    const x = c.hangViec.hang.find((h) => h.ma === ref) ?? c.hangViec.hang.find((h) => h.slug === ref);
    const slug = x?.slug ?? ref;
    const xong = (x ? c.tienDo.get(x.slug) : c.ngoai.get(ref)) === 'gop';
    const dong = c.suKien.find((e) => e.loai === 'doi-ke-hoach' && ['them-sau', 'them'].includes(e.kieu) && e.hang === v.slug && (e.sau ?? []).includes(ref));
    return { nguon: 'sau', chu: `chờ «${c.ten(slug)}» gộp`, luc: dong?.luc ?? null, xong, ...(xong ? { gop_cua: x?.slug ?? c.hoSoNgoai.get(ref) ?? ref } : {}) };
  });
}

function nOChuaDuyet(c, v) {
  if (!v.chua || c.quyet?.get(v.slug) !== 'cho') return [];
  const tep = `_acceptance/${v.slug}/opportunity.md`;
  const cay = [v.day?.worktree, c.goc].find((w) => w && fs.existsSync(path.join(w, tep)));
  return [{ nguon: 'o', chu: 'chờ bạn duyệt dựng', luc: cay ? c.lucDong(cay, tep, '^(stage|decision):', (t) => `${truongFm(t, 'stage')}|${truongFm(t, 'decision')}`) : null, chu_kho: true }];
}

function nViecTruoc(c, v) {
  if (!v.day || v.hien_tai || v.day.nghi === true || !['chua', 'dang'].includes(v.tien_do)) return [];
  const truoc = c.dangLam(v.day.id);
  if (!truoc) return [];
  let luc = null;
  for (const e of c.suKien.filter((x) => x.loai === 'hang-ke' && x.phien === v.day.id).reverse()) {
    if (e.hang !== truoc) break;
    luc = e.luc;
  }
  return [{ nguon: 'truoc', chu: `chờ dãy ${v.day.id} xong «${c.ten(truoc)}»`, luc }];
}

function nDayNghi(c, v) {
  if (v.day?.nghi !== true) return [];
  const dong = c.suKien.filter((e) => e.loai === 'doi-ke-hoach' && e.kieu === 'nghi' && e.day === v.day.id).at(-1);
  return [{ nguon: 'nghi', chu: `chờ dãy ${v.day.id} được cho chạy lại (giám sát gỡ)`, luc: dong?.luc ?? null }];
}

// Hồ sơ hạng T1 giữ `draft` mãi và không qua cổng nào, nên `draft` của nó không phải là chờ duyệt.
function nChoDuyet(c, v) {
  return v.status === 'draft' && v.hang_rui_ro !== 'T1' ? [{ nguon: 'duyet', chu: 'chờ bạn duyệt phạm vi', luc: v.status_luc, chu_kho: true, cong: true }] : [];
}
function nChoKy(c, v) {
  return v.status === 'verified' ? [{ nguon: 'ky', chu: 'chờ bạn ký', luc: v.status_luc, chu_kho: true, cong: true }] : [];
}

function nCauGiamSat(c, v) {
  return c.cauHoi.filter((h) => khopHang(v, h.ho_so)).map((h) => ({ nguon: 'hoi', chu: `chờ bạn trả lời: «${gon(h.cau, 200)}»`, luc: h.luc, chu_kho: true }));
}

// Câu cần-người của dãy: mang tên việc thì theo tên, không mang thì là của việc dãy đang làm.
function nCauCanNguoi(c, v) {
  return c.yeuCau
    .filter((y) => y.loai === 'can-nguoi' && (typeof y.hang === 'string' ? khopHang(v, y.hang) : v.hien_tai && y.phien === v.day.id))
    .map((y) => ({ nguon: 'can-nguoi', chu: `chờ bạn trả lời: «${gon(typeof y.noi_dung?.cau_hoi === 'string' ? y.noi_dung.cau_hoi : JSON.stringify(y.noi_dung ?? {}), 200)}»`, luc: y.luc ?? null, chu_kho: true }));
}

// Tệp của hộp xin quyền chỉ bị xoá khi có người gõ vào phiên. Dãy có nhịp sống sau giờ hộp nghĩa là hộp đã được bấm.
function nXinQuyen(c, v) {
  return v.hien_tai ? hopConMo(c.doc('cho-nguoi', `${v.day.id}.json`), v.song) : [];
}
function hopConMo(c, song) {
  if (c?.loai !== 'permission_prompt') return [];
  if (coGio(song) && Date.parse(song) > Date.parse(c.luc)) return [];
  return [{ nguon: 'quyen', chu: 'chờ bạn cấp quyền', luc: c.luc ?? null, chu_kho: true }];
}

function nNutGop(c, v) {
  return c.nutGop.filter((m) => khopHang(v, m.hang)).map((m) => ({ nguon: 'nut-gop', chu: 'chờ bạn bấm gộp', luc: m.luc ?? null, chu_kho: true }));
}

const donCua = (c, v, loc) => c.don.filter((d) => loc(d.loai) && (typeof d.slug === 'string' ? khopHang(v, d.slug) : v.hien_tai && d.phien === v.day.id));
function nDonXinLuot(c, v) {
  return donCua(c, v, (l) => l !== 'merge').map((d) => ({ nguon: 'don', chu: `chờ lượt ${CHU_DON[d.loai] ?? d.loai} (máy gỡ)`, luc: d.luc ?? null }));
}
function nDonGop(c, v) {
  return donCua(c, v, (l) => l === 'merge').map((d) => ({ nguon: 'don-gop', chu: 'chờ lượt gộp (máy gỡ)', luc: d.luc ?? null }));
}

// Lời khai tay. Ba dạng trỏ hồ sơ thì máy tự biết lúc xong; dạng câu thì xong khi giám sát đóng. Trỏ chính việc ấy thì bỏ tên,
// để nó trùng chữ với nguồn máy tự đọc và gộp làm một.
function dieuKhai(c, v) {
  return c.khai.filter((k) => k.hang === v.slug).map((k) => {
    const kieu = k.toi?.kieu;
    const xongMay = k.toi ? c.xongToi(k.toi) : { xong: false, luc: null };
    const ten = k.toi && k.toi.ho_so !== v.slug ? ` «${c.ten(k.toi.ho_so)}»` : '';
    const chu = kieu === 'gop' ? `chờ${ten || ' chính nó'} gộp` : kieu === 'ky' ? `chờ bạn ký${ten}` : kieu === 'duyet' ? `chờ bạn duyệt phạm vi${ten}` : `chờ ${gon(k.cau, 200)} (${gon(k.ai, 200)} gỡ)`;
    return {
      nguon: 'khai',
      chu,
      luc: k.luc,
      xong: Boolean(k.dong_luc) || xongMay.xong,
      xong_luc: k.dong_luc ?? xongMay.luc,
      chu_kho: kieu === 'ky' || kieu === 'duyet' || (!k.toi && /^(chủ kho|bạn)$/i.test(String(k.ai).trim())),
    };
  });
}

// Hai nguồn cùng nói một điều thì một chữ; giờ lấy của bên có giờ. Bản còn mở thắng bản đã xong và giữ giờ của chính nó:
// khai lại đúng câu vừa đóng là đang chờ lại. Cùng đã xong thì giờ xong là lần sau cùng.
function gopTrung(ds) {
  const ra = new Map();
  for (const d of ds) {
    const cu = ra.get(d.chu);
    if (!cu) {
      ra.set(d.chu, { ...d });
      continue;
    }
    if (cu.xong && !d.xong) ra.set(d.chu, { ...d });
    if (Boolean(cu.xong) !== Boolean(d.xong)) continue;
    if (!coGio(cu.luc)) cu.luc = d.luc;
    if (coGio(d.xong_luc) && !(coGio(cu.xong_luc) && Date.parse(cu.xong_luc) >= Date.parse(d.xong_luc))) cu.xong_luc = d.xong_luc;
  }
  return [...ra.values()];
}

// ── Đang chạy hay đang đứng ─────────────────────────────────────────────────────────────────────────────────────────
const DUNG = { chay: false, lam: 'đứng' };
const dangChay = (lam) => ({ chay: true, lam });
// Xét theo thứ tự, dừng ở dòng đầu khớp: điều chờ chủ kho không bị dấu hiệu «đang chạy» che mất.
function trangThaiViec(v) {
  if (v.ket_quyen) return DUNG;
  if (v.khoa) return dangChay(v.khoa);
  if (v.cho_cong) return DUNG;
  if (v.tu && v.moc - Date.parse(v.tu) < v.nguong) return dangChay('đang làm');
  return DUNG; // bậc cuối
}

const dieuMo = (v) => v.dieu.filter((d) => !d.xong);
function viSaoDung(v) {
  if (dieuMo(v).length) return 'cho';
  const xong = v.dieu.filter((d) => d.xong);
  if (xong.length) return 'da-xong';
  return 'chua-ro';
}
const chuaRo = (v) => !v.chay && viSaoDung(v) === 'chua-ro';

// ── Danh sách việc chưa gộp ─────────────────────────────────────────────────────────────────────────────────────────
function docThuMuc(thuMuc, ten) {
  const d = path.join(thuMuc, ten);
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter((f) => f.endsWith('.json')).sort().flatMap((f) => {
    try {
      const du = docJson(path.join(d, f));
      return du && typeof du === 'object' ? [{ ...du, _tep: f }] : [];
    } catch {
      return [];
    }
  });
}
function docSuKien(thuMuc) {
  try {
    return fs.readFileSync(path.join(thuMuc, 'su-kien.jsonl'), 'utf8').split('\n').flatMap((d) => {
      if (!d.includes('"doi-ke-hoach"') && !d.includes('"hang-ke"')) return [];
      try {
        return [JSON.parse(d)];
      } catch {
        return [];
      }
    });
  } catch {
    return [];
  }
}

const ioMacDinh = (goc) => ({ chay: (cmd, args) => execFileSync(cmd, args, { cwd: goc, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'], timeout: NHIP.lenhNgoaiMs }) });

export function dungDanhSach(thuMuc, { nowMs = null, io = null } = {}) {
  const now = bayGio(nowMs);
  const cfg = docCauHinh(thuMuc);
  const hangViec = docHangViec(thuMuc);
  const goc = cfg.goc_kho ?? path.resolve(thuMuc, '..', '..');
  const io_ = io ?? ioMacDinh(goc);
  const git = (args) => {
    try {
      return io_.chay('git', args);
    } catch {
      return null;
    }
  };
  const docGit = (ref) => git(['show', ref]);
  const nhanhChinh = `origin/${cfg.nhanh_chinh}`;
  const tt = docJson(path.join(thuMuc, 'trang-thai.json'), {}) ?? {};
  const tienDo = tienDoCua(hangViec, cfg, io_);
  const tenSo = docTenViec(goc, hangViec, cfg.nguon_hang ?? []);
  const tenNgoai = new Map();
  const khoaGiu = CAC_TAI_NGUYEN.flatMap((tn) => {
    const chu = docJson(path.join(thuMuc, 'khoa', tn, 'chu.json'), null);
    return chu ? [{ ...chu, tn }] : [];
  });

  // Giờ của dòng trạng thái: commit cuối đổi dòng ấy; cây đang mang giá trị chưa commit thì giờ sửa tệp.
  const lucDong = (cay, tep, mau, giaTri) => {
    const p = path.join(cay, tep);
    const dau = git(['-C', cay, 'show', `HEAD:${tep}`]);
    if (dau === null || giaTri(dau) !== giaTri(fs.readFileSync(p, 'utf8'))) return fs.statSync(p).mtime.toISOString();
    return isoCua((git(['-C', cay, 'log', '-1', '--format=%cI', '-E', '-G', mau, '--', tep]) ?? '').trim());
  };

  const nho = new Map();
  const mot = (khoa, tinh) => {
    if (!nho.has(khoa)) nho.set(khoa, tinh());
    return nho.get(khoa);
  };
  const dangLam = (id) => mot(`lam|${id}`, () => {
    const cua = hangViec.hang.filter((h) => h.day === id);
    const dang = cua.find((h) => tienDo.get(h.slug) === 'dang');
    if (dang) return dang.slug;
    const ke = hangKeTuTiep(docJson(path.join(thuMuc, 'tiep', `${id}.json`), null), hangViec, id).hang;
    if (ke && tienDo.get(ke) !== 'gop') return ke;
    return cua.find((h) => tienDo.get(h.slug) === 'ky')?.slug ?? null;
  });

  // PR đang mở: hỏi GitHub ngay lúc này. Không hỏi được thì dùng bản chụp của bộ phát lịch và nói ra; không im lặng in thiếu.
  const nm = docNhanhMo(io_, cfg);
  const loiPr = nm.loi;
  const ghHong = Boolean(loiPr) && loiPr.startsWith('gh ');
  const chup = ghHong ? docChupNhanhMo(tt.nhanh_mo ?? null) : null;
  const theoNhanh = chup?.theoNhanh ?? nm.theoNhanh;
  const loi = !loiPr
    ? null
    : ghHong
      ? `không đọc được PR đang mở, danh sách có thể thiếu: ${loiPr}${chup ? ` · dùng bản chụp lúc ${coGio(tt.nhanh_mo.luc) ? gio(tt.nhanh_mo.luc, now) : 'không rõ'}` : ''}`
      : `danh sách có thể thiếu: ${loiPr}`;
  const taiLuc = isoCua(tt.tai_luc);

  // Mọi bản hợp đồng của một hồ sơ: cây của từng dãy, kho chính, nhánh chính, nhánh PR.
  const cayDot = [...new Set([...hangViec.day.map((d) => d.worktree), goc])].filter((w) => w && fs.existsSync(w));
  const refXa = [nhanhChinh, ...[...theoNhanh.keys()].map((n) => `origin/${n}`)];
  const cacBan = (slug) => mot(`ban|${slug}`, () => {
    const tep = `_acceptance/${slug}/contract.md`;
    return [
      ...cayDot.filter((w) => fs.existsSync(path.join(w, tep))).map((w) => ({ cay: w, tep, text: fs.readFileSync(path.join(w, tep), 'utf8') })),
      ...refXa.map((ref) => ({ ref, tep, text: docGit(`${ref}:${tep}`) })).filter((b) => b.text !== null),
    ];
  });
  const lucGop = (slug) => (MAU_SLUG.test(slug) ? mot(`gop|${slug}`, () => soDoGop(io_, cfg, slug, DA_THONG, { demGopVao: false }).gop_luc) : null);
  const xongToi = ({ kieu, ho_so: slug }) => {
    if (typeof slug !== 'string' || !MAU_SLUG.test(slug)) return { xong: false, luc: null };
    if (kieu === 'gop') {
      const xong = daGopTrenNhanhChinh(docGit(`${nhanhChinh}:_acceptance/${slug}/contract.md`));
      return { xong, luc: xong ? lucGop(slug) : null };
    }
    const dich = XONG_KHI[kieu] ?? [];
    const ban = cacBan(slug).filter((b) => dich.includes(trangThaiHopDong(b.text)));
    const gioBan = ban.map((b) => {
      const o = b.cay ? ['-C', b.cay] : [];
      const ref = b.ref ?? 'HEAD';
      if (b.cay && !dich.includes(trangThaiHopDong(git(['-C', b.cay, 'show', `HEAD:${b.tep}`]) ?? ''))) return fs.statSync(path.join(b.cay, b.tep)).mtime.toISOString();
      return isoCua((git([...o, 'log', '--reverse', '--format=%cI', '-E', '-G', `^status:[[:space:]]*(${dich.join('|')})`, ref, '--', b.tep]) ?? '').split('\n')[0]);
    }).filter(Boolean);
    return { xong: ban.length > 0, luc: gioBan.length ? gioBan.sort()[0] : null };
  };

  const hoSoNgoai = new Map();
  const c = {
    hangViec,
    tienDo,
    goc,
    ngoai: tienDoNgoai(hangViec, cfg, io_, tienDo, hoSoNgoai) ?? new Map(),
    hoSoNgoai,
    quyet: docPha(thuMuc).nguon_goi ? bangQuyet(goc, hangViec) : null,
    suKien: docSuKien(thuMuc),
    cauHoi: hoiMo(thuMuc),
    yeuCau: docThuMuc(thuMuc, 'yeu-cau').filter((y) => !fs.existsSync(path.join(thuMuc, 'tra-loi', y._tep))),
    nutGop: docThuMuc(thuMuc, 'cho-nguoi').filter((m) => /^gop-\d+\.json$/.test(m._tep)),
    don: docThuMuc(thuMuc, 'xin'),
    khai: docKhai(thuMuc),
    doc: (...p) => {
      try {
        return docJson(path.join(thuMuc, ...p), null);
      } catch {
        return null;
      }
    },
    ten: (slug) => tenSo.get(slug) ?? tenNgoai.get(slug) ?? slug,
    dangLam,
    lucGop,
    lucDong,
    xongToi,
  };

  // Điền điều chờ và trạng thái cho một việc đã có phần nền. Điều đã xong mà việc đã chạy lại sau đó thì hết là lý do.
  const hoanTat = (v) => {
    const tuNguon = NGUON.flatMap((n) => n(c, v));
    const tuKhai = dieuKhai(c, v).filter((d) => !(d.xong && v.tu && coGio(d.xong_luc) && Date.parse(v.tu) > Date.parse(d.xong_luc)));
    v.dieu = gopTrung([...tuNguon, ...tuKhai]);
    v.ket_quyen = tuNguon.some((d) => d.nguon === 'quyen');
    v.cho_cong = tuNguon.some((d) => d.cong);
    Object.assign(v, trangThaiViec(v));
    // Giờ gộp của việc phải đợi đọc cả lịch sử nhánh chính: chỉ tính khi dòng sẽ nói «đã xong từ …» (đợt thật: 57 giây → 10).
    if (!v.chay && viSaoDung(v) === 'da-xong') for (const d of v.dieu) if (d.gop_cua) d.xong_luc = lucGop(d.gop_cua);
    return v;
  };

  // Việc ngoài sổ: hồ sơ có hợp đồng trên nhánh PR, chưa thông trên nhánh chính, không dãy nào của đợt làm.
  const ngoai = new Map();
  for (const [nhanh, tep] of theoNhanh) {
    const cac = new Set(tep.map((t) => /^_acceptance\/([^/]+)\//.exec(t)?.[1]).filter((s) => s && MAU_SLUG.test(s)));
    for (const slug of cac) {
      const hang = hangViec.hang.find((h) => h.slug === slug) ?? null;
      if (hang && tienDo.get(slug) !== 'chua') continue;
      const chu = docGit(`origin/${nhanh}:_acceptance/${slug}/contract.md`);
      if (chu === null) continue;
      const trenChinh = docGit(`${nhanhChinh}:_acceptance/${slug}/contract.md`);
      if (daGopTrenNhanhChinh(trenChinh)) continue;
      const ghi = isoCua((git(['log', '-1', '--format=%cI', `origin/${nhanh}`]) ?? '').trim());
      const khoaGom = slug;
      const cu = ngoai.get(khoaGom);
      if (cu && Date.parse(cu.ghi ?? 0) >= Date.parse(ghi ?? 0)) continue;
      ngoai.set(khoaGom, { slug, hang, nhanh, chu, ghi });
    }
  }
  const viecNgoai = ({ slug, hang, nhanh, chu, ghi }) => {
    const tep = `_acceptance/${slug}/contract.md`;
    if (!tenSo.has(slug)) {
      const o = docGit(`origin/${nhanh}:_acceptance/${slug}/opportunity.md`) ?? '';
      const ma = truongFm(o, 'lo_trinh_ma');
      const ten = ma ? docTenViec(goc, { hang: [{ ma, slug, ...(truongFm(o, 'lo_trinh_tep') ? { tep: truongFm(o, 'lo_trinh_tep') } : {}) }] }, cfg.nguon_hang ?? []).get(slug) : null;
      if (ten) tenNgoai.set(slug, ten);
    }
    return {
      slug,
      ma: hang?.ma ?? null,
      noi: hang ? 'noi-khac' : 'ngoai',
      hang,
      day: null,
      hien_tai: false,
      chua: false,
      tien_do: 'dang',
      status: trangThaiHopDong(chu),
      hang_rui_ro: truongFm(chu, 'risk_tier'),
      status_luc: isoCua((git(['log', '-1', '--format=%cI', '-G', '^status:', `origin/${nhanh}`, '--', tep]) ?? '').trim()),
      khoa: null,
      song: ghi,
      tu: ghi,
      moc: taiLuc ? Date.parse(taiLuc) : now,
      nguong: NGUONG_NGOAI_MS,
    };
  };

  const trongSo = [];
  for (const h of hangViec.hang) {
    if (tienDo.get(h.slug) === 'gop') continue;
    if (ngoai.has(h.slug)) continue;
    const chua = tienDo.get(h.slug) === 'chua';
    if (chua && c.quyet?.get(h.slug) === 'khong-build') continue;
    const day = hangViec.day.find((d) => d.id === h.day) ?? null;
    const tep = `_acceptance/${h.slug}/contract.md`;
    const chu = !chua && day ? fs.readFileSync(path.join(day.worktree, tep), 'utf8') : '';
    const status = trangThaiHopDong(chu);
    const hienTai = Boolean(day) && dangLam(day.id) === h.slug;
    const song = day ? nhipMoiNhatCua(thuMuc, day.worktree)?.luc ?? null : null;
    const giu = khoaGiu.find((k) => (typeof k.slug === 'string' ? k.slug === h.slug : hienTai && k.phien === day.id));
    trongSo.push({
      slug: h.slug,
      ma: h.ma ?? null,
      noi: 'so',
      hang: h,
      day,
      hien_tai: hienTai,
      chua,
      tien_do: tienDo.get(h.slug),
      status,
      hang_rui_ro: truongFm(chu, 'risk_tier'),
      status_luc: ['draft', 'verified'].includes(status) ? lucDong(day.worktree, tep, '^status:', trangThaiHopDong) : null,
      khoa: giu ? CHU_LUOT[giu.loai] ?? CHU_LUOT[giu.tn] ?? 'đang chạy máy' : null,
      song,
      tu: hienTai ? song : null,
      moc: now,
      nguong: NGUONG_SONG_MS,
    });
  }
  const nenNgoai = [...ngoai.values()].map(viecNgoai);
  const viec = [...trongSo, ...nenNgoai].map(hoanTat).map((v) => Object.assign(v, { ten: gon(c.ten(v.slug), 48) }));
  const luot = khoaGiu.filter((k) => TAI_NGUYEN_NANG.includes(k.tn) || laKhePhu(k.tn)).map((k) => `${CHU_LUOT[k.loai] ?? 'đang chạy máy'}${typeof k.slug === 'string' ? ` «${gon(c.ten(k.slug), 48)}»` : ` cho dãy ${k.phien}`}`);
  return { dot: hangViec.dot || path.basename(thuMuc).replace(/^dieu-phoi-/, ''), now, viec, loi, tai_luc: taiLuc, luot, co_ho_so: (slug) => MAU_SLUG.test(slug) && cacBan(slug).length > 0 };
}

// Một việc theo tên hồ sơ, mã hay tên gọi. Không có hoặc trùng tên → lỗi mã 2.
export function timViec(ds, khoa) {
  const k = String(khoa ?? '').trim();
  const ung = [(v) => v.slug === k, (v) => v.ma === k, (v) => v.ten === k].map((f) => ds.viec.filter(f)).find((x) => x.length) ?? [];
  if (ung.length === 1) return ung[0];
  if (ung.length > 1) throw loi2(`«${k}» là tên của ${ung.length} việc — gọi bằng tên hồ sơ: ${ung.map((v) => v.slug).join(', ')}`);
  throw loi2(`không có việc chưa gộp nào tên «${k}»${ds.loi ? ` (${ds.loi})` : ''}`);
}

// ── Phần giám sát điền ──────────────────────────────────────────────────────────────────────────────────────────────
// Mỗi dòng một điều: `gop | việc | gộp khoảng | muộn là` · `con | việc | số giờ | số giờ muộn` · `ke | câu` · `may | câu`.
export function docDien(text, ds) {
  const ra = { gop: new Map(), con: new Map(), ke: [], may: [] };
  for (const dong of String(text).split('\n').map((d) => d.trim()).filter(Boolean)) {
    const [loai, ...o] = dong.split('|').map((x) => x.trim());
    if (o.some(laOTrong)) throw loi2(`tien-do: dòng «${dong}» còn ô mẫu chưa thay`);
    if (loai === 'ke' || loai === 'may') {
      const cau = dong.slice(dong.indexOf('|') + 1).trim();
      if (!dong.includes('|') || !cau) throw loi2(`tien-do: dòng «${dong}» thiếu câu`);
      ra[loai].push(cau.replace(/\s+/g, ' '));
      continue;
    }
    if (loai !== 'gop' && loai !== 'con') throw loi2(`tien-do: dòng «${dong}» không thuộc loại nào — dùng gop, con, ke hoặc may`);
    const v = timViec(ds, o[0]);
    if (loai === 'gop' && !v.chay) throw loi2(`tien-do: «${v.ten}» đang đứng nên chưa có giờ gộp — dùng «con» để ghi số giờ còn lại sau khi gỡ`);
    if (loai === 'con' && v.chay) throw loi2(`tien-do: «${v.ten}» đang chạy — dùng «gop» để ghi giờ gộp`);
    if (o.length !== 3 || !o[1] || !o[2]) throw loi2(`tien-do: dòng của «${v.ten}» phải có đủ hai mốc, khoảng và muộn`);
    if (ra[loai].has(v.slug)) throw loi2(`tien-do: «${v.ten}» có hai dòng «${loai}»`);
    ra[loai].set(v.slug, [o[1], o[2]]);
  }
  return ra;
}

// ── Khối chữ ────────────────────────────────────────────────────────────────────────────────────────────────────────
const hai = (n) => String(n).padStart(2, '0');
// Giờ máy của người đọc; khác ngày thì kèm ngày.
function gio(luc, now) {
  const d = new Date(luc);
  const hm = `${hai(d.getHours())}:${hai(d.getMinutes())}`;
  return d.toDateString() === new Date(now).toDateString() ? hm : `${hm} ngày ${hai(d.getDate())}/${hai(d.getMonth() + 1)}`;
}
const tuLuc = (luc, now) => (coGio(luc) ? `, từ ${gio(luc, now)}` : KHONG_RO_LUC);
const themGio = (x) => (/^\d+([.,]\d+)?$/.test(x) ? `${x} giờ` : x);

function chuDung(v, now) {
  const viSao = viSaoDung(v);
  if (viSao === 'cho') return dieuMo(v).map((d) => `${d.chu}${tuLuc(d.luc, now)}`).join(' · ');
  if (viSao === 'chua-ro') return `chưa rõ vì sao${tuLuc(v.tu, now)}`;
  const gioXong = v.dieu.filter((d) => coGio(d.xong_luc)).map((d) => Date.parse(d.xong_luc));
  return gioXong.length ? `đã xong từ ${gio(Math.max(...gioXong), now)}, chưa chạy` : `đã xong${KHONG_RO_LUC}, chưa chạy`;
}

function dongViec(v, ds, dien) {
  const { now } = ds;
  const mo = dieuMo(v);
  const ngoaiSo = v.noi !== 'so';
  const duoi = ngoaiSo ? (ds.tai_luc ? ` · theo bản tải về lúc ${gio(ds.tai_luc, now)}` : ' · theo bản tải về, không rõ lúc nào') : '';
  const lam = v.noi === 'ngoai' ? 'ngoài sổ' : v.noi === 'noi-khac' ? 'nơi khác' : v.lam;
  if (v.chay) {
    const g = dien?.gop.get(v.slug);
    const choBan = mo.filter((d) => d.chu_kho);
    const chu = [g ? `gộp khoảng ${g[0]}, muộn là ${g[1]}` : CHUA_UOC, ...choBan.map((d) => `${d.chu}${tuLuc(d.luc, now)}`)].join(' · ');
    return [v.ten, lam, `${ngoaiSo ? `có bản ghi lúc ${v.tu ? gio(v.tu, now) : 'không rõ'}, ` : ''}${chu}${duoi}`];
  }
  const con = dien?.con.get(v.slug);
  return [v.ten, lam, `${ngoaiSo ? 'đứng, ' : ''}${chuDung(v, now)}${con ? ` · xong còn khoảng ${themGio(con[0])}, muộn là ${themGio(con[1])}` : ''}${duoi}`];
}

export function veKhoi(ds, dien = null) {
  const d = new Date(ds.now);
  const dong = ds.viec.map((v) => dongViec(v, ds, dien));
  const rong = [0, 1].map((i) => Math.max(0, ...dong.map((x) => [...x[i]].length)));
  const dem = (s, n) => s + ' '.repeat(Math.max(0, n - [...s].length));
  const may = [...ds.luot, ...(dien?.may ?? [])];
  return [
    `Đợt ${ds.dot} · ${hai(d.getDate())}/${hai(d.getMonth() + 1)} ${hai(d.getHours())}:${hai(d.getMinutes())} · còn ${ds.viec.length} việc chưa gộp`,
    ...(dong.length || ds.loi ? [''] : []),
    ...dong.map(([ten, lam, chu]) => `   ${dem(ten, rong[0])}   ${dem(lam, rong[1])}   ${chu}`),
    ...(ds.loi ? [`   ${ds.loi}`] : []),
    '',
    `   Việc kế   ${dien?.ke.length ? dien.ke.join(' · ') : 'chưa ghi'}`,
    `   Máy       ${may.length ? may.join(' · ') : MAY_TRONG}`,
  ].join('\n');
}

export const demKhoi = (ds, dien = null) => ({
  so_viec: ds.viec.length,
  dung: ds.viec.filter((v) => !v.chay).length,
  chua_ro: ds.viec.filter((v) => chuaRo(v)).length,
  chua_uoc: ds.viec.filter((v) => v.chay && !dien?.gop.has(v.slug)).length,
});

// ── Ba lệnh và khoá nhắc ────────────────────────────────────────────────────────────────────────────────────────────
// In khối. Có phần điền thì sổ thêm đúng một dòng đếm — số, không có giờ giám sát ước.
export function inTienDo(thuMuc, { dien = null, nowMs = null, io = null } = {}) {
  const ds = dungDanhSach(thuMuc, { nowMs, io });
  const d = dien === null ? null : docDien(dien, ds);
  const khoi = veKhoi(ds, d);
  if (d) ghiSuKien(thuMuc, { luc: new Date(ds.now).toISOString(), loai: 'tien-do', ...demKhoi(ds, d), can_phan: false });
  return khoi;
}

// `cho <việc>`: kiểm việc và hồ sơ trỏ tới trước, rồi mới ghi.
export function khaiViec(thuMuc, { viec, toi = null, cau = null, ai = null, phien = null, nowMs = null, io = null }) {
  if (typeof viec !== 'string' || !viec.trim()) throw loi2('dùng: cho <việc> --toi gop|ky|duyet:<hồ sơ>, hoặc cho <việc> --cau <câu|-> --ai <ai gỡ>');
  if (toi !== null && cau !== null) throw loi2('cho: chỉ dùng một trong hai, --toi hoặc --cau — không ghi gì');
  const ds = dungDanhSach(thuMuc, { nowMs, io });
  const v = timViec(ds, viec);
  let dich = null;
  if (toi !== null) {
    const m = /^(gop|ky|duyet):(.+)$/.exec(String(toi).trim());
    if (!m) throw loi2(`cho: --toi «${toi === true ? '' : toi}» sai khuôn — dùng gop:<hồ sơ>, ky:<hồ sơ> hoặc duyet:<hồ sơ>`);
    const h = docHangViec(thuMuc).hang.find((x) => x.slug === m[2] || x.ma === m[2]);
    // Gõ sai tên thì lời khai không bao giờ tự hết, và dòng treo mãi mà không ai biết vì sao.
    if (!h && !ds.co_ho_so(m[2])) throw loi2(`cho: không thấy hồ sơ «${m[2]}» ở dãy nào, nhánh chính hay PR đang mở — không ghi gì`);
    dich = { kieu: m[1], ho_so: h?.slug ?? m[2] };
  }
  return ghiKhai(thuMuc, { hang: v.slug, toi: dich, cau, ai, phien, nowMs });
}

// Việc đang đứng mà chưa ai nói vì sao, kèm lệnh khai điền sẵn tên việc. Chỉ đọc: không ghi sổ, không vào danh sách việc chờ,
// nên không sinh lần gọi nào. Không có gì để nhắc → null, và kết quả `tiep-tuc` không mang khoá.
export function viecChuaKhai(thuMuc, { nowMs = null, io = null } = {}) {
  const ds = dungDanhSach(thuMuc, { nowMs, io });
  const chua = ds.viec.filter((v) => chuaRo(v));
  if (!chua.length && !ds.loi) return null;
  const lenh = (slug) => `node ${nhayDoiSo(path.join(DAY, 'dieu-phoi.mjs'))} cho ${nhayDoiSo(slug)} --cau - --ai '<ai gỡ>' <<'CAU_HET'\n<điều đang chờ>\nCAU_HET`;
  return { viec: chua.map((v) => ({ viec: v.slug, ten: v.ten, dung_tu: v.tu ?? null, lenh: lenh(v.slug) })), ...(ds.loi ? { loi: ds.loi } : {}) };
}
