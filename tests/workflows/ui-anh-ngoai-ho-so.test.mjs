// ui-anh-ngoai-ho-so.test.mjs — người chấm giao diện không ghi gì dưới `_acceptance/` trong lúc lệnh máy còn chạy.
//
// Ca đẻ (onehub-inventory, hồ sơ so-chu-nha, lượt chấm 3 ngày 06/12): lưới của kho tiêu thụ chụp `git status` của
// `_acceptance/` ở đầu và cuối bộ test có đăng nhập; tác tử cham-ui lưu `E<id>-stepN.png` thẳng vào `evidence/` của hồ
// sơ trong lúc bộ ấy đang chạy (khối ui song song với lệnh máy) → năm tiêu chí đỏ oan. Nghiệm: khung hình đi vào một chỗ
// tạm dưới `.acceptance-runs/`, máy chép sang `evidence/` SAU khi lệnh máy cuối cùng xong.
//
// Ca này chạy trên MỘT THƯ MỤC THẬT: tác tử ui giả ghi tệp đúng vào đường mà đề bài của nó gọi tên (rút từ chính đề
// bài, không tự đặt), tác tử máy giả chụp `_acceptance/` lúc bắt đầu và lúc kết thúc — và chỉ kết thúc SAU khi tác tử ui
// đã ghi xong, nên lần ghi luôn rơi trong cửa sổ của lệnh máy. Lệnh chép do kit sinh được CHẠY thật bằng bash.
//
// Chiều đỏ trên bản sao trong bộ nhớ: (1) chỗ tạm trỏ lại `evidence/` → cửa sổ lệnh máy thấy `_acceptance/` đổi (đối
// chứng dương của phép chụp); (2) bỏ bước chép → khung hình không có trong `evidence/`; (3) «một tên khớp là đủ» thay
// «mọi tên khớp» → kết quả chép lệch vẫn khai evidence/; (4) nhóm chạy riêng không được chờ → bước chép chạy khi lệnh
// máy cuối còn treo; (5) gỡ điều kiện «kết quả nhắc chỗ tạm» → bước chép bị gọi ở lượt kiểu cũ.
// (Phản biện context sạch 07/12 của hồ sơ anh-ui-cho-lenh-may-xong đòi (3)–(5) và các ca UA-3..UA-5.)
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { runWorkflow, check, summary } from './harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WF = path.join(HERE, '..', '..', 'plugins/feature-loop', 'workflows', 'acceptance-verify.js');
const SRC = readFileSync(WF, 'utf8');
const VC = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
const SLUG = 'demo-anh';
const KHUNG = 'PNG-gia-cua-E1';

// Chụp cây `_acceptance/`: tên tệp + cỡ + mtime — đổi bất kỳ tệp nào (thêm, sửa) là khác chuỗi.
const chup = (goc) => {
  const ra = [];
  const di = (d) => {
    if (!existsSync(d)) return;
    for (const t of readdirSync(d).sort()) {
      const p = path.join(d, t), s = statSync(p);
      if (s.isDirectory()) di(p); else ra.push(`${path.relative(goc, p)}:${s.size}:${s.mtimeMs}`);
    }
  };
  di(path.join(goc, '_acceptance'));
  return ra.join('\n');
};

// Đường lưu khung mà đề bài ui gọi tên — rút từ CHÍNH đề bài (bên viết), không tự dựng.
const duongKhung = (prompt, id, duoi) => {
  const m = String(prompt).match(new RegExp(`(/[^\\s'"]+/${id}-${duoi})`));
  return m ? m[1] : null;
};
// Lệnh chép do kit sinh: nằm giữa hai dòng dấu trong đề bài.
const lenhChep = (prompt) => {
  const p = String(prompt), a = p.indexOf('<<<AGK-CHEP-ANH\n'), b = p.indexOf('\nAGK-CHEP-ANH>>>');
  return a >= 0 && b > a ? p.slice(a + '<<<AGK-CHEP-ANH\n'.length, b) : '';
};

async function chay(src, { chepChet = false, uiIds = ['E1'], boDau = [], nhieuNhom = false, uiCu = false } = {}) {
  const goc = mkdtempSync(path.join(tmpdir(), 'ui-anh-'));
  const ev = path.join(goc, '_acceptance', SLUG, 'evidence');
  mkdirSync(ev, { recursive: true });
  writeFileSync(path.join(goc, '_acceptance', SLUG, 'contract.md'), 'x\n');
  let uiXong; const uiDaGhi = new Promise(r => { uiXong = r; });
  let soUi = 0;
  const may = { batDau: 0, xong: 0 };
  const do_ = { truoc: null, sau: null, khungTam: {}, lenhChep: '', mayLucChep: null, loi: null };
  const uiEval = id => ({ id, criterion: 'AC-1', executor: 'ui-check', ref: 'config:executors.ui.web', steps: ['mo trang', 'chup man'], expected: 'thay bang', evidence_required: ['screenshot'] });
  const args = {
    slug: SLUG, round: 1, riskTier: 'T2',
    evals: [
      ...uiIds.map(uiEval),
      { id: 'E8', criterion: 'AC-2', executor: 'test', cmd: 'make e2e', ref: 'config:executors.test.e2e', expected: 'pass' },
      ...(nhieuNhom ? [{ id: 'E9', criterion: 'AC-3', executor: 'test', cmd: 'make e2e-dai', ref: 'config:executors.test.dai', expected: 'pass' }] : []),
    ],
    suiteCommands: nhieuNhom ? ['npm run build'] : [], diffBase: 'main', repoRoot: goc,
    ...(nhieuNhom ? { evalsChayRieng: ['E9'] } : {}),
    personasPath: '/refs/judge-personas.md', templatePath: '/refs/evidence-report-template.md',
    invokedAt: '2026-12-07T10:00:00Z',
  };
  const tongMay = nhieuNhom ? 3 : 1;
  const traLoi = async (call) => {
    const l = call.label;
    if (l.startsWith('machine:')) {
      if (may.batDau++ === 0) do_.truoc = chup(goc);
      await uiDaGhi; // lệnh máy chỉ xong SAU khi mọi người chấm ui đã ghi — lần ghi nằm trọn trong cửa sổ
      await new Promise(r => setTimeout(r, 30));
      may.xong += 1;
      do_.sau = chup(goc); // chụp ở MỖI lần kết thúc — giá trị cuối là lúc lệnh máy cuối cùng xong
      return { exitCode: 0, outputTail: 'green\n__EXIT=0', runId: '', cannotRun: false };
    }
    if (l.startsWith('ui:')) {
      const id = l.slice(3);
      const p1 = uiCu ? path.join(ev, `${id}-step1.png`) : duongKhung(call.prompt, id, 'step1.png');
      const pn = uiCu ? path.join(ev, `${id}-network.txt`) : duongKhung(call.prompt, id, 'network.txt');
      do_.khungTam[id] = p1;
      // Lệnh dựng chỗ tạm mà đề bài bảo chạy nguyên văn — rút từ đề bài và chạy thật, như tác tử làm.
      const tao = String(call.prompt).match(/TRUOC khi luu, chay nguyen van `([^`]+)`/);
      // Lệnh dựng lỗi không được treo ca: cửa sổ lệnh máy luôn được mở lại (finally), kết luận rút từ phép chụp.
      try {
        if (tao && !uiCu) { try { execFileSync('bash', ['-c', tao[1]], { stdio: 'ignore' }); } catch { /* bản sao đột biến */ } }
        if (p1) { mkdirSync(path.dirname(p1), { recursive: true }); writeFileSync(p1, `${KHUNG}:${id}`); }
        if (pn) { mkdirSync(path.dirname(pn), { recursive: true }); writeFileSync(pn, 'GET / 200\n'); }
      } finally { if (++soUi === uiIds.length) uiXong(); }
      return { exitCode: 0, outputTail: `asserted\nframes: ${p1} ${pn}`, runId: '', cannotRun: false, screenshotPath: p1, observed: 'thay bang so lieu dung nhu expected', networkObserved: 'clean' };
    }
    if (l.startsWith('chep-anh:')) {
      do_.lenhChep = lenhChep(call.prompt);
      do_.mayLucChep = { ...may };
      if (chepChet) return null;
      let dauRa = do_.lenhChep ? execFileSync('bash', ['-c', do_.lenhChep], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }) : '';
      // Chép lệch một phần: tệp có trong chỗ tạm nhưng dòng xác nhận của nó không có (cmp không khớp).
      for (const t of boDau) dauRa = dauRa.split('\n').filter(d => !d.endsWith(` ${t}`)).join('\n');
      return { dauRa };
    }
    if (l.startsWith('judge:')) return { verdict: 'PASS', rationale: 'fits intent' };
    if (l.startsWith('review:')) return { findings: [] };
    if (l.startsWith('triage')) return { items: [] };
    if (l.startsWith('baseline:')) return { dauRa: '', results: [] };
    if (l === 'capture:provenance') return { bypass_used: false, enforcement_mode: 'strict', verified_commit: VC };
    if (l === 'synthesize:report') return { report: '# Evidence demo', findings: '# Findings demo' };
    throw new Error('unexpected agent label: ' + l);
  };
  try {
    let calls = [];
    try { ({ calls } = await runWorkflow(WF, args, traLoi, src)); } catch (e) { do_.loi = String(e && e.message || e); }
    const tong = calls.find(c => c.label === 'synthesize:report');
    const tp = tong ? tong.prompt : '';
    const chepCalls = calls.filter(c => c.label.startsWith('chep-anh:'));
    const k1 = do_.khungTam.E1;
    return {
      ...do_,
      tp,
      soChep: chepCalls.length,
      cuaSoIm: do_.truoc !== null && do_.truoc === do_.sau,
      tamNgoaiHoSo: !!k1 && !k1.includes(`${path.sep}_acceptance${path.sep}`),
      coKhung: existsSync(path.join(ev, 'E1-step1.png')) && readFileSync(path.join(ev, 'E1-step1.png'), 'utf8') === `${KHUNG}:E1`,
      coMang: existsSync(path.join(ev, 'E1-network.txt')),
      baoCaoTuongDoi: tp.includes('"screenshotPath":"evidence/E1-step1.png"'),
      baoCaoNhacTam: !!k1 && tp.includes(k1),
      chepSauMay: chepCalls.length === 1 && !!do_.mayLucChep && do_.mayLucChep.xong === tongMay && do_.mayLucChep.batDau === tongMay,
      chepLoai: chepCalls[0] ? chepCalls[0].opts.agentType : null,
      boQuaGit: existsSync(path.join(goc, '.acceptance-runs', '.gitignore')),
      nhanChuaVao: soLan(tp, NHAN_CHUA_VAO),
      nhanGhiThang: soLan(tp, NHAN_GHI_THANG),
    };
  } finally { rmSync(goc, { recursive: true, force: true }); }
}
const soLan = (hay, kim) => hay.split(kim).length - 1;
// Nhãn giới hạn tự xưng trên kết quả ui (đuôi outputTail — sống qua phép cắt ba dòng cuối của lệnh PASS).
const NHAN_CHUA_VAO = 'khung chua vao evidence/ cua ho so';
const NHAN_GHI_THANG = 'nguoi cham ui ghi thang vao evidence/ cua ho so';

// ── UA-1: cửa sổ lệnh máy thấy `_acceptance/` đứng yên; sau lượt khung hình nằm ở `evidence/` đúng tên ─────────────
const u1 = await chay();
check('UA-1 người chấm ui lưu khung ngoài hồ sơ — `_acceptance/` không đổi trong cửa sổ lệnh máy',
  u1.tamNgoaiHoSo && u1.cuaSoIm, `tam=${u1.khungTam.E1} im=${u1.cuaSoIm}`);
check('UA-1 sau lượt: evidence/E1-step1.png và E1-network.txt có mặt, nội dung đúng khung đã chụp',
  u1.coKhung && u1.coMang, JSON.stringify({ coKhung: u1.coKhung, coMang: u1.coMang }));
check('UA-1 báo cáo mang đường tương đối evidence/E1-step1.png, không nhắc chỗ tạm',
  u1.baoCaoTuongDoi && !u1.baoCaoNhacTam && u1.nhanChuaVao === 0 && u1.nhanGhiThang === 0,
  JSON.stringify({ tuongDoi: u1.baoCaoTuongDoi, nhacTam: u1.baoCaoNhacTam, nhan: [u1.nhanChuaVao, u1.nhanGhiThang] }));
check('UA-1 bước chép chạy sau lệnh máy, tác tử cham-lenh, chỗ tạm tự bỏ khỏi git',
  u1.chepSauMay && u1.chepLoai === 'feature-loop:cham-lenh' && u1.boQuaGit, JSON.stringify({ sau: u1.mayLucChep, loai: u1.chepLoai, git: u1.boQuaGit }));

// ── UA-2: bước chép chết → không vỡ lượt, báo cáo giữ đường thật (chỗ tạm) kèm nhãn, không khai evidence/ ảo ──────────
const u2 = await chay(undefined, { chepChet: true });
check('UA-2 tác tử chép chết → khung không vào evidence/, báo cáo giữ đường chỗ tạm kèm nhãn «khung chưa vào» (không khai evidence/… ảo)',
  !u2.loi && !u2.coKhung && !u2.baoCaoTuongDoi && u2.baoCaoNhacTam && u2.nhanChuaVao === 1,
  JSON.stringify({ loi: u2.loi, coKhung: u2.coKhung, tuongDoi: u2.baoCaoTuongDoi, nhacTam: u2.baoCaoNhacTam, nhan: u2.nhanChuaVao }));

// ── UA-3: kết quả ui kiểu cũ (ghi thẳng evidence/ của hồ sơ) → không gọi bước chép, đường tương đối như cũ, có nhãn ─────
const u3 = await chay(undefined, { uiCu: true });
check('UA-3 kết quả ui không nhắc chỗ tạm → 0 lời gọi chép, báo cáo mang evidence/E1-step1.png tương đối, nhãn «ghi thẳng vào hồ sơ»',
  !u3.loi && u3.soChep === 0 && u3.baoCaoTuongDoi && u3.nhanGhiThang === 1 && u3.nhanChuaVao === 0,
  JSON.stringify({ loi: u3.loi, soChep: u3.soChep, tuongDoi: u3.baoCaoTuongDoi, nhan: [u3.nhanGhiThang, u3.nhanChuaVao] }));

// ── UA-4: hai eval ui cùng lượt, chép lệch một phần ở eval thứ hai → chỉ eval thứ nhất đổi sang evidence/ ───────────
const u4 = await chay(undefined, { uiIds: ['E1', 'E2'], boDau: ['E2-network.txt'] });
const u4ok = r => !r.loi && r.cuaSoIm && r.baoCaoTuongDoi && !r.tp.includes('"screenshotPath":"evidence/E2-step1.png"')
  && r.tp.includes(r.khungTam.E2 || '\u0000') && r.nhanChuaVao === 1;
check('UA-4 hai eval ui, chép E2-network.txt lệch → E1 sang evidence/, E2 giữ đường chỗ tạm kèm đúng một nhãn «khung chưa vào»',
  u4ok(u4), JSON.stringify({ loi: u4.loi, im: u4.cuaSoIm, e1: u4.baoCaoTuongDoi, e2Tam: u4.tp.includes(u4.khungTam.E2 || '\u0000'), nhan: u4.nhanChuaVao }));

// ── UA-5: ba nhóm lệnh máy (song song · bộ test tuần tự · chạy riêng), mỗi lệnh treo tới sau khi ui ghi ─────────────
const u5 = await chay(undefined, { nhieuNhom: true });
check('UA-5 ba nhóm lệnh máy: bước chép chỉ được gọi khi cả ba lệnh đã xong, cửa sổ `_acceptance/` đứng yên, khung vào evidence/',
  !u5.loi && u5.chepSauMay && u5.cuaSoIm && u5.coKhung, JSON.stringify({ loi: u5.loi, lucChep: u5.mayLucChep, im: u5.cuaSoIm, coKhung: u5.coKhung }));

// ── Chiều đỏ trên bản sao trong bộ nhớ ───────────────────────────────────────
const motDong = (kim) => { const d = SRC.split('\n').filter(x => x.includes(kim)); return d.length === 1 && soLan(SRC, kim) === 1 ? d[0] : null; };
{
  // UA-1-do-a: chỗ tạm trỏ lại evidence/ của hồ sơ (hành vi trước bản sửa) → cửa sổ lệnh máy thấy `_acceptance/` đổi.
  const dong = motDong('<<<UI-ANH-TAM-KIM>>>');
  const ok = !!dong && /^const UI_TAM = /.test(dong);
  const r = ok ? await chay(SRC.replace(dong, 'const UI_TAM = EVD')) : null;
  check('UA-1-do-a bản sao cho người chấm ui ghi thẳng vào evidence/ → phép chụp `_acceptance/` thấy đổi (đỏ)',
    ok && r && r.truoc !== null && r.cuaSoIm === false, `kim=${ok} ${r && JSON.stringify({ im: r.cuaSoIm })}`);
}
{
  // UA-1-do-b: bỏ bước chép → khung không có mặt trong evidence/.
  const dong = motDong('<<<UI-CHEP-SAU-MAY-KIM>>>');
  const mutant = dong ? SRC.replace(dong, dong.replace(/if \(/, 'if (false && ')) : SRC;
  const r = dong && mutant !== SRC ? await chay(mutant) : null;
  check('UA-1-do-b bản sao bỏ bước chép → evidence/E1-step1.png vắng (đỏ)',
    !!dong && r && r.coKhung === false && r.baoCaoTuongDoi === false, `kim=${!!dong} ${r && JSON.stringify({ coKhung: r.coKhung })}`);
}
{
  // UA-4-do: «một tên khớp là đủ» thay «mọi tên khớp» → E2 chép lệch vẫn khai evidence/E2-step1.png.
  const dong = motDong('<<<UI-CHEP-DU-KIM>>>');
  const mutant = dong ? SRC.replace(dong, dong.replace('ten.every(', 'ten.some(')) : SRC;
  const r = dong && mutant !== SRC ? await chay(mutant, { uiIds: ['E1', 'E2'], boDau: ['E2-network.txt'] }) : null;
  check('UA-4-do bản sao «một tệp khớp là đủ» → báo cáo khai evidence/E2-step1.png dù E2 chép lệch (đỏ)',
    !!dong && r && !u4ok(r) && r.tp.includes('"screenshotPath":"evidence/E2-step1.png"'), `kim=${!!dong}`);
}
{
  // UA-5-do: nhóm chạy riêng không được chờ → bước chép chạy khi lệnh máy cuối còn treo.
  const dong = motDong('<<<CHAY-RIENG-CHO-KIM>>>');
  const mutant = dong ? SRC.replace(dong, dong.replace('rr.push(await ', 'rr.push(')) : SRC;
  const r = dong && mutant !== SRC ? await chay(mutant, { nhieuNhom: true }) : null;
  check('UA-5-do bản sao không chờ nhóm chạy riêng → bước chép gọi khi còn lệnh máy treo (đỏ)',
    !!dong && r && r.mayLucChep && r.mayLucChep.xong < 3, `kim=${!!dong} ${r && JSON.stringify(r.mayLucChep)}`);
}
{
  // UA-3-do: gỡ điều kiện «kết quả nhắc chỗ tạm» → bước chép bị gọi ở lượt kiểu cũ.
  const dong = motDong('<<<UI-CHEP-SAU-MAY-KIM>>>');
  const mutant = dong ? SRC.replace(dong, dong.replace(/if \(/, 'if (true || ')) : SRC;
  const r = dong && mutant !== SRC ? await chay(mutant, { uiCu: true }) : null;
  check('UA-3-do bản sao gỡ điều kiện nhắc chỗ tạm → lượt kiểu cũ gọi bước chép (đỏ)',
    !!dong && r && r.soChep === 1, `kim=${!!dong} ${r && r.soChep}`);
}

summary('ui-anh-ngoai-ho-so');
