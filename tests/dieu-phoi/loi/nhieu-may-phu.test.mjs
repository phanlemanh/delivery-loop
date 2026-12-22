// Hạt giống 2026-12-19-hat-giong-nhieu-may-phu-va-s4-tren-may-phu: (b) khai NHIỀU máy chấm phụ, mỗi máy một khe;
// (a) đơn `s4` lên khe phụ khi máy khai nhận `s4` — lượt chấm vẫn ở phiên máy chính, bộ suite nặng chạy ở máy phụ.
// Ca NMP-<n> (nhiều máy) và S4P-<n> (s4 trên máy phụ). Mỗi ca «không cấp / không chạy» có đối chứng dương ngay trong ca:
// cùng đơn, cấu hình cũ (một object, không `loai`) thì đi đường cũ. Thông điệp ghim đúng chữ.
//   node --test tests/dieu-phoi/loi/nhieu-may-phu.test.mjs
await import('../../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { capLuot, CAC_KHE_PHU, lenhChoKhoa } from '../../../plugins/dispatch/scripts/lich.mjs';
import { CAC_TAI_NGUYEN, motNhip } from '../../../plugins/dispatch/scripts/phat-lich.mjs';
import { kiemCauHinh } from '../../../plugins/dispatch/scripts/hinh-dang.mjs';
import { docChuMay, khoaMayPhu } from '../../../plugins/dispatch/scripts/may.mjs';
import { boSsh, chayLenhNang, dichLenh, docCacMayPhu, docMayPhu, songMayPhu, tepSongMayPhu, TEP_MAY_PHU } from '../../../plugins/dispatch/scripts/may-phu.mjs';
import { quyet } from '../../../plugins/dispatch/scripts/hook-chan-s4.mjs';
import { ngucanhTho } from '../../../plugins/dispatch/scripts/tho.mjs';
import { CFG_PHAT_LICH, hangViecHai } from './mau-thu.mjs';

const GOI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'plugins', 'dispatch');
const tam = (t = 'nmp-') => fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), t)));
process.env.DIEU_PHOI_MAY_DIR = tam('nmp-may-');

const M1 = { ten: 'Mini M6', ssh: 'mini', kho: '/Users/x/dev/kho' };
const M2 = { ten: 'Mini M6-01', ssh: 'm6-01', kho: '/Users/x/dev/kho' };
const HV = { day: [{ id: 'P1' }, { id: 'P2' }, { id: 'P3' }], hang: [] };
const don = (phien, slug, loai, luc, them = {}) => ({ phien, slug, loai, luc, worktree: `/w/${phien}`, ...them });
const TRONG = Object.fromEntries(['s4', 'duong-nen', 'merge', ...CAC_KHE_PHU].map((k) => [k, null]));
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
const ghiJ = (p, du) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(du));
};
const suKien = (d) => (fs.existsSync(path.join(d, 'su-kien.jsonl')) ? fs.readFileSync(path.join(d, 'su-kien.jsonl'), 'utf8').trim().split('\n').map((x) => JSON.parse(x)) : []);

// ── Cấu hình ──────────────────────────────────────────────────────────────────────────────────────────────────────
test('NMP-1 cấu hình: danh sách máy được nhận, mỗi máy một khe (phu, phu-2…); một object vẫn nhận như cũ; danh sách sai bị từ chối đúng chữ', () => {
  assert.deepEqual(CAC_KHE_PHU, ['phu', 'phu-2', 'phu-3', 'phu-4']);
  assert.doesNotThrow(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: [M1, { ...M2, loai: ['ghim-lai', 'duong-nen', 's4'] }] }));
  const ds = docCacMayPhu({ may_phu: [M1, { ...M2, loai: ['s4'] }] });
  assert.deepEqual(ds.map((m) => [m.ten, m.khe, m.loai]), [['Mini M6', 'phu', ['ghim-lai', 'duong-nen']], ['Mini M6-01', 'phu-2', ['s4']]]);
  // Tương thích ngược: một object → một máy ở khe `phu`, loại mặc định; docMayPhu cũ trả đúng khuôn cũ.
  assert.deepEqual(docCacMayPhu({ may_phu: M1 }).map((m) => [m.ten, m.khe, m.loai]), [['Mini M6', 'phu', ['ghim-lai', 'duong-nen']]]);
  assert.deepEqual(docMayPhu({ may_phu: M1 }), { ten: 'Mini M6', ssh: 'mini', kho: '/Users/x/dev/kho', thuMucWorktree: '~/dev/worktrees.noindex', lenhChuanBi: null, chetPhut: 15 });
  assert.deepEqual(docCacMayPhu({}), []);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: [] }), /may_phu phải là object \{ten, ssh, kho\} hoặc danh sách 1–4 máy/);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: [M1, M1] }), /may_phu\[1\]\.ten «Mini M6» bị trùng/);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: [M1, M2, { ...M1, ten: 'c' }, { ...M1, ten: 'd' }, { ...M1, ten: 'e' }] }), /danh sách 1–4 máy/);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: [M1, { ...M2, ssh: '-x' }] }), /may_phu\[1\]\.ssh không được bắt đầu bằng «-» hay chứa dấu cách/);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: [{ ...M1, loai: ['merge'] }] }), /may_phu\[0\]\.loai chỉ nhận ghim-lai, duong-nen, s4/);
  // Đối chứng: lỗi của dạng một object giữ đúng chữ cũ (không tiền tố chỉ số).
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, may_phu: { ...M1, ssh: '-x' } }), /^Error: dieu-phoi\.config\.json: may_phu\.ssh không được/);
});

// ── Chọn khe ──────────────────────────────────────────────────────────────────────────────────────────────────────
const PHU2 = [{ khe: 'phu', ranh: true, loai: ['ghim-lai', 'duong-nen'] }, { khe: 'phu-2', ranh: true, loai: ['ghim-lai', 'duong-nen'] }];

test('NMP-2 hai máy phụ rảnh: hai đơn ghim lên hai khe phụ, đơn thứ ba về khe chính; máy chết bị bỏ qua; dạng {ranh} cũ y như trước', () => {
  const donXin = [don('P1', 'a', 'ghim-lai', 't1'), don('P2', 'b', 'duong-nen', 't2'), don('P3', 'c', 'ghim-lai', 't3')];
  assert.deepEqual(capCho(capLuot({ donXin, dangGiu: TRONG, giamTai: false, hangViec: HV, phu: PHU2 })), [['phu', 'P1', 'ghim-lai'], ['phu-2', 'P2', 'duong-nen'], ['s4', 'P3', 'ghim-lai']]);
  const chet1 = [{ ...PHU2[0], ranh: false }, PHU2[1]];
  assert.deepEqual(capCho(capLuot({ donXin: donXin.slice(0, 1), dangGiu: TRONG, giamTai: false, hangViec: HV, phu: chet1 })), [['phu-2', 'P1', 'ghim-lai']]);
  assert.deepEqual(capCho(capLuot({ donXin: donXin.slice(0, 1), dangGiu: { ...TRONG, phu: { phien: 'P9' } }, giamTai: false, hangViec: HV, phu: PHU2 })), [['phu-2', 'P1', 'ghim-lai']], 'khe phụ đầu bận → khe phụ sau');
  // Đối chứng dạng cũ: {ranh: true} = một máy ở khe `phu`.
  assert.deepEqual(capCho(capLuot({ donXin: donXin.slice(0, 2), dangGiu: TRONG, giamTai: false, hangViec: HV, phu: { ranh: true } })), [['phu', 'P1', 'ghim-lai'], ['duong-nen', 'P2', 'duong-nen']]);
});

test('NMP-3 lệnh chờ: chờ khoá chính hoặc MỌI khe phụ nhận loại ấy; phu:true cũ đúng dòng cũ', () => {
  assert.equal(lenhChoKhoa('/d', 'P1', 'ghim-lai', { phu: ['phu', 'phu-2'] }), `until jq -e '.phien=="P1"' /d/khoa/s4/chu.json >/dev/null 2>&1 || jq -e '.phien=="P1"' /d/khoa/phu/chu.json >/dev/null 2>&1 || jq -e '.phien=="P1"' /d/khoa/phu-2/chu.json >/dev/null 2>&1; do sleep 15; done`);
  assert.equal(lenhChoKhoa('/d', 'P1', 'ghim-lai', { phu: true }), `until jq -e '.phien=="P1"' /d/khoa/s4/chu.json >/dev/null 2>&1 || jq -e '.phien=="P1"' /d/khoa/phu/chu.json >/dev/null 2>&1; do sleep 15; done`);
  assert.equal(lenhChoKhoa('/d', 'P1', 'ghim-lai', { phu: [] }), `until jq -e '.phien=="P1"' /d/khoa/s4/chu.json >/dev/null 2>&1; do sleep 15; done`);
  assert.ok(CAC_KHE_PHU.every((k) => CAC_TAI_NGUYEN.includes(k)), 'bộ phát lịch duyệt mọi khe phụ');
});

// ── S4 lên máy phụ ───────────────────────────────────────────────────────────────────────────────────────────────
test('S4P-1 đơn s4 lên khe phụ CHỈ khi máy khai nhận s4; giảm tải thì không; hai lượt chấm cùng lúc (một ở khe chính)', () => {
  const coS4 = [{ khe: 'phu', ranh: true, loai: ['ghim-lai', 'duong-nen', 's4'] }];
  const donXin = [don('P1', 'a', 's4', 't1'), don('P2', 'b', 's4', 't2')];
  assert.deepEqual(capCho(capLuot({ donXin, dangGiu: TRONG, giamTai: false, hangViec: HV, phu: coS4 })), [['phu', 'P1', 's4'], ['s4', 'P2', 's4']]);
  // Đối chứng: máy không khai s4 (mặc định) → s4 ở máy chính như trước, đơn thứ hai chờ.
  assert.deepEqual(capCho(capLuot({ donXin, dangGiu: TRONG, giamTai: false, hangViec: HV, phu: PHU2 })), [['s4', 'P1', 's4']]);
  // Giảm tải: phần chấm của lượt (giao diện, hội đồng) vẫn ở máy chính → không cấp s4 lên khe phụ; ghim thì vẫn.
  assert.deepEqual(capCho(capLuot({ donXin: [...donXin, don('P3', 'c', 'ghim-lai', 't3')], dangGiu: TRONG, giamTai: true, hangViec: HV, phu: coS4 })), [['phu', 'P3', 'ghim-lai']]);
  // Đơn đã hỏng ở máy phụ (khong_phu) không quay lại.
  assert.deepEqual(capCho(capLuot({ donXin: [don('P1', 'a', 's4', 't1', { khong_phu: true })], dangGiu: TRONG, giamTai: false, hangViec: HV, phu: coS4 })), [['s4', 'P1', 's4']]);
});

// ── Một nhịp thật của bộ phát lịch với hai máy ───────────────────────────────────────────────────────────────────────
const NOW = Date.parse('2026-12-19T12:00:00Z');
function dotNhip(cfg) {
  const d = tam();
  const w1 = tam();
  const w2 = tam();
  // Khoá máy sống chừng nào kho trỏ `dieu-phoi-hien-tai` về đợt (thuHoiMayChet) — dựng đúng như đợt thật.
  const kho = tam();
  fs.mkdirSync(path.join(kho, '.acceptance-runs'));
  fs.symlinkSync(d, path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify({ ...cfg, goc_kho: kho }));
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

test('NMP-4 một nhịp thật: hai đơn lên hai khe phụ, mỗi khe một khoá máy mang tên máy; máy đầu chết thì chỉ máy sau nhận; nhả khe sau chỉ nhả khoá máy sau', async () => {
  const c = dotNhip({ ...CFG_PHAT_LICH, may_phu: [M1, M2] });
  ghiJ(path.join(c.d, 'xin', 'P1-ghim-lai.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', luc: '2026-12-19T11:55:00Z', worktree: c.w1 });
  ghiJ(path.join(c.d, 'xin', 'P2-duong-nen.json'), { phien: 'P2', slug: 'b', loai: 'duong-nen', luc: '2026-12-19T11:56:00Z', worktree: c.w2 });
  await motNhip(c.d, c.io);
  assert.deepEqual([docJ(path.join(c.d, 'khoa', 'phu', 'chu.json'))?.may, docJ(path.join(c.d, 'khoa', 'phu-2', 'chu.json'))?.may], ['Mini M6', 'Mini M6-01']);
  assert.equal(docJ(path.join(c.d, 'khoa', 'phu-2', 'chu.json')).khe, 'phu');
  assert.equal(docChuMay(khoaMayPhu('Mini M6'))?.dot, c.d);
  assert.equal(docChuMay(khoaMayPhu('Mini M6-01'))?.dot, c.d);
  assert.ok(suKien(c.d).some((e) => e.loai === 'cap' && e.tai_nguyen === 'phu-2' && e.may === 'Mini M6-01'));
  fs.rmSync(path.join(c.d, 'khoa', 'phu-2'), { recursive: true, force: true });
  await motNhip(c.d, c.io);
  assert.equal(docChuMay(khoaMayPhu('Mini M6-01')), null, 'khe phu-2 nhả → khoá máy M6-01 nhả');
  assert.equal(docChuMay(khoaMayPhu('Mini M6'))?.dot, c.d, 'khoá máy M6 vẫn giữ');
  fs.rmSync(path.join(c.d, 'khoa', 'phu'), { recursive: true, force: true });
  await motNhip(c.d, c.io);

  // Máy đầu bị đánh dấu chết (tệp sống của khe `phu`) → đơn mới lên khe phu-2.
  const k = dotNhip({ ...CFG_PHAT_LICH, may_phu: [M1, M2] });
  ghiJ(path.join(k.d, TEP_MAY_PHU), { song: false, den: new Date(NOW + 60_000).toISOString(), ly_do: 'ssh không tới' });
  assert.equal(tepSongMayPhu('phu'), TEP_MAY_PHU);
  assert.equal(tepSongMayPhu('phu-2'), 'may-phu-2.json');
  assert.deepEqual(songMayPhu(k.d, NOW, 'phu-2'), { song: true, ly_do: null });
  ghiJ(path.join(k.d, 'xin', 'P1-ghim-lai.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', luc: '2026-12-19T11:55:00Z', worktree: k.w1 });
  await motNhip(k.d, k.io);
  assert.equal(fs.existsSync(path.join(k.d, 'khoa', 'phu')), false);
  assert.equal(docJ(path.join(k.d, 'khoa', 'phu-2', 'chu.json'))?.phien, 'P1');
  fs.rmSync(path.join(k.d, 'khoa', 'phu-2'), { recursive: true, force: true });
  await motNhip(k.d, k.io);
});

// ── Hook, tho, CLI ────────────────────────────────────────────────────────────────────────────────────────────────
function khoHook(cfg) {
  const kho = tam();
  git(kho, 'init', '-q', '-b', 'main');
  const d = tam();
  const w1 = path.join(kho, 'w1');
  const w2 = path.join(kho, 'w2');
  fs.mkdirSync(w1);
  fs.mkdirSync(w2);
  fs.mkdirSync(path.join(kho, '.acceptance-runs'));
  fs.symlinkSync(d, path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify(cfg));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify(hangViecHai({ dot: 'thu', w1, w2 })));
  for (const t of ['khoa', 'xin']) fs.mkdirSync(path.join(d, t));
  return { d, w1, w2 };
}
const CFG_HAI = { ...CFG_PHAT_LICH, may_phu: [M1, { ...M2, loai: ['ghim-lai', 'duong-nen', 's4'] }] };

test('NMP-5 hook: dãy giữ khe phu-2 cho ghim chạy lệnh qua may-phu.mjs thì được; không bọc thì chặn; dãy khác chặn', () => {
  const { d, w1, w2 } = khoHook(CFG_HAI);
  ghiJ(path.join(d, 'khoa', 'phu-2', 'chu.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', worktree: w1, may: 'Mini M6-01' });
  const vao = (cwd, command) => ({ tool_name: 'Bash', tool_input: { command, run_in_background: true }, cwd });
  assert.equal(quyet(vao(w1, 'node /g/giu-nhip.mjs -- node /g/may-phu.mjs -- node /f/repin-lane.mjs --root . --slug a --write')).ma, 0);
  assert.equal(quyet(vao(w1, 'node /g/giu-nhip.mjs -- node /f/repin-lane.mjs --root . --slug a --write')).ma, 2);
  assert.equal(quyet(vao(w2, 'node /g/giu-nhip.mjs -- node /g/may-phu.mjs -- node /f/repin-lane.mjs --root . --slug a --write')).ma, 2);
});

test('S4P-2 hook: dãy giữ khe phụ cho s4 được chạy s4-args và Workflow chấm; giữ khe phụ cho ghim thì không; dãy khác không', () => {
  const { d, w1, w2 } = khoHook(CFG_HAI);
  const s4args = (cwd) => ({ tool_name: 'Bash', tool_input: { command: 'node /f/s4-args.mjs --slug a --root . --out /tmp/a.json' }, cwd });
  const wf = (cwd) => ({ tool_name: 'Workflow', tool_input: { name: 'acceptance-verify' }, cwd });
  // Đối chứng: chưa giữ gì → chặn (lời chặn cũ).
  assert.equal(quyet(s4args(w1)).ma, 2);
  ghiJ(path.join(d, 'khoa', 'phu-2', 'chu.json'), { phien: 'P1', slug: 'a', loai: 's4', worktree: w1, may: 'Mini M6-01' });
  assert.equal(quyet(s4args(w1)).ma, 0);
  assert.equal(quyet(wf(w1)).ma, 0);
  assert.equal(quyet(wf(w2)).ma, 2);
  ghiJ(path.join(d, 'khoa', 'phu-2', 'chu.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', worktree: w1, may: 'Mini M6-01' });
  assert.equal(quyet(wf(w1)).ma, 2, 'khe phụ của lượt ghim không mở lượt chấm');
});

test('S4P-3 tho --json báo khe phụ của lượt chấm (khe, máy) khi dãy giữ khe phụ cho s4; vắng khi không giữ', async () => {
  const { d, w1 } = khoHook(CFG_HAI);
  fs.writeFileSync(path.join(d, 'dieu-khien.json'), JSON.stringify({ pha: 'dang-chay' }));
  assert.equal(Object.hasOwn(ngucanhTho(w1), 'khe_s4'), false);
  ghiJ(path.join(d, 'khoa', 'phu-2', 'chu.json'), { phien: 'P1', slug: 'a', loai: 's4', worktree: w1, may: 'Mini M6-01' });
  // Đường lệnh bọc là gói dispatch (ở đây: cây nguồn chạy test), không phải bản lõi `loi/` của đợt.
  assert.deepEqual(ngucanhTho(w1).khe_s4, { khe: 'phu-2', may: 'Mini M6-01', may_phu_mjs: path.join(GOI, 'scripts', 'may-phu.mjs') });
  // Chạy từ bản lõi `loi/` (như `trong-dot.mjs` gọi): đường lấy từ PHIEN-BAN.json — nơi bản lõi được chép từ.
  const loi = tam('nmp-loi-');
  for (const f of fs.readdirSync(path.join(GOI, 'scripts')).filter((x) => x.endsWith('.mjs'))) fs.copyFileSync(path.join(GOI, 'scripts', f), path.join(loi, f));
  ghiJ(path.join(loi, 'PHIEN-BAN.json'), { phien_ban: '9.9.9', tu: '/Users/x/.claude/plugins/cache/kit/dispatch/9.9.9/scripts' });
  const thoLoi = await import(path.join(loi, 'tho.mjs'));
  assert.equal(thoLoi.ngucanhTho(w1).khe_s4.may_phu_mjs, '/Users/x/.claude/plugins/cache/kit/dispatch/9.9.9/scripts/may-phu.mjs');
  ghiJ(path.join(d, 'khoa', 'phu-2', 'chu.json'), { phien: 'P1', slug: 'a', loai: 'ghim-lai', worktree: w1, may: 'Mini M6-01' });
  assert.equal(Object.hasOwn(ngucanhTho(w1), 'khe_s4'), false);
});

test('NMP-6 CLI: xin in lệnh chờ đủ các khe phụ nhận loại; nha nhả đúng khe phụ dãy đang giữ; rut thấy khe phụ', () => {
  const { d, w1 } = khoHook(CFG_HAI);
  const cli = (...a) => spawnSync(process.execPath, [path.join(GOI, 'scripts', 'dieu-phoi.mjs'), ...a], { cwd: w1, env: sachEnv(), encoding: 'utf8' });
  const xin = cli('xin', 's4', '--slug', 'a');
  assert.equal(xin.status, 0, xin.stderr);
  assert.match(xin.stdout, /khoa\/s4\/chu\.json >\/dev\/null 2>&1 \|\| jq -e '\.phien=="P1"' \S+khoa\/phu-2\/chu\.json >\/dev\/null 2>&1; do/);
  assert.doesNotMatch(xin.stdout, /khoa\/phu\/chu\.json/, 'máy đầu không nhận s4');
  cli('rut', 's4');
  ghiJ(path.join(d, 'khoa', 'phu-2', 'chu.json'), { phien: 'P1', slug: 'a', loai: 's4', worktree: w1, may: 'Mini M6-01' });
  const rut = cli('rut', 's4');
  assert.equal(rut.status, 1);
  assert.match(rut.stderr, /khoá phu-2 đã cấp cho P1 — nhả lượt bằng: nha s4/);
  const r = cli('nha', 's4');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /nha: đã nhả phu-2 \(loại s4\)/);
  assert.equal(fs.existsSync(path.join(d, 'khoa', 'phu-2')), false);
});

// ── Lệnh bọc: chạy ở đúng máy của khe, xuất xứ máy, rơi về máy chính ─────────────────────────────────────────────────
function canh({ loai = 'ghim-lai', khe = 'phu-2' } = {}) {
  const kho = tam('nmp-kho-');
  git(kho, 'init', '-q', '-b', 'main');
  git(kho, 'config', 'user.email', 't@t');
  git(kho, 'config', 'user.name', 't');
  fs.mkdirSync(path.join(kho, '_acceptance', 'a'), { recursive: true });
  fs.writeFileSync(path.join(kho, '_acceptance', 'a', 'run-log.jsonl'), '{"kind":"s4"}\n');
  fs.writeFileSync(path.join(kho, 'chay.mjs'), [
    "import fs from 'node:fs';",
    "fs.appendFileSync('_acceptance/a/run-log.jsonl', JSON.stringify({ o: process.cwd() }) + '\\n');",
    "fs.mkdirSync('.acceptance-runs/a', { recursive: true });",
    "fs.writeFileSync('.acceptance-runs/a/bao-cao.txt', 'bao cao e2e');",
    "console.log('e2e xong o ' + process.cwd());",
    "process.exit(Number(process.env.MA_THOAT ?? 0));",
  ].join('\n'));
  fs.writeFileSync(path.join(kho, '.gitignore'), '.acceptance-runs/\n');
  git(kho, 'add', '-A');
  git(kho, 'commit', '-q', '-m', 'goc');
  const w1 = path.join(tam('nmp-wt-'), 'w1');
  git(kho, 'worktree', 'add', '-q', '-b', 'lan', w1);
  const w2 = path.join(tam('nmp-wt-'), 'w2');
  git(kho, 'worktree', 'add', '-q', '-b', 'lan2', w2);
  const mini1 = path.join(tam('nmp-mini1-'), 'kho');
  const mini2 = path.join(tam('nmp-mini2-'), 'kho');
  for (const m of [mini1, mini2]) execFileSync('git', ['clone', '-q', kho, m], { env: sachEnv() });
  const wt1 = tam('nmp-mini1-wt-');
  const wt2 = tam('nmp-mini2-wt-');
  const d = tam('nmp-dot-');
  fs.mkdirSync(path.join(kho, '.acceptance-runs'), { recursive: true });
  fs.symlinkSync(d, path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  const cfg = {
    ...CFG_PHAT_LICH,
    may_phu: [
      { ten: 'Mini Mot', ssh: 'mot', kho: mini1, thu_muc_worktree: wt1 },
      { ten: 'Mini Hai', ssh: 'hai', kho: mini2, thu_muc_worktree: wt2, loai: ['ghim-lai', 'duong-nen', 's4'] },
    ],
  };
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify(cfg));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify(hangViecHai({ dot: 'thu', w1: fs.realpathSync(w1), w2: fs.realpathSync(w2) })));
  for (const t of ['khoa', 'xin']) fs.mkdirSync(path.join(d, t));
  const may = khe === 'phu' ? 'Mini Mot' : 'Mini Hai';
  ghiJ(path.join(d, 'khoa', khe, 'chu.json'), { phien: 'P1', slug: 'a', loai, worktree: fs.realpathSync(w1), may, khe: 'phu', cap_luc: '2026-12-19T11:59:00Z', xin_luc: '2026-12-19T11:55:00Z', han_thue_den: '2026-12-19T13:00:00Z' });
  ghiJ(path.join(d, 'do-dang-chay', `${khe}.json`), { phien: 'P1', slug: 'a', loai, may, khe: 'phu', cap_luc: '2026-12-19T11:59:00Z' });
  return { kho, w1: fs.realpathSync(w1), mini1, mini2, wt1, wt2, d };
}
// «ssh» giả: bash cục bộ; `dich` đọc đúng máy của khe (theo ssh) để đẩy vào đúng bản clone.
const ioGia = (c, { sshMa = null, ra = [] } = {}) => ({
  dich: (may) => (may.ssh === 'mot' ? c.mini1 : c.mini2),
  ssh: (may, kichBan) => {
    ra.push(may.ssh);
    if (sshMa !== null) return { status: sshMa };
    return boSsh(spawn('bash', ['-c', kichBan], { env: sachEnv(), stdio: ['pipe', 'ignore', 'pipe'] }), { ra: () => {} });
  },
  ghiRa: (s) => ra.push(s),
});

test('NMP-7 dãy giữ khe phu-2: lượt chạy ở máy thứ hai (worktree của nó), không chạm máy đầu; sự kiện mang tên máy', async () => {
  const c = canh();
  const goi = [];
  const kq = await chayLenhNang({ cwd: c.w1, lenh: ['node', 'chay.mjs'], io: ioGia(c, { ra: goi }), nowMs: () => NOW });
  assert.equal(kq.ma, 0, JSON.stringify(kq));
  assert.equal(kq.khe, 'phu-2');
  assert.deepEqual(goi.filter((x) => x === 'mot' || x === 'hai'), ['hai']);
  const o = JSON.parse(fs.readFileSync(path.join(c.w1, '_acceptance', 'a', 'run-log.jsonl'), 'utf8').trim().split('\n').at(-1)).o;
  assert.ok(o.startsWith(c.wt2), `chạy ở worktree máy hai: ${o}`);
  assert.deepEqual(fs.readdirSync(c.wt1), [], 'máy một không có worktree nào');
  assert.ok(suKien(c.d).some((e) => e.loai === 'may-phu-xong' && e.may === 'Mini Hai'));
  assert.equal(docJ(path.join(c.d, 'do-dang-chay', 'phu-2.json')).ma, 0);
});

test('NMP-8 máy của khe phu-2 không tới: chỉ máy ấy bị đánh dấu chết, nhả khe phu-2, xếp lại đơn khong_phu, chạy ở khe chính', async () => {
  const c = canh();
  const kq = await chayLenhNang({ cwd: c.w1, lenh: ['node', 'chay.mjs'], io: ioGia(c, { sshMa: 255 }), nowMs: () => NOW, choKhoaChinh: async ({ tn }) => tn === 's4' });
  assert.equal(kq.khe, 'chinh');
  assert.equal(kq.ma, 0);
  assert.equal(docJ(path.join(c.d, 'may-phu-2.json')).song, false);
  assert.match(docJ(path.join(c.d, 'may-phu-2.json')).ly_do, /ssh tới hai thoát 255/);
  assert.equal(fs.existsSync(path.join(c.d, TEP_MAY_PHU)), false, 'máy đầu không bị đánh dấu');
  assert.equal(fs.existsSync(path.join(c.d, 'khoa', 'phu-2')), false);
  assert.equal(docJ(path.join(c.d, 'xin', 'P1-ghim-lai.json')).khong_phu, true);
  const ev = suKien(c.d).find((e) => e.loai === 'may-phu-hong');
  assert.deepEqual([ev.may, ev.tai_nguyen], ['Mini Hai', 'phu-2']);
});

test('S4P-4 lượt chấm ở khe phụ: suite chạy ở máy phụ, dòng xuất xứ cuối mang tên máy; _acceptance của máy phụ KHÔNG áp về, tạo phẩm thì về', async () => {
  const c = canh({ loai: 's4' });
  const loi = [];
  const kq = await chayLenhNang({ cwd: c.w1, lenh: ['sh', '-c', 'node chay.mjs'], xuatXu: true, io: ioGia(c, { ra: loi }), nowMs: () => NOW });
  assert.equal(kq.ma, 0, JSON.stringify(kq));
  assert.equal(kq.khe, 'phu-2');
  assert.equal(loi.at(-1), 'may-phu-xuat-xu: Mini Hai phu-2');
  assert.equal(fs.readFileSync(path.join(c.w1, '_acceptance', 'a', 'run-log.jsonl'), 'utf8'), '{"kind":"s4"}\n', 'run-log của lượt chấm do phiên máy chính ghi — máy phụ không ghi đè');
  assert.equal(fs.readFileSync(path.join(c.w1, '.acceptance-runs', 'a', 'bao-cao.txt'), 'utf8'), 'bao cao e2e');
  // Đối chứng: lượt ghim (không phải s4) vẫn áp _acceptance về như cũ.
  const g = canh({ loai: 'ghim-lai' });
  await chayLenhNang({ cwd: g.w1, lenh: ['node', 'chay.mjs'], io: ioGia(g), nowMs: () => NOW });
  assert.equal(fs.readFileSync(path.join(g.w1, '_acceptance', 'a', 'run-log.jsonl'), 'utf8').trim().split('\n').length, 2);
});

test('S4P-5 máy phụ hỏng giữa lượt chấm: chạy lại ở máy chính khi được khoá s4, dòng xuất xứ nói máy chính; không --xuat-xu thì không in dòng ấy', async () => {
  const c = canh({ loai: 's4' });
  const loi = [];
  const kq = await chayLenhNang({ cwd: c.w1, lenh: ['sh', '-c', 'node chay.mjs'], xuatXu: true, io: ioGia(c, { sshMa: 255, ra: loi }), nowMs: () => NOW, choKhoaChinh: async ({ tn }) => tn === 's4' });
  assert.equal(kq.khe, 'chinh');
  assert.equal(kq.ma, 0);
  assert.equal(loi.at(-1), `may-phu-xuat-xu: ${os.hostname().replace(/\.local$/, '')} chinh`);
  assert.equal(docJ(path.join(c.d, 'xin', 'P1-s4.json')).khong_phu, true);
  const g = canh({ loai: 'ghim-lai' });
  const loi2 = [];
  await chayLenhNang({ cwd: g.w1, lenh: ['node', 'chay.mjs'], io: ioGia(g, { ra: loi2 }), nowMs: () => NOW });
  assert.equal(loi2.some((s) => String(s).startsWith('may-phu-xuat-xu:')), false);
});

test('S4P-6 dịch lệnh: chuỗi lệnh `sh -c` mang đường tuyệt đối của worktree máy chính bị từ chối (không lặng lẽ chạy sai chỗ); chuỗi tương đối đi qua', () => {
  const wt = '/Users/a/dev/kho/.claude/worktrees/w1';
  assert.equal(dichLenh(['sh', '-c', 'make e2e'], { worktree: wt }).lenh, "sh -c 'make e2e'");
  assert.equal(dichLenh(['sh', '-c', `cat ${wt}/x && make e2e`], { worktree: wt }).loi, `lệnh có đường của worktree máy chính nằm trong một đối số, không dịch được sang máy phụ: cat ${wt}/x && make e2e`);
});

test('S4P-7 CLI may-phu.mjs nhận --xuat-xu (và --db) trước --; cờ lạ bị từ chối với dòng dùng', () => {
  const chay = (...a) => spawnSync(process.execPath, [path.join(GOI, 'scripts', 'may-phu.mjs'), ...a], { cwd: tam(), env: sachEnv(), encoding: 'utf8' });
  const r = chay('--xuat-xu', '--', 'sh', '-c', 'echo ok');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout.trim(), 'ok');
  assert.equal(r.stderr.trim().split('\n').at(-1), `may-phu-xuat-xu: ${os.hostname().replace(/\.local$/, '')} chinh`);
  const sai = chay('--la', '--', 'true');
  assert.equal(sai.status, 2);
  assert.match(sai.stderr, /dùng: may-phu\.mjs \[--xuat-xu\] \[--db <lane>:<cổng>\] -- <lệnh nặng>/);
});

// Ca thật 19/12 01:41Z (đợt studio): may-phu.mjs chạy từ bản lõi `loi/` của thư mục đợt, nên đường `dung-cay.mjs` gửi
// sang máy phụ là đường tuyệt đối của máy chính (`<đợt>/loi/dung-cay.mjs`) — máy phụ có HOME khác và không có thư mục
// đợt, lượt hỏng «thiếu … trên máy phụ» kể cả với ghim lại. Bản lõi ghi nơi nó chép từ ở PHIEN-BAN.json (`tu`, đường gói
// đã cài): đường gửi đi phải là đường ấy theo `$HOME` của máy phụ.
const chepLoi = (tu) => {
  const loi = path.join(tam('nmp-dot-loi-'), 'loi');
  fs.mkdirSync(loi);
  for (const f of fs.readdirSync(path.join(GOI, 'scripts')).filter((x) => x.endsWith('.mjs'))) fs.copyFileSync(path.join(GOI, 'scripts', f), path.join(loi, f));
  if (tu) ghiJ(path.join(loi, 'PHIEN-BAN.json'), { phien_ban: '3.9.0', tu });
  return loi;
};
const TU_GOI = '/Users/khac/.claude/plugins/cache/delivery-loop/dispatch/3.9.0/scripts';
const DUNG_CAY_XA = `"$HOME"'/.claude/plugins/cache/delivery-loop/dispatch/3.9.0/scripts/dung-cay.mjs'`;

test('MPL-1 may-phu.mjs chạy từ bản lõi loi/: soát và lượt thật gửi đường dung-cay.mjs của gói đã cài theo $HOME máy phụ, không gửi đường loi/ của máy chính', async () => {
  const loi = chepLoi(TU_GOI);
  const mpLoi = await import(path.join(loi, 'may-phu.mjs'));
  const soat = mpLoi.kichBanSoat({ kho: '/Users/x/dev/kho' });
  assert.ok(soat.includes(`if [ -e ${DUNG_CAY_XA} ]`), soat);
  assert.equal(soat.includes(loi), false, 'soát không mang đường loi/ của máy chính');
  assert.match(mpLoi.cauSoat({ may: 'Mini', kho: '/k', thieu: ['ban-goi'] }), /thiếu bản gói dieu-phoi 3\.9\.0 ở ~\/\.claude\/plugins\/cache\/delivery-loop\/dispatch\/3\.9\.0\/scripts\/dung-cay\.mjs/);
  // Lượt thật: kịch bản ssh gửi đi (máy phụ giả không tới — chỉ đọc kịch bản).
  const c = canh();
  const kb = [];
  const io = { ...ioGia(c), ssh: (may, k) => (kb.push(k), { status: 255 }) };
  await mpLoi.chayLenhNang({ cwd: c.w1, lenh: ['node', 'chay.mjs'], io, nowMs: () => NOW, choKhoaChinh: async () => false });
  assert.equal(kb.length, 1);
  assert.ok(kb[0].includes(DUNG_CAY_XA), kb[0]);
  assert.equal(kb[0].includes(loi), false, 'lượt không mang đường loi/ của máy chính');
});

test('MPL-2 đối chứng: chạy từ gói đã cài (cây nguồn) hay loi/ không có PHIEN-BAN.json thì đường giữ như cũ', async () => {
  const goc = await import('../../../plugins/dispatch/scripts/may-phu.mjs');
  assert.ok(goc.kichBanSoat({ kho: '/k' }).includes(`'${path.join(GOI, 'scripts', 'dung-cay.mjs')}'`));
  const loi = chepLoi(null);
  const mpLoi = await import(path.join(loi, 'may-phu.mjs'));
  assert.ok(mpLoi.kichBanSoat({ kho: '/k' }).includes(`'${path.join(loi, 'dung-cay.mjs')}'`));
});
