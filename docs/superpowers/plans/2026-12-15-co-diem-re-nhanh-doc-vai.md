# Kế hoạch thi công: co-diem-re-nhanh-doc-vai

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or
> superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cờ «tệp lệnh tự tính điểm rẽ nhánh» nhận LỜI GỌI `merge-base` (trực tiếp, hay qua một hàm nhập đúng tên từ tệp
cùng thư mục) thay vì nhận CHỮ — im ở phép kiểm tổ tiên, chữ trong thông điệp và chú thích; ba bên đọc nêu «qua hàm …».

**Architecture:** Mọi luật dò sống ở MỘT chỗ, `plugins/acceptance-gate/lib/tep-lenh.cjs`: bỏ chú thích theo đuôi tệp →
nhận hình lời gọi trên từng dòng mã → (họ JS) theo nhập một tầng. `coVangEval` trả thêm `qua` CHỈ ở ca đi qua hàm nhập.
`s4-args` và `gate-card` nối chữ «qua …» do lib dựng; workflow chấm tự chứa (không `require` được) nên `s4-args` nối sẵn
chữ ấy vào `tep` của `args.coVangEval` — khối `DUNG-BANG` không đổi byte nào.

**Tech Stack:** Node ≥ 20 (`node:test`, CommonJS lib, ESM test), git, bash.

**Spec:** `_acceptance/co-diem-re-nhanh-doc-vai/design.md` · `contract.md` (AC-1…AC-9, `approved` 15/12, T3) ·
`evals.yaml` (E1…E9) · `decisions.jsonl` · `rang/chay.sh`. Mẫu hình: `docs/superpowers/plans/2026-12-15-eval-chay-dung-moi-truong.md`.

## Global Constraints

- Gốc vòng GHIM CỨNG `80b199b56` (`80b199b56fcb7d0198f41967b8773e9f12f1a4e1`, ở `duong-nen.md`). Bản gốc = `git -C <KIT>
  archive 80b199b56 plugins` giải vào thư mục tạm (TRỌN `plugins/`, không danh sách tệp tay). Trước khi dùng: `git -C <KIT>
  merge-base --is-ancestor 80b199b56 HEAD`; khác 0 → ca ném «gốc vòng 80b199b56 không phải tổ tiên của HEAD».
- Fixture do mã sinh trong kho git tạm (`mkdtempSync`); `KIT = path.resolve(HERE, '..', '..')` với `HERE` từ
  `import.meta.url`; không đường tuyệt đối nào viết cứng; không đọc kho onehub-inventory lúc chạy.
- Tên ca `CD-<n> <tên>` (có dấu cách sau số — `rang/chay.sh` lọc `^CD-<n> `); chiều đỏ là ca riêng cùng tiền tố, ví dụ
  `CD-1 goc-vong`. Số ô/ca khai TRONG TÊN ca, tính từ ma trận viết trước (`CD-1 ma-tran — 15/15 ô`). `rang/chay.sh` không đổi.
- Mỗi phép đo mới: hàm `kiem…(goi) → string[]` (rỗng = xanh); bản lành deepEqual `[]`, bản đỏ (gốc vòng hay bản sao bị
  tiêm) deepEqual đúng danh sách thông điệp ghim. Bước tiêm không thấy chuỗi → ném «bước tiêm hỏng» (mẫu `banSaoTiem` ở
  `tests/scripts/va-loi-dot-nen.test.mjs:26`).
- Ca trực tiếp: mục là ĐÚNG `{ id, tep }`; dòng `s4-args`, dòng thẻ, `ly_do` bảng điều kiện trùng từng byte gốc vòng.
- Khối giữa `// <<<DUNG-BANG` và `// DUNG-BANG>>>` của `plugins/feature-loop/workflows/acceptance-verify.js` trùng từng byte
  gốc vòng. Cờ vẫn chỉ đọc: không đổi `verdict`/`approvable`, không đổi luật «chạy mà rỗng».
- Giữ nguyên văn bốn chuỗi các ca đột biến cũ tiêm vào `tep-lenh.cjs`:
  `function coVangEval({ root, slug, evalsText, configText, files }) {` ·
  `if (!g.ds) return { pathsVang: [], mergeBase, khongDoc: g.loi };` ·
  `if (EC.isAuthenticVerifier(rel, goc, null, null).ok)` · `if (EC.phanLoaiMucPaths(v, cay).ma === 'paths-khong-tro-toi-tep')`.
- Họ JS = đuôi `.js .mjs .cjs .ts`. Theo nhập: MỘT tầng, tệp nhập cùng thư mục hoặc thư mục con (đường bắt đầu `./`, sau
  chuẩn hoá không ra ngoài); bốn dạng nhập; `export … from` KHÔNG là nhập.
- Chữ người đọc (thông điệp, CHANGELOG, commit) tiếng Việt, đúng term `CONTEXT.md`; `eval-executors.md` giữ tiếng Anh như tệp.

## Review Focus

1. Lời gọi trải nhiều dòng (`git(\n  root,\n  'merge-base', 'HEAD', b)`) — người viết mong lên cờ. Luật: dòng không có
   ngoặc mở thì đầu dòng đóng vai ngoặc mở. Ca: hàng `nhieu-dong` của CD-2 (Task 2).
2. `#` không phải chú thích (`${#arr[@]}`, `http://x/#y`, `echo "a # merge-base"`) — không được làm mất lời gọi thật cùng
   dòng. Ca: hàng `thang-khong-chu-thich` của CD-2 (Task 2).
3. Chuỗi mẫu JS lồng nháy (`` `${a ? 'x' : "y"} merge-base` ``) — không ném, im. Ca: hàng `mau-long-nhay` của CD-2 (Task 2).
4. Giải đường nhập: `require('./kit')` không đuôi, `./sub/kit.mjs` (thư mục con), `./../x` (ra ngoài sau chuẩn hoá), tệp
   nhập không có — không ném, đúng chiều. Ca: hàng `giai-duong` của CD-3/CD-4 (Task 3).
5. Hàm mũi tên một dòng ở tệp nhập (`export const mergeBase = (r) => git(r, 'merge-base', 'HEAD', 'origin/main');`) —
   thuộc hàm `mergeBase`, không phải cấp module. Ca: hàng `mui-ten` của CD-3 (Task 3).

---

### Task 1: Ca đo CD-1…CD-9 — đỏ trước vật

- **Phục vụ:** E1–E9 · **independent: false** (mọi task sau dựa vào nó; commit này phải ĐỨNG TRƯỚC commit vật)
- **Files:** Create `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`. Modify `_acceptance/co-diem-re-nhanh-doc-vai/decisions.jsonl`
  (một dòng sổ S3, bước 4).

**Interfaces:**
- Produces (dùng ở Task 2–5): bộ phụ trợ trong tệp ca — `goiGocVong(): string` (đường `plugins/` của gốc vòng, nhớ tạm),
  `banSaoTiem(tepTuongDoi, cu, moi): string`, `khoTam(tep: Record<string,string>, evalsBody: string, { slug='x', status='implemented' }) → { d, goc, slug }`,
  `chayS4Args(kho, goi) → { args, stderr }`, `theTrich(kho, goi) → object`, `theHtml(kho, goi) → string`,
  `chayWf(args, goi) → result` (harness `tests/workflows/harness.mjs` `runWorkflow`; chép tối thiểu `traLoi`,
  `baoCaoGiaWf`, `VC` từ `tests/scripts/xanh-phai-duoc-chung.test.mjs:388-421`, `:42`), `dongCo(stderr) → string[]`
  (dòng chứa «tự tính điểm rẽ nhánh»).
- Consumes (sẽ có sau Task 2–3; ca gọi qua `require_` lúc chạy, thiếu hàm → ca đỏ có tên chứ không ném lúc nạp tệp):
  `tuTinhMergeBase(text, duoi?)`, `dongGoiMergeBase(text, duoi?)`, `chuQua(m)`.

- [ ] **Bước 1: Trích dòng ca thật (một lần, lúc viết).** Từ bản onehub-inventory trên máy (`git -C <kho> show <sha>:<tệp>`;
  đường kho KHÔNG vào tệp ca): d-16 `407868cca84e`, d-17 `c74536a0d3c1` — `_acceptance/e2e-main-het-gio/rang/chay.sh`;
  E1 `settings`, E3 `ci-line`, E6 `gate-control`, E7 `signed-cards`, E10 `two-way`, E14 `dot-and-scope` — `1f1333ad4b6b:_acceptance/nang-kit-3-8-0/rang/<tên>.mjs`.
  Mỗi tệp giữ: NGUYÊN khối nhập (từ dòng `import` đầu tới hết lệnh nhập cuối, kể cả `import {` nhiều dòng của two-way) +
  mọi dòng khác chứa `merge-base` hay `mergeBase`, đúng thứ tự gốc. Dán thành hằng `CA_THAT = { 'd-16': { sha, tep, dong: [...] }, … }`.
  `kit.mjs` rút gọn: `import { execFileSync } from "node:child_process";`, hàm `git(cwd, ...args)` (gọi `execFileSync("git", args, …)`)
  và `export function mergeBase(root = repoRoot()) { return git(root, "merge-base", "HEAD", "origin/main"); }`, cùng `repoRoot`.
  Năm dòng chạy thử: T1 `git merge-base --is-ancestor "$B" HEAD || exit 1` · T2 `echo "so với merge-base của nhánh"` ·
  T3 `git diff --stat "$B" HEAD  # so với merge-base` · T4 `import { mergeBase } from './kit.mjs'; mergeBase();` (tệp `.mjs`, cạnh
  `kit.mjs`) · T5 `BASE=$(git merge-base HEAD origin/main)`.

- [ ] **Bước 2: Viết ca, đúng chữ `expected` của E1–E9.** Mỗi ma trận khai TRƯỚC thành mảng `{ ten, tep, noiDung, cmd, mongMoi, mongGoc }`,
  mọi ô là một eval của MỘT hồ sơ tạm, chạy `s4-args` MỘT lần mỗi thư viện; `kiem…` so cờ (dòng `dongCo` + `args.coVangEval`)
  với `mong…` và trả `«<ô>: mong im, thấy cờ»` / `«<ô>: mong cờ, im»` / `«<ô>: mong qua <x>, thấy <y>»`.
  - `CD-1 ma-tran — 15/15 ô` (sh · mjs · py × `--is-ancestor`, `--independent`, `merge-base HEAD origin/main`, `--fork-point origin/main HEAD`,
    `--octopus A B`; dòng cờ đúng khuôn `eval <id> — tệp lệnh <tệp> tự tính điểm rẽ nhánh (merge-base)`) → `[]`;
    `CD-1 goc-vong — 6/6 ô im lên cờ` → đúng 6 thông điệp «mong im, thấy cờ».
  - `CD-2 ma-tran — n/n ô`: 9 tệp nhóm im của E2 (echo sh · chuỗi mẫu `${short(sha)} (merge-base)` · `# so với merge-base` sh, py ·
    `// merge-base` · `/* … merge-base … */` nhiều dòng · `"https://x//merge-base"` · `git(GOC, 'grep', '-l', 'merge-base', sha)` ·
    `{ 'merge-base': sha }`), mỗi tệp có bản «+ một dòng gọi» (sh: `"$(git merge-base HEAD origin/main)"`; py: `["git", "-C", root,
    "merge-base", "HEAD", "x"]`; mjs xoay vòng `git(root, "merge-base", …)`, `g('merge-base', 'HEAD', nhanh)`, `execSync("git merge-base HEAD main")`)
    → `[]`; `CD-2 goc-vong` → mọi ô nhóm im ra «mong im, thấy cờ». (Ba hàng Review Focus 1–3 thêm ở Task 2.)
  - `CD-3 nam-dang-nhap — 7/7 dạng`: kho tạm có `_acceptance/x/rang/kit.mjs`, `kit.cjs` (`mergeBase` gọi `git(root, "merge-base", …)`)
    và `mod.mjs` (gọi `merge-base` ở cấp module); assert TRƯỚC rằng mọi tệp lệnh không chứa chữ `merge-base`; `theTrich(...).merge_base_tu_tinh`
    có `{ id, tep, qua: '_acceptance/x/rang/kit.mjs#mergeBase' }` (`kit.cjs#mergeBase` cho hai dạng require; `mod.mjs#` cho cấp
    module) → `[]`; `CD-3 goc-vong — 7/7 im` → 7 thông điệp «mong cờ, im».
  - `CD-4 hang-im — 5/5 hàng` (a)–(e) của E4 + đối chứng dương cùng kho, cùng lần chạy → `[]`; đối chứng im → thêm
    «đối chứng dương không lên cờ». `CD-4 goc-vong` → đúng `['đối chứng dương không lên cờ']`.
  - `CD-5 ba-ben-doc — 3/3 bên đọc`: hồ sơ A (E1 trực tiếp `scripts/tu-tinh.sh` + E2 qua `rang/kit.mjs`) và hồ sơ B (chỉ E1).
    Trên A: dòng `s4-args` của E2 chứa `qua hàm mergeBase của _acceptance/x/rang/kit.mjs`; `merge_base_tu_tinh` deepEqual
    `[{ id: 'E1', tep }, { id: 'E2', tep, qua }]`; HTML thẻ chứa `qua hàm mergeBase`; lượt chấm (args của `s4-args`, tác tử trả
    mã 0) có hàng `E1 (AC-1)`, `E2 (…)` là `chay-ma-rong`, `ly_do` của E2 chứa `qua hàm mergeBase`. Trên B: dòng `s4-args`, khối
    `<div class="flag fwarn">Tệp lệnh tự tính điểm rẽ nhánh…</div>` của thẻ và `ly_do` E1 trùng từng byte bản gốc vòng (s4-args
    + gate-card + workflow của gốc). `CD-5 goc-vong` → đúng ba thông điệp `s4-args: không có dòng cảnh báo cho E2`,
    `thẻ: merge_base_tu_tinh thiếu E2`, `bảng: E2 không phải chay-ma-rong` (E2 vắng cờ ở một bên đọc thì các kiểm «qua» của bên ấy
    gộp vào đúng thông điệp đó, không sinh thêm dòng).
  - `CD-6 vn07-giu — 5/5 ca`: tiến trình con `node --test --test-reporter=tap --test-name-pattern="^VN-07" tests/scripts/va-loi-dot-nen.test.mjs`;
    `kiemVn07(tap, thanMoi, thanGoc) → string[]`: thiếu dòng `ok … - VN-07 <ten>` → `thiếu ca VN-07 <ten>`; `# fail` ≠ 0 → `VN-07 có ca đỏ`;
    thân `test('VN-07 <ten>', … });` của tu-tinh, moc-dua, chu-thich, config khác `git show 80b199b56:tests/scripts/va-loi-dot-nen.test.mjs`
    → `thân ca VN-07 <ten> khác gốc vòng`. `CD-6 bo-kiem-do`: đưa TAP bỏ dòng config và thân tu-tinh sửa một ký tự → đúng
    `['thiếu ca VN-07 config', 'thân ca VN-07 tu-tinh khác gốc vòng']`.
  - `CD-7 phan-quyet-giu — k/k hồ sơ` (k = số `_acceptance/*/contract.md` có status trong `DA_THONG_CONG_2`, đếm lúc nạp tệp;
    k < 200 → `bộ hồ sơ đã ký quá ít`): `gate-card --gate 2 --extract` của gốc vòng và của cây, chạy song song
    (`os.availableParallelism()` tiến trình); so JSON đã bỏ `merge_base_tu_tinh` → khác thì `khác ngoài merge_base_tu_tinh: <slug>`;
    `t.diagnostic('<m> hồ sơ khác ở merge_base_tu_tinh')`; khối `DUNG-BANG` (dùng `rutKhoi` như `xanh-phai-duoc-chung.test.mjs:353`)
    khác gốc → `khối DUNG-BANG khác gốc vòng`. `CD-7 doi-chung-tiem`: bản sao `banSaoTiem('acceptance-gate/scripts/gate-card.js',
    'feature, tier, verdict, approvable, one_shot: oneShotG2', "feature, tier, verdict: 'TIEM', approvable, one_shot: oneShotG2")` trên 3 hồ sơ
    đầu → mọi thông điệp bắt đầu `khác ngoài merge_base_tu_tinh`; `rutKhoi` trên chuỗi nguồn đã sửa một ký tự trong khối → `khối DUNG-BANG khác gốc vòng`.
  - `CD-8 ca-that — 13/13 ca sau vòng` / `CD-8 goc-vong — 13/13 ca gốc vòng`: tên hàng mang sha nguồn (`d-16 407868cca84e`); tệp
    sinh ở `_acceptance/x/rang/{d16,d17,nk,t}/`, `kit.mjs` rút gọn đặt ở `nk/` và `t/`. Mong sau vòng: cờ d-16, T5 (không `qua`);
    E1, E3, E6, E7, E10, E14, T4 (có `qua` `…/kit.mjs#mergeBase`); im d-17, T1, T2, T3. Mong gốc: cờ d-16, d-17, E6, E7, E10,
    E14, T1, T2, T3, T5; im E1, E3, T4.
  - `CD-9 dem-co — kho kit`: `node _acceptance/co-diem-re-nhanh-doc-vai/rang/dem-co.mjs --root <KIT>` thoát 0; dòng đầu khớp
    `/^trước (\d+) · sau (\d+)$/`; N bằng đếm độc lập (`moiTepLenh` + `tuTinhMergeBase` của gốc vòng trên cùng bộ eval đã ký);
    mỗi dòng `— im sau vòng: dòng <so> «<d>»` có `<d>` mang `--is-ancestor|--independent` hoặc `dongGoiMergeBase(d, extname(tep)) === null`.
    `CD-9 doi-chung — kho tạm`: một hồ sơ `signed-off` với eval `--is-ancestor` (sh) và eval nhập `mergeBase` → đúng
    `trước 1 · sau 1` và hai dòng đổi trạng thái. `CD-9 khong-acceptance`: `--root` một thư mục trống → thoát ≠ 0, stderr chứa đường ấy.

- [ ] **Bước 3: Chạy, xác nhận đỏ đúng chỗ.**
  Run: `for n in 1 2 3 4 5 6 7 8 9; do bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-$n; done`
  Expected: ĐỎ ở CD-1, CD-2, CD-3, CD-4, CD-5, CD-8 (ô ngả 1–2 còn lên cờ, ô ngả 4 còn im — thông điệp nêu ô) và CD-9
  (thiếu `dem-co.mjs`); CD-6 và CD-7 có thể đã XANH (ca giữ-nguyên — chúng là lưới chống trôi, chiều đỏ ở `bo-kiem-do`,
  `doi-chung-tiem`); mọi ca `goc-vong`/`doi-chung`/`bo-kiem-do` XANH.

- [ ] **Bước 4: Ghi sổ S3.** Một dòng `decisions.jsonl` (`type: approach`, `stage: S3`, id `d-<UTC>-17`): đối chứng dương của
  E7 đổi chỗ tiêm — `gate-card.js:1247` chỉ tính cờ khi `status` là `implemented`/`verified`, nên trên bộ hồ sơ đã ký bản
  `coVangEval` ném lỗi không đổi byte nào (đối chứng sẽ im); tiêm vào bản trích của `gate-card` thay thế, cùng thông điệp ghim
  «khác ngoài merge_base_tu_tinh». `cost_if_wrong`: người đọc E7 tưởng CD-7 đo cờ trên hồ sơ đã ký — thật ra nó đo «không hồ sơ đã
  ký nào đổi phán quyết»; m luôn = 0. `serves: ["AC-7"]`.

- [ ] **Bước 5: Commit.** `git add tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs _acceptance/co-diem-re-nhanh-doc-vai/decisions.jsonl`
  · `git commit -m "test(co-diem-re-nhanh-doc-vai): ca đo CD-1…CD-9 — đỏ trước vật"`

---

### Task 2: Bộ dò dòng — ngả 1 (tuỳ chọn lệnh con) và ngả 2 (lời gọi, không chữ)

- **Phục vụ:** E1, E2, E6 · **independent: false** (cần Task 1)
- **Files:** Modify `plugins/acceptance-gate/lib/tep-lenh.cjs` (đầu tệp chú thích, `tuTinhMergeBase`, thân `coVangEval`
  đoạn đọc tệp, `module.exports`); `tests/scripts/va-loi-dot-nen.test.mjs:222` (CHỈ chuỗi tiêm của `VN-07-do`);
  `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs` (ba hàng Review Focus 1–3 vào ma trận CD-2).

**Interfaces — Produces:**
- `maKhongChuThich(text: string, duoi?: string): string[]` — cùng số dòng; chú thích thay bằng rỗng. Họ JS: `//…` và `/* … */`
  (nhiều dòng) ngoài nháy `' " \``. Đuôi khác: từ `#` đứng đầu dòng hay sau khoảng trắng, ngoài nháy `' "`. Không đuôi:
  dòng mà `trim()` bắt đầu `#` hay `//` thành rỗng (đúng hành vi cũ — VN-07 `chu-thich` xanh nguyên văn).
- `laLoiGoiMergeBase(ma: string): boolean` — thân kết bằng đúng dòng `  return hinhA(ma) || hinhB(ma);` (chuỗi tiêm của VN-07-do).
  - `hinhA`: `/\bgit(?:\s+-[Cc]\s+(?:"[^"]*"|'[^']*'|\S+))*\s+merge-base(?![\w-])/`.
  - `hinhB`: một chuỗi trong nháy có nội dung ĐÚNG `merge-base`, ký tự kế sau nháy đóng không phải `:`; trong ngoặc `(`/`[`
    mở gần nhất bên trái (không có thì đầu dòng), các đối số đứng trước — bỏ chuỗi `git`, bỏ `-C`/`-c` cùng đối số kế — không
    còn chuỗi nào.
  - Cả hai: đuôi lệnh (từ sau `merge-base` tới `;` `|` `&` `)` `]` hay hết dòng) có `--is-ancestor` hoặc `--independent` → không tính.
- `dongGoiMergeBase(text: string, duoi?: string): { so: number, dong: string } | null` — dòng đầu (1-based, `dong` = dòng gốc đã `trim()`).
- `tuTinhMergeBase(text: string, duoi?: string): boolean` — `!!dongGoiMergeBase(text, duoi)`; chữ ký cũ một đối số giữ nguyên nghĩa.

- [ ] **Bước 1:** Thêm vào ma trận CD-2 ba hàng Review Focus, khai cả `mongMoi` lẫn `mongGoc`: `nhieu-dong` (cờ · cờ),
  `thang-khong-chu-thich` — `echo "${#arr[@]} # merge-base"; B=$(git merge-base HEAD main)` sh (cờ · cờ),
  `mau-long-nhay` — `` log(`${a ? 'x' : "y"} merge-base`) `` mjs (im · cờ). Chạy `bash …/chay.sh CD-2` → vẫn ĐỎ.
- [ ] **Bước 2:** Viết bốn hàm trên; trong `coVangEval` gọi `tuTinhMergeBase(text, path.extname(rel))` (giữ nguyên văn bốn
  chuỗi ở Global Constraints); cập nhật chú thích đầu tệp (C7 nay: lời gọi, không chữ).
- [ ] **Bước 3:** `tests/scripts/va-loi-dot-nen.test.mjs:222`: thay `'return /\\bmerge-base\\b/.test(s);'` bằng
  `'  return hinhA(ma) || hinhB(ma);'`, `'return false;'` giữ nguyên. Không đổi dòng nào khác.
- [ ] **Bước 4: Verify.**
  Run: `for n in 1 2 6; do bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-$n; done && node --test tests/scripts/va-loi-dot-nen.test.mjs tests/scripts/xanh-phai-duoc-chung.test.mjs`
  Expected: `CD-1: … ca xanh`, `CD-2: … ca xanh`, `CD-6: … ca xanh`; hai bộ test `# fail 0`.
- [ ] **Bước 5: Commit** `feat(co-diem-re-nhanh-doc-vai): bộ dò nhận lời gọi merge-base, bỏ chú thích theo đuôi tệp`.

---

### Task 3: Ngả 4 — theo hàm nhập một tầng, khoá `qua`

- **Phục vụ:** E3, E4, E8 · **independent: false** (cần Task 2: `dongGoiMergeBase`, `maKhongChuThich`)
- **Files:** Modify `plugins/acceptance-gate/lib/tep-lenh.cjs`; `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs` (hàng Review Focus 4–5).

**Interfaces — Produces:**
- `hamNhapTuTinh(root: string, rel: string, text: string): { qua: string, so: number, dong: string } | null` — chỉ khi `rel` thuộc
  họ JS. Dạng nhập (trên mã đã bỏ chú thích): `import { a, b as c } from './x'` (kể cả nhiều dòng) · `import * as ns from './x'`
  + `ns.<tên>` trong tệp · `const { a, b: c } = require('./x')` · `const ns = require('./x')` + `ns.<tên>`. `export … from` không
  khớp. Giải đường: thử `''`, `.js`, `.cjs`, `.mjs`, `.ts`; sau `path.normalize` phải nằm trong `dirname(rel)`; không có/không đọc
  được → bỏ qua, không ném. Tệp nhập: gom dòng có lời gọi (`dongGoiMergeBase` từng dòng mã) theo CHỦ — khai báo cấp 0
  (`[export] [async] function N`, `[export] const|let|var N = [async] (function|(…) =>|x =>)`) sở hữu mọi dòng tới khi độ sâu
  ngoặc nhọn (đếm ngoài chuỗi) về 0, kể cả chính dòng khai báo; dòng ngoài mọi hàm = cấp module. Kết quả: tên XUẤT được nhập
  khớp một hàm chủ → `qua = '<rel tệp nhập>#<tên xuất>'`; tệp nhập có lời gọi cấp module → mọi lần nhập tính, `qua = '<rel>#'`.
  `so`/`dong` là dòng lời gọi ở tệp nhập.
- `doMergeBaseTep(root: string, rel: string): { qua?: string, so: number, dong: string } | null` — trực tiếp trước
  (`dongGoiMergeBase(text, extname)`, không `qua`), rồi `hamNhapTuTinh`.
- `chuQua(m: { qua?: string }): string` — `''` khi không `qua`; `' qua hàm <h> của <tệp>'`; `h` rỗng → `' qua cấp module của <tệp>'`.
- `coVangEval` đẩy `{ id: e.id, tep: rel, ...(r.qua ? { qua: r.qua } : {}) }` (dừng ở tệp lệnh đầu tiên có kết quả, như cũ).

- [ ] **Bước 1:** Thêm hàng `giai-duong` (CD-3: `require('./kit')` → `kit.cjs#mergeBase`; `./sub/kit.mjs` → cờ; CD-4: `./../x/kit.mjs`
  và tệp nhập không có → im, không ném) và `mui-ten` (CD-3: tệp nhập chỉ có `export const mergeBase = (r) => git(r, 'merge-base', 'HEAD', 'origin/main');`,
  tệp lệnh nhập `{ git }` → im; nhập `{ mergeBase }` → cờ `#mergeBase`). Chạy CD-3, CD-4 → ĐỎ.
- [ ] **Bước 2:** Viết ba hàm, đổi đoạn đọc tệp trong `coVangEval` sang `doMergeBaseTep`; xuất `hamNhapTuTinh`, `doMergeBaseTep`, `chuQua`.
- [ ] **Bước 3: Verify.**
  Run: `for n in 1 2 3 4 8; do bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-$n; done && node --test tests/scripts/va-loi-dot-nen.test.mjs tests/scripts/xanh-phai-duoc-chung.test.mjs`
  Expected: năm dòng `CD-<n>: … ca xanh`; `# fail 0`.
- [ ] **Bước 4: Commit** `feat(co-diem-re-nhanh-doc-vai): theo hàm nhập một tầng cùng thư mục, cờ mang qua`.

---

### Task 4: Ba bên đọc nêu «qua …»

- **Phục vụ:** E5, E7 · **independent: false** (cần Task 3: `chuQua`, khoá `qua`)
- **Files:** Modify `plugins/feature-loop/scripts/s4-args.mjs:450-454`; `plugins/acceptance-gate/scripts/gate-card.js:1569`;
  `plugins/feature-loop/workflows/acceptance-verify.js:76-77` (CHỈ chú thích khai args — ngoài `DUNG-BANG`).

**Interfaces:** Consumes `chuQua(m)` (Task 3). Produces: `args.coVangEval.mergeBase: [{ id, tep, qua? }]` với `tep` ở ca có `qua`
= `<tệp lệnh>` + `chuQua(m)` (nối sẵn để bảng điều kiện tự chứa của workflow in đúng chữ mà không đổi `DUNG-BANG`).

- [ ] **Bước 1:** `s4-args.mjs`: `const chuQua = m => (typeof tepLenh.chuQua === 'function' ? tepLenh.chuQua(m) : '')`; dòng cảnh
  báo `… tệp lệnh ${m.tep}${chuQua(m)} tự tính điểm rẽ nhánh (merge-base); …` (ca trực tiếp không đổi byte); `coVangChoBang.mergeBase
  = cv.mergeBase.map(m => (m.qua ? { ...m, tep: m.tep + chuQua(m) } : m))`.
- [ ] **Bước 2:** `gate-card.js`: hàm cục bộ `chuQuaThe(m)` `require` lib trong `try`, lỗi → `''`; dòng thẻ `${m.id} → ${m.tep}${chuQuaThe(m)}`.
  Bản trích `merge_base_tu_tinh` giữ đối tượng của lib nguyên (có `qua`, không nối chữ).
- [ ] **Bước 3:** `acceptance-verify.js:76`: chú thích `mergeBase: [{id, tep, qua?}]` + một dòng «ca qua hàm nhập: `tep` đã mang chữ
  «qua hàm … của …» do s4-args nối». Không chạm dòng nào giữa hai marker `DUNG-BANG`.
- [ ] **Bước 4: Verify.**
  Run: `bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-5 && bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-7 && node --test tests/scripts/va-loi-dot-nen.test.mjs tests/scripts/xanh-phai-duoc-chung.test.mjs tests/workflows/acceptance-verify.test.mjs`
  Expected: `CD-5: … ca xanh`, `CD-7: … ca xanh`; `# fail 0` (XC-05 `co-c7`, `CO_C7` của thẻ giữ nguyên).
- [ ] **Bước 5: Commit** `feat(co-diem-re-nhanh-doc-vai): s4-args, thẻ và bảng điều kiện nêu «qua hàm … của …»`.

---

### Task 5: Bộ đếm `rang/dem-co.mjs`

- **Phục vụ:** E9 · **independent: false** (cần Task 3: `doMergeBaseTep`, `dongGoiMergeBase`; độc lập với Task 4)
- **Files:** Create `_acceptance/co-diem-re-nhanh-doc-vai/rang/dem-co.mjs`.

**Interfaces:** CLI `node _acceptance/co-diem-re-nhanh-doc-vai/rang/dem-co.mjs --root <kho>`. `KIT` = ba cấp trên thư mục tệp
(suy từ `import.meta.url`); lib sau vòng = `KIT/plugins/acceptance-gate/lib/tep-lenh.cjs`; lib gốc = `git -C KIT archive
80b199b56 plugins` vào thư mục tạm (kiểm tổ tiên như Global Constraints). Hồ sơ đã ký = `<kho>/_acceptance/*/contract.md` có
status trong `DA_THONG_CONG_2` (`KIT/plugins/acceptance-gate/lib/workspace-record.cjs`). `files = dsTepGit(kho)` một lần; mỗi hồ sơ
gọi `coVangEval` của cả hai lib. stdout:
`trước N · sau M` · `<slug> <id> <tệp> — im sau vòng: dòng <so> «<dòng>»` (dòng cũ = dòng đầu mà `tuTinhMergeBase` gốc nhận) ·
`<slug> <id> <tệp> — mới lên[ qua <qua>]: dòng <so> «<dòng>»` (từ `doMergeBaseTep`). `<kho>/_acceptance` vắng → stderr
`dem-co: không có thư mục _acceptance ở <kho>`, thoát 2; gốc vòng không tới được → stderr nêu sha, thoát 2.

- [ ] **Bước 1:** Viết tệp theo Interfaces.
- [ ] **Bước 2: Verify.** Run: `bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-9 && node _acceptance/co-diem-re-nhanh-doc-vai/rang/dem-co.mjs --root . | head -3`
  Expected: `CD-9: 3 ca xanh`; dòng đầu `trước 710 · sau 660` hoặc gần (số S1 của bộ dò mẫu; lệch thì đọc từng dòng đổi trạng
  thái và ghi số thật vào báo cáo, không sửa số S1 trong hồ sơ).
- [ ] **Bước 3: Commit** `feat(co-diem-re-nhanh-doc-vai): bộ đếm cờ trước/sau trên hồ sơ đã ký`.

---

### Task 6: Chữ người đọc — CHANGELOG và tài liệu cờ

- **Phục vụ:** không eval nào (luật Language + đổi hành vi phải có mục «Chưa phát hành»); nêu chiều Ai bị ảnh hưởng của AC-9
  · **independent: true** (chỉ chữ; làm được bất cứ lúc nào sau Task 1)
- **Files:** Modify `CHANGELOG.md` (mục mới ĐẦU `## Chưa phát hành`); `plugins/acceptance-gate/skills/acceptance/references/eval-executors.md:327-330`.
  Đã tìm: `GUIDE.md` không có đoạn nào tả cờ này (chỉ dòng `fetch-depth`) — không chạm; `commands/acceptance-card.md:91` nói chung
  «tệp lệnh tự tính điểm rẽ» — đúng sau vòng, không chạm.

- [ ] **Bước 1: CHANGELOG** — `### Cờ «tệp lệnh tự tính điểm rẽ nhánh» nhận lời gọi, không nhận chữ (hồ sơ `co-diem-re-nhanh-doc-vai`, T3)`:
  - **Đổi gì:** phép kiểm tổ tiên (`--is-ancestor`, `--independent`) không còn lên cờ; `--fork-point`, `--octopus` vẫn lên ·
    chữ trong thông điệp, chú thích cuối dòng, khối `/* */`, chuỗi `merge-base` không đứng đầu lời gọi và khoá đối tượng không
    lên cờ · eval mà tệp lệnh nhập ĐÚNG TÊN một hàm tính điểm rẽ từ tệp cùng thư mục (hay thư mục con) nay lên cờ; dòng
    `s4-args`, dòng thẻ và lý do ở bảng điều kiện nêu «qua hàm <hàm> của <tệp>», bản trích thẻ thêm khoá `qua`. Ca trực tiếp:
    chữ như trước từng byte. Cờ vẫn chỉ đọc — không phán quyết nào đổi.
  - **Ai bị ảnh hưởng:** kho có tệp lệnh gọi hàm phụ tính điểm rẽ — số dòng vàng có thể TĂNG (đo S1: onehub-inventory 157 → 191;
    kho kit 710 → 660). Ca so tương đối (điểm rẽ là cây được đo) VẪN mang cờ — phân vai ngoài vòng, về hạt giống
    `docs/plans/2026-11-28-hat-giong-dua-moc-so-cho-lenh.md`. Giới hạn đã khai: lời gọi không phải git mà chuỗi đầu là
    `merge-base` (`.includes('merge-base')`) vẫn lên cờ; không theo nhập hai tầng, `../`, `source` của shell, nhập của Python,
    tiến trình con; cờ vẫn theo tệp (tệp chạy chung có ca tính điểm rẽ làm mọi eval gọi nó mang cờ).
  - **Kho tiêu thụ làm gì khi nhận:** không bắt buộc. Muốn xem trước số cờ đổi trên hồ sơ đã ký của kho: từ bản kit chạy
    `node _acceptance/co-diem-re-nhanh-doc-vai/rang/dem-co.mjs --root <kho>`. Dòng vàng mới «qua hàm …» ở ca mốc chiều đỏ → đưa
    mốc so vào lệnh (đối số hay sha ghim) thay vì gọi hàm tính điểm rẽ lúc chạy.
- [ ] **Bước 2: eval-executors.md** — câu «A command file that computes its own branch point (`git merge-base …`) is this trap in
  disguise» thành: «…computes its own branch point — a `git merge-base` call that prints one (not `--is-ancestor`/`--independent`),
  in the file itself or in a function it imports by name from a file in its own folder — is this trap in disguise. Text in a
  message or a comment does not raise the flag; a flag raised through an import names the function and its file.» Phần còn
  lại của gạch đầu dòng giữ nguyên.
- [ ] **Bước 3: Verify.** Run: `node --test tests/plugins/lop-nhin-thay.test.mjs tests/plugins/ra-co-ten.test.mjs tests/scripts/hang-pr.test.mjs tests/scripts/tcg-lenh-ho-so.test.mjs 2>&1 | grep -E "^# (pass|fail)" && grep -c "co-diem-re-nhanh-doc-vai" CHANGELOG.md`
  (các bộ test đọc `CHANGELOG.md`/`eval-executors.md`). Expected: `# fail 0`; số ≥ 1.
- [ ] **Bước 4: Commit** `docs(co-diem-re-nhanh-doc-vai): CHANGELOG và mô tả cờ điểm rẽ nhánh`.

---

### Cuối S3 (không phải task — kiểm trọn trước khi trình S4)

Run: `for n in 1 2 3 4 5 6 7 8 9; do bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-$n || exit 1; done && node --test tests/scripts/va-loi-dot-nen.test.mjs tests/scripts/xanh-phai-duoc-chung.test.mjs tests/workflows/acceptance-verify.test.mjs && node plugins/acceptance-gate/scripts/product-map.mjs --root .`
Expected: chín dòng `CD-<n>: … ca xanh`; `# fail 0`; product-map không đổi `PRODUCT-MAP.md` (dòng của hồ sơ đã có từ Gate 1);
`git status` sạch ngoài `duong-nen.md` và `docs/handoff/` (không chạm).

Thứ tự: 1 → 2 → 3 → 4 → 5 → 6 (Task 6 đặt được bất cứ đâu sau 1; Task 5 đặt được trước Task 4).
