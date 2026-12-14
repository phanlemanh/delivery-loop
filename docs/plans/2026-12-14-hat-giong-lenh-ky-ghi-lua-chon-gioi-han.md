# Hạt giống — lệnh ký ghi lại lựa chọn «ghi giới hạn rồi ký» của từng mục trong hợp đồng

Gốc: `_acceptance/muc-trong-hop-dong-chan-pass/` — mục Ngoài-10 của `review-findings.md`, chủ kho chọn «mở hợp đồng mới»
ở Cổng Bằng chứng ngày 2026-12-14.

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng dưới, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Từ vòng `muc-trong-hop-dong-chan-pass`, thẻ Cổng Bằng chứng mời người ký chọn cho từng mục trong hợp đồng mức vừa/thấp
giữa «trả lại để máy sửa» và «ghi giới hạn rồi ký». Câu ký (`/acceptance-gate:signoff`) chưa có nhãn cho lựa chọn ấy và
không ghi nó vào sổ, nên mục có thể lên «đạt» mà không để dấu vết rằng người ký đã chấp nhận giới hạn.

## 2. Hướng nghĩ (chưa phải quyết)

Thêm nhãn `Trong-<số>: ghi giới hạn | trả lại` vào ngữ pháp câu gộp của lệnh ký, ghi một dòng sổ `gate2` mang mã mục như
`Ngoài-<số>`, và để lưới trước-merge đòi đủ dòng cho mọi mục trong hợp đồng khi verdict là PENDING-JUDGMENT. Cần thử: thẻ
in sẵn ô ấy theo khuyến nghị mà không viết hộ chữ quyết.

## 3. Ngưỡng mở lại

≥1 hồ sơ ký trên verdict PENDING-JUDGMENT có mục «Trong hợp đồng» (đếm: `grep -l '^## Trong hợp đồng' _acceptance/*/review-findings.md`
giao với hồ sơ `signed-off`).

## 4. Giá nếu để nguyên

Dấu vết quyết định của người ký chỉ nằm ở câu gõ trong lịch sử phiên, không nằm ở hồ sơ; tra lại về sau phải đọc tay.
