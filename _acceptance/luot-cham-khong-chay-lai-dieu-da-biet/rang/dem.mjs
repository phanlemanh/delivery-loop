#!/usr/bin/env node
// dem.mjs — lệnh đếm hai ngưỡng mở lại ở mục Notes của contract.md (hồ sơ luot-cham-khong-chay-lai-dieu-da-biet).
//
//   Ngưỡng 1 (suite_paths): ≥1 lượt PASS có khoá bộ test mang sang mà CI trên cùng commit đỏ đúng khoá ấy.
//     Mẫu số máy đếm được: lượt (hồ sơ, round) có dòng `round-tally` verdict PASS và ≥1 dòng `SUITE-…` mang
//     `carried_from_round` cùng round. Tử số cần CI: `--ci` hỏi `gh api …/commits/<sha>/check-runs` và liệt job đỏ của
//     commit cạnh lệnh mang sang — tên job CI không ánh xạ một-một vào khoá bộ test, nên số in ra là CẬN TRÊN («CI đỏ
//     cùng commit»), người đọc tên job để xác nhận «đúng khoá ấy». Không `--ci` thì không gọi mạng, in «chua-hoi».
//   Ngưỡng 2 (carry_inputs): ≥1 eval từng mang sang theo `carry_inputs` mà lượt ghim lại SAU đó trên cùng hồ sơ đỏ đúng
//     eval ấy. Dòng mang sang theo băm = dòng eval có `carried_from_round` VÀ `carry_inputs_hash`; «ghim lại sau đó» =
//     dòng `kind: repin` hay `repin-do` có `ts` muộn hơn, `evals_exit[<id>]` khác mã mong đợi của eval (evals.yaml).
//
// Dùng: node dem.mjs [--root <gốc kho>] [--ci]   ·   node dem.mjs --tu-kiem (ca tự kiểm trên kho giả do mã sinh).
// Thoát 0 khi đếm được (chạm ngưỡng hay không — dòng «cham nguong» nói), 2 khi dùng sai/đọc lỗi, 1 khi tự kiểm đỏ.
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..', '..');
const require_ = createRequire(import.meta.url);
const { expectedExits } = require_(path.join(KIT, 'plugins', 'acceptance-gate', 'lib', 'eval-yaml.cjs'));

const docDong = (p) => readFileSync(p, 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
function hoSo(root) {
  const goc = path.join(root, '_acceptance');
  if (!existsSync(goc)) throw new Error(`không có ${goc}`);
  return readdirSync(goc, { withFileTypes: true }).filter(d => d.isDirectory())
    .map(d => ({ slug: d.name, rl: path.join(goc, d.name, 'run-log.jsonl'), ev: path.join(goc, d.name, 'evals.yaml') }))
    .filter(h => existsSync(h.rl))
    .map(h => ({ slug: h.slug, dong: docDong(h.rl), evalsText: existsSync(h.ev) ? readFileSync(h.ev, 'utf8') : '' }));
}
const laSuite = o => typeof o.evalId === 'string' && o.evalId.startsWith('SUITE-');

export function nguong1(ds) {
  const out = [];
  for (const h of ds) {
    const tally = new Map();
    for (const o of h.dong) if (o.kind === 'round-tally' && typeof o.round === 'number') tally.set(o.round, o);
    const mang = new Map();
    for (const o of h.dong) if (!o.kind && laSuite(o) && typeof o.carried_from_round === 'number' && typeof o.round === 'number') {
      if (!mang.has(o.round)) mang.set(o.round, { sha: o.sha, lenh: [] });
      mang.get(o.round).lenh.push(o.cmd);
    }
    for (const [round, m] of mang) {
      const t = tally.get(round);
      if (t && t.verdict === 'PASS') out.push({ slug: h.slug, round, sha: t.sha || m.sha || '', lenh: m.lenh });
    }
  }
  return out;
}

export function nguong2(ds) {
  const mang = []; const do_ = [];
  for (const h of ds) {
    let mong = new Map();
    try { mong = expectedExits(h.evalsText).byId || new Map(); } catch { /* evals.yaml không đọc được → mong 0 */ }
    const theoId = new Map();
    for (const o of h.dong) if (!o.kind && typeof o.evalId === 'string' && !laSuite(o) && typeof o.carried_from_round === 'number' && typeof o.carry_inputs_hash === 'string') {
      const ts = Date.parse(o.ts);
      if (!theoId.has(o.evalId) || ts < theoId.get(o.evalId)) theoId.set(o.evalId, ts);
    }
    for (const [id, tsMang] of theoId) {
      mang.push({ slug: h.slug, id });
      const exp = Number.isInteger(mong.get(id)) ? mong.get(id) : 0;
      const ghim = h.dong.find(o => (o.kind === 'repin' || o.kind === 'repin-do') && Date.parse(o.ts) > tsMang
        && o.evals_exit && Object.hasOwn(o.evals_exit, id) && o.evals_exit[id] !== exp);
      if (ghim) do_.push({ slug: h.slug, id, run_id: ghim.run_id || ghim.lan_id || '', ma: ghim.evals_exit[id], ts: ghim.ts });
    }
  }
  return { mang, do: do_ };
}

function jobDo(root, sha) {
  try {
    const out = execFileSync('gh', ['api', `repos/{owner}/{repo}/commits/${sha}/check-runs`, '--jq', '.check_runs[] | select(.conclusion=="failure") | .name'],
      { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return out.split('\n').filter(Boolean);
  } catch (e) { return null; }
}

function inSo(root, { ci }) {
  const ds = hoSo(root);
  const n1 = nguong1(ds);
  let k1 = ci ? 0 : null;
  console.log(`dem: ${ds.length} hồ sơ có run-log.jsonl`);
  const dong1 = n1.map(x => {
    let them = '';
    if (ci) {
      const jobs = jobDo(root, x.sha);
      if (jobs === null) them = ' · CI: không hỏi được (gh) — không cộng vào số CI đỏ';
      else if (jobs.length) { k1 += 1; them = ` · CI đỏ: ${jobs.join(', ')}`; }
      else them = ' · CI: không job đỏ';
    }
    return `  ${x.slug} lượt ${x.round} ${String(x.sha).slice(0, 8)} mang: ${x.lenh.join(', ')}${them}`;
  });
  console.log(`dem nguong-1 suite_paths: luot PASS co khoa mang sang ${n1.length} · CI do cung commit ${k1 === null ? 'chua-hoi (them --ci)' : k1} · cham nguong ${!n1.length ? 'khong' : k1 === null ? 'chua-biet' : (k1 >= 1 ? 'CO — đọc tên job để xác nhận đúng khoá' : 'khong')}`);
  for (const l of dong1) console.log(l);
  const n2 = nguong2(ds);
  console.log(`dem nguong-2 carry_inputs: eval tung mang sang theo bam ${n2.mang.length} · ghim lai sau do do dung eval ${n2.do.length} · cham nguong ${n2.do.length >= 1 ? 'CO' : 'khong'}`);
  for (const x of n2.do) console.log(`  ${x.slug} ${x.id} đỏ ở làn ghim lại ${x.run_id} (mã ${x.ma}, ${x.ts})`);
}

// ── ca tự kiểm: kho giả do mã sinh, mỗi bộ đếm một ca dương + các ca phải IM ──────────────────────────────────────
function tuKiem() {
  const d = mkdtempSync(path.join(tmpdir(), 'dem-tu-kiem-'));
  const ghi = (slug, dong, evals = '') => {
    mkdirSync(path.join(d, '_acceptance', slug), { recursive: true });
    writeFileSync(path.join(d, '_acceptance', slug, 'run-log.jsonl'), dong.map(o => JSON.stringify(o)).join('\n') + '\n');
    if (evals) writeFileSync(path.join(d, '_acceptance', slug, 'evals.yaml'), evals);
  };
  const S = (round, carried) => ({ ts: `2026-12-0${round}T00:00:00Z`, sha: `s${round}`, round, evalId: 'SUITE-bo_a', run_id: `r-bo-a-${round}`, exit_code: 0, cmd: 'bo-a', ...(carried ? { carried_from_round: 1 } : {}) });
  const T = (round, verdict) => ({ ts: `2026-12-0${round}T00:00:00Z`, sha: `s${round}`, round, kind: 'round-tally', verdict });
  ghi('a', [S(1, false), T(1, 'PASS'), S(2, true), T(2, 'PASS'), S(3, true), T(3, 'REJECT'), S(4, false), T(4, 'PASS')]);
  const E = (id, ts, hash) => ({ ts, sha: 'x', round: 2, evalId: id, run_id: `r-${id}-1`, exit_code: 0, cmd: 'do', carried_from_round: 1, ...(hash ? { carry_inputs_hash: 'a'.repeat(64) } : {}) });
  const R = (ts, ee) => ({ ts, kind: 'repin', run_id: `repin-${ts}`, sha: 'y', suites_exit: [0], evals_exit: ee });
  const evals = ['schema_version: 1', 'evals:', '  - id: E7', '    executor: script', '    expected_exit: 2', ''].join('\n');
  ghi('b', [
    E('E3', '2026-12-01T00:00:00Z', true), E('E4', '2026-12-01T00:00:00Z', true), E('E5', '2026-12-05T00:00:00Z', true),
    E('E6', '2026-12-01T00:00:00Z', false), E('E7', '2026-12-01T00:00:00Z', true),
    R('2026-12-03T00:00:00Z', { E3: 1, E4: 0, E5: 1, E6: 1, E7: 2 }),
  ], evals);
  const ds = hoSo(d);
  const n1 = nguong1(ds);
  const n2 = nguong2(ds);
  rmSync(d, { recursive: true, force: true });
  const hong = [];
  // Ngưỡng 1: chỉ lượt 2 (PASS + mang sang); lượt 3 REJECT và lượt 4 không mang sang phải im.
  if (!(n1.length === 1 && n1[0].round === 2 && n1[0].lenh.join() === 'bo-a')) hong.push(`nguong-1 thấy ${JSON.stringify(n1)}, mong một lượt (a, 2)`);
  // Ngưỡng 2: mang theo băm = E3, E4, E5, E7 (E6 mang theo paths — im); đỏ sau đó = E3 (E4 xanh, E5 ghim TRƯỚC, E7 đúng mã mong 2).
  if (n2.mang.map(x => x.id).sort().join() !== 'E3,E4,E5,E7') hong.push(`nguong-2 mang ${n2.mang.map(x => x.id).join(',')}, mong E3,E4,E5,E7`);
  if (n2.do.map(x => x.id).join() !== 'E3') hong.push(`nguong-2 do ${n2.do.map(x => x.id).join(',') || '-'}, mong E3`);
  console.log(`dem tu-kiem: nguong-1 ${n1.length}/1 · nguong-2 mang ${n2.mang.length}/4 · do ${n2.do.length}/1 — ${hong.length ? 'DO' : 'dat'}`);
  for (const h of hong) console.log(`  ${h}`);
  return hong.length ? 1 : 0;
}

const argv = process.argv.slice(2);
if (argv.includes('--tu-kiem')) process.exit(tuKiem());
let root = KIT; let ci = false;
for (let i = 0; i < argv.length; i += 1) {
  if (argv[i] === '--ci') ci = true;
  else if (argv[i] === '--root' && argv[i + 1]) { root = path.resolve(argv[i + 1]); i += 1; }
  else { console.error(`dem.mjs: tham số lạ ${argv[i]} — dùng: dem.mjs [--root <gốc kho>] [--ci] | --tu-kiem`); process.exit(2); }
}
try { inSo(root, { ci }); } catch (e) { console.error(`dem.mjs: ${String(e.message || e).split('\n')[0]}`); process.exit(2); }
