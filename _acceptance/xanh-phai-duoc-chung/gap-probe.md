---
slug: xanh-phai-duoc-chung
at: 2026-11-29T03:30:00Z
verdict: findings
p0: 2
p1: 2
p2: 0
---

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design | Vòng đổi thẻ của hồ sơ đã ký ở hai chỗ (trần 16 MB cho sổ chạy; khối khong-doc không lọc trạng thái) mà sổ không có câu hỏi chỉ-người; dòng trần 16 MB ghi máy quyết một-lối | Chủ kho đọc «hồ sơ đã ký giữ thẻ như cũ», duyệt; sau phát hành thẻ hồ sơ đã ký ở Inventory đổi nội dung; AC-10(a) vẫn xanh vì chỉ kiểm khoá vắng trên kho kit | Dòng chỉ-người ba lối kèm giá; ca so quan hệ cho hồ sơ đã ký có tệp quá cỡ; chiều đỏ bỏ lọc trạng thái | human-gate1: dòng sổ chính sách đọc thay dòng trần 16 MB (câu hỏi chỉ-người, khuyến nghị hồ sơ đã ký giữ hành vi cũ); fixed: design §3 §5, AC-10(a) thêm ca so quan hệ và chiều đỏ, E10 thêm XC-10 da-ky-doc-cu và XC-10-do da-ky-doc-moi |
| P0 | design | Ba dòng máy quyết ghi một-lối trong khi lối kia chỉ đắt hơn: giữ chữ ký read(), bỏ đặc tả UX, trần 16 MB [doi-soat-ban-giao#F2] | Thẻ trình ba mục như trạm thu phí, người duyệt không thấy đánh đổi; người ký gặp cấu trúc khối lần đầu trên thẻ thật | Dòng mới thay từng dòng, đúng nguồn | fixed: dòng read() rút khỏi bước thiết kế sang kế hoạch S2 (dòng revisit thay nó); dòng bỏ đặc tả UX thay bằng dòng có đặc tả (design §8, căn cứ SKILL feature-loop); dòng 16 MB gộp vào câu hỏi chính sách đọc (P0 trên) |
| P1 | contract | Ma trận AC-5 thiếu nhiều nhánh luật của bảng §4, đúng ở nhánh khong-doc | Bên viết xếp eval máy thoát 127 thành do hay ui không trả thành dat; XC-05 vẫn xanh vì không ô nào chạm | Ma trận rút từ bảng §4, một ô mỗi nhánh; ca đỏ khong-doc-thanh-do | fixed: AC-5 ghi ma trận toàn phần rút từ bảng §4 kèm đủ nhánh khong-doc; E5 thêm điều kiện số ô bằng số nhánh và XC-05-do khong-doc-thanh-do |
| P1 | design | Khối «Điều kiện của PASS chưa đạt» chứa cả hàng không phải lỗi (soat-kho khong-chay trên mọi thẻ của kho kit; mang-sang) [d-20261128T150857Z-24]; Hỏi CỘNG không nêu khối sẽ hiện gần như mọi thẻ | Người ký quen bỏ qua khối, hàng mức nặng chìm; eval mang sang hợp lệ hiện là chưa đạt | Tách nhóm hoặc đổi tên; đếm tỉ lệ thẻ có khối | fixed: khối hai nhóm «Chưa đạt» và một dòng xám «Đã khai — không chạy hoặc mang sang» (design §4, AC-7, E7); câu hỏi CỘNG thay bằng dòng mới nêu rõ khối hiện gần như mọi thẻ của kho kit; tỉ lệ đo ở bảng số bốn kho (design §7) |
