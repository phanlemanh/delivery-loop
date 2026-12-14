# Hạt giống — lệnh ký dạy ghi hạt giống mà không nhắc hợp đồng trích lại tên tệp

Gốc: `_acceptance/muc-trong-hop-dong-chan-pass/` — commit `23bfbf4da` của hồ sơ ấy (14/12): sau chữ ký, CI đỏ ở ca VC8
(`tests/plugins/vao-co-o.test.mjs`) vì hai hạt giống mới chưa được hợp đồng trích lại.

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng dưới, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Lối «mở hợp đồng mới» ở Cổng Bằng chứng ghi hạt giống thay vì tạo ô (luật «ô chỉ mở khi có neo ngoài»). Lệnh ký
(`plugins/acceptance-gate/commands/signoff.md`) nêu lối ấy nhưng không nhắc rằng `## Notes` của hợp đồng phải trích lại
đường dẫn từng tệp hạt giống — chân thứ ba mà VC8 đòi. Ca 14/12: commit chữ ký lên, CI đỏ VC8, thêm một commit sửa và một
lượt gọi người ngoài thiết kế sau chữ ký.

## 2. Hướng nghĩ (chưa phải quyết)

Lệnh ký ghi luôn dòng trích vào `## Notes` cùng lượt ghi hạt giống (máy viết, giá 0), thay vì dặn người. Cần thử: luật
VC8 chỉ sống ở kho kit — dòng trích không được rò thành luật của khuôn giao đi (CLAUDE.md, khối «Ô chỉ mở khi có NEO
NGOÀI»).

## 3. Ngưỡng mở lại

≥1 lần nữa CI đỏ VC8 ngay sau commit chữ ký.

## 4. Giá nếu để nguyên

Một vòng CI đỏ và một lượt gọi người sau mỗi chữ ký có lối «mở hợp đồng mới».
