// Hồ sơ luoi-sau-chu-ky-chan-oan — lưới chạy sau chữ ký không chặn oan. Ca «LS-<n> …» ↔ AC-n của hợp đồng.
// Chạy: `node --test --test-reporter=tap tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs` (lọc bằng --test-name-pattern).
// Kho mẫu do mã sinh trong thư mục tạm (remote trần làm origin). Móc, lưới, s4-args và thẻ là bản THẬT của cây; «trước
// vòng» là cùng tệp lấy bằng `git archive <gốc vòng> plugins/feature-loop plugins/acceptance-gate` (trọn thư mục).
// Mỗi ma trận viết trước, mỗi ca có đối chứng trên CÙNG kho mẫu và ghim thông điệp. Mọi đường suy từ vị trí tệp ca.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CAY = path.resolve(HERE, '..', '..');
const GOC_VONG = '62dc825b18abccd31e7b75bf1995524ba54c5bae';
const require_ = createRequire(import.meta.url);
const NGAY = { GIT_AUTHOR_DATE: '2026-12-01T00:00:00Z', GIT_COMMITTER_DATE: '2026-12-01T00:00:00Z' };
const KY = 'Manh Phan 2026-12-06';

const tam = (p = 'ls-') => fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), p)));
// Hai bộ máy: MOI = cây đang kiểm; TRUOC = gốc vòng, dựng một lần (trọn thư mục, không danh sách tay).
const boMay = (goi) => ({
  goi,
  ag: path.join(goi, 'acceptance-gate'),
  luoi: path.join(goi, 'acceptance-gate', 'scripts', 'pre-merge-check.sh'),
  moc: path.join(goi, 'feature-loop', 'scripts', 'truoc-khi-day.mjs'),
  s4: path.join(goi, 'feature-loop', 'scripts', 's4-args.mjs'),
  the: path.join(goi, 'acceptance-gate', 'scripts', 'gate-card.js'),
});
const MOI = boMay(path.join(CAY, 'plugins'));
let truocNho = null;
function TRUOC() {
  if (truocNho) return truocNho;
  const d = tam('ls-truoc-');
  execFileSync('bash', ['-c', 'git -C "$1" archive "$2" plugins/feature-loop plugins/acceptance-gate | tar -x -C "$3"', '_', CAY, GOC_VONG, d]);
  truocNho = boMay(path.join(d, 'plugins'));
  assert.ok(fs.existsSync(truocNho.moc) && fs.existsSync(truocNho.luoi), 'bản trước vòng dựng hỏng');
  return truocNho;
}
// Tên trạng thái đã ký lấy từ nguồn một chỗ (lib), không viết chữ trong tệp ca (luật RT13).
const DA_KY = require_(path.join(MOI.ag, 'lib', 'workspace-record.cjs')).DA_THONG_CONG_2[0];

const git = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'core.hooksPath=/dev/null', ...a], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, ...NGAY } }).trim();
const ghi = (k, f, t) => {
  fs.mkdirSync(path.dirname(path.join(k, f)), { recursive: true });
  fs.writeFileSync(path.join(k, f), t);
};
const commit = (k, m) => {
  git(k, 'add', '-A');
  git(k, 'commit', '-q', '-m', m);
  return git(k, 'rev-parse', 'HEAD');
};
const CFG = (them = '') =>
  `schema_version: 1\nenforcement: strict\nrecheck: warn\ngap_probe: off\nrisk_tiers:\n  t1_skip_globs:\n    - "docs/**"\n  t3_paths:\n    - "core/**"\nsignoff:\n  required_for: [T2, T3]\nexecutors:\n  test:\n    unit: "node -e 0"\nfeature_loop:\n  pre_push_premerge: true\n${them}`;

// Kho mẫu: origin trần (nhánh chính main) + bản clone đứng trên nhánh việc `viec`.
function khoMoi() {
  const goc = tam();
  const k = path.join(goc, 'k');
  git(goc, 'init', '-q', '--bare', '-b', 'main', 'o.git');
  git(goc, 'clone', '-q', 'o.git', 'k');
  git(k, 'checkout', '-q', '-b', 'main');
  ghi(k, '_acceptance/config.yaml', CFG());
  ghi(k, 'src/a.ts', '1\n');
  ghi(k, 'src/b.ts', '1\n');
  commit(k, 'goc');
  git(k, 'push', '-q', 'origin', 'main');
  git(k, 'checkout', '-q', '-b', 'viec');
  return { goc, k };
}
const vat = (k, f = 'src/a.ts', noi = null) => {
  ghi(k, f, noi ?? `${f}@${git(k, 'rev-parse', 'HEAD').slice(0, 7)}\n`);
  return commit(k, `vat ${f}`);
};
function hoSo(k, slug, { status, verdict = null, ky = '' }) {
  const vc = git(k, 'rev-parse', 'HEAD');
  ghi(k, `_acceptance/${slug}/contract.md`, `---\nschema_version: 1\nfeature: ${slug}\nslug: ${slug}\nrisk_tier: T2\nsurfaces: [api]\nstatus: ${status}\napproved_by: Manh Phan\napproved_at: 2026-12-01\n---\n`);
  if (verdict) ghi(k, `_acceptance/${slug}/evidence-report.md`, `---\nverdict: ${verdict}\nverified_commit: ${vc}\nhuman_signoff: ${ky}\n---\n# Evidence\n`);
  commit(k, `ho so ${slug}`);
  return vc;
}
// Nhánh chính tiến một commit vật (đẩy lên origin), rồi quay về nhánh việc.
function nhanhChinhTien(k, f = 'src/b.ts') {
  git(k, 'checkout', '-q', 'main');
  vat(k, f, 'nhanh chinh tien\n');
  git(k, 'push', '-q', 'origin', 'main');
  git(k, 'checkout', '-q', 'viec');
}

// Móc như phiên gọi: JSON stdin có lệnh Bash, cwd là kho. «Chữ» = stderr khi chặn, systemMessage khi đi.
function moc(k, bm = MOI, lenh = 'git push origin HEAD') {
  const r = spawnSync(process.execPath, [bm.moc, '--hook'], { input: JSON.stringify({ tool_input: { command: lenh }, cwd: k }), encoding: 'utf8', env: { ...process.env, TRUOC_KHI_DAY_AG_ROOT: bm.ag } });
  let ra = '';
  if (r.stdout.trim()) {
    try {
      ra = JSON.parse(r.stdout).systemMessage ?? '';
    } catch {
      ra = `KHONG-PHAI-JSON:${r.stdout}`;
    }
  }
  return { ma: r.status, err: r.stderr, chu: r.status === 2 ? r.stderr : ra };
}
// Cây gộp như CI dựng: bản clone của kho, đứng ở base, `git merge --no-ff` đỉnh nhánh việc.
function cayGop(k) {
  const d = path.join(tam('ls-ci-'), 'c');
  git(path.dirname(d), 'clone', '-q', k, d);
  const base = git(k, 'rev-parse', 'refs/remotes/origin/main');
  git(d, 'checkout', '-q', '--detach', base);
  git(d, 'merge', '--no-ff', '-q', '-m', 'gop', 'origin/viec');
  return { d, base };
}
const chayLuoi = (d, base, bm = MOI) => {
  const r = spawnSync('bash', [bm.luoi, d], { cwd: d, encoding: 'utf8', env: { ...process.env, ...(base ? { PRE_MERGE_BASE: base } : {}) } });
  return { ma: r.status, ra: `${r.stdout}${r.stderr}` };
};
const dauViolation = (txt) => String(txt).split('\n').map((d) => d.trim()).filter((d) => d.startsWith('VIOLATION ['));
const coStale = (ra, slug) => dauViolation(ra).some((d) => d.startsWith(`VIOLATION [${slug}]: evidence is stale`));
// Đường thư mục tạm của móc (cây gộp dựng mỗi lần một chỗ) không phải đầu ra — gỡ trước khi so từng byte.
const chuan = (s) => String(s).replace(/\/\S*?truoc-khi-day-[A-Za-z0-9]+\/cay/g, '<cay>');

// ── LS-1 — hồ sơ đã ký vừa gộp nhánh chính (ca NM8) ─────────────────────────────────────────────────────────────
test('LS-1 da-ky-vua-gop-nhanh-chinh', () => {
  const { k } = khoMoi();
  vat(k);
  hoSo(k, 's', { status: DA_KY, verdict: 'PASS', ky: KY });
  nhanhChinhTien(k);
  git(k, 'merge', '-q', '--no-ff', '-m', 'gop nhanh chinh', 'main');
  const cu = moc(k, TRUOC());
  assert.equal(cu.ma, 2, `chiều đỏ: móc trước vòng phải chặn ca NM8, nhận ${cu.ma}: ${cu.chu}`);
  assert.ok(coStale(cu.chu, 's'), `móc trước vòng phải chặn bằng dòng bằng chứng cũ: ${cu.chu}`);
  const m = moc(k);
  assert.equal(m.ma, 0, `móc mới phải cho đi ca NM8, nhận ${m.ma}: ${m.chu}`);
  assert.match(m.chu, /\[da-ky-cho-ghim-lai\] VIOLATION \[s\]: evidence is stale/);
  assert.match(m.chu, /ghim lại/);
  const { d, base } = cayGop(k);
  const ci = chayLuoi(d, base);
  assert.notEqual(ci.ma, 0, `lưới trên cây gộp CI phải vẫn đỏ: ${ci.ra}`);
  assert.ok(coStale(ci.ra, 's'), `lưới CI phải còn dòng bằng chứng cũ của s: ${dauViolation(ci.ra).join(' | ')}`);
  console.log('LS-1 moc truoc 2 · moc moi 0 [da-ky-cho-ghim-lai] · luoi CI van do');
});

// ── LS-2 — đối chứng: vật đổi thật, chưa ký, không gộp ──────────────────────────────────────────────────────────
test('LS-2 doi-chung-giu-nguyen', () => {
  const hang = {
    a: () => {
      const { k } = khoMoi();
      vat(k);
      hoSo(k, 's', { status: DA_KY, verdict: 'PASS', ky: KY });
      nhanhChinhTien(k);
      git(k, 'merge', '-q', '--no-ff', '-m', 'gop nhanh chinh', 'main');
      vat(k, 'src/a.ts', 'nhanh tu doi sau ky\n');
      return { k, ma: 2 };
    },
    b: () => {
      const { k } = khoMoi();
      vat(k);
      hoSo(k, 's', { status: 'verified', verdict: 'PASS' });
      nhanhChinhTien(k);
      git(k, 'merge', '-q', '--no-ff', '-m', 'gop nhanh chinh', 'main');
      return { k, ma: null };
    },
    c: () => {
      const { k } = khoMoi();
      vat(k);
      hoSo(k, 's', { status: DA_KY, verdict: 'PASS', ky: KY });
      vat(k, 'src/a.ts', 'nhanh tu doi sau ky\n');
      return { k, ma: 2 };
    },
  };
  let dat = 0;
  const loi = [];
  for (const [ten, dung] of Object.entries(hang)) {
    const { k, ma } = dung();
    const cu = moc(k, TRUOC());
    const m = moc(k);
    const giong = m.ma === cu.ma && chuan(m.err) === chuan(cu.err) && chuan(m.chu) === chuan(cu.chu);
    const dungMa = ma === null || m.ma === ma;
    if (giong && dungMa) dat += 1;
    else loi.push(`(${ten}) mới ${m.ma} / trước ${cu.ma}${giong ? '' : ` — chữ khác:\nMỚI: ${chuan(m.chu)}\nTRƯỚC: ${chuan(cu.chu)}`}`);
  }
  console.log(`LS-2 ${dat}/3 hàng`);
  assert.equal(dat, 3, loi.join('\n'));
});

// ── LS-3 — lệnh commit và đẩy một dòng (ca NM7) ─────────────────────────────────────────────────────────────────
test('LS-3 goi-y-tach-lenh', () => {
  const MOT_DONG = 'git commit -m x && git push origin HEAD';
  const { k } = khoMoi();
  vat(k);
  hoSo(k, 's', { status: DA_KY, verdict: 'PASS', ky: KY });
  vat(k, 'src/a.ts', 'nhanh tu doi sau ky\n');
  const cu = moc(k, TRUOC(), MOT_DONG);
  const m = moc(k, MOI, MOT_DONG);
  assert.equal(cu.ma, 2);
  assert.equal(m.ma, 2);
  const truoc = chuan(cu.err);
  const sau = chuan(m.err);
  assert.ok(sau.startsWith(truoc), `stderr mới phải bắt đầu bằng đúng stderr trước vòng:\nMỚI: ${sau}\nTRƯỚC: ${truoc}`);
  const them = sau.slice(truoc.length).split('\n').filter(Boolean);
  assert.equal(them.length, 1, `phải thêm đúng một dòng, thêm ${them.length}: ${them.join(' | ')}`);
  assert.match(them[0], /tách/);
  assert.match(them[0], /hai lệnh/);
  const cuDon = moc(k, TRUOC());
  const mDon = moc(k);
  assert.equal(mDon.ma, cuDon.ma);
  assert.equal(chuan(mDon.err), chuan(cuDon.err), 'lệnh đẩy đơn: stderr phải trùng từng byte');
  // Kho sạch: móc cho đi → không dòng nào thêm.
  const s = khoMoi();
  vat(s.k, 'docs/ghi-chu.md');
  const cuS = moc(s.k, TRUOC(), MOT_DONG);
  const mS = moc(s.k, MOI, MOT_DONG);
  assert.equal(mS.ma, 0, `kho sạch phải đi: ${mS.chu}`);
  assert.equal(chuan(mS.chu), chuan(cuS.chu));
  assert.doesNotMatch(`${mS.chu}${mS.err}`, /tách/);
  console.log(`LS-3 mot dong: them 1 dong «${them[0].slice(0, 40)}…» · day don trung byte · kho sach 0 dong them`);
});

// ── LS-4 / LS-5 — tệp chữ do kho khai (ca hàng 1h) ──────────────────────────────────────────────────────────────
const EVALS = (paths = '[src/**]') => `schema_version: 1\nfeature_slug: s\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: node -e 0\n    paths: ${paths}\n    expected: thoat 0\n`;
// Hồ sơ s đã ký trên nhánh chính, nhánh chính đổi vật sau verified_commit; nhánh việc chỉ đổi các tệp `prDoi`.
function khoTepChu({ khoa = null, evals = EVALS(), prDoi = ['_acceptance/s/so-do-vong.json'], khoaTrongPr = null } = {}) {
  const { k } = khoMoi();
  git(k, 'checkout', '-q', 'main');
  if (khoa) ghi(k, '_acceptance/config.yaml', CFG(`${khoa}\n`));
  vat(k);
  ghi(k, '_acceptance/s/evals.yaml', evals);
  hoSo(k, 's', { status: DA_KY, verdict: 'PASS', ky: KY });
  vat(k, 'src/a.ts', 'nhanh chinh doi sau ky\n');
  git(k, 'push', '-q', 'origin', 'main');
  const base = git(k, 'rev-parse', 'HEAD');
  git(k, 'checkout', '-q', '-B', 'viec', 'main');
  if (khoaTrongPr) ghi(k, '_acceptance/config.yaml', CFG(`${khoaTrongPr}\n`));
  for (const f of prDoi) fs.mkdirSync(path.dirname(path.join(k, f)), { recursive: true }), fs.appendFileSync(path.join(k, f), '# sua tep\n');
  commit(k, 'pr');
  return { k, base };
}
const KHOA = (...ten) => `tep_chu_ho_so: [${ten.map((t) => (/^[\w.-]+$/.test(t) ? t : `"${t}"`)).join(', ')}]`;
const noteTepChu = (ra) => ra.split('\n').filter((d) => d.startsWith('NOTE [s]: sửa tệp chữ'));
const noteBo = (ra) => ra.split('\n').filter((d) => /^NOTE: tep_chu_ho_so/.test(d));

test('LS-4 tep-chu-kho-khai', () => {
  for (const [ten, khoa] of [['dang-dong', KHOA('so-do-vong.json')], ['dang-khoi', 'tep_chu_ho_so:\n  - so-do-vong.json']]) {
    const { k, base } = khoTepChu({ khoa });
    const r = chayLuoi(k, base);
    assert.ok(!coStale(r.ra, 's'), `${ten}: lưới mới không được in bằng chứng cũ của s: ${dauViolation(r.ra).join(' | ')}`);
    const note = noteTepChu(r.ra);
    assert.equal(note.length, 1, `${ten}: phải có đúng một NOTE «sửa tệp chữ»: ${r.ra}`);
    assert.match(note[0], /so-do-vong\.json/);
    if (ten === 'dang-dong') {
      const cu = chayLuoi(k, base, TRUOC());
      assert.ok(coStale(cu.ra, 's'), `chiều đỏ: lưới trước vòng phải in bằng chứng cũ của s: ${dauViolation(cu.ra).join(' | ')}`);
    }
  }
  const { k, base } = khoTepChu();
  const moi = chayLuoi(k, base);
  const cu = chayLuoi(k, base, TRUOC());
  assert.ok(coStale(moi.ra, 's'), 'không khai khoá: lưới mới phải in bằng chứng cũ');
  assert.equal(moi.ma, cu.ma);
  assert.equal(moi.ra, cu.ra, 'không khai khoá: đầu ra phải trùng từng byte với lưới trước vòng');
  console.log('LS-4 khai khoa (dong va khoi): khong stale + NOTE so-do-vong.json · truoc vong: stale · khong khai: trung byte');
});

// Tên cấm rút bằng mã từ khối marker của nguồn — không chép tay.
function tenKhuonVat(src) {
  const m = /<<<TEP-KHUON-VAT\n([\s\S]*?)\n\/\/ TEP-KHUON-VAT>>>/.exec(src);
  assert.ok(m, 'evidence-core.cjs thiếu khối TEP-KHUON-VAT');
  const ten = [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
  assert.ok(ten.length >= 5, `khối TEP-KHUON-VAT rút được quá ít tên: ${ten.join(', ')}`);
  return ten;
}
test('LS-5 tep-chu-van-giu-rang', () => {
  const ten = tenKhuonVat(fs.readFileSync(path.join(MOI.ag, 'lib', 'evidence-core.cjs'), 'utf8'));
  const N = 4 + ten.length;
  const loi = [];
  let dat = 0;
  const hang = (ma, fn) => {
    const h = [];
    fn((dk, msg) => dk || h.push(msg));
    if (h.length) loi.push(`(${ma}) ${h.join(' · ')}`);
    else dat += 1;
  };
  const SDV = '_acceptance/s/so-do-vong.json';
  hang('a', (ok) => {
    const { k, base } = khoTepChu({ khoa: KHOA('so-do-vong.json'), prDoi: [SDV, 'src/a.ts'] });
    ok(coStale(chayLuoi(k, base).ra, 's'), 'PR đổi tệp chữ cùng tệp vật phải xét bằng chứng cũ');
  });
  hang('b', (ok) => {
    const { k, base } = khoTepChu({ khoa: KHOA('so-do-vong.json'), evals: EVALS(`[src/**, ${SDV}]`) });
    ok(coStale(chayLuoi(k, base).ra, 's'), 'paths phủ tệp chữ thì nó là vật');
  });
  hang('d', (ok) => {
    const { k, base } = khoTepChu({ khoaTrongPr: KHOA('so-do-vong.json') });
    ok(coStale(chayLuoi(k, base).ra, 's'), 'khoá thêm trong chính PR không được miễn (đọc ở nhánh chính)');
  });
  const DUNG = KHOA('rang/x.json', '*.json', 'so-do-vong.json');
  hang('c-sai-dang', (ok) => {
    for (const f of ['_acceptance/s/rang/x.json', '_acceptance/s/x.json']) {
      const r = chayLuoi(...Object.values(khoTepChu({ khoa: DUNG, prDoi: [f] })));
      ok(coStale(r.ra, 's'), `${f}: mục sai dạng bị bỏ — tệp vẫn là vật`);
      const n = noteBo(r.ra);
      ok(n.length === 1 && n[0].includes('rang/x.json') && n[0].includes('*.json'), `${f}: NOTE phải gọi tên rang/x.json và *.json: ${n.join(' | ')}`);
    }
    const r = chayLuoi(...Object.values(khoTepChu({ khoa: DUNG })));
    ok(!coStale(r.ra, 's'), 'mục đúng dạng trong cùng khoá vẫn có hiệu lực');
  });
  const kiemTen = (t, bm = MOI) => {
    const r = chayLuoi(...Object.values(khoTepChu({ khoa: KHOA(t, 'so-do-vong.json'), prDoi: [`_acceptance/s/${t}`] })), bm);
    const n = noteBo(r.ra);
    return coStale(r.ra, 's') && n.length === 1 && n[0].includes(t);
  };
  for (const t of ten) hang(`c-${t}`, (ok) => ok(kiemTen(t), `${t} là tệp khuôn vật — phải bị bỏ khỏi khoá, có NOTE, và hồ sơ bị xét bằng chứng cũ`));
  console.log(`LS-5 ${dat}/${N} hàng`);
  assert.equal(dat, N, loi.join('\n'));
  // Mutant: gỡ run-log.jsonl khỏi khối trong một bản sao gói → ô của tên ấy phải đỏ.
  assert.ok(ten.includes('run-log.jsonl'));
  const sao = tam('ls-mutant-');
  fs.cpSync(MOI.goi, path.join(sao, 'plugins'), { recursive: true });
  const p = path.join(sao, 'plugins', 'acceptance-gate', 'lib', 'evidence-core.cjs');
  const src = fs.readFileSync(p, 'utf8');
  const tiem = src.replace(/(<<<TEP-KHUON-VAT\n[\s\S]*?)'run-log\.jsonl', /, '$1');
  assert.notEqual(tiem, src, 'bước tiêm không đổi tệp');
  fs.writeFileSync(p, tiem);
  assert.ok(!tenKhuonVat(tiem).includes('run-log.jsonl'));
  assert.equal(kiemTen('run-log.jsonl', boMay(path.join(sao, 'plugins'))), false, 'mutant: ô run-log.jsonl phải đỏ');
  console.log('LS-5 mutant go run-log.jsonl khoi khoi: o do');
});

// ── LS-6 — luật cross-layer đọc mọi mã ──────────────────────────────────────────────────────────────────────────
const XL_RE = (ma) => `${ma} is tagged (cross-layer) but no eval of it declares layer: backend-effect`;
function hoSoXL(tag, crit) {
  const ws = tam('ls-xl-');
  const tieuChi = tag.map((m) => `- ${m}: (cross-layer) Given x, When y, Then DB có dòng mới.`).join('\n');
  ghi(ws, '_acceptance/xl/contract.md', `---\nschema_version: 1\nfeature: xl\nslug: xl\nrisk_tier: T2\nstatus: implemented\napproved_by: tester\n---\n\n## Criteria\n\n${tieuChi}\n`);
  ghi(ws, '_acceptance/xl/evals.yaml', `evals:\n  - id: E1\n    criterion: ${crit}\n    executor: script\n    layer: backend-effect\n    expected: DB có dòng mới\n`);
  return ws;
}
test('LS-6 cross-layer-doc-moi-ma', () => {
  // [nhãn, mã tag (cross-layer), criterion của eval backend-effect, mã KHÔNG phủ (mong có dòng)]
  const O = [
    ['AC-1, AC-2, AC-3 → AC-3', ['AC-3'], 'AC-1, AC-2, AC-3', []],
    ['[AC-1, AC-3] → AC-3', ['AC-3'], '[AC-1, AC-3]', []],
    ['AC-7 (ghi sổ phía sau) → AC-7', ['AC-7'], 'AC-7 (ghi sổ phía sau)', []],
    ['AC-16 ↛ AC-1', ['AC-1'], 'AC-16', ['AC-1']],
    ['AC-2, AC-16 ↛ AC-1', ['AC-1'], 'AC-2, AC-16', ['AC-1']],
    ['AC-1, AC-16 → AC-1 và AC-16', ['AC-1', 'AC-16'], 'AC-1, AC-16', []],
  ];
  let dat = 0;
  const loi = [];
  for (const [nhan, tag, crit, khongPhu] of O) {
    const r = chayLuoi(hoSoXL(tag, crit), null);
    const dong = r.ra.split('\n').filter((d) => d.includes('is tagged (cross-layer) but no eval'));
    const dung = dong.length === khongPhu.length && khongPhu.every((m) => dong.filter((d) => d.includes(XL_RE(m))).length === 1);
    if (dung) dat += 1;
    else loi.push(`${nhan}: mong ${khongPhu.length} dòng (${khongPhu.join(', ')}), nhận ${dong.length}: ${dong.join(' | ')}`);
  }
  const cu = chayLuoi(hoSoXL(['AC-3'], 'AC-1, AC-2, AC-3'), null, TRUOC());
  assert.ok(cu.ra.includes(XL_RE('AC-3')), `chiều đỏ: lưới trước vòng phải bắn ô đầu (ca PR #219): ${cu.ra.slice(0, 400)}`);
  console.log(`LS-6 ${dat}/6 ô`);
  assert.equal(dat, 6, loi.join('\n'));
});

// ── LS-7 — cờ paths sai dạng lúc chấm ───────────────────────────────────────────────────────────────────────────
// Hồ sơ luot-cham-chi-sinh-khi-vat-doi: suites_after_evals vắng nay = bật — kho mẫu khai tắt tường minh để args so được
// từng byte với bản trước vòng.
const CFG_CHAM = 'schema_version: 1\nexecutors:\n  test:\n    suite: "true"\nfeature_loop:\n  suite_keys:\n    - executors.test.suite\n  suites_after_evals: false\n';
// stale_scope vắng nay = paths (cùng hồ sơ) — «kho không bật bộ lọc» phải khai all tường minh.
const CFG_CHAM_ALL = CFG_CHAM + 'risk_tiers:\n  stale_scope: all\n';
// Kho bật bộ lọc paths — chỉ ở đây cờ mới có nghĩa (lượt chấm 1: kho mặc định `all` không chạy bộ lọc).
const CFG_CHAM_PATHS = CFG_CHAM + 'risk_tiers:\n  stale_scope: paths\n';
const E1 = (paths) => `  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: bash scripts/chay.sh\n    paths: ${paths}\n    expected: thoat 0\n`;
const E2 = (executor, them = '') => (executor === 'ui-check'
  ? `  - id: E2\n    criterion: AC-1\n    executor: ui-check\n    steps: [mở trang chủ]\n    expected: thấy chữ b\n${them}`
  : `  - id: E2\n    criterion: AC-1\n    executor: ${executor}\n    inputs: [src/a.js]\n    question: Tệp src/a.js có ghi chữ b không?\n    expected: PASS khi có chữ b\n${them}`);
function khoCham(evalsBody, cfg = CFG_CHAM_PATHS) {
  const d = tam('ls-cham-');
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t');
  git(d, 'config', 'user.name', 'T');
  ghi(d, 'scripts/chay.sh', '#!/usr/bin/env bash\nexit 0\n');
  ghi(d, 'src/a.js', 'a\n');
  ghi(d, 'src/x/y.js', 'y\n');
  ghi(d, 'src/a b.js', 'c\n');
  ghi(d, '_acceptance/config.yaml', cfg);
  ghi(d, '_acceptance/x/contract.md', '---\nschema_version: 1\nslug: x\nrisk_tier: T2\nstatus: implemented\n---\n\n## Criteria\n\n- **AC-1** — Given x, When y, Then z.\n');
  ghi(d, '_acceptance/x/evals.yaml', `schema_version: 1\nfeature_slug: x\nevals:\n${evalsBody}`);
  commit(d, 'goc');
  const goc = git(d, 'rev-parse', 'HEAD');
  ghi(d, 'src/a.js', 'b\n');
  commit(d, 'vat');
  return { d, goc, slug: 'x', evals: `schema_version: 1\nfeature_slug: x\nevals:\n${evalsBody}` };
}
function chayS4(kho, bm = MOI) {
  const out = path.join(tam('ls-args-'), 'args.json');
  const r = spawnSync(process.execPath, [bm.s4, '--slug', kho.slug, '--root', kho.d, '--ag-root', bm.ag, '--out', out, '--diff-base', kho.goc], { encoding: 'utf8' });
  assert.equal(r.status, 0, `s4-args thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return { args: fs.readFileSync(out, 'utf8'), stderr: r.stderr };
}
function theTrich(kho, bm = MOI) {
  const r = spawnSync(process.execPath, [bm.the, '--root', kho.d, '--slug', kho.slug, '--gate', '2', '--extract'], { encoding: 'utf8' });
  assert.equal(r.status, 0, `gate-card thoát ${r.status}: ${r.stderr.split('\n').filter(Boolean).slice(-3).join(' | ')}`);
  return JSON.parse(r.stdout);
}
const dongSaiDang = (stderr) => stderr.split('\n').filter((d) => d.includes('CI sau ký sẽ coi mọi vật đổi là cũ'));
test('LS-7 co-paths-sai-dang', () => {
  const EC = require_(path.join(MOI.ag, 'lib', 'evidence-core.cjs'));
  // [nhãn, thân evals, id eval mang mục, mục, config] — config vắng = kho bật `stale_scope: paths`.
  const O = [
    ['gạch chéo cuối (ca 14a)', E1('["src/x/"]'), 'E1', 'src/x/'],
    ['./ ở đầu', E1('[./src/a.js]'), 'E1', './src/a.js'],
    ['khoảng trắng', E1('["src/a b.js"]'), 'E1', 'src/a b.js'],
    ['glob khớp thư mục', E1('["src/*"]'), 'E1', 'src/*'],
    ['judgment không paths (ca #217 E6)', E1('[src/a.js]') + E2('judgment'), 'E2', null],
    ['ui-check không paths', E1('[src/a.js]') + E2('ui-check'), 'E2', null],
    ['judgment không paths, tự khai not-run', E1('[src/a.js]') + E2('judgment', '    status: not-run\n'), 'E2', null],
    ['lành', E1('[src/a.js]') + E2('judgment', '    paths: [src/a.js]\n'), 'E2', null],
    ['kho khai all, gạch chéo cuối', E1('["src/x/"]'), 'E1', 'src/x/', CFG_CHAM_ALL],
    ['kho khai all, judgment không paths', E1('[src/a.js]') + E2('judgment'), 'E2', null, CFG_CHAM_ALL],
  ];
  let dat = 0;
  const loi = [];
  for (const [nhan, than, id, muc, cfg] of O) {
    const kho = khoCham(than, cfg);
    const cay = EC.dungCayPaths(git(kho.d, 'ls-files').split('\n').filter(Boolean));
    const sb = EC.staleByPaths(['src/a.js'], kho.evals, { cay });
    // Bộ lọc chỉ chạy khi kho bật `stale_scope: paths` (lưới trước-gộp và vị từ chung cùng kiểm công tắc này).
    const batLoc = /^[ \t]*stale_scope:[ \t]*paths\b/m.test(fs.readFileSync(path.join(kho.d, '_acceptance', 'config.yaml'), 'utf8'));
    const lui = batLoc && !sb.apply && /^(dang-khai-la|eval-ngoai-may-thieu-paths)/.test(String(sb.reason));
    const dong = dongSaiDang(chayS4(kho).stderr);
    const coDong = dong.length === 1 && dong[0].includes(`eval ${id}`) && (!muc || dong[0].includes(`«${muc}»`));
    const the = theTrich(kho);
    const coCo = Array.isArray(the.paths_sai_dang) && the.paths_sai_dang.length === 1 && the.paths_sai_dang[0].id === id;
    const dung = lui ? coDong && coCo : dong.length === 0 && !the.paths_sai_dang;
    if (dung) dat += 1;
    else loi.push(`${nhan}: bật lọc=${batLoc} · bộ lọc lùi=${lui} (${sb.reason}) · dòng ${dong.length} «${dong.join(' | ')}» · thẻ ${JSON.stringify(the.paths_sai_dang)}`);
  }
  // Chiều đỏ: s4-args trước vòng im ở ô gạch chéo cuối.
  const kho14a = khoCham(O[0][1]);
  assert.equal(dongSaiDang(chayS4(kho14a, TRUOC()).stderr).length, 0, 's4-args trước vòng phải im (chiều đỏ)');
  // Ô lành: tệp args mới và trước vòng trùng từng byte (gỡ dấu giờ).
  // Chọn theo nhãn, không theo vị trí: lượt chấm 2 bắt đúng lỗi thêm hàng làm phép so trượt sang ô khác.
  const oLanh = O.find((o) => o[0] === 'lành');
  assert.ok(oLanh, 'ma trận LS-7 thiếu ô «lành»');
  const lanh = khoCham(oLanh[1], oLanh[4]);
  assert.match(fs.readFileSync(path.join(lanh.d, '_acceptance', 'config.yaml'), 'utf8'), /^[ \t]*stale_scope:[ \t]*paths\b/m,
    'ô lành phải là kho bật bộ lọc paths — chỗ cờ có thể bật nhầm');
  assert.equal(dongSaiDang(chayS4(lanh).stderr).length, 0, 'ô lành: lượt chấm mới không được nổi cờ');
  // Gỡ dấu giờ sinh và đường tới gói (gói trước vòng nằm ở thư mục tạm) — không phải nội dung args.
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi (AC-3): nhãn nguồn nhánh chính đổi theo thiết kế (`fallback` → `cuc-bo`, không
  // bên đọc nào dùng nó); tên nhánh vẫn so từng byte.
  const go = (s, bm) => s.replace(/"(invokedAt|generated_at)":\s*"[^"]*"/g, '"$1":"-"')
    .replace(/("mainBranchInfo":\s*\{[^}]*"source":\s*)"[^"]*"/, '$1"-"').split(bm.goi).join('<goi>');
  assert.equal(go(chayS4(lanh).args, MOI), go(chayS4(lanh, TRUOC()).args, TRUOC()), 'ô lành: tệp args phải trùng từng byte với trước vòng');
  console.log(`LS-7 ${dat}/${O.length} ô`);
  assert.equal(dat, O.length, loi.join('\n'));
});
