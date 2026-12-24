// Ca đo của hồ sơ khuon-luat-dot-khop-goi (hàng NM9). Tên ca mở đầu bằng mã tiêu chí («AC-1 …» đo AC-1); bảng tiêu chí →
// tên ca nằm ở _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh. Vật được đo là bản luật do CHÍNH hàm ghép của gói phát ra
// trong lượt (`ghepLuat` của goi-dot.mjs: khuôn của gói + luật riêng do mã sinh) và sách hướng dẫn của gói. Kho thử do mã
// sinh: origin trần + bản clone (git thật), đợt dựng trong kho thử, chỉ `gh` là giả. Mỗi ca «-do» chạy CHÍNH hàm kiểm trên
// bản sao TRỌN `plugins/dispatch` bị tiêm, sau khi bản lành xanh, kiểm bước tiêm đã đổi tệp, và ghim thông điệp của đúng
// lỗi được tiêm. Bản gói ở gốc vòng lấy TRỌN thư mục qua `git archive` (luật bản base của kho). Trạng thái ký người viết
// ghép chuỗi để tệp ca không mang chuỗi ấy (lưới RT13).
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CFG_PHAT_LICH } from './loi/mau-thu.mjs';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..');
const GOI = path.join(KIT, 'plugins', 'dispatch');
const BAN_GOC = '907c91df4'; // đỉnh nhánh chính lúc mở vòng — bản gói «trước vòng» của phép so chiều im (AC-5)
const GS = 'local_giam_sat';
const DA_KY = ['signed', 'off'].join('-');
const LUAT_RIENG = '## Luật riêng của đợt thử\n\n1. Đợt thử không có luật riêng nào khác.\n';

const canDon = [];
after(() => {
  for (const d of canDon) fs.rmSync(d, { recursive: true, force: true });
});
const tam = (tienTo = 'kl-') => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), tienTo)));
  canDon.push(d);
  return d;
};
const NGAY = '2026-12-11T08:00:00Z';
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

// Bản sao TRỌN thư mục gói với các chỗ tiêm. Mỗi chỗ tiêm là [tệp, cũ, mới] (thay chuỗi) hoặc [tệp, hàm] (biến đổi
// cả tệp); ném khi chuỗi cần thay không có, và kiểm tệp đã đổi.
function banSao(...tiem) {
  const sao = path.join(tam('kl-goi-'), 'dispatch');
  fs.cpSync(GOI, sao, { recursive: true });
  for (const [tep, cu, moi] of tiem) {
    const p = path.join(sao, tep);
    const goc = fs.readFileSync(p, 'utf8');
    let sau;
    if (typeof cu === 'function') sau = cu(goc);
    else {
      if (!goc.includes(cu)) throw new Error(`bước tiêm không áp được vào ${tep}: ${cu.slice(0, 70)}`);
      sau = goc.replace(cu, moi);
    }
    if (sau === goc) throw new Error(`bước tiêm không đổi ${tep}`);
    fs.writeFileSync(p, sau);
  }
  return sao;
}

// Bản gói ở một commit, lấy TRỌN thư mục qua `git archive`; cache theo sha. Không lấy được → ném có tên, không xanh suông.
const banTheoSha = new Map();
function layBan(sha) {
  if (banTheoSha.has(sha)) return banTheoSha.get(sha);
  const d = tam('kl-cu-');
  let tar;
  try {
    tar = execFileSync('git', ['-C', KIT, 'archive', sha, 'plugins/dispatch'], { env: ENV, maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (e) {
    throw new Error(`không lấy được bản gói ở gốc vòng ${sha}: ${String(e.stderr ?? e.message).trim()}`);
  }
  execFileSync('tar', ['-x', '-C', d], { input: tar });
  banTheoSha.set(sha, path.join(d, 'plugins', 'dispatch'));
  return banTheoSha.get(sha);
}

// Bản luật do CHÍNH hàm ghép của gói phát ra: khuôn của gói + luật riêng do mã sinh.
async function banLuat(gocGoi) {
  const { ghepLuat } = await nap(gocGoi, 'goi-dot.mjs');
  const khuon = fs.readFileSync(path.join(gocGoi, 'scripts', 'mau', 'LUAT.md'), 'utf8');
  return { luat: ghepLuat(khuon, LUAT_RIENG), khuon };
}
const khoi = (text, ten) => {
  const m = new RegExp(`<!-- <<<${ten} -->\\n([\\s\\S]*?)\\n<!-- ${ten}>>> -->`).exec(text);
  return m ? m[1] : null;
};
// Mục `## <tiêu đề>` → thân (tới tiêu đề ## kế).
function cacMuc(text) {
  const muc = [];
  let cur = null;
  for (const dong of text.split('\n')) {
    const m = /^## (.+)$/.exec(dong);
    if (m) {
      cur = { ten: m[1].trim(), than: [] };
      muc.push(cur);
    } else if (cur) cur.than.push(dong);
  }
  // Thân gộp khoảng trắng: câu xuống dòng giữa chừng trong markdown vẫn là một câu.
  return muc.map((x) => ({ ten: x.ten, than: x.than.join('\n').trim().replace(/\s+/g, ' ') }));
}

// ── Cờ của lệnh gộp, rút từ mã ────────────────────────────────────────────────────────────────────────────────────────
// Trong khối `if (lenh === 'gop')` của dieu-phoi.mjs: `co[...] === true` / `co.x === true` là cờ chế độ (chọn lối); mọi
// `co[...]` / `co.x` khác là cờ đi kèm. Tập cờ lệnh gộp có đọc = hợp hai tập.
function coLenhGop(gocGoi) {
  const src = fs.readFileSync(path.join(gocGoi, 'scripts', 'dieu-phoi.mjs'), 'utf8');
  const dau = src.indexOf("if (lenh === 'gop') {");
  if (dau < 0) throw new Error('không tìm thấy khối lệnh gộp trong dieu-phoi.mjs');
  const sau = src.indexOf('if (lenh ===', dau + 10);
  const than = src.slice(dau, sau < 0 ? undefined : sau);
  const ten = (m) => `--${m[1] ?? m[2]}`;
  const cheDo = new Set([...than.matchAll(/co(?:\['([a-z-]+)'\]|\.([a-z]+)) === true/g)].map(ten));
  const tatCa = new Set([...than.matchAll(/co(?:\['([a-z-]+)'\]|\.([a-z]+))/g)].map(ten));
  if (cheDo.size === 0) throw new Error('không rút được cờ chế độ nào của lệnh gộp');
  return { cheDo, tatCa };
}

// Bảng lối gộp trong khối LUAT-LOI-GOP: mỗi hàng {loi, ai, lenh, khongUq, co: cờ chế độ của hàng}.
function bangLoiGop(luat, cheDo) {
  const k = khoi(luat, 'LUAT-LOI-GOP');
  if (k === null) return null;
  const hang = k.split('\n').filter((d) => /^\|/.test(d)).slice(2).map((d) => {
    const o = d.split('|').slice(1, -1).map((x) => x.trim());
    const coO = [...o[2].matchAll(/--[a-z][a-z-]*/g)].map((m) => m[0]);
    return { dong: d, loi: o[0], ai: o[1], lenh: o[2], khongUq: o[3], coTrongO: coO, co: coO.filter((c) => cheDo.has(c)) };
  });
  return { khoi: k, hang };
}

// ── AC-1 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function kiemLoiGop(gocGoi) {
  const loi = [];
  const { luat } = await banLuat(gocGoi);
  const { cheDo, tatCa } = coLenhGop(gocGoi);
  const b = bangLoiGop(luat, cheDo);
  if (!b) return ['bản luật không có khối LUAT-LOI-GOP'];
  for (const c of cheDo) {
    const n = b.hang.filter((h) => h.co.includes(c)).length;
    if (n === 0) loi.push(`lối ${c} chưa có hàng`);
    if (n > 1) loi.push(`lối ${c} có ${n} hàng`);
  }
  const khongCo = b.hang.filter((h) => h.co.length === 0).length;
  if (khongCo !== 1) loi.push(`bảng có ${khongCo} hàng không cờ chế độ — phải đúng một (lối của dãy)`);
  for (const h of b.hang) {
    if (h.co.length > 1) loi.push(`hàng «${h.loi}» mang ${h.co.length} cờ chế độ`);
    const la = h.coTrongO.filter((c) => !tatCa.has(c));
    if (la.length) loi.push(`ô Lệnh nêu cờ lệnh gộp không nhận: ${la.join(', ')}`);
  }
  const ngoai = luat.replace(b.khoi, '');
  for (const c of cheDo) if (ngoai.split('\n').some((d) => new RegExp(`${c}(?![a-z-])`).test(d))) loi.push(`${c} được nhắc ngoài bảng`);
  if (luat.includes('hai lệnh trên')) loi.push('bản luật còn câu cấm «hai lệnh trên»');
  return loi;
}

test('AC-1 bang-loi-gop', async () => {
  assert.deepEqual(await kiemLoiGop(GOI), []);
});

test('AC-1-do bo-hang', async () => {
  assert.deepEqual(await kiemLoiGop(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/mau/LUAT.md', (t) => t.split('\n').filter((d) => !(d.startsWith('|') && d.includes('--ngoai-hang'))).join('\n')]);
  const loi = await kiemLoiGop(sao);
  assert.ok(loi.includes('lối --ngoai-hang chưa có hàng'), `AC-1-do: ${loi.join(' | ')}`);
});

test('AC-1-do nhac-hai-cho', async () => {
  assert.deepEqual(await kiemLoiGop(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/mau/LUAT.md', '## Nhật ký', 'Giám sát gộp thay dãy bằng `gop <số PR> --theo-quyen`.\n\n## Nhật ký']);
  const loi = await kiemLoiGop(sao);
  assert.ok(loi.includes('--theo-quyen được nhắc ngoài bảng'), `AC-1-do: ${loi.join(' | ')}`);
});

test('AC-1-do ma-them-co', async () => {
  assert.deepEqual(await kiemLoiGop(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/dieu-phoi.mjs', "ngoaiHang: co['ngoai-hang'] === true });", "ngoaiHang: co['ngoai-hang'] === true, gopNhanh: co['gop-nhanh'] === true });"]);
  const loi = await kiemLoiGop(sao);
  assert.ok(loi.includes('lối --gop-nhanh chưa có hàng'), `AC-1-do: ${loi.join(' | ')}`);
});

test('AC-1-do o-lenh-co-la', async () => {
  assert.deepEqual(await kiemLoiGop(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/mau/LUAT.md', (t) => t.split('\n').map((d) => (d.startsWith('|') && d.includes('--ngoai-hang') ? d.replace('--phien', '--giam-sat') : d)).join('\n')]);
  const loi = await kiemLoiGop(sao);
  assert.ok(loi.includes('ô Lệnh nêu cờ lệnh gộp không nhận: --giam-sat'), `AC-1-do: ${loi.join(' | ')}`);
});

// ── Kho thử, đợt và gh giả ───────────────────────────────────────────────────────────────────────────────────────────
// Origin trần + bản clone ở nhánh main. `uyQuyen` = nội dung governance/delegation.yaml trên nhánh chính (null = không có).
function khoThu({ uyQuyen = null } = {}) {
  const goc = tam('kl-kho-');
  const origin = path.join(goc, 'origin.git');
  git(goc, 'init', '-q', '--bare', '-b', 'main', origin);
  const k = path.join(goc, 'kho');
  git(goc, 'clone', '-q', origin, k);
  git(k, 'checkout', '-q', '-b', 'main');
  ghi(k, 'README.md', 'kho thử\n');
  ghi(k, 'apps/web/a.ts', 'goc\n');
  chot(k, 'goc');
  if (uyQuyen !== null) {
    ghi(k, 'governance/delegation.yaml', uyQuyen);
    chot(k, 'ban uy quyen');
  }
  git(k, 'push', '-q', 'origin', 'main');
  return k;
}
const hopDong = (st) => `---\nslug: s\nstatus: ${st}\nrisk_tier: T2\n---\n\n# Hợp đồng\n`;
// Nhánh PR `feat` cắt từ main, đổi apps/web/a.ts, mang hồ sơ s đã ký trên đầu nhánh. Trả sha đầu nhánh.
function nhanhPr(k) {
  git(k, 'checkout', '-q', '-b', 'feat', 'main');
  ghi(k, 'apps/web/a.ts', 'feat\n');
  ghi(k, '_acceptance/s/contract.md', hopDong(DA_KY));
  chot(k, 'pr');
  git(k, 'push', '-q', 'origin', 'feat');
  const sha = git(k, 'rev-parse', 'HEAD');
  git(k, 'checkout', '-q', 'main');
  return sha;
}
// Đợt trong kho thử: dãy P1 có worktree là chính kho, giám sát GS, ô tự gộp `tuMerge`, khoá merge do `chuKhoa` giữ,
// dãy P1 có một đơn merge chờ (cho lệnh xếp thứ tự).
function dungDot(k, { tuMerge = true, chuKhoa = null } = {}) {
  const d = path.join(k, '.acceptance-runs', 'dot-kl');
  for (const t of ['khoa', 'xin', 'yeu-cau', 'tra-loi', 'cho-nguoi', 'tiep']) fs.mkdirSync(path.join(d, t), { recursive: true });
  fs.symlinkSync(d, path.join(k, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify({ ...CFG_PHAT_LICH, nhanh_chinh: 'main', goc_kho: k, gop_khong_chay_lai_ci: true }));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify({ dot: 'kl', day: [{ id: 'P1', worktree: k }], hang: [{ ma: 'A', slug: 's', day: 'P1', moc: '2026-12-12', uu_tien: 1, ranh_gioi: ['apps/**'] }] }));
  fs.writeFileSync(path.join(d, 'dieu-khien.json'), JSON.stringify({ pha: 'dang-chay', tu_merge: tuMerge, lich_su: [] }));
  fs.writeFileSync(path.join(d, 'vai.json'), JSON.stringify({ giam_sat: { phien: GS }, lich_su: [], day: [] }));
  fs.writeFileSync(path.join(d, 'xin', 'P1-merge.json'), JSON.stringify({ phien: 'P1', loai: 'merge', slug: 's', luc: '2026-12-11T09:00:00Z' }));
  if (chuKhoa) {
    fs.mkdirSync(path.join(d, 'khoa', 'merge'), { recursive: true });
    fs.writeFileSync(path.join(d, 'khoa', 'merge', 'chu.json'), JSON.stringify({ phien: chuKhoa, slug: 's', loai: 'merge', han_thue_den: '2099-01-01T00:00:00Z' }));
  }
  return fs.realpathSync(d);
}
const XANH = [{ __typename: 'CheckRun', name: 'gate', status: 'COMPLETED', conclusion: 'SUCCESS' }];
// PR 7 trên nhánh feat ở `sha`, CI xanh, sẵn sàng; ghi mọi lời gọi gh.
function ghGia(k, sha) {
  const io = {
    goi: [],
    chay: (cmd, args) => {
      if (cmd !== 'gh') return execFileSync(cmd, args, { cwd: k, env: ENV_GIT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      io.goi.push(args);
      if (args[0] === 'pr' && args[1] === 'view') return JSON.stringify({ number: 7, state: 'OPEN', isDraft: false, mergeable: 'MERGEABLE', headRefOid: sha, headRefName: 'feat', baseRefName: 'main', statusCheckRollup: XANH });
      if (args[0] === 'api') return 'committed\n';
      return args[0] === 'run' ? '[]' : '';
    },
  };
  return io;
}
const soGop = (io) => io.goi.filter((a) => a[0] === 'pr' && a[1] === 'merge').length;
const coKhoaMerge = (d) => fs.existsSync(path.join(d, 'khoa', 'merge', 'chu.json'));

// Năm lệnh của ma trận, chạy CHÍNH hàm của bản gói `gocGoi`. Lệnh ném → `nem` mang thông điệp, `ma` = 1 như dòng lệnh.
const LENH = ['day', 'ngoai-hang', 'xet', 'theo-quyen', 'thu-tu'];
async function chayO(gocGoi, { uyQuyen, lenh, tuMerge = true }) {
  const k = khoThu({ uyQuyen });
  const sha = nhanhPr(k);
  const d = dungDot(k, { tuMerge, chuKhoa: lenh === 'day' ? 'P1' : null });
  const io = ghGia(k, sha);
  try {
    if (lenh === 'thu-tu') {
      const { thuTuGop } = await nap(gocGoi, 'thu-tu-gop.mjs');
      const kq = thuTuGop(k, 'P1', { phien: GS });
      const tep = path.join(d, 'thu-tu-gop.json');
      return { ma: kq.duoc ? 0 : 1, ly_do: kq.ly_do, so_gop: 0, ghi_thu_tu: fs.existsSync(tep) ? JSON.parse(fs.readFileSync(tep, 'utf8')).thu_tu : null };
    }
    const { gop, maThoatGop } = await nap(gocGoi, 'gop.mjs');
    const o = { day: { slug: 's' }, 'ngoai-hang': { ngoaiHang: true, phien: GS }, xet: { slug: 's', xet: true }, 'theo-quyen': { theoQuyen: true, slug: 's', phien: GS } }[lenh];
    const kq = gop(k, '7', { io, ...o });
    return { ma: maThoatGop(kq), ly_do: kq.ly_do, so_gop: soGop(io) };
  } catch (e) {
    return { ma: 1, ly_do: `ném: ${e.message}`, so_gop: soGop(io) };
  }
}
const VI_UQ = /bản uỷ quyền|delegation\.yaml/;
const KHONG_TEP = 'kho không có governance/delegation.yaml';
const UQ_DU = 'version: 1\ndelegated: [merge, merge-order]\n';
// Ma trận viết trước: [loại kho][lệnh] → mã thoát và số lời gọi gộp mong đợi, cộng chuỗi lý do phải có (nếu có).
const MA_TRAN = {
  'chua-co': { day: [0, 1], 'ngoai-hang': [0, 1], xet: [0, 0], 'theo-quyen': [1, 0, KHONG_TEP], 'thu-tu': [1, 0, KHONG_TEP] },
  'co-du': { day: [0, 1], 'ngoai-hang': [0, 1], xet: [0, 0], 'theo-quyen': [0, 1], 'thu-tu': [0, 0] },
};
async function chayMaTran(gocGoi) {
  const kq = {};
  for (const loai of Object.keys(MA_TRAN)) {
    kq[loai] = {};
    for (const lenh of LENH) kq[loai][lenh] = await chayO(gocGoi, { uyQuyen: loai === 'chua-co' ? null : UQ_DU, lenh });
  }
  return kq;
}
function loiMaTran(kq) {
  const loi = [];
  for (const [loai, hang] of Object.entries(MA_TRAN)) {
    for (const [lenh, [ma, so, chua]] of Object.entries(hang)) {
      const r = kq[loai][lenh];
      if (r.ma !== ma) loi.push(`ô ${loai}/${lenh}: mã ${r.ma}, mong ${ma} — ${r.ly_do}`);
      if (r.so_gop !== so) loi.push(`ô ${loai}/${lenh}: ${r.so_gop} lời gọi gộp, mong ${so}`);
      if (chua && !r.ly_do.includes(chua)) loi.push(`ô ${loai}/${lenh}: lý do thiếu «${chua}» — ${r.ly_do}`);
      if (!chua && VI_UQ.test(r.ly_do)) loi.push(`ô ${loai}/${lenh}: lý do nêu bản uỷ quyền — ${r.ly_do}`);
    }
  }
  if (kq['co-du']['thu-tu'].ghi_thu_tu?.join(',') !== 'P1') loi.push(`ô co-du/thu-tu: tệp thứ tự không mang [P1] — ${JSON.stringify(kq['co-du']['thu-tu'].ghi_thu_tu)}`);
  return loi;
}

// ── AC-2 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
// Ô «Kho chưa có bản uỷ quyền» của từng hàng so với kết quả thật ở kho chưa có bản uỷ quyền.
const LENH_CUA_HANG = (h) => (h.co.length === 0 ? 'day' : { '--ngoai-hang': 'ngoai-hang', '--xet': 'xet', '--theo-quyen': 'theo-quyen' }[h.co[0]] ?? null);
async function kiemKhoChuaCo(gocGoi, kq = null) {
  const loi = [];
  const { luat } = await banLuat(gocGoi);
  const { cheDo } = coLenhGop(gocGoi);
  const b = bangLoiGop(luat, cheDo);
  if (!b) return ['bản luật không có khối LUAT-LOI-GOP'];
  const mt = kq ?? (await chayMaTran(gocGoi));
  loi.push(...loiMaTran(mt).filter((l) => l.startsWith('ô chua-co')));
  for (const h of b.hang) {
    const lenh = LENH_CUA_HANG(h);
    if (!lenh) continue;
    const r = mt['chua-co'][lenh];
    const chanViUq = r.ma !== 0 && VI_UQ.test(r.ly_do);
    const ten = h.co[0] ?? 'lối của dãy';
    if (/^chạy/.test(h.khongUq) && chanViUq) loi.push(`bảng ghi chạy mà mã chặn vì bản uỷ quyền: ${ten}`);
    if (/^chặn/.test(h.khongUq) && !chanViUq) loi.push(`bảng ghi chặn mà mã không chặn vì bản uỷ quyền: ${ten}`);
  }
  const doan = khoi(luat, 'LUAT-LOI-GOP') ?? '';
  const iDoan = doan.indexOf('**Kho chưa có bản uỷ quyền**');
  if (iDoan < 0) loi.push('bản luật thiếu đoạn «Kho chưa có bản uỷ quyền»');
  else {
    const than = doan.slice(iDoan);
    for (const can of ['thu-tu-gop', 'governance/delegation.yaml', 'ngoài hàng', 'dãy']) if (!than.includes(can)) loi.push(`đoạn «Kho chưa có bản uỷ quyền» thiếu «${can}»`);
  }
  return loi;
}

test('AC-2 kho-chua-co-ban-uy-quyen', async () => {
  assert.deepEqual(await kiemKhoChuaCo(GOI), []);
});

test('AC-2 doi-chung-co-ban-uy-quyen', async () => {
  const loi = loiMaTran(await chayMaTran(GOI)).filter((l) => l.startsWith('ô co-du'));
  assert.deepEqual(loi, []);
});

test('AC-2 o-tu-gop-tat', async () => {
  const loi = [];
  for (const lenh of ['day', 'ngoai-hang']) {
    const r = await chayO(GOI, { uyQuyen: null, lenh, tuMerge: false });
    if (r.ma === 0 || r.so_gop !== 0) loi.push(`ô tự gộp tắt mà ${lenh} vẫn gộp (mã ${r.ma}, ${r.so_gop} lời gọi)`);
    if (!r.ly_do.includes('tự gộp')) loi.push(`${lenh}: lý do không nêu tự gộp — ${r.ly_do}`);
  }
  const { luat } = await banLuat(GOI);
  if (!(khoi(luat, 'LUAT-LOI-GOP') ?? '').includes('ô tắt thì bấm gộp là của người')) loi.push('bản luật thiếu câu «ô tắt thì bấm gộp là của người»');
  assert.deepEqual(loi, []);
});

test('AC-2-do bang-noi-sai', async () => {
  const mt = await chayMaTran(GOI);
  assert.deepEqual(await kiemKhoChuaCo(GOI, mt), [], 'đối chứng dương');
  const sao = banSao(['scripts/mau/LUAT.md', (t) => t.split('\n').map((d) => (d.startsWith('|') && d.includes('--theo-quyen') ? d.replace(/\| chặn \|$/, '| chạy |') : d)).join('\n')]);
  const loi = await kiemKhoChuaCo(sao, mt);
  assert.ok(loi.includes('bảng ghi chạy mà mã chặn vì bản uỷ quyền: --theo-quyen'), `AC-2-do: ${loi.join(' | ')}`);
});

test('AC-2-do ma-doi-ban-uy-quyen', async () => {
  assert.deepEqual(await kiemKhoChuaCo(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', "if (uq.co && !uq.nhan.includes('merge'))", "if (!uq.nhan.includes('merge'))"]);
  const loi = await kiemKhoChuaCo(sao);
  assert.ok(loi.includes('bảng ghi chạy mà mã chặn vì bản uỷ quyền: --ngoai-hang'), `AC-2-do: ${loi.join(' | ')}`);
});

// ── AC-3 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const MUC_THU_TU = 'Thứ tự gộp khi tranh chấp';
const CAU_THU_TU = 'theo mốc của hàng, cùng mốc thì theo giờ xin';
async function kiemMucTrong(gocGoi) {
  const loi = [];
  const { luat, khuon } = await banLuat(gocGoi);
  const muc = cacMuc(khuon);
  let soTro = 0;
  for (const [, ten] of luat.matchAll(/«([^«»\n]{4,})»/g)) {
    const m = muc.find((x) => x.ten.startsWith(ten));
    if (!m) continue;
    soTro++;
    if (m.than === '') loi.push(`mục «${m.ten}» được trỏ tới mà trống`);
  }
  if (soTro === 0) loi.push('bản luật không có câu nào trỏ tới một mục bằng tên');
  const dongGop = luat.split('\n').findIndex((d) => d.startsWith('- Gộp (khi đợt cho tự gộp)'));
  const doanGop = dongGop < 0 ? '' : luat.split('\n').slice(dongGop, dongGop + 6).join('\n');
  if (!/4 =/.test(doanGop)) loi.push('không tìm thấy câu về mã thoát 4 của lệnh gộp');
  else if (!doanGop.includes(`«${MUC_THU_TU}»`)) loi.push(`câu về mã thoát 4 không trỏ «${MUC_THU_TU}»`);
  const than = muc.find((x) => x.ten === MUC_THU_TU)?.than ?? '';
  for (const can of ['khoá `merge`', 'thoát 4', CAU_THU_TU, 'vẫn của dãy']) if (!than.includes(can)) loi.push(`mục «${MUC_THU_TU}» thiếu «${can}»`);
  return [...new Set(loi)];
}

test('AC-3 khong-tro-muc-trong', async () => {
  assert.deepEqual(await kiemMucTrong(GOI), []);
});

test('AC-3-do muc-trong', async () => {
  assert.deepEqual(await kiemMucTrong(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/mau/LUAT.md', (t) => t.replace(new RegExp(`(## ${MUC_THU_TU}\\n)[\\s\\S]*?(\\n## )`), '$1$2')]);
  const loi = await kiemMucTrong(sao);
  assert.ok(loi.includes(`mục «${MUC_THU_TU}» được trỏ tới mà trống`), `AC-3-do: ${loi.join(' | ')}`);
});

// Bốn đơn merge do mã sinh, đưa vào theo thứ tự đảo: hai khác mốc, hai cùng mốc khác giờ xin.
const HANG_VIEC_THU = { hang: [{ slug: 'sa', moc: '2026-12-20' }, { slug: 'sb', moc: '2026-12-12' }, { slug: 'sc', moc: '2026-12-15' }] };
const DON_THU = [
  { phien: 'P4', loai: 'merge', slug: 'sc', luc: '2026-12-11T02:00:00Z' },
  { phien: 'P3', loai: 'merge', slug: 'sc', luc: '2026-12-11T01:30:00Z' },
  { phien: 'P2', loai: 'merge', slug: 'sb', luc: '2026-12-11T03:00:00Z' },
  { phien: 'P1', loai: 'merge', slug: 'sa', luc: '2026-12-11T01:00:00Z' },
];
async function kiemThuTu(gocGoi) {
  const { xepHang } = await nap(gocGoi, 'lich.mjs');
  const ra = xepHang(DON_THU, HANG_VIEC_THU).map((d) => d.phien).join(',');
  const loi = ra === 'P2,P3,P4,P1' ? [] : [`thứ tự mặc định của mã khác câu trong luật: ${ra}`];
  const { khuon } = await banLuat(gocGoi);
  if (!(cacMuc(khuon).find((x) => x.ten === MUC_THU_TU)?.than ?? '').includes(CAU_THU_TU)) loi.push(`mục «${MUC_THU_TU}» thiếu câu «${CAU_THU_TU}»`);
  return loi;
}

test('AC-3 thu-tu-mac-dinh', async () => {
  assert.deepEqual(await kiemThuTu(GOI), []);
});

test('AC-3-do thu-tu-doi', async () => {
  assert.deepEqual(await kiemThuTu(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/lich.mjs', 'ghimTruoc(d) ? 0 : 1, mocDon(d, hangViec), d.luc]', 'ghimTruoc(d) ? 0 : 1, d.luc]']);
  const loi = await kiemThuTu(sao);
  assert.ok(loi.some((l) => l.startsWith('thứ tự mặc định của mã khác câu trong luật')), `AC-3-do: ${loi.join(' | ')}`);
});

// Nhánh chính tiến sau base của PR và trùng tệp với PR → lối của dãy thoát 4; khoá merge của dãy phải còn.
async function kiemThoat4(gocGoi) {
  const loi = [];
  const k = khoThu();
  const sha = nhanhPr(k);
  ghi(k, 'apps/web/a.ts', 'main tien\n');
  chot(k, 'main tien');
  git(k, 'push', '-q', 'origin', 'main');
  const d = dungDot(k, { chuKhoa: 'P1' });
  const io = ghGia(k, sha);
  const { gop, maThoatGop } = await nap(gocGoi, 'gop.mjs');
  const kq = gop(k, '7', { io, slug: 's' });
  if (maThoatGop(kq) !== 4) loi.push(`lối của dãy không thoát 4 khi nhánh chính đã tiến (mã ${maThoatGop(kq)}): ${kq.ly_do}`);
  if (!kq.ly_do.includes('gộp nhánh chính vào nhánh')) loi.push(`lý do thoát 4 không nói gộp nhánh chính vào nhánh: ${kq.ly_do}`);
  if (soGop(io) !== 0) loi.push('thoát 4 mà vẫn gọi gộp');
  if (!coKhoaMerge(d)) loi.push('thoát 4 mà khoá merge không còn');
  const { khuon } = await banLuat(gocGoi);
  if (!(cacMuc(khuon).find((x) => x.ten === MUC_THU_TU)?.than ?? '').includes('vẫn của dãy')) loi.push(`mục «${MUC_THU_TU}» thiếu câu khoá merge vẫn của dãy`);
  return loi;
}

test('AC-3 thoat-4-giu-khoa', async () => {
  assert.deepEqual(await kiemThoat4(GOI), []);
});

test('AC-3-do nha-khoa-khi-thoat-4', async () => {
  assert.deepEqual(await kiemThoat4(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'const nhaMerge = gopNgay && chu?.phien === day;', 'const nhaMerge = chu?.phien === day;']);
  const loi = await kiemThoat4(sao);
  assert.ok(loi.includes('thoát 4 mà khoá merge không còn'), `AC-3-do: ${loi.join(' | ')}`);
});

// ── AC-4 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function kiemBaBuoc(gocGoi) {
  const loi = [];
  const { luat } = await banLuat(gocGoi);
  const a = khoi(luat, 'BAT-KHOA-BA-BUOC');
  const b = khoi(fs.readFileSync(path.join(gocGoi, 'README.md'), 'utf8'), 'BAT-KHOA-BA-BUOC');
  if (a === null) return ['bản luật thiếu khối BAT-KHOA-BA-BUOC'];
  if (b === null) return ['sách hướng dẫn thiếu khối BAT-KHOA-BA-BUOC'];
  if (a !== b) loi.push('hai bản của đoạn ba bước lệch nhau');
  const buoc = [];
  for (const d of a.split('\n')) {
    if (/^\d+\. /.test(d)) buoc.push(d);
    else if (buoc.length && /^ {3}\S/.test(d)) buoc[buoc.length - 1] += ` ${d.trim()}`;
  }
  if (buoc.length !== 3) loi.push(`đoạn ba bước có ${buoc.length} bước đánh số`);
  else {
    if (!(buoc[0].includes('lõi') && buoc[0].includes('`chay`'))) loi.push('bước 1 không phải nâng lõi');
    if (!(buoc[1].includes('Mở lại') && buoc[1].includes('30 phút'))) loi.push('bước 2 không phải mở lại phiên dãy và lịch 30 phút');
    if (!buoc[2].includes('dieu-phoi.config.json')) loi.push('bước 3 không phải thêm khoá vào dieu-phoi.config.json');
  }
  if (!a.includes('Làm ngược')) loi.push('đoạn ba bước thiếu câu «Làm ngược»');
  if (!a.includes('lời dặn')) loi.push('đoạn ba bước không nói bước hai là lời dặn');
  return loi;
}

test('AC-4 ba-buoc-hai-tep', async () => {
  assert.deepEqual(await kiemBaBuoc(GOI), []);
});

// Đảo dòng bước 1 và bước 3 (kể cả dòng nối) trong khối của một tệp.
const daoBuoc = (t) => t.replace(/(<!-- <<<BAT-KHOA-BA-BUOC -->\n[\s\S]*?)(1\. [\s\S]*?)(2\. [\s\S]*?)(3\. [\s\S]*?\n)(?=\S)/, (_, dau, b1, b2, b3) => `${dau}${b3.replace(/^3\./, '1.')}${b2}${b1.replace(/^1\./, '3.').replace(/\n?$/, '\n')}`);

test('AC-4-do dao-buoc', async () => {
  assert.deepEqual(await kiemBaBuoc(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/mau/LUAT.md', daoBuoc], ['README.md', daoBuoc]);
  const loi = await kiemBaBuoc(sao);
  assert.ok(loi.includes('bước 1 không phải nâng lõi'), `AC-4-do: ${loi.join(' | ')}`);
});

test('AC-4-do hai-ban-lech', async () => {
  assert.deepEqual(await kiemBaBuoc(GOI), [], 'đối chứng dương');
  const sao = banSao(['README.md', (t) => t.replace(/(<!-- <<<BAT-KHOA-BA-BUOC -->[\s\S]*?)Làm ngược/, '$1Làm sai thứ tự')]);
  const loi = await kiemBaBuoc(sao);
  assert.ok(loi.includes('hai bản của đoạn ba bước lệch nhau'), `AC-4-do: ${loi.join(' | ')}`);
});

async function kiemKhoaLa(gocGoi) {
  const { kiemCauHinh } = await nap(gocGoi, 'hinh-dang.mjs');
  const hop = { ...CFG_PHAT_LICH, nhanh_chinh: 'main' };
  try {
    kiemCauHinh(hop);
  } catch (e) {
    return [`cấu hình hợp lệ bị từ chối (hạ tầng ca): ${e.message}`];
  }
  try {
    kiemCauHinh({ ...hop, khoa_cua_ban_moi: true });
  } catch (e) {
    return e.message.includes('khoá lạ') ? [] : [`bộ đọc ném nhưng không nói khoá lạ: ${e.message}`];
  }
  return ['tiền đề đã đổi: bộ đọc cấu hình nhận khoá lạ'];
}

test('AC-4 tien-de-khoa-la', async () => {
  assert.deepEqual(await kiemKhoaLa(GOI), []);
});

test('AC-4-do tien-de-doi', async () => {
  assert.deepEqual(await kiemKhoaLa(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/hinh-dang.mjs', 'if (la.length > 0) throw', 'if (false) throw']);
  const loi = await kiemKhoaLa(sao);
  assert.ok(loi.includes('tiền đề đã đổi: bộ đọc cấu hình nhận khoá lạ'), `AC-4-do: ${loi.join(' | ')}`);
});

// Đợt có lõi cũ (bản gốc vòng, số bản giả, một tệp đánh dấu); chạy CHÍNH bước chép lõi mà lệnh `chay` của bản gói đang
// chấm dùng; lõi phải là của gói đang chấm.
async function kiemChayNangLoi(gocGoi) {
  const loi = [];
  const thuMuc = tam('kl-dot-');
  const dichLoi = path.join(thuMuc, 'loi');
  const cu = path.join(layBan(BAN_GOC), 'scripts');
  fs.mkdirSync(dichLoi);
  for (const f of fs.readdirSync(cu).filter((x) => x.endsWith('.mjs'))) fs.copyFileSync(path.join(cu, f), path.join(dichLoi, f));
  fs.writeFileSync(path.join(dichLoi, 'PHIEN-BAN.json'), JSON.stringify({ phien_ban: '0.0.0-gia' }));
  fs.writeFileSync(path.join(dichLoi, 'danh-dau-loi-cu.txt'), 'lõi cũ\n');
  const { chepLoi } = await nap(gocGoi, 'dieu-phoi.mjs');
  chepLoi(thuMuc);
  const phienBan = JSON.parse(fs.readFileSync(path.join(gocGoi, '.claude-plugin', 'plugin.json'), 'utf8')).version;
  const ghiNhan = JSON.parse(fs.readFileSync(path.join(dichLoi, 'PHIEN-BAN.json'), 'utf8')).phien_ban;
  const nang = ghiNhan === phienBan && !fs.existsSync(path.join(dichLoi, 'danh-dau-loi-cu.txt')) && fs.readFileSync(path.join(dichLoi, 'hinh-dang.mjs'), 'utf8') === fs.readFileSync(path.join(gocGoi, 'scripts', 'hinh-dang.mjs'), 'utf8');
  if (!nang) loi.push('lệnh chay không nâng lõi');
  return loi;
}

test('AC-4 chay-nang-loi', async () => {
  assert.deepEqual(await kiemChayNangLoi(GOI), []);
});

test('AC-4-do chay-giu-loi-cu', async () => {
  assert.deepEqual(await kiemChayNangLoi(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/dieu-phoi.mjs', 'if (fs.existsSync(dich) && fs.realpathSync(dich) === fs.realpathSync(DAY)) return dich;', 'if (fs.existsSync(dich)) return dich;']);
  const loi = await kiemChayNangLoi(sao);
  assert.ok(loi.includes('lệnh chay không nâng lõi'), `AC-4-do: ${loi.join(' | ')}`);
});

// ── AC-5 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
// Mười ô của ma trận AC-2: bản gói đang chấm và bản gốc vòng cho cùng mã và cùng lý do; bản gốc vòng phải ra đúng ma trận.
const TEN_O = { day: 'lối của dãy', 'ngoai-hang': '--ngoai-hang', xet: '--xet', 'theo-quyen': '--theo-quyen', 'thu-tu': 'thu-tu-gop' };
async function kiemChieuIm(gocGoi) {
  const loi = [];
  const goc = await chayMaTran(layBan(BAN_GOC));
  const hongGoc = loiMaTran(goc);
  if (hongGoc.length) throw new Error(`bản gốc vòng không ra đúng ma trận (hạ tầng ca): ${hongGoc.join(' | ')}`);
  const moi = await chayMaTran(gocGoi);
  for (const loai of Object.keys(MA_TRAN)) {
    for (const lenh of LENH) {
      const [a, b] = [goc[loai][lenh], moi[loai][lenh]];
      if (a.ma !== b.ma || a.ly_do !== b.ly_do || a.so_gop !== b.so_gop) loi.push(`lối ${TEN_O[lenh]} khác bản gốc vòng`);
    }
  }
  return [...new Set(loi)];
}

test('AC-5 chieu-im', async () => {
  assert.deepEqual(await kiemChieuIm(GOI), []);
});

test('AC-5-do ma-doi-ly-do', async () => {
  assert.deepEqual(await kiemChieuIm(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'chanQuyen(`bản uỷ quyền không nhận quyền merge — ${uq.loi ?? (uq.co', 'chanQuyen(`bản uỷ quyền chưa nhận quyền merge — ${uq.loi ?? (uq.co']);
  const loi = await kiemChieuIm(sao);
  assert.ok(loi.includes('lối --theo-quyen khác bản gốc vòng'), `AC-5-do: ${loi.join(' | ')}`);
});
