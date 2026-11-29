# Kế hoạch thi công — vòng gốc «xanh phải được chứng»

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thẻ thôi im lặng khi đọc hỏng, và lượt chấm ghi một bảng điều kiện của PASS mà thẻ in mọi hàng chưa xanh — phán quyết không đổi.

**Architecture:** Lát A thêm một bộ đọc ba trạng thái ở `lib/` mà hàm `read()` của thẻ đi qua, một danh sách «không đọc được» in thành MỘT khối, và một luật `supersedes` dùng chung ở `workspace-record.cjs`. Lát B thêm một khối dựng bảng trong workflow lượt chấm (sau `verdict`, chỉ đọc biến đã tính) ghi một dòng run-log `kind: "bang-dieu-kien"`; một bên đọc ở `lib/bang-dieu-kien.cjs` mang bản chép khuôn marker; thẻ dựng khối từ đó.

**Tech Stack:** Node 24 (`export PATH=/opt/homebrew/opt/node@24/bin:$PATH`), `node:test` + TAP, harness workflow `tests/workflows/harness.mjs`.

**Spec:** `docs/superpowers/specs/2026-11-29-xanh-phai-duoc-chung-design.md` · hợp đồng `_acceptance/xanh-phai-duoc-chung/contract.md` · evals `_acceptance/xanh-phai-duoc-chung/evals.yaml`.

## Global Constraints

- Không đổi luật phán quyết (`acceptance-verify.js` chuỗi `verdict = …`) và không thêm khoá cấu hình nào.
- Hồ sơ `signed-off`/`machine-cleared`: thẻ không đổi một byte (trần 1 MB, không khối `khong-doc`, không khối bảng, không lọc dòng bị thay).
- Trần đọc: tệp chữ `1048576` byte; tệp `*.jsonl` `16777216` byte — một khối marker `DOC-TEP-CO` trong `lib/doc-tep.cjs`.
- Sáu trạng thái, đúng chuỗi: `dat` · `do` · `mang-sang` · `khong-chay` · `chay-ma-rong` · `khong-doc`.
- Mỗi phép đo mới: ca xanh trên bản lành TRƯỚC, rồi bản sao gói `plugins/` bị tiêm (đổi được tệp) ĐỎ với thông điệp ghim. Fixture do mã sinh trong lượt; đường dẫn suy từ vị trí tệp ca. Không so với bản kit cũ.
- Tên ca `XC-0n …`/`XC-10 …` theo AC; chiều đỏ `XC-0n-do …`. Tệp ca: `tests/scripts/xanh-phai-duoc-chung.test.mjs`; `rang/chay.sh AC-n` (khuôn của `_acceptance/va-loi-dot-nen/rang/chay.sh`).
- Chữ người đọc tiếng Việt theo bản luật mặt người; mỗi hằng thông điệp mới của `gate-card.js` có một dòng thuật trong `plugins/acceptance-gate/commands/acceptance-card.md` (răng `khong-ve-the-ma`).
- Không gộp `grep -n` với `git commit` trong một lệnh.

## Review Focus

1. Tệp quyền 000 hoặc symlink trỏ chỗ vắng: `EACCES` là `khong-doc`; symlink gãy (`ENOENT`) là `vang` — ca ở Task 1.
2. Sổ chạy có dòng bảng của lượt TRƯỚC mà lượt cuối (BLOCKED sớm) không ghi dòng: thẻ không được in bảng cũ như của lượt cuối — chỉ nhận dòng bảng cùng `round` và `ts` với dòng `round-tally` cuối — ca ở Task 5.
3. Hai dòng bảng cùng lượt (chạy tiếp bằng `resumeFromRunId`): lấy dòng cuối — ca ở Task 4.
4. Mục có `severity` rỗng hay lạ: không rơi mất — nhóm «mức không rõ», trạng thái `do` — ca ở Task 4.
5. Một tệp hỏng bị gọi `read()` nhiều lần: đúng một dòng trong khối — ca ở Task 1.

---

### Task 1: Bộ đọc ba trạng thái và khối «Thẻ không đọc được» (lát A)

Phục vụ E1 (AC-1), E2 (AC-2), E10 phần hồ sơ đã ký (AC-10a). `independent: false` (chạm `gate-card.js`).

**Files:**
- Create: `plugins/acceptance-gate/lib/doc-tep.cjs`
- Modify: `plugins/acceptance-gate/scripts/gate-card.js:62–63` (hàm `read`), 32 chỗ bắt lỗi, cuối nhánh Cổng 1 và Cổng 2 (khối), `--extract` hai cổng
- Create: `_acceptance/xanh-phai-duoc-chung/ra-soat-catch.md`
- Modify: `plugins/acceptance-gate/commands/acceptance-card.md` (dòng thuật cho hằng mới)
- Create: `tests/scripts/xanh-phai-duoc-chung.test.mjs`, `_acceptance/xanh-phai-duoc-chung/rang/chay.sh`

**Interfaces:**
- Produces: `docTep(p: string, opts?: { max?: number }) → { trang_thai: 'co'|'vang'|'khong-doc', noi_dung: string, ly_do: string }`; `tranCua(p: string) → number`; hằng `CO_CHU`, `CO_NHAT_KY` trong khối `DOC-TEP-CO`.
- Produces (thẻ): `ghiLoi(ma: string, phan: string, e: unknown) → void`; danh sách `KHONG_DOC` (Map theo nguồn, giá trị `{ nguon, ly_do, phan }`); khoá `--extract` `khong_doc: Array<{nguon, ly_do, phan}>` (vắng khi rỗng); HTML `<div data-khoi="khong-doc">`; hằng `DA_KY_RE = /^(signed-off|machine-cleared)$/i`.

- [ ] **Step 1: Viết ca đỏ trước** — `XC-01 ba-trang-thai` (bốn tệp do mã sinh: có; vắng; thư mục mang tên tệp → `khong-doc`, `ly_do` chứa `EISDIR`; tệp chữ 1048577 byte → `khong-doc`, `ly_do` chứa `quá cỡ`), `XC-01 vang-im`, `XC-01 qua-co`, `XC-01 loi-doc`, `XC-01 so-chay-2mb` (sổ 2 MB, dòng `thuoc-vat` cuối → HTML chứa `Vật +`), `XC-01 so-chay-tren-tran` (sổ 16777217 byte → một dòng nêu `run-log.jsonl`), `XC-01 mot-dong-moi-tep` (Review Focus 5), `XC-01 quyen-000` (Review Focus 1, bỏ qua khi chạy dưới root), `XC-02 mot-khoi`, `XC-02 khong-hong`, `XC-02 bang-ra-soat`, `XC-10 da-ky-doc-cu`; ba ca đỏ `XC-01-do qua-co-rong`, `XC-01-do loi-doc-gop-vang`, `XC-01-do tran-1mb-nhat-ky`, hai ca `XC-02-do catch-moi`, `XC-02-do bo-ghi-loi`, một ca `XC-10-do da-ky-doc-moi`. Dựng `rang/chay.sh` với bảng CA đủ AC-1…AC-10.
- [ ] **Step 2: Chạy, thấy đỏ** — `bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-1` → thoát 1, `Cannot find module …doc-tep.cjs`.
- [ ] **Step 3: Viết `lib/doc-tep.cjs`** — `vang` chỉ khi `e.code` là `ENOENT` hay `ENOTDIR`; `tranCua` trả `CO_NHAT_KY` khi đuôi `.jsonl`, còn lại `CO_CHU`.
- [ ] **Step 4: Nối thẻ** — `read(p)` giữ chữ ký trả chuỗi: hồ sơ đã ký (`DA_KY_RE` trên `status` của hợp đồng — đọc hợp đồng TRƯỚC bằng `docTep` thuần, không ghi danh sách) thì dùng trần `CO_CHU` cho mọi tệp và không ghi danh sách; còn lại trần `tranCua(p)` và ghi `khong-doc` vào `KHONG_DOC` (khoá = đường tương đối gốc kho). Phần thẻ bị ảnh hưởng: bảng tra tên tệp → phần (`evidence-report.md` → «phán quyết và bảng eval», `run-log.jsonl` → «cạnh gãy, lối ra, dòng vật/thước, định tuyến», `review-findings.md` → «mục trong/ngoài hợp đồng», `decisions.jsonl` → «sổ quyết định», còn lại → «phần đọc từ tệp này»).
- [ ] **Step 5: Rà 32 chỗ bắt lỗi** — ghi `ra-soat-catch.md` (bảng `| Mã | Chuỗi nhận diện | Kết cục | Lý do |`, kết cục `nối khối` hoặc `im đúng`, luật xếp ở design §3); chỗ «nối khối» gọi `ghiLoi('<mã>', '<phần>', e)`; chỗ mô-đun tuỳ chọn vắng: `MODULE_NOT_FOUND` của chính mô-đun → im, lỗi khác → `ghiLoi`. Khối in một lần ở cuối thẻ (trước chân thẻ), cả hai cổng, cả nhánh không ký được.
- [ ] **Step 6: Dòng thuật** — thêm vào `commands/acceptance-card.md` một dòng cho mỗi hằng thông điệp mới của thẻ.
- [ ] **Step 7: Chạy xanh** — `bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-1` và `AC-2` → `chay.sh AC-n: đạt`; rồi `LMCMS_ONLY=LM13 node tests/scripts/gate-card-lmcms.test.mjs`, `LMCMS_ONLY=LM20 …`, `node tests/scripts/routing-baseline-t1.test.mjs` xanh.
- [ ] **Step 8: Commit** — ca đỏ commit riêng TRƯỚC vật (chiều đỏ nằm trong lịch sử), rồi commit vật.

### Task 2: Git hỏng không bị trình như «mọi tệp vắng» (Ngoài-4/7/8)

Phục vụ E3 (AC-3). `independent: false` (chạm `gate-card.js` sau Task 1).

**Files:**
- Modify: `plugins/acceptance-gate/lib/tep-lenh.cjs:62–90` (`dsTepGit`, `coVangEval`)
- Modify: `plugins/feature-loop/scripts/s4-args.mjs:388–390` (một dòng cảnh báo «không kiểm được paths: <lý do>»)
- Modify: `plugins/acceptance-gate/scripts/gate-card.js:1175–1179`

**Interfaces:**
- Consumes: `ghiLoi` (Task 1).
- Produces: `dsTepGit(root) → string[] | { loi: string }`; `coVangEval(...) → { pathsVang, mergeBase, khongDoc?: string }` — có `khongDoc` thì `pathsVang` là `[]`.

- [ ] **Step 1: Ca đỏ** — `XC-03 git-hong`, `XC-03 git-lanh`, `XC-03 co-vang-nem`, `XC-03-do git-hong-rong` (bản sao `dsTepGit` trả `[]` khi lỗi → đỏ «mọi mục báo vắng»).
- [ ] **Step 2: Chạy** `chay.sh AC-3` → đỏ ở `XC-03 git-hong`.
- [ ] **Step 3: Sửa** `tep-lenh.cjs` và chỗ gọi ở thẻ (`khongDoc` → `ghiLoi('co-vang-git', 'cờ «phép đo khai đo tệp không có»', …)`); lỗi ném trong `coVangEval` → `ghiLoi('co-vang', …)`.
- [ ] **Step 4: Chạy xanh** `chay.sh AC-3`, và `bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-6` (C6 cũ không đổi).
- [ ] **Step 5: Commit** (ca trước, vật sau).

### Task 3: Luật `supersedes` dùng chung (#50)

Phục vụ E4 (AC-4). `independent: false`.

**Files:**
- Modify: `plugins/acceptance-gate/lib/workspace-record.cjs:187–192`, `:345–349`, `module.exports`
- Modify: `plugins/acceptance-gate/scripts/gate-card.js` (nhánh Cổng 2: `decsProvisional`, `decsApproved`, khối `data-khoi="bi-thay"`, khoá `--extract` `bi_thay`)

**Interfaces:**
- Produces: `idBiThay(dong: object[]) → Set<string>` — id là giá trị `supersedes` (chuỗi) của một dòng có `id` khác nó.

- [ ] **Step 1: Ca đỏ** — `XC-04 bi-thay`, `XC-04 mot-luat`, `XC-04 da-ky`, `XC-04-do the-khong-goi`, `XC-04-do lib-so-nham`.
- [ ] **Step 2: Chạy** `chay.sh AC-4` → đỏ.
- [ ] **Step 3: Sửa** — `nghi`/`thucTe` gọi `idBiThay(dong).has(String(x.id))`; thẻ lọc chỉ khi `status` là `implemented`/`verified`, in `«N dòng sổ đã bị thay — không in: d-a → d-b, …»`.
- [ ] **Step 4: Chạy xanh** `chay.sh AC-4` và các ca có sẵn của dòng nghỉ/quan sát: `node tests/scripts/ho-so-nghi.test.mjs` nếu có, hoặc `grep -l "type.*nghi" tests/scripts/*.test.mjs` rồi chạy từng tệp.
- [ ] **Step 5: Commit**.

### Task 4: Bảng điều kiện của PASS — bên viết và bên đọc (lát B)

Phục vụ E5 (AC-5), E6 (AC-6). `independent: false`.

**Files:**
- Modify: `plugins/feature-loop/workflows/acceptance-verify.js` — khối marker `BANG-DIEU-KIEN` (đầu tệp, cạnh `CARRY-VERDICT-CELL`); khối dựng bảng ngay sau dòng `runLogLines.push(tallyLine(…))` của nhánh chính (sau `verdict`, trước `phase('Synthesize')`), bọc giữa hai chú thích `// <<<DUNG-BANG` / `// DUNG-BANG>>>`; mô tả `args.coVangEval` ở khối chú thích args
- Modify: `plugins/feature-loop/scripts/s4-args.mjs:388` — đưa `coVangEval: { pathsVang, mergeBase }` vào args
- Create: `plugins/acceptance-gate/lib/bang-dieu-kien.cjs`

**Interfaces:**
- Produces (workflow): dòng run-log `{"ts","sha"?,"round","kind":"bang-dieu-kien","hang":[{"loai":"eval"|"lan"|"lenh"|"muc","ma","nhan","trang_thai","ly_do"?,"vong"?,"so"?,"chi_tiet"?}]}`; mã hàng: `E<n>` · `lenh:<cmd>` (lệnh không gắn eval) · `may` · `giao-dien` · `hoi-dong` · `duong-nen` · `tim-loi:<khoá>` · `soat-kho` · `phan-loai` · `phan-bac` · `muc:trong:<high|medium|low|khac>` · `muc:ngoai:<…>` · `muc:ngoai:mang-sang` · `muc:chua-bac-bo`.
- Produces (lib): `TRANG_THAI: string[]` (bản chép khối marker); `docBang(runLogText: string) → { hang: object[] | null, loi: string | null }` — dòng bảng cuối cùng có `round` và `ts` bằng dòng `round-tally` cuối; JSON hỏng hay trạng thái ngoài `TRANG_THAI` → `hang: null`, `loi` có tên; `phanNhom(hang) → { chuaDat: object[], daKhai: object[] }` — `chuaDat` gồm `do`/`khong-doc`/`chay-ma-rong`, xếp `muc:ngoai:high` → `muc:trong:*` → `muc:*` còn lại → `eval` → `lenh` → `lan`; `daKhai` gồm `khong-chay`/`mang-sang`.

- [ ] **Step 1: Ca đỏ** — `XC-05 khuon-mot-cho`, `XC-05 ma-tran` (ma trận viết trước trong tệp ca: một ô cho mỗi nhánh của bảng design §4, kèm tập `(ma, trang_thai)` mong; `assert.equal(soOChay, MA_TRAN.length)`), `XC-05 khong-qua-tac-tu`, `XC-05 ben-doc`, `XC-05 hai-dong-cung-luot` (Review Focus 3), `XC-05 muc-la` (Review Focus 4), `XC-05-do bo-soat-kho`, `XC-05-do khong-doc-thanh-do`, `XC-05-do trang-thai-la`, `XC-06 phan-quyet-giu` (bản sao gỡ đoạn giữa `<<<DUNG-BANG`/`DUNG-BANG>>>`; so `verdict`, `failedEvals`, `rejectFindings`), `XC-06 khong-khoa-moi`, `XC-06-do hang-do-keo-reject`.
- [ ] **Step 2: Chạy** `chay.sh AC-5` → đỏ (`thiếu marker BANG-DIEU-KIEN`).
- [ ] **Step 3: Viết khối dựng bảng** theo bảng luật design §4; chỉ đọc `machine`, `evalsNotRun`, `carriedEvals`, `carriedPanels`, `panels`, `uiEvals`, `REVIEWERS`, `REVIEWERS_ACTIVE`, `reviewResults`, `reviewIncomplete`, `triaged`, `triageFailed`, `toRefute`, `carriedFindings`, `runBaseline`, `baselineHaTang`, `nonDiscriminating`, `args.reviewSkillPath`, `args.coVangEval`; không gán biến nào ngoài khối. Đẩy MỘT dòng vào `runLogLines`.
- [ ] **Step 4: Viết `lib/bang-dieu-kien.cjs`** với bản chép khối marker.
- [ ] **Step 5: Chạy xanh** `chay.sh AC-5`, `chay.sh AC-6`, `bash tests/workflows/run-tests.sh`.
- [ ] **Step 6: Commit** (ca trước, vật sau).

### Task 5: Khối «Điều kiện của PASS» trên thẻ và gộp bốn cờ rời

Phục vụ E7 (AC-7), E8 (AC-8). `independent: false`.

**Files:**
- Modify: `plugins/acceptance-gate/scripts/gate-card.js:1457–1460` (bốn cờ), khối mới cạnh chỗ khối «Trong hợp đồng», `--extract` khoá `bang_dieu_kien: { chua_dat: [...], da_khai: [...] }`
- Modify: `plugins/acceptance-gate/commands/acceptance-card.md`

**Interfaces:**
- Consumes: `docBang`, `phanNhom` (Task 4); `ghiLoi` (Task 1).

- [ ] **Step 1: Ca đỏ** — `XC-07 khoi`, `XC-07 tat-ca-dat`, `XC-07 mot-lan`, `XC-07 khong-bang`, `XC-07 bang-hong`, `XC-07 bang-luot-cu` (Review Focus 2), `XC-07-do khong-doc-bang`, `XC-07-do in-hai-lan`, `XC-08 i43`, `XC-08 i44`, `XC-08 i45`, `XC-08 c6c7` (args do `s4-args` thật sinh trên kho fixture; workflow qua harness; thẻ đọc run-log ấy).
- [ ] **Step 2: Chạy** `chay.sh AC-7` → đỏ.
- [ ] **Step 3: Sửa thẻ** — hồ sơ `implemented`/`verified` có `docBang(...).hang` → khối hai nhóm, và KHÔNG in cờ C2 (`mangSangIds`), khối C3 (`trongHopDongVua`), cờ C6, C7; `loi` → `ghiLoi('bang-dieu-kien', 'khối Điều kiện của PASS', …)` và bốn cờ in như cũ; `hang: null` không lỗi → như cũ.
- [ ] **Step 4: Chạy xanh** `chay.sh AC-7`, `chay.sh AC-8`, và `bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-3` (khối C3 cũ vẫn chạy với hồ sơ không có bảng).
- [ ] **Step 5: Commit**.

### Task 6: Máy không tự định tuyến mục ngoài hợp đồng mức nặng (#45)

Phục vụ E9 (AC-9). `independent: true` (chỉ chạm `dinh-tuyen-may.cjs` và tệp ca).

**Files:**
- Modify: `plugins/acceptance-gate/scripts/dinh-tuyen-may.cjs` (bước chọn mục để ghi, cạnh `TOKEN_MAY`)

- [ ] **Step 1: Ca đỏ** — `XC-09 muc-nang`, `XC-09 khong-nang`, `XC-09-do bo-ve-nang`.
- [ ] **Step 2: Chạy** `chay.sh AC-9` → đỏ.
- [ ] **Step 3: Sửa** — mục `severity` là `high` (so không phân biệt hoa thường) bị bỏ khỏi danh sách ghi; in `không định tuyến: Ngoài-<n> mức nặng — người quyết` cho mỗi mục; mục khác như cũ; thoát 0.
- [ ] **Step 4: Chạy xanh** `chay.sh AC-9` và `node tests/scripts/ngoai-n-tu-dinh-tuyen.test.mjs`.
- [ ] **Step 5: Commit**.

### Task 7: Số đo bốn kho, ca hồ sơ đã ký và hạt giống

Phục vụ E10 (AC-10). `independent: false` (dùng `lib/bang-dieu-kien.cjs`).

**Files:**
- Create: `_acceptance/xanh-phai-duoc-chung/do/pass-cu.mjs`, `_acceptance/xanh-phai-duoc-chung/do/pass-cu.md`
- Modify: `CHANGELOG.md` (mục chưa phát hành)

**Interfaces:**
- `pass-cu.mjs --kho <ten>=<duong> … [--chi-dem <ten>]` → bảng markdown: mỗi kho một hàng «hồ sơ có báo cáo PASS · có ≥1 hàng không đạt» và một cột mỗi loại hàng (mục trong hợp đồng vừa/thấp · ngoài hợp đồng nặng · ngoài hợp đồng vừa/thấp · eval mang sang · eval khai không chạy · chạy mà rỗng (C6/C7) · đường nền không đo · tìm lỗi/soát kho «không đo được từ hồ sơ cũ»); `--chi-dem` không in tên hồ sơ.

- [ ] **Step 1: Ca đỏ** — `XC-10 ho-so-da-ky`, `XC-10 so-do`, `XC-10 hat-giong`, `XC-10-do so-do-thieu-kho`.
- [ ] **Step 2: Viết `pass-cu.mjs`**, chạy trên kit, Inventory (`origin/main`), crm (`origin/onehub`), Quỹ hàng (`origin/main`, `--chi-dem`) bằng `git show <ref>:<tệp>` (chỉ đọc), ghi `pass-cu.md` kèm ref và ngày.
- [ ] **Step 3: Chạy xanh** `chay.sh AC-10`.
- [ ] **Step 4: Commit**.

### Task 9: Bên đọc của thẻ nhận mọi dạng ô mang sang (#49 — thêm sau Cổng Phạm vi, chủ kho duyệt lại 29/11)

Phục vụ E11 (AC-11). `independent: false` (chạm `gate-card.js`). Chạy trước Task 8.

**Files:**
- Create: `_acceptance/xanh-phai-duoc-chung/do/o-mang-sang.mjs`, `_acceptance/xanh-phai-duoc-chung/do/o-mang-sang.txt`
- Modify: `plugins/acceptance-gate/scripts/gate-card.js` (`O_MANG_SANG_RE`)

- [ ] **Step 1:** `o-mang-sang.mjs --kho <tên>=<đường>@<ref> …` in mỗi dạng ô «PASS (…)» của hàng eval máy trong báo cáo ở ref (số
  thay bằng `N`), chỉ dạng có `carr` hoặc `mang` và một số; ghi `o-mang-sang.txt` từ bốn kho (ref như `pass-cu.md`).
- [ ] **Step 2: Ca đỏ** — `XC-11 moi-dang`, `XC-11 khong-dat`, `XC-11 gioi-han`, `XC-11-do hai-dang-cu`; thêm `AC-11` vào `rang/chay.sh`.
- [ ] **Step 3:** `O_MANG_SANG_RE = /^PASS\s*\((?=[^)]*(?:carr|mang))(?=[^)]*\d)[^)]*\)$/iu` — một biểu thức, một chỗ.
- [ ] **Step 4:** `chay.sh AC-11`, `chay.sh AC-2` (VN-02 của vòng vá: `bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-2`) xanh; commit ca trước, vật sau.

### Task 8: Suite trọn và chuyển hợp đồng sang `implemented`

Phục vụ mọi eval (suite của kho chạy ở mọi lượt chấm). `independent: false`.

- [ ] **Step 1:** chạy NỀN từng mảnh của `feature_loop.suite_keys` (`bash tests/scripts/run-tests.sh --manh bash`, `--manh mjs:1/3`…`3/3`, `bash tests/hooks/run-tests.sh`, ba vùng plugins, `bash tests/workflows/run-tests.sh`, `product_map`, `kiem_ban_cai_moc`); đỏ do vòng → sửa theo lớp, ghi dòng sổ `fix` nếu đổi hướng.
- [ ] **Step 2:** `chay.sh AC-1` … `AC-10` đều `đạt`.
- [ ] **Step 3:** sửa `status: implemented` trong hợp đồng; commit.
