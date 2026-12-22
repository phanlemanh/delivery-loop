// Ca kiểm: mọi lượt kiểm của kit dọn thư mục tạm nó tạo (vật: tests/thu-muc-tam.mjs, tests/bin-tam/mktemp, bc_tam_mo của
// tests/bo-chay.sh, dòng import đầu tệp ca). Mỗi phép đo chạy một lượt thật với TMPDIR trỏ vào một thư mục rỗng rồi đếm
// thứ còn lại ở đó; chiều đỏ chạy lại CÙNG phép đo trên bản sao đã gỡ đúng phần dọn và phải thấy rác.
import '../thu-muc-tam.mjs';
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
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
// Tệp chạy thẳng = tệp ca, hoặc tệp tự tạo thư mục tạm mà không tệp nào khác nạp (thư viện dùng chung thì tiến trình nạp nó lo).
function thieuDong(tep) {
  const duocNap = new Set(tep.flatMap(({ src }) => [...src.matchAll(/(?:from|import)\s*\(?\s*['"][^'"]*\/([^'"/]+\.mjs)['"]/g)].map((m) => m[1])));
  return tep.filter(({ ten, src }) => {
    const chayThang = /\.(test|ca)\.mjs$/.test(ten) || (/tmpdir\(|mkdtemp/.test(src) && !duocNap.has(path.basename(ten)));
    return chayThang && !NAP.test(src.split('\n').find((l) => /^import[ {'"*]/.test(l)) ?? '');
  }).map(({ ten }) => ten);
}
const TEP = lietKe(TESTS).map((p) => ({ ten: path.relative(TESTS, p), src: readFileSync(p, 'utf8') })).filter((t) => t.ten !== 'thu-muc-tam.mjs');

await ca('TMT-1 moi-tep-ca-nap', () => {
  const soCa = TEP.filter((t) => t.ten.endsWith('.test.mjs')).length;
  if (soCa < 200) die(`chỉ quét thấy ${soCa} tệp ca — bước quét hỏng`);
  const thieu = thieuDong(TEP);
  if (thieu.length) die(`thiếu «import '…/thu-muc-tam.mjs';» ở dòng import đầu tiên: ${thieu.join(', ')}`);
  return `${soCa} tệp ca`;
});
await ca('TMT-1-do', () => {
  const ten = path.join('hooks', 'ruling-truoc-khi-xoa.test.mjs');
  const go = (moi) => thieuDong(TEP.map((t) => (t.ten === ten ? { ten, src: thay(t.src, "import '../thu-muc-tam.mjs';\n", moi) } : t)));
  for (const [cach, moi] of [['gỡ dòng nạp', ''], ['nạp sau tệp khác', "import 'node:fs';\nimport '../thu-muc-tam.mjs';\n"]]) {
    if (go(moi).join() !== ten) die(`${cach}: phải nêu đúng ${ten}, được «${go(moi).join()}»`);
  }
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
const nenRong = () => mkdtempSync(path.join(TMP, 'nen-'));
// Chạy một lượt; trả lý do nếu còn rác. Đối chứng: lượt phải thật sự tạo thư mục, và tạo dưới nền đang đếm.
function chayMot(ten, lenh, doi, maMong) {
  const nen = nenRong();
  const r = spawnSync(lenh, doi, { encoding: 'utf8', env: { ...process.env, TMPDIR: nen } });
  const tao = [...r.stdout.matchAll(/TAO (.+)/g)].map((m) => m[1]);
  if (r.status !== maMong) die(`${ten}: mã ${r.status}, mong ${maMong}: ${r.stderr.slice(-300)}`);
  if (!tao.length) die(`${ten}: lượt không tạo thư mục nào — phép đo rỗng`);
  const ngoai = tao.filter((p) => !p.startsWith(nen + path.sep));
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
await ca('TMT-3 bo-chay-bash-khong-de-lai', () => { phaiSach(doBash(dungCay())); return Object.keys(CA_BASH).join(' · '); });
await ca('TMT-3-do', () => phaiRac(doBash(dungCay({ suaBoChay: (s) => thay(s, '  trap bc_tam_dong EXIT\n', '') })), Object.keys(CA_BASH).length));

await ca('TMT-4 bon-bo-chay-goi', () => {
  for (const bo of ['scripts', 'hooks', 'plugins', 'workflows']) {
    const src = readFileSync(path.join(TESTS, bo, 'run-tests.sh'), 'utf8');
    if (!/^ +bc_tam_mo "/m.test(src)) die(`bộ chạy không gọi bc_tam_mo: ${bo}`);
    // trap EXIT riêng thay trap của bc_tam_mo, nên phải tự gọi bc_tam_dong
    const trap = src.split('\n').filter((l) => /(^|[^#]*\s)trap .*EXIT/.test(l) && !l.includes('bc_tam_dong'));
    if (trap.length) die(`trap EXIT của bộ ${bo} đè mất phần dọn: ${trap.join(' | ')}`);
  }
});

// ── Lượt bị giết không kịp dọn: lượt sau dọn hộ, và không đụng gốc của lượt còn sống ──
async function doBiGiet(goc) {
  const nen = nenRong(); const chung = path.join(nen, 'kit-tam');
  const env = { ...process.env, TMPDIR: nen };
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
});

// ── Một tệp ca thật từng để lại rác (gop-theo-loi: 54 thư mục mỗi lượt, đo 22/12) ──
await ca('TMT-6 tep-ca-that', () => {
  const nen = nenRong();
  const r = spawnSync(process.execPath, ['--test', path.join(TESTS, 'dieu-phoi', 'loi', 'gop-theo-loi.test.mjs')], { encoding: 'utf8', env: { ...process.env, TMPDIR: nen, NODE_TEST_CONTEXT: undefined } });
  if (r.status !== 0) die(`tệp ca đỏ: ${r.stdout.slice(-400)}`);
  if (readdirSync(nen).length) die(`còn ${readdirSync(nen).join(', ')}`);
});

console.log(`\nthu-muc-tam: ${passed} đạt, ${failed} trượt`);
process.exit(failed ? 1 : 0);
