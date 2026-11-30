---
schema_version: 1
slug: so-khoa-mot-nguon
feature: Mọi khoá cấu hình kit đọc có một dòng trong một sổ khoá một nguồn — tên tiếng Anh, tên cũ, giải thích tiếng Việt, làn, lợi ích, đánh đổi, cách đảo — và một lệnh chỉ đọc in trạng thái từng khoá của kho; tên cũ vẫn đọc được kèm cờ vàng, khoá vắng vẫn là hành vi cũ
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build   # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-11-30T08:28:44Z   # chủ kho gõ «Đồng ý build 4 hàng» (trước đó «build duyệt · tự merge: đồng ý.») ở thẻ khởi tạo đợt moc-b-2911 — gồm AN1, tức gác điều kiện vòng the-cong-pham-vi-noi-that-thu-tu chưa gộp
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: V2a
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng V2a của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt moc-b-2911, mã V2a, mã #44, mã #12
Mốc: Mốc B (số đặt lúc cắt) — gom AN1, V2a, DL5, DP9 của đợt moc-b-2911; kho nhận: Inventory (crm và Quỹ hàng nhận hay chờ, chủ kho quyết ở Cổng Phạm vi của mốc) — 07/12/2026.

Mọi khoá cấu hình kit đọc có một dòng trong một sổ khoá một nguồn — tên tiếng Anh, tên cũ, giải thích tiếng Việt, làn, lợi ích, đánh đổi, cách đảo — và một lệnh chỉ đọc in trạng thái từng khoá của kho; tên cũ vẫn đọc được kèm cờ vàng, khoá vắng vẫn là hành vi cũ

Vì sao: Gốc: onehub-inventory/_acceptance/nhap-excel/ — quyết định d-20261128T050401Z-98: vòng chấm 7 chạy thiếu quy trình soát của kho mà máy vẫn ghi PASS; chạy lại đủ tham số thì lộ một lỗi mất dữ liệu trong hợp đồng (AC-6), giá ~15 phút (issue #44). Kho không có chỗ khai quy trình soát của mình; khuôn kho mới thiếu model_carry_cmd qua bốn mốc 2.35–2.38 (issue #12). Đề xuất lộ trình sau DL6 (28/11, chủ kho «Phê cả bốn»): 21/62 khoá cấp 1–2 trong cấu hình bốn kho là tiếng Việt không dấu, lẫn khoá tiếng Anh trong cùng một khối.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Trên bản sao cấu hình các kho tiêu thụ ở sha ghim: mọi khoá đọc ra cùng giá trị trước và sau (đọc-cũ), tên cũ kèm đúng một cờ vàng; tên cũ và tên mới cùng có mà khác giá trị → đỏ gọi tên cả hai; bộ đọc bash và bộ đọc JS rút cùng một bảng tên cũ; khuôn acceptance-init, GUIDE và lệnh kiểm rút từ sổ (model_carry_cmd có mặt); kho khai quy trình soát mà tham số không tới lượt chấm → lượt chấm không ghi PASS» chưa?
- Kết quả nào là SỐNG: [đề xuất] Trên bản sao cấu hình các kho tiêu thụ ở sha ghim: mọi khoá đọc ra cùng giá trị trước và sau (đọc-cũ), tên cũ kèm đúng một cờ vàng; tên cũ và tên mới cùng có mà khác giá trị → đỏ gọi tên cả hai; bộ đọc bash và bộ đọc JS rút cùng một bảng tên cũ; khuôn acceptance-init, GUIDE và lệnh kiểm rút từ sổ (model_carry_cmd có mặt); kho khai quy trình soát mà tham số không tới lượt chấm → lượt chấm không ghi PASS
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Trên bản sao cấu hình các kho tiêu thụ ở sha ghim: mọi khoá đọc ra cùng giá trị trước và sau (đọc-cũ), tên cũ kèm đúng một cờ vàng; tên cũ và tên mới cùng có mà khác giá trị → đỏ gọi tên cả hai; bộ đọc bash và bộ đọc JS rút cùng một bảng tên cũ; khuôn acceptance-init, GUIDE và lệnh kiểm rút từ sổ (model_carry_cmd có mặt); kho khai quy trình soát mà tham số không tới lượt chấm → lượt chấm không ghi PASS» khi hết timebox
- Timebox: [đề xuất] 2026-12-07 (mốc Mốc B (số đặt lúc cắt) — gom AN1, V2a, DL5, DP9 của đợt moc-b-2911; kho nhận: Inventory (crm và Quỹ hàng nhận hay chờ, chủ kho quyết ở Cổng Phạm vi của mốc))
