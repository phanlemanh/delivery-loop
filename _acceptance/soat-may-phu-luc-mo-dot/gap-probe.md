---
slug: soat-may-phu-luc-mo-dot
at: 2026-12-11T14:54:52Z
verdict: findings
p0: 1
p1: 3
p2: 1
claims_input: ok
---

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | decisions | Dòng d-…-2 ghi phần CỘNG là máy quyết bằng câu «CỘNG — chủ kho gọi tên» mà ô ghi là máy chép; lời thật của chủ kho chỉ là «làm các issue 128,129,130», không chọn lối nào của issue 130, không duyệt mở vùng sang hai tệp lệnh [chan-doan-va-giam-tai-khong-oan#F2] | Thẻ Cổng Phạm vi đọc d-2 như ý định đã chốt; chủ kho ký một bản CỘNG rộng hơn ô (soát ở mở và nối lại, sửa hai tệp lệnh ngoài vùng) mà chưa được hỏi | Dòng chi-nguoi thay d-2, lên thẻ thành câu hỏi một chạm có khuyến nghị và giá đảo | human-gate1: dòng Hỏi-1 nguồn chi-nguoi (loại cắt phạm vi) thay d-…-2 bằng supersedes; khuyến nghị duyệt cả hai bề mặt, lối khác chỉ thẻ khởi tạo kèm giá |
| P1 | evals | E8 hỏi từ trong _Avoid_ của bảng từ kit nhưng inputs không có CONTEXT.md, và điều ấy không nằm trong Then của AC-8 | Hội đồng đoán _Avoid_ từ trí nhớ, PASS nhầm hay UNCERTAIN; lượt chấm bị đốt vì đề bài | Mọi tệp question nhắc có trong inputs; Then chứa điều được hỏi | fixed: thêm CONTEXT.md vào inputs của E8 và vào Given/Then của AC-8 |
| P1 | evals | AC-7 đo trần của thẻ trong tiến trình; đường thật là CLI the khoi-tao không cờ, không ca nào đo trần trên đường ấy | CLI quên trần mặc định, thẻ treo vô hạn ở bước 3 lệnh mở đợt mà E7 vẫn xanh | Ca CLI không cờ với ssh treo phải về dưới 40″, kèm đột biến bỏ trần mặc định của thẻ | fixed: AC-7(b) chạy CLI the khoi-tao --json không cờ, đòi dưới 40 000 ms và câu «trong 30″»; thêm ca «AC-7-do cli-khong-tran»; design ghi thẻ dùng trần mặc định |
| P1 | design | Không khai dạng nối lại --nhe (mỗi lần thức 30′) có soát và có nói lại câu hay không | Máy phụ hỏng suốt đợt: mỗi nửa giờ phiên nói lại câu vàng, thêm tiếng ồn ở biên người, và tốn tới 30″ chờ SSH mỗi lần thức | Design khai hành vi dạng nhẹ; trục Coverage có giá trị nối lại nhẹ; AC đo nó | fixed: design và Notes khai dạng nhẹ vẫn soát (giá: một SSH mỗi lần thức, thường dưới 1″, tối đa 10″ khi không tới) nhưng KHÔNG nói lại câu; trục Coverage thêm «nối lại nhẹ»; AC-8 và E8 điều (2b) đo; giá này nằm trong Hỏi-1 |
| P2 | evals | E1/E6 kiểm vắng-mặt của thieu ở mục may-phu, không ghim quan hệ với tập thieu của cùng đợt khi không khai máy phụ | Máy phụ hỏng kéo một mục khác của chẩn đoán sang thieu (vd hết trần chung), ca vẫn xanh trong khi lệnh mở đợt dừng ở mục ấy | So tập id mục thieu khi có và khi không khai máy phụ | fixed: AC-1, AC-6, AC-7 và E1, E6, E7 đòi tập id mục thieu bằng nhau; đột biến riêng không thêm — AC-6-do đã làm đổi tập ấy |
