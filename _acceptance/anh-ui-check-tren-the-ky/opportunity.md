---
schema_version: 1
slug: anh-ui-check-tren-the-ky
feature: Người ký Cổng Bằng chứng mở thẻ hay trang bằng chứng của một hồ sơ có ui-check và thấy ngay ảnh từng frame kèm tên tệp, đúng thứ tự bước, kể cả khi trang được gửi sang máy khác
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build   # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-11-30T08:28:44Z   # chủ kho gõ «Đồng ý build 4 hàng» (trước đó «build duyệt · tự merge: đồng ý.») ở thẻ khởi tạo đợt moc-b-2911 — gồm AN1, tức gác điều kiện vòng the-cong-pham-vi-noi-that-thu-tu chưa gộp
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: AN1
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng AN1 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt moc-b-2911, mã #7
Mốc: Mốc B (số đặt lúc cắt) — gom AN1, V2a, DL5, DP9 của đợt moc-b-2911; kho nhận: Inventory (crm và Quỹ hàng nhận hay chờ, chủ kho quyết ở Cổng Phạm vi của mốc) — 07/12/2026.

Người ký Cổng Bằng chứng mở thẻ hay trang bằng chứng của một hồ sơ có ui-check và thấy ngay ảnh từng frame kèm tên tệp, đúng thứ tự bước, kể cả khi trang được gửi sang máy khác

Vì sao: Gốc: crm-onehub/_acceptance/truong-tep/ — S4 vòng 3 (22/10, acceptance-gate 2.32.0): eval ui-check E10 có tám ảnh evidence/E10-step1..8.png đã commit, chủ kho hỏi «có bằng chứng hình ảnh không?» và thẻ không cho thấy ảnh nào (issue #7). Cùng lớp ở Inventory: dãy K của đợt nen dựng tay bản trang tự chứa sáu ảnh rồi gửi lần hai (issue #4 mục 12). Ba kho đã gặp; người chịu là người ký mọi hồ sơ có ui-check.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Hồ sơ mẫu tám frame: trang chép sang thư mục khác vẫn hiện đủ tám ảnh; thẻ Cổng Bằng chứng liệt đường dẫn từng frame; step10 đứng sau step2; hồ sơ không có ui-check thì thẻ và trang không đổi byte» chưa?
- Kết quả nào là SỐNG: [đề xuất] Hồ sơ mẫu tám frame: trang chép sang thư mục khác vẫn hiện đủ tám ảnh; thẻ Cổng Bằng chứng liệt đường dẫn từng frame; step10 đứng sau step2; hồ sơ không có ui-check thì thẻ và trang không đổi byte
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Hồ sơ mẫu tám frame: trang chép sang thư mục khác vẫn hiện đủ tám ảnh; thẻ Cổng Bằng chứng liệt đường dẫn từng frame; step10 đứng sau step2; hồ sơ không có ui-check thì thẻ và trang không đổi byte» khi hết timebox
- Timebox: [đề xuất] 2026-12-07 (mốc Mốc B (số đặt lúc cắt) — gom AN1, V2a, DL5, DP9 của đợt moc-b-2911; kho nhận: Inventory (crm và Quỹ hàng nhận hay chờ, chủ kho quyết ở Cổng Phạm vi của mốc))
