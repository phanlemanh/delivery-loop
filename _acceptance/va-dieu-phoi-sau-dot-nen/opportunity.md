---
schema_version: 1
slug: va-dieu-phoi-sau-dot-nen
feature: Trong một đợt Điều phối – Thợ, tin gửi giám sát chỉ tới phiên giám sát thật; dãy đang chờ khoá hay chờ người ở cổng không bị báo giăng lại hay mời mở chip; lệnh mở đợt đưa ô Cổng Đáng đã quyết tới worktree của dãy, ghi dung_tren thành sau và từ chối mã dãy G; giám sát gộp được PR ngoài hàng, dãy rút được đơn đã xếp
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build   # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-11-30T08:28:44Z   # chủ kho gõ «Đồng ý build 4 hàng» (trước đó «build duyệt · tự merge: đồng ý.») ở thẻ khởi tạo đợt moc-b-2911 — gồm AN1, tức gác điều kiện vòng the-cong-pham-vi-noi-that-thu-tu chưa gộp
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: DP9
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng DP9 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt moc-b-2911, mã #4-1, mã #4-2, mã #4-3, mã #4-4, mã #4-6, mã #4-16, mã #9, mã #53
Mốc: Mốc B (số đặt lúc cắt) — gom AN1, V2a, DL5, DP9 của đợt moc-b-2911; kho nhận: Inventory (crm và Quỹ hàng nhận hay chờ, chủ kho quyết ở Cổng Phạm vi của mốc) — 07/12/2026.

Trong một đợt Điều phối – Thợ, tin gửi giám sát chỉ tới phiên giám sát thật; dãy đang chờ khoá hay chờ người ở cổng không bị báo giăng lại hay mời mở chip; lệnh mở đợt đưa ô Cổng Đáng đã quyết tới worktree của dãy, ghi dung_tren thành sau và từ chối mã dãy G; giám sát gộp được PR ngoài hàng, dãy rút được đơn đã xếp

Vì sao: Gốc: onehub-inventory/_acceptance/so-do-moi-vong/ — quyết định d-20261111T021131Z-23: PR việc chung của giám sát đợt nen bị cổng của kit chặn vì không có lối gộp ngoài hàng (issue #4 mục 6), bản sửa phải đi nhờ hồ sơ hàng 1h. Đợt nen (gói 2.38.0, 10–11/11): 10 lần giám sát phán trong 2 giờ 45 phút đầu, 6 lần cùng gốc mục 1 và 5; tin gửi giám sát đưa nhầm phiên ít nhất 9 lần (issue #4). #53: báo động oan hai lần 28/11 ở Inventory, ca đầu ở crm 20/10 (hạt giống docs/plans/2026-10-20-hat-giong-nam-loi-kit-tu-dot-lo-trinh-tin-hieu.md). #9: tin HỎI chặn rơi vào phiên dãy G ở đợt dau-khach-nhap (03/11). Mọi kho chạy đợt; người chịu là phiên giám sát, qua đó là chủ kho.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Thư mục đợt mẫu do mã sinh: phiên khác ở gốc kho không nhận tin «→ G» và không đánh dấu đã đưa; dãy có lệnh chờ khoá còn sống → không ra nhan-giang-lai, lệnh chờ đã chết → vẫn ra (đối chứng); dãy dừng ở Cổng Phạm vi → không mo-chip; gói có dãy G → mo thoát 1 nêu lý do; hàng có dung_tren → sau có mặt sau mo; worktree của dãy thấy ô đã quyết; đợt mở bằng bản gói cũ vẫn đọc được; kho không có đợt → mọi hook im từng byte» chưa?
- Kết quả nào là SỐNG: [đề xuất] Thư mục đợt mẫu do mã sinh: phiên khác ở gốc kho không nhận tin «→ G» và không đánh dấu đã đưa; dãy có lệnh chờ khoá còn sống → không ra nhan-giang-lai, lệnh chờ đã chết → vẫn ra (đối chứng); dãy dừng ở Cổng Phạm vi → không mo-chip; gói có dãy G → mo thoát 1 nêu lý do; hàng có dung_tren → sau có mặt sau mo; worktree của dãy thấy ô đã quyết; đợt mở bằng bản gói cũ vẫn đọc được; kho không có đợt → mọi hook im từng byte
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Thư mục đợt mẫu do mã sinh: phiên khác ở gốc kho không nhận tin «→ G» và không đánh dấu đã đưa; dãy có lệnh chờ khoá còn sống → không ra nhan-giang-lai, lệnh chờ đã chết → vẫn ra (đối chứng); dãy dừng ở Cổng Phạm vi → không mo-chip; gói có dãy G → mo thoát 1 nêu lý do; hàng có dung_tren → sau có mặt sau mo; worktree của dãy thấy ô đã quyết; đợt mở bằng bản gói cũ vẫn đọc được; kho không có đợt → mọi hook im từng byte» khi hết timebox
- Timebox: [đề xuất] 2026-12-07 (mốc Mốc B (số đặt lúc cắt) — gom AN1, V2a, DL5, DP9 của đợt moc-b-2911; kho nhận: Inventory (crm và Quỹ hàng nhận hay chờ, chủ kho quyết ở Cổng Phạm vi của mốc))
