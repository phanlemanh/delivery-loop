---
schema_version: 1
slug: so-gioi-han-co-nguong
feature: Sổ giới hạn đã biết có ngưỡng theo lớp, hạn cho từng hàng và bộ đếm lần một giới hạn quay lại; lượt chấm tự ghi hàng sổ cho mục known-limits của nó, nên P179 không còn đốt một lượt chấm hay làm đỏ CI sau chữ ký
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build   # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-11-30T08:28:44Z   # chủ kho gõ «Đồng ý build 4 hàng» (trước đó «build duyệt · tự merge: đồng ý.») ở thẻ khởi tạo đợt moc-b-2911 — gồm AN1, tức gác điều kiện vòng the-cong-pham-vi-noi-that-thu-tu chưa gộp
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: DL5
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng DL5 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt moc-b-2911, mã DL5
Mốc: Mốc B (số đặt lúc cắt) — gom AN1, V2a, DL5, DP9 của đợt moc-b-2911; kho nhận: Inventory (crm và Quỹ hàng nhận hay chờ, chủ kho quyết ở Cổng Phạm vi của mốc) — 07/12/2026.

Sổ giới hạn đã biết có ngưỡng theo lớp, hạn cho từng hàng và bộ đếm lần một giới hạn quay lại; lượt chấm tự ghi hàng sổ cho mục known-limits của nó, nên P179 không còn đốt một lượt chấm hay làm đỏ CI sau chữ ký

Vì sao: Gốc: kit/_acceptance/bang-chung-cu-theo-dau-vao/ — quyết định d-20261127T011057Z-22: lượt chấm 2 REJECT chỉ vì P179 (sổ thiếu 13 hàng), vật không đổi. Cùng lớp trong ba ngày: va-loi-dot-nen lượt 2 REJECT chỉ vì P179 (3619201f, 29/11) · giam-sat-doc-ban-uy-quyen thêm sáu hàng sổ SAU chữ ký (6949a32e sau f8dc53b2) · xanh-phai-duoc-chung ghi sổ P179 ở lượt 2 (a0c3e924). Bản vá hẹp tools/so-gioi-han.mjs (móc --moc) không bắt bằng chứng ghi bằng lệnh. Sổ 1 462 dòng; ba vòng gần nhất thêm 15, 14, 6 hàng (đề xuất 28/11).

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Hồ sơ mẫu có k mục known-limits mới: sau lượt chấm sổ có đủ k hàng mà không ai chạy tay, P179 xanh; xoá một hàng → P179 đỏ đúng tên hồ sơ (đối chứng); một lớp vượt ngưỡng → thẻ mốc in đúng lớp; hàng quá hạn → hiện ở thẻ Cổng Bằng chứng kế; ghi lại một giới hạn lần hai → bộ đếm quay lại tăng; hàng cũ của sổ giữ nguyên từng byte» chưa?
- Kết quả nào là SỐNG: [đề xuất] Hồ sơ mẫu có k mục known-limits mới: sau lượt chấm sổ có đủ k hàng mà không ai chạy tay, P179 xanh; xoá một hàng → P179 đỏ đúng tên hồ sơ (đối chứng); một lớp vượt ngưỡng → thẻ mốc in đúng lớp; hàng quá hạn → hiện ở thẻ Cổng Bằng chứng kế; ghi lại một giới hạn lần hai → bộ đếm quay lại tăng; hàng cũ của sổ giữ nguyên từng byte
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Hồ sơ mẫu có k mục known-limits mới: sau lượt chấm sổ có đủ k hàng mà không ai chạy tay, P179 xanh; xoá một hàng → P179 đỏ đúng tên hồ sơ (đối chứng); một lớp vượt ngưỡng → thẻ mốc in đúng lớp; hàng quá hạn → hiện ở thẻ Cổng Bằng chứng kế; ghi lại một giới hạn lần hai → bộ đếm quay lại tăng; hàng cũ của sổ giữ nguyên từng byte» khi hết timebox
- Timebox: [đề xuất] 2026-12-07 (mốc Mốc B (số đặt lúc cắt) — gom AN1, V2a, DL5, DP9 của đợt moc-b-2911; kho nhận: Inventory (crm và Quỹ hàng nhận hay chờ, chủ kho quyết ở Cổng Phạm vi của mốc))
