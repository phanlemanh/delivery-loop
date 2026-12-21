---
slug: va-loi-luot-cham-issue-156
at: 2026-12-21T04:20:00Z
verdict: findings
p0: 1
p1: 3
p2: 1
---

# Phản biện context sạch — va-loi-luot-cham-issue-156

Tác tử tươi, chỉ đọc design, hợp đồng, evals, sổ quyết định và tệp bài học xuyên vòng (claim-scan). Một lượt, không
chấm lại sau khi sửa.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design | Sổ ghi máy quyết việc bật bản sao chép-khi-ghi làm mặc định cho mọi kho, trong khi lối «chỉ bật khi kho khai khoá» chưa chết một khi bên đọc đã ghi «không so được» cho đỏ trên liên kết; bảng được-mất thiếu hàng cho kho vượt trần 60 giây. Cùng hình [muc-trong-hop-dong-chan-pass#F1] và [eval-chay-dung-moi-truong#F1]. | Chủ kho chỉ thấy Hỏi-1 rồi ký; đánh đổi «mọi kho trả giờ máy mỗi lượt đối chứng» đi qua như máy đã quyết. Kho có thư viện rất lớn đốt đủ 60 giây mỗi lượt rồi vẫn về liên kết. | Dòng sổ mới thay dòng cũ, nguồn chỉ-người, thành Hỏi-2 cùng cổng, mỗi lối kèm giá bằng số; bảng được-mất thêm hàng kho vượt trần; Notes nêu AC-1, AC-2 đổi thế nào nếu chọn lối bật theo khoá. | human-gate1: đã ghi dòng sổ thay thế (nguồn chỉ-người, mang supersedes) → Hỏi-2 trên thẻ; design thêm đoạn Hỏi-2 và hàng «kho rất lớn»; Notes của hợp đồng nêu hệ quả từng lối |
| P1 | contract | AC-3 không định nghĩa đầu ra có dấu lẫn lộn (một thư mục sao được, một thư mục nối liên kết), dù trần 60 giây cho cả lượt khiến đây là kết cục tự nhiên ở kho nhiều gói. | Thư mục gốc sao xong, hết trần, gói con nối liên kết; eval của gói con đỏ vì liên kết; bộ đọc lấy dòng dấu đầu → red → đỏ giả tái diễn trong khi E1–E3 xanh. | AC-3 thêm luật «dấu xấu nhất thắng»; ca VL-03 hon-hop trên đầu ra do kịch bản thật in; mutant «chỉ lấy dòng dấu đầu». | fixed: AC-3 thêm vế dấu xấu nhất quyết cho cả lượt; E3 thêm ca VL-03 hon-hop và mutant VL-03-do chi-dau-dau; design ghi luật |
| P1 | evals | Mọi ca của E5 gọi bộ lập kế hoạch trực tiếp; không ca nào đi qua s4-args thật — nơi lượt chấm dựng danh sách tệp đổi; bộ test không được đo theo luật mới. | Người dựng nối hàm ở một chỗ, quên ở s4-args; E5 xanh mà lượt delta thật sau ghim lại vẫn mang kết quả cũ. | Ca VL-05 s4-args (có đối chứng dương neo = sha gốc) và mutant «s4-args không truyền»; ca cho bộ test hoặc khai rõ bộ test ngoài AC-5. | fixed: E5 thêm VL-05 s4-args, VL-05 bo-test, mutant VL-05-do s4-args-khong-truyen; AC-5 thêm vế s4-args và vế bộ test; design ghi bộ test theo cùng luật |
| P1 | evals | E9 đòi CHANGELOG nêu được-mất từng bản sửa nhưng nguồn của bảng ấy và các con số chỉ có ở design.md, không nằm trong inputs của E9; mục «Chưa phát hành» có thể chứa dòng của vòng khác. [d-20261219T091017Z-18] | Một thành viên hội đồng không tìm thấy nguồn của con số trong các tệp được đọc, chấm chưa chắc → lượt bị chặn. | Thêm design.md vào inputs; câu hỏi trỏ bảng được-mất làm nguồn và chỉ xét dòng của vòng này. | fixed: E9 thêm design.md vào inputs; câu hỏi trỏ bảng «Kho không gặp sự cố» và giới hạn ở dòng của vòng này |
| P2 | evals | E7 dừng ở nhãn trên kết quả và một dòng log; không đo chỗ người đọc thấy (báo cáo bằng chứng); ca VL-07 loi-giao đo chỉ dẫn. | Nhãn nằm trong workflow, tác tử tổng hợp không chép vào báo cáo; E7 xanh mà không ai thấy tệp lạ, tệp đi theo commit hồ sơ. | Ca VL-07 tep-la đòi báo cáo do workflow ghi nêu đúng đường tệp; mutant «nhãn không tới báo cáo»; ca im đòi báo cáo không có dòng ấy. | fixed: AC-7 thêm vế báo cáo mang một dòng do máy chèn nêu đường tệp; E7 đo dòng ấy ở cả hai chiều, thêm mutant VL-07-do nhan-khong-toi-bao-cao; ca loi-giao giữ làm vế phụ |
