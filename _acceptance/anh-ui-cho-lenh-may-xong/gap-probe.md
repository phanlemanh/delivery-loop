---
slug: anh-ui-cho-lenh-may-xong
at: 2026-12-07T02:40:00Z
verdict: findings
p0: 2
p1: 3
p2: 0
---
## Findings
| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | contract | Dòng sổ bỏ coverage-scan khai hai trục đã đóng nhưng sót trục số eval ui và số nhóm lệnh máy | Lượt có hai eval ui, một chép lệch: vật cũ đổi đường mọi kết quả nếu một tên khớp, báo cáo khai `evidence/E2-step1.png` không có trên đĩa; ba nhóm lệnh máy mà bước chép không chờ nhóm chạy riêng | Ma trận ba trục trong Coverage; ca cho ≥2 eval ui và 3 nhóm lệnh máy kèm đột biến | fixed: Coverage viết ba trục và ô bỏ có lý do; AC-7 (UA-4, đột biến UA-4-do), AC-8 (UA-5, đột biến UA-5-do); vật chép theo từng kết quả, đòi MỌI tên khớp; dòng sổ d-7 supersedes d-4 |
| P0 | design | Lựa chọn chỗ tạm + chép sau ghi là `muc-tieu` dựa tiền lệ dời đích một lệnh — thực chất là đánh đổi khẩu vị (phút máy trên đường găng ↔ bất biến không dựa lời dặn) | Chủ kho không thấy đánh đổi ở Cổng Phạm vi; một kho có người chấm lệch đề bài thì lưới đỏ lại, chủ kho phản đối ngoài thiết kế | Dòng sổ `chi-nguoi` có khuyến nghị và lối khác kèm giá | fixed: dòng sổ d-6 supersedes d-2, câu hỏi cho chủ kho ở Cổng Phạm vi — khuyên giữ chỗ tạm (1179/1469 giây là lệnh e2e ở so-chu-nha), lối khác xếp hàng một dòng sửa |
| P1 | evals | E1 đo thứ tự lời gọi (chép đứng sau lệnh máy trong danh sách gọi), không đo quan hệ «chép chỉ chạy khi mọi lệnh máy đã trả về» | Một bản bỏ chờ nhóm chạy riêng vẫn gọi chép sau lời gọi máy đầu tiên — E1 xanh | Bộ đếm bắt đầu/xong của tác tử máy giả tại lúc chép được gọi | fixed: UA-5 ghim 3 bắt đầu = 3 xong lúc chép được gọi; UA-5-do bỏ `await` ở nhóm chạy riêng → đỏ (E8, E6) |
| P1 | evals | AC-5 (đường đọc cũ) không có eval đo riêng; E5 nói kiểm `git diff` mà lệnh không chạy | Ca kiểm cũ bị sửa cho xanh mà không ai thấy; kết quả kiểu cũ vô tình gọi bước chép | Ca kiểu cũ + đột biến gỡ điều kiện; lệnh E5 chạy thật `git diff --diff-filter=DMR` | fixed: UA-3 (0 lời gọi chép, đường tương đối, nhãn ghi-thẳng) + UA-3-do; E5 = `chay.sh E5` chạy cả bộ workflow và `git diff --diff-filter=DMR 7aa140200 HEAD -- tests/` |
| P1 | design | Nơi người chấm ui ghi chỉ do lời dặn trong đề bài giữ — chốt duy nhất là lời, hiến pháp cấm dặn-bằng-lời làm nghiệm | Người chấm (LLM) lệch đề bài ghi thẳng `evidence/` trong cửa sổ lệnh máy; mọi ca xanh vì tác tử giả luôn tuân | Dòng tự xưng máy rút được + ngưỡng đếm | fixed: nhãn «người chấm ui ghi thẳng vào evidence/ của hồ sơ» trên kết quả (AC-5, UA-3); giới hạn khai ở contract Notes kèm ngưỡng ≥1 báo cáo mang nhãn và lệnh đếm; dòng sổ d-8 |
