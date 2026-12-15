#!/usr/bin/env node
// dem-co.mjs — hồ sơ co-diem-re-nhanh-doc-vai (AC-9). Đếm eval mang cờ «tệp lệnh tự tính điểm rẽ nhánh» trên bộ hồ sơ
// ĐÃ KÝ của một kho, với thư viện ở gốc vòng 80b199b56 (ghim cứng — không tự tính điểm rẽ) và với thư viện của cây này;
// liệt từng eval đổi trạng thái kèm tệp và dòng quyết định. Chỉ đọc kho được đếm.
// Dùng: node _acceptance/co-diem-re-nhanh-doc-vai/rang/dem-co.mjs --root <kho>
// stdout: «trước N · sau M», rồi mỗi eval đổi trạng thái một dòng:
//   «<slug> <id> <tệp> — im sau vòng: dòng <so> «<dòng>»»   (dòng đầu mà luật dòng của gốc vòng nhận)
//   «<slug> <id> <tệp> — mới lên[ qua <tệp nhập>#<hàm>]: dòng <so> «<dòng>»»
// Thoát 2 khi kho không có _acceptance/ hay gốc vòng không tới được.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const GOC_VONG = '80b199b56';
const require_ = createRequire(import.meta.url);
const thoat = (msg) => { process.stderr.write(`dem-co: ${msg}\n`); process.exit(2); };

const iRoot = process.argv.indexOf('--root');
if (iRoot < 0 || !process.argv[iRoot + 1]) thoat('thiếu --root <kho>');
const KHO = path.resolve(process.argv[iRoot + 1]);
const ACC = path.join(KHO, '_acceptance');
try { if (!statSync(ACC).isDirectory()) throw new Error('không phải thư mục'); } catch { thoat(`không có thư mục _acceptance ở ${KHO}`); }

// Thư viện gốc vòng: git archive TRỌN plugins/ vào thư mục tạm, sau khi kiểm gốc vòng là tổ tiên của HEAD.
let goiGoc;
try {
  const r = spawnSync('git', ['-C', KIT, 'merge-base', '--is-ancestor', GOC_VONG, 'HEAD']);
  if (r.status !== 0) throw new Error(`không phải tổ tiên của HEAD`);
  const d = mkdtempSync(path.join(tmpdir(), 'dem-co-'));
  const tar = execFileSync('git', ['-C', KIT, 'archive', '--format=tar', GOC_VONG, 'plugins'], { maxBuffer: 1024 * 1024 * 1024 });
  const x = spawnSync('tar', ['-x', '-C', d], { input: tar });
  if (x.status !== 0) throw new Error(String(x.stderr).trim() || 'tar lỗi');
  goiGoc = path.join(d, 'plugins');
} catch (e) { thoat(`gốc vòng ${GOC_VONG} không tới được: ${e.message}`); }

const LIB = 'acceptance-gate/lib/tep-lenh.cjs';
const libGoc = require_(path.join(goiGoc, LIB));
const libMoi = require_(path.join(KIT, 'plugins', LIB));
const { DA_THONG_CONG_2 } = require_(path.join(KIT, 'plugins/acceptance-gate/lib/workspace-record.cjs'));

const doc = (p) => { try { return readFileSync(p, 'utf8'); } catch { return ''; } };
const configText = doc(path.join(ACC, 'config.yaml'));
const files = libMoi.dsTepGit(KHO) || [];
const slugs = readdirSync(ACC, { withFileTypes: true }).filter(x => x.isDirectory()).map(x => x.name).sort()
  .filter(s => DA_THONG_CONG_2.includes(((doc(path.join(ACC, s, 'contract.md')).match(/^status:\s*([\w-]+)/m)) || [])[1] || ''));

// Dòng cũ: dòng đầu của tệp mà luật dòng của gốc vòng nhận.
function dongCu(tep) {
  const ds = doc(path.join(KHO, tep)).split('\n');
  const i = ds.findIndex(l => libGoc.tuTinhMergeBase(l));
  return i < 0 ? { so: 0, dong: '' } : { so: i + 1, dong: ds[i].trim() };
}

let truoc = 0, sau = 0;
const dong = [];
for (const slug of slugs) {
  const evalsText = doc(path.join(ACC, slug, 'evals.yaml'));
  const o = { root: KHO, slug, evalsText, configText, files };
  const goc = new Map(libGoc.coVangEval(o).mergeBase.map(m => [m.id, m]));
  const moi = new Map(libMoi.coVangEval(o).mergeBase.map(m => [m.id, m]));
  truoc += goc.size; sau += moi.size;
  for (const [id, m] of goc) {
    if (moi.has(id)) continue;
    const c = dongCu(m.tep);
    dong.push(`${slug} ${id} ${m.tep} — im sau vòng: dòng ${c.so} «${c.dong}»`);
  }
  for (const [id, m] of moi) {
    if (goc.has(id)) continue;
    const r = libMoi.doMergeBaseTep(KHO, m.tep) || { so: 0, dong: '' };
    dong.push(`${slug} ${id} ${m.tep} — mới lên${m.qua ? ` qua ${m.qua}` : ''}: dòng ${r.so} «${r.dong}»`);
  }
}
process.stdout.write([`trước ${truoc} · sau ${sau}`, ...dong].join('\n') + '\n');
