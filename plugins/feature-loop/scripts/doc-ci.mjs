#!/usr/bin/env node
// doc-ci.mjs — đọc kết quả từng job CI trên đúng commit lượt chấm (hồ sơ bo-test-doc-tu-ci).
//
// Kho khai `feature_loop.suites_from_ci` thì lượt chấm S4 không chạy các khoá bộ test đã khai tại máy; CI của PR chạy
// chúng song song. Bước này chạy SAU lượt chấm, NGOÀI khoá s4 của đợt: tìm lượt CI đã xong mới nhất trên đúng sha
// `verified_commit` của báo cáo, đọc kết luận TỪNG job khớp mẫu của từng khoá (không đọc kết luận cả lượt — ô `gate`
// đỏ chờ ký không phải bộ test đỏ), rồi với `--write` ghi một dòng `SUITE-<khoá>` mỗi khoá vào run-log và khối
// «Bộ test đọc từ CI» + `ci_run` vào báo cáo. Bước này chỉ HẠ phán quyết, không bao giờ nâng.
//
// Mã thoát: 0 xanh · 1 đỏ · 2 dùng sai / khoá vắng / còn giữ khoá s4 · 3 đang chờ lượt CI (không ghi byte nào) ·
// 4 ô không đọc được (có ghi) hoặc sha chưa lên PR (không ghi).
//
// `gh` gọi bằng tên trong PATH — test đặt một `gh` giả đầu PATH. `--kiem-khop <id lượt>` chỉ đối chiếu mẫu của khoá với
// ô của một lượt (răng kho kit, AC-10), không đọc hồ sơ.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { nhanBiet } from './trong-dot.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const USAGE = 'usage: doc-ci.mjs --root <kho> --slug <slug> [--ag-root <dir>] [--write] [--cho <phút>] | --root <kho> --kiem-khop <id lượt CI>';
const DO = new Set(['failure', 'timed_out', 'startup_failure']);
const NHIP_MS = Number(process.env.DOC_CI_NHIP_MS || 30000);

class Dung extends Error { constructor(ma, msg) { super(msg); this.ma = ma; } }

function doiSo(argv) {
  const BOOL = new Set(['write']);
  const VAL = new Set(['root', 'slug', 'ag-root', 'cho', 'kiem-khop']);
  const f = {};
  for (let i = 0; i < argv.length; i += 1) {
    const k = argv[i].replace(/^--/, '');
    if (BOOL.has(k)) f[k] = true;
    else if (VAL.has(k) && i + 1 < argv.length) f[k] = argv[++i];
    else throw new Dung(2, `đối số lạ: ${argv[i]}\n${USAGE}`);
  }
  if (!f.root || (!f.slug && !f['kiem-khop'])) throw new Dung(2, USAGE);
  if (f.cho !== undefined && !(Number(f.cho) >= 0)) throw new Dung(2, `--cho phải là số phút ≥ 0: ${f.cho}`);
  return f;
}

// Gốc acceptance-gate: `--ag-root` (kit tự host) → thư mục anh em trong cây nguồn → bản cài, giải bằng resolve-plugin
// (bản cài để hai gói ở hai thư mục phiên bản riêng nên đường anh em không có).
function napAg(agRoot) {
  const can = 'scripts/doc-ci-trang-thai.cjs';
  let goc = agRoot ? path.resolve(agRoot) : path.resolve(HERE, '..', '..', 'acceptance-gate');
  if (!agRoot && !fs.existsSync(path.join(goc, can))) {
    const r = spawnSync(process.execPath, [path.join(HERE, 'resolve-plugin.mjs'), '--plugin', 'acceptance-gate', '--require', can], { encoding: 'utf8' });
    if (r.status === 0 && r.stdout.trim()) goc = r.stdout.trim().split('\n').pop();
  }
  const req = createRequire(import.meta.url);
  try {
    return { core: req(path.join(goc, 'lib', 'evidence-core.cjs')), tt: req(path.join(goc, can)) };
  } catch (e) {
    throw new Dung(2, `không nạp được acceptance-gate ở ${goc} — truyền --ag-root (${String(e.message).split('\n')[0]})`);
  }
}

function gh(root, ...a) {
  const r = spawnSync('gh', a, { cwd: root, encoding: 'utf8' });
  if (r.error) throw new Dung(2, `không gọi được gh: ${r.error.message}`);
  return { ok: r.status === 0, out: r.stdout || '', err: (r.stderr || '').trim() };
}
const ghJson = (root, ...a) => {
  const r = gh(root, ...a);
  if (!r.ok) return { ok: false, err: r.err };
  try { return { ok: true, v: JSON.parse(r.out) }; } catch { return { ok: false, err: `gh trả không phải JSON: ${r.out.slice(0, 120)}` }; }
};

// Chốt (a): thợ của một đợt còn giữ khoá s4 thì không đọc CI — chờ CI trong khoá là bắt mọi dãy khác xếp hàng.
function chotKhoaS4(root, slug) {
  const s = nhanBiet(root, slug);
  if (!s.trim().startsWith('{')) return;
  let kq;
  try { kq = JSON.parse(s); } catch { return; }
  if (!kq.trong_dot || !kq.thu_muc || !kq.day) return;
  let chu = null;
  try { chu = JSON.parse(fs.readFileSync(path.join(kq.thu_muc, 'khoa', 's4', 'chu.json'), 'utf8')); } catch { chu = null; }
  if (chu && chu.phien === kq.day) throw new Dung(2, `đang giữ khoá s4 — nhả trước khi đọc CI (dãy ${kq.day})`);
}

// Kết luận của MỘT khoá từ các ô của lượt: mọi mẫu khai cho khoá phải khớp ≥ 1 ô; ô đỏ → đỏ; ô nào không `success`
// (bỏ qua, huỷ, chưa xong) → chưa đọc được; đủ `success` → xanh.
function ketLuanKhoa(key, khai, jobs, khopMau) {
  const mau = khai.dong.filter(d => d.key === key).map(d => d.mau);
  const khongKhop = mau.filter(m => !jobs.some(j => khopMau(m, j.name)));
  const o = jobs.filter(j => mau.some(m => khopMau(m, j.name)));
  const ten = o.map(j => j.name);
  if (o.some(j => DO.has(j.conclusion))) {
    const doTen = o.filter(j => DO.has(j.conclusion)).map(j => `«${j.name}» ${j.conclusion}`);
    return { key, mau, ten, kq: 'do', ly: doTen.join(', ') };
  }
  if (khongKhop.length) return { key, mau, ten, kq: 'chua', ly: `mẫu ${khongKhop.map(m => `«${m}»`).join(', ')} không khớp ô nào` };
  const lech = o.filter(j => j.conclusion !== 'success');
  if (lech.length) return { key, mau, ten, kq: 'chua', ly: lech.map(j => `«${j.name}» ${j.conclusion || j.status || 'chưa xong'}`).join(', ') };
  return { key, mau, ten, kq: 'xanh', ly: `${o.length} ô success` };
}

// Lượt CI để đọc: trên đúng sha (lọc ở ĐÂY, không tin bộ lọc phía gh), đúng workflow khi kho khai, đã xong, mới nhất.
function chonLuot(runs, sha, workflow) {
  const tren = runs.filter(r => r.headSha === sha && (!workflow || r.workflowName === workflow));
  const xong = tren.filter(r => r.status === 'completed')
    .sort((x, y) => (String(x.updatedAt) < String(y.updatedAt) ? 1 : String(x.updatedAt) > String(y.updatedAt) ? -1 : 0));
  return { tren, luot: xong[0] || null };
}

const ngu = ms => new Promise(r => setTimeout(r, ms));

async function timLuot(root, sha, khai, choPhut) {
  const batDau = Date.now();
  for (;;) {
    const r = ghJson(root, 'run', 'list', '--commit', sha, '--limit', '50',
      '--json', 'databaseId,headSha,status,conclusion,updatedAt,workflowName,event');
    if (!r.ok) throw new Dung(2, `gh run list lỗi: ${r.err}`);
    const { tren, luot } = chonLuot(Array.isArray(r.v) ? r.v : [], sha, khai.workflow);
    const phut = (Date.now() - batDau) / 60000;
    if (luot) return { luot, phut };
    if (!tren.length) {
      // Chốt (b): không lượt nào trên sha — sha không phải đầu PR thì sẽ không bao giờ có lượt; chờ là chờ mãi.
      const pr = ghJson(root, 'pr', 'view', '--json', 'headRefOid');
      if (!pr.ok || !pr.v || pr.v.headRefOid !== sha) throw new Dung(4, `sha ${sha.slice(0, 7)} chưa lên PR — không có lượt CI nào sẽ chạy trên nó; đẩy nhánh rồi chấm lại`);
    }
    if (phut * 60000 + NHIP_MS > choPhut * 60000) {
      throw new Dung(3, `đang chờ lượt CI trên ${sha.slice(0, 7)}${tren.length ? ` (lượt ${tren.map(x => x.databaseId).join(', ')} chưa xong)` : ' (chưa có lượt nào)'} · đã chờ ${phut.toFixed(1)} phút`);
    }
    await ngu(NHIP_MS);
  }
}

// ── ghi ─────────────────────────────────────────────────────────────────────
function vongCuoi(dong) {
  const t = dong.filter(o => o.kind === 'round-tally' && Number.isFinite(o.round));
  if (t.length) return t[t.length - 1].round;
  const n = dong.map(o => o.round).filter(Number.isFinite);
  return n.length ? Math.max(...n) : null;
}

function datFrontmatter(text, key, val) {
  const m = text.match(/^(---[ \t]*\r?\n)([\s\S]*?)(\r?\n---[ \t]*(?:\r?\n|$))/);
  if (!m) return `---\n${key}: ${val}\n---\n${text}`;
  const re = new RegExp(`^${key}[ \\t]*:.*$`, 'm');
  const than = re.test(m[2]) ? m[2].replace(re, `${key}: ${val}`) : `${m[2]}\n${key}: ${val}`;
  return m[1] + than + m[3] + text.slice(m[0].length);
}

const TIEU_DE = '### Bộ test đọc từ CI';
function khoiBaoCao({ id, sha, kl, rid, ts }) {
  const l = [TIEU_DE, '', `Lượt CI ${id} trên ${sha} — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.`, ''];
  for (const k of kl) {
    if (k.kq === 'xanh') l.push(`- cmd: ci:${k.key} (${k.ten.join(', ')})`, `  run_id: ${rid(k.key)}`, '  exit_code: 0', `  verified_at: ${ts}`);
    else l.push(`- khoá ${k.key}: ${k.kq === 'do' ? 'đỏ' : 'chưa đọc được'} — ${k.ly}`);
  }
  return `${l.join('\n')}\n`;
}
// Khối đứng TRONG mục Evidence (trước tiêu đề `## ` kế tiếp), không ở cuối tệp: đặt sau «## Ngoài hợp đồng» thì khối
// thành nội dung của mục ấy và bước máy đã thông đọc ra «có nội dung». Chạy lại thì thay khối cũ, không nhân đôi.
function datKhoi(text, khoi) {
  const lines = text.split('\n');
  const than = khoi.replace(/\n$/, '').split('\n');
  const i = lines.indexOf(TIEU_DE);
  if (i >= 0) {
    let j = i + 1;
    while (j < lines.length && !/^#{1,3} /.test(lines[j])) j += 1;
    return [...lines.slice(0, i), ...than, '', ...lines.slice(j)].join('\n');
  }
  const ev = lines.findIndex(l => /^## Evidence\b/.test(l));
  const chen = ev >= 0 ? lines.findIndex((l, k) => k > ev && /^## /.test(l))
    : lines.findIndex(l => /^## (Known limits|Ngoài hợp đồng)\s*$/.test(l));
  if (chen < 0) return `${text.replace(/\s*$/, '\n')}\n${khoi}`;
  return [...lines.slice(0, chen), ...than, '', ...lines.slice(chen)].join('\n');
}

function ghi({ ws, core, sha, id, kl, ma }) {
  const logP = path.join(ws, 'run-log.jsonl');
  const repP = path.join(ws, 'evidence-report.md');
  const logText = fs.existsSync(logP) ? fs.readFileSync(logP, 'utf8') : '';
  const dong = logText.split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return {}; } });
  const coRid = new Set(dong.map(o => o.run_id).filter(Boolean));
  const ts = new Date().toISOString();
  const round = vongCuoi(dong);
  const rid = key => `ci-${id}-${key}`;
  const moi = kl.filter(k => !coRid.has(rid(k.key))).map(k => JSON.stringify({
    ts, sha, round, evalId: `SUITE-${k.key}`, run_id: rid(k.key), exit_code: k.kq === 'xanh' ? 0 : 1,
    cmd: `ci:${k.key}`, ci_run_id: String(id), ci_jobs: k.ten,
    ...(k.kq === 'chua' ? { cannot_run: true, reason: k.ly } : {}),
  }));
  // run-log TRƯỚC báo cáo: báo cáo cite run_id phải luôn có dòng chống lưng.
  if (moi.length) fs.writeFileSync(logP, logText.replace(/([^\n])$/, '$1\n') + moi.map(s => `${s}\n`).join(''));
  let rep = fs.readFileSync(repP, 'utf8');
  rep = datFrontmatter(rep, 'ci_run', `${id} ${sha}`);
  const v = String(core.frontmatterField(rep, 'verdict') || '').trim().toUpperCase();
  const haDuoc = core.PASS_FAMILY.test(v) || v === 'PENDING-JUDGMENT';
  if (ma === 1 && (haDuoc || v === 'BLOCKED')) rep = datFrontmatter(rep, 'verdict', 'REJECT');
  else if (ma === 4 && haDuoc) rep = datFrontmatter(rep, 'verdict', 'BLOCKED');
  rep = datKhoi(rep, khoiBaoCao({ id, sha, kl, rid, ts }));
  fs.writeFileSync(repP, rep);
  return { verdictTruoc: v, verdictSau: String(core.frontmatterField(rep, 'verdict') || '').trim() };
}

// ── chính ───────────────────────────────────────────────────────────────────
export async function docCi(argv) {
  const f = doiSo(argv);
  const root = path.resolve(f.root);
  const { core, tt } = napAg(f['ag-root']);
  let configText;
  try { configText = fs.readFileSync(path.join(root, '_acceptance', 'config.yaml'), 'utf8'); } catch { throw new Dung(2, `không đọc được _acceptance/config.yaml ở ${root}`); }
  const khai = tt.docKhaiCi(configText, core);
  if (!khai.bat) throw new Dung(2, `kho không khai ${tt.KHOA} — không có gì để đọc từ CI`);
  if (khai.loi) throw new Dung(2, `khai ${tt.KHOA} sai khuôn — ${khai.loi}`);
  const keys = tt.khoaKhai(khai);

  if (f['kiem-khop']) {
    const r = ghJson(root, 'run', 'view', String(f['kiem-khop']), '--json', 'jobs');
    if (!r.ok) throw new Dung(2, `gh run view lỗi: ${r.err}`);
    const jobs = (r.v && r.v.jobs) || [];
    const khop = {};
    for (const k of keys) khop[k] = jobs.filter(j => khai.dong.some(d => d.key === k && tt.khopMau(d.mau, j.name))).map(j => j.name);
    const thieu = keys.filter(k => khai.dong.some(d => d.key === k && !jobs.some(j => tt.khopMau(d.mau, j.name))));
    return { ma: thieu.length ? 4 : 0, ra: JSON.stringify({ khop, thieu, khai: keys }) };
  }

  chotKhoaS4(root, f.slug);
  const ws = path.join(root, '_acceptance', f.slug);
  let rep;
  try { rep = fs.readFileSync(path.join(ws, 'evidence-report.md'), 'utf8'); } catch { throw new Dung(2, `hồ sơ ${f.slug} chưa có evidence-report.md — chạy lượt chấm trước`); }
  const sha = String(core.frontmatterField(rep, 'verified_commit') || '').trim();
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new Dung(2, `evidence-report.md chưa ghim verified_commit 40 ký tự — không biết đọc CI trên commit nào`);

  const { luot, phut } = await timLuot(root, sha, khai, Number(f.cho || 0));
  const id = luot.databaseId;
  const r = ghJson(root, 'run', 'view', String(id), '--json', 'jobs');
  if (!r.ok) throw new Dung(2, `gh run view ${id} lỗi: ${r.err}`);
  const jobs = (r.v && r.v.jobs) || [];
  const kl = keys.map(k => ketLuanKhoa(k, khai, jobs, tt.khopMau));
  const ma = kl.some(k => k.kq === 'do') ? 1 : kl.some(k => k.kq === 'chua') ? 4 : 0;
  const ra = kl.map(k => `  ${k.key}: ${k.kq === 'xanh' ? 'xanh' : k.kq === 'do' ? 'đỏ' : 'chưa đọc được'} — ${k.ly}`);
  const dau = ma === 0 ? `xanh · lượt ${id} trên ${sha.slice(0, 7)} · ${keys.length} khoá`
    : ma === 1 ? `đỏ · lượt ${id} · khoá ${kl.filter(k => k.kq === 'do').map(k => `${k.key} (${k.ly})`).join('; ')}`
      : `chưa đọc được · lượt ${id} · khoá ${kl.filter(k => k.kq === 'chua').map(k => `${k.key} (${k.ly})`).join('; ')}`;
  let duoi = '';
  if (f.write) {
    const g = ghi({ ws, core, sha, id, kl, ma });
    duoi = g.verdictTruoc !== g.verdictSau ? ` · verdict ${g.verdictTruoc}→${g.verdictSau}` : '';
  }
  return { ma, ra: `doc-ci: ${dau} · đã chờ ${phut.toFixed(1)} phút${duoi}\n${ra.join('\n')}` };
}

const laMain = (() => { try { return fs.realpathSync(process.argv[1] || '') === fs.realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } })();
if (laMain) {
  docCi(process.argv.slice(2)).then(({ ma, ra }) => {
    process.stdout.write(`${ra}\n`);
    process.exit(ma);
  }, (e) => {
    if (e instanceof Dung) { process.stderr.write(`doc-ci: ${e.message}\n`); process.exit(e.ma); }
    process.stderr.write(`doc-ci: lỗi không lường: ${e.stack || e}\n`); process.exit(2);
  });
}

export { chonLuot, ketLuanKhoa, Dung };
