---
slug: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh
at: 2026-12-11T10:05:00Z
verdict: findings
p0: 0
p1: 3
p2: 2
---

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P1 | design | Thiết kế không nói mục do bộ phát lịch ghi làm gì khi đầu PR đổi sau khi đã có mục; không AC nào đo | Dãy gộp nhánh chính vào nhánh sau khi mục đã ghi ở đầu X; mục còn lệnh trỏ X, chủ kho dán thì GitHub từ chối, mục treo — thêm một lượt gọi người | Chốt hành vi khi đầu lệch rồi thêm ca đầu mới ở bộ phát lịch kèm đột biến bỏ qua hàng đã có mục | Đã sửa: thiết kế bước «Rà mục» — đầu đổi mà còn chạm thì làm mới sha, lệnh, tệp, giữ lúc ghi; hết chạm thì gỡ. AC-2 thêm vế; E2 thêm «AC-2 dau-moi-phat-lich» và «AC-2-do bo-qua-hang-co-muc»; sổ ghi lựa chọn |
| P1 | contract | Đường ghi mới của bộ phát lịch gặp lỗi đọc không có ca đo | gh chưa đăng nhập, bộ phát lịch ném lỗi giữa nhịp, bảng cả đợt đứng | Ma trận ba hàng đọc lỗi, nhịp thoát 0, không mục, trạng thái bằng bản gốc; đột biến ném lỗi lên | Đã sửa: thiết kế khai «đọc lỗi → bỏ hàng ở nhịp này, không ném»; AC-6 thêm vế; E6 thêm «AC-6 doc-loi» (ba hàng, đối chứng dương) và «AC-6-do nem-loi» |
| P1 | evals | Lời hứa hai bên kể cùng danh sách tệp không có ca so; thiết kế không nói có lấy nhánh chính mới trước khi so | Tệp CI vào nhánh chính rồi gộp sang nhánh PR, ref nhánh chính cũ, bộ phát lịch kể PR chạm vùng cấm — gọi người thừa | Ca so hai danh sách với ref cũ; đột biến bỏ bước lấy nhánh chính | Đã sửa: một hàm chung cho ba bên, lấy nhánh chính mới trước khi so; AC-3 thêm vế; E3 thêm «AC-3 cung-danh-sach» và «AC-3-do khong-fetch» |
| P2 | evals | Ca «AC-8 xem» bỏ phần tệp vùng cấm | Lệnh xem cắt mất tệp, E8 vẫn xanh | Đòi cả hai tệp trên cùng dòng, kèm đối chứng không mục | Đã sửa: AC-8 và E8 đòi cả hai tệp, đối chứng đợt không có mục thì không dòng nào mang «PR #» |
| P2 | evals | Ca không-đổi-byte có thể xanh rỗng vì đợt mẫu không có hàng đã ký | Đường mới không bao giờ chạy trong ca, hai bản bằng nhau suông | Ghim hàng đã ký với PR thường và sổ lời gọi chứng đường mới có chạy | Đã sửa: AC-7 và E7 ghim hàng đã ký với PR chỉ đổi src/a.js và đòi sổ lời gọi có gh pr list |
