// Ca của hồ sơ so-khoa-mot-nguon (SK-01…SK-09 = AC-1…AC-9; AC-10 ở tests/dieu-phoi/so-khoa-auto-merge.test.mjs).
//
// Fixture do CODE sinh trong lượt; mọi đường suy từ vị trí tệp này. Mỗi ca «-do» chạy CHÍNH phép đo trên bản sao bị tiêm,
// SAU khi bản lành xanh trên cùng fixture, và ghim thông điệp. Ca SK-09 đọc cấu hình kho tiêu thụ trên máy chấm và chỉ in
// tên khoá, số đếm (luật 18 của đợt: không in giá trị hay nội dung kho).
//
// Chạy: node --test tests/scripts/so-khoa.test.mjs · một phần: --test-name-pattern
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { realpathSync, cpSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync, readdirSync, statSync, existsSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runWorkflow } from '../workflows/harness.mjs';
import * as FX from './giu-tuoi-fixture.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const AG = path.join(ROOT, 'plugins', 'acceptance-gate');
const require = createRequire(import.meta.url);
const SK_JS = path.join(AG, 'scripts', 'so-khoa.cjs');
const PREMERGE = path.join(AG, 'scripts', 'pre-merge-check.sh');
const WF = path.join(ROOT, 'plugins', 'feature-loop', 'workflows', 'acceptance-verify.js');
const S4ARGS = path.join(ROOT, 'plugins', 'feature-loop', 'scripts', 's4-args.mjs');
const TMP = mkdtempSync(path.join(tmpdir(), 'so-khoa-'));
const BASE = '07ef2561efc2bf3b38f6fd244be0ee84382ed970';
const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const git = (d, ...a) => execFileSync('git', ['-C', d, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const W = (d, rel, s) => { const f = path.join(d, rel); mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, s); };
const sk = require(SK_JS);

// Bản sao lib/ + scripts/ của acceptance-gate (tiêm vào bản sao, không đụng cây).
function banSao(tiem = {}) {
  const d = mkdtempSync(path.join(TMP, 'ag-'));
  for (const x of ['lib', 'scripts', 'skills', '.claude-plugin']) if (existsSync(path.join(AG, x))) cpSync(path.join(AG, x), path.join(d, x), { recursive: true });
  for (const [rel, f] of Object.entries(tiem)) {
    const p = path.join(d, rel);
    const s = readFileSync(p, 'utf8'); const t = f(s);
    assert.notEqual(t, s, `bước tiêm không đổi gì ở ${rel}`);
    writeFileSync(p, t);
  }
  return d;
}
const napBan = (d) => {
  for (const k of Object.keys(require.cache)) if (k.startsWith(d)) delete require.cache[k];
  return { sk: require(path.join(d, 'scripts', 'so-khoa.cjs')), core: require(path.join(d, 'lib', 'evidence-core.cjs')), d };
};
const LANH = napBan(banSao());

// ── SK-01 ────────────────────────────────────────────────────────────────────────────────────────────────────────
const BO_DOC_TU_DO = [ // kiểm kê 01/12: bộ đọc regex tự do ngoài các mẫu quét được
  'enforcement', 'gap_probe', 'recheck', 'signoff.required_for', 'risk_tiers.stale_scope', 'feature_loop.models',
  'feature_loop.ship_default', 'production.nhanh', 'dieu_phoi.goi_dot', 'lo_trinh.tep', 'lo_trinh.chan', 'tin_hieu.nguon',
  'tri_thuc.noi', 'feature_loop.merge_on_signoff', 'feature_loop.red_on_base', 'signoff.require_human_commit',
  'signoff.agent_authors', 'feature_loop.review_skill',
];
function cacTep(d, ra = []) {
  for (const t of readdirSync(d)) {
    if (t === 'node_modules' || t === 'vendor' || t.startsWith('.')) continue;
    const p = path.join(d, t); const s = statSync(p);
    if (s.isDirectory()) cacTep(p, ra);
    else if (/\.(cjs|mjs|js|sh)$/.test(t)) ra.push(p);
  }
  return ra;
}
function quetKhoa(thuMucs) {
  const tep = thuMucs.flatMap((d) => cacTep(d));
  const khoa = new Set(BO_DOC_TU_DO);
  for (const f of tep) {
    const s = readFileSync(f, 'utf8');
    for (const m of s.matchAll(/resolveConfig(?:Key|List)\(\s*[\w.]+\s*,\s*['"]([a-z_][\w-]*(?:\.[\w-]+)+)['"]/g)) khoa.add(m[1]);
    for (const m of s.matchAll(/docDanhSachKhoa\(\s*[\w.]+\s*,\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g)) khoa.add(`${m[1]}.${m[2]}`);
    for (const m of s.matchAll(/configList\(\s*[\w.]+\s*,\s*['"]([\w-]+)['"]/g)) khoa.add(`*.${m[1]}`);
    if (/config\.yaml/.test(s)) for (const m of s.matchAll(/const KHOA\s*=\s*['"]([a-z_][\w.]*)['"]/g)) khoa.add(m[1]);
  }
  return { n: tep.length, khoa: [...khoa] };
}
function thieuTrongSo(khoa) {
  return khoa.filter((k) => {
    if (k.startsWith('*.')) return !sk.SO_KHOA.some((d) => d.khoa.endsWith(`.${k.slice(2)}`));
    if (sk.dongCua(k)) return false;
    return !sk.SO_KHOA.some((d) => d.khoa.startsWith(`${k}.`)); // khoá cha của một khối (vd tro_ly_quyet_dinh)
  });
}

test('SK-01 do-phu', () => {
  const q = quetKhoa([path.join(ROOT, 'plugins')]);
  const thieu = thieuTrongSo(q.khoa);
  console.log(`quét ${q.n} tệp · ${q.khoa.length} khoá · thiếu ${thieu.length}`);
  assert.deepEqual(thieu, [], `sổ thiếu khoá: ${thieu.join(', ')}`);
  assert.ok(q.khoa.length >= 30, `quét ra quá ít khoá (${q.khoa.length}) — mẫu quét hỏng?`);
  assert.ok(sk.SO_KHOA.length >= 60, `sổ có ${sk.SO_KHOA.length} dòng, mong ≥ 60`);
});

test('SK-01 truong', async () => {
  const TRUONG = ['khoa', 'tep', 'giai_thich', 'lan', 'thuoc', 'loi_ich', 'danh_doi', 'cach_dao'];
  for (const d of sk.SO_KHOA) {
    for (const t of TRUONG) assert.ok(typeof d[t] === 'string' && d[t].trim(), `${d.khoa}: trường ${t} rỗng`);
    assert.ok(Array.isArray(d.ten_cu), `${d.khoa}: ten_cu phải là mảng`);
    assert.ok('dieu_kien' in d && 'so_do' in d, `${d.khoa}: thiếu dieu_kien hay so_do`);
    assert.ok(sk.LAN.includes(d.lan), `${d.khoa}: lan «${d.lan}» ngoài bốn giá trị`);
    if (d.so_do) assert.ok(existsSync(path.join(ROOT, d.so_do.nguon)), `${d.khoa}: nguồn số đo không tồn tại: ${d.so_do.nguon}`);
  }
  assert.equal(new Set(sk.SO_KHOA.map((d) => `${d.tep}:${d.khoa}`)).size, sk.SO_KHOA.length, 'sổ có dòng trùng');
  const { KHOA_CAU_HINH } = await import(pathToFileURL(path.join(ROOT, 'plugins', 'dispatch', 'scripts', 'hinh-dang.mjs')).href);
  const dp = new Set(sk.SO_KHOA.filter((d) => d.tep === 'dieu-phoi.config.json').map((d) => d.khoa));
  const thieu = KHOA_CAU_HINH.filter((k) => !dp.has(k));
  assert.deepEqual(thieu, [], `sổ thiếu khoá dieu-phoi.config.json: ${thieu.join(', ')}`);
});

test('SK-01-do khoa-la', () => {
  const tep = path.join(AG, 'scripts', 'dinh-tuyen-may.cjs');
  const lanh = mkdtempSync(path.join(TMP, 'quet-lanh-')); cpSync(tep, path.join(lanh, 'x.cjs'));
  assert.deepEqual(thieuTrongSo(quetKhoa([path.join(ROOT, 'plugins'), lanh]).khoa), [], 'đối chứng dương: bản lành phải xanh');
  const tiem = mkdtempSync(path.join(TMP, 'quet-tiem-'));
  writeFileSync(path.join(tiem, 'x.cjs'), `${readFileSync(tep, 'utf8')}\nconst _t = '';\ncore.resolveConfigKey(_t, 'feature_loop.khoa_la');\n`);
  const thieu = thieuTrongSo(quetKhoa([path.join(ROOT, 'plugins'), tiem]).khoa);
  assert.deepEqual(thieu, ['feature_loop.khoa_la'], `mutant phải đỏ đúng một khoá, nhận: ${thieu.join(', ')}`);
  console.log(`sổ thiếu khoá: ${thieu.join(', ')}`);
});

// ── SK-02 ────────────────────────────────────────────────────────────────────────────────────────────────────────
const DOI = [
  ['feature_loop.route_out_of_contract', 'ngoai_n_tu_dinh_tuyen'],
  ['feature_loop.merge_on_signoff', 'gop_theo_loi_ky'],
  ['feature_loop.red_on_base', 'do_san_tren_nen'],
];
const cfg = (ten, v) => `schema_version: 1\nfeature_loop:\n  suite_keys:\n    - executors.test.api\n  ${ten}: ${v}\n`;
const chay = (f) => { try { return String(f()); } catch (e) { return `LOI ${e.message}`; } };
async function boDoc(ban) {
  const dtm = require(path.join(ban.d, 'scripts', 'dinh-tuyen-may.cjs'));
  const dsn = require(path.join(ban.d, 'lib', 'do-san-tren-nen.cjs'));
  const { khoaGopTheoLoi } = await import(`${pathToFileURL(path.join(ROOT, 'plugins', 'dispatch', 'scripts', 'gop.mjs')).href}`);
  return {
    'resolveConfigKey': (moi, t) => chay(() => ban.core.resolveConfigKey(t, moi)),
    'dinh-tuyen-may': (moi, t) => (moi.endsWith('route_out_of_contract') ? chay(() => dtm.docKhoa(t).bat) : 'khong-ap'),
    'do-san-tren-nen': (moi, t) => (moi.endsWith('red_on_base') ? chay(() => dsn.khoaTuText(t)) : 'khong-ap'),
    'khoaGopTheoLoi': (moi, t) => (moi.endsWith('merge_on_signoff') ? chay(() => khoaGopTheoLoi(t, ban.sk.chuanHoa)) : 'khong-ap'),
  };
}
function vePhaiGop(moi, t) { // vế viết-trần của gate-card, đọc qua chính khối mã của thẻ trên văn bản
  if (!moi.endsWith('merge_on_signoff')) return 'khong-ap';
  const src = readFileSync(path.join(AG, 'scripts', 'gate-card.js'), 'utf8');
  const a = src.indexOf('const cfgGop = require('); const b = src.indexOf('const GOP_THEO_LOI = ');
  assert.ok(a > 0 && b > a, 'không tìm thấy khối KHO_BAT_GOP trong gate-card.js');
  const than = src.slice(a, b).replace("read(path.join(root, '_acceptance', 'config.yaml'))", 'T');
  // eslint-disable-next-line no-new-func
  return String(new Function('T', 'require', 'path', '__dirname', 'evidenceCore', `${than}; return KHO_BAT_GOP;`)(t, require, path, path.join(AG, 'scripts'), require(path.join(AG, 'lib', 'evidence-core.cjs'))));
}

async function maTran(ban, inRa = false) {
  const bd = await boDoc(ban);
  const lech = [];
  for (const [moi, cu] of DOI) {
    for (const v of ['true', 'false', '"co"']) {
      const leafMoi = moi.split('.').pop();
      const tMoi = cfg(leafMoi, v); const tCu = cfg(cu, v); const tVang = cfg('khoa_khac', v);
      for (const [ten, f] of [...Object.entries(bd), ['gate-card', vePhaiGop]]) {
        const rMoi = f(moi, tMoi); const rCu = f(moi, tCu); const rVang = f(moi, tVang);
        if (rCu !== rMoi) lech.push(`feature_loop.${cu} · cũ đọc ra ${rCu === 'undefined' ? 'null' : rCu} · mới đọc ra ${rMoi} (${ten}, ${v})`);
        // Hồ sơ luot-cham-chi-sinh-khi-vat-doi: khoá làn may-bat vắng = giá trị bật của nó (red_on_base vắng → true).
        const batVang = ban.sk.dongCua(moi) && ban.sk.dongCua(moi).lan === 'may-bat' ? ban.sk.dongCua(moi).gia_tri_bat : null;
        if (![...['null', 'false', 'khong-ap'], ...(batVang ? [batVang] : [])].includes(rVang) && !rVang.startsWith('{')) lech.push(`${moi} · vắng đọc ra ${rVang} (${ten})`);
        if (inRa) console.log(`${moi} · ${v} · ${ten} → mới ${rMoi} · cũ ${rCu} · vắng ${rVang} · ${rCu === rMoi ? 'đúng' : 'LỆCH'}`);
      }
      if (v === '"co"') {
        const r = bd['dinh-tuyen-may'](moi, tCu);
        if (r !== 'khong-ap' && !r.includes(moi)) lech.push(`${moi} · lỗi giá trị sai không nêu tên mới: ${r}`);
      }
    }
  }
  return lech;
}

test('SK-02 ma-tran', async () => {
  const lech = await maTran(LANH, true);
  assert.deepEqual(lech, [], lech.join('\n'));
});

test('SK-02 dung-tung-byte', () => {
  const yaml = cacTepYaml(path.join(ROOT, 'tests'));
  let n = 0;
  for (const f of yaml) {
    const t = readFileSync(f, 'utf8');
    if (DOI.some(([, cu]) => t.includes(cu))) continue;
    assert.equal(sk.chuanHoa(t).text, t, `chuanHoa đổi byte của ${path.relative(ROOT, f)}`);
    n++;
  }
  const kit = readFileSync(path.join(ROOT, '_acceptance', 'config.yaml'), 'utf8').split('\n')
    .filter((l) => !/^\s+(ngoai_n_tu_dinh_tuyen|gop_theo_loi_ky|do_san_tren_nen):/.test(l)).join('\n');
  assert.equal(sk.chuanHoa(kit).text, kit, 'chuanHoa đổi byte của config.yaml kit sau khi bỏ tên cũ');
  console.log(`đúng từng byte: ${n} tệp yaml dưới tests/ + config.yaml của kit`);
  assert.ok(n >= 1);
});
function cacTepYaml(d, ra = []) {
  for (const t of readdirSync(d)) {
    if (t === 'node_modules') continue;
    const p = path.join(d, t); const s = statSync(p);
    if (s.isDirectory()) cacTepYaml(p, ra); else if (/\.ya?ml$/.test(t)) ra.push(p);
  }
  return ra;
}

const KHONG_PHAI_KHOA = [
  ['chú thích', 'feature_loop:\n  red_on_base: true\n#   do_san_tren_nen: false\n'],
  ['khối cha khác', 'design_floor:\n  do_san_tren_nen: x\nfeature_loop:\n  red_on_base: true\n'],
  ['thụt lề khác', 'feature_loop:\n  models:\n    do_san_tren_nen: x\n  red_on_base: true\n'],
];
function xetKhongPhaiKhoa(ban) {
  const sai = [];
  for (const [ten, t] of KHONG_PHAI_KHOA) {
    const r = ban.sk.chuanHoa(t);
    if (r.text !== t || r.vang.length || r.do.length) sai.push(`chú thích bị đọc như khoá: do_san_tren_nen (${ten})`);
    const v = chay(() => ban.core.resolveConfigKey(t, 'feature_loop.red_on_base'));
    if (v !== 'true') sai.push(`${ten}: red_on_base đọc ra ${v}`);
  }
  return sai;
}
test('SK-02 khong-phai-khoa', () => { assert.deepEqual(xetKhongPhaiKhoa(LANH), []); });

test('SK-02-do bo-chu-thich', () => {
  assert.deepEqual(xetKhongPhaiKhoa(LANH), [], 'đối chứng dương');
  const ban = napBan(banSao({ 'scripts/so-khoa.cjs': (s) => s.replace("    const l = dong[i];\n    if (laChuThich(l)) continue;", "    const l = dong[i].replace(/^#\\s*/, '  ');\n    if (/^\\s*$/.test(l)) continue;") }));
  const sai = xetKhongPhaiKhoa(ban);
  assert.ok(sai.some((x) => x.startsWith('chú thích bị đọc như khoá: do_san_tren_nen')), `mutant phải đỏ, nhận: ${sai.join(' | ')}`);
  console.log(sai[0]);
});

test('SK-02-do bo-ten-cu', async () => {
  assert.deepEqual(await maTran(LANH), [], 'đối chứng dương');
  const ban = napBan(banSao({ 'scripts/so-khoa.cjs': (s) => s.replace("ten_cu: ['feature_loop.ngoai_n_tu_dinh_tuyen']", 'ten_cu: []') }));
  const lech = await maTran(ban);
  assert.ok(lech.includes('feature_loop.ngoai_n_tu_dinh_tuyen · cũ đọc ra null · mới đọc ra true (resolveConfigKey, true)'), `mutant phải đỏ, nhận: ${lech.join(' | ')}`);
  console.log(lech[0]);
});

// ── SK-03 ────────────────────────────────────────────────────────────────────────────────────────────────────────
function xetHaiTen(ban) {
  const sai = [];
  for (const [moi, cu] of DOI) {
    const leaf = moi.split('.').pop();
    const cung = `feature_loop:\n  ${leaf}: true\n  ${cu}: "true"  # ghi chú\n`;
    const r1 = ban.sk.chuanHoa(cung);
    if (r1.vang.length !== 1 || r1.do.length) sai.push(`${moi} · cùng giá trị: vàng ${r1.vang.length} · đỏ ${r1.do.length}`);
    if (chay(() => ban.core.resolveConfigKey(cung, moi)) !== 'true') sai.push(`${moi} · cùng giá trị mà không đọc ra true`);
    const khac = `feature_loop:\n  ${leaf}: true\n  ${cu}: false\n`;
    const r2 = ban.sk.chuanHoa(khac);
    if (!r2.do.length) { sai.push(`${moi} · hai tên khác giá trị mà không đỏ`); continue; }
    let e = null; try { ban.core.resolveConfigKey(khac, moi); } catch (x) { e = x; }
    if (!e || e.khoa !== moi || !e.message.includes(`feature_loop.${cu}`) || !e.message.includes(moi) || !/true/.test(e.message) || !/false/.test(e.message)) sai.push(`${moi} · lỗi đọc không nêu đủ hai tên, hai giá trị: ${e && e.message}`);
  }
  return sai;
}
test('SK-03 hai-ten', () => {
  assert.deepEqual(xetHaiTen(LANH), []);
  const d = mkdtempSync(path.join(TMP, 'kho-do-'));
  W(d, '_acceptance/config.yaml', 'feature_loop:\n  red_on_base: true\n  do_san_tren_nen: false\n');
  const r = spawnSync(process.execPath, [SK_JS, '--kiem', '--root', d], { encoding: 'utf8' });
  assert.equal(r.status, 1, `--kiem phải thoát 1, nhận ${r.status}`);
  assert.match(r.stdout, /✖ feature_loop\.red_on_base: true ≠ feature_loop\.do_san_tren_nen: false/);
});
test('SK-03-do bo-so', () => {
  assert.deepEqual(xetHaiTen(LANH), [], 'đối chứng dương');
  const ban = napBan(banSao({ 'scripts/so-khoa.cjs': (s) => s.replace('if (m0.gia_tri === x.gia_tri)', 'if (true)') }));
  const sai = xetHaiTen(ban);
  assert.ok(sai.includes('feature_loop.red_on_base · hai tên khác giá trị mà không đỏ'), `mutant phải đỏ, nhận: ${sai.join(' | ')}`);
  console.log(sai.find((x) => x.includes('red_on_base')));
});

// ── SK-04 ────────────────────────────────────────────────────────────────────────────────────────────────────────
function khoiBash(src = readFileSync(PREMERGE, 'utf8')) {
  const a = src.indexOf('# <<<DOC-CAU-HINH-BASH'); const b = src.indexOf('# DOC-CAU-HINH-BASH>>>');
  assert.ok(a >= 0 && b > a, 'không rút được khối DOC-CAU-HINH-BASH từ pre-merge-check.sh');
  return src.slice(a, b);
}
function docBash(khoi, t, leaf) {
  const d = mkdtempSync(path.join(TMP, 'bash-'));
  writeFileSync(path.join(d, 'khoi.sh'), khoi); writeFileSync(path.join(d, 'cfg.yaml'), t);
  const r = spawnSync('bash', ['-c', `source "${d}/khoi.sh"; SO_KHOA_JS="${SK_JS}"; do_="$(cau_hinh_chuan "${d}/cfg.yaml" "${d}/out.yaml")"; if [ -n "$do_" ]; then echo DO; else cfg_gia_tri "${d}/out.yaml" feature_loop ${leaf}; fi`], { encoding: 'utf8' });
  return r.stdout.trim();
}
const CACH_VIET = (leaf, cu) => [
  ['mới', `feature_loop:\n  ${leaf}: true\n`], ['cũ', `feature_loop:\n  ${cu}: true\n`],
  ['cả hai cùng', `feature_loop:\n  ${leaf}: true\n  ${cu}: true\n`], ['cả hai khác', `feature_loop:\n  ${leaf}: true\n  ${cu}: false\n`],
  ['vắng', 'feature_loop:\n  khac: 1\n'], ['chú thích', `feature_loop:\n  ${leaf}: true\n#   ${cu}: false\n`],
];
function soBashJs(khoi) {
  const lech = [];
  for (const [moi, cu] of DOI) {
    const leaf = moi.split('.').pop();
    for (const [ten, t] of CACH_VIET(leaf, cu)) {
      const b = docBash(khoi, t, leaf);
      let j; try { j = LANH.core.resolveConfigKey(t, moi) ?? ''; } catch { j = 'DO'; }
      if (b !== j) lech.push(`bash · ${ten} · ${moi} · ${b || 'rỗng'} ≠ ${j || 'rỗng'}`);
    }
  }
  return lech;
}
test('SK-04 bash-js', () => {
  const lech = soBashJs(khoiBash());
  assert.deepEqual(lech, [], lech.join('\n'));
  console.log(`bash = JS ở ${DOI.length * 6} ô`);
});

function khoThu(cfgText) {
  const d = mkdtempSync(path.join(TMP, 'pm-'));
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  W(d, '_acceptance/config.yaml', cfgText); W(d, 'README.md', 'x\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'goc');
  return d;
}
const chayPM = (pm, d) => spawnSync('bash', [pm, d, '--base', 'main'], { encoding: 'utf8' });
const loc = (s) => s.split('\n').filter((l) => /^(VIOLATION|NOTE|WARNING|pre-merge-check:)/.test(l)).join('\n');
// Kho thử có hồ sơ thật (làn ghim lại của cây ghi dòng pin) mà kết luận pre-merge PHỤ THUỘC khoá đổi tên: dòng pin cuối
// mang nhãn «đỏ sẵn trên nền» cho E1 đỏ, nên luật của evidence-core đọc `feature_loop.red_on_base` — bật thì vế hỏng là
// «không có dòng nền», tắt/vắng thì «khoá tắt». (Finding t8 của lượt chấm 1: kho không hồ sơ thì phép bằng nhau không đỏ
// được.) Sửa một trường của dòng pin do làn ghi — cùng cách ô giả của ho-so-da-ky-giu-tuoi.
test.after(() => FX.donDep());
function khoDoSan(dongKhoa) {
  const k = FX.mkKhoGiuTuoi({ hoSo: ['H1'], khoa: true });
  k.git('checkout', '-q', '-b', 'vong');
  const p = '_acceptance/H1/run-log.jsonl';
  const ls = k.doc(p).split('\n').filter(Boolean);
  const i = ls.map((l) => JSON.parse(l).kind).lastIndexOf('repin');
  assert.ok(i >= 0, 'làn không ghi dòng pin');
  const o = JSON.parse(ls[i]); o.evals_exit.E1 = 1; o.do_san = { E1: { run_id: 'nen-x', thong_diep_bam: 'a'.repeat(64) } };
  ls[i] = JSON.stringify(o);
  const cfg = k.doc('_acceptance/config.yaml');
  assert.ok(cfg.includes('  do_san_tren_nen: true\n'), 'fixture đổi khuôn config');
  k.commit({ [p]: `${ls.join('\n')}\n`, '_acceptance/config.yaml': cfg.replace('  do_san_tren_nen: true\n', dongKhoa) }, 'vong');
  return k.root;
}
const locRun = (s) => loc(s).replace(/"repin-[^"]+"/g, '"<run>"');
function xetPmThat(pm) {
  const sai = [];
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi: red_on_base vắng nay = bật. Tên cũ chỉ phân biệt được với «vắng» khi khai
  // TẮT — nên phép so dùng false ở cả hai tên, đối chứng là tên mới khai true.
  const [cu, moi, bat] = ['  do_san_tren_nen: false\n', '  red_on_base: false\n', '  red_on_base: true\n'].map((d) => chayPM(pm, khoDoSan(d)));
  if (cu.status !== moi.status) sai.push(`pm-that · mã thoát lệch tên cũ ${cu.status} ≠ tên mới ${moi.status}`);
  if (locRun(cu.stdout) !== locRun(moi.stdout)) sai.push('pm-that · tên cũ cho kết luận khác tên mới');
  if (locRun(moi.stdout) === locRun(bat.stdout)) sai.push('pm-that · khoá không đổi kết luận — phép so không đỏ được');
  if (!/nhãn đỏ sẵn trên nền không đạt: khoá feature_loop\.red_on_base tắt/.test(moi.stdout)) sai.push('pm-that · tên mới khai false không ra «khoá tắt»');
  return sai;
}
test('SK-04 pre-merge-that', () => {
  assert.deepEqual(xetPmThat(PREMERGE), []);
  const nen = 'schema_version: 1\nenforcement: strict\nrecheck: strict\nfeature_loop:\n  suite_keys:\n    - executors.test.api\n';
  const khac = chayPM(PREMERGE, khoThu(`${nen}  red_on_base: true\n  do_san_tren_nen: false\n`));
  assert.equal(khac.status, 1, 'hai tên khác giá trị phải làm lưới đỏ');
  assert.match(khac.stdout, /VIOLATION \[config\]: feature_loop\.red_on_base: true ≠ feature_loop\.do_san_tren_nen: false/);
});
test('SK-04 thieu-so-khoa', () => {
  const truoc = mkdtempSync(path.join(TMP, 'truoc-'));
  execFileSync('tar', ['-x', '-C', truoc], { input: execFileSync('git', ['-C', ROOT, 'archive', BASE, 'plugins/acceptance-gate/scripts', 'plugins/acceptance-gate/lib'], { maxBuffer: 256 * 1024 * 1024 }) });
  const sau = banSao(); rmSync(path.join(sau, 'scripts', 'so-khoa.cjs'));
  const t = 'schema_version: 1\nenforcement: strict\ngap_probe: advisory\nrisk_tiers:\n  stale_scope: paths\n';
  const a = chayPM(path.join(truoc, 'plugins/acceptance-gate/scripts/pre-merge-check.sh'), khoThu(t));
  const b = chayPM(path.join(sau, 'scripts/pre-merge-check.sh'), khoThu(t));
  assert.equal(a.status, b.status);
  assert.equal(loc(a.stdout), loc(b.stdout), 'thiếu so-khoa.cjs mà đầu ra lệch bản trước vòng');
});
test('SK-04-do bo-chuan-hoa', () => {
  assert.deepEqual(soBashJs(khoiBash()), [], 'đối chứng dương');
  const tiem = khoiBash().replace('if [ -f "$SO_KHOA_JS" ] && command -v node >/dev/null 2>&1; then', 'if false; then');
  const lech = soBashJs(tiem);
  assert.ok(lech.includes('bash · cũ · feature_loop.merge_on_signoff · rỗng ≠ true'), `mutant phải đỏ, nhận: ${lech.join(' | ')}`);
  console.log(lech.find((x) => x.includes('merge_on_signoff')));
  // Bản sao pre-merge không có so-khoa.cjs (không chuẩn hoá tên cũ ở cả bash lẫn evidence-core): pre-merge thật trên kho
  // tên cũ phải cho kết luận khác tên mới — chiều đỏ của «SK-04 pre-merge-that».
  const ban = banSao(); rmSync(path.join(ban, 'scripts', 'so-khoa.cjs'));
  const saiPm = xetPmThat(path.join(ban, 'scripts', 'pre-merge-check.sh'));
  assert.ok(saiPm.includes('pm-that · tên cũ cho kết luận khác tên mới'), `mutant pre-merge phải đỏ, nhận: ${saiPm.join(' | ')}`);
  console.log('pm-that · tên cũ cho kết luận khác tên mới');
});

// ── SK-05 ────────────────────────────────────────────────────────────────────────────────────────────────────────
const bamCay = (d) => sha256(cacTepCay(d).map((f) => `${f}\0${readFileSync(f, 'utf8')}`).join('\n'));
function cacTepCay(d, ra = []) { for (const t of readdirSync(d)) { const p = path.join(d, t); if (statSync(p).isDirectory()) cacTepCay(p, ra); else ra.push(p); } return ra.sort(); }
function xetKiem(skJs) {
  const d = mkdtempSync(path.join(TMP, 'kiem-'));
  W(d, '_acceptance/config.yaml', 'schema_version: 1\nla_top: 1\nfeature_loop:\n  gop_theo_loi_ky: true\n  khoa_go_sai: 1\n');
  const truoc = bamCay(d);
  const r = spawnSync(process.execPath, [skJs, '--kiem', '--root', d], { encoding: 'utf8' });
  const sai = [];
  if (r.status !== 0) sai.push(`--kiem thoát ${r.status}: ${r.stderr}`);
  const out = r.stdout;
  for (const row of sk.SO_KHOA.filter((x) => x.tep === 'config.yaml')) {
    const n = out.split('\n').filter((l) => l.startsWith(`${row.khoa} · `)).length;
    if (n !== 1) sai.push(`${row.khoa} · xuất hiện ${n} lần`);
    if (row.lan !== 'khai-bao' && !row.so_do) {
      const i = out.split('\n').findIndex((l) => l.startsWith(`${row.khoa} · `));
      const loi = out.split('\n')[i + 2] || '';
      if (!loi.includes('chưa đo được')) sai.push(`${row.khoa.split('.').pop()} · thiếu chưa đo được`);
      for (const t of ['Lợi:', 'Mất:', 'Đảo:']) if (!loi.includes(t)) sai.push(`${row.khoa} · thiếu ${t}`);
    }
  }
  if ((out.match(/^⚠ /gm) || []).length !== 1) sai.push('số cờ vàng khác 1');
  if (!/^\? la_top$/m.test(out) || !/^\? feature_loop\.khoa_go_sai$/m.test(out)) sai.push('khối khoá lạ thiếu khoá lạ');
  const j = JSON.parse(spawnSync(process.execPath, [skJs, '--kiem', '--root', d, '--json'], { encoding: 'utf8' }).stdout);
  if (j.khoa.length !== sk.SO_KHOA.filter((x) => x.tep === 'config.yaml').length) sai.push('--json khác tập khoá');
  if (bamCay(d) !== truoc) sai.push('--kiem đổi byte của kho');
  return sai;
}
test('SK-05 kiem', () => { assert.deepEqual(xetKiem(SK_JS), []); });
test('SK-05-do loi-ich-rong', () => {
  assert.deepEqual(xetKiem(SK_JS), [], 'đối chứng dương');
  const d = banSao({ 'scripts/lenh-so-khoa.cjs': (s) => s.replace('— ${sk.CHUA_DO}', '') });
  const sai = xetKiem(path.join(d, 'scripts', 'so-khoa.cjs'));
  assert.ok(sai.includes('route_out_of_contract · thiếu chưa đo được'), `mutant phải đỏ, nhận: ${sai.join(' | ')}`);
  console.log('route_out_of_contract · thiếu chưa đo được');
});

// ── SK-06 ────────────────────────────────────────────────────────────────────────────────────────────────────────
const giua = (s, a, b) => { const i = s.indexOf(a); const j = s.indexOf(b); assert.ok(i >= 0 && j > i, `không tìm thấy khối ${a}`); return s.slice(s.indexOf('\n', i) + 1, j); };
const INIT = path.join(AG, 'commands', 'acceptance-init.md');
function xetKhuon(skJs) {
  const sai = [];
  const ra = spawnSync(process.execPath, [skJs, '--khuon'], { encoding: 'utf8' }).stdout;
  const doc = giua(readFileSync(INIT, 'utf8'), '# <<<INIT-FEATURE-LOOP-KEYS', '# INIT-FEATURE-LOOP-KEYS>>>');
  if (doc !== ra) {
    for (const l of doc.split('\n').filter(Boolean)) if (!ra.includes(l)) { const m = l.match(/([a-z_]+):/); sai.push(`khuôn init lệch sổ: thiếu ${m ? m[1] : l}`); }
    if (!sai.length) sai.push('khuôn init lệch sổ');
  }
  return sai;
}
test('SK-06 khuon', () => {
  assert.deepEqual(xetKhuon(SK_JS), []);
  const doc = readFileSync(INIT, 'utf8');
  const k = giua(doc, '# <<<INIT-FEATURE-LOOP-KEYS', '# INIT-FEATURE-LOOP-KEYS>>>');
  assert.match(k, /model_carry_cmd:/); assert.match(k, /review_skill:/);
  assert.match(k, /^ {2}route_out_of_contract: true/m, 'route_out_of_contract phải mở (không chú thích)');
  assert.match(giua(doc, '<!-- <<<INIT-CI-COPY-LIST -->', '<!-- INIT-CI-COPY-LIST>>> -->'), /scripts\/so-khoa\.cjs` → `scripts\/`/);
});
test('SK-06 guide', () => {
  const ra = spawnSync(process.execPath, [SK_JS, '--bang'], { encoding: 'utf8' }).stdout;
  assert.equal(giua(readFileSync(path.join(ROOT, 'GUIDE.md'), 'utf8'), '<!-- <<<GUIDE-SO-KHOA -->', '<!-- GUIDE-SO-KHOA>>> -->'), ra, 'khối GUIDE-SO-KHOA lệch sổ');
});
test('SK-06-do bo-model-carry', () => {
  assert.deepEqual(xetKhuon(SK_JS), [], 'đối chứng dương');
  const d = banSao({ 'scripts/so-khoa.cjs': (s) => s.replace(/ {2}kb\('feature_loop\.model_carry_cmd'[^\n]*\n/, '') });
  const sai = xetKhuon(path.join(d, 'scripts', 'so-khoa.cjs'));
  assert.ok(sai.includes('khuôn init lệch sổ: thiếu model_carry_cmd'), `mutant phải đỏ, nhận: ${sai.join(' | ')}`);
  console.log('khuôn init lệch sổ: thiếu model_carry_cmd');
});

// ── SK-07 ────────────────────────────────────────────────────────────────────────────────────────────────────────
// Hồ sơ luot-cham-chi-sinh-khi-vat-doi (M5, chủ kho lật ở Cổng Phạm vi 21/12): làn máy bật nay nghĩa là BẬT MẶC ĐỊNH,
// đúng năm khoá của lớp lượt chấm; ba khoá cũ của làn (repin_parallel_suites, route_out_of_contract, lo_trinh.chan) về
// chinh-sach.
const LAN_DA_PHE = ['feature_loop.cung_luot_khi_vat_khong_doi', 'feature_loop.red_on_base', 'feature_loop.repin_retry', 'feature_loop.suites_after_evals', 'risk_tiers.stale_scope'];
const lanMay = (s) => s.SO_KHOA.filter((d) => d.lan === 'may-bat').map((d) => d.khoa).sort();
function xetLan(s) { return lanMay(s).filter((k) => !LAN_DA_PHE.includes(k)).map((k) => `làn máy bật ngoài danh sách đã phê: ${k}`); }
test('SK-07 lan-da-phe', () => { assert.deepEqual(lanMay(sk), LAN_DA_PHE); });
test('SK-07-do them-lan', () => {
  assert.deepEqual(xetLan(sk), [], 'đối chứng dương');
  // red_on_base đã ở làn máy bật (hồ sơ luot-cham-chi-sinh-khi-vat-doi) — mutant đẩy một khoá chinh-sach khác sang.
  const ban = napBan(banSao({ 'scripts/so-khoa.cjs': (s) => s.replace("khoa: 'feature_loop.duong_nen_doc_lai', tep: 'config.yaml', ten_cu: [], lan: 'chinh-sach'", "khoa: 'feature_loop.duong_nen_doc_lai', tep: 'config.yaml', ten_cu: [], lan: 'may-bat'") }));
  const sai = xetLan(ban.sk);
  assert.deepEqual(sai, ['làn máy bật ngoài danh sách đã phê: feature_loop.duong_nen_doc_lai']);
  console.log(sai[0]);
});
function khoBat(cfgText, settings = null) {
  const d = mkdtempSync(path.join(TMP, 'bat-'));
  W(d, '_acceptance/config.yaml', cfgText);
  if (settings) W(d, '.claude/settings.json', JSON.stringify(settings));
  return d;
}
const batSan = (skJs, d, write) => spawnSync(process.execPath, [skJs, '--bat-san', '--root', d, ...(write ? ['--write'] : [])], { encoding: 'utf8' });
const docCfg = (d) => readFileSync(path.join(d, '_acceptance', 'config.yaml'), 'utf8');
function xetBatSan(skJs) {
  const sai = [];
  const cl = require(path.join(AG, 'lib', 'chan-lo-trinh.cjs'));
  const roadmap = { enabledPlugins: { [cl.khoaBat()]: true } };
  const nen = 'schema_version: 1\nfeature_loop:\n  suite_keys:\n    - executors.test.api\n';
  const ca = {
    a: khoBat(nen), b: khoBat(`${nen}  route_out_of_contract: false\n`),
    c: khoBat(`${nen}lo_trinh:\n  tep: docs/plan/lo-trinh.json\n`, roadmap), d: khoBat(`${nen}lo_trinh:\n  tep: docs/plan/lo-trinh.json\n`),
  };
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi: làn may-bat nay bật mặc định — `--bat-san` là đường đọc cũ: không ghi byte nào
  // (cả với --write, cả khi điều kiện lộ trình đạt), in đúng một dòng «bật mặc định» cho mỗi khoá may-bat.
  const mayBat = sk.SO_KHOA.filter((x) => x.lan === 'may-bat' && x.tep === 'config.yaml').map((x) => `${x.khoa}: bật mặc định — không cần ghi`);
  for (const [ten, d] of Object.entries(ca)) {
    const truoc = docCfg(d);
    const thu = batSan(skJs, d, false);
    if (docCfg(d) !== truoc) sai.push(`${ten}: chạy thử đổi byte`);
    const w = batSan(skJs, d, true);
    const sau = docCfg(d);
    if (sau !== truoc) sai.push(ten === 'b' ? 'bat-san · ghi đè route_out_of_contract: false' : `${ten}: --bat-san --write đổi byte`);
    for (const r of [thu, w]) {
      if (r.status !== 0) sai.push(`${ten}: --bat-san thoát ${r.status}`);
      const ls = r.stdout.split('\n').filter(Boolean);
      if (JSON.stringify(ls) !== JSON.stringify(mayBat)) sai.push(`${ten}: đầu ra khác ${mayBat.length} dòng «bật mặc định»: ${ls.join(' | ')}`);
    }
  }
  return { sai, ca };
}
test('SK-07 bat-san', () => { const { sai } = xetBatSan(SK_JS); assert.deepEqual(sai, []); });
test('SK-07 vang-la-cu', () => {
  const d = khoBat('schema_version: 1\nfeature_loop:\n  suite_keys:\n    - executors.test.api\n');
  const dtm = require(path.join(AG, 'scripts', 'dinh-tuyen-may.cjs'));
  assert.equal(dtm.docKhoa(docCfg(d)).bat, false, 'khoá vắng phải là tắt');
});
test('SK-07-do ghi-de', () => {
  assert.deepEqual(xetBatSan(SK_JS).sai, [], 'đối chứng dương');
  // Mutant: --bat-san quay về ghi (đi đường --nang --bat của route_out_of_contract) — kho chưa khai phải đỏ vì đổi byte.
  const KIM = 'ma = batSan(root);';
  const d = banSao({ 'scripts/lenh-so-khoa.cjs': (s) => {
    assert.equal(s.split(KIM).length, 2, `kim «${KIM}» phải khớp đúng một lần`);
    return s.replace(KIM, "ma = nang(root, { bat: ['feature_loop.route_out_of_contract'], write: laCo(a, '--write') }).ma;");
  } });
  const { sai } = xetBatSan(path.join(d, 'scripts', 'so-khoa.cjs'));
  assert.ok(sai.includes('a: --bat-san --write đổi byte'), `mutant phải đỏ, nhận: ${sai.join(' | ')}`);
  console.log('a: --bat-san --write đổi byte');
});

// ── SK-08 ────────────────────────────────────────────────────────────────────────────────────────────────────────
const SLUG = 'demo';
function khoS4(khai) {
  const d = mkdtempSync(path.join(TMP, 's4-'));
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  W(d, '_acceptance/config.yaml', `schema_version: 1\nexecutors:\n  test:\n    api: "echo x"\nfeature_loop:\n  suite_keys:\n    - executors.test.api\n${khai ? `  review_skill: ${khai}\n` : ''}risk_tiers:\n  t1_skip_globs:\n    - "docs/**"\n`);
  W(d, `_acceptance/${SLUG}/contract.md`, `---\nschema_version: 1\nslug: ${SLUG}\nrisk_tier: T2\nstatus: implemented\n---\n\n# Acceptance Contract: ${SLUG}\n\n## Acceptance Criteria\n\n- AC-1: Given a, When b, Then c.\n`);
  W(d, `_acceptance/${SLUG}/evals.yaml`, `schema_version: 1\nfeature_slug: ${SLUG}\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: test\n    cmd: config:executors.test.api\n    paths: [src/a.js]\n    expected: in ra x\n`);
  W(d, `_acceptance/${SLUG}/run-log.jsonl`, '');
  W(d, '.claude/skills/soat/SKILL.md', '# soát\n');
  W(d, 'src/a.js', '// a\n');
  git(d, 'add', '-A'); git(d, 'commit', '-qm', 'goc');
  git(d, 'checkout', '-qb', 'vong'); W(d, 'src/a.js', '// a v1\n'); git(d, 'add', '-A'); git(d, 'commit', '-qm', 'vat');
  return d;
}
const s4 = (d, out) => spawnSync(process.execPath, [S4ARGS, '--slug', SLUG, '--root', d, '--ag-root', AG, '--diff-base', 'main', '--out', out], { encoding: 'utf8' });
test('SK-08 s4-args', () => {
  const d1 = khoS4('.claude/skills/soat/SKILL.md'); const o1 = path.join(d1, 'a.json');
  const r1 = s4(d1, o1); assert.equal(r1.status, 0, r1.stderr);
  const a1 = JSON.parse(readFileSync(o1, 'utf8'));
  assert.equal(realpathSync(a1.reviewSkillPath), realpathSync(path.join(d1, '.claude/skills/soat/SKILL.md'))); assert.equal(a1.reviewSkillDeclared, true);
  const d2 = khoS4('.claude/skills/vang/SKILL.md'); const o2 = path.join(d2, 'a.json');
  const r2 = s4(d2, o2); assert.equal(r2.status, 2); assert.match(r2.stderr, /\.claude\/skills\/vang\/SKILL\.md/); assert.ok(!existsSync(o2), 'không được sinh tệp');
  const d3 = khoS4(null); const o3 = path.join(d3, 'a.json');
  assert.equal(s4(d3, o3).status, 0);
  const a3 = JSON.parse(readFileSync(o3, 'utf8'));
  assert.ok(!('reviewSkillPath' in a3) && !('reviewSkillDeclared' in a3), 'kho không khai thì args không có hai trường');
});

const ARGS_WF = (o = {}) => ({
  slug: SLUG, round: 1, riskTier: 'T2', evals: [{ id: 'E1', criterion: 'AC-1', executor: 'test', cmd: 'echo x', ref: 'config:executors.test.api', expected: 'x' }],
  suiteCommands: [], diffBase: 'main', repoRoot: '/repo', personasPath: '/p', templatePath: '/t', invokedAt: '2026-12-01T00:00:00Z', invokedSha: 'a'.repeat(40), ...o,
});
const traLoi = (c) => {
  const l = c.label;
  if (l.startsWith('machine:')) return { exitCode: 0, outputTail: 'x\n__EXIT=0', runId: 'rid-1', cannotRun: false };
  if (l.startsWith('review:')) return { findings: [] };
  if (l.startsWith('refute:')) return { refuted: true, reason: 'x' };
  if (l.startsWith('baseline:')) return { results: [] };
  if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: 'a'.repeat(40) };
  if (l === 'synthesize:report') return { report: '# r', findings: '# f' };
  return null;
};
async function xetPhanQuyet(src) {
  const sai = [];
  const thieu = await runWorkflow(WF, ARGS_WF({ reviewSkillDeclared: true }), traLoi, src);
  if (thieu.result.verdict !== 'BLOCKED') sai.push(`review_skill khai mà thiếu reviewSkillPath vẫn ${thieu.result.verdict}`);
  else if (!JSON.stringify(thieu.result.blocked).includes('quy trình soát của kho')) sai.push('BLOCKED không nêu quy trình soát của kho');
  const du = await runWorkflow(WF, ARGS_WF({ reviewSkillDeclared: true, reviewSkillPath: '/repo/SKILL.md' }), traLoi, src);
  if (JSON.stringify(du.result.blocked || []).includes('quy trình soát của kho')) sai.push('đủ đường mà vẫn chặn vì quy trình soát');
  return { sai, du };
}
test('SK-08 phan-quyet', async () => {
  const { sai } = await xetPhanQuyet();
  assert.deepEqual(sai, []);
  const truocSrc = execFileSync('git', ['-C', ROOT, 'show', `${BASE}:plugins/feature-loop/workflows/acceptance-verify.js`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const a = await runWorkflow(WF, ARGS_WF(), traLoi, truocSrc); const b = await runWorkflow(WF, ARGS_WF(), traLoi);
  assert.equal(b.result.verdict, a.result.verdict, 'args không khai: verdict lệch bản trước vòng');
});
test('SK-08-do bo-ve', async () => {
  assert.deepEqual((await xetPhanQuyet()).sai, [], 'đối chứng dương');
  const src = readFileSync(WF, 'utf8').replace('if (args.reviewSkillDeclared === true && !(typeof', 'if (false && !(typeof');
  const { sai } = await xetPhanQuyet(src);
  assert.ok(sai.some((x) => x.startsWith('review_skill khai mà thiếu reviewSkillPath vẫn PASS')), `mutant phải đỏ, nhận: ${sai.join(' | ')}`);
  console.log('review_skill khai mà thiếu reviewSkillPath vẫn PASS');
});

// trangThaiSoat: 'khong' (args không mang hai trường) · 'dat' (làn soát kho chạy) · 'rong' (có đường mà vùng vật rỗng).
// cu: hồ sơ đã ký từ trước, nằm ở nhánh chính — PR không chạm nó.
async function khoArgsTay(khai, trangThaiSoat, { cu = false } = {}) {
  const d = mkdtempSync(path.join(TMP, 'at-'));
  execFileSync('git', ['init', '-q', '-b', 'main', d]);
  git(d, 'config', 'user.email', 't@t.t'); git(d, 'config', 'user.name', 'T');
  W(d, '_acceptance/config.yaml', `schema_version: 1\nenforcement: strict\nfeature_loop:\n  suite_keys:\n    - executors.test.api\n${khai ? '  review_skill: .claude/skills/soat/SKILL.md\n' : ''}`);
  W(d, 'README.md', 'x\n'); git(d, 'add', '-A'); git(d, 'commit', '-qm', 'goc');
  if (!cu) git(d, 'checkout', '-qb', 'vong');
  // Dòng bang-dieu-kien do lượt chấm THẬT sinh (harness vm): args không mang hai trường → hàng soat-kho khong-chay.
  const thamSo = { khong: {}, dat: { reviewSkillPath: '/repo/SKILL.md', vungVat: ['src/**'], diffFiles: ['src/a.js'] }, rong: { reviewSkillPath: '/repo/SKILL.md', vungVat: [], diffFiles: ['docs/a.md'] } }[trangThaiSoat];
  const r = await runWorkflow(WF, ARGS_WF(thamSo), traLoi);
  const bang = r.result.runLog.filter((l) => l.includes('"kind":"bang-dieu-kien"'));
  W(d, `_acceptance/${SLUG}/run-log.jsonl`, `${r.result.runLog.join('\n')}\n`);
  W(d, `_acceptance/${SLUG}/contract.md`, `---\nschema_version: 1\nslug: ${SLUG}\nrisk_tier: T2\nstatus: verified\napproved_by: T\napproved_at: 2026-12-01\n---\n\n# C\n\n## Acceptance Criteria\n\n- AC-1: Given a, When b, Then c.\n`);
  W(d, `_acceptance/${SLUG}/evidence-report.md`, '---\nverdict: PASS\nhuman_signoff: Phan Le Manh 2026-12-01\n---\n\n# r\n');
  W(d, 'src/a.js', '// a\n'); git(d, 'add', '-A'); git(d, 'commit', '-qm', 'ho so');
  if (cu) { git(d, 'checkout', '-qb', 'vong'); W(d, 'src/b.js', '// b\n'); git(d, 'add', '-A'); git(d, 'commit', '-qm', 'viec khac'); }
  const soat = bang.length ? (JSON.parse(bang[bang.length - 1]).hang.find((h) => h.ma === 'soat-kho') || {}).trang_thai : null;
  return { d, soat };
}
const CAU_SOAT = 'kho khai quy trình soát mà lượt chấm chạy thiếu nó';
async function xetArgsTay(pm) {
  const sai = [];
  const k1 = await khoArgsTay(true, 'khong');
  const o1 = chayPM(pm, k1.d).stdout;
  if (!o1.includes(`VIOLATION [${SLUG}]: ${CAU_SOAT}`)) sai.push('args-tay · pre-merge im');
  const k3 = await khoArgsTay(false, 'khong');
  if (chayPM(pm, k3.d).stdout.includes(CAU_SOAT)) sai.push('kho không khai mà vẫn ra dòng soát');
  // Hồ sơ đã ký từ trước, PR không chạm: kho mới bật khoá không bị đọc lại hồ sơ cũ (đối chứng dương: k1 — cùng hồ sơ trong diff thì đỏ).
  const k4 = await khoArgsTay(true, 'khong', { cu: true });
  if (chayPM(pm, k4.d).stdout.includes(CAU_SOAT)) sai.push('ho-so-cu · pre-merge doc lai ho so ngoai diff');
  // Vùng vật rỗng: lượt chấm bỏ làn soát kho theo thiết kế — PASS ấy gộp được.
  const k5 = await khoArgsTay(true, 'rong');
  if (k5.soat !== 'khong-chay') sai.push(`vung-rong · lượt chấm ghi soat-kho ${k5.soat}, mong khong-chay`);
  else if (chayPM(pm, k5.d).stdout.includes(CAU_SOAT)) sai.push('vung-rong · pre-merge chan PASS bo qua theo thiet ke');
  return { sai, soat: k1.soat };
}
test('SK-08 args-tay', async () => {
  const { sai, soat } = await xetArgsTay(PREMERGE);
  assert.equal(soat, 'khong-chay', `lượt chấm thiếu tham số phải ghi soat-kho khong-chay, nhận ${soat}`);
  assert.deepEqual(sai, []);
  // Đối chứng dương: cùng hồ sơ, lượt chấm có làn soát kho đạt → không dòng ấy.
  const k2 = await khoArgsTay(true, 'dat');
  if (k2.soat === 'dat') assert.ok(!chayPM(PREMERGE, k2.d).stdout.includes(CAU_SOAT), 'làn soát đạt mà vẫn ra dòng soát');
  else console.log(`đối chứng dương: harness không dựng được làn soát đạt (soat-kho=${k2.soat}) — vế này chỉ đo bằng ca kho không khai`);
});
test('SK-08-do pre-merge-im', async () => {
  assert.deepEqual((await xetArgsTay(PREMERGE)).sai, [], 'đối chứng dương');
  const d = banSao({ 'scripts/pre-merge-check.sh': (s) => s.replace('  if [ -n "$REVIEW_SKILL" ] && slug_in_diff "$slug"; then\n    _sk_tt=', '  if false; then\n    _sk_tt=') });
  const { sai } = await xetArgsTay(path.join(d, 'scripts', 'pre-merge-check.sh'));
  assert.ok(sai.includes('args-tay · pre-merge im'), `mutant phải đỏ, nhận: ${sai.join(' | ')}`);
  console.log('args-tay · pre-merge im');
  // Mutant: bỏ giới hạn diff → hồ sơ cũ bị đọc lại.
  const d2 = banSao({ 'scripts/pre-merge-check.sh': (s) => s.replace('  if [ -n "$REVIEW_SKILL" ] && slug_in_diff "$slug"; then', '  if [ -n "$REVIEW_SKILL" ]; then') });
  const s2 = (await xetArgsTay(path.join(d2, 'scripts', 'pre-merge-check.sh'))).sai;
  assert.ok(s2.includes('ho-so-cu · pre-merge doc lai ho so ngoai diff'), `mutant giới hạn diff phải đỏ, nhận: ${s2.join(' | ')}`);
  console.log('ho-so-cu · pre-merge doc lai ho so ngoai diff');
  // Mutant: bên đọc thôi nhận bo_qua vung-vat-rong → PASS bỏ qua theo thiết kế bị chặn.
  const d3 = banSao({ 'scripts/pre-merge-check.sh': (s) => s.replace('h.bo_qua==="vung-vat-rong"', 'h.bo_qua==="khong-khop"') });
  const s3 = (await xetArgsTay(path.join(d3, 'scripts', 'pre-merge-check.sh'))).sai;
  assert.ok(s3.includes('vung-rong · pre-merge chan PASS bo qua theo thiet ke'), `mutant vùng rỗng phải đỏ, nhận: ${s3.join(' | ')}`);
  console.log('vung-rong · pre-merge chan PASS bo qua theo thiet ke');
});

// ── SK-09 ────────────────────────────────────────────────────────────────────────────────────────────────────────
// Kho ghim: kho kit và ba kho tiêu thụ, tìm ở thư mục anh em của checkout chính (cha của git-common-dir).
const KHO_GHIM = [['delivery-loop', BASE], ['onehub-inventory', '6038c5d4'], ['onehub-quy-hang', 'f7218b5f'], ['crm', '074c10a18']];
const GOC_ANH_EM = path.dirname(path.dirname(path.resolve(ROOT, git(ROOT, 'rev-parse', '--git-common-dir'))));
const truocVong = (() => {
  const d = mkdtempSync(path.join(TMP, 'core-truoc-'));
  execFileSync('tar', ['-x', '-C', d], { input: execFileSync('git', ['-C', ROOT, 'archive', BASE, 'plugins/acceptance-gate'], { maxBuffer: 256 * 1024 * 1024 }) });
  return require(path.join(d, 'plugins/acceptance-gate/lib/evidence-core.cjs'));
})();
function xetKho(moiCore) {
  const dong = []; const sai = []; let doc = 0; let tieuThu = 0;
  for (const [kho, sha] of KHO_GHIM) {
    const d = path.join(GOC_ANH_EM, kho);
    let t = null;
    try { t = execFileSync('git', ['-C', d, 'show', `${sha}:_acceptance/config.yaml`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch { /* dưới */ }
    if (t == null) { dong.push(`không đọc được ở đây: ${kho}`); continue; }
    doc++; if (kho !== 'delivery-loop') tieuThu++;
    let k = 0; let lech = 0;
    for (const row of sk.SO_KHOA.filter((x) => x.tep === 'config.yaml' && !x.khoa.includes('*'))) {
      const tenViet = row.ten_cu.find((c) => truocVong.resolveConfigKey(t, c) != null || truocVong.resolveConfigList(t, c).length) || row.khoa;
      const cu = JSON.stringify([truocVong.resolveConfigKey(t, tenViet), truocVong.resolveConfigList(t, tenViet)]);
      let moi;
      try { moi = JSON.stringify([moiCore.resolveConfigKey(t, row.khoa), moiCore.resolveConfigList(t, row.khoa)]); } catch (e) { moi = `LOI ${e.message}`; }
      k++;
      if (sha256(cu) !== sha256(moi)) { lech++; sai.push(`${kho} · ${row.khoa} · băm lệch`); }
    }
    const tenCu = sk.SO_KHOA.flatMap((r) => r.ten_cu).filter((c) => truocVong.resolveConfigKey(t, c) != null).length;
    const r = sk.chuanHoa(t);
    if (r.vang.length !== tenCu) sai.push(`${kho} · cờ vàng ${r.vang.length} ≠ tên cũ ${tenCu}`);
    if (r.do.length) sai.push(`${kho} · đỏ ${r.do.length}`);
    dong.push(`${kho} @${sha.slice(0, 8)} · ${k} khoá · cờ vàng ${r.vang.length} = tên cũ ${tenCu} · lệch ${lech}`);
  }
  return { dong, sai, doc, tieuThu };
}
// Máy không có kho kit VÀ ≥1 kho tiêu thụ ở thư mục anh em (máy CI): hai ca BỎ QUA với đúng lý do KHONG_DOC — không xanh
// suông, không đỏ vì hạ tầng. `rang/chay.sh AC-9` đọc lý do ấy và thoát 3; mọi lý do bỏ qua khác vẫn thoát 1.
const KHONG_DOC = 'không đọc được kho kit và ≥1 kho tiêu thụ ở đây — thoát 3';
const DOC_DUOC = (() => { const r = xetKho(LANH.core); return r.doc >= 1 && r.tieuThu >= 1; })();
test('SK-09 kho-tieu-thu', (t) => {
  const r = xetKho(LANH.core);
  for (const l of r.dong) console.log(l);
  if (!DOC_DUOC) { t.skip(KHONG_DOC); return; }
  assert.deepEqual(r.sai, []);
});
test('SK-09-do bam-lech', (t) => {
  if (!DOC_DUOC) { t.skip(KHONG_DOC); return; }
  assert.deepEqual(xetKho(LANH.core).sai, [], 'đối chứng dương');
  const ban = napBan(banSao({ 'lib/evidence-core.cjs': (s) => s.replace('function resolveConfigList(configText, dottedKey) {\n  const ch = chuanCfg(configText, dottedKey);', "function resolveConfigList(configText, dottedKey) {\n  if (dottedKey === 'feature_loop.suite_keys') return ['tiem'];\n  const ch = chuanCfg(configText, dottedKey);") }));
  const sai = xetKho(ban.core).sai;
  assert.ok(sai.some((x) => /· feature_loop\.suite_keys · băm lệch$/.test(x)), `mutant phải đỏ, nhận: ${sai.join(' | ')}`);
  console.log(sai.find((x) => x.includes('suite_keys')));
});
