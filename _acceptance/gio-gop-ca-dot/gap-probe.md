---
slug: gio-gop-ca-dot
at: 2027-01-01T07:12:27Z
verdict: findings
p0: 2
p1: 3
p2: 0
---

# Phản biện context sạch — gio-gop-ca-dot

Một tác tử không dự phần soạn đọc đúng sáu tệp (thiết kế, hợp đồng, phép đo, sổ, bài học cũ, ô Cổng Đáng), không đọc mã.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | decisions, design | Mốc bốn giờ của việc ngoài sổ ghi là chỉ một lối, mà câu loại lối khác không nói gì về các mốc khác | Việc ở máy kia chạy lâu không ghi bản nào bị in là đứng, chủ kho không biết con số từ đâu ra | Căn cứ trỏ số đo thật, khai hai ca sai | fixed: căn cứ đổi sang số đo đã có ở bản phạm vi (đổi mốc thành 2, 8 hay 12 giờ kết quả gần như giữ nguyên); hai ca sai khai ở giới hạn của design và hợp đồng |
| P0 | decisions | Bỏ khoá tắt mà ô đã ghi, và bỏ việc giữ giờ đã ước, đều ghi là máy quyết trên căn cứ chỉ đúng một nửa | Danh sách nhắc gây phiền mà muốn tắt phải lùi cả bản gói; chủ kho không được hỏi | Dòng sổ mới, căn cứ riêng cho từng vế | fixed: bỏ khoá tắt thành câu hỏi cho chủ kho; vế giữ giờ tách thành dòng riêng có câu trích quyết được nó |
| P1 | decisions, contract | Hai vế của ngưỡng chọi nhau (9 trong 10 và mọi việc), câu xin phê việc ngoài sổ nói quá tác dụng | 19 trong 20 việc đứng có điều đang chờ thì một thước đạt, một thước trượt | Viết lại vế sau, nói rõ chỗ khác ô | fixed: vế sau chỉ đòi đủ tên việc và giờ ở việc đang chạy, ghi rõ khác ô; câu xin phê nói thẳng nó không tự biết việc kia chờ gì |
| P1 | design, contract, evals | Khoá và nhịp sống che mất điều đang chờ chủ kho | Dãy giữ khoá chấm rồi kẹt ở hộp xin quyền; khối in «đang chấm», chủ kho không biết cần mình bấm | Thứ tự ưu tiên; bốn hàng chọi nhau ở E2 | fixed: thứ tự bốn bậc ở design, AC-2 thêm ba vế, E2 lên 18 hàng và hai mutant |
| P1 | evals, contract | Lời hứa bảng và khung giữ nguyên chỉ được đo ở đợt cũ | Lời khai bị bảng đọc thành câu hỏi, hiện thêm một mục cần chủ kho | So năm mặt trước và sau khi khai trên đợt mới | fixed: AC-7 và E7 thêm năm mặt, đối chứng bằng một câu hỏi thật, một mutant |
