# Bộ test đọc từ CI — kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (native — phiên chính tự làm tuần tự). Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Kho khai `feature_loop.suites_from_ci` thì lượt chấm S4 không chạy các khoá bộ test đã khai tại máy; `doc-ci.mjs` đọc kết quả từng job CI trên đúng sha lượt chấm, ghi run-log + báo cáo; thẻ Cổng Bằng chứng và bước máy đã thông chỉ đi tiếp khi đã đọc.

**Architecture:** Một vị từ chung (`doc-ci-trang-thai.cjs`) đọc khai báo và trạng thái CI của hồ sơ — bộ sinh args, `doc-ci`, thẻ, bước máy đã thông cùng gọi. `doc-ci.mjs` sống ngoài workflow (workflow không có fs/gh), chạy sau lượt chấm, ngoài khoá s4. Workflow không đổi.

**Tech Stack:** Node ESM/CJS, không thư viện mới; `gh` gọi bằng tên trong PATH (test đặt `gh` giả đầu PATH).

**Spec:** `_acceptance/bo-test-doc-tu-ci/design.md` + `contract.md` (12 AC) + `evals.yaml` (E1–E12).

## Global Constraints

- Khoá vắng hoặc danh sách rỗng → không một byte nào khác (AC-1): args, dryRun, HTML thẻ, `khong-can-nguoi.mjs --check`.
- Không chạm `plugins/acceptance-gate/lib/**`, `hooks/**`, `pre-merge-check.sh`, `recheck-evidence.cjs` (giữ T2).
- Khoá bộ test là đường cấu hình đầy đủ (`executors.test.a`), dòng khai `"<khoá> <mẫu job>"`, tách ở khoảng trắng ĐẦU; mẫu chỉ có `*`.
- `doc-ci` chỉ HẠ verdict (PASS/PENDING-JUDGMENT → REJECT/BLOCKED), không bao giờ nâng.
- Mã thoát `doc-ci`: 0 xanh · 1 đỏ · 2 dùng sai / khoá vắng / còn giữ khoá s4 · 3 chờ · 4 ô không đọc được / sha chưa lên PR.
- `run_id` dòng SUITE từ CI: `ci-<id lượt>-<khoá>`; chữ thẻ: «Bộ test đọc từ CI: xanh · lượt <id> trên <sha7> · k khoá» / «Bộ test đọc từ CI: đỏ · khoá <…>» / «Bộ test đọc từ CI: chưa đọc được · khoá <…>».
- Chốt thẻ: stderr `gate-card: chờ lượt CI — <lý do có sha7>`, thoát 2, ngoài khối NO-DOSSIER-GUARD.
- Chữ người đọc và thông điệp script viết tiếng Việt; tên tệp, khoá, định danh giữ tiếng Anh/không dấu như kho.

## Review Focus

1. Báo cáo không có `verified_commit` (lượt BLOCKED sớm) — thẻ/máy-thông phải coi là «chờ», không nổ. → Task 1 ca `trangThaiCi` không vc.
2. Hai dòng khai cùng một khoá — mọi job khớp mọi dòng đều phải xanh. → Task 4 ca trong DC4 (khoá a khai hai mẫu).
3. Tên job có ký tự đặc biệt của regex (`+`, `/`, `·`) — mẫu chỉ `*` là đại diện. → Task 1 ca `khopMau('tests · hooks + workflows*', …)`.
4. Chạy `doc-ci --write` hai lần trên cùng lượt — không nhân đôi dòng SUITE / khối báo cáo. → Task 4 DC4 chạy lại lần hai, đếm vẫn 1.
5. Tất cả khoá bộ test đều đọc từ CI (`suiteCommands` rỗng) — workflow vẫn nhận mảng rỗng hợp lệ. → Task 2 DC2 thêm ca khai cả ba khoá: args thoát 0, `suiteCommands: []`.

---

### Task 1: Vị từ chung `doc-ci-trang-thai.cjs`

**Files:** Create `plugins/acceptance-gate/scripts/doc-ci-trang-thai.cjs` · Test: `tests/workflows/doc-ci.test.mjs` (khung ca + ca đơn vị DC0)
**independent:** false (mọi task sau dùng) · **phục vụ:** E1, E4–E9, E11
**Interfaces — Produces:**
- `docKhaiCi(configText, { resolveConfigKey, resolveConfigList }) -> { bat: boolean, dong: [{ key, mau }], workflow: string|null, loi: string|null }` — `loi` = dòng sai khuôn đầu tiên (nguyên văn).
- `khopMau(mau: string, ten: string) -> boolean` — `*` = `.*`, mọi ký tự khác so nguyên văn.
- `trangThaiCi({ configText, reportText, runLogText, core }) -> { bat:false } | { bat:true, cho: string|null, id, sha, mau: 'xanh'|'do'|'chua-doc', khoaDo: string[], khoaChua: string[], k }` — `cho` khác null khi frontmatter thiếu `ci_run` hoặc sha của `ci_run` ≠ `verified_commit`; màu suy từ dòng run-log `evalId: SUITE-<khoá>` có `ci_run_id === id`.
- `dongThe(tt) -> string` — một trong ba chữ thẻ ở Global Constraints.

- [ ] Viết ca DC0 (đơn vị): `khopMau` 6 cặp (gồm `+`, `/`, `·`), `docKhaiCi` vắng/rỗng → `bat:false`, dòng thiếu mẫu → `loi`, `trangThaiCi` bốn ca (vắng ci_run → cho; sha lệch → cho; SUITE mã 0 hết → xanh; một mã 1 → đỏ + khoaDo; thiếu khoá → chua-doc). Chạy → đỏ vì tệp chưa có.
- [ ] Viết vị từ. Chạy `DC_CA=DC0 node tests/workflows/doc-ci.test.mjs` → `PASS: [DC0]`.
- [ ] Commit `feat(doc-ci): vị từ chung đọc khai báo và trạng thái bộ test từ CI`.

### Task 2: `s4-args.mjs` rút khoá đọc-từ-CI

**Files:** Modify `plugins/feature-loop/scripts/s4-args.mjs` (khối suiteCommands ~254–268, H2a ~650–692, args ~859–875) · Test: DC1 (vế args/dryRun), DC2
**independent:** false · **phục vụ:** E1, E2
**Interfaces — Consumes:** `docKhaiCi` (Task 1, nạp bằng `require_(path.join(agRoot,'scripts','doc-ci-trang-thai.cjs'))`). **Produces:** args thêm `suitesFromCi: [{ key, cmd, jobs: string[] }]` (+ `suitesFromCiWorkflow` khi khai) CHỈ khi `bat`; `suiteCommands` bỏ lệnh của khoá đã khai; `planSuites` chỉ nhận khoá còn chạy tại máy.
- [ ] Viết DC2: khai `a`,`b` → «DC2 suite c · tu-ci a,b · goi 0 · sai-khuon 2/2» (+ ca khai cả ba → `suiteCommands` rỗng, thoát 0). Viết vế args + dryRun của DC1 (so với `git archive <merge-base> plugins` dựng trong thư mục tạm). Chạy → đỏ.
- [ ] Sửa s4-args: sai khuôn / khoá ngoài `suite_keys` → `die` gọi nguyên văn dòng sai, không ghi `--out`.
- [ ] Chạy `DC_CA=DC1,DC2` → hai vế này xanh. Commit `feat(s4-args): khoá bộ test đọc từ CI không chạy trong lượt chấm`.

### Task 3: `pr-san-sang.mjs --cuoi-s3`

**Files:** Modify `plugins/feature-loop/scripts/pr-san-sang.mjs` · Test: DC3
**independent:** false · **phục vụ:** E3
**Interfaces — Produces:** `prSanSang({ …, cuoiS3: true })` — bỏ đòi `verified`/verdict/bằng chứng; đẩy nhánh; chưa có PR mở → `gh pr create --draft`; có rồi → không create, không ready. CLI cờ `--cuoi-s3`.
- [ ] Viết DC3 (remote trần trong thư mục tạm + gh giả): «DC3 chua-co-pr day+create-draft · ready 0 · da-co-pr day · create 0 · ready 0 · cong2 giong-goc». Chạy → đỏ.
- [ ] Sửa; chạy `DC_CA=DC3` → xanh. Commit `feat(pr-san-sang): cờ --cuoi-s3 đẩy nhánh và mở PR nháp`.

### Task 4: `doc-ci.mjs`

**Files:** Create `plugins/feature-loop/scripts/doc-ci.mjs`; Modify `plugins/feature-loop/scripts/thuoc-vat.mjs` (export `chonTepArgs`) · Test: DC4 (vế doc-ci + recheck), DC5, DC6 (vế doc-ci), DC7, DC8, DC11, DC12
**independent:** false · **phục vụ:** E4–E8, E11, E12
**Interfaces — Consumes:** Task 1, `chonTepArgs`, `nhanBiet` của `trong-dot.mjs`. **Produces:** CLI `doc-ci.mjs --root <kho> --slug <slug> [--ag-root <dir>] [--write] [--cho <phút>] [--kiem-khop <run id>]`; `DOC_CI_NHIP_MS` (mặc định 30000).
Thứ tự: khoá vắng → 2 · trong đợt mà `khoa/s4/chu.json.phien === day` → 2 «đang giữ khoá s4 — nhả trước khi đọc CI» (không gọi gh) · `invokedSha` từ tệp args lượt cuối · `gh run list --commit <sha> --json databaseId,headSha,status,conclusion,updatedAt,workflowName` lọc `headSha===sha` (+ `workflowName` khi khai) · không lượt nào: `gh pr view --json headRefOid` ≠ sha hay lỗi → 4 «sha <sha7> chưa lên PR», bằng → chờ · lượt xong `updatedAt` mới nhất · `gh run view <id> --json jobs` · mỗi khoá: không job khớp / `skipped|cancelled|…` → chưa đọc · `failure` → đỏ · đủ `success` → xanh · chờ hết `--cho` → 3 «đang chờ lượt CI trên <sha7>», không ghi byte.
Ghi (`--write`, chỉ khi có kết luận 0/1/4-ô): run-log trước — xoá dòng `SUITE-` cũ cùng `ci_run_id`? KHÔNG: append-only; bỏ qua ghi khi run-log đã có dòng cùng `run_id` (chạy lại không nhân đôi) · báo cáo: frontmatter `ci_run: <id> <sha>` (thay nếu có), khối `### Bộ test đọc từ CI` theo SUITE-BLOCK-TEMPLATE (thay nếu có), `verdict` hạ: đỏ → REJECT, chưa-đọc → BLOCKED (REJECT giữ REJECT).
- [ ] Viết DC4–DC8, DC11, DC12 (gh giả đọc `DOC_CI_GH_KICH_BAN`, ghi `DOC_CI_GH_NHAT_KY`). Chạy → đỏ.
- [ ] Viết doc-ci; export `chonTepArgs`. Chạy từng ca → xanh. Commit `feat(doc-ci): đọc kết quả từng job CI trên đúng commit lượt chấm`.

### Task 5: Chốt ở thẻ và bước máy đã thông

**Files:** Modify `plugins/acceptance-gate/scripts/gate-card.js` (sau khi giải cổng ~489; dòng thẻ cạnh dòng vật/thước ~1536), `plugins/acceptance-gate/scripts/khong-can-nguoi.mjs` (CLI, trước khi tính `why`) · Test: DC1 (vế thẻ + máy-thông), DC4/DC5/DC8 (vế thẻ), DC6 (vế thẻ + máy-thông)
**independent:** false · **phục vụ:** E1, E4, E5, E6, E8
- [ ] Thêm vế thẻ/máy-thông vào các ca. Chạy → đỏ.
- [ ] gate-card: cổng 2 + status implemented|verified + `bat` + `cho` → stderr `gate-card: chờ lượt CI — <cho>`, thoát 2 (cả `--extract`); có `ci_run` → `dongThe` vào khối tóm tắt + khoá `doc_ci` trong extract. khong-can-nguoi CLI: `bat` + `cho` → `chưa đủ: còn cần đọc CI — <cho>`, thoát 2 (hàm thuần `khongCanNguoi` không đổi — đẳng thức với lưới trước-gộp giữ nguyên).
- [ ] Chạy DC1, DC4–DC8 → xanh. Commit `feat(gate-card): thẻ ký chờ lượt CI và in màu bộ test đọc từ run-log`.

### Task 6: Chiều đỏ DC9 + lệnh chạy ca của hồ sơ

**Files:** Create `_acceptance/bo-test-doc-tu-ci/rang/chay.sh` (mẫu `luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh`, biến `DC_CA`, DC10 chuyển sang `rang/kho-kit.mjs`) · Test: DC9 trong `doc-ci.test.mjs`
**independent:** false · **phục vụ:** E9
- [ ] Bảy nhát trên bản sao `git archive HEAD plugins` (thay chuỗi có ghim, tiêm trượt → «tiêm không trúng»): bỏ lọc sha→DC6 · chọn lượt đầu→DC7 · đọc kết luận cả lượt→DC4 · gỡ chốt thẻ→DC6 · gỡ chốt máy-thông→DC6 · thẻ suy xanh từ ci_run→DC5 · gỡ bước rút lệnh→DC2. Ca nhận thư mục plugins làm tham số (mẫu `BAN_CAY`).
- [ ] `bash _acceptance/bo-test-doc-tu-ci/rang/chay.sh DC0,DC1,…,DC9,DC11,DC12` → xanh. Commit `test(bo-test-doc-tu-ci): chiều đỏ bảy nhát và lệnh chạy ca`.

### Task 7: Kho kit bật khoá + skill + tài liệu

**Files:** Modify `_acceptance/config.yaml` (khối `feature_loop`), `plugins/feature-loop/skills/feature-loop/SKILL.md` (khối marker `DOC-CI` trong S3 cuối + S4 trước bước đặt `verified`), `GUIDE.md`, `CHANGELOG.md`; Create `_acceptance/bo-test-doc-tu-ci/rang/kho-kit.mjs`
**independent:** false · **phục vụ:** E10
- [ ] Mười khoá → mẫu: `scripts_bash`→`tests · scripts bash` · `scripts_mjs_1..3`→`tests · scripts mjs *` · `hooks`,`workflows`,`script.product_map`→`tests · hooks + workflows + ban do` · `plugins_vung_N`→`tests · plugins vung N`; `kiem_ban_cai_moc` ở lại máy; `suites_from_ci_workflow: gate`.
- [ ] kho-kit.mjs: gh thật, lượt `gate` pull_request success mới nhất → `doc-ci --kiem-khop <id>`; đếm khớp/thiếu; soát khối DOC-CI. In «DC10 khoa 10/10 khop · thieu 0 · ngoai kiem_ban_cai_moc · skill DOC-CI truoc verified · tran 2».
- [ ] Chạy E10 + toàn bộ `bash tests/workflows/run-tests.sh` + `PRE_MERGE_BASE=origin/main bash plugins/acceptance-gate/scripts/pre-merge-check.sh` → xanh. Commit `feat(feature-loop): kho kit đọc bộ test từ CI; khối DOC-CI trong skill`.
