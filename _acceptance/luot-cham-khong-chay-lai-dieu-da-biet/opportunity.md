---
schema_version: 1
slug: luot-cham-khong-chay-lai-dieu-da-biet
feature: "Lượt chấm S4 không chạy lại điều đã biết: từng khoá của bộ test được mang sang khi lần sửa không chạm tệp khoá ấy khai, lệnh eval đỏ thì lượt trả REJECT mà không chạy bộ test, phép đo khai đầu vào đóng cứng chỉ chạy lại khi đầu vào đổi; kho không khai gì thì lượt chạy như bản trước"
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-02T05:37:52Z     # ISO UTC
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: TC7
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng TC7 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt moc-c-0212, mã H2a, mã H2b, mã H2c
Mốc: Mốc C (số đặt lúc cắt) — lượt chấm không chạy lại điều đã biết: gom TC9, TC7, và NV2 nếu đã gộp lúc cắt; kho nhận chủ kho quyết ở Cổng Phạm vi của mốc — 11/12/2026.

Lượt chấm S4 không chạy lại điều đã biết: từng khoá của bộ test được mang sang khi lần sửa không chạm tệp khoá ấy khai, lệnh eval đỏ thì lượt trả REJECT mà không chạy bộ test, phép đo khai đầu vào đóng cứng chỉ chạy lại khi đầu vào đổi; kho không khai gì thì lượt chạy như bản trước

Vì sao: Gốc: crm-onehub/_acceptance/nang-kit-3-3-0/ — ba lượt chấm 30/11 (BLOCKED → REJECT → PASS), một lệnh đo có đầu vào đóng cứng chạy lại 46–63 phút mỗi lượt, phần sửa giữa các lượt chạm 0 dòng vật. Đo 284 lượt chấm tháng 11 ở kit, Inventory và crm (135 giờ): tác tử chạy bộ test của kho chiếm khoảng 77 % thời gian S4; 79 lượt chạy sau một lần sửa không chạm vật vẫn chạy trọn bộ test (29,9 giờ); lượt có lệnh eval đỏ vẫn chạy bộ test trước khi trả REJECT (khoảng 15,7 giờ); 11 lượt có lệnh chậm nhất là thước riêng của hồ sơ, trung vị 46 phút. Người chịu: chủ kho của mọi kho chạy vòng, chờ mỗi lượt chấm 13–60 phút (trung vị theo kho).

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Lượt chấm mẫu do mã sinh, bộ test có hai khoá: lần sửa chỉ chạm tệp ngoài `paths` của cả hai → lượt kế mang kết quả cả hai sang, báo cáo ghi rõ mang từ lượt nào; lần sửa chạm một tệp trong `paths` của khoá thứ nhất → khoá ấy chạy lại, khoá thứ hai vẫn mang sang (đối chứng); một lệnh eval đỏ → verdict REJECT và không tác tử nào chạy bộ test; mọi lệnh eval xanh → bộ test chạy (đối chứng); phép đo khai sha đầu vào không đổi → mang sang, đổi một sha → chạy lại; args của bản trước (không khai gì) → lượt chạy đúng như bản trước» chưa?
- Kết quả nào là SỐNG: [đề xuất] Lượt chấm mẫu do mã sinh, bộ test có hai khoá: lần sửa chỉ chạm tệp ngoài `paths` của cả hai → lượt kế mang kết quả cả hai sang, báo cáo ghi rõ mang từ lượt nào; lần sửa chạm một tệp trong `paths` của khoá thứ nhất → khoá ấy chạy lại, khoá thứ hai vẫn mang sang (đối chứng); một lệnh eval đỏ → verdict REJECT và không tác tử nào chạy bộ test; mọi lệnh eval xanh → bộ test chạy (đối chứng); phép đo khai sha đầu vào không đổi → mang sang, đổi một sha → chạy lại; args của bản trước (không khai gì) → lượt chạy đúng như bản trước
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Lượt chấm mẫu do mã sinh, bộ test có hai khoá: lần sửa chỉ chạm tệp ngoài `paths` của cả hai → lượt kế mang kết quả cả hai sang, báo cáo ghi rõ mang từ lượt nào; lần sửa chạm một tệp trong `paths` của khoá thứ nhất → khoá ấy chạy lại, khoá thứ hai vẫn mang sang (đối chứng); một lệnh eval đỏ → verdict REJECT và không tác tử nào chạy bộ test; mọi lệnh eval xanh → bộ test chạy (đối chứng); phép đo khai sha đầu vào không đổi → mang sang, đổi một sha → chạy lại; args của bản trước (không khai gì) → lượt chạy đúng như bản trước» khi hết timebox
- Timebox: [đề xuất] 2026-12-11 (mốc Mốc C (số đặt lúc cắt) — lượt chấm không chạy lại điều đã biết: gom TC9, TC7, và NV2 nếu đã gộp lúc cắt; kho nhận chủ kho quyết ở Cổng Phạm vi của mốc)
