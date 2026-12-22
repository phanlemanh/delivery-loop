// duong-nen-doc-lai.test.mjs — hồ sơ duong-nen-mot-lan-cho-mot-commit (hàng NV2, mã B4a · B4b).
// Tên ca = tên tiêu chí: «AC-<n> …». Lọc một ca bằng DL_CA=AC-<n> (rang/chay.sh của hồ sơ ghim dòng PASS).
//
// Mọi tệp nền ở đây do CHÍNH plugins/feature-loop/scripts/duong-nen.mjs ghi trên kho thử do mã sinh
// (dungKho() của duong-nen-fixture.mjs) — không tệp nào viết tay theo khuôn bên đọc. Số lệnh bộ test đã
// chạy đếm bằng tệp dấu NGOÀI cây (`$NEN_DAU/thu-tu.log`, mỗi lệnh hai dòng start/end). Mục đọc lại của
// AC-3 c1/c2/d là mục do lần nền thật ghi, rồi đổi đúng MỘT trường — phá vật trong bản sao, không dựng
// mục tay. Bản «trước vòng» lấy bằng `git archive v3.4.0` (thẻ phát hành), không chép tay.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { KIT, DUONG_NEN, CONFIG_LANH, dungKho, dungCache, chayNen, tamDir, donDep } from './duong-nen-fixture.mjs';

const GC = path.join(KIT, 'plugins/acceptance-gate/scripts', 'gate-card.js');
// Trạng thái «đã có chữ ký người» rút từ MỘT nguồn của lib, không gõ tay chuỗi (ca RT13 — tệp ca không phải bộ đọc trạng thái ký).
const DA_KY = createRequire(import.meta.url)(path.join(KIT, 'plugins/acceptance-gate/lib', 'workspace-record.cjs')).DA_THONG_CONG_2[0];
const SRC_GC = readFileSync(GC, 'utf8');
const CHON = process.env.DL_CA || '';
let passed = 0, failed = 0;
const die = m => { throw new Error(m); };
async function check(ten, f) {
  if (CHON && !ten.startsWith(`${CHON} `)) return;
  try { await f(); passed += 1; console.log(`  PASS: ${ten}`); } catch (e) { failed += 1; console.log(`  FAIL: ${ten}\n    ${e.message}`); }
}

const CACHE = dungCache();
const CONFIG_BAT = `${CONFIG_LANH}  duong_nen_doc_lai: true\n`;
const LAB = 'Nền hạ tầng (máy kiểm trước khi vòng viết gì)';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hang = ten => { const m = SRC_GC.match(new RegExp(`const ${ten} = '([^']+)';`)); return m ? m[1] : die(`gate-card.js thieu hang ${ten}`); };
const NEN_VANG = hang('NEN_VANG_FLAG');

const git = (d, ...a) => execFileSync('git', ['-C', d, ...a], { encoding: 'utf8' }).trim();
const soDau = kho => { const f = path.join(kho.dau, 'thu-tu.log'); return existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter(Boolean).length : 0; };
const mucDir = dir => path.join(path.resolve(dir, git(dir, 'rev-parse', '--git-common-dir')), 'duong-nen');
const cacMuc = dir => (existsSync(mucDir(dir)) ? readdirSync(mucDir(dir)).filter(f => f.endsWith('.json')) : []);
const tepMuc = dir => { const ds = cacMuc(dir); if (ds.length !== 1) die(`can dung 1 muc doc lai, co ${ds.length}: ${ds.join(', ')}`); return path.join(mucDir(dir), ds[0]); };
const fm = (tep, k) => { const m = String(tep || '').match(new RegExp(`^${k}: (.*)$`, 'm')); return m ? m[1] : null; };
const mucDo = tep => { const d = String(tep).split('\n'); const i = d.indexOf('## Dòng đỏ'); if (i < 0) return []; const sau = d.slice(i + 1); const j = sau.findIndex(l => /^#{1,6}\s/.test(l)); return (j < 0 ? sau : sau.slice(0, j)).filter(l => l.startsWith('- ')).map(l => l.slice(2)).filter(l => l !== 'không có'); };
const ghi = (dir, rel, noi) => { mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); writeFileSync(path.join(dir, rel), noi); };
const ngu = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const chayXanh = (kho, o) => { const r = chayNen(kho, { cache: CACHE, ...o }); if (r.code !== 0 || !r.tep) die(`nen phai xanh, ma ${r.code}: ${r.stderr.slice(-300)}`); return r; };

// Hồ sơ đủ khuôn để thẻ Cổng 1 vẽ được (contract + evals của slug).
const hoSo1 = (dir, slug) => {
  ghi(dir, `_acceptance/${slug}/contract.md`, `---\nschema_version: 1\nfeature: F\nslug: ${slug}\nrisk_tier: T2\nsurfaces: [cli]\nstatus: draft\n---\n\n## Criteria\n\n- AC-1: Given a, When b, Then c.\n\n## Coverage\n\n- trục A [thước CE: x].\n\n## Out of scope\n\n- x.\n`);
  ghi(dir, `_acceptance/${slug}/evals.yaml`, 'evals:\n  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: config:executors.test.a\n    expected: xanh\n');
};
// Hồ sơ ở Cổng Bằng chứng: hợp đồng `status`, báo cáo PASS (khuôn như ntr-the-canh-gay.test.mjs).
const hoSo2 = (dir, slug, status) => {
  const ky = status === DA_KY ? 'Phan Le Manh 2026-12-01' : '';
  ghi(dir, `_acceptance/${slug}/contract.md`, `---\nschema_version: 1\nfeature: Tinh nang mau\nslug: ${slug}\nrisk_tier: T2\nsurfaces: [cli]\nstatus: ${status}\napproved_by: T\napproved_at: 2026-11-30T00:00:00Z\n---\n\n## Criteria\n\n- AC-1: Given a, When b, Then c.\n`);
  ghi(dir, `_acceptance/${slug}/evals.yaml`, `schema_version: 1\nfeature_slug: ${slug}\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: config:executors.test.a\n    expected: x\n`);
  ghi(dir, `_acceptance/${slug}/evidence-report.md`, `---\nschema_version: 2\nfeature_slug: ${slug}\nverdict: PASS\nreason:\nverified_by: fresh-context verification subagent\nenforcement_mode: strict\nbypass_used: false\nverified_commit: ${'a'.repeat(40)}\nhuman_signoff: ${ky}\n---\n\n# Evidence Report: ${slug}\n\n| Eval | Criterion | Executor | Verdict |\n|---|---|---|---|\n| E1 | AC-1 | test | PASS |\n\n## Evidence\n\n- eval: E1\n  run_id: run-e1-1\n  exit_code: 0\n  verifier: config:executors.test.a\n  verified_at: 2026-12-01T10:00:00Z\n\n## Known limits\n\n## Ngoài hợp đồng\n\n## Iterations\n\nRound 1: xanh.\n`);
  ghi(dir, `_acceptance/${slug}/run-log.jsonl`, '');
};
const the = (dir, slug, gc = GC) => {
  const r = spawnSync(process.execPath, [gc, '--root', dir, '--slug', slug], { encoding: 'utf8' });
  if (r.status !== 0) die(`gate-card thoat ${r.status}: ${(r.stderr || '').slice(0, 300)}`);
  return r.stdout.replace(/\x1b\[[0-9;]*m/g, '');
};
const extract = (dir, slug) => JSON.parse(spawnSync(process.execPath, [GC, '--root', dir, '--slug', slug, '--gate', '1', '--extract'], { encoding: 'utf8' }).stdout);
const khoiNen = h => { const i = h.indexOf(LAB); return i < 0 ? null : h.slice(i, h.indexOf('</div></div>', i)); };
// Bộ test chờ tệp mở khoá ngoài cây — nền đứng giữa chừng cho tới khi ca cho đi.
const CHO_MO = 'while [ ! -f "$NEN_DAU/mo" ]; do sleep 0.1; done\n';
function chayNenNen(kho, slug) {
  const p = spawn(process.execPath, [DUONG_NEN, '--root', kho.dir, '--slug', slug, '--ag-root', path.join(KIT, 'plugins/acceptance-gate'), '--cache-root', CACHE],
    { env: { ...process.env, NEN_DAU: kho.dau }, stdio: ['ignore', 'pipe', 'pipe'] });
  const xong = new Promise(res => p.on('close', code => res(code)));
  return { xong, mo: () => writeFileSync(path.join(kho.dau, 'mo'), '') };
}
const choTepNen = (dir, slug, giay = 20) => {
  const f = path.join(dir, '_acceptance', slug, 'duong-nen.md');
  for (let i = 0; i < giay * 10; i += 1) { if (existsSync(f)) { const t = readFileSync(f, 'utf8'); if (t.includes('\n---')) return t; } ngu(100); }
  return die('chưa có tệp nền khi nền đang chạy');
};
let banCu = null;
const goc340 = () => {
  if (banCu) return banCu;
  const d = tamDir('dl-v340-');
  const r = spawnSync('bash', ['-c', 'git -C "$1" archive v3.4.0 plugins/feature-loop/scripts plugins/acceptance-gate | tar -x -C "$2"', '_', KIT, d], { encoding: 'utf8' });
  if (r.status !== 0) die(`khong rut duoc ban v3.4.0: ${(r.stderr || '').slice(0, 200)}`);
  banCu = d; return d;
};

await check('AC-1 lần nền hai cùng commit, cây chỉ có tệp của chính vòng → đọc lại, không lệnh bộ test nào chạy', () => {
  const kho = dungKho({ config: CONFIG_BAT });
  const r1 = chayXanh(kho, { slug: 'a' });
  if (soDau(kho) !== 4) die(`lan nen dau phai them 4 dong dau, co ${soDau(kho)}`);
  const at1 = fm(r1.tep, 'at');
  ghi(kho.dir, 'docs/superpowers/specs/2026-12-02-a-design.md', '# thiet ke\n');
  ghi(kho.dir, '_acceptance/a/contract.md', '---\nslug: a\n---\n');
  const r2 = chayXanh(kho, { slug: 'a' });
  if (soDau(kho) !== 4) die(`lần nền hai vẫn chạy bộ test (dau ${soDau(kho)})`);
  if (fm(r2.tep, 'suite') !== 'xanh') die(`suite: ${fm(r2.tep, 'suite')}`);
  if (fm(r2.tep, 'doc_lai') !== `${at1} · a`) die(`doc_lai «${fm(r2.tep, 'doc_lai')}» ≠ «${at1} · a»`);
  if (!/^luoi:/m.test(r2.stderr)) die('chan luoi khong chay o lan doc lai');
});

await check('AC-2 worktree thứ hai của cùng bản clone, cùng commit → đọc lại lần của worktree chính', () => {
  const kho = dungKho({ config: CONFIG_BAT });
  const r1 = chayXanh(kho, { slug: 'a' });
  const wt = path.join(tamDir('dl-wt-'), 'w');
  git(kho.dir, 'worktree', 'add', '-q', '--detach', wt, 'HEAD');
  const r2 = chayXanh(kho, { slug: 'b', root: wt });
  if (soDau(kho) !== 4) die(`worktree hai không thấy mục (dau ${soDau(kho)})`);
  if (fm(r2.tep, 'doc_lai') !== `${fm(r1.tep, 'at')} · a`) die(`doc_lai «${fm(r2.tep, 'doc_lai')}»`);
});

await check('AC-3 sáu lý do không dùng lại → bộ test chạy lại, doc_lai khong', () => {
  const doiMuc = (dir, f) => { const p = tepMuc(dir); const j = JSON.parse(readFileSync(p, 'utf8')); writeFileSync(p, typeof f === 'function' ? JSON.stringify(f(j)) : f); };
  const MA_TRAN = [
    ['a khac commit', kho => { writeFileSync(path.join(kho.dir, 'README.md'), 'doi\n'); git(kho.dir, 'commit', '-qam', 'doi'); }, null, null],
    ['b1 README sua', kho => writeFileSync(path.join(kho.dir, 'README.md'), 'sua do\n'), null, 'giu'],
    ['b2 config sua', kho => writeFileSync(path.join(kho.dir, '_acceptance', 'config.yaml'), `${CONFIG_BAT}# sua do\n`), null, 'giu'],
    ['c1 lenh khac', kho => doiMuc(kho.dir, j => ({ ...j, lenh: [['executors.test.a', 'bash khac.sh']] })), /doc-lai: khong dung muc .* — lenh khac/, null],
    ['c2 node khac', kho => doiMuc(kho.dir, j => ({ ...j, node: 'v0.0.0' })), /doc-lai: khong dung muc .* — node khac/, null],
    ['d muc hong', kho => doiMuc(kho.dir, '{hong'), /doc-lai: khong dung muc .* — hong/, null],
  ];
  let dat = 0;
  for (const [ten, pha, stderrRe, giu] of MA_TRAN) {
    const kho = dungKho({ config: CONFIG_BAT });
    chayXanh(kho, { slug: 'a' });
    const truoc = readFileSync(tepMuc(kho.dir), 'utf8');
    pha(kho);
    const r = chayNen(kho, { cache: CACHE, slug: 'a' });
    if (r.code !== 0) die(`hang ${ten}: ma ${r.code}: ${r.stderr.slice(-300)}`);
    if (soDau(kho) !== 8) die(`hang ${ten}: bo test khong chay lai (dau ${soDau(kho)})`);
    if (fm(r.tep, 'doc_lai') !== 'khong') die(`hang ${ten}: doc_lai «${fm(r.tep, 'doc_lai')}»`);
    if (stderrRe && !stderrRe.test(r.stderr)) die(`hang ${ten}: stderr khong neu ly do ${stderrRe}`);
    if (giu && readFileSync(tepMuc(kho.dir), 'utf8') !== truoc) die(`hang ${ten}: cay ban ma muc bi ghi lai`);
    dat += 1;
  }
  if (dat !== MA_TRAN.length) die(`${dat}/${MA_TRAN.length} hàng`);
  console.log(`    ${dat}/${MA_TRAN.length} hàng`);
});

await check('AC-4 không lưu kết quả đỏ hay cây bẩn; --chay-lai buộc chạy và ghi lại mục', () => {
  const khoDo = dungKho({ config: CONFIG_BAT, cuoiB: 'exit 3\n' });
  const d1 = chayNen(khoDo, { cache: CACHE, slug: 'a' });
  if (d1.code !== 1) die(`bo test do phai ma 1, co ${d1.code}`);
  if (cacMuc(khoDo.dir).length) die('đọc lại kết quả đỏ: mục đã được ghi khi bộ test đỏ');
  chayNen(khoDo, { cache: CACHE, slug: 'a' });
  if (soDau(khoDo) !== 8) die(`lan ke sau do khong chay lai (dau ${soDau(khoDo)})`);
  const khoBan = dungKho({ config: CONFIG_BAT, giuaA: 'echo x >> README.md\n' });
  const b1 = chayNen(khoBan, { cache: CACHE, slug: 'a' });
  if (b1.code !== 1) die(`bo test lam ban cay phai ma 1, co ${b1.code}`);
  if (cacMuc(khoBan.dir).length) die('muc duoc ghi khi bo test lam ban cay');
  const kho = dungKho({ config: CONFIG_BAT });
  chayXanh(kho, { slug: 'a' });
  const at1 = JSON.parse(readFileSync(tepMuc(kho.dir), 'utf8')).at;
  ngu(20);
  const r = chayXanh(kho, { slug: 'a', them: ['--chay-lai'] });
  if (soDau(kho) !== 8) die(`--chay-lai khong chay bo test (dau ${soDau(kho)})`);
  if (fm(r.tep, 'doc_lai') !== 'khong') die(`--chay-lai: doc_lai «${fm(r.tep, 'doc_lai')}»`);
  const at2 = JSON.parse(readFileSync(tepMuc(kho.dir), 'utf8')).at;
  if (!(at2 > at1)) die(`muc khong duoc ghi lai: at ${at1} → ${at2}`);
});

await check('AC-5 kho không bật khoá → chạy mỗi lần, không lưu gì, tệp nền bằng từng byte bản v3.4.0', () => {
  const cu = path.join(goc340(), 'plugins/feature-loop/scripts/duong-nen.mjs');
  const kho = dungKho();
  const rc = chayNen(kho, { cache: CACHE, slug: 'a', script: cu });
  if (rc.code !== 0 || !rc.tep) die(`ban v3.4.0 khong ghi tep: ma ${rc.code}: ${rc.stderr.slice(-300)}`);
  const r1 = chayXanh(kho, { slug: 'a' });
  const r2 = chayXanh(kho, { slug: 'a' });
  if (soDau(kho) !== 12) die(`khoá tắt mà đọc lại (dau ${soDau(kho)}, can 12)`);
  if (existsSync(mucDir(kho.dir))) die('khoa tat ma tao thu muc duong-nen trong git common dir');
  const boAt = t => t.split('\n').filter(l => !l.startsWith('at: ')).join('\n');
  for (const [ten, r] of [['lan 1', r1], ['lan 2', r2]]) if (boAt(r.tep) !== boAt(rc.tep)) die(`${ten}: tep nen khac ban v3.4.0:\n--- cu\n${rc.tep}\n--- moi\n${r.tep}`);
});

await check('AC-6 tệp nền có từ lúc bắt đầu, thẻ Cổng Phạm vi ghi «đang đo»; xong thì xanh; mã 2 không ghi tệp', async () => {
  const kho = dungKho({ giuaA: CHO_MO });
  hoSo1(kho.dir, 'demo');
  const n = chayNenNen(kho, 'demo');
  let t;
  try { t = choTepNen(kho.dir, 'demo'); } catch (e) { n.mo(); await n.xong; throw e; }
  for (const k of ['nen', 'cong_cu', 'suite', 'luoi', 'engine']) if (fm(t, k) !== 'dang-do') { n.mo(); await n.xong; die(`tep dang chay: ${k}: ${fm(t, k)}`); }
  const h = the(kho.dir, 'demo');
  const khoi = khoiNen(h);
  n.mo();
  const ma = await n.xong;
  if (!khoi) die('thieu khoi Nen ha tang khi nen dang chay');
  if (!khoi.includes('đang đo')) die('khoi khong ghi «đang đo»');
  if (!khoi.includes(esc(fm(t, 'at')))) die('khoi khong ghi luc bat dau');
  if (!khoi.includes(git(kho.dir, 'rev-parse', '--short=7', 'HEAD'))) die('khoi khong ghi sha ngan');
  if (h.includes(esc(NEN_VANG))) die('the van co co «chua co so lieu nen» khi tep dang do');
  if (ma !== 0) die(`nen xong ma ${ma}`);
  if (!the(kho.dir, 'demo').includes('Nền: <b>xanh</b>')) die('xong roi the khong ghi Nen xanh');
  const k2 = dungKho({ config: 'schema_version: 1\nexecutors:\n  test:\n    a: "bash suite-a.sh"\n' });
  const r2 = chayNen(k2, { cache: CACHE, slug: 'demo' });
  if (r2.code !== 2) die(`thieu suite_keys phai ma 2, co ${r2.code}`);
  if (r2.tep) die('ma 2 ma van ghi tep nen');
});

await check('AC-7 thẻ Cổng Phạm vi ghi dòng đọc lại; tệp nền đời v3.4.0 hiện y như thẻ v3.4.0', () => {
  const kho = dungKho({ config: CONFIG_BAT });
  hoSo1(kho.dir, 'a');
  const r1 = chayXanh(kho, { slug: 'a' });
  const DONG = `bộ kiểm đọc lại từ lần ${fm(r1.tep, 'at')} (a)`;
  if (the(kho.dir, 'a').includes('bộ kiểm đọc lại')) die('lan nen dau (doc_lai khong) ma the co dong doc lai');
  const r2 = chayXanh(kho, { slug: 'a' });
  const h = the(kho.dir, 'a');
  if (!h.includes(esc(DONG))) die(`the thieu dong «${DONG}»`);
  const x = extract(kho.dir, 'a');
  if (x.nen.doc_lai !== fm(r2.tep, 'doc_lai')) die(`--extract nen.doc_lai «${x.nen.doc_lai}» ≠ tep «${fm(r2.tep, 'doc_lai')}»`);
  const cu = goc340();
  const k2 = dungKho();
  hoSo1(k2.dir, 'a');
  const rc = chayNen(k2, { cache: CACHE, slug: 'a', script: path.join(cu, 'plugins/feature-loop/scripts/duong-nen.mjs'), agRoot: path.join(cu, 'plugins/acceptance-gate') });
  if (!rc.tep) die(`ban v3.4.0 khong ghi tep: ${rc.stderr.slice(-200)}`);
  const sau = khoiNen(the(k2.dir, 'a'));
  const truoc = khoiNen(the(k2.dir, 'a', path.join(cu, 'plugins/acceptance-gate/scripts/gate-card.js')));
  if (!sau || !truoc) die(`thieu khoi (sau ${!!sau}, truoc ${!!truoc})`);
  if (sau !== truoc) die(`khoi lech ban v3.4.0:\n  cu: ${truoc.slice(0, 300)}\n  moi: ${sau.slice(0, 300)}`);
});

await check('AC-8 thẻ Cổng Bằng chứng: nền đỏ hay đang đo hiện khối ở hồ sơ chưa ký; xanh, vắng, đã ký thì không', async () => {
  let dat = 0;
  const kiem = (ten, h, coKhoi, chua = []) => {
    const k = khoiNen(h);
    if (!!k !== coKhoi) die(`hang ${ten}: ${coKhoi ? 'thieu' : 'thua'} khoi Nen ha tang`);
    for (const c of chua) if (!k.includes(esc(c))) die(`hang ${ten}: khoi khong in «${c}»`);
    dat += 1;
  };
  {
    const kho = dungKho({ cuoiB: 'exit 3\n' });
    const r = chayNen(kho, { cache: CACHE, slug: 'demo' });
    const do_ = mucDo(r.tep);
    if (fm(r.tep, 'nen') !== 'do' || !do_.length) die('fixture do khong sinh dong do');
    hoSo2(kho.dir, 'demo', 'verified');
    kiem('do·verified', the(kho.dir, 'demo'), true, do_);
    hoSo2(kho.dir, 'demo', DA_KY);
    kiem('do·da-ky', the(kho.dir, 'demo'), false);
  }
  {
    const kho = dungKho({ giuaA: CHO_MO });
    hoSo2(kho.dir, 'demo', 'verified');
    const n = chayNenNen(kho, 'demo');
    let h;
    try { choTepNen(kho.dir, 'demo'); h = the(kho.dir, 'demo'); } finally { n.mo(); await n.xong; }
    kiem('dang-do', h, true, ['đang đo']);
  }
  {
    const kho = dungKho();
    chayXanh(kho, { slug: 'demo' });
    hoSo2(kho.dir, 'demo', 'verified');
    kiem('xanh', the(kho.dir, 'demo'), false);
  }
  {
    const kho = dungKho();
    hoSo2(kho.dir, 'demo', 'verified');
    kiem('vang', the(kho.dir, 'demo'), false);
  }
  if (dat !== 5) die(`${dat}/5 hàng`);
  console.log(`    ${dat}/5 hàng`);
});

donDep();
console.log(`\nResults: ${passed} passed, ${failed} failed (duong-nen-doc-lai)`);
process.exit(failed ? 1 : 0);
