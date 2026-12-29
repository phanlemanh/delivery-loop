// Hạt giống 2026-12-08-hat-giong-ghim-ngay-truoc-gop: hàng đã ký chỉ ghim lại khi đứng đầu hàng gộp. Ca GD-<n>.
// Mỗi ca chặn có đối chứng dương: cùng đơn, khoá cấu hình tắt (hoặc dãy là đầu hàng) thì được cấp — để «không cấp» không
// lẫn với «bộ phát lịch không chạy». Thông điệp ghim đúng chữ.
//   node --test tests/dieu-phoi/loi/ghim-dau-hang.test.mjs
await import('../../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { capLuot, dauHangGop, xepHang, xetGhimDauHang, xetXinGhimLai } from '../../../plugins/dispatch/scripts/lich.mjs';
import { motNhip } from '../../../plugins/dispatch/scripts/phat-lich.mjs';
import { kiemCauHinh } from '../../../plugins/dispatch/scripts/hinh-dang.mjs';
import { BANG_BASH, phanLoaiLenh } from '../../../plugins/dispatch/scripts/phan-loai-s4.mjs';
import { CFG_PHAT_LICH, hangViecHai } from './mau-thu.mjs';

const GOI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'plugins', 'dispatch');
const HV = {
  day: [{ id: 'P1' }, { id: 'P2' }, { id: 'P3' }],
  hang: [
    { ma: 'A', slug: 'a', day: 'P1', moc: '2026-10-12', uu_tien: 1 },
    { ma: 'B', slug: 'b', day: 'P2', moc: '2026-10-14', uu_tien: 1 },
    { ma: 'C', slug: 'c', day: 'P3', moc: '2026-10-10', uu_tien: 1 },
  ],
};
const don = (phien, slug, loai, luc, them = {}) => ({ phien, slug, loai, luc, worktree: `/w/${phien}`, ...them });
const TRONG = { s4: null, 'duong-nen': null, merge: null };
const capCho = (kq) => kq.map((c) => [c.taiNguyen, c.don.phien, c.don.loai]);

test('GD-1 dauHangGop: dãy giữ khoá merge là đầu hàng; không ai giữ thì đơn merge đứng trước theo thứ tự cấp', () => {
  const donXin = [don('P2', 'b', 'merge', '2026-10-05T01:00:00Z'), don('P1', 'a', 'merge', '2026-10-05T02:00:00Z')];
  assert.equal(dauHangGop({ dangGiu: { ...TRONG, merge: { phien: 'P3' } }, donXin, hangViec: HV }), 'P3');
  // Mốc của A (12/10) sớm hơn B (14/10) → P1 đứng trước dù xin sau.
  assert.equal(dauHangGop({ dangGiu: TRONG, donXin, hangViec: HV }), 'P1');
  // Thứ tự giám sát xếp thắng mốc.
  assert.equal(dauHangGop({ dangGiu: TRONG, donXin, hangViec: HV, thuTu: ['P2', 'P1'] }), 'P2');
  assert.equal(dauHangGop({ dangGiu: TRONG, donXin: [don('P1', 'a', 's4', 't')], hangViec: HV }), null);
});

test('GD-2 hàng không ở đầu hàng gộp xin ghim thì bị từ chối; đối chứng: khoá tắt thì được cấp như cũ', () => {
  const donXin = [don('P1', 'a', 'merge', '2026-10-05T01:00:00Z'), don('P2', 'b', 'ghim-lai', '2026-10-05T01:05:00Z'), don('P2', 'b', 'merge', '2026-10-05T01:06:00Z')];
  const dangGiu = { ...TRONG, merge: { phien: 'P1' } };
  const bat = capLuot({ donXin, dangGiu, giamTai: false, hangViec: HV, ghimDauHang: true });
  assert.deepEqual(capCho(bat), [], 'P2 chưa đứng đầu hàng gộp — không được khoá s4');
  const tat = capLuot({ donXin, dangGiu, giamTai: false, hangViec: HV });
  assert.deepEqual(capCho(tat), [['s4', 'P2', 'ghim-lai']], 'khoá tắt — luật cũ cấp P2');
});

test('GD-3 dãy đang giữ merge được ghim, và đứng trước đơn s4 dù không khai --mo-merge', () => {
  const donXin = [don('P3', 'c', 's4', '2026-10-05T00:00:00Z'), don('P1', 'a', 'ghim-lai', '2026-10-05T03:00:00Z')];
  const kq = capLuot({ donXin, dangGiu: { ...TRONG, merge: { phien: 'P1' } }, giamTai: false, hangViec: HV, ghimDauHang: true });
  assert.deepEqual(capCho(kq), [['s4', 'P1', 'ghim-lai']]);
  const thuTu = xepHang(donXin, HV, null, { dauHang: 'P1' });
  assert.equal(thuTu[0].phien, 'P1');
});

test('GD-4 không ai giữ merge: đầu hàng nhận cả merge lẫn ghim trong một nhịp; dãy sau chỉ chờ', () => {
  const donXin = [
    don('P1', 'a', 'merge', '2026-10-05T01:00:00Z'),
    don('P1', 'a', 'ghim-lai', '2026-10-05T01:00:30Z'),
    don('P2', 'b', 'merge', '2026-10-05T00:59:00Z'),
    don('P2', 'b', 'ghim-lai', '2026-10-05T00:59:30Z'),
  ];
  const kq = capLuot({ donXin, dangGiu: TRONG, giamTai: false, hangViec: HV, ghimDauHang: true });
  assert.deepEqual(capCho(kq).sort(), [['merge', 'P1', 'merge'], ['s4', 'P1', 'ghim-lai']]);
});

test('GD-5 ghim lại hồ sơ đã gộp không bị chặn (cố ý, phat-lich.mjs slugVuaGop)', () => {
  const kq = capLuot({ donXin: [don('P2', 'b', 'ghim-lai', 't')], dangGiu: TRONG, giamTai: false, hangViec: HV, ghimDauHang: true, daGop: new Set(['b']) });
  assert.deepEqual(capCho(kq), [['s4', 'P2', 'ghim-lai']]);
});

test('GD-6 lý do một dòng: gọi tên đầu hàng, hoặc bảo xin merge trước', () => {
  const cho = xetGhimDauHang({ don: don('P2', 'b', 'ghim-lai', 't'), dauHang: 'P1' });
  assert.deepEqual(cho, { duoc: false, ly_do: 'chưa đứng đầu hàng gộp (đầu hàng: P1) — ghim lại chỉ cấp ngay trước lượt gộp' });
  const ngoai = xetGhimDauHang({ don: don('P2', 'b', 'ghim-lai', 't'), dauHang: null });
  assert.deepEqual(ngoai, { duoc: false, ly_do: 'chưa vào hàng gộp — xin merge trước; ghim lại chỉ cấp ngay trước lượt gộp' });
  assert.deepEqual(xetGhimDauHang({ don: don('P1', 'a', 'ghim-lai', 't'), dauHang: 'P1' }), { duoc: true, ly_do: null });
  assert.deepEqual(xetGhimDauHang({ don: don('P2', 'b', 's4', 't'), dauHang: 'P1' }), { duoc: true, ly_do: null });
  for (const r of [cho, ngoai]) assert.ok(!r.ly_do.includes('\n'));
});

test('GD-7 xetXinGhimLai: không giữ merge, không có đơn merge → từ chối; có đơn mà chưa tới lượt → nhận kèm dòng chờ', () => {
  const donXin = [don('P1', 'a', 'merge', '2026-10-05T01:00:00Z'), don('P2', 'b', 'merge', '2026-10-05T02:00:00Z')];
  const tuChoi = xetXinGhimLai({ phien: 'P3', dangGiu: TRONG, donXin, hangViec: HV });
  assert.equal(tuChoi.duoc, false);
  assert.equal(tuChoi.ly_do, 'xin: ghim-lai chỉ cấp cho dãy đứng đầu hàng gộp — P3 không giữ khoá merge và chưa có đơn merge; xin merge trước, ghim khi tới lượt gộp');
  const cho = xetXinGhimLai({ phien: 'P2', dangGiu: TRONG, donXin, hangViec: HV });
  assert.deepEqual(cho, { duoc: true, ly_do: 'chờ: chưa đứng đầu hàng gộp (đầu hàng: P1) — đơn ghim được cấp khi P2 tới lượt gộp' });
  assert.deepEqual(xetXinGhimLai({ phien: 'P1', dangGiu: TRONG, donXin, hangViec: HV }), { duoc: true, ly_do: null });
  assert.deepEqual(xetXinGhimLai({ phien: 'P3', dangGiu: { ...TRONG, merge: { phien: 'P3' } }, donXin, hangViec: HV }), { duoc: true, ly_do: null });
});

test('GD-8 cấu hình: ghim_lai_chi_dau_hang_gop nhận true/false, từ chối kiểu khác; bản mẫu không khai (vắng = tắt)', () => {
  assert.doesNotThrow(() => kiemCauHinh({ ...CFG_PHAT_LICH, ghim_lai_chi_dau_hang_gop: true }));
  assert.doesNotThrow(() => kiemCauHinh({ ...CFG_PHAT_LICH, ghim_lai_chi_dau_hang_gop: false }));
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, ghim_lai_chi_dau_hang_gop: 'co' }), /ghim_lai_chi_dau_hang_gop phải là true\/false/);
  const mau = JSON.parse(fs.readFileSync(path.join(GOI, 'scripts', 'mau', 'dieu-phoi.config.json'), 'utf8'));
  // Bật là lựa chọn của từng kho trong gói đợt — bản mẫu không đổi mặc định cho mọi kho (CLAUDE.md, «cân trên MỌI kho»).
  assert.equal(Object.hasOwn(mau, 'ghim_lai_chi_dau_hang_gop'), false);
  assert.doesNotThrow(() => kiemCauHinh(mau));
});

// ── Bộ phát lịch chạy thật một nhịp ─────────────────────────────────────────────────────────────────────────────
const tam = () => fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'gd-')));
const NOW = Date.parse('2026-10-05T12:00:00Z');
function dot(cfg) {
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
const ghi = (p, du) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(du));
};
const docKhoa = (d, tn) => {
  try {
    return JSON.parse(fs.readFileSync(path.join(d, 'khoa', tn, 'chu.json'), 'utf8'));
  } catch {
    return null;
  }
};

async function nhipVoi(cfg) {
  const { d, w1, w2, io } = dot(cfg);
  ghi(path.join(d, 'khoa', 'merge', 'chu.json'), { phien: 'P1', slug: 'a', loai: 'merge', worktree: w1, cap_luc: '2026-10-05T11:50:00Z', han_thue_den: '2026-10-05T13:50:00Z' });
  fs.writeFileSync(path.join(d, 'khoa', 'merge', 'nhip'), new Date(NOW).toISOString());
  ghi(path.join(d, 'xin', 'P2-ghim-lai.json'), { phien: 'P2', slug: 'b', loai: 'ghim-lai', luc: '2026-10-05T11:55:00Z', worktree: w2 });
  await motNhip(d, io);
  return { d, w1, io };
}

test('GD-9 một nhịp thật: P2 không đầu hàng thì không có khoá s4, hàng chờ nói lý do một dòng; đối chứng: khoá tắt cấp P2', async () => {
  const bat = await nhipVoi({ ...CFG_PHAT_LICH, ghim_lai_chi_dau_hang_gop: true });
  assert.equal(docKhoa(bat.d, 's4'), null);
  const tt = JSON.parse(fs.readFileSync(path.join(bat.d, 'trang-thai.json'), 'utf8'));
  const cho = tt.hang_cho.find((h) => h.phien === 'P2' && h.loai === 'ghim-lai');
  assert.equal(cho.cho, 'chưa đứng đầu hàng gộp (đầu hàng: P1) — ghim lại chỉ cấp ngay trước lượt gộp');
  const sk = fs.readFileSync(path.join(bat.d, 'su-kien.jsonl'), 'utf8').trim().split('\n').map((x) => JSON.parse(x));
  assert.ok(sk.some((e) => e.loai === 'thieu-cho' && e.phien === 'P2' && e.don === 'ghim-lai' && e.ly_do === cho.cho));
  // P1 (đang giữ merge) xin ghim → nhịp sau cấp.
  ghi(path.join(bat.d, 'xin', 'P1-ghim-lai.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', luc: '2026-10-05T11:58:00Z', worktree: bat.w1 });
  await motNhip(bat.d, bat.io);
  assert.equal(docKhoa(bat.d, 's4')?.phien, 'P1');

  const tat = await nhipVoi(CFG_PHAT_LICH);
  assert.equal(docKhoa(tat.d, 's4')?.phien, 'P2', 'khoá vắng — luật cũ cấp P2');
});

// ── Lệnh `xin ghim-lai` thật ────────────────────────────────────────────────────────────────────────────────────
const sachEnv = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT'));
function khoXin(cfgThem) {
  const kho = tam();
  execFileSync('git', ['init', '-q', '-b', 'main'], { cwd: kho, env: sachEnv() });
  const d = tam();
  const w1 = path.join(kho, 'w1');
  const w2 = path.join(kho, 'w2');
  fs.mkdirSync(w1);
  fs.mkdirSync(w2);
  fs.mkdirSync(path.join(kho, '.acceptance-runs'));
  fs.symlinkSync(d, path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify({ ...CFG_PHAT_LICH, ...cfgThem }));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify(hangViecHai({ dot: 'thu', w1, w2 })));
  for (const t of ['khoa', 'xin']) fs.mkdirSync(path.join(d, t));
  return { d, w1, w2 };
}
const xinCli = (cwd, ...a) => spawnSync(process.execPath, [path.join(GOI, 'scripts', 'dieu-phoi.mjs'), 'xin', ...a], { cwd, env: sachEnv(), encoding: 'utf8' });

test('GD-10 CLI: xin ghim-lai khi chưa vào hàng gộp → thoát 1, không ghi đơn; đối chứng: khoá tắt thì ghi đơn', () => {
  const bat = khoXin({ ghim_lai_chi_dau_hang_gop: true });
  const r = xinCli(bat.w2, 'ghim-lai', '--slug', 'b');
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stderr, /xin: ghim-lai chỉ cấp cho dãy đứng đầu hàng gộp — P2 không giữ khoá merge và chưa có đơn merge; xin merge trước, ghim khi tới lượt gộp/);
  assert.equal(fs.existsSync(path.join(bat.d, 'xin', 'P2-ghim-lai.json')), false);
  // Có đơn merge, P1 đứng trước (mốc sớm hơn) → đơn được ghi, lệnh in dòng chờ.
  assert.equal(xinCli(bat.w1, 'merge', '--slug', 'a').status, 0);
  assert.equal(xinCli(bat.w2, 'merge', '--slug', 'b').status, 0);
  const cho = xinCli(bat.w2, 'ghim-lai', '--slug', 'b');
  assert.equal(cho.status, 0, cho.stderr);
  assert.match(cho.stdout, /chờ: chưa đứng đầu hàng gộp \(đầu hàng: P1\) — đơn ghim được cấp khi P2 tới lượt gộp/);
  assert.equal(fs.existsSync(path.join(bat.d, 'xin', 'P2-ghim-lai.json')), true);

  const tat = khoXin({});
  const r2 = xinCli(tat.w2, 'ghim-lai', '--slug', 'b');
  assert.equal(r2.status, 0, r2.stderr);
  assert.equal(fs.existsSync(path.join(tat.d, 'xin', 'P2-ghim-lai.json')), true);
});

test('GD-11 hook vẫn nhận ra lệnh ghim khi bọc qua ve-sinh-ghim (không thì khoá s4 mất răng)', () => {
  assert.equal(phanLoaiLenh('node /g/giu-nhip.mjs -- node /g/ve-sinh-ghim.mjs -- node /f/repin-lane.mjs --root . --slug a --write', BANG_BASH), 's4');
  assert.equal(phanLoaiLenh('node /g/ve-sinh-ghim.mjs -- node /f/repin-lane.mjs --root .', BANG_BASH), 's4');
  // Đặc hiệu: bọc một lệnh không giữ tài nguyên thì vẫn không phải s4.
  assert.equal(phanLoaiLenh('node /g/ve-sinh-ghim.mjs -- node /x/khac.mjs', BANG_BASH), null);
});
