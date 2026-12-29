// so-gioi-han.test.mjs — ca của hồ sơ so-gioi-han-co-nguong (hàng DL5). Tên ca «SG-0n …» = AC-n của hợp đồng.
// Fixture do mã sinh trong lượt: gốc kho tạm, sổ, bảng ngưỡng, review-findings điền từ khuôn OOC-ITEM-TEMPLATE rút từ CHÍNH
// bên viết (workflow acceptance-verify.js). Thẻ dựng bằng gate-card.js thật. Mỗi ca «-do» chạy CHÍNH phép đo trên bản sao gói
// acceptance-gate (chép trọn thư mục) bị tiêm, SAU khi bản lành xanh trên cùng fixture, và ghim thông điệp. Đường dẫn suy từ
// vị trí tệp; `SG_GOC` ghi đè gốc kho đang kiểm.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.SG_GOC ? path.resolve(process.env.SG_GOC) : path.resolve(HERE, '..', '..');
const AG = path.join(ROOT, 'plugins', 'acceptance-gate');
const req = createRequire(import.meta.url);
const ooc = req(path.join(AG, 'lib', 'out-of-contract.cjs'));
const WF_SRC = fs.readFileSync(path.join(ROOT, 'plugins', 'feature-loop', 'workflows', 'acceptance-verify.js'), 'utf8');
const SKILL = path.join(ROOT, 'plugins', 'feature-loop', 'skills', 'feature-loop', 'SKILL.md');
const RUN_TESTS = path.join(ROOT, 'tests', 'plugins', 'run-tests.sh');
const SO = 'docs/research/known-limits-ledger.tsv';
const NGUONG = 'docs/research/known-limits-thresholds.tsv';
const HEADER = 'id\tslug\tsev\tclass\tstatus\tclosed_by\tdup_of\tnote\tdue\titem_key';
const NEO = 'b243c9e2';

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'sg-'));
process.on('exit', () => { try { fs.rmSync(TMP, { recursive: true, force: true }); } catch { /* dọn tạm */ } });
let n = 0;
const w = (d, rel, s) => { const p = path.join(d, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); return p; };
const rd = (d, rel) => fs.readFileSync(path.join(d, rel), 'utf8');
const sha = s => crypto.createHash('sha256').update(s).digest('hex');

// ── khuôn mục ngoài hợp đồng, rút từ bên viết ─────────────────────────────────────────────────────────
const KHUON = (() => {
  const m = WF_SRC.match(/<<<OOC-ITEM-TEMPLATE\\n([\s\S]*?)OOC-ITEM-TEMPLATE>>>/);
  if (!m) throw new Error('không rút được OOC-ITEM-TEMPLATE từ acceptance-verify.js');
  return m[1].replace(/\\n/g, '\n').replace(/\\`/g, '`');
})();
const dien = v => KHUON.replace(/\{(\w+)\}/g, (_, k) => (Object.prototype.hasOwnProperty.call(v, k) ? v[k] : ''));
const muc = (title, file = 'src/a.ts:10', proposal = 'known-limits') => ({ title, plain: 'Người dùng thấy x.', can_cu: 'Vì y.', file, severity: 'medium', proposal });
const findings = items => `# Review Findings\n\n## Ngoài hợp đồng — người quyết ở Gate 2\n\n${items.map(dien).join('\n')}\n`;
const maMong = m => `${ooc.tieuDeGoc(m.title)} @ ${m.file.replace(/:\d+(?::\d+)?$/, '')}`;

// ── gốc kho tạm ───────────────────────────────────────────────────────────────────────────────────────
function mkKho({ khoa = true, thresholds = true, dueDays = 30, hang = [], nguong = 'class\tmax_song\n', hoSo = {}, the = null } = {}) {
  const d = path.join(TMP, `kho-${++n}`);
  const kl = khoa ? `known_limits:\n  ledger: ${SO}\n${thresholds ? `  thresholds: ${NGUONG}\n` : ''}${dueDays ? `  due_days: ${dueDays}\n` : ''}` : '';
  w(d, '_acceptance/config.yaml', `schema_version: 1\nrisk_tiers:\n  t1_skip_globs:\n    - "docs/**"\n${kl}`);
  w(d, SO, [HEADER, ...hang].join('\n') + '\n');
  if (thresholds) w(d, NGUONG, nguong);
  for (const [slug, items] of Object.entries(hoSo)) w(d, `_acceptance/${slug}/review-findings.md`, findings(items));
  if (the) {
    w(d, '_acceptance/demo/contract.md', `---\nschema_version: 1\nfeature: Demo\nslug: demo\nrisk_tier: T2\nstatus: ${the.status || 'verified'}\n---\n\n## Criteria\n\n- AC-1: Given x, When y, Then z.\n\n## Out of scope\n\n- không làm gì thêm\n`);
    w(d, '_acceptance/demo/evidence-report.md', `---\nslug: demo\nround: 1\nverdict: PASS\nenforcement_mode: strict\nbypass_used: false\nhuman_signoff: ${the.signoff || ''}\n---\n\n## Results\n\n- eval: E1\n  run_id: r1234\n  exit_code: 0\n  verifier: config:executors.test.unit\n  verified_at: 2026-12-01T00:00:00Z\n`);
  }
  return d;
}
const row = (id, slug, { cls = 'khac', status = 'song', closed = '', dup = '', note = 'x', due = '', key = '' } = {}) =>
  [id, slug, 'medium', cls, status, closed, dup, note, due, key].join('\t');
const chay = (kho, args, { tool = path.join(AG, 'scripts', 'so-gioi-han.cjs'), env = {} } = {}) =>
  spawnSync(process.execPath, [tool, '--root', kho, ...args], { encoding: 'utf8', env: { ...process.env, SO_GIOI_HAN_NGAY: '2026-12-01', ...env } });
const hangCua = (kho, slug) => rd(kho, SO).replace(/\n$/, '').split('\n').slice(1).map(l => l.split('\t')).filter(c => c[1] === slug);
const the = (kho, { gc = path.join(AG, 'scripts', 'gate-card.js'), ngay = '2026-12-10' } = {}) => {
  const r = spawnSync(process.execPath, [gc, '--root', kho, '--slug', 'demo'], { encoding: 'utf8', env: { ...process.env, SO_GIOI_HAN_NGAY: ngay } });
  if (r.status !== 0) throw new Error(`gate-card thoát ${r.status}: ${r.stderr.slice(0, 300)}`);
  return r.stdout;
};
// Bản sao trọn thư mục gói acceptance-gate để tiêm (không danh sách tệp tay).
function saoGoi() {
  const d = path.join(TMP, `goi-${++n}`);
  fs.cpSync(AG, d, { recursive: true });
  return d;
}
function tiem(tep, tu, sang, ten) {
  const s = fs.readFileSync(tep, 'utf8'); const k = s.split(tu).length - 1;
  if (k !== 1) throw new Error(`nhát tiêm «${ten}» khớp ${k} lần (phải đúng 1)`);
  fs.writeFileSync(tep, s.split(tu).join(sang));
}

// ══ AC-1 ═════════════════════════════════════════════════════════════════════════════════════════════
test('SG-01 ghi-theo-ma', () => {
  const items = [muc('Thiếu kiểm A', 'src/a.ts:12'), muc('Thiếu kiểm B\tcó tab'), muc('Thiếu kiểm C'), muc('Bỏ qua D', 'src/d.ts', 'wont-fix')];
  const kho = mkKho({ hoSo: { a: items } });
  const r = chay(kho, ['--slug', 'a', '--write']);
  assert.equal(r.status, 0, r.stderr);
  const hs = hangCua(kho, 'a');
  assert.equal(hs.length, 3, `phải đúng 3 hàng, có ${hs.length}`);
  for (const c of hs) assert.equal(c.length, 10, `hàng mới phải 10 cột: ${c.join('|')}`);
  const mong = new Set(items.filter(m => m.proposal === 'known-limits').map(m => maMong({ ...m, title: m.title.replace(/\t/g, ' ') })));
  assert.deepEqual(new Set(hs.map(c => c[9])), mong);
  assert.ok(hs.some(c => c[9] === 'Thiếu kiểm A @ src/a.ts'), 'tệp «a.ts:12» phải về «a.ts»');
  const truoc = sha(rd(kho, SO));
  assert.equal(chay(kho, ['--slug', 'a', '--write']).status, 0);
  assert.equal(sha(rd(kho, SO)), truoc, 'chạy lần hai đổi byte sổ');
  console.log(`ghi-theo-ma: 3 hàng · khoá khớp · lần hai không đổi`);
});

function kiemChenDau(tool) {
  const kho = mkKho({ hoSo: { a: [muc('Cũ một'), muc('Cũ hai')] } });
  chay(kho, ['--slug', 'a', '--write'], { tool });
  w(kho, '_acceptance/a/review-findings.md', findings([muc('Mới chèn đầu'), muc('Cũ một'), muc('Cũ hai')]));
  chay(kho, ['--slug', 'a', '--write'], { tool });
  const keys = hangCua(kho, 'a').map(c => c[9]);
  if (!keys.includes('Mới chèn đầu @ src/a.ts')) return 'mục thiếu hàng: Mới chèn đầu';
  if (new Set(keys).size !== keys.length) return 'một mã có hai hàng';
  return '';
}
test('SG-01 chen-dau', () => { assert.equal(kiemChenDau(), ''); });
test('SG-01-do dem-so-luong', () => {
  assert.equal(kiemChenDau(), '', 'đối chứng dương');
  const g = saoGoi(); const t = path.join(g, 'scripts', 'so-gioi-han.cjs');
  tiem(t, 'const phu = !quayLai && (con.get(m.key) || 0) > 0;', 'const phu = false;', 'bỏ khớp theo mã');
  tiem(t, 'const khongMa = rowsSlug.filter(r => !r.item_key).length;', 'const khongMa = rowsSlug.length;', 'đếm mọi hàng');
  assert.equal(kiemChenDau(t), 'mục thiếu hàng: Mới chèn đầu');
});

// Hai mục cùng mã (cùng tiêu đề, khác số dòng) cần hai hàng — bên ghi và bên kiểm đếm như nhau (lượt chấm 1, phát hiện t5).
function kiemTrungMa(tool) {
  const kho = mkKho({ hoSo: { a: [muc('Lỗi X', 'a.js:12'), muc('Lỗi X', 'a.js:40')] } });
  chay(kho, ['--slug', 'a', '--write'], { tool });
  const n = hangCua(kho, 'a').length;
  if (n !== 2) return `hai mục cùng mã được ${n} hàng`;
  const k = chay(kho, ['--kiem'], { tool });
  if (k.status !== 0) return `bộ kiểm đỏ sau khi bộ ghi báo đủ: ${k.stdout.trim()}`;
  return '';
}
test('SG-01 trung-ma', () => { assert.equal(kiemTrungMa(), ''); });
test('SG-01-do trung-ma', () => {
  assert.equal(kiemTrungMa(), '', 'đối chứng dương');
  const g = saoGoi(); const t = path.join(g, 'scripts', 'so-gioi-han.cjs');
  tiem(t, '    const quayLai = ghi && m.moi && chetHet.has(m.key);', '    if (chuaPhu.some(x => x.key === m.key)) continue;\n    const quayLai = ghi && m.moi && chetHet.has(m.key);', 'gộp mục cùng mã');
  assert.equal(kiemTrungMa(t), 'hai mục cùng mã được 1 hàng');
});
// Hồ sơ đời cũ (hàng không mã) lần đầu nhận hàng có mã: mục TƯƠI chèn đầu nhận hàng, mục mang sang (r1) đã có hàng cũ phủ.
function kiemDoiCuTuoi(tool) {
  const kho = mkKho({ hoSo: { c: [muc('N mới'), muc('A (r1)', 'src/a.ts'), muc('B (r1)', 'src/b.ts')] }, hang: [row('c#1', 'c'), row('c#2', 'c')] });
  chay(kho, ['--slug', 'c', '--write'], { tool });
  const keys = hangCua(kho, 'c').map(c => c[9]).filter(Boolean);
  if (keys.length !== 1 || keys[0] !== 'N mới @ src/a.ts') return `mục tươi không nhận hàng: ${JSON.stringify(keys)}`;
  return '';
}
test('SG-01 doi-cu-tuoi', () => { assert.equal(kiemDoiCuTuoi(), ''); });
test('SG-01-do doi-cu-tuoi', () => {
  assert.equal(kiemDoiCuTuoi(), '', 'đối chứng dương');
  const g = saoGoi(); const t = path.join(g, 'scripts', 'so-gioi-han.cjs');
  tiem(t, '...chuaPhu.filter(m => !m.moi), ...chuaPhu.filter(m => m.moi)]', '...chuaPhu]', 'bỏ xếp mục tươi');
  assert.match(kiemDoiCuTuoi(t), /mục tươi không nhận hàng/);
});

// ══ AC-2 ═════════════════════════════════════════════════════════════════════════════════════════════
function lenhSkill(skillTxt = fs.readFileSync(SKILL, 'utf8')) {
  const m = skillTxt.match(/<!-- <<<SO-GIOI-HAN-SAU-S4 -->\n```\n([^\n]+)\n```\n<!-- SO-GIOI-HAN-SAU-S4>>> -->/);
  if (!m) throw new Error('SKILL không có bước ghi sổ giới hạn sau lượt chấm');
  return m[1];
}
// HOME tạm có kho gói trỏ gói acceptance-gate của cây đang kiểm, để bộ giải của dòng lệnh SKILL tìm đúng bản này.
const HOME_TAM = (() => {
  const h = path.join(TMP, 'home');
  const goi = path.join(h, '.claude', 'plugins', 'cache', 'kiem', 'acceptance-gate');
  fs.mkdirSync(goi, { recursive: true });
  fs.cpSync(AG, path.join(goi, '99.0.0'), { recursive: true });   // bộ giải chỉ nhận thư mục thật, không nhận liên kết
  return h;
})();
const chaySkill = (kho, slug, lenh = lenhSkill()) => spawnSync('bash', ['-c', lenh.replace(/<slug>/g, slug)], {
  cwd: kho, encoding: 'utf8',
  env: { ...process.env, HOME: HOME_TAM, WORKFLOWS_DIR: path.join(ROOT, 'plugins', 'feature-loop', 'workflows'), SO_GIOI_HAN_NGAY: '2026-12-01' },
});
const p179 = () => {
  const m = fs.readFileSync(RUN_TESTS, 'utf8').match(/<<'P179PY'\n([\s\S]*?)\nP179PY\n/);
  assert.ok(m, 'không rút được khối P179 từ run-tests.sh');
  // Phần LOP-MOI phía sau đọc hồ sơ cat-hinh-thuc thật — gốc tạm không có; ca này đo phần sổ, cắt trước mốc ấy.
  const i = m[1].indexOf('# ── AC-1: bon lop loi moi'); assert.ok(i > 0, 'không thấy mốc LOP-MOI trong khối P179');
  return m[1].slice(0, i);
};
const chayP179 = kho => spawnSync('python3', ['-', kho, path.join(AG, 'scripts', 'so-gioi-han.cjs')], { input: p179(), encoding: 'utf8' });
// Hồ sơ mốc «stop-patching-law» mà P179 dùng làm đối chứng dương của bộ đếm.
const MOC_P179 = { 'stop-patching-law': [muc('Mốc đối chứng')] };
// Phần mutant của P179 tiêm vào một hàng chet và một hàng trung có sẵn — sổ tạm phải có chúng.
const HANG_MOC = [row('stop-patching-law#1', 'stop-patching-law'), row('w#1', 'w', { status: 'chet', closed: 'pr-1' }), row('w#2', 'w', { status: 'trung', dup: 'w#1' })];

test('SG-02 sau-luot-cham', () => {
  const kho = mkKho({ hoSo: { ...MOC_P179, b: [muc('Mục một'), muc('Mục hai')] }, hang: HANG_MOC });
  const r = chaySkill(kho, 'b');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(hangCua(kho, 'b').length, 2, 'sau bước SKILL sổ phải có 2 hàng của b');
  const p = chayP179(kho);
  assert.equal(p.status, 0, `P179 đỏ: ${p.stdout}${p.stderr}`);
  console.log(r.stdout.trim());
});
test('SG-02 commit-co-so', () => {
  const t = fs.readFileSync(SKILL, 'utf8');
  const pass = t.split('\n').find(l => l.includes('COMMIT NGAY gói evidence máy-viết'));
  assert.ok(pass && pass.includes('tệp sổ giới hạn ở `known_limits.ledger`') && pass.includes('SO-GIOI-HAN-SAU-S4'),
    'danh sách tệp commit gói bằng chứng không nêu sổ giới hạn');
});
const bamCay = d => sha(execFileSync('bash', ['-c', `cd "${d}" && find . -type f | LC_ALL=C sort | xargs shasum`]).toString());
test('SG-02 khong-khoa', () => {
  const kho = mkKho({ khoa: false, hoSo: { b: [muc('Mục một')] } });
  const truoc = bamCay(kho);
  const r = chaySkill(kho, 'b');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout, '', 'kho không khai khoá mà bước in chữ');
  assert.equal(bamCay(kho), truoc, 'kho không khai khoá mà cây đổi');
});
test('SG-02-do bo-buoc', () => {
  assert.doesNotThrow(() => lenhSkill(), 'đối chứng dương');
  const sao = fs.readFileSync(SKILL, 'utf8').replace(/<!-- <<<SO-GIOI-HAN-SAU-S4 -->[\s\S]*?<!-- SO-GIOI-HAN-SAU-S4>>> -->\n/, '');
  assert.throws(() => lenhSkill(sao), /SKILL không có bước ghi sổ giới hạn sau lượt chấm/);
});
test('SG-02 con-moi', () => {
  const kho = mkKho({ hoSo: { demo: [muc('Mục một')] }, the: {} });
  w(kho, 'src/a.js', 'module.exports = 1;\n');
  const g = (...a) => execFileSync('git', ['-C', kho, ...a], { encoding: 'utf8' }).trim();
  g('init', '-q'); g('-c', 'user.email=t@t', '-c', 'user.name=t', 'add', '-A'); g('-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-qm', 'vat');
  const s = g('rev-parse', 'HEAD');
  const ev = rd(kho, '_acceptance/demo/evidence-report.md').replace('bypass_used: false\n', `bypass_used: false\nverified_commit: ${s}\n`);
  w(kho, '_acceptance/demo/evidence-report.md', ev);
  assert.equal(chaySkill(kho, 'demo').status, 0);
  g('add', '-A'); g('-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-qm', 'bang chung + so');
  const xet = () => spawnSync(process.execPath, [path.join(ROOT, 'plugins', 'feature-loop', 'scripts', 'pr-san-sang.mjs'), '--root', kho, '--slug', 'demo', '--chi-xet', '--ag-root', AG], { encoding: 'utf8' });
  const r1 = xet();
  assert.equal(r1.status, 0, `bằng chứng phải còn mới sau khi ghi sổ: ${r1.stdout}${r1.stderr}`);
  w(kho, 'src/a.js', 'module.exports = 2;\n'); g('-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-qam', 'doi vat');
  const r2 = xet();
  assert.equal(r2.status, 2, `đối chứng: sửa vật phải thành cũ (thoát 2), được ${r2.status}: ${r2.stdout}${r2.stderr}`);
});
test('SG-02 kho-kit', () => {
  const { resolveConfigKey } = req(path.join(AG, 'lib', 'evidence-core.cjs'));
  const cfg = rd(ROOT, '_acceptance/config.yaml');
  assert.equal(resolveConfigKey(cfg, 'known_limits.ledger'), SO);
  assert.equal(resolveConfigKey(cfg, 'known_limits.due_days'), '30');
  const th = resolveConfigKey(cfg, 'known_limits.thresholds');
  assert.ok(th && fs.existsSync(path.join(ROOT, th)), `tệp ngưỡng không có: ${th}`);
  const r = chay(ROOT, ['--kiem']);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const m = r.stdout.match(/P179: (\d+) hồ sơ theo mã · (\d+) hồ sơ theo tổng · (\d+) hàng/);
  assert.ok(m && Number(m[1]) + Number(m[2]) > 0, `dòng tổng kết rỗng: ${r.stdout}`);
  console.log(m[0]);
});

// ══ AC-3 ═════════════════════════════════════════════════════════════════════════════════════════════
function khoP179() {
  // Thế KHỚP ĐÚNG: số hàng = số mục (w có hai mục cho hai hàng chet/trung), để xoá một hàng là vỡ quan hệ tổng.
  const kho = mkKho({ hoSo: { ...MOC_P179, x: [muc('Mục X1'), muc('Mục X2')], y: [muc('Mục Y1')], w: [muc('Mục W1'), muc('Mục W2')] },
    hang: [...HANG_MOC, row('y#1', 'y')] });
  chay(kho, ['--slug', 'x', '--write']);
  return kho;
}
test('SG-03 p179-xanh', () => {
  const p = chayP179(khoP179());
  assert.equal(p.status, 0, p.stdout + p.stderr);
  assert.match(p.stdout, /P179 DUONG-OK/);
});
test('SG-03-do xoa-hang', () => {
  const kho = khoP179();
  assert.equal(chayP179(kho).status, 0, 'đối chứng dương');
  w(kho, SO, rd(kho, SO).split('\n').filter(l => !l.includes('Mục X2 @')).join('\n'));
  const p = chayP179(kho);
  assert.notEqual(p.status, 0);
  assert.match(p.stdout + p.stderr, /x thiếu hàng sổ cho mục «Mục X2»/);
});
test('SG-03-do doi-cu', () => {
  const kho = khoP179();
  assert.equal(chayP179(kho).status, 0, 'đối chứng dương');
  w(kho, SO, rd(kho, SO).split('\n').filter(l => !l.startsWith('y#1\t')).join('\n'));
  const p = chayP179(kho);
  assert.notEqual(p.status, 0);
  assert.match(p.stdout + p.stderr, /quan hệ tổng vỡ — sổ \d+ hàng < \d+ mục/);
});
test('SG-03-do bat-bien', () => {
  const ca = [
    [row('z#1', 'z', { status: 'zombie' }), 'status la "zombie" ngoai enum'],
    [row('z#1', 'z', { status: 'chet' }), 'z#1: chet thieu closed_by'],
    [row('z#1', 'z', { status: 'trung', dup: 'id-ma#9' }), 'dup_of tro id ma "id-ma#9"'],
  ];
  assert.equal(chayP179(khoP179()).status, 0, 'đối chứng dương');
  for (const [h, msg] of ca) {
    const kho = khoP179();
    w(kho, SO, rd(kho, SO) + h + '\n');
    const p = chayP179(kho);
    assert.notEqual(p.status, 0, msg);
    assert.ok((p.stdout + p.stderr).includes(msg), `thiếu thông điệp «${msg}»: ${p.stdout}`);
  }
});
test('SG-03-do khong-khoa', () => {
  const kho = khoP179();
  assert.equal(chayP179(kho).status, 0, 'đối chứng dương');
  w(kho, '_acceptance/config.yaml', rd(kho, '_acceptance/config.yaml').replace(`  ledger: ${SO}\n`, ''));
  const p = chayP179(kho);
  assert.notEqual(p.status, 0);
  assert.match(p.stdout + p.stderr, /không kiểm được sổ/);
});

// ══ AC-4 ═════════════════════════════════════════════════════════════════════════════════════════════
test('SG-04 han', () => {
  const kho = mkKho({ hoSo: { a: [muc('Mục hạn')] } });
  assert.equal(chay(kho, ['--slug', 'a', '--write']).status, 0);
  assert.equal(hangCua(kho, 'a')[0][8], '2026-12-31', 'due phải = 2026-12-01 + 30 ngày');
});
const HANG_HAN = [
  row('h#song-qua', 'h', { due: '2026-12-01', key: 'k1' }),
  row('h#chet-qua', 'h', { status: 'chet', closed: 'pr-1', due: '2026-12-01', key: 'k2' }),
  row('h#trung-qua', 'h', { status: 'trung', dup: 'h#song-qua', due: '2026-12-01', key: 'k3' }),
  row('h#song-khong-han', 'h', { key: 'k4' }),
];
function kiemQuaHan(gc) {
  const html = the(mkKho({ hang: HANG_HAN, the: {} }), { gc });
  if (!html.includes('h#song-qua') || !html.includes('hạn 2026-12-01')) return 'hàng song quá hạn không hiện';
  if (html.includes('h#chet-qua')) return 'hàng chet hiện là quá hạn';
  if (html.includes('h#trung-qua') || html.includes('h#song-khong-han')) return 'hàng trung hoặc không hạn hiện là quá hạn';
  return '';
}
test('SG-04 the-qua-han', () => { assert.equal(kiemQuaHan(), ''); });
test('SG-04-do bo-loc-trang-thai', () => {
  assert.equal(kiemQuaHan(), '', 'đối chứng dương');
  const g = saoGoi();
  tiem(path.join(g, 'scripts', 'so-gioi-han.cjs'), "rows.filter(r => r.status === 'song' && /^\\d{4}", 'rows.filter(r => /^\\d{4}', 'bỏ lọc trạng thái');
  assert.equal(kiemQuaHan(path.join(g, 'scripts', 'gate-card.js')), 'hàng chet hiện là quá hạn');
});

// Sổ không đọc được (đường khai là một thư mục) → khối hiện cờ có tên, thẻ không sập, khối không im biến mất.
function kiemLoiKhoi(gc) {
  const kho = mkKho({ the: {} });
  fs.rmSync(path.join(kho, SO)); fs.mkdirSync(path.join(kho, SO));
  const r = spawnSync(process.execPath, [gc || path.join(AG, 'scripts', 'gate-card.js'), '--root', kho, '--slug', 'demo'], { encoding: 'utf8' });
  if (r.status !== 0) return `thẻ sập khi sổ hỏng (thoát ${r.status})`;
  if (!r.stdout.includes('Không dựng được khối sổ giới hạn')) return 'sổ hỏng mà khối không có cờ';
  return '';
}
test('SG-04 loi-khoi', () => { assert.equal(kiemLoiKhoi(), ''); });
test('SG-04-do loi-khoi', () => {
  assert.equal(kiemLoiKhoi(), '', 'đối chứng dương');
  const g = saoGoi();
  tiem(path.join(g, 'scripts', 'so-gioi-han.cjs'), '  try { d = dem(root, { ngay }); } catch (e) {', '  d = dem(root, { ngay }); if (false) {', 'bỏ bắt lỗi của khối');
  assert.match(kiemLoiKhoi(path.join(g, 'scripts', 'gate-card.js')), /thẻ sập khi sổ hỏng/);
});

// ══ AC-5 ═════════════════════════════════════════════════════════════════════════════════════════════
const NGUONG_L = 'class\tmax_song\nL\t2\n\nhong\tx\n';
function maTranNguong(gc) {
  const loi = [];
  for (const k of [1, 2, 3]) {
    const hang = [...Array.from({ length: k }, (_, i) => row(`l#${i}`, 'l', { cls: 'L' })), row('l#chet', 'l', { cls: 'L', status: 'chet', closed: 'x' }),
      ...Array.from({ length: 9 }, (_, i) => row(`z#${i}`, 'z', { cls: 'Z' }))];
    const html = the(mkKho({ hang, nguong: NGUONG_L, the: {} }), { gc });
    const coL = html.includes(`L: ${k} / 2`);
    console.log(`L ${k} song · ngưỡng 2 → ${coL ? 'in' : 'không in'} · ${(k === 3) === coL ? 'đúng' : 'SAI'}`);
    if (k === 3 && !coL) loi.push('lớp vượt ngưỡng không được in');
    if (k < 3 && /Lớp vượt ngưỡng — L:/.test(html)) loi.push('lớp ở đúng ngưỡng bị in là vượt');
    if (/Lớp vượt ngưỡng — Z:/.test(html)) loi.push('lớp không có ngưỡng bị in');
  }
  return [...new Set(loi)].join('; ');
}
test('SG-05 nguong', () => { assert.equal(maTranNguong(), ''); });
test('SG-05 chua-khai', () => {
  const html = the(mkKho({ thresholds: false, hang: [row('l#1', 'l', { cls: 'L' })], the: {} }));
  assert.ok(html.includes('chưa khai ngưỡng'), 'thiếu dòng «chưa khai ngưỡng»');
  assert.ok(!html.includes('Lớp vượt ngưỡng'), 'không khai ngưỡng mà vẫn in lớp');
});
test('SG-05 the-moc', () => {
  const hang = Array.from({ length: 3 }, (_, i) => row(`l#${i}`, 'release-x', { cls: 'L' }));
  for (const status of ['verified', 'machine-cleared']) {
    const html = the(mkKho({ hang, nguong: NGUONG_L, the: { status } }));
    assert.ok(html.includes('L: 3 / 2'), `thẻ mốc ${status} không in lớp vượt`);
  }
  // Dòng chữ ký còn lời chú thích của khuôn báo cáo (chưa ai ký) không phải chữ ký (lượt chấm 1, phát hiện t4).
  const chuThich = the(mkKho({ hang, nguong: NGUONG_L, the: { signoff: '         # Gate 2 — human writes "<name> <ISO date>" AFTER review' } }));
  assert.ok(chuThich.includes('L: 3 / 2'), 'dòng chữ ký chỉ có chú thích bị coi là đã ký');
  const daKy = the(mkKho({ hang, nguong: NGUONG_L, the: { signoff: 'Phan Le Manh 2026-12-01' } }));
  assert.ok(!daKy.includes('Sổ giới hạn'), 'đối chứng: hồ sơ có chữ ký người vẫn in khối');
});
test('SG-05-do lon-hon-bang', () => {
  assert.equal(maTranNguong(), '', 'đối chứng dương');
  const g = saoGoi();
  tiem(path.join(g, 'scripts', 'so-gioi-han.cjs'), '(song.get(cls) || 0) > max)', '(song.get(cls) || 0) >= max)', 'đổi > thành >=');
  assert.match(maTranNguong(path.join(g, 'scripts', 'gate-card.js')), /lớp ở đúng ngưỡng bị in là vượt/);
});

// ══ AC-6 ═════════════════════════════════════════════════════════════════════════════════════════════
const K = 'Giới hạn K @ src/k.ts';
function kiemQuayLai(tool) {
  const kho = mkKho({ hoSo: { a: [muc('Giới hạn K', 'src/k.ts')], b: [muc('Giới hạn K', 'src/k.ts:9')], c: [muc('Giới hạn K', 'src/k.ts')] } });
  chay(kho, ['--slug', 'a', '--write'], { tool }); chay(kho, ['--slug', 'b', '--write'], { tool });
  if (hangCua(kho, 'b')[0]?.[4] !== 'song') return 'hàng quay lại không phải song';
  if (!chay(kho, ['--dem'], { tool }).stdout.includes(`quay lại: ${K} · 1 lần`)) return 'giới hạn quay lại không được đếm';
  chay(kho, ['--slug', 'c', '--write'], { tool });
  if (!chay(kho, ['--dem'], { tool }).stdout.includes(`quay lại: ${K} · 2 lần`)) return 'lần quay lại thứ hai không được đếm';
  return '';
}
test('SG-06 quay-lai', () => { assert.equal(kiemQuayLai(), ''); });
test('SG-06 sau-chet', () => {
  const kho = mkKho({ hoSo: { a: [muc('Giới hạn K', 'src/k.ts')] }, nguong: 'class\tmax_song\nkhac\t0\n' });
  chay(kho, ['--slug', 'a', '--write']);
  w(kho, SO, rd(kho, SO).replace('\tkhac\tsong\t\t', '\tkhac\tchet\tpr-1\t'));
  const d0 = JSON.parse(chay(kho, ['--dem', '--json']).stdout);
  assert.equal(d0.vuotNguong.length, 0, 'đối chứng: hàng đã chet không vào số song');
  assert.equal(chay(kho, ['--slug', 'a', '--write']).status, 0);
  const hs = hangCua(kho, 'a');
  assert.equal(hs.length, 2); assert.equal(hs[1][4], 'song');
  assert.ok(chay(kho, ['--dem']).stdout.includes(`quay lại: ${K} · 1 lần`));
  const d = JSON.parse(chay(kho, ['--dem', '--json']).stdout);
  assert.deepEqual(d.vuotNguong, [{ cls: 'khac', song: 1, max: 0 }], 'hàng quay lại phải vào số song của lớp');
});
test('SG-06 mang-sang', () => {
  const kho = mkKho({ hoSo: { a: [muc('Giới hạn K', 'src/k.ts')] } });
  chay(kho, ['--slug', 'a', '--write']);
  w(kho, '_acceptance/a/review-findings.md', findings([muc('Giới hạn K (r1)', 'src/k.ts:3')]));
  const r = chay(kho, ['--slug', 'a', '--write']);
  assert.equal(hangCua(kho, 'a').length, 1, `mục mang sang sinh hàng mới: ${r.stdout}`);
});
test('SG-06-do khong-dem', () => {
  assert.equal(kiemQuayLai(), '', 'đối chứng dương');
  const g = saoGoi(); const t = path.join(g, 'scripts', 'so-gioi-han.cjs');
  tiem(t, 'rs.slice(0, i).filter(x => x.slug === r.slug)', 'rs.slice(0, i).filter(x => x.slug !== r.slug)', 'chỉ đếm trong cùng hồ sơ');
  assert.equal(kiemQuayLai(t), 'giới hạn quay lại không được đếm');
});

// Hai mục cùng mã ghi cùng lượt của MỘT hồ sơ không phải giới hạn quay lại (lượt chấm 2, phát hiện t2).
function kiemTrungCungHoSo(tool) {
  const kho = mkKho({ hoSo: { x: [muc('Lỗi X', 'a.js:12'), muc('Lỗi X', 'a.js:40')] } });
  chay(kho, ['--slug', 'x', '--write'], { tool });
  if (hangCua(kho, 'x').length !== 2) return 'tiền đề: phải có 2 hàng cùng mã';
  const d = chay(kho, ['--dem'], { tool }).stdout;
  if (d.includes('quay lại:')) return `hai mục cùng hồ sơ bị đếm là quay lại: ${d.trim()}`;
  return '';
}
test('SG-06 trung-cung-ho-so', () => { assert.equal(kiemTrungCungHoSo(), ''); });
test('SG-06-do trung-cung-ho-so', () => {
  assert.equal(kiemTrungCungHoSo(), '', 'đối chứng dương');
  const g = saoGoi(); const t = path.join(g, 'scripts', 'so-gioi-han.cjs');
  tiem(t, "i > 0 && rs.slice(0, i).filter(x => x.slug === r.slug).every(x => x.status === 'chet')", 'i > 0', 'đếm mọi hàng sau hàng đầu');
  assert.match(kiemTrungCungHoSo(t), /hai mục cùng hồ sơ bị đếm là quay lại: quay lại: Lỗi X @ a\.js · 1 lần/);
});

// ══ AC-7 ═════════════════════════════════════════════════════════════════════════════════════════════
const KHOA = ['known_limits.ledger', 'known_limits.thresholds', 'known_limits.due_days'];
const TRUONG = ['khoa', 'tep', 'ten_cu', 'giai_thich', 'lan', 'thuoc', 'loi_ich', 'danh_doi', 'cach_dao'];
function kiemSoKhoa(soKhoaTep) {
  delete req.cache[soKhoaTep];
  const sk = req(soKhoaTep);
  const ds = sk.SO_KHOA || [];
  for (const k of KHOA) {
    const dong = ds.filter(d => d.khoa === k);
    if (dong.length !== 1) return `sổ thiếu khoá: ${k}`;
    for (const f of TRUONG) if (dong[0][f] == null || dong[0][f] === '') return `dòng ${k} thiếu trường ${f}`;
  }
  return '';
}
test('SG-07 so-khoa', () => {
  assert.equal(kiemSoKhoa(path.join(AG, 'scripts', 'so-khoa.cjs')), '');
  const r = spawnSync(process.execPath, [path.join(AG, 'scripts', 'so-khoa.cjs'), '--root', ROOT, '--kiem'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const bang = spawnSync(process.execPath, [path.join(AG, 'scripts', 'so-khoa.cjs'), '--bang'], { encoding: 'utf8' }).stdout;
  for (const k of KHOA) assert.ok(bang.includes(k), `bảng --bang thiếu ${k}`);
  assert.ok(rd(ROOT, 'GUIDE.md').includes(bang.trim()), 'bảng khoá trong GUIDE lệch bản rút từ sổ');
});
test('SG-07-do khoa-thieu', () => {
  assert.equal(kiemSoKhoa(path.join(AG, 'scripts', 'so-khoa.cjs')), '', 'đối chứng dương');
  const g = saoGoi(); const t = path.join(g, 'scripts', 'so-khoa.cjs');
  const s = fs.readFileSync(t, 'utf8');
  const i = s.indexOf("khoa: 'known_limits.due_days'"); assert.ok(i > 0, 'không thấy dòng due_days để tiêm');
  const a = s.lastIndexOf('\n  {', i); const b = s.indexOf('\n  },', i) + 4;
  fs.writeFileSync(t, s.slice(0, a) + s.slice(b));
  assert.equal(kiemSoKhoa(t), 'sổ thiếu khoá: known_limits.due_days');
});

// ══ AC-8 ═════════════════════════════════════════════════════════════════════════════════════════════
function kiemKhongKhoa(gc = path.join(AG, 'scripts', 'gate-card.js')) {
  const kho = mkKho({ khoa: false, hang: [...HANG_HAN, ...Array.from({ length: 3 }, (_, i) => row(`l#${i}`, 'l', { cls: 'L' }))], nguong: NGUONG_L, the: {} });
  // Bản sao TRỌN thư mục gói của cây đang kiểm, xoá hẳn tệp lệnh sổ — thẻ của nó là thẻ «không có mô-đun».
  const goc = saoGoi();
  fs.rmSync(path.join(goc, 'scripts', 'so-gioi-han.cjs'));
  const a = the(kho, { gc }); const b = the(kho, { gc: path.join(goc, 'scripts', 'gate-card.js') });
  if (a !== b) return 'thẻ đổi ở kho không khai khoá';
  if (a.includes('Sổ giới hạn')) return 'thẻ có khối sổ ở kho không khai khoá';
  return '';
}
test('SG-08 khong-khoa-byte', () => {
  assert.equal(kiemKhongKhoa(), '');
  // Vế «bước sau lượt chấm im» của AC-8: kho không khai khoá mà CÓ sổ ở đường mặc định — bước rút từ SKILL không in, không ghi.
  const kho = mkKho({ khoa: false, hang: HANG_HAN, hoSo: { b: [muc('Mục một')] } });
  const truoc = bamCay(kho);
  const r = chaySkill(kho, 'b');
  assert.equal(r.status, 0, r.stderr); assert.equal(r.stdout, '', 'bước in chữ ở kho không khai khoá');
  assert.equal(bamCay(kho), truoc, 'bước ghi ở kho không khai khoá');
});
test('SG-08 da-ky', () => {
  const html = the(mkKho({ hang: HANG_HAN, the: { signoff: 'Phan Le Manh 2026-12-01' } }));
  assert.ok(!html.includes('Sổ giới hạn'), 'hồ sơ đã ký có khối sổ giới hạn');
});
test('SG-08-do khoi-luon-in', () => {
  assert.equal(kiemKhongKhoa(), '', 'đối chứng dương');
  const g = saoGoi(); const gc = path.join(g, 'scripts', 'gate-card.js');
  tiem(gc, "if (/^known_limits:/m.test(read(path.join(root, '_acceptance', 'config.yaml'))) && ", 'if (', 'bỏ điều kiện khoá');
  tiem(path.join(g, 'scripts', 'so-gioi-han.cjs'), "  if (!ledger) return null;\n", "  if (!ledger) return { ledger: 'docs/research/known-limits-ledger.tsv', thresholds: null, dueDays: null };\n", 'khoá vắng vẫn đọc sổ');
  assert.match(kiemKhongKhoa(gc), /thẻ đổi ở kho không khai khoá/);
});

// ══ AC-9 ═════════════════════════════════════════════════════════════════════════════════════════════
function kiemHangCu(soHead) {
  const neo = execFileSync('git', ['-C', ROOT, 'show', `${NEO}:${SO}`], { encoding: 'utf8', maxBuffer: 64 << 20 }).replace(/\n$/, '').split('\n');
  const head = soHead.replace(/\n$/, '').split('\n');
  if (head[0] !== `${neo[0]}\tdue\titem_key`) return 'dòng đầu không phải dòng neo + «\\tdue\\titem_key»';
  for (let i = 1; i < neo.length; i++) if (head[i] !== neo[i]) return `hàng cũ ${neo[i].split('\t')[0]} đổi byte`;
  return '';
}
test('SG-09 hang-cu', () => {
  const s = rd(ROOT, SO);
  assert.equal(kiemHangCu(s), '');
  console.log(`hàng cũ: ${execFileSync('git', ['-C', ROOT, 'show', `${NEO}:${SO}`], { encoding: 'utf8', maxBuffer: 64 << 20 }).split('\n').length - 2} giữ từng byte`);
});
test('SG-09 ben-doc', () => {
  const r = spawnSync(process.execPath, ['--test', path.join(ROOT, 'tests', 'scripts', 'tcg-so-gioi-han.test.mjs')], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout.slice(-2000));
});
test('SG-09-do sua-hang-cu', () => {
  const s = rd(ROOT, SO);
  assert.equal(kiemHangCu(s), '', 'đối chứng dương');
  const l = s.split('\n'); const id = l[5].split('\t')[0];
  l[5] = l[5].replace(/\t([^\t]*)$/, (_, x) => `\t${x}!`);
  assert.equal(kiemHangCu(l.join('\n')), `hàng cũ ${id} đổi byte`);
});
