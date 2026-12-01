// Ca SK-10 của hồ sơ so-khoa-mot-nguon (AC-10): ô tự gộp của đợt đổi tên `tu_merge` → `auto_merge` trong dieu-khien.json.
// Tệp đời trước do `pha.mjs` của đỉnh trước vòng (07ef2561, git archive trọn plugins/dispatch/scripts) ghi TRONG LƯỢT — không
// viết tay. Mỗi ca «-do» chạy chính phép đo trên bản sao bị tiêm sau khi bản lành xanh, và ghim thông điệp.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const DP = path.join(ROOT, 'plugins', 'dispatch', 'scripts');
const BASE = '07ef2561efc2bf3b38f6fd244be0ee84382ed970';
const TMP = mkdtempSync(path.join(tmpdir(), 'sk10-'));
process.env.DIEU_PHOI_MAY_DIR = mkdtempSync(path.join(TMP, 'may-'));
const sk = createRequire(import.meta.url)(path.join(ROOT, 'plugins', 'acceptance-gate', 'scripts', 'so-khoa.cjs'));
const napPha = (d) => import(`${pathToFileURL(path.join(d, 'pha.mjs')).href}?v=${Math.random()}`);
const docRaw = (d) => JSON.parse(readFileSync(path.join(d, 'dieu-khien.json'), 'utf8'));

const PHA_TRUOC = (() => {
  const d = mkdtempSync(path.join(TMP, 'truoc-'));
  execFileSync('tar', ['-x', '-C', d], { input: execFileSync('git', ['-C', ROOT, 'archive', BASE, 'plugins/dispatch/scripts'], { maxBuffer: 256 * 1024 * 1024 }) });
  return path.join(d, 'plugins/dispatch/scripts');
})();
async function dotCu(tuMerge) { // đợt do bản trước vòng mở và đặt pha
  const thu = mkdtempSync(path.join(TMP, 'dot-'));
  const p = await napPha(PHA_TRUOC);
  p.khoiTaoPha(thu, { pha: 'nhap' });
  p.datPha(thu, 'dang-chay', { tuMerge });
  return thu;
}

test('SK-10 ghi-moi', async () => {
  const p = await napPha(DP);
  const thu = mkdtempSync(path.join(TMP, 'dot-'));
  p.khoiTaoPha(thu, { pha: 'nhap' });
  p.datPha(thu, 'dang-chay', { tuMerge: true });
  const raw = docRaw(thu);
  assert.equal(raw.auto_merge, true);
  assert.equal('tu_merge' in raw, false, 'bản mới không ghi tên cũ');
});

async function xetDocCu(dir) {
  const p = await napPha(dir);
  const sai = [];
  for (const giaTri of [true, false]) {
    const thu = await dotCu(giaTri);
    const raw = docRaw(thu);
    if (raw.tu_merge !== giaTri) sai.push(`bản trước vòng không ghi tu_merge ${giaTri}`);
    const dk = p.docPha(thu);
    if (dk.auto_merge !== giaTri) sai.push('tu_merge · đợt cũ mất quyền tự gộp');
    if ((dk.co_vang || []).length !== 1 || !dk.co_vang[0].includes('tu_merge')) sai.push(`cờ vàng tên cũ: ${JSON.stringify(dk.co_vang)}`);
  }
  return sai;
}
test('SK-10 doc-cu', async () => {
  assert.deepEqual(await xetDocCu(DP), []);
  // Mọi bên đọc quyền tự gộp đi qua docPha().auto_merge — không còn chỗ đọc thẳng tên cũ.
  const benDoc = {};
  for (const f of readdirSync(DP).filter((x) => x.endsWith('.mjs'))) {
    const s = readFileSync(path.join(DP, f), 'utf8');
    if (/\.tu_merge\b/.test(s)) assert.fail(`${f} còn đọc thẳng .tu_merge`);
    const n = (s.match(/docPha\(thuMuc\)\.auto_merge|dk\.auto_merge/g) || []).length;
    if (n) benDoc[f] = n;
  }
  assert.deepEqual(Object.keys(benDoc).sort(), ['chuyen-gop.mjs', 'gop.mjs', 'tho.mjs', 'tin-giao.mjs']);
  assert.match(readFileSync(path.join(DP, 'chan-doan.mjs'), 'utf8'), /for \(const v of dk\.co_vang \?\? \[\]\) ra\.push\(muc\('ten-cu', 'vang', v\)\)/);
});

test('SK-10 hai-ten', async () => {
  const p = await napPha(DP);
  const thu = mkdtempSync(path.join(TMP, 'dot-'));
  writeFileSync(path.join(thu, 'dieu-khien.json'), JSON.stringify({ pha: 'dang-chay', tu_merge: true, auto_merge: false, lich_su: [] }));
  assert.throws(() => p.docPha(thu), (e) => e.message.includes('tu_merge') && e.message.includes('auto_merge'));
  const cung = mkdtempSync(path.join(TMP, 'dot-'));
  writeFileSync(path.join(cung, 'dieu-khien.json'), JSON.stringify({ pha: 'dang-chay', tu_merge: true, auto_merge: true, lich_su: [] }));
  assert.equal(p.docPha(cung).auto_merge, true);
});

test('SK-10 trong-dot', () => {
  const s = readFileSync(path.join(DP, 'tho.mjs'), 'utf8');
  assert.match(s, /tu_merge: typeof dk\.auto_merge === 'boolean' \? dk\.auto_merge : null/, 'đầu ra tho/trong-dot giữ khoá tu_merge');
});

test('SK-10 so-khop', async () => {
  const p = await napPha(DP);
  const d = sk.SO_KHOA.find((x) => x.tep === 'dieu-khien.json' && x.khoa === p.KHOA_TU_GOP);
  assert.ok(d, 'sổ thiếu dòng auto_merge của dieu-khien.json');
  assert.deepEqual(d.ten_cu, p.TEN_CU_TU_GOP);
});

test('SK-10-do bo-ten-cu', async () => {
  assert.deepEqual(await xetDocCu(DP), [], 'đối chứng dương');
  const d = mkdtempSync(path.join(TMP, 'tiem-'));
  cpSync(DP, d, { recursive: true });
  const f = path.join(d, 'pha.mjs');
  const s = readFileSync(f, 'utf8');
  const t = s.replace("export const TEN_CU_TU_GOP = ['tu_merge'];", 'export const TEN_CU_TU_GOP = [];');
  assert.notEqual(t, s, 'bước tiêm không đổi gì');
  writeFileSync(f, t);
  const sai = await xetDocCu(d);
  assert.ok(sai.includes('tu_merge · đợt cũ mất quyền tự gộp'), `mutant phải đỏ, nhận: ${sai.join(' | ')}`);
  console.log('tu_merge · đợt cũ mất quyền tự gộp');
});
