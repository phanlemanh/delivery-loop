// Ca đo của hồ sơ viec-cho-bao-dung (hàng DP12). Tên ca «VB-<n> …» = AC-<n>; đề bài từng ca: evals.yaml của hồ sơ.
// Đợt thử do mã sinh: kho git tạm có origin trần, hai worktree thật, đợt mở bằng lệnh `mo` thật, đơn, yêu cầu, câu hỏi, tin gửi
// bằng lệnh con thật dưới đồng hồ giả nạp trước (`--import`); nhịp là `motNhip` thật với số đo máy do ca cấp. Mutant chạy trên
// bản sao TRỌN gói (banSaoTiem ném khi bước tiêm không áp). Chiều đỏ nằm trong lịch sử: commit ca đứng trước commit vật.
//   bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-1
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DA_THONG } from '../../plugins/dispatch/scripts/phat-lich.mjs';
import { GB, banSaoTiem as tiemThuong, chuKhoa, docJ, hangMoi, inMaTran, nap, suKien, taoIo, trangThai } from './loi/suc-khoe-chung.mjs';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..');
const GOI = path.join(KIT, 'plugins', 'dispatch');
// Gốc vòng: bản gói trước vòng (VB-8, VB-10). Biến môi trường chỉ để thử chiều «kho không có sha ấy».
const GOC_VONG = process.env.VB_GOC_VONG ?? 'e3711199126006b6aaf6379953185c22ac1b8b3e';
const coGocVong = spawnSync('git', ['cat-file', '-e', `${GOC_VONG}^{commit}`], { cwd: KIT, stdio: 'ignore' }).status === 0;
const THIEU_GOC = !coGocVong && 'không đọc được ở đây: kho không có commit gốc vòng';

// Trạng thái «đã ký» lấy từ hằng chung của gói, không gõ tay: ca DP7-04 giữ hằng ấy khớp bộ phân loại hồ sơ của kit.
const DA_KY = DA_THONG[0];
const T0 = Date.parse('2026-12-29T03:00:00Z');
const GIAY = 1000;
const PHUT = 60 * GIAY;

const canDon = [];
after(() => {
  for (const d of canDon) fs.rmSync(d, { recursive: true, force: true });
});
const tam = (tienTo = 'vb-') => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), tienTo)));
  canDon.push(d);
  return d;
};
const banSaoTiem = (thay) => {
  const goi = tiemThuong(thay);
  canDon.push(path.dirname(goi));
  return goi;
};
const ghiJ = (p, du) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, `${JSON.stringify(du, null, 2)}\n`);
};

// ── Đồng hồ giả ─────────────────────────────────────────────────────────────────────────────────────────────────────
const GIO_GIA = path.join(tam('vb-gio-'), 'gio.mjs');
fs.writeFileSync(GIO_GIA, [
  'const ms = Number(process.env.VB_GIO_MS);',
  'if (Number.isFinite(ms) && process.env.VB_GIO_MS !== undefined) {',
  '  const That = globalThis.Date;',
  '  globalThis.Date = class extends That { constructor(...a) { if (a.length) super(...a); else super(ms); } static now() { return ms; } };',
  '}',
].join('\n'));
const DATE_THAT = globalThis.Date;
async function voiGio(ms, fn) {
  globalThis.Date = class extends DATE_THAT {
    constructor(...a) {
      if (a.length) super(...a);
      else super(ms);
    }
    static now() {
      return ms;
    }
  };
  try {
    return await fn();
  } finally {
    globalThis.Date = DATE_THAT;
  }
}
const iso = (ms) => new DATE_THAT(ms).toISOString();

// ── Lệnh con thật ───────────────────────────────────────────────────────────────────────────────────────────────────
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && !k.startsWith('CLAUDE_') && !k.startsWith('DIEU_PHOI_') && k !== 'NODE_TEST_CONTEXT' && k !== 'NODE_OPTIONS'));
const envGio = (ms) => ({ ...ENV, DIEU_PHOI_MAY_DIR: process.env.DIEU_PHOI_MAY_DIR, VB_GIO_MS: String(ms), DIEU_PHOI_NOW_MS: String(ms) });
const git = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', '-c', 'maintenance.auto=false', '-c', 'gc.auto=0', ...a], { cwd, env: ENV, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
function chayTep(goi, tep, cwd, doiSo, { ms = T0, input } = {}) {
  const r = spawnSync(process.execPath, ['--import', GIO_GIA, path.join(goi, 'scripts', tep), ...doiSo], { cwd, env: envGio(ms), encoding: 'utf8', input });
  return { ma: r.status, out: r.stdout ?? '', err: r.stderr ?? '' };
}
const cli = (cwd, doiSo, { goi = GOI, ms = T0 } = {}) => chayTep(goi, 'dieu-phoi.mjs', cwd, doiSo, { ms });
function cliDuoc(cwd, doiSo, tuyChon) {
  const r = cli(cwd, doiSo, tuyChon);
  assert.equal(r.ma, 0, `${doiSo.join(' ')}: ${r.err}`);
  return r.out;
}
function hook(cwd, ten, du, ms = T0) {
  const lenh = docJ(path.join(GOI, 'hooks', 'hooks.json')).hooks[ten][0].hooks[0].command.split('${CLAUDE_PLUGIN_ROOT}').join(GOI);
  const r = spawnSync('sh', ['-c', lenh], { cwd, env: { ...envGio(ms), NODE_OPTIONS: `--import=${GIO_GIA}` }, input: JSON.stringify({ cwd, hook_event_name: ten, ...du }), encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
}

// ── Đợt thử ─────────────────────────────────────────────────────────────────────────────────────────────────────────
function khoDot({ goi = GOI, tienTo = 'vb-kho-', suaCfg = (c) => c } = {}) {
  process.env.DIEU_PHOI_MAY_DIR = tam('vb-may-');
  const kho = tam(tienTo);
  const origin = path.join(tam('vb-org-'), 'origin.git');
  git(kho, 'init', '-q', '--bare', '-b', 'main', origin);
  git(kho, 'init', '-q', '-b', 'main');
  git(kho, 'remote', 'add', 'origin', origin);
  fs.writeFileSync(path.join(kho, '.gitignore'), '.acceptance-runs/\n');
  git(kho, 'add', '-A');
  git(kho, 'commit', '-q', '-m', 'goc');
  git(kho, 'push', '-q', 'origin', 'main');
  const cha = tam('vb-wt-');
  const wt = {};
  for (const ten of ['p1', 'p2']) {
    git(kho, 'worktree', 'add', '-q', '-b', ten, path.join(cha, ten));
    wt[ten] = fs.realpathSync(path.join(cha, ten));
  }
  const dir = path.join(kho, 'goi', 'dot-thu');
  ghiJ(path.join(dir, 'dieu-phoi.config.json'), suaCfg(docJ(path.join(goi, 'scripts', 'mau', 'dieu-phoi.config.json'))));
  ghiJ(path.join(dir, 'hang-viec.json'), {
    dot: '',
    day: [{ id: 'P1', worktree: wt.p1 }, { id: 'P2', worktree: wt.p2 }],
    hang: [
      { ma: 'A', slug: 'hang-a', day: 'P1', uu_tien: 1, ranh_gioi: ['app/a/**'] },
      { ma: 'B', slug: 'hang-b', day: 'P2', uu_tien: 1, ranh_gioi: ['app/b/**'] },
    ],
    ngoai_hang_merge: [],
  });
  fs.writeFileSync(path.join(dir, 'LUAT-rieng.md'), '# Luật riêng\n');
  fs.mkdirSync(path.join(kho, '_acceptance'), { recursive: true });
  fs.writeFileSync(path.join(kho, '_acceptance', 'config.yaml'), 'schema_version: 1\ndieu_phoi:\n  goi_dot: goi/dot-{ten}\n');
  cliDuoc(kho, ['mo', 'thu', '--phien', 's-gs'], { goi });
  cliDuoc(kho, ['pha', 'dang-chay', '--boi', 't', '--ly-do', 'thu'], { goi });
  const dot = fs.realpathSync(path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  // Tiến trình ca đứng tên bộ phát lịch: `tiep-tuc` thấy có pid sống thì không mở bộ phát lịch thật chạy nền.
  fs.writeFileSync(path.join(dot, 'phat-lich.pid'), String(process.pid));
  return { kho, ...wt, dot };
}
// Chụp thư mục đợt rồi trả về nguyên trạng trước mỗi hàng của ma trận — một kho cho cả ma trận.
function chup(k) {
  const luu = path.join(tam('vb-chup-'), 'dot');
  fs.cpSync(k.dot, luu, { recursive: true });
  return () => {
    for (const goc of [k.dot, process.env.DIEU_PHOI_MAY_DIR]) for (const t of fs.readdirSync(goc)) fs.rmSync(path.join(goc, t), { recursive: true, force: true });
    fs.cpSync(luu, k.dot, { recursive: true });
    for (const w of [k.p1, k.p2]) fs.rmSync(path.join(w, '_acceptance'), { recursive: true, force: true });
  };
}
const suaCauHinh = (k, sua) => {
  const p = path.join(k.dot, 'dieu-phoi.config.json');
  ghiJ(p, sua(docJ(p)));
};
const voiDinh = (c) => ({ ...c, suc_khoe: { ...c.suc_khoe, dinh_lan_gb: { s4: 8, 'ghim-lai': 8, 'duong-nen': 8 } } });
const hopDong = (wt, slug, status) => {
  const p = path.join(wt, '_acceptance', slug, 'contract.md');
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, `---\nslug: ${slug}\nstatus: ${status}\nrisk_tier: T2\n---\n\n# Hợp đồng\n`);
};

// ── Nhịp ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const NHE = { apLuc: 1, muc: 50 };
const GIAM_TAI = { apLuc: 2, muc: 50 };
const THIEU_CHO = { apLuc: 1, muc: 5 };
const soMoi = (may = NHE, now = T0) => ({ now, ram: 100 * GB, swapTongM: 1024, swapDungM: 0, swapins: 0, ...may });
// git đọc nhánh của dãy trả thẳng để nhịp nhanh; mọi lời gọi git khác ném như kho không origin (tiến độ đọc ở worktree).
const ioThu = (so) => {
  const goc = taoIo(so);
  return { ...goc, chay: (cmd, args, o) => (cmd === 'git' && args.includes('--abbrev-ref') ? 'nhanh\n' : cmd === 'git' && args.includes('rev-parse') ? `${'0'.repeat(40)}\n` : goc.chay(cmd, args, o)) };
};
async function nhip(goi, k, so, io = ioThu(so)) {
  const { motNhip } = await nap(goi, 'phat-lich.mjs');
  return voiGio(so.now, () => motNhip(k.dot, io));
}
// Chạy nhịp từ lúc đang đứng tới `denMs` (gồm cả hai đầu), cách nhau `buoc`; `moiNhip(ms)` gọi sau từng nhịp.
async function chayToi(goi, k, so, denMs, { buoc = 30 * GIAY, may = null, moiNhip = null } = {}) {
  if (may) Object.assign(so, may);
  for (;;) {
    await nhip(goi, k, so);
    if (moiNhip) await moiNhip(so.now);
    if (so.now + buoc > denMs) break;
    so.now += buoc;
  }
}
async function viec(goi, k) {
  const { viecCho } = await nap(goi, 'viec-cho.mjs');
  return viecCho(k.dot, { thucLuc: docJ(path.join(k.dot, 'vai.json'))?.giam_sat?.thuc_luc ?? null });
}
const viecDung = async (goi, k) => (await viec(goi, k)).filter((v) => v.loai === 'dot-dung');
const dongDung = (k) => suKien(k.dot).filter((e) => e.loai === 'dot-dung');
const thuc = (k, ms, goi = GOI) => cliDuoc(k.kho, ['tiep-tuc', '--nhe', '--phien', 's-gs', '--json'], { goi, ms });
const danhThuc = (k, ms, goi = GOI) => JSON.parse(cliDuoc(k.kho, ['danh-thuc', '--json'], { goi, ms }));
const xemJ = (k, ms = T0, goi = GOI) => JSON.parse(cliDuoc(k.kho, ['xem', '--json'], { goi, ms }));
// Hàng của ma trận kèm câu nói khi hàng gãy; `cauHong` gom câu của các hàng gãy để so với câu ghim của mutant.
const hangCau = (ten, mong, thucTe, cau) => ({ ...hangMoi(ten, mong, thucTe), cau });
const cauHong = (hang) => hang.filter((h) => !h.dat).map((h) => h.cau);
function bamCay(goc) {
  const h = crypto.createHash('sha256');
  const di = (d) => {
    for (const ten of fs.readdirSync(d).sort()) {
      const p = path.join(d, ten);
      h.update(path.relative(goc, p));
      if (fs.lstatSync(p).isDirectory()) di(p);
      else h.update(fs.readFileSync(p));
    }
  };
  di(goc);
  return h.digest('hex');
}

// ── VB-1 — giảm tải thôi là việc chờ ────────────────────────────────────────────────────────────────────────────────
const GOI_TAI = 'dòng giam-tai còn mang can_phan';
const TAI_CU = 'giảm tải cũ thành việc chờ';
async function kich36(goi, k) {
  thuc(k, T0);
  hook(k.kho, 'PostToolUse', { session_id: 's-gs' }, T0 + 59 * PHUT);
  const so = soMoi(NHE, T0 + PHUT);
  for (let i = 0; i < 36; i++) {
    Object.assign(so, GIAM_TAI);
    await nhip(goi, k, so);
    so.now += 15 * GIAY;
    Object.assign(so, NHE);
    await nhip(goi, k, so);
    so.now += 15 * GIAY;
  }
  const sk = suKien(k.dot).filter((e) => Date.parse(e.luc) > T0);
  return {
    lan: sk.filter((e) => e.loai === 'giam-tai').length,
    het: sk.filter((e) => e.loai === 'het-giam-tai').length,
    goiTai: sk.filter((e) => e.loai === 'giam-tai' && e.can_phan === true).length,
    goi: sk.filter((e) => e.can_phan === true).length,
    viec: (await viec(goi, k)).length,
  };
}
test('VB-1 giam tai tu het khong goi giam sat', async () => {
  const k = khoDot();
  const lai = chup(k);
  const r = await kich36(GOI, k);
  assert.deepEqual([r.lan, r.het], [36, 36], 'bộ dựng phải ra đúng 36 cặp giảm tải → hết');
  const dt = danhThuc(k, T0 + 60 * PHUT);
  assert.deepEqual([r.viec, r.goi, dt.hanh_dong], [0, 0, 'khong'], `${GOI_TAI}: ${r.goiTai} dòng · ${r.viec} việc chờ · ${dt.hanh_dong}`);
  assert.deepEqual(dt.viec, []);
  console.log(`  ${r.lan} lần giảm tải · ${r.viec} việc chờ · ${r.goi} dòng gọi · ${dt.hanh_dong}`);
  // Đối chứng trên cùng thư mục: một yêu cầu thật thì có việc, và lệnh nói đúng loại.
  cliDuoc(k.p1, ['yeu-cau', 'khac', '--noi-dung', '{"cau_hoi":"a hay b?"}'], { ms: T0 + 58 * PHUT });
  const dc = danhThuc(k, T0 + 60 * PHUT);
  assert.deepEqual([(await viec(GOI, k)).length, dc.hanh_dong, dc.viec], [1, 'nhan-giam-sat', ['yeu-cau:khac']]);
  // m1
  lai();
  const m1 = banSaoTiem([['phat-lich.mjs', "loai: 'giam-tai', ly_do: sucKhoe.lyDo, can_phan: false", "loai: 'giam-tai', ly_do: sucKhoe.lyDo, can_phan: true"]]);
  const r1 = await kich36(m1, k);
  assert.equal(r1.goiTai > 0 ? GOI_TAI : 'mutant m1 không đỏ', GOI_TAI);
  // m2: sổ do gói cũ ghi — dòng giảm tải còn mang can_phan: true, tới sau lần thức.
  const cu = async (goi) => {
    lai();
    thuc(k, T0);
    const { ghiSuKien } = await nap(GOI, 'dot.mjs');
    await voiGio(T0 + PHUT, () => ghiSuKien(k.dot, { loai: 'giam-tai', ly_do: ['áp lực bộ nhớ mức 2'], can_phan: true }));
    return (await viec(goi, k)).length;
  };
  assert.equal(await cu(GOI), 0, TAI_CU);
  const m2 = banSaoTiem([['viec-cho.mjs', '    if (LOAI_TU_HET.has(e.loai)) continue;\n', '']]);
  assert.equal((await cu(m2)) > 0 ? TAI_CU : 'mutant m2 không đỏ', TAI_CU);
});

// ── VB-2 — đợt đứng thật thì gọi, một lần, và còn nằm đó ────────────────────────────────────────────────────────────
const CAU2 = {
  som: 'gọi trước ngưỡng',
  moc: 'tới ngưỡng mà không gọi',
  doi: 'đổi lý do cắt quãng',
  thuc: 'hết sau khi giám sát thức',
  dong: 'hơn một dòng dot-dung',
  het: 'việc chờ không hết',
  cham: 'nhịp chậm làm luật im',
  hinh: 'cấu hình sai không bị từ chối',
};
const SO_HANG_2 = 17;
async function doVB2(goi, k, lai, chi = null) {
  const hang = [];
  const them = async (ten, mong, cau, chay) => {
    if (chi && !chi.includes(ten)) return;
    lai();
    suaCauHinh(k, voiDinh);
    cliDuoc(k.p1, ['xin', 's4', '--slug', 'hang-a'], { ms: T0 });
    hang.push(hangCau(ten, mong, await chay(), cau));
  };
  const KIEU = [
    ['giảm tải', [[20 * PHUT, GIAM_TAI]], 'áp lực bộ nhớ mức 2'],
    ['thiếu chỗ', [[20 * PHUT, THIEU_CHO]], 'thiếu chỗ'],
    ['đổi lý do', [[10 * PHUT, GIAM_TAI], [20 * PHUT, THIEU_CHO]], 'thiếu chỗ'],
  ];
  const chayKieu = async (doan, het) => {
    const so = soMoi();
    for (const [den, may] of doan) {
      if (so.now > T0) so.now += 30 * GIAY;
      await chayToi(goi, k, so, T0 + Math.min(den, het), { may });
      if (den >= het) break;
    }
    return so;
  };
  for (const [ten, doan, lyDo] of KIEU) {
    await them(`${ten} 19′30″`, '0 việc · 0 dòng', CAU2.som, async () => {
      await chayKieu(doan, 19.5 * PHUT);
      return `${(await viecDung(goi, k)).length} việc · ${dongDung(k).length} dòng`;
    });
    await them(`${ten} 20′`, '1 việc · 1 dòng · đủ lý do, dãy, loại đơn', ten === 'đổi lý do' ? CAU2.doi : CAU2.moc, async () => {
      await chayKieu(doan, 20 * PHUT);
      const ds = await viecDung(goi, k);
      const du = ds.length === 1 && [lyDo, 'P1', 's4'].every((x) => ds[0].mo_ta.includes(x));
      return `${ds.length} việc · ${dongDung(k).filter((e) => e.can_phan === true).length} dòng${du ? ' · đủ lý do, dãy, loại đơn' : ` · mô tả «${ds[0]?.mo_ta ?? ''}»`}`;
    });
  }
  await them('hình ca 01/12: 216 phút', 'có việc từ phút 20 tới phút 216 · 1 dòng', CAU2.thuc, async () => {
    const { ghiSuKien } = await nap(goi, 'dot.mjs');
    const co = [];
    await chayToi(goi, k, soMoi(), T0 + 216 * PHUT, {
      buoc: PHUT,
      may: GIAM_TAI,
      moiNhip: async (ms) => {
        const phut = (ms - T0) / PHUT;
        if (phut === 5) await voiGio(ms, () => ghiSuKien(k.dot, { loai: 'doi-ke-hoach', kieu: 'day-len', hang: 'hang-a', truoc: 'hang-b' }));
        if (phut === 8) await voiGio(ms, () => ghiSuKien(k.dot, { loai: 'fetch-loi', ly_do: 'mạng', can_phan: true }));
        if (phut === 30) thuc(k, ms);
        if ((await viecDung(goi, k)).length === 1) co.push(phut);
      },
    });
    const lien = co.every((p, i) => i === 0 || p === co[i - 1] + 1);
    return `có việc từ phút ${co[0]} tới phút ${lien ? co.at(-1) : 'đứt quãng'} · ${dongDung(k).length} dòng`;
  });
  await them('nhịp cách 3 phút', 'có việc, không muộn hơn phút 30', CAU2.cham, async () => {
    let dau = null;
    await chayToi(goi, k, soMoi(), T0 + 60 * PHUT, {
      buoc: 3 * PHUT,
      may: GIAM_TAI,
      moiNhip: async (ms) => {
        if (dau === null && (await viecDung(goi, k)).length === 1) dau = (ms - T0) / PHUT;
      },
    });
    return dau === null ? 'không có việc' : dau <= 30 ? 'có việc, không muộn hơn phút 30' : `có việc ở phút ${dau}`;
  });
  const toiNguong = async () => {
    const so = soMoi();
    await chayToi(goi, k, so, T0 + 20 * PHUT, { may: GIAM_TAI });
    return so;
  };
  const dem = async () => `${(await viecDung(goi, k)).length} việc · ${dongDung(k).length} dòng`;
  await them('đã báo rồi hở 3 phút', '1 việc · 1 dòng', CAU2.dong, async () => {
    const so = await toiNguong();
    so.now += 3 * PHUT;
    await nhip(goi, k, so);
    return dem();
  });
  await them('thêm 10 phút nhịp', '1 việc · 1 dòng', CAU2.dong, async () => {
    const so = await toiNguong();
    so.now += 30 * GIAY;
    await chayToi(goi, k, so, T0 + 30 * PHUT);
    return dem();
  });
  await them('giám sát thức', '1 việc · 1 dòng', CAU2.thuc, async () => {
    const so = await toiNguong();
    thuc(k, so.now + 10 * GIAY);
    so.now += 30 * GIAY;
    await nhip(goi, k, so);
    return dem();
  });
  const LOI_HET = [
    ['hết: máy thôi báo nặng', (so) => (cliDuoc(k.p2, ['xin', 's4', '--slug', 'hang-b'], { ms: so.now }), Object.assign(so, NHE))],
    ['hết: đơn được cấp', (so) => Object.assign(so, NHE)],
    ['hết: đơn được rút', (so) => cliDuoc(k.p1, ['rut', 's4'], { ms: so.now })],
  ];
  for (const [ten, lam] of LOI_HET) {
    await them(ten, '1 việc → 0 việc', CAU2.het, async () => {
      const so = await toiNguong();
      const truoc = (await viecDung(goi, k)).length;
      so.now += 30 * GIAY;
      lam(so);
      await nhip(goi, k, so);
      return `${truoc} việc → ${(await viecDung(goi, k)).length} việc`;
    });
  }
  const nguong = (x) => suaCauHinh(k, (c) => ({ ...c, suc_khoe: { ...c.suc_khoe, dot_dung_phut: x } }));
  await them('ngưỡng 10', 'phút 9,5: 0 · phút 10: 1', CAU2.moc, async () => {
    nguong(10);
    const so = soMoi();
    await chayToi(goi, k, so, T0 + 9.5 * PHUT, { may: GIAM_TAI });
    const truoc = (await viecDung(goi, k)).length;
    so.now += 30 * GIAY;
    await nhip(goi, k, so);
    return `phút 9,5: ${truoc} · phút 10: ${(await viecDung(goi, k)).length}`;
  });
  for (const x of [0, '20']) {
    await them(`ngưỡng ${JSON.stringify(x)}`, 'từ chối, nêu suc_khoe.dot_dung_phut', CAU2.hinh, async () => {
      nguong(x);
      const loi = await nhip(goi, k, soMoi()).then(() => null, (e) => e.message);
      return loi?.includes('suc_khoe.dot_dung_phut') ? 'từ chối, nêu suc_khoe.dot_dung_phut' : `không từ chối (${loi})`;
    });
  }
  return hang;
}
test('VB-2 dot dung that thi goi mot lan va con do', async () => {
  const k = khoDot();
  const lai = chup(k);
  const hang = await doVB2(GOI, k, lai);
  assert.equal(hang.length, SO_HANG_2);
  assert.deepEqual(inMaTran('VB-2', hang), []);
  console.log(`  ${hang.length}/${SO_HANG_2} hàng`);
  const MUTANT = [
    ['m1', ['giám sát thức'], CAU2.thuc, ['viec-cho.mjs', '  if (dung) ra.push', '  if (dung && !daThuc(dung.bao_luc)) ra.push']],
    ['m2', ['thêm 10 phút nhịp'], CAU2.dong, ['phat-lich.mjs', 'if (dotDung?.bao_luc && dotDung.bao_luc !== cu.dot_dung?.bao_luc)', 'if (dotDung?.bao_luc)']],
    ['m3', ['hết: máy thôi báo nặng'], CAU2.het, ['phat-lich.mjs', '  if (!lyDoMay) return null;\n', '  if (!lyDoMay) return cu;\n']],
    ['m4', ['nhịp cách 3 phút'], CAU2.cham, ['phat-lich.mjs', 'const quang = quangHopLe(cu) ? cu : null;', 'const quang = quangHopLe(cu) && cach <= TRAN_DEM_DUNG_MS ? cu : null;']],
    ['m5', ['đổi lý do 20′'], CAU2.doi, ['phat-lich.mjs', 'const quang = quangHopLe(cu) ? cu : null;', 'const quang = quangHopLe(cu) && cu.ly_do === lyDo ? cu : null;']],
  ];
  for (const [ten, chi, cau, tiem] of MUTANT) {
    const h = await doVB2(banSaoTiem([tiem]), k, lai, chi);
    assert.deepEqual([...new Set(cauHong(h))], [cau], `mutant ${ten} phải đỏ ở «${chi.join(', ')}»: ${h.map((x) => x.thuc_te).join(' | ')}`);
  }
});
test('VB-2 trang thai hong va dong ho lui khong lam luat gay', async () => {
  const k = khoDot({ suaCfg: voiDinh });
  const lai = chup(k);
  const HONG = [{ tu: 'x', dem_giay: 5 }, { tu: iso(T0), dem_giay: null, ly_do: 'x', bao_luc: null }, { tu: iso(T0), dem_giay: -9, ly_do: 'x', bao_luc: null }, 'x', []];
  for (const h of HONG) {
    lai();
    cliDuoc(k.p1, ['xin', 's4', '--slug', 'hang-a'], { ms: T0 });
    const so = soMoi();
    await chayToi(GOI, k, so, T0, { may: GIAM_TAI });
    ghiJ(path.join(k.dot, 'trang-thai.json'), { ...trangThai(k.dot), dot_dung: h });
    so.now += 30 * GIAY;
    await chayToi(GOI, k, so, T0 + 20 * PHUT);
    assert.equal((await viecDung(GOI, k)).length, 0, `${JSON.stringify(h)}: quãng mở lại từ nhịp đọc trạng thái hỏng`);
    so.now += 30 * GIAY;
    await nhip(GOI, k, so);
    assert.equal((await viecDung(GOI, k)).length, 1, `${JSON.stringify(h)}: trạng thái hỏng làm luật im`);
    assert.equal(trangThai(k.dot).dot_dung.dem_giay, 1200);
  }
  lai();
  cliDuoc(k.p1, ['xin', 's4', '--slug', 'hang-a'], { ms: T0 });
  const so = soMoi();
  await chayToi(GOI, k, so, T0 + 10 * PHUT, { may: GIAM_TAI });
  so.now -= 5 * PHUT;
  await nhip(GOI, k, so);
  assert.equal(trangThai(k.dot).dot_dung.dem_giay, 600, 'đồng hồ lùi: cộng 0, không trừ');
});

// ── VB-3 — bảy lý do đúng để im ─────────────────────────────────────────────────────────────────────────────────────
// Mỗi hàng: `dung` chạy ở T0 trước nhịp đầu; `them` là lý do; `vang` thay nó ở lượt đối chứng (vắng → không làm gì).
function dotKhac() {
  const kho = tam('vb-khac-');
  const dot = path.join(kho, '.acceptance-runs', 'dieu-phoi-thu2');
  fs.mkdirSync(dot, { recursive: true });
  const lk = path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai');
  fs.symlinkSync(dot, lk);
  return { kho, dot, dong: () => fs.rmSync(lk) };
}
const xinS4 = (k) => cliDuoc(k.p1, ['xin', 's4', '--slug', 'hang-a'], { ms: T0 });
const giuKhac = async (goi) => {
  const b = dotKhac();
  const { giuMay } = await nap(goi, 'may.mjs');
  assert.equal(giuMay(b.dot, { kho: b.kho, phien: 'P9' }).duoc, true);
  return b;
};
const LY_DO = {
  a: { dung: xinS4, them: (k, goi) => giuKhac(goi) },
  b: {
    dung: () => {},
    // P2 đang giữ lượt gộp: P1 đứng sau, đơn ghim của nó chưa tới lượt. Đối chứng: P1 giữ lượt gộp, đơn ghim đã tới lượt.
    them: async (k, goi) => {
      cliDuoc(k.p2, ['xin', 'merge', '--slug', 'hang-b'], { ms: T0 });
      await nhip(goi, k, soMoi(GIAM_TAI));
      cliDuoc(k.p1, ['xin', 'merge', '--slug', 'hang-a'], { ms: T0 });
      cliDuoc(k.p1, ['xin', 'ghim-lai', '--slug', 'hang-a'], { ms: T0 });
    },
    vang: async (k, goi) => {
      cliDuoc(k.p1, ['xin', 'merge', '--slug', 'hang-a'], { ms: T0 });
      await nhip(goi, k, soMoi(GIAM_TAI));
      cliDuoc(k.p1, ['xin', 'ghim-lai', '--slug', 'hang-a'], { ms: T0 });
    },
  },
  c: { dung: xinS4, them: (k) => cliDuoc(k.kho, ['pha', 'dang-ban-giao', '--boi', 't', '--ly-do', 'thu'], { ms: T0 }) },
  d: {
    dung: xinS4,
    them: () => {},
    // Cửa sổ 5 giờ đã 95 %, đặt lại ở phút 44; đọc lại mỗi 10 phút để lần đọc còn tươi.
    moiNhip: (k, ms) => {
      if ((ms - T0) % (10 * PHUT) === 0) {
        cliDuoc(k.kho, ['han-muc', '--nguon', 'statusline', '--phien', 's-gs', '--doc', JSON.stringify({ rate_limits: { five_hour: { used_percentage: 95, resets_at: (T0 + 44 * PHUT) / 1000 } } })], { ms });
      }
    },
  },
  e: { dung: () => {}, them: (k) => hopDong(k.p1, 'hang-a', 'verified'), vang: xinS4 },
  f: {
    dung: () => {},
    them: async (k, goi) => {
      cliDuoc(k.p2, ['xin', 'duong-nen', '--slug', 'hang-b'], { ms: T0 });
      await nhip(goi, k, soMoi(NHE));
      assert.equal(chuKhoa(k.dot, 'duong-nen')?.phien, 'P2', 'bộ dựng (f): P2 chưa được cấp lượt nặng');
      xinS4(k);
    },
    vang: xinS4,
  },
  g: { dung: xinS4, them: () => {}, haiNhip: true },
};
const CAC_LY_DO = Object.keys(LY_DO);
async function chayLyDo(goi, k, lai, ma, co) {
  lai();
  suaCauHinh(k, (c) => ({ ...voiDinh(c), han_thue_phut: { ...c.han_thue_phut, 'duong-nen': 90 }, ...(ma === 'b' ? { ghim_lai_chi_dau_hang_gop: true } : {}) }));
  const L = LY_DO[ma];
  L.dung(k);
  if (co) await L.them(k, goi);
  else await L.vang?.(k, goi);
  const so = soMoi(GIAM_TAI);
  const moi = co && L.moiNhip ? (ms) => L.moiNhip(k, ms) : null;
  if (moi) moi(so.now);
  if (co && L.haiNhip) {
    await nhip(goi, k, so);
    so.now += 40 * PHUT;
    await nhip(goi, k, so);
  } else await chayToi(goi, k, so, T0 + 40 * PHUT, { buoc: PHUT, moiNhip: moi });
  return `${(await viecDung(goi, k)).length} việc · ${dongDung(k).length} dòng`;
}
test('VB-3 bay ly do dung de im', async () => {
  const k = khoDot();
  const lai = chup(k);
  const IM = '0 việc · 0 dòng';
  const GOI1 = '1 việc · 1 dòng';
  const im = [];
  const goi = [];
  for (const ma of CAC_LY_DO) {
    im.push(hangCau(`(${ma}) có lý do`, IM, await chayLyDo(GOI, k, lai, ma, true), `(${ma}) gọi oan`));
    goi.push(hangCau(`(${ma}) bỏ lý do`, GOI1, await chayLyDo(GOI, k, lai, ma, false), `(${ma}) đối chứng không gọi`));
  }
  // (a′): khoá máy thuộc một đợt đã đóng — không phải lý do để im.
  const themCu = LY_DO.a.them;
  LY_DO.a.them = async (k2, g) => (await giuKhac(g)).dong();
  goi.push(hangCau('(a′) khoá của đợt đã đóng', GOI1, await chayLyDo(GOI, k, lai, 'a', true), '(a′) khoá đã chết làm luật im'));
  LY_DO.a.them = themCu;
  assert.deepEqual(inMaTran('VB-3', [...im, ...goi]), []);
  console.log(`  ${im.filter((h) => h.dat).length}/7 im · ${goi.filter((h) => h.dat).length}/8 gọi`);
  const GO = {
    a: ['phat-lich.mjs', '  if (dotKhacGiu) return null;\n', ''],
    b: ['phat-lich.mjs', '.filter((d) => !chuaToiLuotGop(d))', ''],
    c: ['phat-lich.mjs', "  if (pha !== 'dang-chay') return null;\n", ''],
    d: ['phat-lich.mjs', '  if (choDatLai) return null;\n', ''],
    e: ['phat-lich.mjs', '  if (don.length === 0) return null;\n', ''],
    f: ['phat-lich.mjs', '  if (nangChay) return null;\n', ''],
    g: ['phat-lich.mjs', 'Math.min(cach, TRAN_DEM_DUNG_MS)', 'cach'],
  };
  const MONG = { a: ['a'], b: ['b'], c: ['c'], d: ['d'], e: ['b', 'e'], f: ['f'], g: ['g'] };
  for (const [ten, tiem] of Object.entries(GO)) {
    const m = banSaoTiem([tiem]);
    const h = [];
    for (const ma of CAC_LY_DO) h.push(hangCau(ma, IM, await chayLyDo(m, k, lai, ma, true), `(${ma}) gọi oan`));
    assert.deepEqual(cauHong(h), MONG[ten].map((x) => `(${x}) gọi oan`), `mutant ${ten}: ${h.map((x) => `${x.hang} ${x.thuc_te}`).join(' | ')}`);
  }
});

// ── VB-4 — câu hỏi mang tên hồ sơ ───────────────────────────────────────────────────────────────────────────────────
const hoi = (k, goi, cau, hoSo = null, ms = T0) => cliDuoc(k.kho, ['hoi', '--phien', 's-gs', '--cau', cau, ...(hoSo ? ['--ho-so', hoSo] : [])], { goi, ms }).replace(/^hoi: /, '').trim();
const soCau = (k, goi) => (xemJ(k, T0 + PHUT, goi).hoi_chu_kho ?? []).length;
const CAU4 = { ky: 'ký rồi mà câu còn', duyet: 'duyệt phạm vi làm mất câu', sauKy: 'hỏi sau khi ký mà câu biến mất', vo: 'câu không tên hồ sơ biến mất', cu: 'đọc nhầm bản cũ' };
async function doVB4(goi, k, lai) {
  const hang = [];
  const them = (ten, mong, cau, chay) => {
    lai();
    hang.push(hangCau(ten, mong, chay(), cau));
  };
  them('ký sau khi hỏi', '1 → 0', CAU4.ky, () => {
    hopDong(k.p1, 'hang-a', 'approved');
    hoi(k, goi, 'gộp chưa?', 'hang-a');
    const truoc = soCau(k, goi);
    hopDong(k.p1, 'hang-a', DA_KY);
    return `${truoc} → ${soCau(k, goi)}`;
  });
  them('mới duyệt phạm vi', '1 → 1', CAU4.duyet, () => {
    hopDong(k.p1, 'hang-a', 'draft');
    hoi(k, goi, 'chọn lối nào?', 'hang-a');
    const truoc = soCau(k, goi);
    hopDong(k.p1, 'hang-a', 'approved');
    return `${truoc} → ${soCau(k, goi)}`;
  });
  them('hỏi lúc đã ký', '1 → 0 sau hoi-xong', CAU4.sauKy, () => {
    hopDong(k.p1, 'hang-a', DA_KY);
    const ma = hoi(k, goi, 'gỡ cờ chưa?', 'hang-a');
    const truoc = soCau(k, goi);
    if (truoc) cliDuoc(k.kho, ['hoi-xong', ma], { goi, ms: T0 + PHUT });
    return `${truoc} → ${soCau(k, goi)} sau hoi-xong`;
  });
  them('không tên hồ sơ', '1 → 0 sau hoi-xong', CAU4.vo, () => {
    hopDong(k.p1, 'hang-a', 'approved');
    const ma = hoi(k, goi, 'đổi máy lúc nào?');
    hopDong(k.p1, 'hang-a', DA_KY);
    const truoc = soCau(k, goi);
    if (truoc) cliDuoc(k.kho, ['hoi-xong', ma], { goi, ms: T0 + PHUT });
    return `${truoc} → ${soCau(k, goi)} sau hoi-xong`;
  });
  them('P1 giữ bản cũ, P2 ký sau khi hỏi', '1 → 0', CAU4.cu, () => {
    hopDong(k.p1, 'hang-a', 'approved');
    hopDong(k.p2, 'hang-a', 'approved');
    hoi(k, goi, 'gộp chưa?', 'hang-a');
    const truoc = soCau(k, goi);
    hopDong(k.p2, 'hang-a', DA_KY);
    return `${truoc} → ${soCau(k, goi)}`;
  });
  them('P2 đã ký, hỏi, rồi P1 lấy bản mới về', '1 → 1', CAU4.sauKy, () => {
    hopDong(k.p1, 'hang-a', 'approved');
    hopDong(k.p2, 'hang-a', DA_KY);
    hoi(k, goi, 'gỡ cờ chưa?', 'hang-a');
    const truoc = soCau(k, goi);
    hopDong(k.p1, 'hang-a', DA_KY);
    return `${truoc} → ${soCau(k, goi)}`;
  });
  return hang;
}
test('VB-4 cau hoi roi bang khi ho so da ky', async () => {
  const k = khoDot();
  const lai = chup(k);
  const hang = await doVB4(GOI, k, lai);
  assert.equal(hang.length, 6);
  assert.deepEqual(inMaTran('VB-4', hang), []);
  console.log(`  ${hang.length}/6 hàng`);
  const MUTANT = [
    ['m1', CAU4.duyet, ['hoi.mjs', 'DA_THONG.includes(', "[...DA_THONG, 'approved'].includes("]],
    ['m2', CAU4.sauKy, ['hoi.mjs', 'h.ho_so_da_ky === false && ', '']],
    ['m3', CAU4.cu, ['hoi.mjs', 'cacBan(thuMuc, slug).some(', 'cacBan(thuMuc, slug).slice(0, 1).some(']],
  ];
  for (const [ten, cau, tiem] of MUTANT) {
    const h = await doVB4(banSaoTiem([tiem]), k, lai);
    assert.ok(cauHong(h).includes(cau), `mutant ${ten} phải ra «${cau}»: ${cauHong(h).join(' | ')}`);
  }
});
test('VB-4 ma ho so go sai', () => {
  const k = khoDot();
  const truoc = bamCay(k.dot);
  for (const la of ['../x', 'a/b', '..', 'a b']) {
    const r = cli(k.kho, ['hoi', '--phien', 's-gs', '--cau', 'x?', '--ho-so', la]);
    assert.equal(r.ma, 2, `«${la}» phải bị từ chối: ${r.out}`);
    assert.match(r.err, /--ho-so/);
  }
  assert.equal(bamCay(k.dot), truoc, 'mã sai mà vẫn ghi vào đợt');
  // Hồ sơ chưa có ở đâu: câu ở lại tới khi có lệnh đóng.
  const ma = hoi(k, GOI, 'x?', 'khong-co');
  assert.equal(soCau(k, GOI), 1);
  cliDuoc(k.kho, ['hoi-xong', ma]);
  assert.equal(soCau(k, GOI), 0);
});

// ── VB-5 — câu chỉ chủ kho trả lời được ─────────────────────────────────────────────────────────────────────────────
const CAU5 = { chua: 'câu mới tới mà không gọi', thuc: 'gọi lại sau khi đã thức', dong: 'lệnh đóng không đóng câu', loi: 'tệp đóng mang lời', p2: 'P2 đóng được câu của P1', khac: 'đóng được yêu cầu loại khác', loai: 'không tách được câu chỉ chủ kho trả lời' };
const TRA_LOI = 'LOI-CHU-KHO-GO';
const lenhDongCau = (out) => / đóng câu: (.+)$/m.exec(out.split('\n')[1] ?? '')?.[1] ?? null;
const chayIn = (lenh, cwd, ms) => spawnSync('sh', ['-c', lenh], { cwd, env: { ...envGio(ms), NODE_OPTIONS: `--import=${GIO_GIA}` }, encoding: 'utf8' });
async function doVB5(goi, k, lai) {
  const hang = [];
  lai();
  const out = cliDuoc(k.p1, ['yeu-cau', 'can-nguoi', '--noi-dung', '{"cau_hoi":"a hay b?"}'], { goi, ms: T0 });
  const ma = out.split('\n')[0];
  const lenh = lenhDongCau(out);
  const so = soMoi(NHE, T0 + 10 * GIAY);
  await nhip(goi, k, so);
  const goiCau = () => suKien(k.dot).filter((e) => e.can_phan === true && (e.id === ma || (e.loai === 'cho-nguoi' && e.loai_cho === 'can-nguoi'))).length;
  hang.push(hangCau('chưa thức', '1 việc · 1 dòng gọi', `${(await viec(goi, k)).length} việc · ${goiCau()} dòng gọi`, CAU5.chua));
  hang.push(hangCau('loại của việc', '["yeu-cau:can-nguoi"]', JSON.stringify(danhThuc(k, so.now, goi).viec), CAU5.loai));
  thuc(k, T0 + PHUT, goi);
  so.now = T0 + PHUT + 10 * GIAY;
  await nhip(goi, k, so);
  const bang = () => (trangThai(k.dot).cho_nguoi ?? []).length;
  hang.push(hangCau('đã thức, chưa trả lời', '0 việc · 1 trên bảng', `${(await viec(goi, k)).length} việc · ${bang()} trên bảng`, CAU5.thuc));
  // P2 đóng câu của P1 → từ chối, không đổi byte nào.
  let truoc = bamCay(k.dot);
  const r2 = chayIn(lenh ?? 'exit 97', k.p2, so.now);
  hang.push(hangCau('P2 đóng câu của P1', 'mã 1 · không đổi tệp', `mã ${r2.status} · ${bamCay(k.dot) === truoc ? 'không đổi tệp' : 'tệp đổi'}`, CAU5.p2));
  fs.rmSync(path.join(k.dot, 'tra-loi', `${ma}.json`), { force: true });
  // P1 đóng một yêu cầu loại khác → từ chối.
  const maKhac = cliDuoc(k.p1, ['yeu-cau', 'khac', '--noi-dung', '{"cau_hoi":"x"}'], { goi, ms: T0 + 20 * GIAY }).split('\n')[0];
  truoc = bamCay(k.dot);
  const r3 = cli(k.p1, ['yeu-cau-xong', maKhac], { goi, ms: so.now });
  hang.push(hangCau('P1 đóng yêu cầu khác', 'mã 1 · không đổi tệp', `mã ${r3.ma} · ${bamCay(k.dot) === truoc ? 'không đổi tệp' : 'tệp đổi'}`, CAU5.khac));
  fs.rmSync(path.join(k.dot, 'yeu-cau', `${maKhac}.json`));
  // Chủ kho trả lời trong phiên của P1, rồi P1 chạy đúng lệnh đã in.
  hook(k.p1, 'UserPromptSubmit', { session_id: 's-p1', prompt: TRA_LOI }, so.now);
  const r = chayIn(lenh ?? 'exit 97', k.p1, so.now);
  so.now += 10 * GIAY;
  await nhip(goi, k, so);
  hang.push(hangCau('P1 chạy lệnh đóng đã in', 'mã 0 · 0 việc · 0 trên bảng', `mã ${r.status} · ${(await viec(goi, k)).length} việc · ${bang()} trên bảng`, CAU5.dong));
  const tep = docJ(path.join(k.dot, 'tra-loi', `${ma}.json`)) ?? {};
  const coLoi = execFileSync('sh', ['-c', `grep -rl ${TRA_LOI} . | wc -l`], { cwd: k.dot, encoding: 'utf8' }).trim();
  hang.push(hangCau('tệp đóng', `boi,ket_qua,luc · da-tra-loi · P1 · ${iso(so.now - 10 * GIAY)} · 0 tệp mang lời`, `${Object.keys(tep).sort().join(',')} · ${tep.ket_qua} · ${tep.boi} · ${tep.luc} · ${coLoi} tệp mang lời`, CAU5.loi));
  return hang;
}
test('VB-5 cau can nguoi khong goi lai sau khi thuc va day tu dong', async () => {
  const k = khoDot();
  const lai = chup(k);
  const hang = await doVB5(GOI, k, lai);
  assert.equal(hang.length, 7);
  assert.deepEqual(inMaTran('VB-5', hang), []);
  assert.match(fs.readFileSync(path.join(GOI, 'scripts', 'mau', 'LUAT.md'), 'utf8'), /yeu-cau-xong/, 'khuôn luật đợt chưa nêu lệnh đóng');
  const MUTANT = [
    ['m1', CAU5.thuc, ['viec-cho.mjs', "    if (y.du?.loai === 'can-nguoi' && daThuc(y.luc)) continue;\n", '']],
    ['m2', CAU5.loi, ['ghi.mjs', "{ ket_qua: 'da-tra-loi', boi: day.id, luc", "{ ly_do: 'x', ket_qua: 'da-tra-loi', boi: day.id, luc"]],
    ['m3', CAU5.p2, ['ghi.mjs', '  if (yc.phien !== day.id) throw', '  if (false) throw']],
    ['m4', CAU5.loai, ['viec-cho.mjs', "con: y.du?.loai ?? '?'", 'con: undefined']],
  ];
  for (const [ten, cau, tiem] of MUTANT) {
    const h = await doVB5(banSaoTiem([tiem]), k, lai);
    assert.ok(cauHong(h).includes(cau), `mutant ${ten} phải ra «${cau}»: ${cauHong(h).join(' | ')}`);
  }
});
test('VB-5 dong lai mot cau da co tra loi khong de loi cu', () => {
  const k = khoDot();
  const ma = cliDuoc(k.p1, ['yeu-cau', 'can-nguoi', '--noi-dung', '{"cau_hoi":"a?"}']).split('\n')[0];
  cliDuoc(k.kho, ['tra-loi', ma, '--ket-qua', 'duyet', '--ly-do', 'chủ kho chọn a']);
  const p = path.join(k.dot, 'tra-loi', `${ma}.json`);
  const truoc = fs.readFileSync(p, 'utf8');
  for (let i = 0; i < 2; i++) cliDuoc(k.p1, ['yeu-cau-xong', ma], { ms: T0 + PHUT });
  assert.equal(fs.readFileSync(p, 'utf8'), truoc);
  for (const la of ['P1-99', '../x']) assert.equal(cli(k.p1, ['yeu-cau-xong', la]).ma, 1, la);
});

// ── VB-6 — nút gộp chỉ người bấm được ───────────────────────────────────────────────────────────────────────────────
const CAU6 = { gop: 'nút gộp thành việc chờ', quyen: 'mất hộp xin quyền' };
const DAU_XANH = [{ __typename: 'CheckRun', name: 'gate', status: 'COMPLETED', conclusion: 'SUCCESS' }];
// PR 7 của P1 xanh hết, chỉ người bấm gộp được: git thật của kho thử, gh giả.
function ioGop(k, so) {
  const sha = git(k.p1, 'rev-parse', 'HEAD');
  const goc = taoIo(so);
  return {
    ...goc,
    chay: (cmd, args, o) => {
      if (cmd === 'git') return execFileSync('git', args, { cwd: k.kho, env: ENV, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      if (cmd !== 'gh') return goc.chay(cmd, args, o);
      if (args[1] === 'view') return JSON.stringify({ number: 7, state: 'OPEN', headRefOid: sha, headRefName: 'p1', baseRefName: 'main', statusCheckRollup: DAU_XANH });
      if (args[1] === 'list' && args.includes('--head')) return JSON.stringify(args[args.indexOf('--head') + 1] === 'p1' ? [{ number: 7, headRefOid: sha, statusCheckRollup: DAU_XANH }] : []);
      return '[]';
    },
  };
}
function duaPrGop(k) {
  const p = path.join(k.dot, 'dieu-khien.json');
  ghiJ(p, { ...docJ(p), tu_merge: true });
  hopDong(k.p1, 'hang-a', DA_KY);
  fs.writeFileSync(path.join(k.p1, 'PRODUCT-INVARIANTS.md'), 'luật sản phẩm\n');
  git(k.p1, 'add', '-A');
  git(k.p1, 'commit', '-q', '-m', 'pr 7');
  git(k.p1, 'push', '-q', 'origin', 'p1');
}
async function doVB6(goi, k) {
  const so = soMoi(NHE, T0 + PHUT);
  const io = ioGop(k, so);
  await nhip(goi, k, so, io);
  const bang = (trangThai(k.dot).cho_nguoi ?? []).map((c) => c.loai).sort();
  const vc = (await viec(goi, k)).filter((v) => v.loai === 'cho-nguoi').map((v) => v.con ?? v.mo_ta).sort();
  const dong = Object.fromEntries(suKien(k.dot).filter((e) => e.loai === 'cho-nguoi').map((e) => [e.loai_cho, e.can_phan]));
  return { bang, vc, dong };
}
test('VB-6 nut gop o bang cua chu kho khong o viec cho', async () => {
  const k = khoDot();
  duaPrGop(k);
  hook(k.p2, 'Notification', { session_id: 's-p2', notification_type: 'permission_prompt', message: 'xin quyền' }, T0);
  hook(k.p1, 'Notification', { session_id: 's-p1', notification_type: 'idle_prompt', message: 'chờ' }, T0);
  const luu = path.join(tam('vb-chup-'), 'dot');
  fs.cpSync(k.dot, luu, { recursive: true });
  const lai = () => {
    fs.rmSync(k.dot, { recursive: true, force: true });
    fs.cpSync(luu, k.dot, { recursive: true });
  };
  const r = await doVB6(GOI, k);
  assert.deepEqual(r.bang, ['bam-gop', 'idle_prompt', 'permission_prompt'], 'bộ dựng: bảng của chủ kho phải có cả ba');
  assert.deepEqual(r.vc, ['idle_prompt', 'permission_prompt'], CAU6.gop);
  assert.deepEqual(r.dong, { 'bam-gop': false, idle_prompt: true, permission_prompt: true });
  console.log(`  ${r.bang.length} trên bảng · ${r.vc.length} việc chờ`);
  lai();
  const m1 = await doVB6(banSaoTiem([['viec-cho.mjs', "    if (c.du?.loai === 'bam-gop') continue;\n", '']]), k);
  assert.equal(m1.vc.includes('bam-gop') ? CAU6.gop : 'mutant m1 không đỏ', CAU6.gop);
  lai();
  const m2 = await doVB6(banSaoTiem([['viec-cho.mjs', "    if (c.du?.loai === 'bam-gop') continue;\n", '    continue;\n']]), k);
  assert.equal(m2.vc.includes('permission_prompt') ? 'mutant m2 không đỏ' : CAU6.quyen, CAU6.quyen);
});

// ── VB-7 — dòng tin quá hạn kèm lệnh đóng chạy được ─────────────────────────────────────────────────────────────────
const CAU7 = { vang: 'dòng tin quá hạn không kèm lệnh', tuChoi: 'lệnh đóng bị từ chối' };
function doVB7(goiGoc) {
  // Gói chép vào `<thư mục đợt>/loi/` như lệnh `chay` làm; tên thư mục kho có dấu cách nên đường của lệnh phải được bọc.
  const k = khoDot({ tienTo: 'vb kho ' });
  const loi = path.join(k.dot, 'loi');
  fs.cpSync(path.join(goiGoc, 'scripts'), loi, { recursive: true });
  const chay = (tep, cwd, doiSo, ms) => {
    const r = spawnSync(process.execPath, ['--import', GIO_GIA, path.join(loi, tep), ...doiSo], { cwd, env: envGio(ms), encoding: 'utf8' });
    assert.equal(r.status, 0, `${doiSo.join(' ')}: ${r.stderr}`);
    return r.stdout;
  };
  chay('tin.mjs', k.p1, ['HỎI', 'G', 'xong chưa?'], T0);
  chay('tin.mjs', k.kho, ['HỎI', 'P1', 'tới đâu rồi?'], T0);
  chay('tin.mjs', k.p1, ['GIAO', 'P2', 'dọn thư mục thử', '--ket-qua', 'thư mục sạch'], T0);
  const ms = T0 + 61 * PHUT;
  const dongTin = () => chay('dieu-phoi.mjs', k.kho, ['xem'], ms).split('\n').filter((d) => d.includes('tin quá hạn'));
  const NOI = { 'P1 → G': k.kho, 'G → P1': k.kho, 'P1 → P2': k.p2 };
  const ra = [];
  for (const [vai, cwd] of Object.entries(NOI)) {
    const truoc = dongTin();
    const dong = truoc.find((d) => d.includes(`· ${vai} ·`));
    assert.ok(dong, `bộ dựng: thiếu dòng tin quá hạn ${vai}: ${truoc.join(' | ')}`);
    const lenh = / đóng: (.+)$/.exec(dong)?.[1] ?? null;
    if (!lenh) {
      ra.push({ vai, cau: CAU7.vang });
      continue;
    }
    if (vai === 'P1 → P2') assert.match(dong, /chạy ở P2/, 'dòng giữa hai dãy không nêu dãy phải chạy');
    const r = chayIn(lenh.replace(/<[^>]*>/, 'xong rồi'), cwd, ms);
    const sau = dongTin();
    if (r.status !== 0) ra.push({ vai, cau: CAU7.tuChoi, err: r.stderr });
    else if (sau.length !== truoc.length - 1 || sau.some((d) => d.includes(`· ${vai} ·`))) ra.push({ vai, cau: 'chạy lệnh đóng mà dòng còn' });
    else ra.push({ vai, cau: null });
  }
  return ra;
}
test('VB-7 dong tin qua han kem lenh dong chay duoc', () => {
  const r = doVB7(GOI);
  assert.deepEqual(r.filter((x) => x.cau).map((x) => `${x.vai}: ${x.cau} ${x.err ?? ''}`), []);
  console.log(`  ${r.filter((x) => !x.cau).length}/3 lệnh chạy được`);
  const m = doVB7(banSaoTiem([['dieu-phoi.mjs', "v.tu === 'G' ?", "v.tu !== 'G' ?"]]));
  assert.ok(m.some((x) => x.cau === CAU7.tuChoi), `mutant phải ra «${CAU7.tuChoi}»: ${JSON.stringify(m)}`);
});

// ── VB-8 — mở thẳng phiên, không dặn bấm nút ────────────────────────────────────────────────────────────────────────
// «từ chip»: lời ở khuôn luật đợt không dùng chữ «bấm», chỉ nói phiên «mở từ chip».
const MAU_CAM = [/bấm chip/, /mở chip/, /từ chip/, /chờ người bấm/];
const NAM_NGUON = ['commands/open.md', 'commands/resume.md', 'scripts/mau/LUAT.md', 'README.md', 'scripts/tiep-tuc.mjs'];
const khopCam = (chu) => MAU_CAM.filter((m) => m.test(chu)).map(String);
const dinhCam = (doc) => NAM_NGUON.filter((t) => khopCam(doc(t)).length).map((t) => `lời dặn bấm nút còn ở ${path.basename(t)}`);
const cacBuoc = (md) => md.split(/\n(?=\d+\. )/).slice(1);
const docGoi = (goi) => (t) => fs.readFileSync(path.join(goi, t), 'utf8');
test('VB-8 mo thang phien khong dan bam nut', () => {
  assert.deepEqual(dinhCam(docGoi(GOI)), []);
  for (const t of ['commands/open.md', 'commands/resume.md']) {
    const du = cacBuoc(docGoi(GOI)(t)).filter((b) => [/công cụ mở phiên/, /`mo-chip`/, /ghi_danh/, /app không mở được phiên/, /số dãy còn chờ/].every((m) => m.test(b)));
    assert.equal(du.length, 1, `${t}: phải có đúng một bước nêu công cụ mở phiên, mo-chip, ghi_danh và đường lùi kèm số dãy còn chờ`);
  }
  // Vật chạy được: kế hoạch máy đọc vẫn mang tên hành động cũ.
  const k = khoDot();
  hook(k.kho, 'PostToolUse', { session_id: 's-gs' }, T0);
  const kq = JSON.parse(cliDuoc(k.kho, ['tiep-tuc', '--phien', 's-gs', '--json'], { ms: T0 + 20 * PHUT }));
  const p1 = kq.ke_hoach.find((d) => (d.day ?? d.id) === 'P1');
  assert.equal(p1?.hanh_dong, 'mo-chip', JSON.stringify(kq.ke_hoach));
  assert.match(p1.ghi_danh, /ghi-danh P1/);
  // Mutant: chèn lại câu cũ.
  const m = path.join(tam('vb-tiem-'), 'goi');
  fs.cpSync(GOI, m, { recursive: true });
  fs.appendFileSync(path.join(m, 'commands', 'resume.md'), '\n   - `mo-chip`: mở chip cho dãy.\n');
  assert.deepEqual(dinhCam(docGoi(m)), ['lời dặn bấm nút còn ở resume.md']);
});
test('VB-8 doi chung duong: goc vong khop o tung nguon', { skip: THIEU_GOC }, () => {
  const cu = (t) => execFileSync('git', ['show', `${GOC_VONG}:plugins/dispatch/${t}`], { cwd: KIT, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  assert.equal(dinhCam(cu).length, NAM_NGUON.length, `bộ mẫu không khớp đủ năm nguồn ở gốc vòng: ${dinhCam(cu).join(' | ')}`);
});

// ── VB-9 — giờ xin, và dòng nào cũng có giờ ─────────────────────────────────────────────────────────────────────────
const CAU9 = { xin: 'thiếu dòng giờ xin', gio: 'dòng sổ mất giờ' };
const coGio = (e) => typeof e?.luc === 'string' && /^\d{4}-\d\d-\d\dT/.test(e.luc) && Number.isFinite(Date.parse(e.luc));
const dongXin = (k) => suKien(k.dot).filter((e) => e.loai === 'xin-luot');
async function doVB9(goi, k, lai) {
  const loi = [];
  const mong = (cau, thucTe, mongDoi) => {
    if (JSON.stringify(thucTe) !== JSON.stringify(mongDoi)) loi.push({ cau, ct: `${JSON.stringify(thucTe)} ≠ ${JSON.stringify(mongDoi)}` });
  };
  // Xin → một dòng; cấp → đơn mất, dòng còn.
  lai();
  cliDuoc(k.p1, ['xin', 's4', '--slug', 'hang-a'], { goi, ms: T0 + 7 * GIAY });
  const pDon = path.join(k.dot, 'xin', 'P1-s4.json');
  const luc = docJ(pDon).luc;
  const rut = (e) => [e.phien, e.don, e.hang, e.xin_luc, e.xep_lai ?? null, e.can_phan];
  mong(CAU9.xin, dongXin(k).map(rut), [['P1', 's4', 'hang-a', luc, null, false]]);
  await nhip(goi, k, soMoi(NHE, T0 + PHUT));
  mong('đơn được cấp mà tệp đơn còn hay dòng mất', [fs.existsSync(pDon), chuKhoa(k.dot, 's4')?.phien ?? null, dongXin(k).length], [false, 'P1', 1]);
  // Lượt hỏng ở máy phụ được xếp lại: đường mã thật của may-phu, máy phụ giả không nối được.
  lai();
  suaCauHinh(k, (c) => ({ ...c, may_phu: { ten: 'Mini Thu', ssh: 'gia', kho: '/khong/co' } }));
  cliDuoc(k.p1, ['xin', 'ghim-lai', '--slug', 'hang-a'], { goi, ms: T0 });
  await nhip(goi, k, soMoi(NHE, T0 + PHUT));
  assert.equal(chuKhoa(k.dot, 'phu')?.phien, 'P1', 'bộ dựng: đơn ghim chưa vào khe máy phụ');
  const { chayLenhNang } = await nap(goi, 'may-phu.mjs');
  await voiGio(T0 + 5 * PHUT, () => chayLenhNang({ cwd: k.p1, lenh: ['true'], io: { dich: () => '/khong/co', ssh: () => ({ status: 255 }), ghiRa: () => {} }, nowMs: () => T0 + 5 * PHUT, choKhoaChinh: async () => false }));
  mong(CAU9.xin, dongXin(k).map(rut), [['P1', 'ghim-lai', 'hang-a', iso(T0), null, false], ['P1', 'ghim-lai', 'hang-a', iso(T0), true, false]]);
  // Bị từ chối → không dòng nào.
  lai();
  suaCauHinh(k, (c) => ({ ...c, ghim_lai_chi_dau_hang_gop: true }));
  assert.equal(cli(k.p1, ['xin', 'ghim-lai', '--slug', 'hang-a'], { goi }).ma, 1, 'bộ dựng: đơn ghim phải bị từ chối');
  mong('đơn bị từ chối mà có dòng', dongXin(k).length, 0);
  // Trùng tệp ở Cổng Phạm vi.
  lai();
  hopDong(k.p2, 'hang-b', 'approved');
  await nhip(goi, k, soMoi(NHE, T0));
  cliDuoc(k.kho, ['hang', 'vung', 'hang-a', '--vung', 'app/b/**'], { goi, ms: T0 + PHUT });
  const tt = suKien(k.dot).filter((e) => e.loai === 'trung-tep' && e.voi_hang === 'hang-b');
  mong(CAU9.gio, tt.map((e) => [coGio(e) ? e.luc : `không phải giờ: ${e.luc}`, e.luc_xet ?? null]), [[iso(T0 + PHUT), 'cong-pham-vi']]);
  // Mọi nhãn không phải mốc thời gian, kể cả nhãn mà bộ đọc giờ của Node nhận nhầm.
  const { ghiSuKien } = await nap(goi, 'dot.mjs');
  for (const [nhan, ra] of [['abc', iso(T0)], [null, iso(T0)], [5, iso(T0)], ['cong-pham-vi 2', iso(T0)], ['2026', iso(T0)], ['2026-99-99T00:00:00Z', iso(T0)], ['2026-12-01T00:00:00.000Z', '2026-12-01T00:00:00.000Z']]) {
    await voiGio(T0, () => ghiSuKien(k.dot, { loai: 'thu', luc: nhan }));
    mong(CAU9.gio, suKien(k.dot).at(-1).luc, ra);
  }
  return loi;
}
test('VB-9 so giu gio xin va moi dong co gio that', async () => {
  const k = khoDot();
  const lai = chup(k);
  assert.deepEqual((await doVB9(GOI, k, lai)).map((x) => `${x.cau}: ${x.ct}`), []);
  const m1 = await doVB9(banSaoTiem([['dot.mjs', 'laMocGio(luc) ? luc : new Date().toISOString()', 'luc === undefined ? new Date().toISOString() : luc']]), k, lai);
  assert.deepEqual([...new Set(m1.map((x) => x.cau))], [CAU9.gio]);
  const m2 = await doVB9(banSaoTiem([['ghi.mjs', "  ghiSuKien(thuMuc, { loai: 'xin-luot'", "  if (false) ghiSuKien(thuMuc, { loai: 'xin-luot'"]]), k, lai);
  assert.ok(m2.some((x) => x.cau === CAU9.xin), JSON.stringify(m2));
});

// ── VB-10 — đọc thư mục đợt cũ, và đảo về gói cũ ────────────────────────────────────────────────────────────────────
function goiGocVong() {
  const d = tam('vb-goc-');
  const tar = execFileSync('git', ['archive', GOC_VONG, 'plugins/dispatch'], { cwd: KIT, maxBuffer: 256 * 1024 * 1024 });
  execFileSync('tar', ['-x', '-C', d], { input: tar });
  return path.join(d, 'plugins', 'dispatch');
}
// Vòng thật của bộ phát lịch: nhịp ném thì ghi sự kiện `loi-nhip` thay vì ném ra ca.
async function vong(goi, k, so) {
  const { taoVong } = await nap(goi, 'phat-lich.mjs');
  const goc = ioThu(so);
  await voiGio(so.now, () => taoVong(k.dot, { ...goc, chay: (c, a, o) => (c === 'git' && a[0] === 'fetch' ? '' : goc.chay(c, a, o)) }, () => so.now)());
}
const loiNhip = (k) => suKien(k.dot).filter((e) => e.loai === 'loi-nhip').map((e) => e.ly_do);
test('VB-10 doc thu muc cu va dao ve goi cu', { skip: THIEU_GOC }, async () => {
  const CU = goiGocVong();
  const k = khoDot({ goi: CU, suaCfg: voiDinh });
  thuc(k, T0, CU);
  hopDong(k.p2, 'hang-b', 'approved');
  hoi(k, CU, 'đổi máy lúc nào?', null, T0 + 10 * GIAY);
  cliDuoc(k.p1, ['yeu-cau', 'can-nguoi', '--noi-dung', '{"cau_hoi":"a hay b?"}'], { goi: CU, ms: T0 + 10 * GIAY });
  cliDuoc(k.p1, ['xin', 's4', '--slug', 'hang-a'], { goi: CU, ms: T0 + 10 * GIAY });
  const so = soMoi(GIAM_TAI, T0 + 20 * GIAY);
  await vong(CU, k, so);
  cliDuoc(k.kho, ['hang', 'vung', 'hang-a', '--vung', 'app/b/**'], { goi: CU, ms: T0 + 25 * GIAY });
  assert.deepEqual([suKien(k.dot).filter((e) => e.loai === 'giam-tai' && e.can_phan === true).length, suKien(k.dot).filter((e) => e.loai === 'trung-tep' && !coGio(e)).length], [1, 1], 'bộ dựng: sổ cũ phải có dòng giảm tải gọi và dòng trùng tệp mất giờ');
  const taiCu = async (goi) => (await viec(goi, k)).filter((v) => v.mo_ta.startsWith('giam-tai')).length;
  assert.equal(await taiCu(CU), 1, 'đối chứng: gói cũ liệt giảm tải là việc chờ');
  // Gói đang kiểm đọc và chạy tiếp trên thư mục ấy.
  so.now += 30 * GIAY;
  await vong(GOI, k, so);
  const x = xemJ(k, so.now);
  cliDuoc(k.kho, ['chan-doan', '--json', '--chi-tiet'], { ms: so.now });
  danhThuc(k, so.now);
  const mon = [
    hangMoi('lỗi nhịp', '[]', JSON.stringify(loiNhip(k))),
    hangMoi('câu hỏi', 1, (x.hoi_chu_kho ?? []).length),
    hangMoi('yêu cầu cần chủ kho', 1, (trangThai(k.dot).cho_nguoi ?? []).filter((c) => c.loai === 'can-nguoi').length),
    hangMoi('đơn đang chờ', 's4', docJ(path.join(k.dot, 'xin', 'P1-s4.json'))?.loai),
    hangMoi('việc chờ giảm tải', 0, await taiCu(GOI)),
  ];
  assert.deepEqual(inMaTran('VB-10', mon), []);
  console.log(`  ${mon.length}/5 món đọc được`);
  // Đường đảo: đợt đã khai ngưỡng và đã có quãng đứng; gói cũ vẫn chạy nhịp và đọc được.
  suaCauHinh(k, (c) => ({ ...c, suc_khoe: { ...c.suc_khoe, dot_dung_phut: 10 } }));
  so.now += 30 * GIAY;
  await vong(GOI, k, so);
  assert.ok(trangThai(k.dot).dot_dung, 'bộ dựng: trạng thái phải mang khoá dot_dung trước khi đảo');
  so.now += 30 * GIAY;
  await vong(CU, k, so);
  assert.deepEqual(loiNhip(k), [], 'gói cũ lỗi nhịp trên thư mục gói mới vừa ghi');
  assert.equal(trangThai(k.dot).nhip_cuoi, iso(so.now), 'gói cũ chưa chạy trọn nhịp');
  xemJ(k, so.now, CU);
  // Kho không có commit gốc vòng: ca bị bỏ CÓ TÊN, và lệnh đo coi đó là đỏ.
  const { NODE_TEST_CONTEXT: _bo, ...env } = process.env;
  const r = spawnSync('bash', [path.join(KIT, '_acceptance', 'viec-cho-bao-dung', 'rang', 'chay.sh'), 'VB-10'], { env: { ...env, VB_GOC_VONG: '0'.repeat(40) }, encoding: 'utf8' });
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stdout, /không đọc được ở đây/);
});

// ── VB-11 — chẩn đoán nói riêng việc chờ chủ kho ────────────────────────────────────────────────────────────────────
const CAU11 = { hoi: 'lời báo thiếu câu hỏi chủ kho', gop: 'lời báo thiếu nút gộp', gs: 'lời báo thiếu câu giám sát' };
const mucChuKho = (k, ms, goi) => JSON.parse(cliDuoc(k.kho, ['chan-doan', '--json', '--chi-tiet', '--phien', 's-gs'], { goi, ms })).find((m) => m.muc === 'viec-chu-kho') ?? null;
async function dungVB11(goi, k) {
  const ma = cliDuoc(k.p1, ['yeu-cau', 'can-nguoi', '--noi-dung', '{"cau_hoi":"a hay b?"}'], { goi, ms: T0 }).split('\n')[0];
  hook(k.p2, 'Notification', { session_id: 's-p2', notification_type: 'permission_prompt', message: 'xin quyền' }, T0 + 10 * GIAY);
  hoi(k, goi, 'chọn lối nào?', null, T0 + 20 * GIAY);
  const so = soMoi(NHE, T0 + PHUT);
  await nhip(goi, k, so, ioGop(k, so));
  thuc(k, T0 + 2 * PHUT, goi);
  return ma;
}
const loaiChuKho = (m) => (m?.chi_tiet?.ds ?? []).map((v) => v.loai);
test('VB-11 chan doan noi rieng viec cho chu kho', async () => {
  const { canAnh } = await nap(GOI, 'khung.mjs');
  const k = khoDot();
  await nhip(GOI, k, soMoi(NHE, T0 - PHUT));
  assert.equal(mucChuKho(k, T0 - PHUT, GOI), null, 'không việc nào chờ chủ kho thì không có mục');
  duaPrGop(k);
  const luu = path.join(tam('vb-chup-'), 'dot');
  fs.cpSync(k.dot, luu, { recursive: true });
  const lai = () => {
    fs.rmSync(k.dot, { recursive: true, force: true });
    fs.cpSync(luu, k.dot, { recursive: true });
  };
  const ma = await dungVB11(GOI, k);
  const luc = T0 + 3 * PHUT;
  const m = mucChuKho(k, luc, GOI);
  assert.deepEqual(loaiChuKho(m), ['can-nguoi', 'permission_prompt', 'hoi', 'bam-gop'], 'thiếu việc chờ chủ kho, hoặc sai thứ tự');
  assert.equal(m.trang_thai, 'vang');
  assert.ok(m.chi_tiet.ds[0].mo_ta.includes('a hay b?'), 'câu của dãy phải giữ nguyên văn');
  assert.ok(m.chi_tiet.ds[2].mo_ta.includes('chọn lối nào?'), 'câu giám sát phải giữ nguyên văn');
  assert.equal(m.chi_tiet.ds.length, canAnh(xemJ(k, luc)).length, 'số việc lệch số «cần anh» của khung');
  console.log(`  ${m.chi_tiet.ds.length}/4 việc của chủ kho`);
  cliDuoc(k.p1, ['yeu-cau-xong', ma], { ms: luc });
  assert.deepEqual(loaiChuKho(mucChuKho(k, luc, GOI)), ['permission_prompt', 'hoi', 'bam-gop']);
  const MUTANT = [
    ['m1', CAU11.hoi, 'can-nguoi', ['viec-cho.mjs', "    if (y.du?.loai !== 'can-nguoi') continue;\n", '    continue;\n']],
    ['m2', CAU11.gop, 'bam-gop', ['viec-cho.mjs', "  for (const c of docThuMuc(thuMuc, 'cho-nguoi')) ra.push(", "  for (const c of docThuMuc(thuMuc, 'cho-nguoi').filter((x) => x.du?.loai !== 'bam-gop')) ra.push("]],
    ['m3', CAU11.gs, 'hoi', ['viec-cho.mjs', '  for (const h of hoiMo(thuMuc)) ra.push(', '  for (const h of []) ra.push(']],
  ];
  for (const [ten, cau, loai, tiem] of MUTANT) {
    lai();
    const goi = banSaoTiem([tiem]);
    await dungVB11(goi, k);
    const co = loaiChuKho(mucChuKho(k, luc, goi));
    assert.equal(co.length === 3 && !co.includes(loai) ? cau : `mutant ${ten} không đỏ: ${co.join(',')}`, cau);
  }
});
test('VB-11 loi lenh noi lai lay viec cho anh tu muc cua chu kho', () => {
  const b5 = cacBuoc(docGoi(GOI)('commands/resume.md')).find((b) => b.startsWith('5. '));
  assert.match(b5, /«việc chờ anh»[^.]*mục `viec-chu-kho`/);
  assert.doesNotMatch(b5, /việc chờ là mục `viec-cho`/);
});

// ── VB-12 — câu quên đóng không che một dãy đứng im ─────────────────────────────────────────────────────────────────
const CAU12 = { im: 'dãy đứng im không ai hay', thua: 'gọi thừa khi câu vừa hỏi', lap: 'gọi lặp vì câu quên đóng', mat: 'mất dãy rảnh thường', moi: 'câu mới mà gọi thêm', may: 'chờ máy trả lời mà gọi' };
async function doVB12(goi, k, lai) {
  const hang = [];
  const hookGoi = (ten, du, ms) => {
    const r = spawnSync(process.execPath, ['--import', GIO_GIA, path.join(goi, 'scripts', 'hook-cho-nguoi.mjs')], { cwd: k.p1, env: envGio(ms), input: JSON.stringify({ cwd: k.p1, hook_event_name: ten, session_id: 's-p1', ...du }), encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
  };
  const canh = async ({ go = false, dong = false, them = null, thucSau = false }) => {
    lai();
    const hoiCau = (loai, ms) => cliDuoc(k.p1, ['yeu-cau', loai, '--noi-dung', '{"cau_hoi":"a?"}'], { goi, ms }).split('\n')[0];
    const ma = hoiCau('can-nguoi', T0);
    const so = soMoi(NHE, T0 + 10 * GIAY);
    await nhip(goi, k, so);
    thuc(k, T0 + PHUT, goi);
    if (go) hookGoi('UserPromptSubmit', { prompt: 'a' }, T0 + 2 * PHUT);
    if (dong) cliDuoc(k.p1, ['yeu-cau-xong', ma], { goi, ms: T0 + 3 * PHUT });
    if (them) hoiCau(them, T0 + 3 * PHUT);
    hookGoi('Notification', { notification_type: 'idle_prompt', message: 'chờ' }, T0 + 5 * PHUT);
    so.now = T0 + 5 * PHUT + 10 * GIAY;
    await nhip(goi, k, so);
    if (thucSau) thuc(k, T0 + 6 * PHUT, goi);
    const v = danhThuc(k, T0 + 7 * PHUT, goi).viec.filter((x) => x === 'cho-nguoi:idle_prompt').length;
    const dong1 = suKien(k.dot).filter((e) => e.loai === 'cho-nguoi' && e.loai_cho === 'idle_prompt' && e.can_phan === true).length;
    const bang = (trangThai(k.dot).cho_nguoi ?? []).filter((c) => c.loai === 'idle_prompt').length;
    return `${v} việc · ${dong1} dòng gọi · ${bang} trên bảng`;
  };
  const IM = '0 việc · 0 dòng gọi · 0 trên bảng';
  hang.push(hangCau('chưa ai gõ', IM, await canh({}), CAU12.thua));
  hang.push(hangCau('đã gõ, câu còn mở', '1 việc · 1 dòng gọi · 1 trên bảng', await canh({ go: true }), CAU12.im));
  hang.push(hangCau('đã gõ, câu còn mở, giám sát đã thức', '0 việc · 1 dòng gọi · 1 trên bảng', await canh({ go: true, thucSau: true }), CAU12.lap));
  hang.push(hangCau('câu đã đóng, giám sát đã thức', '1 việc · 1 dòng gọi · 1 trên bảng', await canh({ go: true, dong: true, thucSau: true }), CAU12.mat));
  hang.push(hangCau('thêm câu mới chưa ai gõ', IM, await canh({ go: true, them: 'can-nguoi' }), CAU12.moi));
  hang.push(hangCau('thêm yêu cầu giám sát trả lời', IM, await canh({ go: true, them: 'khac' }), CAU12.may));
  return hang;
}
test('VB-12 cau quen dong khong che day dung im', async () => {
  const k = khoDot();
  const lai = chup(k);
  const hang = await doVB12(GOI, k, lai);
  assert.equal(hang.length, 6);
  assert.deepEqual(inMaTran('VB-12', hang), []);
  console.log(`  ${hang.length}/6 hàng`);
  const MUTANT = [
    ['m1', CAU12.im, ['hook-cho-nguoi.mjs', 'if (mo.some((f) => !daNoi(thuMuc, f)))', 'if (mo.length > 0)']],
    ['m2', CAU12.thua, ['hook-cho-nguoi.mjs', 'if (mo.some((f) => !daNoi(thuMuc, f)))', 'if (false)']],
    ['m3', CAU12.lap, ['viec-cho.mjs', '    if (c.du?.con_cau === true && daThuc(c.luc)) continue;\n', '']],
    ['m4', CAU12.mat, ['viec-cho.mjs', 'c.du?.con_cau === true && daThuc(c.luc)', 'daThuc(c.luc)']],
  ];
  for (const [ten, cau, tiem] of MUTANT) {
    const h = await doVB12(banSaoTiem([tiem]), k, lai);
    assert.ok(cauHong(h).includes(cau), `mutant ${ten} phải ra «${cau}»: ${cauHong(h).join(' | ')}`);
  }
});
