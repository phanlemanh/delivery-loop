#!/usr/bin/env node
// Dừng một lượt nặng là dừng CẢ CÂY tiến trình của nó, rồi hạ lane DB mà lượt dựng.
// Bài học 09/12 trên máy phụ: `ci-db.sh` và worker vitest không thoát khi nhận TERM. Lệnh bọc cũ chỉ gửi tín hiệu cho
// tiến trình con trực tiếp, nên dừng lượt để lại worker sống, và chúng giữ lane Postgres cho lượt sau vấp phải.
//
// Luật dừng (một chỗ, dùng chung cho máy chính và máy phụ):
//   1. TERM mọi tiến trình của cây (cây được quét lại suốt lượt, nên worker mồ côi — cha đã thoát — vẫn trong danh sách);
//   2. chờ AN_HAN_MS;
//   3. KILL phần còn lại;
//   4. quét lại tới KIEM_MS: còn tiến trình nào thì báo tên pid trong `con_lai`, không bao giờ báo «sạch» khi chưa sạch;
//   5. lượt mang lane (`--db <lane>:<cổng>`) thì hạ lane bằng lệnh `xuong` của `lan_db` — lượt dừng hay xong cũng vậy.
// Lượt mang lane cũng TỰ dựng lane bằng lệnh `len` trước khi chạy: không lượt nào tin bước trước để lại lane cho nó.
//
// Dùng ở: `giu-nhip.mjs` và lượt tại chỗ của `may-phu.mjs` (thư viện), và trên máy phụ qua ssh (dòng lệnh dưới cùng):
//   node dung-cay.mjs [--db <lane>:<cổng> --len <lệnh> --xuong <lệnh>] [--theo-stdin] [--pid-tep <tệp>] -- <lệnh>…
// `--theo-stdin`: stdin đóng (kết nối ssh của máy chính đóng) = lệnh dừng. Dòng cuối ra stderr là `dung-cay: <json>`.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const soEnv = (ten, macDinh) => {
  const v = Number(process.env[ten]);
  return Number.isFinite(v) && v >= 0 ? v : macDinh;
};
// Ân hạn giữa TERM và KILL. Ngắn có chủ ý: tiến trình biết dọn thì dọn trong vài giây; tiến trình bỏ qua TERM thì
// chờ thêm chỉ giữ lane lâu hơn.
export const AN_HAN_MS = soEnv('DIEU_PHOI_AN_HAN_MS', 10_000);
// Sau KILL: quét lại bao lâu trước khi kết luận còn tiến trình sống.
export const KIEM_MS = 2_000;
// Trần của một lệnh lane (`len` không trần — kéo ảnh có thể lâu; `xuong` có trần để lượt dừng không treo).
export const LAN_TRAN_MS = soEnv('DIEU_PHOI_LAN_TRAN_MS', 20_000);
// Một lệnh bọc của kit lồng bên trong (may-phu, ve-sinh-ghim…) tự dừng cây của nó rồi dọn (hạ lane, chờ máy phụ):
// lệnh bọc ngoài cho nó thêm chừng này sau ân hạn trước khi KILL. Lớn hơn KIEM_MS + LAN_TRAN_MS + chỗ thở.
export const DON_DEP_MS = soEnv('DIEU_PHOI_DON_DEP_MS', 30_000);
export const MA_LAN_HONG = 96;
export const MA_DUNG = 128 + os.constants.signals.SIGTERM;
const QUET_MS = 100;
const QUET_NEN_MS = 2_000;
const BOC_KIT = new Set(['giu-nhip.mjs', 'may-phu.mjs', 've-sinh-ghim.mjs', 'dung-cay.mjs']);
export const TIEN_TO_BAO = 'dung-cay: ';

export const ioCay = {
  ps: () =>
    execFileSync('ps', ['-A', '-o', 'pid=,ppid=,stat='], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
      .split('\n')
      .map((d) => d.trim().split(/\s+/))
      .filter((c) => c.length >= 3)
      .map(([pid, ppid, stat]) => ({ pid: Number(pid), ppid: Number(ppid), stat })),
  kill: (pid, tin) => {
    try {
      process.kill(pid, tin);
      return true;
    } catch {
      return false;
    }
  },
  ngu: (ms) => new Promise((r) => setTimeout(r, ms)),
  now: () => Date.now(),
};

// pid → ppid của tiến trình còn sống. Zombie tính là chết: nó chỉ còn chờ cha gặt, không giữ gì.
function bangSong(io) {
  const m = new Map();
  for (const r of io.ps()) if (!String(r.stat).startsWith('Z')) m.set(r.pid, r.ppid);
  return m;
}

// Các gốc còn sống cùng mọi hậu duệ của chúng.
export function hauDue(bang, goc) {
  const con = new Map();
  for (const [pid, ppid] of bang) {
    if (!con.has(ppid)) con.set(ppid, []);
    con.get(ppid).push(pid);
  }
  const ra = [];
  const hang = [...goc];
  const da = new Set();
  while (hang.length) {
    const p = hang.pop();
    if (da.has(p)) continue;
    da.add(p);
    if (bang.has(p)) ra.push(p);
    for (const c of con.get(p) ?? []) hang.push(c);
  }
  return ra;
}

// Bộ nhớ cây: pid đã thấy trong cây và còn sống. Giữ cả tiến trình đã mồ côi (cha thoát, nó về launchd).
function boNhoCay(goc, io) {
  const biet = new Set();
  const lamMoi = () => {
    const b = bangSong(io);
    for (const p of [...biet]) if (!b.has(p)) biet.delete(p);
    for (const p of hauDue(b, [...goc, ...biet])) biet.add(p);
    return biet;
  };
  return { biet, lamMoi };
}

// TERM cả cây → ân hạn → KILL phần còn lại → kiểm. `goc`: pid gốc (có thể đã chết) cùng mọi pid từng thấy trong cây.
export async function dungCay({ goc, anHanMs = AN_HAN_MS, kiemMs = KIEM_MS, io = ioCay }) {
  const t0 = io.now();
  const { biet, lamMoi } = boNhoCay(goc, io);
  const daTerm = new Set();
  const guiTerm = () => {
    for (const p of biet) {
      if (daTerm.has(p)) continue;
      daTerm.add(p);
      io.kill(p, 'SIGTERM');
    }
  };
  lamMoi();
  guiTerm();
  const hanTerm = t0 + anHanMs;
  while (biet.size > 0 && io.now() < hanTerm) {
    await io.ngu(QUET_MS);
    lamMoi();
    guiTerm();
  }
  const daKill = new Set();
  const hanKiem = io.now() + kiemMs;
  for (;;) {
    lamMoi();
    if (biet.size === 0) break;
    for (const p of biet) {
      if (daKill.has(p)) continue;
      daKill.add(p);
      io.kill(p, 'SIGKILL');
    }
    if (io.now() >= hanKiem) break;
    await io.ngu(QUET_MS);
  }
  return { term: daTerm.size, kill: daKill.size, con_lai: [...biet].sort((a, b) => a - b), ms: io.now() - t0 };
}

const laBocKit = (lenh) => /(^|\/)node$/.test(lenh[0] ?? '') && BOC_KIT.has(path.basename(lenh[1] ?? ''));

// Chạy một lệnh, nhớ cây của nó suốt lượt; `dung()` dừng cả cây đúng một lần và trả báo cáo.
// Con là lệnh bọc của kit: chỉ TERM nó, cho nó AN_HAN + DON_DEP để tự dừng cây và dọn, rồi mới quét cây còn sót.
export function chayCay(lenh, { cwd, env = process.env, stdio = 'inherit', anHanMs = AN_HAN_MS, donDepMs = DON_DEP_MS, io = ioCay } = {}) {
  const con = spawn(lenh[0], lenh.slice(1), { cwd, env, stdio });
  const nho = boNhoCay(con.pid ? [con.pid] : [], io);
  const quet = () => {
    try {
      nho.lamMoi();
    } catch {
      // `ps` hỏng một nhịp: giữ danh sách cũ, nhịp sau quét lại.
    }
  };
  let hen = null;
  const xong = new Promise((res) => {
    con.on('error', (e) => res({ ma: 127, loi: e.message }));
    con.on('exit', (ma, tin) => res({ ma: ma ?? 128 + (os.constants.signals[tin] ?? 0) }));
  });
  if (con.pid) {
    quet();
    hen = setInterval(quet, QUET_NEN_MS);
    hen.unref();
  }
  xong.then(() => clearInterval(hen));
  let dangDung = null;
  const dung = () => {
    dangDung ??= (async () => {
      clearInterval(hen);
      if (!con.pid) return { term: 0, kill: 0, con_lai: [], ms: 0 };
      quet();
      const goc = [con.pid, ...nho.biet];
      if (!laBocKit(lenh)) return dungCay({ goc, anHanMs, io });
      io.kill(con.pid, 'SIGTERM');
      await Promise.race([xong, io.ngu(anHanMs + donDepMs)]);
      return { ...(await dungCay({ goc, anHanMs: 0, io })), boc: path.basename(lenh[1]) };
    })();
    return dangDung;
  };
  return { con, xong, dung };
}

// `<lane>:<cổng>` → {ten, cong}. Lane và cổng đi vào biến môi trường của lệnh lane, nên chỉ nhận ký tự an toàn.
export function docLan(chu) {
  const m = /^([A-Za-z0-9_-]+):(\d{2,5})$/.exec(String(chu ?? ''));
  return m ? { ten: m[1], cong: m[2] } : null;
}
export const envLan = (env, lan) => (lan ? { ...env, DB_LANE: lan.ten, DB_PORT: lan.cong } : env);

// Một lượt trọn: (dựng lane) → lệnh nặng → (hạ lane). `dung(lyDo)` dừng cây đang chạy (lệnh lane hay lệnh nặng),
// chờ dừng xong rồi mới hạ lane. Kết quả: {ma, dung: {ly_do, term, kill, con_lai, ms} | null, lan: {ten, cong, len, xuong} | null}.
export function chayLuot({ lenh, cwd, env = process.env, lan = null, lanCfg = null, stdio = 'inherit', anHanMs = AN_HAN_MS, io = ioCay, ghiRa = (s) => process.stderr.write(`${s}\n`) }) {
  if (lan && !lanCfg) throw new Error('lượt mang lane mà đợt không khai lan_db');
  const e = envLan(env, lan);
  const baoLan = lan ? { ten: lan.ten, cong: lan.cong, len: null, xuong: null } : null;
  let hienTai = null;
  let lyDoDung = null;
  let choDung = null;
  const chayLenhLan = async (mau, tranMs) => {
    const r = chayCay(['sh', '-c', mau], { cwd, env: e, anHanMs, io, stdio: ['ignore', 2, 2] });
    hienTai = r;
    const hen = tranMs ? setTimeout(() => r.dung(), tranMs) : null;
    const { ma } = await r.xong;
    if (hen) clearTimeout(hen);
    return ma;
  };
  const than = async () => {
    try {
      if (lan) {
        ghiRa(`dung-cay: dựng lane ${lan.ten}:${lan.cong} — ${lanCfg.len}`);
        baoLan.len = await chayLenhLan(lanCfg.len, 0);
        if (choDung) await choDung;
        if (lyDoDung) return MA_DUNG;
        if (baoLan.len !== 0) {
          ghiRa(`dung-cay: dựng lane ${lan.ten}:${lan.cong} hỏng (mã ${baoLan.len}) — không chạy lệnh nặng`);
          return MA_LAN_HONG;
        }
      }
      hienTai = chayCay(lenh, { cwd, env: e, stdio, anHanMs, io });
      const { ma } = await hienTai.xong;
      if (choDung) await choDung;
      return lyDoDung ? MA_DUNG : ma;
    } finally {
      if (lan) {
        ghiRa(`dung-cay: hạ lane ${lan.ten}:${lan.cong} — ${lanCfg.xuong}`);
        baoLan.xuong = await chayLenhLan(lanCfg.xuong, LAN_TRAN_MS);
        if (baoLan.xuong !== 0) ghiRa(`dung-cay: hạ lane ${lan.ten}:${lan.cong} hỏng (mã ${baoLan.xuong})`);
      }
    }
  };
  const ketQua = than().then(async (ma) => ({ ma, dung: lyDoDung ? { ly_do: lyDoDung, ...(await choDung) } : null, lan: baoLan }));
  const dung = (lyDo) => {
    if (!lyDoDung) {
      lyDoDung = lyDo;
      ghiRa(`dung-cay: dừng lượt — ${lyDo}`);
      choDung = hienTai.dung();
    }
    return choDung;
  };
  return { dung, ketQua };
}

// Nối tín hiệu của tiến trình này (và stdin khi `theoStdin`) vào `dung`. Trả hàm gỡ.
export function noiDung(luot, { theoStdin = false, tinHieu = ['SIGTERM', 'SIGINT', 'SIGHUP'] } = {}) {
  const nghe = Object.fromEntries(tinHieu.map((t) => [t, () => luot.dung(`nhận ${t}`)]));
  for (const [t, f] of Object.entries(nghe)) process.on(t, f);
  const hetStdin = () => luot.dung('stdin đóng (kết nối của máy chính đóng)');
  if (theoStdin) {
    process.stdin.on('end', hetStdin);
    process.stdin.on('error', hetStdin);
    process.stdin.resume();
  }
  return () => {
    for (const [t, f] of Object.entries(nghe)) process.off(t, f);
    if (theoStdin) {
      process.stdin.off('end', hetStdin);
      process.stdin.off('error', hetStdin);
      process.stdin.pause();
    }
  };
}

// Dòng báo cáo cuối của dòng lệnh (máy chính đọc nó từ stderr của ssh).
export const docBao = (stderr) => {
  const dong = String(stderr ?? '').split('\n').filter((l) => l.startsWith(TIEN_TO_BAO + '{')).at(-1);
  try {
    return dong ? JSON.parse(dong.slice(TIEN_TO_BAO.length)) : null;
  } catch {
    return null;
  }
};

function docDoiSo(argv) {
  const ngan = argv.indexOf('--');
  if (ngan === -1 || ngan === argv.length - 1) return null;
  const ds = { lenh: argv.slice(ngan + 1), db: null, len: null, xuong: null, theoStdin: false, pidTep: null };
  const co = argv.slice(0, ngan);
  for (let i = 0; i < co.length; i++) {
    const t = co[i];
    if (t === '--theo-stdin') ds.theoStdin = true;
    else if (['--db', '--len', '--xuong', '--pid-tep'].includes(t) && i + 1 < co.length) ds[{ '--db': 'db', '--len': 'len', '--xuong': 'xuong', '--pid-tep': 'pidTep' }[t]] = co[++i];
    else return null;
  }
  return ds;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1])) {
  const ds = docDoiSo(process.argv.slice(2));
  const lan = ds?.db ? docLan(ds.db) : null;
  if (!ds || (ds.db && (!lan || !ds.len || !ds.xuong))) {
    process.stderr.write('dùng: dung-cay.mjs [--db <lane>:<cổng> --len <lệnh> --xuong <lệnh>] [--theo-stdin] [--pid-tep <tệp>] -- <lệnh>…\n');
    process.exit(2);
  }
  // Kết nối ssh đóng giữa lúc ghi ra stderr: không để EPIPE giết lượt trước khi nó hạ lane.
  process.stderr.on('error', () => {});
  if (ds.pidTep) fs.writeFileSync(ds.pidTep, String(process.pid));
  const luot = chayLuot({ lenh: ds.lenh, cwd: process.cwd(), lan, lanCfg: lan ? { len: ds.len, xuong: ds.xuong } : null, stdio: ['ignore', 'inherit', 'inherit'] });
  const go = noiDung(luot, { theoStdin: ds.theoStdin });
  const kq = await luot.ketQua;
  go();
  if (ds.pidTep) fs.rmSync(ds.pidTep, { force: true });
  process.stderr.write(`${TIEN_TO_BAO}${JSON.stringify(kq)}\n`);
  process.exit(kq.ma);
}
