# Vòng va-loi-dot-nen — Kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Vá bảy chỗ C1, C2, C3 (thẻ), C4, C8 nửa hẹp, C6, C7 của đợt `nen` mà không đổi mặc định nào của kit.

**Architecture:** Một lib mới `plugins/acceptance-gate/lib/tep-lenh.cjs` là nguồn duy nhất cho «tệp lệnh của eval», «paths vắng» và «tự tính điểm rẽ»; `s4-args.mjs` (lúc chấm) và `gate-card.js` (lúc ký) cùng gọi nó. Workflow `acceptance-verify.js` chốt bằng mã ba thứ tác tử tổng hợp từng viết tay (verifier, ô mang sang, mục trong hợp đồng) theo khuôn đặt một chỗ có marker. C4 và C8 là sửa một hàm mỗi chỗ.

**Tech Stack:** Node 24 (`export PATH=/opt/homebrew/opt/node@24/bin:$PATH`), `node:test`, bash, git.

**Spec:** `docs/superpowers/specs/2026-11-28-va-loi-dot-nen-design.md` · hợp đồng `_acceptance/va-loi-dot-nen/contract.md` · bộ đo `_acceptance/va-loi-dot-nen/evals.yaml`.

## Global Constraints

- Không đổi mặc định: kho không gặp điều kiện của một chỗ sửa thì đầu ra như cũ.
- Mỗi phép đo mới có cặp hai chiều trên CÙNG fixture: bản lành xanh trước, bản sao tiêm đỏ với thông điệp ghim.
- Fixture do mã sinh trong lượt; đường dẫn suy từ vị trí tệp ca; không ca nào so với bản kit cũ ghim cứng.
- Một tệp ca duy nhất `tests/scripts/va-loi-dot-nen.test.mjs` (`node:test`), tên ca `VN-0<n> <tên>` và `VN-0<n>-do <tên>` đúng như `evals.yaml`.
- Chữ hiện cho người: tiếng Việt, theo `human-facing-language.md`; thông điệp script ghim nguyên văn trong ca.
- Không gộp `grep -n` với `git commit` trong cùng một lệnh.

## Review Focus

- Lệnh chữ có tiền tố biến môi trường (`env X=1 node t.mjs`, `X=1 bash r.sh`) → `tepLenhCua` vẫn ra tệp — ca trong Task 1.
- Lệnh chữ gọi tệp nằm trong `_acceptance/<slug>/` (đường kit đã nhận) → ref là đường ấy — ca trong Task 1.
- Báo cáo mà tác tử bỏ hẳn hàng bảng của eval mang sang → mã không bịa hàng mới, thẻ vẫn đếm như cũ — ca trong Task 2.
- `review-findings.md` không có mục `## Trong hợp đồng` (vòng không có mục) → thẻ như cũ từng byte — ca `VN-03 khong-muc`.
- Sổ đợt có dòng `nha` mà khoá bị thu hồi trước (khoá không còn) → không ghi — ca `VN-04 khong-khoa`.

---

### Task 1: `lib/tep-lenh.cjs` + C1/C6/C7 ở `s4-args.mjs`

**Files:**
- Create: `plugins/acceptance-gate/lib/tep-lenh.cjs`
- Modify: `plugins/feature-loop/scripts/s4-args.mjs` (khối giải `cmd` quanh dòng 211–216; khối cảnh báo sau `canhBaoDanhSach`)
- Test: `tests/scripts/va-loi-dot-nen.test.mjs`, `_acceptance/va-loi-dot-nen/rang/chay.sh`

**Interfaces:**
- Produces:
  - `tepLenhCua(cmd: string, root: string): { tep: string|null, tepLa: string[] }` — `tep` = token đầu tiên mà `isAuthenticVerifier(token, root, …)` của `evidence-core.cjs` nhận, trả đường tương đối `root`; `tepLa` = token là tệp có thật mà bên đọc không nhận đuôi.
  - `tuTinhMergeBase(text: string): boolean` — có dòng không bắt đầu `#`/`//` (sau khoảng trắng) chứa `merge-base`.
  - `pathsVang(evalsText: string, slug: string, files: string[]): Array<{ id: string, muc: string }>` — dùng `dungCayPaths` + `phanLoaiMucPaths` của `evidence-core.cjs`; mục có mã `paths-khong-tro-toi-tep` là vắng; bỏ mục bắt đầu `_acceptance/<slug>/evidence/`.
  - `coVangEval({ root, slug, evalsText, configText, files }): { pathsVang: Array<{id,muc}>, mergeBase: Array<{id,tep}> }` — với eval `config:` giải lệnh bằng `resolveConfigKey` rồi `tepLenhCua`.
  - Trường args mới trên eval: `refKhongNguon: true` (chỉ khi không có `ref`).
- Thông điệp ghim (stderr `s4-args`):
  - `s4-args: cảnh báo: eval <id> là lệnh chữ không trỏ tệp lệnh nào bên đọc nhận — verifier sẽ ghi «không có nguồn»`
  - `s4-args: cảnh báo: eval <id> khai paths «<mục>» không khớp tệp nào`
  - `s4-args: cảnh báo: eval <id> — tệp lệnh <tệp> tự tính điểm rẽ nhánh (merge-base); sau khi gộp phép đo có thể xanh rỗng — đưa mốc so vào lệnh`

- [ ] **Step 1:** Viết `rang/chay.sh` theo khuôn `_acceptance/giam-sat-doc-ban-uy-quyen/rang/chay.sh` (bảng AC → tên ca của `evals.yaml`, tệp ca `tests/scripts/va-loi-dot-nen.test.mjs`; AC-8 gọi `rang/tai-lieu.sh`, AC-9 chạy thêm `LMCMS_ONLY=LM13,LM20 node tests/scripts/gate-card-lmcms.test.mjs` và ca routing-baseline).
- [ ] **Step 2:** Viết các ca `VN-01 ref-tep-lenh`, `VN-01 ref-tu-khai`, `VN-01 config-nhu-cu`, `VN-01 khong-nguon`, `VN-01 duoi-khac`, `VN-01-do bo-dat-ref`, `VN-01-do bo-loc-ben-doc`, `VN-06 muc-vang` (nửa s4-args), `VN-06 muc-khop`, `VN-06-do bo-soat`, `VN-07 tu-tinh`, `VN-07 moc-dua`, `VN-07 chu-thich`, `VN-07 config`, `VN-07-do bo-do` — kho git tạm do mã sinh (`_acceptance/config.yaml` tối thiểu, hồ sơ `x` với `contract.md` + `evals.yaml`), gọi `s4-args.mjs --ag-root <bản sao gói> --diff-base <sha đầu>`. Ca `-do` chép `plugins/` vào thư mục tạm, tiêm bằng thay chuỗi, kiểm tệp đã đổi, chạy lại và ghim thông điệp: «E2 thiếu ref», «E5 mang ref bên đọc không nhận», «không có dòng paths vắng», «không có cờ merge-base».
- [ ] **Step 3:** Chạy `bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-1` — mong đỏ (lib chưa có). Commit ca đỏ.
- [ ] **Step 4:** Viết `tep-lenh.cjs`; trong `s4-args.mjs` thêm `'ref'` vào khoá `parseEvals`, đặt `ref`/`refKhongNguon` cho eval không `config:`, in ba loại cảnh báo bằng `coVangEval` (danh sách tệp: `git ls-files`).
- [ ] **Step 5:** `chay.sh AC-1`, `AC-6`, `AC-7` (phần s4-args) xanh; chạy `node tests/scripts/s4-args*.test.mjs` hiện có không đỏ thêm. Commit.

### Task 2: Workflow chốt verifier (C1), ô mang sang (C2), mục trong hợp đồng (C3)

**Files:**
- Modify: `plugins/feature-loop/workflows/acceptance-verify.js` (cạnh `chenKhungCarry`/`chotTruongNguoi`, dòng ~123, ~406, ~2125–2153)
- Test: `tests/scripts/va-loi-dot-nen.test.mjs`

**Interfaces:**
- Consumes: `refKhongNguon` (Task 1).
- Produces:
  - Khối marker `<<<CARRY-VERDICT-CELL` … `CARRY-VERDICT-CELL>>>` chứa đúng `PASS (mang từ vòng {N})`.
  - Khối marker `<<<IN-CONTRACT-ITEM-TEMPLATE` … chứa hai dòng: `- **{title}** — \`{file}:{line}\` · {severity} · AC: {acRef}` và `  {detail}`.
  - `chotVerifier(report: string, evals: Array<{id, ref?, refKhongNguon?}>): string` — dòng `verifier:` trong khối `- eval: <id>` đặt bằng `ref` hoặc `không có nguồn`.
  - `chuanHoaOMangSang(report: string, carried: Array<{id, carried_from_round}>): string` — ô cột phán quyết của hàng `| <id> |` đổi về khuôn; hàng vắng thì không thêm.
  - `dungMucTrongHopDong(findings: string, items: Array<finding>): string` — thay thân mục `## Trong hợp đồng` bằng các mục dựng theo khuôn (không có mục → giữ nguyên tệp).
  - Lời giao bước tổng hợp thêm câu: eval mang `refKhongNguon` ghi `verifier: không có nguồn`.

- [ ] **Step 1:** Viết ca `VN-01 chot-verifier`, `VN-01-do bo-chot`, `VN-02 khu-hoi` (nửa workflow: ô ra đúng khuôn rút từ marker), `VN-03 co-muc` (nửa workflow), chạy workflow qua `tests/workflows/harness.mjs` `runWorkflow(WF, args, respond, srcOverride)`; args do `s4-args.mjs` sinh trên fixture Task 1; tác tử tổng hợp giả trả báo cáo dựng từ vùng chép của `evidence-report-template.md` với `verifier: script` và ô `PASS (carry)`. Ghim: «E2 verifier: script».
- [ ] **Step 2:** Chạy — đỏ. Commit ca đỏ.
- [ ] **Step 3:** Thêm hai khối marker và ba hàm; gọi `chotVerifier` → `chuanHoaOMangSang` ngay sau `chotTruongNguoi(...)`; gọi `dungMucTrongHopDong` trên `result.findings` với `triaged.filter(f => f.inContract && !f.unverified)`.
- [ ] **Step 4:** Ca Task 2 xanh; `bash tests/workflows/run-tests.sh` xanh (đặc biệt `chot-truong-nguoi.test.mjs`, `luot-sua-giu-du.test.mjs` — chúng tiêm chuỗi quanh `chotTruongNguoi(chenKhungCarry(`; giữ nguyên chuỗi ấy, bọc ngoài). Commit.

### Task 3: Thẻ Cổng Bằng chứng — đếm C2, khối C3, dòng C6/C7

**Files:**
- Modify: `plugins/acceptance-gate/scripts/gate-card.js` (đọc hàng bảng ~1150–1160; khối Rà soát ~1440; `--extract` Gate 2)
- Modify: `plugins/acceptance-gate/lib/out-of-contract.cjs` (thêm `parseTrongHopDong(text): Array<{title,file,ac}>`, khoan dung với gạch đầu dòng tự do)
- Test: `tests/scripts/va-loi-dot-nen.test.mjs`

**Interfaces:**
- Consumes: khuôn `CARRY-VERDICT-CELL` / `IN-CONTRACT-ITEM-TEMPLATE` (Task 2), `coVangEval` (Task 1).
- Produces — khoá `--extract` Gate 2: `mang_sang: { n: number, ids: string[] }` (vắng khi 0), `trong_hop_dong_vua: Array<{title,file,ac}>`, `paths_vang: Array<{id,muc}>`, `merge_base_tu_tinh: Array<{id,tep}>` (ba khoá sau vắng khi rỗng hoặc khi status không phải `implemented`/`verified`).
- Ô đạt: `/^PASS\b/` và (bằng đúng `PASS` hoặc khớp `/^PASS\s*\(mang từ vòng \d+\)$/i`). Cờ vàng: `<n> eval mang kết quả từ lượt trước — lượt này không chạy lại`.

- [ ] **Step 1:** Viết ca `VN-02 khu-hoi` (nửa thẻ), `VN-02 khong-pass`, `VN-02 doc-cu`, `VN-02-do so-dung-chu` («đạt 1/2, mong 2/2»), `VN-03 co-muc` (nửa thẻ), `VN-03 khong-muc` (HTML có mục trừ khối = HTML không mục), `VN-03 doc-cu`, `VN-03 da-ky`, `VN-03-do bo-khoi` («thẻ không in mục trong hợp đồng»), `VN-06 muc-vang` (nửa thẻ), `VN-07 tu-tinh` (nửa thẻ), `VN-09 ho-so-da-ky`, `VN-09-do c3-moi-trang-thai`, `VN-09-do c6-moi-trang-thai`.
- [ ] **Step 2:** Chạy — đỏ. Commit ca đỏ.
- [ ] **Step 3:** Sửa `gate-card.js` + `out-of-contract.cjs`; khối HTML mới đặt ngay dưới dòng «Rà soát đối kháng».
- [ ] **Step 4:** Ca Task 3 xanh; `LMCMS_ONLY=LM13,LM20 node tests/scripts/gate-card-lmcms.test.mjs` và vùng 3 của suite plugins xanh. Commit.

### Task 4: C4 — nhả khoá ghi sự kiện

**Files:**
- Modify: `plugins/dispatch/scripts/ghi.mjs:101-114`
- Test: `tests/scripts/va-loi-dot-nen.test.mjs`

**Interfaces:** sự kiện `{ loai: 'nha', tai_nguyen, phien, slug, ma }` qua `ghiSuKien` (giờ `luc` do `ghiSuKien` đặt).

- [ ] **Step 1:** Viết `VN-04 ghi-nha`, `VN-04 khong-khoa`, `VN-04 ben-doc`, `VN-04-do bo-ghi` («không có dòng nha»): đợt mở bằng CLI `plugins/dispatch/scripts/dieu-phoi.mjs` trong kho tạm như `tests/dieu-phoi/` đang làm; `ben-doc` so đầu ra `dem --json`, `the khoi-tao --json`, `hoi`, `viec-cho` trên sổ có và đã lọc dòng `nha`.
- [ ] **Step 2:** Đỏ; commit ca đỏ.
- [ ] **Step 3:** Một lời `ghiSuKien` sau `fs.rmSync` trong `nhaKhoa`.
- [ ] **Step 4:** Ca xanh; `node --test "tests/dieu-phoi/**/*.test.mjs"` xanh. Commit.

### Task 5: C8 nửa hẹp — `phanTepHoSo` xét `paths` ngoài thư mục hồ sơ + ADR 0028 «Sửa»

**Files:**
- Modify: `plugins/acceptance-gate/lib/evidence-core.cjs` (`phanTepHoSo`, ~dòng 572)
- Modify: `docs/adr/0028-bang-chung-cu-chi-keo-ho-so-khi-cham-tep-vat.md` (thêm `## Sửa 2026-11-28` cuối tệp)
- Test: `tests/scripts/va-loi-dot-nen.test.mjs`

**Interfaces:** `phanTepHoSo(files, slug, evalsText, opts)` trả thêm vào `vat` mọi tệp NGOÀI `_acceptance/<slug>/` khớp `phu(rel)` (lối A: kể cả `_acceptance/config.yaml` và tệp hồ sơ khác). Chữ ký hàm không đổi; `pre-merge-check.sh` không đổi.

- [ ] **Step 1:** Viết `VN-05 cham-paths`, `VN-05 chi-chu`, `VN-05 ngoai-diff`, `VN-05 phan-tep`, `VN-05 config-yaml`, `VN-05-do bo-so-paths`, `VN-05-do loc-acceptance` trên kho git tạm như `tests/scripts/chi-tep-vat-keo-xet-lai.test.mjs` dựng (hồ sơ `old` đã ký, pin cũ). Ghim «evidence is stale», «sửa tệp chữ, không xét bằng chứng cũ — PR chỉ đổi », «hồ sơ được miễn xét».
- [ ] **Step 2:** Đỏ; commit ca đỏ.
- [ ] **Step 3:** Sửa `phanTepHoSo`; viết mục «Sửa» của ADR 0028.
- [ ] **Step 4:** Ca xanh; `node tests/scripts/chi-tep-vat-keo-xet-lai.test.mjs` và `bash tests/hooks/run-tests.sh` xanh. Commit.

### Task 6: Tài liệu (AC-8) và đóng S3

**Files:**
- Modify: `plugins/acceptance-gate/skills/acceptance/references/eval-executors.md:~275` (một câu: tệp lệnh tự tính `merge-base` → cờ vàng ở `s4-args` và thẻ)
- Create: `_acceptance/va-loi-dot-nen/rang/tai-lieu.sh` (bốn điều của AC-8, ba bản tiêm trong thư mục tạm phải đỏ đúng thông điệp trước khi in «AC-8: đạt»)
- Modify: `_acceptance/va-loi-dot-nen/contract.md` (`status: implemented`)

- [ ] **Step 1:** Viết `tai-lieu.sh`; chạy — đỏ (câu C7 chưa có). Commit.
- [ ] **Step 2:** Thêm câu vào `eval-executors.md`; `chay.sh AC-1` … `AC-9` đều xanh.
- [ ] **Step 3:** Chạy `node tools/so-gioi-han.mjs --slug va-loi-dot-nen --root .` không đổi gì; `bash tests/plugins/run-tests.sh --manh vung:3` xanh.
- [ ] **Step 4:** Đặt `status: implemented`, commit, vào S4.

Thứ tự: 1 → 2 → 3 (phụ thuộc giao diện); 4 và 5 độc lập, làm sau 3 trong cùng phiên (tệp ca chung nên không chạy song song).
