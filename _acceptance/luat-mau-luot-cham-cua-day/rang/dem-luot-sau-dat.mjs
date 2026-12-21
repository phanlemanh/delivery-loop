#!/usr/bin/env node
// dem-luot-sau-dat.mjs — lệnh đếm hai ngưỡng của hồ sơ luat-mau-luot-cham-cua-day. Chỉ đọc; không vào gói.
//
//   node dem-luot-sau-dat.mjs --root <kho> [--tu <YYYY-MM-DD>] [--ho-so <slug,slug>]
//
// In MỘT dòng JSON:
//   ho_so             số hồ sơ có ít nhất một lượt chấm đọc được
//   luot              số dòng lượt chấm (`round-tally`) bộ đọc của kit nhận
//   dong_hong         số dòng lượt chấm sai khuôn (bộ đọc của kit gọi tên ở stderr)
//   sau_dat           số lượt chạy sau một lượt đã đạt của cùng hồ sơ
//   sau_dat_khong_so  trong đó, số lượt không có dòng sổ Cổng Bằng chứng nằm giữa lượt đạt gần nhất và lượt ấy
//   luot_1            lượt 1 có bảng điều kiện: co_bang · may_do (có eval test/script KHÔNG khai long_running đỏ) ·
//                     chi_do_dai (chỉ đỏ ở eval khai long_running)
//   muoi_dau          cùng ba ô, trên mười lượt 1 có bảng sớm nhất theo giờ; ho_so = tên các hồ sơ được xét
//   du_mau            false khi chưa đủ mười lượt 1 có bảng — chưa đủ mẫu thì không đọc ngưỡng
//
// Thoát 0 · 2 khi có dòng sai khuôn (dòng JSON vẫn in, tính trên dòng lành) · 3 khi đối số sai, hồ sơ nêu không tồn
// tại, hay bộ đọc của kit không chạy được (không in JSON).
//
// Giới hạn đã khai (design, mục «Lời dặn: giới hạn và ngưỡng»): run-log không mang dấu đợt, nên danh sách hàng của đợt
// do người chạy đưa bằng --ho-so · «sau đạt» gộp cả lượt chạy lại vì bằng chứng cũ, nên là trần trên · dòng sổ Cổng
// Bằng chứng nhận theo `stage: "gate2"` có `at` · hồ sơ không có evals.yaml thì lượt 1 đỏ của nó không vào ô nào.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..', '..');
const BO_DOC = path.join(KIT, 'plugins', 'feature-loop', 'scripts', 'round-tally-read.mjs');
const BO_DOC_EVALS = path.join(KIT, 'plugins', 'acceptance-gate', 'lib', 'eval-yaml.cjs');
const LOAI_MAY = ['test', 'script'];
const CO_MAU = 10;

const dung = (loi) => {
  console.error(`dem-luot-sau-dat: ${loi}\ncách dùng: dem-luot-sau-dat.mjs --root <kho> [--tu <YYYY-MM-DD>] [--ho-so <slug,slug>]`);
  process.exit(3);
};

function docDoiSo(argv) {
  const ra = { root: null, tu: null, hoSo: null };
  for (let i = 0; i < argv.length; i += 2) {
    const co = argv[i];
    const gt = argv[i + 1];
    if (!['--root', '--tu', '--ho-so'].includes(co)) dung(`cờ không nhận diện được: ${co}`);
    if (gt === undefined || gt.startsWith('--')) dung(`${co} thiếu giá trị`);
    if (co === '--root') ra.root = gt;
    if (co === '--tu') {
      const ms = /^\d{4}-\d{2}-\d{2}$/.test(gt) ? Date.parse(`${gt}T00:00:00Z`) : NaN;
      if (Number.isNaN(ms)) dung(`--tu cần ngày dạng YYYY-MM-DD, nhận «${gt}»`);
      ra.tu = ms;
    }
    if (co === '--ho-so') ra.hoSo = gt.split(',').map(s => s.trim()).filter(Boolean);
  }
  if (!ra.root) dung('thiếu --root <kho>');
  if (ra.hoSo && !ra.hoSo.length) dung('--ho-so cần ít nhất một tên hồ sơ');
  return ra;
}

// Các dòng JSON của một tệp; dòng không phải JSON bỏ qua (không thuộc việc của lệnh này).
function dongJson(tep) {
  let chu;
  try {
    chu = fs.readFileSync(tep, 'utf8');
  } catch {
    return [];
  }
  const ra = [];
  for (const d of chu.split('\n')) {
    if (!d.trim()) continue;
    try {
      const o = JSON.parse(d);
      if (o && typeof o === 'object') ra.push(o);
    } catch {
      /* dòng hỏng JSON: bỏ */
    }
  }
  return ra;
}

// Dòng lượt chấm của mọi run-log, đọc bằng bộ đọc của kit. Bộ đọc ghi ra TỆP: qua ống nó bị cắt khi đầu ra lớn.
function docLuot(tepRunLog) {
  if (!tepRunLog.length) return { tallies: [], malformed: [] };
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'dem-luot-'));
  const tepRa = path.join(tam, 'ra.json');
  try {
    const fd = fs.openSync(tepRa, 'w');
    const r = spawnSync(process.execPath, [BO_DOC, ...tepRunLog.flatMap(t => ['--run-log', t])], { stdio: ['ignore', fd, 'pipe'], encoding: 'utf8' });
    fs.closeSync(fd);
    if (r.status !== 0 && r.status !== 2) dung(`bộ đọc lượt chấm của kit (${BO_DOC}) thoát ${r.status}: ${String(r.stderr).trim().slice(0, 300)}`);
    try {
      return JSON.parse(fs.readFileSync(tepRa, 'utf8'));
    } catch (e) {
      return dung(`không đọc được đầu ra của bộ đọc lượt chấm của kit: ${e.message}`);
    }
  } finally {
    fs.rmSync(tam, { recursive: true, force: true });
  }
}

// id eval → { may: thuộc loại máy, dai: có khai long_running }. Hồ sơ không có hay không đọc được evals.yaml → rỗng.
function docEvals(thuMuc, parseEvals) {
  const ra = new Map();
  let chu;
  try {
    chu = fs.readFileSync(path.join(thuMuc, 'evals.yaml'), 'utf8');
  } catch {
    return ra;
  }
  let ds;
  try {
    ds = parseEvals(chu, ['executor', 'long_running']);
  } catch {
    return ra;
  }
  for (const e of Array.isArray(ds) ? ds : []) {
    if (!e || !e.id) continue;
    const loai = String(e.executor ?? '').trim().replace(/^['"]|['"]$/g, '').toLowerCase();
    ra.set(String(e.id), { may: LOAI_MAY.includes(loai), dai: e.long_running != null && String(e.long_running).trim() !== '' });
  }
  return ra;
}

// Lượt 1 của một hồ sơ: null khi không có bảng điều kiện; ngược lại { may_do, chi_do_dai } (mỗi ô 0 hoặc 1).
function xetLuotMot(thuMuc, dau, parseEvals) {
  const bang = dongJson(path.join(thuMuc, 'run-log.jsonl')).find(o => o.kind === 'bang-dieu-kien' && o.ts === dau.ts && o.round === dau.round);
  if (!bang) return null;
  const evals = docEvals(thuMuc, parseEvals);
  const doMay = (Array.isArray(bang.hang) ? bang.hang : [])
    .filter(h => h && h.loai === 'eval' && h.trang_thai === 'do' && evals.get(String(h.ma))?.may)
    .map(h => evals.get(String(h.ma)));
  const thuong = doMay.some(e => !e.dai);
  return { may_do: thuong ? 1 : 0, chi_do_dai: !thuong && doMay.length ? 1 : 0 };
}

function dem({ root, tu, hoSo }) {
  const goc = path.join(root, '_acceptance');
  let slug = [];
  if (fs.existsSync(goc)) slug = fs.readdirSync(goc, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort();
  if (hoSo) {
    const vang = hoSo.filter(s => !slug.includes(s));
    if (vang.length) dung(`--ho-so nêu hồ sơ không có trong ${goc}: ${vang.join(', ')}`);
    slug = slug.filter(s => hoSo.includes(s));
  }
  const coRunLog = slug.filter(s => fs.existsSync(path.join(goc, s, 'run-log.jsonl')));
  const doc = docLuot(coRunLog.map(s => path.join(goc, s, 'run-log.jsonl')));
  const tenCua = tep => path.basename(path.dirname(tep));
  const theoHoSo = new Map();
  for (const t of doc.tallies) {
    const s = tenCua(t.file);
    if (!theoHoSo.has(s)) theoHoSo.set(s, []);
    theoHoSo.get(s).push(t);
  }
  const { parseEvals } = createRequire(import.meta.url)(BO_DOC_EVALS);
  const ra = { ho_so: 0, luot: 0, dong_hong: 0, sau_dat: 0, sau_dat_khong_so: 0, luot_1: { co_bang: 0, may_do: 0, chi_do_dai: 0 }, muoi_dau: { xet: 0, may_do: 0, chi_do_dai: 0, ho_so: [] }, du_mau: false };
  const luotMot = [];
  for (const s of coRunLog) {
    const luot = theoHoSo.get(s) ?? [];
    const gioDau = luot.length ? Date.parse(luot[0].ts ?? '') : NaN;
    const trongCuaSo = luot.length > 0 && (tu === null || (!Number.isNaN(gioDau) && gioDau >= tu));
    const hong = doc.malformed.filter(m => tenCua(m.file) === s).length;
    // Hồ sơ ngoài cửa sổ --tu không vào số nào; hồ sơ chỉ có dòng hỏng vẫn khai dòng hỏng của nó khi không cắt theo ngày.
    if (!trongCuaSo) {
      if (tu === null) ra.dong_hong += hong;
      continue;
    }
    ra.dong_hong += hong;
    ra.ho_so += 1;
    ra.luot += luot.length;
    const thuMuc = path.join(goc, s);
    const gioSo = dongJson(path.join(thuMuc, 'decisions.jsonl')).filter(o => o.stage === 'gate2' && o.at).map(o => Date.parse(o.at)).filter(x => !Number.isNaN(x));
    let gioDat = null;
    for (const t of luot) {
      const gio = Date.parse(t.ts ?? '');
      if (gioDat !== null) {
        ra.sau_dat += 1;
        if (!gioSo.some(x => x >= gioDat && x <= gio)) ra.sau_dat_khong_so += 1;
      }
      if (t.verdict === 'PASS') gioDat = gio;
    }
    const xet = xetLuotMot(thuMuc, luot[0], parseEvals);
    if (xet) luotMot.push({ slug: s, gio: gioDau, ...xet });
  }
  ra.luot_1.co_bang = luotMot.length;
  for (const l of luotMot) {
    ra.luot_1.may_do += l.may_do;
    ra.luot_1.chi_do_dai += l.chi_do_dai;
  }
  // Mười lượt 1 sớm nhất theo giờ; giờ không đọc được xếp cuối, hoà thì theo tên hồ sơ.
  const xep = [...luotMot].sort((a, b) => (Number.isNaN(a.gio) ? Infinity : a.gio) - (Number.isNaN(b.gio) ? Infinity : b.gio) || a.slug.localeCompare(b.slug));
  for (const l of xep.slice(0, CO_MAU)) {
    ra.muoi_dau.xet += 1;
    ra.muoi_dau.may_do += l.may_do;
    ra.muoi_dau.chi_do_dai += l.chi_do_dai;
    ra.muoi_dau.ho_so.push(l.slug);
  }
  ra.du_mau = luotMot.length >= CO_MAU;
  return { ra, hong: doc.malformed };
}

const { ra, hong } = dem(docDoiSo(process.argv.slice(2)));
process.stdout.write(`${JSON.stringify(ra)}\n`);
if (ra.dong_hong > 0) {
  console.error(`dem-luot-sau-dat: ${ra.dong_hong} dòng lượt chấm sai khuôn, không vào số nào: ${hong.map(m => `${m.file}:${m.line}`).join(' ; ')}`);
  process.exitCode = 2;
}
