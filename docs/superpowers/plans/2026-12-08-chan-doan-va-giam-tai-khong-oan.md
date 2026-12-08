# Chẩn đoán và giảm tải không oan — kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dãy chỉ còn chờ chủ kho không bị chẩn đoán đòi giăng lại lệnh chờ, thợ gửi yêu cầu cần-người được bảo không chờ tệp trả lời, và (khi đợt bật khoá) cờ áp lực bộ nhớ bị số đo cùng nhịp bác được.

**Architecture:** Một vị từ và một câu hằng mới ở `yeu-cau.mjs`, dùng chung cho chẩn đoán (`tiep-tuc.mjs`) và bộ in của lệnh (`dieu-phoi.mjs`). Một hàm bác áp lực ở `suc-khoe.mjs`, dùng chung cho bên cấp (`danhGiaSucKhoe`) và bên nhãn (`dieuKienDuoiTai`). Khoá vắng giữ hành vi cũ từng byte.

**Tech Stack:** Node ESM, `node:test`, git thật cho kho thử.

**Spec:** `_acceptance/chan-doan-va-giam-tai-khong-oan/design.md` · hợp đồng `_acceptance/chan-doan-va-giam-tai-khong-oan/contract.md` · tiêu chí `evals.yaml` (E1–E7 = AC-1–AC-7).

## Global Constraints

- Tệp ca: `tests/dieu-phoi/chan-doan-va-giam-tai-khong-oan.test.mjs`; tên ca bắt đầu «CD-<n> » (n = số AC); `rang/chay.sh CD-<n>` ghim dòng TAP `ok … - CD-<n> `.
- Dòng `suc-khoe.mjs:70` giữ nguyên từng byte: `  if (Number.isFinite(apLuc) && apLuc >= n.ap_luc_muc) lyDo.push(\`áp lực bộ nhớ mức ${apLuc}\`);`
- Khoá mới `suc_khoe.ap_luc_can_so_do` chỉ bật khi giá trị `=== true`; khuôn `mau/dieu-phoi.config.json` không đổi.
- Trường `apLucBiBac` chỉ có mặt trong đầu ra của `danhGiaSucKhoe` khi cờ bị bác — vắng khoá thì đối tượng y như cũ (thứ tự khoá không đổi).
- Câu hằng chứa nguyên văn «không chờ tệp trả lời» và không chứa «tra-loi/».
- Gốc vòng cho AC-7: sha `52356fb7ea5b29905bb4416a2dcc798a41db3a2f`, lấy trọn `plugins/dispatch` bằng `git archive`; vắng sha → `test.skip` tên «CD-7 — bỏ: không có lịch sử gốc vòng».
- Luật đợt 28: không chạy trọn suite ở máy trong S3 — chỉ chạy tệp ca của hồ sơ và các tệp ca láng giềng của mã đã sửa.

## Review Focus

- Tệp yêu cầu JSON hỏng: `docJson` ném lỗi — vị từ phải bắt lỗi và coi tệp là đang chờ (AC-2 hàng iii).
- Nhịp đầu chưa có mẫu swap-in (`tocDo` null) với khoá bật: không bác (AC-5 c).
- Ngưỡng `swapin_mb_phut` vắng: bác chỉ khi tốc độ đúng bằng 0 (AC-4 dùng 0; AC-5 e dùng ngưỡng 5).
- Chuỗi `"true"` thay cho `true`: coi như tắt (AC-7).
- Lời của `yeu-cau` các loại khác: một dòng mã như cũ, vì `trong-dot.test.mjs` và thợ đang chạy dựa vào đó (AC-3 đối chứng).

---

### Task 1: Ca đo trước (chiều đỏ)

**Files:**
- Create: `tests/dieu-phoi/chan-doan-va-giam-tai-khong-oan.test.mjs`

**Interfaces:**
- Consumes: `tests/dieu-phoi/loi/suc-khoe-chung.mjs` (`dungDot`, `taoIo`, `xin`, `chuKhoa`, `trangThai`, `suKien`, `banSaoTiem`, `nap`, `hangMoi`, `inMaTran`, `MAY`, `GB`); kho thử kiểu `khoGoi`/`khoDot` của `va-dieu-phoi-sau-dot-nen.test.mjs` (chép hàm vào tệp ca, không import tệp ca khác).
- Produces: bảy ca `CD-1` … `CD-7` đúng ma trận của `evals.yaml`.

- [ ] **Step 1:** Viết CD-1, CD-2 (kho thử mở bằng `mo` thật; nhịp sống bằng hook PostToolUse thật; khoá s4 cấp bằng `xin s4` + `motNhip` với `taoIo`; yêu cầu bằng `yeu-cau` CLI thật; tệp hỏng ghi tay `{` vào `yeu-cau/P1-9.json`; đọc `chan-doan --json --chi-tiet` ở gốc kho). In «3/3 hàng».
- [ ] **Step 2:** Viết CD-3: stdout hai dòng cho `can-nguoi` (dòng hai khớp `/không chờ tệp trả lời/`, cả stdout không khớp `/tra-loi\//`), một dòng cho `khac`, `cham-tep --tep a`; khuôn `mau/LUAT.md`: dòng chứa «trả lời ở `tra-loi/<mã>.json`» chứa `can-nguoi` và «không có tệp trả lời». Hai mutant bằng bản sao trọn `plugins/dispatch` (CLI chạy từ bản sao): đổi hằng → đỏ «dòng hai không ghim «không chờ tệp trả lời»»; xoá «không » trong câu khuôn → đỏ «khuôn không phủ định tệp trả lời của can-nguoi».
- [ ] **Step 3:** Viết CD-4, CD-5 (sáu hàng + hai mutant: bỏ điều kiện tốc độ → hàng b đỏ; bỏ điều kiện chỗ trống → hàng d đỏ), CD-6 (ba hàng, đọc `do-dang-chay/s4.json`), CD-7 (git archive sha gốc vòng vào thư mục tạm; so `trang-thai.json` + `su-kien.jsonl` sau khi bỏ `luc`, `nhip_cuoi`, `mau_swapin.luc`; khoá vắng và khoá `"true"`; `kiemCauHinh` không ném).
- [ ] **Step 4:** Chạy `node --test tests/dieu-phoi/chan-doan-va-giam-tai-khong-oan.test.mjs` — mong: CD-1 … CD-6 ĐỎ với thông điệp của hàng (i)/bác áp lực; CD-7 xanh (vật chưa đổi thì đúng là bằng gốc).
- [ ] **Step 5:** Commit `test(dispatch): ca đo chan-doan-va-giam-tai-khong-oan — chiều đỏ trước vật`.

### Task 2: Yêu cầu cần-người không phải việc chờ máy (BO1, BO2)

**Files:**
- Modify: `plugins/dispatch/scripts/yeu-cau.mjs` (thêm export)
- Modify: `plugins/dispatch/scripts/tiep-tuc.mjs:120-121` (`conCho`)
- Modify: `plugins/dispatch/scripts/dieu-phoi.mjs:444-449` (nhánh `yeu-cau`)
- Modify: `plugins/dispatch/scripts/mau/LUAT.md:35-36`

**Interfaces:**
- Produces: `export const CAU_KHONG_CHO_TRA_LOI: string`; `export function choMayTraLoi(p: string): boolean` — đọc tệp yêu cầu ở `p`; `loai === 'can-nguoi'` → `false`; tệp không đọc được → `true`.

- [ ] **Step 1:** Thêm hai export vào `yeu-cau.mjs`; `conCho` của `xetDay` lọc thêm `choMayTraLoi(path.join(thuMuc, 'yeu-cau', f))`.
- [ ] **Step 2:** Nhánh `yeu-cau` của `dieu-phoi.mjs`: loại `can-nguoi` trả `` `${ma}\n${CAU_KHONG_CHO_TRA_LOI}` ``, loại khác trả mã như cũ.
- [ ] **Step 3:** Khuôn `LUAT.md`: «trả lời ở `tra-loi/<mã>.json`; `can-nguoi` không có tệp trả lời — chủ kho trả lời trong phiên của dãy».
- [ ] **Step 4:** Chạy `RANG=… bash _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh CD-1`, `CD-2`, `CD-3` → `ok`; chạy láng giềng `node --test tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs tests/dieu-phoi/trong-dot.test.mjs` → xanh.
- [ ] **Step 5:** Commit `fix(dispatch): yêu cầu cần-người không còn tính là việc chờ máy (BO1, BO2)`.

### Task 3: Số đo bác cờ áp lực (BO3)

**Files:**
- Modify: `plugins/dispatch/scripts/suc-khoe.mjs` (sau dòng 70; `dieuKienDuoiTai`)

**Interfaces:**
- Produces: `export function biBacApLuc({ choTrongGb, tocDoSwapinMbPhut }, n): boolean` — `n` là kết quả `nguongSucKhoe(cfg)`; đúng khi `n.ap_luc_can_so_do === true`, hai số hữu hạn, và `tocDoSwapinMbPhut <= (n.swapin_mb_phut ?? 0)`.

- [ ] **Step 1:** `danhGiaSucKhoe`: tính bác sau dòng 70 (chỉ khi `lyDo.length > 0`); bác → `lyDo` rỗng, `giamTai` false, thêm cuối đối tượng `apLucBiBac: { muc, cho_trong_gb, toc_do }`.
- [ ] **Step 2:** `dieuKienDuoiTai`: nhánh áp lực thêm `&& !biBacApLuc(sk, n)`.
- [ ] **Step 3:** Chạy `chay.sh CD-4` … `CD-7` → `ok`; láng giềng `node --test tests/dieu-phoi/loi/suc-khoe-nhip.test.mjs tests/dieu-phoi/loi/suc-khoe*.test.mjs` → xanh (các ca tiêm vẫn tìm thấy dòng 70).
- [ ] **Step 4:** Commit `fix(dispatch): số đo cùng nhịp bác được cờ áp lực khi đợt bật ap_luc_can_so_do (BO3)`.
