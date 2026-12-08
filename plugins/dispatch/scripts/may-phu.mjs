#!/usr/bin/env node
// Máy chấm phụ (hạt giống docs/plans/2026-12-08-hat-giong-may-cham-phu.md): khe nặng thứ hai của đợt, ở một máy khác
// nối qua SSH. Bộ phát lịch cấp khe `phu` cho đơn ghim lại và đường nền; thợ chạy lệnh nặng như thường nhưng bọc qua
// lệnh này:
//   node <gói>/scripts/giu-nhip.mjs -- node <gói>/scripts/may-phu.mjs -- <lệnh nặng như thường lệ>
// Dãy giữ khoá `phu` → máy chính đẩy ĐÚNG commit (cộng tệp chưa commit) sang máy phụ, chạy lệnh ở một worktree của máy
// phụ qua `ssh`, rồi kéo nhánh kết quả về và áp phần `_acceptance/` (cùng tạo phẩm `.acceptance-runs/<slug>/`) vào
// worktree máy chính. Máy phụ không cần `gh` hay keychain: mọi lần đẩy lên GitHub vẫn do máy chính làm.
// Dãy không giữ khoá `phu` → chạy thẳng lệnh ở máy chính, không chạm máy phụ.
// Máy phụ không tới / đẩy hỏng / thiếu bản kit / chuẩn bị hỏng → đánh dấu máy phụ chết `chet_phut` phút, nhả khe phụ,
// xếp lại đơn (giữ giờ xin, `khong_phu`), chờ khoá chính rồi chạy ở máy chính. Máy phụ chết không bao giờ chặn đợt.
//
// Vì sao `ssh` trần mà không mở một phiên Claude trên kết nối SSH: phiên chỉ mở được ở lượt người gõ, nên mỗi lượt ghim
// sẽ thành một lượt gọi người; còn ghim lại và đường nền là script máy, không cần mô hình.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { docJson, ghiJsonNguyenTu, ghiSuKien, phienCuaCwd, timThuMucDot } from './dot.mjs';
import { docCauHinh, docHangViec } from './hinh-dang.mjs';
import { giaiTaiNguyen, KHE_PHU } from './lich.mjs';
import { ghiChang, ghiKetQuaNha } from './do-lan.mjs';

export const TEP_MAY_PHU = 'may-phu.json';
const CHET_PHUT_MAC_DINH = 15;
const WT_MAC_DINH = '~/dev/worktrees.noindex';
const MA_HONG_TRUOC = 97;
const MA_HONG_GOM = 98;
const MA_SSH_HONG = 255;
const CHO_KHOA_MS = 15_000;
const DANH_TINH = { GIT_AUTHOR_NAME: 'may-phu', GIT_AUTHOR_EMAIL: 'may-phu@localhost', GIT_COMMITTER_NAME: 'may-phu', GIT_COMMITTER_EMAIL: 'may-phu@localhost' };

export const tenMayChinh = () => os.hostname().replace(/\.local$/, '');

export function docMayPhu(cfg) {
  const m = cfg?.may_phu;
  if (!m) return null;
  return { ten: m.ten, ssh: m.ssh, kho: m.kho, thuMucWorktree: m.thu_muc_worktree ?? WT_MAC_DINH, lenhChuanBi: m.lenh_chuan_bi ?? null, chetPhut: m.chet_phut ?? CHET_PHUT_MAC_DINH };
}

// Bên đọc của `<đợt>/may-phu.json` (bên ghi: danhDauChet). Vắng hay hết hạn chết → sống.
export function songMayPhu(thuMuc, nowMs) {
  const t = docJson(path.join(thuMuc, TEP_MAY_PHU), null);
  if (t?.song === false && Date.parse(t.den) > nowMs) return { song: false, ly_do: t.ly_do ?? null };
  return { song: true, ly_do: null };
}

function danhDauChet(thuMuc, { lyDo, nowMs, phut }) {
  ghiJsonNguyenTu(path.join(thuMuc, TEP_MAY_PHU), { song: false, den: new Date(nowMs + phut * 60_000).toISOString(), ly_do: lyDo, luc: new Date(nowMs).toISOString() });
}

// ── Dịch lệnh ───────────────────────────────────────────────────────────────────────────────────────────────────────
const AN_TOAN = /^[\w@%+=:,./-]+$/;
const nhay = (t) => (AN_TOAN.test(t) ? t : `'${t.replaceAll("'", `'\\''`)}'`);
const nhayCung = (t) => `'${t.replaceAll("'", `'\\''`)}'`;

function dichDuong(p, worktree) {
  const iPlugin = p.indexOf('/.claude/plugins/');
  if (iPlugin !== -1) return { tu: `"$HOME"${nhayCung(p.slice(iPlugin))}`, canCo: true };
  if (p === worktree) return { tu: '"$WT"' };
  if (p.startsWith(`${worktree}/`)) return { tu: `"$WT"${nhayCung(p.slice(worktree.length))}` };
  return null;
}

// Lệnh của máy chính → một dòng shell cho máy phụ. Đường của plugin đã cài đi theo `$HOME` của máy phụ (cùng số phiên bản
// — thiếu thì lượt hỏng trước khi chạy), đường trong worktree đi theo worktree của máy phụ, đường tương đối giữ nguyên.
// Đường tuyệt đối khác không có chỗ trên máy phụ → từ chối. `giu-nhip.mjs` bọc ngoài bị bỏ: nhịp khoá do máy chính giữ.
export function dichLenh(lenh, { worktree }) {
  let t = [...lenh];
  while (t[0] === 'node' && path.basename(t[1] ?? '') === 'giu-nhip.mjs' && t[2] === '--') t = t.slice(3);
  const ra = [];
  const canCo = [];
  for (const tok of t) {
    const m = /^(--[\w-]+=)(\/.*)$/.exec(tok);
    const [dau, duong] = m ? [m[1], m[2]] : ['', tok];
    if (!duong.startsWith('/')) {
      ra.push(nhay(tok));
      continue;
    }
    const d = dichDuong(duong, worktree);
    if (!d) return { loi: `lệnh có đường không dịch được sang máy phụ: ${tok}` };
    ra.push(`${dau}${d.tu}`);
    if (d.canCo) canCo.push(d.tu);
  }
  return { lenh: ra.join(' '), canCo };
}

// ── Kịch bản chạy trên máy phụ ──────────────────────────────────────────────────────────────────────────────────────
const duongMayPhu = (p) => (p.startsWith('~/') ? `"$HOME"${nhayCung(p.slice(1))}` : nhayCung(p));

// Thoát 97 = hỏng trước khi chạy (máy chính chạy lại ở khe chính) · 98 = hỏng lúc gom kết quả · 0 = nhánh kết quả đã
// ghi, mã của lệnh nằm trong tiêu đề commit kết quả. Lệnh chạy với stdin rỗng; tiến trình ra stderr.
export function kichBanTuXa({ may, sha, wip, slug, lenh, canCo, nhanhKq }) {
  const hong = (s) => `hong ${nhayCung(s)}`;
  return [
    'set -u',
    `hong() { echo "may-phu: $1" >&2; exit ${MA_HONG_TRUOC}; }`,
    ...Object.entries(DANH_TINH).map(([k, v]) => `export ${k}=${nhayCung(v)}`),
    `cd ${nhayCung(may.kho)} || ${hong(`không vào được kho ${may.kho}`)}`,
    `WT=${duongMayPhu(may.thuMucWorktree)}/${nhayCung(`may-phu-${path.basename(may.kho)}`)}`,
    `if [ ! -e "$WT/.git" ]; then mkdir -p "$(dirname "$WT")" && git worktree add -q --detach -f "$WT" ${sha} >&2 || ${hong('không dựng được worktree của máy phụ')}; fi`,
    `cd "$WT" || ${hong('không vào được worktree của máy phụ')}`,
    `git reset -q --hard ${wip} && git clean -fdq && git reset -q ${sha} || ${hong(`không đặt được worktree về ${sha.slice(0, 7)}`)}`,
    ...canCo.map((p) => `[ -e ${p} ] || hong "thiếu "${p}" trên máy phụ — bản kit của máy phụ khác máy chính"`),
    ...(may.lenhChuanBi ? [`( ${may.lenhChuanBi} ) </dev/null >&2 || ${hong('lệnh chuẩn bị của máy phụ hỏng')}`] : []),
    'MOC="$(mktemp)"',
    'echo "may-phu: chạy ở $(hostname):$WT" >&2',
    `( ${lenh} ) </dev/null`,
    'MA=$?',
    'IDX="$(mktemp)"; rm -f "$IDX"; export GIT_INDEX_FILE="$IDX"',
    `git read-tree ${wip} || exit ${MA_HONG_GOM}`,
    `[ ! -e _acceptance ] || git add -A -- _acceptance || exit ${MA_HONG_GOM}`,
    `if [ -d .acceptance-runs/${nhayCung(slug)} ]; then find .acceptance-runs/${nhayCung(slug)} -type f -newer "$MOC" -print0 | xargs -0 git add -f -- 2>/dev/null; fi`,
    `C="$(git commit-tree "$(git write-tree)" -p ${wip} -m "may-phu ma=$MA")" || exit ${MA_HONG_GOM}`,
    'unset GIT_INDEX_FILE; rm -f "$IDX" "$MOC"',
    `git update-ref ${nhayCung(`refs/heads/${nhanhKq}`)} "$C" || exit ${MA_HONG_GOM}`,
    'exit 0',
  ].join('\n');
}

// ── IO thật ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const SSH_CO = ['-o', 'BatchMode=yes', '-o', 'ConnectTimeout=10', '-o', 'ServerAliveInterval=30', '-o', 'ServerAliveCountMax=6'];
export const ioThat = {
  dich: (may) => `${may.ssh}:${may.kho}`,
  sshGit: `ssh ${SSH_CO.join(' ')}`,
  ssh: (may, kichBan) =>
    new Promise((xong) => {
      const con = spawn('ssh', [...SSH_CO, '--', may.ssh, `zsh -lc ${nhayCung(kichBan)}`], { stdio: ['ignore', 'inherit', 'pipe'] });
      let duoi = '';
      con.stderr.on('data', (b) => {
        process.stderr.write(b);
        duoi = (duoi + b.toString()).slice(-4096);
      });
      con.on('error', (e) => xong({ status: MA_SSH_HONG, stderr: e.message }));
      con.on('close', (ma) => xong({ status: ma ?? MA_SSH_HONG, stderr: duoi }));
    }),
  ghiRa: (s) => process.stderr.write(`${s}\n`),
};

const envGit = (them = {}) => {
  const e = Object.fromEntries(Object.entries(process.env).filter(([k]) => !['GIT_DIR', 'GIT_INDEX_FILE', 'GIT_WORK_TREE'].includes(k)));
  return { ...e, ...them };
};
const git = (cwd, args, { env = {}, input } = {}) =>
  execFileSync('git', args, { cwd, env: envGit(env), input, encoding: input === undefined ? 'utf8' : undefined, stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 1 << 30 });
const gitChu = (cwd, args, opt) => String(git(cwd, args, opt)).trim();

// Commit của cây làm việc (gồm tệp chưa commit, trừ tệp git bỏ qua) — HEAD khi cây sạch. Không chạm index hay cây.
function commitCayLamViec(wt, sha) {
  const idx = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'may-phu-')), 'index');
  try {
    gitChu(wt, ['read-tree', 'HEAD'], { env: { GIT_INDEX_FILE: idx } });
    gitChu(wt, ['add', '-A'], { env: { GIT_INDEX_FILE: idx } });
    const cay = gitChu(wt, ['write-tree'], { env: { GIT_INDEX_FILE: idx } });
    if (cay === gitChu(wt, ['rev-parse', 'HEAD^{tree}'])) return sha;
    return gitChu(wt, ['commit-tree', cay, '-p', sha, '-m', 'may-phu: cây làm việc'], { env: DANH_TINH });
  } finally {
    fs.rmSync(path.dirname(idx), { recursive: true, force: true });
  }
}

const loiNgan = (e) => String(e?.stderr || e?.message || e).trim().split('\n').at(-1);
const dongHong = (stderr) => String(stderr ?? '').split('\n').filter((l) => l.startsWith('may-phu: ')).at(-1)?.slice('may-phu: '.length) ?? null;

// Một lượt trên máy phụ. Trả {hong: lý do} khi chưa có kết quả dùng được (máy chính chạy lại), hoặc {ma, chang}.
async function chayTuXa({ may, chu, wt, lenh, io, nowMs }) {
  const t0 = nowMs();
  const dich = io.dich(may);
  const envDay = io.sshGit ? { GIT_SSH_COMMAND: io.sshGit } : {};
  let sha;
  let wip;
  try {
    sha = gitChu(wt, ['rev-parse', 'HEAD']);
    wip = commitCayLamViec(wt, sha);
    git(wt, ['push', '-q', '-f', dich, `${wip}:refs/heads/may-phu/${chu.phien}`], { env: envDay });
  } catch (e) {
    return { hong: `đẩy commit sang ${may.ten} hỏng: ${loiNgan(e)}` };
  }
  const t1 = nowMs();
  const nhanhKq = `may-phu-kq/${chu.phien}`;
  io.ghiRa(`may-phu: chạy ${chu.loai} ${chu.slug ?? ''} trên ${may.ten} tại ${sha.slice(0, 7)}`);
  const r = await io.ssh(may, kichBanTuXa({ may, sha, wip, slug: chu.slug ?? '', lenh: lenh.lenh, canCo: lenh.canCo, nhanhKq }));
  const t2 = nowMs();
  if (r.status === MA_SSH_HONG) return { hong: `ssh tới ${may.ssh} thoát 255 (máy phụ không tới hay mất kết nối giữa lượt)` };
  if (r.status === MA_HONG_TRUOC) return { hong: dongHong(r.stderr) ?? `máy phụ hỏng trước khi chạy (mã ${MA_HONG_TRUOC})` };
  if (r.status !== 0) return { hong: `gom kết quả trên máy phụ hỏng (mã ${r.status})` };
  const refKq = `refs/may-phu/kq/${chu.phien}`;
  try {
    git(wt, ['fetch', '-q', dich, `+refs/heads/${nhanhKq}:${refKq}`], { env: envDay });
  } catch (e) {
    return { hong: `kéo kết quả từ ${may.ten} về hỏng: ${loiNgan(e)}` };
  }
  const ma = Number(/may-phu ma=(\d+)/.exec(gitChu(wt, ['log', '-1', '--format=%s', refKq]))?.[1] ?? 1);
  const loiAp = apKetQua(wt, { wip, refKq, slug: chu.slug ?? '' });
  return { ma: loiAp ? 1 : ma, loiAp, chang: { day_s: (t1 - t0) / 1000, chay_s: (t2 - t1) / 1000, ve_s: (nowMs() - t2) / 1000 } };
}

// Phần `_acceptance/` đổi so cây đã gửi đi → áp vào cây làm việc; tạo phẩm `.acceptance-runs/<slug>/` → ghi tệp. Rác
// ngoài hai chỗ ấy không theo về. Trả lỗi (chuỗi) hoặc null.
function apKetQua(wt, { wip, refKq, slug }) {
  const vaRa = git(wt, ['diff', '--binary', wip, refKq, '--', '_acceptance'], { input: '' });
  try {
    if (vaRa.length > 0) git(wt, ['apply', '--whitespace=nowarn'], { input: vaRa });
    if (slug) {
      const tep = gitChu(wt, ['diff', '--name-only', '--diff-filter=AM', wip, refKq, '--', `.acceptance-runs/${slug}`]).split('\n').filter(Boolean);
      for (const t of tep) {
        fs.mkdirSync(path.dirname(path.join(wt, t)), { recursive: true });
        fs.writeFileSync(path.join(wt, t), git(wt, ['show', `${refKq}:${t}`], { input: '' }));
      }
    }
    return null;
  } catch (e) {
    return `áp kết quả của máy phụ vào worktree hỏng (${loiNgan(e)}) — kết quả còn ở ${refKq}`;
  }
}

// ── Chuyển về máy chính ─────────────────────────────────────────────────────────────────────────────────────────────
function nhaKhePhu(thuMuc, chu, haTang) {
  ghiKetQuaNha(thuMuc, KHE_PHU, { ma: null, haTang });
  fs.rmSync(path.join(thuMuc, 'khoa', KHE_PHU), { recursive: true, force: true });
  ghiSuKien(thuMuc, { loai: 'nha', tai_nguyen: KHE_PHU, phien: chu.phien, slug: chu.slug ?? null, ma: null });
}

function xepLaiDon(thuMuc, chu, nowMs) {
  ghiJsonNguyenTu(path.join(thuMuc, 'xin', `${chu.phien}-${chu.loai}.json`), {
    phien: chu.phien,
    slug: chu.slug ?? null,
    loai: chu.loai,
    luc: chu.xin_luc ?? new Date(nowMs).toISOString(),
    worktree: chu.worktree,
    khong_phu: true,
  });
}

async function choKhoaThat({ thuMuc, phien, loai, tn, ghiRa }) {
  const pChu = path.join(thuMuc, 'khoa', tn, 'chu.json');
  const pDon = path.join(thuMuc, 'xin', `${phien}-${loai}.json`);
  ghiRa(`may-phu: chờ khoá ${tn} của máy chính cho ${phien}`);
  for (;;) {
    if (docJson(pChu, null)?.phien === phien) return true;
    if (!fs.existsSync(pDon)) return docJson(pChu, null)?.phien === phien;
    await new Promise((r) => setTimeout(r, CHO_KHOA_MS));
  }
}

const chayTaiCho = (lenh, cwd) =>
  new Promise((xong) => {
    const con = spawn(lenh[0], lenh.slice(1), { cwd, stdio: 'inherit' });
    con.on('error', () => xong(127));
    con.on('exit', (ma, tin) => xong(ma ?? 128 + (os.constants.signals[tin] ?? 0)));
  });

function nguCanh(cwd) {
  const thuMuc = timThuMucDot(cwd);
  if (!thuMuc) return null;
  const may = docMayPhu(docCauHinh(thuMuc));
  if (!may) return null;
  const phien = phienCuaCwd(docHangViec(thuMuc), cwd);
  const chu = docJson(path.join(thuMuc, 'khoa', KHE_PHU, 'chu.json'), null);
  if (!phien || chu?.phien !== phien) return null;
  return { thuMuc, may, chu };
}

// Lõi của lệnh bọc. Trả {ma, khe}: `phu` khi kết quả đến từ máy phụ, `chinh` khi lệnh chạy ở máy chính.
export async function chayLenhNang({ cwd, lenh, io = ioThat, nowMs = Date.now, choKhoaChinh = choKhoaThat }) {
  const nc = nguCanh(cwd);
  if (!nc) return { ma: await chayTaiCho(lenh, cwd), khe: 'chinh' };
  const { thuMuc, may, chu } = nc;
  const dich = dichLenh(lenh, { worktree: chu.worktree });
  const kq = dich.loi ? { hong: dich.loi, khongDoMay: true } : await chayTuXa({ may, chu, wt: chu.worktree, lenh: dich, io, nowMs });
  if (!kq.hong) {
    ghiChang(thuMuc, KHE_PHU, kq.chang);
    ghiKetQuaNha(thuMuc, KHE_PHU, { ma: kq.ma, haTang: kq.loiAp ?? null });
    ghiSuKien(thuMuc, { loai: 'may-phu-xong', may: may.ten, phien: chu.phien, slug: chu.slug ?? null, ma: kq.ma, chang: kq.chang });
    if (kq.loiAp) io.ghiRa(`may-phu: ${kq.loiAp}`);
    return { ma: kq.ma, khe: 'phu' };
  }
  const now = nowMs();
  // Lệnh không dịch được là lỗi của lệnh, không phải của máy phụ: không đánh dấu chết.
  if (!kq.khongDoMay) danhDauChet(thuMuc, { lyDo: kq.hong, nowMs: now, phut: may.chetPhut });
  nhaKhePhu(thuMuc, chu, `máy phụ ${may.ten}: ${kq.hong} — chuyển về máy chính`);
  ghiSuKien(thuMuc, { loai: 'may-phu-hong', may: may.ten, phien: chu.phien, slug: chu.slug ?? null, ly_do: kq.hong, can_phan: true });
  xepLaiDon(thuMuc, chu, now);
  io.ghiRa(`may-phu: ${kq.hong} — chuyển về máy chính`);
  const tn = giaiTaiNguyen(chu.loai);
  if (!(await choKhoaChinh({ thuMuc, phien: chu.phien, loai: chu.loai, tn, ghiRa: io.ghiRa }))) return { ma: 1, khe: 'chinh' };
  return { ma: await chayTaiCho(lenh, cwd), khe: 'chinh' };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1])) {
  const doiSo = process.argv.slice(2);
  const ngan = doiSo.indexOf('--');
  const lenh = ngan === -1 ? [] : doiSo.slice(ngan + 1);
  if (lenh.length === 0) {
    process.stderr.write('dùng: may-phu.mjs -- <lệnh nặng> [đối số…]\n');
    process.exit(2);
  }
  process.exit((await chayLenhNang({ cwd: process.cwd(), lenh })).ma);
}
