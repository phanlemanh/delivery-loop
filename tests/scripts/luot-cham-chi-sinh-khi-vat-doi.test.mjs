// Ca của hồ sơ luot-cham-chi-sinh-khi-vat-doi (CM<n> = mã ca của evals.yaml; lệnh của hồ sơ:
// _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM<n>).
//
// Kho mẫu và mọi bản sao do mã sinh trong lần chạy (trợ thủ: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/fixture.mjs);
// mọi đường suy từ vị trí tệp này. Mỗi ca «-do» chạy CHÍNH phép đo trên bản sao bị tiêm, SAU khi bản lành xanh trên
// cùng fixture, và ghim thông điệp. Dòng chẩn đoán «CM<n> …» in ra stdout (TAP gắn «# »), rang/chay.sh lọc lại.
//
// Chạy: node --test tests/scripts/luot-cham-chi-sinh-khi-vat-doi.test.mjs · một phần: --test-name-pattern
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const FX = await import(pathToFileURL(path.join(ROOT, '_acceptance', 'luot-cham-chi-sinh-khi-vat-doi', 'rang', 'fixture.mjs')).href);
// Kho giữ tươi của hồ sơ ho-so-da-ky-giu-tuoi (CM11). Mọi top-level await đứng TRƯỚC ca đầu tiên: await giữa tệp làm
// node:test chạy móc dọn của gốc ngay sau loạt ca đầu, xoá thư mục tạm khi các ca sau còn dùng.
const GT = await import(pathToFileURL(path.join(ROOT, 'tests', 'scripts', 'giu-tuoi-fixture.mjs')).href);
const require = createRequire(import.meta.url);
const AG = path.join(ROOT, 'plugins', 'acceptance-gate');
const SK_JS = path.join(AG, 'scripts', 'so-khoa.cjs');
test.after(() => { FX.donTam(); GT.donDep(); });

// Kết quả từng phần của một mã ca, gom vào dòng chẩn đoán ở ca «CM<n> tong».
const KQ = { CM8: {}, CM9: {}, CM11: {} };

// Năm khoá của lớp — đúng tên ở AC-8; thứ tự để in.
const NAM_KHOA = ['feature_loop.repin_retry', 'feature_loop.red_on_base', 'risk_tiers.stale_scope',
  'feature_loop.suites_after_evals', 'feature_loop.cung_luot_khi_vat_khong_doi'];
const LAN_CHINH_SACH = ['lo_trinh.chan', 'feature_loop.repin_parallel_suites', 'feature_loop.route_out_of_contract', 'feature_loop.duong_nen_doc_lai'];
const LAN_NGUOI_QUYET = ['gap_probe', 'gop_khong_chay_lai_ci', 'gop_tha_o_do_san'];

// ── CM8 (AC-8): sổ khoá ba trường, một nguồn giá trị mặc định ─────────────────────────────────────────────────────
const napSo = (agDir) => {
  for (const k of Object.keys(require.cache)) if (k.startsWith(agDir)) delete require.cache[k];
  return require(path.join(agDir, 'scripts', 'so-khoa.cjs'));
};
const kiemCli = (agDir, root) => spawnSync(process.execPath, [path.join(agDir, 'scripts', 'so-khoa.cjs'), '--kiem', '--root', root], { encoding: 'utf8' });

// Phép đo của CM8 kiem trên một bản (cây hay bản sao): trả danh sách sai (rỗng = xanh) và số đếm cho dòng chẩn đoán.
function xetKiem(agDir) {
  const sai = [];
  const kho = FX.dungKhoMau({ coOrigin: false });
  const r = kiemCli(agDir, kho.dir);
  if (r.status !== 0) sai.push(`--kiem thoát ${r.status}: ${r.stderr.trim()}`);
  const sk = napSo(agDir);
  const { MAC_DINH } = require(path.join(agDir, 'lib', 'khoa-mac-dinh.cjs'));
  for (const d of sk.SO_KHOA) {
    if (!('gia_tri_bat' in d) || typeof d.ton_tien !== 'boolean' || typeof d.kho_dao !== 'boolean') sai.push(`${d.khoa}: thiếu một trong ba trường gia_tri_bat · ton_tien · kho_dao`);
  }
  const mayBat = sk.SO_KHOA.filter((d) => d.lan === 'may-bat').map((d) => d.khoa).sort();
  if (JSON.stringify(mayBat) !== JSON.stringify([...NAM_KHOA].sort())) sai.push(`làn may-bat lệch năm khoá: ${mayBat.join(', ')}`);
  for (const k of LAN_CHINH_SACH) if ((sk.dongCua(k) || {}).lan !== 'chinh-sach') sai.push(`${k} không ở làn chinh-sach`);
  for (const k of LAN_NGUOI_QUYET) if ((sk.dongCua(k) || {}).lan !== 'nguoi-quyet') sai.push(`${k} không ở làn nguoi-quyet`);
  if ((sk.dongCua('feature_loop.review_skill') || {}).lan !== 'khai-bao') sai.push('feature_loop.review_skill không ở làn khai-bao');
  const khoDao = sk.SO_KHOA.filter((d) => d.kho_dao);
  for (const d of khoDao) if (d.lan !== 'nguoi-quyet') sai.push(`${d.khoa}: kho_dao mà ở làn ${d.lan}`);
  for (const d of sk.SO_KHOA.filter((x) => x.lan === 'may-bat')) {
    if (d.gia_tri_bat == null) sai.push(`${d.khoa}: làn may-bat mà không có gia_tri_bat`);
    if (d.gia_tri_bat !== MAC_DINH[d.khoa]) sai.push(`${d.khoa}: gia_tri_bat «${d.gia_tri_bat}» khác MAC_DINH «${MAC_DINH[d.khoa]}»`);
    if (d.kho_dao) sai.push(`${d.khoa}: làn may-bat mà kho_dao`);
  }
  return { sai, r, khoDao: khoDao.length, khoDaoNq: khoDao.filter((d) => d.lan === 'nguoi-quyet').length, mayBat: mayBat.length };
}

test('CM8 kiem', () => {
  const x = xetKiem(AG);
  assert.deepEqual(x.sai, []);
  assert.ok(x.khoDao >= 2, `phải có ít nhất hai khoá khó đảo trong sổ (gop_khong_chay_lai_ci, gop_tha_o_do_san), có ${x.khoDao}`);
  KQ.CM8.kiem = `CM8 kiem xanh · kho-dao => nguoi-quyet ${x.khoDaoNq}/${x.khoDao} · may-bat ${x.mayBat} dung-ten`;
});

test('CM8-do kiem', () => {
  assert.deepEqual(xetKiem(FX.banSaoAg()).sai, [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  const ban = FX.banSaoAg({ 'scripts/so-khoa.cjs': [
    "gia_tri_bat: MAC_DINH['feature_loop.repin_retry'], ton_tien: false, kho_dao: false",
    "gia_tri_bat: MAC_DINH['feature_loop.repin_retry'], ton_tien: false, kho_dao: true",
  ] });
  const r = kiemCli(ban, FX.dungKhoMau({ coOrigin: false }).dir);
  assert.notEqual(r.status, 0, 'bản tiêm phải làm --kiem đỏ');
  assert.match(r.stderr, /so-khoa: feature_loop\.repin_retry: làn may-bat mà kho_dao/);
  console.log('CM8-do kiem: feature_loop.repin_retry: làn may-bat mà kho_dao');
});

test('CM8 mac-dinh-mot-nguon', () => {
  const { MAC_DINH, docKhoa } = require(path.join(AG, 'lib', 'khoa-mac-dinh.cjs'));
  assert.deepEqual(Object.keys(MAC_DINH).sort(), [...NAM_KHOA].sort());
  assert.ok(Object.isFrozen(MAC_DINH), 'MAC_DINH phải đóng băng');
  for (const k of NAM_KHOA) {
    assert.deepEqual(docKhoa('schema_version: 1\n', k), { giaTri: MAC_DINH[k], nguon: 'mac-dinh' }, `${k} vắng`);
  }
  assert.deepEqual(docKhoa('feature_loop:\n  red_on_base: false\n', 'feature_loop.red_on_base'), { giaTri: 'false', nguon: 'kho' });
  assert.deepEqual(docKhoa('feature_loop:\n  do_san_tren_nen: false\n', 'feature_loop.red_on_base'), { giaTri: 'false', nguon: 'kho' }, 'tên cũ vẫn nhận');
  assert.deepEqual(docKhoa('feature_loop:\n  suite_keys: [a]\n', 'feature_loop.khong_co'), { giaTri: null, nguon: 'vang' });
  // Lệnh --doc cho bộ đọc bash: in đúng giá trị, thoát 0.
  const kho = FX.dungKhoMau({ coOrigin: false });
  const cli = (khoa) => spawnSync(process.execPath, [path.join(AG, 'lib', 'khoa-mac-dinh.cjs'), '--doc', khoa, path.join(kho.dir, '_acceptance', 'config.yaml')], { encoding: 'utf8' });
  const r = cli('risk_tiers.stale_scope');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout, 'paths\n');
  assert.equal(cli('feature_loop.khong_co').stdout, '');
});

// ── CM8 bộ đọc: ba khoá làn may-bat có bộ đọc ở scripts/, đọc qua bộ đọc thật ─────────────────────────────────────
const FL = path.join(ROOT, 'plugins', 'feature-loop');
const nap = (rel) => import(pathToFileURL(path.join(FL, 'scripts', rel)).href);
const CORE = require(path.join(AG, 'lib', 'evidence-core.cjs'));
const KMD = require(path.join(AG, 'lib', 'khoa-mac-dinh.cjs'));
// Mỗi bộ đọc: doc(configText) → giá trị khoá theo bộ đọc ấy; bat/tat là giá trị nó trả khi bật/tắt; khai = một giá trị
// bật kho khai tường minh (phải giữ nguyên); sai = giá trị sai kiểu (phải ném lỗi gọi tên khoá, không rơi về mặc định).
// cung_luot_khi_vat_khong_doi: bộ đọc dựng ở Task 7 (cung-luot.mjs) — tới đó ô này trống và dòng chẩn đoán in «doc 2/3».
const s4Args = (cfgThem) => {
  const k = FX.dungKhoMau({ coOrigin: false, config: cfgThem });
  k.git('checkout', '-qb', 'vong'); k.ghi('src/a/x.js', '// a2\n'); k.commit('vat');
  const out = path.join(k.dir, 'args.json');
  const r = spawnSync(process.execPath, [path.join(FL, 'scripts', 's4-args.mjs'), '--slug', 'demo', '--root', k.dir, '--out', out, '--ag-root', AG, '--diff-base', 'main', '--no-carry'], { encoding: 'utf8' });
  if (r.status !== 0) { const e = new Error(r.stderr.trim().split('\n').pop()); e.stderr = r.stderr; throw e; }
  return JSON.parse(fs.readFileSync(out, 'utf8')).suitesAfterEvals === true;
};
const BO_DOC = [
  { khoa: 'feature_loop.repin_retry', bat: 1, tat: 0, khaiTat: '0', khai: '1', sai: '2',
    doc: async (cfg) => (await nap('lib/lan-khoa.mjs')).docKhoa(cfg, CORE, KMD).repin_retry },
  { khoa: 'feature_loop.suites_after_evals', bat: true, tat: false, khaiTat: 'false', khai: 'true', sai: 'co',
    doc: async (cfg) => s4Args(cfg.replace(/^schema_version: 1\nfeature_loop:\n/, '')) },
];
const cfgVoi = (khoa, v) => `schema_version: 1\nfeature_loop:\n${v == null ? '' : `  ${khoa.split('.').pop()}: ${v}\n`}`;

test('CM8 bo-doc', async () => {
  const sai = [];
  for (const b of BO_DOC) {
    const vang = await b.doc(cfgVoi(b.khoa, null));
    if (vang !== b.bat) sai.push(`${b.khoa}: vắng đọc ra ${vang}, cần ${b.bat} (gia_tri_bat ${KMD.MAC_DINH[b.khoa]})`);
    const tat = await b.doc(cfgVoi(b.khoa, b.khaiTat));
    if (tat !== b.tat) sai.push(`${b.khoa}: khai ${b.khaiTat} đọc ra ${tat}, cần ${b.tat}`);
    const giu = await b.doc(cfgVoi(b.khoa, b.khai));
    if (giu !== b.bat) sai.push(`${b.khoa}: khai ${b.khai} đọc ra ${giu}, cần ${b.bat}`);
    let nem = null;
    try { await b.doc(cfgVoi(b.khoa, b.sai)); } catch (e) { nem = String((e && e.message) || e); }
    if (!nem || !nem.includes(b.khoa)) sai.push(`${b.khoa}: khai ${b.sai} không dừng có tên khoá (${nem})`);
  }
  assert.deepEqual(sai, []);
  KQ.CM8.doc = `doc ${BO_DOC.length}/3 vang=bat tat=tat khai=giu`;
});

// ── CM8 đọc thẳng: không tệp nào dưới plugins/ đọc một trong năm khoá mà không qua docKhoa ──────────────────────────
const MIEN = new Set(['khoa-mac-dinh.cjs', 'so-khoa.cjs', 'lenh-so-khoa.cjs']);
const LA = ['repin_retry', 'red_on_base', 'do_san_tren_nen', 'stale_scope', 'suites_after_evals', 'cung_luot_khi_vat_khong_doi'];
const DAY = ['feature_loop.repin_retry', 'feature_loop.red_on_base', 'feature_loop.do_san_tren_nen', 'risk_tiers.stale_scope',
  'feature_loop.suites_after_evals', 'feature_loop.cung_luot_khi_vat_khong_doi'];
const rx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RE_GOI = new RegExp(String.raw`resolveConfig(?:Key|List)\s*\(\s*[^,()]+,\s*(['"\x60])(?:${DAY.map(rx).join('|')})\1`);
const RE_BOC = new RegExp(String.raw`(?<![\w.])(?!docKhoa\b)([A-Za-z_$][\w$]*)\(\s*(['"\x60])(?:${DAY.map(rx).join('|')})\2\s*\)`);
const RE_HANG = new RegExp(String.raw`(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(['"\x60])(?:${DAY.map(rx).join('|')})\2`);
const RE_LA = new RegExp(String.raw`\b(?:${LA.join('|')})\b`);
const RE_KHOP = /\.match\(|\.test\(|\bRegExp\(|(^|[\s|;(])(sed|grep|awk)\s/;
const laChuThich = (l) => /^\s*(\/\/|#|\*|\/\*)/.test(l);
function cacTep(d, ra = []) {
  for (const t of fs.readdirSync(d)) {
    if (t === 'node_modules' || t === 'vendor' || t.startsWith('.')) continue;
    const p = path.join(d, t); const st = fs.statSync(p);
    if (st.isDirectory()) cacTep(p, ra); else if (/\.(mjs|cjs|js|sh)$/.test(t) && !MIEN.has(t)) ra.push(p);
  }
  return ra;
}
function docThang(goc) {
  const ra = [];
  for (const f of cacTep(goc)) {
    const dong = fs.readFileSync(f, 'utf8').split('\n');
    const hang = new Set(dong.map((l) => (l.match(RE_HANG) || [])[1]).filter(Boolean));
    const reHang = hang.size ? new RegExp(String.raw`resolveConfig(?:Key|List)\s*\(\s*[^,()]+,\s*(?:${[...hang].join('|')})\s*\)`) : null;
    dong.forEach((l, i) => {
      if (laChuThich(l)) return;
      const lyDo = RE_GOI.test(l) ? 'resolveConfig với khoá viết thẳng' : (reHang && reHang.test(l)) ? 'resolveConfig với hằng mang khoá'
        : RE_BOC.test(l) ? 'hàm bọc gọi với khoá viết thẳng' : (RE_LA.test(l) && RE_KHOP.test(l)) ? 'regex/sed/grep trên tên khoá' : null;
      if (lyDo) ra.push(`${path.relative(goc, f)}:${i + 1}: ${lyDo}`);
    });
  }
  return ra;
}

test('CM8 doc-thang', () => {
  const ra = docThang(path.join(ROOT, 'plugins'));
  assert.deepEqual(ra, [], `bộ đọc thẳng năm khoá (phải qua docKhoa):\n${ra.join('\n')}`);
  KQ.CM8.docThang = `doc-thang ${ra.length}`;
});

test('CM8-do doc-thang', () => {
  const d = path.join(fs.mkdtempSync(path.join(FX.TMP, 'plugins-')), 'plugins');
  fs.cpSync(path.join(ROOT, 'plugins'), d, { recursive: true });
  assert.deepEqual(docThang(d), [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  const f = path.join(d, 'feature-loop', 'scripts', 'lib', 'lan-khoa.mjs');
  fs.appendFileSync(f, "export const _thang = (t, core) => core.resolveConfigKey(t, 'feature_loop.repin_retry');\n");
  const ra = docThang(d);
  assert.equal(ra.length, 1, ra.join('\n'));
  assert.match(ra[0], /^feature-loop\/scripts\/lib\/lan-khoa\.mjs:\d+: resolveConfig với khoá viết thẳng$/);
  console.log(`CM8-do doc-thang: ${ra[0]}`);
});

test('CM8 tong', () => {
  assert.ok(KQ.CM8.kiem, 'ca CM8 kiem chưa chạy');
  console.log([KQ.CM8.kiem, KQ.CM8.doc, KQ.CM8.docThang].filter(Boolean).join(' · '));
});

// ── CM11 (AC-11): red_on_base và risk_tiers.stale_scope bật mặc định ở lưới trước-gộp và lệnh xét bằng chứng cũ ──────
// Kho có hồ sơ đã ký H5 (kho giữ tươi của hồ sơ ho-so-da-ky-giu-tuoi, writer thật là repin-lane của cây): E1 đỏ trên
// nhánh chính do PR #12, dòng nền ghi trên main, nhánh vòng chạm paths của H5 và ghim lại mang nhãn «đỏ sẵn trên nền»,
// rồi một commit chỉ chạm tệp ngoài paths. Không khai red_on_base, không khai stale_scope.
const RUN_NEN = 'giu-tuoi-lcsk';
const TEP_NGOAI = 'src/ngoai-paths.js';
function khoCm11() {
  const k = GT.mkKhoGiuTuoi({ hoSo: [{ slug: 'H5', evals: [{ id: 'E1', ca: 'ca-do' }] }], khoa: null, staleScope: null });
  const cfg = k.doc('_acceptance/config.yaml');
  assert.ok(!/red_on_base|do_san_tren_nen|stale_scope|repin_retry/.test(cfg), `kho mẫu CM11 không được khai hai khoá:\n${cfg}`);
  const g12 = k.gop(12, { 'vat/H5-E1.txt': GT.noiDungDo({ ca: 'ca-do' }) });
  const rg = k.lane(['H5'], ['--tung-ho-so', '--write']);
  assert.equal(rg.status, 0, rg.stderr.slice(-600));
  k.noiDong('H5', k.dongNenTuDauDo('H5', { runId: RUN_NEN, tu: g12.sha_truoc, quyVe: [{ pr: 12, sha_truoc: g12.sha_truoc, sha_sau: g12.sha_sau }] }));
  k.git('add', '-A'); k.git('commit', '-qm', 'giu tuoi: dong nen');
  k.git('checkout', '-q', '-b', 'vong-1');
  k.commit({ 'vat/H5-E1-phu.txt': 'cham vong 1\n' }, 'vong 1');
  const r = k.lane(['H5'], ['--write', '--reason', 'vong khac']);
  assert.equal(r.status, 0, `làn ghim lại phải xanh khi red_on_base vắng (bật mặc định): ${r.stderr.slice(-600)}`);
  const pin = k.docLog('H5').filter((l) => l.kind === 'repin').pop();
  assert.equal(pin.do_san && pin.do_san.E1 && pin.do_san.E1.run_id, RUN_NEN, `dòng ghim phải mang nhãn đỏ sẵn: ${JSON.stringify(pin)}`);
  k.git('add', '-A'); k.git('commit', '-qm', 'vong 1: repin');
  k.commit({ [TEP_NGOAI]: '// ngoai paths\n' }, 'tep ngoai paths');
  return k;
}
const pmCua = (agDir) => (root) => spawnSync('bash', [path.join(agDir, 'scripts', 'pre-merge-check.sh'), root], { encoding: 'utf8', cwd: root, maxBuffer: 64 * 1024 * 1024 });
const pssCua = (plDir) => (root) => spawnSync(process.execPath, [path.join(plDir, 'feature-loop', 'scripts', 'pr-san-sang.mjs'), '--root', root, '--slug', 'H5', '--ag-root', path.join(plDir, 'acceptance-gate'), '--chi-xet'], { encoding: 'utf8' });
const locPm = (s) => s.split('\n').filter((l) => /^(VIOLATION|NOTE|WARNING|pre-merge-check:)/.test(l)).join('\n');
const viH5 = (s) => s.split('\n').filter((l) => l.startsWith('VIOLATION') && l.includes('[H5]'));
const NOTE_DO_SAN = `NOTE [H5]: đỏ sẵn trên nền — E1 (nền ${RUN_NEN}, PR #12)`;
let _kho = null;
const khoChung = () => (_kho ||= khoCm11());

test('CM11 mac-dinh', () => {
  const k = khoChung();
  const pm = pmCua(AG)(k.root);
  assert.deepEqual(viH5(pm.stdout), [], `lưới không được chặn H5:\n${locPm(pm.stdout)}`);
  assert.equal(pm.status, 0, locPm(pm.stdout) + pm.stderr.slice(-300));
  assert.ok(pm.stdout.split('\n').includes(NOTE_DO_SAN), `lưới phải nhận nhãn đỏ sẵn:\n${locPm(pm.stdout)}`);
  assert.ok(pm.stdout.includes(`NOTE [H5]: hoá cũ theo luật cũ, bỏ qua theo paths: 1 tệp — ${TEP_NGOAI}`), `lưới phải bỏ tệp ngoài paths:\n${locPm(pm.stdout)}`);
  const ps = pssCua(path.join(ROOT, 'plugins'))(k.root);
  assert.equal(ps.status, 0, ps.stderr);
  assert.match(ps.stdout, /bằng chứng còn mới — 0 tệp vật đổi/);
  // Đối chứng: bản gốc trước vòng trên CÙNG kho thì chặn — phép đo này phân biệt được hai hành vi.
  const goc = FX.banGoc();
  const pmGoc = pmCua(path.join(goc, 'plugins', 'acceptance-gate'))(k.root);
  assert.equal(pmGoc.status, 1, `bản gốc phải chặn ở kho vắng khoá (khoá vắng = tắt):\n${pmGoc.stderr.slice(-600)}\n${locPm(pmGoc.stdout)}`);
  assert.ok(viH5(pmGoc.stdout).length > 0, `bản gốc phải chặn ĐÚNG hồ sơ H5:\n${locPm(pmGoc.stdout)}`);
  const psGoc = pssCua(path.join(goc, 'plugins'))(k.root);
  assert.equal(psGoc.status, 2, `bản gốc coi tệp ngoài paths là cũ: ${psGoc.stderr}`);
  KQ.CM11.vang = 'vang: ngoai-paths khong-cu do-san khong-chan';
});

test('CM11 khai-cu', () => {
  const k = khoChung();
  const cfg = k.doc('_acceptance/config.yaml');
  k.git('checkout', '-q', '-b', 'khai-cu');
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi: kho khai tắt tường minh hai khoá → hành vi y như trước vòng.
  k.commit({ '_acceptance/config.yaml': cfg.replace('feature_loop:\n', 'feature_loop:\n  red_on_base: false\n').replace('risk_tiers:\n', 'risk_tiers:\n  stale_scope: all\n') }, 'khai tat');
  try {
    const goc = FX.banGoc();
    const [a, b] = [pmCua(path.join(goc, 'plugins', 'acceptance-gate')), pmCua(AG)].map((f) => f(k.root));
    assert.equal(b.status, a.status, `mã thoát lệch bản gốc: ${a.status} ≠ ${b.status}\n${a.stderr.slice(-600)}\n${locPm(a.stdout)}`);
    assert.equal(locPm(b.stdout), locPm(a.stdout), 'lưới lệch bản gốc khi khai tắt');
    assert.notEqual(a.status, 0, 'đối chứng: khai tắt thì lưới phải chặn (khoá tắt + tệp ngoài paths là cũ)');
    const [pa, pb] = [pssCua(path.join(goc, 'plugins')), pssCua(path.join(ROOT, 'plugins'))].map((f) => f(k.root));
    assert.equal(pb.status, pa.status);
    assert.equal(pb.stderr.trim(), pa.stderr.trim());
    assert.match(pb.stderr, new RegExp(`bằng chứng cũ: ${TEP_NGOAI.replace('.', '\\.')}`));
  } finally { k.git('checkout', '-qf', 'vong-1'); }
  KQ.CM11.cu = 'full+false: nhu-cu';
});

test('CM11 sai-kieu', () => {
  const KMD = require(path.join(AG, 'lib', 'do-san-tren-nen.cjs'));
  assert.throws(() => KMD.khoaTuText('feature_loop:\n  red_on_base: yes\n'), (e) => e.khoa === 'feature_loop.red_on_base' && /"yes" không hợp lệ/.test(e.message));
  const k = FX.dungKhoMau({ coOrigin: false, config: 'risk_tiers:\n  stale_scope: lung_tung\n' });
  const pm = pmCua(AG)(k.dir);
  assert.match(pm.stdout, /VIOLATION \[config\]: risk_tiers\.stale_scope: "lung_tung" không hợp lệ — dùng paths \| all \(khoá vắng = paths\)/);
});

test('CM11 kho-kit', () => {
  const cfg = fs.readFileSync(path.join(ROOT, '_acceptance', 'config.yaml'), 'utf8');
  const sai = NAM_KHOA.map((k) => [k, KMD.docKhoa(cfg, k)]).filter(([k, r]) => r.nguon !== 'mac-dinh' || r.giaTri !== KMD.MAC_DINH[k]).map(([k, r]) => `${k}: ${JSON.stringify(r)}`);
  assert.deepEqual(sai, [], 'kho kit phải đọc ra năm giá trị mặc định');
});

// Hai nguồn: giá trị bộ đọc ở lib/ trả khi kho không khai, so gia_tri_bat của sổ khoá.
function haiNguon(agDir) {
  for (const k of Object.keys(require.cache)) if (k.startsWith(agDir)) delete require.cache[k];
  const sk = require(path.join(agDir, 'scripts', 'so-khoa.cjs'));
  const ds = require(path.join(agDir, 'lib', 'do-san-tren-nen.cjs'));
  const tl = require(path.join(agDir, 'lib', 'tep-lenh.cjs'));
  const vang = 'schema_version: 1\n';
  const lib = { 'feature_loop.red_on_base': String(ds.khoaTuText(vang)), 'risk_tiers.stale_scope': tl.staleScopeLaPaths(vang) ? 'paths' : 'all' };
  return Object.entries(lib).filter(([k, v]) => v !== sk.dongCua(k).gia_tri_bat).map(([k, v]) => `${k}: lib ${v} ≠ sổ khoá ${sk.dongCua(k).gia_tri_bat}`);
}
test('CM11 hai-nguon', () => {
  assert.deepEqual(haiNguon(AG), []);
  KQ.CM11.haiNguon = 'lib=so-khoa 2/2';
});
test('CM11-do hai-nguon', () => {
  assert.deepEqual(haiNguon(FX.banSaoAg()), [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  const ban = FX.banSaoAg({ 'lib/do-san-tren-nen.cjs': ['const { giaTri: v } = macDinh().docKhoa(configText, KHOA);', "const { giaTri: v } = { giaTri: macDinh().docKhoa(configText, KHOA).nguon === 'mac-dinh' ? 'false' : macDinh().docKhoa(configText, KHOA).giaTri };"] });
  assert.deepEqual(haiNguon(ban), ['feature_loop.red_on_base: lib false ≠ sổ khoá true']);
  console.log('CM11-do hai-nguon: feature_loop.red_on_base: lib false ≠ sổ khoá true');
});

test('CM11 tong', () => {
  for (const k of ['vang', 'cu', 'haiNguon']) assert.ok(KQ.CM11[k], `ca CM11 chưa chạy đủ: thiếu ${k}`);
  console.log(`CM11 ${KQ.CM11.vang} | ${KQ.CM11.cu} | ${KQ.CM11.haiNguon}`);
});

// ── CM9 (AC-9): lệnh --nang của vòng nâng kit ──────────────────────────────────────────────────────────────────────
const KHAI_BAO_LOP = ['feature_loop.suite_paths', 'feature_loop.suites_from_ci', 'feature_loop.model_carry_cmd'];
const nangCli = (agDir, dir, them = []) => spawnSync(process.execPath, [path.join(agDir, 'scripts', 'so-khoa.cjs'), '--nang', '--root', dir, ...them], { encoding: 'utf8' });
const cfgCua = (dir) => fs.readFileSync(path.join(dir, '_acceptance', 'config.yaml'), 'utf8');
const dongNam = (out, khoa) => out.split('\n').filter((l) => l.startsWith(`${khoa} · `));
// Đọc một lần --nang trên kho: trả sai (rỗng = xanh) và số đếm. Khoá chờ quyết = làn nguoi-quyet/chinh-sach của
// config.yaml mà kho chưa khai, đếm từ SO_KHOA của chính bản đang đo.
function xetNang(agDir, dir) {
  const sk = napSo(agDir);
  const r = nangCli(agDir, dir);
  const sai = r.status === 0 ? [] : [`--nang thoát ${r.status}: ${r.stderr.trim()}`];
  const cfg = cfgCua(dir);
  const khai = (k) => CORE.resolveConfigKey(cfg, k) != null || CORE.resolveConfigList(cfg, k).length > 0;
  const cho = sk.SO_KHOA.filter((d) => d.tep === 'config.yaml' && ['nguoi-quyet', 'chinh-sach'].includes(d.lan) && !khai(d.khoa));
  let du = 0;
  for (const d of cho) {
    const ls = dongNam(r.stdout, d.khoa);
    if (ls.length !== 1) { sai.push(`${d.khoa}: ${ls.length} dòng năm ô, cần 1`); continue; }
    const o = ls[0].split(' · ');
    if (o.length === 5 && o[4].startsWith('khuyến nghị: ') && o.slice(1).every((x) => x.trim())) du++;
    else sai.push(`${d.khoa}: dòng không đủ năm ô «khoá · lợi · đánh đổi · cách đảo · khuyến nghị»: ${ls[0]}`);
  }
  for (const d of sk.SO_KHOA.filter((x) => !cho.includes(x))) if (dongNam(r.stdout, d.khoa).length) sai.push(`${d.khoa}: có dòng năm ô mà không chờ quyết`);
  const mayBat = sk.SO_KHOA.filter((d) => d.lan === 'may-bat' && !khai(d.khoa));
  const dongMd = r.stdout.split('\n').filter((l) => l.startsWith('đang bật mặc định:'));
  for (const d of mayBat) {
    const ls = dongMd.filter((l) => l.includes(` ${d.khoa} `));
    if (ls.length !== 1 || !ls[0].includes('tắt:')) sai.push(`${d.khoa}: cần đúng một dòng «đang bật mặc định» kèm cách tắt, có ${ls.length}`);
  }
  if (dongMd.length !== mayBat.length) sai.push(`dòng «đang bật mặc định»: ${dongMd.length}, cần ${mayBat.length}`);
  const nhac = KHAI_BAO_LOP.filter((k) => !khai(k));
  const dongNhac = r.stdout.split('\n').filter((l) => l.startsWith('nhắc khai báo:'));
  for (const k of nhac) if (dongNhac.filter((l) => l.includes(` ${k} `)).length !== 1) sai.push(`${k}: thiếu dòng nhắc khai báo`);
  if (dongNhac.length !== nhac.length) sai.push(`dòng nhắc khai báo: ${dongNhac.length}, cần ${nhac.length}`);
  return { sai, k: cho.length, du, m: dongMd.length, nhac: dongNhac.length, out: r.stdout };
}

test('CM9 nang', () => {
  const kho = FX.dungKhoMau({ coOrigin: false });
  const truoc = cfgCua(kho.dir);
  const x = xetNang(AG, kho.dir);
  assert.deepEqual(x.sai, []);
  assert.equal(cfgCua(kho.dir), truoc, '--nang không --bat không được ghi');
  assert.equal(x.nhac, 3);
  KQ.CM9.nang = `CM9 nang ${x.k} dong ${x.du === x.k ? '5/5' : `${x.du}/${x.k}`} o · mac-dinh ${x.m} dong · khai-bao-lop ${x.nhac} dong`;
});

const HAI = ['gap_probe', 'feature_loop.repin_scope'];
// --bat trên kho mẫu: đúng hai dòng thêm, 0 dòng xoá, giá trị = gia_tri_bat; --nang lần sau bớt đúng hai dòng.
function xetBat(agDir) {
  const sk = napSo(agDir);
  const kho = FX.dungKhoMau({ coOrigin: false });
  const k0 = xetNang(agDir, kho.dir).k;
  const r = nangCli(agDir, kho.dir, ['--bat', HAI.join(','), '--write']);
  const sai = r.status === 0 ? [] : [`--bat thoát ${r.status}: ${r.stderr.trim()}`];
  const ns = kho.git('diff', '--numstat', '--', '_acceptance/config.yaml').split(/\s+/);
  const [them, xoa] = [Number(ns[0]), Number(ns[1])];
  if (them !== 2 || xoa !== 0) sai.push(`config.yaml: ${them} dòng thêm, ${xoa} dòng xoá — cần 2 thêm, 0 xoá`);
  const cfg = cfgCua(kho.dir);
  for (const k of HAI) {
    const can = sk.dongCua(k).gia_tri_bat;
    const co = CORE.resolveConfigKey(cfg, k);
    if (can == null || co !== can) sai.push(`${k}: ghi ${co}, cần gia_tri_bat ${can}`);
  }
  const lai = xetNang(agDir, kho.dir);
  for (const k of HAI) if (dongNam(lai.out, k).length) sai.push(`${k}: --nang lần sau còn dòng`);
  return { sai, them, xoa, bot: k0 - lai.k };
}
test('CM9 bat', () => {
  const x = xetBat(AG);
  assert.deepEqual(x.sai, []);
  KQ.CM9.bat = `bat 2 them ${x.xoa} xoa gia-tri-bat · nang-lai bot ${x.bot}`;
});
test('CM9-do bat', () => {
  assert.deepEqual(xetBat(FX.banSaoAg()).sai, [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  const ban = FX.banSaoAg({ 'scripts/lenh-so-khoa.cjs': ["'--value', d.gia_tri_bat,", "'--value', 'true',"] });
  const sai = xetBat(ban).sai;
  assert.ok(sai.includes('gap_probe: ghi true, cần gia_tri_bat required'), `bản tiêm phải đỏ đúng khoá: ${sai.join(' | ')}`);
  console.log('CM9-do bat: gap_probe: ghi true, cần gia_tri_bat required');
});

test('CM9 tep-khac', () => {
  const kho = FX.dungKhoMau({ coOrigin: false });
  const truoc = cfgCua(kho.dir);
  const r = nangCli(AG, kho.dir, ['--bat', 'gop_tha_o_do_san', '--write']);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(cfgCua(kho.dir), truoc, 'khoá của tệp khác không được ghi vào config.yaml');
  assert.ok(r.stdout.split('\n').includes('gop_tha_o_do_san sống ở dieu-phoi.config.json — sửa tay ở tệp ấy'), r.stdout);
  KQ.CM9.tepKhac = 'tep-khac khong-ghi';
});

test('CM9 khoa-la', () => {
  const kho = FX.dungKhoMau({ coOrigin: false });
  const truoc = cfgCua(kho.dir);
  const r = nangCli(AG, kho.dir, ['--bat', 'khong_co', '--write']);
  assert.equal(r.status, 2, r.stdout);
  assert.match(r.stderr, /so-khoa: --bat khong_co: khoá không có trong sổ khoá/);
  assert.equal(cfgCua(kho.dir), truoc);
  KQ.CM9.khoaLa = `khoa-la thoat ${r.status}`;
});

test('CM9 tong', () => {
  for (const k of ['nang', 'bat', 'tepKhac', 'khoaLa']) assert.ok(KQ.CM9[k], `ca CM9 chưa chạy đủ: thiếu ${k}`);
  console.log(`${KQ.CM9.nang} · ${KQ.CM9.bat} · ${KQ.CM9.tepKhac} · ${KQ.CM9.khoaLa}`);
});
