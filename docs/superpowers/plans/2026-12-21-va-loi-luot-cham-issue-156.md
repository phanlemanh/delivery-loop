# Vá bốn lỗi lượt chấm (issue 156) — kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lượt chấm của kit thôi tự làm hỏng mình ở bốn chỗ của issue 156: đối chứng không đỏ giả vì phụ thuộc nối liên kết, thử lại cùng lượt mang được eval xanh, mang sang xét tệp đổi từ sha gốc, eval giao diện có nguồn do máy chốt và tệp chạy lạc vào hồ sơ được gọi tên.

**Architecture:** Bốn bản sửa nhỏ trên ba tệp đã có — kịch bản đối chứng và bộ đọc của nó trong `acceptance-verify.js`, bộ lập kế hoạch mang sang `carry-plan.mjs`, bộ sinh args `s4-args.mjs` — cộng một hàm đọc trong `lib/tep-lenh.cjs`. Không tệp mã mới ngoài tệp ca thử; mọi khuôn bên viết → bên đọc đo khứ hồi.

**Tech Stack:** Node ≥ 20 (`node:test`, ESM `.mjs`, CJS `.cjs`), bash, git.

**Spec:** `_acceptance/va-loi-luot-cham-issue-156/design.md` + `contract.md` (đã duyệt, commit `e267af875`) · tên ca ghim ở `evals.yaml` và `rang/chay.sh`.

## Global Constraints

- Kịch bản lượt đối chứng không dùng `rm` hay `rmdir`; trần tổng `BL_TRAN_TONG_GIAY = 480` không đổi; trần sao **60 giây cho cả lượt**, tính trong trần tổng.
- Ngoài `uname -s` = `Darwin` kịch bản không bao giờ gọi `cp -c`.
- Dòng dấu phụ thuộc đúng khuôn `__BL_MT <sao|lien-ket|vang> <đường tương đối>`; dấu xấu nhất thắng: `vang` > `lien-ket` > `sao`.
- Hỏi-1 = lối A: lệnh thoát khác kỳ vọng trên `lien-ket`/`vang` → `n-a` «không so được»; trên `sao` → `red`; xanh luôn xanh; không dấu → như cũ.
- Hỏi-2 = lối A: sao cho mọi kho, không khoá cấu hình mới.
- Đường đọc-cũ: sổ chạy không có `round-tally`/`ts`/`sha` và đầu ra đối chứng không có `__BL_MT` đọc như trước vòng.
- Phán quyết và danh sách mục trong / ngoài hợp đồng không đổi vì nhãn mới (AC-8). Không chạm `plugins/dispatch`.
- Mọi phép đo mới: đối chứng dương trên cùng fixture + ca phá thử ghim thông điệp (MEASURE-BIRTH-CLAUSE). Fixture do mã sinh; đường suy từ vị trí tệp ca.
- Một tệp ca: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs` (`node:test`); tên ca đúng như `rang/chay.sh` liệt (`VL-0n <tên>`, `VL-0n-do <tên>`). Trợ giúp chung ở `tests/scripts/va-loi-luot-cham-issue-156.fixture.mjs` (không đuôi `.test.mjs` nên không bị gom chạy riêng). Mỗi tệp ≤ 800 dòng.
- Chữ người đọc tiếng Việt theo `CONTEXT.md`; commit `<type>(va-loi-luot-cham-issue-156): …` tiếng Việt, kết bằng dòng `Co-Authored-By`.

## Review Focus

1. **Kho nhiều gói, sao được một phần** — `node_modules` gốc `sao`, gói con hết trần `lien-ket`; lệnh đỏ phải ra `n-a` (ca VL-03 hon-hop, Task 1).
2. **Sao dở khi hết trần** — bản sao dở không được nằm ở đường `node_modules` của worktree, nếu không lệnh chạy trên phụ thuộc thiếu mà dấu nói `lien-ket` (ca VL-02 qua-tran-sao, Task 1).
3. **Lần chấm bị chặn chết trước khi ghi dòng eval** — `round-tally` có mà không dòng eval cùng `ts`: nguồn phải lùi về lần chấm trước đó có dòng eval, không được ra «không mang gì» (ca VL-04 khong-lan-cham, Task 2).
4. **Sha gốc đã bị xoá khỏi kho** (rebase, ghim lại) — eval chạy lại với lý do có tên, không ngã (ca VL-05 sha-khong-doc-duoc, Task 3).
5. **Tệp cũ chưa theo dõi trong `evidence/` từ lượt trước** — không bị nêu là tệp lạ của lượt này (ca VL-07 tep-cu, Task 5).

---

### Task 1: Lượt đối chứng dựng phụ thuộc bằng bản sao, bên đọc biết môi trường (L1a + L1b · AC-1, AC-2, AC-3)

`independent: false` (cùng tệp workflow với Task 5, 6) · phục vụ E1, E2, E3.

**Files:**
- Modify: `plugins/feature-loop/workflows/acceptance-verify.js` — `LENH_BASELINE` (dòng ~1202–1211, vế `for m in … ln -s …`), `docBaseline` (~1259–1283), vùng `baselineKetQua`/`baselineStatus`/`baselineKhongDo` (~2161–2220), dòng run-log `baseline-khong-do` (~2322)
- Create: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`, `tests/scripts/va-loi-luot-cham-issue-156.fixture.mjs`

**Interfaces:**
- Produces (workflow, nội bộ): hằng `BL_TRAN_SAO_GIAY = 60`; biến kịch bản `TRAN_SAO=60` ở dòng đầu `LENH_BASELINE` (ca thử thay chuỗi `TRAN_SAO=60` → `TRAN_SAO=2` trên kịch bản đã rút để đi nhánh quá trần); `docBaseline(dauRa, cmds)` trả thêm `mt: 'sao' | 'lien-ket' | 'vang' | null` (dấu xấu nhất, `null` khi không dòng `__BL_MT`) và `mtDong: [{ dau, duong }]`.
- Produces (fixture): `khoTam({ nodeModules: string[] }) → { root, base, head }` (kho git tạm, mỗi đường trong `nodeModules` có một tệp `pkg/index.js`); `rutKichBan({ root, base, cmds }) → string` (chạy workflow qua `runWorkflow` của `tests/workflows/harness.mjs`, bắt lời giao vai baseline, trả `kichBanTuLenhGhi(lenhGhiBaseline(prompt))`); `chayKichBan(kb, { path?: string[], env? }) → { out, code }` (ghi vào tệp tạm, `bash` với `PATH` đặt trước bằng thư mục `cp`/`uname` thế); `cpThe(hanh_vi)` sinh thư mục chứa `cp` thế: `'that'` (chép bằng `/bin/cp -R` bỏ cờ lạ), `'loi-lan-dau'`, `'loi'`, `'ngu'` (ngủ 30 giây), mỗi lần gọi ghi đối số vào `cp.log`; `lnThe()` sinh `ln` luôn thoát 1; `unameThe(ten)` in `ten`.

- [ ] **Step 1: Viết ca đỏ AC-1, AC-2** — trong `describe('AC-1')`/`describe('AC-2')`:
  - `VL-01 sao-gia-lap`: kho có `node_modules` và `pkg/node_modules`; `cp` thế `'that'`; đầu ra có đúng hai dòng `__BL_MT sao node_modules` và `__BL_MT sao pkg/node_modules`; trong lúc chạy lệnh eval `test ! -L node_modules && test -f node_modules/pkg/index.js && echo x >> node_modules/pkg/index.js` thoát 0; sau đó tệp nguồn không đổi băm; sau kịch bản `git worktree list` không còn `agk-baseline`.
  - `VL-01 sao-that`: không `cp` thế; dò khả năng máy (`cp -cR` thành công trên một thư mục tạm cùng ổ đĩa khi Darwin, `cp -R --reflink=always` khi khác) → in `# kha-nang: <co|khong>`; có → đòi `sao`, không → đòi `lien-ket`.
  - `VL-01 khong-node-modules`: kho không có `node_modules` → đầu ra không chứa `__BL_MT`; dòng `__BL 1 xong 0` như bản trước.
  - `VL-01-do bo-sao`: bản nguồn workflow tiêm `cp -R --reflink=always`→`false &&` và `cp -cR`→`false &&` (kiểm chuỗi đã đổi) → ca sao-gia-lap đỏ với thông điệp ghim «không có dòng __BL_MT sao».
  - `VL-02 lui-lien-ket`: `cp` thế `'loi'` → `__BL_MT lien-ket node_modules`, `node_modules` là liên kết, lệnh eval vẫn chạy (`__BL 1 xong`).
  - `VL-02 qua-tran-sao`: `cp` thế `'ngu'`, `TRAN_SAO=2` → `lien-ket`; trong worktree có `.agk-mt-hong.1` hoặc không có bản dở; `node_modules` là liên kết; thời gian chạy < 30 giây.
  - `VL-02 vang`: `cp` thế `'loi'` và `ln` thế luôn thoát 1 (cùng thư mục PATH thế) → `__BL_MT vang node_modules`, lệnh eval vẫn chạy.
  - `VL-02 ngoai-darwin`: `uname` thế in `Linux`, `cp` thế `'loi'` → `cp.log` không có dòng nào chứa đối số `-cR` hay `-c`.
  - `VL-02 khong-rm`: kịch bản đã rút không khớp `/(^|[\s;&|(])(rm|rmdir)\s/m`.
  - `VL-02-do bo-lui`: tiêm bỏ vế `ln -s` của nhánh lùi → ca lui-lien-ket đỏ với «không có dòng __BL_MT lien-ket».
- [ ] **Step 2: Chạy, thấy đỏ** — `bash _acceptance/va-loi-luot-cham-issue-156/rang/chay.sh AC-1` và `AC-2` → `not ok` cho mọi ca dương (không dòng `__BL_MT`), ca `-do` xanh hay đỏ không quan trọng ở bước này.
- [ ] **Step 3: Sửa vế phụ thuộc của `LENH_BASELINE`** — thay vòng `ln -s` bằng: trước vòng `MT_HAN=$(( $(date +%s) + TRAN_SAO )); [ "$MT_HAN" -gt "$HAN" ] && MT_HAN=$HAN; k=0`; mỗi `m`: bỏ qua nếu `$WT/$m` đã có hoặc cha không có (như cũ); thử (1) `cp -R --reflink=always`, (2) khi `[ "$(uname -s)" = Darwin ]` và `stat -f %d` của `$R/$m` bằng của `$WT` thì `cp -cR`, mỗi lần chạy nền có canh `MT_HAN` theo đúng khuôn `P`/`G`/`dung` của `BL_KHOI`; thất bại mà đích đã có thì `mv` sang `$WT/.agk-mt-hong.$k`; (3) `ln -s` → `lien-ket`, `ln` lỗi → `vang`. In `${DAU_BL}_MT <dấu> $m` cho từng thư mục.
- [ ] **Step 4: Chạy AC-1, AC-2 xanh** — `bash …/rang/chay.sh AC-1 && bash …/rang/chay.sh AC-2` → `# fail 0`.
- [ ] **Step 5: Viết ca đỏ AC-3** — chạy workflow qua `runWorkflow` với vai baseline trả `dauRa` dựng sẵn (dòng `__BL_GHI dung` khớp `dongGhiDung`), một eval `E1` cmd `false` (kỳ vọng 0, HEAD thoát 0):
  - `VL-03 lien-ket-do`: dấu `lien-ket`, `__BL 1 xong 1` → khối E1 của báo cáo `baseline: n-a`; `result.baselineKhongDo.lenh` có mục cho cmd với `ly_do` chứa «phụ thuộc nối liên kết»; `runLog` có dòng `kind:"baseline-khong-do"` mang lý do ấy.
  - `VL-03 vang-do`: dấu `vang` → như trên, lý do chứa «phụ thuộc không dựng được».
  - `VL-03 lien-ket-xanh`: dấu `lien-ket`, `xong 0` → `baseline: green`.
  - `VL-03 sao-do`: dấu `sao`, `xong 1` → `baseline: red`.
  - `VL-03 doc-cu`: không dòng `__BL_MT`, `xong 1` → `baseline: red`, không dòng `baseline-khong-do`.
  - `VL-03 hon-hop`: hai dòng `sao` rồi `lien-ket` → `n-a`; đảo thứ tự hai dòng → cùng kết quả.
  - `VL-03 khu-hoi`: đầu ra do chính kịch bản thật in (`rutKichBan` + `chayKichBan` với `cp` thế `'loi'`, lệnh `false`) đi qua workflow → `n-a`.
  - `VL-03 the`: ghi `run-log.jsonl` + `evidence-report.md` của kết quả `lien-ket-do` vào hồ sơ tạm; `node plugins/acceptance-gate/scripts/gate-card.js --root <tạm> --slug <s> --gate 2 --extract` → số eval đối chứng đỏ bằng 0.
  - `VL-03-do bo-doc-dau`: tiêm bỏ phép đọc `__BL_MT` → ca lien-ket-do đỏ nêu «baseline: red».
  - `VL-03-do chi-dau-dau`: tiêm «chỉ lấy dòng dấu đầu tiên» → ca hon-hop đỏ nêu «baseline: red».
- [ ] **Step 6: Chạy, thấy đỏ** — `bash …/rang/chay.sh AC-3` → `not ok` ở lien-ket-do, vang-do, hon-hop, khu-hoi.
- [ ] **Step 7: Sửa bên đọc** — `docBaseline` đọc `^__BL_MT (sao|lien-ket|vang) (.+)$` thành `mt` (xấu nhất) và `mtDong`. Sau khi có `baselineByCmd`: hàm `baselineStatus` trả `'n-a'` khi kết quả sẽ là `red` mà `mt ∈ {lien-ket, vang}`; `baselineKhongDo` thêm mục cho các lệnh ấy (lý do: `lien-ket` → «lệnh đỏ trên code cũ khi phụ thuộc nối liên kết — không so được»; `vang` → «… phụ thuộc không dựng được — không so được»); khi có mục ấy mà không `baselineHaTang`, run-log có một dòng `kind:"baseline-khong-do"` với `ly_do` đó và `so_lenh` = số lệnh không so được. `baselineTron` giữ như hôm nay.
- [ ] **Step 8: Chạy AC-1..AC-3 xanh, bộ thử workflow không lùi** — `bash …/rang/chay.sh AC-3` → `# fail 0`; `bash tests/workflows/run-tests.sh` → thoát 0.
- [ ] **Step 9: Commit** — `fix(va-loi-luot-cham-issue-156): lượt đối chứng sao phụ thuộc, đỏ trên liên kết thành «không so được»`.

### Task 2: Thử lại cùng lượt mang eval xanh của chính lần bị chặn (L2 · AC-4)

`independent: false` (cùng tệp với Task 3) · phục vụ E4.

**Files:**
- Modify: `plugins/feature-loop/scripts/carry-plan.mjs` — `plan()` (~230–326), `planSuites()` (~345–384), `planInputs()` (~402–422), CLI (`round < 2` ở ~459)
- Modify: `plugins/feature-loop/scripts/s4-args.mjs` — khối `THU-LAI-CUNG-ROUND` (~593–634), điều kiện `round >= 2` quanh `planSuites`/`planInputs` (~781, ~823)
- Test: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`

**Interfaces:**
- Produces: `nguonLanCham(lines, round) → { ts: string | null, round: number | null }` (export từ `carry-plan.mjs`) — dòng `round-tally` cuối có `round ≤ round` và có ≥ 1 dòng eval (`evalId`, không `kind`) cùng `ts`; không có → `{ ts: null, round: round - 1 }`. `plan`, `planSuites` lấy dòng nguồn bằng hàm này; `planInputs` đổi `l.round < round` thành `l.round <= round`.

- [ ] **Step 1: Viết ca đỏ** (`describe('AC-4')`), sổ chạy dựng bằng mã:
  - `VL-04 cung-luot-mang`: lượt 2 có hai `round-tally` — lần A (`ts` T1, BLOCKED: E1 xanh, `SUITE-x` xanh, E2 `cannot_run`) — gọi `plan({ round: 2, deltaFiles: [] })` → `carriedEvals` có E1 với `runId` gốc, `rerun` có E2; `planSuites({ round: 2, coAnchor: true, … })` mang `SUITE-x`.
  - `VL-04 luot-1`: như trên ở lượt 1 → E1 mang; CLI `carry-plan.mjs --round 1 --no-delta …` thoát 0.
  - `VL-04 suite-va-inputs`: eval khai băm đầu vào chạy ở lần bị chặn của lượt 2 → `planInputs({ round: 2 })` mang nó.
  - `VL-04 khong-lan-cham`: lượt 2 chưa có `round-tally` nào → nguồn là lần chấm cuối của lượt 1; lượt 2 có `round-tally` mà không dòng eval cùng `ts` → cũng lùi về lượt 1.
  - `VL-04 doc-cu`: sổ không có `round-tally` → kết quả bằng đúng kết quả của bản trước vòng (so với `plan` nạp từ `git show HEAD~:plugins/feature-loop/scripts/carry-plan.mjs` ghi ra tệp tạm).
  - `VL-04 s4-args`: kho tạm có hồ sơ, sổ với lần chấm lượt 1 BLOCKED vì hạ tầng (mục chặn mang nhãn `chet`) → `s4-args.mjs` (không `--round`) in dòng «thử lại CÙNG round» có 7 ký tự đầu của sha lần ấy và «--carry-anchor»; chạy lại với `--carry-anchor <sha>` ở lượt 1 → args có `carriedEvals` gồm E1; chạy lượt 1 không cờ → thoát 0, không `carriedEvals`.
  - `VL-04-do chi-luot-truoc`: tiêm `nguonLanCham` luôn trả `{ ts: null, round: round - 1 }` → ca cung-luot-mang đỏ nêu «E1 không được mang».
- [ ] **Step 2: Chạy, thấy đỏ** — `bash …/rang/chay.sh AC-4`.
- [ ] **Step 3: Sửa** — thêm và dùng `nguonLanCham`; nguồn eval là dòng eval cùng `ts` (khi có) thay cho `round === prevRound`; luật sha thuần nhất áp trên dòng nguồn; CLI nhận `--round` ≥ 1 (thông điệp: «--round phải là số nguyên ≥ 1»); `s4-args` in thêm `— thử lại với --carry-anchor <sha7>` vào dòng BLOCKED-hạ-tầng (sha từ `cuoi.sha`), và chạy `planSuites`/`planInputs`/in lý do khi `round >= 2 || flags['carry-anchor']`.
- [ ] **Step 4: Chạy xanh** — `bash …/rang/chay.sh AC-4`; `node tests/workflows/carry-plan.test.mjs`; `node tests/scripts/s4-args-delta.test.mjs` → thoát 0.
- [ ] **Step 5: Commit** — `fix(va-loi-luot-cham-issue-156): thử lại cùng lượt mang eval xanh của lần bị chặn`.

### Task 3: Mang sang xét cả tệp đổi từ sha gốc (L3 · AC-5)

`independent: false` · phục vụ E5.

**Files:**
- Modify: `plugins/feature-loop/scripts/carry-plan.mjs` — `plan()` thêm tham số, `planSuites()` thêm tham số, CLI; export mới
- Modify: `plugins/feature-loop/scripts/s4-args.mjs` — lời gọi `planSuites` (~775)
- Test: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`

**Interfaces:**
- Produces: `boDocTepDoiGit(cwd) → (sha: string) => string[] | null` (export; `git diff --name-only <sha> HEAD`, cache theo sha, `null` khi sha không đọc được hay không phải kho git). `plan({ …, tepDoiTu })` và `planSuites({ …, tepDoiTu })`: `tepDoiTu` tuỳ chọn; vắng → hành vi cũ. Không lọc vật-ngoài-hồ-sơ: tệp nào khớp `paths` của eval thì theo định nghĩa không phải ngoài vật (luật `laNgoaiVat` của `s4-args`), nên phép so `paths` cho cùng kết quả.
- Lý do chạy lại (chữ ghim): `tệp ${f} đổi sau sha gốc ${sha7}` · `không đọc được sha gốc ${sha7}`.

- [ ] **Step 1: Viết ca đỏ** (`describe('AC-5')`), kho git tạm ba commit S → A → HEAD:
  - `VL-05 doi-truoc-neo`: `src/a.js` đổi giữa S và A; E1 `paths: [src/a.js]`, dòng gốc sha S, neo A, `deltaFiles` (A..HEAD) rỗng → E1 ở `rerun`, lý do chứa `src/a.js` và 7 ký tự của S; E2 `paths: [src/b.js]` (không đổi) được mang.
  - `VL-05 neo-trung-goc`: neo = S → E1 chạy lại vì delta neo (như cũ); không đổi gì giữa S và HEAD → E1 mang.
  - `VL-05 ho-so-khong-tinh`: chỉ `_acceptance/x/notes.md` đổi giữa S và A → E1 mang.
  - `VL-05 sha-khong-doc-duoc`: dòng gốc mang sha `deadbeef…` không có trong kho → E1 chạy lại, lý do «không đọc được sha gốc».
  - `VL-05 khong-sha`: dòng gốc không `sha` → kết quả như bản trước vòng.
  - `VL-05 s4-args`: cùng kho, `s4-args.mjs --round 2 --carry-anchor A` → args không có E1 trong `carriedEvals`, stderr nêu `src/a.js`; đối chứng dương neo = S với cây không đổi → E1 trong `carriedEvals`.
  - `VL-05 bo-test`: `feature_loop.suite_paths` khai `<khoá> src/a.js` và `<khoá2> src/b.js`, dòng `SUITE-` mang sha S, neo A → khoá chạy lại với lý do nêu `src/a.js`; khoá2 được mang.
  - `VL-05-do chi-delta-neo`: tiêm `plan` bỏ phép xét `tepDoiTu` → ca doi-truoc-neo đỏ nêu «E1 được mang dù src/a.js đổi sau sha gốc».
  - `VL-05-do s4-args-khong-truyen`: tiêm CLI `carry-plan` không truyền `tepDoiTu` vào `plan` (bản sao trọn `plugins/feature-loop/scripts`) → ca s4-args đỏ nêu «E1 được mang».
- [ ] **Step 2: Chạy, thấy đỏ** — `bash …/rang/chay.sh AC-5`.
- [ ] **Step 3: Sửa** — trong `plan`, sau phép so `deltaFiles`: nếu có `tepDoiTu` và `shaGoc` → `tepDoiTu(shaGoc)`; `null` → chạy lại; có tệp khớp `paths` → chạy lại. `planSuites` làm giống với sha gốc của dòng `SUITE-`. CLI dựng `boDocTepDoiGit(dirname(evals))` và truyền; `s4-args` dựng `boDocTepDoiGit(root)` cho `planSuites`. `s4-args` in lý do mới qua bộ lọc lý do đang có (thêm hai mẫu chữ vào regex in lý do).
- [ ] **Step 4: Chạy xanh** — `bash …/rang/chay.sh AC-5` và `AC-4`; `node tests/workflows/carry-plan.test.mjs`.
- [ ] **Step 5: Commit** — `fix(va-loi-luot-cham-issue-156): mang sang xét cả tệp đổi từ sha gốc`.

### Task 4: Eval giao diện không khai `ref` nhận nguồn do máy chốt (L4a · AC-6)

`independent: false` (cùng tệp `s4-args.mjs` với Task 2–3) · phục vụ E6.

**Files:**
- Modify: `plugins/acceptance-gate/lib/tep-lenh.cjs` — hàm mới + export
- Modify: `plugins/feature-loop/scripts/s4-args.mjs` — sau vòng giải `cmd`/`ref` (~229–244)
- Test: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`

**Interfaces:**
- Produces: `REF_GIAO_DIEN_THU_TU = ['config:executors.ui-check', 'config:executors.design.ui_check', 'config:capture.ui']`; `refGiaoDienCua(configPath, configText) → string | null` — phần tử đầu mà `EC.isAuthenticVerifier(ref, path.dirname(configPath), configPath, configText).ok`.
- Cảnh báo (chữ ghim): `s4-args: cảnh báo: eval ${id} (ui-check) không khai ref và config không có khoá nào trong executors.ui-check, executors.design.ui_check, capture.ui — khai «ref: config:<khoá>» cho eval`.

- [ ] **Step 1: Viết ca đỏ** (`describe('AC-6')`), kho tạm có hồ sơ với eval `E1 executor: ui-check` không `ref`:
  - `VL-06 dat-ref`: config khai `executors.ui-check` → args E1 `ref = 'config:executors.ui-check'`.
  - `VL-06 thu-tu`: config khai cả `capture.ui` và `executors.design.ui_check` → `ref = 'config:executors.design.ui_check'`.
  - `VL-06 tu-khai`: E1 khai `ref: config:capture.ui` → giữ.
  - `VL-06 khong-khoa`: config không có khoá nào → không `ref`, không `refKhongNguon`, stderr có đúng một dòng cảnh báo ghim, thoát 0.
  - `VL-06 chot-verifier`: chạy workflow (`runWorkflow`) với args có E1 `ref` như VL-06 dat-ref và tác tử tổng hợp viết `verifier: tác tử tự điền` → báo cáo `verifier: config:executors.ui-check`; `isAuthenticVerifier` trên giá trị ấy với config của kho tạm → `ok`.
  - `VL-06-do bo-dat-ref`: tiêm bỏ lời gọi `refGiaoDienCua` → ca dat-ref đỏ nêu «E1 không có ref».
  - `VL-06-do khong-hoi-ben-doc`: tiêm `refGiaoDienCua` trả phần tử đầu không hỏi bên đọc → ca thu-tu đỏ nêu «ref là config:executors.ui-check».
- [ ] **Step 2: Chạy, thấy đỏ** — `bash …/rang/chay.sh AC-6`.
- [ ] **Step 3: Sửa** — viết `refGiaoDienCua`; trong `s4-args`, với `e.executor === 'ui-check' && !e.ref`: gọi nó (khi `tepLenh` nạp được), có giá trị → `e.ref`, không → cảnh báo ghim.
- [ ] **Step 4: Chạy xanh** — `bash …/rang/chay.sh AC-6`; `node tests/scripts/s4-args-judgment-inputs.test.mjs` → thoát 0.
- [ ] **Step 5: Commit** — `fix(va-loi-luot-cham-issue-156): eval giao diện không khai ref nhận nguồn theo ba khoá`.

### Task 5: Tệp chạy lạc vào hồ sơ được gọi tên (L4b · AC-7)

`independent: false` (cùng tệp workflow với Task 1) · phục vụ E7.

**Files:**
- Modify: `plugins/feature-loop/workflows/acceptance-verify.js` — `UI_TAM_TAO` (~1498), lời giao ui (~1662), `lenhChep` + xử lý kết quả chép (~1712–1735), chuỗi hậu xử lý `report` (~2675)
- Test: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`

**Interfaces:**
- Produces: tệp mốc `${UI_TAM}.bat-dau` (tạo một lần bởi `UI_TAM_TAO`: `[ -e X ] || : > X`); dấu `__ANH_LA <đường tương đối gốc kho>` do `lenhChep` in cho mỗi tệp chưa theo dõi dưới `EVD`, mới hơn tệp mốc (`-nt`), không có cùng tên trong `UI_TAM`; `NHAN_TEP_LA = 'tac tu cham ui de tep chay trong ho so: {tep}'`; `DONG_TEP_LA = 'tác tử chấm giao diện để tệp lạ trong hồ sơ: {tep} — dọn trước khi commit hồ sơ'`; `chenDongTepLa(report, teps) → string` (cùng chỗ chèn và cùng luật gỡ-trước với `chenDongCoVangMoiTruong`; mảng rỗng → không đổi byte nào).

- [ ] **Step 1: Viết ca đỏ** (`describe('AC-7')`), workflow qua `runWorkflow`, kho git tạm có hồ sơ; vai `chep-anh:ui` chạy THẬT `lenhChep` rút từ lời giao (`<<<AGK-CHEP-ANH`):
  - `VL-07 loi-giao`: lời giao vai ui chứa «kịch bản», «cấu hình», «spec» và đường `UI_TAM`, và câu cấm đặt chúng dưới `_acceptance/`.
  - `VL-07 tep-la`: sau mốc, tạo `evidence/runner/x.spec.ts` (chưa theo dõi) và khung `UI_TAM/f1.png` → đầu ra chép có `__ANH_LA _acceptance/<s>/evidence/runner/x.spec.ts`; kết quả ui có nhãn chứa đường ấy; log có một dòng; `result.report` có đúng một dòng `DONG_TEP_LA` nêu đường ấy dù tác tử tổng hợp giả không nhắc tới.
  - `VL-07 im`: tệp đã theo dõi dưới `evidence/` + khung vừa chép → không dòng `__ANH_LA`, không nhãn, báo cáo không có dòng ấy.
  - `VL-07 tep-cu`: tệp chưa theo dõi tạo TRƯỚC mốc (đặt `mtime` lùi 1 giờ) → không bị nêu.
  - `VL-07-do bo-soat`: tiêm bỏ vế soát khỏi `lenhChep` → ca tep-la đỏ nêu «không có dòng dấu tệp lạ».
  - `VL-07-do nhan-khong-toi-bao-cao`: tiêm bỏ `chenDongTepLa` khỏi chuỗi `report` → ca tep-la đỏ nêu «báo cáo không nêu tệp lạ».
- [ ] **Step 2: Chạy, thấy đỏ** — `bash …/rang/chay.sh AC-7`.
- [ ] **Step 3: Sửa** — mốc trong `UI_TAM_TAO`; câu giao nêu đích danh tệp chạy; vế soát trong `lenhChep` (`git -C "$R" ls-files --others --exclude-standard -z -- "$D"` rồi `-nt` mốc, bỏ tên có ở `$S`); đọc `__ANH_LA` → `nhanDuoi(r, NHAN_TEP_LA)` cho mọi kết quả ui, một dòng `log`, và `chenDongTepLa` trong chuỗi hậu xử lý `report`.
- [ ] **Step 4: Chạy xanh** — `bash …/rang/chay.sh AC-7`; `node tests/workflows/ui-anh-ngoai-ho-so.test.mjs` → thoát 0.
- [ ] **Step 5: Commit** — `fix(va-loi-luot-cham-issue-156): gọi tên tệp chạy lạc vào hồ sơ trong báo cáo`.

### Task 6: Phán quyết không đổi vì nhãn mới (AC-8)

`independent: false` (đọc kết quả Task 1 và 5) · phục vụ E8.

**Files:**
- Test: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`

- [ ] **Step 1: Viết ca** (`describe('AC-8')`): cùng một bộ trả lời của tác tử (một finding trong hợp đồng mức vừa, một finding ngoài hợp đồng, eval E1 HEAD xanh) chạy bốn biến thể — đối chứng `sao`+đỏ, `lien-ket`+đỏ, không dấu+đỏ, kết quả ui có nhãn tệp lạ.
  - `VL-08 phan-quyet`: `verdict`, `rejectFindings.map(title)` và danh sách mục ngoài hợp đồng giống hệt nhau ở bốn biến thể.
  - `VL-08-do nhan-doi-phan-quyet`: tiêm vào bản nguồn workflow «có `__BL_MT lien-ket` thì verdict = BLOCKED» → ca phan-quyet đỏ nêu «phán quyết khác giữa các biến thể».
- [ ] **Step 2: Chạy** — `bash …/rang/chay.sh AC-8` → `# fail 0` (ca này đo bất biến, xanh ngay khi Task 1, 5 đúng; chiều đỏ đến từ mutant).
- [ ] **Step 3: Commit** — `test(va-loi-luot-cham-issue-156): phán quyết không đổi theo nhãn đối chứng và tệp lạ`.

### Task 7: Chữ người đọc (AC-9)

`independent: true` · phục vụ E9.

**Files:**
- Modify: `CHANGELOG.md` — mục «Chưa phát hành»: bốn dòng sửa, mỗi dòng nêu kho không gặp sự cố được gì, mất gì (chép số từ bảng của `design.md`: 60 giây, 10–30 giây, 480 giây, khoảng 290 nghìn tệp)
- Modify: `plugins/feature-loop/skills/feature-loop/SKILL.md` — đoạn BLOCKED (~522): một câu «lần thử lại cùng lượt chạy `s4-args` với `--carry-anchor <sha>` mà dòng «thử lại CÙNG round» in — kể cả ở lượt 1 — để mang eval đã xanh của lần bị chặn»
- Modify: `plugins/acceptance-gate/skills/acceptance/references/evidence-report-template.md` — đoạn `baseline:` (~105–110): lượt đối chứng sao phụ thuộc chép-khi-ghi, lùi về liên kết; đỏ trên `lien-ket`/`vang` là `n-a` với lý do ở «Baseline khong do»; mang sang xét tệp đổi từ sha gốc; eval giao diện không khai `ref` nhận nguồn theo ba khoá

- [ ] **Step 1: Sửa ba tệp.**
- [ ] **Step 2: Kiểm** — `bash tests/scripts/run-tests.sh` (bộ kiểm chữ của kho: claim-scan, ngôn ngữ mặt người) → thoát 0; `node plugins/acceptance-gate/scripts/eval-coverage-lint.js --root . --slug va-loi-luot-cham-issue-156` không thêm cảnh báo mới.
- [ ] **Step 3: Commit** — `docs(va-loi-luot-cham-issue-156): CHANGELOG, đoạn BLOCKED và đoạn baseline`.

### Cuối S3

- [ ] `bash _acceptance/va-loi-luot-cham-issue-156/rang/chay.sh AC-1` … `AC-8` → mỗi lệnh `# fail 0`.
- [ ] `bash tests/scripts/run-tests.sh`, `bash tests/workflows/run-tests.sh` → thoát 0.
- [ ] Đẩy nhánh + PR nháp: `node plugins/feature-loop/scripts/pr-san-sang.mjs --root . --slug va-loi-luot-cham-issue-156 --base main --cuoi-s3`.
