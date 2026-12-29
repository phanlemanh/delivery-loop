// Ca đo của hồ sơ va-dieu-phoi-sau-dot-nen (DP9). Tên ca «VD-<n> …» = AC-<n>. Kho thử do mã sinh: git init + worktree
// liên kết thật cho dãy P1, P2 (và một worktree «moi» cho ghi danh), gói đợt khai qua cấu hình, đợt «thu» mở bằng CLI
// thật. Hook chạy bằng CHÍNH lệnh rút từ hooks/hooks.json. Mỗi ca mang đối chứng trên cùng kho thử và ghim thông điệp.
// Chiều đỏ nằm trong lịch sử: commit ca đứng trước commit vật. Đường suy từ vị trí tệp.
//   node --test --test-name-pattern='^VD-2 ' tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..');
const GOI = path.join(KIT, 'plugins', 'dispatch');
const SCRIPTS = path.join(GOI, 'scripts');
const nap = (tep) => import(pathToFileURL(path.join(SCRIPTS, tep)).href);

const MAY_TAM = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'vd-may-')));
process.env.DIEU_PHOI_MAY_DIR = MAY_TAM;
const canDon = [MAY_TAM];
const conChay = [];
after(() => {
  for (const c of conChay) {
    try {
      process.kill(-c.pid, 'SIGKILL');
    } catch {}
  }
  for (const d of canDon) fs.rmSync(d, { recursive: true, force: true });
});
const tam = (tienTo) => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), tienTo)));
  canDon.push(d);
  return d;
};
const docJ = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const ghiJ = (p, du) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, `${JSON.stringify(du, null, 2)}\n`);
};
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && !k.startsWith('CLAUDE_') && k !== 'NODE_TEST_CONTEXT' && k !== 'DIEU_PHOI_NOW_MS'));
ENV.DIEU_PHOI_MAY_DIR = MAY_TAM;
const git = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd, env: ENV, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const chay = (cwd, tep, doiSo, env = {}) => {
  const r = spawnSync(process.execPath, [path.join(SCRIPTS, tep), ...doiSo], { cwd, env: { ...ENV, ...env }, encoding: 'utf8' });
  return { ma: r.status, out: r.stdout, err: r.stderr };
};
const cli = (cwd, doiSo, env) => chay(cwd, 'dieu-phoi.mjs', doiSo, env);

const HANG_MAC_DINH = [
  { ma: 'A', slug: 'hang-a', day: 'P1', uu_tien: 1 },
  { ma: 'B', slug: 'hang-b', day: 'P2', uu_tien: 1 },
];

// Kho thử + gói đợt (chưa mở). `day` thay danh sách dãy; `cfgThem` trộn vào cấu hình gói.
function khoGoi({ hang = HANG_MAC_DINH, day = null, cfgThem = {} } = {}) {
  const kho = tam('vd-kho-');
  git(kho, 'init', '-q', '-b', 'main');
  git(kho, 'commit', '-q', '--allow-empty', '-m', 'goc');
  const cha = tam('vd-wt-');
  const wt = {};
  for (const ten of ['p1', 'p2', 'moi']) {
    git(kho, 'worktree', 'add', '-q', '-b', ten, path.join(cha, ten));
    wt[ten] = fs.realpathSync(path.join(cha, ten));
  }
  const dir = path.join(kho, 'goi', 'dot-thu');
  ghiJ(path.join(dir, 'dieu-phoi.config.json'), { ...docJ(path.join(SCRIPTS, 'mau', 'dieu-phoi.config.json')), ...cfgThem });
  ghiJ(path.join(dir, 'hang-viec.json'), {
    dot: '',
    day: day ?? [{ id: 'P1', worktree: wt.p1 }, { id: 'P2', worktree: wt.p2 }],
    hang,
    ngoai_hang_merge: [],
  });
  fs.writeFileSync(path.join(dir, 'LUAT-rieng.md'), '# Luật riêng\n');
  fs.mkdirSync(path.join(kho, '_acceptance'), { recursive: true });
  fs.writeFileSync(path.join(kho, '_acceptance', 'config.yaml'), 'schema_version: 1\ndieu_phoi:\n  goi_dot: goi/dot-{ten}\n');
  return { kho: fs.realpathSync(kho), dir, ...wt };
}

function khoDot(tuyChon = {}) {
  const k = khoGoi(tuyChon);
  // `phienGs` + `maCli` đi qua bộ ghi vai thật: `mo --phien` ghi `phien`, biến CLAUDE_CODE_SESSION_ID ghi `phien_cli`.
  const mo = cli(k.kho, ['mo', 'thu', '--phien', tuyChon.phienGs ?? 's-gs'], tuyChon.maCli ? { CLAUDE_CODE_SESSION_ID: tuyChon.maCli } : {});
  assert.equal(mo.ma, 0, mo.err);
  assert.equal(cli(k.kho, ['pha', 'dang-chay', '--boi', 't', '--ly-do', 'thu', ...(tuyChon.tuMerge ? ['--tu-merge', 'co'] : [])]).ma, 0);
  return { ...k, dot: fs.realpathSync(path.join(k.kho, '.acceptance-runs', 'dieu-phoi-hien-tai')) };
}

function lenhHook(suKien) {
  const hj = docJ(path.join(GOI, 'hooks', 'hooks.json'));
  return hj.hooks[suKien][0].hooks[0].command.split('${CLAUDE_PLUGIN_ROOT}').join(GOI);
}
function hook(suKien, cwd, dauVao, nowMs = null) {
  const env = { ...ENV };
  if (nowMs != null) env.DIEU_PHOI_NOW_MS = String(nowMs);
  const r = spawnSync('sh', ['-c', lenhHook(suKien)], { cwd, env, input: JSON.stringify({ cwd, hook_event_name: suKien, ...dauVao }), encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  return r.stdout;
}
const dongTin = (dot) => (fs.existsSync(path.join(dot, 'tin.jsonl')) ? fs.readFileSync(path.join(dot, 'tin.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
const ID_GS = '11111111-2222-3333-4444-555555555555';
const ID_KHAC = '99999999-8888-7777-6666-555555555555';

// ── VD-1 (#4-2): tin «→ G» chỉ tới phiên giám sát thật ─────────────────────────────
// Ma trận viết trước: vai do bộ ghi thật sinh. (i) app: `phien` = mã app, `phien_cli` = mã CLI → phiên khác ở gốc kho
// KHÔNG nhận · (ii) ngoài app: vai một mã, không `phien_cli` → không đối chiếu được, phiên khác VẪN nhận (đường đọc-cũ,
// giới hạn đã khai). Mỗi hàng: đối chứng trên cùng kho, cùng nhịp đồng hồ — phiên giám sát thật nhận đúng một lần.
function guiHoi(k, nhan) {
  const gui = chay(k.p1, 'tin.mjs', ['HỎI', 'G', `${nhan} có chặn không`, '--chan']);
  assert.equal(gui.ma, 0, gui.err);
  const ma = /^HỎI (\S+)/m.exec(gui.out)?.[1];
  assert.ok(ma, `không rút được mã tin: ${gui.out}`);
  return ma;
}
test('VD-1 tin G chi toi phien giam sat that', () => {
  const MA_TRAN = [
    { ten: '(i) app', mo: { phienGs: 'local_gs-vd1', maCli: ID_GS }, gs: ID_GS, mong: { phien: 'local_gs-vd1', phien_cli: ID_GS }, khacNhan: false },
    { ten: '(ii) ngoài app', mo: { phienGs: ID_GS }, gs: ID_GS, mong: { phien: ID_GS }, khacNhan: true },
  ];
  let so = 0;
  for (const h of MA_TRAN) {
    const k = khoDot(h.mo);
    const vai = docJ(path.join(k.dot, 'vai.json')).giam_sat;
    assert.deepEqual({ phien: vai.phien, ...(vai.phien_cli ? { phien_cli: vai.phien_cli } : {}) }, h.mong, `${h.ten}: bộ ghi vai`);
    const nhan = `cau-hoi-vd1-${so}`;
    const ma = guiHoi(k, nhan);
    const now = Date.now();
    const raKhac = hook('PostToolUse', k.kho, { session_id: ID_KHAC }, now);
    const daDenKhac = dongTin(k.dot).filter((d) => d.may === 'da-den' && d.ma === ma).length;
    const daDua = path.join(k.kho, '.acceptance-runs', 'tin', 'da-dua');
    // Dấu «đã đưa» khoá theo dòng đầu của tin (mang mã tin), không theo thân — tìm theo mã.
    const tepMangMa = () => (fs.existsSync(daDua) ? fs.readdirSync(daDua).filter((f) => JSON.stringify(docJ(path.join(daDua, f))).includes(ma)) : []);
    const tepDaDua = tepMangMa();
    console.log(`  ${h.ten} · phiên khác: chứa tin=${raKhac.includes(nhan)} · da-den=${daDenKhac}`);
    if (!h.khacNhan) {
      assert.ok(!raKhac.includes(nhan), `${h.ten}: phiên khác nhận tin G`);
      assert.equal(daDenKhac, 0, `${h.ten}: phiên khác ghi da-den cho tin G`);
      assert.deepEqual(tepDaDua, []);
      const raGs = hook('PostToolUse', k.kho, { session_id: h.gs }, now);
      const daDenGs = dongTin(k.dot).filter((d) => d.may === 'da-den' && d.ma === ma).length;
      console.log(`  ${h.ten} · phiên giám sát: chứa tin=${raGs.includes(nhan)} · da-den=${daDenGs}`);
      assert.ok(raGs.includes(nhan), `${h.ten}: phiên giám sát thật không nhận tin G`);
      assert.equal(daDenGs, 1, `${h.ten}: da-den của giám sát`);
      // Đối chứng dương của phép tìm dấu: sau khi giám sát thật nhận, đúng phép tìm ấy thấy dấu mang mã tin.
      assert.equal(tepMangMa().length, 1, `${h.ten}: dấu đã đưa của giám sát không mang mã tin — phép tìm dấu rỗng`);
    } else {
      assert.ok(raKhac.includes(nhan), `${h.ten}: vai không phien_cli mà phiên ở gốc kho không nhận tin G — đường đọc-cũ gãy`);
      assert.equal(daDenKhac, 1, `${h.ten}: da-den theo đường cũ`);
    }
    so++;
  }
  console.log(`  ${so}/${MA_TRAN.length} hàng`);
  assert.equal(so, MA_TRAN.length);
});

// ── VD-2 (#53): lệnh chờ khoá còn sống → không nhan-giang-lai ─────────────────────────
test('VD-2 lenh cho khoa con song khong bi bao giang lai', async () => {
  const k = khoDot();
  const xin = cli(k.p1, ['xin', 's4']);
  assert.equal(xin.ma, 0, xin.err);
  const lenh = xin.out.split('\n').find((l) => l.startsWith('chờ (chạy nền): '))?.slice('chờ (chạy nền): '.length);
  const { lenhChoKhoa } = await nap('lich.mjs');
  assert.equal(lenh, lenhChoKhoa(k.dot, 'P1', 's4'), 'lệnh chờ xin in khác lenhChoKhoa');
  hook('PostToolUse', k.p1, { session_id: 'vd2-p1' });
  const con = spawn('sh', ['-c', lenh], { cwd: k.p1, env: ENV, detached: true, stdio: 'ignore' });
  conChay.push(con);
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 300);
  // Bên đọc chạy như ngoài đời: lệnh `chan-doan` thật ở gốc kho (đường đợt tự giải), còn xin + lệnh chờ chạy ở worktree P1.
  const hanhDong = () => {
    const r = cli(k.kho, ['chan-doan', '--json', '--chi-tiet']);
    assert.equal(r.ma, 0, r.err);
    return JSON.parse(r.out).find((m) => m.muc === 'day:P1')?.chi_tiet?.hanh_dong;
  };
  const song = { hanh_dong: hanhDong() };
  console.log(`  lệnh chờ sống: ${song.hanh_dong}`);
  assert.equal(song.hanh_dong, 'khong', 'lệnh chờ còn sống mà vẫn nhan-giang-lai');
  // Chờ sự kiện exit (tiến trình đã được thu, không còn ở bảng tiến trình) — không đoán bằng giờ ngủ.
  const daThoat = new Promise((r) => con.once('exit', r));
  process.kill(-con.pid, 'SIGKILL');
  await daThoat;
  const chet = { hanh_dong: hanhDong() };
  console.log(`  lệnh chờ chết: ${chet.hanh_dong}`);
  assert.equal(chet.hanh_dong, 'nhan-giang-lai', 'lệnh chờ đã chết mà không nhan-giang-lai');
});

// ── VD-2b (đợt studio 19/12, dãy U lúc 04:0xZ, trước đó L và A): lệnh chờ bọc lại vẫn được nhận ─────────────────
// Thợ bọc lệnh chờ trong `bash -c '…'` (giu-nhip thường làm thế) và viết lại bộ lọc jq bằng nháy kép đã thoát. jq vẫn chờ
// đúng; nhưng dòng lệnh của tiến trình bash mang `.phien==\"P1\"`, nên bên đọc so chuỗi con thấy «không có lệnh chờ»
// và báo dãy giăng lại. Đối chứng dương: VD-2 (lệnh in nguyên văn). Chiều im: lệnh chờ của dãy khác (P10) không tính.
test('VD-2b lenh cho boc trong bash -c voi nhay kep da thoat van duoc nhan', async () => {
  const k = khoDot();
  const xin = cli(k.p1, ['xin', 's4']);
  assert.equal(xin.ma, 0, xin.err);
  const lenh = xin.out.split('\n').find((l) => l.startsWith('chờ (chạy nền): '))?.slice('chờ (chạy nền): '.length);
  const goc = `'.phien=="P1"'`;
  assert.ok(lenh.includes(goc), `lệnh chờ không mang ${goc}: ${lenh}`);
  const boc = lenh.replace(goc, '".phien==\\"P1\\""');
  hook('PostToolUse', k.p1, { session_id: 'vd2b-p1' });
  const con = spawn('bash', ['-c', boc], { cwd: k.p1, env: ENV, detached: true, stdio: 'ignore' });
  conChay.push(con);
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 300);
  const dong = execFileSync('ps', ['-A', '-ww', '-o', 'args='], { encoding: 'utf8' }).split('\n').find((l) => l.includes(k.dot) && l.includes('phien=='));
  assert.ok(dong?.includes('.phien==\\"P1\\"'), `bảng tiến trình không mang dạng đã thoát: ${dong}`);
  const r = cli(k.kho, ['chan-doan', '--json', '--chi-tiet']);
  assert.equal(r.ma, 0, r.err);
  const hanhDong = JSON.parse(r.out).find((m) => m.muc === 'day:P1')?.chi_tiet?.hanh_dong;
  console.log(`  lệnh chờ bọc lại còn sống: ${hanhDong}`);
  assert.equal(hanhDong, 'khong', 'lệnh chờ bọc lại còn sống mà vẫn nhan-giang-lai');
  const daThoat = new Promise((x) => con.once('exit', x));
  process.kill(-con.pid, 'SIGKILL');
  await daThoat;
  // Chiều im ở bên đọc: cùng đường khoá, bộ lọc của dãy khác (đã thoát hay không) không phải lệnh chờ của P1.
  const { lenhChoSong } = await nap('tiep-tuc.mjs');
  const duong = path.join(k.dot, 'khoa', 's4', 'chu.json');
  assert.equal(lenhChoSong([`bash -c until jq -e ".phien==\\"P10\\"" '${duong}'; do sleep 15; done`], k.dot, 'P1', 's4'), false);
  assert.equal(lenhChoSong([`sh -c until jq -e '.phien=="P10"' '${duong}'; do sleep 15; done`], k.dot, 'P1', 's4'), false);
  assert.equal(lenhChoSong([`bash -c until jq -e ".phien==\\"P1\\"" '${duong}'; do sleep 15; done`], k.dot, 'P1', 's4'), true);
});

// ── VD-3 (#4-4): dãy dừng ở cổng không bị mời chip ─────────────────────────────────────
test('VD-3 day dung o cong khong bi moi chip', async () => {
  const MA_TRAN = [
    { ten: '(a) draft', status: 'draft', mong: 'cho-nguoi' },
    { ten: '(b) verified', status: 'verified', mong: 'cho-nguoi' },
    { ten: '(c) implemented', status: 'implemented', mong: 'mo-chip' },
    { ten: '(d) không hợp đồng', status: null, mong: 'mo-chip' },
  ];
  const { keHoachDay } = await nap('tiep-tuc.mjs');
  let so = 0;
  for (const h of MA_TRAN) {
    const k = khoDot();
    hook('PostToolUse', k.kho, { session_id: 'vd3-gs' });
    if (h.status) {
      const p = path.join(k.p1, '_acceptance', 'hang-a', 'contract.md');
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, `---\nslug: hang-a\nrisk_tier: T2\nstatus: ${h.status}\n---\n# hang-a\n`);
    }
    const kq = keHoachDay(k.dot).find((x) => x.day === 'P1');
    console.log(`  ${h.ten}: ${kq.hanh_dong}${kq.ly_do ? ` — ${kq.ly_do}` : ''}`);
    assert.equal(kq.hanh_dong, h.mong, `${h.ten}: hành động`);
    if (h.mong === 'cho-nguoi') assert.match(kq.ly_do ?? '', new RegExp(h.status), `${h.ten}: ly_do thiếu trạng thái`);
    so++;
  }
  console.log(`  ${so}/${MA_TRAN.length} hàng`);
  assert.equal(so, MA_TRAN.length);
});

// ── VD-4 (#9): mã dãy G bị từ chối lúc mở ─────────────────────────────────────────────
test('VD-4 ma day G bi tu choi luc mo', async () => {
  const k = khoGoi({ hang: [{ ma: 'A', slug: 'hang-a', day: 'G', uu_tien: 1 }], day: null });
  const p = path.join(k.dir, 'hang-viec.json');
  const hv = docJ(p);
  ghiJ(p, { ...hv, day: [{ id: 'G', worktree: k.p1 }, { id: 'P2', worktree: k.p2 }] });
  const mo = cli(k.kho, ['mo', 'thu', '--phien', 's-gs']);
  console.log(`  dãy G: thoát ${mo.ma} — ${mo.err.trim()}`);
  assert.equal(mo.ma, 1);
  assert.match(mo.err, /\bG\b/);
  assert.match(mo.err, /đích giám sát/);
  assert.ok(!fs.existsSync(path.join(k.kho, '.acceptance-runs', 'dieu-phoi-thu')), 'đã tạo thư mục đợt');
  assert.ok(!fs.existsSync(path.join(k.kho, '.acceptance-runs', 'dieu-phoi-hien-tai')), 'đã tạo liên kết đợt');
  // Đối chứng: cùng gói, dãy đổi thành Q → mở được.
  ghiJ(p, { ...hv, day: [{ id: 'Q', worktree: k.p1 }, { id: 'P2', worktree: k.p2 }], hang: [{ ma: 'A', slug: 'hang-a', day: 'Q', uu_tien: 1 }] });
  const mo2 = cli(k.kho, ['mo', 'thu', '--phien', 's-gs']);
  assert.equal(mo2.ma, 0, mo2.err);
  // Đường đọc-cũ: đợt đã mở mang dãy G (bản gói cũ) vẫn đọc được.
  const dot = fs.realpathSync(path.join(k.kho, '.acceptance-runs', 'dieu-phoi-hien-tai'));
  const pHv = path.join(dot, 'hang-viec.json');
  const hvDot = docJ(pHv);
  ghiJ(pHv, { ...hvDot, day: hvDot.day.map((d) => (d.id === 'Q' ? { ...d, id: 'G' } : d)), hang: hvDot.hang.map((h) => (h.day === 'Q' ? { ...h, day: 'G' } : h)) });
  const { docHangViec } = await nap('hinh-dang.mjs');
  const { keHoachDay } = await nap('tiep-tuc.mjs');
  assert.ok(docHangViec(dot).day.some((d) => d.id === 'G'));
  assert.ok(Array.isArray(keHoachDay(dot)));
});

// ── VD-5 (#4-3): dung_tren của lộ trình thành sau ─────────────────────────────────────
test('VD-5 dung tren thanh sau', () => {
  const k = khoGoi({
    hang: [
      { ma: 'A', day: 'P1', uu_tien: 1 },
      { ma: 'B', day: 'P1', uu_tien: 2 },
      { ma: 'C', day: 'P2', uu_tien: 1, sau: ['B'] },
    ],
    cfgThem: { nguon_hang: ['docs/lo-trinh.json:A', 'docs/lo-trinh.json:B', 'docs/lo-trinh.json:C'] },
  });
  ghiJ(path.join(k.kho, 'docs', 'lo-trinh.json'), {
    hang: [
      { ma: 'A', slug: 'hang-a', cau_giao: 'a' },
      { ma: 'B', slug: 'hang-b', cau_giao: 'b', dung_tren: ['A', 'Z'] },
      { ma: 'C', slug: 'hang-c', cau_giao: 'c', dung_tren: ['A'] },
      { ma: 'Z', slug: 'hang-z', cau_giao: 'z' },
    ],
  });
  const mo = cli(k.kho, ['mo', 'thu', '--phien', 's-gs']);
  assert.equal(mo.ma, 0, mo.err);
  const hv = docJ(path.join(k.kho, '.acceptance-runs', 'dieu-phoi-thu', 'hang-viec.json'));
  const theo = (ma) => hv.hang.find((h) => h.ma === ma);
  console.log(`  sau: ${hv.hang.map((h) => `${h.ma}=${JSON.stringify(h.sau ?? null)}`).join(' · ')}`);
  assert.deepEqual(theo('B').sau, ['A']);
  assert.deepEqual([...theo('C').sau].sort(), ['A', 'B']);
  assert.equal(theo('A').sau, undefined);
  assert.ok(!hv.hang.some((h) => (h.sau ?? []).includes('Z')), 'mã ngoài đợt lọt vào sau');
});

// ── VD-6 (#4-1): ghi-danh đưa ô đã quyết tới worktree của dãy ────────────────────────────
const O_QUYET = (slug) => `---\nschema_version: 1\nslug: ${slug}\nstage: decided\ndecision: build   # build | iterate | park | kill\ndecided_by: t\n---\n\n## Vấn đề\n`;
const O_MO = (slug) => `---\nschema_version: 1\nslug: ${slug}\nstage: discovery\ndecision:\n---\n`;
test('VD-6 ghi danh dua o da quyet toi worktree', () => {
  const k = khoDot({
    hang: [
      { ma: 'A', slug: 'hang-a', day: 'P1', uu_tien: 1 },
      { ma: 'B2', slug: 'hang-b2', day: 'P1', uu_tien: 2 },
      { ma: 'B', slug: 'hang-b', day: 'P2', uu_tien: 1 },
    ],
  });
  const goc = (s) => path.join(k.kho, '_acceptance', s, 'opportunity.md');
  const wtO = (s) => path.join(k.moi, '_acceptance', s, 'opportunity.md');
  fs.mkdirSync(path.dirname(goc('hang-a')), { recursive: true });
  fs.writeFileSync(goc('hang-a'), O_QUYET('hang-a'));
  fs.mkdirSync(path.dirname(goc('hang-b2')), { recursive: true });
  fs.writeFileSync(goc('hang-b2'), O_MO('hang-b2'));
  // Dãy P1 chưa có phiên ở worktree cũ: gỡ worktree cũ để ghi danh không bị chặn «còn phiên».
  const gd = cli(k.moi, ['ghi-danh', 'P1']);
  console.log(`  ghi-danh: ${gd.out.trim()}`);
  assert.equal(gd.ma, 0, gd.err);
  assert.ok(fs.existsSync(wtO('hang-a')), 'ô đã quyết chưa tới worktree');
  assert.equal(fs.readFileSync(wtO('hang-a'), 'utf8'), fs.readFileSync(goc('hang-a'), 'utf8'));
  assert.ok(!fs.existsSync(wtO('hang-b2')), 'ô chưa quyết bị chép');
  assert.match(gd.out, /hang-a/);
  // Ô đã có trong worktree (khác nội dung) → không đè.
  fs.writeFileSync(wtO('hang-a'), 'ban-cua-tho\n');
  const gd2 = cli(k.moi, ['ghi-danh', 'P1']);
  assert.equal(gd2.ma, 0, gd2.err);
  assert.equal(fs.readFileSync(wtO('hang-a'), 'utf8'), 'ban-cua-tho\n', 'ô của thợ bị đè');
  const open = fs.readFileSync(path.join(GOI, 'commands', 'open.md'), 'utf8');
  const buoc4 = open.split(/\n(?=\d+\. \*\*)/).find((b) => b.startsWith('4. **')) ?? '';
  assert.match(buoc4, /ghi-danh/, 'open.md bước 4 không nêu ghi-danh');
  assert.match(buoc4, /opportunity\.md/, 'open.md bước 4 không nêu ô');
});

// ── VD-7 (#4-6): giám sát gộp PR ngoài hàng ────────────────────────────────────────────
// gh và git giả: ghi lại mọi lời gọi; PR #7 mở, CI xanh, nhánh đã chứa đỉnh nhánh chính.
function ioGia({ tep = ['_acceptance/x/opportunity.md'] } = {}) {
  const goi = [];
  return {
    goi,
    chay(cmd, args) {
      goi.push([cmd, ...args].join(' '));
      if (cmd === 'gh' && args[0] === 'pr' && args[1] === 'view') {
        return JSON.stringify({ number: 7, state: 'OPEN', isDraft: false, mergeable: 'MERGEABLE', headRefOid: 'a'.repeat(40), headRefName: 'viec-chung', baseRefName: 'main', statusCheckRollup: [{ __typename: 'CheckRun', name: 'tests', status: 'COMPLETED', conclusion: 'SUCCESS' }] });
      }
      if (cmd === 'gh' && args[0] === 'pr' && args[1] === 'merge') return '';
      if (cmd === 'git' && args[0] === 'rev-parse') return 'b'.repeat(40);
      if (cmd === 'git' && args[0] === 'merge-base') return 'b'.repeat(40);
      if (cmd === 'git' && args[0] === 'diff') return tep.join('\n');
      return '';
    },
  };
}
test('VD-7 giam sat gop PR ngoai hang', async () => {
  const k = khoDot({ tuMerge: true });
  const { gop, maThoatGop } = await nap('gop.mjs');
  const suKien = () => fs.readFileSync(path.join(k.dot, 'su-kien.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const khoaMerge = path.join(k.dot, 'khoa', 'merge');
  const io = ioGia();
  const kq = gop(k.kho, '7', { ngoaiHang: true, phien: 's-gs', io });
  console.log(`  giám sát: ${kq.duong} — ${kq.ly_do}`);
  assert.equal(maThoatGop(kq), 0, kq.ly_do);
  assert.ok(io.goi.some((g) => g.startsWith('gh pr merge 7')), 'không gọi gh pr merge');
  assert.ok(suKien().some((s) => s.loai === 'gop' && s.pr === 7 && s.ngoai_hang === true), 'thiếu sự kiện gop ngoai_hang');
  assert.ok(!fs.existsSync(khoaMerge), 'khoá merge còn sau lệnh');
  // gh pr merge lỗi sau khi đã giữ khoá → lỗi lan ra, khoá merge vẫn được nhả.
  const ioLoi = ioGia();
  const chayGoc = ioLoi.chay.bind(ioLoi);
  ioLoi.chay = (cmd, args) => {
    if (cmd === 'gh' && args[1] === 'merge') throw new Error('gh-gia: merge that bai');
    return chayGoc(cmd, args);
  };
  assert.throws(() => gop(k.kho, '7', { ngoaiHang: true, phien: 's-gs', io: ioLoi }), /merge that bai/);
  assert.ok(!fs.existsSync(khoaMerge), 'khoá merge treo sau khi gh pr merge lỗi');
  // Phiên khác giám sát → chặn, không gộp.
  const io2 = ioGia();
  const kq2 = gop(k.kho, '7', { ngoaiHang: true, phien: 's-khac', io: io2 });
  assert.equal(maThoatGop(kq2), 1);
  assert.ok(!io2.goi.some((g) => g.startsWith('gh pr merge')), 'phiên khác vẫn gộp');
  // PR chạm vùng cấm → chặn.
  const io3 = ioGia({ tep: ['.github/workflows/ci.yml'] });
  const kq3 = gop(k.kho, '7', { ngoaiHang: true, phien: 's-gs', io: io3 });
  assert.equal(maThoatGop(kq3), 1);
  assert.match(kq3.ly_do, /vùng cấm/);
  assert.ok(!io3.goi.some((g) => g.startsWith('gh pr merge')));
  // Khoá merge đang do dãy P2 giữ → chặn, khoá của P2 còn nguyên.
  ghiJ(path.join(khoaMerge, 'chu.json'), { phien: 'P2', slug: 'hang-b', loai: 'merge' });
  const truoc = fs.readFileSync(path.join(khoaMerge, 'chu.json'), 'utf8');
  const kq4 = gop(k.kho, '7', { ngoaiHang: true, phien: 's-gs', io: ioGia() });
  assert.equal(maThoatGop(kq4), 1);
  assert.equal(fs.readFileSync(path.join(khoaMerge, 'chu.json'), 'utf8'), truoc, 'khoá của P2 bị đụng');
  fs.rmSync(khoaMerge, { recursive: true, force: true });
  // Đợt không cho tự gộp → chặn.
  assert.equal(cli(k.kho, ['pha', 'dang-chay', '--boi', 't', '--ly-do', 'thu', '--tu-merge', 'khong']).ma, 0);
  const io5 = ioGia();
  const kq5 = gop(k.kho, '7', { ngoaiHang: true, phien: 's-gs', io: io5 });
  assert.equal(maThoatGop(kq5), 1);
  assert.ok(!io5.goi.some((g) => g.startsWith('gh pr merge')));
  // CLI nhận cờ (không gọi gh thật: --phien sai bị chặn trước mọi lời gọi gh).
  const r = cli(k.kho, ['gop', '7', '--ngoai-hang', '--phien', 's-khac']);
  assert.equal(r.ma, 1);
  assert.match(r.out + r.err, /không phải giám sát/);
});

// ── VD-8 (#4-16): dãy rút đơn đã xếp ──────────────────────────────────────────────────
test('VD-8 day rut don da xep', () => {
  const k = khoDot();
  assert.equal(cli(k.p1, ['xin', 's4']).ma, 0);
  assert.equal(cli(k.p2, ['xin', 's4']).ma, 0);
  const donP1 = path.join(k.dot, 'xin', 'P1-s4.json');
  const donP2 = path.join(k.dot, 'xin', 'P2-s4.json');
  const r1 = cli(k.p1, ['rut', 's4']);
  console.log(`  rut: ${r1.ma} ${r1.out.trim()}${r1.err.trim()}`);
  assert.equal(r1.ma, 0, r1.err);
  assert.ok(!fs.existsSync(donP1), 'đơn của P1 còn');
  assert.ok(fs.existsSync(donP2), 'đơn của P2 bị rút');
  const sk = fs.readFileSync(path.join(k.dot, 'su-kien.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  assert.ok(sk.some((s) => s.loai === 'rut' && s.phien === 'P1'), 'thiếu sự kiện rut');
  const r2 = cli(k.p1, ['rut', 's4']);
  assert.equal(r2.ma, 0);
  assert.match(r2.out, /không có đơn/);
  // Đúng hình dạng bộ phát lịch để lại khi cấp: chu.json của P1 có, đơn của P1 đã bị xoá → rút phải báo nhả, không
  // trả «không có đơn».
  ghiJ(path.join(k.dot, 'khoa', 's4', 'chu.json'), { phien: 'P1', slug: 'hang-a', loai: 's4' });
  assert.ok(!fs.existsSync(donP1), 'đối chứng đầu vào: đơn của P1 đã vắng như sau khi cấp');
  const r3 = cli(k.p1, ['rut', 's4']);
  assert.equal(r3.ma, 1, r3.out);
  assert.match(r3.err, /đã cấp cho P1 — nhả lượt bằng: nha s4/);
  const r4 = cli(k.p1, ['rut', 'la']);
  assert.equal(r4.ma, 1);
});

// ── VD-9: kho không đợt im từng byte · vai không mã giữ hành vi cũ ─────────────────────
test('VD-9 kho khong dot im va vai khong ma giu hanh vi cu', () => {
  const kho = tam('vd-trong-');
  git(kho, 'init', '-q', '-b', 'main');
  git(kho, 'commit', '-q', '--allow-empty', '-m', 'goc');
  for (const sk of ['PostToolUse', 'Notification', 'Stop']) {
    const ra = hook(sk, kho, { session_id: ID_KHAC, notification_type: 'idle_prompt' });
    assert.equal(ra, '', `${sk}: stdout khác rỗng`);
  }
  assert.ok(!fs.existsSync(path.join(kho, '.acceptance-runs')), 'hook tạo .acceptance-runs ở kho không đợt');
  // Đợt dựng tay: vai không có phien lẫn phien_cli → tin G vẫn tới phiên ở gốc kho như cũ.
  const k = khoDot();
  const p = path.join(k.dot, 'vai.json');
  const v = docJ(p);
  ghiJ(p, { ...v, giam_sat: { worktree: v.giam_sat.worktree, nhan_luc: v.giam_sat.nhan_luc } });
  const gui = chay(k.p1, 'tin.mjs', ['BÁO', 'G', 'bao-vd9 đợt dựng tay']);
  assert.equal(gui.ma, 0, gui.err);
  const ra = hook('PostToolUse', k.kho, { session_id: ID_KHAC });
  assert.ok(ra.includes('bao-vd9'), 'vai không mã: tin G không tới phiên ở gốc kho');
});
