// va-loi-luot-cham-issue-156.test.mjs — ca của hồ sơ va-loi-luot-cham-issue-156 (issue 156: bốn lỗi lượt chấm).
// Tên ca = mã tiêu chí («VL-01 …» đo AC-1), khớp từng chữ với bảng CA của `_acceptance/<slug>/rang/chay.sh`. Ca là
// `test` cấp đầu (không bọc `describe`): bộ đòi của chay.sh khớp dòng TAP «ok <số> - <tên>» ở cột 0, mà ca trong
// `describe` in thụt lề. Mỗi ca «-do» chạy CHÍNH phép đo trên bản nguồn bị tiêm lỗi SAU khi bản lành xanh trên cùng
// fixture, kiểm bước tiêm đã đổi chuỗi, và ghim thông điệp của đúng lỗi được tiêm. Fixture do mã sinh trong lượt
// (va-loi-luot-cham-issue-156.fixture.mjs); đường suy từ vị trí tệp.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { runWorkflow, kemGhiDung } from '../workflows/harness.mjs';
import {
  WF, WF_SRC, TMP, donTam, soLan, khoTam, evalsTu, buildArgs, responder, rutKichBan, chayKichBan, baselineThat,
  cpThe, lnThe, unameThe, statThe, cpLog, hoSoTam, theCua, cotDoiChung,
} from './va-loi-luot-cham-issue-156.fixture.mjs';

after(donTam);

// Tiêm lỗi vào bản nguồn workflow: mọi lần xuất hiện của `kim` thay bằng `thay`. Không đổi gì → ca đỏ có tên.
const tiem = (kim, thay) => {
  const ra = WF_SRC.split(kim).join(thay);
  assert.notEqual(ra, WF_SRC, `tiêm không đổi gì: «${kim.slice(0, 80)}» không có trong ${WF}`);
  return ra;
};
const dongBL = (out, i) => (String(out).match(new RegExp(`^__BL ${i} (.*)$`, 'm')) || [])[1] || '';
const dongMT = out => String(out).split('\n').filter(l => /^__BL_MT /.test(l));
const coWorktreeDoiChung = kho => kho.g('worktree', 'list', '--porcelain').includes('agk-baseline');

// ═════ AC-1 — phụ thuộc dựng bằng bản sao ═══════════════════════════════════════
const NM2 = ['node_modules', 'packages/p/node_modules'];
const LENH_SAO = ['test ! -L node_modules', 'test -f node_modules/pkg/index.js', 'echo x >> node_modules/pkg/index.js'];
async function kiemSaoGiaLap(src) {
  const kho = khoTam({ nodeModules: NM2 });
  const nguon = path.join(kho.root, 'node_modules/pkg/index.js');
  const truoc = fs.readFileSync(nguon, 'utf8');
  const kb = await rutKichBan({ root: kho.root, base: kho.base, cmds: LENH_SAO, src });
  const { out } = chayKichBan(kb, { path: [cpThe('that')] });
  const loi = [];
  for (const m of NM2) if (!new RegExp(`^__BL_MT sao ${m}$`, 'm').test(out)) loi.push(`không có dòng __BL_MT sao ${m}`);
  if (dongMT(out).length !== 2) loi.push(`số dòng __BL_MT là ${dongMT(out).length}, không phải 2`);
  if (dongBL(out, 1) !== 'xong 0') loi.push(`node_modules của worktree đối chứng là liên kết (lệnh 1: «${dongBL(out, 1)}»)`);
  if (dongBL(out, 2) !== 'xong 0') loi.push(`bản sao thiếu tệp (lệnh 2: «${dongBL(out, 2)}»)`);
  if (dongBL(out, 3) !== 'xong 0') loi.push(`không ghi được vào bản sao (lệnh 3: «${dongBL(out, 3)}»)`);
  if (fs.readFileSync(nguon, 'utf8') !== truoc) loi.push('ghi vào bản sao đã đổi tệp nguồn');
  if (coWorktreeDoiChung(kho)) loi.push('worktree đối chứng còn sau kịch bản');
  return { loi, out };
}

test('VL-01 sao-gia-lap', async () => {
  const { loi, out } = await kiemSaoGiaLap();
  assert.deepEqual(loi, [], out);
});

test('VL-01 sao-that', async (t) => {
  // Dò khả năng chép-khi-ghi của máy bằng một thư mục tạm cùng ổ đĩa, đúng lệnh kịch bản sẽ thử.
  const dn = fs.mkdtempSync(path.join(TMP, 'do-'));
  fs.mkdirSync(path.join(dn, 'a')); fs.writeFileSync(path.join(dn, 'a', 'x'), 'x');
  const darwin = process.platform === 'darwin';
  const r = spawnSync('cp', darwin ? ['-cR', path.join(dn, 'a'), path.join(dn, 'b')] : ['-R', '--reflink=always', path.join(dn, 'a'), path.join(dn, 'b')]);
  const kn = r.status === 0 ? 'sao' : 'lien-ket';
  t.diagnostic(`kha-nang: ${kn}`);
  const kho = khoTam({ nodeModules: ['node_modules'] });
  const kb = await rutKichBan({ root: kho.root, base: kho.base, cmds: ['test ! -L node_modules', 'test -L node_modules'] });
  const { out } = chayKichBan(kb);
  assert.match(out, new RegExp(`^__BL_MT ${kn} node_modules$`, 'm'), out);
  assert.equal(dongBL(out, kn === 'sao' ? 1 : 2), 'xong 0', `node_modules của worktree không đúng kết cục «${kn}»\n${out}`);
  assert.ok(!coWorktreeDoiChung(kho), 'worktree đối chứng còn sau kịch bản');
});

test('VL-01 khong-node-modules', async () => {
  const kho = khoTam();
  const kb = await rutKichBan({ root: kho.root, base: kho.base, cmds: ['test -f README.md'] });
  const { out } = chayKichBan(kb, { path: [cpThe('that')] });
  assert.equal(dongMT(out).length, 0, `kho không có node_modules mà có dòng __BL_MT\n${out}`);
  assert.equal(dongBL(out, 1), 'xong 0', out);
  assert.match(out, /^__BL_XONG$/m, out);
});

test('VL-01-do bo-sao', async () => {
  const lanh = await kiemSaoGiaLap();
  assert.deepEqual(lanh.loi, [], `đối chứng dương: bản lành phải xanh\n${lanh.out}`);
  const src = tiem('cp -R --reflink=always', 'false &&').split('cp -cR').join('false &&');
  assert.ok(!src.includes('cp -cR'), 'tiêm không đổi gì: còn «cp -cR» trong bản tiêm');
  const { loi, out } = await kiemSaoGiaLap(src);
  assert.ok(loi.some(x => x.startsWith('không có dòng __BL_MT sao')), `bản bỏ sao phải đỏ «không có dòng __BL_MT sao»: ${loi.join(' | ')}\n${out}`);
  assert.ok(loi.some(x => x.startsWith('node_modules của worktree đối chứng là liên kết')), `bản bỏ sao phải đỏ «node_modules của worktree đối chứng là liên kết»: ${loi.join(' | ')}`);
});

// ═════ AC-2 — lùi về liên kết, trần sao, vàng, ngoài Darwin, không rm ══════════
async function kiemLuiLienKet(src) {
  const kho = khoTam({ nodeModules: ['node_modules'] });
  const ds = path.join(TMP, `ds-${Date.now()}-${Math.random().toString(36).slice(2)}.txt`);
  const kb = await rutKichBan({ root: kho.root, base: kho.base, cmds: ['test -L node_modules', 'test -f node_modules/pkg/index.js', `ls -a > '${ds}'`], src });
  const { out } = chayKichBan(kb, { path: [cpThe('loi')] });
  const loi = [];
  if (!/^__BL_MT lien-ket node_modules$/m.test(out)) loi.push('không có dòng __BL_MT lien-ket');
  if (dongBL(out, 1) !== 'xong 0') loi.push(`node_modules của worktree không phải liên kết (lệnh 1: «${dongBL(out, 1)}»)`);
  if (dongBL(out, 2) !== 'xong 0') loi.push(`lệnh eval không thấy phụ thuộc (lệnh 2: «${dongBL(out, 2)}»)`);
  const ten = fs.existsSync(ds) ? fs.readFileSync(ds, 'utf8') : '';
  if (!/^\.agk-mt-hong\.\d+$/m.test(ten)) loi.push(`bản sao dở không nằm ở .agk-mt-hong.* (worktree: ${ten.split('\n').join(' ')})`);
  if (coWorktreeDoiChung(kho)) loi.push('worktree đối chứng còn sau kịch bản');
  return { loi, out };
}

test('VL-02 lui-lien-ket', async () => {
  const { loi, out } = await kiemLuiLienKet();
  assert.deepEqual(loi, [], out);
});

test('VL-02 qua-tran-sao', async () => {
  const kho = khoTam({ nodeModules: ['node_modules'] });
  const ds = path.join(TMP, 'ds-qua-tran.txt');
  const kb0 = await rutKichBan({ root: kho.root, base: kho.base, cmds: ['test -L node_modules', `ls -a > '${ds}'`] });
  const kb = kb0.split('TRAN_SAO=60').join('TRAN_SAO=2');
  assert.notEqual(kb, kb0, 'tiêm không đổi gì: kịch bản không có «TRAN_SAO=60»');
  const the = cpThe('ngu');
  const { out, giay } = chayKichBan(kb, { path: [the] });
  assert.match(out, /^__BL_MT lien-ket node_modules$/m, out);
  assert.ok(giay < 30, `kịch bản chạy ${giay} giây — trần sao không dừng cp`);
  assert.equal(dongBL(out, 1), 'xong 0', `node_modules của worktree không phải liên kết\n${out}`);
  assert.equal(dongBL(out, 2), 'xong 0', out);
  const ten = fs.existsSync(ds) ? fs.readFileSync(ds, 'utf8') : '';
  // cp thế «ngu» tạo đích dở TRƯỚC khi ngủ, nên bản dở phải đã rời đường node_modules (lệnh 1 thấy liên kết) sang tên này.
  assert.match(ten, /^\.agk-mt-hong\.\d+$/m, `bản sao dở không nằm ở .agk-mt-hong.* (worktree: ${ten.split('\n').join(' ')})`);
  const pid = Number(fs.readFileSync(path.join(the, 'cp.pid'), 'utf8').trim());
  let song = true;
  try { process.kill(pid, 0); } catch { song = false; }
  assert.ok(!song, `tiến trình cp thế ${pid} còn sống sau kịch bản`);
});

test('VL-02 vang', async () => {
  const kho = khoTam({ nodeModules: ['node_modules'] });
  const kb = await rutKichBan({ root: kho.root, base: kho.base, cmds: ['test -d .'] });
  const { out } = chayKichBan(kb, { path: [lnThe(cpThe('loi'))] });
  assert.match(out, /^__BL_MT vang node_modules$/m, out);
  assert.equal(dongBL(out, 1), 'xong 0', `lệnh eval không chạy khi phụ thuộc vàng\n${out}`);
});

test('VL-02 ngoai-darwin', async () => {
  const kho = khoTam({ nodeModules: ['node_modules'] });
  const kb = await rutKichBan({ root: kho.root, base: kho.base, cmds: ['test -d .'] });
  const coC = dong => dong.split(/\s+/).some(a => /^-[A-Za-z]*c[A-Za-z]*$/.test(a));
  const linux = unameThe('Linux', cpThe('loi'));
  chayKichBan(kb, { path: [linux] });
  const goiLinux = cpLog(linux);
  assert.ok(goiLinux.length > 0, 'cp thế không được gọi lần nào');
  assert.deepEqual(goiLinux.filter(coC), [], `ngoài Darwin kịch bản gọi cp -c: ${goiLinux.join(' | ')}`);
  // Đối chứng dương: Darwin (và cùng ổ đĩa) thì có lần gọi mang -cR — phép dò bắt được cờ khi nó có mặt.
  const darwin = statThe(unameThe('Darwin', cpThe('loi')));
  chayKichBan(kb, { path: [darwin] });
  assert.ok(cpLog(darwin).some(d => d.split(/\s+/).includes('-cR')), `đối chứng dương: Darwin không gọi cp -cR: ${cpLog(darwin).join(' | ')}`);
});

test('VL-02 khong-rm', async () => {
  const kho = khoTam({ nodeModules: ['node_modules'] });
  const kb = await rutKichBan({ root: kho.root, base: kho.base, cmds: ['test -d .'] });
  const RM = /(^|[\s;&|(])(rm|rmdir)\s/m;
  assert.ok(kb.length > 0, 'không rút được kịch bản');
  assert.ok(RM.test(kb + '\nrm -f x'), 'đối chứng dương: phép dò không bắt được dòng rm chèn vào');
  assert.ok(!RM.test(kb), `kịch bản có rm/rmdir: ${(kb.match(new RegExp(`.{0,40}${RM.source}.{0,20}`, 'm')) || [''])[0]}`);
});

test('VL-02-do bo-lui', async () => {
  const lanh = await kiemLuiLienKet();
  assert.deepEqual(lanh.loi, [], `đối chứng dương: bản lành phải xanh\n${lanh.out}`);
  const src = tiem('ln -s "$R/$m" "$WT/$m"', 'false');
  const { loi, out } = await kiemLuiLienKet(src);
  assert.ok(loi.includes('không có dòng __BL_MT lien-ket'), `bản bỏ lùi phải đỏ «không có dòng __BL_MT lien-ket»: ${loi.join(' | ')}\n${out}`);
});

// ═════ AC-3 — bên đọc biết môi trường ═══════════════════════════════════════════
const LENH_DO = ['false'];
const EV_DO = evalsTu(LENH_DO);
const dauRaMau = (mt, xong) => `__BL_BAT_DAU 1\n${mt.map(([d, m]) => `__BL_MT ${d} ${m}\n`).join('')}__BL 1 xong ${xong}\n__BL_XONG`;
async function cham(baseline, src) {
  const r = await runWorkflow(WF, buildArgs({ evals: EV_DO }), responder({ evals: EV_DO, baseline }), src);
  const pSyn = (r.calls.find(c => c.label === 'synthesize:report') || {}).prompt || '';
  const khoi = (String(r.result.report || '').match(/^- eval: E1\n(?:  .*\n)*/m) || [''])[0];
  return {
    ...r,
    cot: (cotDoiChung(pSyn).find(m => m.cmd === 'false') || {}).baseline,
    baoCao: (khoi.match(/^ {2}baseline: (\S+)$/m) || [])[1],
    // Mảng của realm vm → chép sang realm của ca (so sánh sâu đòi cùng nguyên mẫu).
    lenh: JSON.parse(JSON.stringify((r.result.baselineKhongDo || {}).lenh || [])),
    dong: [...(r.result.runLog || [])].map(l => JSON.parse(l)).filter(o => o.kind === 'baseline-khong-do'),
    pSyn,
  };
}
const chamMau = (mt, xong, src) => cham(call => kemGhiDung(call, { dauRa: dauRaMau(mt, xong), results: [] }), src);
const LY_LK = 'phụ thuộc của lượt đối chứng nối liên kết';
const LY_VANG = 'phụ thuộc của lượt đối chứng không dựng được';
function kiemKhongSo(r, ly) {
  const loi = [];
  if (r.baoCao !== 'n-a') loi.push(`baseline: ${r.baoCao}`);
  if (r.cot !== 'n-a') loi.push(`cột đối chứng đưa tác tử tổng hợp: ${r.cot}`);
  if (!r.lenh.some(x => x.cmd === 'false' && String(x.ly_do).includes(ly))) loi.push(`baselineKhongDo không nêu «${ly}»: ${JSON.stringify(r.lenh)}`);
  if (!r.pSyn.includes(ly)) loi.push('đề bài tổng hợp không mang lý do vào mục Baseline khong do');
  if (!(r.dong.length === 1 && String(r.dong[0].ly_do).includes(ly) && r.dong[0].so_lenh === 1)) loi.push(`dòng sổ chạy baseline-khong-do: ${JSON.stringify(r.dong)}`);
  return loi;
}

test('VL-03 lien-ket-do', async () => {
  assert.deepEqual(kiemKhongSo(await chamMau([['lien-ket', 'node_modules']], 1), LY_LK), []);
});

test('VL-03 vang-do', async () => {
  assert.deepEqual(kiemKhongSo(await chamMau([['vang', 'node_modules']], 1), LY_VANG), []);
});

test('VL-03 lien-ket-xanh', async () => {
  const r = await chamMau([['lien-ket', 'node_modules']], 0);
  assert.equal(r.baoCao, 'green');
  assert.deepEqual(r.dong, []);
});

test('VL-03 sao-do', async () => {
  const r = await chamMau([['sao', 'node_modules']], 1);
  assert.equal(r.baoCao, 'red');
  assert.deepEqual(r.lenh, []);
  assert.deepEqual(r.dong, []);
});

test('VL-03 doc-cu', async () => {
  const r = await chamMau([], 1);
  assert.equal(r.baoCao, 'red');
  assert.deepEqual(r.dong, [], 'đầu ra đời cũ mà có dòng baseline-khong-do');
});

test('VL-03 khu-hoi', async () => {
  const kho = khoTam({ nodeModules: ['node_modules'] });
  let dauRa = '';
  const r = await runWorkflow(WF, buildArgs({ repoRoot: kho.root, diffBase: kho.base, evals: EV_DO }), responder({
    evals: EV_DO, baseline: call => { const b = baselineThat({ path: [cpThe('loi')] })(call); dauRa = b.dauRa; return b; },
  }));
  assert.match(dauRa, /^__BL_MT lien-ket node_modules$/m, `fixture: kịch bản thật không in dấu liên kết\n${dauRa}`);
  assert.match(dauRa, /^__BL 1 xong 1$/m, dauRa);
  const khoi = (String(r.result.report || '').match(/^- eval: E1\n(?:  .*\n)*/m) || [''])[0];
  assert.equal((khoi.match(/^ {2}baseline: (\S+)$/m) || [])[1], 'n-a', `đầu ra thật qua bộ đọc không ra n-a\n${dauRa}`);
  assert.ok(((r.result.baselineKhongDo || {}).lenh || []).some(x => String(x.ly_do).includes(LY_LK)), JSON.stringify(r.result.baselineKhongDo));
});

// Đầu ra thật của kịch bản trên kho hai phụ thuộc: một sao, một liên kết; đảo thứ tự hai dòng dấu cho cùng kết quả.
async function kiemHonHop(src) {
  const kho = khoTam({ nodeModules: NM2 });
  const loi = [];
  for (const dao of [false, true]) {
    let dauRa = '';
    const the = cpThe('loi-lan-dau');
    const sua = out => {
      if (!dao) return out;
      const mt = dongMT(out), khac = out.split('\n').filter(l => !/^__BL_MT /.test(l));
      const k = khac.findIndex(l => /^__BL_BAT_DAU /.test(l));
      return [...khac.slice(0, k + 1), ...mt.reverse(), ...khac.slice(k + 1)].join('\n');
    };
    const r = await runWorkflow(WF, buildArgs({ repoRoot: kho.root, diffBase: kho.base, evals: EV_DO }), responder({
      evals: EV_DO, baseline: call => { const b = baselineThat({ path: [the], sua })(call); dauRa = b.dauRa; return b; },
    }), src);
    const mt = dongMT(dauRa).map(l => l.split(' ')[1]);
    if (mt.slice().sort().join(',') !== 'lien-ket,sao') loi.push(`fixture: dấu phụ thuộc là ${mt.join(',')}, không phải một sao một liên kết`);
    const khoi = (String(r.result.report || '').match(/^- eval: E1\n(?:  .*\n)*/m) || [''])[0];
    const b = (khoi.match(/^ {2}baseline: (\S+)$/m) || [])[1];
    if (b !== 'n-a') loi.push(`thứ tự ${mt.join(' → ')}: baseline: ${b}`);
    if (!((r.result.baselineKhongDo || {}).lenh || []).some(x => String(x.ly_do).includes(LY_LK))) loi.push(`thứ tự ${mt.join(' → ')}: không nêu lý do liên kết`);
  }
  return loi;
}

test('VL-03 hon-hop', async () => {
  assert.deepEqual(await kiemHonHop(), []);
});

test('VL-03 the', async () => {
  const rLk = await chamMau([['lien-ket', 'node_modules']], 1);
  const rSao = await chamMau([['sao', 'node_modules']], 1);
  const doDo = html => Number((html.match(/(\d+) thật sự mới/) || [])[1] || 0);
  const hsLk = hoSoTam({ runLog: rLk.result.runLog, report: rLk.result.report });
  const hsSao = hoSoTam({ runLog: rSao.result.runLog, report: rSao.result.report });
  // Đối chứng dương: cùng khuôn hồ sơ, đỏ trên bản sao → thẻ đếm 1 eval đỏ.
  assert.equal(doDo(theCua(hsSao)), 1, 'đối chứng dương: hồ sơ sao-do không đếm 1 eval đối chứng đỏ');
  assert.equal(doDo(theCua(hsLk)), 0, 'thẻ đếm eval đỏ trên phụ thuộc liên kết');
  const ex = JSON.parse(theCua(hsLk, ['--extract']));
  assert.ok(ex.doi_chung && ex.doi_chung.so_lenh === 1 && String(ex.doi_chung.ly_do).includes(LY_LK), `--extract doi_chung = ${JSON.stringify(ex.doi_chung)}`);
  assert.ok(!('doi_chung' in JSON.parse(theCua(hsSao, ['--extract']))), 'hồ sơ sao-do có mục không-so-được');
  // Câu cờ của thẻ nói đúng ca: làn ĐÃ chạy trọn, chỉ lệnh trên phụ thuộc liên kết không so được — không «KHÔNG chạy».
  const theLk = theCua(hsLk);
  assert.ok(theLk.includes('chạy trọn nhưng có lệnh không so được'), 'thẻ không nói «chạy trọn nhưng có lệnh không so được»');
  assert.ok(!theLk.includes('KHÔNG chạy ở lượt chấm này'), 'thẻ nói đối chứng KHÔNG chạy dù làn đã chạy trọn');
});

test('VL-03-do bo-doc-dau', async () => {
  assert.deepEqual(kiemKhongSo(await chamMau([['lien-ket', 'node_modules']], 1), LY_LK), [], 'đối chứng dương: bản lành phải xanh');
  const src = tiem('_MT (sao|lien-ket|vang) (.+)$', '_MT_KHONG_DOC (sao|lien-ket|vang) (.+)$');
  const loi = kiemKhongSo(await chamMau([['lien-ket', 'node_modules']], 1, src), LY_LK);
  assert.ok(loi.includes('baseline: red'), `bản bỏ đọc dấu phải đỏ «baseline: red»: ${loi.join(' | ')}`);
});

test('VL-03-do chi-dau-dau', async () => {
  assert.deepEqual(await kiemHonHop(), [], 'đối chứng dương: bản lành phải xanh');
  const src = tiem('const mt = mtDong.reduce(', 'const mt = mtDong.length ? mtDong[0].dau : null; const mtBo = mtDong.reduce(');
  const loi = await kiemHonHop(src);
  assert.ok(loi.some(x => /baseline: red$/.test(x)), `bản chỉ lấy dấu đầu phải đỏ «baseline: red»: ${loi.join(' | ')}`);
});

assert.ok(soLan(WF_SRC, 'BASELINE-LENH') >= 2, 'không thấy khối BASELINE-LENH trong bộ chấm');
