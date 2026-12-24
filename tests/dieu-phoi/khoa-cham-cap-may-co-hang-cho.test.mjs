// Hồ sơ khoa-cham-cap-may-co-hang-cho (NM3): khoá chấm cấp máy có hàng chờ theo giờ xin giữa các đợt cùng máy.
// Mọi đợt mẫu do mã sinh trong lượt (dungDot của suc-khoe-chung): mỗi đợt mở từ gói, kho git tạm có liên kết «đợt hiện
// tại», mọi đợt của một ca chung một thư mục khoá máy tạm. Nhịp là motNhip thật của bộ phát lịch với đồng hồ giả — cả
// `io.nowMs` lẫn `Date` toàn cục, để giờ dòng sổ là giờ của kịch bản. Dấu chờ luôn do bộ phát lịch ghi; ca chỉ đổi đồng hồ,
// gỡ thư mục đợt, đổi liên kết, hay cắt tệp dấu đã ghi. Mỗi ca «-do» chạy CHÍNH hàm kiểm trên bản lành (phải xanh) rồi trên
// bản sao trọn gói bị tiêm đúng một chỗ (banSaoTiem kiểm bước tiêm đã đổi tệp), và ghim thông điệp của đúng lỗi được tiêm.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GB, GOI, banSaoTiem, dungDot, hangMoi, inMaTran, nap, suKien, taoIo, tam, trangThai } from './loi/suc-khoe-chung.mjs';

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BAN_GOC = '907c91df4'; // đỉnh nhánh chính lúc mở vòng — bản gói «trước vòng» của AC-4, AC-5
const T = Date.parse('2026-12-11T03:00:00Z');
const S = 1000;
const P = 60 * S;
const GIO = (hhmm) => `2026-12-11T${hhmm}:00Z`;
const iso = (ms) => new Date(ms).toISOString();

// ---------- bản gói gốc vòng ----------
const banDaLay = new Map();
function layBan(sha) {
  if (!banDaLay.has(sha)) {
    const d = tam('nm3-goc-');
    execFileSync('bash', ['-c', `git -C "${KIT}" archive ${sha} plugins/dispatch | tar -x -C "${d}"`]);
    banDaLay.set(sha, path.join(d, 'plugins', 'dispatch'));
  }
  return banDaLay.get(sha);
}
// Chân vi phân: bản gốc phải là bản TRƯỚC vật — tệp khoá máy khác bản cây và chưa biết dấu chờ.
function banGoc() {
  const goc = layBan(BAN_GOC);
  const mayGoc = fs.readFileSync(path.join(goc, 'scripts', 'may.mjs'), 'utf8');
  const mayCay = fs.readFileSync(path.join(GOI, 'scripts', 'may.mjs'), 'utf8');
  return { goc, trung: mayGoc === mayCay || mayGoc.includes('cho-s4') };
}

// ---------- đồng hồ giả và nhịp ----------
const DATE_THAT = globalThis.Date;
async function voiGio(ms, fn) {
  class DateGia extends DATE_THAT {
    constructor(...a) {
      if (a.length) super(...a);
      else super(ms);
    }
    static now() {
      return ms;
    }
  }
  globalThis.Date = DateGia;
  try {
    return await fn();
  } finally {
    globalThis.Date = DATE_THAT;
  }
}
const soMoi = (now, them = {}) => ({ now, apLuc: 1, muc: 50, ram: 100 * GB, swapTongM: 1024, swapDungM: 0, swapins: 0, ...them });
async function nhipTho(d, ms, them = {}) {
  const { motNhip } = await nap(d.goi, 'phat-lich.mjs');
  try {
    await voiGio(ms, () => motNhip(d.dot, taoIo(soMoi(ms, them))));
    return null;
  } catch (e) {
    return e;
  }
}
// Nhịp trong kịch bản thường: nhịp ném lỗi là lỗi của ca, ghi tên.
const nhipCua = (loi) => async (d, ms, them = {}) => {
  const e = await nhipTho(d, ms, them);
  if (e) loi.push(`nhịp của ${d.ten} ném lỗi: ${e.message}`);
};

// ---------- đợt mẫu ----------
function dotMoi(goi, ten) {
  const { dot, k1, k2, cfg } = dungDot(goi, { tuGoi: true });
  fs.writeFileSync(path.join(dot, 'dieu-phoi.config.json'), JSON.stringify({ ...cfg, goc_kho: k1.w }));
  return { goi, ten, dot, kho: k1.w, w1: k1.w, w2: k2.w, dinh: [k1.dinh(), k2.dinh()] };
}
// Thư mục khoá máy chung, đặt SAU khi dựng các đợt (dungDot tự đặt một thư mục riêng cho mỗi đợt).
const mayMoi = () => {
  const may = tam('nm3-may-');
  process.env.DIEU_PHOI_MAY_DIR = may;
  return may;
};
const xinS4 = (d, phien, luc) =>
  fs.writeFileSync(path.join(d.dot, 'xin', `${phien}-s4.json`), JSON.stringify({ phien, slug: phien === 'P1' ? 'a' : 'b', loai: 's4', luc, worktree: phien === 'P1' ? d.w1 : d.w2 }));
const nhaS4 = (d) => fs.rmSync(path.join(d.dot, 'khoa', 's4'), { recursive: true, force: true });
const capS4 = (d) => suKien(d.dot).filter((e) => e.loai === 'cap' && e.tai_nguyen === 's4').length;
const choMay = (d) => suKien(d.dot).filter((e) => e.loai === 'cho-may');
const docTho = (p) => {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
};
const chuMay = (may) => docTho(path.join(may, 's4', 'chu.json'));
const tepDau = (may) => {
  const d = path.join(may, 'cho-s4');
  return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.json')).map((f) => path.join(d, f)) : [];
};
const dauCua = (may, d) => tepDau(may).find((p) => docTho(p)?.dot === d.dot) ?? null;

// ---------- AC-1: dấu chờ ----------
async function kiemAC1(goi) {
  const loi = [];
  const n = nhipCua(loi);
  const A = dotMoi(goi, 'A');
  const B = dotMoi(goi, 'B');
  const may = mayMoi();
  xinS4(A, 'P1', GIO('09:50'));
  await n(A, T);
  if (capS4(A) !== 1) loi.push('kịch bản không chạy: A phải được cấp khoá chấm');
  xinS4(B, 'P1', GIO('10:00'));
  for (const t of [5, 10, 15]) await n(B, T + t * S);
  const ds = tepDau(may);
  if (ds.length === 0) loi.push('B chờ khoá máy mà không để lại dấu chờ');
  else {
    if (ds.length !== 1) loi.push(`thư mục dấu chờ phải có đúng một tệp, có ${ds.length}`);
    const j = docTho(ds[0]);
    if (j?.dot !== B.dot) loi.push(`dấu chờ phải mang thư mục đợt B, mang ${j?.dot}`);
    if (j?.kho !== B.kho) loi.push(`dấu chờ phải mang kho B, mang ${j?.kho}`);
    if (j?.xin_luc !== GIO('10:00')) loi.push(`dấu chờ phải mang giờ xin của đơn, mang ${j?.xin_luc}`);
    if (j?.ghi_luc !== iso(T + 15 * S)) loi.push(`dấu chờ phải mang giờ nhịp cuối, mang ${j?.ghi_luc}`);
  }
  const dong = choMay(B);
  if (dong.length !== 1) loi.push(`sổ B phải có đúng một dòng cho-may, có ${dong.length}`);
  else {
    const e = dong[0];
    const mong = { vi: 'dang-giu', kho: A.kho, phien: 'P1', slug: 'a', xin_luc: GIO('10:00'), can_phan: false };
    for (const [k, v] of Object.entries(mong)) if (e[k] !== v) loi.push(`dòng cho-may của B: ${k} phải là ${v}, là ${e[k]}`);
  }
  if (capS4(B) !== 0) loi.push('B không được cấp khi A đang giữ khoá máy');
  if (trangThai(B.dot)?.cho_may !== A.kho) loi.push('trạng thái của B phải ghi cho_may = kho A');
  if (chuMay(may)?.kho !== A.kho) loi.push('chủ khoá máy phải vẫn là A');
  return loi;
}

// ---------- AC-2: nhường khi đơn kế xin muộn hơn ----------
async function kiemAC2(goi) {
  const loi = [];
  const n = nhipCua(loi);
  const A = dotMoi(goi, 'A');
  const B = dotMoi(goi, 'B');
  const may = mayMoi();
  xinS4(A, 'P1', GIO('09:50'));
  await n(A, T);
  xinS4(B, 'P1', GIO('10:00'));
  await n(B, T + 5 * S);
  if (!dauCua(may, B)) loi.push('kịch bản không chạy: B phải có dấu chờ');
  nhaS4(A);
  xinS4(A, 'P2', GIO('10:20'));
  await n(A, T + 10 * S);
  if (capS4(A) !== 1) loi.push('A lấy lại khoá máy khi đơn của B xin trước đang chờ');
  else {
    if (chuMay(may) !== null) loi.push('A nhường thì khoá máy phải trống sau nhịp');
    if (!dauCua(may, A)) loi.push('A nhường mà không để lại dấu chờ của mình');
    const dongA = choMay(A);
    if (dongA.length !== 1 || dongA[0].vi !== 'xin-truoc' || dongA[0].kho !== B.kho) loi.push(`sổ A phải có một dòng cho-may vi xin-truoc kho B, có ${JSON.stringify(dongA)}`);
    if (trangThai(A.dot)?.cho_may !== B.kho) loi.push('trạng thái của A phải ghi cho_may = kho B');
  }
  await n(B, T + 15 * S);
  if (capS4(B) !== 1) loi.push('nhịp kế của B phải được cấp khoá');
  if (dauCua(may, B)) loi.push('B được cấp mà dấu chờ của B còn');
  nhaS4(B);
  await n(B, T + 20 * S);
  await n(A, T + 25 * S);
  if (capS4(A) !== 2) loi.push('B nhả thì nhịp kế của A phải được cấp');
  if (dauCua(may, A)) loi.push('A được cấp mà dấu chờ của A còn');
  return loi;
}

// ---------- AC-3: xin sớm hơn lấy lại · cùng giờ một bên đi ----------
async function kiemAC3SomHon(goi) {
  const loi = [];
  const n = nhipCua(loi);
  const A = dotMoi(goi, 'A');
  const B = dotMoi(goi, 'B');
  const may = mayMoi();
  xinS4(A, 'P1', GIO('09:50'));
  xinS4(A, 'P2', GIO('09:55'));
  await n(A, T);
  xinS4(B, 'P1', GIO('10:00'));
  await n(B, T + 5 * S);
  if (!dauCua(may, B)) loi.push('kịch bản không chạy: B phải có dấu chờ');
  nhaS4(A);
  await n(A, T + 10 * S);
  if (capS4(A) !== 2) loi.push('A nhường dù đơn của nó xin sớm hơn');
  if (!dauCua(may, B)) loi.push('A lấy lại khoá thì dấu chờ của B phải còn nguyên');
  return loi;
}

async function kiemAC3CungGio(goi) {
  const loi = [];
  for (const thuTu of ['A-roi-B', 'B-roi-A']) {
    const n = nhipCua(loi);
    const H = dotMoi(goi, 'H');
    const A = dotMoi(goi, 'A');
    const B = dotMoi(goi, 'B');
    const may = mayMoi();
    xinS4(H, 'P1', GIO('09:50'));
    await n(H, T);
    xinS4(A, 'P1', GIO('10:00'));
    await n(A, T + 5 * S);
    xinS4(B, 'P1', GIO('10:00'));
    await n(B, T + 10 * S);
    if (tepDau(may).length !== 2) loi.push(`(${thuTu}) kịch bản không chạy: cả hai đợt phải có dấu chờ, có ${tepDau(may).length}`);
    nhaS4(H);
    await n(H, T + 15 * S);
    if (chuMay(may) !== null) loi.push(`(${thuTu}) kịch bản không chạy: khoá máy phải trống`);
    const [dau, sau] = thuTu === 'A-roi-B' ? [A, B] : [B, A];
    await n(dau, T + 20 * S);
    await n(sau, T + 25 * S);
    const duoc = [A, B].filter((d) => capS4(d) === 1);
    const truoc = A.dot < B.dot ? A : B;
    if (duoc.length === 0) loi.push(`(${thuTu}) cùng giờ xin mà không đợt nào được cấp`);
    else if (duoc.length === 2) loi.push(`(${thuTu}) cùng giờ xin mà cả hai đợt được cấp`);
    else if (duoc[0] !== truoc) loi.push(`(${thuTu}) cùng giờ xin mà đợt có đường thư mục đứng sau được cấp`);
  }
  return loi;
}

// ---------- AC-4: máy một đợt bằng từng byte với bản gốc vòng ----------
function keCay(goc) {
  const ra = [];
  const di = (rel) => {
    for (const ten of fs.readdirSync(path.join(goc, rel)).sort()) {
      const r = path.join(rel, ten);
      const p = path.join(goc, r);
      if (fs.statSync(p).isDirectory()) {
        ra.push(`${r}/`);
        di(r);
      } else ra.push(`${r}: ${fs.readFileSync(p, 'utf8')}`);
    }
  };
  di('');
  return ra.join('\n');
}
async function chayMotDot(goi) {
  const loi = [];
  const n = nhipCua(loi);
  const A = dotMoi(goi, 'A');
  const may = mayMoi();
  const nguonGoi = docTho(path.join(A.dot, 'dieu-khien.json')).nguon_goi;
  const nhan = [[A.dot, '<DOT>'], [A.w1, '<KHO1>'], [A.w2, '<KHO2>'], [may, '<MAY>'], [nguonGoi, '<NGUON>'], [goi, '<GOI>'], [A.dinh[0], '<SHA>'], [A.dinh[1], '<SHA>']]; // hai kho mẫu tạo cùng giây thì trùng mã commit — một nhãn chung
  const thay = (s) => nhan.reduce((x, [cu, moi]) => x.split(cu).join(moi), s);
  const doc = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '(vắng)');
  const anh = [];
  let coChoS4 = false;
  xinS4(A, 'P1', GIO('09:50'));
  xinS4(A, 'P2', GIO('09:55'));
  const buoc = [() => {}, () => {}, () => nhaS4(A), () => {}, () => nhaS4(A)];
  for (const [i, f] of buoc.entries()) {
    f();
    await n(A, T + i * 5 * S);
    if (fs.existsSync(path.join(may, 'cho-s4'))) coChoS4 = true;
    anh.push(thay([`--- nhịp ${i + 1}`, doc(path.join(A.dot, 'su-kien.jsonl')), doc(path.join(A.dot, 'trang-thai.json')), keCay(may)].join('\n')));
  }
  return { loi, anh, cap: capS4(A), coChoS4, choMay: choMay(A).length };
}
async function kiemAC4(goi) {
  const { goc, trung } = banGoc();
  if (trung) return ['bản gốc vòng trùng bản cây'];
  const moi = await chayMotDot(goi);
  const cu = await chayMotDot(goc);
  const loi = [...moi.loi, ...cu.loi.map((x) => `(bản gốc) ${x}`)];
  if (moi.cap < 2 || cu.cap < 2) loi.push(`kịch bản không chạy: cần ít nhất hai lần cấp khoá chấm ở cả hai bản, có ${moi.cap} và ${cu.cap}`);
  if (moi.coChoS4) loi.push('máy một đợt mà thư mục khoá máy có mục cho-s4');
  if (moi.choMay) loi.push('máy một đợt mà sổ có dòng cho-may');
  moi.anh.forEach((a, i) => {
    if (a === cu.anh[i]) return;
    const [dm, dc] = [a.split('\n'), cu.anh[i].split('\n')];
    const k = dm.findIndex((x, j) => x !== dc[j]);
    loi.push(`nhịp ${i + 1}: sổ, trạng thái hay cây khoá máy khác bản gốc vòng — dòng đầu khác: «${dm[k]?.slice(0, 400)}» ≠ «${dc[k]?.slice(0, 400)}»`);
  });
  return loi;
}

// ---------- AC-5: đợt bản gói cũ cùng máy ----------
async function kiemAC5(goiMoi) {
  const { goc, trung } = banGoc();
  if (trung) return ['bản gốc vòng trùng bản cây'];
  const loi = [];
  const n = nhipCua(loi);
  const C = dotMoi(goc, 'C (bản cũ)');
  const A = dotMoi(goiMoi, 'A');
  const may = mayMoi();
  xinS4(C, 'P1', GIO('09:50'));
  await n(C, T);
  if (capS4(C) !== 1) loi.push('kịch bản không chạy: C phải được cấp');
  xinS4(A, 'P1', GIO('10:00'));
  await n(A, T + 5 * S);
  if (!dauCua(may, A)) loi.push('A phải để dấu chờ khi C giữ khoá');
  nhaS4(C);
  xinS4(C, 'P2', GIO('10:10'));
  await n(C, T + 10 * S);
  if (capS4(C) !== 2) loi.push('đợt bản cũ không lấy được khoá máy khi không đợt nào giữ');
  nhaS4(C);
  await n(C, T + 15 * S);
  await n(A, T + 20 * S);
  if (capS4(A) !== 1) loi.push('C nhả hẳn thì A phải được cấp');
  xinS4(C, 'P1', GIO('10:30'));
  await n(C, T + 25 * S);
  if (capS4(C) !== 2) loi.push('A giữ khoá máy thì C không được cấp');
  nhaS4(A);
  await n(A, T + 30 * S);
  await n(C, T + 35 * S);
  if (capS4(C) !== 3) loi.push('A nhả thì C phải được cấp ở nhịp kế của nó');
  return loi;
}

// ---------- AC-6: dấu chết, tệp dấu hỏng, tự gỡ dấu ----------
// Thế đứng chung: A giữ khoá, B chờ (dấu B ghi ở T+5″), A nhả và đơn kế của A xin muộn hơn dấu B.
async function theDung(goi, loi) {
  const n = nhipCua(loi);
  const A = dotMoi(goi, 'A');
  const B = dotMoi(goi, 'B');
  const may = mayMoi();
  xinS4(A, 'P1', GIO('09:50'));
  await n(A, T);
  xinS4(B, 'P1', GIO('10:00'));
  await n(B, T + 5 * S);
  const dauB = dauCua(may, B);
  if (!dauB) loi.push('kịch bản không chạy: B phải có dấu chờ');
  return { A, B, may, dauB, n };
}
const DAU_CHET = [
  ['(a) thư mục đợt của dấu đã vắng', 'cấp · tệp mất · không lỗi', 10 * S, ({ B }) => fs.rmSync(B.dot, { recursive: true, force: true })],
  ['(b) liên kết đợt hiện tại không còn trỏ đợt đó', 'cấp · tệp mất · không lỗi', 10 * S, ({ B }) => {
    const lk = path.join(B.kho, '.acceptance-runs', 'dieu-phoi-hien-tai');
    fs.rmSync(lk);
    fs.symlinkSync(tam('nm3-dot-khac-'), lk);
  }],
  ['(c) dấu cũ quá 60 giây', 'cấp · tệp còn · không lỗi', 5 * S + 61 * S, () => {}],
  ['(d) đối chứng: dấu sống, cũ 59 giây', 'nhường · tệp còn · không lỗi', 5 * S + 59 * S, () => {}],
  ['(e) tệp dấu bị cắt còn 0 byte', 'cấp · tệp còn · không lỗi', 10 * S, ({ dauB }) => fs.writeFileSync(dauB, '')],
  ['(f) tệp dấu bị cắt giữa chừng', 'cấp · tệp còn · không lỗi', 10 * S, ({ dauB }) => {
    const s = fs.readFileSync(dauB, 'utf8');
    fs.writeFileSync(dauB, s.slice(0, Math.floor(s.length / 2)));
  }],
  ['(g) giờ xin của dấu không phải một giờ', 'cấp · tệp còn · không lỗi', 10 * S, ({ dauB }) => {
    const j = JSON.parse(fs.readFileSync(dauB, 'utf8'));
    fs.writeFileSync(dauB, JSON.stringify({ ...j, xin_luc: 'không phải giờ' }));
  }],
];
async function kiemAC6DauChet(goi) {
  const hang = [];
  const loi = [];
  for (const [ten, mong, luc, lam] of DAU_CHET) {
    const the = await theDung(goi, loi);
    if (!the.dauB) continue;
    nhaS4(the.A);
    xinS4(the.A, 'P2', GIO('10:20'));
    lam(the);
    const e = await nhipTho(the.A, T + luc);
    const thuc = `${capS4(the.A) === 2 ? 'cấp' : 'nhường'} · tệp ${fs.existsSync(the.dauB) ? 'còn' : 'mất'} · ${e ? 'ném lỗi' : 'không lỗi'}`;
    hang.push(hangMoi(ten, mong, thuc));
  }
  const sai = inMaTran('AC-6 dấu chết', hang);
  if (sai.some((h) => h.startsWith('(a)')) && hang.find((h) => h.hang.startsWith('(a)')).thuc_te.startsWith('nhường')) loi.push('dấu chờ của đợt đã vắng mà A vẫn nhường');
  if (hang.some((h) => /^\((e|f|g)\)/.test(h.hang) && h.thuc_te.includes('ném lỗi'))) loi.push('dấu chờ đọc dở mà nhịp ném lỗi');
  for (const h of sai) loi.push(`hàng sai: ${h}`);
  return { loi, soHang: hang.length };
}

const HM = { bao_truoc_pct: 80, ban_giao_pct: 90, cho_ban_giao_phut: 20, cho_dat_lai_phut: 45 };
const TU_GO = [
  ['đơn chấm bị rút', ({ B }) => fs.rmSync(path.join(B.dot, 'xin', 'P1-s4.json')), {}, () => null],
  ['đợt tạm dừng', ({ B }) => {
    const p = path.join(B.dot, 'dieu-khien.json');
    fs.writeFileSync(p, JSON.stringify({ ...JSON.parse(fs.readFileSync(p, 'utf8')), pha: 'tam-dung' }));
  }, {}, () => null],
  ['đợt giảm tải', () => {}, { apLuc: 2 }, ({ B }) => (trangThai(B.dot)?.trang_thai === 'giam-tai' ? null : 'đợt không vào giảm tải')],
  ['đợt chờ hạn mức đặt lại', async ({ B }) => {
    const p = path.join(B.dot, 'dieu-phoi.config.json');
    fs.writeFileSync(p, JSON.stringify({ ...JSON.parse(fs.readFileSync(p, 'utf8')), han_muc: HM }));
    const { ghiLanDoc } = await nap(B.goi, 'han-muc.mjs');
    ghiLanDoc(B.w1, { nguon: 'mod', phien: 's-gs', doc: [{ kind: 'five_hour', percentUsed: 91, resetsAt: iso(T + 10 * S + 30 * P) }], nowMs: T + 10 * S - 2 * P });
  }, {}, ({ B }) => (trangThai(B.dot)?.cho_dat_lai ? null : 'đợt không vào chờ hạn mức đặt lại')],
];
async function kiemAC6TuGo(goi) {
  const hang = [];
  const loi = [];
  for (const [ten, lam, them, kiemVao] of TU_GO) {
    const the = await theDung(goi, loi);
    if (!the.dauB) continue;
    nhaS4(the.A);
    xinS4(the.A, 'P2', GIO('10:20'));
    await lam(the);
    await the.n(the.B, T + 10 * S, them);
    const vao = kiemVao(the);
    if (vao) loi.push(`kịch bản không chạy (${ten}): ${vao}`);
    await the.n(the.A, T + 15 * S);
    hang.push(hangMoi(ten, 'dấu mất · A được cấp', `dấu ${dauCua(the.may, the.B) ? 'còn' : 'mất'} · A ${capS4(the.A) === 2 ? 'được cấp' : 'chưa cấp'}`));
  }
  {
    const the = await theDung(goi, loi);
    await the.n(the.B, T + 10 * S);
    hang.push(hangMoi('đối chứng: còn chờ', 'dấu còn', `dấu ${dauCua(the.may, the.B) ? 'còn' : 'mất'}`));
  }
  const sai = inMaTran('AC-6 tự gỡ dấu', hang);
  if (hang.slice(0, TU_GO.length).some((h) => h.thuc_te.startsWith('dấu còn'))) loi.push('đợt không còn đơn chờ khoá máy mà dấu chờ của nó còn');
  for (const h of sai) loi.push(`hàng sai: ${h}`);
  return { loi, soHang: hang.length };
}

// ---------- AC-7: đường đo quãng chờ và số lần nhường ----------
async function kiemAC7(goi) {
  const loi = [];
  const n = nhipCua(loi);
  const A = dotMoi(goi, 'A');
  const B = dotMoi(goi, 'B');
  const may = mayMoi();
  const caHai = async (tu, den) => {
    for (let t = tu; t <= den; t += 30 * S) {
      await n(A, t);
      await n(B, t + S);
    }
  };
  let nhuongA = 0;
  xinS4(A, 'P1', GIO('09:50'));
  await n(A, T - 10 * S);
  xinS4(B, 'P1', GIO('10:00'));
  await n(B, T); // quãng 1 bắt đầu
  await caHai(T + 30 * S, T + 6 * P + 30 * S - S);
  xinS4(A, 'P2', GIO('10:20'));
  nhaS4(A);
  const capTruoc = capS4(A);
  await n(A, T + 6 * P + 55 * S);
  if (capS4(A) === capTruoc && dauCua(may, A)) nhuongA += 1;
  await n(B, T + 7 * P); // quãng 1 kết thúc: 7 phút
  await n(A, T + 7 * P + 30 * S);
  nhaS4(B);
  xinS4(B, 'P1', GIO('10:30'));
  await n(B, T + 8 * P); // quãng 2 bắt đầu: B nhường A
  await n(A, T + 8 * P + 5 * S);
  await caHai(T + 8 * P + 30 * S, T + 10 * P + 30 * S);
  nhaS4(A);
  await n(A, T + 10 * P + 55 * S);
  await n(B, T + 11 * P); // quãng 2 kết thúc: 3 phút
  const soB = suKien(B.dot);
  const dongB = soB.filter((e) => e.loai === 'cho-may');
  if (dongB.length > 2) loi.push(`một quãng chờ mà sổ có nhiều dòng cho-may (${dongB.length} dòng cho hai quãng)`);
  else if (dongB.length < 2) loi.push(`quãng chờ thứ hai không có dòng cho-may (${dongB.length} dòng cho hai quãng)`);
  else {
    const quang = dongB.map((c) => {
      const i = soB.indexOf(c);
      const cap = soB.slice(i + 1).find((e) => e.loai === 'cap' && e.tai_nguyen === 's4');
      return cap ? (Date.parse(cap.luc) - Date.parse(c.luc)) / P : null;
    });
    if (quang[0] !== 7 || quang[1] !== 3) loi.push(`quãng chờ đọc từ sổ phải là 7 rồi 3 phút, là ${quang.join(' rồi ')}`);
  }
  const dongA = choMay(A).filter((e) => e.vi === 'xin-truoc');
  if (nhuongA !== 1) loi.push(`kịch bản không chạy: A phải nhường đúng một lần, nhường ${nhuongA}`);
  if (dongA.length !== nhuongA) loi.push(`sổ A có ${dongA.length} dòng cho-may xin-truoc cho ${nhuongA} lần nhường`);
  for (const e of [...dongB, ...choMay(A)]) {
    if (e.can_phan !== false || !e.phien || !e.slug) loi.push(`dòng cho-may thiếu can_phan false, phien hay slug: ${JSON.stringify(e)}`);
  }
  return loi;
}

// ---------- ca ----------
const coLoi = (loi, mau) => assert.ok(loi.some((x) => x.includes(mau)), `phải đỏ «${mau}», được: ${JSON.stringify(loi)}`);

test('AC-1 dau-cho', async () => assert.deepEqual(await kiemAC1(GOI), []));
test('AC-1-do bo-ghi-dau', async () => {
  assert.deepEqual(await kiemAC1(GOI), []);
  const goi = banSaoTiem([['phat-lich.mjs', 'const { moi } = ghiDauCho(thuMuc, { kho: cfg.goc_kho ?? null, xin_luc: may.don.xin_luc }, nowMs);', 'const moi = false;']]);
  coLoi(await kiemAC1(goi), 'B chờ khoá máy mà không để lại dấu chờ');
});

test('AC-2 nhuong', async () => assert.deepEqual(await kiemAC2(GOI), []));
test('AC-2-do bo-xet-dau', async () => {
  assert.deepEqual(await kiemAC2(GOI), []);
  const goi = banSaoTiem([['phat-lich.mjs', 'const truoc = dauXinTruoc(thuMuc, don.luc, nowMs);', 'const truoc = null;']]);
  coLoi(await kiemAC2(goi), 'A lấy lại khoá máy khi đơn của B xin trước đang chờ');
});

test('AC-3 xin-som-hon', async () => assert.deepEqual(await kiemAC3SomHon(GOI), []));
test('AC-3 cung-gio', async () => assert.deepEqual(await kiemAC3CungGio(GOI), []));
test('AC-3-do dao-chieu-so', async () => {
  assert.deepEqual(await kiemAC3SomHon(GOI), []);
  const goi = banSaoTiem([['may.mjs', 'xin < minh || (xin === minh && dau.dot < dotMinh)', 'xin > minh || (xin === minh && dau.dot < dotMinh)']]);
  coLoi(await kiemAC3SomHon(goi), 'A nhường dù đơn của nó xin sớm hơn');
});
test('AC-3-do bo-pha-hoa', async () => {
  assert.deepEqual(await kiemAC3CungGio(GOI), []);
  const goi = banSaoTiem([['may.mjs', 'xin < minh || (xin === minh && dau.dot < dotMinh)', 'xin < minh || xin === minh']]);
  coLoi(await kiemAC3CungGio(goi), 'cùng giờ xin mà không đợt nào được cấp');
});

test('AC-4 mot-dot-bang-byte', async () => assert.deepEqual(await kiemAC4(GOI), []));
test('AC-4-do ghi-dau-truoc', async () => {
  assert.deepEqual(await kiemAC4(GOI), []);
  const goi = banSaoTiem([['phat-lich.mjs', 'const truoc = dauXinTruoc(thuMuc, don.luc, nowMs);', 'ghiDauCho(thuMuc, { kho: cfg.goc_kho ?? null, xin_luc: don.luc }, nowMs); const truoc = dauXinTruoc(thuMuc, don.luc, nowMs);']]);
  coLoi(await kiemAC4(goi), 'máy một đợt mà thư mục khoá máy có mục cho-s4');
});

test('AC-5 goi-cu-cung-may', async () => assert.deepEqual(await kiemAC5(GOI), []));
test('AC-5-do dau-trong-thu-muc-khoa', async () => {
  assert.deepEqual(await kiemAC5(GOI), []);
  const goi = banSaoTiem([['may.mjs', "const tepDauCho = (thuMuc) => path.join(dirCho(), `${maDot(thuMuc)}.json`);", "const tepDauCho = () => path.join(dirKhoa(), 'chu.json');"]]);
  coLoi(await kiemAC5(goi), 'đợt bản cũ không lấy được khoá máy khi không đợt nào giữ');
});

test('AC-6 dau-chet', async () => {
  const r = await kiemAC6DauChet(GOI);
  assert.equal(r.soHang, DAU_CHET.length);
  assert.deepEqual(r.loi, []);
});
test('AC-6 tu-go-dau', async () => {
  const r = await kiemAC6TuGo(GOI);
  assert.equal(r.soHang, TU_GO.length + 1);
  assert.deepEqual(r.loi, []);
});
test('AC-6-do bo-kiem-song', async () => {
  assert.deepEqual((await kiemAC6DauChet(GOI)).loi, []);
  const goi = banSaoTiem([['may.mjs', 'const song = dauSong(dau, nowMs);', "const song = 'song';"]]);
  coLoi((await kiemAC6DauChet(goi)).loi, 'dấu chờ của đợt đã vắng mà A vẫn nhường');
});
test('AC-6-do bo-tu-go', async () => {
  assert.deepEqual((await kiemAC6TuGo(GOI)).loi, []);
  const goi = banSaoTiem([['phat-lich.mjs', '} else goDauCho(thuMuc);', '}']]);
  coLoi((await kiemAC6TuGo(goi)).loi, 'đợt không còn đơn chờ khoá máy mà dấu chờ của nó còn');
});
test('AC-6-do bo-nhanh-dau-hong', async () => {
  assert.deepEqual((await kiemAC6DauChet(GOI)).loi, []);
  const goi = banSaoTiem([['may.mjs', "const docDauCho = (p) => {\n  try {\n    return JSON.parse(fs.readFileSync(p, 'utf8'));\n  } catch {\n    return null;\n  }\n};", "const docDauCho = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));"]]);
  coLoi((await kiemAC6DauChet(goi)).loi, 'dấu chờ đọc dở mà nhịp ném lỗi');
});

test('AC-7 duong-do', async () => assert.deepEqual(await kiemAC7(GOI), []));
test('AC-7-do ghi-moi-nhip', async () => {
  assert.deepEqual(await kiemAC7(GOI), []);
  const goi = banSaoTiem([['phat-lich.mjs', "if (moi) ghiSuKien(thuMuc, { loai: 'cho-may', ...may.don, can_phan: false });", "ghiSuKien(thuMuc, { loai: 'cho-may', ...may.don, can_phan: false });"]]);
  coLoi(await kiemAC7(goi), 'một quãng chờ mà sổ có nhiều dòng cho-may');
});
test('AC-7-do chi-ghi-lan-dau', async () => {
  assert.deepEqual(await kiemAC7(GOI), []);
  const goi = banSaoTiem([
    ['phat-lich.mjs', "if (moi) ghiSuKien(thuMuc, { loai: 'cho-may', ...may.don, can_phan: false });", "if (moi && !fs.readFileSync(path.join(thuMuc, 'su-kien.jsonl'), 'utf8').includes('\"cho-may\"')) ghiSuKien(thuMuc, { loai: 'cho-may', ...may.don, can_phan: false });"],
  ]);
  coLoi(await kiemAC7(goi), 'quãng chờ thứ hai không có dòng cho-may');
});
