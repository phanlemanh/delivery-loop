---
slug: luot-cham-khong-chay-lai-dieu-da-biet
at: 2026-12-02T23:52:00Z
verdict: findings
p0: 2
p1: 3
p2: 0
---

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design | Lựa chọn «không hạn tuổi, không lớp môi trường» của H2c là khẩu vị rủi ro mà sổ ghi máy quyết; ngưỡng mở lại đếm CI, mà CI không chạy eval của hồ sơ — cùng hình [duong-nen-mot-lan-cho-mot-commit#F2] | Giữa hai lượt kho nâng Node hay công cụ; phép đo cây cố định mang xanh cũ sang, lượt PASS, không lưới nào bắt và ngưỡng không bao giờ đếm | Một dòng sổ chi-nguoi riêng cho H2c; ngưỡng riêng cho carry_inputs đếm được | human-gate1: dòng sổ chi-nguoi mới (Hỏi-2 trên thẻ, máy khuyên thêm phiên bản Node vào băm và hạn 7 ngày); design viết theo lối khuyên; Notes tách ngưỡng carry_inputs đếm trên làn ghim lại (eval máy luôn chạy thật ở đó) |
| P0 | design | Hai dòng sổ ghi nguồn mục-tiêu mà câu trích không quyết lựa chọn: «kit không bật suites_after_evals» và «trừ đúng hai tệp lượt chấm tự ghi» | Thẻ trình hai lựa chọn như mục tiêu đã chốt; chủ kho không thấy mình đang quyết; AC-9 khoá cứng «suites_after_evals vắng» | Mọi dòng mục-tiêu có câu trích chứa danh từ của chính lựa chọn | fixed: dòng trừ-hai-tệp thay bằng một-lối (nêu hai lối chết); dòng kit tách đôi — khai ** giữ mục-tiêu, không bật H2b thành một-lối (chưa có số trước/sau); AC-9 bỏ vế «suites_after_evals vắng» |
| P1 | contract | Điều kiện cây sạch miễn cả thư mục hồ sơ, trong khi lần sửa chỉ trừ hai tệp — tệp hồ sơ sửa chưa commit lọt qua | Sửa evals.yaml chưa commit rồi chạy lượt 2; khoá kit khai ** vẫn mang sang; PASS trên cây khác cây đang có | AC-3 ca (k) và nhát tiêm (f) | fixed: điều kiện 6 chỉ miễn đúng hai tệp lượt chấm tự ghi; AC-3 thêm ca (k); AC-8 thêm nhát (f) «LC3 khoá b mang sang khi cây bẩn» |
| P1 | contract | Mang sang khoá bộ test qua chuỗi ba lượt chưa định nghĩa; assert «báo cáo nêu lượt 1» là chuỗi-có-mặt | Lượt 3 sau lượt 2 chỉ mang sang: báo cáo ghi «mang từ lượt 2», hoặc khoá không mang, hoặc run_id sai — đúng ca neo crm ba lượt | Ca lượt 3; so cặp lệnh–lượt | fixed: design chốt luật nguồn (chép run_id gốc và lượt nơi bộ test thật chạy); AC-1 thêm lượt 3; E1 so cặp lệnh–lượt trên mảng mang sang đọc thành JSON |
| P1 | evals | AC-6 không tách phần sha của git:ref khỏi băm (biến thể đổi chữ evals.yaml nên băm đổi dù bỏ phần ref); thiếu ca nhánh di động và ref không giải được | Bản dựng quên đưa sha đã giải vào băm mà AC-6, AC-8 vẫn xanh; nhánh đi thì phép đo mang xanh cũ | Biến thể nhánh tiến một commit với evals.yaml giữ nguyên; biến thể ref không giải được; nhát tiêm bỏ danh sách ref | fixed: AC-6 thêm (f) nhánh tiến một commit, (g) ref không giải được có dòng lý do, (h) quá hạn 7 ngày; AC-8 thêm nhát (g) «LC6 do-3 mang sang khi ref đổi» |
