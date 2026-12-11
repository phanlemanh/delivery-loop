---
slug: khuon-luat-dot-khop-goi
at: 2026-12-11T03:24:35Z
verdict: findings
p0: 0
p1: 4
p2: 1
---

# Phản biện context sạch — khuon-luat-dot-khop-goi

Một tác tử tươi đọc đúng sáu tệp: design doc, hợp đồng, bộ đo, sổ quyết định, bài học từ hồ sơ trước, ô cơ hội. Một
lượt, không phản biện lại sau khi sửa.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P1 | evals | Vế «bộ test của kho xanh» của AC-5 không có eval nào đo; E5 không khai gốc vòng suy từ đâu và làm gì khi không lấy được commit ấy | Một ca sẵn có của bộ thử Điều phối đang ghim chữ cũ của khuôn; sửa khuôn xong ca ấy đỏ trong khi E1–E6 xanh; hồ sơ ký rồi CI đỏ ở bước gộp | Chạy trọn bộ thử của gói trên cây đang chấm; khai cách suy gốc vòng và thông điệp có tên khi không lấy được | fixed: đầu tệp bộ đo và mục «Đường đo» nói rõ vế ấy đọc từ bộ test của kho mà lượt chấm lấy trên CI ở đúng commit (có trọn tests/dieu-phoi), không eval riêng; gốc vòng là sha ghim 907c91df4 trong tệp ca, không lấy được thì ca ném thông điệp có tên |
| P1 | evals | Ô «chạy» và ca đối chứng của AC-2 chỉ khẳng định âm tính; không có ma trận viết trước 2 loại kho × 5 lệnh | Kho thử thiếu khoá gộp hay thiếu hồ sơ đã ký nên lối của dãy dừng sớm vì lý do khác; hai ca AC-2 vẫn xanh dù ô «chạy» chưa từng tới bước gộp; AC-5 so hai lần hỏng giống nhau cũng xanh | Ma trận 10 ô viết trước, mỗi ô một mã thoát | fixed: E2 nay là ma trận 10 ô ghim mã thoát và số lời gọi gộp; E5 đòi bản gốc vòng ra đúng mã ma trận ấy |
| P1 | evals | AC-3 hứa mục «Thứ tự gộp khi tranh chấp» nêu đúng thứ tự mặc định nhưng E3 chỉ đo chuỗi có mặt; câu «khoá gộp vẫn của dãy» không dẫn căn cứ mã | Bộ phát lịch xếp theo khoá khác; khuôn ghi «theo mốc, cùng mốc theo giờ xin»; E3 xanh; giám sát phân xử tranh chấp sai thứ tự | Ca gọi chính hàm xếp hàng của gói với đơn do mã sinh; ca cho lệnh gộp thoát 4 rồi đọc chủ khoá | fixed: thêm ca «AC-3 thu-tu-mac-dinh» và «AC-3 thoat-4-giu-khoa» cùng hai ca đỏ; AC-3 nói rõ hai vế ấy |
| P1 | evals | Bước 1 của đoạn ba bước dựa trên khẳng định «lệnh chay chép lõi mới» không được đo; vế «câu nói làm ngược thì sao» không có phép khẳng định | Trên đợt đã có lõi, lệnh chay giữ lõi cũ; giám sát làm đúng ba bước, thêm khoá, lõi cũ gặp khoá lạ; E4 xanh trọn | Ca dựng đợt có lõi cũ kèm tệp đánh dấu, chạy bước chép lõi, khẳng định lõi là của gói mới | fixed: thêm ca «AC-4 chay-nang-loi» và ca đỏ «AC-4-do chay-giu-loi-cu»; E4 đòi câu «Làm ngược»; AC-4 nêu tiền đề thứ hai |
| P2 | evals | Cột «Lệnh» và điều kiện «đòi ô tự gộp bật» không buộc vào mã; luật phân biệt cờ chế độ với cờ đi kèm không khai | Ô «Lệnh» ghi một tham số cổng dòng lệnh không nhận; giám sát chép lệnh từ luật, lệnh lỗi cú pháp; E1, E2 xanh. Kho ô tự gộp tắt: bảng ghi «chạy» mà hai lối chặn | Dựng lời gọi từ ô «Lệnh» và chạy qua cổng dòng lệnh; một ca ô tự gộp tắt; khai luật rút cờ | fixed: E1 kiểm mọi cờ trong ô «Lệnh» là cờ lệnh gộp có đọc (ca đỏ «AC-1-do o-lenh-co-la»); thêm ca «AC-2 o-tu-gop-tat»; luật rút cờ khai ở đầu tệp bộ đo. rejected: chạy từng hàng qua tiến trình dòng lệnh thật — cổng dòng lệnh gọi đúng hàm gộp mà ca đã gọi, thêm một gh giả trên PATH cho năm hàng là thước nặng hơn vật |
