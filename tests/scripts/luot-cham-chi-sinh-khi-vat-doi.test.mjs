// Ca của hồ sơ luot-cham-chi-sinh-khi-vat-doi (CM<n> = mã ca của evals.yaml; lệnh của hồ sơ:
// _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM<n>).
//
// Kho mẫu và mọi bản sao do mã sinh trong lần chạy (trợ thủ: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/fixture.mjs);
// mọi đường suy từ vị trí tệp này. Mỗi ca «-do» chạy CHÍNH phép đo trên bản sao bị tiêm, SAU khi bản lành xanh trên
// cùng fixture, và ghim thông điệp. Dòng chẩn đoán «CM<n> …» in ra stdout (TAP gắn «# »), rang/chay.sh lọc lại.
//
// Chạy: node --test tests/scripts/luot-cham-chi-sinh-khi-vat-doi.test.mjs · một phần: --test-name-pattern
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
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
// Chuỗi 18d dựng lại (CM7, AC-7) — cùng khuôn kho mẫu của fixture.mjs.
const C18 = await import(pathToFileURL(path.join(ROOT, '_acceptance', 'luot-cham-chi-sinh-khi-vat-doi', 'rang', 'chuoi-18d.mjs')).href);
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
// cung_luot_khi_vat_khong_doi: bộ đọc thật là docCungLuot của lib/cung-luot.mjs — s4-args gọi đúng hàm ấy với kmd của bộ máy.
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
  { khoa: 'feature_loop.cung_luot_khi_vat_khong_doi', bat: true, tat: false, khaiTat: 'false', khai: 'true', sai: 'co',
    doc: async (cfg) => (await nap('lib/cung-luot.mjs')).docCungLuot(cfg, KMD) },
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

// ── CM1 (AC-1) · CM2 (AC-2): mốc mang sang do máy tính, nguồn mang sang bỏ lần chấm cây đổi / thước lệch ─────────────
// Kho mẫu của từng ca do mã sinh (FX.dungKhoMau); sổ ghi theo khuôn bộ chấm (FX.ghiLuot); args sinh bằng s4-args của một
// cây plugins (mặc định cây đang chấm; ca «-do» dùng bản sao bị tiêm, sau khi bản sao lành xanh trên CÙNG fixture).
const KQ_M = { CM1: {}, CM2: {} };
const T = (n) => `2026-12-21T0${n}:00:00Z`;
const ids = (a) => ((a && a.carriedEvals) || []).map((c) => c.id).sort();
const dongCo = (s, mau) => s.split('\n').filter((l) => l.includes(mau));
const s12 = (s) => s.slice(0, 12);
const lanR = (round, ts) => ({ round, ts, verdict: 'REJECT', evals: { E1: 0, E2: 1, E3: 0 } });

// Kho của AC-1: lượt 1 (sha A, REJECT, E2 mã 1) · lượt 2 (sha B, REJECT, E2 mã 1) · A→B chạm src/a/x.js · lần sửa sau B
// chỉ chạm src/b/y.js. opts: { coSha: [l1, l2] (sổ đời cũ khi false), repin: dựng commit D giữa B và HEAD + dòng repin }.
function khoAc1({ coSha = [true, true], repin = false } = {}) {
  const k = FX.dungKhoMau();
  k.git('checkout', '-qb', 'vong');
  k.ghi('src/a/x.js', '// a1\n'); const A = k.commit('A');
  FX.ghiLuot(k.dir, { ...lanR(1, T(1)), sha: coSha[0] ? A : null });
  k.ghi('src/a/x.js', '// a2\n'); const B = k.commit('B');
  FX.ghiLuot(k.dir, { ...lanR(2, T(2)), sha: coSha[1] ? B : null });
  let D = null;
  if (repin) {
    k.ghi('README.md', 'kho mau — ghim lai\n'); D = k.commit('D');
    // Dòng ghim lại theo khuôn REPIN-TEMPLATE (repin-lane.mjs ghi) — không kèm round-tally.
    fs.appendFileSync(path.join(k.dir, '_acceptance', 'demo', 'run-log.jsonl'),
      JSON.stringify({ ts: T(3), kind: 'repin', run_id: 'repin-2026-12-21-1', sha: D, suites_exit: [0], evals_exit: { E1: 0, E2: 0, E3: 0 } }) + '\n');
  }
  k.ghi('src/b/y.js', '// b2\n'); const C = k.commit('C');
  return { ...k, A, B, C, D };
}

function doCm1a(plugins) {
  const k = khoAc1();
  const r = FX.sinhArgs(k.dir, [], { plugins });
  const sai = [];
  if (r.status !== 0) sai.push(`CM1 a: s4-args thoát ${r.status}: ${r.stderr.trim().split('\n').pop()}`);
  if (JSON.stringify(ids(r.args)) !== '["E1","E3"]') sai.push(`CM1 a: mang ${ids(r.args).join(',') || 'không eval nào'}, cần E1,E3`);
  const tu = [...new Set(((r.args && r.args.carriedEvals) || []).map((c) => c.fromRound))];
  if (JSON.stringify(tu) !== '[2]') sai.push(`CM1 a: fromRound ${tu.join(',')}, cần 2`);
  if (!dongCo(r.stderr, `mốc mang sang ${s12(k.B)} — tự tính từ run-log (lượt 2)`).length) sai.push(`CM1 a: stderr thiếu dòng mốc mang sang ${s12(k.B)}:\n${r.stderr}`);
  return { sai, tu };
}
function doCm1b(plugins) {
  const k = khoAc1();
  const r = FX.sinhArgs(k.dir, ['--carry-anchor', k.A], { plugins });
  const sai = [];
  if (r.status !== 0) sai.push(`CM1 b: s4-args thoát ${r.status}: ${r.stderr.trim().split('\n').pop()}`);
  if (!ids(r.args).includes('E1')) sai.push('CM1 b: E1 chạy lại khi mốc khai lệch');
  const bao = dongCo(r.stderr, `--carry-anchor ${s12(k.A)} khác mốc máy tính ${s12(k.B)} — dùng mốc máy tính`);
  if (bao.length !== 1) sai.push(`CM1 b: ${bao.length} dòng «khác mốc máy tính», cần 1`);
  return { sai, bao: bao.length };
}

test('CM1 a', () => {
  const x = doCm1a();
  assert.deepEqual(x.sai, []);
  KQ_M.CM1.a = `a mang E1,E3 tu ${x.tu[0]}`;
});
test('CM1 b', () => {
  const x = doCm1b();
  assert.deepEqual(x.sai, []);
  KQ_M.CM1.b = `b mang E1 canh-bao ${x.bao}`;
});
test('CM1-do b', () => {
  assert.deepEqual(doCm1b(FX.banSaoPlugins()).sai, [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  const ban = FX.banSaoPlugins({ 'feature-loop/scripts/lib/moc-mang-sang.mjs': ['return { sha: may.sha, dongBao: `--carry-anchor', 'return { sha: khai, dongBao: `--carry-anchor'] });
  const sai = doCm1b(ban).sai;
  assert.ok(sai.includes('CM1 b: E1 chạy lại khi mốc khai lệch'), `bản tiêm phải đỏ đúng thông điệp: ${sai.join(' | ')}`);
  console.log('CM1-do b: CM1 b: E1 chạy lại khi mốc khai lệch');
});
test('CM1 c', () => {
  const k = khoAc1({ coSha: [false, false] });
  const r = FX.sinhArgs(k.dir);
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(ids(r.args), [], 'sổ không sha: không eval nào mang sang');
  assert.equal(dongCo(r.stderr, 'sổ không có sha — chạy lại mọi eval').length, 1, r.stderr);
  KQ_M.CM1.c = `c chay-lai thoat ${r.status}`;
});
test('CM1 d', () => {
  const k = khoAc1({ repin: true });
  const r = FX.sinhArgs(k.dir, ['--carry-anchor', k.D]);
  assert.equal(r.status, 0, r.stderr);
  assert.ok(dongCo(r.stderr, `mốc mang sang ${s12(k.D)} — `).length === 1, `mốc dùng phải là D ${s12(k.D)}:\n${r.stderr}`);
  assert.equal(dongCo(r.stderr, 'khác mốc máy tính').length, 0, r.stderr);
  assert.deepEqual(ids(r.args), ['E1', 'E3']);
  KQ_M.CM1.d = 'd moc repin khong canh-bao';
});

// Kho của AC-1(e) và AC-2 sha40: lượt 1 BLOCKED vì hạ tầng ở sha A — E2 bị công cụ giết (nhãn «mu»), E1 và E3 xanh.
function khoBlocked() {
  const k = FX.dungKhoMau();
  k.git('checkout', '-qb', 'vong');
  k.ghi('src/a/x.js', '// a1\n'); const A = k.commit('A');
  FX.ghiLuot(k.dir, { round: 1, ts: T(1), sha: A, verdict: 'BLOCKED', tally: { blocked: 1 },
    evals: { E1: 0, E2: { exit_code: null, cannot_run: true, killed_by_tool: true, reason: 'bị công cụ giết' }, E3: 0 } });
  return { ...k, A };
}
test('CM1 e', () => {
  const k = khoBlocked();
  const r = FX.sinhArgs(k.dir);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.args.round, 1, `thử lại cùng lượt 1:\n${r.stderr}`);
  assert.ok(ids(r.args).includes('E1'), `E1 đã xanh ở lần bị chặn phải mang sang:\n${r.stderr}`);
  assert.ok(!ids(r.args).includes('E2'), 'E2 bị chặn không mang sang');
  KQ_M.CM1.e = 'e luot1 mang';
});
test('CM1 khong-to-tien', () => {
  const k = khoAc1();
  const p = path.join(k.dir, '_acceptance', 'demo', 'run-log.jsonl');
  const so = fs.readFileSync(p, 'utf8');
  k.git('checkout', '-qb', 'viet-lai', k.A);
  k.ghi('src/b/y.js', '// b3\n'); k.commit('C2');
  fs.writeFileSync(p, so);
  const r = FX.sinhArgs(k.dir);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(dongCo(r.stderr, `mốc ${s12(k.B)} không phải tổ tiên của HEAD — chạy lại mọi eval`).length, 1, r.stderr);
  assert.deepEqual(ids(r.args), []);
});
test('CM1 tron-doi', () => {
  const k = khoAc1({ coSha: [false, true] });
  const r = FX.sinhArgs(k.dir);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(dongCo(r.stderr, `mốc mang sang ${s12(k.B)} — tự tính từ run-log (lượt 2)`).length, 1, r.stderr);
  assert.deepEqual(ids(r.args), ['E1', 'E3']);
});
test('CM1 tong', () => {
  for (const c of ['a', 'b', 'c', 'd', 'e']) assert.ok(KQ_M.CM1[c], `ca CM1 ${c} chưa chạy`);
  console.log(`CM1 ${['a', 'b', 'c', 'd', 'e'].map((c) => KQ_M.CM1[c]).join(' · ')}`);
});

// Kho của AC-2: chỉ lượt 2 (sha B), hai lần chấm hay một. Lần sạch ở T(1), lần sau ở T(2).
const dongCay = (ts) => ({ kind: 'cay-doi', ts: T(5), round: 2, luot_ts: ts, sha: null, tep: [], commit: [], moi: [] });
function khoAc2(kieu) {
  const k = FX.dungKhoMau();
  k.git('checkout', '-qb', 'vong');
  k.ghi('src/a/x.js', '// a1\n'); const B = k.commit('B');
  const cay = { ...dongCay(T(2)), sha: B };
  if (kieu === 'c') FX.ghiLuot(k.dir, { ...lanR(2, T(2)), sha: B, them: [cay] });
  else {
    FX.ghiLuot(k.dir, { ...lanR(2, T(1)), sha: B });
    const them = kieu === 'a' ? [cay] : [{ kind: 'thuoc-lech', ts: T(5), round: 2, sha: B, tep: [{ tep: '_acceptance/demo/rang/chay.sh', doi: 'đổi nội dung' }] }];
    FX.ghiLuot(k.dir, { round: 2, ts: T(2), sha: B, verdict: 'REJECT', evals: { E1: 0, E2: 0, E3: 0 }, them });
  }
  return { ...k, B };
}
function doCm2(kieu, plugins) {
  const k = khoAc2(kieu);
  const r = FX.sinhArgs(k.dir, [], { plugins });
  const sai = [];
  if (r.status !== 0) sai.push(`CM2 ${kieu}: s4-args thoát ${r.status}: ${r.stderr.trim().split('\n').pop()}`);
  const ce = (r.args && r.args.carriedEvals) || [];
  if (kieu !== 'c') {
    if (!ce.length || ce.some((c) => !c.runId.endsWith(T(1)))) sai.push('CM2 mang từ lần cây đổi');
    if (!dongCo(r.stderr, `mốc mang sang ${s12(k.B)} — `).length) sai.push(`CM2 ${kieu}: mốc in ra không phải sha lần sạch`);
  } else if (ce.length) sai.push(`CM2 c: mang ${ce.length} eval từ lần cây đổi`);
  return { sai, mang: ce.length, boLan: dongCo(r.stderr, 'bỏ lần chấm cây đổi').length };
}
test('CM2 a', () => {
  const x = doCm2('a');
  assert.deepEqual(x.sai, []);
  KQ_M.CM2.a = 'a nguon=lan-sach';
});
test('CM2-do a', () => {
  assert.deepEqual(doCm2('a', FX.banSaoPlugins()).sai, [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  // Nhát (b) của E11: nguồn mang sang về luật trước vòng — mọi lần chấm có dòng eval, không hỏi nhãn cây đổi / thước lệch.
  const ban = FX.banSaoPlugins({ 'feature-loop/scripts/carry-plan.mjs': ['const lan = dung.filter(l => typeof l.round === \'number\' && l.round <= round);',
    'const lan = lines.filter(l => l && l.kind === \'round-tally\' && typeof l.round === \'number\' && l.round <= round && l.ts && lines.some(e => e && e.evalId && !e.kind && e.ts === l.ts && e.round === l.round));'] });
  const sai = doCm2('a', ban).sai;
  assert.ok(sai.includes('CM2 mang từ lần cây đổi'), `bản tiêm phải đỏ đúng thông điệp: ${sai.join(' | ')}`);
  console.log('CM2-do a: CM2 mang từ lần cây đổi');
});
test('CM2 b', () => {
  const x = doCm2('b');
  assert.deepEqual(x.sai, []);
  KQ_M.CM2.b = 'b nguon=lan-sach';
});
test('CM2 c', () => {
  const x = doCm2('c');
  assert.deepEqual(x.sai, []);
  assert.equal(x.boLan, 1, 'stderr phải nêu «bỏ lần chấm cây đổi» đúng một lần');
  KQ_M.CM2.c = `c mang ${x.mang} bo-lan ${x.boLan}`;
});
test('CM2 sha40', () => {
  const k = khoBlocked();
  const r = FX.sinhArgs(k.dir);
  assert.equal(r.status, 0, r.stderr);
  const d = dongCo(r.stderr, 'thử lại CÙNG round');
  assert.equal(d.length, 1, r.stderr);
  assert.ok(d[0].includes(k.A) && k.A.length === 40, `dòng thử lại phải in sha đủ 40 ký tự: ${d[0]}`);
  KQ_M.CM2.sha = 'sha 40';
});
test('CM2 tong', () => {
  for (const c of ['a', 'b', 'c', 'sha']) assert.ok(KQ_M.CM2[c], `ca CM2 ${c} chưa chạy`);
  console.log(`CM2 ${['a', 'b', 'c', 'sha'].map((c) => KQ_M.CM2[c]).join(' · ')}`);
});

// ── CM3 (AC-3): mốc so lấy origin/<nhánh> trước ref cục bộ ─────────────────────────────────────────────────────────────
// Kho có origin: `main` cục bộ đứng ở commit gốc, `origin/main` tiến thêm commit Z chạm src/c/z.js (Z là tổ tiên của HEAD).
// Đối chứng: cùng hình dạng mà không có origin — mốc so là merge-base với `main` cục bộ.
function khoAc3(coOrigin) {
  const k = FX.dungKhoMau({ coOrigin });
  k.git('checkout', '-qb', 'vong');
  k.ghi('src/c/z.js', '// z\n'); const Z = k.commit('Z');
  if (coOrigin) { k.git('push', '-q', 'origin', 'vong:main'); k.git('fetch', '-q', 'origin'); }
  k.ghi('src/a/x.js', '// a1\n'); k.commit('V');
  return { ...k, Z };
}
function doCm3(plugins) {
  const sai = [];
  const k = khoAc3(true);
  const r = FX.sinhArgs(k.dir, [], { plugins });
  if (r.status !== 0) return { sai: [`CM3 origin: s4-args thoát ${r.status}: ${r.stderr.trim().split('\n').pop()}`] };
  const mb = k.git('merge-base', 'origin/main', 'HEAD');
  if (r.args.diffBase !== mb) sai.push(`CM3 diffBase ${s12(r.args.diffBase)} khác merge-base(origin/main) ${s12(mb)}`);
  if (r.args.vungVat.includes('src/c/z.js')) sai.push('CM3 vùng vật chứa src/c/z.js');
  if (r.args.mainBranchInfo.source !== 'remote') sai.push(`CM3 nhãn ${r.args.mainBranchInfo.source}, cần remote`);
  if (!dongCo(r.stderr, 'nhánh chính «origin/main» giải bằng remote').length) sai.push('CM3 stderr thiếu «nhánh chính «origin/main» giải bằng remote»');
  const k2 = khoAc3(false);
  const r2 = FX.sinhArgs(k2.dir, [], { plugins });
  if (r2.status !== 0) return { sai: [...sai, `CM3 khong-origin: s4-args thoát ${r2.status}: ${r2.stderr.trim().split('\n').pop()}`] };
  if (r2.args.diffBase !== k2.git('merge-base', 'main', 'HEAD')) sai.push('CM3 khong-origin: diffBase khác merge-base(main)');
  if (r2.args.mainBranchInfo.source !== 'cuc-bo') sai.push(`CM3 khong-origin: nhãn ${r2.args.mainBranchInfo.source}, cần cuc-bo`);
  if (!dongCo(r2.stderr, 'giải bằng cuc-bo').length) sai.push('CM3 khong-origin: stderr thiếu «giải bằng cuc-bo»');
  return { sai };
}
test('CM3 origin', () => {
  assert.deepEqual(doCm3().sai, []);
  console.log('CM3 origin: diffBase=merge-base(origin/main) · vung-vat khong z.js · nhan remote | khong-origin: nhan cuc-bo');
});
test('CM3-do origin', () => {
  assert.deepEqual(doCm3(FX.banSaoPlugins()).sai, [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  // Nhát (c) của E11: đảo thứ tự ứng viên — ref cục bộ đứng trước origin/<nhánh>.
  const ban = FX.banSaoPlugins({ 'feature-loop/scripts/s4-args.mjs': ['for (const cand of [`origin/${m[1]}`, m[1]])', 'for (const cand of [m[1], `origin/${m[1]}`])'] });
  const sai = doCm3(ban).sai;
  assert.ok(sai.includes('CM3 vùng vật chứa src/c/z.js'), `bản tiêm phải đỏ đúng thông điệp: ${sai.join(' | ')}`);
  console.log('CM3-do origin: CM3 vùng vật chứa src/c/z.js');
});

// ── CM4 (AC-4): mục paths là thư mục trần đọc như <thư mục>/** ─────────────────────────────────────────────────────────
// Kho có thêm E4 `paths: [tests/thu-muc]` (thư mục có thật, không glob); lượt 1 ở sha A, E4 mã 0.
const E4_THU_MUC = { id: 'E4', cmd: 'config:executors.test.api', paths: ['tests/thu-muc'] };
function khoAc4() {
  const k = FX.dungKhoMau({ evals: [...FX.EVALS_MAU, E4_THU_MUC] });
  k.git('checkout', '-qb', 'vong');
  k.ghi('tests/thu-muc/x.mjs', '// 1\n'); k.ghi('src/a/x.js', '// a1\n'); const A = k.commit('A');
  FX.ghiLuot(k.dir, { round: 1, ts: T(1), sha: A, verdict: 'REJECT', evals: { E1: 0, E2: 1, E3: 0, E4: 0 } });
  return { ...k, A };
}
const VANG_E4 = 'E4: mục paths «tests/thu-muc» là thư mục — đọc như tests/thu-muc/**';
function doCm4(plugins) {
  const sai = [];
  const k = khoAc4();
  k.ghi('tests/thu-muc/x.mjs', '// 2\n'); k.commit('cham thu muc');
  const r = FX.sinhArgs(k.dir, [], { plugins });
  if (r.status !== 0) return { sai: [`CM4 thu-muc: s4-args thoát ${r.status}: ${r.stderr.trim().split('\n').pop()}`] };
  if (ids(r.args).includes('E4')) sai.push('CM4 E4 mang sang khi tệp trong thư mục đổi');
  const vang = dongCo(r.stderr, VANG_E4).length;
  if (vang !== 1) sai.push(`CM4 ${vang} dòng vàng thư mục trần, cần 1`);
  const k2 = khoAc4();
  k2.ghi('docs/khac.md', 'khac\n'); k2.commit('cham docs');
  const r2 = FX.sinhArgs(k2.dir, [], { plugins });
  if (r2.status !== 0) return { sai: [...sai, `CM4 doi-chung: s4-args thoát ${r2.status}: ${r2.stderr.trim().split('\n').pop()}`] };
  if (!ids(r2.args).includes('E4')) sai.push('CM4 doi-chung: E4 không mang sang khi chỉ docs/khac.md đổi');
  return { sai, vang };
}
test('CM4 thu-muc', () => {
  const x = doCm4();
  assert.deepEqual(x.sai, []);
  console.log(`CM4 thu-muc cham: E4 chay · vang ${x.vang} | doi-chung docs: E4 mang`);
});
test('CM4-do thu-muc', () => {
  assert.deepEqual(doCm4(FX.banSaoPlugins()).sai, [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  // Nhát (d) của E11: bỏ phép đọc thư mục trần — mục paths dùng nguyên văn như trước vòng.
  const ban = FX.banSaoPlugins({ 'feature-loop/scripts/carry-plan.mjs': ['const pl = cay ? R.phanLoaiMucPaths(muc, cay) : null;', 'const pl = null;'] });
  const sai = doCm4(ban).sai;
  assert.ok(sai.includes('CM4 E4 mang sang khi tệp trong thư mục đổi'), `bản tiêm phải đỏ đúng thông điệp: ${sai.join(' | ')}`);
  console.log('CM4-do thu-muc: CM4 E4 mang sang khi tệp trong thư mục đổi');
});

// ── CM5 (AC-5): thước của hồ sơ ngoài paths và lệnh config đã đổi thì không mang sang; tệp hồ sơ thì mang ─────────────────
// Kho có E1 (config api, src/a/**), E3 (lệnh trỏ _acceptance/demo/rang/chay.sh, paths rang/**), E5 (config:executors.test.x,
// src/**); lượt 1 ở sha A, ba eval mã 0. Mỗi vế (a)(b)(c) là MỘT commit trên kho riêng.
const EVALS_AC5 = [FX.EVALS_MAU[0], FX.EVALS_MAU[2], { id: 'E5', cmd: 'config:executors.test.x', paths: ['src/**'] }];
function khoAc5() {
  const k = FX.dungKhoMau({ evals: EVALS_AC5 });
  k.git('checkout', '-qb', 'vong');
  const cfg = path.join(k.dir, '_acceptance', 'config.yaml');
  fs.writeFileSync(cfg, fs.readFileSync(cfg, 'utf8').replace('    api: "node --version"\n', '    api: "node --version"\n    x: "node -e 1"\n'));
  k.ghi('src/a/x.js', '// a1\n'); const A = k.commit('A');
  FX.ghiLuot(k.dir, { round: 1, ts: T(1), sha: A, verdict: 'REJECT', evals: { E1: 0, E3: 0, E5: 0 } });
  return { ...k, A, cfg };
}
const lyDo = (s, id) => (dongCo(s, `s4-args: ${id} không mang sang — `)[0] || '');
function doCm5(plugins) {
  const sai = [];
  const sinh = (k) => FX.sinhArgs(k.dir, [], { plugins });
  const ka = khoAc5(); ka.ghi('_acceptance/demo/kiem.mjs', '// kiem\n'); ka.commit('a');
  const a = sinh(ka);
  if (a.status !== 0) return { sai: [`CM5 a: s4-args thoát ${a.status}: ${a.stderr.trim().split('\n').pop()}`] };
  if (ids(a.args).includes('E3')) sai.push('CM5 E3 mang sang khi thước hồ sơ đổi');
  else if (!lyDo(a.stderr, 'E3').includes('kiem.mjs')) sai.push(`CM5 a: lý do chạy lại E3 không nêu kiem.mjs: «${lyDo(a.stderr, 'E3')}»`);
  if (!ids(a.args).includes('E1')) sai.push('CM5 a: E1 không mang sang');
  const kb = khoAc5(); fs.writeFileSync(kb.cfg, fs.readFileSync(kb.cfg, 'utf8').replace('    x: "node -e 1"\n', '    x: "node -e 2"\n')); kb.commit('b');
  const b = sinh(kb);
  if (b.status !== 0) return { sai: [...sai, `CM5 b: s4-args thoát ${b.status}: ${b.stderr.trim().split('\n').pop()}`] };
  if (ids(b.args).includes('E5')) sai.push('CM5 E5 mang sang khi lệnh config đổi');
  else if (!lyDo(b.stderr, 'E5').includes('lệnh đã đổi')) sai.push(`CM5 b: lý do chạy lại E5 không nêu «lệnh đã đổi»: «${lyDo(b.stderr, 'E5')}»`);
  const kc = khoAc5();
  kc.ghi('_acceptance/demo/luat-cham.json', '{}\n');
  kc.ghi('_acceptance/demo/evidence-report.md', '# Evidence\n\n## Iterations\n\n- Round 1 — REJECT\n');
  kc.commit('c');
  const c = sinh(kc);
  if (c.status !== 0) return { sai: [...sai, `CM5 c: s4-args thoát ${c.status}: ${c.stderr.trim().split('\n').pop()}`] };
  if (JSON.stringify(ids(c.args)) !== '["E1","E3","E5"]') sai.push(`CM5 c: mang ${ids(c.args).join(',') || 'không eval nào'}, cần E1,E3,E5`);
  return { sai };
}
test('CM5 a-b-c', () => {
  assert.deepEqual(doCm5().sai, []);
  console.log('CM5 a E3 chay ly-do kiem.mjs · E1 mang | b E5 chay ly-do lenh-doi | c E1,E3,E5 mang');
});
test('CM5-do thuoc-ho-so', () => {
  assert.deepEqual(doCm5(FX.banSaoPlugins()).sai, [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  // Nhát (e) của E11: bỏ phép xét thước của hồ sơ.
  const ban = FX.banSaoPlugins({ 'feature-loop/scripts/carry-plan.mjs': ['const tepThuoc = hoSo && troVaoHoSo(e)', 'const tepThuoc = false && hoSo && troVaoHoSo(e)'] });
  const sai = doCm5(ban).sai;
  assert.ok(sai.includes('CM5 E3 mang sang khi thước hồ sơ đổi'), `bản tiêm phải đỏ đúng thông điệp: ${sai.join(' | ')}`);
  console.log('CM5-do thuoc-ho-so: CM5 E3 mang sang khi thước hồ sơ đổi');
});
test('CM5-do lenh-doi', () => {
  // Phá vế (b) riêng: bỏ phép so lệnh đã giải — E5 phải mang sang và ca đỏ đúng thông điệp.
  const ban = FX.banSaoPlugins({ 'feature-loop/scripts/carry-plan.mjs': ['if (truoc !== nay) {', 'if (false) {'] });
  const sai = doCm5(ban).sai;
  assert.ok(sai.includes('CM5 E5 mang sang khi lệnh config đổi'), `bản tiêm phải đỏ đúng thông điệp: ${sai.join(' | ')}`);
  console.log('CM5-do lenh-doi: CM5 E5 mang sang khi lệnh config đổi');
});

// ── CM6 (AC-6): vật không đổi từ lần REJECT cuối thì chấm lại CÙNG lượt, MỘT lần ──────────────────────────────────────────
// Kho: lượt 1 (sha A) · lượt 2 (sha B) · lượt 3 (sha C, REJECT, E2 mã 1). Mỗi vế dựng kho riêng rồi thêm một commit.
// Vật = lớp `vat` của lib/phan-loai.mjs (tests/** là vật; _acceptance/config.yaml và rang/** là thước).
const CAU_CUNG = 'vật không đổi từ lượt 3 — chấm lại CÙNG lượt, không đếm vào trần';
const CAU_DA = 'lượt 3 đã chấm lại một lần khi vật không đổi';
const FINDING_NANG = { kind: 'finding', ts: T(3), round: 3, inContract: true, severity: 'high', unverified: false };
function khoAc6({ config = '', finding = false } = {}) {
  const k = FX.dungKhoMau({ coOrigin: false, config });
  k.git('checkout', '-qb', 'vong');
  k.ghi('src/a/x.js', '// a1\n'); const A = k.commit('A'); FX.ghiLuot(k.dir, { ...lanR(1, T(1)), sha: A });
  k.ghi('src/a/x.js', '// a2\n'); const B = k.commit('B'); FX.ghiLuot(k.dir, { ...lanR(2, T(2)), sha: B });
  k.ghi('src/b/y.js', '// b1\n'); const C = k.commit('C');
  FX.ghiLuot(k.dir, { ...lanR(3, T(3)), sha: C, them: finding ? [FINDING_NANG] : [] });
  return { ...k, A, B, C };
}
const chamThuoc = (k, n) => { k.ghi('_acceptance/demo/rang/chay.sh', `#!/usr/bin/env bash\necho ok ${n}\n`); return k.commit(`thuoc ${n}`); };
// vế → { kho, round mong, cùng lượt?, dòng «đã chấm lại»? }
const VE_AC6 = {
  a: () => { const k = khoAc6(); chamThuoc(k, 1); return { k, round: 3, cung: true }; },
  b: () => {
    const k = khoAc6(); const S = chamThuoc(k, 1);
    FX.ghiLuot(k.dir, { ...lanR(3, T(4)), sha: S }); chamThuoc(k, 2);
    return { k, round: 4, da: true };
  },
  c: () => { const k = khoAc6(); k.ghi('src/b/y.js', '// b2\n'); k.commit('c'); return { k, round: 4 }; },
  d: () => { const k = khoAc6({ config: '  cung_luot_khi_vat_khong_doi: false\n' }); chamThuoc(k, 1); return { k, round: 4 }; },
  e: () => { const k = khoAc6({ finding: true }); chamThuoc(k, 1); return { k, round: 4 }; },
  f: () => { const k = khoAc6(); k.ghi('tests/x.test.mjs', '// t\n'); k.commit('f'); return { k, round: 4 }; },
  g: () => {
    const k = khoAc6(); const cfg = path.join(k.dir, '_acceptance', 'config.yaml');
    fs.appendFileSync(cfg, '# ghi chu cua kho\n'); k.commit('g');
    return { k, round: 3, cung: true };
  },
  // Review Focus 4: lượt 3 đã có hai round-tally REJECT ở CÙNG sha (chấm lại không commit), rồi chỉ thước đổi → lượt 4.
  // (docs/** là lớp `vat` khi kho không khai t1_skip_globs — nên commit kế chạm thước, không chạm docs.)
  'hai-lan': () => {
    const k = khoAc6(); FX.ghiLuot(k.dir, { ...lanR(3, T(4)), sha: k.C }); chamThuoc(k, 1);
    return { k, round: 4, da: true };
  },
};
function doCm6(ve, plugins) {
  const { k, round, cung = false, da = false } = VE_AC6[ve]();
  const r = FX.sinhArgs(k.dir, [], { plugins });
  if (r.status !== 0) return { sai: [`CM6 ${ve}: s4-args thoát ${r.status}: ${r.stderr.trim().split('\n').pop()}`] };
  const sai = [];
  if (r.args.round !== round) sai.push(`CM6 ${ve} round ${r.args.round}`);
  const coCung = dongCo(r.stderr, 'chấm lại CÙNG lượt').length;
  if (cung && dongCo(r.stderr, CAU_CUNG).length !== 1) sai.push(`CM6 ${ve}: thiếu dòng «${CAU_CUNG}»`);
  if (!cung && coCung) sai.push(`CM6 ${ve}: có dòng «chấm lại CÙNG lượt» khi không được`);
  if (cung && !ids(r.args).includes('E1')) sai.push(`CM6 ${ve}: E1 không mang sang (${ids(r.args).join(',') || 'không eval nào'})`);
  if (da && dongCo(r.stderr, CAU_DA).length !== 1) sai.push(`CM6 ${ve}: thiếu dòng «${CAU_DA}»`);
  return { sai, round: r.args.round, mang: ids(r.args) };
}
const KQ6 = {};
for (const ve of Object.keys(VE_AC6)) {
  test(`CM6 ${ve}`, () => { const x = doCm6(ve); assert.deepEqual(x.sai, []); KQ6[ve] = x; });
}
test('CM6-do a', () => {
  assert.deepEqual(doCm6('a', FX.banSaoPlugins()).sai, [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  // Nhát (f) của E11: bỏ nhánh vật không đổi.
  const ban = FX.banSaoPlugins({ 'feature-loop/scripts/s4-args.mjs': ['if (cl.cungLuot) {', 'if (false) {'] });
  const sai = doCm6('a', ban).sai;
  assert.ok(sai.includes('CM6 a round 4'), `bản tiêm phải đỏ đúng thông điệp: ${sai.join(' | ')}`);
  console.log('CM6-do a: CM6 a round 4');
});
test('CM6 tong', () => {
  for (const ve of ['a', 'b', 'c', 'd', 'e', 'f', 'g']) assert.ok(KQ6[ve], `ca CM6 ${ve} chưa chạy`);
  const nhan = (ve) => `${ve} ${KQ6[ve].round}${ve === 'a' || ve === 'g' ? ' cung-luot' : ''}${ve === 'b' ? ' da-cham-lai' : ''}`;
  console.log(`CM6 ${nhan('a')} mang E1 · ${['b', 'c', 'd', 'e', 'f', 'g'].map(nhan).join(' · ')}`);
});

// ── CM7 (AC-7): chuỗi 18d dựng lại, so bản gốc b51865e5a với cây đang chấm ─────────────────────────────────────────────
// Bản gốc dựng bằng `git archive b51865e5a plugins` (FX.banGoc, sha ghim cứng); nó khai --carry-anchor như hồ sơ thật
// (C18.khaiMocGoc). Cây đang chấm không khai mốc. Mỗi bản chạy chín lần chấm trên một kho mẫu mới.
test('CM7 18d', () => {
  const truoc = C18.chayChuoi({ plugins: path.join(FX.banGoc(), 'plugins'), khaiMoc: C18.khaiMocGoc });
  const sau = C18.chayChuoi({ plugins: path.join(ROOT, 'plugins') });
  assert.deepEqual(truoc.sai, [], 'bản gốc phải chạy trọn chuỗi');
  assert.deepEqual(sau.sai, [], 'cây đang chấm phải chạy trọn chuỗi');
  console.log(`18d truoc: luot ${truoc.luot} · loi-ra ${truoc.loiRa} · mang-sang ${truoc.mangSang} | sau: luot ${sau.luot} · loi-ra ${sau.loiRa} · mang-sang ${sau.mangSang}`);
  console.log(`CM7 lan truoc ${truoc.lan.map((l) => `${l.ten}=${l.round}`).join(' ')} | sau ${sau.lan.map((l) => `${l.ten}=${l.round}`).join(' ')}`);
  assert.ok(sau.luot < truoc.luot, `số lượt phải giảm: ${truoc.luot} → ${sau.luot}`);
  assert.ok(sau.loiRa < truoc.loiRa, `số thẻ «Lối ra» phải giảm: ${truoc.loiRa} → ${sau.loiRa}`);
  assert.ok(sau.mangSang > truoc.mangSang, `số lần mang sang phải tăng: ${truoc.mangSang} → ${sau.mangSang}`);
  console.log('CM7 so sanh dat');
});
test('CM7 de-bai', () => {
  const x = C18.deBai({ plugins: path.join(ROOT, 'plugins') });
  assert.deepEqual(x.sai, []);
  assert.equal(x.round, 8, 'commit kế chỉ chạm thước: chấm lại CÙNG lượt 8');
  assert.deepEqual(x.mang, x.khac, `mọi eval khác phải mang sang: ${x.mang.join(',')}`);
  assert.equal(x.loiRa, null, 'lần chấm lại PASS thì không có thẻ «Lối ra»');
  console.log(`CM7 de-bai: round ${x.round} · mang ${x.mang.length}/${x.khac.length} · loi-ra ${x.loiRa}`);
});

// ── CM10 (AC-10): lời đã có răng thì gỡ khỏi chữ ───────────────────────────────────────────────────────────────────────
// Đọc khuôn luật của đợt và SKILL từ MỘT cây plugins (cây đang chấm, hay bản sao bị tiêm), hạt giống và GUIDE từ gốc kho,
// bảng sổ khoá từ `so-khoa.cjs --bang` của CÙNG cây plugins. → { sai: [] (rỗng = xanh), phan: [vế đạt] }
const HAT_GIONG_DONG = ['2026-12-21-hat-giong-carry-bo-lan-cham-cay-doi.md', '2026-10-11-hat-giong-s4-args-nhanh-chinh-cuc-bo.md',
  '2026-10-17-hat-giong-s4-args-moc-so-main-cuc-bo-cu.md', '2026-11-27-hat-giong-s4-args-goc-so-nhanh-cuc-bo.md'];
const DONG_DONG = 'Trạng thái: đã đóng — luot-cham-chi-sinh-khi-vat-doi';
const CAU_KHAI = 'Round ≥ 2 PHẢI khai đường carry tường minh';
const khoiMarker = (s, ten) => {
  const m = new RegExp(`<!-- <<<${ten} -->\\n([\\s\\S]*?)\\n[ \\t]*<!-- ${ten}>>> -->`).exec(s);
  return m ? m[1] : null;
};
const phangChu = (s) => s.replace(/\s+/g, ' ');
function kiemCm10({ plugins = path.join(ROOT, 'plugins'), root = ROOT } = {}) {
  const sai = [];
  const luat = khoiMarker(fs.readFileSync(path.join(plugins, 'dispatch', 'scripts', 'mau', 'LUAT.md'), 'utf8'), 'LUAT-LUOT-CHAM');
  const luatP = phangChu(luat || '');
  if (!luatP.includes('Điều 1 có răng `vat-khong-doi`')) sai.push('CM10 luật: điều 1 không nêu răng vat-khong-doi');
  if (!luatP.includes('Chỉ điều 2 và điều 3 còn là lời dặn')) sai.push('CM10 luật: không nói chỉ điều 2, 3 còn là lời dặn');
  const skill = fs.readFileSync(path.join(plugins, 'feature-loop', 'skills', 'feature-loop', 'SKILL.md'), 'utf8');
  const tran = phangChu(khoiMarker(skill, 'TRAN-LUOT-LOI-RA') || '');
  const iHoi = tran.indexOf('sinh args trước (`s4-args`');
  const iThe = tran.indexOf('/acceptance-gate:acceptance-card');
  if (iHoi < 0 || !tran.includes('chấm lại CÙNG lượt') || iThe < 0 || iHoi > iThe) sai.push('CM10 trần lượt: không nêu bước sinh args hỏi «cùng lượt» trước thẻ');
  if (phangChu(skill).includes(CAU_KHAI)) sai.push('CM10 skill còn câu khai');
  const dongVc = skill.split('\n').filter((l) => l.includes('verified_commit') && /carry-anchor|làm anchor/.test(l));
  if (dongVc.length) sai.push(`CM10 skill còn luật khai --carry-anchor <verified_commit> (${dongVc.length} dòng)`);
  const s4 = phangChu(skill.slice(skill.indexOf('## S4 — VERIFY'), skill.indexOf('2. Invoke:')));
  if (!s4.includes('Mốc mang sang do MÁY tính từ `run-log.jsonl`') || !s4.includes('cờ tuỳ chọn')) sai.push('CM10 skill: đoạn chuẩn bị args không nói mốc do máy tính, --carry-anchor tuỳ chọn');
  let dong = 0;
  for (const f of HAT_GIONG_DONG) {
    const t = fs.readFileSync(path.join(root, 'docs', 'plans', f), 'utf8');
    if (t.split('\n').includes(DONG_DONG)) dong++; else sai.push(`CM10 hạt giống ${f} thiếu dòng «${DONG_DONG}»`);
  }
  const bang = spawnSync(process.execPath, [path.join(plugins, 'acceptance-gate', 'scripts', 'so-khoa.cjs'), '--bang'], { encoding: 'utf8' });
  const guide = fs.readFileSync(path.join(root, 'GUIDE.md'), 'utf8');
  const a = guide.indexOf('<!-- <<<GUIDE-SO-KHOA -->'); const b = guide.indexOf('<!-- GUIDE-SO-KHOA>>> -->');
  const khoiGuide = a >= 0 && b > a ? guide.slice(guide.indexOf('\n', a) + 1, b) : null;
  if (bang.status !== 0 || khoiGuide !== bang.stdout) sai.push('CM10 GUIDE: bảng sổ khoá lệch đầu ra so-khoa.cjs --bang');
  return { sai, dong };
}
test('CM10 tu-luat', () => {
  const x = kiemCm10();
  assert.deepEqual(x.sai, []);
  console.log(`CM10 luat dieu1 vat-khong-doi · loi-dan 2,3 · tran-luot hoi-s4-args · skill bo-cau-khai · skill bo-verified-commit · hat-giong ${x.dong}/${HAT_GIONG_DONG.length} dong · guide bang`);
});
// Kim của nhát (h) — dùng chung cho CM10-do và CM-DOT.
const KIM_H = ['   Mốc mang sang do MÁY tính từ `run-log.jsonl`', `   ${CAU_KHAI}. Mốc mang sang do MÁY tính từ \`run-log.jsonl\``];
test('CM10-do skill', () => {
  const d = path.join(fs.mkdtempSync(path.join(FX.TMP, 'cm10-')), 'plugins');
  fs.cpSync(path.join(ROOT, 'plugins'), d, { recursive: true });
  assert.deepEqual(kiemCm10({ plugins: d }).sai, [], 'đối chứng dương: bản sao nguyên vẹn phải xanh');
  const f = path.join(d, 'feature-loop', 'skills', 'feature-loop', 'SKILL.md');
  const s = fs.readFileSync(f, 'utf8');
  assert.equal(s.split(KIM_H[0]).length - 1, 1, 'kim phải khớp đúng một lần');
  fs.writeFileSync(f, s.replace(KIM_H[0], KIM_H[1]));
  const sai = kiemCm10({ plugins: d }).sai;
  assert.ok(sai.includes('CM10 skill còn câu khai'), `bản tiêm phải đỏ đúng thông điệp: ${sai.join(' | ')}`);
  console.log('CM10-do skill: CM10 skill còn câu khai');
});

// ── CM-DOT (E11): đột biến hai chiều trên bản sao trọn plugins/ của HEAD ────────────────────────────────────────────────
// Chín nhát (a)–(h) và (h2) của evals.yaml. Mỗi nhát: `git archive HEAD plugins` vào thư mục tạm (FX.banSaoHead), kiểm kim
// khớp ĐÚNG một lần trong tệp đích, tiêm, chạy CHÍNH phép đo của ca tương ứng trên bản tiêm, đòi đỏ đúng thông điệp ghim.
// Trước mọi nhát: bản sao chưa tiêm phải xanh trên cả chín phép đo (đối chứng dương).
const AG_CUA = (pl) => path.join(pl, 'acceptance-gate');
const NHAT = [
  { ma: 'a', tep: 'feature-loop/scripts/lib/moc-mang-sang.mjs',
    kim: ['return { sha: may.sha, dongBao: `--carry-anchor', 'return { sha: khai, dongBao: `--carry-anchor'],
    do: (pl) => doCm1b(pl).sai, ghim: 'CM1 b: E1 chạy lại khi mốc khai lệch' },
  { ma: 'b', tep: 'feature-loop/scripts/carry-plan.mjs',
    kim: ['const lan = dung.filter(l => typeof l.round === \'number\' && l.round <= round);',
      'const lan = lines.filter(l => l && l.kind === \'round-tally\' && typeof l.round === \'number\' && l.round <= round && l.ts && lines.some(e => e && e.evalId && !e.kind && e.ts === l.ts && e.round === l.round));'],
    do: (pl) => doCm2('a', pl).sai, ghim: 'CM2 mang từ lần cây đổi' },
  { ma: 'c', tep: 'feature-loop/scripts/s4-args.mjs',
    kim: ['for (const cand of [`origin/${m[1]}`, m[1]])', 'for (const cand of [m[1], `origin/${m[1]}`])'],
    do: (pl) => doCm3(pl).sai, ghim: 'CM3 vùng vật chứa src/c/z.js' },
  { ma: 'd', tep: 'feature-loop/scripts/carry-plan.mjs',
    kim: ['const pl = cay ? R.phanLoaiMucPaths(muc, cay) : null;', 'const pl = null;'],
    do: (pl) => doCm4(pl).sai, ghim: 'CM4 E4 mang sang khi tệp trong thư mục đổi' },
  { ma: 'e', tep: 'feature-loop/scripts/carry-plan.mjs',
    kim: ['const tepThuoc = hoSo && troVaoHoSo(e)', 'const tepThuoc = false && hoSo && troVaoHoSo(e)'],
    do: (pl) => doCm5(pl).sai, ghim: 'CM5 E3 mang sang khi thước hồ sơ đổi' },
  { ma: 'f', tep: 'feature-loop/scripts/s4-args.mjs',
    kim: ['if (cl.cungLuot) {', 'if (false) {'],
    do: (pl) => doCm6('a', pl).sai, ghim: 'CM6 a round 4' },
  // (g) một bộ đọc gọi thẳng resolveConfigKey với khoá làn may-bat → ca đọc-thẳng đỏ và nêu tên tệp ấy.
  { ma: 'g', tep: 'feature-loop/scripts/lib/lan-khoa.mjs',
    kim: ['const { giaTri: r } = kmd.docKhoa(configText, K_RETRY);', "const r = core.resolveConfigKey(configText, 'feature_loop.repin_retry');"],
    do: (pl) => docThang(pl), ghim: /^feature-loop\/scripts\/lib\/lan-khoa\.mjs:\d+: resolveConfig với khoá viết thẳng$/ },
  { ma: 'h', tep: 'feature-loop/skills/feature-loop/SKILL.md', kim: KIM_H,
    do: (pl) => kiemCm10({ plugins: pl }).sai, ghim: 'CM10 skill còn câu khai' },
  // (h2) mặc định ở lib khác gia_tri_bat của sổ khoá → ca so hai nguồn đỏ và nêu tên khoá.
  { ma: 'h2', tep: 'acceptance-gate/lib/do-san-tren-nen.cjs',
    kim: ['const { giaTri: v } = macDinh().docKhoa(configText, KHOA);',
      "const { giaTri: v } = { giaTri: macDinh().docKhoa(configText, KHOA).nguon === 'mac-dinh' ? 'false' : macDinh().docKhoa(configText, KHOA).giaTri };"],
    do: (pl) => haiNguon(AG_CUA(pl)), ghim: 'feature_loop.red_on_base: lib false ≠ sổ khoá true' },
];
const khopGhim = (sai, ghim) => (typeof ghim === 'string' ? sai.includes(ghim) : sai.some((l) => ghim.test(l)));
const KQ_DOT = { tiem: {}, kim: {} };
let _sach = null;
const banSach = () => (_sach ||= FX.banSaoHead());
test('CM-DOT nguyen-ven', () => {
  const pl = banSach();
  const sai = NHAT.flatMap((n) => n.do(pl).map((l) => `(${n.ma}) ${l}`));
  assert.deepEqual(sai, [], 'đối chứng dương: bản sao chưa tiêm phải xanh trên cả chín phép đo');
  KQ_DOT.nguyenVen = true;
});
for (const n of NHAT) {
  test(`CM-DOT ${n.ma}`, () => {
    const s = fs.readFileSync(path.join(banSach(), n.tep), 'utf8');
    const k = s.split(n.kim[0]).length - 1;
    assert.equal(k, 1, `nhát (${n.ma}): kim khớp ${k} lần trong ${n.tep}, cần đúng 1`);
    KQ_DOT.kim[n.ma] = true;
    const sai = n.do(FX.banSaoHead({ [n.tep]: n.kim }));
    assert.ok(khopGhim(sai, n.ghim), `nhát (${n.ma}) phải đỏ đúng thông điệp «${n.ghim}», nhận: ${sai.join(' | ') || '(xanh)'}`);
    KQ_DOT.tiem[n.ma] = true;
    console.log(`CM-DOT ${n.ma}: ${typeof n.ghim === 'string' ? n.ghim : sai.find((l) => n.ghim.test(l))}`);
  });
}
test('CM-DOT tong', () => {
  assert.ok(KQ_DOT.nguyenVen, 'ca CM-DOT nguyen-ven chưa chạy');
  const tiem = NHAT.filter((n) => KQ_DOT.tiem[n.ma]).length; const kim = NHAT.filter((n) => KQ_DOT.kim[n.ma]).length;
  assert.equal(tiem, NHAT.length); assert.equal(kim, NHAT.length);
  console.log(`CM-DOT nguyen-ven xanh · tiem ${tiem}/${NHAT.length} do dung thong-diep · kim ${kim}/${NHAT.length} khop mot lan`);
});
