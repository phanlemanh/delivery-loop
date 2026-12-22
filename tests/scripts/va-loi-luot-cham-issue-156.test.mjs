// va-loi-luot-cham-issue-156.test.mjs — ca của hồ sơ va-loi-luot-cham-issue-156 (issue 156: bốn lỗi lượt chấm).
// Tên ca = mã tiêu chí («VL-01 …» đo AC-1), khớp từng chữ với bảng CA của `_acceptance/<slug>/rang/chay.sh`. Ca là
// `test` cấp đầu (không bọc `describe`): bộ đòi của chay.sh khớp dòng TAP «ok <số> - <tên>» ở cột 0, mà ca trong
// `describe` in thụt lề. Mỗi ca «-do» chạy CHÍNH phép đo trên bản nguồn bị tiêm lỗi SAU khi bản lành xanh trên cùng
// fixture, kiểm bước tiêm đã đổi chuỗi, và ghim thông điệp của đúng lỗi được tiêm. Fixture do mã sinh trong lượt
// (va-loi-luot-cham-issue-156.fixture.mjs); đường suy từ vị trí tệp.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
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
import {
  CP_REL, banSao, banTruocVong, napCP, S0, S1, T0, T1, T2, INVOKED_CARRY, rid, dongEval, dongTally, so, SUITE, SUITE_ID,
  goiPlan, goiSuites, chayCPCli, khoS4, ghiSo, chayS4, idMang, khoBaBuoc, soLuot1, CONFIG_S4,
} from './va-loi-luot-cham-issue-156.carry.mjs';
import {
  TL_REL, S4_REL, banSaoGoi, khoUi, chayUi, CANH_BAO_UI, benDocNhan, responderUi, verifierCua, kiemBangChung, chamUi, datMtime,
  taoTepLa, BO_TRA_LOI, BIEN_THE, chamBienThe, phanQuyetCua,
} from './va-loi-luot-cham-issue-156.ui.mjs';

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

// ═════ AC-4 — thử lại cùng lượt mang eval xanh của chính lần bị chặn ═══════════
// Lượt 1 REJECT (E1 đỏ); lượt 2 lần A: E1 và bộ test xanh, E2 không chạy được (tác tử chết) → BLOCKED vì hạ tầng.
const L1_REJECT = [
  dongEval({ ts: T0, sha: S0, round: 1, id: 'E1', exit: 1 }),
  dongEval({ ts: T0, sha: S0, round: 1, id: 'E2' }),
  dongEval({ ts: T0, sha: S0, round: 1, id: SUITE_ID, exit: 1, cmd: SUITE.cmd }),
  dongTally({ ts: T0, sha: S0, round: 1, verdict: 'REJECT' }),
];
const L2_CHAN = [
  dongEval({ ts: T1, sha: S1, round: 2, id: 'E1' }),
  dongEval({ ts: T1, sha: S1, round: 2, id: SUITE_ID, cmd: SUITE.cmd }),
  dongEval({ ts: T1, sha: S1, round: 2, id: 'E2', cannot: true }),
  dongTally({ ts: T1, sha: S1, round: 2, verdict: 'BLOCKED', blocked: 1 }),
];
// Kiểm một kế hoạch: `mang` = { id: run_id mong }, `chay` = id phải chạy lại; bộ test SUITE mang với run_id `suiteRid`.
function kiemKeHoach(m, { runLogText, round, mang, chay = [], suiteRid }, nhan) {
  const loi = [];
  const k = goiPlan(m, { runLogText, round });
  for (const [id, r] of Object.entries(mang)) {
    const c = (k.carriedEvals || []).find(x => x.id === id);
    if (!c) loi.push(`${nhan}: ${id} không được mang (${(k.reason || {})[id] || (k.noCarry ? 'noCarry' : '?')})`);
    else if (c.runId !== r) loi.push(`${nhan}: ${id} mang run_id ${c.runId}, không phải ${r}`);
  }
  for (const id of chay) if (!(k.rerun || []).includes(id)) loi.push(`${nhan}: ${id} không chạy lại`);
  if (suiteRid) {
    const s = goiSuites(m, { runLogText, round });
    const c = s.carriedSuites.find(x => x.key === SUITE.key);
    if (!c) loi.push(`${nhan}: bộ test không được mang (${(s.khongMang[0] || {}).lyDo})`);
    else if (c.runId !== suiteRid) loi.push(`${nhan}: bộ test mang run_id ${c.runId}, không phải ${suiteRid}`);
  }
  return loi;
}
async function kiemCungLuot(goc) {
  return kiemKeHoach(await napCP(goc), {
    runLogText: so([...L1_REJECT, ...L2_CHAN]), round: 2,
    mang: { E1: rid('E1', 2, T1) }, chay: ['E2'], suiteRid: rid(SUITE_ID, 2, T1),
  }, 'lượt 2 thử lại');
}

test('VL-04 cung-luot-mang', async () => {
  assert.deepEqual(await kiemCungLuot(), []);
});

test('VL-04 luot-1', async () => {
  const m = await napCP();
  const soL1 = so(L2_CHAN.map(l => JSON.stringify({ ...JSON.parse(l), round: 1 })));
  const ridL1 = (id) => JSON.parse(L2_CHAN.find(l => JSON.parse(l).evalId === id)).run_id;
  assert.deepEqual(kiemKeHoach(m, { runLogText: soL1, round: 1, mang: { E1: ridL1('E1') }, chay: ['E2'], suiteRid: ridL1(SUITE_ID) }, 'lượt 1 thử lại'), []);
  const r = chayCPCli({ runLog: soL1, round: 1 });
  assert.equal(r.code, 0, `CLI --round 1 thoát ${r.code}: ${r.err}`);
  assert.deepEqual((r.json.carriedEvals || []).map(c => c.id), ['E1'], `CLI --round 1 mang ${JSON.stringify(r.json.carriedEvals)}`);
});

test('VL-04 suite-va-inputs', async () => {
  const m = await napCP();
  const runLogText = so([
    dongEval({ ts: T0, sha: S0, round: 1, id: 'E3', exit: 1, hash: 'h3' }), dongTally({ ts: T0, sha: S0, round: 1, verdict: 'REJECT' }),
    dongEval({ ts: T1, sha: S1, round: 2, id: 'E3', hash: 'h3' }), dongEval({ ts: T1, sha: S1, round: 2, id: SUITE_ID, cmd: SUITE.cmd }),
    dongEval({ ts: T1, sha: S1, round: 2, id: 'E2', cannot: true }), dongTally({ ts: T1, sha: S1, round: 2, verdict: 'BLOCKED', blocked: 1 }),
  ]);
  const ke = m.planInputs({ runLogText, evals: [{ id: 'E3', cmd: 'cmd-E3', expectedExit: 0, hash: 'h3', refLoi: '' }], round: 2, invokedAt: INVOKED_CARRY });
  assert.deepEqual(ke.carried.map(c => [c.id, c.runId]), [['E3', rid('E3', 2, T1)]], `eval theo băm không được mang: ${JSON.stringify(ke.khongMang)}`);
  const s = goiSuites(m, { runLogText, round: 2 });
  assert.deepEqual(s.carriedSuites.map(c => c.runId), [rid(SUITE_ID, 2, T1)], `bộ test không được mang: ${JSON.stringify(s.khongMang)}`);
});

test('VL-04 khong-lan-cham', async () => {
  const m = await napCP();
  const L1_XANH = [
    dongEval({ ts: T0, sha: S0, round: 1, id: 'E1' }), dongEval({ ts: T0, sha: S0, round: 1, id: 'E2' }),
    dongEval({ ts: T0, sha: S0, round: 1, id: SUITE_ID, cmd: SUITE.cmd }), dongTally({ ts: T0, sha: S0, round: 1, verdict: 'REJECT' }),
  ];
  const tu1 = { mang: { E1: rid('E1', 1, T0), E2: rid('E2', 1, T0) }, suiteRid: rid(SUITE_ID, 1, T0) };
  const chetSom = dongTally({ ts: T2, sha: S1, round: 2, verdict: 'BLOCKED', blocked: 1 });   // chết trước khi ghi dòng eval
  const loi = [
    ...kiemKeHoach(m, { runLogText: so(L1_XANH), round: 2, ...tu1 }, 'lượt 2 chưa chấm'),
    ...kiemKeHoach(m, { runLogText: so([...L1_XANH, chetSom]), round: 2, ...tu1 }, 'lượt 2 chỉ có lần chết sớm'),
    ...kiemKeHoach(m, { runLogText: so([...L1_XANH, ...L2_CHAN, chetSom]), round: 2, mang: { E1: rid('E1', 2, T1) }, chay: ['E2'], suiteRid: rid(SUITE_ID, 2, T1) }, 'lần chết sớm sau lần A'),
  ];
  if (typeof m.nguonLanCham !== 'function') loi.push('carry-plan.mjs không xuất nguonLanCham');
  else {
    const doc = t => t.split('\n').filter(Boolean).map(l => JSON.parse(l));
    const n = m.nguonLanCham(doc(so([...L1_XANH, chetSom])), 2);
    if (n.ts !== T0 || n.round !== 1) loi.push(`nguonLanCham bỏ qua lần chết sớm sai: ${JSON.stringify(n)}`);
    const v = m.nguonLanCham([], 2);
    if (v.ts !== null || v.round !== 1) loi.push(`nguonLanCham trên sổ rỗng: ${JSON.stringify(v)}`);
  }
  assert.deepEqual(loi, []);
});

// Chiều im của bộ chọn nguồn với dòng `kind: finding` (ca đếm LỚP của finding-line-bo-doc, hằng 23): lần chấm chỉ có dòng
// finding cùng `ts` — không dòng eval — không được thành nguồn. Đối chứng dương trên CÙNG sổ: thay dòng finding bằng một
// dòng eval thì nguồn PHẢI đổi sang lần ấy — ca phân biệt được, không xanh suông.
test('VL-04 dong-finding-im', async () => {
  const m = await napCP();
  const doc = t => t.split('\n').filter(Boolean).map(l => JSON.parse(l));
  const L1 = [dongEval({ ts: T0, sha: S0, round: 1, id: 'E1' }), dongTally({ ts: T0, sha: S0, round: 1, verdict: 'REJECT' })];
  const finding = JSON.stringify({ ts: T1, sha: S1, round: 1, kind: 'finding', evalId: 'E1', severity: 'high', title: 'x' });
  const lan2 = dongTally({ ts: T1, sha: S1, round: 1, verdict: 'BLOCKED', blocked: 1 });
  const duong = m.nguonLanCham(doc(so([...L1, dongEval({ ts: T1, sha: S1, round: 1, id: 'E1' }), lan2])), 1);
  assert.equal(duong.ts, T1, `đối chứng dương: lần có dòng eval phải thành nguồn: ${JSON.stringify(duong)}`);
  const im = m.nguonLanCham([...doc(so(L1)), JSON.parse(finding), ...doc(so([lan2]))], 1);
  assert.equal(im.ts, T0, `dòng kind finding làm lần chấm không có dòng eval thành nguồn: ${JSON.stringify(im)}`);
});

test('VL-04 doc-cu', async () => {
  const moi = await napCP();
  const cu = await napCP(banTruocVong());
  const khongTally = (dong) => so(dong.filter(l => JSON.parse(l).kind !== 'round-tally'));
  const boTs = (dong) => dong.map(l => { const o = JSON.parse(l); delete o.ts; return JSON.stringify(o); });
  const boSha = (dong) => dong.map(l => { const o = JSON.parse(l); delete o.sha; return JSON.stringify(o); });
  const xich = [
    dongEval({ ts: T0, sha: S0, round: 1, id: 'E1' }), dongEval({ ts: T0, sha: S0, round: 1, id: 'E2', exit: 1 }),
    dongEval({ ts: T1, sha: S0, round: 2, id: 'E1', runId: rid('E1', 1, T0), carriedFrom: 1 }), dongEval({ ts: T1, sha: S0, round: 2, id: 'E2' }),
  ];
  const ca = {
    'có ts và sha': { log: khongTally(L1_REJECT), round: 2 },
    'chuỗi mang': { log: so(xich), round: 3 },
    'không ts': { log: so(boTs(L1_REJECT.slice(0, 3))), round: 2 },
    'không sha': { log: khongTally(boSha(L1_REJECT)), round: 2 },
    'không ts không sha': { log: so(boSha(boTs(L1_REJECT.slice(0, 3)))), round: 2 },
  };
  const loi = [];
  for (const [ten, { log, round }] of Object.entries(ca)) {
    const a = goiPlan(moi, { runLogText: log, round }); const b = goiPlan(cu, { runLogText: log, round });
    if (JSON.stringify(a) !== JSON.stringify(b)) loi.push(`plan · ${ten}: ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`);
    const sa = goiSuites(moi, { runLogText: log, round }); const sb = goiSuites(cu, { runLogText: log, round });
    if (JSON.stringify(sa) !== JSON.stringify(sb)) loi.push(`planSuites · ${ten}: ${JSON.stringify(sa)} ≠ ${JSON.stringify(sb)}`);
    const vao = { runLogText: log, evals: [{ id: 'E1', cmd: 'cmd-E1', expectedExit: 0, hash: undefined, refLoi: '' }], round, invokedAt: INVOKED_CARRY };
    if (JSON.stringify(moi.planInputs(vao)) !== JSON.stringify(cu.planInputs(vao))) loi.push(`planInputs · ${ten} khác bản trước vòng`);
  }
  assert.deepEqual(loi, [], 'sổ đời cũ cho kết quả khác bản trước vòng');
});

test('VL-04 s4-args', () => {
  const kho = khoS4({ buoc: [{ 'src/c.js': 'c2\n' }] });
  const S = kho.sha[0];
  ghiSo(kho.root, so([
    dongEval({ ts: T1, sha: S, round: 1, id: 'E1', cmd: 'echo e1' }),
    dongEval({ ts: T1, sha: S, round: 1, id: 'E2', cmd: 'echo e2', cannot: true }),
    dongTally({ ts: T1, sha: S, round: 1, verdict: 'BLOCKED', blocked: 1 }),
  ]));
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi (AC-1e, AC-2): mốc mang sang do máy tính từ sổ — lượt 1 thử lại KHÔNG cờ cũng mang
  // eval đã xanh của lần bị chặn; dòng «thử lại CÙNG round» in sha đủ 40 ký tự, không còn dặn khai --carry-anchor.
  const r0 = chayS4(kho.root);
  assert.equal(r0.code, 0, `lượt 1 không cờ thoát ${r0.code}: ${r0.err}`);
  assert.equal(r0.args.round, 1, 'lần thử lại không cờ không ở lượt 1');
  assert.deepEqual(idMang(r0.args), ['E1'], `lượt 1 không cờ mang ${JSON.stringify(idMang(r0.args))}\n${r0.err}`);
  const dong = r0.err.split('\n').find(l => l.includes('thử lại CÙNG round')) || '';
  assert.ok(dong.includes(S), `dòng «thử lại CÙNG round» không nêu sha đủ 40 ký tự: «${dong}»\n${r0.err}`);
  const r1 = chayS4(kho.root, ['--carry-anchor', S]);
  assert.equal(r1.code, 0, `lượt 1 với --carry-anchor thoát ${r1.code}: ${r1.err}`);
  assert.equal(r1.args.round, 1, 'lần thử lại không ở lượt 1');
  assert.deepEqual(idMang(r1.args), ['E1'], `lần thử lại mang ${JSON.stringify(idMang(r1.args))}\n${r1.err}`);
});

test('VL-04-do chi-luot-truoc', async () => {
  assert.deepEqual(await kiemCungLuot(), [], 'đối chứng dương: bản lành phải xanh');
  // Kim theo nguonLanCham sau hồ sơ luot-cham-chi-sinh-khi-vat-doi (bộ chọn lần chấm dùng chung): bỏ nhánh trả lần chấm.
  const goc = banSao([{ tep: CP_REL, kim: 'if (cuoi) return { ts: cuoi.ts, round: cuoi.round };', thay: 'if (false) return cuoi;' }]);
  const loi = await kiemCungLuot(goc);
  assert.ok(loi.some(x => x.includes('E1 không được mang')), `bản chỉ đọc lượt trước phải đỏ «E1 không được mang»: ${loi.join(' | ')}`);
});

// ═════ AC-5 — mang sang xét cả tệp đổi từ sha gốc ═══════════════════════════════
// Kho ba commit S → A → HEAD (khoBaBuoc): lần chấm lượt 1 chạy ở S, E1 có `paths: [src/a.js]`, E2 `paths: [src/b.js]`.
const S7 = s => s.slice(0, 7);
const keHoachBaBuoc = (m, kho, { neo = kho.A, log = soLuot1(kho.S) } = {}) =>
  goiPlan(m, { runLogText: log, round: 2, deltaFiles: kho.diff(neo), tepDoiTu: typeof m.boDocTepDoiGit === 'function' ? m.boDocTepDoiGit(kho.root) : undefined });
const mang = (k, id) => (k.carriedEvals || []).some(c => c.id === id);
async function kiemDoiTruocNeo(goc) {
  const m = await napCP(goc);
  if (typeof m.boDocTepDoiGit !== 'function') return ['carry-plan.mjs không xuất boDocTepDoiGit'];
  const kho = khoBaBuoc();
  const k = keHoachBaBuoc(m, kho);
  const loi = [];
  if (mang(k, 'E1') || !(k.rerun || []).includes('E1')) loi.push('E1 được mang dù src/a.js đổi sau sha gốc');
  else if (!k.reason.E1.includes('src/a.js') || !k.reason.E1.includes(S7(kho.S))) loi.push(`lý do chạy lại E1 không nêu tệp và sha gốc: «${k.reason.E1}»`);
  if (!mang(k, 'E2')) loi.push(`E2 không được mang (${(k.reason || {}).E2})`);
  return loi;
}

test('VL-05 doi-truoc-neo', async () => {
  assert.deepEqual(await kiemDoiTruocNeo(), []);
});

test('VL-05 neo-trung-goc', async () => {
  const m = await napCP();
  const kho = khoBaBuoc();
  const k = keHoachBaBuoc(m, kho, { neo: kho.S });
  assert.ok(!mang(k, 'E1') && k.reason.E1 === 'diff-fix chạm src/a.js', `neo = sha gốc: E1 phải chạy lại vì delta neo như cũ — ${JSON.stringify(k.reason)}`);
  assert.ok(mang(k, 'E2'), `neo = sha gốc: E2 không được mang — ${JSON.stringify(k.reason)}`);
  const kho2 = khoBaBuoc({ doiA: { 'src/d.js': 'd3\n' } });
  const k2 = keHoachBaBuoc(m, kho2, { neo: kho2.S });
  assert.ok(mang(k2, 'E1') && mang(k2, 'E2'), `không gì trong paths đổi giữa S và HEAD mà eval không được mang — ${JSON.stringify(k2.reason)}`);
});

test('VL-05 ho-so-khong-tinh', async () => {
  const m = await napCP();
  const kho = khoBaBuoc({ doiA: { '_acceptance/x/notes.md': 'ghi chu\n' } });
  assert.ok(kho.diff(kho.S).includes('_acceptance/x/notes.md'), 'fixture: tệp hồ sơ không đổi giữa S và HEAD');
  const k = keHoachBaBuoc(m, kho);
  assert.ok(mang(k, 'E1') && mang(k, 'E2'), `chỉ tệp hồ sơ đổi giữa S và A mà eval không được mang — ${JSON.stringify(k.reason)}`);
});

test('VL-05 sha-khong-doc-duoc', async () => {
  const m = await napCP();
  const kho = khoBaBuoc();
  const MAT = 'deadbeef'.repeat(5);
  const k = keHoachBaBuoc(m, kho, { log: soLuot1(MAT) });
  assert.ok(!mang(k, 'E1') && (k.rerun || []).includes('E1'), `sha gốc không có trong kho mà E1 vẫn được mang — ${JSON.stringify(k)}`);
  assert.ok(String(k.reason.E1).includes('không đọc được sha gốc') && k.reason.E1.includes(S7(MAT)), `lý do không nêu sha gốc không đọc được: «${k.reason.E1}»`);
});

test('VL-05 khong-sha', async () => {
  const moi = await napCP();
  const cu = await napCP(banTruocVong());
  const kho = khoBaBuoc();
  const boSha = t => so(t.split('\n').filter(Boolean).map(l => { const o = JSON.parse(l); delete o.sha; return JSON.stringify(o); }));
  const loi = [];
  for (const [ten, log] of Object.entries({ 'không sha': boSha(soLuot1(kho.S)), 'không sha, có bộ test': boSha(soLuot1(kho.S, { suites: [SUITE.cmd] })) })) {
    const a = keHoachBaBuoc(moi, kho, { log }); const b = goiPlan(cu, { runLogText: log, round: 2, deltaFiles: kho.diff(kho.A) });
    if (JSON.stringify(a) !== JSON.stringify(b)) loi.push(`plan · ${ten}: ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`);
    const sa = goiSuites(moi, { runLogText: log, round: 2, tepDoiTu: moi.boDocTepDoiGit(kho.root) }); const sb = goiSuites(cu, { runLogText: log, round: 2 });
    if (JSON.stringify(sa) !== JSON.stringify(sb)) loi.push(`planSuites · ${ten}: ${JSON.stringify(sa)} ≠ ${JSON.stringify(sb)}`);
  }
  assert.deepEqual(loi, [], 'sổ không ghi sha cho kết quả khác bản trước vòng');
});

function kiemS4(goc) {
  const loi = [];
  const kho = khoBaBuoc();
  ghiSo(kho.root, soLuot1(kho.S));
  const r = chayS4(kho.root, ['--round', '2', '--carry-anchor', kho.A], goc);
  if (r.code !== 0) return [`s4-args thoát ${r.code}: ${r.err}`];
  if (idMang(r.args).includes('E1')) loi.push('E1 được mang');
  if (!idMang(r.args).includes('E2')) loi.push('E2 không được mang');
  const dong = r.err.split('\n').find(l => /E1 không mang sang/.test(l)) || '';
  if (!dong.includes('src/a.js') || !dong.includes(S7(kho.S))) loi.push(`stderr không nêu src/a.js và sha gốc: «${dong}»`);
  // Đối chứng dương: cùng khuôn kho, A đổi tệp ngoài paths, neo = sha gốc → cả hai eval được mang.
  const kho2 = khoBaBuoc({ doiA: { 'src/d.js': 'd3\n' } });
  ghiSo(kho2.root, soLuot1(kho2.S));
  const r2 = chayS4(kho2.root, ['--round', '2', '--carry-anchor', kho2.S], goc);
  if (r2.code !== 0 || idMang(r2.args).sort().join(',') !== 'E1,E2') loi.push(`đối chứng dương: mang ${JSON.stringify(idMang(r2.args))} (thoát ${r2.code}) ${r2.err}`);
  return loi;
}

test('VL-05 s4-args', () => {
  assert.deepEqual(kiemS4(), []);
});

test('VL-05 bo-test', () => {
  const config = CONFIG_S4 + '  suite_paths:\n    - "executors.test.x src/a.js"\n    - "executors.test.y src/b.js"\n';
  const kho = khoBaBuoc({ config });
  ghiSo(kho.root, soLuot1(kho.S, { suites: ['echo x', 'echo y'] }));
  const r = chayS4(kho.root, ['--round', '2', '--carry-anchor', kho.A]);
  assert.equal(r.code, 0, r.err);
  const khoa = ((r.args && r.args.carriedSuites) || []).map(c => c.key);
  assert.deepEqual(khoa, ['executors.test.y'], `bộ test mang sang: ${JSON.stringify(khoa)}\n${r.err}`);
  const dong = r.err.split('\n').find(l => l.includes('executors.test.x không mang sang')) || '';
  assert.ok(dong.includes('src/a.js') && dong.includes(S7(kho.S)), `lý do của khoá chạy lại không nêu src/a.js và sha gốc: «${dong}»`);
});

test('VL-05-do chi-delta-neo', async () => {
  assert.deepEqual(await kiemDoiTruocNeo(), [], 'đối chứng dương: bản lành phải xanh');
  const goc = banSao([{ tep: CP_REL, kim: 'const doiTuGoc = typeof tepDoiTu === \'function\' ? tepDoiTu(shaGoc) : undefined;', thay: 'const doiTuGoc = undefined;' }]);
  const loi = await kiemDoiTruocNeo(goc);
  assert.ok(loi.includes('E1 được mang dù src/a.js đổi sau sha gốc'), `bản bỏ phép xét tệp đổi từ sha gốc phải đỏ: ${loi.join(' | ')}`);
});

test('VL-05-do s4-args-khong-truyen', () => {
  assert.deepEqual(kiemS4(), [], 'đối chứng dương: bản lành phải xanh');
  const goc = banSao([{ tep: CP_REL, kim: 'dinhNghiaTai, tepDoiTu, theoBam:', thay: 'dinhNghiaTai, theoBam:' }]);
  const loi = kiemS4(goc);
  assert.ok(loi.includes('E1 được mang'), `bản CLI không truyền tepDoiTu phải đỏ «E1 được mang»: ${loi.join(' | ')}`);
});

// ═════ AC-6 — eval giao diện không khai ref nhận nguồn do máy chốt ═══════════════
// Kho tạm có hồ sơ với E1 `executor: ui-check` không `ref` (khoUi); s4-args chạy thật. `goc`/`ag` = bản sao bị tiêm.
const UI1 = 'config:executors.ui-check';
// Chuỗi tiêm lỗi: lời gọi của bên viết trong s4-args · phép hỏi bên đọc trong lib/tep-lenh.cjs.
const KIM_GOI_REF = "const refUi = tepLenh.refGiaoDienCua(path.join(root, '_acceptance', 'config.yaml'), configText);";
const KIM_HOI_BEN_DOC = 'return REF_GIAO_DIEN_THU_TU.find(ref => EC.isAuthenticVerifier(ref, path.dirname(configPath), configPath, configText).ok) || null;';
function kiemDatRef({ goc, ag } = {}) {
  const kho = khoUi({ khoa: ['executors.ui-check'] });
  const r = chayUi(kho, { goc, ag });
  if (r.code !== 0) return [`s4-args thoát ${r.code}: ${r.err}`];
  if (!r.e1 || !r.e1.ref) return ['E1 không có ref'];
  const loi = [];
  if (r.e1.ref !== UI1) loi.push(`ref là ${r.e1.ref}, không phải ${UI1}`);
  if (!benDocNhan(kho, r.e1.ref).ok) loi.push(`bên đọc không nhận ref ${r.e1.ref}`);
  if (r.e1.refKhongNguon) loi.push('E1 mang refKhongNguon');
  return loi;
}
function kiemThuTu({ goc, ag } = {}) {
  const ca = [
    { ten: 'chỉ design', khoa: ['executors.design.ui_check'], mong: 'config:executors.design.ui_check' },
    { ten: 'chỉ capture', khoa: ['capture.ui'], mong: 'config:capture.ui' },
    { ten: 'capture và design', khoa: ['capture.ui', 'executors.design.ui_check'], mong: 'config:executors.design.ui_check' },
    { ten: 'cả ba', khoa: ['capture.ui', 'executors.design.ui_check', 'executors.ui-check'], mong: UI1 },
  ];
  const loi = [];
  for (const { ten, khoa, mong } of ca) {
    const kho = khoUi({ khoa });
    const r = chayUi(kho, { goc, ag });
    if (r.code !== 0) { loi.push(`${ten}: s4-args thoát ${r.code}: ${r.err}`); continue; }
    const ref = r.e1 && r.e1.ref;
    if (ref === mong) continue;
    const nhan = ref ? benDocNhan(kho, ref).ok : false;
    loi.push(`${ten}: ref là ${ref || '(không có)'}, không phải ${mong}${ref && !nhan ? ' — ref trỏ khoá không có trong cấu hình' : ''}`);
  }
  return loi;
}
async function kiemChotVerifier({ goc, ag } = {}) {
  const kho = khoUi({ khoa: ['executors.ui-check'] });
  const r = chayUi(kho, { goc, ag });
  if (r.code !== 0) return [`s4-args thoát ${r.code}: ${r.err}`];
  const evals = r.args.evals;
  const { result } = await runWorkflow(WF, r.args, responderUi({ evals, verifierUi: 'ui-check' }));
  const loi = [];
  const v = verifierCua(result.report, 'E1');
  if (v !== UI1) loi.push(`báo cáo mang verifier: ${v} cho E1, không phải ${UI1}`);
  if (!/^verdict: PASS\s*$/m.test(result.report)) return [...loi, `báo cáo không mang verdict PASS — bộ kiểm bằng chứng sẽ không chấm: ${String(result.report).slice(0, 200)}`];
  const k = kiemBangChung(kho, result.report);
  if (k.code !== 0 || k.err.includes('"ui-check"')) loi.push(`bộ kiểm bằng chứng báo vi phạm (thoát ${k.code}): ${k.err.slice(0, 400)}`);
  // Đối chứng dương của bộ kiểm: cùng hồ sơ, verifier là chữ tác tử tự điền → phải in vi phạm nêu giá trị ấy.
  const sai = String(result.report).split(`verifier: ${UI1}`).join('verifier: ui-check');
  const k2 = kiemBangChung(kho, sai);
  if (k2.code === 0 || !k2.err.includes('"ui-check"')) loi.push(`đối chứng dương: bộ kiểm không bắt verifier «ui-check» (thoát ${k2.code}): ${k2.err.slice(0, 300)}`);
  return loi;
}

test('VL-06 dat-ref', () => {
  assert.deepEqual(kiemDatRef(), []);
});

test('VL-06 thu-tu', () => {
  assert.deepEqual(kiemThuTu(), []);
});

test('VL-06 tu-khai', () => {
  const kho = khoUi({ khoa: ['capture.ui', 'executors.design.ui_check', 'executors.ui-check'], ref: 'config:capture.ui' });
  const r = chayUi(kho);
  assert.equal(r.code, 0, r.err);
  assert.equal(r.e1 && r.e1.ref, 'config:capture.ui', `eval tự khai ref bị đổi: ${JSON.stringify(r.e1)}`);
  assert.ok(!r.err.includes('(ui-check) không khai ref'), `eval tự khai ref mà vẫn bị cảnh báo:\n${r.err}`);
});

test('VL-06 khong-khoa', () => {
  const kho = khoUi({ khoa: [] });
  const r = chayUi(kho);
  assert.equal(r.code, 0, `kho không có khoá nào mà s4-args thoát ${r.code}: ${r.err}`);
  assert.ok(r.e1 && !('ref' in r.e1) && !('refKhongNguon' in r.e1), `E1 mang ref/refKhongNguon: ${JSON.stringify(r.e1)}`);
  const dong = r.err.split('\n').filter(l => l.includes('(ui-check) không khai ref'));
  assert.deepEqual(dong, [CANH_BAO_UI('E1')], `cần đúng một dòng cảnh báo ghim:\n${r.err}`);
});

test('VL-06 chot-verifier', async () => {
  assert.deepEqual(await kiemChotVerifier(), []);
});

test('VL-06-do bo-dat-ref', async () => {
  assert.deepEqual(kiemDatRef(), [], 'đối chứng dương: bản lành phải xanh (dat-ref)');
  assert.deepEqual(await kiemChotVerifier(), [], 'đối chứng dương: bản lành phải xanh (chot-verifier)');
  const goc = banSaoGoi('plugins/feature-loop', [{ tep: S4_REL, kim: KIM_GOI_REF, thay: 'const refUi = null;' }]);
  const loi = kiemDatRef({ goc });
  assert.ok(loi.includes('E1 không có ref'), `bản bỏ lời gọi refGiaoDienCua phải đỏ «E1 không có ref»: ${loi.join(' | ')}`);
  const loi2 = await kiemChotVerifier({ goc });
  assert.ok(loi2.some(x => x.includes('verifier: ui-check')), `bản bỏ lời gọi phải đỏ ở chot-verifier nêu «verifier: ui-check»: ${loi2.join(' | ')}`);
});

test('VL-06-do khong-hoi-ben-doc', () => {
  assert.deepEqual(kiemThuTu(), [], 'đối chứng dương: bản lành phải xanh');
  const goc = banSaoGoi('plugins/acceptance-gate', [{ tep: TL_REL, kim: KIM_HOI_BEN_DOC, thay: 'return REF_GIAO_DIEN_THU_TU[0];' }]);
  const loi = kiemThuTu({ ag: path.join(goc, 'plugins/acceptance-gate') });
  assert.ok(loi.some(x => x.includes(`ref là ${UI1}`) && x.includes('ref trỏ khoá không có trong cấu hình')),
    `bản đặt cứng khoá thứ nhất phải đỏ «ref là ${UI1} — ref trỏ khoá không có trong cấu hình»: ${loi.join(' | ')}`);
});

// ═════ AC-7 — tệp chạy lạc vào hồ sơ được gọi tên ═══════════════════════════════
// chamUi: workflow qua harness trên kho git thật; vai giao diện chạy thật lệnh dựng chỗ tạm, vai chép chạy thật lệnh chép.
const TEP_LA = '_acceptance/mau/evidence/runner/x.spec.ts';
const NHAN_LA = tep => `tac tu cham ui de tep chay trong ho so: ${tep}`;
const DONG_LA = tep => `tác tử chấm giao diện để tệp lạ trong hồ sơ: ${tep} — dọn trước khi commit hồ sơ`;
const dongBaoCaoLa = report => String(report || '').split('\n').filter(l => l.startsWith('tác tử chấm giao diện để tệp lạ trong hồ sơ:'));
async function kiemTepLa(src) {
  const r = await chamUi({ lam: taoTepLa, src });
  const loi = [];
  if (r.loiUi) loi.push(`vai giao diện giả lỗi: ${r.loiUi}`);
  if (!r.lenhChep) return [...loi, 'không có lời gọi chép khung'];
  if (!new RegExp(`^__ANH_LA ${TEP_LA.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm').test(r.dauRa)) loi.push(`không có dòng dấu tệp lạ: «${r.dauRa}»`);
  if (soLan(r.pSyn, NHAN_LA(TEP_LA)) < 1) loi.push('kết quả giao diện không mang nhãn tệp lạ');
  const log = r.logs.filter(l => l.includes(TEP_LA));
  if (log.length !== 1) loi.push(`log có ${log.length} dòng nêu tệp lạ`);
  const dong = dongBaoCaoLa(r.result.report);
  if (!(dong.length === 1 && dong[0] === DONG_LA(TEP_LA))) loi.push(`báo cáo không nêu tệp lạ: ${JSON.stringify(dong)}`);
  return loi;
}
function kiemIm(r) {
  const loi = [];
  if (r.loiUi) loi.push(`vai giao diện giả lỗi: ${r.loiUi}`);
  if (!r.lenhChep) loi.push('không có lời gọi chép khung');
  if (/^__ANH_LA /m.test(r.dauRa)) loi.push(`có dòng dấu tệp lạ: «${r.dauRa}»`);
  if (!/^__ANH_CHEP E1-step1\.png$/m.test(r.dauRa)) loi.push(`khung không được chép: «${r.dauRa}»`);
  if (r.pSyn.includes('tac tu cham ui de tep chay trong ho so')) loi.push('kết quả giao diện mang nhãn tệp lạ');
  if (r.logs.some(l => /tep chay la/.test(l))) loi.push('log có dòng tệp lạ');
  if (dongBaoCaoLa(r.result.report).length) loi.push('báo cáo có dòng tệp lạ');
  return loi;
}

test('VL-07 loi-giao', async () => {
  const r = await chamUi();
  const tam = (r.pUi.match(/luu vao thu muc tam (\S+)/) || [])[1];
  assert.ok(tam, `đề bài ui không nêu chỗ tạm:\n${r.pUi.slice(0, 400)}`);
  const cau = r.pUi.split('\n').find(l => /kich ban/.test(l) && /cau hinh/.test(l) && /spec/.test(l)) || '';
  assert.ok(cau.includes(tam), `câu về tệp chạy không nêu chỗ tạm của lượt ${tam}: «${cau}»`);
  assert.ok(cau.includes(`KHONG dat duoi ${r.kho.root}/_acceptance/`), `câu về tệp chạy không cấm đặt dưới _acceptance/: «${cau}»`);
});

test('VL-07 tep-la', async () => {
  assert.deepEqual(await kiemTepLa(), []);
});

test('VL-07 im', async () => {
  const r = await chamUi({ lam: ({ EVD }) => { const p = path.join(EVD, 'cu.txt'); fs.writeFileSync(p, 'sua\n'); datMtime(p, 5); } });
  assert.deepEqual(kiemIm(r), []);
});

test('VL-07 tep-cu', async () => {
  const r = await chamUi({ lam: ({ EVD }) => { const p = path.join(EVD, 'runner/cu.spec.ts'); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, 'cu\n'); datMtime(p, -3600); } });
  assert.deepEqual(kiemIm(r), []);
});

test('VL-07-do bo-soat', async () => {
  assert.deepEqual(await kiemTepLa(), [], 'đối chứng dương: bản lành phải xanh');
  const loi = await kiemTepLa(tiem('done; ${SOAT_TEP_LA}; true', 'done; true'));
  assert.ok(loi.some(x => x.startsWith('không có dòng dấu tệp lạ')), `bản bỏ phép soát phải đỏ «không có dòng dấu tệp lạ»: ${loi.join(' | ')}`);
});

test('VL-07-do nhan-khong-toi-bao-cao', async () => {
  assert.deepEqual(await kiemTepLa(), [], 'đối chứng dương: bản lành phải xanh');
  const loi = await kiemTepLa(tiem('chenDongTepLa(chenDongCoVangMoiTruong(', '(x => x)(chenDongCoVangMoiTruong('));
  assert.ok(loi.some(x => x.startsWith('báo cáo không nêu tệp lạ')), `bản bỏ bước chèn dòng phải đỏ «báo cáo không nêu tệp lạ»: ${loi.join(' | ')}`);
});

// ═════ AC-8 — phán quyết không đổi vì nhãn mới ═══════════════════════════════════
// Hai bộ trả lời (PASS · REJECT) × bốn biến thể chỉ khác nhãn. Mỗi biến thể phải THẬT mang nhãn của nó (nếu không phép
// so xanh suông); mọi biến thể của một bộ cùng phán quyết, cùng danh sách mục trong / ngoài hợp đồng.
async function kiemPhanQuyet(src) {
  const loi = [];
  for (const [ten, bo] of Object.entries(BO_TRA_LOI)) {
    const kq = {};
    for (const bien of BIEN_THE) {
      const r = await chamBienThe({ bo, bien, src });
      const lk = JSON.parse(JSON.stringify((r.result.baselineKhongDo || {}).lenh || []));
      if ((bien === 'lien-ket') !== (lk.length > 0)) loi.push(`${ten}/${bien}: nhãn «không so được» ${lk.length ? 'có' : 'không có'}`);
      if ((bien === 'tep-la') !== /^tác tử chấm giao diện để tệp lạ trong hồ sơ:/m.test(r.result.report)) loi.push(`${ten}/${bien}: dòng tệp lạ sai`);
      kq[bien] = phanQuyetCua(r.result);
    }
    if (JSON.parse(kq.sao).verdict !== ten) loi.push(`${ten}: bộ trả lời không ra ${ten} (${kq.sao})`);
    for (const bien of BIEN_THE) if (kq[bien] !== kq.sao) loi.push(`phán quyết khác giữa các biến thể — phán quyết đổi theo nhãn: ${ten}/${bien} ${kq[bien]} ≠ ${kq.sao}`);
  }
  return loi;
}

test('VL-08 phan-quyet', async () => {
  assert.deepEqual(await kiemPhanQuyet(), []);
});

test('VL-08-do nhan-doi-phan-quyet', async () => {
  assert.deepEqual(await kiemPhanQuyet(), [], 'đối chứng dương: bản lành phải xanh');
  const KIM = "let verdict\nif (blocked.length) verdict = 'BLOCKED'";
  for (const thay of [`${KIM}\nelse if (baselineMt === 'lien-ket') verdict = 'BLOCKED'`, `${KIM}\nelse if (uiTepLa.length) verdict = 'REJECT'`]) {
    const loi = await kiemPhanQuyet(tiem(KIM, thay));
    assert.ok(loi.some(x => x.startsWith('phán quyết khác giữa các biến thể')), `bản «${thay.split('\n').pop()}» phải đỏ «phán quyết khác giữa các biến thể»: ${loi.join(' | ')}`);
  }
});
