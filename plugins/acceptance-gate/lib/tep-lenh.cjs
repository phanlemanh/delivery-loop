'use strict';
// tep-lenh.cjs — hồ sơ va-loi-dot-nen (C1, C6, C7). MỘT nguồn cho ba câu hỏi về eval mà cả lúc chấm (`s4-args.mjs` của
// feature-loop) lẫn lúc ký (`scripts/gate-card.js`) cùng hỏi:
//   tepLenhCua   — tệp lệnh mà `cmd` gọi, đúng loại tệp BÊN ĐỌC bằng chứng nhận làm `verifier:` (C1). Bên viết hỏi
//                  chính `isAuthenticVerifier` của evidence-core thay vì chép regex đuôi tệp — hai bên không trôi được.
//   pathsVang    — mục `paths` của eval không khớp tệp nào trên cây git (C6), dùng lại `dungCayPaths` +
//                  `phanLoaiMucPaths` của hồ sơ loc-paths-dong-mac-dinh; bỏ `_acceptance/<slug>/evidence/` của chính
//                  hồ sơ (ui-check sinh trong lúc chấm).
//   tuTinhMergeBase — tệp lệnh tự tính điểm rẽ nhánh (`merge-base`) ở một dòng không phải chú thích (C7): sau khi gộp
//                  điểm rẽ trùng HEAD, phép đo «từ điểm rẽ» xanh rỗng.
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

// Mọi tệp có thật lệnh gọi — nhận hay không nhận đuôi — để dò nội dung (C7).
function moiTepLenh(cmd, root) {
  const r = tepLenhCua(cmd, root);
  return [...(r.tep ? [r.tep] : []), ...r.tepLa];
}

function tuTinhMergeBase(text) {
  return String(text || '').split('\n').some(l => {
    const s = l.trim();
    if (!s || s.startsWith('#') || s.startsWith('//')) return false;
    return /\bmerge-base\b/.test(s);
  });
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

// Gom hai cờ vàng của một hồ sơ: { pathsVang: [{id,muc}], mergeBase: [{id,tep}], khongDoc? } — git không đọc được thì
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
      let text = '';
      try { text = fs.readFileSync(path.join(root, rel), 'utf8'); } catch (_) { continue; }
      if (tuTinhMergeBase(text)) { mergeBase.push({ id: e.id, tep: rel }); break; }
    }
  }
  if (!g.ds) return { pathsVang: [], mergeBase, khongDoc: g.loi };
  return { pathsVang: pathsVang(evalsText, slug, ds), mergeBase };
}
// Lớp bọc thêm cờ thứ ba `pathsSaiDang` (hồ sơ luoi-sau-chu-ky-chan-oan); được XUẤT dưới tên `coVangEval`, nên mọi bên
// gọi nhận ba cờ mà thân hàm hai cờ ở trên giữ nguyên văn (ca đột biến XC-03 tiêm vào chính nó). Cây tệp chỉ cần khi có
// eval khai `paths` (bước «glob khớp thư mục»); git không đọc được → cây rỗng, các dạng khác vẫn bắt.
// Cờ chỉ bật ở kho khai `risk_tiers.stale_scope: paths` — kho mặc định (`all`) không chạy bộ lọc nên khai `paths` không
// đổi được gì ở đó (lượt chấm 1, AC-7 vế «khi và chỉ khi»). Cùng luật đọc với lưới trước-gộp và `staleScopeOf`: dòng
// `stale_scope:` đầu tiên, bỏ chú thích và nháy; vắng hay giá trị khác là `all`.
function staleScopeLaPaths(configText) {
  const m = String(configText || '').match(/^[ \t]*stale_scope:[ \t]*([^\s#]+)/m);
  return String((m || [])[1] || '').replace(/^['"]|['"]$/g, '') === 'paths';
}
function coVangEvalBaCo(o) {
  const r = coVangEval(o);
  if (!staleScopeLaPaths(o.configText)) return { ...r, pathsSaiDang: [] };
  const coPaths = [...EC.evalListsOf(String(o.evalsText || ''), ['paths']).byId.values()].some(f => Array.isArray(f.paths) && f.paths.length);
  const files = o.files || (coPaths && !r.khongDoc ? lsTepGit(o.root).ds || [] : []);
  return { ...r, pathsSaiDang: pathsSaiDang(o.evalsText, files) };
}

module.exports = { tokenCua, tepLenhCua, moiTepLenh, tuTinhMergeBase, pathsVang, pathsSaiDang, coVangEval: coVangEvalBaCo, dsTepGit };
