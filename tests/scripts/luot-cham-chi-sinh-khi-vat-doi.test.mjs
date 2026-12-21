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
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const FX = await import(pathToFileURL(path.join(ROOT, '_acceptance', 'luot-cham-chi-sinh-khi-vat-doi', 'rang', 'fixture.mjs')).href);
const require = createRequire(import.meta.url);
const AG = path.join(ROOT, 'plugins', 'acceptance-gate');
const SK_JS = path.join(AG, 'scripts', 'so-khoa.cjs');
test.after(() => FX.donTam());

// Kết quả từng phần của một mã ca, gom vào dòng chẩn đoán ở ca «CM<n> tong».
const KQ = { CM8: {} };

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

test('CM8 tong', () => {
  assert.ok(KQ.CM8.kiem, 'ca CM8 kiem chưa chạy');
  console.log([KQ.CM8.kiem, KQ.CM8.doc, KQ.CM8.docThang].filter(Boolean).join(' · '));
});
