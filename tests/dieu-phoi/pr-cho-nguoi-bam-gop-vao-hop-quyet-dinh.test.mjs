// Ca đo của hồ sơ pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh (NM8 — PR chờ người bấm gộp tự vào hộp quyết định của đợt).
// Tên ca mở đầu bằng mã tiêu chí («AC-1 …» đo AC-1); bảng tiêu chí → tên ca ở
// _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh.
// Kho thử do mã sinh trong lượt: origin trần + bản clone (git thật, ngày commit cố định), nhánh PR `feat` (PR 7) là commit
// thật và bản clone đứng trên nhánh ấy — nó vừa là gốc kho vừa là worktree của dãy P1, nên hồ sơ trên đĩa quyết tiến độ
// của hàng `s`. Đợt dựng trong kho thử (hang-viec.json, cấu hình, pha cho tự gộp, vai giám sát). Chỉ `gh` là giả: nó ghi
// mọi lời gọi và trả trạng thái PR, bảng kiểm, danh sách PR theo nhánh của từng ca. Nhịp là `motNhip` thật với đồng hồ giả
// (cả `io.nowMs` lẫn `Date`), số đo máy giả của `taoIo`. Bộ lọc vùng cấm là `tepChamVungCam` của gói (không chép danh sách
// tay). Mỗi ca «-do» chạy CHÍNH hàm kiểm trên bản lành (phải xanh) rồi trên bản sao trọn gói bị tiêm đúng một chỗ
// (`banSaoTiem` kiểm bước tiêm đã đổi tệp), và ghim thông điệp của đúng lỗi được tiêm. Bản gói gốc vòng lấy TRỌN thư mục
// qua `git archive` (luật bản base của kho). Mọi đường dẫn suy từ vị trí tệp này.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CFG_PHAT_LICH } from './loi/mau-thu.mjs';
import { GB, GOI, banSaoTiem, hangMoi, inMaTran, nap, taoIo } from './loi/suc-khoe-chung.mjs';
import { DA_THONG } from '../../plugins/dispatch/scripts/phat-lich.mjs';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..');
const AG = path.join(KIT, 'plugins', 'acceptance-gate');
const BAN_GOC = '66677ab6bf6c084e3d4ab75491bfdbd37961ebbd'; // gốc vòng — bản gói «trước vòng» của AC-6, AC-7, AC-8
const GS = 'local_giam_sat';
// Trạng thái «người đã ký» lấy từ chính danh sách đã-thông của bộ phát lịch — một nguồn với bên đọc.
const DA_KY = DA_THONG[0];
const GOP_DUOC = ['moi-nhat', 'khong-trung'];
const T = Date.parse('2026-12-11T09:00:00Z');
const P = 60 * 1000;

const canDon = [];
after(() => {
  for (const d of canDon) fs.rmSync(d, { recursive: true, force: true });
});
const tamD = (tienTo = 'nm8-') => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), tienTo)));
  canDon.push(d);
  return d;
};
const NGAY = '2026-12-11T08:00:00Z';
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT' && k !== 'DIEU_PHOI_NOW_MS'));
const ENV_GIT = { ...ENV, GIT_AUTHOR_DATE: NGAY, GIT_COMMITTER_DATE: NGAY, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
const git = (cwd, ...a) => execFileSync('git', ['-c', 'commit.gpgsign=false', ...a], { cwd, env: ENV_GIT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const chayThat = (k) => (cmd, args) => execFileSync(cmd, args, { cwd: k, env: ENV_GIT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const ghi = (goc, tep, noi) => {
  fs.mkdirSync(path.dirname(path.join(goc, tep)), { recursive: true });
  fs.writeFileSync(path.join(goc, tep), noi);
};
const chot = (k, msg) => {
  git(k, 'add', '-A');
  git(k, 'commit', '-q', '-m', msg);
};
const hong = (cau) => Object.assign(new Error(cau), { stderr: `${cau}\n` });

// Bản gói gốc vòng: TRỌN thư mục qua git archive.
const banTheoSha = new Map();
function layBan(sha) {
  if (!banTheoSha.has(sha)) {
    const d = tamD('nm8-goc-');
    const tar = execFileSync('git', ['-C', KIT, 'archive', sha, 'plugins/dispatch'], { env: ENV, maxBuffer: 64 * 1024 * 1024 });
    execFileSync('tar', ['-x', '-C', d], { input: tar });
    banTheoSha.set(sha, path.join(d, 'plugins', 'dispatch'));
  }
  return banTheoSha.get(sha);
}

// ── Kho thử ─────────────────────────────────────────────────────────────────────────────────────────────────────────
// Origin trần + bản clone. Nhánh chính mang bản uỷ quyền nhận merge (cho lối theo quyền). Nhánh `feat` (PR 7) đổi `tep` và
// mang hồ sơ `s` — đã ký, hay `approved` khi `ky` sai. Bản clone đứng trên `feat`: nó là worktree của dãy P1.
const UQ = 'version: 1\ndelegated: [merge]\n';
const hopDong = (st) => `---\nslug: s\nstatus: ${st}\nrisk_tier: T2\n---\n\n# Hợp đồng\n`;
const TEP_AC1 = { '.github/workflows/gate.yml': 'gate\n', 'governance/delegation.yaml': `${UQ}# PR đổi\n` };
const CAM_AC1 = ['.github/workflows/gate.yml', 'governance/delegation.yaml'];
const TEP_LUAT = { 'PRODUCT-INVARIANTS.md': 'luật sản phẩm\n' };
function khoThu({ tep = TEP_LUAT, ky = true } = {}) {
  const goc = tamD('nm8-kho-');
  const origin = path.join(goc, 'origin.git');
  git(goc, 'init', '-q', '--bare', '-b', 'main', origin);
  const k = path.join(goc, 'kho');
  git(goc, 'clone', '-q', origin, k);
  git(k, 'checkout', '-q', '-b', 'main');
  ghi(k, 'README.md', 'kho thử\n');
  ghi(k, 'governance/delegation.yaml', UQ);
  ghi(k, '.gitignore', '.acceptance-runs/\n');
  ghi(k, 'src/a.js', 'a\n');
  chot(k, 'goc');
  git(k, 'push', '-q', 'origin', 'main');
  git(k, 'checkout', '-q', '-b', 'feat');
  for (const [p, nd] of Object.entries(tep)) ghi(k, p, nd);
  ghi(k, '_acceptance/s/contract.md', hopDong(ky ? DA_KY : 'approved'));
  chot(k, 'pr 7');
  git(k, 'push', '-q', 'origin', 'feat');
  return { k, dau: () => git(k, 'rev-parse', 'HEAD') };
}
// Nhánh chính tiến một commit (`tep`), rồi nhánh PR gộp nhánh chính vào và đẩy lên — đầu PR mới là commit gộp.
function mainTien(k, tep) {
  git(k, 'checkout', '-q', 'main');
  for (const [p, nd] of Object.entries(tep)) ghi(k, p, nd);
  chot(k, 'main tien');
  git(k, 'push', '-q', 'origin', 'main');
  git(k, 'checkout', '-q', 'feat');
  git(k, 'merge', '-q', '--no-edit', 'main');
  git(k, 'push', '-q', 'origin', 'feat');
}
// Commit không có cha nào chung với nhánh chính (PR «không có merge-base»).
function commitMoCoi(k) {
  const g = (args, input) => execFileSync('git', args, { cwd: k, env: ENV_GIT, encoding: 'utf8', input, stdio: ['pipe', 'pipe', 'pipe'] }).trim();
  const blob = g(['hash-object', '-w', '--stdin'], 'luật mồ côi\n');
  const cay = g(['mktree'], `100644 blob ${blob}\tPRODUCT-INVARIANTS.md\n`);
  return g(['commit-tree', cay, '-m', 'mo coi']);
}

// Đợt dựng tay trong kho thử (dựng lại từ đầu mỗi lần gọi): dãy P1 có worktree là chính kho, giám sát GS, ô tự gộp bật,
// khoá merge do `chuKhoa` giữ (null = không ai). `tuGop` false → đợt tắt tự gộp.
process.env.DIEU_PHOI_MAY_DIR = tamD('nm8-may-');
function dungDot(k, { chuKhoa = null, tuGop = true } = {}) {
  const goc = path.join(k, '.acceptance-runs');
  fs.rmSync(goc, { recursive: true, force: true });
  const d = path.join(goc, 'dot-nm8');
  for (const t of ['khoa', 'xin', 'yeu-cau', 'tra-loi', 'cho-nguoi', 'tiep']) fs.mkdirSync(path.join(d, t), { recursive: true });
  fs.symlinkSync(d, path.join(goc, 'dieu-phoi-hien-tai'));
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify({ ...CFG_PHAT_LICH, nhanh_chinh: 'main', goc_kho: k }));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify({ dot: 'nm8', day: [{ id: 'P1', worktree: k }], hang: [{ ma: 'A', slug: 's', day: 'P1', moc: '2026-12-12', uu_tien: 1, ranh_gioi: ['src/**'] }] }));
  fs.writeFileSync(path.join(d, 'dieu-khien.json'), JSON.stringify({ pha: 'dang-chay', tu_merge: tuGop, lich_su: [] }));
  fs.writeFileSync(path.join(d, 'vai.json'), JSON.stringify({ giam_sat: { phien: GS }, lich_su: [], day: [] }));
  if (chuKhoa) {
    fs.mkdirSync(path.join(d, 'khoa', 'merge'), { recursive: true });
    fs.writeFileSync(path.join(d, 'khoa', 'merge', 'chu.json'), JSON.stringify({ phien: chuKhoa, slug: 's', loai: 'merge', han_thue_den: '2099-01-01T00:00:00Z' }));
  }
  return fs.realpathSync(d);
}

// ── `gh` giả ────────────────────────────────────────────────────────────────────────────────────────────────────────
// `st` sống: ca đổi trường giữa các lần gọi. `view`/`list` thay câu trả lời của `gh pr view` / `gh pr list --head`.
// `gh pr list --head` trả ĐÚNG các trường lời gọi xin ở `--json` (như gh thật): bên gọi quên xin `statusCheckRollup` thì
// không nhận bảng kiểm nào. `nhap` → PR nháp.
const XANH = [{ __typename: 'CheckRun', name: 'gate', status: 'COMPLETED', conclusion: 'SUCCESS' }];
const DO = [{ __typename: 'CheckRun', name: 'gate', status: 'COMPLETED', conclusion: 'FAILURE' }];
function ghGia(them) {
  const st = { state: 'OPEN', rollup: XANH, ten: 'feat', view: null, list: null, nhap: false, ...them };
  const goi = [];
  const gh = (args) => {
    goi.push(args);
    const [a, b] = args;
    if (a === 'pr' && b === 'view') {
      if (Number(args[2]) !== 7) throw hong(`gh giả: không có PR #${args[2]}`);
      if (st.view) return st.view(args);
      return JSON.stringify({ number: 7, state: st.state, isDraft: st.nhap === true, mergeable: 'MERGEABLE', headRefOid: st.sha, headRefName: st.ten, baseRefName: 'main', statusCheckRollup: st.rollup });
    }
    if (a === 'pr' && b === 'list' && args.includes('--head')) {
      if (st.list) return st.list(args);
      const truong = String(args[args.indexOf('--json') + 1] ?? '').split(',');
      const ds = st.state === 'OPEN' && args[args.indexOf('--head') + 1] === st.ten ? [{ number: 7, headRefOid: st.sha, statusCheckRollup: st.rollup }] : [];
      return JSON.stringify(ds.map((p) => Object.fromEntries(truong.filter((t) => t in p).map((t) => [t, p[t]]))));
    }
    if (a === 'pr' && b === 'list') return '[]';
    if (a === 'run' && b === 'list') return '[]';
    if (a === 'api') return 'committed\n';
    return '';
  };
  return { st, goi, gh, git: [] };
}
const goiGop = (g) => g.goi.filter((a) => a[0] === 'pr' && a[1] === 'merge');
const goiList = (g) => g.goi.filter((a) => a[0] === 'pr' && a[1] === 'list');
const goiListHead = (g) => goiList(g).filter((a) => a.includes('--head'));
const lenhCua = (sha) => `gh pr merge 7 --merge --match-head-commit ${sha}`;

// ── Lệnh gộp và nhịp ────────────────────────────────────────────────────────────────────────────────────────────────
const DATE_THAT = globalThis.Date;
async function voiGio(ms, fn) {
  class DateGia extends DATE_THAT {
    constructor(...a) {
      if (a.length) super(...a);
      else super(ms);
    }
    static now() {
      return ms;
    }
  }
  globalThis.Date = DateGia;
  try {
    return await fn();
  } finally {
    globalThis.Date = DATE_THAT;
  }
}
const ioGop = (k, g) => ({ chay: (cmd, args) => (cmd === 'gh' ? g.gh(args) : chayThat(k)(cmd, args)) });
function ioNhip(k, g, ms) {
  const goc = taoIo({ now: ms, apLuc: 1, muc: 50, ram: 100 * GB, swapTongM: 1024, swapDungM: 0, swapins: 0 });
  return {
    nowMs: () => ms,
    chay: (cmd, args) => (cmd === 'gh' ? g.gh(args) : cmd === 'git' ? (g.git.push(args), chayThat(k)(cmd, args)) : goc.chay(cmd, args)),
  };
}
// Một nhịp của bộ phát lịch của gói `goi`. Trả lỗi nếu nhịp ném, null nếu không.
async function nhip(goi, dot, k, g, ms) {
  const { motNhip } = await nap(goi, 'phat-lich.mjs');
  try {
    await voiGio(ms, () => motNhip(dot, ioNhip(k, g, ms)));
    return null;
  } catch (e) {
    return e;
  }
}
async function gopL(goi, k, g, opts, ms = T) {
  const { gop, maThoatGop } = await nap(goi, 'gop.mjs');
  try {
    const kq = await voiGio(ms, () => gop(k, '7', { io: ioGop(k, g), ...opts }));
    return { kq, ma: maThoatGop(kq), nem: null };
  } catch (e) {
    return { kq: {}, ma: null, nem: e.message };
  }
}
const LOI_GOP = {
  'theo-quyen': { opts: { theoQuyen: true, slug: 's', phien: GS }, hang: 's', nguon: 'gop-theo-quyen' },
  'ngoai-hang': { opts: { ngoaiHang: true, phien: GS }, hang: null, nguon: 'gop-ngoai-hang' },
};
const QUYEN = LOI_GOP['theo-quyen'].opts;

// ── Đọc thư mục đợt ─────────────────────────────────────────────────────────────────────────────────────────────────
const mucCua = (dot) => {
  const d = path.join(dot, 'cho-nguoi');
  return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => /^gop-.*\.json$/.test(f)).sort() : [];
};
const tepMuc = (dot) => path.join(dot, 'cho-nguoi', 'gop-7.json');
const tho = (dot) => (fs.existsSync(tepMuc(dot)) ? fs.readFileSync(tepMuc(dot), 'utf8') : null);
const docMuc = (dot) => (tho(dot) === null ? null : JSON.parse(tho(dot)));
const ttTho = (dot) => (fs.existsSync(path.join(dot, 'trang-thai.json')) ? fs.readFileSync(path.join(dot, 'trang-thai.json'), 'utf8') : null);
const ttCua = (dot) => (ttTho(dot) === null ? null : JSON.parse(ttTho(dot)));
const skTho = (dot) => (fs.existsSync(path.join(dot, 'su-kien.jsonl')) ? fs.readFileSync(path.join(dot, 'su-kien.jsonl'), 'utf8') : '');
const suKienCho = (dot) => skTho(dot).split('\n').filter(Boolean).map((d) => JSON.parse(d)).filter((e) => e.loai === 'cho-nguoi' && e.phien === 'PR #7');
const coTrenBang = (dot) => (ttCua(dot)?.cho_nguoi ?? []).some((c) => c.phien === 'PR #7' || String(c.tin ?? '').includes('PR #7'));
// Bỏ dấu giờ (ISO) và đường thư mục đợt của từng bản sao, để hai bản của cùng đợt so được từng byte phần còn lại.
const chuanHoa = (text, thuMuc) => String(text ?? '').split(thuMuc).join('<dot>').replace(/\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z/g, '<gio>');

function kiemMuc(m, { sha, tepCam, hang, nguon }) {
  const loi = [];
  if (!m) return ['không có tệp mục'];
  const lenh = lenhCua(sha);
  for (const [khoa, v] of Object.entries({ phien: 'PR #7', loai: 'bam-gop', pr: 7, sha, lenh, hang, nguon })) {
    if (m[khoa] !== v) loi.push(`mục: ${khoa} = ${JSON.stringify(m[khoa])}, chờ ${JSON.stringify(v)}`);
  }
  if (JSON.stringify(m.tep_cam) !== JSON.stringify(tepCam)) loi.push(`mục: tep_cam = ${JSON.stringify(m.tep_cam)}, chờ ${JSON.stringify(tepCam)}`);
  const tin = String(m.tin ?? '');
  if (![`PR #7`, ...tepCam, lenh].every((x) => tin.includes(x))) loi.push(`mục: tin thiếu số PR, tệp vùng cấm hay lệnh: ${tin}`);
  if (typeof m.luc !== 'string' || Number.isNaN(Date.parse(m.luc))) loi.push(`mục: luc không phải giờ: ${m.luc}`);
  return loi;
}

// ── AC-1 — lệnh gộp chặn vì vùng cấm thì ghi đúng một mục ──────────────────────────────────────────────────────────────
const KHONG_MUC = 'lệnh gộp trả bấm gộp là của người mà hộp quyết định không có mục';
async function kiemGhiMuc(goi, lv) {
  const { k, dau } = khoThu({ tep: TEP_AC1 });
  const dot = dungDot(k);
  const sha = dau();
  const g = ghGia({ sha });
  const { kq, ma, nem } = await gopL(goi, k, g, LOI_GOP[lv].opts);
  if (nem) return [`[${lv}] ném: ${nem}`];
  const loi = [];
  if (kq.duong !== 'chan' || ma !== 1 || !String(kq.ly_do).includes('bấm gộp là của người')) loi.push(`[${lv}] hạ tầng ca: lệnh không trả câu chặn vùng cấm: ${kq.duong} mã ${ma} — ${kq.ly_do}`);
  if (goiGop(g).length) loi.push(`[${lv}] có ${goiGop(g).length} lời gọi gh pr merge`);
  const ds = mucCua(dot);
  if (!ds.length) return [...loi, `[${lv}] ${KHONG_MUC}`];
  if (JSON.stringify(ds) !== JSON.stringify(['gop-7.json'])) loi.push(`[${lv}] tệp mục: ${ds.join(', ')}`);
  loi.push(...kiemMuc(docMuc(dot), { sha, tepCam: CAM_AC1, hang: LOI_GOP[lv].hang, nguon: LOI_GOP[lv].nguon }).map((l) => `[${lv}] ${l}`));
  return loi;
}
test('AC-1 theo-quyen', async () => {
  assert.deepEqual(await kiemGhiMuc(GOI, 'theo-quyen'), []);
});
test('AC-1 ngoai-hang', async () => {
  assert.deepEqual(await kiemGhiMuc(GOI, 'ngoai-hang'), []);
});
test('AC-1-do khong-ghi-muc', async () => {
  for (const lv of Object.keys(LOI_GOP)) assert.deepEqual(await kiemGhiMuc(GOI, lv), [], `đối chứng dương [${lv}]`);
  const sao = banSaoTiem([['gop.mjs', 'ghiMucBamGop(thuMuc, { pr, sha: kq.sha, tepCam, hang, nguon });', '']]);
  for (const lv of Object.keys(LOI_GOP)) {
    const loi = await kiemGhiMuc(sao, lv);
    assert.ok(loi.includes(`[${lv}] ${KHONG_MUC}`), `AC-1-do [${lv}]: ${loi.join(' | ')}`);
  }
  console.log(`  AC-1-do: ${KHONG_MUC} (cả hai lối)`);
});

// ── AC-2 — ghi lại cùng đầu, đầu mới, một sự kiện ──────────────────────────────────────────────────────────────────────
// Kịch bản: lệnh gộp theo quyền ghi (T) → nhịp (T+1′) → ghi lại cùng đầu (T+2′) → nhánh nhận commit mới, ghi ở đầu mới
// (T+3′) → hai nhịp (T+4′, T+5′). Nhịp xen giữa các lần ghi để một `luc` mới ở lần ghi sau thành sự kiện thứ hai.
const SU_KIEN_HAI = 'ghi lại mục mà sự kiện chờ người bắn lần hai';
async function kichBanGhiLai(goi) {
  const ra = { 'ghi-lai': [], 'dau-moi': [], 'mot-su-kien': [] };
  const { k, dau } = khoThu({ tep: TEP_AC1 });
  const dot = dungDot(k);
  const x = dau();
  const g = ghGia({ sha: x });
  const r1 = await gopL(goi, k, g, QUYEN, T);
  const b1 = tho(dot);
  if (r1.nem || b1 === null) {
    for (const v of Object.values(ra)) v.push(`lần ghi đầu không có mục (${r1.nem ?? r1.kq.ly_do})`);
    return ra;
  }
  const luc1 = docMuc(dot).luc;
  let e = await nhip(goi, dot, k, g, T + P);
  if (e) ra['mot-su-kien'].push(`nhịp 1 ném: ${e.message}`);
  const r2 = await gopL(goi, k, g, QUYEN, T + 2 * P);
  if (r2.nem) ra['ghi-lai'].push(`lần ghi lại ném: ${r2.nem}`);
  if (mucCua(dot).length !== 1) ra['ghi-lai'].push(`ghi lại cùng đầu: ${mucCua(dot).length} tệp mục`);
  if (tho(dot) !== b1) ra['ghi-lai'].push('ghi lại cùng đầu mà tệp mục đổi byte');
  ghi(k, 'src/them.js', 'thêm\n');
  chot(k, 'them');
  git(k, 'push', '-q', 'origin', 'feat');
  const y = dau();
  g.st.sha = y;
  const r3 = await gopL(goi, k, g, QUYEN, T + 3 * P);
  if (r3.nem) ra['dau-moi'].push(`lần ghi đầu mới ném: ${r3.nem}`);
  const m = docMuc(dot);
  if (mucCua(dot).length !== 1) ra['dau-moi'].push(`đầu mới: ${mucCua(dot).length} tệp mục`);
  if (m?.sha !== y || m?.lenh !== lenhCua(y)) ra['dau-moi'].push(`đầu PR mới mà mục giữ sha ${m?.sha} · lệnh ${m?.lenh}`);
  if (m?.luc !== luc1) ra['dau-moi'].push(`luc đổi: ${m?.luc} ≠ lần ghi đầu ${luc1}`);
  for (const t of [T + 4 * P, T + 5 * P]) {
    e = await nhip(goi, dot, k, g, t);
    if (e) ra['mot-su-kien'].push(`nhịp ném: ${e.message}`);
  }
  const sk = suKienCho(dot);
  if (sk.length > 1) ra['mot-su-kien'].push(SU_KIEN_HAI);
  else if (sk.length === 0) ra['mot-su-kien'].push('không có sự kiện cho-nguoi mang PR #7');
  return ra;
}
let kbGoi = null;
const kbLanh = () => (kbGoi ??= kichBanGhiLai(GOI));
test('AC-2 ghi-lai', async () => {
  assert.deepEqual((await kbLanh())['ghi-lai'], []);
});
test('AC-2 dau-moi', async () => {
  assert.deepEqual((await kbLanh())['dau-moi'], []);
});
test('AC-2 mot-su-kien', async () => {
  assert.deepEqual((await kbLanh())['mot-su-kien'], []);
});

const CU_DAU = 'đầu PR đã đổi mà lệnh bấm gộp còn trỏ đầu cũ';
async function kiemDauMoiPhatLich(goi) {
  const loi = [];
  // (a) nhánh nhận commit gộp nhánh chính, đầu Y vẫn chạm vùng cấm.
  {
    const { k, dau } = khoThu({ tep: TEP_LUAT });
    const dot = dungDot(k);
    const x = dau();
    const g = ghGia({ sha: x });
    let e = await nhip(goi, dot, k, g, T);
    const m0 = docMuc(dot);
    if (e || m0?.sha !== x || m0?.nguon !== 'phat-lich') return [`nhịp đầu không ghi mục ở đầu X (${e?.message ?? JSON.stringify(m0)})`];
    mainTien(k, { 'docs/khac.md': 'nhánh chính tiến\n' });
    const y = dau();
    g.st.sha = y;
    e = await nhip(goi, dot, k, g, T + P);
    if (e) loi.push(`(a) nhịp ném: ${e.message}`);
    const m = docMuc(dot);
    if (!m) loi.push('(a) đầu Y còn chạm vùng cấm mà mục bị gỡ');
    else {
      if (m.sha === x || m.lenh === lenhCua(x)) loi.push(`(a) ${CU_DAU}`);
      else if (m.sha !== y || m.lenh !== lenhCua(y)) loi.push(`(a) sha/lệnh không theo đầu Y: ${m.sha} · ${m.lenh}`);
      if (!String(m.tin).includes(`đầu PR đổi từ ${x.slice(0, 7)}`)) loi.push(`(a) tin không nêu «đầu PR đổi từ ${x.slice(0, 7)}»: ${m.tin}`);
      if (m.luc !== m0.luc) loi.push(`(a) luc đổi: ${m.luc} ≠ ${m0.luc}`);
    }
    if (suKienCho(dot).length !== 1) loi.push(`(a) số sự kiện cho-nguoi mang PR #7: ${suKienCho(dot).length}`);
  }
  // (b) nhánh chính đã nhận đúng thay đổi vùng cấm ấy; gộp nhánh chính vào nhánh → đầu Y hết chạm.
  {
    const { k, dau } = khoThu({ tep: TEP_LUAT });
    const dot = dungDot(k);
    const x = dau();
    const g = ghGia({ sha: x });
    let e = await nhip(goi, dot, k, g, T);
    if (e || docMuc(dot)?.sha !== x) return [...loi, `(b) nhịp đầu không ghi mục ở đầu X (${e?.message ?? ''})`];
    mainTien(k, TEP_LUAT);
    g.st.sha = dau();
    e = await nhip(goi, dot, k, g, T + P);
    if (e) loi.push(`(b) nhịp ném: ${e.message}`);
    if (mucCua(dot).length) loi.push('(b) đầu PR mới hết chạm vùng cấm mà mục còn');
  }
  return loi;
}
test('AC-2 dau-moi-phat-lich', async () => {
  assert.deepEqual(await kiemDauMoiPhatLich(GOI), []);
});
test('AC-2-do doi-luc', async () => {
  assert.deepEqual(await kbLanh(), { 'ghi-lai': [], 'dau-moi': [], 'mot-su-kien': [] }, 'đối chứng dương');
  const sao = banSaoTiem([['gop.mjs', "const luc = typeof cu?.luc === 'string' ? cu.luc : new Date().toISOString();", 'const luc = new Date().toISOString();']]);
  const ra = await kichBanGhiLai(sao);
  assert.ok(ra['mot-su-kien'].includes(SU_KIEN_HAI), `AC-2-do: ${JSON.stringify(ra)}`);
  console.log(`  AC-2-do: ${SU_KIEN_HAI}`);
});
test('AC-2-do bo-qua-hang-co-muc', async () => {
  assert.deepEqual(await kiemDauMoiPhatLich(GOI), [], 'đối chứng dương');
  const sao = banSaoTiem([['phat-lich.mjs', '|| v.headRefOid === muc.sha ||', '|| true ||']]);
  const loi = await kiemDauMoiPhatLich(sao);
  assert.ok(loi.includes(`(a) ${CU_DAU}`), `AC-2-do: ${loi.join(' | ')}`);
  console.log(`  AC-2-do: ${CU_DAU}`);
});

// ── AC-3 — bộ phát lịch ghi mục cho hàng đã ký; hai bên kể cùng một danh sách ─────────────────────────────────────────────
const KHONG_GHI_KY = 'hàng đã ký chạm vùng cấm mà bộ phát lịch không ghi mục';
async function kiemPhatLich(goi) {
  const { k, dau } = khoThu({ tep: TEP_LUAT });
  const dot = dungDot(k);
  const x = dau();
  const g = ghGia({ sha: x });
  const e = await nhip(goi, dot, k, g, T);
  if (e) return [`nhịp ném: ${e.message}`];
  const loi = [];
  if (goiGop(g).length) loi.push('bộ phát lịch gọi gh pr merge');
  if (!mucCua(dot).length) return [...loi, KHONG_GHI_KY];
  loi.push(...kiemMuc(docMuc(dot), { sha: x, tepCam: ['PRODUCT-INVARIANTS.md'], hang: 's', nguon: 'phat-lich' }));
  const c = (ttCua(dot)?.cho_nguoi ?? []).filter((m) => m.phien === 'PR #7');
  if (c.length !== 1 || c[0].loai !== 'bam-gop') loi.push(`trang-thai.json: cho_nguoi không mang mục bam-gop: ${JSON.stringify(ttCua(dot)?.cho_nguoi)}`);
  return loi;
}
const CI_CHINH = 'tệp CI của nhánh chính bị kể là PR chạm vùng cấm';
// Danh sách vùng cấm lệnh gộp theo quyền kể: gộp được → rỗng; chặn vì vùng cấm → danh sách trong câu chặn; khác → null.
const dsLenhGop = (r) => {
  if (GOP_DUOC.includes(r.kq.duong) && r.kq.da_gop === true) return [];
  const m = /PR chạm vùng cấm: (.*) — bấm gộp là của người/.exec(String(r.kq.ly_do ?? ''));
  return m ? m[1].split(', ') : null;
};
async function kiemCungDanhSach(goi) {
  const loi = [];
  for (const [h, tepPr, kyVong] of [['ci-tu-nhanh-chinh', {}, []], ['tu-doi', { 'governance/x.yaml': 'x\n' }, ['governance/x.yaml']]]) {
    const { k, dau } = khoThu({ tep: { 'src/b.js': 'b\n', ...tepPr } });
    const cu = git(k, 'rev-parse', 'refs/remotes/origin/main');
    mainTien(k, { '.github/workflows/ci.yml': 'ci\n' });
    git(k, 'update-ref', 'refs/remotes/origin/main', cu); // ref nhánh chính ở bản sao của bộ phát lịch để cũ
    const dot = dungDot(k);
    const y = dau();
    const g = ghGia({ sha: y });
    const e = await nhip(goi, dot, k, g, T);
    if (e) {
      loi.push(`(${h}) nhịp ném: ${e.message}`);
      continue;
    }
    const m = docMuc(dot);
    const dsLich = m ? m.tep_cam : [];
    const r = await gopL(goi, k, g, QUYEN, T + P);
    if (r.nem) {
      loi.push(`(${h}) lệnh gộp ném: ${r.nem}`);
      continue;
    }
    const dsLenh = dsLenhGop(r);
    if (dsLenh === null) {
      loi.push(`(${h}) hạ tầng ca: lệnh gộp không gộp mà cũng không chặn vì vùng cấm: ${r.kq.duong} — ${r.kq.ly_do}`);
      continue;
    }
    if (h === 'ci-tu-nhanh-chinh' && dsLich.includes('.github/workflows/ci.yml')) loi.push(`(${h}) ${CI_CHINH}`);
    if (JSON.stringify(dsLich) !== JSON.stringify(dsLenh)) loi.push(`(${h}) hai bên kể khác nhau: bộ phát lịch ${JSON.stringify(dsLich)} · lệnh gộp ${JSON.stringify(dsLenh)}`);
    if (JSON.stringify(dsLich) !== JSON.stringify(kyVong)) loi.push(`(${h}) danh sách ${JSON.stringify(dsLich)}, chờ ${JSON.stringify(kyVong)}`);
    if (!kyVong.length && mucCua(dot).length) loi.push(`(${h}) có tệp mục`);
  }
  return loi;
}
test('AC-3 phat-lich', async () => {
  assert.deepEqual(await kiemPhatLich(GOI), []);
});
test('AC-3 cung-danh-sach', async () => {
  assert.deepEqual(await kiemCungDanhSach(GOI), []);
});
test('AC-3-do bo-qua-hang-ky', async () => {
  assert.deepEqual(await kiemPhatLich(GOI), [], 'đối chứng dương');
  const sao = banSaoTiem([['phat-lich.mjs', "const hangKy = hangViec.hang.filter((h) => tienDo.get(h.slug) === 'ky');", "const hangKy = hangViec.hang.filter((h) => tienDo.get(h.slug) === 'khong-co');"]]);
  const loi = await kiemPhatLich(sao);
  assert.ok(loi.includes(KHONG_GHI_KY), `AC-3-do: ${loi.join(' | ')}`);
  console.log(`  AC-3-do: ${KHONG_GHI_KY}`);
});
test('AC-3-do khong-fetch', async () => {
  assert.deepEqual(await kiemCungDanhSach(GOI), [], 'đối chứng dương');
  const sao = banSaoTiem([['gop.mjs', "io.chay('git', ['fetch', '-q', 'origin', nhanh]); // lấy nhánh chính mới trước khi so", '']]);
  const loi = await kiemCungDanhSach(sao);
  assert.ok(loi.includes(`(ci-tu-nhanh-chinh) ${CI_CHINH}`), `AC-3-do: ${loi.join(' | ')}`);
  console.log(`  AC-3-do: ${CI_CHINH}`);
});

// ── AC-4 — rà mục: gỡ khi đã gộp/đóng, giữ nguyên byte khi đọc lỗi ──────────────────────────────────────────────────────
// Mục của mỗi hàng do CHÍNH lệnh gộp theo quyền ghi (bên viết thật), rồi `gh pr view` trả trạng thái của hàng.
async function datMuc(goi) {
  const { k, dau } = khoThu({ tep: TEP_AC1 });
  const dot = dungDot(k);
  const g = ghGia({ sha: dau() });
  const r = await gopL(goi, k, g, QUYEN, T);
  return { k, dot, g, r, truoc: tho(dot) };
}
const MUC_CON = 'PR đã gộp mà mục còn trên hộp quyết định';
async function kiemGo(goi) {
  const hang = [];
  const loi = [];
  const ROWS = [['MERGED', MUC_CON], ['CLOSED', 'PR đã đóng mà mục còn trên hộp quyết định']];
  for (const [state, cau] of ROWS) {
    const c = await datMuc(goi);
    if (c.truoc === null) {
      loi.push(`(${state}) lệnh gộp không ghi mục để rà (${c.r.nem ?? c.r.kq.ly_do})`);
      continue;
    }
    c.g.st.state = state;
    const e = await nhip(goi, c.dot, c.k, c.g, T + P);
    if (e) loi.push(`(${state}) nhịp ném: ${e.message}`);
    const con = tho(c.dot) !== null;
    hang.push(hangMoi(`${state} · tệp mục`, 'không', con ? 'còn' : 'không'), hangMoi(`${state} · cho_nguoi mang PR #7`, 'không', coTrenBang(c.dot) ? 'có' : 'không'));
    if (con) loi.push(cau);
  }
  loi.push(...inMaTran('AC-4 go', hang));
  return { loi, so: ROWS.length };
}
const MUC_GO = 'không đọc được trạng thái PR mà mục bị gỡ';
async function kiemGiu(goi) {
  const hang = [];
  const loi = [];
  const ROWS = [
    ['OPEN cùng đầu', null],
    ['gh thoát khác 0', () => { throw hong('HTTP 502: Bad Gateway'); }],
    ['không phải JSON', () => '<html>502</html>'],
  ];
  for (const [h, view] of ROWS) {
    const c = await datMuc(goi);
    if (c.truoc === null) {
      loi.push(`(${h}) lệnh gộp không ghi mục để rà (${c.r.nem ?? c.r.kq.ly_do})`);
      continue;
    }
    c.g.st.view = view;
    const e = await nhip(goi, c.dot, c.k, c.g, T + P);
    if (e) loi.push(`(${h}) nhịp ném: ${e.message}`);
    const giu = tho(c.dot) === c.truoc;
    hang.push(hangMoi(`${h} · tệp mục`, 'nguyên byte', giu ? 'nguyên byte' : tho(c.dot) === null ? 'bị gỡ' : 'đổi'), hangMoi(`${h} · cho_nguoi mang PR #7`, 'có', coTrenBang(c.dot) ? 'có' : 'không'));
    if (!giu && view) loi.push(MUC_GO);
  }
  loi.push(...inMaTran('AC-4 giu', hang));
  return { loi, so: ROWS.length };
}
test('AC-4 go', async () => {
  const { loi, so } = await kiemGo(GOI);
  assert.equal(so, 2, 'số hàng kiểm');
  assert.deepEqual(loi, []);
});
test('AC-4 giu', async () => {
  const { loi, so } = await kiemGiu(GOI);
  assert.equal(so, 3, 'số hàng kiểm');
  assert.deepEqual(loi, []);
});
test('AC-4-do go-khi-doc-loi', async () => {
  assert.deepEqual((await kiemGiu(GOI)).loi, [], 'đối chứng dương');
  const sao = banSaoTiem([['phat-lich.mjs', '// đọc lỗi hay câu trả lời lạ: giữ mục nguyên byte', 'goMucBamGop(thuMuc, pr);']]);
  const { loi } = await kiemGiu(sao);
  assert.ok(loi.includes(MUC_GO), `AC-4-do: ${loi.join(' | ')}`);
  console.log(`  AC-4-do: ${MUC_GO}`);
});
test('AC-4-do khong-go', async () => {
  assert.deepEqual((await kiemGo(GOI)).loi, [], 'đối chứng dương');
  const sao = banSaoTiem([['phat-lich.mjs', 'goMucBamGop(thuMuc, pr); // PR đã vào nhánh chính hay đã đóng', '// không gỡ']]);
  const { loi } = await kiemGo(sao);
  assert.ok(loi.includes(MUC_CON), `AC-4-do: ${loi.join(' | ')}`);
  console.log(`  AC-4-do: ${MUC_CON}`);
});

// ── AC-5 — PR không chạm vùng cấm: gộp như trước, không mục ───────────────────────────────────────────────────────────
const MUC_THUA = 'PR không chạm vùng cấm mà hộp quyết định có mục';
async function kiemKhongVungCam(goi) {
  const loi = [];
  {
    const { k, dau } = khoThu({ tep: { 'src/a.js': 'a2\n' } });
    const dot = dungDot(k);
    const sha = dau();
    const g = ghGia({ sha });
    const r = await gopL(goi, k, g, QUYEN, T);
    if (r.nem || r.ma !== 0 || !GOP_DUOC.includes(r.kq.duong)) loi.push(`lệnh gộp không gộp (mã ${r.ma}): ${r.nem ?? r.kq.ly_do}`);
    if (JSON.stringify(goiGop(g)) !== JSON.stringify([['pr', 'merge', '7', '--merge', '--match-head-commit', sha]])) loi.push(`lời gọi gộp: ${JSON.stringify(goiGop(g))}`);
    const e = await nhip(goi, dot, k, g, T + P);
    if (e) loi.push(`nhịp ném: ${e.message}`);
    if (ttCua(dot)?.day?.[0]?.tien_do !== 'ky' && ttCua(dot)?.day?.[0]?.tien_do !== 'xong') loi.push(`hạ tầng ca: hàng không ở tiến độ đã ký: ${JSON.stringify(ttCua(dot)?.day)}`);
    if (mucCua(dot).length) loi.push(MUC_THUA);
  }
  {
    // Đối chứng dương: cùng ca, PR đổi một tệp vùng cấm → có tệp.
    const { k, dau } = khoThu({ tep: TEP_LUAT });
    const dot = dungDot(k);
    const g = ghGia({ sha: dau() });
    const e = await nhip(goi, dot, k, g, T + P);
    if (e || mucCua(dot).length !== 1) loi.push(`đối chứng: PR chạm vùng cấm mà không có tệp mục (${e?.message ?? mucCua(dot).length})`);
  }
  return loi;
}
test('AC-5 khong-vung-cam', async () => {
  assert.deepEqual(await kiemKhongVungCam(GOI), []);
});
test('AC-5-do ghi-moi-pr', async () => {
  assert.deepEqual(await kiemKhongVungCam(GOI), [], 'đối chứng dương');
  const sao = banSaoTiem([['phat-lich.mjs', 'if (tepCam.length) ghiMucBamGop(thuMuc, { pr: p.number,', 'if (true) ghiMucBamGop(thuMuc, { pr: p.number,']]);
  const loi = await kiemKhongVungCam(sao);
  assert.ok(loi.includes(MUC_THUA), `AC-5-do: ${loi.join(' | ')}`);
  console.log(`  AC-5-do: ${MUC_THUA}`);
});

// ── AC-6 — chưa tới bước gộp, hàng đang làm, đọc lỗi ──────────────────────────────────────────────────────────────────
const CHUA_KY_CO_MUC = 'hồ sơ chưa ký mà hộp quyết định có mục';
const PL_CI_DO = 'bộ phát lịch ghi mục cho PR CI đỏ';
const PL_KHOA = 'bộ phát lịch ghi mục cho PR đang chờ khoá merge';
// Ma trận viết trước: ba điều kiện «chưa tới bước được gộp» × ba bên viết mục. PR chạm vùng cấm (TEP_AC1) ở mọi hàng.
// · bộ phát lịch × «hồ sơ chưa ký» = hàng ở tiến độ đang làm (cùng dựng với ca hang-dang-lam);
// · lối ngoài hàng × «hồ sơ chưa ký»: lối ấy bỏ bước xét hồ sơ (PR việc chung không có hồ sơ), nên cái giữ trước bước gộp
//   của nó là PR nháp — hàng dựng thêm `nhap`;
// · hàng lệnh gộp ghim `ly_do` đúng câu chặn của bước ấy.
const DIEU_KIEN = {
  'hồ sơ chưa ký': { kho: { ky: false }, gh: {}, chuKhoa: null },
  'CI đỏ': { kho: {}, gh: { rollup: DO }, chuKhoa: null },
  'khoá merge đang do phiên khác giữ': { kho: {}, gh: {}, chuKhoa: 'P1' },
};
const BEN_VIET = ['theo-quyen', 'ngoai-hang', 'phat-lich'];
const CAU_CHAN = {
  'hồ sơ chưa ký': {
    'theo-quyen': 'hồ sơ s trên đầu PR ở «approved» — chưa ký, chưa thông',
    'ngoai-hang': 'PR #7 còn nháp — PR ngoài hàng không có hồ sơ để biết máy hay người để nháp: chuyển sẵn sàng bằng «gh pr ready 7» rồi chạy lại',
  },
  'CI đỏ': { 'theo-quyen': 'check chưa xanh — gate: FAILURE', 'ngoai-hang': 'check chưa xanh — gate: FAILURE' },
  'khoá merge đang do phiên khác giữ': { 'theo-quyen': 'khoá merge đang do P1 giữ', 'ngoai-hang': 'khoá merge đang do P1 giữ' },
};
const MUC_PHAT_LICH = { 'hồ sơ chưa ký': CHUA_KY_CO_MUC, 'CI đỏ': PL_CI_DO, 'khoá merge đang do phiên khác giữ': PL_KHOA };
async function kiemChuaToiBuoc(goi) {
  const hang = [];
  const loi = [];
  const ROWS = Object.keys(DIEU_KIEN).flatMap((dk) => BEN_VIET.map((ben) => [dk, ben]));
  let chay = 0;
  let khoCiDo = null;
  for (const [dk, ben] of ROWS) {
    const c = DIEU_KIEN[dk];
    const h = `${dk} × ${ben}`;
    const { k, dau } = khoThu({ tep: TEP_AC1, ...c.kho });
    const dot = dungDot(k, { chuKhoa: c.chuKhoa });
    const g = ghGia({ sha: dau(), ...c.gh, ...(ben === 'ngoai-hang' && dk === 'hồ sơ chưa ký' ? { nhap: true } : {}) });
    if (ben === 'phat-lich') {
      const e = await nhip(goi, dot, k, g, T);
      if (e) {
        loi.push(`(${h}) nhịp ném: ${e.message}`);
        continue;
      }
      const td = ttCua(dot)?.day?.[0]?.tien_do;
      if (dk === 'hồ sơ chưa ký' ? td !== 'dang' : !['ky', 'xong'].includes(td)) loi.push(`(${h}) hạ tầng ca: tiến độ hàng ${td}`);
      if (dk === 'CI đỏ') {
        khoCiDo = { k, sha: dau() };
        if (!goiListHead(g).length) loi.push(`(${h}) hạ tầng ca: bộ phát lịch không hỏi PR mở của hàng đã ký — đường xét CI không chạy`);
      }
      const soMuc = mucCua(dot).length;
      hang.push(hangMoi(`${h} · tệp gop-*`, 0, soMuc), hangMoi(`${h} · gh pr merge`, 0, goiGop(g).length));
      if (soMuc) loi.push(MUC_PHAT_LICH[dk]);
    } else {
      const r = await gopL(goi, k, g, LOI_GOP[ben].opts, T);
      if (r.nem) {
        loi.push(`(${h}) ném: ${r.nem}`);
        continue;
      }
      const soMuc = mucCua(dot).length;
      hang.push(
        hangMoi(`${h} · kết quả`, 'không gộp', GOP_DUOC.includes(r.kq.duong) ? r.kq.duong : 'không gộp'),
        hangMoi(`${h} · tệp gop-*`, 0, soMuc),
        hangMoi(`${h} · gh pr merge`, 0, goiGop(g).length),
        hangMoi(`${h} · câu chặn`, CAU_CHAN[dk][ben], r.kq.ly_do),
      );
      if (soMuc && dk === 'hồ sơ chưa ký') loi.push(CHUA_KY_CO_MUC);
    }
    chay++;
  }
  {
    // Đối chứng dương: cùng kho thử của hàng «CI đỏ × phat-lich», CI xanh + khoá trống + đã ký → bộ phát lịch có mục.
    if (!khoCiDo) loi.push('đối chứng: hàng CI đỏ × phat-lich không dựng được kho thử');
    else {
      const dot = dungDot(khoCiDo.k);
      const e = await nhip(goi, dot, khoCiDo.k, ghGia({ sha: khoCiDo.sha }), T + P);
      hang.push(hangMoi('đối chứng · CI xanh · khoá trống · đã ký · bộ phát lịch · tệp gop-*', 1, e ? `ném (${e.message})` : mucCua(dot).length));
    }
  }
  loi.push(...inMaTran('AC-6 chua-toi-buoc-gop', hang));
  return { loi, so: Object.keys(DIEU_KIEN).length, soHang: ROWS.length, chay };
}
// Đợt tắt tự gộp (README; Out of scope của hợp đồng): bộ phát lịch không sinh mục cho PR nào. Hàng đã ký, PR chạm vùng
// cấm, CI xanh, khoá trống — chỉ ô tự gộp khác nhau giữa hàng kiểm và đối chứng dương (cùng kho thử, cùng thư mục đợt).
const TAT_CO_MUC = 'đợt tắt tự gộp mà bộ phát lịch ghi mục';
async function kiemTatTuGop(goi) {
  const hang = [];
  const loi = [];
  const { k, dau } = khoThu({ tep: TEP_LUAT });
  const x = dau();
  const ROWS = [[false, 0], [true, 1]];
  for (const [i, [tuGop, kyVong]] of ROWS.entries()) {
    const dot = dungDot(k, { tuGop });
    const e = await nhip(goi, dot, k, ghGia({ sha: x }), T + i * P);
    if (e) {
      loi.push(`(tu_merge ${tuGop}) nhịp ném: ${e.message}`);
      continue;
    }
    const td = ttCua(dot)?.day?.[0]?.tien_do;
    if (!['ky', 'xong'].includes(td)) loi.push(`(tu_merge ${tuGop}) hạ tầng ca: tiến độ hàng ${td}`);
    hang.push(hangMoi(`tu_merge ${tuGop} · tệp gop-*`, kyVong, mucCua(dot).length));
    if (!tuGop && mucCua(dot).length) loi.push(TAT_CO_MUC);
  }
  loi.push(...inMaTran('AC-6 tat-tu-gop', hang));
  return loi;
}
async function kiemDangLam(goi) {
  const loi = [];
  const { k, dau } = khoThu({ tep: TEP_LUAT, ky: false });
  const dot = dungDot(k);
  const g = ghGia({ sha: dau() });
  const e = await nhip(goi, dot, k, g, T);
  if (e) loi.push(`nhịp ném: ${e.message}`);
  if (ttCua(dot)?.day?.[0]?.tien_do !== 'dang') loi.push(`hạ tầng ca: hàng không ở tiến độ đang làm: ${JSON.stringify(ttCua(dot)?.day)}`);
  if (mucCua(dot).length) loi.push('hàng đang làm mà hộp quyết định có mục');
  if (goiList(g).length) loi.push(`hàng đang làm mà bộ phát lịch gọi gh pr list ${goiList(g).length} lần`);
  return loi;
}
const NEM_LOI = 'đọc lỗi ở một hàng mà nhịp của bộ phát lịch không xong';
async function kiemDocLoi(goi) {
  const hang = [];
  const loi = [];
  const { k, dau } = khoThu({ tep: TEP_LUAT });
  const x = dau();
  const mo = commitMoCoi(k);
  const goc = layBan(BAN_GOC);
  const ROWS = [
    ['gh pr list thoát khác 0', () => { throw hong('HTTP 502: Bad Gateway'); }],
    ['gh pr list không phải JSON', () => '<html>502</html>'],
    ['nhánh không có merge-base', () => JSON.stringify([{ number: 7, headRefOid: mo, statusCheckRollup: XANH }])],
  ];
  // Mọi hàng dựng lại đợt ở CÙNG đường thư mục (cùng kho thử), mà bộ phát lịch hãm `gh pr list --head` theo thư mục đợt
  // tối đa một lần mỗi 60″ (bộ nhớ trong tiến trình): mỗi hàng — và đối chứng — chạy ở một phút đồng hồ giả riêng.
  for (const [i, [h, list]] of ROWS.entries()) {
    const dot = dungDot(k);
    const dotGoc = path.join(tamD('nm8-dotgoc-'), 'dot');
    fs.cpSync(dot, dotGoc, { recursive: true });
    const g = ghGia({ sha: x, list });
    const e = await nhip(goi, dot, k, g, T + i * P);
    const eGoc = await nhip(goc, dotGoc, k, ghGia({ sha: x, list }), T + i * P);
    if (eGoc) throw new Error(`bản gốc vòng ném trên kho thử (hạ tầng ca): ${eGoc.message}`);
    const bang = e ? 'không có' : chuanHoa(ttTho(dot), dot) === chuanHoa(ttTho(dotGoc), dotGoc) ? 'bằng' : 'khác';
    hang.push(
      hangMoi(`${h} · nhịp`, 'xong', e ? `ném (${e.message})` : 'xong'),
      hangMoi(`${h} · gh pr list --head đã gọi`, 'có', goiListHead(g).length ? 'có' : 'không'),
      hangMoi(`${h} · tệp gop-*`, 0, mucCua(dot).length),
      hangMoi(`${h} · trang-thai.json như gốc vòng`, 'bằng', bang),
    );
    if (e) loi.push(NEM_LOI);
  }
  {
    // Đối chứng dương: cùng kho thử, gh trả đúng → có mục.
    const dot = dungDot(k);
    const e = await nhip(goi, dot, k, ghGia({ sha: x }), T + ROWS.length * P);
    hang.push(hangMoi('đối chứng · gh trả đúng · tệp gop-*', 1, e ? `ném (${e.message})` : mucCua(dot).length));
  }
  loi.push(...inMaTran('AC-6 doc-loi', hang));
  return { loi, so: ROWS.length };
}
test('AC-6 chua-toi-buoc-gop', async () => {
  const { loi, so, soHang, chay } = await kiemChuaToiBuoc(GOI);
  assert.equal(so, 3, 'số hàng kiểm');
  assert.equal(chay, soHang, `số hàng đã chạy trên ${soHang} hàng của ma trận`);
  assert.deepEqual(loi, []);
});
test('AC-6 tat-tu-gop', async () => {
  assert.deepEqual(await kiemTatTuGop(GOI), []);
});
test('AC-6 hang-dang-lam', async () => {
  assert.deepEqual(await kiemDangLam(GOI), []);
});
test('AC-6 doc-loi', async () => {
  const { loi, so } = await kiemDocLoi(GOI);
  assert.equal(so, 3, 'số hàng kiểm');
  assert.deepEqual(loi, []);
});
test('AC-6-do ghi-truoc-xet', async () => {
  assert.deepEqual((await kiemChuaToiBuoc(GOI)).loi, [], 'đối chứng dương');
  const sao = banSaoTiem([['gop.mjs', 'if (GOP_DUOC.includes(kq.duong)) kq = chanVungCam(thuMuc, io, { pr, kq, nhanh, hang: slug,', 'if (kq.sha) kq = chanVungCam(thuMuc, io, { pr, kq, nhanh, hang: slug,']]);
  const { loi } = await kiemChuaToiBuoc(sao);
  assert.ok(loi.includes(CHUA_KY_CO_MUC), `AC-6-do: ${loi.join(' | ')}`);
  console.log(`  AC-6-do: ${CHUA_KY_CO_MUC}`);
});
test('AC-6-do phat-lich-bo-qua-ci', async () => {
  assert.deepEqual((await kiemChuaToiBuoc(GOI)).loi, [], 'đối chứng dương');
  const sao = banSaoTiem([['phat-lich.mjs', 'if (!ciXanh(p.statusCheckRollup).xanh) continue;', '']]);
  const { loi } = await kiemChuaToiBuoc(sao);
  assert.ok(loi.includes(PL_CI_DO), `AC-6-do: ${loi.join(' | ')}`);
  console.log(`  AC-6-do: ${PL_CI_DO}`);
});
test('AC-6-do nem-loi', async () => {
  assert.deepEqual((await kiemDocLoi(GOI)).loi, [], 'đối chứng dương');
  const sao = banSaoTiem([['phat-lich.mjs', '// đọc lỗi ở một hàng: bỏ hàng ở nhịp này — không ghi, không ném', "throw new Error('tiêm: lỗi đọc ném lên');"]]);
  const { loi } = await kiemDocLoi(sao);
  assert.ok(loi.includes(NEM_LOI), `AC-6-do: ${loi.join(' | ')}`);
  console.log(`  AC-6-do: ${NEM_LOI}`);
});

// ── AC-7 — ngoài đợt không đổi byte; đợt không có PR chạm vùng cấm không đổi byte so với gốc vòng ──────────────────────
// Danh sách đường + băm mọi tệp của cây kho thử (bỏ `.git`: lệnh gộp được phép lấy ref).
function bamCay(goc) {
  const ra = [];
  const di = (d) => {
    for (const ten of fs.readdirSync(d).sort()) {
      if (d === goc && ten === '.git') continue;
      const p = path.join(d, ten);
      const st = fs.lstatSync(p);
      if (st.isDirectory()) di(p);
      else ra.push(`${path.relative(goc, p)}\t${st.isSymbolicLink() ? `-> ${fs.readlinkSync(p)}` : crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')}`);
    }
  };
  di(goc);
  return ra.join('\n');
}
const DOI_NGOAI = 'ngoài đợt mà cây kho đổi';
async function kiemNgoaiDot(goi) {
  const loi = [];
  const { k, dau } = khoThu({ tep: TEP_AC1 });
  const g = ghGia({ sha: dau() });
  const truoc = bamCay(k);
  if (fs.existsSync(path.join(k, '.acceptance-runs'))) loi.push('hạ tầng ca: kho thử có thư mục đợt');
  const r = await gopL(goi, k, g, { theoLoi: true, slug: 's', loi: AG }, T);
  if (r.nem) loi.push(`lệnh gộp ném: ${r.nem}`);
  if (goiGop(g).length) loi.push('lối theo lời gọi gh pr merge');
  if (bamCay(k) !== truoc) loi.push(DOI_NGOAI);
  return loi;
}
const soSanh = (a, b) => ['tt', 'sk'].filter((x) => a[x] !== b[x]).map((x) => `${x === 'tt' ? 'trang-thai.json' : 'su-kien.jsonl'} khác bản gốc vòng`);
async function kiemKhongDoiByte(goi) {
  const loi = [];
  const { k, dau } = khoThu({ tep: { 'src/a.js': 'a2\n' } });
  const x = dau();
  const dot = dungDot(k);
  const dotGoc = path.join(tamD('nm8-dotgoc-'), 'dot');
  fs.cpSync(dot, dotGoc, { recursive: true });
  const gMoi = ghGia({ sha: x });
  const gGoc = ghGia({ sha: x });
  for (let i = 0; i < 3; i++) {
    const e = await nhip(goi, dot, k, gMoi, T + i * P);
    if (e) loi.push(`nhịp ${i + 1} ném: ${e.message}`);
    const eg = await nhip(layBan(BAN_GOC), dotGoc, k, gGoc, T + i * P);
    if (eg) throw new Error(`bản gốc vòng ném trên kho thử (hạ tầng ca): ${eg.message}`);
  }
  if (!goiListHead(gMoi).length) loi.push('bản đang kiểm không gọi gh pr list cho hàng đã ký — đường mới không chạy');
  if (mucCua(dot).length) loi.push('có tệp mục');
  const a = { tt: chuanHoa(ttTho(dot), dot), sk: chuanHoa(skTho(dot), dot) };
  const b = { tt: chuanHoa(ttTho(dotGoc), dotGoc), sk: chuanHoa(skTho(dotGoc), dotGoc) };
  if (!b.tt || !b.sk) throw new Error('bản gốc vòng không ghi trang-thai.json hay su-kien.jsonl (hạ tầng ca)');
  loi.push(...soSanh(a, b));
  // Đối chứng dương của bước so: một khoá thêm tiêm vào một bên phải bị bắt.
  const tiem = { ...a, tt: JSON.stringify({ ...JSON.parse(a.tt), khoa_tiem: 1 }, null, 2) };
  if (!soSanh(tiem, b).length) loi.push('bước so không phát hiện khoá tiêm thêm (hạ tầng ca)');
  return loi;
}
test('AC-7 ngoai-dot', async () => {
  assert.deepEqual(await kiemNgoaiDot(GOI), []);
});
test('AC-7 khong-doi-byte', async () => {
  assert.deepEqual(await kiemKhongDoiByte(GOI), []);
});
test('AC-7-do ghi-ngoai-dot', async () => {
  assert.deepEqual(await kiemNgoaiDot(GOI), [], 'đối chứng dương');
  const cu = 'return { ...kq, da_gop: bamGop(io, pr, kq, xet), nha_merge: false };';
  const sao = banSaoTiem([['gop.mjs', cu, `ghiMucBamGop(path.join(cwd, 'tam-dot'), { pr, sha: String(kq.sha), tepCam: [], hang: slug, nguon: 'gop-theo-loi' }); ${cu}`]]);
  const loi = await kiemNgoaiDot(sao);
  assert.ok(loi.includes(DOI_NGOAI), `AC-7-do: ${loi.join(' | ')}`);
  console.log(`  AC-7-do: ${DOI_NGOAI}`);
});

// ── AC-8 — hiện cho người: bảng, `xem`, README ─────────────────────────────────────────────────────────────────────────
const thoatHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
async function dotCoMuc(goi) {
  const { k, dau } = khoThu({ tep: TEP_AC1 });
  const dot = dungDot(k);
  const sha = dau();
  const g = ghGia({ sha });
  await gopL(goi, k, g, QUYEN, T);
  const e = await nhip(goi, dot, k, g, T + P);
  return { k, dot, sha, e };
}
async function kiemBang(goi) {
  const { dot, sha, e } = await dotCoMuc(goi);
  if (e) return [`nhịp ném: ${e.message}`];
  const html = fs.readFileSync(path.join(dot, 'bang.html'), 'utf8');
  const khoi = /<h2>Hộp quyết định<\/h2>([\s\S]*?)<h2>/.exec(html)?.[1] ?? '';
  const thieu = ['PR #7', ...CAM_AC1, lenhCua(sha)].map(thoatHtml).filter((x) => !khoi.includes(x));
  return thieu.length ? [`khối «Hộp quyết định» thiếu: ${thieu.join(' · ')}`] : [];
}
const xemCli = (goi, k) => spawnSync(process.execPath, [path.join(goi, 'scripts', 'dieu-phoi.mjs'), 'xem'], { cwd: k, env: ENV, encoding: 'utf8' });
async function kiemXem(goi) {
  const loi = [];
  const { k, sha, e } = await dotCoMuc(goi);
  if (e) return [`nhịp ném: ${e.message}`];
  const r = xemCli(goi, k);
  if (r.status !== 0) loi.push(`xem thoát ${r.status}: ${r.stderr}`);
  const dong = r.stdout.split('\n').filter((d) => d.includes('chờ người') && d.includes('PR #7'));
  if (dong.length !== 1) loi.push(`số dòng chờ người mang PR #7: ${dong.length}`);
  else if (![...CAM_AC1, lenhCua(sha)].every((x) => dong[0].includes(x))) loi.push(`dòng chờ người thiếu tệp hay lệnh: ${dong[0]}`);
  {
    // Đối chứng: đợt không có mục thì không dòng nào mang «PR #».
    const b = khoThu({ tep: { 'src/a.js': 'a2\n' } });
    const dot = dungDot(b.k);
    const e2 = await nhip(goi, dot, b.k, ghGia({ sha: b.dau() }), T);
    if (e2) loi.push(`đối chứng: nhịp ném: ${e2.message}`);
    const r2 = xemCli(goi, b.k);
    if (r2.status !== 0 || !r2.stdout.includes('chờ người 0')) loi.push(`đối chứng: xem thoát ${r2.status} — ${r2.stdout}${r2.stderr}`);
    if (r2.stdout.split('\n').some((d) => d.includes('PR #'))) loi.push('đợt không có mục mà xem có dòng mang «PR #»');
  }
  return loi;
}
const KIM_README = ['cho-nguoi/gop-', '`gop-theo-quyen`', '`gop-ngoai-hang`', '`phat-lich`', 'MERGED', 'CLOSED', 'gỡ phép ghi mục'];
function kiemReadme() {
  const moi = fs.readFileSync(path.join(GOI, 'README.md'), 'utf8');
  const cu = fs.readFileSync(path.join(layBan(BAN_GOC), 'README.md'), 'utf8');
  const loi = [];
  for (const kim of KIM_README) {
    if (!moi.includes(kim)) loi.push(`README thiếu «${kim}»`);
    if (cu.includes(kim)) loi.push(`README gốc vòng đã có «${kim}» — chuỗi không đo được vật`);
  }
  return loi;
}
test('AC-8 bang', async () => {
  assert.deepEqual(await kiemBang(GOI), []);
});
test('AC-8 xem', async () => {
  assert.deepEqual(await kiemXem(GOI), []);
});
test('AC-8 readme', () => {
  assert.deepEqual(kiemReadme(), []);
});

// ── Chi phí nhịp — bộ phát lịch hãm lời gọi gh và lần lấy nhánh chính của mục bấm gộp ───────────────────────────────────
// Không thuộc tiêu chí nào của hợp đồng (không vào rang/chay.sh): sửa chi phí lượt chấm 1 đo được. Một hàng đã ký, PR chỉ
// đổi `src/a.js` (không chạm vùng cấm, nên không mục nào chặn đường xét lại): bộ nhớ trong tiến trình của bộ phát lịch
// (khoá theo thư mục đợt) cho `gh pr list --head` tối đa một lần mỗi 60″ và chỉ tính lại vùng cấm khi đầu PR đổi.
const GH_MOI_NHIP = 'bộ phát lịch gọi gh mỗi nhịp cho hàng đã ký';
const FETCH_MOI_NHIP = 'bộ phát lịch lấy nhánh chính mỗi nhịp cho cùng đầu PR';
const goiFetch = (g) => g.git.filter((a) => a[0] === 'fetch');
async function kiemNhipHam(goi) {
  const loi = [];
  const { k, dau } = khoThu({ tep: { 'src/a.js': 'a2\n' } });
  const dot = dungDot(k);
  const g = ghGia({ sha: dau() });
  // 20 nhịp trải đều trên 59″ đồng hồ giả (nhịp đầu ở T, nhịp cuối ở T+59″).
  for (let i = 0; i < 20; i++) {
    const e = await nhip(goi, dot, k, g, T + Math.round((i * 59 * 1000) / 19));
    if (e) loi.push(`nhịp ${i + 1} ném: ${e.message}`);
  }
  // Dãy chỉ có hàng `s`: hàng đã ký thì dãy hết hàng kế (`xong`), như AC-5; lời gọi `gh pr list --head` chỉ có ở hàng `ky`.
  if (!['ky', 'xong'].includes(ttCua(dot)?.day?.[0]?.tien_do)) loi.push(`hạ tầng ca: hàng không ở tiến độ đã ký: ${JSON.stringify(ttCua(dot)?.day)}`);
  if (goiListHead(g).length === 0) loi.push('hạ tầng ca: nhịp đầu không gọi gh pr list cho hàng đã ký — đường mới không chạy');
  else if (goiListHead(g).length > 1) loi.push(`${GH_MOI_NHIP}: ${goiListHead(g).length} lời gọi gh pr list trong 59″`);
  if (goiFetch(g).length !== 1) loi.push(`${goiFetch(g).length > 1 ? FETCH_MOI_NHIP : 'hạ tầng ca: không lần lấy nhánh chính nào'}: ${goiFetch(g).length} lần git fetch trong 59″`);
  // Thêm 60″, cùng đầu PR: hỏi lại PR mở, không lấy lại nhánh chính.
  let e = await nhip(goi, dot, k, g, T + 59 * 1000 + P);
  if (e) loi.push(`nhịp sau 60″ ném: ${e.message}`);
  if (goiListHead(g).length !== 2) loi.push(`sau 60″: ${goiListHead(g).length} lời gọi gh pr list, chờ 2`);
  if (goiFetch(g).length !== 1) loi.push(`${FETCH_MOI_NHIP}: sau 60″ cùng đầu PR có ${goiFetch(g).length} lần git fetch, chờ 1`);
  // Đầu PR đổi rồi thêm 60″: tính lại vùng cấm trên đầu mới.
  ghi(k, 'src/a.js', 'a3\n');
  chot(k, 'dau moi');
  git(k, 'push', '-q', 'origin', 'feat');
  g.st.sha = dau();
  e = await nhip(goi, dot, k, g, T + 59 * 1000 + 2 * P);
  if (e) loi.push(`nhịp đầu mới ném: ${e.message}`);
  if (goiFetch(g).length !== 2) loi.push(`đầu PR đổi mà không tính lại vùng cấm: ${goiFetch(g).length} lần git fetch, chờ 2`);
  if (mucCua(dot).length) loi.push('PR không chạm vùng cấm mà hộp quyết định có mục');
  {
    // Đối chứng dương, kiêm kiểm bộ nhớ khoá theo thư mục đợt: kho thử mới (thư mục đợt khác), PR chạm vùng cấm, nhịp
    // đầu ở T+30″ — trong cửa sổ hãm của đợt trên — vẫn có mục ngay.
    const b = khoThu({ tep: TEP_LUAT });
    const dotB = dungDot(b.k);
    const gB = ghGia({ sha: b.dau() });
    const eB = await nhip(goi, dotB, b.k, gB, T + 30 * 1000);
    if (eB || mucCua(dotB).length !== 1) loi.push(`đối chứng: PR chạm vùng cấm mà nhịp đầu không có mục (${eB?.message ?? mucCua(dotB).length})`);
  }
  return loi;
}
test('chi-phi nhip-ham', async () => {
  assert.deepEqual(await kiemNhipHam(GOI), []);
});
test('chi-phi-do bo-nho', async () => {
  assert.deepEqual(await kiemNhipHam(GOI), [], 'đối chứng dương');
  const sao = banSaoTiem([['phat-lich.mjs', 'const HAM_BAM_GOP_MS = PHUT_MS;', 'const HAM_BAM_GOP_MS = 0;']]);
  const loi = await kiemNhipHam(sao);
  assert.ok(loi.some((l) => l.startsWith(GH_MOI_NHIP)), `chi-phi-do: ${loi.join(' | ')}`);
  console.log(`  chi-phi-do: ${GH_MOI_NHIP}`);
});
