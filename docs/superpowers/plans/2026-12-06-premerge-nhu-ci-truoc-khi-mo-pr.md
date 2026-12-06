# Lưới chạy trước mỗi lần đẩy — kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (chạy tại phiên, tuần tự — các task chung một tệp ca).

**Goal:** kho bật `feature_loop.pre_push_premerge` thì mỗi lần đẩy (móc phiên và `pr-san-sang.mjs`) chạy lưới trước-gộp
trên cây đã gộp nhánh chính; khối tránh được thì chặn, khối dở theo thiết kế thì in ra mà đi.

**Architecture:** một lõi `plugins/feature-loop/scripts/truoc-khi-day.mjs` (dựng cây gộp bằng `git merge-tree` →
`commit-tree` → worktree tạm, gọi lưới trực tiếp, tách khối, phân lớp theo bảng marker, ghi sổ). Hai đường vào gọi cùng
lõi: móc PreToolUse `plugins/feature-loop/hooks/hooks.json` và `pr-san-sang.mjs`.

**Tech Stack:** Node ≥ 20 (ESM, `node:child_process` spawnSync), git ≥ 2.38, bash cho lưới.

**Spec:** `_acceptance/premerge-nhu-ci-truoc-khi-mo-pr/design.md` + `contract.md` + `evals.yaml`.

## Global Constraints

- Khoá vắng hay khác `true` → lõi thoát 0, không in byte nào, không tạo worktree, không ghi sổ (AC-1).
- Chặn = mã 2 + stderr mở đầu `lưới trước khi đẩy: CHẶN`; không chạy được = một dòng `lưới trước khi đẩy không chạy: <nguyên nhân>`, mã 0.
- Lưới gọi bằng `spawnSync('bash', [luoi, wt])`, env `PRE_MERGE_BASE=<base_sha>` — không ống lệnh, không `sh -c`.
- Sổ chạy: `<git rev-parse --git-common-dir>/truoc-khi-day.jsonl`, khoá `sha base_sha fetch ket_qua lop chan_boi giay`.
- Bảng lớp đóng duy nhất trong khối marker `LOP-DO-THEO-THIET-KE` của lõi; mẫu dòng là chuỗi có nguyên văn trong `pre-merge-check.sh`.
- Chữ người đọc tiếng Việt; không chạm `acceptance-gate/hooks/**`, `lib/**`, `pre-merge-check.sh`, `recheck-evidence.cjs` (giữ T2).

## Review Focus

- Lệnh có `push` nhưng không phải `git push` (`git log --grep push`, `echo push`) → không gọi lõi chạy lưới (TK10).
- `git push --delete` / `-d` / `--tags` / `--dry-run` → lõi bỏ qua, không ghi sổ (TK10 thêm vế).
- Lưới quá giờ hay bị giết → «không chạy», worktree tạm vẫn gỡ (khối `finally`; TK7 đếm worktree).
- Worktree tạm sót do lần chạy trước bị giết → `git worktree prune` đầu mỗi lần chạy.
- Đẩy từ worktree của kho → sổ chung ở git-common-dir (TK9).

---

### Task 1: lõi — khoá, dựng cây gộp, chạy lưới, sổ, không-chạy-được (AC-6, AC-7, AC-9)

**Files:** Create `plugins/feature-loop/scripts/truoc-khi-day.mjs`; Test `tests/workflows/truoc-khi-day.test.mjs` (ca TK6, TK7, TK9; khung chọn ca `TK_CA`, in `PASS: [TKn]`).

**Interfaces — Produces:**
- `khoaBat(root: string): boolean` — đọc theo dòng `feature_loop.pre_push_premerge`, chỉ `true` mới bật.
- `truocKhiDay({ root, agRoot = process.env.TRUOC_KHI_DAY_AG_ROOT ?? null, fetchMs = 30000 }) → { ket_qua: 'chan'|'di'|'khong-chay', ma: 0|2, chu: string, khoi: Khoi[], so: object }` — `chu` là văn bản cho người (đã nhóm); không tự in.
- `tachKhoi(text: string): { dau: string, than: string[] }[]`
- CLI: `--root <dir>` (in `chu`, thoát `ma`) · `--hook` (đọc JSON stdin; khoá tắt hay không phải `git push` → im; chặn → stderr + mã 2; còn lại → stdout `{"systemMessage": chu}` khi `chu` không rỗng).

- [ ] Viết TK6/TK7/TK9 (lưới giả trong cây ở `plugins/acceptance-gate/scripts/pre-merge-check.sh` cho TK6; bốn kho không-chạy cho TK7; ba lần chạy + một worktree cho TK9) → chạy `bash _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh TK6,TK7,TK9` → ĐỎ (thiếu lõi).
- [ ] Viết lõi tới xanh; lưới giải: cây gộp có lưới tự host → bản ấy; `agRoot` → `<agRoot>/scripts/pre-merge-check.sh`; ngược lại `resolve-plugin.mjs --plugin acceptance-gate --require scripts/pre-merge-check.sh`.
- [ ] Phá thử: đổi `spawnSync('bash'…)` thành `sh -c` trong bản sao → TK6 đỏ «goi-truc-tiep»; commit.

### Task 2: phân lớp theo bảng (AC-2, AC-3, AC-4, AC-5)

**Files:** Modify lõi (khối `LOP-DO-THEO-THIET-KE`, `phanLop`); Test ca TK2–TK5 (lưới THẬT của cây: `TRUOC_KHI_DAY_AG_ROOT=<cây>/plugins/acceptance-gate`).

**Interfaces — Produces:** `phanLop(khoi: Khoi, docHoSo: (slug) => { status, verdict } | null): string | null` (tên lớp hay `null` = tránh được); `LOP_DO_THEO_THIET_KE` (mảng hàng `{ lop, status: string[], verdict: string[]|null, mau: string[] }`, hàng t3 thêm `ly_do`).

- [ ] Viết TK2–TK5 → ĐỎ; viết bảng + phân lớp tới xanh. TK4 kiểm sáu mẫu khác nhau của bảng có nguyên văn trong lưới của cây («mau 6/6 co trong luoi»).
- [ ] Phá thử: bỏ một hàng → TK4 đỏ đúng vế; đổi một mẫu thành chuỗi không có trong lưới → TK4 đỏ «mau 5/6»; commit.

### Task 3: móc phiên (AC-10)

**Files:** Create `plugins/feature-loop/hooks/hooks.json` (PreToolUse, matcher `Bash`, lọc `sh` rẻ trên `push`, `timeout: 900`); Test ca TK10 (rút lệnh từ tệp, chạy bằng `sh`).

- [ ] TK10 → ĐỎ; viết tệp + bộ nhận lệnh `laGitPush(command: string, cwd: string) → { dir } | null` trong lõi → xanh; commit.

### Task 4: lệnh đẩy của máy (AC-1, AC-8)

**Files:** Modify `plugins/feature-loop/scripts/pr-san-sang.mjs` (trước MỖI `git push`: `khoaBat(root)` → `truocKhiDay`; `chan` → `Loi(2, chu)`); Test ca TK1, TK8 (gh giả ở đầu PATH, nhật ký byte so bản gốc vòng từ `git archive <merge-base> plugins`).

- [ ] TK1/TK8 → ĐỎ; nối lõi vào hai lối đẩy → xanh; chạy lại `tests/workflows/pr-san-sang.test.mjs` xanh; commit.

### Task 5: khai khoá (Hỏi-2) và tài liệu

**Files:** `plugins/acceptance-gate/scripts/so-khoa.cjs` (hàng chính sách `feature_loop.pre_push_premerge`), `GUIDE.md` (khối `GUIDE-SO-KHOA` sinh lại từ `--bang` + một mục ngắn), `_acceptance/config.yaml` của kit (`pre_push_premerge: true`), `CHANGELOG.md` (mục Chưa phát hành).

- [ ] Chạy `node tests/scripts/so-khoa.test.mjs` và bộ `workflows` xanh; `pre-merge-check.sh --base origin/main` sạch; commit; hợp đồng → `implemented`.
