'use strict';
// tep-lenh.cjs — hồ sơ va-loi-dot-nen (C1, C6, C7). MỘT nguồn cho ba câu hỏi về eval mà cả lúc chấm (`s4-args.mjs` của
// feature-loop) lẫn lúc ký (`scripts/gate-card.js`) cùng hỏi:
//   tepLenhCua   — tệp lệnh mà `cmd` gọi, đúng loại tệp BÊN ĐỌC bằng chứng nhận làm `verifier:` (C1). Bên viết hỏi
//                  chính `isAuthenticVerifier` của evidence-core thay vì chép regex đuôi tệp — hai bên không trôi được.
//   pathsVang    — mục `paths` của eval không khớp tệp nào trên cây git (C6), dùng lại `dungCayPaths` +
//                  `phanLoaiMucPaths` của hồ sơ loc-paths-dong-mac-dinh; bỏ `_acceptance/<slug>/evidence/` của chính
//                  hồ sơ (ui-check sinh trong lúc chấm).
//   tuTinhMergeBase — tệp lệnh tự tính điểm rẽ nhánh (C7): sau khi gộp điểm rẽ trùng HEAD, phép đo «từ điểm rẽ» xanh
//                  rỗng. Hồ sơ co-diem-re-nhanh-doc-vai: cờ nhận LỜI GỌI `merge-base` in ra một điểm rẽ (không phải
//                  `--is-ancestor`/`--independent`) trên phần mã đã bỏ chú thích theo đuôi tệp — không nhận CHỮ trong
//                  thông điệp, chú thích, chuỗi không đứng đầu lời gọi hay khoá đối tượng.
// Ba hàm chỉ ĐỌC; `coVangEval` gom C6 + C7 cho một hồ sơ. Không hàm nào chặn — người gọi in cờ vàng.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const EC = require('./evidence-core.cjs');
const { parseEvals } = require('./eval-yaml.cjs');

// Tách lệnh shell thành token thô: khoảng trắng và toán tử shell; bỏ nháy; `KHOA=giatri` và `--co=giatri` lấy vế phải.
function tokenCua(cmd) {
  return String(cmd || '')
    .split(/[\s;&|()<>]+/)
    .map(t => t.replace(/^["'`]+|["'`]+$/g, ''))
    .map(t => (t.includes('=') ? t.slice(t.lastIndexOf('=') + 1) : t))
    .map(t => t.replace(/^["'`]+|["'`]+$/g, '').replace(/^\.\//, ''))
    .filter(Boolean);
}

function laTep(abs) {
  try { return fs.statSync(abs).isFile(); } catch (_) { return false; }
}

// → { tep: <đường tương đối root mà isAuthenticVerifier nhận> | null, tepLa: [<tệp có thật, bên đọc không nhận đuôi>] }
function tepLenhCua(cmd, root) {
  const goc = path.resolve(root);
  let tep = null;
  const tepLa = [];
  for (const t of tokenCua(cmd)) {
    const abs = path.isAbsolute(t) ? t : path.resolve(goc, t);
    if (!laTep(abs)) continue;
    const rel = path.relative(goc, abs).split(path.sep).join('/');
    if (rel.startsWith('..')) continue;
    if (EC.isAuthenticVerifier(rel, goc, null, null).ok) { if (!tep) tep = rel; }
    else if (!tepLa.includes(rel)) tepLa.push(rel);
  }
  return { tep, tepLa };
}

// L4a (hồ sơ va-loi-luot-cham-issue-156): eval giao diện không có `cmd` nên không có tệp lệnh — nguồn của nó là một khoá
// cấu hình. Thứ tự là thứ tự các kho tiêu thụ đang ghi `verifier:`; khoá đầu tiên mà CHÍNH bên đọc L2 nhận trên cấu hình
// của kho thắng — hỏi `isAuthenticVerifier`, không chép luật giải khoá. Không khoá nào → null (người gọi cảnh báo).
const REF_GIAO_DIEN_THU_TU = ['config:executors.ui-check', 'config:executors.design.ui_check', 'config:capture.ui'];
function refGiaoDienCua(configPath, configText) {
  if (!configText) return null;
  return REF_GIAO_DIEN_THU_TU.find(ref => EC.isAuthenticVerifier(ref, path.dirname(configPath), configPath, configText).ok) || null;
}

// Mọi tệp có thật lệnh gọi — nhận hay không nhận đuôi — để dò nội dung (C7).
function moiTepLenh(cmd, root) {
  const r = tepLenhCua(cmd, root);
  return [...(r.tep ? [r.tep] : []), ...r.tepLa];
}

// ── Luật dòng của C7 (hồ sơ co-diem-re-nhanh-doc-vai) ─────────────────────────────────────────────────────────
const HO_JS = new Set(['.js', '.mjs', '.cjs', '.ts']);
const laHoJs = (duoi) => HO_JS.has(String(duoi || '').toLowerCase());

// Bỏ chú thích họ JS: `//…` và `/* … */` (nhiều dòng) ngoài nháy ' " và chuỗi mẫu (kể cả `${ … }` lồng nhau).
function boChuThichJs(text) {
  const s = String(text || '');
  const out = [];
  let cur = '';
  let khoi = false; // đang trong /* … */
  let q = null; // nháy ' hay " đang mở — hết dòng là đóng
  const ngan = []; // 'tpl' | { sau: n } — chuỗi mẫu và biểu thức `${ … }` trong nó
  for (let i = 0; i < s.length; i++) {
    const c = s[i], n = s[i + 1];
    if (c === '\n') { out.push(cur); cur = ''; q = null; continue; }
    if (khoi) { if (c === '*' && n === '/') { khoi = false; i++; } continue; }
    if (q) { cur += c; if (c === '\\' && n !== undefined && n !== '\n') { cur += n; i++; } else if (c === q) q = null; continue; }
    const dinh = ngan[ngan.length - 1];
    if (dinh === 'tpl') {
      cur += c;
      if (c === '\\' && n !== undefined && n !== '\n') { cur += n; i++; } else if (c === '`') ngan.pop();
      else if (c === '$' && n === '{') { cur += n; i++; ngan.push({ sau: 0 }); }
      continue;
    }
    if (c === '\\' && n !== undefined && n !== '\n') { cur += c + n; i++; continue; }
    if (c === '/' && n === '/') { while (i + 1 < s.length && s[i + 1] !== '\n') i++; continue; }
    if (c === '/' && n === '*') { khoi = true; i++; continue; }
    if (c === "'" || c === '"') { q = c; cur += c; continue; }
    if (c === '`') { ngan.push('tpl'); cur += c; continue; }
    if (dinh && c === '{') dinh.sau++;
    else if (dinh && c === '}') { if (dinh.sau === 0) ngan.pop(); else dinh.sau--; }
    cur += c;
  }
  out.push(cur);
  return out;
}
// Bỏ chú thích `#`: đứng đầu dòng hay sau khoảng trắng, ngoài nháy ' " (từng dòng). `${#a[@]}`, `http://x/#y` không phải.
function boChuThichThang(l) {
  let q = null;
  for (let i = 0; i < l.length; i++) {
    const c = l[i];
    if (q) { if (c === '\\' && q === '"') i++; else if (c === q) q = null; continue; }
    if (c === '\\') { i++; continue; }
    if (c === "'" || c === '"') { q = c; continue; }
    if (c === '#' && (i === 0 || /\s/.test(l[i - 1]))) return l.slice(0, i);
  }
  return l;
}
// → mảng dòng mã, CÙNG số dòng với `text`; chú thích thay bằng rỗng. Không đuôi: luật cũ (dòng mà trim() bắt đầu # hay //).
function maKhongChuThich(text, duoi) {
  const s = String(text || '');
  if (laHoJs(duoi)) return boChuThichJs(s);
  if (!duoi) return s.split('\n').map(l => { const t = l.trim(); return t.startsWith('#') || t.startsWith('//') ? '' : l; });
  return s.split('\n').map(boChuThichThang);
}

// Đọc một chuỗi bắt đầu ở `i` (nháy ' " hay `): → chỉ số NGAY SAU nháy đóng (hết dòng → độ dài dòng).
function docChuoi(l, i) {
  const q = l[i];
  for (let k = i + 1; k < l.length; k++) {
    const c = l[k];
    if (c === '\\') { k++; continue; }
    if (c === q) return k + 1;
    if (q === '`' && c === '$' && l[k + 1] === '{') k = docBieuThuc(l, k + 2) - 1;
  }
  return l.length;
}
function docBieuThuc(l, i) {
  let sau = 0;
  for (let k = i; k < l.length; k++) {
    const c = l[k];
    if (c === "'" || c === '"' || c === '`') { k = docChuoi(l, k) - 1; continue; }
    if (c === '{') sau++;
    else if (c === '}') { if (sau === 0) return k + 1; sau--; }
  }
  return l.length;
}
// Nội dung của một đối số nếu nó là ĐÚNG một chuỗi trong nháy; không thì null.
function chuoiCua(a) {
  const t = a.trim();
  if (!/^['"`]/.test(t) || docChuoi(t, 0) !== t.length || t.length < 2 || t[t.length - 1] !== t[0]) return null;
  return t.slice(1, -1);
}
// Tách một đoạn đối số theo dấu phẩy cấp ngoài cùng (bỏ qua chuỗi và ngoặc lồng).
function tachDoiSo(doan) {
  const ds = [];
  let cur = '', sau = 0;
  for (let k = 0; k < doan.length; k++) {
    const c = doan[k];
    if (c === "'" || c === '"' || c === '`') { const e = docChuoi(doan, k); cur += doan.slice(k, e); k = e - 1; continue; }
    if ('([{'.includes(c)) sau++;
    else if (')]}'.includes(c)) sau--;
    if (c === ',' && sau === 0) { ds.push(cur); cur = ''; continue; }
    cur += c;
  }
  ds.push(cur);
  return ds;
}
const DUOI_KHONG_IN = /--is-ancestor|--independent/;
const duoiLenh = (l, tu) => { const m = l.slice(tu).match(/^[^;|&)\]]*/); return m ? m[0] : ''; };
// Mặt nạ của Hình A: chữ trong chuỗi thành khoảng trắng (cùng độ dài) — thông điệp có chữ «git merge-base» không phải
// lời gọi. Giữ nguyên: chuỗi LỆNH (`git` đứng ở vị trí lệnh: đầu chuỗi, sau `;` `&` `|` hay `$(`), và mã trong `$(…)`/`${…}`
// của chuỗi nháy kép hay chuỗi mẫu (đọc như mã, lồng được — `"$(git -C "$R" merge-base …)"`).
const LA_CHUOI_LENH = /(?:^|[;&|`]|\$\()\s*git\b/;
// Đọc MÃ từ `i`; `dong` (')' hay '}') đóng ở cấp 0 → { e: chỉ số ngay sau, s: mã đã che chuỗi }.
function matNaMa(l, i = 0, dong = null) {
  const mo = dong === ')' ? '(' : '{';
  let s = '', sau = 0;
  for (let k = i; k < l.length; k++) {
    const c = l[k];
    if (c === "'" || c === '"' || c === '`') { const r = matNaChuoi(l, k); s += r.s; k = r.e - 1; continue; }
    if (c === '\\') { s += l.slice(k, k + 2); k++; continue; }
    if (dong && c === mo) sau++;
    else if (dong && c === dong) { if (sau === 0) return { e: k + 1, s: s + c }; sau--; }
    s += c;
  }
  return { e: l.length, s };
}
function matNaChuoi(l, i) {
  const q = l[i];
  let tho = q, mat = q;
  for (let k = i + 1; k < l.length; k++) {
    const c = l[k];
    if (c === '\\') { const x = l.slice(k, k + 2); tho += x; mat += ' '.repeat(x.length); k++; continue; }
    if (c === q) return { e: k + 1, s: LA_CHUOI_LENH.test(tho.slice(1)) ? tho + c : mat + c };
    if (q !== "'" && c === '$' && (l[k + 1] === '(' || l[k + 1] === '{')) {
      const r = matNaMa(l, k + 2, l[k + 1] === '(' ? ')' : '}');
      tho += l.slice(k, r.e); mat += l.slice(k, k + 2) + r.s; k = r.e - 1; continue;
    }
    tho += c; mat += ' ';
  }
  return { e: l.length, s: LA_CHUOI_LENH.test(tho.slice(1)) ? tho : mat };
}
// Hình A: `git` [-C x | -c x]… `merge-base` — lệnh shell, `"$(…)"`, chuỗi lệnh `execSync("git merge-base …")`; chạy trên
// mặt nạ, không trên chữ của thông điệp.
function hinhA(ma) {
  ma = matNaMa(ma).s;
  const re = /\bgit(?:\s+-[Cc]\s+(?:"[^"]*"|'[^']*'|\S+))*\s+merge-base(?![\w-])/g;
  let m;
  while ((m = re.exec(ma))) if (!DUOI_KHONG_IN.test(duoiLenh(ma, m.index + m[0].length))) return true;
  return false;
}
// Hình B: chuỗi ĐÚNG `merge-base`, không phải khoá đối tượng, là chuỗi đầu của lời gọi hay mảng gần nhất — trong ngoặc
// `(`/`[` mở gần nhất bên trái (không có thì đầu dòng), các đối số đứng trước, bỏ chuỗi `git` và cặp `-C x`/`-c x`, không
// còn chuỗi nào. Đầu dòng mà đoạn trước không có dấu phẩy: tách theo khoảng trắng, từ trần tính như chuỗi (lệnh shell).
function hinhB(ma) {
  const mo = [];
  for (let k = 0; k < ma.length; k++) {
    const c = ma[k];
    if (c === '(' || c === '[') { mo.push(k); continue; }
    if (c === ')' || c === ']') { mo.pop(); continue; }
    if (c !== "'" && c !== '"' && c !== '`') continue;
    const e = docChuoi(ma, k);
    const noiDung = ma.slice(k + 1, e - 1);
    const dau = k;
    k = e - 1;
    if (noiDung !== 'merge-base' || ma[e - 1] !== c) continue;
    if (/^\s*:/.test(ma.slice(e))) continue;
    if (DUOI_KHONG_IN.test(duoiLenh(ma, e))) continue;
    const goc = mo.length ? mo[mo.length - 1] + 1 : 0;
    const doan = ma.slice(goc, dau);
    let ds = tachDoiSo(doan);
    if (ds.length && !ds[ds.length - 1].trim()) ds = ds.slice(0, -1);
    let chuoi;
    if (!mo.length && ds.length === 1) chuoi = ds[0].trim().split(/\s+/).filter(Boolean).map(w => (chuoiCua(w) ?? w));
    else chuoi = ds.map(chuoiCua);
    let conChuoi = false;
    for (let j = 0; j < chuoi.length; j++) {
      const v = chuoi[j];
      if (v == null || v === 'git') continue;
      if (v === '-C' || v === '-c') { j++; continue; }
      conChuoi = true; break;
    }
    if (!conChuoi) return true;
  }
  return false;
}
// Một dòng MÃ (đã bỏ chú thích) có lời gọi `merge-base` in ra một điểm rẽ.
function laLoiGoiMergeBase(ma) {
  ma = String(ma || '');
  if (!ma.includes('merge-base')) return false;
  return hinhA(ma) || hinhB(ma);
}
// → { so (1-based), dong (dòng gốc đã trim) } của dòng đầu có lời gọi, hay null.
function dongGoiMergeBase(text, duoi) {
  const goc = String(text || '').split('\n');
  const ma = maKhongChuThich(text, duoi);
  for (let i = 0; i < ma.length; i++) if (laLoiGoiMergeBase(ma[i])) return { so: i + 1, dong: goc[i].trim() };
  return null;
}
function tuTinhMergeBase(text, duoi) {
  return !!dongGoiMergeBase(text, duoi);
}

// ── Ngả 4: theo hàm nhập MỘT tầng, tệp nhập cùng thư mục hay thư mục con (hồ sơ co-diem-re-nhanh-doc-vai) ──────────
// Khung mã họ JS: CÙNG số dòng với `text`, bỏ chú thích; mỗi chuỗi, chuỗi mẫu (kể cả nhiều dòng và `${…}` bên trong) và
// regex literal thành `""` đặt ở dòng nó ĐÓNG — ngoặc nhọn bên trong không đổi độ sâu, chữ bên trong không khai hàm.
// `/` là regex khi đứng đầu, sau toán tử/dấu câu hay sau từ khoá (`return`, `typeof`…); sau tên, số, `)` `]` `}` hay một
// chuỗi là phép chia. Regex không đóng trên cùng dòng → phép chia.
const TU_KHOA_TRUOC_REGEX = /(?:^|[^\w$])(?:return|typeof|case|in|of|delete|void|throw|new|yield|await|instanceof|else|do)$/;
function laRegexTai(duoi) {
  const t = duoi.trimEnd();
  if (!t) return true;
  const c = t[t.length - 1];
  if (/[\w$]/.test(c)) return TU_KHOA_TRUOC_REGEX.test(t);
  return !')]}"\''.includes(c);
}
function cuoiRegex(s, i) {
  let lop = false;
  for (let k = i + 1; k < s.length; k++) {
    const c = s[k];
    if (c === '\n') return -1;
    if (c === '\\') { k++; continue; }
    if (c === '[') lop = true;
    else if (c === ']') lop = false;
    else if (c === '/' && !lop) { while (/[a-z]/i.test(s[k + 1] || '')) k++; return k; }
  }
  return -1;
}
function khungMaJs(text) {
  const s = String(text || '');
  const out = [];
  let cur = '', duoi = '';
  let khoi = false, q = null;
  const ngan = []; // 'tpl' | { sau: n }
  const phat = (x) => { if (!ngan.length) cur += x; duoi = (duoi + x).slice(-40); };
  for (let i = 0; i < s.length; i++) {
    const c = s[i], n = s[i + 1];
    if (c === '\n') { out.push(cur); cur = ''; q = null; duoi += ' '; continue; }
    if (khoi) { if (c === '*' && n === '/') { khoi = false; i++; } continue; }
    if (q) { if (c === '\\' && n !== undefined && n !== '\n') i++; else if (c === q) { q = null; phat('""'); } continue; }
    const dinh = ngan[ngan.length - 1];
    if (dinh === 'tpl') {
      if (c === '\\' && n !== undefined) i++;
      else if (c === '`') { ngan.pop(); phat('""'); }
      else if (c === '$' && n === '{') { ngan.push({ sau: 0 }); i++; }
      if (c === '\\' && n === '\n') { out.push(cur); cur = ''; }
      continue;
    }
    if (c === '/' && n === '/') { while (i + 1 < s.length && s[i + 1] !== '\n') i++; continue; }
    if (c === '/' && n === '*') { khoi = true; i++; continue; }
    if (c === "'" || c === '"') { q = c; continue; }
    if (c === '`') { ngan.push('tpl'); continue; }
    if (c === '/' && laRegexTai(duoi)) { const e = cuoiRegex(s, i); if (e > 0) { i = e; phat('""'); continue; } }
    if (dinh && c === '{') dinh.sau++;
    else if (dinh && c === '}') { if (dinh.sau === 0) { ngan.pop(); continue; } dinh.sau--; }
    phat(c);
  }
  out.push(cur);
  return out;
}
// Đếm `{`/`}` ngoài chuỗi trên một dòng mã đã bỏ chú thích.
// → { d: số mở trừ số đóng, mo: dòng có `{` nào không }.
function demNgoacNhon(ma) {
  let d = 0, mo = false;
  for (let k = 0; k < ma.length; k++) {
    const c = ma[k];
    if (c === "'" || c === '"' || c === '`') { k = docChuoi(ma, k) - 1; continue; }
    if (c === '{') { d++; mo = true; } else if (c === '}') d--;
  }
  return { d, mo };
}
const KHAI_HAM = /^\s*(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s*\*?\s*([\w$]+)/;
const KHAI_BIEN_HAM = /^\s*(?:export\s+)?(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s+)?(?:function\b|\(|[\w$]+\s*=>)/;
// Dòng có lời gọi của một tệp JS, gom theo CHỦ: khai báo cấp 0 (`function N`, `const N = (…) =>`/`function`) sở hữu mọi
// dòng tới khi độ sâu ngoặc nhọn về 0, kể cả chính dòng khai báo; dòng ngoài mọi hàm là cấp module. Khai báo và độ sâu
// đọc trên khung mã (`khungMaJs`); lời gọi đọc trên dòng mã đã bỏ chú thích như Ngả 2.
// → { ham: Map<tên, {so, dong}>, module: {so, dong} | null }.
function loiGoiTheoChu(text, duoi) {
  const goc = String(text || '').split('\n');
  const ma = maKhongChuThich(text, duoi);
  const khung = khungMaJs(text);
  const ham = new Map();
  let module_ = null, chu = null, cho = false, sau = 0;
  for (let i = 0; i < ma.length; i++) {
    const l = khung[i] ?? '';
    if (sau === 0) {
      const m = l.match(KHAI_HAM) || (/=>|\bfunction\b/.test(l) ? l.match(KHAI_BIEN_HAM) : null);
      if (m) { chu = m[1]; cho = true; }
    }
    if (laLoiGoiMergeBase(ma[i])) {
      const o = { so: i + 1, dong: goc[i].trim() };
      if (chu) { if (!ham.has(chu)) ham.set(chu, o); } else if (!module_) module_ = o;
    }
    const truoc = sau, n = demNgoacNhon(l);
    sau = Math.max(0, sau + n.d);
    if (sau > 0) cho = false;
    else if (chu && (truoc > 0 || n.mo || (cho && /;\s*$/.test(l)))) { chu = null; cho = false; }
  }
  return { ham, module: module_ };
}
// Lệnh nhập của một tệp JS (trên mã đã bỏ chú thích): → [{ duong, ten: [tên xuất được dùng] }]. Bốn dạng: `import { a, b
// as c } from './x'` (kể cả nhiều dòng) · `import * as ns from './x'` + `ns.<tên>` · `const { a, b: c } = require('./x')` ·
// `const ns = require('./x')` + `ns.<tên>`. `export … from` KHÔNG là nhập.
function lenhNhap(ma) {
  const out = [];
  const tenNs = (ns) => [...new Set([...ma.matchAll(new RegExp(`(?<![\\w$.])${ns.replace(/\$/g, '\\$')}\\.([\\w$]+)`, 'g'))].map(m => m[1]))];
  for (const m of ma.matchAll(/(?<![\w$.])import\s+(?:[\w$]+\s*,\s*)?\{([^}]*)\}\s*from\s*(['"])([^'"]+)\2/g))
    out.push({ vt: m.index, duong: m[3], ten: m[1].split(',').map(x => x.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim()).filter(Boolean) });
  for (const m of ma.matchAll(/(?<![\w$.])import\s+(?:[\w$]+\s*,\s*)?\*\s*as\s+([\w$]+)\s+from\s*(['"])([^'"]+)\2/g))
    out.push({ vt: m.index, duong: m[3], ten: tenNs(m[1]) });
  for (const m of ma.matchAll(/(?<![\w$.])(?:const|let|var)\s*\{([^}]*)\}\s*=\s*require\(\s*(['"])([^'"]+)\2\s*\)/g))
    out.push({ vt: m.index, duong: m[3], ten: m[1].split(',').map(x => x.split(':')[0].trim()).filter(Boolean) });
  for (const m of ma.matchAll(/(?<![\w$.])(?:const|let|var)\s+([\w$]+)\s*=\s*require\(\s*(['"])([^'"]+)\2\s*\)/g))
    out.push({ vt: m.index, duong: m[3], ten: tenNs(m[1]) });
  return out.sort((a, b) => a.vt - b.vt);
}
// Giải đường nhập: chỉ `./…`, sau chuẩn hoá vẫn trong thư mục của tệp lệnh; thử '', .js, .cjs, .mjs, .ts. → rel hay null.
function giaiDuongNhap(root, rel, duong) {
  if (!String(duong).startsWith('./')) return null;
  const thuMuc = path.posix.dirname(rel);
  const goc = path.posix.normalize(path.posix.join(thuMuc, duong));
  if (thuMuc === '.' ? goc === '..' || goc.startsWith('../') : !goc.startsWith(`${thuMuc}/`)) return null;
  for (const duoi of ['', '.js', '.cjs', '.mjs', '.ts']) if (laTep(path.join(root, goc + duoi))) return goc + duoi;
  return null;
}
// → { qua: '<tệp nhập>#<tên>' ('<tệp nhập>#' ở cấp module), so, dong } của lần nhập đầu tiên đi tới lời gọi, hay null.
function hamNhapTuTinh(root, rel, text) {
  if (!laHoJs(path.extname(rel))) return null;
  const ma = maKhongChuThich(text, path.extname(rel)).join('\n');
  for (const n of lenhNhap(ma)) {
    const tep = giaiDuongNhap(root, rel, n.duong);
    if (!tep) continue;
    let nd;
    try { nd = fs.readFileSync(path.join(root, tep), 'utf8'); } catch (_) { continue; }
    const g = loiGoiTheoChu(nd, path.extname(tep));
    const ten = n.ten.find(t => g.ham.has(t));
    if (ten) return { qua: `${tep}#${ten}`, ...g.ham.get(ten) };
    if (g.module) return { qua: `${tep}#`, ...g.module };
  }
  return null;
}
// Dò một tệp lệnh: trực tiếp trước (không `qua`), rồi qua hàm nhập. → { qua?, so, dong } hay null.
function doMergeBaseTep(root, rel) {
  let text;
  try { text = fs.readFileSync(path.join(root, rel), 'utf8'); } catch (_) { return null; }
  return dongGoiMergeBase(text, path.extname(rel)) || hamNhapTuTinh(root, rel, text);
}
// Chữ nối vào dòng cờ của ba bên đọc: '' ở ca trực tiếp.
function chuQua(m) {
  if (!m || !m.qua) return '';
  const i = String(m.qua).lastIndexOf('#');
  const tep = m.qua.slice(0, i), ham = m.qua.slice(i + 1);
  return ham ? ` qua hàm ${ham} của ${tep}` : ` qua cấp module của ${tep}`;
}

// Danh sách tệp git kèm lý do khi KHÔNG đọc được (hồ sơ xanh-phai-duoc-chung AC-3, vòng vá Ngoài-4/Ngoài-8): «không
// đọc được git» phải nói ra, không được rơi thành danh sách rỗng rồi báo mọi mục `paths` là vắng.
function lsTepGit(root) {
  try {
    return { ds: execFileSync('git', ['-C', root, 'ls-files', '-z'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 })
      .split('\0').filter(Boolean), loi: '' };
  } catch (e) {
    const chi = String((e && e.stderr) || (e && e.message) || e).split('\n').filter(Boolean)[0] || 'lỗi không rõ';
    return { ds: null, loi: `git ls-files lỗi: ${chi.slice(0, 160)}` };
  }
}
function dsTepGit(root) { return lsTepGit(root).ds; }

// → [{ id, muc }] theo thứ tự khai. `files` = danh sách tệp git tương đối gốc (vắng → tự gọi git ls-files).
function pathsVang(evalsText, slug, files) {
  const ds = files || [];
  const cay = EC.dungCayPaths(ds);
  const boQua = `_acceptance/${slug}/evidence/`;
  const { byId } = EC.evalListsOf(String(evalsText || ''), ['paths']);
  const out = [];
  for (const [id, f] of byId) {
    for (const muc of Array.isArray(f.paths) ? f.paths : []) {
      const v = String(muc == null ? '' : muc).trim();
      if (!v || v.startsWith(boQua)) continue;
      if (EC.phanLoaiMucPaths(v, cay).ma === 'paths-khong-tro-toi-tep') out.push({ id, muc: v });
    }
  }
  return out;
}

// Khai báo làm bộ lọc bằng chứng cũ theo `paths` (`staleByPaths`) lùi về luật «mọi vật đổi là cũ» (hồ sơ
// luoi-sau-chu-ky-chan-oan, ca 14a và PR #217 E6): mục `paths` sai dạng (`dang-khai-la`, cùng bộ phân loại bộ lọc dùng)
// và eval ngoài làn máy không khai `paths` mà không tự khai not-run (`thieu-paths`). Lúc chấm vẫn xanh, CI sau ký đỏ —
// nên phải nói ra ở lượt chấm. → [{ id, muc, ma }] theo thứ tự khai; `muc` rỗng khi ma = thieu-paths.
function pathsSaiDang(evalsText, files) {
  const text = String(evalsText || '');
  const cay = EC.dungCayPaths(files || []);
  let evs = [];
  try { evs = parseEvals(text, ['executor', 'status']); } catch (_) { return []; }
  const out = [];
  for (const e of evs) {
    if (!e || !e.id) continue;
    const p = EC.evalPathsOf(text, e.id);
    if (!p) {
      if (!EC.isRepinMachineEval(e) && EC.normaliseEvalStatus(e.status) !== 'not-run'
        && ['ui-check', 'judgment'].includes(String(e.executor || '').trim())) out.push({ id: e.id, muc: '', ma: 'thieu-paths' });
      continue;
    }
    for (const muc of p) if (EC.phanLoaiMucPaths(muc, cay).ma === 'dang-khai-la') out.push({ id: e.id, muc: String(muc), ma: 'dang-khai-la' });
  }
  return out;
}

// Gom hai cờ vàng của một hồ sơ: { pathsVang: [{id,muc}], mergeBase: [{id,tep,qua?}], khongDoc? } — `qua` CHỈ ở ca đi
// qua hàm nhập (hồ sơ co-diem-re-nhanh-doc-vai); ca trực tiếp giữ đúng { id, tep } — git không đọc được thì
// `khongDoc` mang lý do và `pathsVang` rỗng (không kiểm được, KHÔNG phải «mọi mục vắng»).
function coVangEval({ root, slug, evalsText, configText, files }) {
  // Git chỉ cần khi có eval khai `paths` — không có gì để kiểm thì không có gì «không kiểm được».
  const coPaths = [...EC.evalListsOf(String(evalsText || ''), ['paths']).byId.values()].some(f => Array.isArray(f.paths) && f.paths.length);
  const g = files ? { ds: files, loi: '' } : coPaths ? lsTepGit(root) : { ds: [], loi: '' };
  const ds = g.ds || [];
  const mergeBase = [];
  let evs = [];
  try { evs = parseEvals(String(evalsText || ''), ['cmd']); } catch (_) { evs = []; }
  for (const e of evs) {
    let cmd = e.cmd ? String(e.cmd) : '';
    if (!cmd) continue;
    if (cmd.startsWith('config:')) cmd = configText ? (EC.resolveConfigKey(configText, cmd.slice('config:'.length)) || '') : '';
    for (const rel of moiTepLenh(cmd, root)) {
      const r = doMergeBaseTep(root, rel);
      if (r) { mergeBase.push({ id: e.id, tep: rel, ...(r.qua ? { qua: r.qua } : {}) }); break; }
    }
  }
  if (!g.ds) return { pathsVang: [], mergeBase, khongDoc: g.loi };
  return { pathsVang: pathsVang(evalsText, slug, ds), mergeBase };
}
// Lớp bọc thêm cờ thứ ba `pathsSaiDang` (hồ sơ luoi-sau-chu-ky-chan-oan); được XUẤT dưới tên `coVangEval`, nên mọi bên
// gọi nhận ba cờ mà thân hàm hai cờ ở trên giữ nguyên văn (ca đột biến XC-03 tiêm vào chính nó). Cây tệp chỉ cần khi có
// eval khai `paths` (bước «glob khớp thư mục»); git không đọc được → cây rỗng, các dạng khác vẫn bắt.
// Cờ chỉ bật khi `risk_tiers.stale_scope` là `paths` — kho khai `all` không chạy bộ lọc nên khai `paths` không đổi được
// gì ở đó (lượt chấm 1, AC-7 vế «khi và chỉ khi»). Đọc qua khoa-mac-dinh.cjs như lưới trước-gộp và `staleScopeOf`:
// vắng = paths (hồ sơ luot-cham-chi-sinh-khi-vat-doi); giá trị khác paths là `all`.
function staleScopeLaPaths(configText) {
  const { giaTri: v } = require('./khoa-mac-dinh.cjs').docKhoa(String(configText || ''), 'risk_tiers.stale_scope');
  return String(v || '').replace(/^['"]|['"]$/g, '') === 'paths';
}
function coVangEvalBaCo(o) {
  const r = coVangEval(o);
  if (!staleScopeLaPaths(o.configText)) return { ...r, pathsSaiDang: [] };
  const coPaths = [...EC.evalListsOf(String(o.evalsText || ''), ['paths']).byId.values()].some(f => Array.isArray(f.paths) && f.paths.length);
  const files = o.files || (coPaths && !r.khongDoc ? lsTepGit(o.root).ds || [] : []);
  return { ...r, pathsSaiDang: pathsSaiDang(o.evalsText, files) };
}

module.exports = { tokenCua, tepLenhCua, REF_GIAO_DIEN_THU_TU, refGiaoDienCua, moiTepLenh, tuTinhMergeBase, maKhongChuThich, laLoiGoiMergeBase, dongGoiMergeBase, hamNhapTuTinh, doMergeBaseTep, chuQua, pathsVang, pathsSaiDang, coVangEval: coVangEvalBaCo, dsTepGit, staleScopeLaPaths };
