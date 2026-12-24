---
slug: luot-cham-khong-xanh-gia
at: 2026-12-22T10:35:00Z
verdict: findings
p0: 1
p1: 3
p2: 1
---

# Phản biện context sạch — luot-cham-khong-xanh-gia, bản thu gọn sau 3.11.0

Một tác tử tươi đọc đúng năm tệp (design, contract, evals, sổ quyết định, bài học từ hồ sơ trước), không đọc mã. Máy đo từng
kịch bản trên ba bản mã (v3.11.0 · nhánh · bản sao có nghiệm của AC-14) rồi mới định đoạt; không phản biện lại lần hai. Bản phản
biện của hợp đồng đầu tiên (20/12) nằm ở commit `f3b881ecc`.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|-----|----------|----------|---------------|----------|-------|
| P0 | design | Chỗ giao giữa AC-13 và luật đã ký «nguồn lùi về lần sạch trước đó» không được định nghĩa, và không ca nào đo ở lượt 2 | Lượt 2 có mục và nhãn cây đổi, nguồn eval lùi về lượt 1; mục đi theo cùng nguồn thì rơi, ra PASS mà eval vẫn xanh | Hai hàng lượt 2 sau lượt 1 sạch: eval từ lượt 1, mục từ lượt 2 | fixed: đo ra mã đã đúng (nguồn của mục tách khỏi nguồn của eval); design nói rõ, ca XG-13 thêm hai hàng ở lượt 2, v3.11.0 ra PASS ở cả hai |
| P1 | contract | Notes thiếu những lỗ sổ đã ghi: sang lượt kế thì mục rơi, tệp sửa dở lúc chấm rồi trả lại, cờ --no-carry; mục nặng đã sửa vẫn kéo REJECT | Chủ kho tin mọi đường đã kín, sau đó gặp một màu xanh giả đã biết | Đo lại từng lỗ trên mã hiện tại; lỗ còn thì khai kèm ngưỡng | fixed: đo lại, chuỗi «REJECT, bị chặn, chấm lại» vào E14; giới hạn 4 mở ra mọi tệp, 5 nêu đích danh ba đường, 6 thêm hệ quả REJECT, 7 mới; dòng sổ nói «không có chiều ra xanh giả» đã thay |
| P1 | evals | Vế «ca của hai hồ sơ đã ký vẫn xanh» của AC-9 không lệnh nào đo | Bản sửa AC-14 làm đỏ một ca đã ký mà AC-9 vẫn ghi đạt | Một lệnh chạy thẳng hai tệp ca, ghim số ca xanh lớn hơn 0 | fixed: thêm E15; bản sao tắt luật chấm lại cùng lượt thì lệnh thoát 1 với 6 ca đỏ |
| P1 | evals | Tệp tên có dấu chỉ đo với mốc khai tay, trong khi mốc nay do máy tự tính | Đường mặc định sai mà ca vẫn xanh, hoặc lời «bản trước vòng mang» nói quá | Hàng không khai mốc ở cùng lượt và lượt kế, kèm đối chứng tệp ngoài paths | fixed: thêm ca XG-4 hai hàng; v3.11.0 mang nhầm ở cả hai đường mặc định, nên lời của AC-4 đúng |
| P2 | contract | Căn cứ của hai giới hạn máy tự quyết (carry_inputs, bản sửa dở) không quyết được lựa chọn, giá của lối sửa không nêu | Chủ kho duyệt trọn gói mà không biết mình nhận hai đường xanh giả | Thẻ nêu đích danh hai mục kèm hệ quả, giá sửa, cách phủ quyết | fixed: thẻ và tin mời nêu đích danh cả hai; dòng sổ của bản sửa dở ghi rõ chưa đo được độ hiếm |
