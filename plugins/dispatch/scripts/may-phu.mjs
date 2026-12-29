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
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { docJson, ghiJsonNguyenTu, ghiSuKien, phienCuaCwd, timThuMucDot } from './dot.mjs';
import { docCauHinh, docHangViec } from './hinh-dang.mjs';
import { CAC_KHE_PHU, giaiTaiNguyen, KHE_PHU, LOAI_MAY_PHU } from './lich.mjs';
import { ghiChang, ghiKetQuaNha } from './do-lan.mjs';
import { AN_HAN_MS, chayLuot, docBao, docLan, KIEM_MS, LAN_TRAN_MS, MA_DUNG, MA_LAN_HONG } from './dung-cay.mjs';
import { TRAN_MAC_DINH_MS } from './moi-truong.mjs';

export const TEP_MAY_PHU = 'may-phu.json';
const CHET_PHUT_MAC_DINH = 15;
const WT_MAC_DINH = '~/dev/worktrees.noindex';
const MA_HONG_TRUOC = 97;
const MA_HONG_GOM = 98;
const MA_SSH_HONG = 255;
const CHO_KHOA_MS = 15_000;
// Dừng lượt trên máy phụ: máy chính đóng stdin của chính kết nối ssh, `dung-cay.mjs` ở máy phụ dừng cây rồi hạ lane.
// Máy chính chờ chừng này cho kết nối đóng (ân hạn + kiểm + hạ lane + chỗ thở) — ngắn hơn AN_HAN + DON_DEP mà
// `giu-nhip.mjs` bọc ngoài cho lệnh này, để báo cáo dừng kịp về trước khi lệnh bọc ngoài KILL.
const CHO_TU_XA_MS = AN_HAN_MS + KIEM_MS + LAN_TRAN_MS + 3_000;
const DUNG_CAY = fileURLToPath(new URL('./dung-cay.mjs', import.meta.url));
const HERE = path.dirname(DUNG_CAY);
// Thư mục scripts của gói dispatch ĐÃ CÀI. Chạy từ bản lõi `loi/` của thư mục đợt thì HERE là đường của máy chính, không
// có trên máy phụ (HOME khác, không có thư mục đợt); bản lõi ghi nơi nó chép từ ở PHIEN-BAN.json (`tu`) — đường gói đã
// cài, có mặt trên máy phụ theo `$HOME` của nó. Vắng tệp ấy (chạy thẳng từ gói đã cài hay cây nguồn) thì là HERE.
export const thuMucGoi = () => docJson(path.join(HERE, 'PHIEN-BAN.json'), null)?.tu ?? HERE;
const DANH_TINH = { GIT_AUTHOR_NAME: 'may-phu', GIT_AUTHOR_EMAIL: 'may-phu@localhost', GIT_COMMITTER_NAME: 'may-phu', GIT_COMMITTER_EMAIL: 'may-phu@localhost' };

export const tenMayChinh = () => os.hostname().replace(/\.local$/, '');

const motMay = (m) => ({ ten: m.ten, ssh: m.ssh, kho: m.kho, thuMucWorktree: m.thu_muc_worktree ?? WT_MAC_DINH, lenhChuanBi: m.lenh_chuan_bi ?? null, chetPhut: m.chet_phut ?? CHET_PHUT_MAC_DINH });

// Máy đầu, khuôn cũ (bản một máy). Đợt khai danh sách thì là máy giữ khe `phu`.
export function docMayPhu(cfg) {
  const m = Array.isArray(cfg?.may_phu) ? cfg.may_phu[0] : cfg?.may_phu;
  return m ? motMay(m) : null;
}

// Hạt giống nhieu-may-phu: mọi máy phụ của đợt, máy thứ i giữ khe `CAC_KHE_PHU[i]`; `loai` vắng = ghim lại + đường nền.
// Một object (khuôn cũ) = danh sách một máy. Vắng → [].
export function docCacMayPhu(cfg) {
  const ds = Array.isArray(cfg?.may_phu) ? cfg.may_phu : cfg?.may_phu ? [cfg.may_phu] : [];
  return ds.map((m, i) => ({ ...motMay(m), khe: CAC_KHE_PHU[i], loai: m.loai ?? LOAI_MAY_PHU }));
}

// Lệnh dựng/hạ lane DB của kho (khoá `lan_db` của đợt). Vắng = không lượt nào được mang `--db`.
export const docLanDb = (cfg) => (cfg?.lan_db ? { len: cfg.lan_db.len, xuong: cfg.lan_db.xuong } : null);

// Tệp sống/chết của một khe phụ: `may-phu.json` cho khe `phu` (như bản một máy), `may-<khe>.json` cho khe khác.
export const tepSongMayPhu = (khe = KHE_PHU) => (khe === KHE_PHU ? TEP_MAY_PHU : `may-${khe}.json`);

// Bên đọc của `<đợt>/may-phu.json` (bên ghi: danhDauChet). Vắng hay hết hạn chết → sống.
export function songMayPhu(thuMuc, nowMs, khe = KHE_PHU) {
  const t = docJson(path.join(thuMuc, tepSongMayPhu(khe)), null);
  if (t?.song === false && Date.parse(t.den) > nowMs) return { song: false, ly_do: t.ly_do ?? null };
  return { song: true, ly_do: null };
}

function danhDauChet(thuMuc, { khe = KHE_PHU, lyDo, nowMs, phut }) {
  ghiJsonNguyenTu(path.join(thuMuc, tepSongMayPhu(khe)), { song: false, den: new Date(nowMs + phut * 60_000).toISOString(), ly_do: lyDo, luc: new Date(nowMs).toISOString() });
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
      // Chuỗi lệnh (`sh -c '…'`) mang đường tuyệt đối của worktree máy chính: không dịch được, chạy ở máy phụ là chạy sai
      // chỗ một cách lặng lẽ — từ chối để lượt về máy chính.
      if (tok.includes(`${worktree}/`) || tok.includes(`${worktree} `) || tok.endsWith(worktree)) return { loi: `lệnh có đường của worktree máy chính nằm trong một đối số, không dịch được sang máy phụ: ${tok}` };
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
// Lệnh nặng chạy dưới `dung-cay.mjs` của máy phụ: stdin của nó là kết nối ssh, nên máy chính đóng kết nối (dừng lượt,
// hay chết) là cây trên máy phụ bị dừng và lane bị hạ — trên đúng kết nối ấy. Lượt trước còn sống (kết nối đứt giữa
// lượt) bị dừng TRƯỚC khi worktree bị đặt lại.
export function kichBanTuXa({ may, sha, wip, slug, lenh, canCo, nhanhKq, dungCay, lan = null, lanCfg = null }) {
  const hong = (s) => `hong ${nhayCung(s)}`;
  const choGiay = Math.ceil(CHO_TU_XA_MS / 1000);
  const coLan = lan ? ` --db ${lan.ten}:${lan.cong} --len ${nhayCung(lanCfg.len)} --xuong ${nhayCung(lanCfg.xuong)}` : '';
  return [
    'set -u',
    `hong() { echo "may-phu: $1" >&2; exit ${MA_HONG_TRUOC}; }`,
    ...Object.entries(DANH_TINH).map(([k, v]) => `export ${k}=${nhayCung(v)}`),
    `cd ${nhayCung(may.kho)} || ${hong(`không vào được kho ${may.kho}`)}`,
    `WT=${duongMayPhu(may.thuMucWorktree)}/${nhayCung(`may-phu-${path.basename(may.kho)}`)}`,
    `CU="$(cat "$WT.pid" 2>/dev/null)"`,
    `if [ -n "$CU" ] && kill -0 "$CU" 2>/dev/null; then echo "may-phu: lượt trước (pid $CU) còn chạy trên máy phụ — dừng nó trước" >&2; kill -TERM "$CU"; i=0; while kill -0 "$CU" 2>/dev/null && [ $i -lt ${choGiay * 10} ]; do sleep 0.1; i=$((i+1)); done; kill -0 "$CU" 2>/dev/null && ${hong('lượt trước trên máy phụ không dừng được')}; fi`,
    `if [ ! -e "$WT/.git" ]; then mkdir -p "$(dirname "$WT")" && git worktree add -q --detach -f "$WT" ${sha} >&2 || ${hong('không dựng được worktree của máy phụ')}; fi`,
    `cd "$WT" || ${hong('không vào được worktree của máy phụ')}`,
    `git reset -q --hard ${wip} && git clean -fdq && git reset -q ${sha} || ${hong(`không đặt được worktree về ${sha.slice(0, 7)}`)}`,
    ...canCo.map((p) => `[ -e ${p} ] || hong "thiếu "${p}" trên máy phụ — bản kit của máy phụ khác máy chính"`),
    ...(may.lenhChuanBi ? [`( ${may.lenhChuanBi} ) </dev/null >&2 || ${hong('lệnh chuẩn bị của máy phụ hỏng')}`] : []),
    'MOC="$(mktemp)"',
    'echo "may-phu: chạy ở $(hostname):$WT" >&2',
    `node ${dungCay} --theo-stdin --pid-tep "$WT.pid"${coLan} -- sh -c ${nhayCung(lenh)}`,
    'MA=$?',
    ...(lan ? [`[ "$MA" != ${MA_LAN_HONG} ] || ${hong(`không dựng được lane ${lan.ten}:${lan.cong} trên máy phụ`)}`] : []),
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
  ssh: (may, kichBan) => boSsh(spawn('ssh', [...SSH_CO, '--', may.ssh, `zsh -lc ${nhayCung(kichBan)}`], { stdio: ['pipe', 'inherit', 'pipe'] })),
  ghiRa: (s) => process.stderr.write(`${s}\n`),
};

// Một kết nối đang chạy: `xong` (mã + đuôi stderr), `dung()` đóng stdin — tín hiệu dừng cho `dung-cay.mjs` ở đầu kia —,
// `giet()` cắt kết nối khi đầu kia không trả lời. stdin giữ mở suốt lượt và không bao giờ được ghi.
export function boSsh(con, { ra = (b) => process.stderr.write(b) } = {}) {
  let duoi = '';
  con.stdin?.on('error', () => {});
  con.stderr?.on('data', (b) => {
    ra(b);
    duoi = (duoi + b.toString()).slice(-16_384);
  });
  const xong = new Promise((res) => {
    con.on('error', (e) => res({ status: MA_SSH_HONG, stderr: e.message }));
    con.on('close', (ma) => res({ status: ma ?? MA_SSH_HONG, stderr: duoi }));
  });
  return { xong, dung: () => con.stdin?.end(), giet: () => con.kill('SIGKILL') };
}
// Bản io cũ trả thẳng kết quả (hay một Promise): bọc cho cùng hình dạng.
const laLuotSsh = (h) => (h && typeof h.dung === 'function' && h.xong ? h : { xong: Promise.resolve(h), dung: () => {}, giet: () => {} });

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
// Đường của `dung-cay.mjs` trên máy phụ: đường plugin đi theo `$HOME` của máy phụ; đường khác (bản kit chạy từ một bản
// sao) giữ nguyên. Cả hai phải có mặt trên máy phụ, không thì lượt hỏng trước khi chạy.
function duongDungCay() {
  const p = path.join(thuMucGoi(), 'dung-cay.mjs');
  const i = p.indexOf('/.claude/plugins/');
  return i === -1 ? nhayCung(p) : `"$HOME"${nhayCung(p.slice(i))}`;
}

// ── Soát máy phụ lúc mở và nối lại đợt (hồ sơ soat-may-phu-luc-mo-dot) ─────────────────────────────────────────────────
// Một lệnh ssh ngắn hỏi đúng các điều lượt thật cần, rút từ CÙNG các mảnh của lượt thật (bọc đường kho, đường gói trên máy
// phụ, cờ ssh, `zsh -lc`) để soát và lượt không trôi khỏi nhau. Chỉ báo — không đánh dấu máy phụ chết, không chặn đợt.
const MUC_SOAT = ['kho', 'git', 'node', 'ban-goi'];

export function kichBanSoat(may) {
  return [
    `if cd ${nhayCung(may.kho)} 2>/dev/null; then echo soat-may-phu:kho:co;`,
    '  if git rev-parse --git-dir >/dev/null 2>&1; then echo soat-may-phu:git:co; else echo soat-may-phu:git:thieu; fi',
    'else echo soat-may-phu:kho:thieu; fi',
    'if command -v node >/dev/null 2>&1; then echo soat-may-phu:node:co; else echo soat-may-phu:node:thieu; fi',
    `if [ -e ${duongDungCay()} ]; then echo soat-may-phu:ban-goi:co; else echo soat-may-phu:ban-goi:thieu; fi`,
  ].join('\n');
}

// Chỉ nhận dòng mở đầu đúng tiền tố — dòng rác của tệp khởi động shell trên máy phụ bị bỏ qua.
export function docKetQuaSoat(stdout) {
  const kq = {};
  for (const l of String(stdout ?? '').split('\n')) {
    const m = l.trim().match(/^soat-may-phu:([a-z-]+):(co|thieu)$/);
    if (m && MUC_SOAT.includes(m[1])) kq[m[1]] = m[2];
  }
  return Object.keys(kq).length ? kq : null;
}

const banGoiNay = () => docJson(path.join(thuMucGoi(), '..', '.claude-plugin', 'plugin.json'), {})?.version ?? docJson(path.join(HERE, 'PHIEN-BAN.json'), {})?.phien_ban ?? '?';
const duongGoiChu = () => {
  const p = path.join(thuMucGoi(), 'dung-cay.mjs');
  const i = p.indexOf('/.claude/plugins/');
  return i === -1 ? p : `~${p.slice(i)}`;
};

// null = đợt không khai máy phụ (không gọi ssh). Ngược lại {may, khe, thieu[, ket_noi]}: thieu rỗng = đủ điều kiện.
// Đợt khai danh sách máy (hạt giống nhieu-may-phu) → một kết quả mỗi máy, theo thứ tự khai; một object → một kết quả như cũ.
export function soatMayPhu(cfg, { tranMs = TRAN_MAC_DINH_MS, chay = spawnSync } = {}) {
  const ds = docCacMayPhu(cfg);
  const may = ds[0];
  if (!may) return null;
  const kq = ds.map((may) => soatMotMay(may, { tranMs, chay }));
  return Array.isArray(cfg.may_phu) ? kq : kq[0];
}

function soatMotMay(may, { tranMs, chay }) {
  const r = chay('ssh', [...SSH_CO, '--', may.ssh, `zsh -lc ${nhayCung(kichBanSoat(may))}`], {
    timeout: tranMs,
    killSignal: 'SIGKILL',
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const ketNoi = (cau) => ({ may: may.ten, khe: may.khe, ssh: may.ssh, kho: may.kho, thieu: ['ket-noi'], ket_noi: cau });
  if (r.error?.code === 'ETIMEDOUT' || (r.signal && r.status === null)) return ketNoi(`ssh «${may.ssh}» không trả lời trong ${Math.round(tranMs / 1000)}″`);
  if (r.error) return ketNoi(`không chạy được ssh: ${r.error.code ?? r.error.message}`);
  if (r.status === MA_SSH_HONG) {
    const cuoi = String(r.stderr ?? '').trim().split('\n').at(-1) || 'thoát 255';
    return ketNoi(`không nối được qua ssh «${may.ssh}»: ${cuoi}`);
  }
  const kq = docKetQuaSoat(r.stdout);
  if (!kq) return ketNoi(`máy phụ không trả kết quả soát qua ssh «${may.ssh}» (thoát ${r.status})`);
  const thieu = MUC_SOAT.filter((m) => kq[m] === 'thieu');
  return { may: may.ten, khe: may.khe, ssh: may.ssh, kho: may.kho, thieu };
}

// Một câu cho người: điều thiếu nối bằng «; », kết bằng lời «đợt vẫn mở». Chỉ gọi khi thieu không rỗng.
export function cauSoat(kq) {
  const manh = {
    kho: `không vào được kho «${kq.kho}» — khai đường tuyệt đối tới bản clone của kho TRÊN máy phụ`,
    git: `«${kq.kho}» không phải bản clone git`,
    node: 'không có node trong zsh -l',
    'ban-goi': `thiếu bản gói dieu-phoi ${banGoiNay()} ở ${duongGoiChu()}`,
    'ket-noi': kq.ket_noi,
  };
  return `máy phụ «${kq.may}» chưa dùng được: ${kq.thieu.map((m) => manh[m]).join('; ')} — đợt vẫn mở; lượt ghim lại và đường nền chạy ở máy chính khi máy phụ hỏng`;
}

async function chayTuXa({ may, chu, wt, lenh, io, nowMs, lan = null, lanCfg = null, signal = null }) {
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
  const dungCay = duongDungCay();
  const luot = laLuotSsh(io.ssh(may, kichBanTuXa({ may, sha, wip, slug: chu.slug ?? '', lenh: lenh.lenh, canCo: [...lenh.canCo, dungCay], nhanhKq, dungCay, lan, lanCfg })));
  const dung = signal ? dungTuXaKhi(signal, luot, io) : null;
  const r = await luot.xong;
  const t2 = nowMs();
  if (dung?.daGoi()) return { dung: await dung.bao(r) };
  dung?.go();
  if (r.status === MA_SSH_HONG) return { hong: `ssh tới ${may.ssh} thoát 255 (máy phụ không tới hay mất kết nối giữa lượt)`, matKetNoi: true };
  if (r.status === MA_HONG_TRUOC) return { hong: dongHong(r.stderr) ?? `máy phụ hỏng trước khi chạy (mã ${MA_HONG_TRUOC})` };
  if (r.status !== 0) return { hong: `gom kết quả trên máy phụ hỏng (mã ${r.status})` };
  const refKq = `refs/may-phu/kq/${chu.phien}`;
  try {
    git(wt, ['fetch', '-q', dich, `+refs/heads/${nhanhKq}:${refKq}`], { env: envDay });
  } catch (e) {
    return { hong: `kéo kết quả từ ${may.ten} về hỏng: ${loiNgan(e)}` };
  }
  const ma = Number(/may-phu ma=(\d+)/.exec(gitChu(wt, ['log', '-1', '--format=%s', refKq]))?.[1] ?? 1);
  // Lượt chấm (s4): run-log, báo cáo và bằng chứng do phiên máy chính ghi — `_acceptance/` của máy phụ không áp về,
  // chỉ tạo phẩm `.acceptance-runs/<slug>/` của bộ suite.
  const loiAp = apKetQua(wt, { wip, refKq, slug: chu.slug ?? '', boAcceptance: chu.loai === 's4' });
  return { ma: loiAp ? 1 : ma, loiAp, chang: { day_s: (t1 - t0) / 1000, chay_s: (t2 - t1) / 1000, ve_s: (nowMs() - t2) / 1000 } };
}

// Lệnh dừng tới giữa lượt máy phụ: đóng stdin của kết nối, chờ đầu kia dừng cây và hạ lane, cắt kết nối nếu quá hạn.
// Báo cáo dừng là dòng `dung-cay:` cuối của đầu kia; thiếu nó thì nói thẳng là chưa xác minh.
function dungTuXaKhi(signal, luot, io) {
  let goi = false;
  let quaHan = false;
  let hen = null;
  const f = () => {
    goi = true;
    io.ghiRa('may-phu: dừng lượt trên máy phụ — đóng kết nối, chờ máy phụ dừng cây và hạ lane');
    luot.dung();
    hen = setTimeout(() => {
      quaHan = true;
      luot.giet();
    }, CHO_TU_XA_MS);
  };
  if (signal.aborted) f();
  else signal.addEventListener('abort', f, { once: true });
  return {
    daGoi: () => goi,
    go: () => signal.removeEventListener('abort', f),
    bao: async (r) => {
      clearTimeout(hen);
      const b = docBao(r.stderr);
      if (quaHan || !b?.dung) return { xac_minh: false, ly_do: quaHan ? `máy phụ không đóng kết nối trong ${CHO_TU_XA_MS / 1000}″ — đã cắt` : `máy phụ không gửi báo cáo dừng (ssh thoát ${r.status})` };
      return { xac_minh: b.dung.con_lai.length === 0, ...b.dung, lan: b.lan };
    },
  };
}

// Phần `_acceptance/` đổi so cây đã gửi đi → áp vào cây làm việc; tạo phẩm `.acceptance-runs/<slug>/` → ghi tệp. Rác
// ngoài hai chỗ ấy không theo về. Trả lỗi (chuỗi) hoặc null.
function apKetQua(wt, { wip, refKq, slug, boAcceptance = false }) {
  const vaRa = boAcceptance ? '' : git(wt, ['diff', '--binary', wip, refKq, '--', '_acceptance'], { input: '' });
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
function nhaKhePhu(thuMuc, chu, khe, haTang) {
  ghiKetQuaNha(thuMuc, khe, { ma: null, haTang });
  fs.rmSync(path.join(thuMuc, 'khoa', khe), { recursive: true, force: true });
  ghiSuKien(thuMuc, { loai: 'nha', tai_nguyen: khe, phien: chu.phien, slug: chu.slug ?? null, ma: null });
}

function xepLaiDon(thuMuc, chu, nowMs) {
  const luc = new Date(nowMs).toISOString();
  const xinLuc = chu.xin_luc ?? luc;
  ghiJsonNguyenTu(path.join(thuMuc, 'xin', `${chu.phien}-${chu.loai}.json`), {
    phien: chu.phien,
    slug: chu.slug ?? null,
    loai: chu.loai,
    luc: xinLuc,
    worktree: chu.worktree,
    khong_phu: true,
  });
  // Cùng khuôn dòng `xin-luot` của ghi.mjs: giờ xin GỐC, thêm `xep_lai`.
  ghiSuKien(thuMuc, { luc, loai: 'xin-luot', phien: chu.phien, don: chu.loai, hang: chu.slug ?? null, xin_luc: xinLuc, xep_lai: true, can_phan: false });
}

async function choKhoaThat({ thuMuc, phien, loai, tn, ghiRa, signal = null }) {
  const pChu = path.join(thuMuc, 'khoa', tn, 'chu.json');
  const pDon = path.join(thuMuc, 'xin', `${phien}-${loai}.json`);
  ghiRa(`may-phu: chờ khoá ${tn} của máy chính cho ${phien}`);
  for (;;) {
    if (signal?.aborted) return false;
    if (docJson(pChu, null)?.phien === phien) return true;
    if (!fs.existsSync(pDon)) return docJson(pChu, null)?.phien === phien;
    await new Promise((r) => setTimeout(r, CHO_KHOA_MS));
  }
}

// Lượt ở máy chính: cùng bộ dừng cây và cùng luật lane như máy phụ (dung-cay.mjs).
async function chayTaiCho(lenh, cwd, { lan, lanCfg, signal, ghiRa, anHanMs }) {
  if (signal?.aborted) return MA_DUNG;
  const luot = chayLuot({ lenh, cwd, lan, lanCfg, ghiRa, anHanMs });
  const f = () => luot.dung('lượt bị dừng');
  signal?.addEventListener('abort', f, { once: true });
  const kq = await luot.ketQua;
  signal?.removeEventListener('abort', f);
  if (kq.dung) ghiRa(`may-phu: đã dừng lượt ở máy chính — TERM ${kq.dung.term}, KILL ${kq.dung.kill}, còn sống ${kq.dung.con_lai.length}`);
  return kq.ma;
}

// Khe phụ dãy của cwd đang giữ (một dãy giữ nhiều nhất một khe phụ mỗi lúc — bộ phát lịch cấp mỗi đơn một khoá).
function nguCanh(cwd) {
  const thuMuc = timThuMucDot(cwd);
  if (!thuMuc) return { thuMuc: null, cfg: null, phu: null };
  const cfg = docCauHinh(thuMuc);
  const ds = docCacMayPhu(cfg);
  if (ds.length === 0) return { thuMuc, cfg, phu: null };
  const phien = phienCuaCwd(docHangViec(thuMuc), cwd);
  if (!phien) return { thuMuc, cfg, phu: null };
  for (const may of ds) {
    const chu = docJson(path.join(thuMuc, 'khoa', may.khe, 'chu.json'), null);
    if (chu?.phien === phien) return { thuMuc, cfg, phu: { may, chu, khe: may.khe } };
  }
  return { thuMuc, cfg, phu: null };
}

// Lõi của lệnh bọc. Trả {ma, khe}: tên khe phụ (`phu`, `phu-2`…) khi kết quả đến từ máy phụ, `chinh` khi lệnh chạy ở
// máy chính. `db` (`<lane>:<cổng>`): lượt tự dựng lane đó trước khi chạy và hạ nó khi xong hay bị dừng — ở máy nào chạy
// lượt thì ở máy ấy. `signal` (AbortSignal): dừng lượt — dừng cả cây, hạ lane, không chuyển máy.
// `xuatXu` (hạt giống nhieu-may-phu, cờ `--xuat-xu`): khi lệnh đã chạy, dòng stderr CUỐI là `may-phu-xuat-xu: <máy> <khe>`
// — bên đọc là lượt chấm (acceptance-verify.js), ghi máy chạy bộ suite vào dòng run-log. Vắng cờ → không in dòng ấy.
export const TIEN_TO_XUAT_XU = 'may-phu-xuat-xu: ';
export async function chayLenhNang({ cwd, lenh, db = null, xuatXu = false, signal = null, io = ioThat, nowMs = Date.now, choKhoaChinh = choKhoaThat, anHanMs = AN_HAN_MS }) {
  const nc = nguCanh(cwd);
  const lan = db ? docLan(db) : null;
  if (db && !lan) return { ma: 2, khe: null, loi: `--db phải có dạng <lane>:<cổng> (nhận «${db}»)` };
  const lanCfg = docLanDb(nc.cfg);
  if (lan && !lanCfg) return { ma: 2, khe: null, loi: 'lượt mang --db mà dieu-phoi.config.json của đợt không khai lan_db {len, xuong}' };
  const taiCho = { lan, lanCfg, signal, ghiRa: io.ghiRa, anHanMs };
  const xong = (ma, khe, tenMay) => {
    if (xuatXu) io.ghiRa(`${TIEN_TO_XUAT_XU}${tenMay} ${khe}`);
    return { ma, khe };
  };
  if (!nc.phu) return xong(await chayTaiCho(lenh, cwd, taiCho), 'chinh', tenMayChinh());
  const { thuMuc } = nc;
  const { may, chu, khe } = nc.phu;
  const dich = dichLenh(lenh, { worktree: chu.worktree });
  const kq = dich.loi ? { hong: dich.loi, khongDoMay: true } : await chayTuXa({ may, chu, wt: chu.worktree, lenh: dich, io, nowMs, lan, lanCfg, signal });
  if (kq.dung) {
    ghiSuKien(thuMuc, { loai: 'may-phu-dung', may: may.ten, tai_nguyen: khe, phien: chu.phien, slug: chu.slug ?? null, ...kq.dung, can_phan: !kq.dung.xac_minh });
    io.ghiRa(
      kq.dung.xac_minh
        ? `may-phu: đã dừng lượt trên ${may.ten} — TERM ${kq.dung.term}, KILL ${kq.dung.kill}, không còn tiến trình nào${kq.dung.lan ? `, lane ${kq.dung.lan.ten} hạ mã ${kq.dung.lan.xuong}` : ''}`
        : `may-phu: dừng lượt trên ${may.ten} CHƯA xác minh — ${kq.dung.ly_do ?? `còn sống ${kq.dung.con_lai.join(', ')}`}`,
    );
    return { ma: MA_DUNG, khe };
  }
  if (!kq.hong) {
    ghiChang(thuMuc, khe, kq.chang);
    ghiKetQuaNha(thuMuc, khe, { ma: kq.ma, haTang: kq.loiAp ?? null });
    ghiSuKien(thuMuc, { loai: 'may-phu-xong', may: may.ten, tai_nguyen: khe, phien: chu.phien, slug: chu.slug ?? null, ma: kq.ma, chang: kq.chang });
    if (kq.loiAp) io.ghiRa(`may-phu: ${kq.loiAp}`);
    return xong(kq.ma, khe, may.ten);
  }
  const now = nowMs();
  // Lệnh không dịch được là lỗi của lệnh, không phải của máy phụ: không đánh dấu chết. Máy chết là RIÊNG máy của khe này.
  if (!kq.khongDoMay) danhDauChet(thuMuc, { khe, lyDo: kq.hong, nowMs: now, phut: may.chetPhut });
  nhaKhePhu(thuMuc, chu, khe, `máy phụ ${may.ten}: ${kq.hong} — chuyển về máy chính`);
  // Kết nối đứt giữa lượt: cây trên máy phụ có thể còn sống. Nó tự dừng và hạ lane khi đầu kia thấy kết nối đóng, và
  // lượt kế trên máy phụ dừng nó trước khi chạy — máy chính không xác minh được từ đây, nên ghi thẳng như vậy.
  const cayTuXa = kq.matKetNoi ? { cay_tu_xa: 'chưa xác minh — dung-cay.mjs trên máy phụ dừng cây và hạ lane khi kết nối đóng; lượt kế trên máy phụ dừng lượt cũ còn sống trước khi chạy' } : {};
  ghiSuKien(thuMuc, { loai: 'may-phu-hong', may: may.ten, tai_nguyen: khe, phien: chu.phien, slug: chu.slug ?? null, ly_do: kq.hong, ...cayTuXa, can_phan: true });
  xepLaiDon(thuMuc, chu, now);
  io.ghiRa(`may-phu: ${kq.hong} — chuyển về máy chính`);
  const tn = giaiTaiNguyen(chu.loai);
  if (!(await choKhoaChinh({ thuMuc, phien: chu.phien, loai: chu.loai, tn, ghiRa: io.ghiRa, signal }))) return { ma: signal?.aborted ? MA_DUNG : 1, khe: 'chinh' };
  return xong(await chayTaiCho(lenh, cwd, taiCho), 'chinh', tenMayChinh());
}

const DUNG_CLI = 'dùng: may-phu.mjs [--xuat-xu] [--db <lane>:<cổng>] -- <lệnh nặng> [đối số…]\n';

// Cờ trước `--`: `--xuat-xu` và `--db <lane>:<cổng>`, thứ tự nào cũng được, mỗi cờ một lần. Cờ lạ → null.
export function docCoCli(co) {
  const ra = { db: null, xuatXu: false };
  for (let i = 0; i < co.length; i++) {
    if (co[i] === '--xuat-xu' && !ra.xuatXu) ra.xuatXu = true;
    else if (co[i] === '--db' && ra.db === null && co[i + 1] !== undefined) ra.db = co[++i];
    else return null;
  }
  return ra;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1])) {
  const doiSo = process.argv.slice(2);
  const ngan = doiSo.indexOf('--');
  const lenh = ngan === -1 ? [] : doiSo.slice(ngan + 1);
  const co = docCoCli(ngan === -1 ? doiSo : doiSo.slice(0, ngan));
  if (lenh.length === 0 || !co) {
    process.stderr.write(DUNG_CLI);
    process.exit(2);
  }
  const ac = new AbortController();
  for (const t of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.on(t, () => ac.abort());
  const kq = await chayLenhNang({ cwd: process.cwd(), lenh, db: co.db, xuatXu: co.xuatXu, signal: ac.signal });
  if (kq.loi) process.stderr.write(`may-phu: ${kq.loi}\n`);
  process.exit(kq.ma);
}
