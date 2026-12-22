// chuoi-18d.mjs — dựng lại chuỗi chín lần chấm của hồ sơ 18d (`nhan-can-va-doi-nguoi-giu`, onehub-inventory) bằng mã, cho ca
// CM7 (AC-7) của tests/scripts/luot-cham-chi-sinh-khi-vat-doi.test.mjs. Không mang đuôi .test.mjs nên bộ chạy không gom nó.
//
// Kho mẫu do `rang/fixture.mjs` dựng (một khuôn, không khuôn thứ hai): E1 `paths: [src/a/**]`, E2 `paths: [src/b/**]`,
// E3 `paths: [_acceptance/demo/rang/**]`. Dãy verdict và dãy «vật đổi / không đổi» lấy đúng AC-7:
//   r1 REJECT · r2 REJECT · r3 REJECT · r4 PASS (vật không đổi) · r5 BLOCKED hạ tầng · r5b REJECT (vật không đổi)
//   · r6 REJECT · r7 REJECT (vật không đổi) · r8 PASS (vật không đổi).
// Bước sửa trước mỗi lần chấm (cột `sua`):
//   · `vat-b` — sửa src/b/y.js (eval đỏ E2), · `vat-a` — sửa src/a/x.js (sửa ngoài hợp đồng sau khi đạt, lớp F),
//   · `thuoc` — sửa _acceptance/demo/rang/chay.sh (thước của hồ sơ; lớp `thuoc` của phan-loai.mjs, nằm trong paths của E3),
//   · null — không commit (lần thử lại sau BLOCKED).
// Mỗi lần chấm: sinh args bằng s4-args của MỘT cây plugins, rồi ghi sổ theo khuôn bộ chấm ở CHÍNH lượt args trả về: eval
// mang sang ghi dòng `carried_from_round` + run_id gốc (như acceptance-verify.js), eval chạy ghi mã thoát theo verdict
// (REJECT: E2 mã 1 · PASS: mọi eval 0 · BLOCKED: E1 bị công cụ giết, nhãn hạ tầng `mu` — E1 chạy ở r5 ở cả hai bản vì r4→r5
// sửa src/a).
//
// Đếm (định nghĩa của AC-7):
//   luot     — số lượt khác nhau trong chín lần chấm;
//   mangSang — số lần chấm mang sang ≥ 1 eval;
//   loiRa    — số lần chấm REJECT ở lượt ≥ 3 mà lần chấm kế tiếp là lượt mới; tại đó `loiRa` của CÙNG cây (đọc sổ ngay sau
//              lần chấm ấy) phải trả khác null, không thì ghi vào `sai`.
//
// Export: DAY · chayChuoi({ plugins, khaiMoc }) · khaiMocGoc · deBai({ plugins })
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FX = await import(pathToFileURL(path.join(HERE, 'fixture.mjs')).href);
const require = createRequire(import.meta.url);

export const DAY = [
  { ten: 'r1', verdict: 'REJECT', sua: 'vat-a' },
  { ten: 'r2', verdict: 'REJECT', sua: 'vat-b' },
  { ten: 'r3', verdict: 'REJECT', sua: 'vat-b' },
  { ten: 'r4', verdict: 'PASS', sua: 'thuoc' },
  { ten: 'r5', verdict: 'BLOCKED', sua: 'vat-a' },
  { ten: 'r5b', verdict: 'REJECT', sua: null },
  { ten: 'r6', verdict: 'REJECT', sua: 'vat-b' },
  { ten: 'r7', verdict: 'REJECT', sua: 'thuoc' },
  { ten: 'r8', verdict: 'PASS', sua: 'thuoc' },
];

const TEP_SUA = { 'vat-a': 'src/a/x.js', 'vat-b': 'src/b/y.js', thuoc: '_acceptance/demo/rang/chay.sh' };
const ts = (i) => `2026-12-21T1${i}:00:00Z`;
const maThoat = (verdict) => ({
  REJECT: { E1: 0, E2: 1, E3: 0 },
  PASS: { E1: 0, E2: 0, E3: 0 },
  BLOCKED: { E1: { exit_code: null, cannot_run: true, killed_by_tool: true, reason: 'bị công cụ giết' }, E2: 0, E3: 0 },
}[verdict]);

// Lời khai mốc của bản gốc «như hồ sơ thật» (AC-7): sau lượt 4, mọi lần chấm khai sha lượt 4; tới lượt 4 khai sha lượt
// trước (lời khai đúng theo SKILL cũ — có lợi nhất cho bản gốc). `luotTruoc` = lượt của lần chấm vừa xong (null ở lần đầu),
// `shaLuot` = sha lần chấm cuối của từng lượt.
export function khaiMocGoc({ luotTruoc, shaLuot }) {
  if (luotTruoc == null) return null;
  return luotTruoc >= 4 ? shaLuot[4] : shaLuot[luotTruoc];
}

function napLoiRa(plugins) {
  const ag = path.join(plugins, 'acceptance-gate');
  return { lr: require(path.join(ag, 'scripts', 'loi-ra-tran-luot.cjs')), ncg: require(path.join(ag, 'lib', 'nhan-canh-gay.cjs')) };
}
const docSo = (dir) => fs.readFileSync(path.join(dir, '_acceptance', 'demo', 'run-log.jsonl'), 'utf8');
function loiRaSau(plugins, dir, verdict) {
  const { lr, ncg } = napLoiRa(plugins);
  const runLogText = docSo(dir);
  const cg = ncg.canhGay({ runLogText, verdict, nguon: ncg.NGUON });
  return lr.loiRa({ runLogText, verdict, approvable: verdict === 'PASS', trangThai: cg.trangThai, expectedExit: {}, evalMeta: null });
}

// Ghi một lần chấm ở lượt `round`: eval mang sang → dòng mang (run_id gốc, carried_from_round), eval chạy → mã theo verdict.
function ghiLan(k, { round, verdict, i, carried }) {
  const mang = new Map(carried.map((c) => [c.id, c]));
  const evals = Object.fromEntries(Object.entries(maThoat(verdict)).map(([id, v]) => {
    const c = mang.get(id);
    return [id, c ? { exit_code: 0, run_id: c.runId, carried_from_round: c.fromRound } : v];
  }));
  FX.ghiLuot(k.dir, { round, sha: k.git('rev-parse', 'HEAD'), verdict, ts: ts(i), evals, tally: verdict === 'BLOCKED' ? { blocked: 1 } : {} });
}

// Chạy chín lần chấm trên một kho mẫu mới bằng s4-args của cây `plugins`. khaiMoc({ luotTruoc, shaLuot }) → sha khai
// `--carry-anchor`, hoặc null (không khai). → { luot, loiRa, mangSang, lan: [{ ten, round, mang }], sai: [] }
export function chayChuoi({ plugins, khaiMoc = () => null }) {
  const k = FX.dungKhoMau();
  k.git('checkout', '-qb', 'vong');
  const lan = []; const sai = []; const shaLuot = {};
  let nThuoc = 0;
  DAY.forEach((b, i) => {
    if (b.sua) {
      const rel = TEP_SUA[b.sua];
      k.ghi(rel, b.sua === 'thuoc' ? `#!/usr/bin/env bash\necho ok ${++nThuoc}\n` : `// ${b.ten}\n`);
      k.commit(`${b.ten}: ${b.sua}`);
    }
    const truoc = lan.length ? lan[lan.length - 1].round : null;
    const moc = khaiMoc({ luotTruoc: truoc, shaLuot });
    const r = FX.sinhArgs(k.dir, moc ? ['--carry-anchor', moc] : [], { plugins });
    if (r.status !== 0 || !r.args) { sai.push(`${b.ten}: s4-args thoát ${r.status}: ${r.stderr.trim().split('\n').pop()}`); return; }
    const carried = r.args.carriedEvals || [];
    ghiLan(k, { round: r.args.round, verdict: b.verdict, i, carried });
    shaLuot[r.args.round] = k.git('rev-parse', 'HEAD');
    lan.push({ ten: b.ten, round: r.args.round, verdict: b.verdict, mang: carried.map((c) => c.id).sort(), loiRa: loiRaSau(plugins, k.dir, b.verdict) });
  });
  let loiRa = 0;
  lan.forEach((l, i) => {
    const ke = lan[i + 1];
    if (!ke || l.verdict !== 'REJECT' || l.round < 3 || ke.round === l.round) return;
    loiRa++;
    if (l.loiRa == null) sai.push(`${l.ten}: REJECT ở lượt ${l.round}, lần kế là lượt mới mà loiRa trả null`);
  });
  return {
    luot: new Set(lan.map((l) => l.round)).size, loiRa, mangSang: lan.filter((l) => l.mang.length).length,
    lan: lan.map(({ ten, round, mang }) => ({ ten, round, mang })), sai,
  };
}

// Ca đề bài (AC-7 vế cuối): sổ tám lượt REJECT (E2 đỏ), lượt 8 ở sha H; commit kế chỉ chạm thước — một dòng chú thích ở
// _acceptance/config.yaml (lớp `thuoc`, lệnh không đổi, ngoài paths của mọi eval); sinh args; ghi lần chấm lại PASS ở
// lượt args trả về; rồi hỏi loiRa. → { round, mang: [id…], khac: [id…], loiRa, sai }
export function deBai({ plugins }) {
  const k = FX.dungKhoMau();
  k.git('checkout', '-qb', 'vong');
  for (let n = 1; n <= 8; n++) {
    k.ghi('src/b/y.js', `// sua ${n}\n`); k.commit(`sua ${n}`);
    FX.ghiLuot(k.dir, { round: n, sha: k.git('rev-parse', 'HEAD'), verdict: 'REJECT', ts: `2026-12-21T0${n}:00:00Z`, evals: maThoat('REJECT') });
  }
  fs.appendFileSync(path.join(k.dir, '_acceptance', 'config.yaml'), '# chu thich cua thuoc\n'); k.commit('chi cham thuoc');
  const r = FX.sinhArgs(k.dir, [], { plugins });
  if (r.status !== 0 || !r.args) return { sai: [`de-bai: s4-args thoát ${r.status}: ${r.stderr.trim().split('\n').pop()}`] };
  const carried = r.args.carriedEvals || [];
  ghiLan(k, { round: r.args.round, verdict: 'PASS', i: 9, carried });
  return {
    round: r.args.round, mang: carried.map((c) => c.id).sort(), khac: ['E1', 'E3'],
    loiRa: loiRaSau(plugins, k.dir, 'PASS'), sai: [],
  };
}
