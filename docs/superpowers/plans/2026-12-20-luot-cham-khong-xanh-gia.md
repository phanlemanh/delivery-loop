# Lượt chấm không xanh giả — Kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lượt chấm thôi báo xanh khi chưa so được với code cũ, và lần chấm lại thôi chạy lại (hay làm rơi) điều lần chấm trước đã biết — sáu mục của issue 156 mục 1, 3, 4, 5 và 138 mục 5.

**Architecture:** Sửa đúng bốn chỗ đã có của đường chấm: kịch bản đường nền (`LENH_BASELINE` + `docBaseline` trong `acceptance-verify.js`), kế hoạch mang sang (`plan()` / `planSuites()` trong `carry-plan.mjs`, gọi từ khối `THU-LAI-CUNG-ROUND` của `s4-args.mjs`), bước dựng `ref` của eval trong `s4-args.mjs`, và ảnh chụp cây (`lib/cay-doi.mjs` + `thuoc-vat.mjs --write`). Không thêm khoá cấu hình, không thêm lệnh mới; mọi khuôn sổ mới có đường đọc-cũ.

**Tech Stack:** Node ≥ 20 (ESM `.mjs` + workflow `.js` chạy qua `tests/workflows/harness.mjs`), bash/zsh cho kịch bản đường nền, `node:test` với reporter TAP.

**Spec:** `_acceptance/luot-cham-khong-xanh-gia/design.md` · hợp đồng `_acceptance/luot-cham-khong-xanh-gia/contract.md` (AC-1…AC-9, đã duyệt Cổng 1 commit `547a1310e`) · evals `_acceptance/luot-cham-khong-xanh-gia/evals.yaml` (E1…E9).

## Global Constraints

- Không nâng số phiên bản, không cắt mốc, không sửa `khong-can-nguoi.mjs`, `pre-merge-check.sh`, `lib/evidence-core.cjs` (Out of scope OOS-2, OOS-6).
- Kịch bản đường nền: không `rm`/`rmdir`, không glob trần, chạy được dưới `bash` và `zsh`, mọi kết quả đi qua dòng dấu `__BL…` (luật khối `BASELINE-LENH`).
- Dòng dấu mới đúng chữ: `__BL_NOI ban-sao <đường>` · `__BL_NOI lien-ket <đường>` (đường tương đối gốc kho, như `$m`).
- Phép dò clone: macOS (`uname` = `Darwin`) → `stat -f %d "$R/$m"` bằng `stat -f %d "$(dirname "$WT/$m")"`; hệ khác → `cp -R --reflink=always`. Không bao giờ chạy `cp -cR`/`cp -R` không kèm phép dò (đo 20/12: `cp -c` sao đầy đủ khi không clone được).
- Bản sao vào tên tạm `"$WT/$m.agk-tam"` rồi `mv` sang `"$WT/$m"`; sao hỏng → nối `ln -s` như bản 3.10.0.
- Dòng sổ mới: `{"kind":"tep-la-ho-so","ts":"<ISO>","round":<n>,"luot_ts":"<invokedAt>","tep":["<đường>"]}` — không `run_id`, nên mọi bộ đọc bằng chứng bỏ qua nó.
- Chữ máy in và chữ sổ: tiếng Việt theo `human-facing-language.md`; tên khoá/định danh giữ nguyên.
- Mọi ca kiểm sống ở `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`, tên «XG-<n> …», chạy bằng `bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-<n>`. Bản «trước vòng» = `git archive <sha trong duong-nen.md> plugins` trọn thư mục.
- TDD theo lịch sử: mỗi task commit ca kiểm (đỏ trên vật hiện tại) TRƯỚC commit vật. Mỗi phép đo mới có đối chứng dương + thông điệp ghim (MEASURE-BIRTH-CLAUSE).

## Review Focus

Năm ca dưới sống trong cùng tệp test, tên «XG-RF-<n> …» (không phải «XG-<n> »: evals đã duyệt ghim số hàng của từng XG, thêm hàng vào đó làm lệch `expected`). Chạy bằng `node --test --test-name-pattern='^XG-RF-' tests/workflows/luot-cham-khong-xanh-gia.test.mjs`.

1. Kho có nhiều `node_modules` lồng (monorepo, `find -maxdepth 3`) — mỗi thư mục một dòng `__BL_NOI`, nhánh sao/nối quyết riêng từng thư mục. → XG-RF-1 ở Task 1.
2. `cp --reflink=always` hỏng giữa chừng — tên tạm còn trong worktree, `$WT/$m` phải là liên kết, không bao giờ là thư mục nửa vời. → XG-RF-2 ở Task 1.
3. Lần chấm bị chặn chết trước khi ghi dòng eval nào (chỉ có `round-tally`) — thử lại không mang gì, không lỗi. → XG-RF-3 ở Task 2.
4. Hai lần bị chặn liền trong cùng lượt — nguồn là lần CUỐI, không trộn dòng hai lần. → XG-RF-4 ở Task 2.
5. Hồ sơ chưa có thư mục `evidence/` lúc sinh tham số — ảnh chụp rỗng, tệp xuất hiện sau đó vẫn bị gọi tên. → XG-RF-5 ở Task 6.

---

### Task 1: Đường nền dựng `node_modules` bằng bản sao khi clone được (AC-1, AC-2 · E1, E2)

`independent: false` (mọi task cùng sửa tệp test chung).

**Files:**
- Create: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs` (khung chung + XG-1, XG-2, XG-RF-1, XG-RF-2)
- Modify: `plugins/feature-loop/workflows/acceptance-verify.js` — dòng thứ sáu của `LENH_BASELINE` (vòng `for m in …`, ~dòng 1208), `docBaseline` (~1259), chỗ dựng `baselineByCmd` (~2196) và `baselineKhongDo` (~2212)

**Interfaces:**
- Produces (khung test, dùng ở mọi task sau): `khoTam(ten): string` (kho git tạm, `user.email` đặt sẵn) · `GOI = { moi, goc }` (gốc `plugins/` của hai bản) · `s4Args(goi, kho, slug, co[]): { args, stderr, code }` (chạy `s4-args.mjs` thật của bản `goi`) · `cham(goi, args, kichBan): Promise<{result, calls, logs}>` (bọc `runWorkflow` của harness với `srcOverride` là `acceptance-verify.js` của bản `goi`) · `chayKichBanNen(goi, args, env): string` (sinh kịch bản đường nền bằng `lenhGhiBaseline` của harness rồi chạy thật bằng `bash`, trả đầu ra).
- Produces: `docBaseline(...)` trả thêm `noi: Map<string, 'ban-sao'|'lien-ket'>`; phần tử của `baselineByCmd` có thêm `lienKet: boolean`.

- [ ] **Step 1: Viết XG-1 và XG-2 (ma trận viết trước, đúng `expected` của E1, E2)**
  - XG-1: kho có `node_modules/pkg/index.js` (git bỏ qua) và lệnh đối chứng `sh kiem.sh` = `[ ! -L node_modules ] && [ -f node_modules/pkg/index.js ]`. Bản `moi`: `lstat(WT/node_modules)` không phải liên kết · đầu ra có đúng dòng `__BL_NOI ban-sao node_modules` · eval của lệnh trong `result.nonDiscriminating`. Bản `goc`: eval vắng khỏi `nonDiscriminating`. Ca in `clone: thật|giả` và `2/2 bản`.
  - XG-2 hàng (a)…(d) như E2, ca in `4/4 hàng`; `baselineKhongDo.lenh[].ly_do` chứa «liên kết».
  - XG-RF-1: hai `node_modules` (`./node_modules`, `./app/node_modules`) → đúng hai dòng `__BL_NOI`, mỗi đường một dòng. XG-RF-2: `cp` giả đầu PATH tạo tên tạm rồi thoát 1 → `$WT/node_modules` là liên kết, dòng `lien-ket`.
- [ ] **Step 2:** `bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-1` → đỏ, dòng `not ok … - XG-1`, thông điệp nêu `node_modules` là liên kết.
- [ ] **Step 3: Commit ca** — `test(luot-cham-khong-xanh-gia): XG-1, XG-2 — đường nền nối node_modules bằng liên kết (đỏ trước sửa)`.
- [ ] **Step 4: Sửa vòng `for m in …` của `LENH_BASELINE`** theo Global Constraints (dò → sao vào tên tạm → `mv` → `echo "__BL_NOI ban-sao $m"`; không thì `ln -s` → `echo "__BL_NOI lien-ket $m"`). `docBaseline` đọc `^__BL_NOI (ban-sao|lien-ket) (.+)$` vào `noi`. Khi `noi` có ít nhất một `lien-ket`, lệnh có `baselineExit !== expCmd(cmd)` thành `{ cannotRun: true, lienKet: true, reason: 'đường nền nối node_modules bằng liên kết (máy không sao kiểu clone được) — đỏ ở đây không so được với mốc' }` TRƯỚC `normInfra`; lệnh xanh giữ nguyên.
- [ ] **Step 5:** chạy XG-1, XG-2 → `ok`; chạy `node --test tests/workflows/*.test.mjs` các ca đường nền sẵn có (`grep -l BASELINE tests/workflows/*.test.mjs`) → xanh.
- [ ] **Step 6: Commit vật** — `fix(luot-cham-khong-xanh-gia): đường nền sao node_modules kiểu clone khi dò qua, đỏ trên liên kết đọc «không so được»`.

### Task 2: Thử lại cùng lượt mang eval của lần bị chặn; tệp đổi tính từ commit dòng gốc (AC-3, AC-4 · E3, E4)

`independent: false`.

**Files:**
- Modify: `plugins/feature-loop/scripts/carry-plan.mjs` — `plan()` (~230–325), `KNOWN_FLAGS` (85), khối `isMain` (~429–465)
- Modify: `plugins/feature-loop/scripts/s4-args.mjs` — khối `THU-LAI-CUNG-ROUND` (~593–635), khối carry (~676–738)
- Test: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs` (XG-3, XG-4)

**Interfaces:**
- Produces: `plan({ …cũ, nguonTs = null, tepDoiTu = null })`. `nguonTs` (chuỗi `ts` của `round-tally` lần bị chặn) → dòng eval nguồn = các dòng eval nằm SAU `round-tally` liền trước và TRƯỚC `round-tally` mang `nguonTs` (theo thứ tự dòng sổ; dòng eval không mang `ts` của lần chấm). `tepDoiTu(sha: string): string[] | null` — danh sách tệp đổi `sha..HEAD`, `null` = không đọc được commit.
- Produces: lý do khuôn cố định trong `reason[id]`: `tệp ${f} đổi kể từ lượt gốc r${fromRound}` · `không đọc được commit lượt gốc r${fromRound}`.
- Produces: cờ CLI `--nguon-ts <ts>`; CLI tự dựng `tepDoiTu` bằng `git -C <gốc kho của evals> diff --name-only <sha>..HEAD`.
- Produces (s4-args): biến `nguonThuLai: string | null` — chỉ đặt ở nhánh BLOCKED-hạ-tầng (`round = base`), = `cuoi.ts`; nhánh cây-đổi KHÔNG đặt.

- [ ] **Step 1: Viết XG-3 (hàng a–f) và XG-4 (hàng a–c)** đúng `expected` của E3, E4; thêm XG-RF-3: lần bị chặn không có dòng eval → `carriedEvals` rỗng, s4-args thoát 0; XG-RF-4: hai lần bị chặn liền ở lượt 1 (lần một: E1 xanh, E2 hỏng; lần hai: E1 hỏng, E2 xanh) → chỉ E2 được mang. Lý do so bằng đúng chuỗi khuôn ở Interfaces.
- [ ] **Step 2:** XG-3, XG-4 đỏ (hàng a: `carriedEvals` rỗng; hàng XG-4 a: E2 được mang).
- [ ] **Step 3: Commit ca** — `test(luot-cham-khong-xanh-gia): XG-3, XG-4 — thử lại sau BLOCKED không mang eval, mốc dời làm lọt eval (đỏ trước sửa)`.
- [ ] **Step 4: `plan()`** — chọn dòng nguồn theo `nguonTs` như Interfaces; sau kiểm `deltaFiles` hiện có, khi `tepDoiTu` là hàm: `const doi = tepDoiTu(shaGoc)`; `null` → rerun với lý do «không đọc được…»; có tệp khớp `e.paths` → rerun với lý do «tệp … đổi kể từ lượt gốc…». Không `nguonTs` → hành vi cũ từng byte.
- [ ] **Step 5: `s4-args`** — đặt `nguonThuLai`; lượt ≥ 2: đẩy `--nguon-ts` vào `cpArgs` khi có; lượt 1 thử lại (`round === 1 && nguonThuLai && !flags['no-carry']`): gọi `lapKeHoachMang` trong tiến trình với `nguonTs`, `tepDoiTu` (cùng hàm git của CLI, xuất từ `carry-plan.mjs` là `tepDoiTuGit(root)`), lấy cả `carriedEvals` lẫn `carriedFindings`; vòng in lý do mở rộng regex thêm `^(tệp .* đổi kể từ lượt gốc|không đọc được commit lượt gốc)`. Mọi lượt có `--carry-anchor` (không riêng thử lại) truyền `tepDoiTu` — đó là răng của AC-4 hàng mốc dời.
- [ ] **Step 6:** XG-3, XG-4 xanh; `node --test tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs tests/scripts/cham-lai-khong-tu-doi.test.mjs` xanh.
- [ ] **Step 7: Commit vật** — `fix(luot-cham-khong-xanh-gia): thử lại cùng lượt mang eval xanh của lần bị chặn, tệp đổi tính từ commit dòng gốc`.

### Task 3: Bộ test chung theo cùng hai luật (AC-5 · E5)

`independent: false` (sau Task 2: dùng `nguonThuLai`, `tepDoiTuGit`).

**Files:**
- Modify: `plugins/feature-loop/scripts/carry-plan.mjs` — `planSuites()` (~345–388)
- Modify: `plugins/feature-loop/scripts/s4-args.mjs` — lời gọi `planSuites` (~775)
- Test: XG-5

**Interfaces:**
- Consumes: `nguonThuLai`, `tepDoiTuGit(root)` từ Task 2.
- Produces: `planSuites({ …cũ, nguonTs = null, tepDoiTu = null })`; khi `nguonTs` có thì `coAnchor` coi là đúng (lần thử lại cùng lượt không cần `--carry-anchor`); lý do trong `khongMang[].lyDo` cùng khuôn của Task 2.

- [ ] **Step 1:** Viết XG-5 (a)(b)(c) theo E5. **Step 2:** đỏ. **Step 3: Commit ca** — `test(luot-cham-khong-xanh-gia): XG-5 — bộ test không theo lần chấm (đỏ trước sửa)`.
- [ ] **Step 4:** `planSuites` lọc dòng `SUITE-…` theo `nguonTs` (cùng luật phân đoạn của `plan()` — tách thành hàm chung `dongCuaLan(lines, nguonTs, prevRound)` trong `carry-plan.mjs`, `plan()` dùng lại) và áp `tepDoiTu(shaGoc)` cho glob của khoá.
- [ ] **Step 5:** XG-5 xanh, XG-3/XG-4 vẫn xanh, các ca `H2a` sẵn có (`grep -l planSuites tests -r`) xanh. **Step 6: Commit vật** — `fix(luot-cham-khong-xanh-gia): khoá bộ test mang sang theo lần chấm và commit dòng gốc`.

### Task 4: Mục trong hợp đồng của lần bị chặn không rơi ở lần thử lại (AC-6 · E6)

`independent: false` (sau Task 2).

**Files:**
- Modify: `plugins/feature-loop/scripts/carry-plan.mjs` — lọc `carriedFindings` trong `plan()` (~262–267)
- Modify: `plugins/feature-loop/workflows/acceptance-verify.js` — `carriedFindings` (~1936), `rejectFindings` (~2236), vòng ghi sổ mục mang sang (~2149)
- Test: XG-6

**Interfaces:**
- Produces: phần tử `carriedFindings` có thêm `inContract: boolean`, `acRef: string` (vắng ở sổ cũ → `false`, `''`). Chỉ khi `nguonTs` có (thử lại cùng lượt) thì mục `inContract === true` với `severity` thuộc `medium|low` và `unverified !== true` được nhận.
- Produces (workflow): `const carriedTrong = carriedFindings.filter(c => c.inContract === true)`; `rejectFindings` = `[...triagedTrong, ...carriedTrong không trùng khoá distinctKey]`; dòng sổ mục mang sang giữ `inContract`, `acRef` của nó; mục trùng do làn tìm lỗi trả lại bị lọc bởi `carriedKeys` (đã có) nên không thành hai mục.

- [ ] **Step 1:** Viết XG-6 (a)…(e) theo E6. **Step 2:** đỏ (hàng a ra PASS). **Step 3: Commit ca** — `test(luot-cham-khong-xanh-gia): XG-6 — mục trong hợp đồng rơi ở lần thử lại (đỏ trước sửa)`.
- [ ] **Step 4:** sửa như Interfaces. Lượt sửa sau REJECT (không `nguonTs`) giữ đúng lọc `inContract === false` cũ.
- [ ] **Step 5:** XG-6 xanh; `node --test tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs` xanh. **Step 6: Commit vật** — `fix(luot-cham-khong-xanh-gia): lần thử lại mang mục trong hợp đồng mức vừa/thấp của lần bị chặn`.

### Task 5: Dòng verifier của eval ui-check do máy chốt (AC-7 · E7)

`independent: false` (tệp test chung).

**Files:**
- Modify: `plugins/feature-loop/scripts/s4-args.mjs` — khối dựng `ref` (~230–244)
- Modify: `plugins/acceptance-gate/skills/acceptance/references/eval-executors.md` (~487, một câu: máy tự chốt khi `ref` vắng)
- Test: XG-7

**Interfaces:**
- Produces: eval `executor: ui-check`, không `cmd`, không `ref` → `resolveConfigKey(configText, 'dev_server.start')` có giá trị thì `e.ref = 'config:dev_server.start'`; không có thì giữ nguyên và in `s4-args: cảnh báo: eval ${e.id} (ui-check) không có ref: và kho không khai dev_server.start — dòng verifier sẽ do bước tổng hợp điền`. `chotVerifier` không đổi (đã chép `e.ref`).

- [ ] **Step 1:** Viết XG-7 (a)(b)(c) theo E7 — (a) gọi `isAuthenticVerifier` của `plugins/acceptance-gate/lib/evidence-core.cjs` THẬT trên cả hai chuỗi. **Step 2:** đỏ. **Step 3: Commit ca** — `test(luot-cham-khong-xanh-gia): XG-7 — eval ui-check không ref giữ verifier tác tử tự viết (đỏ trước sửa)`.
- [ ] **Step 4:** sửa như Interfaces + câu tài liệu. **Step 5:** XG-7 xanh. **Step 6: Commit vật** — `fix(luot-cham-khong-xanh-gia): eval ui-check thiếu ref lấy config:dev_server.start làm verifier`.

### Task 6: Gọi tên tệp lạ tác tử chấm ghi vào `evidence/` (AC-8 · E8)

`independent: false`.

**Files:**
- Modify: `plugins/feature-loop/scripts/lib/cay-doi.mjs` — thêm `chupHoSo`, `soHoSo`, `dongTepLa`
- Modify: `plugins/feature-loop/scripts/s4-args.mjs` (~1028, cạnh `args.cayChup`)
- Modify: `plugins/feature-loop/scripts/thuoc-vat.mjs` (~400–432, sau khối so cây)
- Test: XG-8

**Interfaces:**
- Produces: `chupHoSo(root, slug): string[]` — mọi tệp dưới `_acceptance/<slug>/evidence/` (đường tương đối gốc kho, sắp xếp; thư mục vắng → `[]`). `soHoSo(root, slug, truoc: string[], uiTam: string): string[]` — tệp hiện có không nằm trong `truoc` và KHÔNG có tệp trùng từng byte nào dưới `uiTam` (`.acceptance-runs/<slug>/s4-ui/`, mọi lượt con). `dongTepLa({ ts, round, luotTs, tep }): string` — khuôn ở Global Constraints.
- Produces: khoá args `hoSoChup: string[]`; thiếu khoá (args đời cũ) → `thuoc-vat` im.
- `thuoc-vat --write`: có tệp lạ → in mỗi tệp `thuoc-vat: tep la trong ho so: <đường> — tác tử chấm ghi tệp chạy vào hồ sơ; tệp chạy thuộc .acceptance-runs/<slug>/` và thêm MỘT dòng `dongTepLa`; mã thoát không đổi.

- [ ] **Step 1:** Viết XG-8 hàng một…bảy theo E8 + XG-RF-5 (Review Focus 5). **Step 2:** đỏ. **Step 3: Commit ca** — `test(luot-cham-khong-xanh-gia): XG-8 — tệp lạ trong evidence không ai gọi tên (đỏ trước sửa)`.
- [ ] **Step 4:** sửa như Interfaces. **Step 5:** XG-8 xanh; ca `luot-cham-ghi-vao-cay` sẵn có (`grep -rl chupCay tests`) xanh. **Step 6: Commit vật** — `feat(luot-cham-khong-xanh-gia): thuoc-vat gọi tên tệp lạ trong evidence của hồ sơ, ghi một dòng sổ`.

### Task 7: Chiều im trên kho không dính sự cố, tài liệu, bộ test trọn (AC-9 · E9)

`independent: false` (cần mọi task trước).

**Files:**
- Test: XG-9
- Modify: `CHANGELOG.md` (mục chưa phát hành — sáu dòng, mỗi mục một dòng tiếng người + một dòng «kho làm gì khi nâng»: không gì)
- Create: `docs/plans/2026-12-20-hat-giong-luot-cham-khong-xanh-gia.md` chỉ khi vòng gặp ý ngoài sáu mục (không thì bỏ)

- [ ] **Step 1:** Viết XG-9 (a)(b)(c) + đối chứng dương theo E9. **Step 2:** chạy — (a)(b)(c) xanh ngay (đó là chiều im), đối chứng dương xanh chỉ vì Task 2 đã làm hai bản khác nhau; ghi trong thông điệp commit rằng ca này không có pha đỏ riêng và vì sao. **Step 3: Commit** — `test(luot-cham-khong-xanh-gia): XG-9 — chiều im trên ba kho không dính sự cố`.
- [ ] **Step 4:** CHANGELOG. **Step 5:** `for n in 1 2 3 4 5 6 7 8 9; do bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-$n; done` → chín dòng `ok`, năm ca `XG-RF-` xanh; bốn mảnh bộ test của kho (`feature_loop.suite_keys`) chạy nền → xanh. **Step 6: Commit** — `docs(luot-cham-khong-xanh-gia): CHANGELOG mục chưa phát hành`.

## Sửa kế hoạch 21/12 — sau khi chủ kho trả lại ở Cổng Bằng chứng

Lời trả lại: «Trả lại: sửa AC-5, Ngoài-2, Ngoài-3». AC-5 đã sửa trong phạm vi cũ (ca `b3911b017`, vật `3bf98422f`). Hai
task dưới chờ duyệt lại phạm vi; duyệt phạm vi là duyệt luôn hai task này. Làm tuần tự vì cùng chạm `carry-plan.mjs`.

### Task 8: Lệnh của eval đổi trong cấu hình thì không mang (AC-10 · E10)

**Files:**
- Modify: `plugins/feature-loop/scripts/carry-plan.mjs` (`plan()`, sau khối `DINH-NGHIA-DOI`; phần chạy bằng dòng lệnh)
- Modify: `plugins/feature-loop/scripts/s4-args.mjs` (lời gọi `lapKeHoachMang` ở lần thử lại lượt 1; danh sách lý do của `inLyDoKhongMang`)
- Test: XG-10

**Interfaces:**
- Produces: `boGiaiLenh(evalsPath, agRoot): ((cmd: string) => string|null) | null` — đọc `_acceptance/config.yaml` cạnh hồ sơ và giải `config:<khoá>` bằng `resolveConfigKey` của lõi; không đọc được cấu hình thì `null`.
- Produces: tham số `giaiLenh` của `plan()`; vắng thì hành vi như trước từng byte. Chỉ xét eval có `cmd` mở đầu `config:`; so với `cmd` của dòng lượt GỐC, không phải của dòng mang.
- Chữ lý do: `lệnh đổi so với lượt gốc r<n>: «<cũ>» → «<mới>»` · `dòng lượt gốc r<n> không ghi lệnh`.

- [x] **Step 1:** viết XG-10 năm hàng theo E10. **Step 2:** đỏ ở (a)(b)(c)(e). **Step 3: Commit ca.**
- [x] **Step 4:** sửa như Interfaces. **Step 5:** XG-10, XG-3, XG-4, XG-9 và `tests/workflows/carry-plan.test.mjs` xanh; phá thử: bỏ phép so → (a)(b)(c) đỏ; so cả tệp cấu hình thay vì lệnh → (d) đỏ. **Step 6: Commit vật.**

### Task 9: Mục nặng trong hợp đồng không rơi ở lần thử lại (AC-11 · E11)

**Files:**
- Modify: `plugins/feature-loop/scripts/carry-plan.mjs` (`trongMang` nhận cả mức `high`; giữ điều kiện đã qua bác bỏ)
- Modify: `plugins/feature-loop/workflows/acceptance-verify.js` (`triageHighInContract` cộng mục nặng của `carriedTrongMoi`, kể cả khi bước phân loại của lần này hỏng)
- Test: XG-11

- [x] **Step 1:** viết XG-11 bốn hàng theo E11. **Step 2:** đỏ ở (a)(b). **Step 3: Commit ca.**
- [x] **Step 4:** sửa. **Step 5:** XG-11, XG-6, `tests/scripts/htkd.test.mjs`, ca của `muc-trong-hop-dong-chan-pass` xanh; phá thử: bỏ vế bộ chấm → (a) không còn `REJECT`; bỏ điều kiện «đã qua bác bỏ» → (c) đỏ. **Step 6: Commit vật**, kèm dòng `CHANGELOG.md`.

Rồi chạy trọn bộ ca XG, bốn mảnh bộ test của kho, đẩy, chấm lượt 3 (lượt cuối) và trình lại Cổng Bằng chứng.

## Sửa kế hoạch 21/12 (lần hai) — gộp `main` sau PR 164, giữ phần còn hở

Duyệt phạm vi bản rút gọn là duyệt luôn ba task này. Làm tuần tự.

### Task 10: Gộp `main`, bản của `main` thắng ở chỗ trùng

- [x] Gộp `origin/main`; ở `carry-plan.mjs`, `s4-args.mjs`, `acceptance-verify.js`, `SKILL.md`, `harness.mjs` và hai ca so
  chữ: lấy bản của `main`, bỏ mọi mã của AC-1, AC-2, AC-5, AC-7, AC-8 cùng ca của chúng (gồm `cay-doi.mjs`, `thuoc-vat.mjs`).
- [x] `PRODUCT-MAP.md`, `LO-TRINH.html`, `known-limits-ledger.tsv`: sinh lại bằng lệnh của kho, không sửa tay.
- [x] Bộ ca của hồ sơ `va-loi-luot-cham-issue-156` xanh trên cây đã gộp.

### Task 11: Đưa phần còn hở lên nền mới (AC-3, AC-4, AC-6, AC-10, AC-11 · E3, E4, E6, E10, E11)

- [x] Commit ca trước: XG-3, 4, 6, 10, 11 đỏ trên cây đã gộp, đúng thông điệp đã ghi ở evals.
- [x] Rồi vật: `plan()` nhận bộ giải lệnh, tệp chưa commit, đọc tên tệp bằng `-z`, bỏ eval không trọn và lần chấm cây đổi;
  mục trong hợp đồng của lần bị chặn đi qua bộ chấm như bản đã duyệt. Phá thử mỗi luật một nhát, ca phải đỏ.

### Task 12: Chiều im, tài liệu, bộ test (AC-9 · E9)

- [x] XG-9 so với `b51865e5a`; `CHANGELOG.md`, `SKILL.md`, `GUIDE.md` chỉ nói phần còn lại; hạt giống cây đổi ghi đã làm.
- [x] Trọn bộ test của kho, đẩy, chấm lượt 3 (lượt cuối), trình Cổng Bằng chứng.

## Sửa kế hoạch 22/12 — thu về phần 3.11.0 chưa có, thêm AC-14

Phạm vi chín tiêu chí duyệt 22/12. Mã của tám tiêu chí cũ đã có trên nhánh và xanh trên bản đã gộp 3.11.0; phần còn phải viết là
AC-14. Hai task dưới làm tuần tự (`independent: false`), chờ duyệt ở Gate 1.5.

### Task 13: Lần chấm lại cùng lượt nào cũng giữ lỗi trong hợp đồng (AC-14 · E14; giữ AC-6, 11, 13 · E6, E11, E13)

**Files:**
- Modify: `plugins/feature-loop/scripts/carry-plan.mjs` (`thuLai` trong `plan()`; bỏ hàm `coCayDoi` vì hết nơi gọi; chú thích)
- Modify: `plugins/feature-loop/skills/feature-loop/SKILL.md` (câu «Lần thử lại CÙNG round còn mang mục trong hợp đồng»: nói đủ ba lối —
  bị chặn, cây đổi, `REJECT` mà chỉ thước đổi)
- Modify: `CHANGELOG.md` (một gạch trong mục của hồ sơ này, có *Được* và *Mất*)
- Test: XG-14 đã commit trước (`f3b881ecc`, `fa09915f5`), đang đỏ đúng lý do

**Interfaces:**
- `thuLai` = `lanMuc` có và `lanMuc.round === round`; không xét phán quyết hay nhãn của lần ấy. Vế mức nặng, vế «đã qua bác bỏ»,
  `--no-carry` và luật «sang lượt kế không mang» giữ nguyên.

- [x] **Step 1:** chạy `rang/chay.sh XG-14` trên cây chưa sửa: ca hai đỏ, thực tế `[1,'PASS']`, mong `[1,'PENDING-JUDGMENT']`.
- [x] **Step 2:** sửa `thuLai`, bỏ `coCayDoi`. Chạy trọn tệp ca XG: 20/20 xanh.
- [x] **Step 3:** phá thử trên bản sao tạm, mỗi nhát một bản: trả lại điều kiện cũ → XG-14 hàng (a)(b)(f) đỏ; bỏ vế cùng lượt → XG-14
  hàng (d) đỏ. Nhát nào không đỏ thì dừng, sửa ca trước.
- [x] **Step 4:** sửa `SKILL.md`, `CHANGELOG.md`; chạy các ca đọc chữ của `SKILL.md`. **Step 5: Commit.**

### Task 14: Kiểm rộng, đẩy, chấm lượt 5 (AC-9 · E9, E15)

- [x] **Step 1:** `rang/hai-ho-so.sh` thoát 0 (ca của hai hồ sơ đã ký cùng vùng), cùng các ca `carry-plan`, `s4-args`, bộ chấm.
- [x] **Step 2:** gộp `origin/main` nếu nó đã đi tiếp; vẽ lại bản đồ; đẩy nhánh, để CI chạy trọn bộ test.
- [x] **Step 3:** chấm lượt 5 bằng bản kit của nhánh, không đụng bản 3.10.0 đã cài. Kết quả của lượt này quyết: xanh hay chờ người phán
  → thẻ Cổng Bằng chứng; đỏ vì vật → sửa một lần rồi chấm lượt 6; lượt 6 vẫn đỏ → dừng, trình chủ kho, không chấm lượt 7.
- [x] **Step 4:** thẻ Cổng Bằng chứng nêu bốn ca của giới hạn 5, gồm ca lỗi nặng rơi khi lượt kế chỉ đổi thước (hạt giống mục 6).
