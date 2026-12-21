#!/usr/bin/env node
// vung-phu-kho.cjs — MỘT vị từ «mục `paths` nào của eval phủ cả kho», và luật cấm nó trên eval MỚI (hạt giống
// docs/plans/2026-12-08-hat-giong-ghim-lai-theo-phan-doi.md).
//
// Vì sao: eval khai `paths: ["**"]` thì mọi thay đổi trên nhánh chính đều chạm nó. Ở kho đã bật
// `risk_tiers.stale_scope: paths` (hay `feature_loop.repin_scope: diff`), một eval như thế làm hồ sơ luôn cũ và luôn
// phải ghim lại — vô hiệu đúng bộ lọc kho đã bật (đợt studio onehub-inventory 06–08/12: pyyaml E7, migrate).
//
// Phủ cả kho = glob của mục (sau phân loại của bộ lọc paths) không bắt đầu bằng một thư mục hay tệp cố định VÀ khớp mọi
// tệp git theo dõi (glob thô khi bộ lọc từ chối mục). `src/**` không phủ cả kho dù rộng; `**`, `**/*` thì có.
// Ngoại lệ có tên cho suite chung: eval khai `vung_toan_kho: "<lý do>"` (chuỗi khác rỗng).
// Eval cũ không vỡ: mục đã có trong `paths` của CÙNG eval ở bản gốc (nhánh chính) thì không bị gọi tên.
//
// Bên gọi: s4-args.mjs (lượt chấm không sinh args — thoát 2) và lệnh dưới (CI, kiem-vung của kho tiêu thụ).
//   node vung-phu-kho.cjs --root <kho> [--base <ref>] [--slug <s> ...]
//   Thoát 0 xanh · 1 có eval mới phủ cả kho (mỗi vi phạm một dòng «VUNG-PHU-KHO <slug>/<id>: …») · 2 không chạy được.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');

const core = require(path.join(__dirname, '..', 'lib', 'evidence-core.cjs'));
const Y = require(path.join(__dirname, '..', 'lib', 'eval-yaml.cjs'));

const TRUONG_NGOAI_LE = 'vung_toan_kho';
const boNhay = (v) => String(v == null ? '' : v).replace(/\s+#.*$/, '').trim().replace(/^['"]|['"]$/g, '').trim();

/** Mục `paths` phủ cả kho trên danh sách tệp `files` (tương đối cùng gốc với paths). Mục không chứng được → false. */
function laMucPhuKho(muc, files) {
  const cay = core.dungCayPaths(files);
  const pl = core.phanLoaiMucPaths(muc, cay);
  // Bộ lọc từ chối `**/*` («dạng khai lạ»: khớp cả thư mục) — vẫn xét glob thô, vì nó phủ cả kho y như `**`.
  const glob = pl.nhan ? pl.glob : String(muc == null ? '' : muc).trim();
  if (!glob || !/[*?]/.test(glob.split('/')[0])) return false;
  const re = core.pathGlobToRe(glob);
  return cay.dsTep.length > 0 && cay.dsTep.every((f) => re.test(f));
}

/** Eval mới mang mục phủ cả kho → [{ id, muc }]. evalsGoc = evals.yaml ở bản gốc (null khi hồ sơ mới). */
function evalPhuKhoMoi({ evalsText, evalsGoc, files }) {
  const ra = [];
  const evs = Y.parseEvals(String(evalsText || ''), ['status', TRUONG_NGOAI_LE]);
  for (const e of evs) {
    if (boNhay(e.status) === 'not-run') continue;
    if (boNhay(e[TRUONG_NGOAI_LE])) continue;
    const cu = new Set((evalsGoc && core.evalPathsOf(evalsGoc, e.id)) || []);
    for (const muc of core.evalPathsOf(evalsText, e.id) || []) if (!cu.has(muc) && laMucPhuKho(muc, files)) ra.push({ id: e.id, muc });
  }
  return ra;
}

/** Luật chỉ cắn ở kho mà vùng phủ cả kho tốn tiền: lọc «bằng chứng cũ» hay ghim lại theo `paths`. stale_scope vắng =
 *  paths (hồ sơ luot-cham-chi-sinh-khi-vat-doi) — đọc qua khoa-mac-dinh.cjs, một nguồn giá trị mặc định. */
function batLuat(configText) {
  const t = String(configText || '');
  const scope = boNhay(require('../lib/khoa-mac-dinh.cjs').docKhoa(t, 'risk_tiers.stale_scope').giaTri);
  return scope === 'paths' || boNhay(core.resolveConfigKey(t, 'feature_loop.repin_scope')) === 'diff';
}

const cauLoi = (id, muc) => `eval ${id}: paths «${muc}» phủ cả kho — mọi thay đổi trên nhánh chính sẽ làm hồ sơ cũ và buộc ghim lại eval này. `
  + `Khai đúng tệp eval đo; suite chung cố ý đo cả kho thì thêm \`${TRUONG_NGOAI_LE}: "<lý do>"\` vào eval`;

function cli(argv) {
  const a = { slug: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const k = argv[i];
    if (k === '--root' || k === '--base') { a[k.slice(2)] = argv[i + 1]; i += 1; } else if (k === '--slug') { a.slug.push(argv[i + 1]); i += 1; } else { console.error(`vung-phu-kho: cờ lạ ${k}`); return 2; }
  }
  if (!a.root) { console.error('vung-phu-kho: thiếu --root'); return 2; }
  const git = (...x) => execFileSync('git', ['-C', a.root, ...x], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 30 });
  let files;
  try { files = git('ls-files', '-z').split('\0').filter(Boolean); } catch (e) { console.error(`vung-phu-kho: git ls-files thất bại: ${String(e.stderr || e.message).split('\n')[0]}`); return 2; }
  const slugs = a.slug.length ? a.slug : [...new Set(files.filter((f) => /^_acceptance\/[^/]+\/evals\.yaml$/.test(f)).map((f) => f.split('/')[1]))].sort();
  const goc = (rel) => {
    if (!a.base) return null;
    const r = spawnSync('git', ['-C', a.root, 'show', `${a.base}:${rel}`], { encoding: 'utf8', maxBuffer: 1 << 30 });
    return r.status === 0 ? r.stdout : null;
  };
  let n = 0;
  for (const s of slugs) {
    const rel = `_acceptance/${s}/evals.yaml`;
    let text;
    try { text = fs.readFileSync(path.join(a.root, rel), 'utf8'); } catch { continue; }
    for (const v of evalPhuKhoMoi({ evalsText: text, evalsGoc: goc(rel), files })) { console.log(`VUNG-PHU-KHO ${s}/${v.id}: «${v.muc}» phủ cả kho — ${cauLoi(v.id, v.muc).split(' — ')[1]}`); n += 1; }
  }
  console.log(`vung-phu-kho: ${slugs.length} hồ sơ · ${n} eval mới phủ cả kho${a.base ? ` (so ${a.base})` : ' (không --base: mọi mục là mới)'}`);
  return n ? 1 : 0;
}

module.exports = { laMucPhuKho, evalPhuKhoMoi, batLuat, cauLoi, TRUONG_NGOAI_LE };
if (require.main === module) process.exit(cli(process.argv.slice(2)));
