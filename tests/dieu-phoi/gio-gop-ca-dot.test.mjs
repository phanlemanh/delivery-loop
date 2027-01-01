// Ca đo của hồ sơ gio-gop-ca-dot (hàng DP15, bản nhỏ). Tên ca «GC-<n> …» = AC-<n>; đề bài từng ca: evals.yaml của hồ sơ.
// Đợt thử do mã sinh: kho git tạm có origin trần, mỗi dãy một worktree thật, đợt mở bằng lệnh `mo` thật; đơn, câu hỏi, yêu cầu,
// hộp xin quyền, nhịp sống ghi bằng lệnh và hook thật dưới đồng hồ giả nạp trước; nhịp là `motNhip`/`taoVong` thật. Chỉ `gh` là
// giả: một tệp chạy được đứng đầu PATH, trả danh sách ca ghi sẵn. Bảng mong đợi viết trước, so bằng nhau cả số hàng. Mutant chạy
// trên bản sao TRỌN gói (banSaoTiem ném khi bước tiêm không áp). Chiều đỏ nằm trong lịch sử: commit ca đứng trước commit mã.
//   bash _acceptance/gio-gop-ca-dot/rang/chay.sh GC-1
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DA_THONG } from '../../plugins/dispatch/scripts/phat-lich.mjs';
import { GB, banSaoTiem as tiemThuong, chuKhoa, docJ, nap, suKien, taoIo, trangThai } from './loi/suc-khoe-chung.mjs';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..');
const GOI = path.join(KIT, 'plugins', 'dispatch');
// Gốc vòng: bản gói trước vòng (GC-7). Biến môi trường chỉ để thử chiều «kho không có sha ấy».
const GOC_VONG = process.env.GC_GOC_VONG ?? 'ed8e0f52b';
const coGocVong = spawnSync('git', ['cat-file', '-e', `${GOC_VONG}^{commit}`], { cwd: KIT, stdio: 'ignore' }).status === 0;
const THIEU_GOC = !coGocVong && 'không đọc được ở đây: kho không có commit gốc vòng';

const DA_KY = DA_THONG[0];
const T0 = Date.parse('2026-12-29T03:00:00Z');
const PHUT = 60_000;
const GIO = 60 * PHUT;

const canDon = [];
after(() => {
  for (const d of canDon) fs.rmSync(d, { recursive: true, force: true });
});
const tam = (tienTo = 'gc-') => {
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

// ── Đồng hồ giả và gh giả ───────────────────────────────────────────────────────────────────────────────────────────
const GIO_GIA = path.join(tam('gc-gio-'), 'gio.mjs');
fs.writeFileSync(GIO_GIA, [
  'const ms = Number(process.env.GC_GIO_MS);',
  'if (Number.isFinite(ms) && process.env.GC_GIO_MS !== undefined) {',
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
// Giờ trên khối: viết lại ở đây để ca không mượn hàm của vật. Cùng ngày thì «HH:MM», khác ngày thì thêm ngày.
function gio(luc, now) {
  const d = new DATE_THAT(luc);
  const n = new DATE_THAT(now);
  const hai = (x) => String(x).padStart(2, '0');
  const hm = `${hai(d.getHours())}:${hai(d.getMinutes())}`;
  return d.toDateString() === n.toDateString() ? hm : `${hm} ngày ${hai(d.getDate())}/${hai(d.getMonth() + 1)}`;
}

const GH_DIR = tam('gc-gh-');
const GH_DS = path.join(GH_DIR, 'ds.json');
fs.writeFileSync(path.join(GH_DIR, 'gh'), `#!/bin/sh\n[ -f "${GH_DS}" ] || { echo '[]'; exit 0; }\n[ "$(cat "${GH_DS}")" = HONG ] && { echo 'khong noi duoc' >&2; exit 1; }\ncat "${GH_DS}"\n`, { mode: 0o755 });
const datPr = (ds) => fs.writeFileSync(GH_DS, ds === 'HONG' ? 'HONG' : JSON.stringify(ds.map((n) => ({ headRefName: n }))));
datPr([]);

const ENV = {
  ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && !k.startsWith('CLAUDE_') && !k.startsWith('DIEU_PHOI_') && k !== 'NODE_TEST_CONTEXT' && k !== 'NODE_OPTIONS')),
  PATH: `${GH_DIR}:${process.env.PATH}`,
};
const envGio = (ms) => ({ ...ENV, DIEU_PHOI_MAY_DIR: process.env.DIEU_PHOI_MAY_DIR, GC_GIO_MS: String(ms), DIEU_PHOI_NOW_MS: String(ms) });
const CO_GIT = ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', '-c', 'maintenance.auto=false', '-c', 'gc.auto=0'];
// `ms`: giờ ghi của commit, cả tác giả lẫn người ghi.
const gitLuc = (ms, cwd, ...a) => execFileSync('git', [...CO_GIT, ...a], { cwd, env: { ...ENV, GIT_COMMITTER_DATE: iso(ms), GIT_AUTHOR_DATE: iso(ms) }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const git = (cwd, ...a) => gitLuc(T0 - 10 * GIO, cwd, ...a);

function cli(cwd, doiSo, { goi = GOI, ms = T0, input } = {}) {
  const r = spawnSync(process.execPath, ['--import', GIO_GIA, path.join(goi, 'scripts', 'dieu-phoi.mjs'), ...doiSo], { cwd, env: envGio(ms), encoding: 'utf8', input: input ?? '' });
  return { ma: r.status, out: r.stdout ?? '', err: r.stderr ?? '' };
}
function cliDuoc(cwd, doiSo, tuyChon) {
  const r = cli(cwd, doiSo, tuyChon);
  assert.equal(r.ma, 0, `${doiSo.join(' ')}: ${r.err}`);
  return r.out;
}
function hook(cwd, ten, du, ms) {
  const lenh = docJ(path.join(GOI, 'hooks', 'hooks.json')).hooks[ten][0].hooks[0].command.split('${CLAUDE_PLUGIN_ROOT}').join(GOI);
  const r = spawnSync('sh', ['-c', lenh], { cwd, env: { ...envGio(ms), NODE_OPTIONS: `--import=${GIO_GIA}` }, input: JSON.stringify({ cwd, hook_event_name: ten, ...du }), encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
}

// ── Đợt thử ─────────────────────────────────────────────────────────────────────────────────────────────────────────
// `hang`: mỗi phần tử {slug, day, ma?, sau?, tep?}; dãy suy từ đó. `ten`: tên việc đặt vào một tệp lộ trình của kho thử.
function khoDot({ goi = GOI, hang, ten = null, quyen = false } = {}) {
  datPr([]);
  process.env.DIEU_PHOI_MAY_DIR = tam('gc-may-');
  const kho = tam('gc-kho-');
  const origin = path.join(tam('gc-org-'), 'origin.git');
  git(kho, 'init', '-q', '--bare', '-b', 'main', origin);
  git(kho, 'init', '-q', '-b', 'main');
  git(kho, 'remote', 'add', 'origin', origin);
  fs.writeFileSync(path.join(kho, '.gitignore'), '.acceptance-runs/\n');
  fs.writeFileSync(path.join(kho, 'DOC.md'), 'tài liệu\n');
  if (ten) ghiJ(path.join(kho, 'lo-trinh.json'), { hang: ten });
  git(kho, 'add', '-A');
  git(kho, 'commit', '-q', '-m', 'goc');
  git(kho, 'push', '-q', 'origin', 'main');
  const cha = tam('gc-wt-');
  const wt = {};
  const day = [...new Set(hang.map((h) => h.day))];
  for (const d of day) {
    const nhanh = d.toLowerCase();
    git(kho, 'worktree', 'add', '-q', '-b', nhanh, path.join(cha, nhanh));
    wt[d] = fs.realpathSync(path.join(cha, nhanh));
  }
  const dir = path.join(kho, 'goi', 'dot-thu');
  ghiJ(path.join(dir, 'dieu-phoi.config.json'), docJ(path.join(goi, 'scripts', 'mau', 'dieu-phoi.config.json')));
  ghiJ(path.join(dir, 'hang-viec.json'), {
    dot: '',
    day: day.map((id) => ({ id, worktree: wt[id] })),
    hang: hang.map((h, i) => ({ uu_tien: i + 1, ranh_gioi: [`app/${h.slug}/**`], ...h })),
    ngoai_hang_merge: [],
  });
  fs.writeFileSync(path.join(dir, 'LUAT-rieng.md'), '# Luật riêng\n');
  fs.mkdirSync(path.join(kho, '_acceptance'), { recursive: true });
  fs.writeFileSync(path.join(kho, '_acceptance', 'config.yaml'), 'schema_version: 1\ndieu_phoi:\n  goi_dot: goi/dot-{ten}\n');
  cliDuoc(kho, ['mo', 'thu', '--phien', 's-gs'], { goi, ms: T0 - 9 * GIO });
  cliDuoc(kho, ['pha', 'dang-chay', '--boi', 't', '--ly-do', 'thu', ...(quyen ? ['--tu-merge', 'co'] : [])], { goi, ms: T0 - 9 * GIO });
  const dot = fs.realpathSync(path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  fs.writeFileSync(path.join(dot, 'phat-lich.pid'), String(process.pid));
  return { kho, wt, dot, origin };
}
// Hợp đồng ghi và commit thật trong worktree của dãy, ở giờ do ca cấp.
function hopDong(cay, slug, status, ms, { commit = true } = {}) {
  const p = path.join(cay, '_acceptance', slug, 'contract.md');
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, `---\nslug: ${slug}\nstatus: ${status}\nrisk_tier: T2\n---\n\n# Hợp đồng\n`);
  if (commit) {
    gitLuc(ms, cay, 'add', '-A');
    gitLuc(ms, cay, 'commit', '-q', '-m', `${slug}: ${status}`);
  }
}
const song = (k, day, ms) => hook(k.wt[day], 'PostToolUse', { session_id: `s-${day.toLowerCase()}` }, ms);
const hop = (k, day, loai, ms) => hook(k.wt[day], 'Notification', { session_id: `s-${day.toLowerCase()}`, notification_type: loai, message: 'chờ' }, ms);

const NHE = { apLuc: 1, muc: 50 };
const soMoi = (now) => ({ now, ram: 100 * GB, swapTongM: 1024, swapDungM: 0, swapins: 0, ...NHE });
// Git của nhịp là git thật của kho thử; gh giả là cùng tệp các lệnh con đọc. `pr`: nhánh đang có nút gộp chờ người.
const ioNhip = (k, now, { pr = null, hongTai = false } = {}) => {
  const goc = taoIo(soMoi(now));
  return {
    ...goc,
    chay: (cmd, args, o) => {
      if (cmd === 'git' && args[0] === 'fetch' && hongTai) throw new Error('mạng hỏng');
      if (cmd === 'git') return execFileSync('git', args, { cwd: k.kho, env: ENV, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      if (cmd !== 'gh') return goc.chay(cmd, args, o);
      const sha = pr ? git(k.kho, 'rev-parse', `origin/${pr}`) : null;
      const xanh = [{ __typename: 'CheckRun', name: 'gate', status: 'COMPLETED', conclusion: 'SUCCESS' }];
      if (args[1] === 'view') return JSON.stringify({ number: 7, state: 'OPEN', headRefOid: sha, headRefName: pr, baseRefName: 'main', statusCheckRollup: xanh });
      if (args[1] === 'list' && args.includes('--head')) return JSON.stringify(args[args.indexOf('--head') + 1] === pr ? [{ number: 7, headRefOid: sha, statusCheckRollup: xanh }] : []);
      return execFileSync(path.join(GH_DIR, 'gh'), [], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    },
  };
};
async function nhip(k, now, { goi = GOI, ...o } = {}) {
  const { motNhip } = await nap(goi, 'phat-lich.mjs');
  return voiGio(now, () => motNhip(k.dot, ioNhip(k, now, o)));
}
async function vong(k, now, { goi = GOI, ...o } = {}) {
  const { taoVong } = await nap(goi, 'phat-lich.mjs');
  return voiGio(now, () => taoVong(k.dot, ioNhip(k, now, o), () => now)());
}
const so = (k) => fs.readFileSync(path.join(k.dot, 'su-kien.jsonl'), 'utf8');
const dongSo = (k, loai) => suKien(k.dot).filter((e) => e.loai === loai);
const canPhan = (k) => suKien(k.dot).filter((e) => e.can_phan === true).length;
const lucGhi = (cay, tep) => iso(Date.parse(git(cay, 'log', '-1', '--format=%cI', '--', tep)));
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
// Chụp thư mục đợt và thư mục máy; trả hàm khôi phục. Worktree và git không bị chạm.
function chup(k) {
  const luu = tam('gc-chup-');
  const cap = [[k.dot, path.join(luu, 'dot')], [process.env.DIEU_PHOI_MAY_DIR, path.join(luu, 'may')]];
  for (const [tu, den] of cap) fs.cpSync(tu, den, { recursive: true, verbatimSymlinks: true });
  return () => {
    for (const [tu, den] of cap) {
      for (const t of fs.readdirSync(tu)) fs.rmSync(path.join(tu, t), { recursive: true, force: true });
      fs.cpSync(den, tu, { recursive: true, verbatimSymlinks: true });
    }
  };
}

// ── Đọc khối ────────────────────────────────────────────────────────────────────────────────────────────────────────
const TRANG_THAI = ['đang chấm', 'đang ghim lại', 'đang đo nền', 'đang gộp', 'đang làm', 'đứng', 'ngoài sổ', 'nơi khác'];
const LA_TRANG_THAI = new RegExp(`^   (.*?) {2,}(${TRANG_THAI.join('|')}) {2,}(.*)$`);
function docKhoi(chu) {
  const dong = chu.replace(/\n$/, '').split('\n');
  const viec = new Map();
  for (const d of dong) {
    const m = LA_TRANG_THAI.exec(d);
    if (m) {
      assert.ok(!viec.has(m[1]), `một việc hai dòng: ${m[1]}`);
      viec.set(m[1], { tt: m[2], chu: m[3] });
    }
  }
  const cuoi = (nhan) => dong.find((d) => d.startsWith(`   ${nhan} `))?.slice(nhan.length + 3).trim() ?? null;
  return { dau: dong[0], so: Number(/còn (\d+) việc chưa gộp/.exec(dong[0])?.[1]), viec, ke: cuoi('Việc kế'), may: cuoi('Máy'), thieu: dong.filter((d) => d.includes('danh sách có thể thiếu')), chu };
}
const khoi = (k, ms, { goi = GOI } = {}) => docKhoi(cliDuoc(k.kho, ['tien-do'], { goi, ms }));
const dien = (k, ms, dong, { goi = GOI } = {}) => cli(k.kho, ['tien-do', '--dien', '-'], { goi, ms, input: `${dong.join('\n')}\n` });
const laChay = (d) => d.tt.startsWith('đang ') || (d.tt !== 'đứng' && !d.chu.startsWith('đứng, '));
// So hai bảng bằng nhau cả số hàng; trả tên các hàng lệch.
function lech(mong, co) {
  const ten = [...new Set([...Object.keys(mong), ...co.keys()])];
  return ten.filter((t) => !mong[t] || !co.has(t) || mong[t][0] !== co.get(t).tt || mong[t][1] !== co.get(t).chu);
}
function soBang(nhan, mong, co) {
  const sai = lech(mong, co);
  for (const t of sai) console.log(`  ✗ ${nhan} · ${t} · mong ${JSON.stringify(mong[t] ?? null)} · có ${JSON.stringify(co.get(t) ?? null)}`);
  assert.deepEqual(sai, [], nhan);
}
const ghim = (dung, cau, ten) => assert.equal(dung ? cau : `mutant ${ten} không đỏ`, cau);

// ── GC-1 — việc nào còn, việc nào chạy, giờ do giám sát điền ────────────────────────────────────────────────────────
const M1 = T0;
async function dungGC1() {
  const k = khoDot({
    hang: [
      { slug: 'giu-khoa', day: 'P1' },
      { slug: 'nhip-9', day: 'P2', ma: 'N9', tep: 'lo-trinh.json' },
      { slug: 'nhip-11', day: 'P3' },
      { slug: 'khong-nhip', day: 'P4' },
      { slug: 'da-gop', day: 'P5' },
    ],
    ten: [{ ma: 'N9', slug: 'nhip-9', ten_ngan: 'Gửi thư nhắc hạn' }],
  });
  for (const [d, s, tt] of [['P1', 'giu-khoa', 'implemented'], ['P2', 'nhip-9', 'approved'], ['P3', 'nhip-11', 'approved'], ['P4', 'khong-nhip', 'approved'], ['P5', 'da-gop', DA_KY]]) hopDong(k.wt[d], s, tt, M1 - 5 * GIO);
  git(k.wt.P5, 'push', '-q', 'origin', 'p5:main');
  git(k.kho, 'fetch', '-q', 'origin');
  song(k, 'P1', M1 - 40 * PHUT);
  song(k, 'P3', M1 - 11 * PHUT);
  song(k, 'P2', M1 - 9 * PHUT);
  cliDuoc(k.wt.P1, ['xin', 's4', '--slug', 'giu-khoa'], { ms: M1 - 30 * PHUT });
  await nhip(k, M1 - 29 * PHUT);
  assert.equal(chuKhoa(k.dot, 's4')?.slug, 'giu-khoa', 'bộ dựng: khoá chấm phải cấp cho giu-khoa');
  cliDuoc(k.kho, ['hoi', '--cau', 'chọn cỡ chữ nào?', '--ho-so', 'khong-nhip'], { ms: M1 - 20 * PHUT });
  return k;
}
const MONG1 = {
  'giu-khoa': ['đang chấm', 'chưa ước'],
  'Gửi thư nhắc hạn': ['đang làm', 'chưa ước'],
  'nhip-11': ['đứng', `chưa rõ vì sao, từ ${gio(M1 - 11 * PHUT, M1)}`],
  'khong-nhip': ['đứng', `chờ bạn trả lời: «chọn cỡ chữ nào?», từ ${gio(M1 - 20 * PHUT, M1)}`],
};
test('GC-1 moi viec chua gop mot dong, gio do giam sat dien', async () => {
  const k = await dungGC1();
  const truoc = so(k);
  const r = khoi(k, M1);
  soBang('chưa điền', MONG1, r.viec);
  assert.equal(r.so, 4, 'số ở dòng đầu');
  assert.match(r.dau, /^Đợt thu · \d\d\/\d\d \d\d:\d\d · còn 4 việc chưa gộp$/);
  assert.equal((r.chu.match(/chưa ước/g) ?? []).length, 2);
  assert.doesNotMatch(r.chu, /gộp khoảng/);
  assert.equal(so(k), truoc, 'in không điền không được ghi sổ');
  // Bốn lần điền sai, mỗi lần kèm một dòng đúng: không dòng nào lọt ra.
  const dung = 'gop | giu-khoa | 18:00 | 23:00';
  const sai = [
    ['giờ gộp cho việc đứng', 'gop | nhip-11 | 18:00 | 23:00', 'nhip-11'],
    ['giờ còn lại cho việc chạy', 'con | N9 | 3 | 9', 'Gửi thư nhắc hạn'],
    ['thiếu mốc muộn', 'gop | nhip-9 | 18:00', 'Gửi thư nhắc hạn'],
    ['việc lạ', 'gop | viec-la | 18:00 | 23:00', 'viec-la'],
  ];
  for (const [ten, dong, neu] of [...sai, ['ô mẫu chưa thay', 'gop | giu-khoa | <gộp khoảng> | <muộn là>', 'giu-khoa']]) {
    const x = dien(k, M1, [dung, dong]);
    assert.deepEqual([x.ma, x.out], [2, ''], ten);
    assert.ok(x.err.includes(neu), `${ten}: thông điệp phải nêu «${neu}» — có «${x.err.trim()}»`);
  }
  assert.equal(so(k), truoc, 'điền sai không được ghi sổ');
  const d = dien(k, M1, [dung, 'gop | N9 | 06:30 ngày 30 | 19:30', 'con | khong-nhip | 6 | 27 giờ']);
  assert.equal(d.ma, 0, d.err);
  soBang('điền đủ', {
    ...MONG1,
    'giu-khoa': ['đang chấm', 'gộp khoảng 18:00, muộn là 23:00'],
    'Gửi thư nhắc hạn': ['đang làm', 'gộp khoảng 06:30 ngày 30, muộn là 19:30'],
    'khong-nhip': ['đứng', `${MONG1['khong-nhip'][1]} · xong còn khoảng 6 giờ, muộn là 27 giờ`],
  }, docKhoi(d.out).viec);
  console.log(`  ${r.viec.size}/4 dòng · ${sai.length}/4 lần từ chối`);
  // Mutant.
  const chay = (thay) => khoi(k, M1, { goi: banSaoTiem(thay) });
  const m1 = chay([['tien-do.mjs', '  return DUNG; // bậc cuối\n', "  return dangChay('đang làm');\n"]]);
  ghim(m1.viec.get('nhip-11').chu === 'chưa ước', 'việc đang đứng mang chưa ước', 'm1');
  const m2 = chay([['tien-do.mjs', '  if (v.khoa) return dangChay(v.khoa);\n', '']]);
  ghim(m2.viec.get('giu-khoa').tt === 'đứng', 'việc đang chấm bị coi là đứng', 'm2');
  const m3 = chay([['tien-do.mjs', "const CHUA_UOC = 'chưa ước';", "const CHUA_UOC = 'gộp khoảng 18:00, muộn là 23:00';"]]);
  ghim(/gộp khoảng/.test(m3.chu), 'máy tự điền giờ', 'm3');
  const m4 = chay([['tien-do.mjs', "    if (tienDo.get(h.slug) === 'gop') continue;\n", '']]);
  ghim(m4.viec.has('da-gop'), 'việc đã gộp còn dòng', 'm4');
  const im = chay([[path.join('..', 'README.md'), '\n', '\nmột dòng tài liệu\n']]);
  assert.equal(im.chu, r.chu, 'sửa tài liệu không được đổi khối');
});

// ── GC-2 — mười hai nguồn của điều đang chờ ─────────────────────────────────────────────────────────────────────────
const M2 = T0;
const CHU_NGUON = {
  sau: 'chờ «cho-ky» gộp',
  o: 'chờ bạn duyệt dựng',
  truoc: 'chờ dãy D13 xong «dung-ranh»',
  nghi: 'chờ dãy D4 được cho chạy lại (giám sát gỡ)',
  duyet: 'chờ bạn duyệt phạm vi',
  ky: 'chờ bạn ký',
  hoi: 'chờ bạn trả lời: «',
  'can-nguoi': 'chờ bạn trả lời: «',
  quyen: 'chờ bạn cấp quyền',
  'nut-gop': 'chờ bạn bấm gộp',
  don: 'chờ lượt chấm (máy gỡ)',
  'don-gop': 'chờ lượt gộp (máy gỡ)',
};
async function dungGC2() {
  const k = khoDot({
    quyen: true,
    hang: [
      { slug: 'doi-viec', day: 'D1', sau: ['cho-ky'] },
      { slug: 'o-cho', day: 'D2', ma: 'OC' },
      { slug: 'dung-ranh', day: 'D13' },
      { slug: 'viec-sau', day: 'D13' },
      { slug: 'day-nghi', day: 'D4' },
      { slug: 'cho-duyet', day: 'D5' },
      { slug: 'cho-ky', day: 'D6' },
      { slug: 'co-cau', day: 'D7' },
      { slug: 'can-nguoi', day: 'D8' },
      { slug: 'xin-quyen', day: 'D9' },
      { slug: 'nut-gop', day: 'D10' },
      { slug: 'don-cham', day: 'D11' },
      { slug: 'don-gop', day: 'D12' },
      { slug: 'hai-nguon', day: 'D14' },
      { slug: 'khoa-quyen', day: 'D15' },
      { slug: 'nhip-ky', day: 'D16' },
      { slug: 'nhip-cau', day: 'D17' },
    ],
  });
  const pO = path.join(k.kho, '_acceptance', 'o-cho', 'opportunity.md');
  fs.mkdirSync(path.dirname(pO), { recursive: true });
  fs.writeFileSync(pO, '---\nslug: o-cho\nstage: discovery\ndecision:\n---\n');
  gitLuc(M2 - 7 * GIO, k.kho, 'add', '_acceptance');
  gitLuc(M2 - 7 * GIO, k.kho, 'commit', '-q', '-m', 'o');
  const st = { D13: ['dung-ranh', 'approved'], D5: ['cho-duyet', 'draft'], D6: ['cho-ky', 'verified'], D7: ['co-cau', 'approved'], D8: ['can-nguoi', 'approved'], D9: ['xin-quyen', 'approved'], D10: ['nut-gop', DA_KY], D11: ['don-cham', 'implemented'], D12: ['don-gop', DA_KY], D14: ['hai-nguon', 'draft'], D15: ['khoa-quyen', 'implemented'], D16: ['nhip-ky', 'verified'], D17: ['nhip-cau', 'approved'] };
  fs.writeFileSync(path.join(k.wt.D10, 'PRODUCT-INVARIANTS.md'), 'luật sản phẩm\n');
  Object.entries(st).forEach(([d, [s, tt]], i) => hopDong(k.wt[d], s, tt, M2 - 6 * GIO + i * PHUT));
  git(k.wt.D10, 'push', '-q', 'origin', 'd10');
  for (const d of Object.keys(k.wt)) song(k, d, M2 - 2 * GIO);
  await nhip(k, M2 - 100 * PHUT, { pr: 'd10' });
  assert.ok(fs.existsSync(path.join(k.dot, 'cho-nguoi', 'gop-7.json')), 'bộ dựng: nhịp phải ghi nút gộp chờ người');
  cliDuoc(k.wt.D15, ['xin', 's4', '--slug', 'khoa-quyen'], { ms: M2 - 99 * PHUT });
  await nhip(k, M2 - 98 * PHUT, { pr: 'd10' });
  assert.equal(chuKhoa(k.dot, 's4')?.slug, 'khoa-quyen', 'bộ dựng: khoá chấm phải cấp cho khoa-quyen');
  const o = { ms: M2 - 90 * PHUT };
  cliDuoc(k.kho, ['hang', 'nghi', 'D4'], o);
  cliDuoc(k.kho, ['hoi', '--cau', 'giữ nút cũ không?', '--ho-so', 'co-cau'], { ms: M2 - 89 * PHUT });
  cliDuoc(k.kho, ['hoi', '--cau', 'dùng màu nào?', '--ho-so', 'nhip-cau'], { ms: M2 - 88 * PHUT });
  cliDuoc(k.wt.D8, ['yeu-cau', 'can-nguoi', '--noi-dung', '{"cau_hoi":"ảnh lấy ở đâu?"}'], { ms: M2 - 87 * PHUT });
  cliDuoc(k.wt.D14, ['yeu-cau', 'can-nguoi', '--noi-dung', '{"cau_hoi":"tách hay gộp?"}'], { ms: M2 - 86 * PHUT });
  hop(k, 'D9', 'permission_prompt', M2 - 85 * PHUT);
  hop(k, 'D15', 'permission_prompt', M2 - 84 * PHUT);
  hop(k, 'D13', 'idle_prompt', M2 - 83 * PHUT);
  cliDuoc(k.wt.D11, ['xin', 's4', '--slug', 'don-cham'], { ms: M2 - 82 * PHUT });
  cliDuoc(k.wt.D12, ['xin', 'merge', '--slug', 'don-gop'], { ms: M2 - 81 * PHUT });
  song(k, 'D16', M2 - 3 * PHUT);
  song(k, 'D17', M2 - 3 * PHUT);
  return k;
}
// Bảng viết trước: giờ đọc lại từ chính tệp hay dòng sổ đã ghi điều ấy.
function mongGC2(k) {
  const g = (luc) => {
    assert.ok(Number.isFinite(Date.parse(luc ?? '')), 'bộ dựng: nguồn phải có giờ');
    return `, từ ${gio(Date.parse(luc), M2)}`;
  };
  const hoSo = (d, s) => lucGhi(k.wt[d], `_acceptance/${s}/contract.md`);
  const tep = (...p) => docJ(path.join(k.dot, ...p)).luc;
  const cau = (s) => dongSo(k, 'hoi-chu-kho').find((e) => e.ho_so === s).luc;
  return {
    'doi-viec': ['đứng', `${CHU_NGUON.sau}, không rõ từ lúc nào`],
    'o-cho': ['đứng', `${CHU_NGUON.o}${g(lucGhi(k.kho, '_acceptance/o-cho/opportunity.md'))}`],
    'viec-sau': ['đứng', `${CHU_NGUON.truoc}${g(dongSo(k, 'hang-ke').find((e) => e.hang === 'dung-ranh').luc)}`],
    'day-nghi': ['đứng', `${CHU_NGUON.nghi}${g(dongSo(k, 'doi-ke-hoach').find((e) => e.kieu === 'nghi').luc)}`],
    'cho-duyet': ['đứng', `${CHU_NGUON.duyet}${g(hoSo('D5', 'cho-duyet'))}`],
    'cho-ky': ['đứng', `${CHU_NGUON.ky}${g(hoSo('D6', 'cho-ky'))}`],
    'co-cau': ['đứng', `chờ bạn trả lời: «giữ nút cũ không?»${g(cau('co-cau'))}`],
    'can-nguoi': ['đứng', `chờ bạn trả lời: «ảnh lấy ở đâu?»${g(tep('yeu-cau', 'D8-1.json'))}`],
    'xin-quyen': ['đứng', `${CHU_NGUON.quyen}${g(tep('cho-nguoi', 'D9.json'))}`],
    'nut-gop': ['đứng', `${CHU_NGUON['nut-gop']}${g(tep('cho-nguoi', 'gop-7.json'))}`],
    'don-cham': ['đứng', `${CHU_NGUON.don}${g(tep('xin', 'D11-s4.json'))}`],
    'don-gop': ['đứng', `${CHU_NGUON['don-gop']}${g(tep('xin', 'D12-merge.json'))}`],
    'dung-ranh': ['đứng', `chưa rõ vì sao${g(docJ(path.join(k.dot, 'song', 's-d13.json')).luc)}`],
    'hai-nguon': ['đứng', `${CHU_NGUON.duyet}${g(hoSo('D14', 'hai-nguon'))} · chờ bạn trả lời: «tách hay gộp?»${g(tep('yeu-cau', 'D14-1.json'))}`],
    'khoa-quyen': ['đứng', `${CHU_NGUON.quyen}${g(tep('cho-nguoi', 'D15.json'))}`],
    'nhip-ky': ['đứng', `${CHU_NGUON.ky}${g(hoSo('D16', 'nhip-ky'))}`],
    'nhip-cau': ['đang làm', `chưa ước · chờ bạn trả lời: «dùng màu nào?»${g(cau('nhip-cau'))}`],
  };
}
// Hàng thứ mười tám ở kho thứ hai: một đợt chỉ có một khoá chấm, nên hai hàng giữ khoá không sống chung một đợt.
async function dungGC2b() {
  const k = khoDot({ hang: [{ slug: 'ghim-ky', day: 'D1' }, { slug: 'da-cap-quyen', day: 'D2' }] });
  hopDong(k.wt.D1, 'ghim-ky', 'verified', M2 - 5 * GIO);
  hopDong(k.wt.D2, 'da-cap-quyen', 'approved', M2 - 5 * GIO);
  cliDuoc(k.wt.D1, ['xin', 'ghim-lai', '--slug', 'ghim-ky'], { ms: M2 - 20 * PHUT });
  await nhip(k, M2 - 19 * PHUT);
  assert.deepEqual([chuKhoa(k.dot, 's4')?.slug, chuKhoa(k.dot, 's4')?.loai], ['ghim-ky', 'ghim-lai'], 'bộ dựng: lượt ghim lại phải được cấp');
  // Hộp xin quyền đã bấm: tệp còn nằm lại, nhưng dãy có nhịp sau giờ hộp — không còn là đứng chờ quyền.
  hop(k, 'D2', 'permission_prompt', M2 - 15 * PHUT);
  song(k, 'D2', M2 - 4 * PHUT);
  return k;
}
const mongGC2b = (k) => ({
  'ghim-ky': ['đang ghim lại', `chưa ước · chờ bạn ký, từ ${gio(Date.parse(lucGhi(k.wt.D1, '_acceptance/ghim-ky/contract.md')), M2)}`],
  'da-cap-quyen': ['đang làm', 'chưa ước'],
});
// Mutant gỡ từng nguồn: dòng mã trong bảng NGUON → tập hàng phải đỏ.
const GO_NGUON = [
  ['sau', 'nDoiGop', ['doi-viec']],
  ['o', 'nOChuaDuyet', ['o-cho']],
  ['truoc', 'nViecTruoc', ['viec-sau']],
  ['nghi', 'nDayNghi', ['day-nghi']],
  ['duyet', 'nChoDuyet', ['cho-duyet', 'hai-nguon']],
  ['ky', 'nChoKy', ['cho-ky', 'nhip-ky', 'ghim-ky']],
  ['hoi', 'nCauGiamSat', ['co-cau', 'nhip-cau']],
  ['can-nguoi', 'nCauCanNguoi', ['can-nguoi', 'hai-nguon']],
  ['quyen', 'nXinQuyen', ['xin-quyen', 'khoa-quyen']],
  ['nut-gop', 'nNutGop', ['nut-gop']],
  ['don', 'nDonXinLuot', ['don-cham']],
  ['don-gop', 'nDonGop', ['don-gop']],
];
test('GC-2 muoi hai nguon cua dieu dang cho', async () => {
  const k = await dungGC2();
  const k2 = await dungGC2b();
  const mong = mongGC2(k);
  const mong2 = mongGC2b(k2);
  const a = khoi(k, M2);
  const b = khoi(k2, M2);
  soBang('mười bảy hàng', mong, a.viec);
  soBang('hàng giữ khoá ghim lại', mong2, b.viec);
  console.log(`  ${a.viec.size + 1}/18 hàng`);
  for (const [nguon, ham, doMong] of GO_NGUON) {
    const goi = banSaoTiem([['tien-do.mjs', `  ${ham},\n`, '']]);
    const x = khoi(k, M2, { goi });
    const y = khoi(k2, M2, { goi });
    const dong = new Map([...x.viec, ...y.viec]);
    const doCo = [...lech(mong, x.viec), ...lech(mong2, y.viec)];
    assert.deepEqual(doCo.sort(), [...doMong].sort(), `gỡ ${nguon}: tập hàng đỏ`);
    for (const t of doMong) {
      const veMat = (mong[t] ?? mong2[t])[1].split(' · ').filter((v) => v.startsWith(CHU_NGUON[nguon]));
      ghim(veMat.length === 1 && !dong.get(t).chu.includes(veMat[0]), `mất lý do: ${nguon}`, `${nguon}/${t}`);
    }
  }
  const m13 = khoi(k, M2, { goi: banSaoTiem([['tien-do.mjs', "if (c?.loai !== 'permission_prompt') return [];", 'if (!c) return [];']]) });
  ghim(!m13.viec.get('dung-ranh').chu.includes('chưa rõ vì sao'), 'đứng rảnh bị gán lý do', 'm13');
  const m14 = khoi(k, M2, { goi: banSaoTiem([['tien-do.mjs', 'tuLuc(d.luc, now)', 'tuLuc(d.luc ?? v.song, now)']]) });
  ghim(!m14.viec.get('doi-viec').chu.includes('không rõ từ lúc nào'), 'giờ chờ không có căn cứ', 'm14');
  const m15 = khoi(k, M2, { goi: banSaoTiem([['tien-do.mjs', '  if (v.cho_cong) return DUNG;\n', '']]) });
  ghim(m15.viec.get('nhip-ky').tt === 'đang làm', 'việc chờ bạn bị in là đang chạy', 'm15');
  const g16 = banSaoTiem([['tien-do.mjs', 'const choBan = mo.filter((d) => d.chu_kho);', 'const choBan = [];']]);
  ghim(khoi(k, M2, { goi: g16 }).viec.get('nhip-cau').chu === 'chưa ước' && khoi(k2, M2, { goi: g16 }).viec.get('ghim-ky').chu === 'chưa ước', 'mất điều chờ bạn', 'm16');
});

// ── GC-3 — khai tay, và lúc điều ấy xong ────────────────────────────────────────────────────────────────────────────
const CAU_LA = 'khoá API của "bên A" ở $HOME, chạy `xem` — it\'s ok';
const khai = (k, viec, doiSo, ms, { goi = GOI, input } = {}) => cli(k.kho, ['cho', viec, ...doiSo], { goi, ms, input });
const maKhai = (r) => {
  assert.equal(r.ma, 0, r.err);
  return /^cho: (\S+)$/m.exec(r.out)[1];
};
function dungGC3() {
  const k = khoDot({
    hang: [
      { slug: 'j-gop', day: 'D1' },
      { slug: 'j-ky', day: 'D2' },
      { slug: 'j-duyet', day: 'D3' },
      { slug: 'x-gop', day: 'D4' },
      { slug: 'x-ky', day: 'D5' },
      { slug: 'x-duyet', day: 'D6' },
      { slug: 'hang-doi', day: 'D7', sau: ['x-gop'] },
    ],
  });
  for (const [d, s, tt] of [['D1', 'j-gop', 'approved'], ['D2', 'j-ky', 'approved'], ['D3', 'j-duyet', 'approved'], ['D4', 'x-gop', 'implemented'], ['D5', 'x-ky', 'approved'], ['D6', 'x-duyet', 'draft']]) hopDong(k.wt[d], s, tt, T0 - 5 * GIO);
  for (const d of ['D1', 'D2', 'D3']) song(k, d, T0 - 4 * GIO);
  return k;
}
const J = [['j-gop', 'gop:x-gop', 'chờ «x-gop» gộp'], ['j-ky', 'ky:x-ky', 'chờ bạn ký «x-ky»'], ['j-duyet', 'duyet:x-duyet', 'chờ bạn duyệt phạm vi «x-duyet»']];
// Bốn bước; trả các khối và giờ đọc lại từ git và sổ. `goi` chỉ đổi bên đọc và bên ghi lời khai.
async function chayGC3(goi) {
  const k = dungGC3();
  const ma = {};
  // Câu chữ khai TRƯỚC, điều máy tự biết khai SAU; lúc xong thì ngược lại.
  for (const [v, toi] of J) {
    ma[v] = maKhai(khai(k, v, ['--cau', '-', '--ai', 'bên A'], T0, { goi, input: CAU_LA }));
    maKhai(khai(k, v, ['--toi', toi], T0 + PHUT, { goi }));
  }
  const b1 = khoi(k, T0 + 2 * PHUT, { goi });
  hopDong(k.wt.D5, 'x-ky', DA_KY, T0 + 11 * PHUT);
  hopDong(k.wt.D6, 'x-duyet', 'approved', T0 + 12 * PHUT);
  hopDong(k.wt.D4, 'x-gop', DA_KY, T0 + 8 * PHUT);
  gitLuc(T0 + 13 * PHUT, k.kho, 'merge', '-q', '--no-ff', '-m', 'gop x', 'd4');
  git(k.kho, 'push', '-q', 'origin', 'main');
  const lucGop = iso(Date.parse(git(k.kho, 'log', '-1', '--format=%cI', 'origin/main')));
  const b2 = khoi(k, T0 + 20 * PHUT, { goi });
  J.forEach(([v], i) => cliDuoc(k.kho, ['cho-xong', ma[v]], { goi, ms: T0 + (30 + i) * PHUT }));
  const b3 = khoi(k, T0 + 40 * PHUT, { goi });
  for (const d of ['D1', 'D2', 'D3']) song(k, d, T0 + 50 * PHUT);
  const b4 = khoi(k, T0 + 51 * PHUT, { goi });
  return { k, ma, b1, b2, b3, b4, lucGop };
}
// Khai lại đúng câu đã đóng: lời khai còn mở là điều đang chờ, kèm giờ của chính nó; đóng hết thì giờ là lần đóng sau cùng.
function chayKhaiLai(goi) {
  const k = khoDot({ hang: [{ slug: 'khai-lai', day: 'D1' }, { slug: 'khai-trung', day: 'D2' }] });
  hopDong(k.wt.D1, 'khai-lai', 'approved', T0 - 5 * GIO);
  hopDong(k.wt.D2, 'khai-trung', 'approved', T0 - 5 * GIO);
  const mo = (v, phut) => maKhai(khai(k, v, ['--cau', 'máy thử về', '--ai', 'bên A'], T0 + phut * PHUT, { goi }));
  const dong = (ma, phut) => cliDuoc(k.kho, ['cho-xong', ma], { goi, ms: T0 + phut * PHUT });
  const chu = (phut) => ['khai-lai', 'khai-trung'].map((v) => khoi(k, T0 + phut * PHUT, { goi }).viec.get(v).chu);
  dong(mo('khai-lai', 0), 5);
  const trung = mo('khai-trung', 1);
  const trung2 = mo('khai-trung', 3);
  dong(trung, 6);
  const b1 = chu(7);
  const lai = mo('khai-lai', 10);
  const b2 = chu(11);
  dong(lai, 15);
  dong(trung2, 16);
  return { b1, b2, b3: chu(20) };
}
const choLai = (phut) => `chờ máy thử về (bên A gỡ), từ ${gio(T0 + phut * PHUT, T0)}`;
const xongLuc = (ms) => `đã xong từ ${gio(ms, T0)}, chưa chạy`;
const MONG_KHAI_LAI = {
  b1: [xongLuc(T0 + 5 * PHUT), choLai(3)],
  b2: [choLai(10), choLai(3)],
  b3: [xongLuc(T0 + 15 * PHUT), xongLuc(T0 + 16 * PHUT)],
};

// Hàng đợi việc NGOÀI đợt đã gộp, trỏ bằng mã lộ trình: giờ gộp là của hồ sơ mang mã ấy.
function chayDoiMa(goi) {
  const k = khoDot({
    hang: [
      { slug: 'doi-ma', day: 'D1', sau: ['LT9'] },
      { slug: 'doi-slug', day: 'D2', sau: ['ngoai-b'] },
      { slug: 'doi-hai', day: 'D3', sau: ['ngoai-a', 'LT9'] },
    ],
  });
  for (const [slug, ma, gioTruoc] of [['ngoai-a', 'LT8', 6], ['ngoai-b', 'LT9', 3]]) {
    git(k.kho, 'checkout', '-q', '-b', `nhanh-${slug}`);
    fs.mkdirSync(path.join(k.kho, '_acceptance', slug), { recursive: true });
    fs.writeFileSync(path.join(k.kho, '_acceptance', slug, 'opportunity.md'), `---\nslug: ${slug}\nstage: decided\ndecision: build\nlo_trinh_ma: ${ma}\n---\n`);
    hopDong(k.kho, slug, DA_KY, T0 - gioTruoc * GIO - 30 * PHUT);
    git(k.kho, 'checkout', '-q', 'main');
    gitLuc(T0 - gioTruoc * GIO, k.kho, 'merge', '-q', '--no-ff', '-m', `gop ${slug}`, `nhanh-${slug}`);
  }
  git(k.kho, 'push', '-q', 'origin', 'main');
  const b = khoi(k, T0, { goi });
  return ['doi-ma', 'doi-slug', 'doi-hai'].map((v) => b.viec.get(v).chu);
}

test('GC-3 khai dieu dang cho, xong thi noi da xong', async () => {
  const r = await chayGC3(GOI);
  const { k, ma } = r;
  const cau = (now) => `chờ ${CAU_LA} (bên A gỡ), từ ${gio(T0, now)}`;
  let hang = 0;
  const mot = (b, v, mong, buoc) => {
    assert.deepEqual([b.viec.get(v)?.tt, b.viec.get(v)?.chu], mong, `${v} · ${buoc}`);
    hang += 1;
  };
  for (const [i, [v, , chu]] of J.entries()) {
    mot(r.b1, v, ['đứng', `${cau(T0)} · ${chu}, từ ${gio(T0 + PHUT, T0)}`], 'chưa xong');
    mot(r.b2, v, ['đứng', cau(T0)], 'xong một');
    const dong = dongSo(k, 'cho-viec-xong').find((e) => e.id === ma[v]);
    assert.equal(Date.parse(dong.luc), T0 + (30 + i) * PHUT);
    mot(r.b3, v, ['đứng', `đã xong từ ${gio(Date.parse(dong.luc), T0)}, chưa chạy`], 'xong cả hai');
    mot(r.b4, v, ['đang làm', 'chưa ước'], 'chạy lại');
  }
  mot(r.b2, 'hang-doi', ['đứng', `đã xong từ ${gio(Date.parse(r.lucGop), T0)}, chưa chạy`], 'hàng hết việc phải đợi');
  // Chạy lại rồi lại dừng: điều cũ đã xong không được nhắc như lý do mới.
  const sau = khoi(k, T0 + 90 * PHUT).viec.get('j-ky');
  assert.deepEqual([sau.tt, sau.chu], ['đứng', `chưa rõ vì sao, từ ${gio(T0 + 50 * PHUT, T0)}`]);
  // Chỉ một điều máy tự biết, xong thì giờ là giờ của chính điều ấy.
  maKhai(khai(k, 'x-duyet', ['--toi', 'ky:x-ky'], T0 + 91 * PHUT));
  assert.equal(khoi(k, T0 + 92 * PHUT).viec.get('x-duyet').chu, `đã xong từ ${gio(T0 + 11 * PHUT, T0)}, chưa chạy`);
  const truoc = so(k);
  const sai = [
    ['việc lạ', khai(k, 'viec-la', ['--toi', 'gop:x-gop'], T0 + 2 * GIO), 'viec-la'],
    ['câu rỗng', khai(k, 'j-gop', ['--cau', '-', '--ai', 'bên A'], T0 + 2 * GIO, { input: '  \n' }), 'câu'],
    ['thiếu người gỡ', khai(k, 'j-gop', ['--cau', 'x'], T0 + 2 * GIO), '--ai'],
    ['mã không mở', cli(k.kho, ['cho-xong', 'c-khong-co'], { ms: T0 + 2 * GIO }), 'c-khong-co'],
    ['mã đã đóng', cli(k.kho, ['cho-xong', ma['j-gop']], { ms: T0 + 2 * GIO }), ma['j-gop']],
  ];
  const them = [
    ['hồ sơ không có ở đâu', khai(k, 'j-gop', ['--toi', 'ky:go-sai-ten'], T0 + 2 * GIO), 'go-sai-ten'],
    ['ô mẫu chưa thay', khai(k, 'j-gop', ['--cau', '<điều đang chờ>', '--ai', '<ai gỡ>'], T0 + 2 * GIO), '<điều đang chờ>'],
  ];
  for (const [ten, x, neu] of [...sai, ...them]) {
    assert.deepEqual([x.ma, x.out], [2, ''], ten);
    assert.ok(x.err.includes(neu), `${ten}: có «${x.err.trim()}»`);
  }
  assert.equal(so(k), truoc, 'sai thì sổ giữ từng byte');
  assert.deepEqual(chayKhaiLai(GOI), MONG_KHAI_LAI, 'khai lại đúng câu đã đóng');
  const gopB = xongLuc(T0 - 3 * GIO);
  assert.deepEqual(chayDoiMa(GOI), [gopB, gopB, gopB], 'đợi việc ngoài đợt bằng mã');
  console.log(`  ${hang}/13 hàng · ${sai.length}/5 lần từ chối`);
  const m1 = await chayGC3(banSaoTiem([['tien-do.mjs', 'const dieuMo = (v) => v.dieu.filter((d) => !d.xong);', 'const dieuMo = (v) => (v.dieu.some((d) => d.xong) ? [] : v.dieu);']]));
  ghim(!m1.b2.viec.get('j-ky').chu.includes(CAU_LA), 'mất điều còn chờ', 'm1');
  const m2 = await chayGC3(banSaoTiem([['tien-do.mjs', 'Math.max(...gioXong)', 'Math.min(...gioXong)']]));
  ghim(m2.b3.viec.get('j-ky').chu !== r.b3.viec.get('j-ky').chu, 'giờ xong sai', 'm2');
  const m3 = await chayGC3(banSaoTiem([['tien-do.mjs', 'ky: DA_THONG,', 'ky: DA_DUYET,']]));
  ghim(!m3.b1.viec.get('j-ky').chu.includes('chờ bạn ký'), 'chờ ký hết quá sớm', 'm3');
  const m4 = await chayGC3(banSaoTiem([['tien-do.mjs', "  if (xong.length) return 'da-xong';\n", '']]));
  ghim(m4.b3.viec.get('j-ky').chu.startsWith('chưa rõ vì sao'), 'mất dòng đã xong, chưa chạy', 'm4');
  const m5 = chayKhaiLai(banSaoTiem([['tien-do.mjs', 'if (cu.xong && !d.xong) ', 'if (false) ']]));
  ghim(m5.b2[0] === xongLuc(T0 + 5 * PHUT) && m5.b1[1] === xongLuc(T0 + 6 * PHUT), 'lời khai đã đóng che lời khai đang mở', 'm5');
  const m6 = chayDoiMa(banSaoTiem([['tien-do.mjs', 'gop_cua: x?.slug ?? c.hoSoNgoai.get(ref) ?? ref', 'gop_cua: x?.slug ?? ref']]));
  ghim(m6[0].startsWith('đã xong, không rõ') && m6[1] === gopB && m6[2] === xongLuc(T0 - 6 * GIO), 'lấy mã làm tên hồ sơ', 'm6');
});

// Đợt thật nhiều hàng: giờ gộp của việc phải đợi đọc cả lịch sử nhánh chính, nên chỉ được đọc khi dòng cần tới nó.
test('GC-3b gio gop chi doc khi dong can toi', async () => {
  const k = khoDot({ hang: [{ slug: 'truoc', day: 'D1' }, { slug: 'sau-nghi', day: 'D2', sau: ['truoc'] }] });
  hopDong(k.wt.D1, 'truoc', DA_KY, T0 - 5 * GIO);
  gitLuc(T0 - 4 * GIO, k.kho, 'merge', '-q', '--no-ff', '-m', 'gop', 'd1');
  git(k.kho, 'push', '-q', 'origin', 'main');
  cliDuoc(k.kho, ['hang', 'nghi', 'D2'], { ms: T0 - 3 * GIO });
  const { dungDanhSach } = await nap(GOI, 'tien-do.mjs');
  const dem = () => {
    const goi = [];
    const io = { chay: (cmd, args) => (goi.push(args.join(' ')), cmd === 'gh' ? '[]' : execFileSync(cmd, args, { cwd: k.kho, env: ENV, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })) };
    const ds = dungDanhSach(k.dot, { nowMs: T0, io });
    return { v: ds.viec.find((x) => x.slug === 'sau-nghi'), doc: goi.filter((g) => g.startsWith('rev-list')).length, gop: goi.filter((g) => g.includes('--merges')).length };
  };
  const nghi = dem();
  assert.deepEqual([nghi.v.dieu.length, nghi.doc], [2, 0], 'còn điều chưa xong thì không đọc giờ gộp');
  cliDuoc(k.kho, ['hang', 'chay-lai', 'D2'], { ms: T0 - 2 * GIO });
  const chay = dem();
  assert.ok(chay.doc > 0 && chay.gop === 0, 'đối chứng: cần thì đọc, và không đếm gộp-vào-nhánh');
  assert.equal(chay.v.dieu[0].xong_luc, iso(T0 - 4 * GIO));
});

// ── GC-4 — máy nhắc giám sát việc chưa khai ─────────────────────────────────────────────────────────────────────────
function dungGC4() {
  const k = khoDot({ hang: [{ slug: 'la-1', day: 'D1' }, { slug: 'la-2', day: 'D2' }, { slug: 'da-khai', day: 'D3' }, { slug: 'dang-chay', day: 'D4' }] });
  for (const [d, s] of [['D1', 'la-1'], ['D2', 'la-2'], ['D3', 'da-khai'], ['D4', 'dang-chay']]) hopDong(k.wt[d], s, 'approved', T0 - 5 * GIO);
  song(k, 'D1', T0 - 3 * GIO);
  song(k, 'D3', T0 - 3 * GIO);
  song(k, 'D4', T0 - PHUT);
  cliDuoc(k.kho, ['cho', 'da-khai', '--cau', 'máy thử về', '--ai', 'chủ kho'], { ms: T0 - 2 * GIO });
  cliDuoc(k.kho, ['tiep-tuc', '--phien', 's-gs', '--json'], { ms: T0 - 2 * GIO });
  return k;
}
const thuc = (k, nhe, ms, goi = GOI) => JSON.parse(cliDuoc(k.kho, ['tiep-tuc', ...(nhe ? ['--nhe'] : []), '--phien', 's-gs', '--json'], { goi, ms }));
const danhThuc = (k, ms, goi = GOI) => cliDuoc(k.kho, ['danh-thuc', '--json'], { goi, ms });
const daKhai = (kq) => (kq.viec_chua_khai?.viec ?? []).map((v) => v.viec);
test('GC-4 may nhac viec chua khai, khong them lan goi', async () => {
  let hang = 0;
  let goiThem = 0;
  for (const nhe of [true, false]) {
    const k = dungGC4();
    const buoc = (ms, mong) => {
      const truoc = [danhThuc(k, ms), canPhan(k)];
      const kq = thuc(k, nhe, ms);
      goiThem += canPhan(k) - truoc[1];
      assert.deepEqual([danhThuc(k, ms), canPhan(k)], truoc, 'danh sách việc chờ và dòng gọi giữ nguyên');
      assert.deepEqual(daKhai(kq), mong, `${nhe ? '--nhe' : 'đầy đủ'}`);
      hang += 1;
      return kq;
    };
    const kq = buoc(T0, ['la-1', 'la-2']);
    assert.deepEqual(kq.viec_chua_khai.viec.map((v) => v.dung_tu), [iso(T0 - 3 * GIO), null]);
    // Chạy nguyên văn một lệnh của kết quả; chỉ thay hai ô.
    const chay = (lenh, ms) => {
      assert.ok(lenh.includes('<điều đang chờ>') && lenh.includes('<ai gỡ>'), lenh);
      const r = spawnSync('sh', ['-c', lenh.replace('<điều đang chờ>', 'bản vẽ về').replace('<ai gỡ>', 'chủ kho')], { cwd: k.kho, env: { ...envGio(ms), NODE_OPTIONS: `--import=${GIO_GIA}` }, encoding: 'utf8' });
      assert.equal(r.status, 0, r.stderr);
    };
    chay(kq.viec_chua_khai.viec[0].lenh, T0 + PHUT);
    const con = buoc(T0 + 2 * PHUT, ['la-2']);
    chay(con.viec_chua_khai.viec[0].lenh, T0 + 3 * PHUT);
    assert.equal('viec_chua_khai' in buoc(T0 + 4 * PHUT, []), false, 'hết việc chưa khai thì không có khoá');
    // Đối chứng dương: một yêu cầu thật làm cả hai phép so đổi.
    const dc = [danhThuc(k, T0 + 5 * PHUT), canPhan(k)];
    cliDuoc(k.wt.D1, ['yeu-cau', 'khac', '--noi-dung', '{"cau_hoi":"a hay b?"}'], { ms: T0 + 5 * PHUT });
    await nhip(k, T0 + 5 * PHUT);
    assert.notEqual(danhThuc(k, T0 + 5 * PHUT), dc[0]);
    assert.ok(canPhan(k) > dc[1]);
    // GitHub hỏng: kết quả cũ vẫn đủ, khoá nêu lý do.
    datPr('HONG');
    const hong = thuc(k, nhe, T0 + 6 * PHUT);
    assert.match(hong.viec_chua_khai?.loi ?? '', /không đọc được PR đang mở/);
    assert.ok(Array.isArray(hong.ke_hoach));
  }
  console.log(`  ${hang}/6 hàng · ${goiThem} lần gọi thêm`);
  const k = dungGC4();
  const lai = chup(k);
  const m1 = thuc(k, true, T0, banSaoTiem([['tien-do.mjs', 'const chua = ds.viec.filter((v) => chuaRo(v))', 'const chua = ds.viec.filter((v) => !v.chay)']]));
  ghim(daKhai(m1).includes('da-khai'), 'nhắc lại việc đã khai', 'm1');
  lai();
  const truoc = canPhan(k);
  thuc(k, true, T0, banSaoTiem([['tien-do.mjs', '  const chua = ds.viec', "  ghiSuKien(thuMuc, { loai: 'viec-chua-khai', can_phan: true });\n  const chua = ds.viec"]]));
  ghim(canPhan(k) > truoc, 'sinh thêm lần gọi', 'm2');
  lai();
  const m3 = thuc(k, true, T0, banSaoTiem([['tiep-tuc.mjs', 'const nhac = nhacKhai(', 'const nhac = nhe ? {} : nhacKhai(']]));
  ghim(!('viec_chua_khai' in m3), 'lần thức không nhắc', 'm3');
});

// ── GC-5 — việc ngoài sổ, đọc từ PR đang mở ─────────────────────────────────────────────────────────────────────────
const TAI = T0;
function dungGC5() {
  const k = khoDot({ hang: [{ slug: 'trong-so', day: 'D1' }, { slug: 'noi-khac', day: 'D2' }] });
  hopDong(k.wt.D1, 'trong-so', 'approved', T0 - 9 * GIO);
  // Máy kia: một bản clone riêng đẩy nhánh lên origin, nên kho của đợt chỉ thấy sau khi bộ phát lịch tải.
  const kia = path.join(tam('gc-kia-'), 'kho');
  git(os.tmpdir(), 'clone', '-q', k.origin, kia);
  hopDong(kia, 'da-thong', DA_KY, T0 - 9 * GIO);
  git(kia, 'push', '-q', 'origin', 'HEAD:main');
  const nhanh = (ten, viec) => {
    git(kia, 'checkout', '-q', '-b', ten, 'origin/main');
    viec();
    git(kia, 'push', '-q', 'origin', `HEAD:${ten}`);
  };
  git(kia, 'fetch', '-q', 'origin');
  const tepMoi = (p, chu, ms) => {
    fs.mkdirSync(path.dirname(path.join(kia, p)), { recursive: true });
    fs.writeFileSync(path.join(kia, p), chu);
    gitLuc(ms, kia, 'add', '-A');
    gitLuc(ms, kia, 'commit', '-q', '-m', p);
  };
  return { k, kia, nhanh, tepMoi };
}
function namPr({ kia, nhanh, tepMoi }) {
  nhanh('pr-mot', () => hopDong(kia, 'ngoai-a', 'approved', TAI - 3 * GIO));
  nhanh('pr-hai', () => {
    hopDong(kia, 'ngoai-b', 'approved', TAI - 2 * GIO - PHUT);
    hopDong(kia, 'ngoai-c', 'approved', TAI - 2 * GIO);
  });
  nhanh('pr-cung', () => hopDong(kia, 'ngoai-a', 'approved', TAI - GIO));
  nhanh('pr-tai-lieu', () => tepMoi('docs/huong-dan/a.md', 'chữ\n', TAI - GIO));
  nhanh('pr-da-thong', () => tepMoi('_acceptance/da-thong/GHI-CHU.md', 'chữ\n', TAI - GIO));
  return ['pr-mot', 'pr-hai', 'pr-cung', 'pr-tai-lieu', 'pr-da-thong'];
}
const ngoaiSo = (b) => new Map([...b.viec].filter(([, d]) => d.tt === 'ngoài sổ' || d.tt === 'nơi khác'));
const chayNgoai = (ms, now, tai = TAI) => `có bản ghi lúc ${gio(ms, now)}, chưa ước · theo bản tải về lúc ${gio(tai, now)}`;
test('GC-5 viec ngoai so doc tu PR dang mo', async () => {
  const f = dungGC5();
  const { k, kia, nhanh, tepMoi } = f;
  const pr = namPr(f);
  datPr(pr);
  await vong(k, TAI);
  const now = TAI + 20 * PHUT;
  const mong = {
    'ngoai-a': ['ngoài sổ', chayNgoai(TAI - GIO, now)],
    'ngoai-b': ['ngoài sổ', chayNgoai(TAI - 2 * GIO, now)],
    'ngoai-c': ['ngoài sổ', chayNgoai(TAI - 2 * GIO, now)],
  };
  const b = khoi(k, now);
  soBang('năm PR', mong, ngoaiSo(b));
  assert.deepEqual([b.viec.size, b.so, b.thieu], [5, 5, []]);
  const taiLuc = () => trangThai(k.dot).tai_luc;
  assert.equal(taiLuc(), iso(TAI));
  // Điền giờ được cho việc ngoài sổ như mọi việc đang chạy.
  const d = dien(k, now, ['gop | ngoai-a | 20:00 | 23:00']);
  assert.equal(d.ma, 0, d.err);
  assert.equal(docKhoi(d.out).viec.get('ngoai-a').chu, `có bản ghi lúc ${gio(TAI - GIO, now)}, gộp khoảng 20:00, muộn là 23:00 · theo bản tải về lúc ${gio(TAI, now)}`);
  const lai = chup(k);
  await vong(k, TAI + 30 * PHUT, { hongTai: true });
  assert.equal(taiLuc(), iso(TAI), 'tải hỏng thì giờ tải giữ nguyên');
  cliDuoc(k.wt.D1, ['xin', 's4', '--slug', 'trong-so'], { ms: TAI + 31 * PHUT });
  await nhip(k, TAI + 31 * PHUT);
  await vong(k, TAI + 60 * PHUT);
  assert.ok(chuKhoa(k.dot, 's4'), 'bộ dựng: khoá chấm phải đang giữ');
  assert.equal(taiLuc(), iso(TAI), 'bỏ tải vì khoá chấm thì giờ tải giữ nguyên');
  lai();
  // Ba chỗ không đọc được. Phần trong sổ vẫn đủ.
  let hong = 0;
  const thieu = (ten, mongLyDo, soNgoai) => {
    const x = khoi(k, now);
    assert.deepEqual([x.viec.has('trong-so'), x.viec.has('noi-khac'), ngoaiSo(x).size, x.thieu.length], [true, true, soNgoai, 1], ten);
    assert.match(x.thieu[0], mongLyDo, ten);
    hong += 1;
  };
  datPr([...pr, 'pr-chua-tai']);
  thieu('nhánh chưa tải', /pr-chua-tai/, 3);
  datPr('HONG');
  thieu('gh hỏng, có bản chụp', new RegExp(`không đọc được PR đang mở.*bản chụp lúc ${gio(TAI, now)}`), 3);
  const pTt = path.join(k.dot, 'trang-thai.json');
  const { nhanh_mo: _bo, ...khongChup } = docJ(pTt);
  ghiJ(pTt, khongChup);
  thieu('gh hỏng, không bản chụp', /không đọc được PR đang mở/, 0);
  // Mutant trên cùng bộ PR.
  lai();
  datPr(pr);
  const voi = (...thay) => khoi(k, now, { goi: banSaoTiem(thay) });
  ghim(voi(['tien-do.mjs', '      if (daGopTrenNhanhChinh(trenChinh)) continue;\n', '']).viec.has('da-thong'), 'hồ sơ đã gộp còn dòng', 'm1');
  const m4 = cli(k.kho, ['tien-do'], { goi: banSaoTiem([['tien-do.mjs', 'const khoaGom = slug;', 'const khoaGom = `${slug}|${nhanh}`;']]), ms: now });
  ghim(m4.out.split('\n').filter((x) => x.startsWith('   ngoai-a ')).length === 2, 'một việc hai dòng', 'm4');
  const m5 = voi(['tien-do.mjs', '/^_acceptance\\/([^/]+)\\//', '/^(?:_acceptance|docs)\\/([^/]+)\\//'], ['tien-do.mjs', 'const chu = docGit(`origin/${nhanh}:_acceptance/${slug}/contract.md`);', "const chu = docGit(`origin/${nhanh}:_acceptance/${slug}/contract.md`) ?? 'status: approved';"]);
  ghim(m5.viec.has('huong-dan'), 'PR tài liệu có dòng', 'm5');
  datPr('HONG');
  ghim(voi(['tien-do.mjs', 'const loiPr = nm.loi;', 'const loiPr = null;']).thieu.length === 0, 'thiếu việc mà không nói', 'm2');
  datPr(pr);
  await vong(k, TAI + 30 * PHUT, { hongTai: true, goi: banSaoTiem([['phat-lich.mjs', "bao('fetch-loi', e.message);", "taiLuc = new Date(dongHo()).toISOString();\n          bao('fetch-loi', e.message);"]]) });
  ghim(taiLuc() !== iso(TAI), 'giờ tải sai', 'm3');
  lai();
  // Gộp một hồ sơ bằng nhánh khác rồi tải lại.
  git(kia, 'checkout', '-q', '-b', 'gop-c', 'origin/main');
  hopDong(kia, 'ngoai-c', DA_KY, TAI + 5 * PHUT);
  git(kia, 'push', '-q', 'origin', 'HEAD:main');
  const TAI2 = TAI + 30 * PHUT;
  await vong(k, TAI2);
  assert.deepEqual([...ngoaiSo(khoi(k, TAI2)).keys()].sort(), ['ngoai-a', 'ngoai-b']);
  // Hàng trong sổ nằm trên nhánh của nơi khác, rồi bốn hàng trạng thái.
  nhanh('pr-noi-khac', () => hopDong(kia, 'noi-khac', 'approved', TAI2 + 25 * PHUT));
  const TAI3 = TAI2 + 30 * PHUT;
  nhanh('pr-359', () => hopDong(kia, 'gan-4', 'approved', TAI3 - 3 * GIO - 59 * PHUT));
  nhanh('pr-401', () => hopDong(kia, 'qua-4', 'approved', TAI3 - 4 * GIO - PHUT));
  nhanh('pr-cham', () => hopDong(kia, 'cham-xong', 'verified', TAI3 - PHUT));
  nhanh('pr-doi-cu', () => hopDong(kia, 'hai-pr', 'approved', TAI3 - 6 * GIO));
  nhanh('pr-doi-moi', () => hopDong(kia, 'hai-pr', 'approved', TAI3 - 10 * PHUT));
  datPr(['pr-noi-khac', 'pr-359', 'pr-401', 'pr-cham', 'pr-doi-cu', 'pr-doi-moi']);
  await vong(k, TAI3);
  const c = khoi(k, TAI3);
  const duoi = ` · theo bản tải về lúc ${gio(TAI3, TAI3)}`;
  const mong4 = {
    'gan-4': ['ngoài sổ', chayNgoai(TAI3 - 3 * GIO - 59 * PHUT, TAI3, TAI3)],
    'qua-4': ['ngoài sổ', `đứng, chưa rõ vì sao, từ ${gio(TAI3 - 4 * GIO - PHUT, TAI3)}${duoi}`],
    'cham-xong': ['ngoài sổ', `đứng, chờ bạn ký, từ ${gio(TAI3 - PHUT, TAI3)}${duoi}`],
    'hai-pr': ['ngoài sổ', chayNgoai(TAI3 - 10 * PHUT, TAI3, TAI3)],
  };
  soBang('trạng thái ngoài sổ', { ...mong4, 'noi-khac': ['nơi khác', chayNgoai(TAI2 + 25 * PHUT, TAI3, TAI3)] }, ngoaiSo(c));
  assert.equal(c.viec.size, 6, 'hàng nằm ở nơi khác vẫn một dòng');
  console.log(`  ${Object.keys(mong).length} dòng ngoài sổ · ${Object.keys(mong4).length}/4 trạng thái · ${hong}/3 chỗ không đọc được`);
});

// ── GC-6 — một đoạn dặn, hai dòng cuối, dòng đếm ────────────────────────────────────────────────────────────────────
const MOC_DAN = /<!-- <<<TIEN-DO -->\n([\s\S]*?)<!-- TIEN-DO>>> -->/;
const LENH_LUAT = 'node <thư mục đợt>/loi/dieu-phoi.mjs';
const LENH_GOI = 'node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs"';
function doanDan(tep) {
  const m = MOC_DAN.exec(fs.readFileSync(tep, 'utf8'));
  assert.ok(m, `${path.basename(tep)}: không có đoạn dặn về «tiến độ»`);
  return m[1].split('\n').map((d) => d.trim()).join('\n').trim();
}
const chung = (doan) => doan.split(LENH_LUAT).join('LENH').split(LENH_GOI).join('LENH');
async function baDoan(goi) {
  const { moDot } = await nap(goi, 'dieu-phoi.mjs');
  assert.equal(typeof moDot, 'function');
  const k = khoDot({ goi, hang: [{ slug: 'v', day: 'D1' }] });
  return { k, doan: [path.join(k.dot, 'LUAT.md'), path.join(goi, 'commands', 'open.md'), path.join(goi, 'commands', 'resume.md')].map(doanDan) };
}
const cacLenh = (doan) => ({
  tran: /`([^`\n]*dieu-phoi\.mjs"? tien-do)`/.exec(doan)?.[1],
  dien: /^(\S.*dieu-phoi\.mjs"? tien-do --dien - <<'(\w+)'\n[\s\S]*?\n\2)$/m.exec(doan)?.[1],
});
test('GC-6 mot doan dan, hai dong cuoi, dong dem', async () => {
  const { doan } = await baDoan(GOI);
  const LECH = 'ba đoạn dặn lệch nhau';
  assert.deepEqual([chung(doan[1]), chung(doan[2])], [chung(doan[0]), chung(doan[0])], LECH);
  for (const d of doan) assert.ok(cacLenh(d).tran && cacLenh(d).dien, 'đoạn dặn phải có cả hai lệnh');
  const k = khoDot({ hang: [{ slug: 'chay', day: 'D1' }, { slug: 'dung', day: 'D2' }, { slug: 'biet', day: 'D3' }] });
  for (const [d, s] of [['D1', 'chay'], ['D2', 'dung'], ['D3', 'biet']]) hopDong(k.wt[d], s, 'implemented', T0 - 5 * GIO);
  const { chepLoi } = await nap(GOI, 'dieu-phoi.mjs');
  chepLoi(k.dot);
  song(k, 'D2', T0 - GIO);
  song(k, 'D1', T0 - PHUT);
  cliDuoc(k.kho, ['cho', 'biet', '--cau', 'máy thử về', '--ai', 'chủ kho'], { ms: T0 - GIO });
  const chaySh = (lenh) => {
    const r = spawnSync('sh', ['-c', lenh], { cwd: k.kho, env: { ...envGio(T0), CLAUDE_PLUGIN_ROOT: GOI, NODE_OPTIONS: `--import=${GIO_GIA}` }, encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout;
  };
  const truoc = so(k);
  const cu = chaySh(cacLenh(doan[0]).tran.replace('<thư mục đợt>', k.dot));
  assert.equal(so(k), truoc, 'in không điền không ghi sổ');
  const a = docKhoi(cu);
  const mong = [];
  mong.push(['chưa điền việc kế', a.ke, 'chưa ghi'], ['máy trống chưa điền', a.may, 'trống, chưa ghi vì sao']);
  cliDuoc(k.kho, ['tiep-tuc', '--phien', 's-moi', '--json'], { ms: T0 });
  assert.equal(chaySh(cacLenh(doan[2]).tran), cu, 'phiên vừa nhận vai phải nhận cùng một khối');
  // Lệnh điền chạy nguyên văn, chỉ thay các ô.
  const oDien = cacLenh(doan[2]).dien.split('\n').map((d) => (/^gop \|/.test(d) ? 'gop | chay | 20:00 | 23:00' : /^con \|/.test(d) ? 'con | biet | 6 | 27' : /^ke \|/.test(d) ? 'ke | dung, khi «chay» gộp | rồi biet' : /^may \|/.test(d) ? 'may | nhường kho bên cạnh tới 17:00' : d)).join('\n');
  const demTruoc = dongSo(k, 'tien-do').length;
  const c = docKhoi(chaySh(oDien));
  mong.push(['điền việc kế', c.ke, 'dung, khi «chay» gộp | rồi biet'], ['điền máy', c.may, 'nhường kho bên cạnh tới 17:00']);
  const dem = dongSo(k, 'tien-do').slice(demTruoc);
  const SO_DEM = 'dòng đếm lệch khối';
  const demLai = (b) => {
    const ds = [...b.viec.values()];
    return { so_viec: ds.length, dung: ds.filter((d) => !laChay(d)).length, chua_ro: ds.filter((d) => d.chu.includes('chưa rõ vì sao')).length, chua_uoc: ds.filter((d) => d.chu.includes('chưa ước')).length };
  };
  const bon = ({ so_viec, dung, chua_ro, chua_uoc }) => ({ so_viec, dung, chua_ro, chua_uoc });
  assert.equal(dem.length, 1, 'đúng một dòng đếm');
  assert.deepEqual([bon(dem[0]), dem[0].can_phan], [demLai(c), false], SO_DEM);
  assert.deepEqual(demLai(c), { so_viec: 3, dung: 2, chua_ro: 1, chua_uoc: 0 });
  assert.ok(!JSON.stringify(dem[0]).includes('20:00'), 'giờ giám sát ước không vào sổ');
  const e = docKhoi(dien(k, T0, ['ke | x']).out);
  assert.deepEqual(bon(dongSo(k, 'tien-do').at(-1)), demLai(e), SO_DEM);
  assert.equal(demLai(e).chua_uoc, 1);
  // Máy đang chấm.
  cliDuoc(k.wt.D1, ['xin', 's4', '--slug', 'chay'], { ms: T0 });
  await nhip(k, T0);
  mong.push(['máy đang chấm', khoi(k, T0).may, 'đang chấm «chay»']);
  for (const [ten, co, phai] of mong) assert.equal(co, phai, ten);
  console.log(`  ${doan.length}/3 nguồn · ${mong.length}/5 dòng · ${Object.keys(demLai(c)).length}/4 số`);
  cliDuoc(k.wt.D1, ['nha', 's4'], { ms: T0 });
  const g1 = banSaoTiem([[path.join('..', 'commands', 'resume.md'), 'dán nguyên khối', 'dán cả khối']]);
  const d1 = (await baDoan(g1)).doan.map(chung);
  ghim(new Set(d1).size > 1, LECH, 'm1');
  const m2 = docKhoi(cliDuoc(k.kho, ['tien-do'], { goi: banSaoTiem([['tien-do.mjs', "const MAY_TRONG = 'trống, chưa ghi vì sao';", "const MAY_TRONG = '';"]]), ms: T0 }));
  ghim(m2.may !== 'trống, chưa ghi vì sao', 'không nói vì sao máy trống', 'm2');
  const m3 = docKhoi(dien(k, T0, ['ke | x'], { goi: banSaoTiem([['tien-do.mjs', 'chua_ro: ds.viec.filter((v) => chuaRo(v)).length', 'chua_ro: 0']]) }).out);
  ghim(dongSo(k, 'tien-do').at(-1).chua_ro !== demLai(m3).chua_ro, SO_DEM, 'm3');
});

// ── GC-7 — kho và đợt đang chạy không đổi gì ────────────────────────────────────────────────────────────────────────
function goiGocVong() {
  const d = tam('gc-goc-');
  // Qua tệp, không qua ống: `tar` đóng đầu vào trước phần đệm cuối thì lời gọi có ống chết vì EPIPE, đỏ vì hạ tầng.
  const tep = path.join(d, 'goc.tar');
  execFileSync('git', ['archive', '-o', tep, GOC_VONG, 'plugins/dispatch'], { cwd: KIT });
  execFileSync('tar', ['-xf', tep, '-C', d]);
  const goi = path.join(d, 'plugins', 'dispatch');
  // Chẩn đoán in số phiên bản khi lõi đợt khác gói đang cài. Số đổi ở mỗi lần phát hành, không phải hành vi của đợt cũ:
  // cho gói gốc vòng mang số của gói đang kiểm, không thì mọi lần lên số đều đỏ ca này.
  const KHAI = path.join('.claude-plugin', 'plugin.json');
  const so = JSON.parse(fs.readFileSync(path.join(GOI, KHAI), 'utf8')).version;
  const khai = JSON.parse(fs.readFileSync(path.join(goi, KHAI), 'utf8'));
  fs.writeFileSync(path.join(goi, KHAI), `${JSON.stringify({ ...khai, version: so }, null, 2)}\n`);
  return goi;
}
const SAU_LENH = [['xem'], ['xem', '--json'], ['xem', '--khung'], ['chan-doan', '--json', '--chi-tiet'], ['danh-thuc', '--json'], ['tiep-tuc', '--nhe', '--phien', 's-gs', '--json']];
const HAI_LENH = [['tien-do'], ['cho', 'v1', '--cau', 'x', '--ai', 'y']];
const chayBo = (k, goi, lai, ms, ds = SAU_LENH) => ds.map((l) => {
  lai();
  const r = cli(k.kho, l, { goi, ms });
  return `${r.ma}\n${r.out.split(goi).join('GOI')}\n${r.err.split(goi).join('GOI')}`;
});
const NAM_MAT = (k, ms, goi) => {
  const mat = [['xem'], ['xem', '--json'], ['xem', '--khung'], ['chan-doan', '--json', '--chi-tiet']].map((l) => cliDuoc(k.kho, l, { ms, goi }));
  return mat;
};
test('GC-7 dot cu va kho khac khong doi gi', { skip: THIEU_GOC }, async () => {
  const CU = goiGocVong();
  const dung = async (goi) => {
    const k = khoDot({ goi, hang: [{ slug: 'v1', day: 'D1' }, { slug: 'v2', day: 'D2' }] });
    hopDong(k.wt.D1, 'v1', 'approved', T0 - 5 * GIO);
    hopDong(k.wt.D2, 'v2', 'verified', T0 - 5 * GIO);
    const { chepLoi } = await nap(goi, 'dieu-phoi.mjs');
    chepLoi(k.dot);
    song(k, 'D1', T0 - 3 * GIO);
    cliDuoc(k.wt.D2, ['yeu-cau', 'can-nguoi', '--noi-dung', '{"cau_hoi":"a hay b?"}'], { goi, ms: T0 - 2 * GIO });
    await vong(k, T0 - GIO, { goi });
    return k;
  };
  const k = await dung(CU);
  const lai = chup(k);
  const cu = chayBo(k, CU, lai, T0);
  const moi = chayBo(k, GOI, lai, T0);
  const DOI = 'đợt cũ bị đổi';
  let giong = 0;
  SAU_LENH.forEach((l, i) => {
    assert.ok(cu[i].startsWith('0\n'), `${l.join(' ')}: ${cu[i]}`);
    assert.equal(moi[i], cu[i], `${DOI}: ${l.join(' ')}`);
    giong += 1;
  });
  lai();
  const bam = bamCay(k.dot);
  let im = 0;
  for (const l of HAI_LENH) {
    const r = cli(k.kho, l, { ms: T0 });
    assert.deepEqual([r.ma, r.out.trim().split('\n').length], [0, 1], `${l[0]}: ${r.err}`);
    assert.match(r.out, /chưa có khối/);
    assert.equal(bamCay(k.dot), bam, `${l[0]} không được ghi gì`);
    im += 1;
  }
  const m1 = chayBo(k, banSaoTiem([['tien-do.mjs', "  return !fs.existsSync(loi) || fs.existsSync(path.join(loi, 'tien-do.mjs'));", '  return true;']]), lai, T0);
  ghim(m1.some((x, i) => x !== cu[i]), DOI, 'm1');
  // Đối chứng dương: cùng thư mục, chép lõi mới → khoá nhắc và khối có mặt.
  lai();
  const { chepLoi } = await nap(GOI, 'dieu-phoi.mjs');
  chepLoi(k.dot);
  assert.deepEqual(daKhai(thuc(k, true, T0)), ['v1']);
  assert.equal(khoi(k, T0).viec.size, 2);
  // Kho không có đợt nào.
  const trong = tam('gc-trong-');
  git(trong, 'init', '-q', '-b', 'main');
  git(trong, 'commit', '-q', '--allow-empty', '-m', 'goc');
  for (const l of HAI_LENH) {
    const r = cli(trong, l, { ms: T0 });
    assert.deepEqual([r.ma, r.out], [1, ''], l[0]);
    assert.match(r.err, /không có đợt/);
  }
  const khongDot = { kho: trong };
  assert.deepEqual(chayBo(khongDot, GOI, () => {}, T0), chayBo(khongDot, CU, () => {}, T0));
  // Chiều đảo: gói cũ đọc và chạy tiếp thư mục gói mới vừa ghi.
  const n = await dung(GOI);
  const ma = maKhai(khai(n, 'v1', ['--cau', 'máy thử về', '--ai', 'chủ kho'], T0));
  assert.equal(dien(n, T0, ['ke | v1']).ma, 0);
  assert.ok(trangThai(n.dot).tai_luc && dongSo(n, 'cho-viec').length && dongSo(n, 'tien-do').length, 'bộ dựng: thư mục phải có giờ tải, dòng khai, dòng đếm');
  await vong(n, T0 + PHUT, { goi: CU });
  const x = cli(n.kho, ['xem', '--json'], { goi: CU, ms: T0 + PHUT });
  assert.deepEqual([x.ma, dongSo(n, 'loi-nhip')], [0, []]);
  assert.equal(JSON.parse(x.out).day.length, 2);
  // Năm mặt của đợt mới giữ nguyên qua khai, in có điền, đóng.
  await vong(n, T0 + 2 * PHUT);
  const ms = T0 + 3 * PHUT;
  const matCua = async (kk, goi = GOI) => {
    await nhip(kk, ms, { goi });
    return [...NAM_MAT(kk, ms, goi), fs.readFileSync(path.join(kk.dot, 'bang.html'), 'utf8')];
  };
  const truoc = await matCua(n);
  const LO = 'lời khai hiện lên bảng';
  const buoc = [
    () => maKhai(khai(n, 'v1', ['--toi', 'ky:v2'], ms)),
    () => assert.equal(dien(n, ms, ['ke | v1']).ma, 0),
    () => cliDuoc(n.kho, ['cho-xong', ma], { ms }),
  ];
  let mat = 0;
  for (const b of buoc) {
    b();
    const sau = await matCua(n);
    assert.deepEqual(sau, truoc, LO);
    mat = sau.length;
  }
  const laiN = chup(n);
  cliDuoc(n.kho, ['hoi', '--cau', 'chọn lối nào?'], { ms });
  const coCau = await matCua(n);
  assert.ok(coCau[1] !== truoc[1] && coCau[2] !== truoc[2], 'đối chứng: câu hỏi thật phải hiện ở khung');
  cliDuoc(n.wt.D1, ['yeu-cau', 'can-nguoi', '--noi-dung', '{"cau_hoi":"c hay d?"}'], { ms });
  assert.notEqual((await matCua(n))[4], truoc[4], 'đối chứng: câu cần-người thật phải hiện ở bảng');
  laiN();
  const g2 = banSaoTiem([['khai-cho.mjs', "export const LOAI_KHAI = 'cho-viec';", "export const LOAI_KHAI = 'hoi-chu-kho';"]]);
  maKhai(khai(n, 'v1', ['--cau', 'máy khác', '--ai', 'chủ kho'], ms, { goi: g2 }));
  ghim(JSON.stringify(await matCua(n)) !== JSON.stringify(truoc), LO, 'm2');
  console.log(`  ${giong}/6 lệnh · ${im}/2 lệnh mới im · đảo được · ${mat}/5 mặt giữ nguyên`);
});
