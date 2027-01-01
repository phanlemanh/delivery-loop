#!/usr/bin/env node
// pr-san-sang.mjs — PR sẵn sàng NGAY lúc trình thẻ Cổng Bằng chứng (hồ sơ ky-den-gop, hạng H; đề xuất 5 của hạt giống
// https://github.com/phanlemanh/acceptance-gate-kit/blob/0fe48c145d7ff6d230a736b1852dfbe3ecc0295b/docs/plans/2026-10-11-hat-giong-northstar-tu-dot-crm-sau-14-10.md, «PR nháp tới lúc trình Cổng 2»).
//
// Vì sao tồn tại: CI của PR chạy SAU chữ ký thì người ký xong vẫn chờ CI rồi mới gộp được — đoạn ký → gộp không có
// thước, không có chủ máy (một kho tiêu thụ 19–23/10: PR mở → gộp trung vị 8,3 giờ). Lệnh này đẩy nhánh và chuyển PR sang sẵn sàng
// (mở nháp trước nếu chưa có) để CI chạy trong lúc người đọc thẻ; commit chữ ký Cổng 2 sau đó chỉ đổi tệp hồ sơ.
//
//   node pr-san-sang.mjs --root <kho> --slug <slug> [--base <nhánh>] [--ag-root <acceptance-gate>] [--chi-xet]
//
// Điều kiện (thiếu → thoát 2, không đẩy gì): hợp đồng ở `verified`; báo cáo bằng chứng verdict PASS hoặc
// PENDING-JUDGMENT; giữa `verified_commit` và HEAD không tệp VẬT nào đổi — «vật» theo vị từ chung
// `lib/vat-doi-sau-pin.mjs` (hồ sơ bang-chung-cu-theo-dau-vao, vấn đề #10): trừ vật hồ sơ, trừ `t1_skip_globs` theo luật
// `case` của lưới trước-gộp, và — kho khai `risk_tiers.stale_scope: paths` — trừ tệp ngoài `paths` của mọi eval;
// không đứng trên nhánh chính. Bộ máy acceptance-gate nạp từ `--ag-root` (kit tự host) hay `resolve-plugin.mjs`;
// không nạp được → luật cũ (chỉ trừ `_acceptance/`), chặt hơn chứ không lỏng hơn, kèm một dòng nói vì sao.
//
// `--chi-xet` (bước «Staleness guard» của SKILL feature-loop): chỉ trả lời «bằng chứng còn mới không?» — không đòi
// `verified`, không đẩy, không gọi gh. Thoát 0 «bằng chứng còn mới» · 2 «bằng chứng cũ: <tệp, …>» (danh sách ấy là
// `deltaFiles` của round delta) · 4 báo cáo chưa ghim `verified_commit`. `feature_loop.ship_default` khác `pr` (merge · branch · ask) → chỉ đẩy nhánh, không mở
// PR — lối ship của kho vẫn do S5 quyết. Hạ tầng hỏng (không remote, gh không có hay chưa đăng nhập) → thoát 3, một
// dòng; bước này không phải cổng nên vòng đi tiếp tới thẻ. PR đã sẵn sàng → không làm gì thêm (chạy lại được).
//
// exit 0 = đã sẵn sàng (hoặc đã đẩy, với ship_default khác pr) · 2 = chưa đủ điều kiện · 3 = hạ tầng · 4 = chưa ghim
// (chỉ --chi-xet) · 64 = usage.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { vatDoiSauPin, staleScopeOf, GIT_TEN_THAT } from './lib/vat-doi-sau-pin.mjs';
import { napKhoaMacDinh, CAU_KMD_CU } from './lib/lan-khoa.mjs';
import { khoaBat, truocKhiDay } from './truoc-khi-day.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const AG_CAN = ['lib/evidence-core.cjs', 'lib/eval-yaml.cjs'];

const PASS_FAMILY = new Set(['PASS', 'PENDING-JUDGMENT']);
const frontmatter = (t, k) => new RegExp(`^${k}:[ \\t]*(\\S*)`, 'm').exec(/^---\n([\s\S]*?)\n---/.exec(t)?.[1] ?? '')?.[1] ?? '';
const feature = (t) => /^feature:[ \t]*(.+)$/m.exec(/^---\n([\s\S]*?)\n---/.exec(t)?.[1] ?? '')?.[1]?.trim() ?? '';

// Đọc theo dòng đúng `feature_loop.ship_default` — không nạp bộ đọc YAML (cùng cách docKhoaGoiDot của dieu-phoi).
export function shipDefault(root) {
  let t = '';
  try {
    t = fs.readFileSync(path.join(root, '_acceptance', 'config.yaml'), 'utf8');
  } catch {
    return 'pr';
  }
  const dong = t.split('\n');
  const i = dong.findIndex((d) => /^feature_loop:\s*(#.*)?$/.test(d));
  if (i < 0) return 'pr';
  for (let j = i + 1; j < dong.length && !/^\S/.test(dong[j]); j++) {
    const m = /^\s+ship_default:\s*["']?([\w-]+)/.exec(dong[j]);
    if (m) return m[1];
  }
  return 'pr';
}

// Bộ máy acceptance-gate cho vị từ (resolveConfigList · staleByPaths · dungCayPaths). Cùng hai lối của repin-lane.
export function napCore({ agRoot = null, hereDir = HERE } = {}) {
  let goc = agRoot;
  if (!goc) {
    try {
      const out = execFileSync(process.execPath, [path.join(hereDir, 'resolve-plugin.mjs'), '--plugin', 'acceptance-gate', ...AG_CAN.flatMap((r) => ['--require', r])], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      goc = out.trim().split('\n').pop();
    } catch (e) {
      return { core: null, loi: `resolve-plugin: ${String(e.stderr || e.message).trim().split('\n')[0]}` };
    }
  }
  const f = path.join(goc, 'lib', 'evidence-core.cjs');
  if (!fs.existsSync(f)) return { core: null, loi: `${goc} không có lib/evidence-core.cjs` };
  try {
    const core = createRequire(import.meta.url)(f);
    // risk_tiers.stale_scope đọc qua lib/khoa-mac-dinh.cjs của cùng bộ máy (hồ sơ luot-cham-chi-sinh-khi-vat-doi).
    return { core, kmd: napKhoaMacDinh(goc, core), loi: null };
  } catch (e) {
    return { core: null, loi: String(e.message).split('\n')[0] };
  }
}

function docCauHinh(root) {
  try {
    return fs.readFileSync(path.join(root, '_acceptance', 'config.yaml'), 'utf8');
  } catch {
    return null;
  }
}

// Tệp vật đổi giữa pin và HEAD, theo vị từ chung; bộ máy vắng → luật cũ. kmd vắng (core do bên gọi tiêm) → đọc
// stale_scope như trước vòng.
function vatDoi({ root, slug, vc, git, core, kmd: kmdVao = null, bao }) {
  let doi;
  try {
    doi = git(...GIT_TEN_THAT, 'diff', '--name-only', vc, 'HEAD').split('\n').filter(Boolean);
  } catch {
    throw new Loi(2, `pr-san-sang: không so được verified_commit ${vc.slice(0, 8)} với HEAD`);
  }
  if (!core) return doi.filter((f) => !f.startsWith('_acceptance/'));
  let evalsText = null;
  try {
    evalsText = fs.readFileSync(path.join(root, '_acceptance', slug, 'evals.yaml'), 'utf8');
  } catch {
    evalsText = null;
  }
  const cay = () => core.dungCayPaths(git('ls-files', '-z').split('\0').filter(Boolean));
  const prefix = git('rev-parse', '--show-prefix');
  const configText = docCauHinh(root);
  const kmd = kmdVao || napKhoaMacDinh(null, core);
  const r = vatDoiSauPin({ doi, configText, evalsText, prefix, cay: staleScopeOf(configText, kmd) === 'paths' ? cay() : null, core, kmd });
  if (r.loc && r.loc.apply && r.loc.skipped.length) bao(`pr-san-sang: bỏ qua theo paths: ${r.loc.skipped.length} tệp — ${r.loc.skipped.slice(0, 10).join(', ')}`);
  if (r.loc && !r.loc.apply) bao(`pr-san-sang: bộ lọc paths không áp (${r.loc.reason}) — giữ luật cũ`);
  return r.giu;
}

export class Loi extends Error {
  constructor(ma, msg) {
    super(msg);
    this.ma = ma;
  }
}

// Lưới trước khi đẩy (hồ sơ premerge-nhu-ci-truoc-khi-mo-pr): kho bật `feature_loop.pre_push_premerge` thì chạy lưới
// trước-gộp trên cây gộp ngay trước MỖI lần đẩy của lệnh này; khối tránh được → thoát 2, không đẩy, không gọi gh. Kho không
// bật → không làm gì (đường cũ từng byte).
function luoiTruocKhiDay(root, agRoot, bao) {
  if (!khoaBat(root)) return;
  const kq = truocKhiDay({ root, agRoot: agRoot ?? undefined });
  if (kq.ket_qua === 'chan') throw new Loi(2, kq.chu);
  if (kq.chu) bao(kq.chu);
}

export function prSanSang({ root, slug, base = null, chay, core = undefined, agRoot = null, chiXet = false, cuoiS3 = false, bao = (d) => process.stderr.write(`${d}\n`) }) {
  const ws = path.join(root, '_acceptance', slug);
  const doc = (f) => {
    try {
      return fs.readFileSync(path.join(ws, f), 'utf8');
    } catch {
      throw new Loi(2, `pr-san-sang: thiếu _acceptance/${slug}/${f}`);
    }
  };
  const hd = doc('contract.md');
  const st = frontmatter(hd, 'status');
  if (cuoiS3) return dayCuoiS3({ root, slug, base, chay, hd, agRoot, bao });
  if (!chiXet) {
    if (st !== 'verified') throw new Loi(2, `pr-san-sang: hợp đồng ở «${st || '?'}», cần verified — bước này chạy lúc trình thẻ Cổng Bằng chứng`);
  }
  const bc = doc('evidence-report.md');
  const verdict = frontmatter(bc, 'verdict');
  if (!chiXet && !PASS_FAMILY.has(verdict)) throw new Loi(2, `pr-san-sang: verdict «${verdict || '?'}» — chỉ PASS hay PENDING-JUDGMENT mới trình thẻ`);
  const git = (...a) => chay('git', a).trim();
  const vc = frontmatter(bc, 'verified_commit');
  if (chiXet && !vc) throw new Loi(4, 'pr-san-sang: evidence-report.md chưa ghim verified_commit — khuyên chấm lại');
  if (vc) {
    // Bộ máy nạp LƯỜI — chỉ khi thật sự xét bằng chứng cũ, nên các lối dừng sớm ở trên không đổi đầu ra.
    let c = core;
    let kmd = null;
    if (c === undefined) {
      const n = napCore({ agRoot });
      c = n.core;
      kmd = n.kmd || null;
      if (!c) bao(`pr-san-sang: không nạp được bộ máy acceptance-gate — giữ luật cũ (${n.loi})`);
      else if (kmd && kmd.cu) bao(`pr-san-sang: cảnh báo: ${CAU_KMD_CU}`);
    }
    const ngoai = vatDoi({ root, slug, vc, git, core: c, kmd, bao });
    if (chiXet) {
      if (!ngoai.length) return { moi: true, doi: [], dong: `pr-san-sang: bằng chứng còn mới — 0 tệp vật đổi so verified_commit ${vc.slice(0, 7)}` };
      throw new Loi(2, `pr-san-sang: bằng chứng cũ: ${ngoai.join(', ')}`);
    }
    if (ngoai.length) throw new Loi(2, `pr-san-sang: vật đổi sau lượt chấm (${ngoai.slice(0, 3).join(', ')}) — bằng chứng cũ, không mở PR`);
  }
  const nhanh = git('rev-parse', '--abbrev-ref', 'HEAD');
  const sha = git('rev-parse', 'HEAD');
  if (nhanh === 'HEAD') throw new Loi(2, 'pr-san-sang: HEAD tách rời — không có nhánh để đẩy');
  if (base && nhanh === base) throw new Loi(2, `pr-san-sang: đang đứng trên nhánh chính ${base}`);
  const sd = shipDefault(root);
  luoiTruocKhiDay(root, agRoot, bao);
  try {
    git('push', '-q', '-u', 'origin', 'HEAD');
  } catch (e) {
    throw new Loi(3, `pr-san-sang: không đẩy được ${nhanh} (${String(e.stderr ?? e.message).split('\n')[0]}) — vòng đi tiếp tới thẻ; S5 đẩy lại`);
  }
  if (sd !== 'pr') return { nhanh, sha, pr: null, dong: `pr-san-sang: đã đẩy ${nhanh} @${sha.slice(0, 7)} — ship_default ${sd}, không mở PR` };
  const gh = (...a) => {
    try {
      return chay('gh', a).trim();
    } catch (e) {
      throw new Loi(3, `pr-san-sang: gh ${a.slice(0, 2).join(' ')} lỗi (${String(e.stderr ?? e.message).split('\n')[0]}) — nhánh đã đẩy; S5 mở PR`);
    }
  };
  let pr = null;
  try {
    pr = JSON.parse(chay('gh', ['pr', 'view', nhanh, '--json', 'number,isDraft,state,url']));
  } catch {
    pr = null;
  }
  if (pr && pr.state !== 'OPEN') pr = null;
  let moi = false;
  if (!pr) {
    const tieuDe = `${slug}: ${feature(hd)}`.slice(0, 120);
    const than = `Hồ sơ \`_acceptance/${slug}/\` đã qua lượt chấm (verdict ${verdict}); thẻ Cổng Bằng chứng đang chờ người đọc. PR mở sẵn sàng ngay lúc trình thẻ để CI chạy trong lúc đọc — chữ ký Cổng 2 sẽ là một commit chỉ đổi tệp hồ sơ.`;
    gh('pr', 'create', '--draft', '--head', nhanh, ...(base ? ['--base', base] : []), '--title', tieuDe, '--body', than);
    pr = JSON.parse(gh('pr', 'view', nhanh, '--json', 'number,isDraft,state,url'));
    moi = true;
  }
  if (pr.isDraft) gh('pr', 'ready', String(pr.number));
  return { nhanh, sha, pr: pr.number, dong: `pr-san-sang: PR #${pr.number} sẵn sàng${moi ? ' (mới mở)' : ''} @${sha.slice(0, 7)} — CI chạy trong lúc người đọc thẻ; chữ ký sau đó chỉ đổi tệp hồ sơ` };
}

// ── --cuoi-s3 (bo-test-doc-tu-ci): kho đọc bộ test từ CI cần CI chạy SONG SONG với lượt chấm, nên nhánh được đẩy ngay
// cuối S3 và — nhánh chưa có PR — một PR NHÁP được mở (chủ kho chọn nháp ở Cổng Phạm vi: không lộ PR sẵn sàng cho người
// duyệt và bot qua các lượt REJECT). Không đòi verified, không đổi trạng thái nháp: bước PR sẵn sàng ở Cổng 2 giữ như cũ.
function dayCuoiS3({ root, slug, base, chay, hd, agRoot = null, bao = (d) => process.stderr.write(`${d}\n`) }) {
  const git = (...a) => chay('git', a).trim();
  const nhanh = git('rev-parse', '--abbrev-ref', 'HEAD');
  const sha = git('rev-parse', 'HEAD');
  if (nhanh === 'HEAD') throw new Loi(2, 'pr-san-sang: HEAD tách rời — không có nhánh để đẩy');
  if (base && nhanh === base) throw new Loi(2, `pr-san-sang: đang đứng trên nhánh chính ${base}`);
  luoiTruocKhiDay(root, agRoot, bao);
  try {
    git('push', '-q', '-u', 'origin', 'HEAD');
  } catch (e) {
    throw new Loi(3, `pr-san-sang: không đẩy được ${nhanh} (${String(e.stderr ?? e.message).split('\n')[0]}) — CI sẽ không chạy trên commit này; sửa rồi chạy lại trước lượt chấm`);
  }
  if (shipDefault(root) !== 'pr') return { nhanh, sha, pr: null, dong: `pr-san-sang: đã đẩy ${nhanh} @${sha.slice(0, 7)} cuối S3 — ship_default không phải pr, không mở PR` };
  let pr = null;
  try {
    pr = JSON.parse(chay('gh', ['pr', 'view', nhanh, '--json', 'number,isDraft,state,url']));
  } catch {
    pr = null;
  }
  if (pr && pr.state !== 'OPEN') pr = null;
  if (pr) return { nhanh, sha, pr: pr.number, dong: `pr-san-sang: đã đẩy ${nhanh} @${sha.slice(0, 7)} lên PR #${pr.number}${pr.isDraft ? ' (nháp)' : ''} — CI chạy song song với lượt chấm` };
  const tieuDe = `${slug}: ${feature(hd)}`.slice(0, 120);
  const than = `Hồ sơ \`_acceptance/${slug}/\` vừa xong bước code. PR nháp mở cuối S3 để CI chạy bộ test song song với lượt chấm (kho khai \`feature_loop.suites_from_ci\`); thẻ Cổng Bằng chứng chuyển PR sang sẵn sàng.`;
  try {
    chay('gh', ['pr', 'create', '--draft', '--head', nhanh, ...(base ? ['--base', base] : []), '--title', tieuDe, '--body', than]);
    pr = JSON.parse(chay('gh', ['pr', 'view', nhanh, '--json', 'number,isDraft,state,url']));
  } catch (e) {
    throw new Loi(3, `pr-san-sang: gh pr create lỗi (${String(e.stderr ?? e.message).split('\n')[0]}) — nhánh đã đẩy; mở PR nháp rồi chấm`);
  }
  return { nhanh, sha, pr: pr.number, dong: `pr-san-sang: đã đẩy ${nhanh} @${sha.slice(0, 7)} và mở PR nháp #${pr.number} — CI chạy song song với lượt chấm` };
}

function doiSo(argv) {
  const co = {};
  for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) co[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
  return co;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1])) {
  const co = doiSo(process.argv.slice(2));
  if (typeof co.slug !== 'string') {
    process.stderr.write('dùng: pr-san-sang.mjs --root <kho> --slug <slug> [--base <nhánh>] [--ag-root <acceptance-gate>] [--chi-xet | --cuoi-s3]\n');
    process.exit(64);
  }
  const root = path.resolve(typeof co.root === 'string' ? co.root : '.');
  const chay = (cmd, args) => execFileSync(cmd, args, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'], timeout: 120_000 });
  try {
    const agRoot = typeof co['ag-root'] === 'string' ? path.resolve(co['ag-root']) : null;
    process.stdout.write(`${prSanSang({ root, slug: co.slug, base: typeof co.base === 'string' ? co.base : null, chay, agRoot, chiXet: co['chi-xet'] === true, cuoiS3: co['cuoi-s3'] === true }).dong}\n`);
  } catch (e) {
    process.stderr.write(`${e.message}\n`);
    process.exit(e instanceof Loi ? e.ma : 3);
  }
}
