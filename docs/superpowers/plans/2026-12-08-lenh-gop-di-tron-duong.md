# Kế hoạch thi công — lenh-gop-di-tron-duong (DP10)

Hợp đồng: `_acceptance/lenh-gop-di-tron-duong/contract.md` (duyệt 08/12, Hỏi-1 và Hỏi-2 theo khuyến nghị) · thiết kế:
`docs/superpowers/specs/2026-12-08-lenh-gop-di-tron-duong-design.md`. Hạng T2 — không có Gate 1.5. S3 chỉ bắt đầu khi
chủ kho đã xác nhận ngoại lệ luật chiều rộng (b) (luật riêng mục 6).

| Người dùng thấy gì khác | Đụng đâu | Phục vụ tiêu chí |
|---|---|---|
| Mỗi lần giám sát gộp PR ngoài hàng có dấu dùng quyền kèm cách hoàn lại | `gop.mjs` (`gopNgoaiHang`), `uy-quyen.mjs` (`ghiDungQuyen`) | AC-1, AC-2, AC-3, AC-4 (lối ngoài hàng để dấu) |
| Lời gộp gặp hồ sơ máy thông thì nói đúng một lệnh kế chạy được | `gop.mjs` (`xetLoiKy`, nhánh `--theo-loi` của `gop`) | AC-5 (lệnh kế của lời gộp) |
| PR nháp do máy mở thì lệnh tự chuyển sẵn sàng rồi gộp; PR người giữ thì chặn | `gop.mjs` (`xetGop`, `bamGop`) | AC-6, AC-7 (PR nháp) |
| Báo cáo của đợt cũ đọc y hệt; sổ lối cũ giữ khuôn | `uy-quyen.mjs` | AC-8 (đọc cũ) |

## Task 1 — Tệp ca đo, viết TRƯỚC (đỏ)

- Files: `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs` (mới).
- Đủ mọi tên ca `rang/chay.sh` đòi (AC-1…AC-8, cả ca «-do»). Kho thử do mã sinh: origin trần + clone (git thật), đợt
  dựng trong kho thử theo khuôn `dotGiamSat` của `tests/dieu-phoi/uy-quyen.test.mjs`; `gh` giả ghi mọi lời gọi, chụp số
  dòng `dung-quyen` lúc nhận `pr ready` và `pr merge`, trả dòng thời gian (`api …/timeline`) theo ca, lỗi theo ca. Ca «-do»
  chép TRỌN `plugins/dispatch` vào bản sao, tiêm, kiểm tệp đã đổi, chạy lại hàm kiểm, ghim thông điệp. Ca AC-8 và
  AC-2/AC-5 so với bản gói `git archive 52356fb7e plugins/dispatch`.
- Verify: `node --test tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs` → ĐỎ ở ca hành vi mới (chưa có mã), commit tệp ca
  TRƯỚC commit mã (chiều đỏ nằm trong lịch sử).
- Phục vụ E1–E8. independent: false (mọi task sau đo bằng nó).

## Task 2 — `ghiDungQuyen` nhận `can_cu` tuỳ chọn

- Files: `plugins/dispatch/scripts/uy-quyen.mjs`.
- `can_cu` vắng → dòng sổ đúng bảy khoá cũ (không thêm khoá rỗng).
- Verify: `bash _acceptance/lenh-gop-di-tron-duong/rang/chay.sh AC-8`.
- Phục vụ E8. independent: true.

## Task 3 — Lối ngoài hàng đọc bản uỷ quyền và ghi dấu (GO1, Hỏi-1)

- Files: `plugins/dispatch/scripts/gop.mjs` (`gopNgoaiHang`).
- Sau phép kiểm vai và ô tự gộp: `docUyQuyen`. `co && nhan merge` → ghi dấu `can_cu: ban-uy-quyen`, `sha_uy_quyen = uq.sha`;
  `co` mà không nhận / `loi` → chặn «… — bấm gộp PR ngoài hàng là của người» trước khi giữ khoá; `!co` → ghi dấu
  `sha_uy_quyen: null`, `can_cu: o-tu-gop`. Dòng dấu ghi SAU phép kiểm vùng cấm, TRƯỚC `bamGop`; sổ hỏng → ném, khoá nhả
  trong `finally`.
- Verify: `chay.sh AC-1`, `AC-2`, `AC-3`, `AC-4`; ca cũ `node --test tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  (VD-7 vẫn xanh vì kho thử của nó không có bản uỷ quyền).
- Phục vụ E1–E4. independent: false (cần Task 2).

## Task 4 — Lời gộp gặp hồ sơ máy thông chỉ đúng một lệnh kế (GO2)

- Files: `plugins/dispatch/scripts/gop.mjs` (`xetLoiKy` trả thêm trạng thái hồ sơ; nhánh `--theo-loi` của `gop`).
- `machine-cleared` → giữ câu cũ, nối: trong đợt (`timThuMucDot(cwd)`) «chạy lệnh gộp của dãy: node <thư mục đợt>/loi/
  dieu-phoi.mjs gop <n> --slug <slug> (giữ khoá merge trước)»; ngoài đợt «bấm gộp là của người: gh pr merge <n> --merge
  --match-head-commit <sha>». Trạng thái khác giữ câu cũ từng byte.
- Sửa ca cũ GL-6b (`tests/dieu-phoi/loi/gop-theo-loi.test.mjs`): neo `$` đổi sang tiền tố câu cũ.
- Verify: `chay.sh AC-5`; `node --test tests/dieu-phoi/loi/gop-theo-loi.test.mjs`.
- Phục vụ E5. independent: true.

## Task 5 — PR nháp: xét sau hồ sơ, đọc dòng thời gian, chuyển sẵn sàng ngay trước gộp (GO3, Hỏi-2)

- Files: `plugins/dispatch/scripts/gop.mjs` (`xetGop`, `bamGop`, `gopTheoQuyen`, `gopNgoaiHang`).
- `xetGop`: nháp + `boHoSo` → chặn «… chuyển sẵn sàng bằng «gh pr ready <n>» rồi chạy lại»; nháp xét SAU trạng thái hồ sơ:
  chưa thông → chặn «PR #<n> còn nháp và hồ sơ …»; đã thông → đọc `gh api repos/{owner}/{repo}/issues/<n>/timeline
  --paginate`; có `convert_to_draft` → chặn «bị chuyển về nháp sau khi mở — cái giữ của người …»; lỗi → chặn nêu dòng lỗi;
  không có → kết quả mang `chuyen_san_sang: true`.
- `bamGop`: `gopNgay && kq.chuyen_san_sang` → `gh pr ready <n>` ngay trước `gh pr merge`, `ly_do` mở đầu «đã chuyển PR #<n>
  từ nháp sang sẵn sàng»; `--xet` → `ly_do` nói lệnh không `--xet` sẽ chuyển sẵn sàng.
- Sửa ca cũ I-3 (`tests/dieu-phoi/loi/gop.test.mjs`): hàng PR nháp nay có dòng thời gian, đổi kỳ vọng theo AC-6/AC-7.
- Verify: `chay.sh AC-6`, `AC-7`, `AC-5` (hàng PR nháp); `node --test tests/dieu-phoi/loi/gop.test.mjs`.
- Phục vụ E5, E6, E7. independent: false (cùng tệp với Task 3, 4).

## Task 6 — Chốt vòng tại máy

- `for n in 1 2 3 4 5 6 7 8; do bash _acceptance/lenh-gop-di-tron-duong/rang/chay.sh AC-$n || break; done` — tám lần mã 0.
- Ba tệp ca cũ của lệnh gộp xanh: `tests/dieu-phoi/loi/gop.test.mjs`, `tests/dieu-phoi/loi/gop-theo-loi.test.mjs`,
  `tests/dieu-phoi/uy-quyen.test.mjs`. Không chạy cả kho ở S3 (luật đợt mục 28 — CI làm).
- Contract `status: implemented`, đẩy nhánh + PR nháp cuối S3 (`pr-san-sang.mjs --cuoi-s3 --base main`).
