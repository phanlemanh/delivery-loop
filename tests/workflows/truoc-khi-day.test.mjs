// Hồ sơ premerge-nhu-ci-truoc-khi-mo-pr — lưới chạy trước mỗi lần đẩy. Ca TKn ↔ AC-n của hợp đồng.
// Chọn ca bằng biến TK_CA=TK1,TK2 — vắng thì chạy mọi ca. Mỗi ca in đúng dòng tóm tắt mà evals.yaml của hồ sơ ghim,
// rồi «PASS: [TKn]» chỉ khi MỌI khẳng định của ca đạt (rang/chay.sh đỏ khi thiếu dòng ấy).
// Kho mẫu do mã sinh trong thư mục tạm (remote trần làm origin), lưới là bản THẬT của cây này (trừ TK6: lưới giả tự host);
// `gh` giả đặt đầu PATH. Mọi đường suy từ vị trí tệp ca.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CAY = path.resolve(HERE, '..', '..');
const AG = path.join(CAY, 'plugins', 'acceptance-gate');
const LUOI = path.join(AG, 'scripts', 'pre-merge-check.sh');
const LOI = path.join(CAY, 'plugins', 'feature-loop', 'scripts', 'truoc-khi-day.mjs');
const PSS = path.join(CAY, 'plugins', 'feature-loop', 'scripts', 'pr-san-sang.mjs');
const HOOKS = path.join(CAY, 'plugins', 'feature-loop', 'hooks', 'hooks.json');
const CHON = process.env.TK_CA ? new Set(process.env.TK_CA.split(',').map((s) => s.trim()).filter(Boolean)) : null;
const NGAY = { GIT_AUTHOR_DATE: '2026-12-01T00:00:00Z', GIT_COMMITTER_DATE: '2026-12-01T00:00:00Z' };
const KY = 'Manh Phan 2026-12-06';
// Tên trạng thái đã ký lấy từ một nguồn (lib), không viết chữ trong tệp ca — tiền lệ d-20261202T135119Z-20, luật RT13.
const DA_KY = createRequire(import.meta.url)(path.join(AG, 'lib', 'workspace-record.cjs')).DA_THONG_CONG_2[0];

const tam = (p = 'tkd-') => fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), p)));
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

const CFG = ({ khoa = true, recheck = 'warn', them = '' } = {}) =>
  `schema_version: 1\nenforcement: strict\nrecheck: ${recheck}\ngap_probe: off\nrisk_tiers:\n  t1_skip_globs:\n    - "docs/**"\n  t3_paths:\n    - "core/**"\nsignoff:\n  required_for: [T2, T3]\nexecutors:\n  test:\n    unit: "node -e 0"\n${them}${khoa === null ? '' : `feature_loop:\n  pre_push_premerge: ${khoa}\n`}`;

// Kho mẫu: origin trần (nhánh chính main) + bản clone đứng trên nhánh việc `viec`.
function khoMoi({ khoa = true, recheck = 'warn', origin = true } = {}) {
  const goc = tam();
  const k = path.join(goc, 'k');
  if (origin) {
    git(goc, 'init', '-q', '--bare', '-b', 'main', 'o.git');
    git(goc, 'clone', '-q', 'o.git', 'k');
  } else {
    fs.mkdirSync(k);
    git(k, 'init', '-q', '-b', 'trunk');
  }
  if (origin) git(k, 'checkout', '-q', '-b', 'main');
  ghi(k, '_acceptance/config.yaml', CFG({ khoa, recheck }));
  ghi(k, 'src/a.ts', '1\n');
  ghi(k, 'src/b.ts', '1\n');
  commit(k, 'goc');
  if (origin) git(k, 'push', '-q', 'origin', 'main');
  git(k, 'checkout', '-q', '-b', 'viec');
  return { goc, k, origin: origin ? path.join(goc, 'o.git') : null };
}
const vat = (k, f = 'src/a.ts', noi = null) => {
  ghi(k, f, noi ?? `${f}@${git(k, 'rev-parse', 'HEAD').slice(0, 7)}\n`);
  return commit(k, `vat ${f}`);
};
// Hồ sơ: hợp đồng (+ báo cáo khi có verdict) ghim verified_commit = HEAD lúc gọi.
function hoSo(k, slug, { status, verdict = null, ky = '', approvedBy = 'Manh Phan', tier = 'T2' }) {
  const vc = git(k, 'rev-parse', 'HEAD');
  ghi(k, `_acceptance/${slug}/contract.md`, `---\nschema_version: 1\nfeature: ${slug}\nslug: ${slug}\nrisk_tier: ${tier}\nsurfaces: [api]\nstatus: ${status}\napproved_by: ${approvedBy}\napproved_at: 2026-12-01\n---\n`);
  if (verdict) ghi(k, `_acceptance/${slug}/evidence-report.md`, `---\nverdict: ${verdict}\nverified_commit: ${vc}\nhuman_signoff: ${ky}\n---\n# Evidence\n`);
  commit(k, `ho so ${slug}`);
  return vc;
}

// Móc như phiên gọi: JSON stdin có lệnh git push, cwd là kho. «Đầu ra» = stderr khi chặn, systemMessage khi đi.
function moc(k, { env = {}, lenh = 'git push origin HEAD' } = {}) {
  const r = spawnSync(process.execPath, [LOI, '--hook'], { input: JSON.stringify({ tool_input: { command: lenh }, cwd: k }), encoding: 'utf8', env: { ...process.env, TRUOC_KHI_DAY_AG_ROOT: AG, ...env } });
  let ra = '';
  if (r.stdout.trim()) {
    try {
      ra = JSON.parse(r.stdout).systemMessage ?? '';
    } catch {
      ra = `KHONG-PHAI-JSON:${r.stdout}`;
    }
  }
  return { ma: r.status, out: r.stdout, err: r.stderr, chu: r.status === 2 ? r.stderr : ra };
}
const soDir = (k) => path.resolve(k, git(k, 'rev-parse', '--git-common-dir'));
const soChay = (k) => {
  const f = path.join(soDir(k), 'truoc-khi-day.jsonl');
  return fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((d) => JSON.parse(d)) : null;
};
const wtList = (k) => git(k, 'worktree', 'list', '--porcelain');

// Cây gộp như CI dựng: bản clone của kho, đứng ở base, `git merge --no-ff` đỉnh nhánh việc.
function cayGop(k, nhanh = 'viec') {
  const d = path.join(tam('tkd-ci-'), 'c');
  git(path.dirname(d), 'clone', '-q', k, d);
  const base = git(k, 'rev-parse', 'refs/remotes/origin/main');
  git(d, 'checkout', '-q', '--detach', base);
  git(d, 'merge', '--no-ff', '-q', '-m', 'gop', `origin/${nhanh}`);
  return { d, base };
}
const chayLuoi = (d, base, them = [], env = { PRE_MERGE_BASE: base }) => spawnSync('bash', [LUOI, d, ...them], { cwd: d, encoding: 'utf8', env: { ...process.env, ...env } });
const dauViolation = (txt) => String(txt).split('\n').map((d) => d.trim()).filter((d) => d.startsWith('VIOLATION ['));

// ── khung ca ──────────────────────────────────────────────────────────────────────────────────────────────────────────
let CA_DO = 0;
function ca(ma, fn) {
  if (CHON && !CHON.has(ma)) return;
  const hong = [];
  const ok = (dk, msg) => {
    if (!dk) hong.push(msg);
  };
  try {
    fn(ok);
  } catch (e) {
    hong.push(`ném lỗi: ${e.stack || e.message}`);
  }
  for (const h of hong) console.log(`    ✗ ${h}`);
  if (hong.length) {
    CA_DO += 1;
    console.log(`  FAIL: [${ma}]`);
  } else console.log(`  PASS: [${ma}]`);
}

// gh giả: ghi lời gọi vào $GH_LOG, giữ trạng thái PR ở $GH_KB.
function ghGia() {
  const bin = tam('tkd-gh-');
  const log = path.join(bin, 'gh.log');
  const kb = path.join(bin, 'gh.json');
  fs.writeFileSync(
    path.join(bin, 'gh'),
    `#!/usr/bin/env node
const fs = require('fs');
const a = process.argv.slice(2);
fs.appendFileSync(${JSON.stringify(log)}, a.join(' ') + '\\n');
let kb = {}; try { kb = JSON.parse(fs.readFileSync(${JSON.stringify(kb)}, 'utf8')); } catch {}
const luu = () => fs.writeFileSync(${JSON.stringify(kb)}, JSON.stringify(kb));
if (a[0] === 'pr' && a[1] === 'view') { if (!kb.pr) { process.stderr.write('no pull requests found'); process.exit(1); } process.stdout.write(JSON.stringify(kb.pr)); process.exit(0); }
if (a[0] === 'pr' && a[1] === 'create') { kb.pr = { number: 7, isDraft: a.includes('--draft'), state: 'OPEN', url: 'u' }; luu(); process.exit(0); }
if (a[0] === 'pr' && a[1] === 'ready') { kb.pr.isDraft = false; luu(); process.exit(0); }
process.exit(9);
`,
  );
  fs.chmodSync(path.join(bin, 'gh'), 0o755);
  return { bin, nhatKy: () => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8') : '') };
}
function prSanSang(lenhPss, k, slug, them = [], env = {}) {
  const gh = ghGia();
  const r = spawnSync(process.execPath, [lenhPss, '--root', k, '--slug', slug, '--base', 'main', ...them], { encoding: 'utf8', env: { ...process.env, ...NGAY, PATH: `${gh.bin}:${process.env.PATH}`, TRUOC_KHI_DAY_AG_ROOT: AG, ...env } });
  return { ...r, gh: gh.nhatKy() };
}
const refsOrigin = (o) => git(o, 'for-each-ref', '--format=%(refname) %(objectname)');

// ── TK1 — khoá tắt: như bản trước ─────────────────────────────────────────────────────────────────────────────────────
ca('TK1', (ok) => {
  const ketQua = {};
  for (const [ten, khoa] of [['vang', null], ['false', false]]) {
    const { k } = khoMoi({ khoa });
    vat(k);
    hoSo(k, 's', { status: 'verified', verdict: 'PASS' });
    const truoc = wtList(k);
    const m = moc(k);
    ok(m.ma === 0 && m.out === '' && m.err === '', `${ten}: móc phải thoát 0 và im, nhận ${m.ma} «${m.out}${m.err}»`);
    ok(wtList(k) === truoc, `${ten}: worktree đổi`);
    ok(soChay(k) === null, `${ten}: sổ chạy không được tồn tại`);
    ketQua[ten] = m.ma === 0 && m.out === '' && m.err === '' ? 'im' : 'khong-im';
  }
  // pr-san-sang ở cây so với bản ở gốc vòng — cùng kho mẫu dựng lại từ đầu (ngày commit cố định nên sha trùng).
  const mb = (() => {
    for (const ref of ['origin/main', 'main']) {
      const r = spawnSync('git', ['merge-base', 'HEAD', ref], { cwd: CAY, encoding: 'utf8' });
      if (r.status === 0) return r.stdout.trim();
    }
    return null;
  })();
  ok(mb, 'không tìm được merge-base của cây với nhánh chính');
  const gocVong = tam('tkd-goc-');
  execFileSync('sh', ['-c', `git -C "${CAY}" archive ${mb} plugins | tar -x -C "${gocVong}"`]);
  const nhatKy = (lenhPss) => {
    const { k, origin } = khoMoi({ khoa: null });
    vat(k);
    hoSo(k, 's', { status: 'verified', verdict: 'PASS' });
    const r = prSanSang(lenhPss, k, 's');
    return { ma: r.status, refs: refsOrigin(origin), gh: r.gh, err: r.stderr };
  };
  const a = nhatKy(PSS);
  const b = nhatKy(path.join(gocVong, 'plugins', 'feature-loop', 'scripts', 'pr-san-sang.mjs'));
  const giong = a.ma === 0 && a.ma === b.ma && a.refs === b.refs && a.gh === b.gh && a.refs.includes('refs/heads/viec');
  ok(giong, `pr-san-sang khác bản gốc vòng: cây ${JSON.stringify(a)} · gốc ${JSON.stringify(b)}`);
  const t = khoMoi({ khoa: true });
  vat(t.k);
  hoSo(t.k, 's', { status: 'verified', verdict: 'PASS' });
  moc(t.k);
  const so = soChay(t.k);
  ok(so && so.length === 1, `đối chứng true: sổ phải có đúng 1 dòng, nhận ${so ? so.length : 'không có sổ'}`);
  console.log(`TK1 vang ${ketQua.vang} · false ${ketQua.false} · worktree 0 · so 0 · pr-san-sang ${giong ? 'giong-goc' : 'khac-goc'} · true so ${so ? so.length : 0}`);
});

// ── TK2 — bằng chứng cũ: chặn và gọi tên ─────────────────────────────────────────────────────────────────────────────
ca('TK2', (ok) => {
  const { k } = khoMoi();
  vat(k);
  hoSo(k, 'ho-so-cu', { status: DA_KY, verdict: 'PASS', ky: KY });
  vat(k, 'src/a.ts', 'doi sau ky\n');
  const m = moc(k);
  ok(m.ma === 2, `vế đỏ phải thoát 2, nhận ${m.ma}: ${m.chu}`);
  ok(m.err.startsWith('lưới trước khi đẩy: CHẶN'), `stderr phải mở bằng dòng chặn: «${m.err.split('\n')[0]}»`);
  const dong = m.err.split('\n').find((d) => d.includes('evidence is stale'));
  ok(dong && dong.includes('[ho-so-cu]'), 'thiếu dòng lưới evidence is stale mang tên hồ sơ');
  git(k, 'revert', '--no-edit', 'HEAD');
  const h = moc(k);
  ok(h.ma === 0, `vế hoàn lại phải thoát 0, nhận ${h.ma}: ${h.chu}`);
  console.log(`TK2 cu thoat ${m.ma} · goi ten ho-so-cu · dong stale ${dong ? 'co' : 'khong'} · hoan lai thoat ${h.ma}`);
});

// ── TK3 — lớp chưa kê cũng chặn ──────────────────────────────────────────────────────────────────────────────────────
// Báo cáo qua được bộ kiểm lại bằng chứng (vế «sửa» của ca recheck): khối bằng chứng đủ trường + dòng run-log khớp run_id.
function baoCaoLanh(k, slug) {
  const vc = git(k, 'rev-parse', 'HEAD~1');
  ghi(k, `_acceptance/${slug}/evidence-report.md`, BAO_CAO_LANH(vc));
  ghi(k, `_acceptance/${slug}/evals.yaml`, `schema_version: 1\nfeature_slug: ${slug}\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: config:executors.test.unit\n    expected: exit 0\n`);
  ghi(k, `_acceptance/${slug}/run-log.jsonl`, `${JSON.stringify({ run_id: 'tkd-r1-e1', cmd: 'node -e 0', exit: 0 })}\n`);
}
const BAO_CAO_LANH = (vc) =>
  `---\nverdict: PASS\nverified_commit: ${vc}\nhuman_signoff: \n---\n\n# Evidence Report: s\n\n| Eval | Criterion | Executor | Verdict |\n|---|---|---|---|\n| E1 | AC-1 | test | PASS |\n\n## Evidence\n\n- eval: E1\n  run_id: tkd-r1-e1\n  exit_code: 0\n  baseline: red\n  verifier: config:executors.test.unit\n  verified_at: 2026-12-01T00:00:00Z\n  output: |\n    ok\n\n## Known limits\n\n## Ngoài hợp đồng\n`;
ca('TK3', (ok) => {
  const ket = {};
  let sua = 0;
  const xet = (ten, dung, chuaSua) => {
    const { k } = dung();
    const m = moc(k);
    const { d, base } = cayGop(k);
    const luoiCi = dauViolation(chayLuoi(d, base, [], { PRE_MERGE_BASE: base, ...(ten === 'recheck' ? {} : {}) }).stdout);
    // Ca recheck: lưới chỉ in dòng kiểm lại SAU khi ký (chữ ký trống thì lưới bỏ qua luật ấy) — so với dòng CI in ngay sau ký.
    let mong = luoiCi.filter((x) => !x.includes('Gate 2 pending'));
    if (ten === 'recheck') {
      const f = path.join(d, '_acceptance', 's', 'evidence-report.md');
      fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/^human_signoff: *$/m, `human_signoff: ${KY}`));
      git(d, 'commit', '-qam', 'ky');
      mong = dauViolation(chayLuoi(d, base).stdout).filter((x) => x.includes('re-check'));
    }
    ok(m.ma === 2, `${ten}: phải thoát 2, nhận ${m.ma}: ${m.chu}`);
    ok(mong.length > 0, `${ten}: lưới chạy trực tiếp không in dòng nào để so`);
    for (const x of mong) ok(m.err.includes(x), `${ten}: stderr thiếu dòng lưới «${x}»`);
    ket[ten] = m.ma;
    chuaSua(k);
    const s = moc(k);
    ok(s.ma === 0, `${ten}: sửa xong phải thoát 0, nhận ${s.ma}: ${s.chu}`);
    if (s.ma === 0) sua += 1;
  };
  xet(
    'recheck',
    () => {
      const r = khoMoi({ recheck: 'strict' });
      vat(r.k);
      hoSo(r.k, 's', { status: 'verified', verdict: 'PASS' });
      return r;
    },
    (k) => {
      baoCaoLanh(k, 's');
      commit(k, 'bao cao lanh');
    },
  );
  xet(
    'approved_by',
    () => {
      const r = khoMoi();
      vat(r.k);
      hoSo(r.k, 's', { status: 'implemented', approvedBy: '' });
      return r;
    },
    (k) => hoSo(k, 's', { status: 'implemented' }),
  );
  xet(
    'thieu-ho-so',
    () => {
      const r = khoMoi();
      vat(r.k, 'src/c.ts');
      return r;
    },
    (k) => {
      git(k, 'rm', '-q', 'src/c.ts');
      ghi(k, 'docs/c.md', 'ghi chu\n');
      commit(k, 'khai T1 dung');
    },
  );
  xet(
    'config',
    () => {
      const r = khoMoi();
      ghi(r.k, '_acceptance/config.yaml', `${CFG()}   le_ba_cach: 1\n`);
      commit(r.k, 'cau hinh sai khuon');
      return r;
    },
    (k) => {
      ghi(k, '_acceptance/config.yaml', CFG());
      commit(k, 'cau hinh dung khuon');
    },
  );
  console.log(`TK3 recheck ${ket.recheck} · approved_by ${ket.approved_by} · thieu-ho-so ${ket['thieu-ho-so']} · config ${ket.config} · sua ${sua}/4 thoat 0`);
});

// ── TK4 — dở theo thiết kế: in ra mà đi ──────────────────────────────────────────────────────────────────────────────
// TK4 cần import động bảng lớp từ lõi nên chạy ở cuối tệp (khung `ca` đồng bộ).
async function tk4(ok) {
  const ket = [];
  const di = (ten, dung, lop) => {
    const { k } = dung();
    const m = moc(k);
    ok(m.ma === 0, `${ten}: phải thoát 0, nhận ${m.ma}: ${m.chu}`);
    const dong = m.chu.split('\n').find((d) => d.includes(`[${lop}]`));
    ok(dong && /\[s\]/.test(dong), `${ten}: thiếu dòng mang lớp ${lop} và tên hồ sơ s: «${m.chu}»`);
    ket.push(`${ten} ${dong ? lop : 'thieu'} ${m.ma}`);
  };
  const dung = (o, vatF = 'src/a.ts') => () => {
    const r = khoMoi();
    vat(r.k, vatF);
    hoSo(r.k, 's', o);
    return r;
  };
  di('chua-bao-cao', dung({ status: 'implemented' }), 'vong-chua-cham');
  di('reject', dung({ status: 'implemented', verdict: 'REJECT' }), 'vong-chua-cham');
  di('cho-ky', dung({ status: 'verified', verdict: 'PASS' }), 'cho-ky');
  di('t3', dung({ status: 'verified', verdict: 'PASS' }, 'core/x.ts'), 'cho-ky-t3');
  // Trộn: B đã ký mà vật đổi sau chữ ký (tránh được) + A chờ ký, bằng chứng mới (dở theo thiết kế).
  const { k } = khoMoi();
  vat(k, 'src/b.ts');
  hoSo(k, 'b', { status: DA_KY, verdict: 'PASS', ky: KY });
  vat(k, 'src/b.ts', 'doi sau ky\n');
  vat(k, 'src/a.ts');
  hoSo(k, 's', { status: 'verified', verdict: 'PASS' });
  const m = moc(k);
  const d = m.err.split('\n');
  const iChan = d.indexOf('chặn:');
  const iDi = d.indexOf('dở theo thiết kế:');
  const iStale = d.findIndex((x) => x.includes('[b]') && x.includes('evidence is stale'));
  const iChoKy = d.findIndex((x) => x.includes('[cho-ky]') && x.includes('[s]'));
  const tach = m.ma === 2 && iChan >= 0 && iDi > iChan && iStale > iChan && iStale < iDi && iChoKy > iDi;
  ok(tach, `trộn: phải thoát 2 và tách nhóm (chặn ${iChan} · stale ${iStale} · dở ${iDi} · chờ ký ${iChoKy}): ${m.err}`);
  // Cùng một hồ sơ chờ ký mà vật đổi sau verified_commit: lưới bỏ qua luật cũ khi chữ ký trống — móc phải soi và chặn.
  const c = khoMoi();
  vat(c.k);
  hoSo(c.k, 's', { status: 'verified', verdict: 'PASS' });
  vat(c.k, 'src/b.ts', 'doi sau cham\n');
  const mc = moc(c.k);
  const dc = mc.err.split('\n');
  const cStale = dc.findIndex((x) => x.includes('[s]') && x.includes('evidence is stale'));
  const cungHoSo = mc.ma === 2 && cStale > dc.indexOf('chặn:') && dc.indexOf('chặn:') >= 0 && (dc.indexOf('dở theo thiết kế:') < 0 || cStale < dc.indexOf('dở theo thiết kế:'));
  ok(cungHoSo, `cùng hồ sơ chờ ký + cũ: phải thoát 2, dòng stale dưới «chặn»: ${mc.ma} ${mc.err}`);
  // Mẫu dòng của bảng phải có nguyên văn trong lưới của cây (đổi chữ ở lưới mà quên bảng thì đỏ ở đây).
  const { LOP_DO_THEO_THIET_KE } = await import(LOI);
  const src = fs.readFileSync(LUOI, 'utf8');
  const mau = [...new Set(LOP_DO_THEO_THIET_KE.flatMap((h) => h.mau))];
  const coMau = mau.filter((x) => src.includes(x)).length;
  ok(coMau === mau.length, `mẫu vắng trong lưới: ${mau.filter((x) => !src.includes(x)).join(' | ')}`);
  const lyDo = LOP_DO_THEO_THIET_KE.filter((h) => h.ly_do);
  ok(lyDo.every((h) => src.includes(h.ly_do)), 'lý do hàng t3 không có trong lưới');
  console.log(`TK4 ${ket.join(' · ')} · tron ${m.ma} ${tach ? 'tach-nhom' : 'khong-tach'}`);
  console.log(`TK4 cung-ho-so cho-ky+stale ${mc.ma} · mau ${coMau}/${mau.length} co trong luoi`);
}

// ── TK5 — trùng CI trên cây gộp ──────────────────────────────────────────────────────────────────────────────────────
ca('TK5', (ok) => {
  const { k } = khoMoi();
  vat(k);
  hoSo(k, 's', { status: DA_KY, verdict: 'PASS', ky: KY });
  // Nhánh chính tiến một commit vật → bằng chứng của s cũ CHỈ trên cây gộp.
  git(k, 'checkout', '-q', 'main');
  vat(k, 'src/b.ts', 'nhanh chinh tien\n');
  git(k, 'push', '-q', 'origin', 'main');
  git(k, 'checkout', '-q', 'viec');
  const m = moc(k);
  // Hồ sơ luoi-sau-chu-ky-chan-oan: ca này là NM8 — móc nay cho đi với nhãn [da-ky-cho-ghim-lai], dòng nằm ở thông điệp đi.
  // Gỡ nhãn lớp rồi so: ý đo (tập dòng của móc = tập dòng CI) không đổi.
  const tuMoc = new Set(dauViolation(m.chu.replace(/^(\s*)\[[\w-]+\] (?=VIOLATION \[)/gm, '$1')));
  git(k, 'fetch', '-q', 'origin');
  const { d, base } = cayGop(k);
  const ci = new Set([...dauViolation(chayLuoi(d, base).stdout), ...dauViolation(chayLuoi(d, base, ['--base', base], {}).stdout)]);
  const bang = tuMoc.size === ci.size && [...ci].every((x) => tuMoc.has(x));
  ok(tuMoc.size >= 1, 'móc không in dòng VIOLATION nào');
  ok(bang, `tập dòng của móc khác CI: móc ${[...tuMoc].join(' | ')} · ci ${[...ci].join(' | ')}`);
  const nh = path.join(tam('tkd-nh-'), 'n');
  git(path.dirname(nh), 'clone', '-q', '-b', 'viec', k, nh);
  const nhanh = new Set(dauViolation(chayLuoi(nh, base).stdout));
  const khac = [...ci].some((x) => !nhanh.has(x));
  const staleGop = [...ci].some((x) => x.includes('evidence is stale')) && ![...nhanh].some((x) => x.includes('evidence is stale'));
  ok(khac && staleGop, `cây nhánh phải cho tập khác và thiếu dòng hoá cũ: ${[...nhanh].join(' | ')}`);
  console.log(`TK5 moc ${bang ? '=' : '!='} ci (${tuMoc.size} dong) · nhanh ${khac ? 'khac' : 'giong'} ci · stale ${staleGop ? 'chi tren gop' : 'khong tach'}`);
});

// ── TK6 — mã thoát là của lưới ───────────────────────────────────────────────────────────────────────────────────────
ca('TK6', (ok) => {
  const { k } = khoMoi();
  const ghiLai = path.join(tam('tkd-l6-'), 'goi.txt');
  ghi(
    k,
    'plugins/acceptance-gate/scripts/pre-merge-check.sh',
    `#!/usr/bin/env bash\nprintf '%s\\n%s\\n' "$0" "$(ps -o args= -p $PPID)" > "$LUOI_GIA_GHI"\ncase "$LUOI_GIA_CHE" in\n  a) echo "VIOLATION [s]: verdict PASS but human_signoff is empty (Gate 2 pending)"; exit 1 ;;\n  b) exit 1 ;;\n  c) echo "VIOLATION [s]: dong la"; exit 0 ;;\nesac\n`,
  );
  vat(k);
  hoSo(k, 's', { status: 'verified', verdict: 'PASS' });
  const chay = (che) => moc(k, { env: { LUOI_GIA_CHE: che, LUOI_GIA_GHI: ghiLai, TRUOC_KHI_DAY_AG_ROOT: '' } });
  const a = chay('a');
  ok(a.ma === 0, `(a) phải thoát 0, nhận ${a.ma}: ${a.chu}`);
  const b = chay('b');
  const bDoc = b.err.includes('lưới đỏ mà không đọc được dòng vi phạm');
  ok(b.ma === 2 && bDoc, `(b) phải thoát 2 «không đọc được», nhận ${b.ma}: ${b.chu}`);
  const c = chay('c');
  const cCanh = c.chu.includes('lưới thoát 0');
  ok(c.ma === 0 && cCanh, `(c) phải thoát 0 kèm cảnh báo, nhận ${c.ma}: ${c.chu}`);
  const [s0, cha] = fs.readFileSync(ghiLai, 'utf8').split('\n');
  // Cha đọc bằng dòng lệnh (ps -o args), không bằng tên: trên Linux node đặt tên luồng chính là «MainThread», nên
  // `comm` không nói được cha là node (CI đỏ r1). Cha là node chạy chính lõi ⇔ lệnh đầu là node và có truoc-khi-day.mjs;
  // gọi qua `sh -c` thì cha là sh, dòng lệnh không có tên lõi.
  const lenhCha = cha.trim().split(/\s+/);
  const tt = s0.endsWith('plugins/acceptance-gate/scripts/pre-merge-check.sh')
    && /node/.test(path.basename(lenhCha[0] || '')) && lenhCha.some((x) => x.endsWith('truoc-khi-day.mjs'));
  ok(tt, `lưới phải được node gọi trực tiếp: $0=${s0} cha=${cha}`);
  console.log(`TK6 a ${a.ma} · b ${b.ma} ${bDoc ? 'khong-doc-duoc' : '?'} · c ${c.ma} ${cCanh ? 'canh-bao' : '?'} · ${tt ? 'goi-truc-tiep' : 'goi-qua-shell'}`);
});

// ── TK7 — không chạy được: một dòng, đẩy đi ──────────────────────────────────────────────────────────────────────────
ca('TK7', (ok) => {
  const ket = [];
  let motDong = true;
  let sach = true;
  const xet = (ten, k, tuKhoa, env = {}) => {
    const truoc = wtList(k);
    const m = moc(k, { env });
    const dong = m.chu.split('\n').filter(Boolean);
    const dung = m.ma === 0 && dong.length === 1 && dong[0].startsWith('lưới trước khi đẩy không chạy:') && dong[0].includes(tuKhoa);
    ok(dung, `${ten}: phải thoát 0, đúng một dòng «không chạy» chứa «${tuKhoa}», nhận ${m.ma}: ${m.chu}`);
    if (dong.length !== 1) motDong = false;
    const so = soChay(k);
    ok(so && so[so.length - 1].ket_qua === 'khong-chay', `${ten}: sổ dòng cuối phải khong-chay`);
    if (wtList(k) !== truoc) sach = false;
    ket.push(`${ten} ${m.ma}`);
  };
  const x = khoMoi();
  vat(x.k, 'src/a.ts', 'nhanh viec\n');
  git(x.k, 'checkout', '-q', 'main');
  vat(x.k, 'src/a.ts', 'nhanh chinh\n');
  git(x.k, 'push', '-q', 'origin', 'main');
  git(x.k, 'checkout', '-q', 'viec');
  xet('xung-dot', x.k, 'xung đột');
  const n = khoMoi({ origin: false });
  vat(n.k);
  xet('khong-nhanh-chinh', n.k, 'nhánh chính');
  const t = khoMoi();
  git(t.k, 'checkout', '-q', 'main');
  xet('tren-nhanh-chinh', t.k, 'đang đứng trên');
  const l = khoMoi();
  vat(l.k, 'docs/a.md');
  xet('khong-luoi', l.k, 'không tìm được lưới', { TRUOC_KHI_DAY_AG_ROOT: tam('tkd-rong-') });
  ok(sach, 'còn worktree tạm sau khi xong');
  console.log(`TK7 ${ket.join(' · ')} · ${motDong ? 'moi ca 1 dong' : 'co ca nhieu dong'} · ${sach ? 'worktree sach' : 'worktree ban'}`);
});

// ── TK8 — lệnh đẩy của máy ───────────────────────────────────────────────────────────────────────────────────────────
ca('TK8', (ok) => {
  const ket = {};
  const dung = (statusVong, coCu) => {
    const r = khoMoi();
    if (coCu) {
      vat(r.k, 'src/b.ts');
      hoSo(r.k, 'ho-so-cu', { status: DA_KY, verdict: 'PASS', ky: KY });
      vat(r.k, 'src/b.ts', 'doi sau ky\n');
    }
    vat(r.k);
    if (statusVong === 'verified') hoSo(r.k, 'v', { status: 'verified', verdict: 'PASS' });
    else hoSo(r.k, 'v', { status: statusVong });
    return r;
  };
  const coNhanh = (o) => refsOrigin(o).includes('refs/heads/viec');
  for (const [loi, statusVong, them] of [['cong2', 'verified', []], ['cuoi-s3', 'approved', ['--cuoi-s3']]]) {
    const { k, origin } = dung(statusVong, true);
    const r = prSanSang(PSS, k, 'v', them);
    ok(r.status === 2, `${loi}: phải thoát 2, nhận ${r.status}: ${r.stderr}`);
    ok(!coNhanh(origin), `${loi}: không được đẩy`);
    ok(!/^pr /m.test(r.gh), `${loi}: không được gọi gh pr: ${r.gh}`);
    ok(r.stderr.includes('ho-so-cu'), `${loi}: chữ phải gọi tên hồ sơ cũ: ${r.stderr}`);
    ket[loi] = r.status;
    const dc = dung(statusVong, false);
    const s = prSanSang(PSS, dc.k, 'v', them);
    const mong = loi === 'cong2' ? /pr create --draft[\s\S]*pr ready/ : /pr create --draft/;
    ok(s.status === 0 && coNhanh(dc.origin) && mong.test(s.gh), `${loi} đối chứng: phải đẩy và mở PR như bản trước, nhận ${s.status}: ${s.stderr} · gh ${s.gh}`);
    ket[`dc-${loi}`] = s.status === 0 && coNhanh(dc.origin);
  }
  console.log(`TK8 cong2 thoat ${ket.cong2} · cuoi-s3 thoat ${ket['cuoi-s3']} · day 0 · gh-pr 0 · goi ten ho-so-cu · doi-chung cong2 ${ket['dc-cong2'] ? 'day ready' : 'hong'} · doi-chung cuoi-s3 ${ket['dc-cuoi-s3'] ? 'day draft' : 'hong'}`);
});

// ── TK9 — sổ chạy ────────────────────────────────────────────────────────────────────────────────────────────────────
ca('TK9', (ok) => {
  const { goc, k } = khoMoi();
  vat(k);
  hoSo(k, 's', { status: DA_KY, verdict: 'PASS', ky: KY });
  vat(k, 'src/a.ts', 'doi sau ky\n');
  const m1 = moc(k);
  git(k, 'revert', '--no-edit', 'HEAD');
  git(k, 'branch', 'viec2');
  const wt = path.join(goc, 'wt');
  git(k, 'worktree', 'add', '-q', wt, 'viec2');
  // Một commit mới lên nhánh chính của remote từ một bản clone khác — lần sau phải thấy nó trong base_sha.
  const khac = path.join(goc, 'khac');
  git(goc, 'clone', '-q', 'o.git', 'khac');
  vat(khac, 'docs/moi.md');
  git(khac, 'push', '-q', 'origin', 'HEAD:main');
  const moi = git(khac, 'rev-parse', 'HEAD');
  const m2 = moc(wt);
  const m3 = moc(k, { env: { TRUOC_KHI_DAY_AG_ROOT: tam('tkd-rong-') } });
  const so = soChay(k) ?? [];
  ok(so.length === 3, `sổ phải có 3 dòng, nhận ${so.length}`);
  const thuTu = so.map((x) => x.ket_qua).join(' ');
  ok(thuTu === 'chan di khong-chay', `thứ tự ket_qua: ${thuTu} (móc ${m1.ma}/${m2.ma}/${m3.ma})`);
  const KHOA = ['sha', 'base_sha', 'fetch', 'ket_qua', 'lop', 'chan_boi', 'giay'];
  const du = so.every((x) => KHOA.every((kk) => kk in x) && typeof x.giay === 'number' && x.giay >= 0 && ['ok', 'loi'].includes(x.fetch));
  ok(du, `thiếu khoá: ${JSON.stringify(so)}`);
  const rieng = path.join(soDir(k), 'worktrees');
  const cungTep = !fs.readdirSync(rieng).some((d) => fs.existsSync(path.join(rieng, d, 'truoc-khi-day.jsonl')));
  ok(cungTep, 'có sổ chạy trong thư mục .git riêng của worktree');
  const khop = so[0]?.chan_boi?.length > 0 && so[0].chan_boi.every((x) => m1.err.includes(x)) && so[0].chan_boi.some((x) => x.includes('evidence is stale'));
  ok(khop, `chan_boi phải là dòng đầu nguyên văn của khối chặn: ${JSON.stringify(so[0]?.chan_boi)}`);
  const fetchMoi = so[1]?.base_sha === moi && so[1]?.fetch === 'ok';
  ok(fetchMoi, `lần sau phải fetch thấy commit mới ${moi.slice(0, 7)}: base_sha ${so[1]?.base_sha?.slice(0, 7)} fetch ${so[1]?.fetch}`);
  console.log(`TK9 ${so.length} dong · ${thuTu} · worktree ${cungTep ? 'cung tep' : 'tep rieng'} · khoa ${du ? 'du' : 'thieu'} · chan_boi ${khop ? 'khop' : 'lech'} · fetch ${fetchMoi ? 'thay commit moi' : 'khong thay'}`);
});

// ── TK10 — móc phiên ─────────────────────────────────────────────────────────────────────────────────────────────────
ca('TK10', (ok) => {
  const cfg = JSON.parse(fs.readFileSync(HOOKS, 'utf8'));
  const muc = (cfg.hooks?.PreToolUse ?? []).find((x) => x.matcher === 'Bash');
  ok(muc, 'hooks.json thiếu mục PreToolUse matcher Bash');
  const h = muc?.hooks?.[0] ?? {};
  ok(typeof h.timeout === 'number' && h.timeout >= 600, `timeout phải ≥ 600, nhận ${h.timeout}`);
  const { k } = khoMoi();
  vat(k, 'docs/a.md');
  const dem = () => (soChay(k) ?? []).length;
  const chay = (lenh) => {
    spawnSync('sh', ['-c', h.command], { input: JSON.stringify({ tool_input: { command: lenh }, cwd: k }), encoding: 'utf8', env: { ...process.env, CLAUDE_PLUGIN_ROOT: path.join(CAY, 'plugins', 'feature-loop'), TRUOC_KHI_DAY_AG_ROOT: AG } });
    return dem();
  };
  const st = chay('git status');
  const lg = chay('git log --grep push') - st;
  const xoa = chay('git push --delete origin cu') - st - lg;
  const day = chay('git push origin HEAD') - st - lg - xoa;
  ok(st === 0 && lg === 0 && xoa === 0, `lệnh không phải đẩy không được gọi lõi: status ${st} · log ${lg} · delete ${xoa}`);
  ok(day === 1, `git push phải gọi lõi đúng một lần, nhận ${day}`);
  console.log(`TK10 status ${st} · log-grep ${lg} · push ${day} · matcher ${muc ? 'Bash' : 'thieu'} · timeout ${h.timeout >= 600 ? '>=600' : String(h.timeout)}`);
});

if (!CHON || CHON.has('TK4')) {
  const hong = [];
  try {
    await tk4((dk, msg) => {
      if (!dk) hong.push(msg);
    });
  } catch (e) {
    hong.push(`ném lỗi: ${e.stack || e.message}`);
  }
  for (const h of hong) console.log(`    ✗ ${h}`);
  if (hong.length) {
    CA_DO += 1;
    console.log('  FAIL: [TK4]');
  } else console.log('  PASS: [TK4]');
}
console.log(CA_DO ? `Results: truoc-khi-day ${CA_DO} ca do` : 'Results: truoc-khi-day xanh');
process.exit(CA_DO ? 1 : 0);
