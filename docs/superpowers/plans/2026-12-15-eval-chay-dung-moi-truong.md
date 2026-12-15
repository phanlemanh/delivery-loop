# Kế hoạch thi công: eval-chay-dung-moi-truong

Hồ sơ: `_acceptance/eval-chay-dung-moi-truong/` (contract `approved` 15/12, T2). Thiết kế: `design.md` cùng thư mục.
Luật đo: mỗi phép đo mới có cặp hai chiều trên cùng fixture + thông điệp ghim; commit ca đo ĐỨNG TRƯỚC commit vật
(chiều đỏ nằm trong lịch sử). Ca «trước vòng» chạy bản tệp lấy bằng `git show d3b22c467:<tệp>` (gốc vòng = commit
Gate 1; mã sản phẩm ở đó trùng `origin/main` `ebbc838a6`).

Ca đo sống ở MỘT tệp `tests/workflows/eval-chay-dung-moi-truong.test.mjs`, tên ca bắt đầu `EM-<n> ` (n = 1…8), chạy
qua `bash _acceptance/eval-chay-dung-moi-truong/rang/chay.sh EM-<n>`. Mẫu để chép: `tests/workflows/ui-check-tuan-tu.test.mjs`
(args sinh bằng s4-args thật trên kho git tạm, `harness.mjs` `runWorkflow` với tác tử đóng hộp),
`tests/scripts/s4-args-dev-server.test.mjs`, `tests/scripts/repin-lane-env-ci.test.mjs` (+ `gia-lan-fixture.mjs`).

## Task 1 — ca đo EM-1…EM-8 (đỏ trên gốc vòng) · independent: false

- Files: `tests/workflows/eval-chay-dung-moi-truong.test.mjs` (mới).
- Viết đủ tám ca đúng từng chữ `expected` của E1–E8 trong `evals.yaml`. Ca nào đòi «chiều đỏ trên gốc vòng» thì vừa
  chạy bản gốc (git show) vừa ghim kết quả đỏ ấy.
- Verify: chạy từng `rang/chay.sh EM-<n>` — các ca đo hành vi mới phải ĐỎ (vật chưa có), với thông điệp nói thiếu gì;
  ca đối chứng-trùng-byte (EM-2, phần không khai của EM-6/EM-7) có thể đã xanh. Commit riêng: `test(eval-chay-dung-moi-truong): ca đo EM-1…EM-8 — đỏ trước vật`.
- Phục vụ: E1–E8.

## Task 2 — khoá `feature_loop.eval_blank_env` · independent: false

- Files: `plugins/feature-loop/scripts/lib/lan-khoa.mjs` (bộ đọc hẹp `docEvalBlankEnv`, dùng `BIEN_RE`; thêm hàng vào
  khối `LAN-KHOA`; `docKhoa` trả `eval_blank_env`), `plugins/feature-loop/scripts/s4-args.mjs` (đọc khoá → `evalBlankEnv`
  khi khác rỗng; sai → `die` nêu tên khoá + giá trị; không khai mà gốc kho có `.env`/`.env.local` → đúng MỘT dòng stderr
  chứa `feature_loop.eval_blank_env` và args mang cờ `coVangMoiTruong: true`).
- `plugins/feature-loop/workflows/acceptance-verify.js`: khai `evalBlankEnv`, `coVangMoiTruong` ở chú thích đầu tệp;
  hàm dựng tiền tố `export A= B= && ` (rỗng khi không khai — chuỗi không đổi từng byte); chèn sau chốt `cd` ở lệnh thường
  (`lenhGhim`), lệnh dài (`BOC_NEN`) và đường nền (`BL_KHOI`), KHÔNG ở bộ test; dòng run-log eval máy thêm
  `env_trong` khi khai; `coVangMoiTruong` → báo cáo mang đúng một dòng máy chèn «lệnh eval chạy với môi trường của phiên
  chấm — kho chưa khai feature_loop.eval_blank_env» (chèn như dòng «còn N mục trong hợp đồng»).
- `plugins/feature-loop/scripts/repin-lane.mjs`: eval chạy với env gán rỗng theo khoá; dòng `repin` thêm
  `evals_env_trong` khi khai; sửa chú thích «Eval luôn chạy env đầy đủ». Bộ test giữ `repin_ci_blank_env`.
- Verify: EM-1…EM-5, EM-8(a) xanh; `node --test tests/scripts/repin-lane-*.test.mjs tests/workflows/acceptance-verify.test.mjs`.
- Phục vụ: E1–E5, E8.

## Task 3 — trường eval `chay_rieng` · independent: false

- Files: `s4-args.mjs` (thêm `chay_rieng` vào danh sách trường của `parseEvals`; chỉ `true`/`false`, khác → `die` nêu mã
  eval; `evalsChayRieng` = hợp có thứ tự của mã từ `model_evals` và mã khai `chay_rieng: true`, không trùng; trường
  không đi vào eval trong args).
- Verify: EM-6, EM-8(b) xanh; `node --test tests/scripts/s4-args-lenh-dai-chay-rieng.test.mjs tests/workflows/lenh-dai-chay-rieng.test.mjs`.
- Phục vụ: E6, E8.

## Task 4 — khoá `dev_server.login` · independent: false

- Files: `s4-args.mjs` (chỉ khi có eval ui-check: giải đường tương đối gốc kho → tuyệt đối; tệp không có → `die` nêu
  `dev_server.login`; không khai → không trường), `acceptance-verify.js` (khai `devServerLogin`; lời gọi `cham-ui` thêm
  đúng một dòng nêu đường và chuỗi «lối đăng nhập thử do kho gieo trên máy cục bộ» — không khai thì lời gọi trùng byte).
- Verify: EM-7 xanh; `node --test tests/scripts/s4-args-dev-server.test.mjs tests/workflows/ui-check-tuan-tu.test.mjs`.
- Phục vụ: E7.

## Task 5 — chữ người đọc · independent: true

- Files: `plugins/acceptance-gate/skills/acceptance/references/eval-executors.md`, `GUIDE.md` (§7.1 khối khoá làn ghim lại
  — ca AC-6 của gia-lan-ghim-lai đòi mọi khoá `LAN-KHOA` có ở GUIDE), `CHANGELOG.md` mục «Chưa phát hành».
- Nội dung: ba khai báo, đều tuỳ chọn; gán rỗng không xoá; `dev_server.login` là con trỏ tới tệp, không mã/bí mật; bỏ câu
  «eval luôn chạy env đầy đủ».
- Verify: `node --test tests/scripts/*lan-khoa* tests/plugins/*.test.mjs` theo các ca chạm GUIDE/eval-executors.
- Phục vụ: E9.

## Task 6 — hạt giống Hỏi-2 · independent: true

- Files: `docs/plans/2026-12-15-hat-giong-chay-thu-lenh-eval-truoc-luot.md` (sổ, không ô): ca 11a, giá, ngưỡng mở lại
  «một ca nữa BLOCKED vì lane chưa dựng sau khi vòng gộp». Hợp đồng trích lại đường dẫn tệp (VC8).

## Cuối S3

Toàn bộ ca EM xanh; các bộ test chạm tới xanh; `node plugins/acceptance-gate/scripts/product-map.mjs --root .`; mọi thứ đã
commit theo từng task.
