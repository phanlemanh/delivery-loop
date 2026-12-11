---
schema_version: 1
slug: khuon-luat-dot-khop-goi
feature: "Khuôn luật đợt của gói Điều phối nói đúng điều gói chạy được: mỗi lối gộp có đúng một chỗ nhắc, kho chưa có bản uỷ quyền biết ai gộp gì, không câu nào trỏ tới mục trống, và có một đoạn dặn đủ ba bước khi thêm khoá của bản mới vào cấu hình đang chạy: nâng lõi, mở lại các phiên dãy và lịch trên gói mới, rồi mới thêm khoá"
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-11T01:56:42Z     # ISO UTC   — chủ kho gõ «build cả năm» ở thẻ Cổng Đáng của phiên 11/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: NM9
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng NM9 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt nhieu-may-gop-chung-1012, mã KL1, mã NL1
Mốc: chưa gắn — việc này chưa thuộc mốc nào của kế hoạch; gắn nó vào một mốc, hoặc ghi vì sao chưa.

Khuôn luật đợt của gói Điều phối nói đúng điều gói chạy được: mỗi lối gộp có đúng một chỗ nhắc, kho chưa có bản uỷ quyền biết ai gộp gì, không câu nào trỏ tới mục trống, và có một đoạn dặn đủ ba bước khi thêm khoá của bản mới vào cấu hình đang chạy: nâng lõi, mở lại các phiên dãy và lịch trên gói mới, rồi mới thêm khoá

Vì sao: Gốc: onehub-inventory/_acceptance/nang-kit-3-7-0/ — hai giám sát cùng viết trên phiếu #243 rằng PR #265 «không nằm trong thứ tự», và sổ đợt studio có 0 dòng dùng quyền (issue 114 của kho kit, khe 5): câu luật cấm đúng việc chủ kho đã giao bằng lời. Khuôn luật ghi giám sát không gộp «bằng cách nào khác hai lệnh trên» trong khi gói có lối thứ ba; không nói giám sát làm gì ở kho chưa có bản uỷ quyền; trỏ mã thoát 4 tới mục «Thứ tự gộp» đang trống. Chỗ thứ tư (bước 1 ở Inventory, 10/12): không tài liệu nào dặn nâng lõi trước rồi mới thêm khoá, làm ngược thì bộ phát lịch dừng ở nhịp kế; và nâng lõi xong, phiên dãy mở từ trước vẫn chạy bộ chặn của gói cũ, gặp khoá mới thì chặn lệnh chấm và lệnh ghim lại (giám sát đợt studio của Inventory, phiếu #243, 10/12; bản phạm vi mục 2d, điều 6). Người chịu: phiên giám sát đọc luật mà không làm được việc được giao, và chủ kho bị hỏi lại.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Khuôn luật do gói phát ra: mỗi lối gộp của gói có đúng một chỗ nhắc; câu trỏ mã thoát 4 dẫn tới một mục có nội dung; có đoạn nói giám sát làm gì ở kho chưa có bản uỷ quyền; có đoạn dặn đủ ba bước — nâng lõi, mở lại phiên dãy và lịch trên gói mới, rồi mới thêm khoá — ở cả khuôn luật và sách hướng dẫn của gói; bộ thử của gói Điều phối xanh như bản trước — không lệnh nào đổi hành vi» chưa?
- Kết quả nào là SỐNG: [đề xuất] Khuôn luật do gói phát ra: mỗi lối gộp của gói có đúng một chỗ nhắc; câu trỏ mã thoát 4 dẫn tới một mục có nội dung; có đoạn nói giám sát làm gì ở kho chưa có bản uỷ quyền; có đoạn dặn đủ ba bước — nâng lõi, mở lại phiên dãy và lịch trên gói mới, rồi mới thêm khoá — ở cả khuôn luật và sách hướng dẫn của gói; bộ thử của gói Điều phối xanh như bản trước — không lệnh nào đổi hành vi
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Khuôn luật do gói phát ra: mỗi lối gộp của gói có đúng một chỗ nhắc; câu trỏ mã thoát 4 dẫn tới một mục có nội dung; có đoạn nói giám sát làm gì ở kho chưa có bản uỷ quyền; có đoạn dặn đủ ba bước — nâng lõi, mở lại phiên dãy và lịch trên gói mới, rồi mới thêm khoá — ở cả khuôn luật và sách hướng dẫn của gói; bộ thử của gói Điều phối xanh như bản trước — không lệnh nào đổi hành vi» khi hết timebox
- Timebox: …
