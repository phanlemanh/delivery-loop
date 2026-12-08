---
schema_version: 1
slug: lenh-gop-di-tron-duong
feature: Trong một đợt Điều phối – Thợ, mỗi lần giám sát gộp một PR ngoài hàng để lại một dòng dùng quyền kèm đường đảo và hiện ở báo cáo đợt; lệnh gộp gặp hồ sơ máy đã thông hoặc PR còn nháp thì gộp được, hoặc báo đúng một lệnh kế tiếp — không còn lối cụt phải lách tay
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-08T09:18:30Z     # ISO UTC   — chủ kho gõ «build … · tự merge có» ở phiên giám sát, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: DP10
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng DP10 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt va-dieu-phoi-0712, mã GO1, mã GO2, mã GO3
Mốc: chưa gắn — việc này chưa thuộc mốc nào của kế hoạch; gắn nó vào một mốc, hoặc ghi vì sao chưa.

Trong một đợt Điều phối – Thợ, mỗi lần giám sát gộp một PR ngoài hàng để lại một dòng dùng quyền kèm đường đảo và hiện ở báo cáo đợt; lệnh gộp gặp hồ sơ máy đã thông hoặc PR còn nháp thì gộp được, hoặc báo đúng một lệnh kế tiếp — không còn lối cụt phải lách tay

Vì sao: Gốc: kit/_acceptance/va-dieu-phoi-sau-dot-nen/ — review-findings.md mục Ngoài-1, 11, 23, 39: lối gộp ngoài hàng do DP9 thêm không đọc bản uỷ quyền và không ghi dòng dùng quyền; chủ kho chọn «mở hợp đồng mới» ở Cổng Bằng chứng 01/12. Đợt moc-c-0212 (02–03/12): lối ấy dùng 2 lần, báo cáo đợt đếm 0 lần dùng quyền. Cùng đợt: lệnh gộp theo lời từ chối hồ sơ máy đã thông ở hàng TC9 (PR #80) và lệnh gộp chặn PR còn nháp ở hàng NV2 (PR #79) — cả hai lần phiên phải lách tay. Người chịu: chủ kho, đọc báo cáo đợt thiếu hai lần gộp và không có đường đảo ghi sẵn; phiên giám sát và thợ ở mọi kho chạy đợt.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Thư mục đợt mẫu do mã sinh, lệnh gh giả: giám sát gộp một PR ngoài hàng → sổ sự kiện có dòng dùng quyền mang đường đảo ĐỨNG TRƯỚC dòng gộp, báo cáo đợt đếm lần ấy; gộp theo hàng thường → không thêm dòng dùng quyền (đối chứng); PR ngoài hàng chạm vùng cấm → vẫn bị chặn như bản trước; hồ sơ máy đã thông gọi lệnh gộp theo lời → gộp, hoặc câu báo gọi đúng lệnh kế; hồ sơ đã ký mà PR còn nháp → gộp được hoặc câu báo gọi đúng lệnh chuyển PR sang sẵn sàng; hồ sơ chưa ký, chưa thông mà PR nháp → vẫn chặn (đối chứng); thư mục đợt mở bằng bản gói cũ vẫn đọc được» chưa?
- Kết quả nào là SỐNG: [đề xuất] Thư mục đợt mẫu do mã sinh, lệnh gh giả: giám sát gộp một PR ngoài hàng → sổ sự kiện có dòng dùng quyền mang đường đảo ĐỨNG TRƯỚC dòng gộp, báo cáo đợt đếm lần ấy; gộp theo hàng thường → không thêm dòng dùng quyền (đối chứng); PR ngoài hàng chạm vùng cấm → vẫn bị chặn như bản trước; hồ sơ máy đã thông gọi lệnh gộp theo lời → gộp, hoặc câu báo gọi đúng lệnh kế; hồ sơ đã ký mà PR còn nháp → gộp được hoặc câu báo gọi đúng lệnh chuyển PR sang sẵn sàng; hồ sơ chưa ký, chưa thông mà PR nháp → vẫn chặn (đối chứng); thư mục đợt mở bằng bản gói cũ vẫn đọc được
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Thư mục đợt mẫu do mã sinh, lệnh gh giả: giám sát gộp một PR ngoài hàng → sổ sự kiện có dòng dùng quyền mang đường đảo ĐỨNG TRƯỚC dòng gộp, báo cáo đợt đếm lần ấy; gộp theo hàng thường → không thêm dòng dùng quyền (đối chứng); PR ngoài hàng chạm vùng cấm → vẫn bị chặn như bản trước; hồ sơ máy đã thông gọi lệnh gộp theo lời → gộp, hoặc câu báo gọi đúng lệnh kế; hồ sơ đã ký mà PR còn nháp → gộp được hoặc câu báo gọi đúng lệnh chuyển PR sang sẵn sàng; hồ sơ chưa ký, chưa thông mà PR nháp → vẫn chặn (đối chứng); thư mục đợt mở bằng bản gói cũ vẫn đọc được» khi hết timebox
- Timebox: …
