---
slug: eval-chay-dung-moi-truong
at: 2026-12-15T01:40:00Z
verdict: findings
p0: 1
p1: 3
p2: 1
---

# Phản biện context sạch — eval-chay-dung-moi-truong

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design | Dòng sổ «chạy riêng theo thứ tự, không đặt tên cơ sở dữ liệu theo eval» ghi nguồn một-lối, nhưng lối đặt tên chưa chết (ô để ngỏ «tên hay thứ tự», giả định 3 chưa thử); lối thứ tự có giá phút đường găng chưa ai chọn [hang-cho-hang-may-kia-tu-vao#F1] | Cổng Phạm vi duyệt mà không thấy đánh đổi thêm phút mỗi lượt so với kho phải sửa bộ chạy | Thay dòng bằng câu chỉ-người kèm giá cả hai vế, lên thẻ thành Hỏi-3 | fixed: dòng S1 mới mang supersedes, nguồn chi-nguoi → Hỏi-3; Notes của hợp đồng nêu AC đổi thế nào nếu người chọn lối tên |
| P1 | evals | E6 và E8(b) hứa quan hệ «không chồng nhau» mà tác tử đóng hộp trả ngay, không đối chứng dương, E8(b) đo thành viên nhóm thay vì va chạm | Bản dựng vẫn ném hai eval vào nhóm song song mà chỉ đổi thứ tự vẫn xanh | Tác tử giữ lời gọi một khoảng ghim; đối chứng dương hai eval không khai phải chồng; E8(b) chạy khung lệnh trong lời gọi, gốc vòng phải đỏ đúng thông điệp | fixed: E6 giữ lời gọi 200 ms, đo giao khoảng, đối chứng E3/E4 phải giao; E8(b) chạy khung bằng bash trong lời gọi, ghim «thấy khoá của eval khác» |
| P1 | evals | E8(a) dựng ca 14a bằng lệnh viết tay đúng khuôn bên đọc | Lệnh thật của kho coi biến rỗng là đã đặt, AC-8 xanh mà đợt kế vẫn đỏ | Rút bộ nạp thật hoặc khai giới hạn có ngưỡng | fixed: E1 và E8(a) dùng bộ nạp .env thật của Node; Đường đo khai ca 14a là mô hình, căn cứ lệnh của chính kho («DATABASE_URL= make e2e»), đọc thật ở lượt đầu sau khi kho khai, kèm ngưỡng mở lại |
| P1 | contract | Cờ vàng chỉ ở stderr của s4-args, không tới người; Đường đo thiếu «0 lượt gọi người thêm» và không tách kho đã khai/chưa khai; ma trận E2 thiếu hàng | Kho nâng bản không khai khoá, cờ không ai thấy, đợt kế vẫn 6 lượt đỏ | Cờ lên báo cáo bằng chứng; ma trận bốn hàng; hai dòng Đường đo | fixed: AC-2 thêm dòng máy chèn vào báo cáo bằng chứng; E2 bốn hàng; Đường đo thêm «0 lượt gọi người thêm» và tách mẫu số theo kho đã khai |
| P2 | evals | E1 không phân biệt gán rỗng với xoá biến; đường nền là đường liên kết .env | Bản dựng dùng unset ở đường nền vẫn xanh, bộ nạp điền lại biến | Cột .env.local trong cây chạy + mutant unset ở đường nền phải đỏ | fixed: E1 thêm .env.local và bộ nạp thật ở mọi đường, mutant unset ở đường nền phải đỏ với thông điệp ghim |
