// Hạt giống 2026-12-08-hat-giong-may-cham-phu: một máy chấm phụ (khe nặng thứ hai qua SSH) cho đợt. Ca MP-<n>.
// Mỗi ca «không cấp / không chạy» có đối chứng dương: cùng đơn, khoá `may_phu` vắng (hoặc máy phụ sống) thì đi đường cũ —
// để «không cấp» không lẫn với «bộ phát lịch không chạy». Thông điệp ghim đúng chữ.
//   node --test tests/dieu-phoi/loi/may-phu.test.mjs
await import('../../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { capLuot, LOAI_MAY_PHU, lenhChoKhoa } from '../../../plugins/dispatch/scripts/lich.mjs';
import { motNhip } from '../../../plugins/dispatch/scripts/phat-lich.mjs';
import { kiemCauHinh } from '../../../plugins/dispatch/scripts/hinh-dang.mjs';
import { docChuMay, giuMay, khoaMayPhu, nhaMay, thuHoiMayChet } from '../../../plugins/dispatch/scripts/may.mjs';
import { boSsh, chayLenhNang, dichLenh, docMayPhu, songMayPhu, TEP_MAY_PHU } from '../../../plugins/dispatch/scripts/may-phu.mjs';
import { docSoDo, nhuCau } from '../../../plugins/dispatch/scripts/do-lan.mjs';
import { quyet } from '../../../plugins/dispatch/scripts/hook-chan-s4.mjs';
import { BANG_BASH, phanLoaiLenh } from '../../../plugins/dispatch/scripts/phan-loai-s4.mjs';
import { CFG_PHAT_LICH, hangViecHai } from './mau-thu.mjs';

const GOI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'plugins', 'dispatch');
const tam = (t = 'mp-') => fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), t)));
// Khoá máy của mọi ca nằm ở thư mục tạm — không bao giờ chạm ~/.claude/dieu-phoi/may của máy chạy test.
process.env.DIEU_PHOI_MAY_DIR = tam('mp-may-');

const MAY_PHU = { ten: 'Mini M6', ssh: 'mini', kho: '/Users/x/dev/kho' };
const CFG_PHU = { ...CFG_PHAT_LICH, may_phu: MAY_PHU };
const HV = { day: [{ id: 'P1' }, { id: 'P2' }, { id: 'P3' }], hang: [] };
const don = (phien, slug, loai, luc, them = {}) => ({ phien, slug, loai, luc, worktree: `/w/${phien}`, ...them });
const TRONG = { s4: null, 'duong-nen': null, merge: null, phu: null };
const capCho = (kq) => kq.map((c) => [c.taiNguyen, c.don.phien, c.don.loai]);
const sachEnv = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT'));
const git = (cwd, ...a) => execFileSync('git', a, { cwd, env: sachEnv(), encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const docJ = (p) => {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
};
const suKien = (d) => (fs.existsSync(path.join(d, 'su-kien.jsonl')) ? fs.readFileSync(path.join(d, 'su-kien.jsonl'), 'utf8').trim().split('\n').map((x) => JSON.parse(x)) : []);

// ── Khoá máy theo tên ─────────────────────────────────────────────────────────────────────────────────────────────
test('MP-1 khoá máy phụ: tên riêng mỗi máy, độc lập với khoá s4; đợt khác không giữ được; chỉ chủ nhả', () => {
  const ten = khoaMayPhu('Mini M6');
  assert.equal(ten, 'phu-mini-m6');
  const dotA = tam();
  const dotB = tam();
  assert.equal(giuMay(dotA, { kho: '/a', phien: 'P1' }, ten).duoc, true);
  // Khoá s4 của cùng máy vẫn trống — hai khe là hai khoá.
  assert.equal(docChuMay(), null);
  assert.equal(giuMay(dotB, { kho: '/b', phien: 'P1' }).duoc, true, 'khoá s4 cấp được khi máy phụ đang bận');
  const b = giuMay(dotB, { kho: '/b', phien: 'P2' }, ten);
  assert.equal(b.duoc, false);
  assert.equal(b.chu.kho, '/a');
  assert.equal(nhaMay(dotB, ten), false, 'đợt không giữ thì không nhả được');
  assert.equal(nhaMay(dotA, ten), true);
  assert.equal(docChuMay(ten), null);
  assert.equal(nhaMay(dotB), true);
  // Đối chứng: thư mục khoá máy phụ của một đợt đã vắng thì bị thu hồi, khoá s4 không bị chạm.
  assert.equal(giuMay(dotA, { kho: '/a', phien: 'P1' }, ten).duoc, true);
  assert.equal(giuMay(dotB, { kho: '/b', phien: 'P1' }).duoc, true);
  fs.rmSync(dotA, { recursive: true, force: true });
  const thu = thuHoiMayChet(Date.now(), ten);
  assert.match(thu.ly_do, /thư mục đợt giữ khoá máy đã vắng/);
  assert.equal(docChuMay(ten), null);
  assert.equal(docChuMay()?.kho, '/b');
  nhaMay(dotB);
});

// ── Chọn khe ──────────────────────────────────────────────────────────────────────────────────────────────────────
test('MP-2 ghim-lai và duong-nen vào khe phụ trước; s4 và merge ở máy chính; đối chứng: không khe phụ thì như cũ', () => {
  assert.deepEqual(LOAI_MAY_PHU, ['ghim-lai', 'duong-nen']);
  const donXin = [don('P1', 'a', 'ghim-lai', '2026-10-05T01:00:00Z'), don('P2', 'b', 's4', '2026-10-05T01:01:00Z'), don('P3', 'c', 'merge', '2026-10-05T01:02:00Z')];
  const co = capLuot({ donXin, dangGiu: TRONG, giamTai: false, hangViec: HV, phu: { ranh: true } });
  assert.deepEqual(capCho(co).sort(), [['merge', 'P3', 'merge'], ['phu', 'P1', 'ghim-lai'], ['s4', 'P2', 's4']]);
  const khong = capLuot({ donXin, dangGiu: TRONG, giamTai: false, hangViec: HV });
  assert.deepEqual(capCho(khong).sort(), [['merge', 'P3', 'merge'], ['s4', 'P1', 'ghim-lai']], 'không khe phụ: ghim-lai chiếm s4, s4 của P2 chờ');
  // Đường nền: khe phụ trước, khoá duong-nen của máy chính để trống.
  const nen = capLuot({ donXin: [don('P1', 'a', 'duong-nen', 't')], dangGiu: TRONG, giamTai: false, hangViec: HV, phu: { ranh: true } });
  assert.deepEqual(capCho(nen), [['phu', 'P1', 'duong-nen']]);
});

test('MP-3 khe phụ bận hay chết: đơn về khe chính ngay, không chờ máy phụ', () => {
  const donXin = [don('P1', 'a', 'ghim-lai', '2026-10-05T01:00:00Z'), don('P2', 'b', 'ghim-lai', '2026-10-05T01:01:00Z')];
  const ban = capLuot({ donXin, dangGiu: TRONG, giamTai: false, hangViec: HV, phu: { ranh: true } });
  assert.deepEqual(capCho(ban), [['phu', 'P1', 'ghim-lai'], ['s4', 'P2', 'ghim-lai']], 'khe phụ nhận đơn đầu, đơn sau về s4');
  const chet = capLuot({ donXin, dangGiu: TRONG, giamTai: false, hangViec: HV, phu: { ranh: false } });
  assert.deepEqual(capCho(chet), [['s4', 'P1', 'ghim-lai']]);
  // Đơn đã từng hỏng ở máy phụ mang khong_phu: không quay lại khe phụ.
  const lui = capLuot({ donXin: [don('P1', 'a', 'ghim-lai', 't', { khong_phu: true })], dangGiu: TRONG, giamTai: false, hangViec: HV, phu: { ranh: true } });
  assert.deepEqual(capCho(lui), [['s4', 'P1', 'ghim-lai']]);
});

test('MP-4 máy chính giảm tải hay không vừa bộ nhớ: khe phụ vẫn nhận (nó không tốn máy chính); khe chính thì không', () => {
  const donXin = [don('P1', 'a', 'ghim-lai', 't1'), don('P2', 'b', 's4', 't2')];
  const giam = capLuot({ donXin, dangGiu: TRONG, giamTai: true, hangViec: HV, phu: { ranh: true } });
  assert.deepEqual(capCho(giam), [['phu', 'P1', 'ghim-lai']]);
  const khongVua = capLuot({ donXin, dangGiu: TRONG, giamTai: false, hangViec: HV, vua: () => ({ duoc: false }), phu: { ranh: true } });
  assert.deepEqual(capCho(khongVua), [['phu', 'P1', 'ghim-lai']]);
  // Đối chứng: không khe phụ thì giảm tải chặn cả đơn ghim.
  assert.deepEqual(capCho(capLuot({ donXin, dangGiu: TRONG, giamTai: true, hangViec: HV })), []);
});

test('MP-5 luật đầu hàng gộp vẫn áp cho khe phụ', () => {
  const donXin = [don('P1', 'a', 'merge', '2026-10-05T01:00:00Z'), don('P2', 'b', 'ghim-lai', '2026-10-05T01:05:00Z')];
  const kq = capLuot({ donXin, dangGiu: { ...TRONG, merge: { phien: 'P1' } }, giamTai: false, hangViec: HV, ghimDauHang: true, phu: { ranh: true } });
  assert.deepEqual(capCho(kq), []);
});

// ── Cấu hình ──────────────────────────────────────────────────────────────────────────────────────────────────────
test('MP-6 cấu hình may_phu: nhận object đủ trường, từ chối thiếu hay sai kiểu; bản mẫu không khai (vắng = tắt)', () => {
  assert.doesNotThrow(() => kiemCauHinh(CFG_PHU));
  assert.doesNotThrow(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: { ...MAY_PHU, thu_muc_worktree: '~/dev/worktrees.noindex', lenh_chuan_bi: 'make setup', chet_phut: 10 } }));
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: 'Mini M6' }), /may_phu phải là object \{ten, ssh, kho\}/);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: { ten: 'Mini M6', kho: '/k' } }), /may_phu\.ssh phải là chuỗi không rỗng/);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: { ...MAY_PHU, ssh: '-oProxyCommand=x' } }), /may_phu\.ssh không được bắt đầu bằng «-» hay chứa dấu cách/);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: { ...MAY_PHU, kho: 'dev/kho' } }), /may_phu\.kho phải là đường tuyệt đối/);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: { ...MAY_PHU, la: 1 } }), /khoá lạ may_phu\.la/);
  const mau = JSON.parse(fs.readFileSync(path.join(GOI, 'scripts', 'mau', 'dieu-phoi.config.json'), 'utf8'));
  assert.equal(Object.hasOwn(mau, 'may_phu'), false);
  assert.equal(docMayPhu(CFG_PHAT_LICH), null);
  assert.deepEqual(docMayPhu(CFG_PHU), { ten: 'Mini M6', ssh: 'mini', kho: '/Users/x/dev/kho', thuMucWorktree: '~/dev/worktrees.noindex', lenhChuanBi: null, chetPhut: 15 });
});

test('MP-7 lệnh chờ: có máy phụ thì chờ khoá chính HOẶC khoá phụ; vắng thì đúng dòng cũ', () => {
  const cu = lenhChoKhoa('/d', 'P1', 'ghim-lai');
  assert.equal(cu, `until jq -e '.phien=="P1"' /d/khoa/s4/chu.json >/dev/null 2>&1; do sleep 15; done`);
  const moi = lenhChoKhoa('/d', 'P1', 'ghim-lai', { phu: true });
  assert.equal(moi, `until jq -e '.phien=="P1"' /d/khoa/s4/chu.json >/dev/null 2>&1 || jq -e '.phien=="P1"' /d/khoa/phu/chu.json >/dev/null 2>&1; do sleep 15; done`);
});

test('MP-8 dịch lệnh: đường của plugin → $HOME máy phụ, đường trong worktree → worktree máy phụ; đường khác → từ chối', () => {
  const wt = '/Users/a/dev/kho/.claude/worktrees/w1';
  const ok = dichLenh(['node', '/Users/a/.claude/plugins/cache/delivery-loop/dispatch/3.6.0/scripts/ve-sinh-ghim.mjs', '--', 'node', '/Users/a/.claude/plugins/cache/delivery-loop/feature-loop/3.6.0/scripts/repin-lane.mjs', '--root', '.', `--slug=${'a'}`, `${wt}/x.txt`, '--write'], { worktree: wt });
  assert.equal(ok.loi, undefined);
  assert.equal(ok.lenh, `node "$HOME"'/.claude/plugins/cache/delivery-loop/dispatch/3.6.0/scripts/ve-sinh-ghim.mjs' -- node "$HOME"'/.claude/plugins/cache/delivery-loop/feature-loop/3.6.0/scripts/repin-lane.mjs' --root . --slug=a "$WT"'/x.txt' --write`);
  assert.deepEqual(ok.canCo, [`"$HOME"'/.claude/plugins/cache/delivery-loop/dispatch/3.6.0/scripts/ve-sinh-ghim.mjs'`, `"$HOME"'/.claude/plugins/cache/delivery-loop/feature-loop/3.6.0/scripts/repin-lane.mjs'`]);
  const sai = dichLenh(['node', '/opt/la/x.mjs'], { worktree: wt });
  assert.equal(sai.loi, 'lệnh có đường không dịch được sang máy phụ: /opt/la/x.mjs');
  assert.equal(dichLenh(['node', '/x.mjs'], { worktree: wt, }).loi !== undefined, true);
  // giu-nhip bọc ngoài không đi sang máy phụ: nhịp khoá do lệnh bọc ở máy chính giữ.
  assert.equal(dichLenh(['node', '/Users/a/.claude/plugins/cache/delivery-loop/dispatch/3.6.0/scripts/giu-nhip.mjs', '--', 'echo', 'x'], { worktree: wt }).lenh, 'echo x');
});

// ── Bộ phát lịch chạy thật một nhịp ─────────────────────────────────────────────────────────────────────────────
const NOW = Date.parse('2026-10-05T12:00:00Z');
function dotNhip(cfg) {
  const d = tam();
  const w1 = tam();
  const w2 = tam();
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify(cfg));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify(hangViecHai({ dot: 'thu', w1, w2, link: true })));
  for (const t of ['khoa', 'xin', 'yeu-cau', 'tra-loi', 'cho-nguoi', 'tiep']) fs.mkdirSync(path.join(d, t));
  const io = {
    nowMs: () => NOW,
    chay: (cmd, args) => {
      if (cmd === 'sysctl' && args[0] === 'vm.swapusage') return 'total = 24576.00M  used = 1024.00M  free = 1.00M';
      if (cmd === 'sysctl' && args.includes('kern.memorystatus_vm_pressure_level')) return '1';
      if (cmd === 'sysctl') return '{ 3.00 2.00 1.00 }';
      if (cmd === 'ps') return '102400 node\n';
      if (cmd === 'gh') return '[]';
      if (cmd === 'git' && args[0] === 'show') throw new Error('not found');
      return '';
    },
  };
  return { d, w1, w2, io };
}
const ghiJ = (p, du) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(du));
};

test('MP-9 một nhịp thật: ghim-lai lên khe phụ (khoá đợt + khoá máy mang tên máy), s4 của dãy khác cùng nhịp; đối chứng: vắng may_phu thì ghim chiếm s4', async () => {
  const co = dotNhip(CFG_PHU);
  ghiJ(path.join(co.d, 'xin', 'P1-ghim-lai.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', luc: '2026-10-05T11:55:00Z', worktree: co.w1 });
  ghiJ(path.join(co.d, 'xin', 'P2-s4.json'), { phien: 'P2', slug: 'b', loai: 's4', luc: '2026-10-05T11:56:00Z', worktree: co.w2 });
  await motNhip(co.d, co.io);
  const phu = docJ(path.join(co.d, 'khoa', 'phu', 'chu.json'));
  assert.equal(phu?.phien, 'P1');
  assert.equal(phu.may, 'Mini M6');
  assert.equal(phu.xin_luc, '2026-10-05T11:55:00Z');
  assert.equal(docJ(path.join(co.d, 'khoa', 's4', 'chu.json'))?.phien, 'P2');
  assert.equal(docChuMay(khoaMayPhu('Mini M6'))?.dot, co.d);
  assert.ok(suKien(co.d).some((e) => e.loai === 'cap' && e.tai_nguyen === 'phu' && e.may === 'Mini M6'));
  // Nhả khoá đợt → nhịp sau nhả khoá máy phụ và khép lượt vào sổ đo, mang tên máy.
  fs.rmSync(path.join(co.d, 'khoa', 'phu'), { recursive: true, force: true });
  await motNhip(co.d, co.io);
  assert.equal(docChuMay(khoaMayPhu('Mini M6')), null);
  const dong = docSoDo(co.d).find((r) => r.loai === 'ghim-lai');
  assert.equal(dong.may, 'Mini M6');
  assert.equal(dong.khe, 'phu');
  // Lượt máy phụ không vào hiệu chuẩn bộ nhớ của máy chính.
  assert.equal(nhuCau({ kho: CFG_PHU.goc_kho, loai: 'ghim-lai', cfg: { ...CFG_PHU, suc_khoe: { ...CFG_PHU.suc_khoe, mau_hieu_chuan: 1 } }, so: docSoDo(co.d) }).nguon, 'chua');
  docSoDo(co.d).filter((r) => r.loai === 's4').forEach((r) => assert.equal(r.khe, 'chinh'));
  // Nhả s4 → hàng đo của khe chính mang tên máy chính.
  fs.rmSync(path.join(co.d, 'khoa', 's4'), { recursive: true, force: true });
  await motNhip(co.d, co.io);
  const s4 = docSoDo(co.d).find((r) => r.loai === 's4');
  assert.equal(s4.khe, 'chinh');
  assert.equal(s4.may, os.hostname().replace(/\.local$/, ''));

  const tat = dotNhip(CFG_PHAT_LICH);
  ghiJ(path.join(tat.d, 'xin', 'P1-ghim-lai.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', luc: '2026-10-05T11:55:00Z', worktree: tat.w1 });
  ghiJ(path.join(tat.d, 'xin', 'P2-s4.json'), { phien: 'P2', slug: 'b', loai: 's4', luc: '2026-10-05T11:56:00Z', worktree: tat.w2 });
  await motNhip(tat.d, tat.io);
  assert.equal(docJ(path.join(tat.d, 'khoa', 's4', 'chu.json'))?.phien, 'P1');
  assert.equal(fs.existsSync(path.join(tat.d, 'khoa', 'phu')), false);
  fs.rmSync(path.join(tat.d, 'khoa', 's4'), { recursive: true, force: true });
  await motNhip(tat.d, tat.io);
  const cu = docSoDo(tat.d).find((r) => r.loai === 'ghim-lai');
  assert.equal(Object.hasOwn(cu, 'may'), false, 'vắng may_phu: dòng sổ đo y khuôn cũ');
  assert.equal(Object.hasOwn(cu, 'khe'), false);
});

test('MP-10 máy phụ đánh dấu chết: nhịp không cấp khe phụ, đơn về khe chính; hết hạn chết thì khe phụ mở lại', async () => {
  const c = dotNhip(CFG_PHU);
  ghiJ(path.join(c.d, TEP_MAY_PHU), { song: false, den: new Date(NOW + 60_000).toISOString(), ly_do: 'ssh không tới' });
  assert.deepEqual(songMayPhu(c.d, NOW), { song: false, ly_do: 'ssh không tới' });
  assert.deepEqual(songMayPhu(c.d, NOW + 120_000), { song: true, ly_do: null });
  ghiJ(path.join(c.d, 'xin', 'P1-ghim-lai.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', luc: '2026-10-05T11:55:00Z', worktree: c.w1 });
  await motNhip(c.d, c.io);
  assert.equal(fs.existsSync(path.join(c.d, 'khoa', 'phu')), false);
  assert.equal(docJ(path.join(c.d, 'khoa', 's4', 'chu.json'))?.phien, 'P1');
});

// ── Hook chặn S4 ──────────────────────────────────────────────────────────────────────────────────────────────────
function khoHook() {
  const kho = tam();
  git(kho, 'init', '-q', '-b', 'main');
  const d = tam();
  const w1 = path.join(kho, 'w1');
  const w2 = path.join(kho, 'w2');
  fs.mkdirSync(w1);
  fs.mkdirSync(w2);
  fs.mkdirSync(path.join(kho, '.acceptance-runs'));
  fs.symlinkSync(d, path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify(CFG_PHU));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify(hangViecHai({ dot: 'thu', w1, w2 })));
  for (const t of ['khoa', 'xin']) fs.mkdirSync(path.join(d, t));
  return { d, w1, w2 };
}

test('MP-11 hook: dãy giữ khoá phụ chạy lệnh ghim QUA may-phu.mjs thì được; không bọc thì bị chặn; đối chứng: không giữ gì thì chặn', () => {
  assert.equal(phanLoaiLenh('node /g/giu-nhip.mjs -- node /g/may-phu.mjs -- node /g/ve-sinh-ghim.mjs -- node /f/repin-lane.mjs --root . --write', BANG_BASH), 's4');
  const { d, w1, w2 } = khoHook();
  ghiJ(path.join(d, 'khoa', 'phu', 'chu.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', worktree: w1, may: 'Mini M6' });
  const boc = 'node /g/giu-nhip.mjs -- node /g/may-phu.mjs -- node /f/repin-lane.mjs --root . --slug a --write';
  const tran = 'node /g/giu-nhip.mjs -- node /f/repin-lane.mjs --root . --slug a --write';
  const vao = (cwd, command) => ({ tool_name: 'Bash', tool_input: { command, run_in_background: true }, cwd });
  assert.equal(quyet(vao(w1, boc)).ma, 0);
  const chan = quyet(vao(w1, tran));
  assert.equal(chan.ma, 2);
  assert.match(chan.loi, /khoá s4 đang trống nhưng chưa cấp cho phiên này/);
  assert.equal(quyet(vao(w2, boc)).ma, 2, 'dãy khác không mượn được khoá phụ');
  // Khoá phụ cấp cho đường nền không mở lệnh ghim.
  ghiJ(path.join(d, 'khoa', 'phu', 'chu.json'), { phien: 'P1', slug: 'a', loai: 'duong-nen', worktree: w1, may: 'Mini M6' });
  assert.equal(quyet(vao(w1, boc)).ma, 2);
});

// ── Lượt chạy trên máy phụ: đẩy, chạy, kéo về (máy phụ giả = một bản sao cục bộ, «ssh» = bash cục bộ) ─────────────
function canh({ lenhChuanBi = null, lanDb = null } = {}) {
  const kho = tam('mp-kho-');
  git(kho, 'init', '-q', '-b', 'main');
  git(kho, 'config', 'user.email', 't@t');
  git(kho, 'config', 'user.name', 't');
  fs.mkdirSync(path.join(kho, '_acceptance', 'a'), { recursive: true });
  fs.writeFileSync(path.join(kho, '_acceptance', 'a', 'run-log.jsonl'), '{"kind":"s4"}\n');
  fs.writeFileSync(path.join(kho, 'chay.mjs'), [
    "import fs from 'node:fs';",
    "fs.appendFileSync('_acceptance/a/run-log.jsonl', JSON.stringify({ kind: 'repin', o: process.cwd(), lan: process.env.DB_LANE ?? null }) + '\\n');",
    "fs.mkdirSync('.acceptance-runs/a', { recursive: true });",
    "fs.writeFileSync('.acceptance-runs/a/log.txt', 'nhat ky');",
    "fs.writeFileSync('rac-ngoai.txt', 'x');",
    "process.exit(Number(process.env.MA_THOAT ?? 0));",
  ].join('\n'));
  // Cây giả bỏ qua TERM (ci-db.sh, worker vitest): ghi pid vào `.pid/`, hai con, mọi tiến trình lờ TERM.
  fs.writeFileSync(path.join(kho, 'cay.mjs'), [
    "import fs from 'node:fs';",
    "import { spawn } from 'node:child_process';",
    "const [dir, sau] = process.argv.slice(2);",
    "process.on('SIGTERM', () => {});",
    "for (let i = 0; i < (Number(sau) > 0 ? 2 : 0); i++) spawn(process.execPath, [process.argv[1], dir, String(Number(sau) - 1)], { stdio: 'ignore' });",
    "fs.mkdirSync(dir, { recursive: true });",
    "fs.writeFileSync(`${dir}/${process.pid}`, '');",
    "setInterval(() => {}, 1000);",
  ].join('\n'));
  fs.writeFileSync(path.join(kho, '.gitignore'), '.acceptance-runs/\n');
  git(kho, 'add', '-A');
  git(kho, 'commit', '-q', '-m', 'goc');
  const w1 = path.join(tam('mp-wt-'), 'w1');
  git(kho, 'worktree', 'add', '-q', '-b', 'lan', w1);
  // Tệp chưa commit của vòng — phải sang máy phụ cùng lượt.
  fs.writeFileSync(path.join(w1, '_acceptance', 'a', 'nhap.md'), 'chua commit');
  const w2 = path.join(tam('mp-wt-'), 'w2');
  git(kho, 'worktree', 'add', '-q', '-b', 'lan2', w2);
  const mini = path.join(tam('mp-mini-'), 'kho');
  execFileSync('git', ['clone', '-q', kho, mini], { env: sachEnv() });
  const wtGoc = tam('mp-mini-wt-');
  const d = tam('mp-dot-');
  fs.mkdirSync(path.join(kho, '.acceptance-runs'), { recursive: true });
  fs.symlinkSync(d, path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  const cfg = { ...CFG_PHAT_LICH, may_phu: { ten: 'Mini Thu', ssh: 'gia', kho: mini, thu_muc_worktree: wtGoc, ...(lenhChuanBi ? { lenh_chuan_bi: lenhChuanBi } : {}) }, ...(lanDb ? { lan_db: lanDb } : {}) };
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify(cfg));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify(hangViecHai({ dot: 'thu', w1: fs.realpathSync(w1), w2: fs.realpathSync(w2) })));
  for (const t of ['khoa', 'xin']) fs.mkdirSync(path.join(d, t));
  ghiJ(path.join(d, 'khoa', 'phu', 'chu.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', worktree: fs.realpathSync(w1), may: 'Mini Thu', cap_luc: '2026-10-05T11:59:00Z', xin_luc: '2026-10-05T11:55:00Z', han_thue_den: '2026-10-05T13:00:00Z' });
  ghiJ(path.join(d, 'do-dang-chay', 'phu.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', may: 'Mini Thu', khe: 'phu', cap_luc: '2026-10-05T11:59:00Z' });
  return { kho, w1: fs.realpathSync(w1), mini, wtGoc, d };
}
// «ssh» giả: bash cục bộ với stdin là một ống máy chính giữ mở — cùng hình dạng kết nối thật (boSsh), nên đóng stdin
// là tín hiệu dừng cho dung-cay.mjs ở «máy phụ» y như qua ssh.
const ioGia = (c, { sshMa = null, dich = null, env = {}, ra = () => {} } = {}) => ({
  dich: () => dich ?? c.mini,
  ssh: (_may, kichBan) => {
    if (sshMa !== null) return { status: sshMa };
    return boSsh(spawn('bash', ['-c', kichBan], { env: { ...sachEnv(), ...env }, stdio: ['pipe', 'ignore', 'pipe'] }), { ra });
  },
  ghiRa: () => {},
});

test('MP-12 lượt máy phụ trọn vẹn: chạy đúng commit + tệp chưa commit trên worktree máy phụ, kết quả _acceptance và tạo phẩm về worktree máy chính, mã thoát giữ nguyên', async () => {
  const c = canh();
  const sha = git(c.w1, 'rev-parse', 'HEAD');
  const kq = await chayLenhNang({ cwd: c.w1, lenh: ['node', 'chay.mjs'], io: ioGia(c), nowMs: () => NOW });
  assert.equal(kq.ma, 0, JSON.stringify(kq));
  assert.equal(kq.khe, 'phu');
  const log = fs.readFileSync(path.join(c.w1, '_acceptance', 'a', 'run-log.jsonl'), 'utf8').trim().split('\n');
  assert.equal(log.length, 2);
  const chayO = JSON.parse(log[1]).o;
  assert.ok(chayO.startsWith(c.wtGoc), `chạy ở worktree máy phụ, không ở máy chính: ${chayO}`);
  assert.equal(fs.readFileSync(path.join(c.w1, '.acceptance-runs', 'a', 'log.txt'), 'utf8'), 'nhat ky');
  // Rác ngoài _acceptance không theo về; HEAD máy chính không đổi; tệp chưa commit vẫn ở đó.
  assert.equal(fs.existsSync(path.join(c.w1, 'rac-ngoai.txt')), false);
  assert.equal(git(c.w1, 'rev-parse', 'HEAD'), sha);
  assert.equal(fs.readFileSync(path.join(c.w1, '_acceptance', 'a', 'nhap.md'), 'utf8'), 'chua commit');
  // Máy phụ chạy với HEAD = đúng commit của máy chính (pin không lệch).
  const wtMini = fs.readdirSync(c.wtGoc).map((t) => path.join(c.wtGoc, t))[0];
  assert.equal(git(wtMini, 'rev-parse', 'HEAD'), sha);
  const luot = docJ(path.join(c.d, 'do-dang-chay', 'phu.json'));
  assert.equal(luot.ma, 0);
  assert.ok(Number.isFinite(luot.chang.chay_s) && Number.isFinite(luot.chang.day_s) && Number.isFinite(luot.chang.ve_s));
  assert.ok(suKien(c.d).some((e) => e.loai === 'may-phu-xong' && e.may === 'Mini Thu' && e.ma === 0));
  // Mã thoát khác 0 của lệnh giữ nguyên, không chuyển máy.
  const do1 = await chayLenhNang({ cwd: c.w1, lenh: ['bash', '-c', 'MA_THOAT=3 node chay.mjs'], io: ioGia(c), nowMs: () => NOW });
  assert.equal(do1.ma, 3);
  assert.equal(do1.khe, 'phu');
  assert.equal(fs.existsSync(path.join(c.d, 'xin', 'P1-ghim-lai.json')), false);
});

test('MP-13 máy phụ không tới (ssh 255): đánh dấu chết, nhả khoá phụ, xếp lại đơn khong_phu giữ giờ xin, chạy ở khe chính khi được cấp', async () => {
  const c = canh();
  let choGoi = 0;
  const kq = await chayLenhNang({
    cwd: c.w1,
    lenh: ['node', 'chay.mjs'],
    io: ioGia(c, { sshMa: 255 }),
    nowMs: () => NOW,
    choKhoaChinh: async ({ thuMuc, tn }) => {
      choGoi += 1;
      // Đơn đã xếp lại đúng khuôn trước khi chờ.
      const dn = docJ(path.join(thuMuc, 'xin', 'P1-ghim-lai.json'));
      assert.equal(dn.khong_phu, true);
      assert.equal(dn.luc, '2026-10-05T11:55:00Z');
      assert.equal(tn, 's4');
      return true;
    },
  });
  assert.equal(choGoi, 1);
  assert.equal(kq.khe, 'chinh');
  assert.equal(kq.ma, 0);
  // Chạy ở máy chính: run-log của worktree máy chính có dòng mới từ chính nó.
  const log = fs.readFileSync(path.join(c.w1, '_acceptance', 'a', 'run-log.jsonl'), 'utf8').trim().split('\n');
  assert.equal(JSON.parse(log.at(-1)).o, c.w1);
  assert.equal(fs.existsSync(path.join(c.d, 'khoa', 'phu')), false);
  const chet = docJ(path.join(c.d, TEP_MAY_PHU));
  assert.equal(chet.song, false);
  assert.equal(chet.den, new Date(NOW + 15 * 60_000).toISOString());
  assert.match(chet.ly_do, /ssh tới gia thoát 255/);
  const ev = suKien(c.d).find((e) => e.loai === 'may-phu-hong');
  assert.equal(ev.may, 'Mini Thu');
  assert.equal(ev.can_phan, true);
  assert.match(fs.readFileSync(path.join(c.d, 'do-dang-chay', 'phu.json'), 'utf8'), /chuyển về máy chính/);
});

test('MP-14 đẩy commit sang máy phụ hỏng: chuyển về khe chính, ssh không được gọi; lệnh có đường không dịch được cũng vậy', async () => {
  const c = canh();
  let sshGoi = 0;
  const io = { ...ioGia(c, { dich: path.join(c.mini, 'khong-co') }), ssh: () => { sshGoi += 1; return { status: 0 }; } };
  const kq = await chayLenhNang({ cwd: c.w1, lenh: ['node', 'chay.mjs'], io, nowMs: () => NOW, choKhoaChinh: async () => true });
  assert.equal(kq.khe, 'chinh');
  assert.equal(sshGoi, 0);
  assert.match(docJ(path.join(c.d, TEP_MAY_PHU)).ly_do, /đẩy commit sang Mini Thu hỏng/);

  // Lệnh có đường không dịch được: lỗi của lệnh, không của máy phụ — về khe chính mà KHÔNG đánh dấu máy phụ chết.
  const c2 = canh();
  const kq2 = await chayLenhNang({ cwd: c2.w1, lenh: ['node', '/opt/la/x.mjs'], io: ioGia(c2), nowMs: () => NOW, choKhoaChinh: async () => false });
  assert.equal(kq2.khe, 'chinh');
  assert.equal(kq2.ma, 1, 'không được cấp khoá chính thì không chạy, thoát 1');
  assert.equal(fs.existsSync(path.join(c2.d, TEP_MAY_PHU)), false);
  assert.equal(suKien(c2.d).find((e) => e.loai === 'may-phu-hong').ly_do, 'lệnh có đường không dịch được sang máy phụ: /opt/la/x.mjs');
  assert.equal(docJ(path.join(c2.d, 'xin', 'P1-ghim-lai.json')).khong_phu, true);
});

test('MP-15 lệnh chuẩn bị của máy phụ hỏng: chuyển về khe chính; đối chứng: lệnh chuẩn bị xanh thì chạy ở máy phụ', async () => {
  const hong = canh({ lenhChuanBi: 'exit 7' });
  const kq = await chayLenhNang({ cwd: hong.w1, lenh: ['node', 'chay.mjs'], io: ioGia(hong), nowMs: () => NOW, choKhoaChinh: async () => true });
  assert.equal(kq.khe, 'chinh');
  assert.match(docJ(path.join(hong.d, TEP_MAY_PHU)).ly_do, /lệnh chuẩn bị/);
  const xanh = canh({ lenhChuanBi: 'true' });
  const kq2 = await chayLenhNang({ cwd: xanh.w1, lenh: ['node', 'chay.mjs'], io: ioGia(xanh), nowMs: () => NOW });
  assert.equal(kq2.khe, 'phu');
});

test('MP-16 không giữ khoá phụ (khoá đã cấp ở khe chính): lệnh bọc chạy thẳng ở máy chính, không chạm máy phụ', async () => {
  const c = canh();
  fs.rmSync(path.join(c.d, 'khoa', 'phu'), { recursive: true, force: true });
  let sshGoi = 0;
  const kq = await chayLenhNang({ cwd: c.w1, lenh: ['node', 'chay.mjs'], io: { ...ioGia(c), ssh: () => { sshGoi += 1; return { status: 0 }; } }, nowMs: () => NOW });
  assert.equal(kq.khe, 'chinh');
  assert.equal(kq.ma, 0);
  assert.equal(sshGoi, 0);
});

test('MP-17 nha ghim-lai nhả khoá phụ khi dãy giữ khoá phụ; rut thấy khoá phụ đã cấp', () => {
  const { d, w1 } = khoHook();
  ghiJ(path.join(d, 'khoa', 'phu', 'chu.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', worktree: w1, may: 'Mini M6' });
  const cli = (...a) => spawnSync(process.execPath, [path.join(GOI, 'scripts', 'dieu-phoi.mjs'), ...a], { cwd: w1, env: sachEnv(), encoding: 'utf8' });
  const rut = cli('rut', 'ghim-lai');
  assert.equal(rut.status, 1);
  assert.match(rut.stderr, /khoá phu đã cấp cho P1 — nhả lượt bằng: nha ghim-lai/);
  const r = cli('nha', 'ghim-lai');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /nha: đã nhả phu \(loại ghim-lai\)/);
  assert.equal(fs.existsSync(path.join(d, 'khoa', 'phu')), false);
  // Đối chứng: không giữ gì → hành vi cũ.
  assert.match(cli('nha', 'ghim-lai').stdout, /nha: khoá s4 không có — không làm gì/);
  // `xin` in lệnh chờ hai khoá khi đợt có máy phụ.
  const xin = cli('xin', 'duong-nen', '--slug', 'a');
  assert.equal(xin.status, 0, xin.stderr);
  assert.match(xin.stdout, /khoa\/duong-nen\/chu\.json >\/dev\/null 2>&1 \|\| jq -e '\.phien=="P1"' \S+khoa\/phu\/chu\.json/);
});

// ── Dừng lượt và lane DB (bài học 09/12: ci-db.sh và worker vitest lờ TERM, giữ lane Postgres sau khi lượt dừng) ───────
const pidCua = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).map(Number).filter(Boolean) : []);
const song = (pid) => {
  try {
    return !execFileSync('ps', ['-o', 'stat=', '-p', String(pid)], { encoding: 'utf8' }).trim().startsWith('Z');
  } catch {
    return false;
  }
};
async function choDu(dir, n, ms = 15_000) {
  for (let t = 0; t < ms && pidCua(dir).length < n; t += 25) await new Promise((r) => setTimeout(r, 25));
  assert.equal(pidCua(dir).length, n, `cây giả chưa dựng đủ ${n} tiến trình ở ${dir}`);
  return pidCua(dir);
}
const giet = (dir) => {
  for (const p of pidCua(dir)) {
    try {
      process.kill(p, 'SIGKILL');
    } catch {}
  }
};
// Lệnh lane giả ghi nơi nó chạy ($PWD): máy phụ hay máy chính.
const lanGia = (log) => ({ len: `echo "len $DB_LANE $DB_PORT $PWD" >> ${log}`, xuong: `echo "xuong $DB_LANE $DB_PORT $PWD" >> ${log}` });
const dongSo = (log) => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n') : []);
const wtMayPhu = (c) => path.join(c.wtGoc, 'may-phu-kho');
const AN_HAN_PHU = { DIEU_PHOI_AN_HAN_MS: '300' };

test('MP-18 dừng lượt đang chạy trên máy phụ: đóng chính kết nối ssh → máy phụ dừng cả cây lờ TERM, hạ lane, báo về; không chuyển máy', async () => {
  const log = path.join(tam(), 'lane.log');
  const c = canh({ lanDb: lanGia(log) });
  const W = wtMayPhu(c);
  const ac = new AbortController();
  let choGoi = 0;
  const chay = chayLenhNang({
    cwd: c.w1,
    lenh: ['node', 'cay.mjs', '.pid', '1'],
    db: 'c2:5602',
    signal: ac.signal,
    io: ioGia(c, { env: AN_HAN_PHU }),
    nowMs: () => NOW,
    choKhoaChinh: async () => {
      choGoi += 1;
      return true;
    },
  });
  const dir = path.join(W, '.pid');
  try {
    const pids = await choDu(dir, 3);
    ac.abort();
    assert.deepEqual(await chay, { ma: 143, khe: 'phu' });
    assert.deepEqual(pids.filter(song), [], 'không còn tiến trình nào của cây trên máy phụ');
    assert.deepEqual(dongSo(log), [`len c2 5602 ${W}`, `xuong c2 5602 ${W}`], 'lane dựng và hạ ở máy phụ');
    const ev = suKien(c.d).find((e) => e.loai === 'may-phu-dung');
    assert.equal(ev.may, 'Mini Thu');
    assert.equal(ev.xac_minh, true);
    assert.equal(ev.ly_do, 'stdin đóng (kết nối của máy chính đóng)');
    // TERM tới ba tiến trình của cây giả, cộng `sh -c` khi sh của máy không exec lệnh cuối (dash trên Linux) —
    // sh ấy thoát vì TERM. KILL đúng ba: ba tiến trình của cây giả lờ TERM.
    assert.ok(ev.term >= 3 && ev.term <= 4, `term ${ev.term}`);
    assert.equal(ev.kill, 3, 'ba tiến trình lờ TERM của cây giả phải nhận KILL');
    assert.deepEqual(ev.con_lai, []);
    assert.equal(ev.lan.xuong, 0);
    assert.equal(ev.can_phan, false);
    // Dừng không phải hỏng: không chuyển máy, không đánh dấu máy phụ chết, không xếp lại đơn.
    assert.equal(choGoi, 0);
    assert.equal(fs.existsSync(path.join(c.d, TEP_MAY_PHU)), false);
    assert.equal(fs.existsSync(path.join(c.d, 'xin', 'P1-ghim-lai.json')), false);
  } finally {
    giet(dir);
  }
});

test('MP-19 lượt mang lane tự dựng lane ở máy chạy nó: máy phụ dựng rồi hạ; dựng hỏng ở máy phụ → về máy chính và máy chính TỰ dựng lane của nó', async () => {
  const log = path.join(tam(), 'lane.log');
  const c = canh({ lanDb: lanGia(log) });
  const W = wtMayPhu(c);
  const kq = await chayLenhNang({ cwd: c.w1, lenh: ['node', 'chay.mjs'], db: 'c2:5602', io: ioGia(c), nowMs: () => NOW });
  assert.deepEqual(kq, { ma: 0, khe: 'phu' });
  const dong = JSON.parse(fs.readFileSync(path.join(c.w1, '_acceptance', 'a', 'run-log.jsonl'), 'utf8').trim().split('\n').at(-1));
  assert.equal(dong.lan, 'c2', 'lệnh nặng thấy DB_LANE của lượt');
  assert.equal(dong.o, W);
  assert.deepEqual(dongSo(log), [`len c2 5602 ${W}`, `xuong c2 5602 ${W}`]);

  // Dựng lane hỏng CHỈ ở máy phụ (tệp đánh dấu do lệnh chuẩn bị của máy phụ tạo).
  const log2 = path.join(tam(), 'lane.log');
  const hong = canh({ lenhChuanBi: 'touch .lan-hong', lanDb: { len: `[ ! -e .lan-hong ] || exit 5; echo "len $DB_LANE $PWD" >> ${log2}`, xuong: `echo "xuong $DB_LANE $PWD" >> ${log2}` } });
  const W2 = wtMayPhu(hong);
  const kq2 = await chayLenhNang({ cwd: hong.w1, lenh: ['node', 'chay.mjs'], db: 'c2:5602', io: ioGia(hong), nowMs: () => NOW, choKhoaChinh: async () => true });
  assert.deepEqual(kq2, { ma: 0, khe: 'chinh' });
  assert.match(docJ(path.join(hong.d, TEP_MAY_PHU)).ly_do, /^không dựng được lane c2:5602 trên máy phụ$/);
  assert.deepEqual(dongSo(log2), [`xuong c2 ${W2}`, `len c2 ${hong.w1}`, `xuong c2 ${hong.w1}`], 'máy phụ hạ lane đã thử; máy chính dựng lane của chính nó');
  const dong2 = JSON.parse(fs.readFileSync(path.join(hong.w1, '_acceptance', 'a', 'run-log.jsonl'), 'utf8').trim().split('\n').at(-1));
  assert.deepEqual([dong2.o, dong2.lan], [hong.w1, 'c2']);
});

test('MP-20 lượt trước còn sống trên máy phụ (kết nối đứt mà máy phụ chưa thấy): lượt kế dừng nó — cây và lane — TRƯỚC khi đặt lại worktree', async () => {
  const log = path.join(tam(), 'lane.log');
  const c = canh({ lanDb: lanGia(log) });
  assert.equal((await chayLenhNang({ cwd: c.w1, lenh: ['node', 'chay.mjs'], io: ioGia(c), nowMs: () => NOW })).ma, 0, 'lượt đầu dựng worktree máy phụ');
  const W = wtMayPhu(c);
  const L = lanGia(log);
  const dir = path.join(tam(), 'pid');
  // Lượt cũ: stdin là một ống còn mở — máy phụ chưa thấy kết nối đóng.
  const cu = spawn(process.execPath, [path.join(GOI, 'scripts', 'dung-cay.mjs'), '--theo-stdin', '--pid-tep', `${W}.pid`, '--db', 'c2:5602', '--len', L.len, '--xuong', L.xuong, '--', process.execPath, path.join(W, 'cay.mjs'), dir, '1'], {
    cwd: W,
    env: { ...sachEnv(), ...AN_HAN_PHU },
    stdio: ['pipe', 'ignore', 'ignore'],
  });
  const cuHet = new Promise((r) => cu.on('exit', (m) => r(m)));
  try {
    const pids = await choDu(dir, 3);
    const kq = await chayLenhNang({ cwd: c.w1, lenh: ['node', 'chay.mjs'], db: 'c2:5602', io: ioGia(c, { env: AN_HAN_PHU }), nowMs: () => NOW });
    assert.deepEqual(kq, { ma: 0, khe: 'phu' });
    assert.equal(await cuHet, 143);
    assert.deepEqual(pids.filter(song), []);
    assert.deepEqual(dongSo(log), [`len c2 5602 ${W}`, `xuong c2 5602 ${W}`, `len c2 5602 ${W}`, `xuong c2 5602 ${W}`], 'lượt cũ hạ lane trước khi lượt mới dựng lại');
  } finally {
    cu.stdin.end();
    giet(dir);
  }
});

test('MP-21 lượt ở máy chính qua may-phu: dừng cả cây và hạ lane ở máy chính; --db sai hay đợt không khai lan_db thì không chạy gì', async () => {
  const log = path.join(tam(), 'lane.log');
  const c = canh({ lanDb: lanGia(log) });
  fs.rmSync(path.join(c.d, 'khoa', 'phu'), { recursive: true, force: true });
  const ac = new AbortController();
  const chay = chayLenhNang({ cwd: c.w1, lenh: ['node', 'cay.mjs', '.pid', '1'], db: 'c2:5602', signal: ac.signal, io: ioGia(c), nowMs: () => NOW, anHanMs: 300 });
  const dir = path.join(c.w1, '.pid');
  try {
    const pids = await choDu(dir, 3);
    ac.abort();
    assert.deepEqual(await chay, { ma: 143, khe: 'chinh' });
    assert.deepEqual(pids.filter(song), []);
    assert.deepEqual(dongSo(log), [`len c2 5602 ${c.w1}`, `xuong c2 5602 ${c.w1}`]);
  } finally {
    giet(dir);
  }
  const khong = canh();
  fs.rmSync(path.join(khong.d, 'khoa', 'phu'), { recursive: true, force: true });
  const dau = path.join(khong.w1, 'da-chay');
  const lenh = ['bash', '-c', 'touch da-chay'];
  assert.deepEqual(await chayLenhNang({ cwd: khong.w1, lenh, db: 'c2:5602', io: ioGia(khong), nowMs: () => NOW }), { ma: 2, khe: null, loi: 'lượt mang --db mà dieu-phoi.config.json của đợt không khai lan_db {len, xuong}' });
  assert.deepEqual(await chayLenhNang({ cwd: c.w1, lenh, db: 'c2', io: ioGia(c), nowMs: () => NOW }), { ma: 2, khe: null, loi: '--db phải có dạng <lane>:<cổng> (nhận «c2»)' });
  assert.equal(fs.existsSync(dau), false);
  // Đối chứng: không --db thì chạy.
  assert.equal((await chayLenhNang({ cwd: khong.w1, lenh, io: ioGia(khong), nowMs: () => NOW })).ma, 0);
  assert.equal(fs.existsSync(path.join(khong.w1, 'da-chay')), true);
});

test('MP-22 hook nhận lệnh bọc mang --db: giu-nhip --db và may-phu --db vẫn là lệnh đã bọc; đối chứng: không bọc thì vẫn chặn', () => {
  const { d, w1 } = khoHook();
  const vao = (command) => ({ tool_name: 'Bash', tool_input: { command, run_in_background: true }, cwd: w1 });
  ghiJ(path.join(d, 'khoa', 'phu', 'chu.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', worktree: w1, may: 'Mini M6' });
  const boc = 'node /g/giu-nhip.mjs -- node /g/may-phu.mjs --db c2:5602 -- node /f/repin-lane.mjs --root . --slug a --write';
  assert.equal(phanLoaiLenh(boc, BANG_BASH), 's4');
  assert.equal(quyet(vao(boc)).ma, 0);
  assert.equal(quyet(vao('node /g/giu-nhip.mjs -- node /f/repin-lane.mjs --root . --slug a --write')).ma, 2);
  fs.rmSync(path.join(d, 'khoa', 'phu'), { recursive: true });
  ghiJ(path.join(d, 'khoa', 's4', 'chu.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', worktree: w1 });
  const nen = 'node /g/giu-nhip.mjs --db c2:5602 -- node /f/repin-lane.mjs --root . --slug a --write';
  assert.equal(phanLoaiLenh(nen, BANG_BASH), 's4');
  assert.equal(quyet(vao(nen)).ma, 0);
  const tran = quyet(vao('node /f/repin-lane.mjs --root . --slug a --write'));
  assert.equal(tran.ma, 2);
  assert.match(tran.loi, /lệnh nền giữ khoá s4 phải chạy qua giu-nhip/);
});
