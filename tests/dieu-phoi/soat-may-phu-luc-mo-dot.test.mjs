// Ca đo của hồ sơ soat-may-phu-luc-mo-dot. Tên ca mở đầu bằng mã tiêu chí; bảng tiêu chí → tên ca nằm ở
// _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh. Mọi thứ dựng trong lượt chạy: kho chính (origin trần + bản clone), thư
// mục đợt (liên kết dieu-phoi-hien-tai), một «máy phụ» là thư mục tạm có HOME và PATH riêng, và một lệnh `ssh` giả đặt đầu
// PATH của CLI. Lệnh ssh giả ghi mỗi lần gọi vào nhật ký rồi chạy đối số cuối (`zsh -lc '<kịch bản>'`) bằng bash, với HOME
// và PATH của máy phụ, qua một `zsh` giả — kịch bản soát của vật chạy thật trên hệ tệp thật; chỉ đường mạng là giả. Thẻ và
// chẩn đoán đọc bằng chính CLI `dieu-phoi.mjs`. Mỗi ca «-do» chạy CHÍNH hàm kiểm của tiêu chí trên bản sao trọn
// `plugins/dispatch` bị tiêm đúng một chỗ, sau khi bản sao lành qua cùng hàm kiểm, và ghim thông điệp của đúng lỗi.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CFG_PHAT_LICH, hangViecHai } from './loi/mau-thu.mjs';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..');
const GOI = path.join(KIT, 'plugins/dispatch');
const BAN_GOC = '44def674ed7945d7ca60d3c76526ddaa0ac3742e'; // đỉnh nhánh chính lúc cắt nhánh vòng — bản «hôm nay»
const BAN_GOI = JSON.parse(fs.readFileSync(path.join(GOI, '.claude-plugin', 'plugin.json'), 'utf8')).version;

const canDon = [];
after(() => {
  for (const d of canDon) fs.rmSync(d, { recursive: true, force: true });
});
const tam = (tienTo = 'smp-') => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), tienTo)));
  canDon.push(d);
  return d;
};
const NGAY = '2026-12-11T08:00:00Z';
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT' && k !== 'DIEU_PHOI_NOW_MS'));
const ENV_GIT = { ...ENV, GIT_AUTHOR_DATE: NGAY, GIT_COMMITTER_DATE: NGAY };
const git = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { cwd, env: ENV_GIT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const GIT_BIN = execFileSync('sh', ['-c', 'command -v git'], { encoding: 'utf8' }).trim();
const ghiTep = (p, noi, mode) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, noi);
  if (mode) fs.chmodSync(p, mode);
};

// Bản sao TRỌN thư mục gói với các chỗ tiêm [tệp, cũ, mới]; ném khi chuỗi cần thay không có, và kiểm tệp đã đổi.
// `dich` (tuỳ chọn): thư mục cha nơi đặt bản sao (AC-5 đặt nó trong một bộ nhớ gói đã cài).
function banSao(tiem = [], { dich = null } = {}) {
  const sao = dich ?? path.join(tam('smp-goi-'), 'dispatch');
  fs.cpSync(GOI, sao, { recursive: true });
  for (const [tep, cu, moi] of tiem) {
    const p = path.join(sao, tep);
    const goc = fs.readFileSync(p, 'utf8');
    if (!goc.includes(cu)) throw new Error(`bước tiêm không áp được vào ${tep}: ${cu.slice(0, 70)}`);
    const sau = goc.replace(cu, moi);
    if (sau === goc) throw new Error(`bước tiêm không đổi ${tep}`);
    fs.writeFileSync(p, sau);
  }
  return sao;
}
const banTheoSha = new Map();
function layBan(sha) {
  if (banTheoSha.has(sha)) return banTheoSha.get(sha);
  const d = tam('smp-cu-');
  const tar = execFileSync('git', ['-C', KIT, 'archive', sha, 'plugins/dispatch'], { env: ENV, maxBuffer: 64 * 1024 * 1024 });
  execFileSync('tar', ['-x', '-C', d], { input: tar });
  banTheoSha.set(sha, path.join(d, 'plugins', 'dispatch'));
  return banTheoSha.get(sha);
}

// Kho chính: origin trần + bản clone ở nhánh main, không có bản uỷ quyền.
function khoChinh() {
  const goc = tam('smp-kho-');
  const origin = path.join(goc, 'origin.git');
  git(goc, 'init', '-q', '--bare', '-b', 'main', origin);
  const k = path.join(goc, 'kho');
  git(goc, 'clone', '-q', origin, k);
  git(k, 'checkout', '-q', '-b', 'main');
  ghiTep(path.join(k, 'README.md'), 'kho thử\n');
  git(k, 'add', '-A');
  git(k, 'commit', '-q', '-m', 'goc');
  git(k, 'push', '-q', 'origin', 'main');
  return k;
}

// Máy phụ giả. `kho`: 'git' (bản clone) · 'thuong' (thư mục không phải git) · 'vang' (không có). Đường kho mặc định chứa
// dấu cách và nháy đơn. `node`: PATH của máy phụ có node không. `goi`: đường tương đối HOME tới dung-cay.mjs cần đặt.
function mayPhu({ kho = 'git', node = true, goi = null } = {}) {
  const mp = tam('smp-may-');
  const home = path.join(mp, 'home');
  const bin = path.join(mp, 'bin');
  fs.mkdirSync(home, { recursive: true });
  fs.mkdirSync(bin, { recursive: true });
  ghiTep(path.join(bin, 'zsh'), '#!/bin/bash\n[ "$1" = "-lc" ] && shift\nexec /bin/bash -c "$1"\n', 0o755);
  fs.symlinkSync(GIT_BIN, path.join(bin, 'git'));
  if (node) fs.symlinkSync(process.execPath, path.join(bin, 'node'));
  const duongKho = kho === 'vang' ? path.join(mp, 'khong-co', 'kho') : path.join(mp, "kho chính 'x'");
  if (kho !== 'vang') fs.mkdirSync(duongKho, { recursive: true });
  if (kho === 'git') git(duongKho, 'init', '-q');
  if (goi) ghiTep(path.join(home, goi), '// bản gói giả\n');
  return { mp, home, bin, kho: duongKho };
}

// `ssh` giả của máy chính: ghi nhật ký (kịch bản nhiều dòng gộp thành một dòng mỗi lần gọi) rồi theo chế độ: that (chạy kịch bản trên máy phụ giả) · chet (255) · treo.
function sshGia() {
  const d = tam('smp-ssh-');
  ghiTep(
    path.join(d, 'ssh'),
    [
      '#!/bin/bash',
      'printf \'%s\\n\' "$(printf \'%s\' "$*" | tr \'\\n\' \' \')" >> "$NHAT_KY_SSH"', // một lần gọi = một dòng
      'case "$CHE_DO_SSH" in',
      "  chet) echo 'ssh: connect to host mini port 22: Connection refused' >&2; exit 255 ;;",
      '  treo) exec sleep 45 ;;',
      'esac',
      'exec /usr/bin/env -i HOME="$MAY_PHU_HOME" PATH="$MAY_PHU_BIN" /bin/bash -c "${@: -1}"',
      '',
    ].join('\n'),
    0o755,
  );
  return d;
}

// Đợt đang chạy trong kho `k`; `may` = khoá may_phu của cấu hình (null = không khai).
function dot(k, may = null) {
  const d = path.join(k, '.acceptance-runs', 'dot-smp');
  for (const t of ['khoa', 'xin', 'yeu-cau', 'tra-loi', 'cho-nguoi', 'tiep']) fs.mkdirSync(path.join(d, t), { recursive: true });
  fs.symlinkSync(d, path.join(k, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  const cfg = { ...CFG_PHAT_LICH, nhanh_chinh: 'main', goc_kho: k, ...(may ? { may_phu: may } : {}) };
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify(cfg));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify(hangViecHai({ dot: 'smp', w1: tam('smp-w1-'), w2: tam('smp-w2-') })));
  fs.writeFileSync(path.join(d, 'dieu-khien.json'), JSON.stringify({ pha: 'dang-chay', tu_merge: true, lich_su: [] }));
  fs.writeFileSync(path.join(d, 'vai.json'), JSON.stringify({ giam_sat: { phien: 'local_gs' }, lich_su: [], day: [] }));
  return fs.realpathSync(d);
}
const datMayPhu = (d, may) => {
  const p = path.join(d, 'dieu-phoi.config.json');
  const cfg = JSON.parse(fs.readFileSync(p, 'utf8'));
  if (may) cfg.may_phu = may;
  else delete cfg.may_phu;
  fs.writeFileSync(p, JSON.stringify(cfg));
};

// Một bàn thử: kho chính + đợt + máy phụ + ssh giả. Trả hàm chạy CLI trên bàn này.
function ban({ khai = true, cheDo = 'that', ...m } = {}) {
  const k = khoChinh();
  const mp = mayPhu(m);
  const may = khai ? { ten: 'Mini M6', ssh: 'mini', kho: mp.kho } : null;
  const d = dot(k, may);
  const sshD = sshGia();
  const nhatKy = path.join(tam('smp-nk-'), 'ssh.log');
  const chay = (gocGoi, doiSo, { cho = 60_000, che = cheDo } = {}) => {
    fs.rmSync(nhatKy, { force: true });
    const t0 = Date.now();
    const r = spawnSync(process.execPath, [path.join(gocGoi, 'scripts', 'dieu-phoi.mjs'), ...doiSo], {
      cwd: k,
      env: { ...ENV, PATH: `${sshD}:${ENV.PATH}`, TZ: 'Asia/Ho_Chi_Minh', DIEU_PHOI_NOW_MS: String(Date.parse(NGAY)), MAY_PHU_HOME: mp.home, MAY_PHU_BIN: mp.bin, NHAT_KY_SSH: nhatKy, CHE_DO_SSH: che },
      encoding: 'utf8',
      timeout: cho,
      killSignal: 'SIGKILL',
    });
    const goiSsh = fs.existsSync(nhatKy) ? fs.readFileSync(nhatKy, 'utf8').split('\n').filter(Boolean) : [];
    return { ...r, ms: Date.now() - t0, goiSsh };
  };
  return { k, d, mp, may, chay };
}
const theCua = (r) => {
  if (r.status !== 0) throw new Error(`the khoi-tao thoát ${r.status}: ${r.stderr}`);
  return JSON.parse(r.stdout);
};
const cdCua = (r) => {
  if (r.status !== 0) throw new Error(`chan-doan thoát ${r.status}: ${r.stderr}`);
  return JSON.parse(r.stdout);
};
const phanMay = (the) => the.canh_bao.filter((c) => c.may_phu !== undefined);
const mucMay = (cd) => cd.filter((m) => m.muc === 'may-phu');
const thieuCua = (cd) => cd.filter((m) => m.trang_thai === 'thieu').map((m) => m.muc).sort();
// Đối chứng «không khai»: chạy cùng gói trên cùng đợt sau khi gỡ khoá may_phu, rồi đặt lại.
function khongKhai(b, gocGoi, doiSo) {
  datMayPhu(b.d, null);
  try {
    return b.chay(gocGoi, doiSo);
  } finally {
    datMayPhu(b.d, b.may);
  }
}
const loi = (cond, thongDiep) => {
  if (!cond) throw new Error(thongDiep);
};

// ---------- AC-1 — kho vắng, máy phụ thiếu node ----------
function kiemKhoVang(gocGoi) {
  const b = ban({ kho: 'vang', node: false });
  loi(!fs.existsSync(b.mp.kho), 'đối chứng: thư mục kho lẽ ra vắng trên máy phụ');
  loi(spawnSync('/bin/bash', ['-c', 'command -v node'], { env: { PATH: b.mp.bin } }).status !== 0, 'đối chứng: PATH máy phụ lẽ ra không có node');
  const the = theCua(b.chay(gocGoi, ['the', 'khoi-tao', '--json']));
  const cd = cdCua(b.chay(gocGoi, ['chan-doan', '--json']));
  const pm = phanMay(the);
  loi(pm.length === 1, `thẻ có ${pm.length} phần tử máy phụ thay vì 1`);
  const [p] = pm;
  loi(Array.isArray(p.thieu) && p.thieu.includes('kho') && p.ly_do?.includes(`không vào được kho «${b.mp.kho}»`), 'kho vắng mà thẻ không nêu kho');
  loi(p.may_phu === 'Mini M6', `phần tử máy phụ mang tên ${p.may_phu}`);
  loi(JSON.stringify(p.thieu) === JSON.stringify(['kho', 'node']), `thieu ${JSON.stringify(p.thieu)} thay vì ["kho","node"]`);
  loi(p.ly_do.includes('đường tuyệt đối tới bản clone của kho TRÊN máy phụ'), 'câu không chỉ cách sửa đường kho');
  loi(p.ly_do.includes('không có node trong zsh -l'), 'node vắng mà thẻ không nêu node');
  loi(!p.ly_do.includes('\n'), 'câu máy phụ không phải một dòng');
  const theKhong = theCua(khongKhai(b, gocGoi, ['the', 'khoi-tao', '--json']));
  loi(JSON.stringify(the.hoi) === JSON.stringify(theKhong.hoi), 'máy phụ hỏng làm đổi câu hỏi của thẻ');
  const mm = mucMay(cd);
  loi(mm.length === 1 && mm[0].trang_thai === 'vang' && mm[0].viec === p.ly_do, 'chẩn đoán không mang mục máy phụ vàng với đúng câu của thẻ');
  const cdKhong = cdCua(khongKhai(b, gocGoi, ['chan-doan', '--json']));
  loi(JSON.stringify(thieuCua(cd)) === JSON.stringify(thieuCua(cdKhong)), 'máy phụ hỏng làm chẩn đoán chặn');
}
test('AC-1 kho-vang-node-vang', () => kiemKhoVang(GOI));
test('AC-1-do bo-soat-kho', () => {
  kiemKhoVang(banSao());
  const sao = banSao([['scripts/may-phu.mjs', 'soat-may-phu:kho:thieu', 'soat-may-phu:kho:co']]);
  assert.throws(() => kiemKhoVang(sao), /kho vắng mà thẻ không nêu kho/);
});

// ---------- AC-2 — máy phụ đủ điều kiện ----------
function kiemDu(gocGoi) {
  const b = ban({ kho: 'git' });
  loi(b.mp.kho.includes(' ') && b.mp.kho.includes("'"), 'đối chứng: đường kho lẽ ra có dấu cách và nháy đơn');
  loi(fs.existsSync(path.join(b.mp.kho, '.git')), 'đối chứng: kho máy phụ lẽ ra là bản clone');
  const rThe = b.chay(gocGoi, ['the', 'khoi-tao', '--json']);
  const the = theCua(rThe);
  const rCd = b.chay(gocGoi, ['chan-doan', '--json']);
  const cd = cdCua(rCd);
  loi(phanMay(the).length === 0, `máy phụ đủ mà thẻ có dòng cờ vàng: ${JSON.stringify(phanMay(the))}`);
  const theKhong = theCua(khongKhai(b, gocGoi, ['the', 'khoi-tao', '--json']));
  loi(JSON.stringify(the.canh_bao) === JSON.stringify(theKhong.canh_bao), 'máy phụ đủ mà cảnh báo của thẻ khác khi không khai');
  const mm = mucMay(cd);
  loi(mm.length === 1 && mm[0].trang_thai === 'du', `chẩn đoán không ghi máy phụ đủ: ${JSON.stringify(mm)}`);
  for (const [ten, r] of [['thẻ', rThe], ['chẩn đoán', rCd]]) {
    loi(r.goiSsh.length === 1, `${ten} gọi ssh ${r.goiSsh.length} lần thay vì 1`);
    loi(/(^| )-- mini zsh -lc /.test(r.goiSsh[0]), `${ten} gọi ssh không qua bí danh «mini»: ${r.goiSsh[0]}`);
  }
}
test('AC-2 du-dieu-kien', () => kiemDu(GOI));
test('AC-2-do bo-nhay-kho', () => {
  kiemDu(banSao());
  const sao = banSao([['scripts/may-phu.mjs', 'if cd ${nhayCung(may.kho)}', 'if cd ${may.kho}']]);
  assert.throws(() => kiemDu(sao), /máy phụ đủ mà thẻ có dòng cờ vàng/);
});

// ---------- AC-3 — không khai máy phụ: giống bản gốc từng byte ----------
function kiemKhongKhai(gocGoi) {
  const goc = layBan(BAN_GOC);
  loi(fs.readFileSync(path.join(goc, 'scripts', 'the.mjs'), 'utf8') !== fs.readFileSync(path.join(gocGoi, 'scripts', 'the.mjs'), 'utf8'), 'bản gốc vòng trùng bản cây');
  const b = ban({ khai: false });
  for (const doiSo of [['the', 'khoi-tao', '--json'], ['chan-doan', '--json']]) {
    const moi = b.chay(gocGoi, doiSo);
    loi(moi.goiSsh.length === 0, `${doiSo.join(' ')} gọi ssh khi không khai máy phụ`);
    const cu = b.chay(goc, doiSo);
    loi(moi.status === 0 && cu.status === 0, `${doiSo.join(' ')} thoát ${moi.status}/${cu.status}: ${moi.stderr}${cu.stderr}`);
    // Lời đổi có chủ đích của hồ sơ viec-cho-bao-dung, và CHỈ lời ấy; mọi byte khác vẫn phải bằng nhau.
    const cuRa = cu.stdout.replaceAll('trước khi mở chip', 'trước khi mở phiên');
    loi(doiSo[0] !== 'chan-doan' || cuRa !== cu.stdout, 'đối chứng: bản gốc vòng không còn lời cũ để đổi');
    loi(moi.stdout === cuRa && moi.stderr === cu.stderr, 'đợt không khai máy phụ mà đầu ra khác bản gốc');
  }
}
test('AC-3 khong-khai-giu-nguyen', () => kiemKhongKhai(GOI));
test('AC-3-do soat-ca-khi-khong-khai', () => {
  kiemKhongKhai(banSao());
  const sao = banSao([['scripts/may-phu.mjs', 'if (!may) return null;', "if (!may) return { may: '?', thieu: [] };"]]);
  assert.throws(() => kiemKhongKhai(sao), /đợt không khai máy phụ mà đầu ra khác bản gốc/);
});

// ---------- AC-4 — kho không phải bản clone git ----------
function kiemKhongGit(gocGoi) {
  const b = ban({ kho: 'thuong' });
  loi(fs.existsSync(b.mp.kho) && !fs.existsSync(path.join(b.mp.kho, '.git')), 'đối chứng: kho lẽ ra có mặt và không có .git');
  const pm = phanMay(theCua(b.chay(gocGoi, ['the', 'khoi-tao', '--json'])));
  loi(pm.length === 1 && JSON.stringify(pm[0].thieu) === JSON.stringify(['git']) && pm[0].ly_do.includes('không phải bản clone git'), `kho không phải bản clone mà thẻ im: ${JSON.stringify(pm)}`);
}
test('AC-4 kho-khong-phai-git', () => kiemKhongGit(GOI));
test('AC-4-do bo-soat-git', () => {
  kiemKhongGit(banSao());
  const sao = banSao([['scripts/may-phu.mjs', 'soat-may-phu:git:thieu', 'soat-may-phu:git:co']]);
  assert.throws(() => kiemKhongGit(sao), /kho không phải bản clone mà thẻ im/);
});

// ---------- AC-5 — máy phụ thiếu bản gói ----------
const DUOI_GOI = path.join('.claude', 'plugins', 'cache', 'thu', 'dispatch', BAN_GOI);
function kiemThieuGoi(tiem = []) {
  const nha = tam('smp-cai-');
  const gocGoi = banSao(tiem, { dich: path.join(nha, DUOI_GOI) });
  const tepGoi = path.join(DUOI_GOI, 'scripts', 'dung-cay.mjs');
  const b = ban({ kho: 'git' });
  const pm = phanMay(theCua(b.chay(gocGoi, ['the', 'khoi-tao', '--json'])));
  loi(pm.length === 1 && JSON.stringify(pm[0].thieu) === JSON.stringify(['ban-goi']), `thiếu bản gói mà thẻ im: ${JSON.stringify(pm)}`);
  loi(pm[0].ly_do.includes(`thiếu bản gói dieu-phoi ${BAN_GOI}`) && pm[0].ly_do.includes(`~/${tepGoi}`), `câu không nêu bản gói và đường: ${pm[0].ly_do}`);
  ghiTep(path.join(b.mp.home, tepGoi), '// bản gói giả\n');
  const sau = phanMay(theCua(b.chay(gocGoi, ['the', 'khoi-tao', '--json'])));
  loi(sau.length === 0, `đặt bản gói vào máy phụ rồi mà thẻ vẫn báo: ${JSON.stringify(sau)}`);
}
test('AC-5 thieu-ban-goi', () => kiemThieuGoi());
test('AC-5-do doc-duong-may-chinh', () => {
  kiemThieuGoi([]);
  assert.throws(() => kiemThieuGoi([['scripts/may-phu.mjs', '[ -e ${duongDungCay()} ]', '[ -e ${nhayCung(DUNG_CAY)} ]']]), /thiếu bản gói mà thẻ im/);
});

// ---------- AC-6 — không nối được ----------
function kiemKhongNoi(gocGoi) {
  const b = ban({ kho: 'git', cheDo: 'chet' });
  const the = theCua(b.chay(gocGoi, ['the', 'khoi-tao', '--json']));
  const cd = cdCua(b.chay(gocGoi, ['chan-doan', '--json']));
  const pm = phanMay(the);
  loi(pm.length === 1 && JSON.stringify(pm[0].thieu) === JSON.stringify(['ket-noi']), `không nối được mà thẻ không báo: ${JSON.stringify(pm)}`);
  loi(pm[0].ly_do.includes('không nối được qua ssh «mini»') && pm[0].ly_do.includes('Connection refused'), `câu không nêu lỗi nối: ${pm[0].ly_do}`);
  const theKhong = theCua(khongKhai(b, gocGoi, ['the', 'khoi-tao', '--json']));
  loi(JSON.stringify(Object.keys(the)) === JSON.stringify(Object.keys(theKhong)), 'thẻ mất khoá khi máy phụ không nối được');
  const mm = mucMay(cd);
  loi(mm.length === 1 && mm[0].viec === pm[0].ly_do, 'chẩn đoán không mang câu máy phụ của thẻ');
  const cdKhong = cdCua(khongKhai(b, gocGoi, ['chan-doan', '--json']));
  loi(mm[0].trang_thai === 'vang' && JSON.stringify(thieuCua(cd)) === JSON.stringify(thieuCua(cdKhong)), 'máy phụ hỏng làm chẩn đoán chặn');
}
test('AC-6 khong-noi-duoc', () => kiemKhongNoi(GOI));
test('AC-6-do chan-doan-chan', () => {
  kiemKhongNoi(banSao());
  const sao = banSao([['scripts/chan-doan.mjs', "kqMay.thieu.length ? 'vang' : 'du'", "kqMay.thieu.length ? 'thieu' : 'du'"]]);
  assert.throws(() => kiemKhongNoi(sao), /máy phụ hỏng làm chẩn đoán chặn/);
});

// ---------- AC-7 — máy phụ không trả lời ----------
function kiemTranChanDoan(gocGoi) {
  const b = ban({ kho: 'git', cheDo: 'treo' });
  const r = b.chay(gocGoi, ['chan-doan', '--json', '--tran-giay', '1'], { cho: 15_000 });
  loi(r.ms < 5000 && r.status === 0, `lệnh soát treo quá trần (${r.ms} ms, thoát ${r.status})`);
  const cd = cdCua(r);
  const mm = mucMay(cd);
  loi(mm.length === 1 && mm[0].trang_thai === 'vang' && mm[0].viec.includes('ssh «mini» không trả lời trong 1″'), `chẩn đoán không báo ssh im: ${JSON.stringify(mm)}`);
  const cdKhong = cdCua(khongKhai(b, gocGoi, ['chan-doan', '--json', '--tran-giay', '1']));
  loi(JSON.stringify(thieuCua(cd)) === JSON.stringify(thieuCua(cdKhong)), 'máy phụ hỏng làm chẩn đoán chặn');
}
function kiemTranThe(gocGoi) {
  const b = ban({ kho: 'git', cheDo: 'treo' });
  const r = b.chay(gocGoi, ['the', 'khoi-tao', '--json'], { cho: 40_000 });
  loi(r.ms < 40_000 && r.status === 0, `thẻ khởi tạo treo quá trần (${r.ms} ms, thoát ${r.status})`);
  const pm = phanMay(theCua(r));
  loi(pm.length === 1 && JSON.stringify(pm[0].thieu) === JSON.stringify(['ket-noi']) && pm[0].ly_do.includes('không trả lời trong 30″'), `thẻ không báo ssh im: ${JSON.stringify(pm)}`);
}
test('AC-7 khong-tra-loi', { timeout: 120_000 }, () => {
  kiemTranChanDoan(GOI);
  kiemTranThe(GOI);
});
test('AC-7-do bo-tran', { timeout: 120_000 }, () => {
  kiemTranChanDoan(banSao());
  const sao = banSao([['scripts/may-phu.mjs', 'timeout: tranMs,', '']]);
  assert.throws(() => kiemTranChanDoan(sao), /lệnh soát treo quá trần/);
});
test('AC-7-do cli-khong-tran', { timeout: 150_000 }, () => {
  kiemTranThe(banSao());
  const sao = banSao([['scripts/the.mjs', 'soatMayPhu(cfg, { tranMs })', 'soatMayPhu(cfg, { tranMs: 0 })']]);
  assert.throws(() => kiemTranThe(sao), /thẻ khởi tạo treo quá trần/);
});
