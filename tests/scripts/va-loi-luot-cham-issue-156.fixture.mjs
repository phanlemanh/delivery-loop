// va-loi-luot-cham-issue-156.fixture.mjs — trợ giúp chung cho tệp ca cùng tên (hồ sơ va-loi-luot-cham-issue-156).
// Không mang đuôi .test.mjs nên bộ chạy không gom nó thành một tệp ca riêng.
//
// Mọi thứ do mã sinh TRONG lượt chạy: kho git tạm dưới os.tmpdir(), kịch bản đối chứng RÚT từ lời giao thật của
// workflow (qua tests/workflows/harness.mjs), các lệnh thế (`cp`, `ln`, `uname`, `stat`) đặt trước PATH. Đường suy
// từ vị trí tệp này, không từ cwd. Thư mục tạm của cả tệp ca dọn bằng `donTam()`.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { runWorkflow, lenhGhiBaseline, kichBanTuLenhGhi, kemGhiDung } from '../workflows/harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, '..', '..');
export const WF = path.join(ROOT, 'plugins/feature-loop/workflows/acceptance-verify.js');
export const WF_SRC = fs.readFileSync(WF, 'utf8');
export const GATE_CARD = path.join(ROOT, 'plugins/acceptance-gate/scripts/gate-card.js');
export const VC = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
export const INVOKED = '2026-12-21T05:00:00Z';

// Gốc tạm của cả tệp ca; worktree đối chứng cũng nằm dưới đây (TMPDIR của kịch bản), nên dọn một chỗ là đủ.
export const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'agk-vl156-'));
const TMP_WT = fs.mkdtempSync(path.join(TMP, 'wt-'));
export function donTam() { try { fs.rmSync(TMP, { recursive: true, force: true }); } catch { /* dọn tạm */ } }

export const ghi = (d, rel, s) => { const p = path.join(d, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); return p; };
export const soLan = (hay, kim) => String(hay).split(kim).length - 1;

// Kho git tạm hai commit (goc → dau). Mỗi đường trong `nodeModules` là một thư mục phụ thuộc chưa theo dõi (bị
// .gitignore bỏ) chứa `pkg/index.js`; thư mục cha của nó có tệp được theo dõi từ commit gốc, nên worktree đối chứng
// dựng trên gốc có chỗ đặt phụ thuộc.
export function khoTam({ nodeModules = [] } = {}) {
  const root = fs.mkdtempSync(path.join(TMP, 'kho-'));
  const g = (...a) => execFileSync('git', ['-C', root, ...a], { stdio: 'pipe' }).toString().trim();
  g('init', '-q'); g('config', 'user.email', 't@t'); g('config', 'user.name', 't'); g('config', 'commit.gpgsign', 'false');
  ghi(root, '.gitignore', 'node_modules/\n');
  ghi(root, 'README.md', 'goc\n');
  for (const m of nodeModules) { const cha = path.dirname(m); if (cha !== '.') ghi(root, path.join(cha, 'package.json'), '{}\n'); }
  g('add', '-A'); g('commit', '-qm', 'goc');
  const base = g('rev-parse', 'HEAD');
  ghi(root, 'README.md', 'dau\n');
  g('add', '-A'); g('commit', '-qm', 'dau');
  const head = g('rev-parse', 'HEAD');
  for (const m of nodeModules) ghi(root, path.join(m, 'pkg', 'index.js'), `module.exports = ${JSON.stringify(m)}\n`);
  return { root, base, head, g };
}

export const ev = (id, cmd) => ({ id, criterion: 'AC-' + id.slice(1), executor: 'script', cmd, ref: `config:executors.script.${id}`, expected: 'ok' });
export const evalsTu = cmds => cmds.map((c, k) => ev(`E${k + 1}`, c));
export const buildArgs = (over = {}) => ({
  slug: 'mau', round: 1, riskTier: 'T2', evals: [], suiteCommands: [], diffBase: 'goc', repoRoot: '/repo',
  personasPath: '/refs/judge-personas.md', templatePath: '/refs/evidence-report-template.md',
  invokedAt: INVOKED, invokedSha: VC, evalsHash: 'h1', ...over,
});

// Tác tử tổng hợp giả: chép đúng cột đối chứng và mục «Baseline khong do» từ đề bài bộ chấm đưa — như tác tử thật
// được dặn chép NGUYÊN VĂN. Bảng + khối eval đủ cho gate-card đọc.
const MO_MAY = 'KHONG bia)): ';
export function cotDoiChung(prompt) {
  const dong = String(prompt || '').split('\n').find(x => x.includes(MO_MAY)) || '';
  try { return JSON.parse(dong.slice(dong.indexOf(MO_MAY) + MO_MAY.length)); } catch { return []; }
}
function baoCaoGia(prompt, evals) {
  const may = cotDoiChung(prompt);
  const verdict = (String(prompt).match(/Verdict DA TINH SAN \(khong tu thay doi\): (\S+)/) || [])[1] || 'PASS';
  const khongDo = (() => { const m = String(prompt).match(/chep NGUYEN VAN: (\[.*\])$/m); try { return m ? JSON.parse(m[1]) : []; } catch { return []; } })();
  const khoi = evals.map(e => {
    const m = may.find(x => x.cmd === e.cmd) || {};
    return `- eval: ${e.id}\n  run_id: r${e.id}xyz\n  exit_code: 0\n  baseline: ${m.baseline || 'n-a'}\n  verifier: ${e.ref}\n  verified_at: ${INVOKED}\n`;
  });
  return `---\nslug: mau\nround: 1\nverdict: ${verdict}\nenforcement_mode: strict\nbypass_used: false\n---\n\n# Evidence Report: mau\n\n## Results\n\n| Eval | Criterion | Executor | Verdict |\n|---|---|---|---|\n${evals.map(e => `| ${e.id} | ${e.criterion} | script | PASS |`).join('\n')}\n\n${khoi.join('\n')}\n## Analyst\n\n${khongDo.length ? `### Baseline khong do\n\n${khongDo.map(x => `- ${x.cmd}: ${x.ly_do}`).join('\n')}\n` : ''}`;
}

// Bộ trả lời của mọi vai: máy ở cây đang kiểm luôn xanh (mã 0); vai đối chứng do ca cấp.
export const responder = ({ evals, baseline }) => (call) => {
  const l = call.label;
  if (l.startsWith('machine:')) return { exitCode: 0, outputTail: 'xanh\n__EXIT=0', runId: '', cannotRun: false };
  if (l.startsWith('review:')) return { findings: [] };
  if (l.startsWith('refute:')) return { refuted: true, reason: 'khong that' };
  if (l.startsWith('triage')) return { items: [] };
  if (l === 'baseline:diffBase') return baseline ? baseline(call) : { dauRa: '', results: [] };
  if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: VC };
  if (l === 'synthesize:report') return { report: baoCaoGia(call.prompt, evals), findings: '# Findings mau' };
  throw new Error('nhãn tác tử lạ: ' + l);
};

// Rút kịch bản đối chứng từ lời giao THẬT của workflow (bản nguồn `src` khi ca tiêm lỗi).
export async function rutKichBan({ root, base, cmds, src }) {
  const evals = evalsTu(cmds);
  const { calls } = await runWorkflow(WF, buildArgs({ repoRoot: root, diffBase: base, evals }), responder({ evals }), src);
  const p = (calls.find(c => c.label === 'baseline:diffBase') || {}).prompt || '';
  return kichBanTuLenhGhi(lenhGhiBaseline(p));
}

// Chạy kịch bản bằng bash thật; `path` là các thư mục lệnh thế đặt trước PATH.
export function chayKichBan(kb, { path: them = [], env = {} } = {}) {
  const tep = path.join(fs.mkdtempSync(path.join(TMP, 'kb-')), 'chay.sh');
  fs.writeFileSync(tep, kb + '\n');
  const t0 = Date.now();
  const r = spawnSync('bash', [tep], {
    encoding: 'utf8', timeout: 120000,
    env: { ...process.env, PATH: [...them, process.env.PATH].join(':'), TMPDIR: TMP_WT, ...env },
  });
  return { out: (r.stdout || '') + (r.stderr || ''), code: r.status, giay: (Date.now() - t0) / 1000 };
}

// Vai đối chứng chạy CHÍNH kịch bản rút từ đề bài của lời gọi rồi trả đầu ra kèm dòng xác nhận dấu kiểm.
export const baselineThat = ({ path: them = [], sua } = {}) => (call) => {
  const kb = kichBanTuLenhGhi(lenhGhiBaseline(call.prompt));
  const { out } = chayKichBan(kb, { path: them });
  return kemGhiDung(call, { dauRa: sua ? sua(out) : out, results: [] });
};

// ── lệnh thế ────────────────────────────────────────────────────────────────────
const thuMucThe = d => d || fs.mkdtempSync(path.join(TMP, 'the-'));
const ghiLenh = (d, ten, than) => { const p = path.join(d, ten); fs.writeFileSync(p, `#!/bin/bash\n${than}\n`); fs.chmodSync(p, 0o755); return p; };
// `cp` thế: ghi mọi đối số vào cp.log; hai đối số cuối là nguồn và đích.
//   'that'        — sao thật bằng /bin/cp -R (bỏ cờ lạ)
//   'loi-lan-dau' — mọi lần gọi cho NGUỒN đầu tiên gặp thì ghi nửa chừng rồi thoát 1; nguồn khác sao thật
//   'loi'         — ghi nửa chừng rồi thoát 1
//   'ngu'         — ghi nửa chừng, ghi pid vào cp.pid, rồi ngủ 30 giây
export function cpThe(hanhVi, dir) {
  const d = thuMucThe(dir);
  const dau = `printf '%s\\n' "$*" >> "${d}/cp.log"; for a in "$@"; do SRC=$DST; DST=$a; done`;
  const nuaChung = 'mkdir -p "$DST" && printf x > "$DST/.do-dang"';
  const than = {
    that: `${dau}\nexec /bin/cp -R "$SRC" "$DST"`,
    'loi-lan-dau': `${dau}\n[ -s "${d}/nguon-dau" ] || printf '%s' "$SRC" > "${d}/nguon-dau"\nif [ "$(cat "${d}/nguon-dau")" = "$SRC" ]; then ${nuaChung}; exit 1; fi\nexec /bin/cp -R "$SRC" "$DST"`,
    loi: `${dau}\n${nuaChung}\nexit 1`,
    ngu: `${dau}\n${nuaChung}\necho $$ > "${d}/cp.pid"\nexec sleep 30`,
  }[hanhVi];
  if (!than) throw new Error('cpThe: hành vi lạ ' + hanhVi);
  ghiLenh(d, 'cp', than);
  return d;
}
export const lnThe = dir => { const d = thuMucThe(dir); ghiLenh(d, 'ln', 'exit 1'); return d; };
export const unameThe = (ten, dir) => { const d = thuMucThe(dir); ghiLenh(d, 'uname', `echo ${ten}`); return d; };
// `stat` thế in cùng một số thiết bị cho mọi đường — để nhánh `cp -c` của Darwin đi được trên mọi máy.
export const statThe = dir => { const d = thuMucThe(dir); ghiLenh(d, 'stat', 'echo 1'); return d; };
export const cpLog = d => { try { return fs.readFileSync(path.join(d, 'cp.log'), 'utf8').split('\n').filter(Boolean); } catch { return []; } };

// Hồ sơ tạm cho gate-card: hợp đồng đã chấm + run-log và báo cáo của một lượt chấm.
export function hoSoTam({ runLog, report }) {
  const d = fs.mkdtempSync(path.join(TMP, 'hs-'));
  ghi(d, '_acceptance/config.yaml', 'schema_version: 1\n');
  ghi(d, '_acceptance/mau/contract.md', '---\nschema_version: 1\nfeature: Tính năng mẫu\nslug: mau\nrisk_tier: T2\nstatus: verified\n---\n\n## Criteria\n\n- AC-1: Given x, When y, Then z.\n');
  ghi(d, '_acceptance/mau/run-log.jsonl', runLog.join('\n') + '\n');
  ghi(d, '_acceptance/mau/evidence-report.md', report);
  return d;
}
export function theCua(hoSo, them = []) {
  const r = spawnSync(process.execPath, [GATE_CARD, '--root', hoSo, '--slug', 'mau', '--gate', '2', ...them], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`gate-card thoát ${r.status}: ${(r.stderr || '').slice(0, 300)}`);
  return r.stdout;
}
