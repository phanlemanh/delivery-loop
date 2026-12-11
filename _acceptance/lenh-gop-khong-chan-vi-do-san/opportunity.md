---
schema_version: 1
slug: lenh-gop-khong-chan-vi-do-san
feature: Ở kho bật khoá, lệnh gộp của đợt không trả «chờ CI» chỉ vì một ô không bắt buộc đang đỏ cùng tên ở đỉnh nhánh chính, và lối gộp nhanh chỉ dừng vì những luồng kho đã khai là lưới của nó; mỗi lần tha để lại một dòng sự kiện nêu tên ô hay luồng, và kho không bật thì không đổi gì
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-11T01:56:42Z     # ISO UTC   — chủ kho gõ «build cả năm» ở thẻ Cổng Đáng của phiên 11/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: NM7
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng NM7 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt nhieu-may-gop-chung-1012, mã GD1, mã GD2
Mốc: chưa gắn — việc này chưa thuộc mốc nào của kế hoạch; gắn nó vào một mốc, hoặc ghi vì sao chưa.

Ở kho bật khoá, lệnh gộp của đợt không trả «chờ CI» chỉ vì một ô không bắt buộc đang đỏ cùng tên ở đỉnh nhánh chính, và lối gộp nhanh chỉ dừng vì những luồng kho đã khai là lưới của nó; mỗi lần tha để lại một dòng sự kiện nêu tên ô hay luồng, và kho không bật thì không đổi gì

Vì sao: Gốc: onehub-inventory/_acceptance/axe-cho-dung-yen/ — PR #252: sáu ô bắt buộc xanh, sáu ô e2e-db đỏ cùng tên với nhánh chính; lệnh gộp trả «chờ CI», chủ kho gõ hai câu rồi dãy gộp bằng tay dưới khoá gộp (issue 114 của kho kit, khe 1). Ngày 09–10/12: ba PR đã ký đều bị lệnh gộp trả «chờ CI», 0 lần gộp qua lệnh, ba lượt gọi chủ kho chỉ để nói «gộp» — một trạm thu phí; 13 / 212 PR của tháng gộp khi chỉ ô không bắt buộc đỏ. Vế hai (bước 1 ở Inventory, 10/12): luồng phát hành không đọc mã mà đỏ ở 29 / 45 đỉnh nhánh chính, nên lối gộp nhanh đứng. Người chịu: chủ kho, bị gọi sau chữ ký cho một câu chỉ có một lối trả lời.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Thư mục đợt mẫu do mã sinh, lệnh gh giả. Khoá bật: ô không bắt buộc đỏ ở PR và ô cùng tên đỏ ở đỉnh nhánh chính → gộp được, sự kiện gộp nêu tên ô được tha; ô bắt buộc đỏ → vẫn chặn (đối chứng); ô không bắt buộc đỏ ở PR mà nhánh chính không đỏ ô ấy → vẫn chặn (đối chứng); khoá tắt → như bản trước (đối chứng). Kho khai danh sách luồng làm lưới của lối nhanh: luồng ngoài danh sách đỏ ở đỉnh nhánh chính → lối nhanh vẫn đi, sự kiện nêu tên luồng bị bỏ qua; luồng trong danh sách đỏ → về lối cũ (đối chứng); không khai danh sách → mọi luồng đều tính như bản trước (đối chứng); lối chuyến gộp cho cùng kết quả; thư mục đợt mang cấu hình cũ vẫn đọc được» chưa?
- Kết quả nào là SỐNG: [đề xuất] Thư mục đợt mẫu do mã sinh, lệnh gh giả. Khoá bật: ô không bắt buộc đỏ ở PR và ô cùng tên đỏ ở đỉnh nhánh chính → gộp được, sự kiện gộp nêu tên ô được tha; ô bắt buộc đỏ → vẫn chặn (đối chứng); ô không bắt buộc đỏ ở PR mà nhánh chính không đỏ ô ấy → vẫn chặn (đối chứng); khoá tắt → như bản trước (đối chứng). Kho khai danh sách luồng làm lưới của lối nhanh: luồng ngoài danh sách đỏ ở đỉnh nhánh chính → lối nhanh vẫn đi, sự kiện nêu tên luồng bị bỏ qua; luồng trong danh sách đỏ → về lối cũ (đối chứng); không khai danh sách → mọi luồng đều tính như bản trước (đối chứng); lối chuyến gộp cho cùng kết quả; thư mục đợt mang cấu hình cũ vẫn đọc được
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Thư mục đợt mẫu do mã sinh, lệnh gh giả. Khoá bật: ô không bắt buộc đỏ ở PR và ô cùng tên đỏ ở đỉnh nhánh chính → gộp được, sự kiện gộp nêu tên ô được tha; ô bắt buộc đỏ → vẫn chặn (đối chứng); ô không bắt buộc đỏ ở PR mà nhánh chính không đỏ ô ấy → vẫn chặn (đối chứng); khoá tắt → như bản trước (đối chứng). Kho khai danh sách luồng làm lưới của lối nhanh: luồng ngoài danh sách đỏ ở đỉnh nhánh chính → lối nhanh vẫn đi, sự kiện nêu tên luồng bị bỏ qua; luồng trong danh sách đỏ → về lối cũ (đối chứng); không khai danh sách → mọi luồng đều tính như bản trước (đối chứng); lối chuyến gộp cho cùng kết quả; thư mục đợt mang cấu hình cũ vẫn đọc được» khi hết timebox
- Timebox: …
