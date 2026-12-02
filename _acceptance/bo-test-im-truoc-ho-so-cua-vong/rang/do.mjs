#!/usr/bin/env node
// rang/do.mjs — ca đo của hồ sơ bo-test-im-truoc-ho-so-cua-vong (hàng TC9). Mỗi ca in «PASS: [<ca>]» hoặc
// «FAIL: [<ca>] — …» cùng một dòng số đo «<ca> …». Chọn ca: đối số (`BT1,BT2`) hoặc DO_CASES. `--dem`: đếm hồ sơ có báo
// cáo ở trạng thái báo-cáo-cũ trên cây này (ngưỡng mở lại của giới hạn đã khai).
//
// BT1 = AC-1 · BT2 = AC-2 · BT3 = AC-3 (chung một bản sao cây) · BT4 = AC-4 · BT5 = AC-5 · BT6 = AC-6 · BT7 = AC-7.
// Bản sao cây = git worktree tạm ở HEAD (gỡ khi xong); hồ sơ neo đưa về lượt 1 bằng git checkout d160afb5 trong bản sao.
// Đường dẫn suy từ vị trí tệp này — không hardcode gốc kho.
import { spawnSync, execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync, mkdirSync, readdirSync, existsSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const GOC = path.resolve(HERE, '..', '..', '..');
const NEO = 'anh-ui-check-tren-the-ky';
const NEO_LUOT1 = 'd160afb5';
const LICH_SU = { do: '1b38a2ca', xanh: '38cd5ec8' };
const VI_TU = 'tests/scripts/mirror-sync-grandfather.mjs';
const L05_TEP = 'tests/scripts/lan-status-not-run.test.mjs';
const DONG_BO_QUA = s => `bỏ qua báo cáo cũ của hồ sơ chưa chấm xong: ${s}`;

const git = (dir, ...a) => execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 }).trim();
let soDat = 0, soDo = 0;
const dat = (ca, dong) => { soDat++; console.log(dong); console.log(`PASS: [${ca}]`); };
const doLoi = (ca, dong) => { soDo++; console.log(dong); console.log(`FAIL: [${ca}] — ${dong}`); };

// ── Bản sao cây (worktree tạm) ───────────────────────────────────────────────────────────────────────────────────
const banSao = [];
function taoBanSao(rev) {
  const d = path.join(realpathSync(mkdtempSync(path.join(tmpdir(), 'btim-'))), 'cay');
  git(GOC, 'worktree', 'add', '--detach', '-q', d, rev);
  banSao.push(d);
  return d;
}
function goBanSao() {
  for (const d of banSao) { try { git(GOC, 'worktree', 'remove', '--force', d); } catch { rmSync(d, { recursive: true, force: true }); } }
  try { git(GOC, 'worktree', 'prune'); } catch { /* bỏ qua */ }
}
process.on('exit', goBanSao);
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => { goBanSao(); process.exit(130); });

// ── Chạy bốn ca quét trên một cây; trả { ket: PASS|FAIL|VANG, khoi: dòng của ca + dòng lỗi, out } ─────────────────────
const CA_QUET = {
  JR11b: { tep: 'tests/scripts/core-untouched.test.mjs', args: [], env: {}, dau: /^\s*(PASS|FAIL): JR11b\b/ },
  DV4a: { tep: 'tests/scripts/premerge-repin.test.mjs', args: [], env: {}, dau: /^\s*(PASS|FAIL): DV4a\b/ },
  L05: { tep: L05_TEP, args: [], env: { LSNR_CASES: 'L05' }, dau: /^\s*([✓✗]) L05\b/ },
  'HK-AC7': { tep: 'tests/scripts/hskt.test.mjs', args: ['HK-AC7-dot-bien'], env: {}, dau: /^\s*(PASS|FAIL): HK-AC7-dot-bien\b/ },
};
function chayCa(cay, ten) {
  const c = CA_QUET[ten];
  const r = spawnSync(process.execPath, [path.join(cay, c.tep), ...c.args], { cwd: cay, encoding: 'utf8', env: { ...process.env, ...c.env }, maxBuffer: 256 * 1024 * 1024 });
  const out = (r.stdout || '') + '\n' + (r.stderr || '');
  const dong = out.split('\n');
  const i = dong.findIndex(l => c.dau.test(l));
  if (i < 0) return { ket: 'VANG', khoi: '', out, ma: r.status };
  const m = c.dau.exec(dong[i]);
  const ket = (m[1] === 'PASS' || m[1] === '✓') ? 'PASS' : 'FAIL';
  // Khối của ca = dòng đầu + các dòng thụt sau nó (thông điệp lỗi), dừng ở dòng ca kế.
  const khoi = [dong[i]];
  for (let j = i + 1; j < dong.length && /^\s{3,}\S/.test(dong[j]) && !/^\s*(PASS|FAIL):|^\s*[✓✗] /.test(dong[j]); j++) khoi.push(dong[j]);
  return { ket, khoi: khoi.join('\n'), out, ma: r.status };
}
const demBoQua = (out, slug) => out.split('\n').filter(l => l.trim().startsWith(DONG_BO_QUA(slug))).length;
const demMoiBoQua = out => out.split('\n').filter(l => l.includes('bỏ qua báo cáo cũ của hồ sơ chưa chấm xong:')).length;

// ── Dựng trạng thái hồ sơ trong bản sao ──────────────────────────────────────────────────────────────────────────
function duaNeoVeLuot1(cay) {
  rmSync(path.join(cay, '_acceptance', NEO), { recursive: true, force: true });
  git(cay, 'checkout', NEO_LUOT1, '--', `_acceptance/${NEO}`);
  const st = trangThai(cay, NEO);
  if (st !== 'implemented') throw new Error(`đưa hồ sơ neo về lượt 1: trạng thái «${st}», kỳ vọng implemented`);
  if (!existsSync(path.join(cay, '_acceptance', NEO, 'evidence-report.md'))) throw new Error('đưa hồ sơ neo về lượt 1: thiếu evidence-report.md');
}
function trangThai(cay, slug) {
  const c = readFileSync(path.join(cay, '_acceptance', slug, 'contract.md'), 'utf8');
  return (/^status:[ \t]*(\S+)/m.exec(c.split(/\n---/)[0]) || [])[1];
}
function datTrangThai(cay, slug, st) {
  const p = path.join(cay, '_acceptance', slug, 'contract.md');
  const c = readFileSync(p, 'utf8');
  const moi = c.replace(/^status:[ \t]*\S+/m, `status: ${st}`);
  if (moi === c && trangThai(cay, slug) !== st) throw new Error(`không đổi được status của ${slug}`);
  writeFileSync(p, moi);
}
function chonNanNhan(cay, mien) {
  const acc = path.join(cay, '_acceptance');
  for (const s of readdirSync(acc).sort()) {
    if (s === NEO || mien.has(s)) continue;
    const rp = path.join(acc, s, 'evidence-report.md');
    if (!existsSync(rp) || !existsSync(path.join(acc, s, 'contract.md'))) continue;
    if (trangThai(cay, s) !== 'signed-off') continue;
    if (!/^verdict:\s*PASS\s*$/m.test(readFileSync(rp, 'utf8').split('\n---')[0])) continue;
    const r = spawnSync(process.execPath, [path.join(cay, 'plugins/acceptance-gate/scripts/recheck-evidence.cjs'), rp], { cwd: cay, encoding: 'utf8' });
    if (r.status === 0) return s;   // xanh trước tiêm — đối chứng dương của chính nạn nhân
  }
  return null;
}

// ── BT1 · BT2 · BT3 (chung một bản sao) ──────────────────────────────────────────────────────────────────────────
// Tập dòng bỏ qua trong một đầu ra: Map slug → { n: số dòng, st: trạng thái in }.
function tapBoQua(out) {
  const m = new Map();
  for (const l of out.split('\n')) {
    const x = /bỏ qua báo cáo cũ của hồ sơ chưa chấm xong: (\S+) \(([^)]+)\)/.exec(l);
    if (x) m.set(x[1], { n: (m.get(x[1])?.n || 0) + 1, st: x[2] });
  }
  return m;
}
// Tập kỳ vọng của bản sao = vị từ của CHÍNH bản sao (so tương đối: từ lượt 2 nó chứa hồ sơ của vòng này).
async function viTuCuaCay(cay) {
  const m = await import(pathToFileURL(path.join(cay, VI_TU)).href + `?v=${Date.now()}`);
  if (typeof m.baoCaoCuCuaVong !== 'function') throw new Error(`${VI_TU} chưa có baoCaoCuCuaVong`);
  return m;
}
const khopTap = (tap, ky) => JSON.stringify([...tap.keys()].sort()) === JSON.stringify([...ky].sort()) && [...tap.values()].every(v => v.n === 1);
const fmtTap = tap => `[${[...tap.entries()].map(([k, v]) => `${k}×${v.n}`).join(',')}]`;

async function bt123(chon) {
  const cay = taoBanSao('HEAD');
  const ten4 = ['JR11b', 'DV4a', 'L05', 'HK-AC7'];
  const ten3 = ['JR11b', 'DV4a', 'L05'];
  if (chon.has('BT1')) {
    const kyDc = (await viTuCuaCay(cay)).baoCaoCuCuaVong(cay).map(x => x.slug);
    const dc = Object.fromEntries(ten4.map(t => [t, chayCa(cay, t)]));
    const dcPass = ten4.filter(t => dc[t].ket === 'PASS').length;
    const dcTapDung = ten3.every(t => khopTap(tapBoQua(dc[t].out), kyDc));
    duaNeoVeLuot1(cay);
    const r = Object.fromEntries(ten4.map(t => [t, chayCa(cay, t)]));
    const kyNeo = [...new Set([...kyDc, NEO])];
    const boQua = ten3.filter(t => { const tp = tapBoQua(r[t].out); return khopTap(tp, kyNeo) && tp.get(NEO)?.st === 'implemented'; }).length;
    const dong = `BT1 neo=implemented · ${ten4.map(t => `${t} ${r[t].ket}`).join(' · ')} · bo-qua doi-chung+neo ${boQua}/3 · doi-chung PASS ${dcPass}/4`;
    console.log(`BT1 tap doi-chung [${kyDc.join(',')}] · ${dcTapDung ? 'khop' : 'LECH ' + ten3.map(t => `${t}=${fmtTap(tapBoQua(dc[t].out))}`).join(' ')}`);
    const ok = ten4.every(t => r[t].ket === 'PASS') && boQua === 3 && dcPass === 4 && dcTapDung;
    if (ok) dat('BT1', dong);
    else doLoi('BT1', dong + '\n' + ten4.filter(t => r[t].ket !== 'PASS').map(t => `  BT1 ${t} ${r[t].ket}: ${r[t].khoi || '(không thấy dòng ca)'}`).join('\n')
      + '\n' + ten3.map(t => `  bỏ qua ${t}: ${fmtTap(tapBoQua(r[t].out))}`).join('\n'));
  } else duaNeoVeLuot1(cay);

  if (chon.has('BT2')) {
    const phan = []; let ok = true; let boQuaNeo = 0;
    for (const [st, ds] of [['verified', ten3], ['machine-cleared', ['JR11b', 'L05']]]) {
      datTrangThai(cay, NEO, st);
      const r = Object.fromEntries(ds.map(t => [t, chayCa(cay, t)]));
      const tenNeo = t => r[t].ket === 'FAIL' && r[t].khoi.includes(NEO);
      boQuaNeo += ds.reduce((n, t) => n + (tapBoQua(r[t].out).get(NEO)?.n || 0), 0);
      phan.push(`neo=${st} · ${ds.map(t => `${t} ${r[t].ket}${tenNeo(t) ? ' ten-neo' : ''}`).join(' · ')}`);
      for (const t of ds) if (!tenNeo(t)) { ok = false; if (r[t].ket === 'PASS') phan.push(`BT2 ${t} PASS khi phải đỏ (${st})`); }
    }
    datTrangThai(cay, NEO, 'implemented');
    const dong = `BT2 ${phan.join(' · ')} · bo-qua-neo ${boQuaNeo}`;
    if (ok && boQuaNeo === 0) dat('BT2', dong); else doLoi('BT2', dong);
  }

  if (chon.has('BT3')) {
    const m = await viTuCuaCay(cay);
    const mien = new Set([...(m.MIRROR_SYNC_GRANDFATHER || []), ...(m.SUITE_ONLY_LANE_DEBT || [])]);
    const nn = chonNanNhan(cay, mien);
    if (!nn) { doLoi('BT3', 'BT3 không tìm được hồ sơ signed-off khai PASS, ngoài danh sách miễn, xanh trước tiêm'); return; }
    const rp = path.join(cay, '_acceptance', nn, 'evidence-report.md');
    const TIEM = '\nghi chu tiem: verdict: FAIL\n';
    const truoc = readFileSync(rp, 'utf8');
    writeFileSync(rp, truoc + TIEM);
    const sau = readFileSync(rp, 'utf8');
    const doi = sau !== truoc ? sau.split(TIEM).length - 1 : 0;
    const ten2 = ['JR11b', 'L05'];
    const r = Object.fromEntries(ten2.map(t => [t, chayCa(cay, t)]));
    const dung = t => r[t].ket === 'FAIL' && r[t].khoi.includes(nn);
    const nhacNeo = ten2.some(t => r[t].ket === 'FAIL' && r[t].khoi.includes(NEO));
    const dong = `BT3 tiem=${nn} truoc-tiem xanh · doi ${doi} · ${ten2.map(t => `${t} ${r[t].ket}${dung(t) ? ' ten-dung' : ''}`).join(' · ')} · ${nhacNeo ? 'neo-bi-nhac' : 'neo-khong-nhac'}`;
    if (doi === 1 && ten2.every(dung) && !nhacNeo) dat('BT3', dong);
    else doLoi('BT3', dong + ten2.filter(t => r[t].ket === 'PASS').map(t => ` · BT3 ${t} PASS khi phải đỏ`).join(''));
  }
}

// ── BT4: ma trận vị từ trên kho mẫu do mã sinh ───────────────────────────────────────────────────────────────────
const MA_TRAN = [
  ['s01-draft', 'draft'], ['s02-approved', 'approved'], ['s03-implemented', 'implemented'], ['s04-verified', 'verified'],
  ['s05-machine-cleared', 'machine-cleared'], ['s06-signed-off', 'signed-off'], ['s07-thuc-te', 'da-cham-boi-thuc-te'],
  ['s08-parked', 'parked'], ['s09-khong-hop-dong', null], ['s10-than-implemented', 'signed-off', 'status: implemented'],
];
async function bt4(tepViTu = path.join(GOC, VI_TU)) {
  const kho = mkdtempSync(path.join(tmpdir(), 'btim-kho-'));
  for (const [slug, st, than] of MA_TRAN) {
    const d = path.join(kho, '_acceptance', slug); mkdirSync(d, { recursive: true });
    writeFileSync(path.join(d, 'evidence-report.md'), `---\nslug: ${slug}\nverdict: PASS\n---\n`);
    if (st) writeFileSync(path.join(d, 'contract.md'), `---\nschema_version: 1\nslug: ${slug}\nstatus: ${st}\n---\n\n# ${slug}\n\n${than || ''}\n`);
  }
  // Hồ sơ không báo cáo ở trạng thái cũ: không có gì để quét, không được vào tập bỏ qua.
  const d0 = path.join(kho, '_acceptance', 's00-chua-bao-cao'); mkdirSync(d0, { recursive: true });
  writeFileSync(path.join(d0, 'contract.md'), '---\nstatus: implemented\n---\n');
  const m = await import(pathToFileURL(tepViTu).href + `?v=${Date.now()}`);
  const ra = m.baoCaoCuCuaVong(kho);
  rmSync(kho, { recursive: true, force: true });
  const ten = ra.map(x => x.slug).sort();
  const ky = ['s01-draft', 's02-approved', 's03-implemented'];
  const khop = ra.filter(x => MA_TRAN.find(r => r[0] === x.slug)?.[1] === x.status).length;
  const dong = `BT4 ma-tran ${MA_TRAN.length} · bo-qua ${ra.map(x => x.status).sort().join(',')} · trang-thai khop ${khop}/${ra.length}`;
  const ok = JSON.stringify(ten) === JSON.stringify(ky) && khop === ky.length;
  return { ok, dong: ok ? dong : `${dong} · BT4 tập bỏ qua lệch: [${ten.join(',')}]` };
}

// ── BT5: phạm vi tệp ─────────────────────────────────────────────────────────────────────────────────────────────
const CHO_PHEP = [VI_TU, L05_TEP, 'PRODUCT-MAP.md', 'LO-TRINH.html'];
const trongVung = f => CHO_PHEP.includes(f) || f.startsWith('_acceptance/bo-test-im-truoc-ho-so-cua-vong/');
function nhanhChinh() {
  for (const ref of ['origin/main', 'main']) {
    try { git(GOC, 'rev-parse', '--verify', '-q', `${ref}^{commit}`); return git(GOC, 'merge-base', 'HEAD', ref); } catch { /* thử ref kế */ }
  }
  throw new Error('không giải được nhánh chính (origin/main|main)');
}
function bt5() {
  const goc = nhanhChinh();
  const tep = git(GOC, 'diff', '--name-only', goc, 'HEAD').split('\n').filter(Boolean);
  const ngoai = tep.filter(f => !trongVung(f));
  const dcDo = ['plugins/acceptance-gate/lib/gia.cjs'].filter(f => !trongVung(f)).length;   // đối chứng chiều đỏ, cùng lượt
  const dong = `BT5 tep-doi ${tep.length} · ngoai-vung ${ngoai.length}${ngoai.length ? ': ' + ngoai.join(', ') : ''} · doi-chung do ${dcDo}`;
  if (ngoai.length === 0 && tep.length >= 3 && dcDo === 1) dat('BT5', dong); else doLoi('BT5', dong);
}

// ── BT6: bốn nhát tiêm vật ───────────────────────────────────────────────────────────────────────────────────────
function tiem(tep, neo, thay) {
  const src = readFileSync(tep, 'utf8');
  const n = src.split(neo).length - 1;
  if (n !== 1) throw new Error(`neo đột biến khớp ${n} lần trong ${path.basename(tep)}`);
  writeFileSync(tep, src.replace(neo, thay));
  return () => writeFileSync(tep, src);
}
const NHAT = {
  a: { tep: VI_TU, neo: '    if (st && TRANG_THAI_BAO_CAO_CU.includes(st)) ra.push({ slug, status: st });\n', thay: '' },
  b: { tep: L05_TEP, neo: '  const boQua = boQuaBaoCaoCu(path.dirname(accDir));\n  for', thay: '  const boQua = new Set();\n  for' },
  c: { tep: VI_TU, neo: "export const TRANG_THAI_BAO_CAO_CU = ['draft', 'approved', 'implemented'];", thay: "export const TRANG_THAI_BAO_CAO_CU = ['draft', 'approved', 'implemented', 'verified'];" },
  d: { tep: VI_TU, neo: "export const TRANG_THAI_BAO_CAO_CU = ['draft', 'approved', 'implemented'];", thay: "export const TRANG_THAI_BAO_CAO_CU = ['draft', 'implemented'];" },
};
async function bt6() {
  const cay = taoBanSao('HEAD');
  const phan = [];
  let ok = true;
  // Nguyên vẹn: BT1 (JR11b, L05) + BT2 (JR11b) + BT4 trên bản sao.
  duaNeoVeLuot1(cay);
  const nv = [chayCa(cay, 'JR11b').ket === 'PASS', chayCa(cay, 'L05').ket === 'PASS'];
  datTrangThai(cay, NEO, 'verified'); nv.push(chayCa(cay, 'JR11b').ket === 'FAIL'); datTrangThai(cay, NEO, 'implemented');
  nv.push((await bt4(path.join(cay, VI_TU))).ok);
  phan.push(nv.every(Boolean) ? 'nguyen-ven xanh' : `nguyen-ven DO ${nv.map(x => (x ? 1 : 0)).join('')}`);
  ok = ok && nv.every(Boolean);
  const chay = (k, f) => { const hoan = tiem(path.join(cay, NHAT[k].tep), NHAT[k].neo, NHAT[k].thay); try { return f(); } finally { hoan(); } };
  const a = chay('a', () => chayCa(cay, 'JR11b').ket);
  phan.push(a === 'FAIL' ? '(a) do «BT1 JR11b FAIL»' : `(a) XANH (JR11b ${a})`); ok = ok && a === 'FAIL';
  const b = chay('b', () => chayCa(cay, 'L05').ket);
  phan.push(b === 'FAIL' ? '(b) do «BT1 L05 FAIL»' : `(b) XANH (L05 ${b})`); ok = ok && b === 'FAIL';
  datTrangThai(cay, NEO, 'verified');
  const c = chay('c', () => chayCa(cay, 'JR11b').ket);
  datTrangThai(cay, NEO, 'implemented');
  phan.push(c === 'PASS' ? '(c) do «BT2 JR11b PASS khi phải đỏ»' : `(c) XANH (JR11b ${c})`); ok = ok && c === 'PASS';
  const hoanD = tiem(path.join(cay, VI_TU), NHAT.d.neo, NHAT.d.thay);
  let d; try { d = await bt4(path.join(cay, VI_TU)); } finally { hoanD(); }
  phan.push(!d.ok && /BT4 tập bỏ qua lệch/.test(d.dong) ? '(d) do «BT4 tập bỏ qua lệch»' : '(d) XANH'); ok = ok && !d.ok;
  const dong = `BT6 ${phan.join(' · ')}`;
  if (ok) dat('BT6', dong); else doLoi('BT6', dong);
}

// ── BT7: chiều đỏ của ca gốc trong lịch sử ───────────────────────────────────────────────────────────────────────
function bt7() {
  const cayDo = taoBanSao(LICH_SU.do), cayXanh = taoBanSao(LICH_SU.xanh);
  const r = Object.fromEntries(['JR11b', 'L05', 'HK-AC7'].map(t => [t, chayCa(cayDo, t)]));
  const tenNeo = t => r[t].ket === 'FAIL' && r[t].khoi.includes(NEO);
  const x = { JR11b: chayCa(cayXanh, 'JR11b').ket, L05: chayCa(cayXanh, 'L05').ket };
  const dong = `BT7 ${LICH_SU.do} ${Object.keys(r).map(t => `${t} ${r[t].ket}${tenNeo(t) ? ' ten-neo' : ''}`).join(' · ')} · ${LICH_SU.xanh} JR11b ${x.JR11b} · L05 ${x.L05}`;
  if (Object.keys(r).every(tenNeo) && x.JR11b === 'PASS' && x.L05 === 'PASS') dat('BT7', dong); else doLoi('BT7', dong);
}

// ── main ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const argv = process.argv.slice(2);
if (argv.includes('--dem')) {
  const m = await import(pathToFileURL(path.join(GOC, VI_TU)).href);
  const ds = m.baoCaoCuCuaVong(GOC);
  console.log(`hồ sơ có báo cáo ở ${m.TRANG_THAI_BAO_CAO_CU.join('/')}: ${ds.length}${ds.length ? ' — ' + ds.map(d => `${d.slug} (${d.status})`).join(', ') : ''}`);
  process.exit(0);
}
const chon = new Set([...argv.flatMap(a => a.split(',')), ...(process.env.DO_CASES ? process.env.DO_CASES.split(',') : [])].filter(Boolean));
const MOI = ['BT1', 'BT2', 'BT3', 'BT4', 'BT5', 'BT6', 'BT7'];
const la = [...chon].filter(c => !MOI.includes(c));
if (!chon.size || la.length) { console.error(`do.mjs: ca không có: ${la.join(',') || '(rỗng)'} — chọn trong ${MOI.join(',')}`); process.exit(2); }
try {
  if (['BT1', 'BT2', 'BT3'].some(c => chon.has(c))) await bt123(chon);
  if (chon.has('BT4')) { const r = await bt4(); r.ok ? dat('BT4', r.dong) : doLoi('BT4', r.dong); }
  if (chon.has('BT5')) bt5();
  if (chon.has('BT6')) await bt6();
  if (chon.has('BT7')) bt7();
} catch (e) { doLoi([...chon].join(','), `lỗi hạ tầng của ca đo: ${e.message}`); }
console.log(`\nResults: ${soDat} passed, ${soDo} failed`);
process.exit(soDo ? 1 : 0);
