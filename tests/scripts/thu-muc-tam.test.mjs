// Ca kiểm: mọi lượt kiểm của kit dọn thư mục tạm nó tạo (vật: tests/thu-muc-tam.mjs, tests/bin-tam/mktemp, bc_tam_mo của
// tests/bo-chay.sh, dòng import đầu tệp ca). Mỗi phép đo chạy một lượt thật với TMPDIR trỏ vào một thư mục rỗng rồi đếm
// thứ còn lại ở đó; chiều đỏ chạy lại CÙNG phép đo trên bản sao đã gỡ đúng phần dọn và phải thấy rác.
import '../thu-muc-tam.mjs';
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TESTS = path.join(ROOT, 'tests');
const TMP = mkdtempSync(path.join(tmpdir(), 'tmt-'));
const die = (m) => { throw new Error(m); };
let passed = 0, failed = 0;
const ca = async (ten, f) => {
  try { const ghi = await f(); passed++; console.log(`  PASS: ${ten}${ghi ? ` — ${ghi}` : ''}`); }
  catch (e) { failed++; console.log(`  FAIL: ${ten}\n    ${e.message}`); }
};
const thay = (src, kim, moi) => { if (src.split(kim).length !== 2) die(`kim «${kim}» phải khớp đúng một lần trong vật`); return src.replace(kim, moi); };

// ── Tệp ca nào phải nạp mô-đun dọn ──
const NAP = /^import '(?:\.\.?\/)+thu-muc-tam\.mjs';$/;
const lietKe = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  if (d.name === 'node_modules' || d.name === 'fixtures') return [];
  const p = path.join(dir, d.name);
  return d.isDirectory() ? lietKe(p) : d.name.endsWith('.mjs') ? [p] : [];
});
// Miễn: hồ sơ đã ký chép riêng tệp ấy sang cây khác nên dòng nạp sẽ không giải được. TMT-6 chạy thật từng tệp được miễn.
const MIEN = [path.join('scripts', 'so-man.test.mjs')]; // tự xoá ở process.on('exit'); bên chép: dac-ta-ux-doc-so-man/rang/dot-bien.mjs
// Tệp chạy thẳng = tệp ca, hoặc tệp tự tạo thư mục tạm mà không tệp nào khác nạp (thư viện dùng chung thì tiến trình nạp nó lo).
function thieuDong(tep) {
  const duocNap = new Set(tep.flatMap(({ src }) => [...src.matchAll(/(?:from|import)\s*\(?\s*['"][^'"]*\/([^'"/]+\.mjs)['"]/g)].map((m) => m[1])));
  return tep.filter(({ ten, src }) => {
    const chayThang = /\.(test|ca)\.mjs$/.test(ten) || (/tmpdir\(|mkdtemp/.test(src) && !duocNap.has(path.basename(ten)));
    return chayThang && !MIEN.includes(ten) && !NAP.test(src.split('\n').find((l) => /^import[ {'"*]/.test(l)) ?? '');
  }).map(({ ten }) => ten);
}
const TEP = lietKe(TESTS).map((p) => ({ ten: path.relative(TESTS, p), src: readFileSync(p, 'utf8') })).filter((t) => t.ten !== 'thu-muc-tam.mjs');

await ca('TMT-1 moi-tep-ca-nap', () => {
  const soCa = TEP.filter((t) => t.ten.endsWith('.test.mjs')).length;
  if (soCa < 200) die(`chỉ quét thấy ${soCa} tệp ca — bước quét hỏng`);
  const thieu = thieuDong(TEP);
  if (thieu.length) die(`thiếu «import '…/thu-muc-tam.mjs';» ở dòng import đầu tiên: ${thieu.join(', ')}`);
  return `${soCa} tệp ca, miễn ${MIEN.join(', ')}`;
});
await ca('TMT-1-do', () => {
  const ten = path.join('hooks', 'ruling-truoc-khi-xoa.test.mjs');
  const go = (moi) => thieuDong(TEP.map((t) => (t.ten === ten ? { ten, src: thay(t.src, "import '../thu-muc-tam.mjs';\n", moi) } : t)));
  for (const [cach, moi] of [['gỡ dòng nạp', ''], ['nạp sau tệp khác', "import 'node:fs';\nimport '../thu-muc-tam.mjs';\n"]]) {
    if (go(moi).join() !== ten) die(`${cach}: phải nêu đúng ${ten}, được «${go(moi).join()}»`);
  }
  return `gỡ dòng nạp · nạp sau tệp khác, đều nêu ${ten}`;
});

// ── Lượt thật trong một cây giả chỉ có vật ──
function dungCay({ sua = (s) => s, suaBoChay = (s) => s } = {}) {
  const goc = mkdtempSync(path.join(TMP, 'cay-')); const t = path.join(goc, 'tests');
  mkdirSync(path.join(t, 'ca'), { recursive: true });
  cpSync(path.join(TESTS, 'bin-tam'), path.join(t, 'bin-tam'), { recursive: true });
  writeFileSync(path.join(t, 'thu-muc-tam.mjs'), sua(readFileSync(path.join(TESTS, 'thu-muc-tam.mjs'), 'utf8')));
  writeFileSync(path.join(t, 'bo-chay.sh'), suaBoChay(readFileSync(path.join(TESTS, 'bo-chay.sh'), 'utf8')));
  return goc;
}
const DAU = `import '../thu-muc-tam.mjs';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process'; import { test } from 'node:test';
const d = fs.mkdtempSync(path.join(os.tmpdir(), 'rac-')); fs.writeFileSync(path.join(d, 'x'), 'x'); console.log('TAO ' + d);
`;
const CA_MJS = {
  xanh: ['', 0],
  'ném lỗi': ["throw new Error('cố ý');", 1],
  'process.exit(1)': ['process.exit(1);', 1],
  'node:test đỏ': ["test('do', () => { throw new Error('cố ý'); });", 1],
  'mktemp của bash': ["console.log(execFileSync('bash', ['-c', 'echo TAO $(mktemp -d); echo TAO $(mktemp)'], { encoding: 'utf8' }));", 0],
  'tiến trình con bị giết': ["console.log(spawnSync(process.execPath, [new URL('./chet.mjs', import.meta.url).pathname], { encoding: 'utf8' }).stdout);", 0],
};
const BI_GIET = "process.kill(process.pid, 'SIGKILL');";
const CA_BASH = { 'bộ chạy xanh': ['exit 0', 0], 'bộ chạy đỏ': ['exit 1', 1] };
// Bỏ bin-tam của chính tệp này khỏi PATH: để lại thì mktemp trong cây giả luôn được dọn hộ và phép đo mù.
const PATH_NGOAI = process.env.PATH.split(path.delimiter).filter((p) => p !== path.join(TESTS, 'bin-tam')).join(path.delimiter);
const envLuot = (nen) => ({ ...process.env, PATH: PATH_NGOAI, TMPDIR: nen });
const nenRong = () => mkdtempSync(path.join(TMP, 'nen-'));
// Chạy một lượt; trả lý do nếu còn rác. Đối chứng: lượt phải thật sự tạo thư mục, và tạo dưới nền đang đếm.
function chayMot(ten, lenh, doi, maMong) {
  const nen = nenRong();
  const r = spawnSync(lenh, doi, { encoding: 'utf8', env: envLuot(nen) });
  const tao = [...r.stdout.matchAll(/TAO (.+)/g)].map((m) => m[1]);
  if (r.status !== maMong) die(`${ten}: mã ${r.status}, mong ${maMong}: ${r.stderr.slice(-300)}`);
  if (!tao.length) die(`${ten}: lượt không tạo thư mục nào — phép đo rỗng`);
  const ngoai = tao.filter((p) => !p.startsWith(nen + path.sep));
  for (const p of ngoai) rmSync(p, { recursive: true, force: true }); // rác do chính lượt này vừa tạo ngoài nền
  if (ngoai.length) return `${ten}: tạo ngoài gốc tạm: ${ngoai.join(', ')}`;
  const con = readdirSync(nen);
  return con.length ? `${ten}: còn ${con.join(', ')}` : null;
}
function doMjs(goc) {
  writeFileSync(path.join(goc, 'tests', 'ca', 'chet.mjs'), DAU + BI_GIET + '\n');
  return Object.entries(CA_MJS).map(([ten, [than, ma]]) => {
    const f = path.join(goc, 'tests', 'ca', 'a.mjs'); writeFileSync(f, DAU + than + '\n');
    return chayMot(ten, process.execPath, [f], ma);
  }).filter(Boolean);
}
function doBash(goc) {
  return Object.entries(CA_BASH).map(([ten, [ket, ma]]) => {
    const f = path.join(goc, 'tests', 'ca', 'run.sh');
    writeFileSync(f, `. "${goc}/tests/bo-chay.sh"\nbc_tam_mo "${goc}"\necho "TAO $(mktemp -d)"; echo "TAO $(mktemp)"\n${ket}\n`);
    return chayMot(ten, 'bash', [f], ma);
  }).filter(Boolean);
}
const phaiSach = (loi) => { if (loi.length) die(loi.join('\n    ')); };
const phaiRac = (loi, so) => { if (loi.length !== so || !loi.every((l) => l.includes(': còn kit-tam'))) die(`gỡ phần dọn mà phép đo không đỏ đủ ${so} ca: «${loi.join(' | ')}»`); };
const KIM_QUET = '    donGocChet(chung); // tiến trình con bị lượt này giết, và lượt trước bị giết giữa chừng\n';
const KIM_DON = "  process.on('exit', () => dongGoc(goc));\n";

await ca('TMT-2 luot-node-khong-de-lai', () => { phaiSach(doMjs(dungCay())); return Object.keys(CA_MJS).join(' · '); });
await ca('TMT-2-do', () => phaiRac(doMjs(dungCay({ sua: (s) => thay(s, KIM_DON, '') })), Object.keys(CA_MJS).length));
await ca('TMT-2-do con-bi-giet', () => {
  const loi = doMjs(dungCay({ sua: (s) => thay(s, KIM_QUET, '') }));
  if (loi.length !== 1 || !loi[0].startsWith('tiến trình con bị giết: còn kit-tam')) die(`phải đỏ đúng một ca, được «${loi.join(' | ')}»`);
});
// Chỉ macOS có mktemp bỏ qua TMPDIR; ở Linux bản gỡ PATH vẫn sạch nên chiều đỏ này không có gì để đo.
if (process.platform === 'darwin') await ca('TMT-2-do mktemp', () => {
  const loi = doMjs(dungCay({ sua: (s) => thay(s, 'process.env.PATH = [BIN_TAM, ', 'process.env.PATH = [') }));
  if (loi.length !== 1 || !loi[0].startsWith('mktemp của bash: tạo ngoài gốc tạm: ')) die(`phải đỏ đúng ca mktemp, được «${loi.join(' | ')}»`);
});
await ca('TMT-3 bo-chay-bash-khong-de-lai', () => { phaiSach(doBash(dungCay())); return Object.keys(CA_BASH).join(' · '); });
await ca('TMT-3-do', () => phaiRac(doBash(dungCay({ suaBoChay: (s) => thay(s, '  trap bc_tam_dong EXIT\n', '') })), Object.keys(CA_BASH).length));

const BO = ['scripts', 'hooks', 'plugins', 'workflows'];
const srcBo = (bo) => readFileSync(path.join(TESTS, bo, 'run-tests.sh'), 'utf8');
function hongBoChay(src) {
  if (!/^ +bc_tam_mo "/m.test(src)) return 'không gọi bc_tam_mo';
  // trap EXIT riêng thay trap của bc_tam_mo, nên phải tự gọi bc_tam_dong
  const trap = src.split('\n').filter((l) => /(^|[^#]*\s)trap .*EXIT/.test(l) && !l.includes('bc_tam_dong'));
  return trap.length ? `trap EXIT đè mất phần dọn: ${trap.join(' | ')}` : null;
}
await ca('TMT-4 bon-bo-chay-goi', () => {
  for (const bo of BO) { const l = hongBoChay(srcBo(bo)); if (l) die(`bộ ${bo}: ${l}`); }
  return BO.join(' · ');
});
await ca('TMT-4-do', () => {
  for (const bo of BO) {
    const go = hongBoChay(srcBo(bo).replace(/^ +bc_tam_mo ".*$/gm, ''));
    if (go !== 'không gọi bc_tam_mo') die(`bộ ${bo}, gỡ lời gọi: được «${go}»`);
    const de = hongBoChay(`${srcBo(bo)}\ntrap 'rm -f x' EXIT\n`);
    if (!de?.startsWith('trap EXIT đè mất phần dọn')) die(`bộ ${bo}, thêm trap riêng: được «${de}»`);
  }
});

// ── Lượt bị giết không kịp dọn: lượt sau dọn hộ, và không đụng gốc của lượt còn sống ──
async function doBiGiet(goc) {
  const nen = nenRong(); const chung = path.join(nen, 'kit-tam');
  const env = envLuot(nen);
  const viet = (ten, than) => { const f = path.join(goc, 'tests', 'ca', ten); writeFileSync(f, DAU + than + '\n'); return f; };
  const song = spawn(process.execPath, [viet('song.mjs', 'setInterval(() => {}, 1000);')], { env, stdio: ['ignore', 'pipe', 'inherit'] });
  try {
    const dong = await new Promise((ok, hong) => { song.stdout.once('data', (b) => ok(String(b))); song.once('exit', () => hong(new Error('lượt sống thoát sớm'))); });
    const gocSong = path.dirname(dong.match(/TAO (.+)/)[1]);
    spawnSync(process.execPath, [viet('chet.mjs', BI_GIET)], { env });
    if (!existsSync(gocSong)) return 'xoá mất gốc của lượt đang chạy';
    if (readdirSync(chung).length !== 2) die(`đối chứng: mong 2 gốc (một sống, một bị giết), thấy ${readdirSync(chung).length}`);
    spawnSync(process.execPath, [viet('sau.mjs', '')], { env });
    if (!existsSync(gocSong)) return 'xoá mất gốc của lượt đang chạy';
    const con = readdirSync(chung).length;
    return con === 1 ? null : `gốc của lượt bị giết còn đó (${con} gốc)`;
  } finally { song.kill('SIGKILL'); }
}
await ca('TMT-5 luot-bi-giet', async () => { const l = await doBiGiet(dungCay()); if (l) die(l); });
await ca('TMT-5-do', async () => {
  for (const [kim, moi, mong] of [
    [KIM_QUET, '', 'gốc của lượt bị giết còn đó'],
    ['process.kill(pid, 0); return true;', 'return false;', 'xoá mất gốc của lượt đang chạy'],
  ]) {
    const l = await doBiGiet(dungCay({ sua: (s) => thay(s, kim, moi) }));
    if (!l?.includes(mong)) die(`tiêm «${kim.trim()}»: mong «${mong}», được «${l}»`);
  }
  return 'gỡ phần quét · bỏ phép hỏi tiến trình';
});
// Gốc không có .chu: có thể là lượt khác đang ở giữa hai lệnh tạo, nên chỉ xoá khi đã quá một giờ.
function doVoChu(goc) {
  const nen = nenRong(); const chung = path.join(nen, 'kit-tam');
  const [moi, cu] = ['run-moi', 'run-cu'].map((t) => { const p = path.join(chung, t); mkdirSync(p, { recursive: true }); return p; });
  const haiGio = new Date(Date.now() - 2 * 60 * 60 * 1000); utimesSync(cu, haiGio, haiGio);
  const f = path.join(goc, 'tests', 'ca', 'vo-chu.mjs'); writeFileSync(f, DAU);
  spawnSync(process.execPath, [f], { env: envLuot(nen) });
  return `mới ${existsSync(moi) ? 'còn' : 'mất'} · quá một giờ ${existsSync(cu) ? 'còn' : 'mất'}`;
}
await ca('TMT-7 goc-khong-chu', () => { const l = doVoChu(dungCay()); if (l !== 'mới còn · quá một giờ mất') die(l); return l; });
await ca('TMT-7-do', () => {
  const l = doVoChu(dungCay({ sua: (s) => thay(s, 'mtimeMs > GOC_VO_CHU_MS', 'mtimeMs > -1') }));
  if (l !== 'mới mất · quá một giờ mất') die(`bỏ hạn một giờ mà được «${l}»`);
});
// Nhiều lượt mở và đóng cùng lúc: lượt này gỡ thư mục chung đúng lúc lượt kia sắp tạo gốc trong đó.
await ca('TMT-8 nhieu-luot-cung-luc', async () => {
  const goc = dungCay(); const nen = nenRong(); const SO_LUOT = 12; const SO_LAN = 60;
  const f = path.join(goc, 'tests', 'ca', 'lap.mjs');
  writeFileSync(f, `import { moGoc, dongGoc } from '../thu-muc-tam.mjs';\nfor (let i = 0; i < ${SO_LAN}; i++) dongGoc(moGoc());\n`);
  const kq = await Promise.all(Array.from({ length: SO_LUOT }, () => new Promise((ok) => {
    const p = spawn(process.execPath, [f], { env: envLuot(nen), stdio: ['ignore', 'ignore', 'pipe'] });
    let loi = ''; p.stderr.on('data', (b) => { loi += b; }); p.on('close', (ma) => ok(ma === 0 && !loi ? null : `mã ${ma}: ${loi.slice(0, 200)}`));
  })));
  phaiSach(kq.filter(Boolean));
  if (readdirSync(nen).length) die(`còn ${readdirSync(nen).join(', ')}`);
  return `${SO_LUOT} tiến trình, mỗi tiến trình ${SO_LAN} lần mở và đóng`;
});

// ── Một tệp ca thật từng để lại rác (gop-theo-loi: 54 thư mục mỗi lượt, đo 22/12) ──
await ca('TMT-6 tep-ca-that', () => {
  const chay = (ten, doi) => {
    const nen = nenRong();
    const r = spawnSync(process.execPath, [...doi, path.join(TESTS, ten)], { encoding: 'utf8', env: { ...envLuot(nen), NODE_TEST_CONTEXT: undefined } });
    if (r.status !== 0) die(`${ten} đỏ: ${r.stdout.slice(-400)}`);
    if (readdirSync(nen).length) die(`${ten}: còn ${readdirSync(nen).join(', ')}`);
  };
  const that = path.join('dieu-phoi', 'loi', 'gop-theo-loi.test.mjs');
  chay(that, ['--test']);
  for (const ten of MIEN) chay(ten, []);
  return [that, ...MIEN].join(' · ');
});

console.log(`\nthu-muc-tam: ${passed} đạt, ${failed} trượt`);
process.exit(failed ? 1 : 0);
