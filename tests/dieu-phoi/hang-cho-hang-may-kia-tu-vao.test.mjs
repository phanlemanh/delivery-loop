// Hồ sơ hang-cho-hang-may-kia-tu-vao (NM1): «sau» trỏ hàng ngoài đợt được giao khi hàng ấy đã vào nhánh chính.
// Mọi đợt mẫu do mã sinh trong lượt (dungDot của suc-khoe-chung, rồi thay hang-viec và cấu hình): kho git tạm làm gốc kho,
// `origin/main` là ref THẬT của kho ấy — mỗi trạng thái hồ sơ ngoài đợt là một commit thật dựng bằng git plumbing; lộ trình
// nguồn hàng là một tệp JSON trong cây của kho. Nhịp là motNhip thật với đồng hồ giả (cả `io.nowMs` lẫn `Date`); `io.chay`
// chạy git THẬT trong kho cho show/grep và ghi lại từng lệnh git. Mỗi ca «-do» chạy CHÍNH hàm kiểm trên bản lành (phải
// xanh) rồi trên bản sao trọn gói bị tiêm đúng một chỗ (banSaoTiem kiểm bước tiêm đã đổi tệp), và ghim thông điệp.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GB, GOI, banSaoTiem, dungDot, hangMoi, inMaTran, nap, suKien, taoIo, tam } from './loi/suc-khoe-chung.mjs';
import { DA_THONG } from '../../plugins/dispatch/scripts/phat-lich.mjs';
// Trạng thái «người đã ký» lấy từ chính danh sách đã-thông của bộ phát lịch — một nguồn với bên đọc.
const DA_KY = DA_THONG[0];

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BAN_GOC = '7a55b5921'; // đỉnh nhánh chính lúc mở vòng — bản gói «trước vòng» của AC-3, AC-4, AC-5
const T = Date.parse('2026-12-11T07:00:00Z');
const P = 60 * 1000;
const iso = (ms) => new Date(ms).toISOString();

// ---------- bản gói gốc vòng ----------
const banDaLay = new Map();
function layBan(sha) {
  if (!banDaLay.has(sha)) {
    const d = tam('nm1-goc-');
    execFileSync('bash', ['-c', `git -C "${KIT}" archive ${sha} plugins/dispatch | tar -x -C "${d}"`]);
    banDaLay.set(sha, path.join(d, 'plugins', 'dispatch'));
  }
  return banDaLay.get(sha);
}
// Chân vi phân: bản gốc phải là bản TRƯỚC vật — bộ chọn hàng khác bản cây và chưa biết bảng ngoài đợt.
function banGoc() {
  const goc = layBan(BAN_GOC);
  const lichGoc = fs.readFileSync(path.join(goc, 'scripts', 'lich.mjs'), 'utf8');
  const lichCay = fs.readFileSync(path.join(GOI, 'scripts', 'lich.mjs'), 'utf8');
  return { goc, trung: lichGoc === lichCay || lichGoc.includes('ngoai') };
}

// ---------- git của kho ca ----------
const git = (kho, args, { env = {}, input } = {}) =>
  execFileSync('git', ['-C', kho, ...args], { encoding: 'utf8', input, stdio: ['pipe', 'pipe', 'ignore'], env: { ...process.env, ...env } }).trim();
// Một commit thật trên refs/remotes/origin/main: `tep` là {đường: nội dung}, nối lên đỉnh cũ của ref.
function datMain(kho, tep) {
  const env = { GIT_INDEX_FILE: path.join(tam('nm1-idx-'), 'index') };
  let cha = null;
  try {
    cha = git(kho, ['rev-parse', '--verify', '-q', 'refs/remotes/origin/main']);
  } catch {
    cha = null;
  }
  git(kho, cha ? ['read-tree', cha] : ['read-tree', '--empty'], { env });
  for (const [p, nd] of Object.entries(tep)) {
    const blob = git(kho, ['hash-object', '-w', '--stdin'], { input: nd });
    git(kho, ['update-index', '--add', '--cacheinfo', `100644,${blob},${p}`], { env });
  }
  const cay = git(kho, ['write-tree'], { env });
  const ct = git(kho, ['-c', 'user.name=thu', '-c', 'user.email=thu@vd', 'commit-tree', cay, ...(cha ? ['-p', cha] : []), '-m', 'main']);
  git(kho, ['update-ref', 'refs/remotes/origin/main', ct]);
}
const hopDong = (slug, st, tier = 'T2') => ({ [`_acceptance/${slug}/contract.md`]: `---\nschema_version: 1\nslug: ${slug}\nrisk_tier: ${tier}\nstatus: ${st}\n---\n\n# ${slug}\n` });
const oCo = (slug, { ma = null, decision = 'build', stage = 'decided' } = {}) => ({
  [`_acceptance/${slug}/opportunity.md`]: `---\nslug: ${slug}\nstage: ${stage}\ndecision: ${decision}\n${ma ? `lo_trinh_ma: ${ma}\n` : ''}---\n`,
});

// ---------- đợt mẫu ----------
const LO_TRINH = 'docs/plans/lt-dot.json';
// `sauB`: «sau» của hàng b (dãy P2). `hangA`: thêm khoá cho hàng a (dãy P1). `tuGoi` false = đợt dựng tay.
function dotMoi(goi, { sauB, hangA = {}, hangThem = [], tuGoi = true, nguonHang = true, gocKho = true, main = {} }) {
  const { dot, k1, k2, mayDir, cfg } = dungDot(goi, { tuGoi });
  const kho = k1.w;
  fs.mkdirSync(path.join(kho, 'docs', 'plans'), { recursive: true });
  fs.writeFileSync(
    path.join(kho, LO_TRINH),
    JSON.stringify({ hang: [{ ma: 'LT1', slug: 'lt1-viec', cau_giao: 'việc lt1' }, { ma: 'LT2', slug: 'lt2-viec', cau_giao: 'việc lt2' }] }),
  );
  const cfgMoi = { ...cfg, goc_kho: kho, ...(nguonHang ? { nguon_hang: [`${LO_TRINH}:LT1`] } : {}) };
  if (!gocKho) delete cfgMoi.goc_kho;
  fs.writeFileSync(path.join(dot, 'dieu-phoi.config.json'), JSON.stringify(cfgMoi));
  const hv = {
    dot: 'thu',
    day: [{ id: 'P1', worktree: k1.w }, { id: 'P2', worktree: k2.w }],
    hang: [
      { slug: 'a', day: 'P1', uu_tien: 1, ranh_gioi: ['apps/a/**'], ...hangA },
      { slug: 'b', day: 'P2', uu_tien: 1, ranh_gioi: ['apps/b/**'], sau: sauB },
      ...hangThem,
    ],
  };
  fs.writeFileSync(path.join(dot, 'hang-viec.json'), JSON.stringify(hv));
  datMain(kho, { 'README.md': 'kho thu\n', ...main });
  const dk = tuGoi ? JSON.parse(fs.readFileSync(path.join(dot, 'dieu-khien.json'), 'utf8')) : {};
  return { goi, dot, kho, w2: k2.w, mayDir, nguonGoi: dk.nguon_goi ?? null, git: [] };
}

// ---------- nhịp ----------
const DATE_THAT = globalThis.Date;
async function voiGio(ms, fn) {
  class DateGia extends DATE_THAT {
    constructor(...a) {
      if (a.length) super(...a);
      else super(ms);
    }
    static now() {
      return ms;
    }
  }
  globalThis.Date = DateGia;
  try {
    return await fn();
  } finally {
    globalThis.Date = DATE_THAT;
  }
}
const soMoi = (now) => ({ now, apLuc: 1, muc: 50, ram: 100 * GB, swapTongM: 1024, swapDungM: 0, swapins: 0 });
function ioCua(d, ms) {
  const goc = taoIo(soMoi(ms));
  return {
    ...goc,
    chay: (cmd, args, opts) => {
      if (cmd === 'git') d.git.push([...args]);
      if (cmd === 'git' && ['show', 'grep'].includes(args[0])) return execFileSync('git', args, { cwd: d.kho, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      return goc.chay(cmd, args, opts);
    },
  };
}
// Một nhịp của bộ phát lịch với gói `goi` (mặc định gói của đợt). Trả lỗi nếu nhịp ném, null nếu không.
async function nhip(d, ms, goi = d.goi) {
  const { motNhip } = await nap(goi, 'phat-lich.mjs');
  process.env.DIEU_PHOI_MAY_DIR = d.mayDir;
  try {
    await voiGio(ms, () => motNhip(d.dot, ioCua(d, ms)));
    return null;
  } catch (e) {
    return e;
  }
}
const tiepTho = (d, id = 'P2') => fs.readFileSync(path.join(d.dot, 'tiep', `${id}.json`), 'utf8');
const tiep = (d, id = 'P2') => JSON.parse(tiepTho(d, id));
const hangKe = (d, id = 'P2') => suKien(d.dot).filter((s) => s.loai === 'hang-ke' && s.phien === id);
const dongHangKeTho = (d, id = 'P2') =>
  fs
    .readFileSync(path.join(d.dot, 'su-kien.jsonl'), 'utf8')
    .split('\n')
    .filter((l) => l.includes('"loai":"hang-ke"') && l.includes(`"phien":"${id}"`));

// ---------- AC-1 ----------
const GIAO = 'hàng sau trỏ hàng ngoài đợt đã thông mà không được giao';
const HANG_AC1 = [
  { hang: 'a', sau: ['ngoai-a'], main: hopDong('ngoai-a', DA_KY) },
  { hang: 'b', sau: ['ngoai-b'], main: hopDong('ngoai-b', 'machine-cleared') },
  { hang: 'c', sau: ['ngoai-c'], main: hopDong('ngoai-c', 'draft', 'T1') },
  { hang: 'd', sau: ['LT1'], main: hopDong('lt1-viec', 'machine-cleared') },
  { hang: 'e', sau: ['MK5'], main: { ...oCo('mk5-viec', { ma: 'MK5' }), ...hopDong('mk5-viec', 'machine-cleared') } },
];
async function kiemAC1(goi) {
  const hang = [];
  const loi = [];
  for (const r of HANG_AC1) {
    const d = dotMoi(goi, { sauB: r.sau, main: r.main });
    const e = await nhip(d, T);
    const t = e ? null : tiep(d);
    const ke = e ? [] : hangKe(d).filter((s) => s.hang === 'b');
    const dat = !e && t.hang === 'b' && t.moi === true && t.sau_khong_co === undefined && ke.length === 1;
    hang.push(hangMoi(r.hang, 'giao b, một dòng hang-ke', e ? `lỗi ${e.message}` : `hang ${t.hang} · moi ${t.moi} · sau_khong_co ${JSON.stringify(t.sau_khong_co ?? null)} · hang-ke ${ke.length}`));
    if (!dat) loi.push(`${r.hang}: ${GIAO}`);
    if (dat) hang[hang.length - 1] = hangMoi(r.hang, 'giao b, một dòng hang-ke', 'giao b, một dòng hang-ke');
  }
  return { hang, loi };
}
test('AC-1 ngoai-da-thong', async () => {
  const { hang, loi } = await kiemAC1(GOI);
  assert.equal(hang.length, HANG_AC1.length);
  assert.deepEqual(inMaTran('AC-1', hang), []);
  assert.deepEqual(loi, []);
});
test('AC-1-do bo-tra-ngoai', async () => {
  assert.deepEqual((await kiemAC1(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([['lich.mjs', ": ngoai?.get(ma) === 'gop';", ': false;']]);
  assert.deepEqual((await kiemAC1(goi)).loi, HANG_AC1.map((r) => `${r.hang}: ${GIAO}`));
});
test('AC-1-do bo-lo-trinh', async () => {
  assert.deepEqual((await kiemAC1(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([['phat-lich.mjs', 'const lt = coLoTrinh ? timHangLoTrinh(cfg.goc_kho, cfg.nguon_hang, ref) : null;', 'const lt = null;']]);
  assert.deepEqual((await kiemAC1(goi)).loi, [`d: ${GIAO}`]);
});
test('AC-1-do bo-tra-o', async () => {
  assert.deepEqual((await kiemAC1(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([['phat-lich.mjs', 'const quaO = slugTheoO(ref);', 'const quaO = null;']]);
  assert.deepEqual((await kiemAC1(goi)).loi, [`e: ${GIAO}`]);
});

// ---------- AC-2 ----------
const GIAO_SOM = 'giao khi hàng ngoài đợt chưa gộp';
const CO_SAI = 'cờ vàng cho hàng ngoài đợt có thật';
const GIAO_MUON = 'hàng ngoài đợt đã thông mà nhịp kế không giao';
const HANG_AC2 = [
  { hang: 'a', sau: ['ngoai-a'], truoc: hopDong('ngoai-a', 'approved'), sau2: hopDong('ngoai-a', 'machine-cleared') },
  { hang: 'b', sau: ['ngoai-b'], truoc: hopDong('ngoai-b', 'verified'), sau2: hopDong('ngoai-b', 'machine-cleared') },
  { hang: 'c', sau: ['ngoai-c'], truoc: oCo('ngoai-c'), sau2: hopDong('ngoai-c', 'machine-cleared') },
  { hang: 'd', sau: ['LT2'], truoc: {}, sau2: hopDong('lt2-viec', 'machine-cleared') },
];
async function kiemAC2(goi) {
  const hang = [];
  const loi = [];
  for (const r of HANG_AC2) {
    const d = dotMoi(goi, { sauB: r.sau, main: r.truoc });
    const e1 = await nhip(d, T);
    const t1 = e1 ? null : tiep(d);
    if (e1 || t1.hang === 'b') loi.push(`${r.hang}: ${GIAO_SOM}`);
    else if (t1.cho !== 'phu-thuoc' || t1.sau_khong_co !== undefined) loi.push(`${r.hang}: ${CO_SAI}`);
    datMain(d.kho, r.sau2);
    const e2 = await nhip(d, T + P);
    const t2 = e2 ? null : tiep(d);
    const ke = hangKe(d).filter((s) => s.hang === 'b');
    if (!e2 && !(t2.hang === 'b' && ke.length === 1 && ke[0].luc === iso(T + P))) loi.push(`${r.hang}: ${GIAO_MUON}`);
    const thuc = `nhịp 1 ${e1 ? 'lỗi' : `${t1.hang}/${t1.cho}/${JSON.stringify(t1.sau_khong_co ?? null)}`} · nhịp 2 ${e2 ? 'lỗi' : t2.hang} · hang-ke b ${ke.map((s) => s.luc).join(',')}`;
    const kyVong = `nhịp 1 null/phu-thuoc/null · nhịp 2 b · hang-ke b ${iso(T + P)}`;
    hang.push(hangMoi(r.hang, kyVong, thuc));
  }
  return { hang, loi };
}
test('AC-2 ngoai-chua-gop', async () => {
  const { hang, loi } = await kiemAC2(GOI);
  assert.equal(hang.length, HANG_AC2.length);
  assert.deepEqual(inMaTran('AC-2', hang), []);
  assert.deepEqual(loi, []);
});
test('AC-2-do chua-thanh-gop', async () => {
  assert.deepEqual((await kiemAC2(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([['phat-lich.mjs', 'if (td) ra.set(ref, td);', "if (td) ra.set(ref, 'gop');"]]);
  const { loi } = await kiemAC2(goi);
  assert.deepEqual(loi.filter((l) => l.endsWith(GIAO_SOM)), HANG_AC2.map((r) => `${r.hang}: ${GIAO_SOM}`));
});
test('AC-2-do chua-thanh-khong-co', async () => {
  assert.deepEqual((await kiemAC2(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([['phat-lich.mjs', 'if (td) ra.set(ref, td);', "if (td === 'gop') ra.set(ref, td);"]]);
  assert.deepEqual((await kiemAC2(goi)).loi, HANG_AC2.map((r) => `${r.hang}: ${CO_SAI}`));
});

// ---------- AC-3 ----------
const MAT_CO = 'mất cờ vàng của tham chiếu không có ở đâu';
const MAT_CO_DONG = 'mất cờ vàng của hàng ngoài đợt đã đóng';
const VAO_GIT = 'chuỗi không phải mã hay slug đi vào lệnh git';
const LECH = 'lệch byte với bản gốc vòng';
const HANG_AC3 = [
  { hang: 'a', ref: 'khong-co-slug', main: {} },
  { hang: 'b', ref: 'ZZ9', main: {} },
  { hang: 'c', ref: '../x', main: {}, raw: true },
  { hang: 'd', ref: 'a b', main: {}, raw: true },
  { hang: 'e', ref: 'LT1', main: {}, nguonHang: false },
  { hang: 'f', ref: 'DUP1', main: { ...oCo('dup-x', { ma: 'DUP1' }), ...hopDong('dup-x', 'machine-cleared'), ...oCo('dup-y', { ma: 'DUP1' }) } },
  { hang: 'g', ref: 'bo-kill', main: oCo('bo-kill', { decision: 'kill' }), dong: true },
  { hang: 'h', ref: 'luu-kho', main: oCo('luu-kho', { stage: 'archived', decision: 'park' }), dong: true },
];
async function kiemAC3(goi) {
  const { goc, trung } = banGoc();
  const { hangKeTuTiep } = await nap(goi, 'lich.mjs');
  const hang = [];
  const loi = trung ? ['bản gốc vòng trùng bản cây'] : [];
  for (const r of HANG_AC3) {
    const dGoc = dotMoi(goc, { sauB: [r.ref], main: r.main, nguonHang: r.nguonHang ?? true });
    const dCay = dotMoi(goi, { sauB: [r.ref], main: r.main, nguonHang: r.nguonHang ?? true });
    const eG = await nhip(dGoc, T);
    const eC = await nhip(dCay, T);
    if (eG || eC) {
      loi.push(`${r.hang}: nhịp ném lỗi ${(eG ?? eC).message}`);
      hang.push(hangMoi(r.hang, 'chạy', 'lỗi'));
      continue;
    }
    const t = tiep(dCay);
    const bangByte = tiepTho(dGoc) === tiepTho(dCay) && JSON.stringify(dongHangKeTho(dGoc)) === JSON.stringify(dongHangKeTho(dCay));
    const co = t.cho === 'phu-thuoc' && JSON.stringify(t.sau_khong_co) === JSON.stringify([`b→${r.ref}`]);
    const lyDo = hangKeTuTiep(t, JSON.parse(fs.readFileSync(path.join(dCay.dot, 'hang-viec.json'), 'utf8')), 'P2').ly_do ?? '';
    const coChu = lyDo.includes(`sau trỏ hàng không có: b→${r.ref}`);
    const gitSach = !r.raw || !dCay.git.some((a) => a.some((x) => x.includes(r.ref)));
    if (!co || !coChu) loi.push(`${r.hang}: ${r.dong ? MAT_CO_DONG : MAT_CO}`);
    if (!gitSach) loi.push(`${r.hang}: ${VAO_GIT}`);
    if (!bangByte) loi.push(`${r.hang}: ${LECH}`);
    hang.push(hangMoi(r.hang, 'cờ vàng · byte = gốc · git sạch', `${co && coChu ? 'cờ vàng' : `không cờ (${JSON.stringify(t.sau_khong_co ?? null)})`} · ${bangByte ? 'byte = gốc' : 'byte lệch'} · ${gitSach ? 'git sạch' : 'git mang REF'}`));
  }
  return { hang, loi };
}
test('AC-3 khong-co-o-dau', async () => {
  const { hang, loi } = await kiemAC3(GOI);
  assert.equal(hang.length, HANG_AC3.length);
  assert.deepEqual(inMaTran('AC-3', hang), []);
  assert.deepEqual(loi, []);
});
test('AC-3-do khong-co-thanh-chua', async () => {
  assert.deepEqual((await kiemAC3(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([['phat-lich.mjs', 'if (td) ra.set(ref, td);', "ra.set(ref, td ?? 'chua');"]]);
  const { loi } = await kiemAC3(goi);
  assert.deepEqual(
    loi.filter((l) => !l.endsWith(LECH)),
    HANG_AC3.map((r) => `${r.hang}: ${r.dong ? MAT_CO_DONG : MAT_CO}`),
  );
});
test('AC-3-do bo-mau-ma', async () => {
  assert.deepEqual((await kiemAC3(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([['phat-lich.mjs', 'if (!MAU_THAM_CHIEU.test(ref)) return null;', '']]);
  const { loi } = await kiemAC3(goi);
  assert.deepEqual(loi.filter((l) => l.endsWith(VAO_GIT)), [`c: ${VAO_GIT}`, `d: ${VAO_GIT}`]);
});
test('AC-3-do bo-xet-o-dong', async () => {
  assert.deepEqual((await kiemAC3(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([['phat-lich.mjs', "if (typeof o === 'string' && oDaDong(o)) return null;", '']]);
  const { loi } = await kiemAC3(goi);
  assert.deepEqual(loi.filter((l) => !l.endsWith(LECH)), [`g: ${MAT_CO_DONG}`, `h: ${MAT_CO_DONG}`]);
});

// ---------- AC-4 ----------
const GIT_KHAC = 'bản cây gọi git khác bản gốc';
function nhan(d, s) {
  let r = s;
  for (const [p, n] of [[d.dot, '<DOT>'], [d.kho, '<KHO>'], [d.w2, '<W2>'], [d.mayDir, '<MAY>'], ...(d.nguonGoi ? [[d.nguonGoi, '<GOI>']] : [])]) r = r.split(p).join(n);
  return r;
}
function chup(d) {
  const doc = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '<vắng>');
  const tiepDir = path.join(d.dot, 'tiep');
  const tieps = fs.existsSync(tiepDir) ? fs.readdirSync(tiepDir).sort().map((f) => `${f}=${doc(path.join(tiepDir, f))}`) : [];
  return nhan(d, [doc(path.join(d.dot, 'su-kien.jsonl')), doc(path.join(d.dot, 'trang-thai.json')), ...tieps].join('\n----\n'));
}
async function kiemAC4(goi) {
  const { goc, trung } = banGoc();
  const loi = trung ? ['bản gốc vòng trùng bản cây'] : [];
  const kb = { sauB: ['a'], hangThem: [{ slug: 'c', day: 'P2', uu_tien: 2, ranh_gioi: ['apps/c/**'] }] };
  const dGoc = dotMoi(goc, kb);
  const dCay = dotMoi(goi, kb);
  const buoc = [async (d) => nhip(d, T), async (d) => (datMain(d.kho, hopDong('a', 'machine-cleared')), nhip(d, T + P)), async (d) => nhip(d, T + 2 * P)];
  const hang = [];
  for (const [i, b] of buoc.entries()) {
    const eG = await b(dGoc);
    const eC = await b(dCay);
    if (eG || eC) loi.push(`nhịp ${i + 1}: nhịp ném lỗi ${(eG ?? eC).message}`);
    const bang = chup(dGoc) === chup(dCay);
    if (!bang) loi.push(`nhịp ${i + 1}: ${LECH}`);
    hang.push(hangMoi(`nhịp ${i + 1}`, 'byte = gốc', bang ? 'byte = gốc' : 'byte lệch'));
  }
  const gitBang = JSON.stringify(dGoc.git.map((a) => nhan(dGoc, a.join(' ')))) === JSON.stringify(dCay.git.map((a) => nhan(dCay, a.join(' '))));
  if (!gitBang) loi.push(GIT_KHAC);
  hang.push(hangMoi('lệnh git', `${dGoc.git.length} lệnh = gốc`, gitBang ? `${dGoc.git.length} lệnh = gốc` : `${dCay.git.length} lệnh, lệch`));
  return { hang, loi };
}
test('AC-4 khong-ngoai-bang-byte', async () => {
  const { hang, loi } = await kiemAC4(GOI);
  assert.equal(hang.length, 4);
  assert.deepEqual(inMaTran('AC-4', hang), []);
  assert.deepEqual(loi, []);
});
test('AC-4-do goi-git-thua', async () => {
  assert.deepEqual((await kiemAC4(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([['phat-lich.mjs', 'if (!trongDot.has(ref)) thamChieu.add(ref);', 'thamChieu.add(ref);']]);
  assert.ok((await kiemAC4(goi)).loi.includes(GIT_KHAC), GIT_KHAC);
});

// ---------- AC-5 ----------
const NEM_CU = 'nhịp ném lỗi trên thư mục đợt của bản gói cũ';
const HANG_AC5 = [
  { hang: 'a', tuGoi: true, nguonHang: true, gocKho: true },
  { hang: 'b', tuGoi: false, nguonHang: false, gocKho: false },
];
async function kiemAC5(goi) {
  const { goc, trung } = banGoc();
  const hang = [];
  const loi = trung ? ['bản gốc vòng trùng bản cây'] : [];
  for (const r of HANG_AC5) {
    const d = dotMoi(goc, { sauB: ['ngoai-a'], main: hopDong('ngoai-a', DA_KY), tuGoi: r.tuGoi, nguonHang: r.nguonHang, gocKho: r.gocKho });
    const e1 = await nhip(d, T, goc);
    const t1 = e1 ? null : tiep(d);
    const cuCho = !e1 && t1.hang === null && JSON.stringify(t1.sau_khong_co) === JSON.stringify(['b→ngoai-a']);
    if (!cuCho) loi.push(`${r.hang}: đối chứng hỏng — bản gói cũ không chờ ${e1 ? e1.message : JSON.stringify(t1)}`);
    const e2 = await nhip(d, T + P, goi);
    if (e2) loi.push(`${r.hang}: ${NEM_CU}`);
    const t2 = e2 ? null : tiep(d);
    const giao = !e2 && t2.hang === 'b' && t2.sau_khong_co === undefined;
    if (!e2 && !giao) loi.push(`${r.hang}: ${GIAO}`);
    hang.push(hangMoi(r.hang, 'gốc chờ · cây giao b', `${cuCho ? 'gốc chờ' : 'gốc khác'} · ${e2 ? `lỗi ${e2.message}` : giao ? 'cây giao b' : `cây ${t2.hang}`}`));
  }
  return { hang, loi };
}
test('AC-5 dot-goi-cu', async () => {
  const { hang, loi } = await kiemAC5(GOI);
  assert.equal(hang.length, HANG_AC5.length);
  assert.deepEqual(inMaTran('AC-5', hang), []);
  assert.deepEqual(loi, []);
});
test('AC-5-do doi-nguon-hang', async () => {
  assert.deepEqual((await kiemAC5(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([['phat-lich.mjs', "Array.isArray(cfg.nguon_hang) && typeof cfg.goc_kho === 'string'", "cfg.nguon_hang.length >= 0 && typeof cfg.goc_kho === 'string'"]]);
  assert.deepEqual((await kiemAC5(goi)).loi, [`b: ${NEM_CU}`]);
});

// ---------- AC-6 ----------
const TRUNG_TEN = 'tham chiếu trùng tên lấy hồ sơ ngoài đợt thay vì hàng trong đợt';
const HANG_AC6 = [
  { hang: 'a', sau: ['a', 'ngoai-a'], main: hopDong('ngoai-a', DA_KY), giao: false, co: null },
  { hang: 'b', sau: ['a', 'ngoai-chua'], main: { ...hopDong('a', 'machine-cleared'), ...hopDong('ngoai-chua', 'approved') }, giao: false, co: null },
  { hang: 'c', sau: ['a', 'ngoai-a'], main: { ...hopDong('a', 'machine-cleared'), ...hopDong('ngoai-a', DA_KY) }, giao: true, co: null },
  { hang: 'd', sau: ['ngoai-a', 'ZZ7'], main: hopDong('ngoai-a', DA_KY), giao: false, co: ['b→ZZ7'] },
  { hang: 'e', sau: ['X1'], hangA: { ma: 'X1' }, main: { ...oCo('khac-x1', { ma: 'X1' }), ...hopDong('khac-x1', 'machine-cleared') }, giao: false, co: null },
];
async function kiemAC6(goi) {
  const hang = [];
  const loi = [];
  for (const r of HANG_AC6) {
    const d = dotMoi(goi, { sauB: r.sau, main: r.main, hangA: r.hangA ?? {} });
    const e = await nhip(d, T);
    const t = e ? null : tiep(d);
    const thuc = e ? `lỗi ${e.message}` : `${t.hang === 'b' ? 'giao' : 'chờ'} · ${JSON.stringify(t.sau_khong_co ?? null)}`;
    const kyVong = `${r.giao ? 'giao' : 'chờ'} · ${JSON.stringify(r.co)}`;
    hang.push(hangMoi(r.hang, kyVong, thuc));
    if (thuc !== kyVong) loi.push(`${r.hang}: ${r.hang === 'e' ? TRUNG_TEN : `kỳ vọng ${kyVong}, thực tế ${thuc}`}`);
  }
  return { hang, loi };
}
test('AC-6 sau-tron', async () => {
  const { hang, loi } = await kiemAC6(GOI);
  assert.equal(hang.length, HANG_AC6.length);
  assert.deepEqual(inMaTran('AC-6', hang), []);
  assert.deepEqual(loi, []);
});
test('AC-6-do ngoai-thang-trong-dot', async () => {
  assert.deepEqual((await kiemAC6(GOI)).loi, [], 'bản lành phải xanh');
  const goi = banSaoTiem([
    ['phat-lich.mjs', 'if (!trongDot.has(ref)) thamChieu.add(ref);', 'thamChieu.add(ref);'],
    [
      'lich.mjs',
      "return truoc !== undefined ? tienDo.get(truoc.slug) === 'gop' : ngoai?.get(ma) === 'gop';",
      "return ngoai?.has(ma) ? ngoai.get(ma) === 'gop' : truoc !== undefined && tienDo.get(truoc.slug) === 'gop';",
    ],
  ]);
  assert.deepEqual((await kiemAC6(goi)).loi, [`e: ${TRUNG_TEN}`]);
});
