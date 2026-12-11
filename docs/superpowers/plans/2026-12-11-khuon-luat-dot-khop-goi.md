# Kế hoạch thi công — khuon-luat-dot-khop-goi (hàng NM9)

Hồ sơ: `_acceptance/khuon-luat-dot-khop-goi/` (hợp đồng đã duyệt 11/12) · thiết kế:
`docs/superpowers/specs/2026-12-11-khuon-luat-dot-khop-goi-design.md`.

Thứ tự theo TDD: tệp ca viết trước, commit riêng khi còn đỏ; vật (chữ) commit sau. Chiều đỏ nằm trong lịch sử.

| # | Việc | Tệp | Tiêu chí |
|---|---|---|---|
| 1 | Viết tệp ca: kho thử do mã sinh (origin trần + clone, `gh` giả), bản luật do `ghepLuat` của gói phát ra, ma trận 10 ô, ca chép lõi, ca bộ đọc cấu hình, mọi ca «-do» trên bản sao trọn gói bị tiêm | `tests/dieu-phoi/khuon-luat-dot-khop-goi.test.mjs` | AC-1 … AC-5 |
| 2 | Viết bảng tiêu chí → tên ca, đòi từng ca có dòng «ok» | `_acceptance/khuon-luat-dot-khop-goi/rang/chay.sh` | AC-1 … AC-5 |
| 3 | Chạy năm tiêu chí: AC-1, AC-3, AC-4 (khối ba bước) và AC-2 (đoạn kho chưa có bản uỷ quyền) đỏ; AC-5 và các ca đo mã xanh. Commit «test: … (đỏ)» | — | — |
| 4 | Khuôn luật: khối `LUAT-LOI-GOP` (bảng năm lối + đoạn kho chưa có bản uỷ quyền + câu cấm mới), câu mã thoát 4 trỏ «Thứ tự gộp khi tranh chấp», thân mục ấy, mục mới với khối `BAT-KHOA-BA-BUOC` | `plugins/dispatch/scripts/mau/LUAT.md` | AC-1 … AC-4 |
| 5 | Sách hướng dẫn: cùng khối `BAT-KHOA-BA-BUOC` ở mục «Trong đợt» | `plugins/dispatch/README.md` | AC-4 |
| 6 | Chạy năm tiêu chí tới xanh; chỉ tệp ca của hàng này (luật đợt mục 28). Commit vật | — | — |
| 7 | `pr-san-sang.mjs --cuoi-s3`: đẩy nhánh, mở PR nháp | — | — |

Không sửa tệp mã nào của gói. Ca nào cho thấy chữ thiết kế sai với mã (ví dụ khoá gộp khi thoát 4) thì sửa CHỮ, không sửa mã.
