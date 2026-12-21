// lenh-so-khoa.cjs — các lệnh của sổ khoá (hồ sơ so-khoa-mot-nguon). Bảng và hàm chuẩn hoá sống ở so-khoa.cjs; tệp này
// chỉ đọc và in, trừ `--bat-san --write` (ghi qua config-patch.mjs — đường ghi cấu hình duy nhất của kit).
//
//   node so-khoa.cjs --chuan-hoa <tệp>            in văn bản đã chuẩn hoá (bộ đọc bash dùng); đỏ → stderr từng câu, thoát 3
//   node so-khoa.cjs --kiem --root <kho> [--json] trạng thái từng khoá của kho, sau khi kiểm luật của chính sổ (kiemSo:
//                                                 khó đảo ⇒ nguoi-quyet; may-bat ⇒ gia_tri_bat, không khó đảo); thoát 0 ·
//                                                 1 khi có đỏ (luật sổ hay tên cũ ≠ tên mới) · 2 không đọc được
//   node so-khoa.cjs --bang                       bảng markdown cho GUIDE (khối GUIDE-SO-KHOA)
//   node so-khoa.cjs --khuon                      khối YAML cho khuôn acceptance-init (khối INIT-FEATURE-LOOP-KEYS)
//   node so-khoa.cjs --bat-san --root <kho> [--write]  thêm khoá làn máy bật còn vắng mà điều kiện đạt (mặc định chạy thử)
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const sk = require('./so-khoa.cjs');

const GOI = path.join(__dirname, '..');
const core = () => require(path.join(GOI, 'lib', 'evidence-core.cjs'));
const docTep = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return null; } };

function laCo(a, ten) { return a.includes(ten); }
function giaTriCo(a, ten) { const i = a.indexOf(ten); return i >= 0 ? a[i + 1] : undefined; }

// ── giá trị một khoá trên văn bản đã chuẩn hoá ───────────────────────────────────────────────────────────────────
function giaTriKhoa(text, khoa) {
  const c = core();
  if (khoa === 'executors.*') {
    let trong = false; let n = 0;
    for (const l of text.split('\n')) {
      if (/^\s*(#.*)?$/.test(l)) continue;
      if (/^\S/.test(l)) { trong = /^executors\s*:/.test(l); continue; }
      if (trong && /^ {4}[\w-]+\s*:/.test(l)) n++;
    }
    return n ? `${n} lệnh` : null;
  }
  const v = c.resolveConfigKey(text, khoa);
  if (v != null) return v;
  const ds = c.resolveConfigList(text, khoa);
  if (ds.length) return `[${ds.join(', ')}]`;
  // khoá cha có khối con (vd feature_loop.models) — có mặt mà không phải vô hướng hay danh sách
  const p = khoa.split('.');
  const re = new RegExp(`^${' '.repeat((p.length - 1) * 2)}${p[p.length - 1]}\\s*:\\s*(#.*)?$`, 'm');
  return p.length && re.test(text) && (p.length === 1 || new RegExp(`^${p[0]}\\s*:`, 'm').test(text)) ? '(khối)' : null;
}

function trangThai(v, d = null) {
  if (v == null) return d && d.lan === 'may-bat' && d.gia_tri_bat != null ? `vắng — bật mặc định (${d.gia_tri_bat})` : 'vắng — hành vi cũ';
  const s = String(v).trim().toLowerCase();
  if (s === 'true') return 'bật';
  if (s === 'false') return 'tắt';
  return String(v);
}
const loiIch = (d) => (d.so_do ? `${d.loi_ich} — ${d.so_do.gia_tri} (nguồn: ${d.so_do.nguon})` : `${d.loi_ich} — ${sk.CHUA_DO}`);

// Khoá cấp 1–2 có trong cấu hình mà sổ không có.
function khoaLa(text) {
  const ra = []; let cha = null;
  for (const l of text.split('\n')) {
    if (/^\s*(#.*)?$/.test(l)) continue;
    const m0 = l.match(/^([\w-]+)\s*:/);
    if (m0) {
      cha = m0[1];
      if (!sk.SO_KHOA.some((d) => d.tep === 'config.yaml' && (d.khoa === cha || d.khoa.startsWith(`${cha}.`)))) ra.push(cha);
      continue;
    }
    const m1 = l.match(/^ {2}([\w-]+)\s*:/);
    if (!m1 || !cha || cha === 'executors') continue;
    const k = `${cha}.${m1[1]}`;
    if (!sk.SO_KHOA.some((d) => d.tep === 'config.yaml' && (sk.dongCua(k) || d.khoa.startsWith(`${k}.`)))) ra.push(k);
  }
  return [...new Set(ra)];
}

function kiem(root, { json = false } = {}) {
  const saiSo = sk.kiemSo();
  for (const c of saiSo) process.stderr.write(`so-khoa: ${c}\n`);
  if (saiSo.length) return 1;
  const tho = docTep(path.join(root, '_acceptance', 'config.yaml'));
  if (tho == null) { process.stderr.write(`so-khoa: không đọc được ${path.join(root, '_acceptance', 'config.yaml')}\n`); return 2; }
  const r = sk.chuanHoa(tho);
  const dong = sk.SO_KHOA.filter((d) => d.tep === 'config.yaml').map((d) => ({ ...d, gia_tri: giaTriKhoa(r.text, d.khoa) }));
  const la = khoaLa(r.text);
  if (json) {
    fs.writeSync(1, `${JSON.stringify({ kho: root, khoa: dong.map((d) => ({ khoa: d.khoa, ten_cu: d.ten_cu, lan: d.lan, trang_thai: trangThai(d.gia_tri, d), giai_thich: d.giai_thich, loi_ich: loiIch(d), danh_doi: d.danh_doi, cach_dao: d.cach_dao })), vang: r.vang, do: r.do.map((x) => x.cau), khoa_la: la }, null, 2)}\n`);
    return r.do.length ? 1 : 0;
  }
  const out = [`Sổ khoá — ${path.basename(path.resolve(root))} · ${dong.length} khoá · đọc lúc ${new Date().toISOString()}`];
  for (const lan of sk.LAN) {
    const ds = dong.filter((d) => d.lan === lan);
    if (!ds.length) continue;
    out.push(`── ${sk.NHAN_LAN[lan]} ${'─'.repeat(Math.max(3, 40 - sk.NHAN_LAN[lan].length))}`);
    for (const d of ds) {
      out.push(`${d.khoa} · ${trangThai(d.gia_tri, d)}`);
      if (lan === 'khai-bao') continue;
      out.push(`  ${d.giai_thich}`);
      out.push(`  Lợi: ${loiIch(d)} · Mất: ${d.danh_doi} · Đảo: ${d.cach_dao}.`);
    }
  }
  if (r.vang.length) { out.push('── Cờ vàng (tên cũ) ──────────────────────'); for (const v of r.vang) out.push(`⚠ ${v}`); }
  if (r.do.length) { out.push('── Đỏ ────────────────────────────────────'); for (const x of r.do) out.push(`✖ ${x.cau}`); }
  if (la.length) { out.push('── Khoá lạ (không có trong sổ) ───────────'); for (const k of la) out.push(`? ${k}`); }
  fs.writeSync(1, `${out.join('\n')}\n`);
  return r.do.length ? 1 : 0;
}

// ── tài liệu rút từ sổ ───────────────────────────────────────────────────────────────────────────────────────────
function bang() {
  const o = ['| Khoá | Tên cũ còn đọc được | Làn | Giải thích |', '|---|---|---|---|'];
  for (const d of sk.SO_KHOA) {
    const cu = d.ten_cu.length ? d.ten_cu.map((x) => `\`${x}\``).join(', ') : (d.doi_ten_sau ? `— (đề nghị đổi: \`${d.doi_ten_sau}\`)` : '—');
    o.push(`| \`${d.khoa}\` (${d.tep}) | ${cu} | ${sk.NHAN_LAN[d.lan]} | ${d.giai_thich.replace(/\|/g, '\\|')} |`);
  }
  return `${o.join('\n')}\n`;
}
function khuon() {
  const o = ['feature_loop:              # (feature-loop) khoá rút từ sổ khoá — scripts/so-khoa.cjs --khuon'];
  for (const d of sk.SO_KHOA) if (d.khuon) o.push(d.khuon);
  return `${o.join('\n')}\n`;
}

// ── bật sẵn làn máy ──────────────────────────────────────────────────────────────────────────────────────────────
function dieuKien(root, d, text) {
  if (d.dieu_kien === 'luôn') return { dat: true };
  if (d.khoa === 'lo_trinh.chan') {
    const { cacTepTuConfig } = require(path.join(GOI, 'scripts', 'lo-trinh-khoa.cjs'));
    const tep = cacTepTuConfig(text);
    if (!tep || !tep.tep || !tep.tep.length) return { dat: false, ly_do: 'kho chưa khai lo_trinh.tep' };
    const cl = require(path.join(GOI, 'lib', 'chan-lo-trinh.cjs'));
    let b;
    try { b = cl.docBat(root, cl.khoaBat()); } catch (e) { return { dat: false, ly_do: `không đọc được .claude/settings.json: ${e.message}` }; }
    return b && b.bat ? { dat: true } : { dat: false, ly_do: 'kho chưa bật gói road-map ở .claude/settings.json' };
  }
  return { dat: false, chua_kiem: true, ly_do: d.dieu_kien || 'không có điều kiện máy kiểm' };
}
function batSan(root, { write = false } = {}) {
  const cfg = path.join(root, '_acceptance', 'config.yaml');
  const tho = docTep(cfg);
  if (tho == null) { process.stderr.write(`so-khoa: không đọc được ${cfg}\n`); return 2; }
  const text = sk.chuanHoa(tho).text;
  const out = [];
  for (const d of sk.SO_KHOA.filter((x) => x.lan === 'may-bat' && x.tep === 'config.yaml')) {
    if (giaTriKhoa(text, d.khoa) != null) { out.push(`${d.khoa} · đã có — không đụng`); continue; }
    const dk = dieuKien(root, d, text);
    if (!dk.dat) { out.push(`${d.khoa} · ${dk.chua_kiem ? `chưa kiểm được điều kiện: ${dk.ly_do}` : `không thêm: ${dk.ly_do}`}`); continue; }
    if (!write) { out.push(`${d.khoa} · sẽ thêm: true (chạy thử — thêm --write để ghi)`); continue; }
    const r = spawnSync(process.execPath, [path.join(GOI, 'scripts', 'config-patch.mjs'), '--config', cfg, '--key', d.khoa, '--value', 'true', '--write'], { encoding: 'utf8' });
    if (r.status !== 0) { process.stderr.write(`so-khoa: config-patch từ chối ${d.khoa}: ${(r.stderr || '').trim()}\n`); return 1; }
    out.push(`${d.khoa} · đã thêm: true`);
  }
  fs.writeSync(1, `${out.join('\n')}\n`);
  return 0;
}

function chay(a) {
  let ma = 0;
  if (laCo(a, '--chuan-hoa')) {
    const t = docTep(giaTriCo(a, '--chuan-hoa') || '');
    if (t == null) { process.stderr.write('so-khoa: --chuan-hoa <tệp> — không đọc được tệp\n'); process.exit(2); }
    const r = sk.chuanHoa(t);
    fs.writeSync(1, r.text);
    for (const x of r.do) fs.writeSync(2, `${x.cau}\n`);
    process.exit(r.do.length ? 3 : 0);
  }
  const root = giaTriCo(a, '--root') || '.';
  if (laCo(a, '--kiem')) ma = kiem(root, { json: laCo(a, '--json') });
  else if (laCo(a, '--bang')) fs.writeSync(1, bang());
  else if (laCo(a, '--khuon')) fs.writeSync(1, khuon());
  else if (laCo(a, '--bat-san')) ma = batSan(root, { write: laCo(a, '--write') });
  else { process.stderr.write('so-khoa: dùng --chuan-hoa <tệp> | --kiem --root <kho> [--json] | --bang | --khuon | --bat-san --root <kho> [--write]\n'); ma = 2; }
  process.exit(ma);
}

module.exports = { chay, kiem, bang, khuon, batSan, khoaLa, giaTriKhoa };
