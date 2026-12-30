// Ca đo của hồ sơ chan-doan-va-giam-tai-khong-oan (DP11). Tên ca «CD-<n> …» = AC-<n>.
// BO1/BO2: kho thử do mã sinh (git init + worktree liên kết thật), gói đợt khai qua cấu hình, đợt «thu» mở bằng CLI
// thật; nhịp sống bằng hook thật, yêu cầu bằng lệnh `yeu-cau` thật, đọc bằng `chan-doan --json` thật.
// BO3: `motNhip` thật của bộ phát lịch với io giả trả đúng khuôn lệnh macOS (loi/suc-khoe-chung.mjs).
// Mỗi ca mang đối chứng trên cùng đợt thử và ghim thông điệp. Chiều đỏ nằm trong lịch sử: commit ca đứng trước
// commit vật. Đường suy từ vị trí tệp.
//   bash _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh CD-1
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GB, MAY, banSaoTiem, chuKhoa, dungDot, hangMoi, inMaTran, nap, suKien, taoIo, trangThai, xin } from './loi/suc-khoe-chung.mjs';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..');
const GOI = path.join(KIT, 'plugins', 'dispatch');
const GOC_VONG = '52356fb7ea5b29905bb4416a2dcc798a41db3a2f';

// Thư mục máy (khoá s4 cấp máy, sổ đo) luôn là thư mục tạm — kể cả `motNhip` chạy trong tiến trình ca, không chỉ CLI.
const MAY_TAM = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'cd-may-')));
process.env.DIEU_PHOI_MAY_DIR = MAY_TAM;
const canDon = [MAY_TAM];
after(() => {
  for (const d of canDon) fs.rmSync(d, { recursive: true, force: true });
});
const tam = (tienTo) => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), tienTo)));
  canDon.push(d);
  return d;
};
const docJ = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const ghiJ = (p, du) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, `${JSON.stringify(du, null, 2)}\n`);
};
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && !k.startsWith('CLAUDE_') && k !== 'NODE_TEST_CONTEXT' && k !== 'DIEU_PHOI_NOW_MS'));
ENV.DIEU_PHOI_MAY_DIR = MAY_TAM;
const git = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd, env: ENV, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const cli = (cwd, doiSo, goi = GOI) => {
  const r = spawnSync(process.execPath, [path.join(goi, 'scripts', 'dieu-phoi.mjs'), ...doiSo], { cwd, env: ENV, encoding: 'utf8' });
  return { ma: r.status, out: r.stdout, err: r.stderr };
};

// ── Kho thử BO1/BO2: gói đợt khai qua cấu hình, đợt «thu» mở bằng `mo` thật ─────────────────────
function khoDot() {
  // Mỗi kho thử một thư mục máy riêng: khoá s4 cấp máy của hàng trước không chặn hàng sau.
  process.env.DIEU_PHOI_MAY_DIR = tam('cd-may-');
  ENV.DIEU_PHOI_MAY_DIR = process.env.DIEU_PHOI_MAY_DIR;
  const kho = tam('cd-kho-');
  git(kho, 'init', '-q', '-b', 'main');
  git(kho, 'commit', '-q', '--allow-empty', '-m', 'goc');
  const cha = tam('cd-wt-');
  const wt = {};
  for (const ten of ['p1', 'p2']) {
    git(kho, 'worktree', 'add', '-q', '-b', ten, path.join(cha, ten));
    wt[ten] = fs.realpathSync(path.join(cha, ten));
  }
  const dir = path.join(kho, 'goi', 'dot-thu');
  ghiJ(path.join(dir, 'dieu-phoi.config.json'), docJ(path.join(GOI, 'scripts', 'mau', 'dieu-phoi.config.json')));
  ghiJ(path.join(dir, 'hang-viec.json'), {
    dot: '',
    day: [{ id: 'P1', worktree: wt.p1 }, { id: 'P2', worktree: wt.p2 }],
    hang: [
      { ma: 'A', slug: 'hang-a', day: 'P1', uu_tien: 1 },
      { ma: 'B', slug: 'hang-b', day: 'P2', uu_tien: 1 },
    ],
    ngoai_hang_merge: [],
  });
  fs.writeFileSync(path.join(dir, 'LUAT-rieng.md'), '# Luật riêng\n');
  fs.mkdirSync(path.join(kho, '_acceptance'), { recursive: true });
  fs.writeFileSync(path.join(kho, '_acceptance', 'config.yaml'), 'schema_version: 1\ndieu_phoi:\n  goi_dot: goi/dot-{ten}\n');
  const goc = fs.realpathSync(kho);
  const mo = cli(goc, ['mo', 'thu', '--phien', 's-gs']);
  assert.equal(mo.ma, 0, mo.err);
  assert.equal(cli(goc, ['pha', 'dang-chay', '--boi', 't', '--ly-do', 'thu']).ma, 0);
  return { kho: goc, ...wt, dot: fs.realpathSync(path.join(goc, '.acceptance-runs', 'dieu-phoi-hien-tai')) };
}
function hookSong(cwd, phien) {
  const hj = docJ(path.join(GOI, 'hooks', 'hooks.json'));
  const lenh = hj.hooks.PostToolUse[0].hooks[0].command.split('${CLAUDE_PLUGIN_ROOT}').join(GOI);
  const r = spawnSync('sh', ['-c', lenh], { cwd, env: ENV, input: JSON.stringify({ cwd, hook_event_name: 'PostToolUse', session_id: phien }), encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
}
const yeuCau = (k, loai, them = []) => {
  const r = cli(k.p1, ['yeu-cau', loai, ...them, '--noi-dung', '{"cau_hoi":"a hay b?"}']);
  assert.equal(r.ma, 0, `yeu-cau ${loai}: ${r.err}`);
  return r.out.split('\n')[0];
};
const hanhDongP1 = (k) => {
  const r = cli(k.kho, ['chan-doan', '--json', '--chi-tiet']);
  assert.equal(r.ma, 0, r.err);
  return JSON.parse(r.out).find((m) => m.muc === 'day:P1')?.chi_tiet?.hanh_dong;
};

// ── CD-1 (BO1): dãy sống chỉ còn yêu cầu can-nguoi → không nhan-giang-lai ───────────────────────
test('CD-1 day song chi con can-nguoi khong bi bao giang lai', () => {
  const MA_TRAN = [
    { ten: '(i) chỉ can-nguoi', loai: ['can-nguoi'], mong: 'khong' },
    { ten: '(ii) chỉ khac', loai: ['khac'], mong: 'nhan-giang-lai' },
    { ten: '(iii) can-nguoi + khac', loai: ['can-nguoi', 'khac'], mong: 'nhan-giang-lai' },
  ];
  const hang = MA_TRAN.map((h) => {
    const k = khoDot();
    hookSong(k.p1, 'cd1-p1');
    for (const l of h.loai) yeuCau(k, l);
    return hangMoi(h.ten, h.mong, hanhDongP1(k));
  });
  assert.equal(hang.length, MA_TRAN.length);
  assert.deepEqual(inMaTran('CD-1', hang), []);
  console.log(`  ${hang.length}/${MA_TRAN.length} hàng`);
});

// ── CD-2 (BO1): dãy giữ khoá s4 chỉ còn yêu cầu can-nguoi → không nhan-giang-lai ────────────────
const T0 = Date.parse('2026-12-08T03:00:00Z');
const PHUT = 60 * 1000;
const MAY_100 = { muc: 50, ram: 100 * GB, swapTongM: 1024, swapDungM: 0 };
const soMoi = (may, them = {}) => ({ now: T0, apLuc: 1, muc: may.muc, ram: may.ram, swapTongM: may.swapTongM, swapDungM: may.swapDungM, swapins: 0, ...them });
const nhip = async (goi, dot, so) => (await nap(goi, 'phat-lich.mjs')).motNhip(dot, taoIo(so));

test('CD-2 day giu khoa chi con can-nguoi khong bi bao giang lai', async () => {
  const MA_TRAN = [
    { ten: '(i) chỉ can-nguoi', tao: (k) => yeuCau(k, 'can-nguoi'), mong: 'khong' },
    { ten: '(ii) chỉ khac', tao: (k) => yeuCau(k, 'khac'), mong: 'nhan-giang-lai' },
    { ten: '(iii) tệp yêu cầu hỏng', tao: (k) => fs.writeFileSync(path.join(k.dot, 'yeu-cau', 'P1-9.json'), '{'), mong: 'nhan-giang-lai' },
  ];
  const hang = [];
  for (const h of MA_TRAN) {
    const k = khoDot();
    const x = cli(k.p1, ['xin', 's4']);
    assert.equal(x.ma, 0, x.err);
    await nhip(GOI, k.dot, soMoi(MAY_100));
    assert.equal(chuKhoa(k.dot, 's4')?.phien, 'P1', `${h.ten}: khoá s4 chưa cấp cho P1`);
    h.tao(k);
    hang.push(hangMoi(h.ten, h.mong, hanhDongP1(k)));
  }
  assert.equal(hang.length, MA_TRAN.length);
  assert.deepEqual(inMaTran('CD-2', hang), []);
  console.log(`  ${hang.length}/${MA_TRAN.length} hàng`);
});

// ── CD-3 (BO2): yeu-cau can-nguoi nói không chờ tệp trả lời; khuôn LUAT phủ định ───────────────
const LOI_DONG_HAI = 'dòng hai không ghim «không chờ tệp trả lời»';
const LOI_KHUON = 'khuôn không phủ định tệp trả lời của can-nguoi';
function kiemCD3(goi) {
  const loi = [];
  const k = khoDot();
  const r = cli(k.p1, ['yeu-cau', 'can-nguoi', '--noi-dung', '{"cau_hoi":"a hay b?"}'], goi);
  if (r.ma !== 0) return [`yeu-cau can-nguoi thoát ${r.ma}: ${r.err}`];
  const dong = r.out.replace(/\n$/, '').split('\n');
  if (!/^P1-\d+$/.test(dong[0] ?? '')) loi.push(`dòng một không phải mã: ${dong[0]}`);
  if (dong.length !== 2 || !(dong[1] ?? '').includes('không chờ tệp trả lời')) loi.push(LOI_DONG_HAI);
  if (/tra-loi\//.test(r.out)) loi.push('stdout của can-nguoi mời đọc tra-loi/');
  const yc = path.join(k.dot, 'yeu-cau', `${dong[0]}.json`);
  if (!fs.existsSync(yc) || docJ(yc).loai !== 'can-nguoi') loi.push('tệp yêu cầu can-nguoi không được ghi');
  for (const [loai, them] of [['khac', []], ['cham-tep', ['--tep', 'a']]]) {
    const o = cli(k.p1, ['yeu-cau', loai, ...them, '--noi-dung', '{"cau_hoi":"x"}'], goi);
    const d = o.out.replace(/\n$/, '').split('\n');
    if (o.ma !== 0 || d.length !== 1 || !/^P1-\d+$/.test(d[0])) loi.push(`yeu-cau ${loai} không in đúng một dòng mã: ${JSON.stringify(o.out)}`);
  }
  const luat = fs.readFileSync(path.join(goi, 'scripts', 'mau', 'LUAT.md'), 'utf8');
  const muc = luat.split('\n- ').find((m) => m.includes('trả lời ở `tra-loi/<mã>.json`'))?.replace(/\s+/g, ' ') ?? '';
  if (!muc.includes('`can-nguoi` không có tệp trả lời')) loi.push(LOI_KHUON);
  return loi;
}
function dongHang(tep, dau) {
  const dong = fs.readFileSync(path.join(GOI, 'scripts', tep), 'utf8').split('\n').find((d) => d.startsWith(dau));
  assert.ok(dong, `${tep} không có dòng bắt đầu «${dau}»`);
  return dong;
}

test('CD-3 yeu-cau can-nguoi khong moi cho tep tra loi', () => {
  assert.deepEqual(kiemCD3(GOI), []);
  const hang = dongHang('yeu-cau.mjs', 'export const CAU_KHONG_CHO_TRA_LOI = ');
  const daoHang = banSaoTiem([['yeu-cau.mjs', hang, "export const CAU_KHONG_CHO_TRA_LOI = 'trả lời sẽ ở tra-loi/<mã>.json khi chủ kho duyệt';"]]);
  const l1 = kiemCD3(daoHang);
  console.log(`  mutant hằng: ${l1.join(' | ')}`);
  assert.ok(l1.includes(LOI_DONG_HAI), `mutant hằng không đỏ đúng thông điệp: ${l1.join(' | ')}`);
  const khuon = path.join(banSaoTiem([]), 'scripts', 'mau', 'LUAT.md');
  const truoc = fs.readFileSync(khuon, 'utf8');
  const sau = truoc.replace('`can-nguoi` không có tệp trả lời', '`can-nguoi` có tệp trả lời');
  assert.notEqual(sau, truoc, 'tiêm khuôn không áp');
  fs.writeFileSync(khuon, sau);
  const l2 = kiemCD3(path.dirname(path.dirname(path.dirname(khuon))));
  console.log(`  mutant khuôn: ${l2.join(' | ')}`);
  assert.deepEqual(l2, [LOI_KHUON]);
});

// ── CD-4 (BO3): khoá bật, cờ áp lực 2, chỗ đủ, swap yên → cấp s4 và đường nền ───────────────────
const KHOA = { ap_luc_can_so_do: true };
async function chuoiNhip(goi, dot, so, n) {
  for (let i = 0; i < n; i++) {
    if (i > 0) so.now += PHUT;
    await nhip(goi, dot, so);
  }
}
const lyDoGon = (dot) => {
  const tt = trangThai(dot);
  const tc = suKien(dot).filter((e) => e.loai === 'thieu-cho').map((e) => e.ly_do);
  return [...tt.suc_khoe.lyDo, ...tc].join('; ') || '—';
};

test('CD-4 so do bac co ap luc cap s4 va duong nen', async () => {
  const { dot, k1, k2 } = dungDot(GOI, { sucKhoe: { ...KHOA, dinh_lan_gb: { s4: 8 } } });
  xin(dot, 'P1', 's4', k1.w, 'a');
  xin(dot, 'P2', 'duong-nen', k2.w, 'b');
  const so = soMoi(MAY.mbp, { apLuc: 2 });
  await nhip(GOI, dot, so);
  const giamTaiNhip1 = suKien(dot).filter((e) => e.loai === 'giam-tai').length;
  so.now += PHUT;
  await nhip(GOI, dot, so);
  const tt = trangThai(dot);
  const thucTe = `s4 ${chuKhoa(dot, 's4')?.phien ?? 'vắng'} · duong-nen ${chuKhoa(dot, 'duong-nen')?.phien ?? 'vắng'} · ${tt.trang_thai} · bác mức ${tt.suc_khoe.apLucBiBac?.muc ?? '—'} tốc độ ${tt.suc_khoe.apLucBiBac?.toc_do ?? '—'} · giam-tai mới ${suKien(dot).filter((e) => e.loai === 'giam-tai').length - giamTaiNhip1}`;
  console.log(`  ${thucTe}`);
  assert.equal(thucTe, 's4 P1 · duong-nen P2 · dang-chay · bác mức 2 tốc độ 0 · giam-tai mới 0');
});

// ── CD-5 (BO3): số đo nói máy chật → vẫn giảm tải; merge luôn đi ─────────────────────────────────
const TRANG = 16384;
const trangChoMb = (mb) => Math.round((mb * 1024 * 1024) / TRANG);
const HANG_CD5 = [
  { ten: '(a) chỗ thiếu', sk: { dinh_lan_gb: { s4: 12 } }, n: 2, mong: 'dang-chay · s4 vắng · merge P2 · thiếu chỗ: cần 18.0 GB, trống 16.6 GB' },
  { ten: '(b) swap tăng', sk: { dinh_lan_gb: { s4: 8 } }, n: 2, swap: trangChoMb(15), mong: 'giam-tai · s4 vắng · merge P2 · áp lực bộ nhớ mức 2' },
  { ten: '(c) một nhịp', sk: { dinh_lan_gb: { s4: 8 } }, n: 1, mong: 'giam-tai · s4 vắng · merge P2 · áp lực bộ nhớ mức 2' },
  { ten: '(d) chỗ không đọc được', sk: { dinh_lan_gb: { s4: 8 } }, n: 2, mucText: 'x\n', mong: 'giam-tai · s4 vắng · merge P2 · áp lực bộ nhớ mức 2' },
  { ten: '(e) vượt ngưỡng swap', sk: { dinh_lan_gb: { s4: 8 }, swapin_mb_phut: 5 }, n: 2, swap: trangChoMb(6), mong: 'giam-tai · s4 vắng · merge P2 · áp lực bộ nhớ mức 2' },
  { ten: "(e') dưới ngưỡng swap", sk: { dinh_lan_gb: { s4: 8 }, swapin_mb_phut: 5 }, n: 2, swap: trangChoMb(3), mong: 'dang-chay · s4 P1 · merge P2 · —' },
];
async function doCD5(goi) {
  const hang = [];
  for (const h of HANG_CD5) {
    const { dot, k1, k2 } = dungDot(goi, { sucKhoe: { ...KHOA, ...h.sk } });
    xin(dot, 'P1', 's4', k1.w, 'a');
    xin(dot, 'P2', 'merge', k2.w, 'b');
    const so = soMoi(MAY.mbp, { apLuc: 2, ...(h.mucText ? { mucText: h.mucText } : {}) });
    await nhip(goi, dot, so);
    if (h.n > 1) {
      so.now += PHUT;
      so.swapins += h.swap ?? 0;
      await nhip(goi, dot, so);
    }
    const tt = trangThai(dot);
    hang.push(hangMoi(h.ten, h.mong, `${tt.trang_thai} · s4 ${chuKhoa(dot, 's4')?.phien ?? 'vắng'} · merge ${chuKhoa(dot, 'merge')?.phien ?? 'vắng'} · ${lyDoGon(dot)}`));
  }
  return hang;
}
const BAC_TOC_DO = ['suc-khoe.mjs', 'tocDoSwapinMbPhut <= (n.swapin_mb_phut ?? 0)', 'true'];
const BAC_CHO_TRONG = ['suc-khoe.mjs', '!Number.isFinite(choTrongGb) || ', ''];

test('CD-5 so do noi may chat van giam tai', async () => {
  const hang = await doCD5(GOI);
  assert.equal(hang.length, HANG_CD5.length);
  assert.deepEqual(inMaTran('CD-5', hang), []);
  console.log(`  ${hang.length}/${HANG_CD5.length} hàng`);
  const m1 = inMaTran('CD-5 (bỏ điều kiện tốc độ)', await doCD5(banSaoTiem([BAC_TOC_DO])));
  assert.deepEqual(m1, ['(b) swap tăng', '(e) vượt ngưỡng swap']);
  const m2 = inMaTran('CD-5 (bỏ điều kiện chỗ trống)', await doCD5(banSaoTiem([BAC_CHO_TRONG])));
  assert.deepEqual(m2, ['(d) chỗ không đọc được']);
});

// ── CD-6 (BO3): nhãn dưới tải theo cùng phép bác ──────────────────────────────────────────────────
test('CD-6 nhan duoi tai theo cung phep bac', async () => {
  const MA_TRAN = [
    { ten: '(i) khoá bật, swap yên', sk: KHOA, swap: 0, mong: '—' },
    { ten: '(ii) khoá bật, swap tăng', sk: KHOA, swap: trangChoMb(15), mong: 'áp lực bộ nhớ mức 2' },
    { ten: '(iii) khoá vắng, swap yên', sk: {}, swap: 0, mong: 'áp lực bộ nhớ mức 2' },
  ];
  const hang = [];
  for (const h of MA_TRAN) hang.push(hangMoi(h.ten, h.mong, await duoiTaiSauNhip(h)));
  assert.equal(hang.length, MA_TRAN.length);
  assert.deepEqual(inMaTran('CD-6', hang), []);
  console.log(`  ${hang.length}/${MA_TRAN.length} hàng`);
  // Biên ngưỡng (S4 lượt 1, mục trong hợp đồng AC-6): tốc độ swap-in ĐÚNG bằng swapin_mb_phut. Cờ áp lực bị bác thì
  // lượt vừa được cấp không bị gắn nhãn dưới tải; cờ không bật thì vế swap-in vẫn gắn nhãn như cũ.
  const BIEN = [
    { ten: '(biên) khoá bật, cờ bị bác, swap = ngưỡng', sk: { ...KHOA, swapin_mb_phut: 5 }, swap: trangChoMb(5), mong: '—' },
    { ten: '(biên) khoá bật, không cờ, swap = ngưỡng', sk: { ...KHOA, swapin_mb_phut: 5 }, swap: trangChoMb(5), apLuc: 1, mong: 'swapin 5.0 MB/phút' },
  ];
  const hangBien = [];
  for (const h of BIEN) hangBien.push(hangMoi(h.ten, h.mong, await duoiTaiSauNhip(h)));
  assert.deepEqual(inMaTran('CD-6 biên', hangBien), []);
  console.log(`  biên ngưỡng: ${hangBien.length}/${BIEN.length} hàng`);
});

async function duoiTaiSauNhip(h) {
  const { dot, k1 } = dungDot(GOI, { sucKhoe: { ...h.sk, dinh_lan_gb: { s4: 8 } } });
  xin(dot, 'P1', 's4', k1.w, 'a');
  const so = soMoi(MAY.mbp, { apLuc: 1 });
  await nhip(GOI, dot, so);
  assert.equal(chuKhoa(dot, 's4')?.phien, 'P1', `${h.ten}: s4 chưa cấp`);
  so.apLuc = h.apLuc ?? 2;
  for (let i = 0; i < 4; i++) {
    so.now += PHUT;
    so.swapins += h.swap;
    await nhip(GOI, dot, so);
  }
  const luot = JSON.parse(fs.readFileSync(path.join(dot, 'do-dang-chay', 's4.json'), 'utf8'));
  return luot.duoi_tai?.ly_do ?? '—';
}

// ── CD-7 (BO3): khoá vắng hay sai giá trị → bằng gói gốc vòng từng byte ──────────────────────────
const coGocVong = spawnSync('git', ['cat-file', '-e', `${GOC_VONG}^{commit}`], { cwd: KIT }).status === 0;
function goiGocVong() {
  const d = tam('cd-goc-');
  const tar = execFileSync('git', ['archive', GOC_VONG, 'plugins/dispatch'], { cwd: KIT, maxBuffer: 256 * 1024 * 1024 });
  execFileSync('tar', ['-x', '-C', d], { input: tar });
  return path.join(d, 'plugins', 'dispatch');
}
const TRUONG_GIO = new Set(['luc', 'nhip_cuoi', 'cap_luc', 'han_thue_den']);
function chuanHoa(text, thay) {
  let s = text;
  for (const [cu, moi] of thay) s = s.split(cu).join(moi);
  s = s.replace(/\b[0-9a-f]{40}\b/g, '<sha>');
  return s
    .split('\n')
    .filter(Boolean)
    .map((d) => JSON.stringify(JSON.parse(d), (k, v) => (TRUONG_GIO.has(k) ? undefined : v)))
    .join('\n');
}
// Hai chỗ đổi có chủ đích của hồ sơ viec-cho-bao-dung: giảm tải thôi gọi giám sát (`can_phan` false), và quãng đứng có
// khoá riêng `dot_dung`. Đưa bản gốc sang khuôn mới ở đúng hai chỗ ấy; mọi byte khác vẫn phải bằng nhau.
const thoiGoi = (sk) => sk.split('\n').map((d) => (JSON.parse(d).loai === 'giam-tai' ? d.replace('"can_phan":true', '"can_phan":false') : d)).join('\n');
const boDotDung = (tt) => JSON.stringify(JSON.parse(tt), (k, v) => (k === 'dot_dung' ? undefined : v));
async function chayAC4(goi, sk) {
  const { dot, k1, k2, mayDir } = dungDot(goi, { sucKhoe: { ...sk, dinh_lan_gb: { s4: 8 } } });
  xin(dot, 'P1', 's4', k1.w, 'a');
  xin(dot, 'P2', 'duong-nen', k2.w, 'b');
  const so = soMoi(MAY.mbp, { apLuc: 2 });
  await chuoiNhip(goi, dot, so, 2);
  const thay = [[dot, '<dot>'], [k1.w, '<p1>'], [k2.w, '<p2>'], [mayDir, '<may>']];
  const tt = JSON.stringify(trangThai(dot));
  const sk2 = fs.existsSync(path.join(dot, 'su-kien.jsonl')) ? fs.readFileSync(path.join(dot, 'su-kien.jsonl'), 'utf8') : '';
  return { tt: chuanHoa(tt, thay), suKien: chuanHoa(sk2, thay), s4: chuKhoa(dot, 's4')?.phien ?? 'vắng', trang: trangThai(dot).trang_thai };
}

test('CD-7 khoa vang bang goi goc vong tung byte', { skip: !coGocVong && 'CD-7 — bỏ: không có lịch sử gốc vòng' }, async () => {
  const goc = goiGocVong();
  for (const [ten, sk] of [['khoá vắng', {}], ['khoá "true"', { ap_luc_can_so_do: 'true' }]]) {
    const a = await chayAC4(GOI, sk);
    const b = await chayAC4(goc, sk);
    console.log(`  ${ten}: đang kiểm ${a.trang} · s4 ${a.s4} | gốc ${b.trang} · s4 ${b.s4}`);
    assert.equal(b.trang, 'giam-tai', `${ten}: đối chứng dương — gốc phải giam-tai`);
    assert.equal(a.s4, 'vắng', `${ten}: s4 cấp ở gói đang kiểm`);
    assert.ok(JSON.parse(a.tt).dot_dung, `${ten}: đơn nặng chờ dưới giảm tải mà không mở quãng đứng`);
    assert.equal(boDotDung(a.tt), b.tt, `${ten}: trang-thai.json khác gốc vòng`);
    assert.notEqual(thoiGoi(b.suKien), b.suKien, `${ten}: gốc vòng phải có dòng giảm tải gọi`);
    assert.equal(a.suKien, thoiGoi(b.suKien), `${ten}: su-kien.jsonl khác gốc vòng`);
  }
  const { kiemCauHinh } = await nap(GOI, 'hinh-dang.mjs');
  const mau = docJ(path.join(GOI, 'scripts', 'mau', 'dieu-phoi.config.json'));
  assert.equal('ap_luc_can_so_do' in mau.suc_khoe, false, 'khuôn mang khoá bác áp lực');
  assert.doesNotThrow(() => kiemCauHinh(mau));
  assert.doesNotThrow(() => kiemCauHinh({ ...mau, suc_khoe: { ...mau.suc_khoe, ...KHOA } }));
});
