#!/usr/bin/env node
// o-mang-sang.mjs — rút các DẠNG ô mang sang của hàng eval máy (test/script) trong báo cáo bằng chứng thật (hồ sơ
// xanh-phai-duoc-chung, AC-11, issue #49). Chỉ ĐỌC bằng `git show` ở ref cố định của từng kho. Mỗi dạng một dòng, số thay
// bằng `N`; chỉ giữ ô «PASS (…)» có chữ `carr` hoặc `mang` và một số — đúng lớp ô mang sang. Không in tên hồ sơ nào.
//
// Dùng: node o-mang-sang.mjs --kho <tên>=<đường kho>@<ref> [--kho …] > o-mang-sang.txt
import { execFileSync } from 'node:child_process';
const kho = [];
const a = process.argv.slice(2);
for (let i = 0; i < a.length; i += 1) {
  if (a[i] !== '--kho') continue;
  const m = String(a[i + 1] || '').match(/^([^=]+)=(.+)@([^@]+)$/);
  if (!m) { console.error(`o-mang-sang: --kho cần <tên>=<đường>@<ref>, nhận «${a[i + 1]}»`); process.exit(2); }
  kho.push({ d: m[2], ref: m[3] });
}
if (!kho.length) { console.error('o-mang-sang: thiếu --kho'); process.exit(2); }
const dang = new Set();
for (const k of kho) {
  const tep = execFileSync('git', ['-C', k.d, 'ls-tree', '-r', '--name-only', k.ref], { encoding: 'utf8', maxBuffer: 1 << 29 })
    .split('\n').filter(f => /^_acceptance\/[^/]+\/evidence-report\.md$/.test(f));
  for (const f of tep) {
    let t = '';
    try { t = execFileSync('git', ['-C', k.d, 'show', `${k.ref}:${f}`], { encoding: 'utf8', maxBuffer: 1 << 26 }); } catch { continue; }
    for (const l of t.split('\n')) {
      const m = l.match(/^\|\s*E\w+\s*\|[^|]*\|\s*(?:test|script)\s*\|\s*(PASS\s*\([^)]*\))\s*\|/i);
      if (m && /carr|mang/i.test(m[1]) && /\d/.test(m[1])) dang.add(m[1].replace(/\d+/g, 'N'));
    }
  }
}
process.stdout.write([...dang].sort().join('\n') + '\n');
