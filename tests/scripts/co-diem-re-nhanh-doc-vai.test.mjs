// co-diem-re-nhanh-doc-vai.test.mjs — hồ sơ co-diem-re-nhanh-doc-vai: cờ «tệp lệnh tự tính điểm rẽ nhánh» nhận LỜI GỌI
// `merge-base` (trực tiếp, hay qua một hàm nhập đúng tên từ tệp cùng thư mục) thay vì nhận CHỮ. Tên ca = «CD-<n> <tên>»
// theo AC-n (có dấu cách sau số — `rang/chay.sh` lọc `^CD-<n> `); số ô khai TRONG tên, tính từ ma trận viết trước.
// Mỗi phép đo là một hàm `kiem…() → string[]` (rỗng = xanh); chiều đỏ là ca riêng cùng tiền tố, chạy CHÍNH phép đo trên
// thư viện của gốc vòng 80b199b56 (ghim cứng, lấy bằng `git archive` trọn `plugins/`, kiểm tổ tiên trước khi dùng) hay
// trên một bản sao bị tiêm, và ghim đúng danh sách thông điệp.
// Fixture do mã sinh trong lượt (kho git tạm); đường dẫn suy từ vị trí tệp này; không đọc kho tiêu thụ nào lúc chạy —
// dòng ca thật (CD-8) đã trích MỘT lần lúc viết và dán thành hằng, sha nguồn nằm trong tên hàng.
// Chạy: `bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-<n>`.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync, spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, cpSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir, availableParallelism } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..');
const TMP = mkdtempSync(path.join(tmpdir(), 'cd-'));
const require_ = createRequire(import.meta.url);
const git = (d, ...a) => execFileSync('git', ['-C', d, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
let dem = 0;
const thuMucMoi = (ten) => { dem += 1; const d = path.join(TMP, `${ten}-${dem}`); mkdirSync(d, { recursive: true }); return d; };
const GOI_LANH = path.join(KIT, 'plugins');
const LIB_REL = 'acceptance-gate/lib/tep-lenh.cjs';
const { DA_THONG_CONG_2 } = require_(path.join(KIT, 'plugins/acceptance-gate/lib/workspace-record.cjs'));
const DA_KY = DA_THONG_CONG_2[0];

// ── Gốc vòng: ghim cứng, không tự tính ───────────────────────────────────────────────────────────────────────
const GOC_VONG = '80b199b56';
let GOI_GOC = null;
function goiGocVong() {
  if (GOI_GOC) return GOI_GOC;
  const r = spawnSync('git', ['-C', KIT, 'merge-base', '--is-ancestor', GOC_VONG, 'HEAD']);
  if (r.status !== 0) throw new Error(`gốc vòng ${GOC_VONG} không phải tổ tiên của HEAD`);
  const d = thuMucMoi('goc-vong');
  const tar = execFileSync('git', ['-C', KIT, 'archive', '--format=tar', GOC_VONG, 'plugins'], { maxBuffer: 1024 * 1024 * 1024 });
  const x = spawnSync('tar', ['-x', '-C', d], { input: tar });
  if (x.status !== 0) throw new Error(`giải bản gốc vòng hỏng: ${String(x.stderr)}`);
  return (GOI_GOC = path.join(d, 'plugins'));
}

// ── Bản sao gói bị tiêm ───────────────────────────────────────────────────────────────────────────────────────
// Chép trọn `plugins/` (luật bản base trọn thư mục), thay đúng một chuỗi trong một tệp; chuỗi không có → ném.
function banSaoTiem(tepTuongDoi, cu, moi) {
  const goc = thuMucMoi('tiem');
  cpSync(path.join(KIT, 'plugins'), path.join(goc, 'plugins'), { recursive: true });
  const p = path.join(goc, 'plugins', tepTuongDoi);
  const truoc = readFileSync(p, 'utf8');
  if (!truoc.includes(cu)) throw new Error(`bước tiêm hỏng: không thấy chuỗi trong ${tepTuongDoi}: ${cu.slice(0, 60)}`);
  writeFileSync(p, truoc.split(cu).join(moi));
  assert.notEqual(readFileSync(p, 'utf8'), truoc, 'bước tiêm không đổi tệp');
  return path.join(goc, 'plugins');
}

// ── Kho thử ───────────────────────────────────────────────────────────────────────────────────────────────────
const CONFIG = 'schema_version: 1\nexecutors:\n  test:\n    suite: "true"\nfeature_loop:\n  suite_keys:\n    - executors.test.suite\n';
const ev = (id, cmd) => `  - id: ${id}\n    criterion: AC-1\n    executor: test\n    cmd: ${cmd}\n    expected: thoat 0\n`;
function khoTam(tep, evalsBody, { slug = 'x', status = 'implemented' } = {}) {
  const d = thuMucMoi('kho');
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  for (const [f, s] of Object.entries({ 'src/a.js': 'a\n', ...tep })) { mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); writeFileSync(path.join(d, f), s); }
  mkdirSync(path.join(d, '_acceptance', slug), { recursive: true });
  writeFileSync(path.join(d, '_acceptance', 'config.yaml'), CONFIG);
  writeFileSync(path.join(d, '_acceptance', slug, 'contract.md'), `---\nschema_version: 1\nslug: ${slug}\nrisk_tier: T2\nstatus: ${status}\n---\n\n## Criteria\n\n- **AC-1** — Given x, When y, Then z.\n`);
  writeFileSync(path.join(d, '_acceptance', slug, 'evals.yaml'), `schema_version: 1\nfeature_slug: ${slug}\nevals:\n${evalsBody}`);
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'goc');
  const goc = git(d, 'rev-parse', 'HEAD');
  writeFileSync(path.join(d, 'src', 'a.js'), 'b\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'vat');
  return { d, goc, slug };
}
function chayS4Args(kho, goi = GOI_LANH) {
  const out = path.join(kho.d, `args-${dem += 1}.json`);
  const r = spawnSync(process.execPath, [path.join(goi, 'feature-loop', 'scripts', 's4-args.mjs'), '--slug', kho.slug, '--root', kho.d,
    '--ag-root', path.join(goi, 'acceptance-gate'), '--out', out, '--diff-base', kho.goc], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`s4-args thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return { args: JSON.parse(readFileSync(out, 'utf8')), stderr: r.stderr };
}
function gateCard(kho, goi, them) {
  const r = spawnSync(process.execPath, [path.join(goi, 'acceptance-gate', 'scripts', 'gate-card.js'), '--root', kho.d, '--slug', kho.slug, '--gate', '2', ...them], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`gate-card thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return r.stdout;
}
const theTrich = (kho, goi = GOI_LANH) => JSON.parse(gateCard(kho, goi, ['--extract']));
const theHtml = (kho, goi = GOI_LANH) => gateCard(kho, goi, []);
const dongCo = (stderr) => String(stderr).split('\n').filter(l => l.includes('tự tính điểm rẽ nhánh'));

// ── Lượt chấm thật qua harness (tác tử đóng hộp: mọi lệnh máy thoát 0) ─────────────────────────────────────────
const { runWorkflow } = await import(path.join(KIT, 'tests', 'workflows', 'harness.mjs'));
const WF_REL = 'feature-loop/workflows/acceptance-verify.js';
const VC = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
// Khối giữa hai chú thích `// <<<TÊN` và `// TÊN>>>` (cùng cách cắt của xanh-phai-duoc-chung.test.mjs cho DUNG-BANG).
const rutKhoi = (src, ten) => { const i = src.indexOf(`// <<<${ten}`), j = src.indexOf(`// ${ten}>>>`); if (i < 0 || j < i) throw new Error(`thiếu marker ${ten}`); return src.slice(i, j); };
function baoCaoGiaWf(args) {
  const ids = (args.evals || []).map(e => e.id);
  return ['---', `feature_slug: ${args.slug}`, 'verdict: PASS', `verified_commit: ${VC}`, '---', '', `# Evidence Report: ${args.slug}`, '', '| Eval | Criterion | Executor | Verdict |', '|---|---|---|---|',
    ...ids.map(id => `| ${id} | AC-1 | test | PASS |`), '', '## Evidence', '', ...ids.flatMap(id => [`- eval: ${id}`, `  run_id: run-${id}-0001`, '  exit_code: 0', '  verifier: script', '']), ''].join('\n');
}
function traLoi(args) {
  return (call) => {
    const l = call.label;
    if (l.startsWith('machine:')) return { exitCode: 0, outputTail: 'ok\n__EXIT=0', runId: '', cannotRun: false };
    if (l.startsWith('ui:')) return { exitCode: 0, outputTail: 'ok', screenshotPath: '', observed: 'thấy đủ màn', cannotRun: false };
    if (l.startsWith('judge:')) return { verdict: 'PASS', rationale: 'ok' };
    if (l.startsWith('review:')) return { findings: [] };
    if (l === 'triage' || l.startsWith('triage')) return { triaged: [] };
    if (l.startsWith('refute:')) return { refuted: false, reason: 'that' };
    if (l.startsWith('baseline:') || l === 'baseline') return { results: [] };
    if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: VC };
    if (l === 'synthesize:report') return { report: baoCaoGiaWf(args), findings: '# Findings\n' };
    return null;
  };
}
async function chayWf(args, goi = GOI_LANH) {
  const src = readFileSync(path.join(goi, WF_REL), 'utf8');
  const { result } = await runWorkflow(path.join(goi, WF_REL), args, traLoi(args), src);
  return result;
}
const hangBang = r => { const d = (r.runLog || []).map(l => JSON.parse(l)).filter(o => o.kind === 'bang-dieu-kien'); return d.length === 1 ? d[0].hang : []; };

// ── Chấm một ma trận: mỗi hàng là một eval E<i+1> của MỘT hồ sơ; cờ = dòng s4-args VÀ mục args.coVangEval ─────────
// Hàng: { ten, tep (dưới _acceptance/x/rang/), noiDung, mongMoi, mongGoc, quaMoi? }. `mong` ∈ 'co' | 'im'.
const RANG = '_acceptance/x/rang/';
const cmdCua = (tep) => (tep.endsWith('.sh') ? `bash ${RANG}${tep}` : tep.endsWith('.py') ? `python3 ${RANG}${tep}` : `node ${RANG}${tep}`);
const tepCua = (hang) => Object.fromEntries(hang.filter(h => h.tep).map(h => [RANG + h.tep, h.noiDung]));
const evalsCua = (hang) => hang.map((h, i) => ev(`E${i + 1}`, h.cmd || cmdCua(h.tep))).join('');
function chamS4(hang, s4, mongKhoa, { quaKhoa = null, khuon = false } = {}) {
  const dong = new Map();
  for (const l of dongCo(s4.stderr)) { const m = l.match(/eval (\S+) — tệp lệnh /); if (m) dong.set(m[1], l); }
  const cv = new Map((((s4.args || {}).coVangEval || {}).mergeBase || []).map(m => [m.id, m]));
  const loi = [];
  hang.forEach((h, i) => {
    const id = `E${i + 1}`, thay = dong.has(id), mong = h[mongKhoa];
    if (thay !== cv.has(id)) { loi.push(`${h.ten}: dòng cảnh báo và coVangEval lệch`); return; }
    if (mong === 'im' && thay) loi.push(`${h.ten}: mong im, thấy cờ`);
    else if (mong === 'co' && !thay) loi.push(`${h.ten}: mong cờ, im`);
    else if (thay && quaKhoa && (h[quaKhoa] || '') !== (cv.get(id).qua || '')) loi.push(`${h.ten}: mong qua ${h[quaKhoa] || '(không)'}, thấy ${cv.get(id).qua || '(không)'}`);
    else if (thay && khuon && !dong.get(id).includes(`eval ${id} — tệp lệnh ${RANG}${h.tep} tự tính điểm rẽ nhánh (merge-base)`)) loi.push(`${h.ten}: dòng cờ sai khuôn`);
  });
  return loi;
}
// Cùng luật trên bản trích thẻ Cổng Bằng chứng: mục phải ĐÚNG { id, tep[, qua] }.
function chamTrich(hang, trich, mongKhoa, quaKhoa = null) {
  const cv = new Map((trich.merge_base_tu_tinh || []).map(m => [m.id, m]));
  const loi = [];
  hang.forEach((h, i) => {
    const id = `E${i + 1}`, thay = cv.has(id), mong = h[mongKhoa];
    if (mong === 'im' && thay) loi.push(`${h.ten}: mong im, thấy cờ`);
    else if (mong === 'co' && !thay) loi.push(`${h.ten}: mong cờ, im`);
    else if (thay && quaKhoa) {
      const muc = { id, tep: RANG + h.tep, ...(h[quaKhoa] ? { qua: h[quaKhoa] } : {}) };
      try { assert.deepEqual(cv.get(id), muc); } catch { loi.push(`${h.ten}: mong qua ${h[quaKhoa] || '(không)'}, thấy ${cv.get(id).qua || '(không)'}`); }
    }
  });
  return loi;
}
// Thông điệp chiều đỏ suy từ CHÍNH ma trận: hàng mà gốc vòng khác mong sau vòng.
const mongGocVong = (hang) => hang.filter(h => h.mongMoi !== h.mongGoc).map(h => `${h.ten}: ${h.mongMoi === 'im' ? 'mong im, thấy cờ' : 'mong cờ, im'}`);

// ══ CD-1 (AC-1) — ngả 1: tuỳ chọn của lệnh con ═══════════════════════════════════════════════════════════════
// Viết TRƯỚC: 3 ngôn ngữ × 5 dạng lời gọi. Mỗi tệp chỉ có MỘT lời gọi.
const DANG_1 = [
  { dang: 'is-ancestor', mongMoi: 'im', sh: 'git merge-base --is-ancestor "$B" HEAD || exit 1', ds: ["'--is-ancestor'", 'b', "'HEAD'"] },
  { dang: 'independent', mongMoi: 'im', sh: 'git merge-base --independent "$A" "$B"', ds: ["'--independent'", 'a', 'b'] },
  { dang: 'head-origin', mongMoi: 'co', sh: 'BASE=$(git merge-base HEAD origin/main)', ds: ["'HEAD'", "'origin/main'"] },
  { dang: 'fork-point', mongMoi: 'co', sh: 'BASE=$(git merge-base --fork-point origin/main HEAD)', ds: ["'--fork-point'", "'origin/main'", "'HEAD'"] },
  { dang: 'octopus', mongMoi: 'co', sh: 'BASE=$(git merge-base --octopus A B)', ds: ["'--octopus'", "'A'", "'B'"] },
];
const MA_TRAN_1 = DANG_1.flatMap(d => [
  { ten: `sh ${d.dang}`, tep: `c1-${d.dang}.sh`, noiDung: `#!/usr/bin/env bash\nset -e\n${d.sh}\n`, mongMoi: d.mongMoi, mongGoc: 'co' },
  { ten: `mjs ${d.dang}`, tep: `c1-${d.dang}.mjs`, noiDung: `import { execFileSync } from 'node:child_process';\nconst [a, b] = process.argv.slice(2);\nexecFileSync('git', ['merge-base', ${d.ds.join(', ')}]);\n`, mongMoi: d.mongMoi, mongGoc: 'co' },
  { ten: `py ${d.dang}`, tep: `c1-${d.dang}.py`, noiDung: `import subprocess, sys\na, b = sys.argv[1:3]\nsubprocess.run(["git", "merge-base", ${d.ds.map(x => x.replace(/'/g, '"')).join(', ')}], check=True)\n`, mongMoi: d.mongMoi, mongGoc: 'co' },
]);
let KHO_1 = null;
const kho1 = () => (KHO_1 ||= khoTam(tepCua(MA_TRAN_1), evalsCua(MA_TRAN_1)));
test(`CD-1 ma-tran — ${MA_TRAN_1.length}/${MA_TRAN_1.length} ô`, () => {
  assert.equal(MA_TRAN_1.length, 15);
  assert.deepEqual(chamS4(MA_TRAN_1, chayS4Args(kho1()), 'mongMoi', { khuon: true }), []);
});
test(`CD-1 goc-vong — ${mongGocVong(MA_TRAN_1).length}/${MA_TRAN_1.filter(h => h.mongMoi === 'im').length} ô im lên cờ`, () => {
  assert.equal(mongGocVong(MA_TRAN_1).length, 6);
  assert.deepEqual(chamS4(MA_TRAN_1, chayS4Args(kho1(), goiGocVong()), 'mongMoi'), mongGocVong(MA_TRAN_1));
});

// ══ CD-2 (AC-2) — ngả 2: lời gọi, không chữ ══════════════════════════════════════════════════════════════════
// Nhóm im: chữ `merge-base` chỉ ở thông điệp, chú thích, chuỗi không đứng đầu lời gọi hay khoá đối tượng. Nhóm đỏ: CÙNG
// tệp thêm một dòng gọi thật (mjs xoay vòng ba hình có nháy).
const IM_2 = [
  { ten: 'echo-sh', tep: 'c2-echo.sh', noiDung: '#!/usr/bin/env bash\necho "so với merge-base của nhánh"\n' },
  { ten: 'mau-mjs', tep: 'c2-mau.mjs', noiDung: 'const short = s => s.slice(0, 8);\nconst sha = process.argv[2];\nconsole.log(`${short(sha)} (merge-base)`);\n' },
  { ten: 'chu-thich-sh', tep: 'c2-chu-thich.sh', noiDung: '#!/usr/bin/env bash\nB="$1"\ngit diff --stat "$B" HEAD  # so với merge-base\n' },
  { ten: 'chu-thich-py', tep: 'c2-chu-thich.py', noiDung: 'import sys\nprint(sys.argv[1])  # so với merge-base\n' },
  { ten: 'chu-thich-mjs', tep: 'c2-chu-thich.mjs', noiDung: 'const run = () => 0;\nrun(); // merge-base\n' },
  { ten: 'khoi-mjs', tep: 'c2-khoi.mjs', noiDung: 'const run = () => 0;\n/*\n  so với merge-base của nhánh\n*/\nrun();\n' },
  { ten: 'url-mjs', tep: 'c2-url.mjs', noiDung: 'const u = "https://x//merge-base";\nconsole.log(u);\n' },
  { ten: 'grep-mjs', tep: 'c2-grep.mjs', noiDung: "const git = (...a) => a;\nconst GOC = '.', sha = 'HEAD';\ngit(GOC, 'grep', '-l', 'merge-base', sha);\n" },
  { ten: 'khoa-mjs', tep: 'c2-khoa.mjs', noiDung: "const sha = 'HEAD';\nconst o = { 'merge-base': sha };\nconsole.log(o);\n" },
  // Thêm ở vòng vá S4 lượt 1 (review-findings «Trong hợp đồng», AC-2): chữ `git merge-base` NGUYÊN trong thông điệp.
  { ten: 'echo-git-sh', tep: 'c2-echo-git.sh', noiDung: '#!/usr/bin/env bash\necho "lỗi: git merge-base thất bại" >&2\n' },
  { ten: 'loi-git-mjs', tep: 'c2-loi-git.mjs', noiDung: "console.error('không chạy được git merge-base');\n" },
];
const GOI_MJS = ['git(root, "merge-base", "HEAD", "origin/main");', "g('merge-base', 'HEAD', nhanh);", 'execSync("git merge-base HEAD main");'];
let xoay = 0;
const dongGoi2 = (tep) => (tep.endsWith('.sh') ? 'B="$(git merge-base HEAD origin/main)"' : tep.endsWith('.py') ? 'subprocess.run(["git", "-C", root, "merge-base", "HEAD", "x"])' : GOI_MJS[(xoay++) % GOI_MJS.length]);
const MA_TRAN_2 = [
  ...IM_2.map(h => ({ ...h, mongMoi: 'im', mongGoc: 'co' })),
  ...IM_2.map(h => ({ ten: `${h.ten} + gọi`, tep: h.tep.replace(/(\.\w+)$/, '-goi$1'), noiDung: `${h.noiDung}${dongGoi2(h.tep)}\n`, mongMoi: 'co', mongGoc: 'co' })),
  // Review Focus 1–3 của kế hoạch: lời gọi trải nhiều dòng (đầu dòng đóng vai ngoặc mở) · `#` không phải chú thích không
  // được nuốt lời gọi thật cùng dòng · chuỗi mẫu JS lồng nháy không ném và im.
  { ten: 'nhieu-dong', tep: 'c2-nhieu-dong.mjs', noiDung: "const git = (...a) => a;\nconst root = '.', b = 'main';\ngit(\n  root,\n  'merge-base', 'HEAD', b);\n", mongMoi: 'co', mongGoc: 'co' },
  { ten: 'thang-khong-chu-thich', tep: 'c2-thang.sh', noiDung: '#!/usr/bin/env bash\necho "${#arr[@]} # merge-base"; B=$(git merge-base HEAD main)\n', mongMoi: 'co', mongGoc: 'co' },
  { ten: 'thang-url', tep: 'c2-thang-url.sh', noiDung: '#!/usr/bin/env bash\nn=${#arr[@]}; curl -s http://x/#y; B=$(git merge-base HEAD main)\n', mongMoi: 'co', mongGoc: 'co' },
  { ten: 'mau-long-nhay', tep: 'c2-mau-long-nhay.mjs', noiDung: 'const a = 1, log = console.log;\nlog(`${a ? \'x\' : "y"} merge-base`);\n', mongMoi: 'im', mongGoc: 'co' },
  // Vòng vá S4 lượt 1: lời gọi thật nằm TRONG nháy vẫn là lời gọi — `$(…)` giữa thông điệp nháy kép, `-C "$R"` trong `$(…)`,
  // chuỗi lệnh có `git` sau `&&`, chuỗi mẫu bắt đầu bằng `git`.
  { ten: 'thong-diep-co-goi', tep: 'c2-thong-diep-goi.sh', noiDung: '#!/usr/bin/env bash\necho "điểm rẽ: $(git merge-base HEAD origin/main) — xong"\n', mongMoi: 'co', mongGoc: 'co' },
  { ten: 'goi-C-nhay', tep: 'c2-goi-c-nhay.sh', noiDung: '#!/usr/bin/env bash\nR="$1"\nB="$(git -C "$R" merge-base HEAD origin/main)"\n', mongMoi: 'co', mongGoc: 'co' },
  { ten: 'chuoi-lenh-sau-va', tep: 'c2-chuoi-lenh-va.mjs', noiDung: "import { execSync } from 'node:child_process';\nconst d = '.';\nexecSync(`cd ${d} && git merge-base HEAD main`);\n", mongMoi: 'co', mongGoc: 'co' },
  { ten: 'chuoi-mau-lenh', tep: 'c2-chuoi-mau-lenh.mjs', noiDung: "import { execSync } from 'node:child_process';\nconst b = 'main';\nexecSync(`git merge-base HEAD ${b}`);\n", mongMoi: 'co', mongGoc: 'co' },
];
let KHO_2 = null;
const kho2 = () => (KHO_2 ||= khoTam(tepCua(MA_TRAN_2), evalsCua(MA_TRAN_2)));
test(`CD-2 ma-tran — ${MA_TRAN_2.length}/${MA_TRAN_2.length} ô`, () => {
  assert.deepEqual(chamS4(MA_TRAN_2, chayS4Args(kho2()), 'mongMoi', { khuon: true }), []);
});
test(`CD-2 goc-vong — ${mongGocVong(MA_TRAN_2).length}/${MA_TRAN_2.length} ô gốc vòng khác`, () => {
  assert.ok(mongGocVong(MA_TRAN_2).length >= IM_2.length);
  assert.deepEqual(chamS4(MA_TRAN_2, chayS4Args(kho2(), goiGocVong()), 'mongMoi'), mongGocVong(MA_TRAN_2));
});

// ══ CD-3 / CD-4 (AC-3, AC-4) — ngả 4: hàm nhập một tầng cùng thư mục ═════════════════════════════════════════
const KIT_MJS = "import { execFileSync } from 'node:child_process';\n"
  + "export function git(root, ...a) {\n  return execFileSync('git', ['-C', root, ...a], { encoding: 'utf8' }).trim();\n}\n"
  + 'export const short = (s) => s.slice(0, 8);\nexport const cli = () => process.argv.slice(2);\nexport const coreRoot = () => process.cwd();\n'
  + "export function mergeBase(root = '.') {\n  return git(root, \"merge-base\", \"HEAD\", \"origin/main\");\n}\n";
const KIT_CJS = "const { execFileSync } = require('child_process');\n"
  + "function git(root, ...a) {\n  return execFileSync('git', ['-C', root, ...a], { encoding: 'utf8' }).trim();\n}\n"
  + "function mergeBase(root = '.') {\n  return git(root, \"merge-base\", \"HEAD\", \"origin/main\");\n}\nmodule.exports = { git, mergeBase };\n";
const MOD_MJS = "import { execFileSync } from 'node:child_process';\n"
  + "const BASE = execFileSync('git', ['merge-base', 'HEAD', 'origin/main'], { encoding: 'utf8' }).trim();\n"
  + 'export function khac() {\n  return BASE;\n}\n';
const TEP_NHAP = {
  [`${RANG}kit.mjs`]: KIT_MJS, [`${RANG}kit.cjs`]: KIT_CJS, [`${RANG}mod.mjs`]: MOD_MJS,
  '_acceptance/lib/kit.mjs': KIT_MJS,
  [`${RANG}a.mjs`]: "import { mergeBase } from './kit.mjs';\nexport function chay() {\n  return mergeBase();\n}\n",
  [`${RANG}goc.mjs`]: "export { mergeBase } from './kit.mjs';\n",
};
const QUA_MJS = `${RANG}kit.mjs#mergeBase`, QUA_CJS = `${RANG}kit.cjs#mergeBase`;
// Viết TRƯỚC: bảy dạng nhập (AC-3) — tệp lệnh không chứa chữ merge-base.
const MA_TRAN_3 = [
  { ten: 'named', tep: 'n-named.mjs', noiDung: "import { mergeBase } from './kit.mjs';\nconsole.log(mergeBase());\n", quaMoi: QUA_MJS },
  { ten: 'named-as', tep: 'n-named-as.mjs', noiDung: "import { mergeBase as mb } from './kit.mjs';\nconsole.log(mb());\n", quaMoi: QUA_MJS },
  { ten: 'namespace', tep: 'n-namespace.mjs', noiDung: "import * as k from './kit.mjs';\nconsole.log(k.mergeBase());\n", quaMoi: QUA_MJS },
  { ten: 'require-destructure', tep: 'n-req-destr.cjs', noiDung: "const { mergeBase } = require('./kit.cjs');\nconsole.log(mergeBase());\n", quaMoi: QUA_CJS },
  { ten: 'require-namespace', tep: 'n-req-ns.cjs', noiDung: "const k = require('./kit');\nconsole.log(k.mergeBase());\n", quaMoi: QUA_CJS },
  { ten: 'khoi-nhieu-dong', tep: 'n-nhieu-dong.mjs', noiDung: "import {\n  cli,\n  coreRoot,\n  git,\n  mergeBase,\n} from './kit.mjs';\nconsole.log(cli(), coreRoot(), git, mergeBase());\n", quaMoi: QUA_MJS },
  { ten: 'cap-module', tep: 'n-cap-module.mjs', noiDung: "import { khac } from './mod.mjs';\nconsole.log(khac());\n", quaMoi: `${RANG}mod.mjs#` },
].map(h => ({ ...h, mongMoi: 'co', mongGoc: 'im' }));
// Viết TRƯỚC: năm hàng im (AC-4) + đối chứng dương cùng kho, cùng lần chạy.
const HANG_4 = [
  { ten: '(a) ham-khac', tep: 'h-a.mjs', noiDung: "import { git, short } from './kit.mjs';\nconsole.log(short(git('.', 'rev-parse', 'HEAD')));\n" },
  { ten: '(b) ngoai-thu-muc', tep: 'h-b.mjs', noiDung: "import { mergeBase } from '../../lib/kit.mjs';\nconsole.log(mergeBase());\n" },
  { ten: '(c) hai-tang', tep: 'h-c.mjs', noiDung: "import { chay } from './a.mjs';\nconsole.log(chay());\n" },
  { ten: '(d) qua-tai-xuat', tep: 'h-d.mjs', noiDung: "import { mergeBase } from './goc.mjs';\nconsole.log(mergeBase());\n" },
  { ten: '(e) chi-tai-xuat', tep: 'h-e.mjs', noiDung: "export { mergeBase } from './kit.mjs';\n" },
].map(h => ({ ...h, mongMoi: 'im', mongGoc: 'im' }));
const DOI_CHUNG_4 = { ten: 'doi-chung', tep: 'h-doi-chung.mjs', noiDung: "import { mergeBase } from './kit.mjs';\nconsole.log(mergeBase());\n", mongMoi: 'co', mongGoc: 'im', quaMoi: QUA_MJS };
// Review Focus 4–5 của kế hoạch (thêm ở việc 3): giải đường nhập và hàm mũi tên một dòng. Ca riêng — không đổi số ô của
// hai ma trận trên (E3 «7/7 dạng», E4 «5/5 hàng»).
const MUI_TEN_MJS = "import { execFileSync } from 'node:child_process';\n"
  + "export function git(r, ...a) {\n  return execFileSync('git', ['-C', r, ...a], { encoding: 'utf8' });\n}\n"
  + "export const mergeBase = (r) => git(r, 'merge-base', 'HEAD', 'origin/main');\n";
TEP_NHAP[`${RANG}sub/kit.mjs`] = KIT_MJS;
TEP_NHAP['_acceptance/x/x/kit.mjs'] = KIT_MJS;
TEP_NHAP[`${RANG}muiten.mjs`] = MUI_TEN_MJS;
const GIAI_CO = [
  { ten: 'khong-duoi', tep: 'g-khong-duoi.cjs', noiDung: "const { mergeBase } = require('./kit');\nconsole.log(mergeBase());\n", quaMoi: QUA_CJS },
  { ten: 'thu-muc-con', tep: 'g-thu-muc-con.mjs', noiDung: "import { mergeBase } from './sub/kit.mjs';\nconsole.log(mergeBase());\n", quaMoi: `${RANG}sub/kit.mjs#mergeBase` },
].map(h => ({ ...h, mongMoi: 'co', mongGoc: 'im' }));
const GIAI_IM = [
  { ten: 'ra-ngoai', tep: 'g-ra-ngoai.mjs', noiDung: "import { mergeBase } from './../x/kit.mjs';\nconsole.log(mergeBase());\n" },
  { ten: 'khong-co-tep', tep: 'g-khong-co-tep.mjs', noiDung: "import { mergeBase } from './khong-co.mjs';\nconsole.log(mergeBase());\n" },
].map(h => ({ ...h, mongMoi: 'im', mongGoc: 'im' }));
const MUI_TEN = [
  { ten: 'nhap-git', tep: 'm-git.mjs', noiDung: "import { git } from './muiten.mjs';\nconsole.log(git('.', 'status'));\n", mongMoi: 'im', mongGoc: 'im' },
  { ten: 'nhap-mergeBase', tep: 'm-merge.mjs', noiDung: "import { mergeBase } from './muiten.mjs';\nconsole.log(mergeBase('.'));\n", mongMoi: 'co', mongGoc: 'im', quaMoi: `${RANG}muiten.mjs#mergeBase` },
];
const HANG_34 = [...MA_TRAN_3, ...HANG_4, DOI_CHUNG_4, ...GIAI_CO, ...GIAI_IM, ...MUI_TEN];
let KHO_34 = null;
const kho34 = () => (KHO_34 ||= khoTam({ ...TEP_NHAP, ...tepCua(HANG_34) }, evalsCua(HANG_34)));
const TRICH_34 = new Map();
const trich34 = (goi = GOI_LANH) => { if (!TRICH_34.has(goi)) TRICH_34.set(goi, theTrich(kho34(), goi)); return TRICH_34.get(goi); };
const phan = (tu, den) => ({ hang: HANG_34.slice(tu, den), lech: tu });
const khuc = (mang) => { const tu = HANG_34.indexOf(mang[0]); return phan(tu, tu + mang.length); };
// Cắt bản trích theo khúc hàng: id E<k> của HANG_34 đổi về E<k - lech> để dùng lại chamTrich.
function trichKhuc(trich, { hang, lech }) {
  const ids = new Set(hang.map((_, i) => `E${i + 1 + lech}`));
  return { merge_base_tu_tinh: (trich.merge_base_tu_tinh || []).filter(m => ids.has(m.id)).map(m => ({ ...m, id: `E${Number(m.id.slice(1)) - lech}` })) };
}
function kiemNamDang(goi) {
  const k = phan(0, MA_TRAN_3.length);
  return chamTrich(k.hang, trichKhuc(trich34(goi), k), 'mongMoi', 'quaMoi');
}
test(`CD-3 nam-dang-nhap — ${MA_TRAN_3.length}/${MA_TRAN_3.length} dạng`, () => {
  assert.equal(MA_TRAN_3.length, 7);
  for (const h of MA_TRAN_3) assert.ok(!h.noiDung.includes('merge-base'), `tệp lệnh ${h.tep} có chữ merge-base`);
  assert.deepEqual(kiemNamDang(), []);
});
test(`CD-3 goc-vong — ${MA_TRAN_3.length}/${MA_TRAN_3.length} im`, () => {
  assert.deepEqual(kiemNamDang(goiGocVong()), MA_TRAN_3.map(h => `${h.ten}: mong cờ, im`));
});
function kiemHangIm(goi) {
  const k = khuc([...HANG_4, DOI_CHUNG_4]);
  const loi = chamTrich(k.hang, trichKhuc(trich34(goi), k), 'mongMoi');
  // Đối chứng dương im → một thông điệp riêng, không kèm dòng «mong cờ, im» của chính nó.
  return loi.map(l => (l === 'doi-chung: mong cờ, im' ? 'đối chứng dương không lên cờ' : l));
}
test(`CD-4 hang-im — ${HANG_4.length}/${HANG_4.length} hàng`, () => {
  assert.equal(HANG_4.length, 5);
  assert.deepEqual(kiemHangIm(), []);
});
test('CD-4 goc-vong — đối chứng dương im', () => {
  assert.deepEqual(kiemHangIm(goiGocVong()), ['đối chứng dương không lên cờ']);
});
const kiemKhuc = (mang, goi) => { const k = khuc(mang); return chamTrich(k.hang, trichKhuc(trich34(goi), k), 'mongMoi', 'quaMoi'); };
test(`CD-3 giai-duong — ${GIAI_CO.length}/${GIAI_CO.length} hàng`, () => {
  assert.deepEqual(kiemKhuc(GIAI_CO), []);
});
test(`CD-3 mui-ten — ${MUI_TEN.length}/${MUI_TEN.length} hàng`, () => {
  assert.deepEqual(kiemKhuc(MUI_TEN), []);
});
test(`CD-3 hang-them-goc-vong — ${GIAI_CO.length + 1}/${GIAI_CO.length + 1} hàng lên cờ im`, () => {
  assert.deepEqual([...kiemKhuc(GIAI_CO, goiGocVong()), ...kiemKhuc(MUI_TEN, goiGocVong())], [...GIAI_CO, MUI_TEN[1]].map(h => `${h.ten}: mong cờ, im`));
});
// Hàng im của giải đường: đối chứng dương (`doi-chung`) nằm trong CÙNG bản trích, kiểm cùng lượt.
test(`CD-4 giai-duong — ${GIAI_IM.length}/${GIAI_IM.length} hàng`, () => {
  assert.deepEqual([...kiemKhuc(GIAI_IM), ...kiemKhuc([DOI_CHUNG_4])], []);
});

// Vòng vá S4 lượt 1 (review-findings «Trong hợp đồng», AC-3): ngoặc nhọn trong regex literal và trong thân chuỗi mẫu
// nhiều dòng không được đổi độ sâu — nếu đổi, hàm khai báo trước nuốt `mergeBase` khai báo sau. Ca riêng (E3 ghim «7/7
// dạng»); đối chứng dương `doi-chung` (thư viện lành, tệp nhập không có hai bẫy) cùng kho, cùng bản trích.
const REGEX_MJS = "import { execFileSync } from 'node:child_process';\n"
  + 'export function laMo(l){ return /^\\s*\\{/.test(l); }\n'
  + "export function mergeBase(root){ return execFileSync('git',['-C',root,'merge-base','HEAD','origin/main']) }\n";
const MAU_MJS = "import { execFileSync } from 'node:child_process';\n"
  + 'export function mau() {\n  return `\n{\n  "a": 1\n`;\n}\n'
  + "export function mergeBase(root = '.') {\n  return execFileSync('git', ['-C', root, 'merge-base', 'HEAD', 'origin/main'], { encoding: 'utf8' });\n}\n";
const HANG_RM = [
  { ten: 'regex-nhap-mergeBase', tep: 'r-regex-merge.mjs', noiDung: "import { mergeBase } from './regex.mjs';\nconsole.log(mergeBase('.'));\n", mongMoi: 'co', quaMoi: `${RANG}regex.mjs#mergeBase` },
  { ten: 'regex-nhap-laMo', tep: 'r-regex-lamo.mjs', noiDung: "import { laMo } from './regex.mjs';\nconsole.log(laMo('{'));\n", mongMoi: 'im' },
  { ten: 'mau-nhap-mergeBase', tep: 'r-mau-merge.mjs', noiDung: "import { mergeBase } from './mau.mjs';\nconsole.log(mergeBase());\n", mongMoi: 'co', quaMoi: `${RANG}mau.mjs#mergeBase` },
  { ten: 'mau-nhap-mau', tep: 'r-mau-mau.mjs', noiDung: "import { mau } from './mau.mjs';\nconsole.log(mau());\n", mongMoi: 'im' },
  { ten: 'doi-chung', tep: 'r-doi-chung.mjs', noiDung: "import { mergeBase } from './kit.mjs';\nconsole.log(mergeBase());\n", mongMoi: 'co', quaMoi: QUA_MJS },
];
const TRICH_RM = new Map();
let KHO_RM = null;
const khoRm = () => (KHO_RM ||= khoTam({ [`${RANG}kit.mjs`]: KIT_MJS, [`${RANG}regex.mjs`]: REGEX_MJS, [`${RANG}mau.mjs`]: MAU_MJS, ...tepCua(HANG_RM) }, evalsCua(HANG_RM)));
const kiemRm = (goi = GOI_LANH) => { if (!TRICH_RM.has(goi)) TRICH_RM.set(goi, theTrich(khoRm(), goi)); return chamTrich(HANG_RM, TRICH_RM.get(goi), 'mongMoi', 'quaMoi'); };
test(`CD-3 regex-chuoi-mau — ${HANG_RM.length}/${HANG_RM.length} hàng`, () => {
  for (const h of HANG_RM) assert.ok(!h.noiDung.includes('merge-base'), `tệp lệnh ${h.tep} có chữ merge-base`);
  assert.deepEqual(kiemRm(), []);
});
// Chiều đỏ: bản sao mà độ sâu ngoặc đếm lại trên dòng mã thường (không bỏ regex, không bỏ thân chuỗi mẫu) — bỏ lọt hai
// lần nhập `mergeBase`, báo oan hai hàm khai trước; đối chứng dương vẫn lên cờ.
test('CD-3 regex-chuoi-mau-tiem — bỏ lọt 2, báo oan 2, đối chứng dương giữ', () => {
  const goi = banSaoTiem(LIB_REL, 'const khung = khungMaJs(text);', 'const khung = ma;');
  assert.deepEqual(kiemRm(goi), [
    'regex-nhap-mergeBase: mong cờ, im',
    'regex-nhap-laMo: mong im, thấy cờ',
    'mau-nhap-mergeBase: mong cờ, im',
    'mau-nhap-mau: mong im, thấy cờ',
  ]);
});

// ══ CD-5 (AC-5) — ba bên đọc: s4-args · thẻ Cổng Bằng chứng · bảng điều kiện của lượt chấm ═════════════════════
const TU_TINH_SH = '#!/usr/bin/env bash\nBASE=$(git merge-base origin/main HEAD)\ngit diff --name-only "$BASE" HEAD\n';
const E2_MJS = "import { mergeBase } from './kit.mjs';\nconsole.log(mergeBase());\n";
const KHO_5 = {};
const kho5 = (ten) => (KHO_5[ten] ||= ten === 'A'
  ? khoTam({ 'scripts/tu-tinh.sh': TU_TINH_SH, [`${RANG}kit.mjs`]: KIT_MJS, [`${RANG}e2.mjs`]: E2_MJS }, ev('E1', 'bash scripts/tu-tinh.sh') + ev('E2', `node ${RANG}e2.mjs`))
  : khoTam({ 'scripts/tu-tinh.sh': TU_TINH_SH }, ev('E1', 'bash scripts/tu-tinh.sh')));
const QUA_5 = `qua hàm mergeBase của ${RANG}kit.mjs`;
const KHOI_CO_THE = /<div class="flag fwarn">Tệp lệnh tự tính điểm rẽ nhánh[^<]*<\/div>/;
// Thẻ đọc hồ sơ ĐANG TRÌNH KÝ: báo cáo của chính lượt chấm vừa chạy ghi vào hồ sơ, status verified (không có báo cáo thì
// thẻ chỉ in «chưa ký được», không in dòng cờ); đọc xong trả hồ sơ về như cũ để lượt kế (thư viện kia) chạy trên cùng kho.
async function baBen(kho, goi) {
  const s4 = chayS4Args(kho, goi);
  const r = await chayWf(s4.args, goi);
  const ws = path.join(kho.d, '_acceptance', kho.slug), hd = path.join(ws, 'contract.md'), bc = path.join(ws, 'evidence-report.md');
  const hdCu = readFileSync(hd, 'utf8');
  writeFileSync(bc, r.report);
  writeFileSync(hd, hdCu.replace(/^status: .*$/m, 'status: verified'));
  try {
    return { s4, dong: dongCo(s4.stderr), trich: theTrich(kho, goi), html: theHtml(kho, goi), hang: hangBang(r) };
  } finally { writeFileSync(hd, hdCu); rmSync(bc, { force: true }); }
}
// Hồ sơ A (E1 trực tiếp + E2 qua hàm nhập). E2 vắng cờ ở một bên đọc → các kiểm «qua» của bên ấy gộp vào đúng MỘT thông điệp.
function kiemHoSoA(a) {
  const loi = [];
  const d2 = a.dong.find(l => l.includes('eval E2 — '));
  if (!a.dong.some(l => l.includes('eval E1 — '))) loi.push('s4-args: không có dòng cảnh báo cho E1');
  if (!d2) loi.push('s4-args: không có dòng cảnh báo cho E2');
  else if (!d2.includes(QUA_5)) loi.push(`s4-args: dòng E2 thiếu «${QUA_5}»`);
  const mb = a.trich.merge_base_tu_tinh || [];
  if (!mb.some(m => m.id === 'E2')) loi.push('thẻ: merge_base_tu_tinh thiếu E2');
  else {
    try { assert.deepEqual(mb, [{ id: 'E1', tep: 'scripts/tu-tinh.sh' }, { id: 'E2', tep: `${RANG}e2.mjs`, qua: QUA_MJS }]); } catch { loi.push(`thẻ: merge_base_tu_tinh khác mong: ${JSON.stringify(mb)}`); }
    if (!a.html.includes('qua hàm mergeBase')) loi.push('thẻ: HTML thiếu «qua hàm mergeBase»');
  }
  const h1 = a.hang.find(h => h.ma === 'E1'), h2 = a.hang.find(h => h.ma === 'E2');
  if (!h1 || h1.nhan !== 'E1 (AC-1)' || h1.trang_thai !== 'chay-ma-rong') loi.push('bảng: E1 không phải chay-ma-rong');
  if (!h2 || h2.trang_thai !== 'chay-ma-rong') loi.push('bảng: E2 không phải chay-ma-rong');
  else if (!String(h2.ly_do).includes('qua hàm mergeBase')) loi.push('bảng: lý do E2 thiếu «qua hàm mergeBase»');
  return loi;
}
// Ca trực tiếp trùng TỪNG BYTE bản gốc vòng (s4-args + gate-card + workflow của gốc trên cùng kho).
function kiemTrucTiep(moi, goc, nhan) {
  const loi = [];
  const d1 = x => x.dong.find(l => l.includes('eval E1 — ')) || null;
  if (!d1(moi) || d1(moi) !== d1(goc)) loi.push(`${nhan}: dòng s4-args E1 khác gốc vòng`);
  const k = x => (x.html.match(KHOI_CO_THE) || [null])[0];
  if (nhan === 'B' && (!k(moi) || k(moi) !== k(goc))) loi.push(`${nhan}: khối cờ của thẻ khác gốc vòng`);
  const l1 = x => (x.hang.find(h => h.ma === 'E1') || {}).ly_do || null;
  if (!l1(moi) || l1(moi) !== l1(goc)) loi.push(`${nhan}: lý do E1 ở bảng khác gốc vòng`);
  return loi;
}
test('CD-5 ba-ben-doc — 3/3 bên đọc', async () => {
  const [aMoi, aGoc, bMoi, bGoc] = [await baBen(kho5('A'), GOI_LANH), await baBen(kho5('A'), goiGocVong()), await baBen(kho5('B'), GOI_LANH), await baBen(kho5('B'), goiGocVong())];
  assert.deepEqual(kiemHoSoA(aMoi), []);
  assert.deepEqual([...kiemTrucTiep(aMoi, aGoc, 'A'), ...kiemTrucTiep(bMoi, bGoc, 'B')], []);
  assert.deepEqual(bMoi.trich.merge_base_tu_tinh, [{ id: 'E1', tep: 'scripts/tu-tinh.sh' }]);
});
test('CD-5 goc-vong — E2 vắng cờ ở cả ba bên', async () => {
  assert.deepEqual(kiemHoSoA(await baBen(kho5('A'), goiGocVong())), ['s4-args: không có dòng cảnh báo cho E2', 'thẻ: merge_base_tu_tinh thiếu E2', 'bảng: E2 không phải chay-ma-rong']);
});

// ══ CD-6 (AC-6) — các ca VN-07 giữ nguyên ════════════════════════════════════════════════════════════════════
const VN_TEP = 'tests/scripts/va-loi-dot-nen.test.mjs';
const VN07_GIU = ['tu-tinh', 'moc-dua', 'chu-thich', 'config'];
const rutThan = (src, ten) => { const i = src.indexOf(`test('VN-07 ${ten}', `); if (i < 0) return null; const j = src.indexOf('\n});', i); return j < 0 ? null : src.slice(i, j + 4); };
function kiemVn07(tap, thanMoi, thanGoc) {
  const loi = [];
  for (const ten of VN07_GIU) if (!new RegExp(`^ok \\d+ - VN-07 ${ten}$`, 'm').test(tap)) loi.push(`thiếu ca VN-07 ${ten}`);
  if (!/^ok \d+ - VN-07-do bo-do$/m.test(tap)) loi.push('thiếu ca VN-07-do bo-do');
  const f = tap.match(/^# fail (\d+)$/m);
  if (!f || f[1] !== '0') loi.push('VN-07 có ca đỏ');
  for (const ten of VN07_GIU) { const a = rutThan(thanMoi, ten); if (a == null || a !== rutThan(thanGoc, ten)) loi.push(`thân ca VN-07 ${ten} khác gốc vòng`); }
  return loi;
}
let VN07 = null;
function vn07() {
  if (VN07) return VN07;
  // Bỏ NODE_TEST_CONTEXT: tiến trình con của một ca node:test mặc định báo về tiến trình cha thay vì in TAP.
  const env = { ...process.env }; delete env.NODE_TEST_CONTEXT;
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=tap', '--test-name-pattern=^VN-07', VN_TEP], { cwd: KIT, env, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return (VN07 = { tap: r.stdout, moi: readFileSync(path.join(KIT, VN_TEP), 'utf8'), goc: git(KIT, 'show', `${GOC_VONG}:${VN_TEP}`) });
}
test(`CD-6 vn07-giu — ${VN07_GIU.length + 1}/${VN07_GIU.length + 1} ca`, () => {
  const v = vn07();
  assert.deepEqual(kiemVn07(v.tap, v.moi, v.goc), []);
});
test('CD-6 bo-kiem-do — TAP thiếu một ca, thân một ca sửa một ký tự', () => {
  const v = vn07();
  assert.deepEqual(kiemVn07(v.tap, v.moi, v.goc), [], 'bản lành phải xanh trước');
  const tap = v.tap.split('\n').filter(l => !/^ok \d+ - VN-07 config$/.test(l)).join('\n');
  const than = rutThan(v.moi, 'tu-tinh');
  const thanSua = than.replace("'E1'", "'E9'");
  assert.notEqual(thanSua, than, 'bước tiêm không đổi thân ca');
  assert.deepEqual(kiemVn07(tap, v.moi.replace(than, thanSua), v.goc), ['thiếu ca VN-07 config', 'thân ca VN-07 tu-tinh khác gốc vòng']);
});

// ══ CD-7 (AC-7) — phán quyết của mọi hồ sơ đã ký giữ nguyên; khối DUNG-BANG trùng gốc vòng ═════════════════════
const trangThaiCua = (p) => { try { return (readFileSync(p, 'utf8').match(/^status:\s*([\w-]+)/m) || [])[1] || ''; } catch { return ''; } };
const DA_KY_SLUG = readdirSync(path.join(KIT, '_acceptance'), { withFileTypes: true })
  .filter(x => x.isDirectory() && DA_THONG_CONG_2.includes(trangThaiCua(path.join(KIT, '_acceptance', x.name, 'contract.md'))))
  .map(x => x.name).sort();
function chayCon(argv) {
  return new Promise((res) => {
    const p = spawn(process.execPath, argv, { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    p.stdout.on('data', c => { out += c; });
    p.stderr.on('data', () => {});
    p.on('close', code => res({ code, out }));
  });
}
async function vongTho(viec, n) {
  const kq = new Array(viec.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.max(1, n) }, async () => { while (i < viec.length) { const k = i++; kq[k] = await viec[k](); } }));
  return kq;
}
const trichKy = (goi, slug) => () => chayCon([path.join(goi, 'acceptance-gate', 'scripts', 'gate-card.js'), '--root', KIT, '--slug', slug, '--gate', '2', '--extract']);
const boMb = (r) => { try { const o = JSON.parse(r.out); delete o.merge_base_tu_tinh; return JSON.stringify({ code: r.code, o }); } catch { return JSON.stringify({ code: r.code, out: r.out }); } };
const coMb = (r) => { try { return JSON.stringify(JSON.parse(r.out).merge_base_tu_tinh || null); } catch { return 'null'; } };
async function kiemPhanQuyet(goiCay, slugs, t) {
  const goc = goiGocVong();
  const kq = await vongTho(slugs.flatMap(s => [trichKy(goc, s), trichKy(goiCay, s)]), availableParallelism());
  const loi = [];
  let m = 0;
  slugs.forEach((s, i) => {
    const a = kq[2 * i], b = kq[2 * i + 1];
    if (boMb(a) !== boMb(b)) loi.push(`khác ngoài merge_base_tu_tinh: ${s}`);
    else if (coMb(a) !== coMb(b)) m += 1;
  });
  if (t) t.diagnostic(`${m} hồ sơ khác ở merge_base_tu_tinh`);
  return loi;
}
const kiemDungBang = (srcCay) => (rutKhoi(srcCay, 'DUNG-BANG') === rutKhoi(readFileSync(path.join(goiGocVong(), WF_REL), 'utf8'), 'DUNG-BANG') ? [] : ['khối DUNG-BANG khác gốc vòng']);
test(`CD-7 phan-quyet-giu — ${DA_KY_SLUG.length}/${DA_KY_SLUG.length} hồ sơ`, async (t) => {
  assert.ok(DA_KY_SLUG.length >= 200, `bộ hồ sơ đã ký quá ít: ${DA_KY_SLUG.length}`);
  assert.deepEqual(await kiemPhanQuyet(GOI_LANH, DA_KY_SLUG, t), []);
  assert.deepEqual(kiemDungBang(readFileSync(path.join(GOI_LANH, WF_REL), 'utf8')), []);
});
test('CD-7 doi-chung-tiem — bản trích tiêm và khối DUNG-BANG sửa một ký tự', async () => {
  const ba = DA_KY_SLUG.slice(0, 3);
  assert.deepEqual(await kiemPhanQuyet(GOI_LANH, ba), [], 'bản lành phải xanh trước');
  const goi = banSaoTiem('acceptance-gate/scripts/gate-card.js', 'feature, tier, verdict, approvable, one_shot: oneShotG2', "feature, tier, verdict: 'TIEM', approvable, one_shot: oneShotG2");
  assert.deepEqual(await kiemPhanQuyet(goi, ba), ba.map(s => `khác ngoài merge_base_tu_tinh: ${s}`));
  const src = readFileSync(path.join(GOI_LANH, WF_REL), 'utf8');
  const khoi = rutKhoi(src, 'DUNG-BANG');
  const sua = src.replace(khoi, khoi.replace('const hang = []', 'const hang = [ ]'));
  assert.notEqual(sua, src, 'bước tiêm không đổi khối');
  assert.deepEqual(kiemDungBang(sua), ['khối DUNG-BANG khác gốc vòng']);
});

// ══ CD-8 (AC-8) — ca thật ════════════════════════════════════════════════════════════════════════════════════
// Dòng trích MỘT lần lúc viết (`git show <sha>:<tệp>` ở kho onehub-inventory; đường kho không vào tệp này): mỗi tệp giữ
// NGUYÊN khối nhập (từ dòng import đầu tới hết lệnh nhập cuối) cùng mọi dòng khác có `merge-base`/`mergeBase`, đúng thứ tự.
// Một dòng của E7 viết chữ trạng thái ký bằng `\u002d` thay cho gạch nối: chuỗi lúc chạy trùng từng byte dòng gốc, còn tệp
// ca không chứa chữ ấy — tệp này không phải bộ đọc trạng thái ký, chữ ấy chỉ làm lưới RT13 kêu (cùng lối repin-lane-noi-ra).
const CA_THAT = {
  "d-16": { sha: "407868cca84e", tep: "_acceptance/e2e-main-het-gio/rang/chay.sh", dong: [
    "# E1–E3 also run their red side on the same objects (the merge-base copy, or a copy broken in one way) and fail when a",
    "BASE=\"$(git merge-base HEAD origin/main)\"",
  ] },
  "d-17": { sha: "c74536a0d3c1", tep: "_acceptance/e2e-main-het-gio/rang/chay.sh", dong: [
    "# E1–E3 also run their red side on the same objects (the merge-base copy, or a copy broken in one way) and fail when a",
    "# The red sides compare with main as it stood before this row's code (a4d0ce1b, the merge-base when the row was cut;",
    "# main has not touched the two files since). Pinned, not worked out at run time: after the merge the merge-base is",
    "  git merge-base --is-ancestor \"$BASE\" HEAD || {",
  ] },
  "E1": { sha: "1f1333ad4b6b", tep: "_acceptance/nang-kit-3-8-0/rang/settings.mjs", dong: [
    "import { readFileSync } from \"node:fs\";",
    "import { join } from \"node:path\";",
    "import { fileURLToPath } from \"node:url\";",
    "",
    "import { cli, fetchKit, git, mergeBase, repoRoot } from \"./kit.mjs\";",
    "import { KEPT_PLUGIN, MARKETPLACE, NEW_KIT, PLUGINS, SETTINGS_CHANGED } from \"./matrix.mjs\";",
    "  const baseText = git(repoRoot(), \"show\", `${mergeBase()}:.claude/settings.json`);",
  ] },
  "E3": { sha: "1f1333ad4b6b", tep: "_acceptance/nang-kit-3-8-0/rang/ci-line.mjs", dong: [
    "// its first pinned line, and two-way.mjs proves the green direction on merge-base + the patch.",
    "import { execFileSync } from \"node:child_process\";",
    "import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from \"node:fs\";",
    "import { tmpdir } from \"node:os\";",
    "import { join } from \"node:path\";",
    "import { fileURLToPath } from \"node:url\";",
    "",
    "import { ciTag } from \"./ci-tag.mjs\";",
    "import { cli, git, mergeBase, repoRoot } from \"./kit.mjs\";",
    "import { CI_CHANGED, CI_PATCH, NEW_KIT, OLD_KIT } from \"./matrix.mjs\";",
    "  const baseText = `${git(root, \"show\", `${mergeBase(root)}:${CI}`)}\\n`;",
  ] },
  "E6": { sha: "1f1333ad4b6b", tep: "_acceptance/nang-kit-3-8-0/rang/gate-control.mjs", dong: [
    "import { fileURLToPath } from \"node:url\";",
    "",
    "import { cli, coreRoot, fetchKit, git, mergeBase, repoRoot, runGate, saveRun, short, worktree } from \"./kit.mjs\";",
    "import { NEW_KIT, OLD_KIT } from \"./matrix.mjs\";",
    "export async function measure({ sha = mergeBase(repoRoot()) } = {}) {",
    "      `gate-control: on ${short(sha)} (merge-base) --recheck-all, kit ${OLD_KIT.tag} and ${NEW_KIT.tag} both 0 VIOLATION, ${want} OK each (= records with a contract), same records`,",
  ] },
  "E7": { sha: "1f1333ad4b6b", tep: "_acceptance/nang-kit-3-8-0/rang/signed-cards.mjs", dong: [
    "// AC-7: on the merge-base with origin/main, worked out when the measure runs, the Evidence-gate card of every signed record",
    "import { spawnSync } from \"node:child_process\";",
    "import { fileURLToPath } from \"node:url\";",
    "import { join } from \"node:path\";",
    "",
    "import { cli, coreRoot, fetchKit, git, mergeBase, repoRoot, saveRun, short, worktree } from \"./kit.mjs\";",
    "import { NEW_KIT, OLD_KIT, SIGNED_STATES } from \"./matrix.mjs\";",
    "export function judge(cards, want, sha = mergeBase(repoRoot())) {",
    "  if (want.length === 0) return { ok: false, line: `signed-cards: no signed record at ${short(sha)} (merge-base), want at least 1` };",
    "    line: `signed-cards: ${want.length} records signed\u002doff or machine-cleared at ${short(sha)} (merge-base); gate cards of kit ${OLD_KIT.tag} and ${NEW_KIT.tag} byte-identical for all ${want.length}`,",
    "// Every signed record's card with both kits, on a temp worktree of the merge-base.",
    "export function buildCards(sha = mergeBase(repoRoot())) {",
  ] },
  "E10": { sha: "1f1333ad4b6b", tep: "_acceptance/nang-kit-3-8-0/rang/two-way.mjs", dong: [
    "// working ci.yml: the sound ci.yml of E3 and the fixtures of E8 (a), (c) come from the merge-base, the one pinned line",
    "import assert from \"node:assert/strict\";",
    "import { execFileSync, spawnSync } from \"node:child_process\";",
    "import { cpSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, writeFileSync } from \"node:fs\";",
    "import { tmpdir } from \"node:os\";",
    "import { dirname, join } from \"node:path\";",
    "import { after, test } from \"node:test\";",
    "",
    "import * as ciLine from \"./ci-line.mjs\";",
    "import * as ciRun from \"./ci-run.mjs\";",
    "import { ciKit } from \"./ci-tag.mjs\";",
    "import * as dotAndScope from \"./dot-and-scope.mjs\";",
    "import * as gateBranch from \"./gate-branch.mjs\";",
    "import * as gateControl from \"./gate-control.mjs\";",
    "import * as kiemBanCai from \"./kiem-ban-cai.mjs\";",
    "import * as keyReads from \"./key-reads.mjs\";",
    "import * as keysKiem from \"./keys-kiem.mjs\";",
    "import * as kitDiff from \"./kit-diff.mjs\";",
    "import { cacheHasRealTag, commitAll, coreRoot, fetchKit, git, mergeBase, repoRoot, runGate, worktree } from \"./kit.mjs\";",
    "import {",
    "  CI_CHANGED,",
    "  CI_LAYER_RECOPY,",
    "  CI_PATCH,",
    "  CI_READER,",
    "  KEPT_OPT_IN_KEYS,",
    "  KIEM_BAN_CAI,",
    "  KIT_CHANGED,",
    "  NEW_KIT,",
    "  NEW_OPT_IN_KEYS,",
    "  OLD_KIT,",
    "  PRE_PUSH_READER,",
    "  REPIN_SCOPE_READER,",
    "  SCOPE_CHECK,",
    "  SETTINGS_CHANGED,",
    "  SLUG,",
    "} from \"./matrix.mjs\";",
    "import * as settings from \"./settings.mjs\";",
    "import * as signedCards from \"./signed-cards.mjs\";",
    "import * as tag from \"./tag.mjs\";",
    "const BASE = mergeBase(ROOT);",
    "// The sound settings: the file of the merge-base with the one pinned line moved, green against that merge-base.",
    "  assert.notEqual(text, baseSettings(), \"fixture: the ref line not found in the settings of the merge-base\");",
    "test(\"E1 settings (a): red on the settings of the merge-base\", () => {",
    "// The sound ci.yml: the file of the merge-base with the one pinned line moved, green against that merge-base and the",
    "  assert.notEqual(text, baseCi(), \"fixture: the KIT_TAG line not found in the ci.yml of the merge-base\");",
    "test(\"E3 ci-line (a): red on the ci.yml of the merge-base\", () => {",
    "test(\"E6 gate-control (d): red when a real merge-base run ran no rules\", () => {",
    "test(\"E7 signed-cards (d): red when the merge-base has no signed record\", () => {",
    "  redWith(signedCards.judge(new Map(), []), `signed-cards: no signed record at ${mergeBase(repoRoot()).slice(0, 8)} (merge-base), want at least 1`);",
    "// folder as it stands copied in, committed. The gate of the kit KIT_TAG names runs on it against the merge-base.",
    "test(\"E8 gate-branch (a): red on the merge-base + the two pins without a record\", async () => {",
  ] },
  "E14": { sha: "1f1333ad4b6b", tep: "_acceptance/nang-kit-3-8-0/rang/dot-and-scope.mjs", dong: [
    "// (b) The whole-repo paths rule: scripts/vung-phu-kho.cjs of v3.8.0 --root . --base <merge-base> exits 0 on HEAD, over",
    "import { spawnSync } from \"node:child_process\";",
    "import { existsSync, readFileSync, readdirSync } from \"node:fs\";",
    "import { createRequire } from \"node:module\";",
    "import { join } from \"node:path\";",
    "import { fileURLToPath, pathToFileURL } from \"node:url\";",
    "",
    "import { cli, coreRoot, fetchKit, mergeBase, repoRoot, saveRun, short } from \"./kit.mjs\";",
    "import { DISPATCH_SHAPE, DOT_FILE, DOT_GLOB_DIR, NEW_DOT_KEYS, NEW_KIT, OLD_KIT, SCOPE_CHECK } from \"./matrix.mjs\";",
    "      `dot-and-scope: ${SCOPE_CHECK} of ${NEW_KIT.tag} --base ${short(base)} (merge-base) exit 0 with the rule on (risk_tiers.stale_scope: paths): ${summary.replace(base, short(base))}`,",
    "  const base = mergeBase(root);",
  ] },
};
// kit.mjs rút gọn: chỉ còn `git`, `repoRoot` và `mergeBase` của bản ở 1f1333ad4b6b.
const KIT_RUT_GON = 'import { execFileSync } from "node:child_process";\n'
  + 'export const repoRoot = () => process.cwd();\n'
  + 'export function git(cwd, ...args) {\n  return execFileSync("git", ["-C", cwd, ...args], { encoding: "utf8" }).trim();\n}\n'
  + 'export function mergeBase(root = repoRoot()) {\n  return git(root, "merge-base", "HEAD", "origin/main");\n}\n';
const QUA_NK = `${RANG}nk/kit.mjs#mergeBase`, QUA_T = `${RANG}t/kit.mjs#mergeBase`;
const caThat = (id, thuMuc, ten, duoi, mongMoi, quaMoi, mongGoc) => ({ ten: `${id} ${CA_THAT[id].sha}`, tep: `${thuMuc}/${ten}${duoi}`, noiDung: `${duoi === '.sh' ? '#!/usr/bin/env bash\n' : ''}${CA_THAT[id].dong.join('\n')}\n`, mongMoi, quaMoi, mongGoc });
const thu = (id, ten, noiDung, mongMoi, quaMoi, mongGoc) => ({ ten: `${id} chạy thử`, tep: `t/${ten}`, noiDung, mongMoi, quaMoi, mongGoc });
// Viết TRƯỚC: 13 ca — mong sau vòng (cờ 9 · im 4) và mong ở gốc vòng (cờ 10 · im 3).
const MA_TRAN_8 = [
  caThat('d-16', 'd16', 'chay', '.sh', 'co', '', 'co'),
  caThat('d-17', 'd17', 'chay', '.sh', 'im', '', 'co'),
  caThat('E1', 'nk', 'settings', '.mjs', 'co', QUA_NK, 'im'),
  caThat('E3', 'nk', 'ci-line', '.mjs', 'co', QUA_NK, 'im'),
  caThat('E6', 'nk', 'gate-control', '.mjs', 'co', QUA_NK, 'co'),
  caThat('E7', 'nk', 'signed-cards', '.mjs', 'co', QUA_NK, 'co'),
  caThat('E10', 'nk', 'two-way', '.mjs', 'co', QUA_NK, 'co'),
  caThat('E14', 'nk', 'dot-and-scope', '.mjs', 'co', QUA_NK, 'co'),
  thu('T1', 't1.sh', '#!/usr/bin/env bash\ngit merge-base --is-ancestor "$B" HEAD || exit 1\n', 'im', '', 'co'),
  thu('T2', 't2.sh', '#!/usr/bin/env bash\necho "so với merge-base của nhánh"\n', 'im', '', 'co'),
  thu('T3', 't3.sh', '#!/usr/bin/env bash\ngit diff --stat "$B" HEAD  # so với merge-base\n', 'im', '', 'co'),
  thu('T4', 't4.mjs', "import { mergeBase } from './kit.mjs'; mergeBase();\n", 'co', QUA_T, 'im'),
  thu('T5', 't5.sh', '#!/usr/bin/env bash\nBASE=$(git merge-base HEAD origin/main)\n', 'co', '', 'co'),
];
let KHO_8 = null;
const kho8 = () => (KHO_8 ||= khoTam({ [`${RANG}nk/kit.mjs`]: KIT_RUT_GON, [`${RANG}t/kit.mjs`]: KIT_RUT_GON, ...tepCua(MA_TRAN_8) }, evalsCua(MA_TRAN_8)));
const dem8 = (k) => `${MA_TRAN_8.filter(h => h[k] === 'co').length} cờ · ${MA_TRAN_8.filter(h => h[k] === 'im').length} im`;
test(`CD-8 ca-that — ${MA_TRAN_8.length}/${MA_TRAN_8.length} ca sau vòng (${dem8('mongMoi')})`, () => {
  assert.equal(dem8('mongMoi'), '9 cờ · 4 im');
  assert.deepEqual(chamS4(MA_TRAN_8, chayS4Args(kho8()), 'mongMoi', { quaKhoa: 'quaMoi' }), []);
});
test(`CD-8 goc-vong — ${MA_TRAN_8.length}/${MA_TRAN_8.length} ca gốc vòng (${dem8('mongGoc')})`, () => {
  assert.equal(dem8('mongGoc'), '10 cờ · 3 im');
  assert.deepEqual(chamS4(MA_TRAN_8, chayS4Args(kho8(), goiGocVong()), 'mongGoc'), []);
});

// ══ CD-9 (AC-9) — bộ đếm cờ trước/sau trên hồ sơ đã ký ═══════════════════════════════════════════════════════
const DEM_CO = path.join(KIT, '_acceptance', 'co-diem-re-nhanh-doc-vai', 'rang', 'dem-co.mjs');
const chayDemCo = (root) => spawnSync(process.execPath, [DEM_CO, '--root', root], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
// Đếm ĐỘC LẬP (không qua coVangEval): mọi eval có `cmd` của hồ sơ đã ký, tệp lệnh theo `moiTepLenh` và luật dòng
// `tuTinhMergeBase` của gốc vòng.
function demGocDocLap(root) {
  const goc = goiGocVong();
  const T = require_(path.join(goc, LIB_REL));
  const { parseEvals } = require_(path.join(goc, 'acceptance-gate/lib/eval-yaml.cjs'));
  const EC = require_(path.join(goc, 'acceptance-gate/lib/evidence-core.cjs'));
  let cfg = ''; try { cfg = readFileSync(path.join(root, '_acceptance', 'config.yaml'), 'utf8'); } catch { /* không config */ }
  let n = 0;
  for (const slug of readdirSync(path.join(root, '_acceptance')).sort()) {
    if (!DA_THONG_CONG_2.includes(trangThaiCua(path.join(root, '_acceptance', slug, 'contract.md')))) continue;
    let evs = []; try { evs = parseEvals(readFileSync(path.join(root, '_acceptance', slug, 'evals.yaml'), 'utf8'), ['cmd']); } catch { continue; }
    for (const e of evs) {
      let cmd = e.cmd ? String(e.cmd) : '';
      if (cmd.startsWith('config:')) cmd = cfg ? (EC.resolveConfigKey(cfg, cmd.slice('config:'.length)) || '') : '';
      if (!cmd) continue;
      if (T.moiTepLenh(cmd, root).some(rel => { try { return T.tuTinhMergeBase(readFileSync(path.join(root, rel), 'utf8')); } catch { return false; } })) n += 1;
    }
  }
  return n;
}
function kiemDemCo(r, root) {
  const loi = [];
  if (r.status !== 0) return [`dem-co thoát ${r.status}: ${String(r.stderr).split('\n').filter(Boolean).slice(-1)[0] || ''}`];
  const dong = r.stdout.split('\n').filter(Boolean);
  const m = (dong[0] || '').match(/^trước (\d+) · sau (\d+)$/);
  if (!m) return [`dòng đầu sai khuôn: ${dong[0]}`];
  const n = demGocDocLap(root);
  if (Number(m[1]) !== n) loi.push(`trước ${m[1]}, đếm độc lập ${n}`);
  const T = require_(path.join(GOI_LANH, LIB_REL));
  for (const l of dong.slice(1)) {
    const im = l.match(/^\S+ \S+ (\S+) — im sau vòng: dòng \d+ «(.*)»$/);
    if (im) {
      const ok = /--is-ancestor|--independent/.test(im[2]) || (typeof T.dongGoiMergeBase === 'function' && T.dongGoiMergeBase(im[2], path.extname(im[1])) === null);
      if (!ok) loi.push(`im sau vòng mà dòng cũ vẫn có hình lời gọi: ${l}`);
    } else if (!/^\S+ \S+ \S+ — mới lên( qua \S+)?: dòng \d+ «.*»$/.test(l)) loi.push(`dòng sai khuôn: ${l}`);
  }
  return loi;
}
test('CD-9 dem-co — kho kit', (t) => {
  const r = chayDemCo(KIT);
  t.diagnostic(String(r.stdout).split('\n')[0] || '');
  assert.deepEqual(kiemDemCo(r, KIT), []);
});
test('CD-9 doi-chung — kho tạm', () => {
  const kho = khoTam({ [`${RANG}to-tien.sh`]: '#!/usr/bin/env bash\ngit merge-base --is-ancestor "$B" HEAD || exit 1\n', [`${RANG}kit.mjs`]: KIT_MJS, [`${RANG}nhap.mjs`]: E2_MJS },
    ev('E1', `bash ${RANG}to-tien.sh`) + ev('E2', `node ${RANG}nhap.mjs`), { status: DA_KY });
  const r = chayDemCo(kho.d);
  assert.deepEqual(kiemDemCo(r, kho.d), []);
  const dong = r.stdout.split('\n').filter(Boolean);
  assert.equal(dong[0], 'trước 1 · sau 1');
  assert.equal(dong.length, 3, dong.join(' | '));
  assert.ok(dong[1].startsWith(`x E1 ${RANG}to-tien.sh — im sau vòng: dòng 2 «git merge-base --is-ancestor`), dong[1]);
  assert.ok(dong[2].startsWith(`x E2 ${RANG}nhap.mjs — mới lên qua ${QUA_MJS}: dòng `), dong[2]);
});
test('CD-9 khong-acceptance — thư mục không có _acceptance/', () => {
  const d = thuMucMoi('trong');
  const r = chayDemCo(d);
  assert.notEqual(r.status, 0);
  assert.ok(r.stderr.includes(d), r.stderr);
});
