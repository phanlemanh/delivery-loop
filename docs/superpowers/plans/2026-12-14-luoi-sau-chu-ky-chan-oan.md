# Kế hoạch thi công — luoi-sau-chu-ky-chan-oan

Hồ sơ: `_acceptance/luoi-sau-chu-ky-chan-oan/` (Cổng Phạm vi duyệt 14/12, T3). Thiết kế: `design.md` cùng hồ sơ.
Thứ tự TDD: task 1 commit các ca trước (đỏ trên mã gốc vòng `62dc825b`), rồi từng task vật làm xanh ca của nó. Chạy
tuần tự trong phiên chính: task 3 và 4 cùng sửa `pre-merge-check.sh`, nên không task nào `independent: true`.

| Điều người dùng thấy mới | Đụng đâu | Phục vụ tiêu chí |
|---|---|---|
| Có ca đo đỏ cho sáu ca thật trước khi sửa (chiều đỏ trong lịch sử) | `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs` | AC-1…AC-7 (ca LS-1…LS-7) |
| Hồ sơ đã ký vừa gộp nhánh chính đẩy được, kèm nhãn «chờ ghim lại»; lệnh commit-và-đẩy bị chặn có thêm dòng bảo tách lệnh | `truoc-khi-day.mjs` | AC-1, AC-2 (móc, đối chứng), AC-3 (tách lệnh) |
| Kho khai được tệp ghi chép riêng của hồ sơ; tên sai dạng bị bỏ có báo | `evidence-core.cjs`, `pre-merge-check.sh` | AC-4, AC-5 (tệp chữ kho khai) |
| Phép đo khai nhiều mã tiêu chí phủ đủ tiêu chí xuyên lớp | `pre-merge-check.sh` | AC-6 (đọc mọi mã) |
| Lượt chấm và thẻ cảnh báo cách khai làm CI coi mọi thay đổi là cũ | `tep-lenh.cjs`, `s4-args.mjs`, `gate-card.js` | AC-7 (cờ lúc chấm) |
| Nhật ký thay đổi và hướng dẫn nói đúng luật mới | `CHANGELOG.md`, `GUIDE.md` | AC-8 (chữ người đọc) |

## Task 1 — ca đo trước (đỏ)

- Files: `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs` (mới).
- Bảy ca `LS-1 …` … `LS-7 …` (node:test), kho mẫu mã sinh trong thư mục tạm (khuôn `tests/workflows/truoc-khi-day.test.mjs`),
  bản «trước vòng» lấy bằng `git archive 62dc825b… plugins/feature-loop/scripts plugins/acceptance-gate` (trọn thư mục).
- Verify: `bash _acceptance/luoi-sau-chu-ky-chan-oan/rang/chay.sh LS-n` → ĐỎ cho mọi n trên cây chưa sửa vật, đúng thông
  điệp ghim (không đỏ vì hạ tầng). Phục vụ E1–E7. independent: false.

## Task 2 — móc trước khi đẩy

- Files: `plugins/feature-loop/scripts/truoc-khi-day.mjs`.
- Hàng mới `da-ky-cho-ghim-lai` (status `signed-off`/`machine-cleared`, mẫu «evidence is stale») trong bảng lớp; điều kiện
  xét ở `truocKhiDay`: danh sách tệp cũ từ `prSanSang … chiXet`, mỗi tệp `git diff --quiet <base> <cây gộp> -- <tệp>`.
  Không đọc được → tránh được. Dòng in nói lối ra. `laGitPush` trả thêm `commitTruoc`; `chayMoc` thêm một dòng cuối khi
  chặn và `commitTruoc`.
- Verify: `rang/chay.sh LS-1`, `LS-2`, `LS-3` xanh; `tests/workflows/truoc-khi-day.test.mjs` xanh (ca TK4 kiểm `mau`).
  Phục vụ E1, E2, E3. independent: false.

## Task 3 — tệp chữ do kho khai

- Files: `plugins/acceptance-gate/lib/evidence-core.cjs`, `plugins/acceptance-gate/scripts/pre-merge-check.sh`.
- Khối marker `TEP-KHUON-VAT`; `tepChuKhoKhai(configText) → { ten: [...], bo: [...] }` qua `resolveConfigList`;
  `phanTepHoSo(files, slug, evals, { prefix, tepChuKho })`. Lưới: đọc `git show <BASE_SHA>:_acceptance/config.yaml`
  (vắng → khoá vắng), truyền danh sách vào lời gọi node của `slug_vat_in_diff`, in NOTE một dòng mỗi mục bị bỏ.
- Verify: `LS-4`, `LS-5` xanh; `tests/scripts/chi-tep-vat-keo-xet-lai.test.mjs` xanh. Phục vụ E4, E5. independent: false.

## Task 4 — luật cross-layer đọc mọi mã

- Files: `plugins/acceptance-gate/scripts/pre-merge-check.sh` (bộ awk `xl_paired`).
- `flush()` tách `crit` theo dấu phẩy (bỏ `[` `]`), in từng mảnh đã cắt khoảng trắng.
- Verify: `LS-6` xanh; ca P183 hiện có xanh. Phục vụ E6. independent: false.

## Task 5 — cờ paths sai dạng

- Files: `plugins/acceptance-gate/lib/tep-lenh.cjs`, `plugins/feature-loop/scripts/s4-args.mjs`,
  `plugins/acceptance-gate/scripts/gate-card.js`.
- `coVangEval` trả thêm `pathsSaiDang: [{id, muc, ma}]`, mã rút từ chính `phanLoaiMucPaths` (`dang-khai-la`) và từ luật
  «ui-check/judgment không paths, không not-run» của `staleByPaths`; `s4-args` in một dòng cảnh báo mỗi mục (không đổi
  khoá args); thẻ in một cờ vàng khi `dangTrinhKy`.
- Verify: `LS-7` xanh; `tests/scripts/xanh-phai-duoc-chung.test.mjs`, `va-loi-dot-nen.test.mjs` xanh. Phục vụ E7.
  independent: false.

## Task 6 — chữ người đọc

- Files: `CHANGELOG.md` (mục chưa phát hành), `GUIDE.md` (mục móc trước khi đẩy, tệp chữ của hồ sơ, cross-layer).
- Verify: đọc lại theo AC-8. Phục vụ E8. independent: false.

## Task 7 — đo một lần và dọn

- Lưới `--recheck-all` trên cây kho này với bản trước vòng và sau vòng, đếm dòng VIOLATION khác nhau (Đường đo, ngả 2–3)
  — số ghi vào sổ quyết định và báo cáo.
- Vẽ lại `PRODUCT-MAP.md`; chạy `node --test` các tệp ca đã chạm. Rồi S3 cuối: đẩy nhánh, PR nháp (`--cuoi-s3`).
