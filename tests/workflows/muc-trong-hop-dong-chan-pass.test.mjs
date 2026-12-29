// muc-trong-hop-dong-chan-pass.test.mjs — hồ sơ muc-trong-hop-dong-chan-pass. Tên ca = «MT-<n> <tên>» theo AC-n.
// Lượt chấm chạy acceptance-verify.js THẬT qua harness với tác tử đóng hộp; carry-plan chạy plan() thật; thẻ và bộ thông
// máy chạy bản thật trên hồ sơ mã sinh trong thư mục tạm. «Gốc vòng» = sha của đường nền hồ sơ này (máy ghi lúc mở
// vòng); bản ở gốc vòng lấy TRỌN thư mục plugins/ bằng git archive, không chép danh sách tệp tay. Mỗi ma trận viết
// trước: số hàng in ra bằng số hàng khai, mỗi hàng một assert. Chạy:
//   node --test --test-reporter=tap tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { runWorkflow } from './harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..');
const SLUG = 'muc-trong-hop-dong-chan-pass';
const FX = path.join(KIT, 'tests', 'fixtures', SLUG);
const TMP = mkdtempSync(path.join(tmpdir(), 'mt-'));
const require_ = createRequire(import.meta.url);

// ── Gốc vòng: bản plugins/ trọn thư mục ở sha đường nền ─────────────────────────────────────────────────────────
const GOC = (readFileSync(path.join(KIT, '_acceptance', SLUG, 'duong-nen.md'), 'utf8').match(/^sha:\s*([0-9a-f]{40})\s*$/m) || [])[1];
if (!GOC) throw new Error('không đọc được sha gốc vòng từ duong-nen.md');
const BASE = path.join(TMP, 'goc');
mkdirSync(BASE, { recursive: true });
execFileSync('bash', ['-c', `git -C "${KIT}" archive ${GOC} plugins | tar -x -C "${BASE}"`]);
const GOI = { moi: path.join(KIT, 'plugins'), goc: path.join(BASE, 'plugins') };
const wf = goi => path.join(goi, 'feature-loop', 'workflows', 'acceptance-verify.js');
const cpMod = {};
async function carryPlan(phia) {
  if (!cpMod[phia]) cpMod[phia] = await import(pathToFileURL(path.join(GOI[phia], 'feature-loop', 'scripts', 'carry-plan.mjs')).href);
  return cpMod[phia];
}

// ── Lượt chấm đóng hộp ─────────────────────────────────────────────────────────────────────────────────────────
const VC = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
const DONG_RE = /^còn (\d+) mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng$/;
const args = (over = {}) => ({
  slug: 'demo', round: 1, riskTier: 'T2',
  evals: [{ id: 'E1', criterion: 'AC-1', executor: 'script', cmd: 'pnpm test', ref: 'config:executors.test.api', expected: 'pass', paths: ['src/**'] }],
  suiteCommands: [], diffBase: 'main', repoRoot: '/repo',
  personasPath: '/refs/judge-personas.md', templatePath: '/refs/evidence-report-template.md',
  invokedAt: '2026-12-14T10:00:00Z', contractPath: '/repo/_acceptance/demo/contract.md',
  ...over,
});
// Tác tử tổng hợp đóng hộp viết ĐÚNG phán quyết đề bài đưa (như tác tử thật được dặn), hai mục Known limits và Ngoài
// hợp đồng có mặt mà rỗng, và KHÔNG viết dòng «còn N mục…» — dòng ấy phải do máy chèn.
const verdictDeBai = p => (String(p).match(/Verdict DA TINH SAN \(khong tu thay doi\): (\S+)/) || [])[1] || '?';
const baoCao = v => `---\nslug: demo\nverdict: ${v}\nenforcement_mode: strict\nbypass_used: false\nverified_commit: ${VC}\n---\n\n# Evidence Report: demo\n\nBảng kết quả.\n\n## Known limits\n\n## Ngoài hợp đồng\n`;
function dapAn({ findings = [], triage = [], refuterChet = [], triageHong = false, lenh = null } = {}) {
  return (call) => {
    const l = call.label;
    if (l.startsWith('machine:')) return lenh || { exitCode: 0, outputTail: 'all green\n__EXIT=0', runId: '', cannotRun: false };
    if (l.startsWith('review:')) return { findings };
    if (l.startsWith('refute:')) return refuterChet.some(t => call.prompt.includes(t)) ? null : { refuted: false, reason: 'that' };
    if (l === 'triage') { if (triageHong) throw new Error('triage chet'); return { triaged: triage }; }
    if (l.startsWith('judge:')) return { verdict: 'PASS', rationale: 'ok' };
    if (l.startsWith('baseline:')) return { results: [] };
    if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: VC };
    if (l === 'synthesize:report') return { report: baoCao(verdictDeBai(call.prompt)), findings: '# Findings\n\n## Ngoài hợp đồng\n' };
    throw new Error('nhãn tác tử lạ: ' + l);
  };
}
const muc = (title, severity, inContract = true, file = 'src/a.js') => ({ title, file, severity, inContract });
const cham = (phia, ds, over = {}, dap = {}) => runWorkflow(wf(GOI[phia]), args(over), dapAn({
  findings: ds.map((f, i) => ({ title: f.title, file: '/repo/' + f.file, line: i + 1, severity: f.severity, detail: 'chi tiet ' + f.title })),
  triage: ds.map(f => ({ title: f.title, file: f.file, inContract: f.inContract, acRef: f.inContract ? 'AC-1' : '', rationale: 'r', proposal: f.inContract ? '' : 'known-limits', plain: '' })),
  ...dap,
}));
const dongDem = report => String(report || '').split('\n').filter(l => DONG_RE.test(l));

// ── Hồ sơ trong thư mục tạm ───────────────────────────────────────────────────────────────────────────────────
let dem = 0;
function hoSo(result, status = 'verified') {
  dem += 1;
  const d = path.join(TMP, `ho-so-${dem}`), w = path.join(d, '_acceptance', 'demo');
  mkdirSync(w, { recursive: true });
  writeFileSync(path.join(w, 'contract.md'), `---\nschema_version: 1\nslug: demo\nrisk_tier: T2\nstatus: ${status}\nveto_state: mo\nveto_opened_at: 2026-12-14T09:00:00Z\n---\n\n## Criteria\n\n- **AC-1:** Given x, When y, Then z.\n`);
  // Khứ hồi với bên viết: vòng chính append result.runLog vào run-log.jsonl TRƯỚC khi ghi báo cáo (SKILL «Mọi verdict»),
  // nên hồ sơ dựng ở đây mang đúng sổ ấy — kể cả dòng `bang-dieu-kien` mọi lượt chấm mới đều ghi (lượt chấm 1).
  writeFileSync(path.join(w, 'run-log.jsonl'), (result.runLog || []).map(l => (typeof l === 'string' ? l : JSON.stringify(l))).join('\n') + '\n');
  writeFileSync(path.join(w, 'evidence-report.md'), result.report);
  writeFileSync(path.join(w, 'review-findings.md'), result.findings);
  return d;
}
const thongMay = (goi, d) => spawnSync(process.execPath, [path.join(goi, 'acceptance-gate', 'scripts', 'khong-can-nguoi.mjs'), '--write', '--root', d, '--slug', 'demo'], { encoding: 'utf8' });
const statusCua = d => (readFileSync(path.join(d, '_acceptance', 'demo', 'contract.md'), 'utf8').match(/^status:\s*(\S+)/m) || [])[1];
const the = (goi, d, extract = false) => {
  const r = spawnSync(process.execPath, [path.join(goi, 'acceptance-gate', 'scripts', 'gate-card.js'), '--root', d, '--slug', 'demo', '--gate', '2', ...(extract ? ['--extract'] : [])], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`gate-card thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return extract ? JSON.parse(r.stdout) : r.stdout;
};

// ── MT-1 ── mục trong hợp đồng mức vừa/thấp → PENDING-JUDGMENT + dòng máy chèn ──────────────────────────────────
const MT1 = [
  { ten: 'mot muc vua', ds: [muc('so chuoi tho', 'medium')], n: 1 },
  { ten: 'mot muc thap', ds: [muc('nut thu lai bam duoc hai lan', 'low')], n: 1 },
  { ten: 'vua va thap', ds: [muc('so chuoi tho', 'medium'), muc('nut thu lai bam duoc hai lan', 'low', true, 'src/b.js')], n: 2 },
];
test('MT-1 vua-thap-cho-nguoi', async () => {
  for (const h of MT1) {
    const { result } = await cham('moi', h.ds);
    assert.equal(result.verdict, 'PENDING-JUDGMENT', `${h.ten}: phán quyết`);
    for (const f of h.ds) assert.ok(result.findings.includes(`- **${f.title}** — \`${f.file}:`) && /AC: AC-1/.test(result.findings), `${h.ten}: findings thiếu mục ${f.title} dưới «Trong hợp đồng»`);
    assert.ok(/^## Trong hợp đồng/m.test(result.findings), `${h.ten}: findings thiếu «## Trong hợp đồng»`);
    const dong = dongDem(result.report);
    assert.deepEqual(dong, [`còn ${h.n} mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng`], `${h.ten}: dòng máy chèn`);
  }
  const { result: sach } = await cham('moi', []);
  assert.equal(dongDem(sach.report).length, 0, 'đối chứng không mục: báo cáo không được có dòng');
  assert.equal(sach.verdict, 'PASS', 'đối chứng không mục: PASS');
  for (const h of MT1) assert.equal((await cham('goc', h.ds)).result.verdict, 'PASS', `${h.ten}: gốc vòng phải ra PASS (chiều đỏ)`);
  console.log(`# MT-1 ${MT1.length}/${MT1.length} hàng`);
});

// ── MT-2 ── đối chứng: bảy lối phán quyết cũ trùng từng byte với gốc vòng ──────────────────────────────────────
const VUA = muc('so chuoi tho', 'medium');
const MT2 = [
  { ten: 'a khong muc', ds: [], mong: 'PASS' },
  { ten: 'b chi ngoai hop dong', ds: [muc('tai lieu lech', 'high', false, 'docs/x.md')], mong: 'PASS' },
  { ten: 'c refuter chet', ds: [VUA], dap: { refuterChet: ['so chuoi tho'] }, mong: 'PASS' },
  { ten: 'd muc nang', ds: [muc('xoa truoc khi clone', 'high')], mong: 'REJECT' },
  { ten: 'e lenh do + muc vua', ds: [VUA], dap: { lenh: { exitCode: 1, outputTail: 'fail\n__EXIT=1', runId: '', cannotRun: false } }, mong: 'REJECT' },
  { ten: 'f muc chan + muc vua', ds: [VUA], dap: { lenh: { exitCode: null, outputTail: '', runId: '', cannotRun: true, reason: 'khong co pnpm' } }, mong: 'BLOCKED' },
  { ten: 'g phan loai hong + muc vua', ds: [VUA], dap: { triageHong: true }, mong: 'PENDING-JUDGMENT' },
];
test('MT-2 doi-chung-trung-goc', async () => {
  for (const h of MT2) {
    const moi = (await cham('moi', h.ds, {}, h.dap || {})).result;
    const goc = (await cham('goc', h.ds, {}, h.dap || {})).result;
    assert.equal(moi.verdict, h.mong, `${h.ten}: phán quyết`);
    assert.equal(goc.verdict, h.mong, `${h.ten}: gốc vòng`);
    assert.equal(JSON.stringify(moi.runLog), JSON.stringify(goc.runLog), `${h.ten}: run-log lệch gốc vòng`);
  }
  console.log(`# MT-2 ${MT2.length}/${MT2.length} hàng`);
});

// ── MT-3 ── bộ thông máy từ chối hồ sơ PENDING-JUDGMENT; không bản nào của nó bị sửa ────────────────────────────
test('MT-3 thong-may-tu-choi', async () => {
  const pj = hoSo((await cham('moi', MT1[0].ds)).result);
  const r = thongMay(GOI.moi, pj);
  assert.equal(r.status, 2, `thoát ${r.status}: ${r.stderr}`);
  assert.match(r.stderr, /verdict=PENDING-JUDGMENT/);
  assert.equal(statusCua(pj), 'verified');
  const sach = hoSo((await cham('moi', [])).result);
  const r0 = thongMay(GOI.moi, sach);
  assert.equal(r0.status, 0, `đối chứng PASS phải thông: ${r0.stderr}`);
  assert.equal(statusCua(sach), 'machine-cleared');
  const lv = spawnSync(process.execPath, [path.join(KIT, 'tests', 'plugins', 'lan-v.test.mjs')], { encoding: 'utf8', cwd: KIT });
  assert.equal(lv.status, 0, `lan-v.test.mjs đỏ: ${lv.stdout.split('\n').filter(l => /FAIL/.test(l)).slice(0, 3).join(' | ')}`);
  // «Không bản nào bị sửa» là lời của VÒNG này: so gốc vòng với commit lượt chấm CUỐI của nó — sha của dòng
  // `round-tally` cuối trong run-log — không với cây đang chạy (vòng sau đổi lưới theo thiết kế của chính nó, hồ sơ
  // luoi-sau-chu-ky-chan-oan) và không với `verified_commit` (lượt ghim lại dời nó lên commit của vòng sau).
  const vc = readFileSync(path.join(KIT, '_acceptance', SLUG, 'run-log.jsonl'), 'utf8').split('\n')
    .map(l => { try { return JSON.parse(l); } catch { return null; } })
    .filter(j => j && j.kind === 'round-tally' && /^[0-9a-f]{40}$/.test(j.sha || '')).map(j => j.sha).pop();
  assert.ok(vc, 'không đọc được sha lượt chấm cuối (dòng round-tally) của hồ sơ');
  const diff = execFileSync('git', ['-C', KIT, 'diff', GOC, vc, '--', 'plugins/acceptance-gate/scripts/khong-can-nguoi.mjs', 'plugins/acceptance-gate/scripts/pre-merge-check.sh'], { encoding: 'utf8' });
  assert.equal(diff, '', 'bộ thông máy hay lưới trước-gộp đã bị sửa');
});

// ── MT-4 ── thẻ in khối «Trong hợp đồng» ở verified và machine-cleared ─────────────────────────────────────────
const KHOI_RE = /<div data-khoi="trong-hop-dong">[\s\S]*?<\/div><!--\/trong-hop-dong-->/;
const { DA_THONG_CONG_2 } = require_(path.join(KIT, 'plugins/acceptance-gate/lib/workspace-record.cjs'));
test('MT-4 the-in-muc', async () => {
  const kq = (await cham('moi', MT1[2].ds)).result;
  assert.ok(kq.runLog.some(l => JSON.parse(l).kind === 'bang-dieu-kien'), 'lượt chấm mã sinh phải mang dòng bang-dieu-kien — ca đo đường hồ sơ thật');
  const MT4 = [
    { status: 'verified', co: true },
    { status: 'machine-cleared', co: true },
    { status: DA_THONG_CONG_2[0], co: false },
  ];
  for (const h of MT4) {
    const d = hoSo(kq, h.status);
    const html = the(GOI.moi, d), k = html.match(KHOI_RE);
    if (h.co) {
      assert.ok(k, `${h.status}: thẻ không có khối «Trong hợp đồng»`);
      assert.equal((the(GOI.moi, d, true).trong_hop_dong_vua || []).length, 2, `${h.status}: --extract trong_hop_dong_vua`);
      assert.ok(k[0].includes('trả lại để máy sửa') && k[0].includes('ghi giới hạn rồi ký'), `${h.status}: tiêu đề không nêu hai lối`);
      assert.ok(!html.includes('chỉ lỗi mức nặng'), `${h.status}: còn câu «chỉ lỗi mức nặng»`);
      for (const f of MT1[2].ds) assert.ok(k[0].includes(f.title) && k[0].includes(f.file) && k[0].includes('AC-1'), `${h.status}: khối thiếu tên · tệp · AC của «${f.title}»`);
      assert.equal((html.match(/so chuoi tho/g) || []).length, 1, `${h.status}: mục in hai lần (bảng và khối)`);
    } else assert.ok(!k, `${h.status}: hồ sơ đã ký không được có khối`);
  }
  assert.ok(!the(GOI.goc, hoSo(kq, 'machine-cleared')).match(KHOI_RE), 'gốc vòng: machine-cleared đã có khối — ca không phân biệt');
  console.log(`# MT-4 ${MT4.length}/${MT4.length} hàng`);
});

// ── Run-log mã sinh cho carry-plan ────────────────────────────────────────────────────────────────────────────
const EVALS_TXT = 'schema_version: 1\nfeature_slug: demo\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: script\n    cmd: "pnpm test"\n    paths: ["src/**"]\n';
const CONTRACT_TXT = '---\nslug: demo\nrisk_tier: T2\n---\n\n## Criteria\n\n- AC-1: Given a, When b, Then c.\n';
const lan = ({ ts, round, verdict, bdk = true, ngoai = [] }) => [
  ...ngoai.map(([title, tu]) => ({ ts, sha: 'c'.repeat(40), round, kind: 'finding', file: `src/${title}.js`, title, severity: 'low', inContract: false, acRef: '', plain: 'p', proposal: 'known-limits', khongBacBo: true, ...(tu && tu !== round ? { carried_from_round: tu } : {}) })),
  { ts, round, kind: 'round-tally', verdict, blocked: verdict === 'BLOCKED' ? 1 : 0, expected: 1, returned: 1 },
  ...(bdk ? [{ ts, round, kind: 'bang-dieu-kien', hang: [] }] : []),
];
const sổ = (...lans) => lans.flat().map(l => JSON.stringify(l)).join('\n') + '\n';
const AG = phia => path.join(GOI[phia], 'acceptance-gate');
async function mang(phia, runLogText, round) {
  const { plan } = await carryPlan(phia);
  return plan({ runLogText, evalsText: EVALS_TXT, contractText: CONTRACT_TXT, deltaFiles: [], round, agRoot: AG(phia) }).carriedFindings;
}
const tom = ds => ds.map(f => `${f.title}@${f.fromRound}`).sort();

// ── MT-5 ── chạy lại cùng lượt sau BLOCKED mang mục của lần BLOCKED ────────────────────────────────────────────
test('MT-5 chay-lai-mang-muc-blocked', async () => {
  const log = sổ(
    lan({ ts: '2026-12-01T01:00:00Z', round: 1, verdict: 'REJECT', ngoai: [['A', 1], ['B', 1]] }),
    lan({ ts: '2026-12-01T02:00:00Z', round: 2, verdict: 'BLOCKED', ngoai: [['C', 2], ['A', 1], ['B', 1]] }),
  );
  assert.deepEqual(tom(await mang('moi', log, 2)), ['A@1', 'B@1', 'C@2']);
  assert.deepEqual(tom(await mang('goc', log, 2)), ['A@1', 'B@1'], 'gốc vòng phải bỏ mục mới C (chiều đỏ)');
});

// ── MT-5 (đường thật) ── s4-args sau một lượt 1 BLOCKED vì hạ tầng: lượt đánh số và mục ngoài hợp đồng mang sang ──
// Lượt chấm 1 của hồ sơ này: carry-plan chỉ chạy khi có --carry-anchor (round ≥ 2), nên lần chạy lại lượt 1 bỏ mục; và
// s4-args coi MỌI mục trong hợp đồng là «REJECT về bản chất», nên mục vừa/thấp đẩy sang lượt 2 và bị máy tự sửa.
// Ma trận viết trước, chạy s4-args THẬT của cả hai bản trên một kho git mã sinh; mỗi hàng: [tên, sổ, cờ, kỳ vọng mới, kỳ vọng gốc].
const NHAN_GOC = require_(path.join(GOI.moi, 'acceptance-gate', 'lib', 'nhan-canh-gay.cjs'));
const TB = '2026-12-14T01:00:00Z';
const tallyB = () => JSON.stringify({ ts: TB, round: 1, kind: 'round-tally', verdict: 'BLOCKED', expected: 1, returned: 0, blocked: 1 });
const chetB = () => JSON.stringify({ ts: TB, round: 1, evalId: 'E1', kind: 'vang-mat', reason: `${NHAN_GOC.NGUON.deadReason} — khong co ket qua, khong duoc tinh la pass` });
const bdkB = () => JSON.stringify({ ts: TB, round: 1, kind: 'bang-dieu-kien', hang: [] });
const fB = (title, severity, inContract) => JSON.stringify({ ts: TB, round: 1, kind: 'finding', file: 'src/x.js', title, severity, source: 'review', inContract, acRef: inContract ? 'AC-1' : '', plain: 'p', proposal: inContract ? '' : 'known-limits', khongBacBo: !inContract });
function khoS4(runLog) {
  dem += 1;
  const d = path.join(TMP, `kho-s4-${dem}`), w = path.join(d, '_acceptance', 'demo');
  mkdirSync(w, { recursive: true });
  const g = (...a) => execFileSync('git', ['-C', d, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  execFileSync('git', ['init', '-q', '-b', 'main', d]); g('config', 'user.email', 't@t.t'); g('config', 'user.name', 'T');
  writeFileSync(path.join(d, '_acceptance', 'config.yaml'), 'schema_version: 1\nexecutors:\n  script:\n    cli: "echo x"\nfeature_loop:\n  suite_keys:\n    - executors.script.cli\n');
  writeFileSync(path.join(w, 'contract.md'), '---\nschema_version: 1\nslug: demo\nrisk_tier: T2\nstatus: implemented\n---\n\n## Criteria\n\n- **AC-1:** Given a, When b, Then c.\n');
  writeFileSync(path.join(w, 'evals.yaml'), 'schema_version: 1\nfeature_slug: demo\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: script\n    cmd: config:executors.script.cli\n    expected: thuong\n');
  writeFileSync(path.join(d, 'README.md'), 'demo\n');
  g('add', '-A'); g('commit', '-qm', 'goc'); g('checkout', '-qb', 'vong');
  writeFileSync(path.join(d, 'src-demo.js'), 'x\n');
  writeFileSync(path.join(w, 'run-log.jsonl'), runLog.join('\n') + '\n');
  g('add', '-A'); g('commit', '-qm', 'vat');
  return d;
}
function s4(phia, d, co) {
  const out = path.join(d, `args-${phia}.json`);
  const r = spawnSync(process.execPath, [path.join(GOI[phia], 'feature-loop', 'scripts', 's4-args.mjs'), '--slug', 'demo', '--root', d,
    '--ag-root', path.join(GOI[phia], 'acceptance-gate'), '--out', out, '--diff-base', 'main', ...co], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`s4-args ${phia} thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-2).join(' | ')}`);
  const a = JSON.parse(readFileSync(out, 'utf8'));
  return `lượt ${a.round} · mang ${(a.carriedFindings || []).map(f => f.title).join(',') || '—'}`;
}
const MT5S = [
  ['chặn + mục trong hợp đồng mức vừa', [chetB(), fB('so chuoi tho', 'medium', true), tallyB(), bdkB()], ['--no-carry'], 'lượt 1 · mang —', 'lượt 2 · mang —'],
  ['chặn + mục trong hợp đồng mức nặng (đối chứng)', [chetB(), fB('xoa truoc khi clone', 'high', true), tallyB(), bdkB()], ['--no-carry'], 'lượt 2 · mang —', 'lượt 2 · mang —'],
  ['chặn có bảng + mục ngoài hợp đồng', [chetB(), fB('tai lieu lech', 'low', false), tallyB(), bdkB()], [], 'lượt 1 · mang tai lieu lech', 'lượt 1 · mang —'],
  ['chặn sớm không bảng + mục ngoài (đối chứng)', [chetB(), fB('tai lieu lech', 'low', false), tallyB()], [], 'lượt 1 · mang —', 'lượt 1 · mang —'],
];
test('MT-5 s4-args-chay-lai-luot-1', () => {
  for (const [ten, runLog, co, mongMoi, mongGoc] of MT5S) {
    assert.equal(s4('moi', khoS4(runLog), co), mongMoi, `${ten}: bản mới`);
    assert.equal(s4('goc', khoS4(runLog), co), mongGoc, `${ten}: gốc vòng`);
  }
  console.log(`# MT-5 s4-args ${MT5S.length}/${MT5S.length} hàng`);
});

// ── MT-6 ── chọn lần chấm: hai lần cùng lượt · lần chết sớm · sổ đời cũ ────────────────────────────────────────
test('MT-6 chon-lan-cham', async () => {
  const MT6 = [
    { ten: 'a hai lan cung luot', round: 3, mong: ['A@1', 'B@2', 'C@2'], log: sổ(
      lan({ ts: '2026-12-02T01:00:00Z', round: 1, verdict: 'REJECT', ngoai: [['A', 1]] }),
      lan({ ts: '2026-12-02T02:00:00Z', round: 2, verdict: 'BLOCKED', ngoai: [['A', 1], ['B', 2]] }),
      lan({ ts: '2026-12-02T03:00:00Z', round: 2, verdict: 'PASS', ngoai: [['A', 1], ['B', 2], ['C', 2]] })) },
    { ten: 'b lan cuoi chet som', round: 2, mong: ['A@1', 'B@2'], log: sổ(
      lan({ ts: '2026-12-03T01:00:00Z', round: 1, verdict: 'REJECT', ngoai: [['A', 1]] }),
      lan({ ts: '2026-12-03T02:00:00Z', round: 2, verdict: 'BLOCKED', ngoai: [['A', 1], ['B', 2]] }),
      lan({ ts: '2026-12-03T03:00:00Z', round: 2, verdict: 'BLOCKED', bdk: false })) },
    { ten: 'c so doi cu', round: 3, mong: null, log: sổ(
      lan({ ts: '2026-12-04T01:00:00Z', round: 1, verdict: 'REJECT', bdk: false, ngoai: [['A', 1], ['B', 1]] }),
      lan({ ts: '2026-12-04T02:00:00Z', round: 2, verdict: 'REJECT', bdk: false, ngoai: [['C', 2]] })) },
  ];
  for (const h of MT6) {
    const moi = await mang('moi', h.log, h.round);
    const ten = moi.map(f => f.title);
    assert.equal(new Set(ten).size, ten.length, `${h.ten}: mục lặp ${ten.join(',')}`);
    if (h.mong) assert.deepEqual(tom(moi), h.mong, h.ten);
    else assert.deepEqual(moi, await mang('goc', h.log, h.round), `${h.ten}: lệch gốc vòng`);
  }
  // Chiều đỏ của (a) và (b) trên gốc vòng: (a) nhân đôi A, B; (b) bỏ B.
  const goc = await mang('goc', MT6[0].log, 3);
  assert.ok(goc.length > new Set(goc.map(f => f.title)).size, 'gốc vòng: (a) phải nhân đôi');
  assert.deepEqual(tom(await mang('goc', MT6[1].log, 2)), ['A@1'], 'gốc vòng: (b) phải bỏ B');
  console.log(`# MT-6 ${MT6.length}/${MT6.length} hàng`);
});

// ── MT-7 ── bốn ca thật chép nguyên văn từ onehub-inventory ───────────────────────────────────────────────────
function docFixture(tep) {
  const [dau, ...dong] = readFileSync(path.join(FX, tep), 'utf8').split('\n').filter(Boolean);
  const h = JSON.parse(dau);
  if (!h.nguon || !/^[0-9a-f]{40}$/.test(h.sha || '')) throw new Error(`${tep}: dòng đầu thiếu nguồn hay sha`);
  return dong.join('\n') + '\n';
}
async function dungLai(phia, tep) {
  const dong = docFixture(tep).trim().split('\n').map(l => JSON.parse(l));
  const tally = dong.find(l => l.kind === 'round-tally');
  const f = dong.filter(l => l.kind === 'finding');
  const { result } = await runWorkflow(wf(GOI[phia]), args({ round: tally.round }), dapAn({
    findings: f.map((x, i) => ({ title: x.title, file: '/repo/' + x.file, line: i + 1, severity: x.severity, detail: x.plain || x.title, source: x.source })),
    triage: f.map(x => ({ title: x.title, file: x.file, inContract: x.inContract, acRef: x.acRef || '', rationale: 'r', proposal: x.proposal || '', plain: x.plain || '' })),
    refuterChet: f.filter(x => x.unverified).map(x => x.title),
  }));
  return result;
}
test('MT-7 bon-ca-that', async () => {
  const CA = ['nhap-excel-r3.jsonl', 'nhap-excel-r11.jsonl', 'e2e-main-het-gio-r1.jsonl'];
  for (const tep of CA) {
    const moi = await dungLai('moi', tep);
    assert.equal(moi.verdict, 'PENDING-JUDGMENT', `${tep}: phán quyết`);
    const r = thongMay(GOI.moi, hoSo(moi));
    assert.equal(r.status, 2, `${tep}: bộ thông máy thoát ${r.status}`);
    assert.match(r.stderr, /verdict=PENDING-JUDGMENT/, `${tep}: lý do`);
    const goc = await dungLai('goc', tep);
    assert.equal(goc.verdict, 'PASS', `${tep}: gốc vòng phải PASS (chiều đỏ)`);
    const r0 = thongMay(GOI.goc, hoSo(goc));
    assert.equal(r0.status, 0, `${tep}: gốc vòng bộ thông máy phải thông: ${r0.stderr}`);
  }
  const log = docFixture('ghi-cuoc-goi-truoc-chay-lai.jsonl');
  assert.equal((await mang('moi', log, 2)).length, 15, 'ghi-cuoc-goi: mang 15 mục');
  assert.equal((await mang('goc', log, 2)).length, 10, 'ghi-cuoc-goi: gốc vòng mang 10');
  console.log(`# MT-7 ${CA.length + 1}/${CA.length + 1} ca`);
});
