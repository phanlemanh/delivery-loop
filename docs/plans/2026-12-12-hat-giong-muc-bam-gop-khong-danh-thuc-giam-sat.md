# Hạt giống — mục «bấm gộp là của người» không đánh thức giám sát mỗi 30 phút

Gốc: `_acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/` — mục Ngoài-10 ở Cổng Bằng chứng của hồ sơ
(`review-findings.md`, phát hiện từ lượt chấm 1, giữ qua lượt 5); chủ kho chọn «mở hợp đồng mới» khi ký ngày 2026-12-12.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Từ hồ sơ trên, một PR đã ký mà chỉ người được bấm gộp sinh một mục `bam-gop` trong hộp quyết định của đợt. Mục ấy là
việc của chủ kho; giám sát không làm gì được với nó. Nhưng bộ liệt «việc chờ» của giám sát (`plugins/dispatch/scripts/viec-cho.mjs`)
đếm mọi mục trong `cho-nguoi/`, nên lịch 30 phút thấy «còn việc» và nhắn đánh thức giám sát lặp lại, và phần chẩn đoán
báo thiếu suốt thời gian PR chờ người bấm. Chủ kho chịu thông báo thừa, đợt tốn token cho tới khi PR được gộp.

## 2. Hướng nghĩ (chưa phải quyết)

Bộ liệt việc chờ bỏ qua mục `loai: bam-gop` — việc ấy đã nằm ở hộp quyết định của người, không phải việc của giám sát.
Cần soi: lịch 30 phút có còn lý do nào khác để nhắn khi chỉ còn mục `bam-gop`; bảng đợt vẫn hiện mục cho người.

## 3. Giá nếu để nguyên

Nhiễu và token lặp lại, không mất dữ liệu; tự hết khi PR được gộp.
