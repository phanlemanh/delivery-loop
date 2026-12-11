---
schema_version: 1
slug: soat-may-phu-luc-mo-dot
feature: Lúc mở đợt và lúc nối lại đợt, gói Điều phối soát máy chấm phụ đã khai bằng một lệnh ngắn — vào được kho ở đường dẫn đã khai, có node, cùng bản gói — và báo chỗ thiếu ngay trên thẻ khởi tạo, không chặn; kho không khai máy phụ thì không đổi gì
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-11T10:42:30Z     # ISO UTC   — chủ kho gõ «Làm các issue 128,129,130 hết rồi khép một lần.» ở phiên giám sát 11/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: NM12
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng NM12 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Mốc: chưa gắn — việc này chưa thuộc mốc nào của kế hoạch; gắn nó vào một mốc, hoặc ghi vì sao chưa.

Lúc mở đợt và lúc nối lại đợt, gói Điều phối soát máy chấm phụ đã khai bằng một lệnh ngắn — vào được kho ở đường dẫn đã khai, có node, cùng bản gói — và báo chỗ thiếu ngay trên thẻ khởi tạo, không chặn; kho không khai máy phụ thì không đổi gì

Vì sao: Gốc: onehub-inventory/_acceptance/nang-kit-3-7-0/ — gói đợt của kho khai đường dẫn kho của máy CHÍNH cho máy phụ; hôm nay lỗi ấy chỉ lộ khi lượt ghim lại đầu tiên đã gửi sang máy phụ (issue 130 của kho kit; kho sửa ở PR #286 của nó, chưa mất lượt nào). Một ca, mức thấp; CỘNG một bước soát — chủ kho gọi tên 11/12.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Máy phụ khai đường dẫn kho không tồn tại: thẻ khởi tạo có một dòng cờ vàng nêu đúng điều thiếu, đợt vẫn mở; máy phụ đủ điều kiện: không có dòng nào; không khai máy phụ: thẻ giống hệt trước; không nối được máy phụ: một dòng cờ vàng, không treo» chưa?
- Kết quả nào là SỐNG: [đề xuất] Máy phụ khai đường dẫn kho không tồn tại: thẻ khởi tạo có một dòng cờ vàng nêu đúng điều thiếu, đợt vẫn mở; máy phụ đủ điều kiện: không có dòng nào; không khai máy phụ: thẻ giống hệt trước; không nối được máy phụ: một dòng cờ vàng, không treo
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Máy phụ khai đường dẫn kho không tồn tại: thẻ khởi tạo có một dòng cờ vàng nêu đúng điều thiếu, đợt vẫn mở; máy phụ đủ điều kiện: không có dòng nào; không khai máy phụ: thẻ giống hệt trước; không nối được máy phụ: một dòng cờ vàng, không treo» khi hết timebox
- Timebox: …
