// Hồ sơ thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky — thước «ký → gộp» đọc được hàng có commit sau chữ ký (issue 128).
// Mọi kho là kho git THẬT do mã dựng trong ca: kho trần làm origin, bản clone commit với giờ đặt tay, đẩy lên rồi kéo về để có
// origin/main; số kỳ vọng tính tay từ giờ đã đặt. Bản clone đứng trên nhánh của hồ sơ khi đo (như worktree của một dãy).
// Ca «-do»: nạp gói từ bản sao TRỌN plugins/dispatch bị tiêm đúng một chỗ — bản sao lành phải qua hàm kiểm trên cùng kho trước,
// chuỗi gốc có trước khi tiêm và vắng sau khi tiêm, rồi hàm kiểm phải ném ĐÚNG thông điệp của lỗi được tiêm.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { soDoGop } from '../../plugins/dispatch/scripts/do-gop.mjs';
import { DA_THONG } from '../../plugins/dispatch/scripts/phat-lich.mjs';
import { CFG_PHAT_LICH as CFG_GOC } from './loi/mau-thu.mjs';

const GOC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
// Đỉnh nhánh chính lúc mở vòng — bản gốc vòng của AC-3. Ghim tay, không suy từ merge-base.
const SHA_GOC_VONG = '65b4ce4a1';
const CFG = { ...CFG_GOC, nhanh_chinh: 'main' };
const HD = 'machine-cleared';

const tam = (tien) => fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), tien)));
const git = (cwd, luc, ...a) =>
  execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'init.defaultBranch=main', ...a], {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, GIT_COMMITTER_DATE: luc, GIT_AUTHOR_DATE: luc },
  }).trim();
const commit = (k, luc, tep, noi) => {
  fs.mkdirSync(path.dirname(path.join(k, tep)), { recursive: true });
  fs.writeFileSync(path.join(k, tep), noi);
  git(k, luc, 'add', '-A');
  git(k, luc, 'commit', '-q', '-m', tep);
};
const HOP = (tt) => `---\nstatus: ${tt}\n---\n`;
const T = (hh) => `2026-10-23T${hh}:00Z`;
const ISO = (hh) => `2026-10-23T${hh}:00.000Z`;

// Dựng kho theo hình dạng. Mọi hình dạng đứng trên nhánh `feat` khi trả về (trừ ký thẳng nhánh chính).
function dungKho(hinh) {
  const goc = tam('tkdg-');
  const origin = path.join(goc, 'o.git');
  git(goc, T('08:00'), 'init', '-q', '--bare', '-b', 'main', origin);
  const k = path.join(goc, 'k');
  git(goc, T('08:00'), 'clone', '-q', origin, k);
  git(k, T('08:00'), 'checkout', '-q', '-b', 'main');
  commit(k, T('08:00'), 'a.ts', '1');
  const ve = (nhanh) => git(k, T('08:00'), 'checkout', '-q', nhanh);
  const gopVaoMain = (luc, msg) => {
    ve('main');
    git(k, luc, 'merge', '-q', '--no-ff', '-m', msg, 'feat');
  };
  if (hinh === 'ky-thang') {
    commit(k, T('09:00'), '_acceptance/s/contract.md', HOP('implemented'));
    commit(k, T('11:48'), '_acceptance/s/contract.md', HOP(HD));
    commit(k, T('12:00'), 'c.ts', '1');
  } else if (hinh === 'gop-som' || hinh === 'gop-som-roi-gop-lai') {
    git(k, T('08:00'), 'checkout', '-q', '-b', 'feat');
    commit(k, T('09:00'), '_acceptance/s/contract.md', HOP('implemented'));
    gopVaoMain(T('10:30'), 'gop som');
    ve('feat');
    commit(k, T('11:48'), '_acceptance/s/contract.md', HOP(HD));
    commit(k, T('12:30'), '_acceptance/s/evidence-report.md', 'r');
    if (hinh === 'gop-som-roi-gop-lai') gopVaoMain(T('15:03'), 'Merge PR lan hai');
  } else {
    if (hinh === 'da-co-truoc') commit(k, '2026-10-22T16:00:00Z', '_acceptance/s/contract.md', HOP('discovery'));
    git(k, T('08:00'), 'checkout', '-q', '-b', 'feat');
    commit(k, T('09:00'), '_acceptance/s/contract.md', HOP('implemented'));
    ve('main');
    commit(k, T('09:30'), 'b.ts', '1');
    ve('feat');
    git(k, T('10:00'), 'merge', '-q', '--no-ff', '-m', 'gop main vao nhanh', 'main');
    commit(k, T('11:48'), '_acceptance/s/contract.md', HOP(HD));
    if (['sau-thuong', 'keo-sau', 'chua-gop', 'chua-gop-keo', 'lech'].includes(hinh)) {
      commit(k, T('12:30'), '_acceptance/s/evidence-report.md', 'r');
      commit(k, T('13:10'), '_acceptance/s/run-log.jsonl', '{}\n');
    }
    if (hinh === 'keo-sau' || hinh === 'chua-gop-keo') {
      ve('main');
      commit(k, T('13:20'), 'd.ts', '1');
      ve('feat');
      git(k, T('13:30'), 'merge', '-q', '--no-ff', '-m', 'gop main vao nhanh sau ky', 'main');
      commit(k, T('14:00'), '_acceptance/s/run-log.jsonl', '{}\n{}\n');
    }
    if (hinh === 'squash') {
      ve('main');
      git(k, T('15:03'), 'merge', '-q', '--squash', 'feat');
      git(k, T('15:03'), 'commit', '-q', '-m', 'squash');
    } else if (hinh !== 'chua-gop' && hinh !== 'chua-gop-keo') gopVaoMain(T('15:03'), 'Merge PR');
    if (hinh === 'lech') {
      const m = git(k, T('15:03'), 'rev-parse', 'HEAD');
      commit(k, T('13:00'), 'c.ts', '1');
      git(k, T('16:00'), 'checkout', '-q', '-b', 'z', m);
      commit(k, T('16:00'), 'z.ts', '1');
      ve('main');
      git(k, T('16:30'), 'merge', '-q', '--no-ff', '-m', 'Merge PR z', 'z');
    }
  }
  const nhanh = git(k, T('08:00'), 'branch', '--format=%(refname:short)').split('\n').filter((x) => x === 'main' || x === 'feat');
  git(k, T('16:30'), 'push', '-q', 'origin', ...nhanh);
  git(k, T('16:30'), 'fetch', '-q', 'origin');
  if (nhanh.includes('feat')) ve('feat');
  return k;
}
const ioGit = (k) => ({ chay: (cmd, args) => execFileSync(cmd, args, { cwd: k, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) });
const doc = (k, ...a) => git(k, T('08:00'), ...a);
const kyCua = (k, ref) => doc(k, 'log', '--reverse', '--format=%H', '-G', `^status:[[:space:]]*${HD}`, ref, '--', '_acceptance/s/contract.md').split('\n')[0];
const RONG = { ky_luc: null, gop_luc: null, ky_den_gop_phut: null, gop_vao_nhanh: null };

// ---- Hàm kiểm: ném lỗi có tên — ca «-do» đòi đúng thông điệp.
function kiemDuSo(so, mong) {
  if (so.ky_den_gop_phut == null) throw new Error(`hồ sơ có commit sau chữ ký mà thước trả rỗng: ${JSON.stringify(so)}`);
  assert.deepEqual(so, mong);
}
function kiemRong(so) {
  if (so.gop_luc != null) throw new Error(`hồ sơ chưa gộp mà thước ra giờ gộp: ${so.gop_luc}`);
  assert.deepEqual(so, RONG);
}
function kiemGopMangKy(so) {
  if (so.gop_luc !== ISO('15:03')) throw new Error(`giờ gộp không phải lần gộp mang chữ ký: ${so.gop_luc}`);
  assert.deepEqual(so, { ky_luc: ISO('11:48'), gop_luc: ISO('15:03'), ky_den_gop_phut: 195, gop_vao_nhanh: 0 });
}
function kiemTheoDoThi(so) {
  if (so.gop_luc !== ISO('15:03')) throw new Error(`chọn commit gộp theo giờ thay vì theo đồ thị: ${so.gop_luc}`);
  assert.deepEqual(so, { ky_luc: ISO('11:48'), gop_luc: ISO('15:03'), ky_den_gop_phut: 195, gop_vao_nhanh: 1 });
}

// ---- Bản sao gói: lành hoặc tiêm đúng một chỗ ở do-gop.mjs.
const DO_GOP = 'plugins/dispatch/scripts/do-gop.mjs';
async function goiSao(tiem) {
  const d = tam('tkdg-goi-');
  fs.cpSync(path.join(GOC, 'plugins/dispatch'), path.join(d, 'plugins/dispatch'), { recursive: true });
  const p = path.join(d, DO_GOP);
  if (tiem) {
    const [cu, moi] = tiem;
    const truoc = fs.readFileSync(p, 'utf8');
    assert.equal(truoc.split(cu).length, 2, `chuỗi gốc phải có đúng một lần trước khi tiêm: ${cu}`);
    fs.writeFileSync(p, truoc.replace(cu, moi));
    const sau = fs.readFileSync(p, 'utf8');
    assert.ok(sau.includes(moi) && sau !== truoc, `bước tiêm không đổi tệp: ${cu}`);
  }
  const nap = (tep) => import(pathToFileURL(path.join(d, 'plugins/dispatch/scripts', tep)).href);
  return { soDoGop: (await nap('do-gop.mjs')).soDoGop, nap };
}
const CAU = "'--topo-order', '--reverse', '--ancestry-path'";
const TIEM_CHA_DAU = [CAU, "'--first-parent', '--topo-order', '--reverse', '--ancestry-path'"];
const TIEM_BO_TOPO = [CAU, "'--reverse', '--ancestry-path'"];
const TIEM_BO_ANCESTRY = [CAU, "'--topo-order', '--reverse'"];
const TIEM_DOC_HEAD = ['const nhanh = `origin/${cfg.nhanh_chinh}`;', "const nhanh = 'HEAD';"];
const TIEM_KY_THANG = ['const thang = chaDau.has(shaKy);', 'const thang = false;'];

async function caDo(tiem, k, kiem, thongDiep) {
  const lanh = await goiSao(null);
  kiem(lanh.soDoGop(ioGit(k), CFG, 's', DA_THONG));
  const hong = await goiSao(tiem);
  assert.throws(() => kiem(hong.soDoGop(ioGit(k), CFG, 's', DA_THONG)), thongDiep);
}

// ---- AC-1
const MONG_AC1 = { ky_luc: ISO('11:48'), gop_luc: ISO('15:03'), ky_den_gop_phut: 195, gop_vao_nhanh: 1 };
test('AC-1 commit-thuong-sau-ky', () => {
  const k = dungKho('sau-thuong');
  const ky = kyCua(k, 'origin/main');
  // Đối chứng hình dạng: đúng hai commit nằm sau chữ ký trên nhánh.
  assert.equal(doc(k, 'rev-list', '--count', `${ky}..origin/feat`), '2');
  kiemDuSo(soDoGop(ioGit(k), CFG, 's', DA_THONG), MONG_AC1);
});
test('AC-1-do them-lai-cha-dau', async () => {
  await caDo(TIEM_CHA_DAU, dungKho('sau-thuong'), (so) => kiemDuSo(so, MONG_AC1), /hồ sơ có commit sau chữ ký mà thước trả rỗng/);
});

// ---- AC-2
const MONG_AC2 = { ...MONG_AC1, gop_vao_nhanh: 2 };
test('AC-2 keo-chinh-sau-ky', () => {
  const k = dungKho('keo-sau');
  const ky = kyCua(k, 'origin/main');
  const gopSau = doc(k, 'log', '--merges', '--format=%cI', `${ky}..origin/feat`).split('\n').filter(Boolean);
  assert.deepEqual(gopSau.map((x) => new Date(x).toISOString()), [ISO('13:30')]);
  kiemDuSo(soDoGop(ioGit(k), CFG, 's', DA_THONG), MONG_AC2);
});
test('AC-2-do them-lai-cha-dau', async () => {
  await caDo(TIEM_CHA_DAU, dungKho('keo-sau'), (so) => kiemDuSo(so, MONG_AC2), /hồ sơ có commit sau chữ ký mà thước trả rỗng/);
});

// ---- AC-3: bốn hình dạng thước đang đọc đúng — bản cây bằng bản gốc vòng từng byte và bằng số tính tay.
const MA_TRAN_AC3 = [
  ['a', 'ky-la-dinh', MONG_AC1],
  ['b', 'da-co-truoc', MONG_AC1],
  ['c', 'squash', { ky_luc: null, gop_luc: ISO('15:03'), ky_den_gop_phut: null, gop_vao_nhanh: null }],
  ['d', 'ky-thang', { ky_luc: null, gop_luc: ISO('11:48'), ky_den_gop_phut: null, gop_vao_nhanh: null }],
];
let _banGoc;
function banGocVong() {
  if (_banGoc) return _banGoc;
  const d = tam('tkdg-goc-');
  const tar = execFileSync('git', ['archive', SHA_GOC_VONG, 'plugins/dispatch'], { cwd: GOC, maxBuffer: 1 << 28 });
  execFileSync('tar', ['-x', '-C', d], { input: tar });
  const cu = fs.readFileSync(path.join(d, DO_GOP), 'utf8');
  if (cu === fs.readFileSync(path.join(GOC, DO_GOP), 'utf8')) throw new Error('bản gốc vòng trùng bản cây');
  return (_banGoc = d);
}
async function soMaTran(soDoGopCay) {
  const goc = (await import(pathToFileURL(path.join(banGocVong(), DO_GOP)).href)).soDoGop;
  const dat = [];
  for (const [hang, hinh, mong] of MA_TRAN_AC3) {
    const k = dungKho(hinh);
    const cay = soDoGopCay(ioGit(k), CFG, 's', DA_THONG);
    const cu = goc(ioGit(k), CFG, 's', DA_THONG);
    console.log(`AC-3 · (${hang}) ${hinh} · kỳ vọng ${JSON.stringify(mong)} · cây ${JSON.stringify(cay)} · gốc ${JSON.stringify(cu)}`);
    if (JSON.stringify(cay) !== JSON.stringify(cu)) throw new Error(`bản cây khác bản gốc vòng ở hàng (${hang})`);
    assert.deepEqual(cay, mong, `hàng (${hang}) khác số tính tay`);
    dat.push(hang);
  }
  assert.deepEqual(dat, MA_TRAN_AC3.map((x) => x[0]));
}
test('AC-3 so-cu-giu-nguyen', async () => {
  await soMaTran(soDoGop);
});
test('AC-3-do coi-ky-thang-la-nhanh', async () => {
  const lanh = await goiSao(null);
  await soMaTran(lanh.soDoGop);
  const hong = await goiSao(TIEM_KY_THANG);
  await assert.rejects(soMaTran(hong.soDoGop), /bản cây khác bản gốc vòng ở hàng \(c\)/);
  // Hàng (d) cũng đỏ khi đo riêng — (a)(b) vẫn đạt.
  for (const [hang, hinh] of MA_TRAN_AC3) {
    const k = dungKho(hinh);
    const lech = JSON.stringify(hong.soDoGop(ioGit(k), CFG, 's', DA_THONG)) !== JSON.stringify(lanh.soDoGop(ioGit(k), CFG, 's', DA_THONG));
    assert.equal(lech, hang === 'c' || hang === 'd', `hàng (${hang})`);
  }
});

// ---- AC-4
test('AC-4 chua-gop-van-rong', () => {
  for (const hinh of ['chua-gop', 'gop-som', 'chua-gop-keo']) {
    const k = dungKho(hinh);
    assert.equal(doc(k, 'rev-parse', '--abbrev-ref', 'HEAD'), 'feat');
    const ky = kyCua(k, 'origin/feat');
    assert.ok(ky, `${hinh}: commit ký phải có trên origin/feat`);
    assert.equal(kyCua(k, 'origin/main'), '', `${hinh}: commit ký phải vắng trên origin/main`);
    if (hinh === 'gop-som') {
      const gop = doc(k, 'log', '--merges', '--first-parent', '--format=%cI', 'origin/main').split('\n').filter(Boolean);
      assert.deepEqual(gop.map((x) => new Date(x).toISOString()), [ISO('10:30')]);
    }
    if (hinh === 'chua-gop-keo') {
      const keo = doc(k, 'log', '--merges', '--format=%cI', `${ky}..origin/feat`).split('\n').filter(Boolean);
      assert.deepEqual(keo.map((x) => new Date(x).toISOString()), [ISO('13:30')]);
    }
    kiemRong(soDoGop(ioGit(k), CFG, 's', DA_THONG));
  }
});
test('AC-4-do doc-nhanh-dang-dung', async () => {
  await caDo(TIEM_DOC_HEAD, dungKho('chua-gop'), kiemRong, /hồ sơ chưa gộp mà thước ra giờ gộp/);
});

// ---- AC-5
test('AC-5 gop-som-roi-gop-lai', () => {
  const k = dungKho('gop-som-roi-gop-lai');
  const gop = doc(k, 'log', '--merges', '--first-parent', '--format=%cI', 'origin/main').split('\n').filter(Boolean);
  assert.deepEqual(gop.map((x) => new Date(x).toISOString()).sort(), [ISO('10:30'), ISO('15:03')]);
  kiemGopMangKy(soDoGop(ioGit(k), CFG, 's', DA_THONG));
});
test('AC-5-do bo-ancestry-path', async () => {
  await caDo(TIEM_BO_ANCESTRY, dungKho('gop-som-roi-gop-lai'), kiemGopMangKy, /giờ gộp không phải lần gộp mang chữ ký: 2026-10-23T10:30/);
});

// ---- AC-6
test('AC-6 gio-commit-lech', () => {
  const k = dungKho('lech');
  // Đối chứng: trên lối cha-đầu (mới → cũ) commit c.ts 13:00 đứng TRƯỚC commit gộp 15:03, tức nằm sau nó mà giờ sớm hơn.
  const cha = doc(k, 'log', '--first-parent', '--format=%s|%cI', 'origin/main').split('\n').map((x) => x.split('|'));
  const viTriGop = cha.findIndex((x) => x[0] === 'Merge PR');
  const viTriLech = cha.findIndex((x) => x[0] === 'c.ts');
  assert.ok(viTriLech >= 0 && viTriGop > viTriLech, `thứ tự lối cha-đầu: ${cha.map((x) => x[0]).join(' | ')}`);
  assert.equal(new Date(cha[viTriLech][1]).toISOString(), ISO('13:00'));
  assert.equal(new Date(cha[viTriGop][1]).toISOString(), ISO('15:03'));
  kiemTheoDoThi(soDoGop(ioGit(k), CFG, 's', DA_THONG));
});
test('AC-6-do bo-topo-order', async () => {
  await caDo(TIEM_BO_TOPO, dungKho('lech'), kiemTheoDoThi, /chọn commit gộp theo giờ thay vì theo đồ thị: 2026-10-23T13:00/);
});

// ---- AC-7: bộ phát lịch ghi hàng-gộp, lệnh đếm đọc sổ.
async function dotMotHang(motNhip, demDot) {
  const k = dungKho('keo-sau');
  const d = tam('tkdg-dot-');
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify({ ...CFG, goc_kho: k }));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify({ dot: 't', day: [{ id: 'P1', worktree: k }], hang: [{ slug: 's', day: 'P1' }] }));
  for (const x of ['khoa', 'xin', 'yeu-cau', 'tra-loi', 'cho-nguoi', 'tiep']) fs.mkdirSync(path.join(d, x));
  fs.writeFileSync(path.join(d, 'su-kien.jsonl'), '');
  const io = {
    nowMs: () => Date.parse('2026-10-23T16:40:00Z'),
    chay: (cmd, args) => {
      if (cmd === 'sysctl' && args[0] === 'vm.swapusage') return 'total = 24576.00M  used = 1024.00M  free = 1.00M';
      if (cmd === 'sysctl' && args.includes('kern.memorystatus_vm_pressure_level')) return '1';
      if (cmd === 'sysctl') return '{ 3.00 2.00 1.00 }';
      if (cmd === 'ps') return '102400 node\n';
      if (cmd === 'gh') return '[]';
      if (cmd === 'git') return execFileSync('git', args, { cwd: k, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      return '';
    },
  };
  await motNhip(d, io);
  const gop = fs.readFileSync(path.join(d, 'su-kien.jsonl'), 'utf8').trim().split('\n').filter(Boolean).map((x) => JSON.parse(x)).filter((s) => s.loai === 'hang-gop');
  const dem = demDot(d);
  if (dem.ky_den_gop.chua_do.includes('s')) throw new Error('hàng có commit sau chữ ký rơi vào chua_do');
  assert.deepEqual(gop.map((s) => [s.hang, s.ky_den_gop_phut, s.gop_vao_nhanh]), [['s', 195, 2]]);
  assert.deepEqual(dem.ky_den_gop.theo_hang, { s: 195 });
  assert.deepEqual(dem.ky_den_gop.chua_do, []);
  assert.equal(dem.gop_vao_nhanh.tong, 2);
}
test('AC-7 phat-lich-va-dem', async () => {
  const { motNhip } = await import('../../plugins/dispatch/scripts/phat-lich.mjs');
  const { demDot } = await import('../../plugins/dispatch/scripts/dem.mjs');
  await dotMotHang(motNhip, demDot);
});
test('AC-7-do them-lai-cha-dau', async () => {
  const lanh = await goiSao(null);
  await dotMotHang((await lanh.nap('phat-lich.mjs')).motNhip, (await lanh.nap('dem.mjs')).demDot);
  const hong = await goiSao(TIEM_CHA_DAU);
  await assert.rejects(dotMotHang((await hong.nap('phat-lich.mjs')).motNhip, (await hong.nap('dem.mjs')).demDot), /hàng có commit sau chữ ký rơi vào chua_do/);
});
