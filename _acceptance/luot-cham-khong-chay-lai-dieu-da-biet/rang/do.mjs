#!/usr/bin/env node
// do.mjs <ca,ca,…> — hai ca riêng của kho kit cho hồ sơ luot-cham-khong-chay-lai-dieu-da-biet (rang/chay.sh gọi):
//   LC9  (AC-9/E9)  — khai báo của chính kho kit: mỗi khoá `feature_loop.suite_keys` có dòng `suite_paths` mà glob phủ
//                     `_acceptance/x/run-log.jsonl`; SO_KHOA có đúng một dòng cho mỗi khoá mới; bảng GUIDE bằng `--bang`.
//   LC10 (AC-10/E10) — phạm vi tệp: diff từ commit gốc vòng (merge-base) tới HEAD chỉ chạm vùng của hàng;
//                     `_acceptance/config.yaml` chỉ THÊM dòng.
// Mỗi ca in dòng tóm tắt mà evals.yaml ghim, kèm một ca đối chứng đỏ ngay trong lượt, rồi «PASS: [ca]» chỉ khi mọi
// khẳng định đạt. Gốc kho suy từ vị trí tệp này; bộ đọc cấu hình và bộ khớp glob là CỦA CÂY (một bộ với bên đọc thật).
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..', '..');
const require_ = createRequire(import.meta.url);
const { resolveConfigList } = require_(path.join(KIT, 'plugins', 'acceptance-gate', 'lib', 'evidence-core.cjs'));
const { globToRe } = await import(pathToFileURL(path.join(KIT, 'plugins', 'feature-loop', 'scripts', 'carry-plan.mjs')).href);
const SO_KHOA_JS = path.join(KIT, 'plugins', 'acceptance-gate', 'scripts', 'so-khoa.cjs');
const git = (...a) => execFileSync('git', ['-C', KIT, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

const chon = new Set(String(process.argv[2] || '').split(',').map(s => s.trim()).filter(Boolean));
if (!chon.size) { console.error('do.mjs: thiếu danh sách ca (LC9, LC10)'); process.exit(2); }
let caDo = 0;
function boCa(ma) {
  const hong = [];
  return {
    ok(dieu, thongDiep) { if (!dieu) hong.push(thongDiep); return !!dieu; },
    xong(tom) {
      console.log(tom);
      for (const h of hong) console.log(`  ${h}`);
      if (hong.length) { caDo += 1; console.log(`  FAIL: [${ma}]`); } else console.log(`  PASS: [${ma}]`);
    },
  };
}

// ── LC9 ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const TEP_LAN_GHI_MAU = '_acceptance/x/run-log.jsonl';
// Khoá thiếu: khoá trong suite_keys không có dòng suite_paths nào mà glob khớp tệp lượt chấm tự ghi của một hồ sơ bất kỳ.
function khoaThieu(configText) {
  const khoa = resolveConfigList(configText, 'feature_loop.suite_keys');
  const dong = resolveConfigList(configText, 'feature_loop.suite_paths').map(s => String(s).trim().match(/^(\S+)\s+(\S+)$/)).filter(Boolean);
  return { khoa, thieu: khoa.filter(k => !dong.some(m => m[1] === k && globToRe(m[2]).test(TEP_LAN_GHI_MAU))) };
}
const giua = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b); return i >= 0 && j > i ? s.slice(s.indexOf('\n', i) + 1, j) : null; };

if (chon.has('LC9')) {
  const t = boCa('LC9');
  let tom = 'LC9 (không chạy được)';
  try {
    const cfg = readFileSync(path.join(KIT, '_acceptance', 'config.yaml'), 'utf8');
    const { khoa, thieu } = khoaThieu(cfg);
    const phu = khoa.length - thieu.length;
    t.ok(khoa.length > 0 && !thieu.length, `LC9 khoá không có dòng suite_paths phủ ${TEP_LAN_GHI_MAU}: ${thieu.join(', ') || '(suite_keys rỗng)'}`);
    // Đối chứng đỏ: bỏ mọi dòng suite_paths của khoá đầu khỏi bản cấu hình trong bộ nhớ → phép khớp phải thấy đúng một khoá thiếu.
    const dau = khoa[0] || '';
    const boDong = cfg.split('\n').filter(l => !(dau && l.trim().replace(/^-\s*/, '').replace(/^"|"$/g, '').startsWith(`${dau} `))).join('\n');
    const nDoiChung = khoaThieu(boDong).thieu.length;
    console.log(`LC9 doi-chung thieu ${nDoiChung}`);
    t.ok(nDoiChung === 1, `LC9 phép khớp không thấy khoá ${dau} thiếu khi bỏ dòng của nó (thấy ${nDoiChung})`);
    const { SO_KHOA } = require_(SO_KHOA_JS);
    const n = k => SO_KHOA.filter(r => r.khoa === k).length;
    const nPaths = n('feature_loop.suite_paths'), nSau = n('feature_loop.suites_after_evals');
    t.ok(nPaths === 1 && nSau === 1, `LC9 SO_KHOA có ${nPaths} dòng suite_paths, ${nSau} dòng suites_after_evals (phải 1 và 1)`);
    const bang = spawnSync(process.execPath, [SO_KHOA_JS, '--bang'], { encoding: 'utf8' });
    const khoi = giua(readFileSync(path.join(KIT, 'GUIDE.md'), 'utf8'), '<!-- <<<GUIDE-SO-KHOA -->', '<!-- GUIDE-SO-KHOA>>> -->');
    const khop = bang.status === 0 && bang.stdout.length > 0 && khoi === bang.stdout;
    t.ok(khop, `LC9 bảng sổ khoá trong GUIDE.md lệch đầu ra so-khoa.cjs --bang (mã ${bang.status}, khối ${khoi === null ? 'vắng' : 'có'})`);
    tom = `LC9 khoa ${phu}/${khoa.length} phu _acceptance · so-khoa ${nPaths + nSau} dong · bang GUIDE ${khop ? 'khop' : 'lech'}`;
  } catch (e) { t.ok(false, `LC9 lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  t.xong(tom);
}

// ── LC10 ────────────────────────────────────────────────────────────────────────────────────────────────────────
// Vùng tệp của hàng (AC-10 của contract.md) — mảng hằng, sửa ở đây khi chủ kho đổi vùng. Glob khớp bằng globToRe của
// carry-plan.mjs (bộ khớp của bên đọc thật).
const VUNG = [
  'plugins/feature-loop/scripts/carry-plan.mjs',
  'plugins/feature-loop/scripts/s4-args.mjs',
  'plugins/feature-loop/workflows/acceptance-verify.js',
  'plugins/feature-loop/skills/feature-loop/SKILL.md',            // SKILL `feature-loop`
  'plugins/acceptance-gate/scripts/so-khoa.cjs',
  'GUIDE.md',
  'tests/workflows/**',
  'tests/scripts/s4-args-*',
  '_acceptance/luot-cham-khong-chay-lai-dieu-da-biet/**',
  'docs/plans/2026-12-03-hat-giong-kho-kit-khai-paths-tung-khoa-bo-test.md',   // tệp hạt giống mà OOS-1 trỏ
  // Chủ kho thêm vào AC-10 (83b5ee4c): ca XC-05 `ma-tran` của giám sát đã duyệt chạm đỏ vì hai nhánh `them(` mới của
  // bảng điều kiện (H2a mang-sang, H2b khong-chay) — tệp chỉ được THÊM ô ma trận.
  'tests/scripts/xanh-phai-duoc-chung.test.mjs',
  // Chủ kho thêm vào AC-10 (d-20261203T070951Z-32): bước sổ giới hạn sau S4 ghi hàng của hồ sơ vào sổ chung — P179
  // đỏ khi thiếu hàng; tệp chỉ được THÊM hàng mang tên hồ sơ này.
  'docs/research/known-limits-ledger.tsv',
  'PRODUCT-MAP.md',                                               // máy sinh
  'LO-TRINH.html',                                                 // máy sinh
];
const CAU_HINH = '_acceptance/config.yaml';   // trong vùng khi CHỈ THÊM dòng (0 dòng xoá)
const ngoaiVung = (tep) => { const res = VUNG.map(globToRe); return tep.filter(f => f !== CAU_HINH && !res.some(r => r.test(f))); };
function mergeBase() {
  for (const nhanh of ['origin/main', 'main']) { try { return git('merge-base', 'HEAD', nhanh); } catch { /* thử nhánh kế */ } }
  throw new Error('không tìm được merge-base của HEAD với origin/main hay main');
}

if (chon.has('LC10')) {
  const t = boCa('LC10');
  let tom = 'LC10 (không chạy được)';
  try {
    const mb = mergeBase();
    const tep = git('diff', '--name-only', '--no-renames', `${mb}..HEAD`).split('\n').filter(Boolean);
    t.ok(tep.length > 0, `LC10 diff ${mb.slice(0, 8)}..HEAD rỗng — không có gì để đo`);
    const ngoai = ngoaiVung(tep);
    for (const f of ngoai) console.log(`LC10 ngoai-vung ${ngoai.length}: ${f}`);
    t.ok(!ngoai.length, `LC10 ${ngoai.length} tệp ngoài vùng của hàng`);
    const ns = git('diff', '--numstat', '--no-renames', `${mb}..HEAD`, '--', CAU_HINH);
    const xoa = ns ? Number(ns.split('\t')[1]) : 0;
    t.ok(Number.isInteger(xoa) && xoa === 0, `LC10 ${CAU_HINH} có ${ns ? ns.split('\t')[1] : '?'} dòng xoá (chỉ được thêm)`);
    // Đối chứng đỏ: tiêm một tệp ngoài vùng vào danh sách giả → phép lọc phải thấy đúng một tệp.
    const nDoiChung = ngoaiVung([...tep, 'plugins/acceptance-gate/lib/tep-tiem-ngoai-vung.cjs']).length - ngoai.length;
    console.log(`LC10 doi-chung do ${nDoiChung}`);
    t.ok(nDoiChung === 1, `LC10 phép lọc không thấy tệp tiêm ngoài vùng (thấy ${nDoiChung})`);
    tom = `LC10 tep-doi ${tep.length} · ngoai-vung ${ngoai.length} · config xoa ${xoa}`;
  } catch (e) { t.ok(false, `LC10 lỗi hạ tầng ca: ${String(e.message || e).split('\n')[0]}`); }
  t.xong(tom);
}

const la = [...chon].filter(c => c !== 'LC9' && c !== 'LC10');
if (la.length) { console.error(`do.mjs: ca không có ở đây: ${la.join(', ')}`); process.exit(2); }
process.exit(caDo ? 1 : 0);
