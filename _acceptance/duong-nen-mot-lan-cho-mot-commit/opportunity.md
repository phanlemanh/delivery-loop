---
schema_version: 1
slug: duong-nen-mot-lan-cho-mot-commit
feature: "Kết quả đường nền gắn với commit gốc và được dùng chung: vòng hay dãy thứ hai trên cùng commit đọc lại kết quả đã có thay vì chạy lại bộ test, và thẻ Cổng Phạm vi được trình khi nền còn chạy, ghi «nền đang đo»"
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-02T05:37:52Z     # ISO UTC
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: NV2
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng NV2 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt moc-c-0212, mã B4a, mã B4b
Mốc: Mốc C (số đặt lúc cắt) — lượt chấm không chạy lại điều đã biết: gom TC9, TC7, và NV2 nếu đã gộp lúc cắt; kho nhận chủ kho quyết ở Cổng Phạm vi của mốc — 11/12/2026.

Kết quả đường nền gắn với commit gốc và được dùng chung: vòng hay dãy thứ hai trên cùng commit đọc lại kết quả đã có thay vì chạy lại bộ test, và thẻ Cổng Phạm vi được trình khi nền còn chạy, ghi «nền đang đo»

Vì sao: Gốc: kit/_acceptance/anh-ui-check-tren-the-ky/ — hàng AN1, dãy D1 của đợt moc-b-2911 ngày 30/11: D2 chạy đường nền 35 phút, rồi D1 chạy lại 106 phút (chậm thêm khoảng 29 phút vì chồng lượt chấm khác). Hồ sơ của D1 đủ để trình Cổng Phạm vi từ 09:12Z nhưng thẻ tới 11:17Z mới trình; chủ kho trả lời trong 2 phút. Kết quả nền là tính chất của commit gốc, không của dãy. Người chịu: chủ kho, được hỏi muộn hai giờ; và mọi dãy của một đợt.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Kho mẫu do mã sinh: lần chạy nền thứ hai trên cùng commit gốc và cùng cấu hình bộ test → không lệnh nào của bộ test chạy, tệp nền ghi rõ đọc lại từ lần nào; commit gốc khác, hoặc khoá bộ test đổi → chạy lại (đối chứng); nền chưa xong → thẻ Cổng Phạm vi vẫn dựng, khối «Nền hạ tầng» ghi «đang đo»; nền xong đỏ sau khi thẻ đã trình → dòng đỏ hiện ở thẻ kế của vòng» chưa?
- Kết quả nào là SỐNG: [đề xuất] Kho mẫu do mã sinh: lần chạy nền thứ hai trên cùng commit gốc và cùng cấu hình bộ test → không lệnh nào của bộ test chạy, tệp nền ghi rõ đọc lại từ lần nào; commit gốc khác, hoặc khoá bộ test đổi → chạy lại (đối chứng); nền chưa xong → thẻ Cổng Phạm vi vẫn dựng, khối «Nền hạ tầng» ghi «đang đo»; nền xong đỏ sau khi thẻ đã trình → dòng đỏ hiện ở thẻ kế của vòng
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Kho mẫu do mã sinh: lần chạy nền thứ hai trên cùng commit gốc và cùng cấu hình bộ test → không lệnh nào của bộ test chạy, tệp nền ghi rõ đọc lại từ lần nào; commit gốc khác, hoặc khoá bộ test đổi → chạy lại (đối chứng); nền chưa xong → thẻ Cổng Phạm vi vẫn dựng, khối «Nền hạ tầng» ghi «đang đo»; nền xong đỏ sau khi thẻ đã trình → dòng đỏ hiện ở thẻ kế của vòng» khi hết timebox
- Timebox: [đề xuất] 2026-12-11 (mốc Mốc C (số đặt lúc cắt) — lượt chấm không chạy lại điều đã biết: gom TC9, TC7, và NV2 nếu đã gộp lúc cắt; kho nhận chủ kho quyết ở Cổng Phạm vi của mốc)
