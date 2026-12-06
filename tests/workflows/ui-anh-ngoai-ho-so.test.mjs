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
// chứng dương của phép chụp); (2) bỏ bước chép → khung hình không có trong `evidence/`.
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

async function chay(src, { chepChet = false } = {}) {
  const goc = mkdtempSync(path.join(tmpdir(), 'ui-anh-'));
  const ev = path.join(goc, '_acceptance', SLUG, 'evidence');
  mkdirSync(ev, { recursive: true });
  writeFileSync(path.join(goc, '_acceptance', SLUG, 'contract.md'), 'x\n');
  let uiXong; const uiDaGhi = new Promise(r => { uiXong = r; });
  const do_ = { truoc: null, sau: null, khungTam: null, lenhChep: '' };
  const args = {
    slug: SLUG, round: 1, riskTier: 'T2',
    evals: [
      { id: 'E1', criterion: 'AC-1', executor: 'ui-check', ref: 'config:executors.ui.web', steps: ['mo trang', 'chup man'], expected: 'thay bang', evidence_required: ['screenshot'] },
      { id: 'E2', criterion: 'AC-2', executor: 'test', cmd: 'make e2e', ref: 'config:executors.test.e2e', expected: 'pass' },
    ],
    suiteCommands: [], diffBase: 'main', repoRoot: goc,
    personasPath: '/refs/judge-personas.md', templatePath: '/refs/evidence-report-template.md',
    invokedAt: '2026-12-07T10:00:00Z',
  };
  const traLoi = async (call) => {
    const l = call.label;
    if (l.startsWith('machine:')) {
      do_.truoc = chup(goc);
      await uiDaGhi; // lệnh máy chỉ xong SAU khi người chấm ui đã ghi — lần ghi nằm trọn trong cửa sổ
      do_.sau = chup(goc);
      return { exitCode: 0, outputTail: 'green\n__EXIT=0', runId: '', cannotRun: false };
    }
    if (l.startsWith('ui:')) {
      const p1 = duongKhung(call.prompt, 'E1', 'step1.png'), pn = duongKhung(call.prompt, 'E1', 'network.txt');
      do_.khungTam = p1;
      // Lệnh dựng chỗ tạm mà đề bài bảo chạy nguyên văn — rút từ đề bài và chạy thật, như tác tử làm.
      const tao = String(call.prompt).match(/TRUOC khi luu, chay nguyen van `([^`]+)`/);
      // Lệnh dựng lỗi không được treo ca: cửa sổ lệnh máy luôn được mở lại (finally), kết luận rút từ phép chụp.
      try {
        if (tao) { try { execFileSync('bash', ['-c', tao[1]], { stdio: 'ignore' }); } catch { /* bản sao đột biến */ } }
        if (p1) { mkdirSync(path.dirname(p1), { recursive: true }); writeFileSync(p1, KHUNG); }
        if (pn) { mkdirSync(path.dirname(pn), { recursive: true }); writeFileSync(pn, 'GET / 200\n'); }
      } finally { uiXong(); }
      return { exitCode: 0, outputTail: `asserted\nframes: ${p1}`, runId: '', cannotRun: false, screenshotPath: p1, observed: 'thay bang so lieu dung nhu expected', networkObserved: 'clean' };
    }
    if (l.startsWith('chep-anh:')) {
      do_.lenhChep = lenhChep(call.prompt);
      if (chepChet) return null;
      const dauRa = do_.lenhChep ? execFileSync('bash', ['-c', do_.lenhChep], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }) : '';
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
    const { calls } = await runWorkflow(WF, args, traLoi, src);
    const tong = calls.find(c => c.label === 'synthesize:report');
    const chepCall = calls.find(c => c.label.startsWith('chep-anh:'));
    return {
      ...do_,
      cuaSoIm: do_.truoc !== null && do_.truoc === do_.sau,
      tamNgoaiHoSo: !!do_.khungTam && !do_.khungTam.includes(`${path.sep}_acceptance${path.sep}`),
      coKhung: existsSync(path.join(ev, 'E1-step1.png')) && readFileSync(path.join(ev, 'E1-step1.png'), 'utf8') === KHUNG,
      coMang: existsSync(path.join(ev, 'E1-network.txt')),
      baoCaoTuongDoi: !!tong && tong.prompt.includes('"screenshotPath":"evidence/E1-step1.png"'),
      baoCaoNhacTam: !!tong && !!do_.khungTam && tong.prompt.includes(do_.khungTam),
      chepSauMay: !!chepCall && calls.indexOf(chepCall) > calls.findIndex(c => c.label.startsWith('machine:')),
      chepLoai: chepCall ? chepCall.opts.agentType : null,
      boQuaGit: existsSync(path.join(goc, '.acceptance-runs', '.gitignore')),
    };
  } finally { rmSync(goc, { recursive: true, force: true }); }
}

// ── UA-1: cửa sổ lệnh máy thấy `_acceptance/` đứng yên; sau lượt khung hình nằm ở `evidence/` đúng tên ─────────────
const u1 = await chay();
check('UA-1 người chấm ui lưu khung ngoài hồ sơ — `_acceptance/` không đổi trong cửa sổ lệnh máy',
  u1.tamNgoaiHoSo && u1.cuaSoIm, `tam=${u1.khungTam} im=${u1.cuaSoIm}`);
check('UA-1 sau lượt: evidence/E1-step1.png và E1-network.txt có mặt, nội dung đúng khung đã chụp',
  u1.coKhung && u1.coMang, JSON.stringify({ coKhung: u1.coKhung, coMang: u1.coMang }));
check('UA-1 báo cáo mang đường tương đối evidence/E1-step1.png, không nhắc chỗ tạm',
  u1.baoCaoTuongDoi && !u1.baoCaoNhacTam, JSON.stringify({ tuongDoi: u1.baoCaoTuongDoi, nhacTam: u1.baoCaoNhacTam }));
check('UA-1 bước chép chạy sau lệnh máy, tác tử cham-lenh, chỗ tạm tự bỏ khỏi git',
  u1.chepSauMay && u1.chepLoai === 'feature-loop:cham-lenh' && u1.boQuaGit, JSON.stringify({ sau: u1.chepSauMay, loai: u1.chepLoai, git: u1.boQuaGit }));

// ── UA-2: bước chép chết → không vỡ lượt, báo cáo giữ đường thật (chỗ tạm), không khai evidence/ ảo ──────────────────
const u2 = await chay(undefined, { chepChet: true });
check('UA-2 tác tử chép chết → khung không vào evidence/, báo cáo giữ đường chỗ tạm (không khai evidence/… ảo)',
  !u2.coKhung && !u2.baoCaoTuongDoi && u2.baoCaoNhacTam, JSON.stringify({ coKhung: u2.coKhung, tuongDoi: u2.baoCaoTuongDoi, nhacTam: u2.baoCaoNhacTam }));

// ── Chiều đỏ trên bản sao trong bộ nhớ ───────────────────────────────────────
const soLan = (hay, kim) => hay.split(kim).length - 1;
{
  // UA-1-do-a: chỗ tạm trỏ lại evidence/ của hồ sơ (hành vi trước bản sửa) → cửa sổ lệnh máy thấy `_acceptance/` đổi.
  const KIM = '<<<UI-ANH-TAM-KIM>>>';
  const dong = SRC.split('\n').find(d => d.includes(KIM));
  const ok = dong !== undefined && soLan(SRC, KIM) === 1 && /^const UI_TAM = /.test(dong);
  const r = ok ? await chay(SRC.replace(dong, 'const UI_TAM = EVD')) : null;
  check('UA-1-do-a bản sao cho người chấm ui ghi thẳng vào evidence/ → phép chụp `_acceptance/` thấy đổi (đỏ)',
    ok && r && r.truoc !== null && r.cuaSoIm === false, `kim=${ok} ${r && JSON.stringify({ im: r.cuaSoIm })}`);
}
{
  // UA-1-do-b: bỏ bước chép → khung không có mặt trong evidence/.
  const KIM = '<<<UI-CHEP-SAU-MAY-KIM>>>';
  const dong = SRC.split('\n').find(d => d.includes(KIM));
  const ok = dong !== undefined && soLan(SRC, KIM) === 1;
  const mutant = ok ? SRC.replace(dong, dong.replace(/if \(/, 'if (false && ')) : SRC;
  const r = ok && mutant !== SRC ? await chay(mutant) : null;
  check('UA-1-do-b bản sao bỏ bước chép → evidence/E1-step1.png vắng (đỏ)',
    ok && r && r.coKhung === false && r.baoCaoTuongDoi === false, `kim=${ok} ${r && JSON.stringify({ coKhung: r.coKhung })}`);
}

summary('ui-anh-ngoai-ho-so');
