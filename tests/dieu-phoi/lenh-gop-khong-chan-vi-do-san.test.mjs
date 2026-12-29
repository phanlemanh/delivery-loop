// Ca đo của hồ sơ lenh-gop-khong-chan-vi-do-san (NM7 · GD1 tha ô đỏ sẵn · GD2 lưới lối gộp nhanh). Tên ca mở đầu bằng
// mã tiêu chí («AC-1 …» đo AC-1); bảng tiêu chí → tên ca ở _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh.
// Kho thử do mã sinh trong lượt: origin trần + bản clone (git thật, ngày commit cố định nên sha lặp lại được), đợt dựng
// trong kho thử, chỉ `gh` là giả — ghi mọi lời gọi `gh` và `git`. Câu trả lời graphql giả chỉ mang bảng kiểm của đỉnh khi
// biến câu hỏi mang đúng số PR và sha 40 ký tự của đỉnh nhánh chính. Mỗi ca «-do» chạy CHÍNH hàm kiểm trên bản sao trọn
// `plugins/dispatch` bị tiêm, sau khi bản lành xanh, kiểm bước tiêm đã đổi tệp, và ghim thông điệp của đúng lỗi được tiêm.
// Bản gói gốc vòng lấy TRỌN thư mục qua `git archive` (luật bản base của kho).
await import('../thu-muc-tam.mjs').catch((e) => { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }); // tự dọn thư mục tạm; bản chép ngoài cây dùng gốc của lượt gọi
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CFG_PHAT_LICH } from './loi/mau-thu.mjs';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(DAY, '..', '..');
const GOI = path.join(KIT, 'plugins', 'dispatch');
const AG = path.join(KIT, 'plugins', 'acceptance-gate');
const BAN_GOC = '907c91df4'; // đỉnh nhánh chính lúc mở vòng — bản gói «trước vòng» của các phép so
const GS = 'local_giam_sat';
const DA_KY = ['signed', 'off'].join('-');

const canDon = [];
after(() => {
  for (const d of canDon) fs.rmSync(d, { recursive: true, force: true });
});
const tam = (tienTo = 'nm7-') => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), tienTo)));
  canDon.push(d);
  return d;
};
const NGAY = '2026-12-11T08:00:00Z';
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_') && k !== 'NODE_TEST_CONTEXT' && k !== 'DIEU_PHOI_NOW_MS'));
const ENV_GIT = { ...ENV, GIT_AUTHOR_DATE: NGAY, GIT_COMMITTER_DATE: NGAY, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
const git = (cwd, ...a) => execFileSync('git', ['-c', 'commit.gpgsign=false', ...a], { cwd, env: ENV_GIT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const ghi = (goc, tep, noi) => {
  fs.mkdirSync(path.dirname(path.join(goc, tep)), { recursive: true });
  fs.writeFileSync(path.join(goc, tep), noi);
};
const chot = (k, msg) => {
  git(k, 'add', '-A');
  git(k, 'commit', '-q', '-m', msg);
};
const nap = (gocGoi, tep) => import(`${pathToFileURL(path.join(gocGoi, 'scripts', tep)).href}?v=${Math.random()}`);
const hong = (cau) => Object.assign(new Error(cau), { stderr: `${cau}\n` });

// Bản sao TRỌN thư mục gói với các chỗ tiêm [tệp, cũ, mới]; ném khi chuỗi cần thay không có, và kiểm tệp đã đổi.
function banSao(...tiem) {
  const sao = path.join(tam('nm7-goi-'), 'dispatch');
  fs.cpSync(GOI, sao, { recursive: true });
  for (const [tep, cu, moi] of tiem) {
    const p = path.join(sao, tep);
    const goc = fs.readFileSync(p, 'utf8');
    if (!goc.includes(cu)) throw new Error(`bước tiêm không áp được vào ${tep}: ${cu.slice(0, 70)}`);
    const sau = goc.replace(cu, moi);
    if (sau === goc) throw new Error(`bước tiêm không đổi ${tep}`);
    fs.writeFileSync(p, sau);
  }
  return sao;
}
const banTheoSha = new Map();
function layBan(sha) {
  if (banTheoSha.has(sha)) return banTheoSha.get(sha);
  const d = tam('nm7-cu-');
  const tar = execFileSync('git', ['-C', KIT, 'archive', sha, 'plugins/dispatch'], { env: ENV, maxBuffer: 64 * 1024 * 1024 });
  execFileSync('tar', ['-x', '-C', d], { input: tar });
  banTheoSha.set(sha, path.join(d, 'plugins', 'dispatch'));
  return banTheoSha.get(sha);
}

// ── Kho thử ─────────────────────────────────────────────────────────────────────────────────────────────────────────
// Origin trần + bản clone ở main (mang bản uỷ quyền nhận merge, cho lối theo quyền). Nhánh PR `feat` (PR 7) đổi một tệp
// và mang hồ sơ s đã ký. `tienMain`: nhánh chính tiến thêm một commit không trùng tệp với PR (lối gộp nhanh).
// `chuyen`: thêm hai nhánh PR 1 và 2, mỗi nhánh một hồ sơ đã ký (chuyến gộp).
const hopDong = (slug, st = DA_KY) => `---\nslug: ${slug}\nstatus: ${st}\nrisk_tier: T2\n---\n\n# Hợp đồng\n`;
function khoThu({ tienMain = false, chuyen = false, chuaKy = [] } = {}) {
  const goc = tam('nm7-kho-');
  const origin = path.join(goc, 'origin.git');
  git(goc, 'init', '-q', '--bare', '-b', 'main', origin);
  const k = path.join(goc, 'kho');
  git(goc, 'clone', '-q', origin, k);
  git(k, 'checkout', '-q', '-b', 'main');
  ghi(k, 'README.md', 'kho thử\n');
  ghi(k, 'governance/delegation.yaml', 'version: 1\ndelegated: [merge]\n');
  ghi(k, '.gitignore', '.acceptance-runs/\n');
  chot(k, 'goc');
  git(k, 'push', '-q', 'origin', 'main');
  const sha = {};
  const nhanh = chuyen ? [[1, 'pr-1', 'apps/a.ts', 'h1'], [2, 'pr-2', 'apps/b.ts', 'h2']] : [[7, 'feat', 'apps/web/a.ts', 's']];
  for (const [n, ten, tep, slug] of nhanh) {
    git(k, 'checkout', '-q', '-b', ten, 'main');
    ghi(k, tep, `${ten}\n`);
    ghi(k, `_acceptance/${slug}/contract.md`, hopDong(slug, chuaKy.includes(slug) ? 'approved' : DA_KY));
    chot(k, `pr ${n}`);
    git(k, 'push', '-q', 'origin', ten);
    sha[n] = git(k, 'rev-parse', 'HEAD');
    git(k, 'checkout', '-q', 'main');
  }
  if (tienMain) {
    ghi(k, 'docs/khac.md', 'nhánh chính tiến\n');
    chot(k, 'main tien');
    git(k, 'push', '-q', 'origin', 'main');
  }
  return { k, sha, dinh: git(k, 'rev-parse', 'origin/main') };
}

// Đợt dựng tay trong kho thử (dựng lại từ đầu mỗi lần gọi): dãy P1 có worktree là chính kho, giám sát GS, ô tự gộp bật,
// khoá merge do `chuKhoa` giữ (null = không ai). `cfg` cộng vào cấu hình đợt.
function dungDot(k, { cfg = {}, chuKhoa = 'P1' } = {}) {
  const goc = path.join(k, '.acceptance-runs');
  fs.rmSync(goc, { recursive: true, force: true });
  const d = path.join(goc, 'dot-nm7');
  for (const t of ['khoa', 'xin', 'yeu-cau', 'tra-loi', 'cho-nguoi', 'tiep']) fs.mkdirSync(path.join(d, t), { recursive: true });
  fs.symlinkSync(d, path.join(goc, 'dieu-phoi-hien-tai'));
  fs.writeFileSync(path.join(d, 'dieu-phoi.config.json'), JSON.stringify({ ...CFG_PHAT_LICH, nhanh_chinh: 'main', goc_kho: k, ...cfg }));
  fs.writeFileSync(path.join(d, 'hang-viec.json'), JSON.stringify({ dot: 'nm7', day: [{ id: 'P1', worktree: k }], hang: [{ ma: 'A', slug: 's', day: 'P1', moc: '2026-12-12', uu_tien: 1, ranh_gioi: ['apps/**'] }] }));
  fs.writeFileSync(path.join(d, 'dieu-khien.json'), JSON.stringify({ pha: 'dang-chay', tu_merge: true, lich_su: [] }));
  fs.writeFileSync(path.join(d, 'vai.json'), JSON.stringify({ giam_sat: { phien: GS }, lich_su: [], day: [] }));
  if (chuKhoa) {
    fs.mkdirSync(path.join(d, 'khoa', 'merge'), { recursive: true });
    fs.writeFileSync(path.join(d, 'khoa', 'merge', 'chu.json'), JSON.stringify({ phien: chuKhoa, slug: 's', loai: 'merge', han_thue_den: '2099-01-01T00:00:00Z' }));
  }
  return fs.realpathSync(d);
}
const docSo = (d) => {
  const p = path.join(d, 'su-kien.jsonl');
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8').split('\n').filter(Boolean).map((x) => JSON.parse(x)) : [];
};
const dongCuoi = (d, loai) => docSo(d).filter((x) => x.loai === loai).at(-1) ?? null;

// ── Ô kiểm và câu trả lời graphql ───────────────────────────────────────────────────────────────────────────────────
// Một ô: tên, kết cục (xanh · do · chay · huy · het-gio · bo-qua · error), cờ bắt buộc, và loại (CheckRun hay StatusContext).
const KC_RUN = { xanh: ['COMPLETED', 'SUCCESS'], do: ['COMPLETED', 'FAILURE'], chay: ['IN_PROGRESS', null], huy: ['COMPLETED', 'CANCELLED'], 'het-gio': ['COMPLETED', 'TIMED_OUT'], 'bo-qua': ['COMPLETED', 'SKIPPED'] };
const KC_CTX = { xanh: 'SUCCESS', do: 'FAILURE', chay: 'PENDING', error: 'ERROR' };
const o = (ten, kc, { bb = false, ctx = false } = {}) => ({ ten, kc, bb, ctx });
const rollupCua = (ds) => ds.map((x) => (x.ctx ? { __typename: 'StatusContext', context: x.ten, state: KC_CTX[x.kc] } : { __typename: 'CheckRun', name: x.ten, status: KC_RUN[x.kc][0], conclusion: KC_RUN[x.kc][1] }));
const nutPr = (ds) => rollupCua(ds).map((n, i) => ({ ...n, isRequired: ds[i].bb }));
function traLoi({ prSha, dinhSha, pr, dinh, prTrang = false, dinhTrang = false }) {
  const bang = (nodes, trang) => ({ contexts: { pageInfo: { hasNextPage: trang }, nodes } });
  return JSON.stringify({ data: { repository: { pullRequest: { commits: { nodes: [{ commit: { oid: prSha, statusCheckRollup: bang(nutPr(pr), prTrang) } }] } }, object: dinh === null ? null : { oid: dinhSha, statusCheckRollup: bang(rollupCua(dinh), dinhTrang) } } } });
}
// Câu trả lời của GitHub giả: bảng kiểm của đỉnh chỉ có khi biến câu hỏi mang đúng số PR và sha 40 ký tự của đỉnh.
const gqlDung = (n, sha, dinhSha, pr, dinh, them = {}) => (args) => (args.includes(`pr=${n}`) && args.includes(`dinh=${dinhSha}`) ? traLoi({ prSha: sha, dinhSha, pr, dinh, ...them }) : traLoi({ prSha: sha, dinhSha, pr, dinh: null }));

const GATE = o('gate', 'xanh', { bb: true });
const PR_GOC = [GATE, o('lint', 'do'), o('ci/legacy', 'do', { ctx: true })];
const DINH_GOC = [o('gate', 'xanh'), o('lint', 'do'), o('ci/legacy', 'do', { ctx: true })];

// `gh` giả: `prs` = {số PR: {sha, ten, rollup}}; `gql(args)` trả câu trả lời graphql (vắng → lời gọi graphql hỏng);
// `runs` = bảng `gh run list` của đỉnh nhánh chính. Ghi mọi lời gọi `gh` vào `goi` và mọi lời gọi `git` vào `git`.
function ghGia(k, prs, { gql = null, runs = [] } = {}) {
  const io = {
    goi: [],
    git: [],
    chay: (cmd, args) => {
      if (cmd !== 'gh') {
        io.git.push(args);
        return execFileSync(cmd, args, { cwd: k, env: ENV_GIT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      }
      io.goi.push(args);
      if (args[0] === 'pr' && args[1] === 'view') {
        const n = Number(args[2]);
        const p = prs[n];
        return JSON.stringify({ number: n, state: 'OPEN', isDraft: false, mergeable: 'MERGEABLE', headRefOid: p.sha, headRefName: p.ten ?? 'feat', baseRefName: 'main', statusCheckRollup: p.rollup });
      }
      if (args[0] === 'api' && args[1] === 'graphql') {
        if (!gql) throw hong('gh giả: không chờ lời gọi graphql');
        return gql(args);
      }
      if (args[0] === 'api') return 'committed\n';
      if (args[0] === 'run' && args[1] === 'list') return JSON.stringify(runs);
      return '';
    },
  };
  return io;
}
const goiPr = (io, l) => io.goi.filter((a) => a[0] === 'pr' && a[1] === l);
const goiGql = (io) => io.goi.filter((a) => a[0] === 'api' && a[1] === 'graphql');
const lenhGop = (n, sha) => ['pr', 'merge', String(n), '--merge', '--match-head-commit', sha];

async function chay(gocGoi, k, io, o2) {
  const { gop, maThoatGop } = await nap(gocGoi, 'gop.mjs');
  try {
    const kq = gop(k, '7', { io, ...o2 });
    return { kq, ma: maThoatGop(kq), nem: null };
  } catch (e) {
    return { kq: { ly_do: '' }, ma: null, nem: e.message };
  }
}
const theoHang = (gocGoi, k, io, them = {}) => chay(gocGoi, k, io, { slug: 's', ...them });
const LOI_VAO = {
  day: (g, k, io) => theoHang(g, k, io),
  xet: (g, k, io) => theoHang(g, k, io, { xet: true }),
  'theo-quyen': (g, k, io) => chay(g, k, io, { theoQuyen: true, slug: 's', phien: GS }),
  'ngoai-hang': (g, k, io) => chay(g, k, io, { ngoaiHang: true, phien: GS }),
};
const khoaCho = (lv) => (lv === 'day' ? 'P1' : null);

// ── AC-1 — tha ô không bắt buộc đỏ sẵn ở đỉnh nhánh chính ──────────────────────────────────────────────────────────
async function kiemTha(gocGoi) {
  const loi = [];
  const { k, sha, dinh } = khoThu();
  dungDot(k, { cfg: { gop_tha_o_do_san: true } });
  const io = ghGia(k, { 7: { sha: sha[7], rollup: rollupCua(PR_GOC) } }, { gql: gqlDung(7, sha[7], dinh, PR_GOC, DINH_GOC) });
  const { kq, ma, nem } = await theoHang(gocGoi, k, io);
  if (ma !== 0) loi.push(`không gộp (mã ${ma}): ${nem ?? kq.ly_do}`);
  if (JSON.stringify(goiPr(io, 'merge')) !== JSON.stringify([lenhGop(7, sha[7])])) loi.push(`lời gọi gộp sai: ${JSON.stringify(goiPr(io, 'merge'))}`);
  if (JSON.stringify(kq.tha_o) !== JSON.stringify(['ci/legacy', 'lint'])) loi.push(`tha_o sai: ${JSON.stringify(kq.tha_o)}`);
  if (!['lint', 'ci/legacy', dinh.slice(0, 7)].every((x) => String(kq.ly_do).includes(x))) loi.push(`ly_do không nêu hai ô và đỉnh: ${kq.ly_do}`);
  const g = goiGql(io);
  if (g.length !== 1) loi.push(`số lời gọi graphql: ${g.length}`);
  else if (!g[0].includes('pr=7') || !g[0].includes(`dinh=${dinh}`) || !/^[0-9a-f]{40}$/.test(dinh)) loi.push(`lời gọi graphql không mang số PR và sha đỉnh: ${JSON.stringify(g[0]).slice(0, 200)}`);
  return loi;
}

test('AC-1 tha', async () => {
  assert.deepEqual(await kiemTha(GOI), []);
});

test('AC-1-do bo-nhanh-tha', async () => {
  assert.deepEqual(await kiemTha(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'cfg.gop_tha_o_do_san !== true ? null', 'true ? null']);
  const loi = await kiemTha(sao);
  assert.ok(loi.some((l) => l.startsWith('không gộp (mã 4)')), `AC-1-do: ${loi.join(' | ')}`);
  console.log('  AC-1-do: không gộp (mã 4)');
});

// Mẫu THẬT: chụp 11/12/2026 bằng đúng chuỗi câu hỏi dưới, trên PR #122 của kho kit (kho công khai):
//   gh api graphql -F owner='{owner}' -F repo='{repo}' -F pr=122 -f dinh=907c91df475f955c6daebde4b9cc346602f67e76 -f query="$CAU_HOI_CHUP"
const CAU_HOI_CHUP = 'query($owner:String!,$repo:String!,$pr:Int!,$dinh:GitObjectID!){repository(owner:$owner,name:$repo){pullRequest(number:$pr){commits(last:1){nodes{commit{oid statusCheckRollup{contexts(first:100){pageInfo{hasNextPage} nodes{__typename ... on CheckRun{name status conclusion isRequired(pullRequestNumber:$pr)} ... on StatusContext{context state isRequired(pullRequestNumber:$pr)}}}}}}}} object(oid:$dinh){... on Commit{oid statusCheckRollup{contexts(first:100){pageInfo{hasNextPage} nodes{__typename ... on CheckRun{name status conclusion} ... on StatusContext{context state}}}}}}}}';
const MAU_PR_SHA = '0e0babd2475bb285acd46158affb858a78e89144';
const MAU_DINH_SHA = '907c91df475f955c6daebde4b9cc346602f67e76';
const MAU_THAT = "{\"data\":{\"repository\":{\"pullRequest\":{\"commits\":{\"nodes\":[{\"commit\":{\"oid\":\"0e0babd2475bb285acd46158affb858a78e89144\",\"statusCheckRollup\":{\"contexts\":{\"pageInfo\":{\"hasNextPage\":false},\"nodes\":[{\"__typename\":\"CheckRun\",\"name\":\"tests · scripts bash\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · scripts mjs 1/7\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · scripts mjs 2/7\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · scripts mjs 3/7\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · scripts mjs 4/7\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · scripts mjs 5/7\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · scripts mjs 6/7\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · scripts mjs 7/7\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · plugins vung 1\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · plugins vung 2\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · plugins vung 3\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · hooks + workflows + ban do\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"tests · dieu-phoi\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"khung\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"design-floor\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"design-eval\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":false},{\"__typename\":\"CheckRun\",\"name\":\"gate\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":true},{\"__typename\":\"CheckRun\",\"name\":\"tests\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\",\"isRequired\":true}]}}}}]}},\"object\":{\"oid\":\"907c91df475f955c6daebde4b9cc346602f67e76\",\"statusCheckRollup\":{\"contexts\":{\"pageInfo\":{\"hasNextPage\":false},\"nodes\":[{\"__typename\":\"CheckRun\",\"name\":\"tests · ${{ matrix.ten }}\",\"status\":\"COMPLETED\",\"conclusion\":\"SKIPPED\"},{\"__typename\":\"CheckRun\",\"name\":\"khung\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\"},{\"__typename\":\"CheckRun\",\"name\":\"design-floor\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\"},{\"__typename\":\"CheckRun\",\"name\":\"design-eval\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\"},{\"__typename\":\"CheckRun\",\"name\":\"gate\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\"},{\"__typename\":\"CheckRun\",\"name\":\"tests\",\"status\":\"COMPLETED\",\"conclusion\":\"SUCCESS\"}]}}}}}}";

test('AC-1 khuon-that', async () => {
  const { docBangKiemTha, CAU_HOI_THA } = await nap(GOI, 'gop.mjs');
  assert.equal(CAU_HOI_THA, CAU_HOI_CHUP, 'câu hỏi của lệnh khác câu đã dùng để chụp mẫu thật');
  const doc = docBangKiemTha(MAU_THAT, { sha: MAU_PR_SHA, dinh: MAU_DINH_SHA });
  assert.equal(doc.ok, true, doc.nguyen_nhan);
  assert.equal(doc.pr.length, 18);
  assert.equal(doc.dinh.length, 6);
  assert.ok(doc.pr.some((x) => x.bat_buoc === true) && doc.pr.some((x) => x.bat_buoc === false), 'mẫu thật phải đọc ra cả ô bắt buộc lẫn ô không bắt buộc');
  assert.ok(doc.pr.every((x) => x.ket_cuc === 'xanh'));
  assert.deepEqual(doc.dinh.find((x) => x.ten === 'khung'), { ten: 'khung', ket_cuc: 'xanh' });
  assert.equal(doc.dinh.find((x) => x.ten === 'tests · ${{ matrix.ten }}')?.ket_cuc, 'xanh', 'SKIPPED là xanh như bản trước');
  assert.equal(docBangKiemTha(MAU_THAT, { sha: MAU_PR_SHA, dinh: '1'.repeat(40) }).ok, false, 'lệch sha đỉnh phải là không đọc được');
});

// ── AC-2 — mười hai hàng không tha ─────────────────────────────────────────────────────────────────────────────────
const KHONG_DO = 'không đỏ ở đỉnh nhánh chính';
const HANG_2 = [
  ['a', [GATE, o('lint', 'do', { bb: true })], [o('gate', 'xanh'), o('lint', 'do')], 'lint (bắt buộc)', 1],
  ['b', [GATE, o('lint', 'do')], [o('gate', 'xanh'), o('lint', 'xanh')], `lint (${KHONG_DO})`, 1],
  ['c', [GATE, o('lint', 'do')], [o('gate', 'xanh')], `lint (${KHONG_DO})`, 1],
  ['d', [GATE, o('lint', 'do')], [o('gate', 'xanh'), o('lint', 'chay')], 'lint (ô cùng tên ở đỉnh nhánh chính chưa xong)', 1],
  ['e', [GATE, o('lint', 'do')], [o('gate', 'xanh'), o('lint', 'do'), o('lint', 'xanh')], `lint (${KHONG_DO})`, 1],
  ['f', [GATE, o('lint', 'do'), o('build', 'chay')], [o('gate', 'xanh'), o('lint', 'do')], 'build: IN_PROGRESS', 0],
  ['g', [GATE, o('lint', 'do'), o('e2e', 'do')], [o('gate', 'xanh'), o('lint', 'do'), o('e2e', 'xanh')], `e2e (${KHONG_DO})`, 1, 'lint'],
  ['h', [GATE, o('lint', 'do')], [o('gate', 'xanh'), o('lint', 'huy')], `lint (${KHONG_DO})`, 1],
  ['i', [GATE, o('lint', 'do')], [o('gate', 'xanh'), o('lint', 'het-gio')], `lint (${KHONG_DO})`, 1],
  ['j', [GATE, o('lint', 'do')], [o('gate', 'xanh'), o('lint', 'bo-qua')], `lint (${KHONG_DO})`, 1],
  ['k', [GATE, o('ci/legacy', 'do', { ctx: true })], [o('gate', 'xanh'), o('ci/legacy', 'error', { ctx: true })], `ci/legacy (${KHONG_DO})`, 1],
  ['l', [GATE, o('lint', 'huy')], [o('gate', 'xanh'), o('lint', 'do')], 'lint: CANCELLED', 0],
];
async function kiemKhongTha(gocGoi) {
  const loi = [];
  const { k, sha, dinh } = khoThu();
  dungDot(k, { cfg: { gop_tha_o_do_san: true } });
  for (const [h, pr, dinhO, canNeu, soGql, khongNeu] of HANG_2) {
    const io = ghGia(k, { 7: { sha: sha[7], rollup: rollupCua(pr) } }, { gql: gqlDung(7, sha[7], dinh, pr, dinhO) });
    const { kq, ma, nem } = await theoHang(gocGoi, k, io);
    if (ma !== 4 || kq.duong !== 'cho-ci') loi.push(`(${h}) không trả chờ CI: ${kq.duong} mã ${ma} ${nem ?? ''}`);
    if (goiPr(io, 'merge').length) loi.push(`(${h}) gọi gộp`);
    if ('tha_o' in kq) loi.push(`(${h}) mang tha_o: ${JSON.stringify(kq.tha_o)}`);
    if (!String(kq.ly_do).includes(canNeu)) loi.push(`(${h}) ly_do thiếu «${canNeu}»: ${kq.ly_do}`);
    if (khongNeu && String(kq.ly_do).includes(khongNeu)) loi.push(`(${h}) ly_do nêu cả ô được tha «${khongNeu}»: ${kq.ly_do}`);
    if (goiGql(io).length !== soGql) loi.push(`(${h}) số lời gọi graphql ${goiGql(io).length}, chờ ${soGql}`);
  }
  return loi;
}

test('AC-2 doi-chung', async () => {
  assert.deepEqual(await kiemTha(GOI), [], 'bảng gốc của mười hai hàng phải tha được');
});
test('AC-2 khong-tha', async () => {
  assert.deepEqual(await kiemKhongTha(GOI), []);
});
test('AC-2-do tha-o-bat-buoc', async () => {
  assert.deepEqual(await kiemKhongTha(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', "if (batBuoc.has(ten)) { khong.push({ ten, vi: 'bắt buộc' }); continue; }", '']);
  const loi = await kiemKhongTha(sao);
  assert.ok(loi.some((l) => l.startsWith('(a) không trả chờ CI')), `AC-2-do: ${loi.join(' | ')}`);
  console.log('  AC-2-do: (a) không trả chờ CI');
});
test('AC-2-do tha-khi-dinh-khong-do', async () => {
  assert.deepEqual(await kiemKhongTha(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', "oDinh.some((kc) => kc === 'xanh' || kc === 'khac')", "oDinh.every((kc) => kc === 'xanh' || kc === 'khac')"]);
  const loi = await kiemKhongTha(sao);
  assert.ok(loi.some((l) => l.startsWith('(e) không trả chờ CI')), `AC-2-do: ${loi.join(' | ')}`);
  console.log('  AC-2-do: (e) không trả chờ CI');
});
test('AC-2-do moi-ket-cuc-la-do', async () => {
  assert.deepEqual(await kiemKhongTha(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', "return c.conclusion === 'FAILURE' ? 'do' : 'khac';", "return 'do';"]);
  const loi = await kiemKhongTha(sao);
  for (const h of ['h', 'l']) assert.ok(loi.some((l) => l.startsWith(`(${h}) không trả chờ CI`)), `AC-2-do (${h}): ${loi.join(' | ')}`);
  console.log('  AC-2-do: (h) và (l) không trả chờ CI');
});

// ── AC-3 — không đọc được thì không tha ────────────────────────────────────────────────────────────────────────────
const DOC_LOI = 'không đọc được bảng kiểm để xét tha';
async function kiemDocLoi(gocGoi) {
  const loi = [];
  const { k, sha, dinh } = khoThu();
  dungDot(k, { cfg: { gop_tha_o_do_san: true } });
  const co = { prSha: sha[7], dinhSha: dinh, pr: PR_GOC, dinh: DINH_GOC };
  const HANG_3 = [
    ['gh lỗi', () => { throw hong('HTTP 502: Bad Gateway'); }, 'lệnh gh lỗi'],
    ['không JSON', () => '<html>502</html>', 'không phải JSON'],
    ['thiếu đỉnh', () => traLoi({ ...co, dinh: null }), 'thiếu bảng kiểm của đỉnh nhánh chính'],
    ['lệch đầu PR', () => traLoi({ ...co, prSha: '0'.repeat(40) }), 'đầu PR trong câu trả lời'],
    ['lệch đỉnh', () => traLoi({ ...co, dinhSha: '1'.repeat(40) }), 'commit đỉnh trong câu trả lời'],
    ['trang PR', () => traLoi({ ...co, prTrang: true }), 'bảng kiểm của PR còn trang sau'],
    ['trang đỉnh', () => traLoi({ ...co, dinhTrang: true }), 'bảng kiểm của đỉnh nhánh chính còn trang sau'],
  ];
  for (const [h, gql, nn] of HANG_3) {
    const io = ghGia(k, { 7: { sha: sha[7], rollup: rollupCua(PR_GOC) } }, { gql });
    const { kq, ma, nem } = await theoHang(gocGoi, k, io);
    if (ma !== 4 || kq.duong !== 'cho-ci') loi.push(`(${h}) không trả chờ CI: ${kq.duong} mã ${ma} ${nem ?? ''}`);
    if (goiPr(io, 'merge').length) loi.push(`(${h}) gọi gộp`);
    if ('tha_o' in kq) loi.push(`(${h}) mang tha_o`);
    if (!String(kq.ly_do).includes(DOC_LOI) || !String(kq.ly_do).includes(nn)) loi.push(`(${h}) ly_do thiếu «${DOC_LOI}» hay «${nn}»: ${kq.ly_do}`);
  }
  return loi;
}
test('AC-3 doi-chung', async () => {
  assert.deepEqual(await kiemTha(GOI), [], 'cùng bảng kiểm, đọc được thì tha');
});
test('AC-3 doc-loi', async () => {
  assert.deepEqual(await kiemDocLoi(GOI), []);
});
test('AC-3-do tha-khi-doc-loi', async () => {
  assert.deepEqual(await kiemDocLoi(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'if (prc.oid !== sha)', 'if (false)']);
  const loi = await kiemDocLoi(sao);
  assert.ok(loi.some((l) => l.startsWith('(lệch đầu PR) không trả chờ CI')), `AC-3-do: ${loi.join(' | ')}`);
  console.log('  AC-3-do: (lệch đầu PR) không trả chờ CI');
});

// ── AC-4 — lưới của lối gộp nhanh ──────────────────────────────────────────────────────────────────────────────────
const run = (name, kc) => ({ name, status: kc === 'chay' ? 'in_progress' : 'completed', conclusion: kc === 'chay' ? '' : kc === 'do' ? 'failure' : 'success' });
const runListDung = (dinh) => ['run', 'list', '--branch', 'main', '--commit', dinh, '--json', 'name,status,conclusion', '--limit', '50'];
async function nhanh(gocGoi, k, sha, cfg, runs) {
  dungDot(k, { cfg: { gop_khong_chay_lai_ci: true, ...cfg }, chuKhoa: null });
  const io = ghGia(k, { 7: { sha: sha[7], rollup: rollupCua([GATE]) } }, { runs });
  const r = await theoHang(gocGoi, k, io, { xet: true });
  return { ...r, io };
}
async function kiemLuoi(gocGoi) {
  const loi = [];
  const { k, sha, dinh } = khoThu({ tienMain: true });
  const L = { luoi_gop_nhanh: ['ci'] };
  const ra = {
    a: await nhanh(gocGoi, k, sha, L, [run('ci', 'xanh'), run('release', 'do')]),
    b: await nhanh(gocGoi, k, sha, L, [run('ci', 'do'), run('release', 'xanh')]),
    c: await nhanh(gocGoi, k, sha, L, [run('ci', 'do'), run('release', 'do')]),
    d: await nhanh(gocGoi, k, sha, L, [run('release', 'xanh')]),
    'd-hoa': await nhanh(gocGoi, k, sha, { luoi_gop_nhanh: ['CI'] }, [run('ci', 'xanh'), run('release', 'xanh')]),
    "d'": await nhanh(gocGoi, k, sha, L, [run('ci', 'chay'), run('release', 'do')]),
  };
  for (const [h, r] of Object.entries(ra)) {
    const rl = r.io.goi.filter((a) => a[0] === 'run');
    if (rl.length !== 1 || JSON.stringify(rl[0]) !== JSON.stringify(runListDung(dinh))) loi.push(`(${h}) lời gọi gh run list khác bản trước: ${JSON.stringify(rl)}`);
    if (r.nem) loi.push(`(${h}) ném: ${r.nem}`);
  }
  const { a, b, c, d } = ra;
  if (a.kq.duong !== 'khong-trung' || a.ma !== 0) loi.push(`(a) luồng ngoài lưới đỏ mà lối nhanh không đi: ${a.kq.duong} — ${a.kq.ly_do}`);
  if (JSON.stringify(a.kq.luong_bo_qua) !== JSON.stringify(['release']) || !String(a.kq.ly_do).includes('release')) loi.push(`(a) không nêu luồng bỏ qua: ${JSON.stringify(a.kq.luong_bo_qua)} — ${a.kq.ly_do}`);
  if (b.kq.duong !== 'cu' || b.ma !== 4 || !String(b.kq.ly_do).includes('(ci)')) loi.push(`(b) luồng lưới đỏ mà không về lối cũ: ${b.kq.duong} — ${b.kq.ly_do}`);
  if (c.kq.duong !== 'cu' || !String(c.kq.ly_do).includes('(ci)') || String(c.kq.ly_do).includes('release')) loi.push(`(c) lý do về lối cũ sai: ${c.kq.duong} — ${c.kq.ly_do}`);
  for (const h of ['d', 'd-hoa']) {
    const r = ra[h];
    const ten = h === 'd' ? 'ci' : 'CI';
    if (r.kq.duong !== 'cu' || r.ma !== 4 || !String(r.kq.ly_do).includes('luồng lưới') || !String(r.kq.ly_do).includes(ten) || 'luong_bo_qua' in r.kq) loi.push(`(${h}) luồng lưới vắng mà không về lối cũ: ${r.kq.duong} — ${r.kq.ly_do}`);
  }
  if (ra["d'"].kq.duong !== 'khong-trung') loi.push(`(d') lượt lưới đang chạy mà lối nhanh không đi: ${ra["d'"].kq.duong} — ${ra["d'"].kq.ly_do}`);
  return loi;
}
async function kiemKhongKhai(gocGoi) {
  const loi = [];
  const { k, sha } = khoThu({ tienMain: true });
  const cu = await nhanh(layBan(BAN_GOC), k, sha, {}, [run('ci', 'xanh'), run('release', 'do')]);
  if (cu.kq.duong !== 'cu') throw new Error(`bản gốc vòng không về lối cũ trên kho thử (hạ tầng ca): ${cu.nem ?? cu.kq.ly_do}`);
  const moi = await nhanh(gocGoi, k, sha, {}, [run('ci', 'xanh'), run('release', 'do')]);
  if (moi.kq.duong !== cu.kq.duong || moi.kq.ly_do !== cu.kq.ly_do) loi.push(`(e) khác bản trước: ${moi.kq.duong} — ${moi.kq.ly_do}`);
  if ('luong_bo_qua' in moi.kq) loi.push('(e) mang luong_bo_qua khi không khai lưới');
  return loi;
}
test('AC-4 luoi', async () => {
  assert.deepEqual(await kiemLuoi(GOI), []);
});
test('AC-4 khong-khai', async () => {
  assert.deepEqual(await kiemKhongKhai(GOI), []);
});
test('AC-4-do bo-qua-ca-luoi', async () => {
  assert.deepEqual(await kiemLuoi(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'doChinh = doChinh.filter((t) => luoi.includes(t));', 'doChinh = [];']);
  const loi = await kiemLuoi(sao);
  assert.ok(loi.some((l) => l.startsWith('(b) luồng lưới đỏ mà không về lối cũ')), `AC-4-do: ${loi.join(' | ')}`);
  console.log('  AC-4-do: (b) luồng lưới đỏ mà không về lối cũ');
});
test('AC-4-do khong-doc-khoa', async () => {
  assert.deepEqual(await kiemLuoi(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'const luoi = cfg.luoi_gop_nhanh;', 'const luoi = undefined;']);
  const loi = await kiemLuoi(sao);
  assert.ok(loi.some((l) => l.startsWith('(a) luồng ngoài lưới đỏ mà lối nhanh không đi')), `AC-4-do: ${loi.join(' | ')}`);
  console.log('  AC-4-do: (a) luồng ngoài lưới đỏ mà lối nhanh không đi');
});
test('AC-4-do luoi-vang-van-di', async () => {
  assert.deepEqual(await kiemLuoi(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'if (vang.length) return', 'if (false) return']);
  const loi = await kiemLuoi(sao);
  assert.ok(loi.some((l) => l.startsWith('(d) luồng lưới vắng mà không về lối cũ')), `AC-4-do: ${loi.join(' | ')}`);
  console.log('  AC-4-do: (d) luồng lưới vắng mà không về lối cũ');
});

// ── AC-5 — dòng sự kiện ────────────────────────────────────────────────────────────────────────────────────────────
async function kiemDongGop(gocGoi) {
  const loi = [];
  const { k, sha, dinh } = khoThu();
  let soTha = 0;
  for (const lv of Object.keys(LOI_VAO)) {
    const d = dungDot(k, { cfg: { gop_tha_o_do_san: true }, chuKhoa: khoaCho(lv) });
    const io = ghGia(k, { 7: { sha: sha[7], rollup: rollupCua(PR_GOC) } }, { gql: gqlDung(7, sha[7], dinh, PR_GOC, DINH_GOC) });
    const { kq, nem } = await LOI_VAO[lv](gocGoi, k, io);
    if (nem) { loi.push(`[${lv}] ném: ${nem}`); continue; }
    const e = dongCuoi(d, 'gop');
    if (!e) { loi.push(`[${lv}] không có dòng gop`); continue; }
    if (JSON.stringify(e.tha_o) !== JSON.stringify(kq.tha_o) || !Array.isArray(e.tha_o) || !e.tha_o.length) loi.push(`[${lv}] dòng gop không mang tha_o của kết quả: ${JSON.stringify(e.tha_o)}`);
    if (e.tha_dinh !== dinh) loi.push(`[${lv}] tha_dinh sai: ${e.tha_dinh}`);
    if (e.pr !== 7 || e.sha !== sha[7]) loi.push(`[${lv}] pr/sha sai: ${e.pr} ${e.sha}`);
    soTha += docSo(d).filter((x) => x.loai === 'gop' && x.tha_o).length;
  }
  if (soTha !== 4) loi.push(`đếm dòng gop mang tha_o: ${soTha}, chờ 4`);
  const n = khoThu({ tienMain: true });
  const r = await nhanh(gocGoi, n.k, n.sha, { luoi_gop_nhanh: ['ci'] }, [run('ci', 'xanh'), run('release', 'do')]);
  const e = dongCuoi(path.join(n.k, '.acceptance-runs', 'dot-nm7'), 'gop');
  if (JSON.stringify(e?.luong_bo_qua) !== JSON.stringify(['release']) || 'tha_o' in (e ?? {})) loi.push(`[nhanh] dòng gop không mang luong_bo_qua: ${JSON.stringify(e)} (${r.kq.ly_do})`);
  return loi;
}
const MOI = ['tha_o', 'tha_dinh', 'luong_bo_qua'];
async function kiemKhongThaKhoa(gocGoi) {
  const loi = [];
  const { k, sha, dinh } = khoThu();
  const pr = [GATE, o('lint', 'do')];
  const dinhO = [o('gate', 'xanh'), o('lint', 'xanh')];
  const tapKhoa = async (g, cfg) => {
    const d = dungDot(k, { cfg });
    await theoHang(g, k, ghGia(k, { 7: { sha: sha[7], rollup: rollupCua(pr) } }, { gql: gqlDung(7, sha[7], dinh, pr, dinhO) }));
    return Object.keys(dongCuoi(d, 'gop') ?? {}).sort();
  };
  const cu = await tapKhoa(layBan(BAN_GOC), {});
  const moi = await tapKhoa(gocGoi, { gop_tha_o_do_san: true });
  if (JSON.stringify(moi) !== JSON.stringify(cu)) loi.push(`tập khoá dòng gop khác bản trước: ${moi.join(',')} ≠ ${cu.join(',')}`);
  if (MOI.some((x) => moi.includes(x))) loi.push(`dòng gop không tha mà mang khoá mới: ${moi.join(',')}`);
  return loi;
}
test('AC-5 dong-gop', async () => {
  assert.deepEqual(await kiemDongGop(GOI), []);
});
test('AC-5 khong-tha', async () => {
  assert.deepEqual(await kiemKhongThaKhoa(GOI), []);
});
// Lần xét tha qua bước CI mà rốt cuộc KHÔNG gộp được (nhánh chưa chứa đỉnh, lối nhanh tắt → lối cũ): dòng `gop` không mang
// dấu tha, để «số dòng gop mang tha_o» bằng đúng số lần lệnh đi lối tha tới cuối (vòng 4, phát hiện vòng 3 trong AC-5).
async function kiemThaMaKhongGop(gocGoi) {
  const loi = [];
  const { k, sha, dinh } = khoThu({ tienMain: true });
  for (const lv of ['day', 'xet']) {
    const d = dungDot(k, { cfg: { gop_tha_o_do_san: true } });
    const io = ghGia(k, { 7: { sha: sha[7], rollup: rollupCua(PR_GOC) } }, { gql: gqlDung(7, sha[7], dinh, PR_GOC, DINH_GOC) });
    const { kq, ma, nem } = await LOI_VAO[lv](gocGoi, k, io);
    if (nem) { loi.push(`[${lv}] ném: ${nem}`); continue; }
    if (kq.duong !== 'cu' || ma !== 4) { loi.push(`[${lv}] hạ tầng ca: chờ lối cũ mã 4, được ${kq.duong} mã ${ma} (${kq.ly_do})`); continue; }
    if (goiGql(io).length !== 1) loi.push(`[${lv}] hạ tầng ca: bước CI không xét tha (${goiGql(io).length} lời gọi graphql)`);
    const e = dongCuoi(d, 'gop');
    if (!e) { loi.push(`[${lv}] không có dòng gop`); continue; }
    if (MOI.some((x) => x in e) || MOI.some((x) => x in kq)) loi.push(`[${lv}] không gộp mà dòng gop mang dấu tha: ${JSON.stringify(e)}`);
  }
  return loi;
}
test('AC-5 tha-ma-khong-gop', async () => {
  assert.deepEqual(await kiemThaMaKhongGop(GOI), []);
});
test('AC-5-do ghi-tha-khi-khong-gop', async () => {
  assert.deepEqual(await kiemThaMaKhongGop(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'return tha && GOP_DUOC.includes(kq.duong) ? {', 'return tha ? {']);
  const loi = await kiemThaMaKhongGop(sao);
  assert.ok(loi.some((l) => l.startsWith('[day] không gộp mà dòng gop mang dấu tha')), `AC-5-do: ${loi.join(' | ')}`);
  console.log('  AC-5-do: [day] không gộp mà dòng gop mang dấu tha');
});
test('AC-5-do bo-ghi-tha', async () => {
  assert.deepEqual(await kiemDongGop(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', "ly_do: kq.ly_do, ...vetTha(kq), ...(kq.trung ? { trung: kq.trung.slice(0, 20) } : {}) });", "ly_do: kq.ly_do, ...(kq.trung ? { trung: kq.trung.slice(0, 20) } : {}) });"]);
  const loi = await kiemDongGop(sao);
  assert.ok(loi.some((l) => l.startsWith('[day] dòng gop không mang tha_o của kết quả')), `AC-5-do: ${loi.join(' | ')}`);
  console.log('  AC-5-do: [day] dòng gop không mang tha_o của kết quả');
});

// ── AC-6 — chuyến gộp ──────────────────────────────────────────────────────────────────────────────────────────────
const CFG_CHUYEN = { chuyen_gop: { bat: true, cua_so_phut: 60, lenh_kiem: 'test ! -e HONG' } };
async function chuyenThu(gocGoi, { cfg, pr1 }) {
  const { k, sha, dinh } = khoThu({ chuyen: true });
  const d = dungDot(k, { cfg: { ...CFG_CHUYEN, ...cfg } });
  const io = ghGia(k, { 1: { sha: sha[1], ten: 'pr-1', rollup: rollupCua(pr1) }, 2: { sha: sha[2], ten: 'pr-2', rollup: rollupCua([GATE]) } }, { gql: gqlDung(1, sha[1], dinh, pr1, [o('gate', 'xanh'), o('lint', 'do')]) });
  const { chuyen } = await nap(gocGoi, 'chuyen-gop.mjs');
  let kq; let nem = null;
  try { kq = chuyen(k, '1,2', { io, ngay: true, now: '2026-12-11T12:00:00Z' }); } catch (e) { nem = e.message; kq = {}; }
  return { kq, nem, io, e: dongCuoi(d, 'chuyen') };
}
async function kiemChuyen(gocGoi) {
  const loi = [];
  const r = await chuyenThu(gocGoi, { cfg: { gop_tha_o_do_san: true }, pr1: [GATE, o('lint', 'do')] });
  if (r.nem) return [`ném: ${r.nem}`];
  if (r.kq.duong !== 'da-gop' || JSON.stringify(r.kq.da_gop) !== JSON.stringify([1, 2])) loi.push(`chuyến không gộp cả hai: ${r.kq.duong} ${JSON.stringify(r.kq.da_gop)} ngoài ${JSON.stringify(r.kq.ngoai)}`);
  if (JSON.stringify(r.e?.tha_o) !== JSON.stringify([{ pr: 1, o: ['lint'] }])) loi.push(`dòng chuyen không mang tha_o: ${JSON.stringify(r.e?.tha_o)}`);
  if (r.kq.so_lan_kiem < 1) loi.push('lệnh kiểm của chuyến không chạy');
  return loi;
}
async function kiemChuyenDoiChung(gocGoi) {
  const loi = [];
  const bb = await chuyenThu(gocGoi, { cfg: { gop_tha_o_do_san: true }, pr1: [GATE, o('lint', 'do', { bb: true })] });
  const n1 = (bb.kq.ngoai ?? []).find((x) => x.pr === 1);
  if (!n1 || !String(n1.ly_do).includes('lint')) loi.push(`ô bắt buộc đỏ mà PR 1 không ở ngoài: ${bb.nem ?? JSON.stringify(bb.kq.ngoai)}`);
  const cu = await chuyenThu(layBan(BAN_GOC), { cfg: {}, pr1: [GATE, o('lint', 'do')] });
  const tat = await chuyenThu(gocGoi, { cfg: {}, pr1: [GATE, o('lint', 'do')] });
  const c1 = (cu.kq.ngoai ?? []).find((x) => x.pr === 1);
  const t1 = (tat.kq.ngoai ?? []).find((x) => x.pr === 1);
  if (!c1) throw new Error(`bản gốc vòng không để PR 1 ngoài chuyến (hạ tầng ca): ${cu.nem ?? JSON.stringify(cu.kq)}`);
  if (!t1 || t1.ly_do !== c1.ly_do) loi.push(`khoá tắt: PR 1 khác bản trước: ${JSON.stringify(t1)}`);
  if (tat.e && 'tha_o' in tat.e) loi.push('khoá tắt mà dòng chuyen mang tha_o');
  return loi;
}
// PR tha được ở bước CI mà bị gạt ra `ngoai` ở bước sau (hồ sơ chưa ký): dòng `chuyen` không nêu nó trong `tha_o`.
async function kiemChuyenThaMaNgoai(gocGoi) {
  const loi = [];
  const { k, sha, dinh } = khoThu({ chuyen: true, chuaKy: ['h1'] });
  const d = dungDot(k, { cfg: { ...CFG_CHUYEN, gop_tha_o_do_san: true } });
  const pr1 = [GATE, o('lint', 'do')];
  const io = ghGia(k, { 1: { sha: sha[1], ten: 'pr-1', rollup: rollupCua(pr1) }, 2: { sha: sha[2], ten: 'pr-2', rollup: rollupCua([GATE]) } }, { gql: gqlDung(1, sha[1], dinh, pr1, [o('gate', 'xanh'), o('lint', 'do')]) });
  const { chuyen } = await nap(gocGoi, 'chuyen-gop.mjs');
  let kq;
  try { kq = chuyen(k, '1,2', { io, ngay: true, now: '2026-12-11T12:00:00Z' }); } catch (e) { return [`ném: ${e.message}`]; }
  const n1 = (kq.ngoai ?? []).find((x) => x.pr === 1);
  if (!n1 || !String(n1.ly_do).includes('chưa ký')) loi.push(`hạ tầng ca: PR 1 không bị gạt vì hồ sơ chưa ký: ${JSON.stringify(kq.ngoai)}`);
  if (goiGql(io).length !== 1) loi.push(`hạ tầng ca: PR 1 không qua bước xét tha (${goiGql(io).length} lời gọi graphql)`);
  const e = dongCuoi(d, 'chuyen');
  if (!e) loi.push('không có dòng chuyen');
  else if ('tha_o' in e) loi.push(`PR bị gạt ra ngoài mà dòng chuyen vẫn nêu nó trong tha_o: ${JSON.stringify(e.tha_o)}`);
  if ('tha_o' in kq) loi.push(`kết quả chuyến mang tha_o của PR bị gạt: ${JSON.stringify(kq.tha_o)}`);
  return loi;
}
test('AC-6 tha-ma-ngoai-chuyen', async () => {
  assert.deepEqual(await kiemChuyenThaMaNgoai(GOI), []);
});
test('AC-6-do ghi-tha-khi-ngoai', async () => {
  assert.deepEqual(await kiemChuyenThaMaNgoai(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/chuyen-gop.mjs', 'const thaVao = thaO.filter((t) => g.thanh_vien.includes(t.pr));', 'const thaVao = thaO;'], ['scripts/chuyen-gop.mjs', '      oTha = x.tha_o;\n', '      oTha = x.tha_o; thaO.push({ pr, o: x.tha_o });\n']);
  const loi = await kiemChuyenThaMaNgoai(sao);
  assert.ok(loi.some((l) => l.startsWith('PR bị gạt ra ngoài mà dòng chuyen vẫn nêu nó trong tha_o')), `AC-6-do: ${loi.join(' | ')}`);
  console.log('  AC-6-do: PR bị gạt ra ngoài mà dòng chuyen vẫn nêu nó trong tha_o');
});
test('AC-6 chuyen-tha', async () => {
  assert.deepEqual(await kiemChuyen(GOI), []);
});
test('AC-6 doi-chung', async () => {
  assert.deepEqual(await kiemChuyenDoiChung(GOI), []);
});
test('AC-6-do chuyen-khong-tha', async () => {
  assert.deepEqual(await kiemChuyen(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/chuyen-gop.mjs', 'const tha = cfg.gop_tha_o_do_san === true', 'const tha = false']);
  const loi = await kiemChuyen(sao);
  assert.ok(loi.some((l) => l.startsWith('chuyến không gộp cả hai')), `AC-6-do: ${loi.join(' | ')}`);
  console.log('  AC-6-do: chuyến không gộp cả hai');
});

// ── AC-7 — khoá tắt: không đổi gì so với bản gốc vòng ─────────────────────────────────────────────────────────────
const BANG_7 = { 'do-san': [GATE, o('lint', 'do')], 'bat-buoc': [GATE, o('lint', 'do', { bb: true })], xanh: [GATE] };
const THOI = /"luc":"[^"]*",?/g;
const chuanTam = (x) => JSON.stringify(x).replace(new RegExp(os.tmpdir().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[^"]*', 'g'), '<tam>').replace(/\/private\/var\/folders\/[^"]*|\/var\/folders\/[^"]*/g, '<tam>');
async function motHang(gocGoi, hang, cfg) {
  if (hang === 'chuyen') {
    const r = await chuyenThu(gocGoi, { cfg, pr1: BANG_7['do-san'] });
    return { goi: r.io.goi, git: r.io.git, kq: { duong: r.kq.duong, ly_do: r.kq.ly_do, ngoai: r.kq.ngoai }, ma: null, nem: r.nem, e: r.e };
  }
  if (hang === 'nhanh') {
    const { k, sha } = khoThu({ tienMain: true });
    const d = dungDot(k, { cfg: { gop_khong_chay_lai_ci: true, ...cfg } });
    const io = ghGia(k, { 7: { sha: sha[7], rollup: rollupCua([GATE]) } }, { runs: [run('release', 'do')] });
    const r = await theoHang(gocGoi, k, io);
    return { goi: io.goi, git: io.git, kq: { duong: r.kq.duong, ly_do: r.kq.ly_do }, ma: r.ma, nem: r.nem, e: dongCuoi(d, 'gop') };
  }
  const [bang, lv] = hang.split('|');
  const { k, sha, dinh } = khoThu();
  const d = dungDot(k, { cfg, chuKhoa: khoaCho(lv) });
  const io = ghGia(k, { 7: { sha: sha[7], rollup: rollupCua(BANG_7[bang]) } }, { gql: gqlDung(7, sha[7], dinh, BANG_7[bang], DINH_GOC) });
  const r = await LOI_VAO[lv](gocGoi, k, io);
  return { goi: io.goi, git: io.git, kq: { duong: r.kq.duong, ly_do: r.kq.ly_do, tha_o: r.kq.tha_o }, ma: r.ma, nem: r.nem, e: dongCuoi(d, 'gop') };
}
async function kiemKhoaTat(gocGoi) {
  const loi = [];
  const hang = [...Object.keys(BANG_7).flatMap((b) => Object.keys(LOI_VAO).map((lv) => `${b}|${lv}`)), 'nhanh', 'chuyen'];
  let soHang = 0;
  for (const h of hang) {
    const goc = await motHang(layBan(BAN_GOC), h, {});
    if (goc.nem) throw new Error(`bản gốc vòng ném ở hàng ${h} (hạ tầng ca): ${goc.nem}`);
    for (const [bien, cfg] of [['vắng', {}], ['false', { gop_tha_o_do_san: false }]]) {
      soHang++;
      const moi = await motHang(gocGoi, h, cfg);
      const nhan = `${h} · ${bien}`;
      if (moi.nem) { loi.push(`${nhan}: ném ${moi.nem}`); continue; }
      if (goiGql(moi).length) loi.push(`${nhan}: có lời gọi graphql`);
      if (chuanTam(moi.goi) !== chuanTam(goc.goi)) loi.push(`${nhan}: chuỗi lời gọi gh khác bản trước`);
      if (chuanTam(moi.git) !== chuanTam(goc.git)) loi.push(`${nhan}: chuỗi lời gọi git khác bản trước`);
      if (JSON.stringify(moi.kq) !== JSON.stringify(goc.kq) || moi.ma !== goc.ma) loi.push(`${nhan}: kết quả khác bản trước: ${JSON.stringify(moi.kq)} ≠ ${JSON.stringify(goc.kq)}`);
      if (chuanTam(moi.e).replace(THOI, '') !== chuanTam(goc.e).replace(THOI, '')) loi.push(`${nhan}: dòng sự kiện khác bản trước`);
    }
  }
  const { kiemCauHinh } = await nap(layBan(BAN_GOC), 'hinh-dang.mjs');
  try {
    kiemCauHinh({ ...CFG_PHAT_LICH, gop_tha_o_do_san: false });
    loi.push('bản gốc vòng nhận gop_tha_o_do_san — không phải bản trước');
  } catch (e) {
    if (!/khoá lạ gop_tha_o_do_san/.test(e.message)) loi.push(`bản gốc vòng ném lời khác: ${e.message}`);
  }
  return { loi, soHang };
}
test('AC-7 khoa-tat', async () => {
  const { loi, soHang } = await kiemKhoaTat(GOI);
  assert.deepEqual(loi, []);
  assert.equal(soHang, 28);
  console.log(`  AC-7: ${soHang} hàng đã kiểm`);
});
async function kiemTheoLoi(gocGoi) {
  const loi = [];
  const { k, sha, dinh } = khoThu();
  dungDot(k, { cfg: { gop_tha_o_do_san: true } });
  const io = ghGia(k, { 7: { sha: sha[7], rollup: rollupCua(PR_GOC) } }, { gql: gqlDung(7, sha[7], dinh, PR_GOC, DINH_GOC) });
  const { kq, nem } = await chay(gocGoi, k, io, { theoLoi: true, slug: 's', loi: AG });
  if (nem) return [`ném: ${nem}`];
  if (kq.duong !== 'chan' || !String(kq.ly_do).includes('CI đỏ trên đầu nhánh')) loi.push(`lối theo lời không chặn: ${kq.duong} — ${kq.ly_do}`);
  if (goiGql(io).length) loi.push('lối theo lời gọi graphql');
  if (goiPr(io, 'merge').length) loi.push('lối theo lời gọi gộp');
  return loi;
}
test('AC-7 theo-loi', async () => {
  assert.deepEqual(await kiemTheoLoi(GOI), []);
});
test('AC-7-do tha-khi-khoa-tat', async () => {
  const dau = await kiemKhoaTat(GOI);
  assert.deepEqual(dau.loi, [], 'đối chứng dương');
  const sao = banSao(['scripts/gop.mjs', 'cfg.gop_tha_o_do_san !== true ? null', 'cfg.gop_tha_o_do_san === false ? null']);
  const { loi } = await kiemKhoaTat(sao);
  assert.ok(loi.some((l) => l.startsWith('do-san|day · vắng: có lời gọi graphql')), `AC-7-do: ${loi.join(' | ')}`);
  console.log('  AC-7-do: do-san|day · vắng: có lời gọi graphql');
});

// ── AC-8 — bộ đọc cấu hình, hộp thư, sổ khoá, tài liệu ───────────────────────────────────────────────────────────
const SAI = [
  [{ gop_tha_o_do_san: 'true' }, 'gop_tha_o_do_san'],
  [{ gop_tha_o_do_san: 1 }, 'gop_tha_o_do_san'],
  [{ luoi_gop_nhanh: [] }, 'luoi_gop_nhanh'],
  [{ luoi_gop_nhanh: 'ci' }, 'luoi_gop_nhanh'],
  [{ luoi_gop_nhanh: [1] }, 'luoi_gop_nhanh'],
  [{ luoi_gop_nhanh: [''] }, 'luoi_gop_nhanh'],
];
async function kiemBoDoc(gocGoi) {
  const loi = [];
  const { kiemCauHinh } = await nap(gocGoi, 'hinh-dang.mjs');
  for (const them of [{ gop_tha_o_do_san: true, luoi_gop_nhanh: ['ci'] }, { gop_tha_o_do_san: false }, {}]) {
    try { kiemCauHinh({ ...CFG_PHAT_LICH, ...them }); } catch (e) { loi.push(`từ chối cấu hình đúng ${JSON.stringify(them)}: ${e.message}`); }
  }
  for (const [them, khoa] of SAI) {
    try {
      kiemCauHinh({ ...CFG_PHAT_LICH, ...them });
      loi.push(`nhận giá trị sai ${JSON.stringify(them)}`);
    } catch (e) {
      if (!e.message.includes(khoa) || /khoá lạ/.test(e.message)) loi.push(`lời từ chối ${JSON.stringify(them)} không nêu tên khoá: ${e.message}`);
    }
  }
  return loi;
}
test('AC-8 bo-doc', async () => {
  assert.deepEqual(await kiemBoDoc(GOI), []);
});
test('AC-8-do nhan-gia-tri-sai', async () => {
  assert.deepEqual(await kiemBoDoc(GOI), [], 'đối chứng dương');
  const sao = banSao(['scripts/hinh-dang.mjs', "if (du.gop_tha_o_do_san !== undefined && typeof du.gop_tha_o_do_san !== 'boolean') sai('gop_tha_o_do_san phải là true/false');", '']);
  const loi = await kiemBoDoc(sao);
  assert.ok(loi.includes('nhận giá trị sai {"gop_tha_o_do_san":"true"}'), `AC-8-do: ${loi.join(' | ')}`);
  console.log('  AC-8-do: nhận giá trị sai {"gop_tha_o_do_san":"true"}');
});
test('AC-8 hop-thu', () => {
  const a = fs.readFileSync(path.join(GOI, 'scripts', 'hinh-dang.mjs'));
  const b = fs.readFileSync(path.join(AG, 'scripts', 'hop-thu', 'hinh-dang.mjs'));
  assert.ok(a.equals(b), 'bản hộp thư lệch bản của gói điều phối');
  assert.ok(a.includes('gop_tha_o_do_san') && a.includes('luoi_gop_nhanh'));
});
test('AC-8 so-khoa', () => {
  const { SO_KHOA } = createRequire(import.meta.url)(path.join(AG, 'scripts', 'so-khoa.cjs'));
  for (const khoa of ['gop_tha_o_do_san', 'luoi_gop_nhanh']) {
    const ds = SO_KHOA.filter((x) => x.khoa === khoa);
    assert.equal(ds.length, 1, `sổ khoá phải có đúng một dòng ${khoa}`);
    const [x] = ds;
    assert.equal(x.tep, 'dieu-phoi.config.json');
    // Hồ sơ luot-cham-chi-sinh-khi-vat-doi (M5): tha ô đỏ sẵn khi gộp là khó đảo → làn người quyết.
    assert.equal(x.lan, khoa === 'gop_tha_o_do_san' ? 'nguoi-quyet' : 'chinh-sach');
    for (const t of ['loi_ich', 'danh_doi', 'cach_dao']) assert.ok(String(x[t] ?? '').trim().length > 10, `${khoa}.${t} rỗng`);
  }
  const ra = execFileSync(process.execPath, [path.join(AG, 'scripts', 'so-khoa.cjs'), '--bang'], { encoding: 'utf8' });
  const g = fs.readFileSync(path.join(KIT, 'GUIDE.md'), 'utf8');
  const a = g.indexOf('<!-- <<<GUIDE-SO-KHOA -->');
  const b = g.indexOf('<!-- GUIDE-SO-KHOA>>> -->');
  assert.equal(g.slice(g.indexOf('\n', a) + 1, b), ra, 'khối bảng khoá của GUIDE lệch sổ');
});
test('AC-8 readme', () => {
  const r = fs.readFileSync(path.join(GOI, 'README.md'), 'utf8');
  for (const x of ['gop_tha_o_do_san', 'luoi_gop_nhanh', 'không bắt buộc', 'không chặn được', 'false', 'tha_o', 'luong_bo_qua', 'su-kien.jsonl']) assert.ok(r.includes(x), `README thiếu «${x}»`);
});
test('AC-8 khuon-mau', () => {
  const m = fs.readFileSync(path.join(GOI, 'scripts', 'mau', 'dieu-phoi.config.json'), 'utf8');
  assert.ok(!m.includes('gop_tha_o_do_san') && !m.includes('luoi_gop_nhanh'), 'khuôn mẫu mang khoá bật thêm');
});
