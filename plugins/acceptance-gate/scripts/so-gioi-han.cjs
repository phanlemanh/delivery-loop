#!/usr/bin/env node
// so-gioi-han.cjs — SỔ GIỚI HẠN ĐÃ BIẾT có ngưỡng (hồ sơ so-gioi-han-co-nguong, hàng DL5). MỘT nguồn — thư viện và lệnh
// trong một tệp — cho: đọc sổ (8 cột đời cũ hoặc 10 cột), mã mục, ghi hàng thiếu sau lượt chấm, kiểm sổ (ca P179 của kho
// kit), đếm lớp vượt ngưỡng / hàng quá hạn / giới hạn quay lại (thẻ Cổng Bằng chứng và `--dem`).
//
// Bật bằng khoá `known_limits.ledger` của `_acceptance/config.yaml`; khoá vắng = không bước nào đọc hay ghi sổ (hành vi cũ
// từng byte). `known_limits.thresholds` trỏ bảng ngưỡng TSV (`class`·`max_song`); `known_limits.due_days` là số ngày tới hạn.
//
//   node so-gioi-han.cjs --root <gốc> --slug <slug> [--write]   ghi (vắng --write: chỉ in) hàng thiếu cho mục known-limits
//   node so-gioi-han.cjs --root <gốc> --kiem                     kiểm sổ — thoát 1 khi lỗi, 2 khi kho không khai khoá
//   node so-gioi-han.cjs --root <gốc> --dem [--json]            lớp vượt ngưỡng · hàng quá hạn · giới hạn quay lại
// Ngày «hôm nay» đọc từ biến môi trường SO_GIOI_HAN_NGAY (YYYY-MM-DD) khi có — cho ca tất định; vắng thì ngày UTC của máy.
//
// Mã mục = tiêu đề gỡ nhãn lượt + « @ » + tệp gỡ số dòng — ĐÚNG khoá `cungMuc`/`tepGoc` của lib/out-of-contract.cjs mà bộ
// định tuyến Ngoài-n dùng. `tepGoc` không được xuất khỏi thư viện ấy (thư viện nằm trong t3_paths của kho kit), nên chép
// nguyên một dòng ở đây; ca SG-01 khoá rằng tệp «a.js:12» và «a.js:14» cho cùng mã.
'use strict';
const fs = require('fs');
const path = require('path');
const ooc = require('../lib/out-of-contract.cjs');

const COT_MOI = ['due', 'item_key'];
const STATUS = ['song', 'chet', 'trung'];
const MUC_RE = /Đề xuất:\s*known-limits/g;
const tepGoc = s => String(s == null ? '' : s).replace(/^`|`$/g, '').replace(/:\d+(?::\d+)?$/, '').trim();
const motDong = s => String(s == null ? '' : s).replace(/[\t\r\n]+/g, ' ').trim();

function ngayHomNay() {
  const e = process.env.SO_GIOI_HAN_NGAY;
  return /^\d{4}-\d{2}-\d{2}$/.test(e || '') ? e : new Date().toISOString().slice(0, 10);
}
function congNgay(ngay, n) {
  const t = new Date(`${ngay}T00:00:00Z`); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10);
}

// ── Đọc sổ ────────────────────────────────────────────────────────────────────────────────────────────
function docSo(text) {
  const lines = String(text || '').replace(/\n$/, '').split('\n');
  const header = (lines[0] || '').split('\t');
  const rows = lines.slice(1).filter(l => l.length).map(l => {
    const c = l.split('\t');
    return { cols: c, id: c[0] || '', slug: c[1] || '', sev: c[2] || '', cls: c[3] || '', status: c[4] || '',
      closed_by: c[5] || '', dup_of: c[6] || '', note: c[7] || '', due: c[8] || '', item_key: c[9] || '' };
  });
  return { header, rows };
}

// ── Mục known-limits của một review-findings.md ───────────────────────────────────────────────────────
function maMuc(f) { return motDong(`${ooc.tieuDeGoc(f.title)} @ ${tepGoc(f.file)}`); }
function mucCua(text) {
  const keyed = ooc.parse(String(text || '')).findings.filter(f => f.proposal === 'known-limits')
    .map(f => ({ title: motDong(ooc.tieuDeGoc(f.title)) || '(không tiêu đề)', file: tepGoc(f.file), key: maMuc(f),
      sev: f.severity || 'medium', moi: !ooc.coNhanLuot(f.title) }));
  const tong = (String(text || '').match(MUC_RE) || []).length;
  return { keyed, demThem: Math.max(0, tong - keyed.length), tong };
}

// MỘT luật «mục nào thiếu hàng» cho cả bên ghi và bên kiểm. Hàng mang mã phủ mục cùng mã; hàng không mã (đời cũ) phủ theo
// SỐ LƯỢNG phần còn lại — đúng nghĩa bộ sinh cũ. `ghi: true` (bên ghi): hàng `chet` không phủ một mục TƯƠI (không nhãn lượt)
// cùng mã — giới hạn đã đóng mà lượt chấm nêu lại là giới hạn quay lại. Bên kiểm: mọi hàng phủ.
function thieuCua(rowsSlug, muc, { ghi = false } = {}) {
  // Hàng mang mã phủ mục cùng mã THEO SỐ LƯỢNG (hai mục cùng mã cần hai hàng — đúng cách quan hệ tổng của bên kiểm đếm).
  const con = new Map();
  for (const r of rowsSlug) if (r.item_key) con.set(r.item_key, (con.get(r.item_key) || 0) + 1);
  const chetHet = new Set([...con.keys()].filter(k => rowsSlug.filter(r => r.item_key === k).every(r => r.status === 'chet')));
  const chuaPhu = [];
  for (const m of muc.keyed) {
    const quayLai = ghi && m.moi && chetHet.has(m.key);
    const phu = !quayLai && (con.get(m.key) || 0) > 0;
    if (phu) con.set(m.key, con.get(m.key) - 1); else chuaPhu.push(m);
  }
  const khongMa = rowsSlug.filter(r => !r.item_key).length;
  const canDem = chuaPhu.length + muc.demThem - khongMa;
  if (canDem <= 0) return [];
  // Hàng không mã (đời cũ) phủ theo SỐ LƯỢNG: chúng được tính cho mục không đọc được và mục MANG SANG trước; mục TƯƠI
  // (không nhãn lượt — lượt chấm vừa nêu) nhận hàng mới trước (S4 chèn mục mới lên đầu, crm-onehub#375).
  const ungVien = [...Array.from({ length: muc.demThem }, () => null), ...chuaPhu.filter(m => !m.moi), ...chuaPhu.filter(m => m.moi)];
  return ungVien.slice(-canDem);
}

// ── Cấu hình ──────────────────────────────────────────────────────────────────────────────────────────
function cauHinh(root) {
  const p = path.join(root, '_acceptance', 'config.yaml');
  if (!fs.existsSync(p)) return null;
  const { resolveConfigKey } = require('../lib/evidence-core.cjs');
  const t = fs.readFileSync(p, 'utf8');
  const ledger = resolveConfigKey(t, 'known_limits.ledger');
  if (!ledger) return null;
  const n = parseInt(resolveConfigKey(t, 'known_limits.due_days') || '', 10);
  return { ledger, thresholds: resolveConfigKey(t, 'known_limits.thresholds') || null, dueDays: Number.isInteger(n) && n > 0 ? n : null };
}
const doc = p => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null);

function hoSoCo(root) {
  const acc = path.join(root, '_acceptance');
  if (!fs.existsSync(acc)) return [];
  return fs.readdirSync(acc).sort().filter(d => fs.existsSync(path.join(acc, d, 'review-findings.md')));
}

// ── Ghi ───────────────────────────────────────────────────────────────────────────────────────────────
function ghiHang(root, slug, { ngay = ngayHomNay(), ghi = false } = {}) {
  const cfg = cauHinh(root);
  if (!cfg) return { them: [], ly: 'kho không khai known_limits.ledger', tat: true };
  const soP = path.join(root, cfg.ledger);
  const so = doc(soP);
  if (so == null) { const e = new Error(`không có sổ giới hạn ở ${cfg.ledger} (known_limits.ledger)`); e.ma = 2; throw e; }
  const rf = doc(path.join(root, '_acceptance', slug, 'review-findings.md'));
  if (rf == null) return { them: [], ly: 'hồ sơ không có review-findings.md' };
  const { rows } = docSo(so);
  const muc = mucCua(rf);
  const cua = rows.filter(r => r.slug === slug);
  const thieu = thieuCua(cua, muc, { ghi: true });
  if (!thieu.length) return { them: [], ly: `đủ hàng (${cua.length} hàng · ${muc.tong} mục)` };
  let maxN = 0;
  const re = new RegExp(`^${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}#may-(\\d+)$`);
  for (const r of cua) { const m = r.id.match(re); if (m) maxN = Math.max(maxN, Number(m[1])); }
  const due = cfg.dueDays ? congNgay(ngay, cfg.dueDays) : '';
  const them = thieu.map((m, i) => [`${slug}#may-${maxN + i + 1}`, slug, m ? m.sev : 'medium', 'khac', 'song', '', '',
    `${m ? m.title : '(mục không đọc được theo khuôn)'} [máy sinh từ review-findings.md]`, due, m ? m.key : ''].join('\t'));
  if (ghi) fs.writeFileSync(soP, (so.endsWith('\n') ? so : so + '\n') + them.join('\n') + '\n');
  return { them, ly: '' };
}

// ── Kiểm (ca P179) ────────────────────────────────────────────────────────────────────────────────────
function kiem(root) {
  const cfg = cauHinh(root);
  if (!cfg) return { tat: true, loi: ['không kiểm được sổ — kho không khai known_limits.ledger'], theoMa: 0, theoTong: 0, soHang: 0 };
  const so = doc(path.join(root, cfg.ledger));
  if (so == null) return { tat: true, loi: [`không kiểm được sổ — không có tệp ${cfg.ledger}`], theoMa: 0, theoTong: 0, soHang: 0 };
  const { rows } = docSo(so);
  const loi = [];
  const ids = new Set(rows.map(r => r.id));
  for (const r of rows) {
    if (!STATUS.includes(r.status)) loi.push(`${r.id}: status la "${r.status}" ngoai enum`);
    if (r.status === 'chet' && !r.closed_by.trim()) loi.push(`${r.id}: chet thieu closed_by`);
    if (r.status === 'trung') {
      if (!r.dup_of.trim()) loi.push(`${r.id}: trung thieu dup_of`);
      else if (!ids.has(r.dup_of)) loi.push(`${r.id}: dup_of tro id ma "${r.dup_of}"`);
    }
  }
  let theoMa = 0; let theoTong = 0; let tongMuc = 0;
  for (const slug of hoSoCo(root)) {
    const muc = mucCua(fs.readFileSync(path.join(root, '_acceptance', slug, 'review-findings.md'), 'utf8'));
    tongMuc += muc.tong;
    const cua = rows.filter(r => r.slug === slug);
    if (!cua.some(r => r.item_key)) { if (muc.tong) theoTong++; continue; }
    theoMa++;
    for (const m of thieuCua(cua, muc)) {
      loi.push(m ? `${slug} thiếu hàng sổ cho mục «${m.title}»` : `${slug} thiếu 1 hàng (đếm)`);
    }
  }
  if (rows.length < tongMuc) loi.push(`quan hệ tổng vỡ — sổ ${rows.length} hàng < ${tongMuc} mục`);
  if (!theoMa && !theoTong) loi.push('phép đo rỗng — không hồ sơ nào có mục known-limits');
  return { tat: false, loi, theoMa, theoTong, soHang: rows.length };
}

// ── Đếm (thẻ, --dem) ──────────────────────────────────────────────────────────────────────────────────
function docNguong(text) {
  const out = new Map();
  for (const l of String(text || '').split('\n').slice(1)) {
    const [cls, max] = l.split('\t');
    if (cls && /^\d+$/.test((max || '').trim())) out.set(cls.trim(), Number(max.trim()));
  }
  return out;
}
function dem(root, { ngay = ngayHomNay() } = {}) {
  const cfg = cauHinh(root);
  if (!cfg) return null;
  const so = doc(path.join(root, cfg.ledger));
  if (so == null) return { loi: `không có tệp ${cfg.ledger}`, vuotNguong: [], quaHan: [], quayLai: [], chuaKhaiNguong: !cfg.thresholds };
  const { rows } = docSo(so);
  const song = new Map();
  for (const r of rows) if (r.status === 'song') song.set(r.cls, (song.get(r.cls) || 0) + 1);
  const nguongTxt = cfg.thresholds ? doc(path.join(root, cfg.thresholds)) : null;
  const nguong = docNguong(nguongTxt);
  const vuotNguong = [...nguong].filter(([cls, max]) => (song.get(cls) || 0) > max)
    .map(([cls, max]) => ({ cls, song: song.get(cls), max }));
  const quaHan = rows.filter(r => r.status === 'song' && /^\d{4}-\d{2}-\d{2}$/.test(r.due) && r.due < ngay)
    .sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : 0));
  const nhom = new Map();
  for (const r of rows) if (r.item_key) { if (!nhom.has(r.item_key)) nhom.set(r.item_key, []); nhom.get(r.item_key).push(r); }
  // Một hàng là «quay lại» khi mã đã có hàng trước nó VÀ mọi hàng trước cùng hồ sơ (nếu có) đều đã chet — tức xuất hiện ở hồ
  // sơ khác, hoặc trở lại sau khi đóng (AC-6). Hai mục cùng mã ghi cùng lượt của MỘT hồ sơ không phải quay lại (lượt chấm 2, t2).
  const quayLai = [...nhom].map(([key, rs]) => ({ key, dau: rs[0].id,
    lan: rs.filter((r, i) => i > 0 && rs.slice(0, i).filter(x => x.slug === r.slug).every(x => x.status === 'chet')).length }))
    .filter(q => q.lan > 0).sort((a, b) => b.lan - a.lan);
  return { vuotNguong, quaHan, quayLai, chuaKhaiNguong: nguongTxt == null };
}

// ── Khối thẻ Cổng Bằng chứng ───────────────────────────────────────────────────────────────────────────
function khoiThe(root, esc, { ngay = ngayHomNay() } = {}) {
  // Mọi lỗi khi đọc/đếm sổ thành một cờ có tên trong khối — khối không bao giờ im biến mất vì lỗi (luật xanh-phai-duoc-chung).
  let d;
  try { d = dem(root, { ngay }); } catch (e) {
    return `<div data-khoi="so-gioi-han"><div class="lab">Sổ giới hạn</div><div class="flag fred">Không dựng được khối sổ giới hạn: ${esc(String((e && e.message) || e).split('\n')[0].slice(0, 200))}</div></div>`;
  }
  if (!d) return '';
  const P = [];
  if (d.loi) P.push(`<div class="flag fwarn">Sổ giới hạn: ${esc(d.loi)}</div>`);
  if (d.chuaKhaiNguong) P.push('<div class="flag fwarn">Sổ giới hạn chưa khai ngưỡng theo lớp (known_limits.thresholds) — thẻ không đo lớp nào vượt.</div>');
  for (const v of d.vuotNguong) P.push(`<p class="li">Lớp vượt ngưỡng — ${esc(`${v.cls}: ${v.song} / ${v.max}`)}</p>`);
  if (d.quaHan.length) {
    P.push(`<p class="li">Hàng quá hạn: ${d.quaHan.length}</p>`);
    for (const r of d.quaHan.slice(0, 5)) P.push(`<p class="li">· ${esc(r.id)} · ${esc(r.cls)} · hạn ${esc(r.due)} · ${esc(r.note.slice(0, 80))}</p>`);
  }
  if (d.quayLai.length) P.push(`<p class="li">Giới hạn quay lại: ${d.quayLai.length} mã — nhiều nhất «${esc(d.quayLai[0].key)}» ${d.quayLai[0].lan} lần</p>`);
  if (!d.loi && !d.vuotNguong.length && !d.quaHan.length && !d.quayLai.length) P.push('<p class="li">Không hàng quá hạn · không lớp vượt ngưỡng · không giới hạn quay lại.</p>');
  return `<div data-khoi="so-gioi-han"><div class="lab">Sổ giới hạn</div>${P.join('')}</div>`;
}

module.exports = { COT_MOI, docSo, maMuc, mucCua, thieuCua, cauHinh, ghiHang, kiem, dem, docNguong, khoiThe, ngayHomNay, congNgay };

// ── Lệnh ──────────────────────────────────────────────────────────────────────────────────────────────
if (require.main === module) {
  const a = process.argv.slice(2);
  const opt = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  const root = path.resolve(opt('--root') || '.');
  try {
    if (a.includes('--kiem')) {
      const r = kiem(root);
      for (const l of r.loi) console.log(`P179: ${l}`);
      if (r.tat) process.exit(2);
      console.log(`P179: ${r.theoMa} hồ sơ theo mã · ${r.theoTong} hồ sơ theo tổng · ${r.soHang} hàng`);
      process.exit(r.loi.length ? 1 : 0);
    }
    if (a.includes('--dem')) {
      const d = dem(root);
      if (!d) { console.log('so-gioi-han: kho không khai known_limits.ledger'); process.exit(0); }
      if (a.includes('--json')) { console.log(JSON.stringify(d, null, 2)); process.exit(0); }
      if (d.loi) console.log(`so-gioi-han: ${d.loi}`);
      if (d.chuaKhaiNguong) console.log('ngưỡng: chưa khai');
      for (const v of d.vuotNguong) console.log(`lớp vượt ngưỡng: ${v.cls}: ${v.song} / ${v.max}`);
      for (const r of d.quaHan) console.log(`quá hạn: ${r.id} · ${r.cls} · hạn ${r.due}`);
      for (const q of d.quayLai) console.log(`quay lại: ${q.key} · ${q.lan} lần · đầu ${q.dau}`);
      process.exit(0);
    }
    const slug = opt('--slug');
    if (!slug || slug.startsWith('--')) { console.error('so-gioi-han: cần --slug <slug>, --kiem hoặc --dem'); process.exit(2); }
    const ghi = a.includes('--write');
    const r = ghiHang(root, slug, { ghi });
    if (r.tat) process.exit(0);
    console.log(r.them.length ? `so-gioi-han: ${ghi ? 'đã thêm' : 'sẽ thêm'} ${r.them.length} hàng cho ${slug}` : `so-gioi-han: ${slug} — ${r.ly}`);
  } catch (e) {
    console.error(`so-gioi-han: ${e.message}`);
    process.exit(e.ma || 1);
  }
}
