#!/usr/bin/env node
// Vệ sinh trước khi ghim (hạt giống 2026-12-08-hat-giong-ghim-ngay-truoc-gop, mục 3c). Bọc lệnh ghim:
//   node ve-sinh-ghim.mjs [--root <kho>] [--slug <slug>]… [--bo-chay-le] -- <lệnh ghim> [đối số…]
// Đợt studio 06–08/12 có lượt ghim đỏ vì rác môi trường, không vì vật: `.next/types` cũ, `.env.local` của worktree lọt
// vào `next start`. Bốn bước, theo thứ tự:
//   1. Trả lại tệp `.env*` còn cất từ lượt trước bị giết giữa chừng (SIGKILL không chạy được bước 4).
//   2. Xoá mọi thư mục `.next` mà git KHÔNG theo dõi; cất tạm mọi tệp `.env*` git không theo dõi (trừ bản mẫu
//      `.example`/`.sample`/`.template`) vào `<git-dir>/ve-sinh-ghim/env/` — ngoài cây làm việc, nên build và start
//      không đọc được chúng. Tệp git theo dõi là vật, không đụng.
//   3. Dòng ghim gần nhất của hồ sơ (`repin` hay `repin-do` trong `_acceptance/<slug>/run-log.jsonl`) là `repin-do` thì
//      chạy lẻ từng lệnh đỏ của nó trước. Còn lệnh nào khác 0 thì dừng, thoát 1, không ghim cả bộ. Giới hạn: eval khai
//      mã thoát khác 0 thì «xanh» của nó không phải 0 — dùng `--bo-chay-le`.
//   4. Chạy lệnh ghim, trả `.env*` lại (cả khi lệnh đỏ hay bị tín hiệu), thoát đúng mã của lệnh ghim.
// `--root` và `--slug` vắng thì đọc từ đối số của chính lệnh ghim (`repin-lane.mjs --root . --slug a`), rồi cwd.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chayCay } from './dung-cay.mjs';

const TIN_HIEU_CHUYEN = ['SIGTERM', 'SIGINT', 'SIGHUP'];
const MA_SAI_CACH_DUNG = 2;
const MA_CON_DO = 1;
const LA_ENV = /^\.env(\.[\w-]+)*$/;
const LA_MAU = /\.(example|sample|template)$/;
const LOAI_GHIM = new Set(['repin', 'repin-do']);
const DUNG = 'dùng: ve-sinh-ghim.mjs [--root <kho>] [--slug <slug>]… [--bo-chay-le] -- <lệnh ghim> [đối số…]';

const bao = (s) => process.stderr.write(`ve-sinh-ghim: ${s}\n`);

export function docDoiSo(argv) {
  const ngan = argv.indexOf('--');
  if (ngan === -1 || ngan === argv.length - 1) return null;
  const truoc = argv.slice(0, ngan);
  const lenh = argv.slice(ngan + 1);
  const lay = (ds, co) => ds.flatMap((t, i) => (t === co && ds[i + 1] !== undefined ? [ds[i + 1]] : []));
  const rootRieng = lay(truoc, '--root')[0];
  const slugRieng = lay(truoc, '--slug');
  return {
    lenh,
    root: rootRieng ?? lay(lenh, '--root')[0] ?? '.',
    slugs: slugRieng.length ? slugRieng : lay(lenh, '--slug'),
    boChayLe: truoc.includes('--bo-chay-le'),
  };
}

const gitDong = (root, args) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] })
    .split('\0')
    .filter(Boolean);

// Mục git không theo dõi: cả mục bị bỏ qua lẫn mục chưa thêm. `--directory` gộp thư mục bị bỏ qua trọn vẹn thành một mục
// (node_modules/, .next/) nên không liệt kê hàng chục nghìn tệp bên trong.
function khongTheoDoi(root) {
  const bo = gitDong(root, ['ls-files', '-z', '--others', '--ignored', '--exclude-standard', '--directory']);
  const moi = gitDong(root, ['ls-files', '-z', '--others', '--exclude-standard', '--directory']);
  return [...new Set([...bo, ...moi])];
}

const choCat = (root) => path.join(execFileSync('git', ['rev-parse', '--absolute-git-dir'], { cwd: root, encoding: 'utf8' }).trim(), 've-sinh-ghim', 'env');

function tepTrong(goc) {
  if (!fs.existsSync(goc)) return [];
  return fs.readdirSync(goc, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => path.relative(goc, path.join(e.parentPath ?? e.path, e.name)));
}

// Trả tệp đã cất về chỗ cũ. Chỗ cũ đã có tệp (ai đó tạo lại) thì giữ cả hai: tệp cất ở lại, báo một dòng.
function traLai(root, cat) {
  let so = 0;
  for (const rel of tepTrong(cat)) {
    const dich = path.join(root, rel);
    if (fs.existsSync(dich)) {
      bao(`${rel}: chỗ cũ đã có tệp — giữ bản cất ở ${path.join(cat, rel)}`);
      continue;
    }
    fs.mkdirSync(path.dirname(dich), { recursive: true });
    fs.renameSync(path.join(cat, rel), dich);
    so += 1;
  }
  return so;
}

function donRac(root, cat) {
  const muc = khongTheoDoi(root);
  const next = muc.filter((m) => m.endsWith('/') && path.basename(m.slice(0, -1)) === '.next' && !m.split('/').includes('node_modules'));
  const env = muc.filter((m) => !m.endsWith('/') && LA_ENV.test(path.basename(m)) && !LA_MAU.test(m));
  for (const d of next) fs.rmSync(path.join(root, d), { recursive: true, force: true });
  for (const rel of env) {
    fs.mkdirSync(path.dirname(path.join(cat, rel)), { recursive: true });
    fs.renameSync(path.join(root, rel), path.join(cat, rel));
  }
  bao(`xoá ${next.length} thư mục .next · cất tạm ${env.length} tệp .env* (trả lại sau lệnh ghim)`);
}

// Dòng ghim gần nhất của hồ sơ; là `repin-do` thì trả các lệnh đỏ (không trùng) của nó.
export function lenhDoTruoc(root, slug) {
  const p = path.join(root, '_acceptance', slug, 'run-log.jsonl');
  if (!fs.existsSync(p)) return null;
  const dong = fs.readFileSync(p, 'utf8').split('\n').flatMap((d) => {
    try {
      const o = JSON.parse(d);
      return o && LOAI_GHIM.has(o.kind) ? [o] : [];
    } catch {
      return [];
    }
  });
  const cuoi = dong.at(-1);
  if (cuoi?.kind !== 'repin-do' || !Array.isArray(cuoi.lenh_do)) return null;
  const lenh = [...new Set(cuoi.lenh_do.filter((m) => typeof m?.cmd === 'string' && m.exit !== 0).map((m) => m.cmd))];
  return lenh.length ? { lan: cuoi.lan_id ?? '?', lenh } : null;
}

function chayLe(root, slug, truoc) {
  bao(`${slug}: chạy lẻ ${truoc.lenh.length} lệnh đỏ của lượt ghim trước (${truoc.lan})`);
  const con = truoc.lenh.map((cmd) => ({ cmd, ma: spawnSync('bash', ['-c', cmd], { cwd: root, stdio: 'inherit' }).status })).filter((r) => r.ma !== 0);
  if (con.length) {
    bao(`${slug}: còn đỏ ${con.length}/${truoc.lenh.length} — ${con.map((r) => `${r.cmd} (mã ${r.ma ?? 'tín hiệu'})`).join(' · ')}; sửa cho xanh rồi mới ghim cả bộ`);
    return false;
  }
  bao(`${slug}: ${truoc.lenh.length}/${truoc.lenh.length} lệnh đỏ đã xanh — ghim cả bộ`);
  return true;
}

// Tín hiệu dừng cả cây lệnh ghim (dung-cay.mjs), không chỉ tiến trình con trực tiếp: build hay trình duyệt bỏ qua TERM
// không được sống tiếp sau lượt. Dừng xong thì bước trả `.env*` ở dưới vẫn chạy.
async function chayCon(lenh, cwd) {
  const r = chayCay(lenh, { cwd });
  let tin = null;
  const nghe = Object.fromEntries(
    TIN_HIEU_CHUYEN.map((ten) => [
      ten,
      () => {
        tin ??= ten;
        r.dung();
      },
    ]),
  );
  for (const [ten, f] of Object.entries(nghe)) process.on(ten, f);
  try {
    const { ma, loi } = await r.xong;
    if (loi) bao(`không chạy được ${lenh[0]}: ${loi}`);
    if (!tin) return ma;
    const kq = await r.dung();
    bao(`đã dừng cây lệnh ghim — TERM ${kq.term}, KILL ${kq.kill}, ${kq.con_lai.length ? `CÒN SỐNG ${kq.con_lai.join(', ')}` : 'không còn tiến trình nào'}`);
    return 128 + (os.constants.signals[tin] ?? 0);
  } finally {
    for (const [ten, f] of Object.entries(nghe)) process.off(ten, f);
  }
}

export async function veSinhGhim(argv, cwd = process.cwd()) {
  const ds = docDoiSo(argv);
  if (!ds) {
    bao(DUNG);
    return MA_SAI_CACH_DUNG;
  }
  const root = path.resolve(cwd, ds.root);
  const cat = choCat(root);
  const cu = traLai(root, cat);
  if (cu) bao(`trả lại ${cu} tệp .env* còn cất từ lượt trước`);
  donRac(root, cat);
  try {
    if (ds.boChayLe) bao('bỏ chạy lẻ lệnh đỏ (--bo-chay-le)');
    else {
      for (const slug of ds.slugs) {
        const truoc = lenhDoTruoc(root, slug);
        if (truoc && !chayLe(root, slug, truoc)) return MA_CON_DO;
      }
    }
    return await chayCon(ds.lenh, cwd);
  } finally {
    traLai(root, cat);
  }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = await veSinhGhim(process.argv.slice(2));
}
