#!/usr/bin/env node
// truoc-khi-day.mjs — lưới trước-gộp chạy TẠI MÁY trước mỗi lần đẩy (hồ sơ premerge-nhu-ci-truoc-khi-mo-pr, hàng C2).
//
// Vì sao tồn tại: lưới `pre-merge-check.sh` chỉ chạy ở CI, trên cây gộp nhánh chính. Đo 18/11→04/12 ở kho kit: 52 lượt
// `gate` đỏ, 12 lượt là lỗi tránh được (bằng chứng cũ, `approved_by` trống, PR thiếu hồ sơ) — 16,2 giờ từ đỏ tới xanh.
// Lệnh này chạy đúng lưới ấy trên đúng cây CI sẽ dựng, trước khi nhánh rời máy: khối tránh được thì chặn, khối dở theo
// thiết kế (vòng chưa chấm, chờ ký) thì in ra mà để đi.
//
//   node truoc-khi-day.mjs --hook                 móc PreToolUse của phiên: đọc JSON stdin, chỉ xét lệnh `git push`
//   node truoc-khi-day.mjs --root <kho> [--ag-root <acceptance-gate>]   chạy tay
//
// Kho không khai `feature_loop.pre_push_premerge: true` → thoát 0, không in byte nào, không dựng gì, không ghi sổ.
// Thoát 2 = chặn (chữ ở stderr) · 0 = đi, kể cả khi lưới không chạy được (một dòng nói vì sao — CI vẫn là chốt).
// Sổ chạy: `<git-common-dir>/truoc-khi-day.jsonl`, một dòng mỗi lần chạy (khoá sha base_sha fetch ket_qua lop chan_boi giay).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Loi, prSanSang } from './pr-san-sang.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LUOI_TU_HOST = 'plugins/acceptance-gate/scripts/pre-merge-check.sh';
const LUOI_MS = 840_000; // móc khai timeout 900 giây; chừa một phút để gỡ worktree và ghi sổ
const FETCH_MS = 30_000;
const SO = 'truoc-khi-day.jsonl';
const DONG_KHONG_CHAY = 'lưới trước khi đẩy không chạy:';
// Móc là PreToolUse: chạy TRƯỚC lệnh, nên `git commit … && git push` bị xét trên cây chưa có commit sắp tạo (ca NM7).
const DONG_TACH_LENH = 'lệnh này commit rồi mới đẩy trong cùng một lần gọi — móc xét cây TRƯỚC commit; tách thành hai lệnh (commit, rồi đẩy) để móc xét đúng cây sẽ đẩy';

// Bảng đóng DUY NHẤT của lớp dở theo thiết kế (design §Lớp). Một khối VIOLATION khớp một hàng → in ra mà đi; mọi khối
// khác — kể cả lớp chưa ai kê — là tránh được và chặn. `mau` là chuỗi có NGUYÊN VĂN trong pre-merge-check.sh (ca TK4
// kiểm), `status`/`verdict` đọc trên cây gộp. Hàng t3 thêm `ly_do`: mọi hồ sơ lưới kê dưới khối phải mang đúng lý do ấy.
// Hàng có `dieu_kien` chỉ giữ lớp khi điều kiện xét bằng git trên cây gộp đúng (`dieuKienDung`); không đọc được → tránh được.
// <<<LOP-DO-THEO-THIET-KE
export const LOP_DO_THEO_THIET_KE = [
  { lop: 'vong-chua-cham', status: ['approved', 'implemented'], verdict: null, mau: ['but no evidence-report.md', '(must be PASS to merge)', 'but human_signoff is empty (Gate 2 pending)', 'evidence is stale — code changed after verify'] },
  { lop: 'vong-chua-cham', status: ['approved'], verdict: null, mau: ['hồ sơ có bằng chứng nhưng status chưa arm cổng'] },
  { lop: 'cho-ky', status: ['verified'], verdict: ['PASS', 'PENDING-JUDGMENT'], mau: ['but human_signoff is empty (Gate 2 pending)'] },
  { lop: 'cho-ky', status: ['verified'], verdict: ['PENDING-JUDGMENT'], mau: ['(must be PASS to merge)'] },
  { lop: 'cho-ky-t3', status: ['implemented', 'verified', 'machine-cleared'], verdict: null, mau: ['no record in it is judged by the gate'], ly_do: 'chưa có chữ ký người — code t3_paths phải có người ký' },
  { lop: 'da-ky-cho-ghim-lai', status: ['signed-off', 'machine-cleared'], verdict: null, mau: ['evidence is stale — code changed after verify'], dieu_kien: 'tep-cu-tu-nhanh-chinh' },
];
// LOP-DO-THEO-THIET-KE>>>

class KhongChay extends Error {}
const khongChay = (msg) => {
  throw new KhongChay(msg);
};
const dongDau = (s) => String(s ?? '').trim().split('\n')[0];

// Đọc theo dòng đúng `feature_loop.pre_push_premerge` — cùng cách `shipDefault` của pr-san-sang, không nạp bộ đọc YAML.
export function khoaBat(root) {
  let t;
  try {
    t = fs.readFileSync(path.join(root, '_acceptance', 'config.yaml'), 'utf8');
  } catch {
    return false;
  }
  const dong = t.split('\n');
  const i = dong.findIndex((d) => /^feature_loop:\s*(#.*)?$/.test(d));
  if (i < 0) return false;
  for (let j = i + 1; j < dong.length && !/^\S/.test(dong[j]); j++) {
    const m = /^\s+pre_push_premerge:\s*(\S+)\s*(#.*)?$/.exec(dong[j]);
    if (m) return m[1] === 'true';
  }
  return false;
}

// Một khối = dòng `VIOLATION [` cộng các dòng thụt ngay dưới nó (design §Đơn vị phân lớp).
export function tachKhoi(text) {
  const ra = [];
  let cur = null;
  for (const d of String(text).split('\n')) {
    if (d.startsWith('VIOLATION [')) {
      cur = { dau: d.trimEnd(), than: [] };
      ra.push(cur);
    } else if (cur && /^\s+\S/.test(d)) cur.than.push(d.trimEnd());
    else cur = null;
  }
  return ra;
}

const tenKhoi = (dau) => /^VIOLATION \[([^\]]+)\]/.exec(dau)?.[1] ?? '';

// Hồ sơ kê dưới khối [PR] t3: dòng «    <slug>: <lý do>» giữa đề mục «Hồ sơ trong PR…» và «Cách gỡ».
function hoSoT3(than) {
  const i = than.findIndex((d) => d.includes('Hồ sơ trong PR và vì sao không tính'));
  if (i < 0) return [];
  const ra = [];
  for (const d of than.slice(i + 1)) {
    const m = /^ {4}([\w.-]+): (.+)$/.exec(d);
    if (!m) break;
    ra.push({ slug: m[1], ly_do: m[2] });
  }
  return ra;
}

// Tên lớp dở theo thiết kế, hay null = tránh được. `doc(slug)` → { status, verdict } đọc trên cây gộp, hoặc null.
export function phanLop(khoi, doc) {
  const ten = tenKhoi(khoi.dau);
  if (ten === 'PR') {
    const hang = LOP_DO_THEO_THIET_KE.find((h) => h.ly_do && h.mau.some((m) => khoi.dau.includes(m)));
    if (!hang) return null;
    const ds = hoSoT3(khoi.than);
    const hop = ds.length > 0 && ds.every((x) => x.ly_do.includes(hang.ly_do) && hang.status.includes(doc(x.slug)?.status ?? ''));
    return hop ? hang.lop : null;
  }
  const hs = doc(ten);
  if (!hs) return null;
  for (const h of LOP_DO_THEO_THIET_KE) {
    if (h.ly_do) continue;
    if (!h.mau.some((m) => khoi.dau.includes(m))) continue;
    if (!h.status.includes(hs.status)) continue;
    if (h.verdict && !h.verdict.includes(hs.verdict)) continue;
    return h.lop;
  }
  return null;
}

const frontmatter = (t, k) => new RegExp(`^${k}:[ \\t]*(\\S*)`, 'm').exec(/^---\n([\s\S]*?)\n---/.exec(t)?.[1] ?? '')?.[1] ?? '';
function docHoSo(cay, slug) {
  if (!/^[\w.-]+$/.test(slug)) return null;
  const ws = path.join(cay, '_acceptance', slug);
  let hd;
  try {
    hd = fs.readFileSync(path.join(ws, 'contract.md'), 'utf8');
  } catch {
    return null;
  }
  let bc = '';
  try {
    bc = fs.readFileSync(path.join(ws, 'evidence-report.md'), 'utf8');
  } catch {
    bc = '';
  }
  return { status: frontmatter(hd, 'status'), verdict: frontmatter(bc, 'verdict'), verified_commit: frontmatter(bc, 'verified_commit') };
}

// Lưới bỏ qua «bằng chứng cũ» và «kiểm lại bằng chứng» khi human_signoff còn trống (pre-merge-check.sh, nhánh chữ ký
// trống `continue` trước hai luật ấy) — nên hồ sơ chờ ký mà vật đổi hay báo cáo hỏng chỉ đỏ ở CI NGAY SAU khi ký. Móc soi
// trước hai luật ấy cho hồ sơ lớp cho-ky, dùng đúng bộ máy lưới dùng, và in dòng theo đúng khuôn lưới sẽ in.
const DONG_SOI_TRUOC = '    (móc soi trước chữ ký: lưới bỏ qua luật này khi human_signoff còn trống, nên CI đỏ dòng này ngay sau khi ký)';
function soiTruocChuKy(cay, slug, agDir) {
  const ra = [];
  const hs = docHoSo(cay, slug);
  const chay = (cmd, args) => {
    const r = spawnSync(cmd, args, { cwd: cay, encoding: 'utf8', maxBuffer: 64 << 20 });
    if (r.status !== 0) {
      const e = new Error(dongDau(r.stderr) || `${cmd} thoát ${r.status}`);
      e.stderr = r.stderr;
      throw e;
    }
    return r.stdout;
  };
  try {
    prSanSang({ root: cay, slug, chay, agRoot: path.dirname(agDir), chiXet: true, bao: () => {} });
  } catch (e) {
    if (e instanceof Loi && e.ma === 2) {
      const tep = /bằng chứng cũ: (.+)$/.exec(e.message)?.[1]?.split(', ') ?? null;
      ra.push(
        tep
          ? { dau: `VIOLATION [${slug}]: evidence is stale — code changed after verify (verified_commit ${hs?.verified_commit ?? '?'}); re-run verify before merge. Changed:`, than: [...tep.slice(0, 10).map((f) => `    ${f}`), DONG_SOI_TRUOC], tu_moc: true }
          : { dau: `VIOLATION [${slug}]: móc không xét được bằng chứng cũ của hồ sơ chờ ký — ${e.message}`, than: [DONG_SOI_TRUOC], tu_moc: true },
      );
    }
  }
  let cfg = '';
  try {
    cfg = fs.readFileSync(path.join(cay, '_acceptance', 'config.yaml'), 'utf8');
  } catch {
    cfg = '';
  }
  if (/^recheck:[ \t]*["']?strict\b/m.test(cfg)) {
    const recheck = path.join(agDir, 'recheck-evidence.cjs');
    const r = spawnSync(process.execPath, [recheck, path.join(cay, '_acceptance', slug, 'evidence-report.md')], { cwd: cay, encoding: 'utf8', maxBuffer: 64 << 20 });
    const out = `${r.stdout ?? ''}${r.stderr ?? ''}`.trimEnd();
    if (r.status === 1) ra.push({ dau: `VIOLATION [${slug}]: committed evidence fails re-check (recheck: strict):`, than: [...out.split('\n').map((d) => `    ${d}`), DONG_SOI_TRUOC], tu_moc: true });
    else if (r.status !== 0) ra.push({ dau: `VIOLATION [${slug}]: evidence re-check KHÔNG CHẠY ĐƯỢC (exit ${r.status ?? r.signal}) — recheck: strict coi cổng câm là cổng hỏng`, than: [DONG_SOI_TRUOC], tu_moc: true });
  }
  return ra;
}

// Hồ sơ đã ký vừa gộp nhánh chính (hồ sơ luoi-sau-chu-ky-chan-oan, ca NM8): lưới đỏ «bằng chứng cũ» vì tệp nhánh chính
// mang vào, mà lối ra duy nhất — ghim lại — cần CI chạy trên chính commit bị chặn. Lớp này chỉ giữ khi MỌI tệp cũ (dòng
// lưới in ∪ danh sách bộ xét của móc) có nội dung ở cây gộp trùng đỉnh nhánh chính: nhánh không tự đổi vật nào sau ký.
// Một tệp nhánh tự đổi, hay không đọc được danh sách → false → khối là «tránh được», chặn như trước. CI vẫn đỏ tới khi ghim lại.
function tepCuTuNhanhChinh(cay, khoi, base, agDir) {
  const slug = tenKhoi(khoi.dau);
  const tep = new Set(khoi.than.map((d) => d.trim()).filter((d) => d && !/\s/.test(d)));
  const chay = (cmd, args) => {
    const r = spawnSync(cmd, args, { cwd: cay, encoding: 'utf8', maxBuffer: 64 << 20 });
    if (r.status !== 0) throw Object.assign(new Error(dongDau(r.stderr) || `${cmd} thoát ${r.status}`), { stderr: r.stderr });
    return r.stdout;
  };
  try {
    prSanSang({ root: cay, slug, chay, agRoot: path.dirname(agDir), chiXet: true, bao: () => {} });
    return false; // bộ xét không thấy bằng chứng cũ mà lưới thấy — hai bên lệch, không đoán
  } catch (e) {
    const ds = e instanceof Loi && e.ma === 2 ? /bằng chứng cũ: (.+)$/.exec(e.message)?.[1]?.split(', ') : null;
    if (!ds) return false;
    for (const f of ds) tep.add(f);
  }
  if (!tep.size) return false;
  for (const f of tep) {
    const r = spawnSync('git', ['-c', 'core.hooksPath=/dev/null', 'diff', '--quiet', base, 'HEAD', '--', f], { cwd: cay, encoding: 'utf8' });
    if (r.status !== 0) return false;
  }
  return true;
}
const DIEU_KIEN = { 'tep-cu-tu-nhanh-chinh': tepCuTuNhanhChinh };
const LOI_RA = { 'da-ky-cho-ghim-lai': 'đã ký, vừa gộp nhánh chính — ghim lại hồ sơ (CI chạy trên commit này) rồi đẩy commit ghim lại; CI chặn gộp tới khi đó' };

function timLuoi(cay, agRoot) {
  const tuHost = path.join(cay, LUOI_TU_HOST);
  if (fs.existsSync(tuHost)) return tuHost;
  if (agRoot) {
    const p = path.join(agRoot, 'scripts', 'pre-merge-check.sh');
    return fs.existsSync(p) ? p : null;
  }
  const r = spawnSync(process.execPath, [path.join(HERE, 'resolve-plugin.mjs'), '--plugin', 'acceptance-gate', '--require', 'scripts/pre-merge-check.sh'], { encoding: 'utf8' });
  if (r.status !== 0) return null;
  const p = path.join(r.stdout.trim().split('\n').pop(), 'scripts', 'pre-merge-check.sh');
  return fs.existsSync(p) ? p : null;
}

function timNhanhChinh(git) {
  const co = (ref) => git('rev-parse', '--verify', '-q', ref).status === 0;
  const sym = git('symbolic-ref', '-q', 'refs/remotes/origin/HEAD');
  if (sym.status === 0) {
    const ten = sym.stdout.trim().replace(/^refs\/remotes\/origin\//, '');
    if (ten) return ten;
  }
  for (const ten of ['main', 'master']) if (co(`refs/remotes/origin/${ten}`) || co(`refs/heads/${ten}`)) return ten;
  return khongChay('không tìm được nhánh chính (origin/HEAD, main, master)');
}

// Dòng [PR] không mang tên hồ sơ ở đầu — gọi tên các hồ sơ lưới kê dưới nó (chỉ ở chữ in, `dau` giữ nguyên văn lưới).
const goiTen = (k) => (tenKhoi(k.dau) === 'PR' && hoSoT3(k.than).length ? ` · hồ sơ ${hoSoT3(k.than).map((x) => `[${x.slug}]`).join(' ')}` : '');
function inNhom(tieuDe, ds, nhan) {
  if (!ds.length) return [];
  return [tieuDe, ...ds.flatMap((k) => [`  ${nhan(k)}${k.dau}${goiTen(k)}`, ...k.than.map((d) => `  ${d}`), ...(LOI_RA[k.lop] ? [`    lối ra: ${LOI_RA[k.lop]}`] : [])])];
}

// Lõi. Không in gì — trả { ket_qua, ma, chu, khoi, so } cho hai đường vào (móc phiên, pr-san-sang) tự in.
export function truocKhiDay({ root, agRoot = process.env.TRUOC_KHI_DAY_AG_ROOT || null, fetchMs = FETCH_MS } = {}) {
  const t0 = Date.now();
  const git = (...a) => spawnSync('git', ['-c', 'core.hooksPath=/dev/null', ...a], { cwd: root, encoding: 'utf8', env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }, maxBuffer: 64 << 20 });
  const g = (...a) => {
    const r = git(...a);
    if (r.status !== 0) khongChay(`lỗi git (${a[0]}): ${dongDau(r.stderr) || `thoát ${r.status}`}`);
    return r.stdout.trim();
  };
  const so = { at: new Date(t0).toISOString(), sha: null, base_sha: null, fetch: null, ket_qua: null, lop: [], chan_boi: [], giay: 0 };
  let commonDir = null;
  let wtGoc = null;
  let wt = null;
  let kq;
  try {
    commonDir = path.resolve(root, g('rev-parse', '--git-common-dir'));
    so.sha = g('rev-parse', 'HEAD');
    const nhanh = g('rev-parse', '--abbrev-ref', 'HEAD');
    if (nhanh === 'HEAD') khongChay('HEAD tách rời — không có nhánh để xét');
    const chinh = timNhanhChinh(git);
    if (nhanh === chinh) khongChay(`đang đứng trên nhánh chính ${chinh}`);
    const f = spawnSync('git', ['fetch', '-q', '--no-tags', 'origin', `+refs/heads/${chinh}:refs/remotes/origin/${chinh}`], { cwd: root, encoding: 'utf8', timeout: fetchMs, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } });
    so.fetch = f.status === 0 ? 'ok' : 'loi';
    const baseRef = git('rev-parse', '--verify', '-q', `refs/remotes/origin/${chinh}`).status === 0 ? `refs/remotes/origin/${chinh}` : `refs/heads/${chinh}`;
    so.base_sha = g('rev-parse', baseRef);
    git('worktree', 'prune');
    const mt = git('merge-tree', '--write-tree', so.base_sha, so.sha);
    if (mt.status === 1) khongChay(`xung đột khi gộp ${nhanh} vào ${chinh} — gộp nhánh chính vào nhánh rồi đẩy lại`);
    if (mt.status !== 0) khongChay(`lỗi git khi dựng cây gộp: ${dongDau(mt.stderr)}`);
    const tree = mt.stdout.trim().split('\n')[0];
    const ct = spawnSync('git', ['commit-tree', tree, '-p', so.base_sha, '-p', so.sha, '-m', `truoc-khi-day: gộp ${nhanh} vào ${chinh}`], {
      cwd: root,
      encoding: 'utf8',
      env: { ...process.env, GIT_AUTHOR_NAME: 'truoc-khi-day', GIT_AUTHOR_EMAIL: 'truoc-khi-day@localhost', GIT_COMMITTER_NAME: 'truoc-khi-day', GIT_COMMITTER_EMAIL: 'truoc-khi-day@localhost' },
    });
    if (ct.status !== 0) khongChay(`lỗi git khi dựng commit gộp: ${dongDau(ct.stderr)}`);
    wtGoc = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'truoc-khi-day-')));
    wt = path.join(wtGoc, 'cay');
    g('worktree', 'add', '--detach', '-q', wt, ct.stdout.trim());
    const luoi = timLuoi(wt, agRoot);
    if (!luoi) khongChay(`không tìm được lưới trước-gộp (${agRoot ? `${agRoot}/scripts/pre-merge-check.sh` : 'cây không tự host, resolve-plugin không ra gói acceptance-gate'})`);
    const r = spawnSync('bash', [luoi, wt], { cwd: wt, encoding: 'utf8', timeout: LUOI_MS, maxBuffer: 64 << 20, env: { ...process.env, PRE_MERGE_BASE: so.base_sha } });
    if (r.error || r.signal) khongChay(`lưới không chạy xong (${r.error ? r.error.code || r.error.message : r.signal})`);
    const khoi = tachKhoi(`${r.stdout}\n${r.stderr}`);
    const doc = (slug) => docHoSo(wt, slug);
    for (const k of khoi) k.lop = phanLop(k, doc);
    for (const k of khoi) {
      const dk = LOP_DO_THEO_THIET_KE.find((h) => h.lop === k.lop && h.dieu_kien)?.dieu_kien;
      if (dk && !DIEU_KIEN[dk](wt, k, so.base_sha, path.dirname(luoi))) k.lop = null;
    }
    if (r.status === 0) {
      const canh = khoi.length ? [`lưới trước khi đẩy: lưới thoát 0 mà đầu ra có ${khoi.length} dòng VIOLATION — mã thoát của lưới là phán quyết, cho đi`, ...khoi.map((k) => `  ${k.dau}`)] : [];
      kq = { ket_qua: 'di', ma: 0, chu: canh.join('\n'), khoi };
    } else if (!khoi.length) {
      const duoi = `${r.stdout}\n${r.stderr}`.trim().split('\n').slice(-5).map((d) => `  ${d}`);
      kq = { ket_qua: 'chan', ma: 2, chu: [`lưới trước khi đẩy: CHẶN — lưới đỏ mà không đọc được dòng vi phạm (mã ${r.status})`, ...duoi].join('\n'), khoi };
      so.chan_boi = [`lưới đỏ mà không đọc được dòng vi phạm (mã ${r.status})`];
    } else {
      const choKy = [...new Set(khoi.filter((k) => k.lop === 'cho-ky').map((k) => tenKhoi(k.dau)))];
      const them = choKy.flatMap((s) => soiTruocChuKy(wt, s, path.dirname(luoi)));
      const chan = [...khoi.filter((k) => !k.lop), ...them];
      const di = khoi.filter((k) => k.lop);
      so.lop = [...new Set(di.map((k) => k.lop))];
      so.chan_boi = chan.map((k) => k.dau);
      const dau = chan.length
        ? `lưới trước khi đẩy: CHẶN — ${chan.length} vi phạm tránh được trên cây gộp ${nhanh} vào ${chinh} @${so.base_sha.slice(0, 7)}; CI sẽ đỏ đúng các dòng này`
        : `lưới trước khi đẩy: đi — ${di.length} dòng dở theo thiết kế trên cây gộp ${nhanh} vào ${chinh} @${so.base_sha.slice(0, 7)} (CI vẫn đỏ các dòng này tới khi vòng xong)`;
      const chu = [dau, ...inNhom('chặn:', chan, () => ''), ...inNhom('dở theo thiết kế:', di, (k) => `[${k.lop}] `)].join('\n');
      kq = { ket_qua: chan.length ? 'chan' : 'di', ma: chan.length ? 2 : 0, chu, khoi: [...khoi, ...them] };
    }
  } catch (e) {
    const ly = e instanceof KhongChay ? e.message : `lỗi không lường (${dongDau(e.message)})`;
    kq = { ket_qua: 'khong-chay', ma: 0, chu: `${DONG_KHONG_CHAY} ${ly}`, khoi: [] };
    so.lop = [ly];
  } finally {
    if (wt) git('worktree', 'remove', '--force', wt);
    if (wtGoc) fs.rmSync(wtGoc, { recursive: true, force: true });
    if (wt) git('worktree', 'prune');
  }
  so.ket_qua = kq.ket_qua;
  so.giay = Math.round((Date.now() - t0) / 100) / 10;
  if (commonDir) {
    try {
      fs.appendFileSync(path.join(commonDir, SO), `${JSON.stringify(so)}\n`);
    } catch {
      // sổ là đường đo, không phải cổng — ghi hỏng không đổi phán quyết
    }
  }
  return { ...kq, so };
}

// Nhận một lệnh Bash của phiên: trả { dir } khi nó có một lần `git push` thật (không --delete/-d/--tags/--dry-run/-n),
// null khi không. Theo `cd <dir> &&` và `git -C <dir>` để xét đúng kho được đẩy.
export function laGitPush(command, cwd) {
  let noi = cwd || process.cwd();
  let commitTruoc = false;
  for (const doan of String(command ?? '').split(/&&|\|\||;|\||\n/)) {
    const tu = (doan.match(/"[^"]*"|'[^']*'|\S+/g) ?? []).map((t) => t.replace(/^["']|["']$/g, ''));
    if (tu[0] === 'cd' && tu[1]) {
      noi = path.resolve(noi, tu[1]);
      continue;
    }
    let i = tu.findIndex((t) => path.basename(t) === 'git');
    if (i < 0) continue;
    let dir = noi;
    i += 1;
    while (i < tu.length && tu[i].startsWith('-')) {
      if (tu[i] === '-C') {
        dir = path.resolve(noi, tu[i + 1] ?? '.');
        i += 2;
      } else if (tu[i] === '-c') i += 2;
      else i += 1;
    }
    if (tu[i] === 'commit') commitTruoc = true;
    if (tu[i] !== 'push') continue;
    const thamSo = tu.slice(i + 1);
    if (thamSo.some((t) => ['--delete', '-d', '--tags', '--dry-run', '-n'].includes(t) || t.startsWith(':'))) continue;
    return { dir, commitTruoc };
  }
  return null;
}

function chayMoc() {
  let vao;
  try {
    vao = JSON.parse(fs.readFileSync(0, 'utf8'));
  } catch {
    return 0;
  }
  const day = laGitPush(vao?.tool_input?.command, vao?.cwd);
  if (!day) return 0;
  const top = spawnSync('git', ['rev-parse', '--show-toplevel'], { cwd: day.dir, encoding: 'utf8' });
  if (top.status !== 0) return 0;
  const root = top.stdout.trim();
  if (!khoaBat(root)) return 0;
  const kq = truocKhiDay({ root });
  if (kq.ma === 2) {
    process.stderr.write(`${kq.chu}\n`);
    if (day.commitTruoc) process.stderr.write(`${DONG_TACH_LENH}\n`);
    return 2;
  }
  if (kq.chu) process.stdout.write(`${JSON.stringify({ systemMessage: kq.chu })}\n`);
  return 0;
}

function doiSo(argv) {
  const co = {};
  for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) co[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
  return co;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1])) {
  const co = doiSo(process.argv.slice(2));
  if (co.hook === true) process.exit(chayMoc());
  const root = path.resolve(typeof co.root === 'string' ? co.root : '.');
  if (!khoaBat(root)) process.exit(0);
  const kq = truocKhiDay({ root, agRoot: typeof co['ag-root'] === 'string' ? path.resolve(co['ag-root']) : undefined });
  const out = kq.chu || `lưới trước khi đẩy: sạch (${kq.so.giay} giây)`;
  (kq.ma === 2 ? process.stderr : process.stdout).write(`${out}\n`);
  process.exit(kq.ma);
}
