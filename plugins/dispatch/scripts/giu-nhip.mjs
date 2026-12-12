#!/usr/bin/env node
// Lệnh bọc của việc nặng khi đang giữ khoá: chạm tín hiệu sống của khoá mỗi nhịp tới khi lệnh con thoát, rồi trả đúng
// mã thoát của nó. Lệnh con chạy dưới `dung-cay.mjs`: dừng lượt (TERM/INT/HUP tới lệnh bọc, hay bộ phát lịch thu hồi
// khoá của phiên giữa lượt) là dừng CẢ CÂY — TERM, ân hạn, KILL, kiểm — rồi hạ lane DB nếu lượt mang `--db`.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NHIP } from './cau-hinh.mjs';
import { phienCuaCwd, timThuMucDot } from './dot.mjs';
import { AN_HAN_MS, chayLuot, docLan, MA_DUNG } from './dung-cay.mjs';
import { docCauHinh, docHangViec } from './hinh-dang.mjs';
import { chamNhip } from './hook-nhip.mjs';

const TIN_HIEU_CHUYEN = ['SIGTERM', 'SIGINT', 'SIGHUP'];
const MA_SAI_CACH_DUNG = 2;
export const DUNG = 'dùng: giu-nhip.mjs [--db <lane>:<cổng>] -- <lệnh> [đối số…]';

const maCuaTinHieu = (ten) => 128 + (os.constants.signals[ten] ?? 0);
const bao = (s) => process.stderr.write(`giu-nhip: ${s}\n`);

// Theo dõi sổ sự kiện của đợt từ lúc lượt bắt đầu: bộ phát lịch thu hồi một khoá của phiên này (hết hạn thuê, hồ sơ
// đã gộp) là lượt đã bị bỏ — người khác có thể đã được cấp chính khoá ấy. Trả hàm đọc phần mới, hay null ngoài đợt.
function theoThuHoi(thuMuc, cwd) {
  if (!thuMuc) return null;
  let phien = null;
  try {
    phien = phienCuaCwd(docHangViec(thuMuc), cwd);
  } catch {
    return null;
  }
  if (!phien) return null;
  const tep = path.join(thuMuc, 'su-kien.jsonl');
  const coTep = () => {
    try {
      return fs.statSync(tep).size;
    } catch {
      return 0;
    }
  };
  let tu = coTep();
  return () => {
    const den = coTep();
    if (den <= tu) return null;
    const fd = fs.openSync(tep, 'r');
    const buf = Buffer.alloc(den - tu);
    try {
      fs.readSync(fd, buf, 0, buf.length, tu);
    } finally {
      fs.closeSync(fd);
    }
    const phan = buf.toString('utf8');
    const het = phan.lastIndexOf('\n');
    if (het === -1) return null;
    tu += Buffer.byteLength(phan.slice(0, het + 1));
    for (const dong of phan.slice(0, het).split('\n')) {
      let e = null;
      try {
        e = JSON.parse(dong);
      } catch {
        continue;
      }
      if (e?.loai === 'thu-hoi' && e.phien === phien) return `bộ phát lịch thu hồi khoá ${e.tai_nguyen} của ${phien} (${e.ly_do ?? 'không rõ lý do'})`;
    }
    return null;
  };
}

// Lane của lượt: `--db` cần khoá `lan_db` của đợt. Lỗi → chuỗi lý do.
function giaiLan(db, thuMuc, lenh) {
  if (!db) return { lan: null, lanCfg: null };
  const lan = docLan(db);
  if (!lan) return { loi: `--db phải có dạng <lane>:<cổng> (nhận «${db}»)` };
  if (path.basename(lenh[1] ?? '') === 'may-phu.mjs') return { loi: 'lệnh con là may-phu.mjs: đặt --db sau may-phu.mjs (nó chọn máy chạy lượt, lane dựng ở máy ấy)' };
  const cfg = thuMuc ? docCauHinh(thuMuc) : null;
  if (!cfg?.lan_db) return { loi: 'lượt mang --db mà dieu-phoi.config.json của đợt không khai lan_db {len, xuong}' };
  return { lan, lanCfg: { len: cfg.lan_db.len, xuong: cfg.lan_db.xuong } };
}

export async function chayGiuNhip({ lenh, db = null, cwd = process.cwd(), moiMs = NHIP.giuNhipMs, timDot = timThuMucDot, anHanMs = AN_HAN_MS }) {
  const thuMuc = timDot(cwd);
  const gl = giaiLan(db, thuMuc, lenh);
  if (gl.loi) {
    bao(gl.loi);
    return MA_SAI_CACH_DUNG;
  }
  const cham = () => {
    try {
      chamNhip({ cwd }, { timDot });
    } catch (e) {
      bao(`không chạm được nhịp: ${e.message}`);
    }
  };
  cham();
  const docThuHoi = theoThuHoi(thuMuc, cwd);
  // Bộ nghe tín hiệu gắn TRƯỚC khi khởi lệnh con: khởi lượt còn chụp bảng tiến trình (đồng bộ, cỡ trăm mili giây khi
  // máy tải cao), và tín hiệu tới trong khoảng ấy mà chưa có bộ nghe thì lệnh bọc chết thẳng, bỏ lệnh con mồ côi.
  let luot = null;
  let tinNhan = null;
  const nghe = Object.fromEntries(
    TIN_HIEU_CHUYEN.map((ten) => [
      ten,
      () => {
        tinNhan ??= ten;
        luot?.dung(`giu-nhip nhận ${ten}`);
      },
    ]),
  );
  for (const [ten, f] of Object.entries(nghe)) process.on(ten, f);
  luot = chayLuot({ lenh, cwd, lan: gl.lan, lanCfg: gl.lanCfg, anHanMs, ghiRa: (s) => process.stderr.write(`${s}\n`) });
  if (tinNhan) luot.dung(`giu-nhip nhận ${tinNhan}`);
  const hen = setInterval(() => {
    cham();
    const lyDo = docThuHoi?.();
    if (lyDo) luot.dung(lyDo);
  }, moiMs);
  try {
    const kq = await luot.ketQua;
    if (kq.dung) {
      const { term, kill, con_lai: conLai } = kq.dung;
      bao(`đã dừng cây lệnh con — TERM ${term}, KILL ${kill}, ${conLai.length ? `CÒN SỐNG ${conLai.join(', ')}` : 'không còn tiến trình nào'}${kq.lan ? `; lane ${kq.lan.ten} hạ mã ${kq.lan.xuong}` : ''}`);
    }
    if (kq.ma === 127) bao(`không chạy được ${lenh[0]}`);
    return tinNhan ? maCuaTinHieu(tinNhan) : kq.dung ? MA_DUNG : kq.ma;
  } finally {
    clearInterval(hen);
    for (const [ten, f] of Object.entries(nghe)) process.off(ten, f);
  }
}

export function docDoiSo(doiSo) {
  const ngan = doiSo.indexOf('--');
  const lenh = ngan === -1 ? [] : doiSo.slice(ngan + 1);
  const co = ngan === -1 ? doiSo : doiSo.slice(0, ngan);
  if (lenh.length === 0) return null;
  if (co.length === 0) return { lenh, db: null };
  if (co.length === 2 && co[0] === '--db') return { lenh, db: co[1] };
  return null;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1])) {
  const ds = docDoiSo(process.argv.slice(2));
  if (!ds) {
    process.stderr.write(`${DUNG}\n`);
    process.exit(MA_SAI_CACH_DUNG);
  }
  process.exit(await chayGiuNhip(ds));
}
