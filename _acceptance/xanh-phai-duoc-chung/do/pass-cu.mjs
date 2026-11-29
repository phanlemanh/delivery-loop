#!/usr/bin/env node
// pass-cu.mjs — số đo «lượt PASS cũ có hàng không đạt» (hồ sơ xanh-phai-duoc-chung, AC-10 b). Chỉ ĐỌC, bằng `git show`
// trên một ref cố định của từng kho, nên số không trôi khi kho đổi. Không in tên hồ sơ nào — chỉ số đếm (Quỹ hàng là kho
// riêng tư).
//
// Dùng: node pass-cu.mjs --kho <tên>=<đường kho>@<ref> [--kho …] [--json]
//
// Với mỗi hồ sơ có `evidence-report.md` mang `verdict: PASS` ở ref, dựng lại các hàng của bảng điều kiện mà vật hồ sơ cũ
// còn đọc được, rồi đếm hồ sơ có ít nhất một hàng không đạt, tách theo loại hàng. Giới hạn khai (hồ sơ cũ không ghi):
// làn tìm lỗi nào đã chạy và có `reviewSkillPath` hay không → hai loại hàng ấy «không đo được từ hồ sơ cũ»; cờ C7 đọc tệp
// lệnh ở cây làm việc của kho, không ở ref.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LIB = path.resolve(HERE, '..', '..', '..', 'plugins', 'acceptance-gate', 'lib');
const require_ = createRequire(import.meta.url);
const ooc = require_(path.join(LIB, 'out-of-contract.cjs'));
const EC = require_(path.join(LIB, 'evidence-core.cjs'));
const TL = require_(path.join(LIB, 'tep-lenh.cjs'));

export const LOAI = [
  ['muc_trong', 'mục trong hợp đồng còn mở (vừa/thấp)'],
  ['muc_ngoai_nang', 'mục ngoài hợp đồng mức nặng'],
  ['muc_ngoai_khac', 'mục ngoài hợp đồng vừa/thấp'],
  ['chua_bac_bo', 'mục chưa qua phản bác'],
  ['eval_mang_sang', 'eval mang sang từ lượt trước'],
  ['eval_khong_chay', 'eval khai không chạy'],
  ['chay_ma_rong', 'eval chạy mà rỗng (C6/C7)'],
  ['duong_nen', 'đối chứng trên code cũ không đo'],
];
// Cột thứ hai: hồ sơ có hàng thuộc nhóm «chưa đạt» của thẻ, TRỪ hai loại phủ gần hết các lượt PASS (ngoài hợp đồng
// vừa/thấp, C6/C7) — và tất nhiên trừ nhóm «đã khai» (mang sang, khai không chạy), vốn chỉ là dòng xám trên thẻ.
export const NHIEU = ['muc_ngoai_khac', 'chay_ma_rong'];
export const DA_KHAI = ['eval_mang_sang', 'eval_khong_chay'];
const O_MANG_SANG_RE = /^\|\s*E\w+\s*\|[^|]*\|[^|]*\|\s*PASS\s*\((mang từ vòng \d+|carry-forward r\d+)\)\s*\|/imu;

const gitRaw = (d, ...a) => execFileSync('git', ['-C', d, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 512 * 1024 * 1024 });
const show = (d, ref, p) => { try { return gitRaw(d, 'show', `${ref}:${p}`); } catch (_) { return null; } };

export function doKho({ duong, ref }) {
  const tep = gitRaw(duong, 'ls-tree', '-r', '--name-only', ref).split('\n').filter(Boolean);
  const hoSo = [...new Set(tep.filter(f => /^_acceptance\/[^/]+\/evidence-report\.md$/.test(f)).map(f => f.split('/')[1]))].sort();
  const dem = Object.fromEntries(LOAI.map(([k]) => [k, 0]));
  let pass = 0, coHang = 0, coHangLoi = 0;
  for (const slug of hoSo) {
    const bc = show(duong, ref, `_acceptance/${slug}/evidence-report.md`) || '';
    if ((EC.frontmatterField(bc, 'verdict') || '').trim() !== 'PASS') continue;
    pass += 1;
    const rf = show(duong, ref, `_acceptance/${slug}/review-findings.md`) || '';
    const ev = show(duong, ref, `_acceptance/${slug}/evals.yaml`) || '';
    const log = show(duong, ref, `_acceptance/${slug}/run-log.jsonl`) || '';
    const co = {};
    co.muc_trong = ooc.parseTrongHopDong(rf).length > 0;
    const ngoai = ooc.parse(rf).findings;
    co.muc_ngoai_nang = ngoai.some(f => String(f.severity || '').trim().toLowerCase() === 'high');
    co.muc_ngoai_khac = ngoai.some(f => String(f.severity || '').trim().toLowerCase() !== 'high');
    co.chua_bac_bo = /^## Chưa adversarial-verify/m.test(rf);
    co.eval_mang_sang = O_MANG_SANG_RE.test(bc) || /^\s*carried_from_round:/m.test(bc);
    co.eval_khong_chay = ((EC.machineEvalIdsSkipped(ev) || []).length > 0) || /không chạy theo hồ sơ:/.test(bc);
    let cv = { pathsVang: [], mergeBase: [] };
    try { cv = TL.coVangEval({ root: duong, slug, evalsText: ev, configText: show(duong, ref, '_acceptance/config.yaml') || '', files: tep }); } catch (_) { /* hồ sơ không đọc được evals: không đếm */ }
    co.chay_ma_rong = cv.pathsVang.length > 0 || cv.mergeBase.length > 0;
    const dong = log.split('\n').filter(l => l.trim()).map(l => { try { return JSON.parse(l); } catch (_) { return null; } }).filter(Boolean);
    const tally = dong.filter(o => o.kind === 'round-tally').pop();
    co.duong_nen = !!tally && dong.some(o => o.kind === 'baseline-khong-do' && o.round === tally.round && o.ts === tally.ts);
    let mot = false;
    for (const [k] of LOAI) if (co[k]) { dem[k] += 1; mot = true; }
    if (mot) coHang += 1;
    if (LOAI.some(([k]) => co[k] && !NHIEU.includes(k) && !DA_KHAI.includes(k))) coHangLoi += 1;
  }
  return { pass, coHang, coHangLoi, dem };
}

function main(argv) {
  const kho = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] !== '--kho') continue;
    const m = String(argv[i + 1] || '').match(/^([^=]+)=(.+)@([^@]+)$/);
    if (!m) { console.error(`pass-cu: --kho cần <tên>=<đường>@<ref>, nhận «${argv[i + 1]}»`); return 2; }
    kho.push({ ten: m[1], duong: m[2], ref: m[3] });
  }
  if (!kho.length) { console.error('pass-cu: thiếu --kho'); return 2; }
  const kq = kho.map(k => ({ ...k, ...doKho(k) }));
  if (argv.includes('--json')) { console.log(JSON.stringify(kq.map(({ ten, ref, pass, coHang, coHangLoi, dem }) => ({ ten, ref, pass, coHang, coHangLoi, dem })))); return 0; }
  const pc = (a, b) => (b ? `${Math.round((100 * a) / b)} %` : '—');
  console.log(`| Kho | Ref | Hồ sơ có báo cáo PASS | Có ≥ 1 hàng không đạt | «Chưa đạt» trừ ngoài hợp đồng vừa/thấp và C6/C7 | ${LOAI.map(([, n]) => n).join(' | ')} |`);
  console.log(`|---|---|---|---|---|${LOAI.map(() => '---').join('|')}|`);
  for (const k of kq) console.log(`| ${k.ten} | \`${k.ref}\` | ${k.pass} | ${k.coHang} (${pc(k.coHang, k.pass)}) | ${k.coHangLoi} (${pc(k.coHangLoi, k.pass)}) | ${LOAI.map(([key]) => k.dem[key]).join(' | ')} |`);
  return 0;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
