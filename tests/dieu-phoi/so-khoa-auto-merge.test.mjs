// Ca SK-10 của hồ sơ so-khoa-mot-nguon (AC-10): ô tự gộp của đợt đổi tên `tu_merge` → `auto_merge` trong dieu-khien.json.
// Tệp đời trước do `pha.mjs` của đỉnh trước vòng (07ef2561, git archive trọn plugins/dispatch/scripts) ghi TRONG LƯỢT — không
// viết tay. Mỗi ca «-do» chạy chính phép đo trên bản sao bị tiêm sau khi bản lành xanh, và ghim thông điệp.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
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
test('SK-10 ghi-moi', async () => {
  const p = await napPha(DP);
  const thu = mkdtempSync(path.join(TMP, 'dot-'));
  p.khoiTaoPha(thu, { pha: 'nhap' });
  p.datPha(thu, 'dang-chay', { tuMerge: true });
  const raw = docRaw(thu);
  assert.equal(raw.auto_merge, true);
  assert.equal('tu_merge' in raw, false, 'bản mới không ghi tên cũ');
});

// Đợt THẬT: kho thử + worktree dãy P1 + gói, mở bằng CLI `mo` của cây đang kiểm (giám sát s-gs). Bên đọc chạy trên chính
// thư mục đợt này — không grep mã nguồn (finding t7 của lượt chấm 1: đo chỉ dẫn thay vì đầu ra).
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && !k.startsWith('CLAUDE_') && k !== 'NODE_TEST_CONTEXT' && k !== 'DIEU_PHOI_NOW_MS'));
const git = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd, env: ENV, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const cli = (cwd, doiSo) => spawnSync(process.execPath, [path.join(DP, 'dieu-phoi.mjs'), ...doiSo], { cwd, env: ENV, encoding: 'utf8' });
function dungDot() {
  const kho = realpathSync(mkdtempSync(path.join(TMP, 'kho-')));
  git(kho, 'init', '-q', '-b', 'main');
  git(kho, 'commit', '-q', '--allow-empty', '-m', 'goc');
  const wt = path.join(realpathSync(mkdtempSync(path.join(TMP, 'wt-'))), 'p1');
  git(kho, 'worktree', 'add', '-q', '-b', 'p1', wt);
  const goi = path.join(kho, 'goi', 'dot-thu');
  mkdirSync(goi, { recursive: true });
  cpSync(path.join(DP, 'mau', 'dieu-phoi.config.json'), path.join(goi, 'dieu-phoi.config.json'));
  writeFileSync(path.join(goi, 'hang-viec.json'), JSON.stringify({ dot: '', day: [{ id: 'P1', worktree: realpathSync(wt) }], hang: [{ ma: 'A', slug: 'hang-a', day: 'P1', uu_tien: 1 }], ngoai_hang_merge: [] }));
  writeFileSync(path.join(goi, 'LUAT-rieng.md'), '# Luật riêng\n');
  mkdirSync(path.join(kho, '_acceptance'), { recursive: true });
  writeFileSync(path.join(kho, '_acceptance', 'config.yaml'), 'schema_version: 1\ndieu_phoi:\n  goi_dot: goi/dot-{ten}\n');
  const r = cli(kho, ['mo', 'thu', '--phien', 's-gs']);
  assert.equal(r.status, 0, r.stderr);
  return { kho, wt: realpathSync(wt), dot: realpathSync(path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai')) };
}
// Tệp đời trước: chính pha.mjs của 07ef2561 ghi lại dieu-khien.json của đợt thật.
async function ghiBanTruoc(dot, giaTri) {
  rmSync(path.join(dot, 'dieu-khien.json'), { force: true });
  const p = await napPha(PHA_TRUOC);
  p.khoiTaoPha(dot, { pha: 'nhap' });
  p.datPha(dot, 'dang-chay', { tuMerge: giaTri });
}
// gh/git giả cho lối gộp: PR #7 mở, CI xanh, nhánh đã chứa đỉnh nhánh chính, không chạm vùng cấm.
function ioGia() {
  return {
    chay(cmd, args) {
      if (cmd === 'gh' && args[0] === 'pr' && args[1] === 'view') return JSON.stringify({ number: 7, state: 'OPEN', isDraft: false, mergeable: 'MERGEABLE', headRefOid: 'a'.repeat(40), headRefName: 'viec-chung', baseRefName: 'main', statusCheckRollup: [{ __typename: 'CheckRun', name: 'tests', status: 'COMPLETED', conclusion: 'SUCCESS' }] });
      if (cmd === 'git' && (args[0] === 'rev-parse' || args[0] === 'merge-base')) return 'b'.repeat(40);
      if (cmd === 'git' && args[0] === 'diff') return '_acceptance/x/opportunity.md';
      return '';
    },
  };
}
const napTu = (dir, tep) => import(`${pathToFileURL(path.join(dir, tep)).href}?v=${Math.random()}`);
const TU_CHOI = /không cho tự gộp/;
// Quyền tự gộp mà từng bên đọc (nạp từ `dir`) thấy trên đợt `k`. Lối gộp của thợ (gop, chuyen) đòi khoá merge do P1 giữ;
// «có quyền» = lệnh không từ chối vì ô tự gộp (lỗi khác của gh giả không tính).
async function quyenCuaBenDoc(dir, k) {
  const ra = {};
  ra.docPha = (await napTu(dir, 'pha.mjs')).docPha(k.dot).auto_merge;
  ra.tho = (await napTu(dir, 'tho.mjs')).ngucanhTho(k.wt).tu_merge;
  rmSync(path.join(k.dot, 'loi'), { recursive: true, force: true });
  cpSync(dir, path.join(k.dot, 'loi'), { recursive: true });
  const td = spawnSync(process.execPath, [path.join(ROOT, 'plugins', 'feature-loop', 'scripts', 'trong-dot.mjs'), '--root', k.wt], { env: ENV, encoding: 'utf8' });
  let tdJson = null;
  try {
    tdJson = JSON.parse(td.stdout);
  } catch {}
  ra['trong-dot'] = tdJson?.tu_merge;
  const hv = (await napTu(dir, 'hinh-dang.mjs')).docHangViec(k.dot);
  ra['tin-giao'] = /^tự gộp được/.test((await napTu(dir, 'tin-giao.mjs')).suyLoiGiaoDot(k.dot, hv, 'P1', { hang: 'hang-a' }).truong?.quyen ?? '');
  const { gop } = await napTu(dir, 'gop.mjs');
  ra['gop ngoai-hang'] = gop(k.kho, '7', { ngoaiHang: true, phien: 's-gs', io: ioGia() }).da_gop === true;
  const khoaMerge = path.join(k.dot, 'khoa', 'merge');
  const lenhTho = async (ten, f) => {
    mkdirSync(khoaMerge, { recursive: true });
    writeFileSync(path.join(khoaMerge, 'chu.json'), JSON.stringify({ phien: 'P1', slug: 'hang-a', loai: 'merge' }));
    try {
      await f();
      ra[ten] = true;
    } catch (e) {
      ra[ten] = !TU_CHOI.test(e.message);
    }
    rmSync(khoaMerge, { recursive: true, force: true });
  };
  await lenhTho('gop', () => gop(k.wt, '7', { slug: 'hang-a', io: ioGia() }));
  const { chuyen } = await napTu(dir, 'chuyen-gop.mjs');
  await lenhTho('chuyen-gop', () => chuyen(k.wt, '7', { io: ioGia() }));
  ra.coVang = (await napTu(dir, 'chan-doan.mjs')).chanDoan(k.kho).filter((m) => m.muc === 'ten-cu');
  return ra;
}
const BEN_DOC = ['tho', 'trong-dot', 'tin-giao', 'gop ngoai-hang', 'gop', 'chuyen-gop'];
// Với cả hai giá trị: đợt mang tệp đời trước phải cho MỌI bên đọc cùng quyền như đợt mới (CLI hiện tại, auto_merge cùng
// giá trị), và chan-doan in đúng một cờ vàng nêu tu_merge ở đợt cũ, không cờ nào ở đợt mới.
async function xetDocCu(dir, { soMoi = true } = {}) {
  const sai = [];
  for (const giaTri of [true, false]) {
    const cu = dungDot();
    await ghiBanTruoc(cu.dot, giaTri);
    const raw = docRaw(cu.dot);
    if (raw.tu_merge !== giaTri || 'auto_merge' in raw) sai.push(`bản trước vòng không ghi tu_merge ${giaTri}`);
    const q = await quyenCuaBenDoc(dir, cu);
    if (q.docPha !== giaTri) sai.push('tu_merge · đợt cũ mất quyền tự gộp');
    for (const b of BEN_DOC) if (q[b] !== giaTri) sai.push(`${b} · đợt cũ mất quyền tự gộp`);
    if (q.coVang.length !== 1 || !q.coVang[0].viec.includes('tu_merge')) sai.push(`chan-doan · cờ vàng tên cũ: ${JSON.stringify(q.coVang)}`);
    if (!soMoi) continue;
    const moi = dungDot();
    const r = cli(moi.kho, ['pha', 'dang-chay', '--boi', 't', '--ly-do', 'thu', '--tu-merge', giaTri ? 'co' : 'khong']);
    if (r.status !== 0) sai.push(`pha mới lỗi: ${r.stderr}`);
    const qm = await quyenCuaBenDoc(dir, moi);
    for (const b of BEN_DOC) if (qm[b] !== q[b]) sai.push(`${b} · đợt cũ khác đợt mới (${q[b]} ≠ ${qm[b]})`);
    if (qm.coVang.length !== 0) sai.push(`chan-doan · đợt mới có cờ vàng: ${JSON.stringify(qm.coVang)}`);
  }
  return sai;
}
test('SK-10 doc-cu', async () => {
  assert.deepEqual(await xetDocCu(DP), []);
  // Không bên đọc nào còn đọc thẳng tên cũ (lưới phụ; phép đo chính là đầu ra ở trên).
  for (const f of readdirSync(DP).filter((x) => x.endsWith('.mjs'))) {
    if (/\.tu_merge\b/.test(readFileSync(path.join(DP, f), 'utf8'))) assert.fail(`${f} còn đọc thẳng .tu_merge`);
  }
});

test('SK-10 hai-ten', async () => {
  const k = dungDot();
  writeFileSync(path.join(k.dot, 'dieu-khien.json'), JSON.stringify({ pha: 'dang-chay', tu_merge: true, auto_merge: false, lich_su: [] }));
  const neu = (e) => e instanceof Error && e.message.includes('tu_merge') && e.message.includes('auto_merge');
  const { ngucanhTho } = await napTu(DP, 'tho.mjs');
  const { suyLoiGiaoDot } = await napTu(DP, 'tin-giao.mjs');
  const { docHangViec } = await napTu(DP, 'hinh-dang.mjs');
  const { gop } = await napTu(DP, 'gop.mjs');
  const { chuyen } = await napTu(DP, 'chuyen-gop.mjs');
  const { chanDoan } = await napTu(DP, 'chan-doan.mjs');
  const khoaMerge = path.join(k.dot, 'khoa', 'merge');
  mkdirSync(khoaMerge, { recursive: true });
  writeFileSync(path.join(khoaMerge, 'chu.json'), JSON.stringify({ phien: 'P1', slug: 'hang-a', loai: 'merge' }));
  const ca = {
    tho: () => ngucanhTho(k.wt),
    'tin-giao': () => suyLoiGiaoDot(k.dot, docHangViec(k.dot), 'P1', { hang: 'hang-a' }),
    gop: () => gop(k.wt, '7', { slug: 'hang-a', io: ioGia() }),
    'chuyen-gop': () => chuyen(k.wt, '7', { io: ioGia() }),
    'chan-doan': () => chanDoan(k.kho),
  };
  for (const [ten, f] of Object.entries(ca)) assert.throws(f, neu, `${ten} không ném lỗi nêu hai tên`);
  rmSync(khoaMerge, { recursive: true, force: true });
  assert.throws(() => gop(k.kho, '7', { ngoaiHang: true, phien: 's-gs', io: ioGia() }), neu, 'gop ngoai-hang không ném lỗi nêu hai tên');
  const cung = dungDot();
  writeFileSync(path.join(cung.dot, 'dieu-khien.json'), JSON.stringify({ pha: 'dang-chay', tu_merge: true, auto_merge: true, lich_su: [] }));
  assert.equal(ngucanhTho(cung.wt).tu_merge, true, 'hai tên cùng giá trị phải đọc được');
});

test('SK-10 trong-dot', async () => {
  // Đầu ra THẬT của trong-dot.mjs (gọi `tho --json` của bản lõi chép vào loi/ như `chay` làm) giữ khoá tu_merge.
  for (const giaTri of [true, false]) {
    const k = dungDot();
    await ghiBanTruoc(k.dot, giaTri);
    const q = await quyenCuaBenDoc(DP, k);
    assert.equal(q['trong-dot'], giaTri, `trong-dot · đầu ra thiếu tu_merge ${giaTri}`);
  }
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
  // Bên đọc lấy quyền từ JSON thô thay vì docPha (finding t7): phép đo đầu ra phải đỏ đúng bên đọc ấy.
  const MUTANT = [
    ['tin-giao.mjs', 'const tuMerge = docPha(thuMuc).auto_merge === true;', "const tuMerge = docJson(path.join(thuMuc, 'dieu-khien.json'), {}).auto_merge === true;", 'tin-giao · đợt cũ mất quyền tự gộp'],
    ['gop.mjs', "    if (docPha(thuMuc).auto_merge !== true) throw new Error('gop: đợt", "    if (docJson(path.join(thuMuc, 'dieu-khien.json'), {}).auto_merge !== true) throw new Error('gop: đợt", 'gop · đợt cũ mất quyền tự gộp'],
    ['tho.mjs', "tu_merge: typeof dk.auto_merge === 'boolean' ? dk.auto_merge : null,", "auto_merge: typeof dk.auto_merge === 'boolean' ? dk.auto_merge : null,", 'trong-dot · đợt cũ mất quyền tự gộp'],
    ['chan-doan.mjs', "for (const v of dk.co_vang ?? []) ra.push(muc('ten-cu', 'vang', v));", '', 'chan-doan · cờ vàng tên cũ: []'],
  ];
  for (const [tep, tu, sang, mong] of MUTANT) {
    const m = mkdtempSync(path.join(TMP, 'tiem-'));
    cpSync(DP, m, { recursive: true });
    const fm = path.join(m, tep);
    const goc = readFileSync(fm, 'utf8');
    const tiem = goc.replace(tu, sang);
    assert.notEqual(tiem, goc, `bước tiêm ${tep} không đổi gì`);
    writeFileSync(fm, tiem);
    const saiM = await xetDocCu(m, { soMoi: false });
    assert.ok(saiM.includes(mong), `mutant ${tep} phải đỏ «${mong}», nhận: ${saiM.join(' | ')}`);
    console.log(mong);
  }
});
