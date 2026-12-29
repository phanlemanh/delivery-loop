// Ca đo của hồ sơ luat-mau-luot-cham-cua-day. Tên ca mở đầu bằng mã tiêu chí («AC-1 …» đo AC-1); bảng tiêu chí → tên ca
// nằm ở _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh. Vật được đo là bản luật do CHÍNH hàm ghép của gói phát ra
// trong lượt (`ghepLuat` của goi-dot.mjs: khuôn của gói + luật riêng do mã sinh) và sách vòng của gói feature-loop. Tên
// trong khối chữ được so với mã NẠP từ bản đang đo — tập loại eval máy, chữ người của thẻ, lời chặn thật — không chuỗi
// nào gõ lại ở đây. Mỗi ca «-do» chạy CHÍNH hàm kiểm trên một bản sao TRỌN `plugins/` bị tiêm, sau khi bản lành xanh,
// kiểm bước tiêm đã đổi tệp, và ghim thông điệp của đúng lỗi được tiêm. Cây ở gốc vòng lấy TRỌN thư mục qua
// `git archive` (luật bản base của kho). Mọi đường dẫn suy từ vị trí tệp này.
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CFG_PHAT_LICH } from './loi/mau-thu.mjs';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..');
const PLUGINS = path.join(KIT, 'plugins');
const GOC_VONG = '526cad2b111ef9b4fa1ae62f639e7c15d25ee572'; // đỉnh nhánh chính lúc mở vòng
const LENH_DEM = path.join(KIT, '_acceptance', 'luat-mau-luot-cham-cua-day', 'rang', 'dem-luot-sau-dat.mjs');
const TEP_KHUON = 'dispatch/scripts/mau/LUAT.md';
const TEP_SACH = 'feature-loop/skills/feature-loop/SKILL.md';
const LUAT_RIENG = '## Luật riêng của đợt thử\n\n1. Đợt thử không có luật riêng nào khác.\n';
const MUC = 'Lượt chấm của dãy';
const MUC_SAU = 'Mời người ở cuối lượt';
const GACH_S4 = '- **S4, ghim lại, đường nền:**';
const napCjs = createRequire(import.meta.url);

const canDon = [];
after(() => {
  for (const d of canDon) fs.rmSync(d, { recursive: true, force: true });
});
const tam = (tienTo = 'lm-') => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), tienTo)));
  canDon.push(d);
  return d;
};
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT'));
const gop = s => s.replace(/\s+/g, ' ').trim();
const dem = (text, chuoi) => text.split(chuoi).length - 1;

// Bản sao TRỌN `plugins/` với các chỗ tiêm. Mỗi chỗ tiêm là [tệp, cũ, mới] (thay chuỗi) hoặc [tệp, hàm] (biến đổi cả
// tệp); ném khi chuỗi cần thay không có, và kiểm tệp đã đổi.
function banSaoPlugins(...tiem) {
  const sao = path.join(tam('lm-goi-'), 'plugins');
  fs.cpSync(PLUGINS, sao, { recursive: true });
  for (const [tep, cu, moi] of tiem) {
    const p = path.join(sao, tep);
    const goc = fs.readFileSync(p, 'utf8');
    let sau;
    if (typeof cu === 'function') sau = cu(goc);
    else {
      if (!goc.includes(cu)) throw new Error(`bước tiêm không áp được vào ${tep}: ${cu.slice(0, 70)}`);
      sau = goc.replace(cu, moi);
    }
    if (sau === goc) throw new Error(`bước tiêm không đổi ${tep}`);
    fs.writeFileSync(p, sau);
  }
  return sao;
}

// Một thư mục của cây ở gốc vòng, lấy TRỌN qua `git archive`; cache theo tên. Không lấy được → ném có tên.
const cayTheoTen = new Map();
function cayGoc(thuMuc) {
  if (cayTheoTen.has(thuMuc)) return cayTheoTen.get(thuMuc);
  const d = tam('lm-goc-');
  const r = spawnSync('sh', ['-c', 'git -C "$1" archive "$2" "$3" | tar -x -C "$4"', 'sh', KIT, GOC_VONG, thuMuc, d], { env: ENV, encoding: 'utf8' });
  const ra = path.join(d, thuMuc);
  if (r.status !== 0 || !fs.existsSync(ra)) throw new Error(`không lấy được cây ở gốc vòng ${GOC_VONG}: ${String(r.stderr).trim()}`);
  cayTheoTen.set(thuMuc, ra);
  return ra;
}

// Bản luật do CHÍNH hàm ghép của gói phát ra: khuôn của gói + luật riêng do mã sinh.
async function banLuat(gocPlugins, luatRieng = LUAT_RIENG) {
  const { ghepLuat } = await import(`${pathToFileURL(path.join(gocPlugins, 'dispatch', 'scripts', 'goi-dot.mjs')).href}?v=${Math.random()}`);
  const khuon = fs.readFileSync(path.join(gocPlugins, TEP_KHUON), 'utf8');
  return { luat: ghepLuat(khuon, luatRieng), khuon };
}
// Thân của khối marker `<!-- <<<TÊN -->` … `<!-- TÊN>>> -->` (dòng đóng được thụt lề).
const khoi = (text, ten) => {
  const m = new RegExp(`<!-- <<<${ten} -->\\n([\\s\\S]*?)\\n[ \\t]*<!-- ${ten}>>> -->`).exec(text);
  return m ? m[1] : null;
};
// Các mục `## <tiêu đề>` theo thứ tự, mỗi mục kèm thân (tới tiêu đề ## kế).
function cacMuc(text) {
  const ra = [];
  const re = /^## (.+)$/gm;
  let m;
  while ((m = re.exec(text))) ra.push({ tieuDe: m[1].trim(), dau: m.index });
  ra.forEach((x, i) => {
    x.than = text.slice(x.dau, i + 1 < ra.length ? ra[i + 1].dau : text.length);
  });
  return ra;
}
// Các điều đánh số ở cột 0 của một khối: số, tên in đậm (null khi dòng mở không có), thân.
function cacDieu(khoiText) {
  const dong = khoiText.split('\n');
  const ra = [];
  for (const d of dong) {
    const m = /^(\d+)\. (.*)$/.exec(d);
    if (m) {
      const ten = /^\*\*(.+?)\*\*/.exec(m[2]);
      ra.push({ so: Number(m[1]), ten: ten ? ten[1] : null, than: d });
    } else if (ra.length) ra[ra.length - 1].than += `\n${d}`;
  }
  return ra;
}
const khoiLuat = async gocPlugins => khoi((await banLuat(gocPlugins)).luat, 'LUAT-LUOT-CHAM');
// Biến đổi CHỈ thân khối LUAT-LUOT-CHAM của khuôn (chuỗi ngoài khối giữ nguyên).
const trongKhoi = ham => khuon => {
  const m = /(<!-- <<<LUAT-LUOT-CHAM -->\n)([\s\S]*?)(\n<!-- LUAT-LUOT-CHAM>>> -->)/.exec(khuon);
  if (!m) throw new Error('bước tiêm: khuôn không có khối LUAT-LUOT-CHAM');
  return khuon.replace(m[0], m[1] + ham(m[2]) + m[3]);
};
const coLoi = (loi, ghim) => assert.ok(loi.some(l => l.includes(ghim)), `mong lỗi chứa «${ghim}», nhận: ${JSON.stringify(loi)}`);

// ---------------------------------------------------------------- AC-1
async function kiemAC1(gocPlugins, luatRieng = LUAT_RIENG) {
  const loi = [];
  const { luat } = await banLuat(gocPlugins, luatRieng);
  const muc = cacMuc(luat);
  const cua = muc.filter(m => m.tieuDe === MUC);
  if (cua.length === 0) return [`bản luật không có mục «${MUC}»`];
  if (cua.length !== 1) return [`bản luật có ${cua.length} mục «${MUC}», cần 1`];
  const sau = muc.find(m => m.tieuDe === MUC_SAU);
  if (!sau) loi.push(`bản luật không có mục «${MUC_SAU}»`);
  else if (cua[0].dau > sau.dau) loi.push(`mục «${MUC}» phải đứng trước mục «${MUC_SAU}»`);
  const soKhoi = dem(luat, '<!-- <<<LUAT-LUOT-CHAM -->');
  const than = khoi(cua[0].than, 'LUAT-LUOT-CHAM');
  if (soKhoi !== 1 || than === null) return [...loi, `mục «${MUC}» phải mang đúng một khối LUAT-LUOT-CHAM (bản luật có ${soKhoi})`];
  const dieu = cacDieu(than);
  if (dieu.length !== 3) loi.push(`khối LUAT-LUOT-CHAM có ${dieu.length} điều, cần 3`);
  else if (dieu.map(d => d.so).join(',') !== '1,2,3') loi.push(`khối LUAT-LUOT-CHAM đánh số ${dieu.map(d => d.so).join(',')}, cần 1,2,3`);
  for (const d of dieu) if (!d.ten) loi.push(`điều ${d.so} của khối LUAT-LUOT-CHAM không mở bằng tên in đậm`);
  const phang = gop(than);
  if (!phang.includes('lời dặn')) loi.push('khối LUAT-LUOT-CHAM không nói các điều là lời dặn');
  for (const ten of ['`round-tally`', '`run-log.jsonl`']) if (!phang.includes(ten)) loi.push(`khối LUAT-LUOT-CHAM không nêu ${ten}`);
  if (!phang.includes('Điều 1 thì luật riêng của đợt bỏ được')) loi.push('khối LUAT-LUOT-CHAM không nói điều 1 luật riêng của đợt bỏ được');
  if (!phang.includes('điều 2 và điều 3 thì không — chỉ lời chủ kho đổi được')) loi.push('khối LUAT-LUOT-CHAM không nói điều 2 và điều 3 chỉ lời chủ kho đổi được');
  return loi;
}

test('AC-1 muc-va-ba-dieu', async () => {
  assert.deepEqual(await kiemAC1(PLUGINS), []);
});
test('AC-1-im luat-rieng-khac', async () => {
  // Luật riêng không phải vật: đổi nó — kể cả khi thân nó nhắc tên mục — hàm kiểm vẫn trả rỗng.
  const khac = `## Luật riêng của một đợt khác\n\n1. Đợt này gộp theo thứ tự chữ cái.\n2. Xem mục «${MUC}» của khuôn.\n`;
  assert.notEqual(khac, LUAT_RIENG);
  assert.deepEqual(await kiemAC1(PLUGINS, khac), []);
  assert.deepEqual(await kiemAC1(PLUGINS, ''), []);
});
test('AC-1-do go-mot-dieu', async () => {
  assert.deepEqual(await kiemAC1(PLUGINS), []);
  const sao = banSaoPlugins([TEP_KHUON, trongKhoi(t => t.replace(/\n3\. \*\*[\s\S]*$/, ''))]);
  coLoi(await kiemAC1(sao), 'khối LUAT-LUOT-CHAM có 2 điều, cần 3');
});
test('AC-1-do muc-sai-cho', async () => {
  assert.deepEqual(await kiemAC1(PLUGINS), []);
  const sao = banSaoPlugins([TEP_KHUON, khuon => {
    const m = new RegExp(`## ${MUC}\\n[\\s\\S]*?<!-- LUAT-LUOT-CHAM>>> -->\\n\\n`).exec(khuon);
    if (!m) throw new Error('bước tiêm: không thấy mục để dời');
    return khuon.replace(m[0], '').replace(/\s*$/, `\n\n${m[0]}`);
  }]);
  coLoi(await kiemAC1(sao), `mục «${MUC}» phải đứng trước mục «${MUC_SAU}»`);
});
test('AC-1-do mat-so-dem', async () => {
  assert.deepEqual(await kiemAC1(PLUGINS), []);
  const sao = banSaoPlugins([TEP_KHUON, trongKhoi(t => t.replace('`round-tally`', 'sổ lượt'))]);
  coLoi(await kiemAC1(sao), 'khối LUAT-LUOT-CHAM không nêu `round-tally`');
});
test('AC-1-do luat-rieng-phu-ca-ba', async () => {
  assert.deepEqual(await kiemAC1(PLUGINS), []);
  const sao = banSaoPlugins([TEP_KHUON, trongKhoi(t => t.replace(/Điều 1 thì luật riêng của đợt bỏ được; điều 2\s+và điều 3 thì không — chỉ lời chủ kho đổi được\./, 'Luật riêng của đợt ghi khác thì theo luật riêng.'))]);
  coLoi(await kiemAC1(sao), 'khối LUAT-LUOT-CHAM không nói điều 2 và điều 3 chỉ lời chủ kho đổi được');
});

// ---------------------------------------------------------------- AC-2
function kiemAC2(gocPlugins) {
  const loi = [];
  const khuon = fs.readFileSync(path.join(gocPlugins, TEP_KHUON), 'utf8');
  const sach = fs.readFileSync(path.join(gocPlugins, TEP_SACH), 'utf8');
  const MO = '<!-- <<<CHAY-THU-KHONG-CHAM -->';
  const nKhuon = dem(khuon, MO);
  const nSach = dem(sach, MO);
  if (nKhuon === 0) loi.push('khuôn luật thiếu khối CHAY-THU-KHONG-CHAM');
  else if (nKhuon !== 1) loi.push(`khuôn luật có ${nKhuon} khối CHAY-THU-KHONG-CHAM, cần 1`);
  if (nSach === 0) loi.push('sách vòng thiếu khối CHAY-THU-KHONG-CHAM');
  else if (nSach !== 1) loi.push(`sách vòng có ${nSach} khối CHAY-THU-KHONG-CHAM, cần 1`);
  if (loi.length) return loi;
  const dieu1 = cacDieu(khoi(khuon, 'LUAT-LUOT-CHAM') ?? '').find(d => d.so === 1);
  if (!dieu1 || !dieu1.than.includes(MO)) loi.push('khối CHAY-THU-KHONG-CHAM của khuôn luật nằm ngoài điều 1');
  const trongDot = khoi(sach, 'TRONG-DOT');
  if (trongDot === null || !trongDot.includes(MO)) loi.push('khối CHAY-THU-KHONG-CHAM của sách vòng nằm ngoài khối TRONG-DOT');
  else {
    // Gạch đầu dòng về lượt s4: từ dòng mở tới gạch đầu dòng cột 0 kế tiếp.
    const dong = trongDot.split('\n');
    const a = dong.findIndex(d => d.startsWith(GACH_S4));
    const b = a === -1 ? -1 : dong.findIndex((d, i) => i > a && d.startsWith('- '));
    const gach = a === -1 ? '' : dong.slice(a, b === -1 ? dong.length : b).join('\n');
    if (!gach.includes(MO)) loi.push('khối CHAY-THU-KHONG-CHAM của sách vòng nằm ngoài gạch đầu dòng «S4, ghim lại, đường nền»');
    else if (!/«KHÔNG tự chạy evals[^»]*»[^.]*không cấm chạy thử/.test(gop(gach))) loi.push('gạch đầu dòng «S4, ghim lại, đường nền» của sách vòng không nói câu «KHÔNG tự chạy evals» không cấm chạy thử');
  }
  const thanKhuon = khoi(khuon, 'CHAY-THU-KHONG-CHAM');
  const thanSach = khoi(sach, 'CHAY-THU-KHONG-CHAM');
  if (thanKhuon === null || thanSach === null || !gop(thanKhuon)) loi.push('khối CHAY-THU-KHONG-CHAM không đọc được thân ở khuôn luật hoặc sách vòng');
  else if (gop(thanKhuon) !== gop(thanSach)) loi.push('thân khối CHAY-THU-KHONG-CHAM ở khuôn luật và sách vòng lệch nhau');
  return loi;
}
const thanSachRe = /(<!-- <<<CHAY-THU-KHONG-CHAM -->\n)([\s\S]*?)(\n[ \t]*<!-- CHAY-THU-KHONG-CHAM>>> -->)/;

test('AC-2 chay-thu-mot-cau', () => {
  assert.deepEqual(kiemAC2(PLUGINS), []);
});
test('AC-2-im xuong-dong-khac', () => {
  // Ngắt dòng lại thân khối ở sách vòng — không phải đổi chữ — hàm kiểm vẫn trả rỗng.
  const sao = banSaoPlugins([TEP_SACH, sach => sach.replace(thanSachRe, (_, mo, than, dong) => `${mo}${than.replace(/: không ghi vào/, ':\n  không ghi vào').replace(/, thẻ không/, ',\n  thẻ không')}${dong}`)]);
  assert.deepEqual(kiemAC2(sao), []);
});
test('AC-2-do lech-than', () => {
  assert.deepEqual(kiemAC2(PLUGINS), []);
  const sao = banSaoPlugins([TEP_SACH, sach => sach.replace(thanSachRe, (_, mo, than, dong) => `${mo}${than.replace('không phải bằng chứng', 'là bằng chứng phụ')}${dong}`)]);
  coLoi(kiemAC2(sao), 'thân khối CHAY-THU-KHONG-CHAM ở khuôn luật và sách vòng lệch nhau');
});
test('AC-2-do sach-vong-thieu', () => {
  assert.deepEqual(kiemAC2(PLUGINS), []);
  const sao = banSaoPlugins([TEP_SACH, sach => sach.replace(thanSachRe, '')]);
  coLoi(kiemAC2(sao), 'sách vòng thiếu khối CHAY-THU-KHONG-CHAM');
});
test('AC-2-do ngoai-trong-dot', () => {
  assert.deepEqual(kiemAC2(PLUGINS), []);
  const sao = banSaoPlugins([TEP_SACH, sach => {
    const m = thanSachRe.exec(sach);
    if (!m) throw new Error('bước tiêm: sách vòng không có khối để dời');
    return sach.replace(m[0], '').replace('<!-- TRONG-DOT>>> -->', `<!-- TRONG-DOT>>> -->\n\n${m[0]}`);
  }]);
  coLoi(kiemAC2(sao), 'khối CHAY-THU-KHONG-CHAM của sách vòng nằm ngoài khối TRONG-DOT');
});

// ---------------------------------------------------------------- AC-3
const tenTrongNhay = s => [...s.matchAll(/`([^`]+)`/g)].map(m => m[1]);
const evalsMaSinh = loai => `schema_version: 1\nfeature_slug: thu\nevals:\n  - id: E1\n    criterion: AC-1\n    executor: ${loai}\n    paths: [a.md]\n    expected: PASS\n`;
// Lời chặn THẬT của gói khi nhận một lệnh giữ khoá `s4` ngoài lượt, trên một thư mục đợt do mã sinh.
async function loiChanThat(gocPlugins) {
  const { quyet } = await import(`${pathToFileURL(path.join(gocPlugins, 'dispatch', 'scripts', 'hook-chan-s4.mjs')).href}?v=${Math.random()}`);
  const dot = tam('lm-dot-');
  fs.writeFileSync(path.join(dot, 'dieu-phoi.config.json'), JSON.stringify(CFG_PHAT_LICH));
  const lenh = `node ${path.join(gocPlugins, 'feature-loop', 'scripts', 's4-args.mjs')} --root . --slug thu`;
  const kq = quyet({ cwd: dot, tool_name: 'Bash', tool_input: { command: lenh } }, { timDot: () => dot });
  if (kq.ma !== 2 || typeof kq.loi !== 'string') throw new Error(`bộ chặn của gói không chặn lệnh giữ khoá s4 ngoài lượt: ${JSON.stringify(kq)}`);
  return kq.loi;
}
async function kiemAC3(gocPlugins) {
  const loi = [];
  const than = await khoiLuat(gocPlugins);
  const dieu1 = gop((cacDieu(than ?? '').find(d => d.so === 1) ?? { than: '' }).than);
  const C = napCjs(path.join(gocPlugins, 'acceptance-gate', 'lib', 'evidence-core.cjs'));
  const lanMay = [...C.REPIN_MACHINE_EXECUTORS].sort();
  const chay = /chạy từng eval loại ((?:`[^`]+`(?:,| và)? ?)+)/.exec(dieu1);
  const khong = /Eval loại ((?:`[^`]+`(?:,| và)? ?)+)không chạy thử/.exec(dieu1);
  if (!chay) loi.push('điều 1 không nêu loại eval nào phải chạy thử');
  else {
    const ten = tenTrongNhay(chay[1]).sort();
    if (ten.join(',') !== lanMay.join(',')) loi.push(`điều 1 bảo chạy thử [${ten.join(', ')}], làn máy của kit chạy [${lanMay.join(', ')}]`);
  }
  if (!khong) loi.push('điều 1 không nêu loại eval nào không chạy thử');
  else {
    for (const ten of tenTrongNhay(khong[1])) {
      if (C.staleByPaths(['a.md'], evalsMaSinh(ten)).reason === 'evals-hong') loi.push(`điều 1 nêu loại eval \`${ten}\` mà bộ đọc evals.yaml của kit không nhận`);
      else if (lanMay.includes(ten)) loi.push(`điều 1 bảo không chạy thử loại \`${ten}\` mà làn máy của kit chạy loại ấy`);
    }
  }
  const chan = /lời chặn `([^`]+)`/.exec(dieu1);
  if (!chan) loi.push('điều 1 không nêu tên lời chặn');
  else {
    const that = await loiChanThat(gocPlugins);
    if (!that.startsWith(`${chan[1]}:`)) loi.push(`điều 1 nêu lời chặn \`${chan[1]}\`, lời chặn của gói không tự xưng tên ấy (nó mở bằng «${that.slice(0, 24)}»)`);
  }
  return loi;
}

test('AC-3 loai-eval-va-ten-chan', async () => {
  assert.deepEqual(await kiemAC3(PLUGINS), []);
  // Thước có phân biệt: bộ đọc của kit từ chối một loại không có thật, và nhận một loại có thật.
  const C = napCjs(path.join(PLUGINS, 'acceptance-gate', 'lib', 'evidence-core.cjs'));
  assert.equal(C.staleByPaths(['a.md'], evalsMaSinh('ui-test')).reason, 'evals-hong');
  assert.notEqual(C.staleByPaths(['a.md'], evalsMaSinh('judgment')).reason, 'evals-hong');
});
test('AC-3-do them-loai-may', async () => {
  assert.deepEqual(await kiemAC3(PLUGINS), []);
  const sao = banSaoPlugins(['acceptance-gate/lib/evidence-core.cjs', "const REPIN_MACHINE_EXECUTORS = ['test', 'script'];", "const REPIN_MACHINE_EXECUTORS = ['test', 'script', 'ui-check'];"]);
  coLoi(await kiemAC3(sao), 'điều 1 bảo chạy thử [script, test], làn máy của kit chạy');
});
test('AC-3-do loai-la', async () => {
  assert.deepEqual(await kiemAC3(PLUGINS), []);
  const sao = banSaoPlugins([TEP_KHUON, trongKhoi(t => t.replace('`ui-check` và `judgment` không chạy thử', '`ui-test` và `judgment` không chạy thử'))]);
  coLoi(await kiemAC3(sao), 'điều 1 nêu loại eval `ui-test` mà bộ đọc evals.yaml của kit không nhận');
});
test('AC-3-do sai-ten-chan', async () => {
  assert.deepEqual(await kiemAC3(PLUGINS), []);
  const sao = banSaoPlugins([TEP_KHUON, trongKhoi(t => t.replace('`chan-s4`', '`chan-luot`'))]);
  coLoi(await kiemAC3(sao), 'điều 1 nêu lời chặn `chan-luot`, lời chặn của gói không tự xưng tên ấy');
});

// ---------------------------------------------------------------- AC-4
async function kiemAC4(gocPlugins) {
  const loi = [];
  const than = await khoiLuat(gocPlugins);
  const dieu = cacDieu(than ?? '');
  const d2 = gop((dieu.find(d => d.so === 2) ?? { than: '' }).than);
  const d3 = gop((dieu.find(d => d.so === 3) ?? { than: '' }).than);
  const O = napCjs(path.join(gocPlugins, 'acceptance-gate', 'lib', 'out-of-contract.cjs'));
  const ghi = O.OOC_GLOSS_NGUOI['known-limits'];
  const mo = O.OOC_GLOSS_NGUOI['new-contract'];
  const the = /Mỗi mục: [^<]*? · [^<]*? · ([^<]*?) — đổi bằng dòng lệnh ký\./.exec(fs.readFileSync(path.join(gocPlugins, 'acceptance-gate', 'scripts', 'gate-card.js'), 'utf8'));
  if (!the) return ['không rút được dòng dạy trả lời của thẻ Cổng Bằng chứng từ gate-card.js'];
  const sua = the[1];
  const duoc = [ghi, mo, sua];
  const cum = [...`${d2} ${d3}`.matchAll(/«([^»]+)»/g)].map(m => m[1]);
  for (const c of new Set(cum)) if (!duoc.includes(c)) loi.push(`câu định tuyến «${c}» không phải chữ thẻ Cổng Bằng chứng dạy`);
  for (const c of duoc) if (!cum.includes(c)) loi.push(`khối LUAT-LUOT-CHAM không nêu câu định tuyến «${c}»`);
  const sinh = /Chỉ mục chủ kho trả lời «([^»]+)» mới sinh lượt chấm mới/.exec(d2);
  const khongSinh = /mục «([^»]+)» và «([^»]+)» không sinh lượt/.exec(d2);
  if (!sinh) loi.push('điều 2 không nói câu trả lời nào sinh lượt chấm mới');
  else if (sinh[1] !== sua) loi.push(`điều 2 nói «${sinh[1]}» sinh lượt chấm mới`);
  if (!khongSinh) loi.push('điều 2 không nói câu trả lời nào không sinh lượt');
  else if ([khongSinh[1], khongSinh[2]].sort().join('|') !== [ghi, mo].sort().join('|')) loi.push(`điều 2 nói «${khongSinh[1]}» và «${khongSinh[2]}» không sinh lượt, cần «${ghi}» và «${mo}»`);
  return loi;
}

test('AC-4 chu-dinh-tuyen', async () => {
  assert.deepEqual(await kiemAC4(PLUGINS), []);
});
test('AC-4-do doi-cho', async () => {
  assert.deepEqual(await kiemAC4(PLUGINS), []);
  const sao = banSaoPlugins([TEP_KHUON, trongKhoi(t => t.replace(/«nâng\s+phạm vi sửa ngay» mới sinh/, '«ghi Known limits» mới sinh').replace('mục «ghi Known limits» và', 'mục «nâng phạm vi sửa ngay» và'))]);
  coLoi(await kiemAC4(sao), 'điều 2 nói «ghi Known limits» sinh lượt chấm mới');
});
test('AC-4-do chu-la', async () => {
  assert.deepEqual(await kiemAC4(PLUGINS), []);
  const sao = banSaoPlugins([TEP_KHUON, trongKhoi(t => t.replace(/«nâng\s+phạm vi sửa ngay»/g, '«sửa luôn»'))]);
  coLoi(await kiemAC4(sao), 'câu định tuyến «sửa luôn» không phải chữ thẻ Cổng Bằng chứng dạy');
});
test('AC-4-do nguon-doi', async () => {
  assert.deepEqual(await kiemAC4(PLUGINS), []);
  const sao = banSaoPlugins(['acceptance-gate/lib/out-of-contract.cjs', "'ghi Known limits'", "'ghi vào phần giới hạn'"]);
  coLoi(await kiemAC4(sao), 'câu định tuyến «ghi Known limits» không phải chữ thẻ Cổng Bằng chứng dạy');
});

// ---------------------------------------------------------------- AC-5
const DUOI_CHU = new Set(['.md', '.mjs', '.cjs', '.js', '.json', '.sh', '.yaml', '.yml', '.txt', '.html', '.css']);
function chuCuaCay(goc, tru = null) {
  let ra = '';
  for (const e of fs.readdirSync(goc, { withFileTypes: true, recursive: true })) {
    const p = path.join(e.parentPath ?? e.path, e.name);
    if (e.isFile() && DUOI_CHU.has(path.extname(e.name)) && p !== tru) ra += `${fs.readFileSync(p, 'utf8')}\n`;
  }
  return ra;
}
async function kiemAC5(gocPlugins, gocPluginsGocVong) {
  const than = await khoiLuat(gocPlugins);
  const dinhDanh = [...new Set(tenTrongNhay(than ?? ''))];
  if (!dinhDanh.length) return { loi: ['khối LUAT-LUOT-CHAM không có định danh nào để soát'], so: 0 };
  // Hồ sơ luot-cham-chi-sinh-khi-vat-doi (AC-10): điều 1 nay nêu răng của nó bằng tên kit mới hơn gốc vòng (`vat-khong-doi`,
  // `feature_loop.cung_luot_khi_vat_khong_doi`). Định danh vẫn phải là tên của kit: có ở plugins/ gốc vòng, HOẶC ở plugins/
  // của cây đang soát mà không tính chính khuôn luật (khuôn tự nhắc tên mình thì không chứng minh gì).
  const chu = chuCuaCay(gocPluginsGocVong) + chuCuaCay(gocPlugins, path.join(gocPlugins, TEP_KHUON));
  return { loi: dinhDanh.filter(d => !chu.includes(d)).map(d => `định danh \`${d}\` không có trong plugins/ ở gốc vòng`), so: dinhDanh.length };
}

test('AC-5 dinh-danh-cua-kit', async t => {
  const kq = await kiemAC5(PLUGINS, cayGoc('plugins'));
  assert.deepEqual(kq.loi, []);
  assert.ok(kq.so > 0);
  t.diagnostic(`đã soát ${kq.so} định danh trong khối LUAT-LUOT-CHAM`);
});
test('AC-5-do dinh-danh-la', async () => {
  const goc = cayGoc('plugins');
  assert.deepEqual((await kiemAC5(PLUGINS, goc)).loi, []);
  const la = `khoa-la-${Math.random().toString(16).slice(2, 10)}`;
  const sao = banSaoPlugins([TEP_KHUON, trongKhoi(t => t.replace('trên đúng commit sẽ chấm.', `trên đúng commit sẽ chấm, theo \`${la}\`.`))]);
  coLoi((await kiemAC5(sao, goc)).loi, `định danh \`${la}\` không có trong plugins/ ở gốc vòng`);
});

// ---------------------------------------------------------------- AC-7
// Lệnh đếm chạy như một tiến trình thật; đầu ra là MỘT dòng JSON.
function chayDem(root, ...doiSo) {
  const r = spawnSync(process.execPath, [LENH_DEM, '--root', root, ...doiSo], { env: ENV, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  let so = null;
  const dong = r.stdout.trim().split('\n').filter(Boolean);
  if (dong.length === 1) {
    try {
      so = JSON.parse(dong[0]);
    } catch {
      so = null;
    }
  }
  return { ma: r.status, so, stderr: r.stderr, soDong: dong.length };
}
const BA_HO_SO = ['premerge-nhu-ci-truoc-khi-mo-pr', 'bo-bai-chung-khai-duoc-lenh-dai', 'eval-chay-dung-moi-truong'];
// Kho thử: chép TRỌN thư mục các hồ sơ nêu từ cây gốc vòng vào một kho tạm; trả gốc kho.
function khoTu(...slug) {
  const kho = tam('lm-kho-');
  for (const s of slug) fs.cpSync(path.join(cayGoc('_acceptance'), s), path.join(kho, '_acceptance', s), { recursive: true });
  return kho;
}
const suaTep = (tep, ham) => {
  const cu = fs.readFileSync(tep, 'utf8');
  const moi = ham(cu);
  if (moi === cu) throw new Error(`bước tiêm không đổi ${tep}`);
  fs.writeFileSync(tep, moi);
};
const dongJson = tep => fs.readFileSync(tep, 'utf8').split('\n').filter(l => l.trim()).map(l => {
  try {
    return JSON.parse(l);
  } catch {
    return null;
  }
}).filter(Boolean);
const NEN_BA = { ho_so: 3, luot: 6, dong_hong: 0, sau_dat: 3, sau_dat_khong_so: 2 };
const rutNen = so => ({ ho_so: so.ho_so, luot: so.luot, dong_hong: so.dong_hong, sau_dat: so.sau_dat, sau_dat_khong_so: so.sau_dat_khong_so });

test('AC-7 dem-kho-kit-goc-vong', () => {
  // Số kỳ vọng là hàng delivery-loop trong bảng của ô, đếm 21/12/2026 bằng một kịch bản khác trước khi lệnh này tồn tại:
  // 229 hồ sơ · 561 dòng lượt chấm (559 lành + 2 dòng đời cũ sai khuôn theo bộ đọc của kit) · 115 lượt sau một lượt đã
  // đạt · lượt 1 có eval máy đỏ 5 trên 33.
  const kq = chayDem(path.dirname(cayGoc('_acceptance')));
  assert.equal(kq.soDong, 1, `lệnh đếm phải in đúng một dòng JSON: ${kq.stderr}`);
  assert.ok(kq.so, 'dòng in ra phải là JSON');
  assert.deepEqual(
    { ho_so: kq.so.ho_so, dong_luot: kq.so.luot + kq.so.dong_hong, dong_hong: kq.so.dong_hong, sau_dat: kq.so.sau_dat, luot_1_co_bang: kq.so.luot_1.co_bang, luot_1_may_do_moi_loai: kq.so.luot_1.may_do + kq.so.luot_1.chi_do_dai },
    { ho_so: 229, dong_luot: 561, dong_hong: 2, sau_dat: 115, luot_1_co_bang: 33, luot_1_may_do_moi_loai: 5 },
  );
  assert.equal(kq.ma, 2, 'cây gốc vòng có hai dòng sai khuôn nên lệnh thoát 2');
  // Dòng sổ Cổng Bằng chứng do bên viết THẬT của kit ghi phải được nhận ra: số «không có dòng sổ» nhỏ hơn số «sau đạt».
  assert.ok(kq.so.sau_dat_khong_so < kq.so.sau_dat, `không có dòng sổ ${kq.so.sau_dat_khong_so} phải nhỏ hơn sau đạt ${kq.so.sau_dat}`);
  assert.equal(kq.so.sau_dat_khong_so, 75);
});
test('AC-7 chuoi-luot-liet-ke-tay', () => {
  // Chuỗi phán quyết từng lượt và số mong, liệt kê tay từ ba hồ sơ nhỏ của cây gốc vòng.
  const TAY = {
    'premerge-nhu-ci-truoc-khi-mo-pr': { chuoi: ['PASS', 'PASS'], sau_dat: 1, sau_dat_khong_so: 1 },
    'bo-bai-chung-khai-duoc-lenh-dai': { chuoi: ['PASS', 'PASS'], sau_dat: 1, sau_dat_khong_so: 1 },
    'eval-chay-dung-moi-truong': { chuoi: ['PASS', 'PASS'], sau_dat: 1, sau_dat_khong_so: 0 },
  };
  const goc = path.dirname(cayGoc('_acceptance'));
  for (const [slug, mong] of Object.entries(TAY)) {
    const chuoi = dongJson(path.join(goc, '_acceptance', slug, 'run-log.jsonl')).filter(o => o.kind === 'round-tally').map(o => o.verdict);
    assert.deepEqual(chuoi, mong.chuoi, `chuỗi lượt của ${slug} ở cây gốc vòng`);
    const kq = chayDem(goc, '--ho-so', slug);
    assert.equal(kq.ma, 0, kq.stderr);
    assert.deepEqual(rutNen(kq.so), { ho_so: 1, luot: mong.chuoi.length, dong_hong: 0, sau_dat: mong.sau_dat, sau_dat_khong_so: mong.sau_dat_khong_so }, slug);
  }
});
test('AC-7 muoi-luot-dau', () => {
  // Mười lượt 1 có bảng điều kiện sớm nhất theo giờ ở cây gốc vòng, liệt kê tay (đếm 21/12/2026).
  const MUOI = ['xanh-phai-duoc-chung', 'release-3-3-0', 'va-dieu-phoi-sau-dot-nen', 'anh-ui-check-tren-the-ky', 'so-khoa-mot-nguon', 'so-gioi-han-co-nguong', 'release-3-4-0', 'bo-test-im-truoc-ho-so-cua-vong', 'duong-nen-mot-lan-cho-mot-commit', 'luot-cham-khong-chay-lai-dieu-da-biet'];
  const kq = chayDem(path.dirname(cayGoc('_acceptance')));
  assert.ok(kq.so, kq.stderr);
  assert.equal(kq.so.muoi_dau.xet, 10);
  assert.deepEqual(kq.so.muoi_dau.ho_so, MUOI);
  assert.deepEqual({ may_do: kq.so.muoi_dau.may_do, chi_do_dai: kq.so.muoi_dau.chi_do_dai }, { may_do: 0, chi_do_dai: 0 });
  assert.equal(kq.so.du_mau, true);
});
test('AC-7 chua-du-mau', () => {
  const kq = chayDem(path.dirname(cayGoc('_acceptance')), '--ho-so', BA_HO_SO.join(','));
  assert.equal(kq.ma, 0, kq.stderr);
  assert.deepEqual(rutNen(kq.so), NEN_BA);
  assert.deepEqual({ co_bang: kq.so.luot_1.co_bang, xet: kq.so.muoi_dau.xet, du_mau: kq.so.du_mau }, { co_bang: 3, xet: 3, du_mau: false });
});
test('AC-7 tu-ngay-giua', () => {
  const goc = path.dirname(cayGoc('_acceptance'));
  const NGAY = '2026-11-01';
  // Đếm tay cùng luật, không qua lệnh: hồ sơ có dòng lượt chấm đầu mang giờ từ ngày cắt trở đi.
  let tay = 0;
  for (const d of fs.readdirSync(path.join(goc, '_acceptance'))) {
    const tep = path.join(goc, '_acceptance', d, 'run-log.jsonl');
    if (!fs.existsSync(tep)) continue;
    const dau = dongJson(tep).find(o => o.kind === 'round-tally');
    if (dau && dau.ts && Date.parse(dau.ts) >= Date.parse(`${NGAY}T00:00:00Z`)) tay += 1;
  }
  const kq = chayDem(goc, '--tu', NGAY);
  assert.ok(kq.so, kq.stderr);
  assert.equal(kq.so.ho_so, tay);
  assert.equal(tay, 72);
  assert.ok(kq.so.ho_so > 0 && kq.so.ho_so < 229);
  assert.equal(chayDem(goc, '--tu', '2100-01-01').so.ho_so, 0);
});
test('AC-7 long-running-tach-o', () => {
  // Hồ sơ thật có eval máy không khai long_running đỏ ở lượt 1; khai long_running cho eval ấy trong bản sao thì lượt rời
  // ô ngưỡng sang ô riêng. Bỏ hẳn evals.yaml: lệnh không ném, lượt không vào ô nào.
  const kho = khoTu('release-3-8-0');
  const truoc = chayDem(kho);
  assert.equal(truoc.ma, 0, truoc.stderr);
  assert.deepEqual(truoc.so.luot_1, { co_bang: 1, may_do: 1, chi_do_dai: 0 });
  const evals = path.join(kho, '_acceptance', 'release-3-8-0', 'evals.yaml');
  suaTep(evals, t => t.replace(/^( *)- id: E2b\n/m, (m, thut) => `${m}${thut}  long_running: 30\n`));
  assert.deepEqual(chayDem(kho).so.luot_1, { co_bang: 1, may_do: 0, chi_do_dai: 1 });
  fs.rmSync(evals);
  const vang = chayDem(kho);
  assert.equal(vang.ma, 0, vang.stderr);
  assert.deepEqual(vang.so.luot_1, { co_bang: 1, may_do: 0, chi_do_dai: 0 });
});
test('AC-7 kho-trong', () => {
  const RONG = { ho_so: 0, luot: 0, dong_hong: 0, sau_dat: 0, sau_dat_khong_so: 0, luot_1: { co_bang: 0, may_do: 0, chi_do_dai: 0 }, muoi_dau: { xet: 0, may_do: 0, chi_do_dai: 0, ho_so: [] }, du_mau: false };
  const khongThuMuc = tam('lm-rong-');
  const coThuMuc = tam('lm-rong-');
  fs.mkdirSync(path.join(coThuMuc, '_acceptance', 'ho-so-chua-cham'), { recursive: true });
  for (const kho of [khongThuMuc, coThuMuc]) {
    const kq = chayDem(kho);
    assert.equal(kq.ma, 0, kq.stderr);
    assert.deepEqual(kq.so, RONG);
  }
});
test('AC-7 doi-so-sai', () => {
  const kho = khoTu(BA_HO_SO[0]);
  const ngay = chayDem(kho, '--tu', 'hom-qua');
  assert.deepEqual({ ma: ngay.ma, soDong: ngay.soDong }, { ma: 3, soDong: 0 });
  assert.match(ngay.stderr, /--tu.*hom-qua/);
  const slug = chayDem(kho, '--ho-so', 'khong-co-ho-so-nay');
  assert.deepEqual({ ma: slug.ma, soDong: slug.soDong }, { ma: 3, soDong: 0 });
  assert.match(slug.stderr, /khong-co-ho-so-nay/);
  const la = chayDem(kho, '--co-la');
  assert.equal(la.ma, 3);
  assert.match(la.stderr, /--co-la/);
});
test('AC-7-im tep-khac', () => {
  // Thêm tệp không phải run-log, sổ hay evals vào hồ sơ — không phải vật lệnh đọc — các số không đổi.
  const kho = khoTu(...BA_HO_SO);
  const truoc = chayDem(kho);
  assert.deepEqual(rutNen(truoc.so), NEN_BA);
  fs.writeFileSync(path.join(kho, '_acceptance', BA_HO_SO[0], 'ghi-chu.md'), '# ghi chú\n{"kind":"round-tally","verdict":"PASS"}\n');
  fs.writeFileSync(path.join(kho, '_acceptance', 'ghi-chu-o-goc.md'), 'tệp ở gốc sổ, không phải hồ sơ\n');
  assert.deepEqual(chayDem(kho).so, truoc.so);
});
test('AC-7-do mat-luot-dat', () => {
  const kho = khoTu(...BA_HO_SO);
  assert.deepEqual(rutNen(chayDem(kho).so), NEN_BA);
  // Xoá dòng lượt đạt ĐẦU của một hồ sơ: lượt còn lại không còn đứng sau lượt đạt nào.
  let daXoa = false;
  suaTep(path.join(kho, '_acceptance', BA_HO_SO[0], 'run-log.jsonl'), t => t.split('\n').filter(l => {
    if (daXoa || !l.includes('"round-tally"') || !l.includes('"PASS"')) return true;
    daXoa = true;
    return false;
  }).join('\n'));
  const sau = chayDem(kho);
  assert.deepEqual(rutNen(sau.so), { ...NEN_BA, luot: 5, sau_dat: 2, sau_dat_khong_so: 1 }, 'sau đạt phải giảm đúng 1 = số lượt sau đạt của hồ sơ bị xoá');
});
test('AC-7-do mat-dong-so', () => {
  const kho = khoTu(...BA_HO_SO);
  assert.deepEqual(rutNen(chayDem(kho).so), NEN_BA);
  // Xoá các dòng sổ Cổng Bằng chứng THẬT của hồ sơ có lượt sau đạt đã được định tuyến.
  suaTep(path.join(kho, '_acceptance', 'eval-chay-dung-moi-truong', 'decisions.jsonl'), t => t.split('\n').filter(l => !/"stage":\s*"gate2"/.test(l)).join('\n'));
  assert.deepEqual(rutNen(chayDem(kho).so), { ...NEN_BA, sau_dat_khong_so: 3 }, 'không có dòng sổ phải tăng đúng 1');
});
test('AC-7-do dong-hong', () => {
  const kho = khoTu(...BA_HO_SO);
  const truoc = chayDem(kho);
  assert.equal(truoc.ma, 0, truoc.stderr);
  assert.deepEqual(rutNen(truoc.so), NEN_BA);
  fs.appendFileSync(path.join(kho, '_acceptance', BA_HO_SO[1], 'run-log.jsonl'), `${JSON.stringify({ ts: '2026-12-20T00:00:00Z', kind: 'round-tally', round: 'ba', verdict: 'PASS' })}\n`);
  const sau = chayDem(kho);
  assert.equal(sau.ma, 2, 'có dòng sai khuôn thì lệnh thoát 2');
  assert.deepEqual(rutNen(sau.so), { ...NEN_BA, dong_hong: 1 }, 'số của dòng lành vẫn in, dòng hỏng đếm riêng');
  assert.match(sau.stderr, /sai khuôn/);
});
