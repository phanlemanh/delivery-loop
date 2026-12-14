# Hạt giống — ẩn danh dữ liệu mẫu chép từ kho tiêu thụ

Gốc: `_acceptance/muc-trong-hop-dong-chan-pass/` — mục Ngoài-11 của `review-findings.md`, chủ kho chọn «mở hợp đồng mới»
ở Cổng Bằng chứng ngày 2026-12-14.

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng dưới, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Bốn tệp `tests/fixtures/muc-trong-hop-dong-chan-pass/*.jsonl` chép nguyên văn dòng sổ chấm của kho `onehub-inventory`
(tiêu đề lỗi, đường tệp, tên màn của sản phẩm ấy) vào kho kit dùng chung. Luật kho: kit KHÔNG chứa nội dung workspace
`_acceptance/` của sản phẩm.

## 2. Hướng nghĩ (chưa phải quyết)

Một bộ ẩn danh tất định: giữ hình dạng dòng (khoá, mức, `inContract`, số lượt, thứ tự) mà thay chữ tự do bằng nhãn
`<tiêu đề k>`/`<tệp k>`; MT-7 chạy trên bản ẩn danh và vẫn phải cho cùng phán quyết, cùng số mục như bản gốc. Cần thử:
ẩn danh có giữ được chỗ trùng tiêu đề mà carry-plan dựa vào để khử lặp không.

## 3. Ngưỡng mở lại

≥1 tệp fixture nữa chép từ sổ của một kho tiêu thụ (đếm: tệp dưới `tests/fixtures/` có dòng đầu ghi nguồn là kho khác).

## 4. Giá nếu để nguyên

Kho kit tiếp tục mang chữ của một sản phẩm khác; người dùng kho khác đọc được tên màn và tiêu đề lỗi không thuộc về họ.
