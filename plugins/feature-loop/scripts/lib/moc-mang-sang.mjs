// moc-mang-sang.mjs — MỘT bộ chọn «lần chấm dùng được» và mốc mang sang do máy tính (hồ sơ
// luot-cham-chi-sinh-khi-vat-doi, mảnh M1).
//
// Hai bên cùng gọi bộ chọn này: nguồn mang sang của `carry-plan.mjs` (nguonLanCham) và mốc mang sang của `s4-args.mjs`.
// Một bộ chọn, không hai luật trôi khỏi nhau. Trước vòng, mốc là lời khai của tác tử (`--carry-anchor`): hồ sơ 18d giữ mốc
// lượt 4 suốt lượt 6–8 và không eval nào mang sang ở chín lần chấm.
//
// Hàm thuần: mọi sự thật về cây (tổ tiên) do bên gọi đưa vào qua `laToTien`; nhãn «cây đổi trong lượt chấm» và «thước lệch»
// đọc qua `lib/nhan-canh-gay.cjs` của acceptance-gate (bên gọi truyền mô-đun vào `nhan`) — không chép luật khớp lượt.
//
// Export:
//   phanLanCham(lines, nhan)   → { dung: [dòng round-tally], bo: [{ dong, lyDo: 'cay-doi'|'thuoc-lech' }] }
//   lanChamDungDuoc(lines, nhan) → phanLanCham(...).dung
//   mocMangSang({ lines, round, laToTien, nhan })
//     → { sha, round, nguon: 'run-log'|'repin', runId?, bo } | { sha: null, lyDo: 'khong-sha'|'khong-lan'|'khong-to-tien', moc?, bo }
//   chonMoc({ khai, may, laToTien }) → { sha, dongBao: string|null, nguon: 'may'|'khai' }
const SHA_RE = /^[0-9a-f]{7,64}$/i;
const coSha = (o) => o && typeof o.sha === 'string' && SHA_RE.test(o.sha);

function canNhan(nhan) {
  if (!nhan || typeof nhan.canhGay !== 'function') {
    throw new Error('moc-mang-sang: thiếu bộ đọc nhãn lib/nhan-canh-gay.cjs của acceptance-gate (truyền vào nhan) — KHÔNG đoán lần chấm nào dùng được');
  }
  return nhan;
}

// Một lần chấm = một dòng `round-tally` có ≥ 1 dòng eval (evalId, không kind) cùng `(round, ts)`; lần chết trước khi ghi
// dòng eval nào không phải lần chấm (luật sẵn có của nguonLanCham). Lần chấm KHÔNG dùng được khi:
//   · có dòng `cay-doi` cùng lượt và `luot_ts` bằng `ts` của nó (cây đổi trong lượt chấm — vật bị sửa giữa lúc chấm);
//   · có dòng `thuoc-lech` cùng lượt (hay lượt sau) ghi SAU nó và TRƯỚC lần chấm kế (thước đổi trong lượt chấm).
// Mỗi lần chấm hỏi `canhGay` trên đúng đoạn sổ của nó: chính dòng tổng kết · dòng `thuoc-lech` của đoạn · mọi dòng `cay-doi`
// (khớp bằng `luot_ts`, nên dòng của lần khác không chạm). verdict truyền PASS để canhGay không rẽ nhánh BLOCKED.
export function phanLanCham(lines, nhan) {
  const N = canNhan(nhan);
  const ds = (Array.isArray(lines) ? lines : []).filter((o) => o && typeof o === 'object');
  const coEval = new Set(ds.filter((l) => l.evalId && !l.kind && l.ts).map((l) => `${l.round}\u0000${l.ts}`));
  const cayDoi = ds.filter((o) => o.kind === 'cay-doi');
  const viTri = ds.map((o, i) => (o.kind === 'round-tally' ? i : -1)).filter((i) => i >= 0);
  const dung = []; const bo = [];
  viTri.forEach((i, k) => {
    const t = ds[i];
    if (typeof t.round !== 'number' || !t.ts || !coEval.has(`${t.round}\u0000${t.ts}`)) return;
    const het = k + 1 < viTri.length ? viTri[k + 1] : ds.length;
    const doan = [t, ...ds.slice(i + 1, het).filter((o) => o.kind === 'thuoc-lech'), ...cayDoi];
    const c = N.canhGay({ runLogText: doan.map((o) => JSON.stringify(o)).join('\n'), verdict: 'PASS', nguon: N.NGUON });
    if (c.trangThai === 'lech') bo.push({ dong: t, lyDo: 'thuoc-lech' });
    else if (c.trangThai === 'cay-doi') bo.push({ dong: t, lyDo: 'cay-doi' });
    else dung.push(t);
  });
  return { dung, bo };
}

export function lanChamDungDuoc(lines, nhan) { return phanLanCham(lines, nhan).dung; }

// Mốc mang sang = sha của lần chấm dùng được CUỐI có sha, lượt ≤ lượt đang sinh (lần thử lại cùng lượt thấy lần của chính
// lượt ấy; lượt mới không có dòng nào của chính nó). Dòng `kind: repin` ghi SAU lần ấy, mang sha là hậu duệ của nó và tổ
// tiên của HEAD, thì thắng (ghim lại đẩy `verified_commit` lên mà không ghi `round-tally`). Không lần nào có sha (sổ đời cũ)
// → `khong-sha`; có lần chấm mà không lần nào dùng được → `khong-lan`; mốc không phải tổ tiên của HEAD (nhánh viết lại lịch
// sử) → `khong-to-tien`: bên gọi chạy lại mọi eval, không lùi về một lần cũ hơn. `bo` = lần chấm bị bỏ đứng sau nguồn.
export function mocMangSang({ lines, round, laToTien, nhan }) {
  const ds = (Array.isArray(lines) ? lines : []).filter((o) => o && typeof o === 'object');
  const { dung, bo } = phanLanCham(ds, nhan);
  const trongLuot = dung.filter((t) => t.round <= round);
  const coShaDs = trongLuot.filter(coSha);
  const nguon = coShaDs[coShaDs.length - 1];
  const viTriNguon = nguon ? ds.indexOf(nguon) : -1;
  const boSau = bo.filter((b) => b.dong.round <= round && ds.indexOf(b.dong) > viTriNguon)
    .map((b) => ({ round: b.dong.round, ts: b.dong.ts, lyDo: b.lyDo }));
  if (!nguon) {
    // Lần dùng được mà không lần nào mang sha, hay không lần nào mang sha cả → sổ đời cũ; còn lại: mọi lần có sha đều bị bỏ.
    const coTallySha = ds.some((o) => o.kind === 'round-tally' && typeof o.round === 'number' && o.round <= round && coSha(o));
    return { sha: null, lyDo: trongLuot.length || !coTallySha ? 'khong-sha' : 'khong-lan', bo: boSau };
  }
  if (!laToTien(nguon.sha, 'HEAD')) return { sha: null, lyDo: 'khong-to-tien', moc: nguon.sha, bo: boSau };
  const repin = ds.slice(viTriNguon + 1).filter((o) => o.kind === 'repin' && coSha(o)
    && laToTien(nguon.sha, o.sha) && laToTien(o.sha, 'HEAD')).pop();
  if (repin) return { sha: repin.sha, round: nguon.round, nguon: 'repin', runId: repin.run_id, bo: boSau };
  return { sha: nguon.sha, round: nguon.round, nguon: 'run-log', bo: boSau };
}

// Lời khai `--carry-anchor` (đường đọc cũ, vẫn nhận): khai là hậu duệ của mốc máy tính và tổ tiên của HEAD (vd
// `verified_commit` sau ghim lại) → dùng lời khai, không cảnh báo. Khác thế → dùng mốc máy tính, một dòng báo. Máy không
// tính được mốc → dùng lời khai như trước vòng.
export function chonMoc({ khai, may, laToTien }) {
  if (!khai) return { sha: may && may.sha ? may.sha : null, dongBao: null, nguon: 'may' };
  if (!may || !may.sha) return { sha: khai, dongBao: null, nguon: 'khai' };
  if (laToTien(may.sha, khai) && laToTien(khai, 'HEAD')) return { sha: khai, dongBao: null, nguon: khai === may.sha ? 'may' : 'khai' };
  return { sha: may.sha, dongBao: `--carry-anchor ${khai.slice(0, 12)} khác mốc máy tính ${may.sha.slice(0, 12)} — dùng mốc máy tính`, nguon: 'may' };
}
