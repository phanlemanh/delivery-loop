// Dừng cả cây tiến trình của một lượt nặng rồi hạ lane DB (bài học 09/12 trên máy phụ: `ci-db.sh` và worker vitest không
// thoát khi nhận TERM, giữ lane Postgres sau khi lượt đã dừng). Ca DC-<n>.
// Cây giả là tiến trình THẬT: `cay.mjs` ghi pid của mình vào một thư mục, đẻ hai con mỗi tầng, và — tuỳ chế độ — bỏ qua
// TERM. Mỗi ca «dừng được» có đối chứng: cùng cây ấy mà chỉ gửi TERM cho tiến trình con trực tiếp (cách cũ) thì còn sống
// — để màu xanh không lẫn với «cây giả vốn tự thoát».
//   node --test tests/dieu-phoi/loi/dung-cay.test.mjs
await import('../../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chayCay, chayLuot, docBao, docLan, dungCay, ioCay, MA_DUNG, MA_LAN_HONG } from '../../../plugins/dispatch/scripts/dung-cay.mjs';
import { chayGiuNhip } from '../../../plugins/dispatch/scripts/giu-nhip.mjs';
import { kiemCauHinh } from '../../../plugins/dispatch/scripts/hinh-dang.mjs';
import { CFG_PHAT_LICH, hangViecHai } from './mau-thu.mjs';

const GOI = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'plugins', 'dispatch', 'scripts');
const tam = (t = 'dc-') => fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), t)));
const ngu = (ms) => new Promise((r) => setTimeout(r, ms));
const AN_HAN = 400;
const sachEnv = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT'));

// Cây giả: `node cay.mjs <thư mục pid> <số tầng dưới> <chế độ>`; chế độ `lo` = mọi tiến trình bỏ qua TERM (ci-db.sh,
// worker vitest) · `nghe` = thoát khi nhận TERM · `goc-thoat` = gốc thoát khi TERM, con cháu bỏ qua (make: gốc chết, worker
// mồ côi sống tiếp).
const CAY = path.join(tam('dc-cay-'), 'cay.mjs');
fs.writeFileSync(CAY, [
  "import fs from 'node:fs';",
  "import { spawn } from 'node:child_process';",
  "const [dir, sau, cheDo, goc = '1'] = process.argv.slice(2);",
  "const lo = cheDo === 'lo' || (cheDo === 'goc-thoat' && goc !== '1');",
  "process.on('SIGTERM', () => { if (!lo) process.exit(0); });",
  "for (let i = 0; i < (Number(sau) > 0 ? 2 : 0); i++) spawn(process.execPath, [process.argv[1], dir, String(Number(sau) - 1), cheDo, '0'], { stdio: 'ignore' });",
  "fs.mkdirSync(dir, { recursive: true });",
  "fs.writeFileSync(`${dir}/${process.pid}`, '');",
  "setInterval(() => {}, 1000);",
].join('\n'));
const soCay = (sau) => 2 ** (sau + 1) - 1;

const pidCua = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).map(Number).filter(Boolean) : []);
// Sống = có trong bảng tiến trình và không phải zombie.
const song = (pid) => {
  try {
    return !execFileSync('ps', ['-o', 'stat=', '-p', String(pid)], { encoding: 'utf8' }).trim().startsWith('Z');
  } catch {
    return false;
  }
};
async function choDu(dir, n, ms = 10_000) {
  for (let t = 0; t < ms && pidCua(dir).length < n; t += 25) await ngu(25);
  assert.equal(pidCua(dir).length, n, `cây giả chưa dựng đủ ${n} tiến trình`);
  return pidCua(dir);
}
// Dọn cây giả của một ca dù ca đỏ giữa chừng.
const don = (dir) => {
  for (const p of pidCua(dir)) {
    try {
      process.kill(p, 'SIGKILL');
    } catch {}
  }
};

test('DC-1 cây bỏ qua TERM: TERM cả cây, chờ ân hạn, KILL phần còn lại, kiểm không còn ai; đối chứng: cây nghe TERM thì không cần KILL', async () => {
  const dir = path.join(tam(), 'pid');
  const r = chayCay([process.execPath, CAY, dir, '2', 'lo'], { stdio: 'ignore', anHanMs: AN_HAN });
  try {
    const pids = await choDu(dir, soCay(2));
    const t0 = Date.now();
    const bao = await r.dung();
    assert.ok(Date.now() - t0 >= AN_HAN, 'KILL không tới trước ân hạn');
    assert.deepEqual(pids.filter(song), [], 'không còn tiến trình nào của cây');
    assert.equal(bao.term, soCay(2));
    assert.equal(bao.kill, soCay(2));
    assert.deepEqual(bao.con_lai, []);
    assert.equal((await r.xong).ma, 137);
    assert.equal(await r.dung(), bao, 'dừng đúng một lần');
  } finally {
    don(dir);
  }
  const dir2 = path.join(tam(), 'pid');
  const r2 = chayCay([process.execPath, CAY, dir2, '2', 'nghe'], { stdio: 'ignore', anHanMs: 5_000 });
  try {
    const pids = await choDu(dir2, soCay(2));
    const t0 = Date.now();
    const bao = await r2.dung();
    assert.ok(Date.now() - t0 < 5_000, 'cây nghe TERM không phải chờ hết ân hạn');
    assert.equal(bao.kill, 0);
    assert.deepEqual(pids.filter(song), []);
  } finally {
    don(dir2);
  }
});

test('DC-2 gốc thoát khi TERM mà con cháu bỏ qua (worker mồ côi): vẫn bị KILL; đối chứng: TERM chỉ cho con trực tiếp (cách cũ) để chúng sống', async () => {
  const doi = path.join(tam(), 'pid');
  const cu = spawn(process.execPath, [CAY, doi, '2', 'goc-thoat'], { stdio: 'ignore' });
  try {
    const pids = await choDu(doi, soCay(2));
    cu.kill('SIGTERM');
    await new Promise((r) => cu.on('exit', r));
    await ngu(AN_HAN);
    assert.equal(pids.filter(song).length, soCay(2) - 1, 'cách cũ: gốc chết, sáu worker mồ côi còn sống');
  } finally {
    don(doi);
  }
  const dir = path.join(tam(), 'pid');
  const r = chayCay([process.execPath, CAY, dir, '2', 'goc-thoat'], { stdio: 'ignore', anHanMs: AN_HAN });
  try {
    const pids = await choDu(dir, soCay(2));
    const bao = await r.dung();
    assert.deepEqual(pids.filter(song), []);
    assert.equal(bao.kill, soCay(2) - 1, 'gốc thoát vì TERM; sáu tiến trình còn lại phải KILL');
    assert.deepEqual(bao.con_lai, []);
  } finally {
    don(dir);
  }
});

test('DC-3 không bao giờ báo sạch khi chưa sạch: KILL không tới thì `con_lai` nêu đúng từng pid', async () => {
  const dir = path.join(tam(), 'pid');
  const con = spawn(process.execPath, [CAY, dir, '1', 'lo'], { stdio: 'ignore' });
  try {
    const pids = await choDu(dir, soCay(1));
    const nuotKill = { ...ioCay, kill: (pid, tin) => (tin === 'SIGKILL' ? true : ioCay.kill(pid, tin)) };
    const bao = await dungCay({ goc: [con.pid], anHanMs: 100, kiemMs: 300, io: nuotKill });
    assert.deepEqual(bao.con_lai, [...pids].sort((a, b) => a - b));
    assert.equal(bao.kill, soCay(1), 'đã gửi KILL cho từng pid');
    // Đối chứng dương trên cùng cây: io thật thì sạch.
    const that = await dungCay({ goc: [con.pid], anHanMs: 100 });
    assert.deepEqual(that.con_lai, []);
    assert.deepEqual(pids.filter(song), []);
  } finally {
    don(dir);
  }
});

// Lệnh lane giả: ghi một dòng vào sổ (kèm DB_LANE/DB_PORT), và với `xuong` ghi thêm pid nào của cây còn sống lúc hạ lane.
const LAN = (log, dir, { lenHong = false, xuongCham = 0 } = {}) => ({
  len: `${lenHong ? 'exit 4; ' : ''}echo "len $DB_LANE $DB_PORT" >> ${log}`,
  xuong: `${xuongCham ? `sleep ${xuongCham}; ` : ''}for p in $(ls ${dir} 2>/dev/null); do kill -0 $p 2>/dev/null && echo "song $p" >> ${log}; done; echo "xuong $DB_LANE $DB_PORT" >> ${log}`,
});
const dongSo = (log) => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n') : []);

test('DC-4 lượt mang lane: tự dựng lane trước khi chạy, hạ lane SAU khi cây đã chết — lúc dừng và lúc xong; dựng hỏng thì không chạy lệnh nặng mà vẫn hạ', async () => {
  const goc = tam();
  const log = path.join(goc, 'lane.log');
  const dir = path.join(goc, 'pid');
  const lan = docLan('c2:5602');
  // Gốc thoát ngay khi TERM, hai con lờ TERM (make + worker): tiến trình con trực tiếp chết sớm, lane chỉ được hạ khi
  // hai worker mồ côi đã bị KILL.
  const nang = ['sh', '-c', `echo "nang $DB_LANE $DB_PORT" >> ${log}; exec "${process.execPath}" ${CAY} ${dir} 1 goc-thoat`];
  const luot = chayLuot({ lenh: nang, cwd: goc, lan, lanCfg: LAN(log, dir), stdio: 'ignore', anHanMs: AN_HAN, ghiRa: () => {} });
  try {
    const pids = await choDu(dir, soCay(1));
    luot.dung('thử dừng');
    const kq = await luot.ketQua;
    assert.equal(kq.ma, MA_DUNG);
    assert.equal(kq.dung.ly_do, 'thử dừng');
    assert.equal(kq.dung.kill, soCay(1) - 1);
    assert.deepEqual(kq.dung.con_lai, []);
    assert.deepEqual(kq.lan, { ten: 'c2', cong: '5602', len: 0, xuong: 0 });
    assert.deepEqual(dongSo(log), ['len c2 5602', 'nang c2 5602', 'xuong c2 5602'], 'hạ lane khi không còn pid nào sống');
    assert.deepEqual(pids.filter(song), []);
  } finally {
    don(dir);
  }
  // Xong bình thường: mã của lệnh giữ nguyên, lane vẫn hạ.
  const log2 = path.join(goc, 'lane2.log');
  const kq2 = await chayLuot({ lenh: ['sh', '-c', `echo "nang $DB_LANE" >> ${log2}; exit 3`], cwd: goc, lan, lanCfg: LAN(log2, dir), stdio: 'ignore', ghiRa: () => {} }).ketQua;
  assert.equal(kq2.ma, 3);
  assert.equal(kq2.dung, null);
  assert.deepEqual(dongSo(log2), ['len c2 5602', 'nang c2', 'xuong c2 5602']);
  // Dựng lane hỏng: lệnh nặng không chạy, lane vẫn hạ (lượt đã thử dựng nó).
  const log3 = path.join(goc, 'lane3.log');
  const kq3 = await chayLuot({ lenh: ['sh', '-c', `echo nang >> ${log3}`], cwd: goc, lan, lanCfg: LAN(log3, dir, { lenHong: true }), stdio: 'ignore', ghiRa: () => {} }).ketQua;
  assert.equal(kq3.ma, MA_LAN_HONG);
  assert.equal(kq3.lan.len, 4);
  assert.deepEqual(dongSo(log3), ['xuong c2 5602']);
  // Không lane: không lệnh lane nào chạy.
  const kq4 = await chayLuot({ lenh: ['sh', '-c', 'exit 0'], cwd: goc, stdio: 'ignore', ghiRa: () => {} }).ketQua;
  assert.deepEqual(kq4, { ma: 0, dung: null, lan: null });
  assert.equal(docLan('c2'), null);
  assert.equal(docLan('c2;rm:5602'), null, 'lane đi vào biến môi trường: chỉ ký tự an toàn');
});

test('DC-5 lệnh bọc của kit lồng bên trong được thêm thời gian dọn: lệnh bọc ngoài KHÔNG giết lúc nó đang hạ lane', async () => {
  const goc = tam();
  const log = path.join(goc, 'lane.log');
  const dir = path.join(goc, 'pid');
  const l = LAN(log, dir, { xuongCham: 1 });
  const trong = [process.execPath, path.join(GOI, 'dung-cay.mjs'), '--db', 'c2:5602', '--len', l.len, '--xuong', l.xuong, '--', process.execPath, CAY, dir, '1', 'lo'];
  const r = chayCay(trong, { stdio: 'ignore', anHanMs: AN_HAN, env: { ...process.env, DIEU_PHOI_AN_HAN_MS: String(AN_HAN) } });
  try {
    const pids = await choDu(dir, soCay(1));
    const bao = await r.dung();
    assert.equal(bao.boc, 'dung-cay.mjs');
    assert.deepEqual(bao.con_lai, []);
    assert.equal(bao.kill, 0, 'lệnh bọc trong tự dừng xong, ngoài không phải KILL ai');
    assert.deepEqual(dongSo(log), ['len c2 5602', 'xuong c2 5602'], 'lệnh hạ lane (chậm hơn ân hạn) chạy trọn');
    assert.deepEqual(pids.filter(song), []);
    assert.equal((await r.xong).ma, MA_DUNG);
  } finally {
    don(dir);
  }
});

test('DC-6 dòng lệnh trên máy phụ: stdin đóng (kết nối của máy chính đóng) = dừng cây, hạ lane, dòng báo cáo cuối; đối chứng: stdin mở thì lượt chạy tiếp', async () => {
  const goc = tam();
  const log = path.join(goc, 'lane.log');
  const dir = path.join(goc, 'pid');
  const pidTep = path.join(goc, 'luot.pid');
  const l = LAN(log, dir);
  const con = spawn(process.execPath, [path.join(GOI, 'dung-cay.mjs'), '--theo-stdin', '--pid-tep', pidTep, '--db', 'c2:5602', '--len', l.len, '--xuong', l.xuong, '--', process.execPath, CAY, dir, '1', 'lo'], {
    cwd: goc,
    env: { ...process.env, DIEU_PHOI_AN_HAN_MS: String(AN_HAN) },
    stdio: ['pipe', 'ignore', 'pipe'],
  });
  let loi = '';
  con.stderr.on('data', (b) => (loi += b));
  const het = new Promise((r) => con.on('exit', (m) => r(m)));
  try {
    const pids = await choDu(dir, soCay(1));
    assert.equal(Number(fs.readFileSync(pidTep, 'utf8')), con.pid);
    await ngu(AN_HAN);
    assert.equal(pids.filter(song).length, soCay(1), 'stdin còn mở: lượt chưa bị dừng');
    con.stdin.end();
    assert.equal(await het, MA_DUNG);
    assert.deepEqual(pids.filter(song), []);
    const b = docBao(loi);
    assert.equal(b.dung.ly_do, 'stdin đóng (kết nối của máy chính đóng)');
    assert.deepEqual(b.dung.con_lai, []);
    assert.equal(b.lan.xuong, 0);
    assert.deepEqual(dongSo(log), ['len c2 5602', 'xuong c2 5602']);
    assert.equal(fs.existsSync(pidTep), false, 'tệp pid gỡ khi lượt kết thúc');
  } finally {
    don(dir);
  }
});

// Một đợt tối thiểu: worktree w1 của dãy P1 trong một kho git, đợt khai lan_db.
function dot(lanDb) {
  const kho = tam();
  execFileSync('git', ['init', '-q', '-b', 'main'], { cwd: kho, env: sachEnv() });
  const d = tam();
  const w1 = path.join(kho, 'w1');
  const w2 = path.join(kho, 'w2');
  fs.mkdirSync(w1);
  fs.mkdirSync(w2);
  fs.mkdirSync(path.join(kho, '.acceptance-runs'));
  fs.symlinkSync(d, path.join(kho, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify({ ...CFG_PHAT_LICH, ...(lanDb ? { lan_db: lanDb } : {}) }));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify(hangViecHai({ dot: 'thu', w1, w2 })));
  for (const t of ['khoa', 'xin']) fs.mkdirSync(path.join(d, t));
  fs.writeFileSync(path.join(d, 'su-kien.jsonl'), '');
  return { d, w1, kho };
}
const thuHoi = (d, phien) => fs.appendFileSync(path.join(d, 'su-kien.jsonl'), `${JSON.stringify({ luc: new Date().toISOString(), loai: 'thu-hoi', tai_nguyen: 's4', phien, ly_do: 'hết hạn thuê, nhịp cũ' })}\n`);

test('DC-7 giu-nhip (máy chính): bộ phát lịch thu hồi khoá của phiên giữa lượt → dừng cả cây và hạ lane; đối chứng: thu hồi khoá của phiên khác thì lượt chạy tiếp', async () => {
  const goc = tam();
  const log = path.join(goc, 'lane.log');
  const dir = path.join(goc, 'pid');
  const { d, w1 } = dot(LAN(log, dir));
  const chay = chayGiuNhip({ lenh: [process.execPath, CAY, dir, '1', 'lo'], db: 'c2:5602', cwd: w1, moiMs: 50, timDot: () => d, anHanMs: AN_HAN });
  try {
    const pids = await choDu(dir, soCay(1));
    thuHoi(d, 'P2');
    // Quá ân hạn: nếu lượt bị dừng nhầm thì lúc này cây đã bị KILL.
    await ngu(AN_HAN + 400);
    assert.equal(pids.filter(song).length, soCay(1), 'khoá của phiên khác: không đụng lượt này');
    thuHoi(d, 'P1');
    assert.equal(await chay, MA_DUNG);
    assert.deepEqual(pids.filter(song), []);
    assert.deepEqual(dongSo(log), ['len c2 5602', 'xuong c2 5602']);
  } finally {
    don(dir);
  }
});

test('DC-8 giu-nhip dòng lệnh: --db với TERM → dừng cả cây bỏ qua TERM, hạ lane, thoát 143, một dòng báo; sai cách dùng thì không chạy gì', async () => {
  const goc = tam();
  const log = path.join(goc, 'lane.log');
  const dir = path.join(goc, 'pid');
  const { d, w1 } = dot(LAN(log, dir));
  const GN = path.join(GOI, 'giu-nhip.mjs');
  const con = spawn(process.execPath, [GN, '--db', 'c2:5602', '--', process.execPath, CAY, dir, '2', 'lo'], { cwd: w1, env: { ...sachEnv(), DIEU_PHOI_AN_HAN_MS: String(AN_HAN) }, stdio: ['ignore', 'ignore', 'pipe'] });
  let loi = '';
  con.stderr.on('data', (b) => (loi += b));
  const het = new Promise((r) => con.on('exit', (m) => r(m)));
  try {
    const pids = await choDu(dir, soCay(2));
    con.kill('SIGTERM');
    assert.equal(await het, 143);
    assert.deepEqual(pids.filter(song), []);
    assert.match(loi, /giu-nhip: đã dừng cây lệnh con — TERM 7, KILL 7, không còn tiến trình nào; lane c2 hạ mã 0/);
    assert.deepEqual(dongSo(log), ['len c2 5602', 'xuong c2 5602']);
  } finally {
    don(dir);
  }
  const chay = (cwd, ...a) => execFileSync(process.execPath, [GN, ...a], { cwd, env: sachEnv(), encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const loiCua = (f) => {
    try {
      f();
      return null;
    } catch (e) {
      return { ma: e.status, loi: String(e.stderr) };
    }
  };
  const dau = path.join(goc, 'da-chay');
  const lenh = ['--', process.execPath, '-e', `require('fs').writeFileSync(${JSON.stringify(dau)}, 'x')`];
  // Đợt không khai lan_db.
  const khong = dot(null);
  assert.deepEqual(loiCua(() => chay(khong.w1, '--db', 'c2:5602', ...lenh)), { ma: 2, loi: 'giu-nhip: lượt mang --db mà dieu-phoi.config.json của đợt không khai lan_db {len, xuong}\n' });
  assert.deepEqual(loiCua(() => chay(w1, '--db', 'c2', ...lenh)), { ma: 2, loi: 'giu-nhip: --db phải có dạng <lane>:<cổng> (nhận «c2»)\n' });
  assert.equal(loiCua(() => chay(w1, '--db', 'c2:5602', '--', 'node', path.join(GOI, 'may-phu.mjs'), '--', 'true')).ma, 2);
  assert.equal(fs.existsSync(dau), false, 'sai cách dùng: lệnh không chạy');
  // Đối chứng: cùng lệnh đúng cách thì chạy.
  assert.equal(loiCua(() => chay(w1, '--db', 'c2:5602', ...lenh)), null);
  assert.equal(fs.existsSync(dau), true);
});

test('DC-9 cấu hình lan_db: nhận {len, xuong} chuỗi; từ chối thiếu, sai kiểu, khoá lạ', () => {
  const ok = { ...CFG_PHAT_LICH, lan_db: { len: 'make db-up DB_LANE=$DB_LANE DB_PORT=$DB_PORT', xuong: 'make db-down DB_LANE=$DB_LANE DB_PORT=$DB_PORT' } };
  assert.doesNotThrow(() => kiemCauHinh(ok));
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, lan_db: 'make db-up' }), /lan_db phải là object \{len, xuong\}/);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, lan_db: { len: 'x' } }), /lan_db\.xuong phải là chuỗi không rỗng/);
  assert.throws(() => kiemCauHinh({ ...CFG_PHAT_LICH, lan_db: { len: 'x', xuong: 'y', them: 1 } }), /khoá lạ lan_db\.them/);
});
