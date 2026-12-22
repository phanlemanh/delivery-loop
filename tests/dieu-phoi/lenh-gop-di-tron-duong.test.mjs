// Ca đo của hồ sơ lenh-gop-di-tron-duong (DP10). Tên ca mở đầu bằng mã tiêu chí («AC-1 …» đo AC-1); bảng tiêu chí →
// tên ca nằm ở _acceptance/lenh-gop-di-tron-duong/rang/chay.sh. Kho thử do mã sinh trong lượt: origin trần + bản clone (git
// thật), đợt dựng trong kho thử, chỉ `gh` là giả — ghi mọi lời gọi, giữ trạng thái nháp của PR (`gh pr ready` đổi nó, `gh
// pr merge` trên PR còn nháp thì hỏng như gh thật), chụp số dòng `dung-quyen` của sổ lúc nhận `pr ready` và `pr merge`.
// Mỗi ca «-do» chạy CHÍNH hàm kiểm trên bản sao trọn `plugins/dispatch` bị tiêm, sau khi bản lành xanh trên cùng loại kho
// thử, kiểm bước tiêm đã đổi tệp, và ghim thông điệp của đúng lỗi được tiêm. Bản gói gốc vòng lấy TRỌN thư mục qua
// `git archive` (luật bản base của kho). Trạng thái ký người viết ghép chuỗi để tệp ca không mang chuỗi ấy (lưới RT13).
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CFG_PHAT_LICH } from './loi/mau-thu.mjs';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..');
const GOI = path.join(KIT, 'plugins', 'dispatch');
const AG = path.join(KIT, 'plugins', 'acceptance-gate');
const BAN_GOC = '52356fb7e'; // đỉnh nhánh chính lúc mở vòng — bản gói «trước vòng» của các phép so từng byte
const GS = 'local_giam_sat';
const DA_KY = ['signed', 'off'].join('-');
const MAY_THONG = 'machine-cleared';

const canDon = [];
after(() => {
  for (const d of canDon) fs.rmSync(d, { recursive: true, force: true });
});
const tam = (tienTo = 'lg-') => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), tienTo)));
  canDon.push(d);
  return d;
};
const NGAY = '2026-12-08T08:00:00Z';
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT' && k !== 'DIEU_PHOI_NOW_MS'));
const ENV_GIT = { ...ENV, GIT_AUTHOR_DATE: NGAY, GIT_COMMITTER_DATE: NGAY };
const git = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { cwd, env: ENV_GIT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const ghi = (goc, tep, noi) => {
  fs.mkdirSync(path.dirname(path.join(goc, tep)), { recursive: true });
  fs.writeFileSync(path.join(goc, tep), noi);
};
const chot = (k, msg) => {
  git(k, 'add', '-A');
  git(k, 'commit', '-q', '-m', msg);
};
const nap = (gocGoi, tep) => import(`${pathToFileURL(path.join(gocGoi, 'scripts', tep)).href}?v=${Math.random()}`);

// Bản sao TRỌN thư mục gói với các chỗ tiêm [tệp, cũ, mới]; ném khi chuỗi cần thay không có, và kiểm tệp đã đổi.
function banSao(...tiem) {
  const sao = path.join(tam('lg-goi-'), 'dispatch');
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

// Bản gói ở một commit, lấy TRỌN thư mục qua `git archive`; cache theo sha.
const banTheoSha = new Map();
function layBan(sha) {
  if (banTheoSha.has(sha)) return banTheoSha.get(sha);
  const d = tam('lg-cu-');
  const tar = execFileSync('git', ['-C', KIT, 'archive', sha, 'plugins/dispatch'], { env: ENV, maxBuffer: 64 * 1024 * 1024 });
  execFileSync('tar', ['-x', '-C', d], { input: tar });
  banTheoSha.set(sha, path.join(d, 'plugins', 'dispatch'));
  return banTheoSha.get(sha);
}

const NOW_CLI = Date.parse('2026-12-08T12:00:00Z');
const cli = (gocGoi, cwd, doiSo) => {
  const r = spawnSync(process.execPath, [path.join(gocGoi, 'scripts', 'dieu-phoi.mjs'), ...doiSo], { cwd, env: { ...ENV, TZ: 'Asia/Ho_Chi_Minh', DIEU_PHOI_NOW_MS: String(NOW_CLI) }, encoding: 'utf8' });
  return { ma: r.status, out: r.stdout, err: r.stderr };
};

// ── Kho thử ─────────────────────────────────────────────────────────────────────────────────────────────────────────
// Origin trần + bản clone ở nhánh main. `uyQuyen` = nội dung governance/delegation.yaml trên nhánh chính (null = không có).
function khoThu({ uyQuyen = null } = {}) {
  const goc = tam('lg-kho-');
  const origin = path.join(goc, 'origin.git');
  git(goc, 'init', '-q', '--bare', '-b', 'main', origin);
  const k = path.join(goc, 'kho');
  git(goc, 'clone', '-q', origin, k);
  git(k, 'checkout', '-q', '-b', 'main');
  ghi(k, 'README.md', 'kho thử\n');
  chot(k, 'goc');
  if (uyQuyen !== null) {
    ghi(k, 'governance/delegation.yaml', uyQuyen);
    chot(k, 'ban uy quyen');
  }
  git(k, 'push', '-q', 'origin', 'main');
  return { k, origin, goc };
}

const hopDong = (st) => `---\nslug: s\nstatus: ${st}\nrisk_tier: T2\n---\n\n# Hợp đồng\n`;
const baoCao = (chuKy) => `---\nschema_version: 2\nfeature_slug: s\nverdict: PASS\nhuman_signoff:${chuKy ? ` ${chuKy}` : ''}\n---\n\n# Evidence Report: s\n`;
const CAU_HINH = 'schema_version: 1\nfeature_loop:\n  ship_default: pr\n  merge_on_signoff: true\n';
const DONG_THUONG = '{"id":"d-20261207T080000Z-1","type":"approach","stage":"S1","at":"2026-12-07T08:00:00Z","decision":"Phiếu hai cột","why":"Gọn hơn","cost_if_wrong":"Sửa lại một tệp"}';
const CAU_DU = 'gộp: khi CI xanh; ký hay trả: Ký';
// Dòng lời gộp điền từ khuôn LOI-GOP-GATE2-LINE của thân lệnh ký — bên viết và bên đọc rút từ MỘT khuôn.
function dongLoiGop() {
  const t = fs.readFileSync(path.join(AG, 'commands', 'signoff.md'), 'utf8');
  const m = /<!-- <<<LOI-GOP-GATE2-LINE -->\n([\s\S]*?)\n<!-- LOI-GOP-GATE2-LINE>>> -->/.exec(t);
  assert.ok(m, 'không rút được khuôn LOI-GOP-GATE2-LINE');
  const khuon = m[1].split('\n').filter((d) => d.trim() !== '' && !d.startsWith('```'));
  assert.equal(khuon.length, 1, 'khuôn dòng lời gộp phải đúng một dòng');
  const giua = khuon[0]
    .replace('<ISO>', () => '2026-12-07T10:00:00Z')
    .replace('<gộp khi CI xanh | chưa gộp>', () => 'gộp khi CI xanh')
    .replace('<tên>', () => 'Manh Phan')
    .replace(/<trọn câu[^>]*>/, () => JSON.stringify(CAU_DU).slice(1, -1));
  const dong = `{"id":"d-20261207T100000Z-2",${giua}}`;
  assert.equal(JSON.parse(dong).loi_gop?.cau, CAU_DU, 'khuôn điền xong không mang đúng câu');
  return dong;
}

// Nhánh PR `ten` cắt từ main: đổi `tep`. `hoSo` = trạng thái hợp đồng của hồ sơ s trên đầu nhánh (null = không hồ sơ),
// kèm khoá merge_on_signoff bật. `kyDu`: hồ sơ đi qua một lượt chấm rồi MỘT commit chữ ký mang hợp đồng đã ký, chữ ký
// người và dòng lời gộp — đủ sáu vế của lối theo lời. Trả sha đầu nhánh; cây làm việc quay về main.
function nhanhPr(k, ten, { tep = 'apps/web/a.ts', hoSo = null, kyDu = false } = {}) {
  git(k, 'checkout', '-q', '-b', ten, 'main');
  ghi(k, tep, `${ten}\n`);
  chot(k, `pr: ${tep}`);
  if (hoSo !== null) {
    ghi(k, '_acceptance/config.yaml', CAU_HINH);
    ghi(k, '_acceptance/s/contract.md', hopDong(kyDu ? 'verified' : hoSo));
    ghi(k, '_acceptance/s/evidence-report.md', baoCao(''));
    ghi(k, '_acceptance/s/decisions.jsonl', `${DONG_THUONG}\n`);
    chot(k, 'luot cham');
  }
  if (kyDu) {
    ghi(k, '_acceptance/s/contract.md', hopDong(hoSo));
    ghi(k, '_acceptance/s/evidence-report.md', baoCao('Manh Phan 2026-12-07'));
    ghi(k, '_acceptance/s/decisions.jsonl', `${DONG_THUONG}\n${dongLoiGop()}\n`);
    chot(k, 'chu ky cong bang chung');
  }
  git(k, 'push', '-q', 'origin', ten);
  const sha = git(k, 'rev-parse', 'HEAD');
  git(k, 'checkout', '-q', 'main');
  return sha;
}

// Đợt dựng tay trong kho thử: dãy P1 có worktree là chính kho (lối theo hàng chạy được từ cwd = kho), giám sát GS, ô
// tự gộp `tuMerge`, khoá merge do `chuKhoa` giữ. Cấu hình bật lối «không trùng tệp» để đối chứng nhánh chính đã tiến.
function dungDot(k, { tuMerge = true, chuKhoa = null } = {}) {
  const d = path.join(k, '.acceptance-runs', 'dot-lg');
  for (const t of ['khoa', 'xin', 'yeu-cau', 'tra-loi', 'cho-nguoi', 'tiep']) fs.mkdirSync(path.join(d, t), { recursive: true });
  fs.symlinkSync(d, path.join(k, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify({ ...CFG_PHAT_LICH, nhanh_chinh: 'main', goc_kho: k, gop_khong_chay_lai_ci: true }));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify({ dot: 'lg', day: [{ id: 'P1', worktree: k }], hang: [{ ma: 'A', slug: 's', day: 'P1', moc: '2026-12-12', uu_tien: 1, ranh_gioi: ['apps/**'] }] }));
  fs.writeFileSync(path.join(d, 'dieu-khien.json'), JSON.stringify({ pha: 'dang-chay', tu_merge: tuMerge, lich_su: [] }));
  fs.writeFileSync(path.join(d, 'vai.json'), JSON.stringify({ giam_sat: { phien: GS }, lich_su: [], day: [] }));
  if (chuKhoa) giuKhoa(d, chuKhoa);
  return fs.realpathSync(d);
}
function giuKhoa(d, phien) {
  fs.mkdirSync(path.join(d, 'khoa', 'merge'), { recursive: true });
  fs.writeFileSync(path.join(d, 'khoa', 'merge', 'chu.json'), JSON.stringify({ phien, slug: 's', loai: 'merge', han_thue_den: '2099-01-01T00:00:00Z' }));
}
const coKhoaMerge = (d) => fs.existsSync(path.join(d, 'khoa', 'merge'));
const docSo = (d) => {
  const p = path.join(d, 'su-kien.jsonl');
  return fs.existsSync(p) && fs.statSync(p).isFile() ? fs.readFileSync(p, 'utf8').split('\n').filter(Boolean).map((x) => JSON.parse(x)) : [];
};
const dungQuyen = (d) => docSo(d).filter((x) => x.loai === 'dung-quyen');

// ── gh giả ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const XANH = [{ __typename: 'CheckRun', name: 'gate', status: 'COMPLETED', conclusion: 'SUCCESS' }];
const DANG_CHAY = [{ __typename: 'CheckRun', name: 'gate', status: 'IN_PROGRESS' }];
// PR 7 trên nhánh `ten` ở `sha`. `nhap`: PR còn nháp (`gh pr ready` đổi nó). `dongThoiGian`: tên sự kiện của dòng thời gian
// (một dòng mỗi sự kiện — dạng `--jq '.[].event'`); `loiDongThoiGian`: lời gọi dòng thời gian hỏng với dòng lỗi ấy.
function ghGia(k, sha, { ten = 'feat', nhap = false, rollup = XANH, dongThoiGian = ['committed', 'labeled'], loiDongThoiGian = null, dot = null } = {}) {
  const hong = (cau) => Object.assign(new Error(cau), { stderr: `${cau}\n` });
  const io = {
    goi: [],
    nhap,
    dqLucReady: null,
    dqLucGop: null,
    chay: (cmd, args) => {
      if (cmd !== 'gh') return execFileSync(cmd, args, { cwd: k, env: ENV_GIT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      io.goi.push(args);
      if (args[0] === 'pr' && args[1] === 'view') return JSON.stringify({ number: 7, state: 'OPEN', isDraft: io.nhap, mergeable: 'MERGEABLE', headRefOid: sha, headRefName: ten, baseRefName: 'main', statusCheckRollup: rollup });
      if (args[0] === 'api') {
        if (!/^repos\/\{owner\}\/\{repo\}\/issues\/7\/timeline$/.test(args[1] ?? '')) throw hong(`gh giả: lời gọi api lạ: ${args.join(' ')}`);
        if (loiDongThoiGian) throw hong(loiDongThoiGian);
        return dongThoiGian.map((e) => `${e}\n`).join('');
      }
      if (args[0] === 'pr' && args[1] === 'ready') {
        io.nhap = false;
        io.dqLucReady = dot ? dungQuyen(dot).length : null;
        return '';
      }
      if (args[0] === 'pr' && args[1] === 'merge') {
        if (io.nhap) throw hong('gh giả: PR #7 còn nháp — không gộp được');
        io.dqLucGop = dot ? dungQuyen(dot).length : null;
        return '';
      }
      return args[0] === 'run' ? '[]' : '';
    },
  };
  return io;
}
// `gh` giả trên PATH, cho ca chạy CHÍNH dòng lệnh in ra bằng tiến trình thật: cùng hành vi với `ghGia` (PR 7 ở `sha`, nháp
// đổi bằng `pr ready`, `pr merge` trên PR nháp thì hỏng), ghi mỗi lời gọi một dòng JSON vào `goi.jsonl`.
function ghTrenPath(sha, { ten = 'feat', nhap = false } = {}) {
  const d = tam('lg-ghp-');
  const bin = path.join(d, 'bin');
  fs.mkdirSync(bin);
  fs.writeFileSync(path.join(d, 'pr.json'), JSON.stringify({ nhap }));
  fs.writeFileSync(path.join(bin, 'gh'), `#!${process.execPath}
const fs = require('fs'); const path = require('path');
const d = ${JSON.stringify(d)}; const a = process.argv.slice(2);
fs.appendFileSync(path.join(d, 'goi.jsonl'), JSON.stringify(a) + '\\n');
const st = JSON.parse(fs.readFileSync(path.join(d, 'pr.json'), 'utf8'));
if (a[0] === 'pr' && a[1] === 'view') { process.stdout.write(JSON.stringify({ number: 7, state: 'OPEN', isDraft: st.nhap, mergeable: 'MERGEABLE', headRefOid: ${JSON.stringify(sha)}, headRefName: ${JSON.stringify(ten)}, baseRefName: 'main', statusCheckRollup: ${JSON.stringify(XANH)} })); process.exit(0); }
if (a[0] === 'api') { process.stdout.write('committed\\n'); process.exit(0); }
if (a[0] === 'pr' && a[1] === 'ready') { fs.writeFileSync(path.join(d, 'pr.json'), JSON.stringify({ nhap: false })); process.exit(0); }
if (a[0] === 'pr' && a[1] === 'merge' && st.nhap) { process.stderr.write('gh giả: PR #7 còn nháp — không gộp được\\n'); process.exit(1); }
if (a[0] === 'run') process.stdout.write('[]');
`, { mode: 0o755 });
  const goi = () => (fs.existsSync(path.join(d, 'goi.jsonl')) ? fs.readFileSync(path.join(d, 'goi.jsonl'), 'utf8').split('\n').filter(Boolean).map((x) => JSON.parse(x)) : []);
  return { d, bin, goi };
}
const goiPr = (io, l) => io.goi.filter((a) => a[0] === 'pr' && a[1] === l);
const lenhGop = (sha) => ['pr', 'merge', '7', '--merge', '--match-head-commit', sha];
// Lời gọi gh ngay trước lời gọi gộp là `gh pr ready 7`.
const readyNgayTruocGop = (io) => {
  const i = io.goi.findIndex((a) => a[0] === 'pr' && a[1] === 'merge');
  return i > 0 && JSON.stringify(io.goi[i - 1]) === JSON.stringify(['pr', 'ready', '7']);
};

// Ba lối vào của lệnh gộp, chạy trên bản gói `gocGoi`. Lệnh ném → trả lỗi trong `nem` để hàm kiểm gọi tên.
async function chay(gocGoi, k, io, o) {
  const { gop, maThoatGop } = await nap(gocGoi, 'gop.mjs');
  try {
    const kq = gop(k, '7', { io, ...o });
    return { kq, ma: maThoatGop(kq), nem: null };
  } catch (e) {
    return { kq: { ly_do: '' }, ma: null, nem: e.message };
  }
}
const ngoaiHang = (gocGoi, k, io, phien = GS) => chay(gocGoi, k, io, { ngoaiHang: true, phien });
const theoHang = (gocGoi, k, io, them = {}) => chay(gocGoi, k, io, { slug: 's', ...them });
const theoLoi = (gocGoi, k, io) => chay(gocGoi, k, io, { theoLoi: true, slug: 's', loi: AG });
const theoQuyen = (gocGoi, k, io) => chay(gocGoi, k, io, { theoQuyen: true, slug: 's', phien: GS });
const demJson = (gocGoi, k) => {
  const r = cli(gocGoi, k, ['dem', '--json']);
  if (r.ma !== 0) throw new Error(`dem --json thoát ${r.ma}: ${r.err}`);
  return JSON.parse(r.out);
};

// ── AC-1 — có bản uỷ quyền nhận merge ──────────────────────────────────────────────────────────────────────────────
async function kiemCoUyQuyen(gocGoi) {
  const loi = [];
  const { k } = khoThu({ uyQuyen: 'version: 1\ndelegated: [merge]\n' });
  const sha = nhanhPr(k, 'feat');
  const d = dungDot(k);
  const io = ghGia(k, sha, { dot: d });
  const { kq, ma, nem } = await ngoaiHang(gocGoi, k, io);
  if (ma !== 0) loi.push(`lối ngoài hàng không gộp (mã ${ma}): ${nem ?? kq.ly_do}`);
  if (JSON.stringify(goiPr(io, 'merge')) !== JSON.stringify([lenhGop(sha)])) loi.push(`lời gọi gộp sai: ${JSON.stringify(goiPr(io, 'merge'))}`);
  if (io.dqLucGop !== 1) loi.push('gộp ngoài hàng mà không có dòng dung-quyen');
  const so = docSo(d);
  const iDq = so.findIndex((x) => x.loai === 'dung-quyen');
  const iGop = so.findIndex((x) => x.loai === 'gop');
  const dq = so[iDq];
  if (dq) {
    const dung = dq.quyen === 'merge' && String(dq.viec).includes('PR ngoài hàng #7') && String(dq.duong_dao).includes('git revert -m 1') && dq.can_cu === 'ban-uy-quyen' && dq.can_phan === false;
    if (!dung) loi.push(`dòng dung-quyen sai trường: ${JSON.stringify(dq)}`);
    if (dq.sha_uy_quyen !== git(k, 'rev-parse', 'origin/main')) loi.push(`sha_uy_quyen không phải đỉnh nhánh chính: ${dq.sha_uy_quyen}`);
    if (!(iGop > iDq)) loi.push('dòng dung-quyen không đứng trước dòng gop của lần ấy');
  }
  if (dungQuyen(d).length > 1) loi.push(`thừa dòng dung-quyen: ${dungQuyen(d).length}`);
  const dem = demJson(gocGoi, k);
  if (dem.dung_quyen?.theo_quyen?.merge !== 1) loi.push(`báo cáo đợt đếm dung_quyen.theo_quyen.merge = ${dem.dung_quyen?.theo_quyen?.merge}`);
  return loi;
}

test('AC-1 co-uy-quyen', async () => {
  assert.deepEqual(await kiemCoUyQuyen(GOI), []);
});

test('AC-1-do bo-ghi-dung-quyen', async () => {
  assert.deepEqual(await kiemCoUyQuyen(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', "ghiDungQuyen(thuMuc, { quyen: 'merge', viec: `gộp PR ngoài hàng", "({ quyen: 'merge', viec: `gộp PR ngoài hàng"]);
  const loi = await kiemCoUyQuyen(sao);
  assert.ok(loi.includes('gộp ngoài hàng mà không có dòng dung-quyen'), `AC-1-do: ${loi.join(' | ')}`);
  console.log('  AC-1-do: gộp ngoài hàng mà không có dòng dung-quyen');
});

// ── AC-2 — kho chưa có bản uỷ quyền ────────────────────────────────────────────────────────────────────────────────
async function kiemKhongTep(gocGoi) {
  const loi = [];
  const { k } = khoThu();
  const sha = nhanhPr(k, 'feat');
  const d = dungDot(k);
  const ioCu = ghGia(k, sha);
  const cu = await ngoaiHang(layBan(BAN_GOC), k, ioCu);
  if (cu.ma !== 0) throw new Error(`bản gốc vòng không gộp trên kho thử (hạ tầng ca): ${cu.nem ?? cu.kq.ly_do}`);
  const io = ghGia(k, sha, { dot: d });
  const { kq, ma, nem } = await ngoaiHang(gocGoi, k, io);
  if (ma !== 0) loi.push(`kho không có bản uỷ quyền mà lối ngoài hàng chặn: ${nem ?? kq.ly_do}`);
  if (JSON.stringify(goiPr(io, 'merge')) !== JSON.stringify(goiPr(ioCu, 'merge'))) loi.push(`chuỗi lời gọi gộp khác bản gốc vòng: ${JSON.stringify(goiPr(io, 'merge'))}`);
  if (ma === 0 && io.dqLucGop !== 1) loi.push('gộp ngoài hàng mà không có dòng dung-quyen');
  const dq = dungQuyen(d);
  if (ma === 0 && (dq.length !== 1 || dq[0].sha_uy_quyen !== null || dq[0].can_cu !== 'o-tu-gop')) loi.push(`dòng dung-quyen sai: ${JSON.stringify(dq)}`);
  if (ma === 0 && demJson(gocGoi, k).dung_quyen?.theo_quyen?.merge !== 1) loi.push('báo cáo đợt không đếm lần gộp ngoài hàng ở kho chưa có bản uỷ quyền');
  return loi;
}

test('AC-2 khong-tep', async () => {
  assert.deepEqual(await kiemKhongTep(GOI), []);
});

test('AC-2-do doi-han-khi-khong-tep', async () => {
  assert.deepEqual(await kiemKhongTep(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', "if (uq.co && !uq.nhan.includes('merge'))", "if (!uq.nhan.includes('merge'))"]);
  const loi = await kiemKhongTep(sao);
  assert.ok(loi.some((l) => l.startsWith('kho không có bản uỷ quyền mà lối ngoài hàng chặn')), `AC-2-do: ${loi.join(' | ')}`);
  console.log('  AC-2-do: kho không có bản uỷ quyền mà lối ngoài hàng chặn');
});

test('AC-2-do dem-bo-dong-null', async () => {
  assert.deepEqual(await kiemKhongTep(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/dem.mjs', "const dq = suKien.filter((e) => e.loai === 'dung-quyen');", "const dq = suKien.filter((e) => e.loai === 'dung-quyen' && e.sha_uy_quyen !== null);"]);
  const loi = await kiemKhongTep(sao);
  assert.ok(loi.includes('báo cáo đợt không đếm lần gộp ngoài hàng ở kho chưa có bản uỷ quyền'), `AC-2-do: ${loi.join(' | ')}`);
  console.log('  AC-2-do: báo cáo đợt không đếm lần gộp ngoài hàng ở kho chưa có bản uỷ quyền');
});

// ── AC-3 — bản uỷ quyền không nhận merge ───────────────────────────────────────────────────────────────────────────
// Ma trận viết trước: [tên hàng, bản uỷ quyền, origin chết sau khi lấy về, mảnh lý do của bộ đọc].
const HANG_KHONG_NHAN = [
  ['delegated [merge-order]', 'version: 1\ndelegated: [merge-order]\n', false, 'delegated không có merge'],
  ['tệp hỏng khuôn', 'version: 1\ndelegated: merge\n', false, 'delegated phải là một danh sách'],
  ['lấy về hỏng mà ref cũ có tệp', 'version: 1\ndelegated: [merge]\n', true, 'không lấy được nhánh chính origin/main'],
];
async function kiemKhongNhan(gocGoi) {
  const loi = [];
  let so = 0;
  let dau = null;
  for (const [ten, uq, chet, manh] of HANG_KHONG_NHAN) {
    so += 1;
    const { k, goc } = khoThu({ uyQuyen: uq });
    const sha = nhanhPr(k, 'feat');
    const d = dungDot(k);
    if (chet) git(k, 'remote', 'set-url', 'origin', path.join(goc, 'khong-con.git'));
    dau ??= { k, d, sha };
    const io = ghGia(k, sha, { dot: d });
    const { kq, ma, nem } = await ngoaiHang(gocGoi, k, io);
    if (goiPr(io, 'merge').length) loi.push(`${ten}: bản uỷ quyền không nhận merge mà vẫn gộp`);
    if (ma !== 1 || !kq.ly_do.includes('bấm gộp PR ngoài hàng là của người') || !kq.ly_do.includes(manh)) loi.push(`${ten}: câu chặn sai (mã ${ma}): ${nem ?? kq.ly_do}`);
    if (dungQuyen(d).length) loi.push(`${ten}: có dòng dung-quyen`);
    if (coKhoaMerge(d)) loi.push(`${ten}: khoá merge còn sau lệnh`);
  }
  // Đối chứng dương trên CÙNG kho của hàng đầu: nhánh chính đổi bản uỷ quyền thành nhận merge → gộp.
  ghi(dau.k, 'governance/delegation.yaml', 'version: 1\ndelegated: [merge]\n');
  chot(dau.k, 'nhan merge');
  git(dau.k, 'push', '-q', 'origin', 'main');
  const io = ghGia(dau.k, dau.sha, { dot: dau.d });
  const dc = await ngoaiHang(gocGoi, dau.k, io);
  if (dc.ma !== 0 || goiPr(io, 'merge').length !== 1) loi.push(`đối chứng: bản uỷ quyền nhận merge mà không gộp (mã ${dc.ma}): ${dc.nem ?? dc.kq.ly_do}`);
  return { loi, so };
}

test('AC-3 khong-nhan-merge', async () => {
  const { loi, so } = await kiemKhongNhan(GOI);
  assert.equal(so, 3);
  assert.deepEqual(loi, []);
});

test('AC-3-do bo-doc-uy-quyen', async () => {
  assert.deepEqual((await kiemKhongNhan(GOI)).loi, [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', "if (uq.co && !uq.nhan.includes('merge'))", 'if (false)']);
  const { loi } = await kiemKhongNhan(sao);
  assert.ok(loi.some((l) => l.endsWith('bản uỷ quyền không nhận merge mà vẫn gộp')), `AC-3-do: ${loi.join(' | ')}`);
  console.log('  AC-3-do: bản uỷ quyền không nhận merge mà vẫn gộp');
});

// ── AC-4 — lối ngoài hàng không đi tới lời gọi gộp thì không để dấu ────────────────────────────────────────────────
// Một kho: nhánh `feat` hợp lệ, `feat-cam` chạm vùng cấm, `feat-hs` mang hồ sơ máy đã thông cho lối theo hàng của dãy.
async function kiemKhongDauThua(gocGoi) {
  const loi = [];
  const { k } = khoThu({ uyQuyen: 'version: 1\ndelegated: [merge]\n' });
  const sha = nhanhPr(k, 'feat');
  const shaCam = nhanhPr(k, 'feat-cam', { tep: '.github/workflows/x.yml' });
  const shaHs = nhanhPr(k, 'feat-hs', { hoSo: MAY_THONG });
  const d = dungDot(k);
  // Đối chứng chạy TRƯỚC: kho thử lành thì PR ngoài hàng hợp lệ gộp, đúng một dòng.
  const ioDc = ghGia(k, sha, { dot: d });
  const dc = await ngoaiHang(gocGoi, k, ioDc);
  const doiChung = dc.ma === 0 && goiPr(ioDc, 'merge').length === 1 && dungQuyen(d).length === 1 ? null : `đối chứng (mã ${dc.ma}, ${goiPr(ioDc, 'merge').length} lời gọi gộp, ${dungQuyen(d).length} dòng): ${dc.nem ?? dc.kq.ly_do}`;
  // Ma trận viết trước: [tên hàng, gh giả của hàng, lối chạy, mã muốn, câu ghim (null = không ghim), số lời gọi gộp muốn].
  const HANG = [
    ['vùng cấm', ghGia(k, shaCam, { ten: 'feat-cam', dot: d }), (io) => ngoaiHang(gocGoi, k, io), 1, 'PR chạm vùng cấm: .github/workflows/x.yml — bấm gộp là của người', 0],
    ['CI đang chạy', ghGia(k, sha, { rollup: DANG_CHAY, dot: d }), (io) => ngoaiHang(gocGoi, k, io), 4, 'check chưa xanh — gate: IN_PROGRESS', 0],
    ['phiên không phải giám sát', ghGia(k, sha, { dot: d }), (io) => ngoaiHang(gocGoi, k, io, 'local_khac'), 1, 'phiên local_khac không phải giám sát của đợt', 0],
    ['lối theo hàng của dãy P1', ghGia(k, shaHs, { ten: 'feat-hs', dot: d }), (io) => {
      giuKhoa(d, 'P1');
      return theoHang(gocGoi, k, io);
    }, 0, null, 1],
  ];
  let so = 0;
  for (const [ten, io, chayHang, maMuon, cau, soGop] of HANG) {
    so += 1;
    const truoc = dungQuyen(d).length;
    const { kq, ma, nem } = await chayHang(io);
    if (ma !== maMuon || (cau !== null && kq.ly_do !== cau)) loi.push(`${ten}: (mã ${ma}) ${nem ?? kq.ly_do}`);
    if (dungQuyen(d).length !== truoc) loi.push(ten === 'vùng cấm' ? 'chặn vùng cấm mà vẫn có dòng dung-quyen' : `${ten}: có dòng dung-quyen mới`);
    if (goiPr(io, 'merge').length !== soGop) loi.push(`${ten}: ${goiPr(io, 'merge').length} lời gọi gộp, muốn ${soGop}`);
  }
  return { loi, so, doiChung };
}

test('AC-4 doi-chung', async () => {
  const { doiChung } = await kiemKhongDauThua(GOI);
  assert.equal(doiChung, null);
});

test('AC-4 khong-dau-thua', async () => {
  const { loi, so } = await kiemKhongDauThua(GOI);
  assert.equal(so, 4);
  assert.deepEqual(loi, []);
});

test('AC-4 so-hong', async () => {
  const { k } = khoThu({ uyQuyen: 'version: 1\ndelegated: [merge]\n' });
  const sha = nhanhPr(k, 'feat');
  const d = dungDot(k);
  fs.mkdirSync(path.join(d, 'su-kien.jsonl'));
  const io = ghGia(k, sha);
  const { nem } = await ngoaiHang(GOI, k, io);
  assert.match(nem ?? '', /không ghi được sự kiện dung-quyen — không làm/);
  assert.deepEqual(goiPr(io, 'merge'), [], 'không được gọi gộp khi sổ hỏng');
  assert.equal(coKhoaMerge(d), false, 'khoá merge phải được nhả');
});

test('AC-4-do ghi-truoc-vung-cam', async () => {
  assert.deepEqual((await kiemKhongDauThua(GOI)).loi, [], 'đối chứng dương');
  const sao = banSao(
    ['scripts/gop.mjs', 'let kq = xetGop({ io, cfg, pr, slug: null, boHoSo: true });', "let kq = xetGop({ io, cfg, pr, slug: null, boHoSo: true });\n    ghiDungQuyen(thuMuc, { quyen: 'merge', viec: `gộp PR ngoài hàng #${pr}`, duong_dao: 'git revert -m 1 <commit gộp>', sha_uy_quyen: uq.sha });"],
    ['scripts/gop.mjs', "ghiDungQuyen(thuMuc, { quyen: 'merge', viec: `gộp PR ngoài hàng #${pr} ở", "({ quyen: 'merge', viec: `gộp PR ngoài hàng #${pr} ở"],
  );
  const { loi } = await kiemKhongDauThua(sao);
  assert.ok(loi.includes('chặn vùng cấm mà vẫn có dòng dung-quyen'), `AC-4-do: ${loi.join(' | ')}`);
  console.log('  AC-4-do: chặn vùng cấm mà vẫn có dòng dung-quyen');
});

// ── AC-5 — lời gộp gặp hồ sơ máy đã thông ─────────────────────────────────────────────────────────────────────────
// Hồ sơ máy thông trên đầu PR, đợt có (thợ P1 giữ khoá merge) hay không. Trả kho, sha, đợt và kết quả lối theo lời.
async function mayThong(gocGoi, { coDot, nhap = false }) {
  const { k } = khoThu();
  const sha = nhanhPr(k, 'feat', { hoSo: MAY_THONG });
  const d = coDot ? dungDot(k, { chuKhoa: 'P1' }) : null;
  const io = ghGia(k, sha, { nhap, dot: d });
  return { k, sha, d, io, ...(await theoLoi(gocGoi, k, io)) };
}
const VE_CU = 'hồ sơ s trên đầu PR ở «machine-cleared» — lời gộp chỉ có ở hồ sơ đã ký';
const LENH_DAY = /dieu-phoi\.mjs (gop 7 --slug s)»/g;
const LENH_NGUOI = /gh pr merge 7 --merge --match-head-commit ([0-9a-f]{40})/g;
function loiTuChoi(r, nhan) {
  const loi = [];
  if (r.ma !== 1) loi.push(`${nhan}: mã ${r.ma} — ${r.nem ?? r.kq.ly_do}`);
  if (goiPr(r.io, 'merge').length) loi.push(`${nhan}: có lời gọi gộp`);
  if (goiPr(r.io, 'ready').length) loi.push('chuyển sẵn sàng khi lời gộp bị từ chối');
  if (!r.kq.ly_do.startsWith(VE_CU)) loi.push(`${nhan}: mất vế cũ: ${r.kq.ly_do}`);
  return loi;
}
async function kiemMayThong(gocGoi) {
  const loi = [];
  const trong = await mayThong(gocGoi, { coDot: true });
  loi.push(...loiTuChoi(trong, 'trong đợt'));
  const ngoai = await mayThong(gocGoi, { coDot: false });
  loi.push(...loiTuChoi(ngoai, 'ngoài đợt'));
  const keTrong = [...trong.kq.ly_do.matchAll(LENH_DAY)];
  const keNgoai = [...ngoai.kq.ly_do.matchAll(LENH_NGUOI)];
  if (keTrong.length === 0 && keNgoai.length === 0) loi.push('câu từ chối máy đã thông không gọi lệnh kế');
  else {
    if (keTrong.length !== 1 || [...trong.kq.ly_do.matchAll(LENH_NGUOI)].length) loi.push(`trong đợt: không đúng một lệnh kế của dãy: ${trong.kq.ly_do}`);
    if (keNgoai.length !== 1 || keNgoai[0][1] !== ngoai.sha || !ngoai.kq.ly_do.includes('bấm gộp là của người') || [...ngoai.kq.ly_do.matchAll(LENH_DAY)].length) loi.push(`ngoài đợt: không đúng một lệnh của người trên đầu PR: ${ngoai.kq.ly_do}`);
  }
  return loi;
}

test('AC-5 may-thong-trong-dot', async () => {
  const r = await mayThong(GOI, { coDot: true });
  assert.deepEqual(loiTuChoi(r, 'trong đợt'), []);
  assert.equal([...r.kq.ly_do.matchAll(LENH_DAY)].length, 1, r.kq.ly_do);
  assert.equal([...r.kq.ly_do.matchAll(LENH_NGUOI)].length, 0, r.kq.ly_do);
});

test('AC-5 lenh-ke-chay', async () => {
  // Chạy CHÍNH dòng lệnh câu từ chối in ra — đường dẫn script lẫn đối số — bằng tiến trình thật trên CÙNG kho thử: thư
  // mục `loi/` của đợt là gói đang kiểm (đợt thật chép gói vào đó), `gh` giả đứng đầu PATH, cwd là worktree của dãy P1
  // đang giữ khoá merge. Đo quan hệ «lệnh in ra đi tiếp được», không đo chuỗi có mặt.
  const r = await mayThong(GOI, { coDot: true });
  fs.symlinkSync(path.join(GOI, 'scripts'), path.join(r.d, 'loi'));
  const m = /chạy «(node \S+ gop [^»]+)»/.exec(r.kq.ly_do);
  assert.ok(m, `không rút được lệnh kế: ${r.kq.ly_do}`);
  const [node, script, ...doi] = m[1].trim().split(/\s+/);
  assert.equal(node, 'node');
  assert.equal(script, path.join(r.d, 'loi', 'dieu-phoi.mjs'), 'lệnh kế phải trỏ dieu-phoi.mjs trong loi/ của đợt');
  const gh = ghTrenPath(r.sha);
  const p = spawnSync(process.execPath, [script, ...doi], { cwd: r.k, encoding: 'utf8', timeout: 60_000, env: { ...ENV_GIT, PATH: `${gh.bin}:${process.env.PATH}` } });
  assert.equal(p.status, 0, `lệnh kế in ra không chạy được: ${p.stdout}${p.stderr}`);
  assert.deepEqual(gh.goi().filter((a) => a[0] === 'pr' && a[1] === 'merge'), [lenhGop(r.sha)]);
});

test('AC-5 may-thong-ngoai-dot', async () => {
  const r = await mayThong(GOI, { coDot: false });
  assert.deepEqual(loiTuChoi(r, 'ngoài đợt'), []);
  assert.ok(r.kq.ly_do.includes('bấm gộp là của người'), r.kq.ly_do);
  const ke = [...r.kq.ly_do.matchAll(LENH_NGUOI)];
  assert.equal(ke.length, 1, r.kq.ly_do);
  assert.equal(ke[0][1], r.sha, 'sha trong lệnh kế phải là đầu PR');
});

// Hàng PR nháp ngoài đợt: chặn như trên, rồi chạy lệnh kế của người in ra (mỗi vế `gh …` nối bằng `&&`) trên CÙNG gh giả
// — PR nháp mà dòng lệnh chỉ có `gh pr merge` thì gh giả hỏng như gh thật.
async function kiemNhapMayThong(gocGoi) {
  const r = await mayThong(gocGoi, { coDot: false, nhap: true });
  const loi = loiTuChoi(r, 'PR nháp');
  const m = /«((?:gh [^»&]+ && )*gh pr merge 7 [^»]+)»/.exec(r.kq.ly_do);
  if (!m) return [...loi, `PR nháp: câu từ chối không gọi lệnh gộp của người: ${r.kq.ly_do}`];
  try {
    for (const ve of m[1].split(' && ')) {
      const tu = ve.trim().split(/\s+/);
      if (tu[0] !== 'gh') throw new Error(`vế lạ: ${ve}`);
      r.io.chay('gh', tu.slice(1));
    }
  } catch (e) {
    return [...loi, `lệnh kế cho PR nháp không chạy được: ${e.message}`];
  }
  if (JSON.stringify(goiPr(r.io, 'merge')) !== JSON.stringify([lenhGop(r.sha)])) loi.push(`PR nháp: lệnh kế không gộp đúng đầu PR: ${JSON.stringify(goiPr(r.io, 'merge'))}`);
  return loi;
}

test('AC-5 nhap-may-thong', async () => {
  assert.deepEqual(await kiemNhapMayThong(GOI), []);
});

test('AC-5 doi-chung', async () => {
  // Hồ sơ verified: câu từ chối bằng từng byte câu của bản gói gốc vòng trên cùng kho.
  const { k } = khoThu();
  const sha = nhanhPr(k, 'feat', { hoSo: 'verified' });
  const moi = await theoLoi(GOI, k, ghGia(k, sha));
  const cu = await theoLoi(layBan(BAN_GOC), k, ghGia(k, sha));
  assert.equal(cu.ma, 1, `bản gốc vòng: ${cu.nem ?? cu.kq.ly_do}`);
  assert.equal(moi.ma, 1);
  assert.equal(moi.kq.ly_do, cu.kq.ly_do);
  // Hồ sơ đã ký đủ sáu vế: vẫn gộp.
  const b = khoThu();
  const shaB = nhanhPr(b.k, 'feat', { hoSo: DA_KY, kyDu: true });
  const io = ghGia(b.k, shaB);
  const ky = await theoLoi(GOI, b.k, io);
  assert.equal(ky.ma, 0, ky.nem ?? ky.kq.ly_do);
  assert.deepEqual(goiPr(io, 'merge'), [lenhGop(shaB)]);
});

test('AC-5-do cau-cu', async () => {
  assert.deepEqual(await kiemMayThong(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'const kq = kqLoi.may_thong ?', 'const kq = false ?']);
  const loi = await kiemMayThong(sao);
  assert.ok(loi.includes('câu từ chối máy đã thông không gọi lệnh kế'), `AC-5-do: ${loi.join(' | ')}`);
  console.log('  AC-5-do: câu từ chối máy đã thông không gọi lệnh kế');
});

test('AC-5-do san-sang-truoc-xet', async () => {
  assert.deepEqual(await kiemNhapMayThong(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'const giu = nguoiGiuNhap(io, pr);', "const giu = nguoiGiuNhap(io, pr);\n    io.chay('gh', ['pr', 'ready', String(pr)]);"]);
  const loi = await kiemNhapMayThong(sao);
  assert.ok(loi.includes('chuyển sẵn sàng khi lời gộp bị từ chối'), `AC-5-do: ${loi.join(' | ')}`);
  console.log('  AC-5-do: chuyển sẵn sàng khi lời gộp bị từ chối');
});

test('AC-5-do lenh-ke-nhap', async () => {
  assert.deepEqual(await kiemNhapMayThong(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'const lenh = nhap ?', 'const lenh = false ?']);
  const loi = await kiemNhapMayThong(sao);
  assert.ok(loi.some((x) => x.startsWith('lệnh kế cho PR nháp không chạy được: gh giả: PR #7 còn nháp — không gộp được')), `AC-5-do: ${loi.join(' | ')}`);
  console.log('  AC-5-do: lệnh kế cho PR nháp không chạy được');
});

// ── AC-6 — PR nháp máy mở, hồ sơ đã thông: chuyển sẵn sàng rồi gộp ────────────────────────────────────────────────
function loiSanSang(io, r, sha, nhan) {
  const loi = [];
  if (goiPr(io, 'ready').length !== 1 || !readyNgayTruocGop(io)) loi.push('gộp PR nháp mà không chuyển sẵn sàng');
  if (JSON.stringify(goiPr(io, 'merge')) !== JSON.stringify([lenhGop(sha)])) loi.push(`${nhan}: lời gọi gộp sai (mã ${r.ma}): ${r.nem ?? r.kq.ly_do}`);
  else if (r.ma !== 0 || !r.kq.ly_do.startsWith('đã chuyển PR #7 từ nháp sang sẵn sàng')) loi.push(`${nhan}: (mã ${r.ma}) ${r.nem ?? r.kq.ly_do}`);
  return loi;
}
// Ma trận viết trước: hai trạng thái đã thông, lối theo hàng (thợ P1 giữ khoá merge, ô tự gộp bật).
async function kiemNhapDaThong(gocGoi) {
  const loi = [];
  let so = 0;
  for (const st of [DA_KY, MAY_THONG]) {
    so += 1;
    const { k } = khoThu();
    const sha = nhanhPr(k, 'feat', { hoSo: st });
    dungDot(k, { chuKhoa: 'P1' });
    const io = ghGia(k, sha, { nhap: true });
    loi.push(...loiSanSang(io, await theoHang(gocGoi, k, io), sha, st));
  }
  return { loi, so };
}

test('AC-6 nhap-da-thong', async () => {
  const { loi, so } = await kiemNhapDaThong(GOI);
  assert.equal(so, 2);
  assert.deepEqual(loi, []);
});

test('AC-6 xet', async () => {
  const { k } = khoThu();
  const sha = nhanhPr(k, 'feat', { hoSo: DA_KY });
  dungDot(k);
  const io = ghGia(k, sha, { nhap: true });
  const r = await theoHang(GOI, k, io, { xet: true });
  assert.equal(r.nem, null, r.nem);
  assert.deepEqual([goiPr(io, 'ready').length, goiPr(io, 'merge').length], [0, 0]);
  assert.ok(r.kq.ly_do.includes('lệnh không --xet sẽ chuyển sẵn sàng'), r.kq.ly_do);
});

test('AC-6 theo-loi-nhap', async () => {
  const { k } = khoThu();
  const sha = nhanhPr(k, 'feat', { hoSo: DA_KY, kyDu: true });
  const io = ghGia(k, sha, { nhap: true });
  assert.deepEqual(loiSanSang(io, await theoLoi(GOI, k, io), sha, 'theo lời'), []);
});

test('AC-6 theo-quyen-nhap', async () => {
  const { k } = khoThu({ uyQuyen: 'version: 1\ndelegated: [merge]\n' });
  const sha = nhanhPr(k, 'feat', { hoSo: DA_KY });
  const d = dungDot(k);
  const io = ghGia(k, sha, { nhap: true, dot: d });
  assert.deepEqual(loiSanSang(io, await theoQuyen(GOI, k, io), sha, 'theo quyền'), []);
  assert.equal(io.dqLucReady, 1, 'dòng dung-quyen phải có mặt lúc gh pr ready được gọi');
});

test('AC-6-do bo-san-sang', async () => {
  assert.deepEqual((await kiemNhapDaThong(GOI)).loi, [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', "if (kq.chuyen_san_sang) io.chay('gh', ['pr', 'ready', String(pr)]);", '']);
  const { loi } = await kiemNhapDaThong(sao);
  assert.ok(loi.includes('gộp PR nháp mà không chuyển sẵn sàng'), `AC-6-do: ${loi.join(' | ')}`);
  console.log('  AC-6-do: gộp PR nháp mà không chuyển sẵn sàng');
});

// ── AC-7 — PR nháp mà lệnh không được chuyển ────────────────────────────────────────────────────────────────────────
function loiGiuNhap(io, r, nhan, canCo, readyMsg) {
  const loi = [];
  if (goiPr(io, 'ready').length) loi.push(readyMsg);
  if (goiPr(io, 'merge').length) loi.push(`${nhan}: có lời gọi gộp`);
  if (r.ma !== 1 || !canCo.every((c) => r.kq.ly_do.includes(c))) loi.push(`${nhan}: (mã ${r.ma}) ${r.nem ?? r.kq.ly_do}`);
  return loi;
}
// Ma trận viết trước: ba trạng thái chưa ký, chưa thông của hồ sơ trên đầu PR, lối theo hàng.
async function kiemNhapChuaThong(gocGoi) {
  const loi = [];
  let so = 0;
  for (const st of ['verified', 'implemented', null]) {
    so += 1;
    const { k } = khoThu();
    const sha = nhanhPr(k, 'feat', { hoSo: st });
    dungDot(k, { chuKhoa: 'P1' });
    const io = ghGia(k, sha, { nhap: true });
    loi.push(...loiGiuNhap(io, await theoHang(gocGoi, k, io), st ?? 'không hợp đồng', ['còn nháp', `«${st ?? 'không có'}»`], `PR nháp hồ sơ ${st ?? 'không có'} mà vẫn chuyển sẵn sàng`));
  }
  return { loi, so };
}
async function kiemNguoiGiu(gocGoi) {
  const { k } = khoThu();
  const sha = nhanhPr(k, 'feat', { hoSo: DA_KY });
  dungDot(k, { chuKhoa: 'P1' });
  const io = ghGia(k, sha, { nhap: true, dongThoiGian: ['committed', 'ready_for_review', 'convert_to_draft', 'committed'] });
  return loiGiuNhap(io, await theoHang(gocGoi, k, io), 'người giữ', ['bị chuyển về nháp sau khi mở', 'gh pr ready 7'], 'PR người chuyển về nháp mà lệnh vẫn chuyển sẵn sàng');
}

test('AC-7 nhap-chua-thong', async () => {
  const { loi, so } = await kiemNhapChuaThong(GOI);
  assert.equal(so, 3);
  assert.deepEqual(loi, []);
});

test('AC-7 nguoi-giu', async () => {
  assert.deepEqual(await kiemNguoiGiu(GOI), []);
});

test('AC-7 dong-thoi-gian-loi', async () => {
  const { k } = khoThu();
  const sha = nhanhPr(k, 'feat', { hoSo: DA_KY });
  dungDot(k, { chuKhoa: 'P1' });
  const DONG_LOI = 'gh giả: HTTP 502 khi đọc dòng thời gian';
  const io = ghGia(k, sha, { nhap: true, loiDongThoiGian: DONG_LOI });
  assert.deepEqual(loiGiuNhap(io, await theoHang(GOI, k, io), 'dòng thời gian lỗi', [DONG_LOI], 'đọc dòng thời gian lỗi mà vẫn chuyển sẵn sàng'), []);
});

test('AC-7 nhap-ngoai-hang', async () => {
  const { k } = khoThu({ uyQuyen: 'version: 1\ndelegated: [merge]\n' });
  const sha = nhanhPr(k, 'feat');
  const d = dungDot(k);
  const io = ghGia(k, sha, { nhap: true, dot: d });
  const r = await ngoaiHang(GOI, k, io);
  assert.deepEqual(loiGiuNhap(io, r, 'ngoài hàng', ['gh pr ready 7'], 'PR ngoài hàng nháp mà lệnh vẫn chuyển sẵn sàng'), []);
  assert.equal(dungQuyen(d).length, 0, 'chặn PR nháp mà vẫn có dòng dung-quyen');
  // Chạy đúng lệnh kế in ra trên gh giả, rồi chạy lại lối ngoài hàng: gộp.
  const m = /«gh (pr ready \d+)»/.exec(r.kq.ly_do);
  assert.ok(m, r.kq.ly_do);
  io.chay('gh', m[1].split(' '));
  const lai = await ngoaiHang(GOI, k, io);
  assert.equal(lai.ma, 0, lai.nem ?? lai.kq.ly_do);
  assert.deepEqual(goiPr(io, 'merge'), [lenhGop(sha)]);
});

test('AC-7-do bo-kiem-ho-so', async () => {
  assert.deepEqual((await kiemNhapChuaThong(GOI)).loi, [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'if (v.isDraft && !boHoSo) {', "if (v.isDraft && !boHoSo) io.chay('gh', ['pr', 'ready', String(pr)]);\n  if (false) {"]);
  const { loi } = await kiemNhapChuaThong(sao);
  assert.ok(loi.includes('PR nháp hồ sơ verified mà vẫn chuyển sẵn sàng'), `AC-7-do: ${loi.join(' | ')}`);
  console.log('  AC-7-do: PR nháp hồ sơ verified mà vẫn chuyển sẵn sàng');
});

test('AC-7-do tu-chuyen-moi-nhap', async () => {
  assert.deepEqual(await kiemNguoiGiu(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'const giu = nguoiGiuNhap(io, pr);', 'const giu = null;']);
  const loi = await kiemNguoiGiu(sao);
  assert.ok(loi.includes('PR người chuyển về nháp mà lệnh vẫn chuyển sẵn sàng'), `AC-7-do: ${loi.join(' | ')}`);
  console.log('  AC-7-do: PR người chuyển về nháp mà lệnh vẫn chuyển sẵn sàng');
});

// ── AC-8 — đọc cũ ───────────────────────────────────────────────────────────────────────────────────────────────────
test('AC-8 so-cu', async () => {
  const cu = layBan(BAN_GOC);
  const { k } = khoThu();
  const sha = nhanhPr(k, 'feat');
  const d = dungDot(k);
  // CHÍNH bản cũ ghi sổ đời cũ: một lần gộp ngoài hàng.
  const r = await ngoaiHang(cu, k, ghGia(k, sha));
  assert.equal(r.ma, 0, r.nem ?? r.kq.ly_do);
  const so = docSo(d);
  assert.equal(so.filter((x) => x.loai === 'gop' && x.ngoai_hang === true).length, 1, 'sổ đời cũ phải có một dòng gop ngoài hàng');
  assert.equal(dungQuyen(d).length, 0, 'sổ đời cũ không có dòng dung-quyen');
  const lech = [];
  for (const lenh of [['dem', '--json'], ['xem', '--json']]) {
    const o = cli(cu, k, lenh);
    const n = cli(GOI, k, lenh);
    assert.equal(o.ma, 0, `bản cũ ${lenh.join(' ')}: ${o.err}`);
    assert.equal(n.ma, 0, `bản mới ${lenh.join(' ')}: ${n.err}`);
    if (lenh[0] === 'dem') assert.equal(Object.values(JSON.parse(o.out).gop ?? {}).reduce((a, b) => a + b, 0), 1, 'đầu ra bản cũ phải có lần gộp đời cũ');
    if (o.out !== n.out || o.err !== n.err) lech.push(`${lenh.join(' ')} lệch`);
  }
  assert.deepEqual(lech, []);
});

async function kiemKhoaCu(gocGoi) {
  const { k } = khoThu({ uyQuyen: 'version: 1\ndelegated: [merge]\n' });
  const sha = nhanhPr(k, 'feat', { hoSo: MAY_THONG });
  const d = dungDot(k);
  const r = await theoQuyen(gocGoi, k, ghGia(k, sha, { dot: d }));
  if (r.ma !== 0) return [`gộp theo quyền không gộp (mã ${r.ma}): ${r.nem ?? r.kq.ly_do}`];
  const dq = dungQuyen(d);
  if (dq.length !== 1) return [`số dòng dung-quyen: ${dq.length}`];
  const BAY = ['can_phan', 'duong_dao', 'loai', 'luc', 'quyen', 'sha_uy_quyen', 'viec'];
  const khoa = Object.keys(dq[0]).sort();
  const la = khoa.filter((x) => !BAY.includes(x));
  const loi = la.map((x) => `dòng dung-quyen của lối theo quyền có khoá lạ: ${x}`);
  if (BAY.some((x) => !khoa.includes(x))) loi.push(`dòng dung-quyen thiếu khoá: ${BAY.filter((x) => !khoa.includes(x)).join(', ')}`);
  return loi;
}

test('AC-8 khoa-cu', async () => {
  assert.deepEqual(await kiemKhoaCu(GOI), []);
});

test('AC-8-do them-khoa', async () => {
  assert.deepEqual(await kiemKhoaCu(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/uy-quyen.mjs', '...(can_cu === undefined ? {} : { can_cu }),', 'can_cu: can_cu ?? null,']);
  const loi = await kiemKhoaCu(sao);
  assert.ok(loi.includes('dòng dung-quyen của lối theo quyền có khoá lạ: can_cu'), `AC-8-do: ${loi.join(' | ')}`);
  console.log('  AC-8-do: dòng dung-quyen của lối theo quyền có khoá lạ: can_cu');
});
