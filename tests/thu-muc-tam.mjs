// tests/thu-muc-tam.mjs — một chỗ dọn thư mục tạm cho mọi lượt kiểm của kit.
//
// Tệp ca nạp tệp này ở dòng nạp ĐẦU TIÊN; bộ chạy bash gọi nó qua bc_tam_mo (tests/bo-chay.sh). Mỗi tiến trình có một
// gốc tạm riêng `<thư mục tạm>/kit-tam/run-XXXXXX`, TMPDIR trỏ vào đó, và gốc bị xoá khi tiến trình thoát — ca đỏ, ném lỗi
// hay process.exit cũng vậy. Nhờ thế mkdtemp của ca, của kịch bản được đo và của git đều được dọn mà không phải sửa từng ca.
//
// Tiến trình bị giết (SIGKILL, SIGTERM, hết giờ) không kịp dọn: lượt đóng sau đó dọn hộ. Tệp `.chu` ghi số tiến trình chủ; gốc chỉ bị
// xoá khi chủ đã chết, nên lượt đang chạy ở worktree khác không mất gốc. Số tiến trình bị dùng lại chỉ làm việc dọn chậm đi.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMainThread } from 'node:worker_threads';

const TEN_CHUNG = 'kit-tam';
const TEP_CHU = '.chu';
const GOC_VO_CHU_MS = 60 * 60 * 1000; // gốc không có .chu: chủ chết giữa hai lệnh tạo, hoặc vừa tạo — chờ một giờ
const TEP_NAY = fileURLToPath(import.meta.url);
const BIN_TAM = path.join(path.dirname(TEP_NAY), 'bin-tam');

// Gốc của các lượt nằm phẳng cạnh nhau, kể cả khi ca này do ca khác gọi: đường dẫn không dài thêm theo tầng gọi.
function thuMucChung() {
  const tam = path.resolve(os.tmpdir());
  return path.basename(path.dirname(tam)) === TEN_CHUNG ? path.dirname(tam) : path.join(tam, TEN_CHUNG);
}

function conSong(pid) {
  try { process.kill(pid, 0); return true; } catch (e) { return e.code !== 'ESRCH'; }
}

function chuDaChet(goc) {
  try {
    const pid = Number(fs.readFileSync(path.join(goc, TEP_CHU), 'utf8'));
    return Number.isInteger(pid) && pid > 0 && !conSong(pid);
  } catch {
    try { return Date.now() - fs.statSync(goc).mtimeMs > GOC_VO_CHU_MS; } catch { return false; }
  }
}

function xoa(goc) {
  try { fs.rmSync(goc, { recursive: true, force: true, maxRetries: 3, retryDelay: 50 }); }
  catch (e) { console.error(`thu-muc-tam: chưa xoá được ${goc} (${e.code}) — lượt sau dọn tiếp`); }
}

function donGocChet(chung) {
  for (const ten of fs.readdirSync(chung)) {
    const goc = path.join(chung, ten);
    if (ten.startsWith('run-') && chuDaChet(goc)) xoa(goc);
  }
}

export function moGoc(pid = process.pid) {
  const chung = thuMucChung();
  for (let lan = 0; ; lan++) {
    try {
      fs.mkdirSync(chung, { recursive: true });
      const goc = fs.mkdtempSync(path.join(chung, 'run-'));
      fs.writeFileSync(path.join(goc, TEP_CHU), `${pid}\n`);
      return goc;
    } catch (e) {
      // Lượt cuối cùng của worktree khác vừa gỡ thư mục chung: dựng lại.
      if (e.code !== 'ENOENT' || lan >= 4) throw e;
    }
  }
}

export function dongGoc(goc) {
  const chung = path.dirname(goc);
  xoa(goc);
  try {
    donGocChet(chung); // tiến trình con bị lượt này giết, và lượt trước bị giết giữa chừng
    fs.rmdirSync(chung);
  } catch { /* lượt khác còn gốc ở đó, hoặc vừa gỡ thư mục chung */ }
}

const laLenh = process.argv[1] && fs.existsSync(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(TEP_NAY);
if (laLenh) {
  // Cửa cho bộ chạy bash: `mo <pid>` in gốc mới, `dong <gốc>` xoá nó.
  const [viec, doiSo] = process.argv.slice(2);
  if (viec === 'mo' && Number(doiSo) > 0) console.log(moGoc(Number(doiSo)));
  else if (viec === 'dong' && path.basename(path.dirname(doiSo ?? '')) === TEN_CHUNG) dongGoc(doiSo);
  else { console.error('dùng: node tests/thu-muc-tam.mjs mo <pid> | dong <gốc>'); process.exitCode = 2; }
} else if (isMainThread) {
  const goc = moGoc();
  process.env.TMPDIR = goc;
  process.env.MAC_CHROMIUM_TMPDIR = goc; // Chrome trên macOS bỏ qua TMPDIR, chỉ đọc biến này
  process.env.PATH = [BIN_TAM, ...(process.env.PATH ?? '').split(path.delimiter).filter((p) => p !== BIN_TAM)].join(path.delimiter);
  process.on('exit', () => dongGoc(goc));
}
