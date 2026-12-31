---
slug: viec-cho-bao-dung
at: 2026-12-29T07:47:00Z
verdict: findings
p0: 2
p1: 3
p2: 0
---

# Phản biện context sạch — viec-cho-bao-dung

Đầu vào: design.md · contract.md · evals.yaml · decisions.jsonl · bài học xuyên hồ sơ (claim-scan) · opportunity.md. Năm điểm đều
sửa trước khi trình cổng; phản biện chạy một lượt, không chạy lại trên bản đã sửa.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | decisions | Ca 01/12 là lý do của phần gọi khi đợt đứng, mà không tệp nào nói luật có bắt được nó; câu khuyến nghị bỏ hai điều ô bắt phải biết | Chủ kho phê vì tin luật chữa ca 01/12, rồi ca ấy lặp lại vẫn im | Diễn lại ca ấy, hoặc nói rõ vì sao không diễn lại được; thêm hàng đo theo hình ca ấy | fixed: sổ đợt ấy không còn trên máy này; bảng giờ đã chép cho thấy giảm tải liền một quãng, không lượt nặng nào, chỉ giờ đơn vào hàng là không ghi; khai ở design, Context, Notes và câu khuyến nghị; E2 thêm hàng hình 01/12 và hàng đổi lý do giữa quãng |
| P0 | design | Khoảng hở quá 2 phút làm đồng hồ tính lại từ đầu, máy tự quyết bằng câu trích không quyết được điều ấy [co-diem-re-nhanh-doc-vai#F1] | Máy nặng tới 3 phút một nhịp thì không bao giờ gọi; chạy lại bộ phát lịch thì việc chờ đã báo biến mất | Hai hàng: nhịp cách 3 phút, và hở 3 phút sau khi đã báo | fixed: mỗi khoảng cộng tối đa 2 phút, không xoá đồng hồ; dòng sổ đổi sang căn cứ một-lối; AC-2, E2 thêm hai hàng và mutant; sửa luôn căn cứ của giới hạn đường nền và của bước mở phiên |
| P1 | evals | Khoá liệt loại việc chờ không tách câu chỉ chủ kho trả lời khỏi yêu cầu giám sát xử được | Sau 30 lần gọi không đếm được bao nhiêu lần thừa, không kết luận được SỐNG hay CHẾT | Loại kèm loại con, một hàng đo hai câu trả khác nhau | fixed: `yeu-cau:can-nguoi` tách khỏi `yeu-cau:khac` ở AC-1, AC-5, Đường đo; E5 thêm mutant |
| P1 | design | Không nói đọc bản hợp đồng nào khi nhiều worktree cùng có nó | Một worktree giữ bản cũ làm câu chưa trả lời biến khỏi bảng, hoặc câu đã xong treo lại | Hai hàng với hai bản khác nhau, mutant «lấy bản đầu tiên» | fixed: một bản đã ký là đã ký, cho cả lúc hỏi và lúc đọc; AC-4, E4 thêm hai hàng |
| P1 | evals | Ca bỏ của E10 vẫn khớp mẫu «ok» nên tính là đạt; E3 đòi mỗi mutant làm đỏ đúng một hàng, điều không thể có | Bản sao thiếu lịch sử thì AC-10 đạt mà chưa đo; E3 trượt dù mã đúng | Dòng bỏ là đỏ; bảng mutant × hàng đỏ viết trước | fixed: tệp lệnh coi SKIP và TODO là đỏ; E3 so bằng bảng viết trước |
