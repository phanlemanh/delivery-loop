---
schema_version: 1
slug: hang-cho-hang-may-kia-tu-vao
feature: Trong một đợt Điều phối – Thợ, hàng khai «sau» trỏ tới một hàng không thuộc đợt được bộ phát lịch giao ngay khi hàng kia đã vào nhánh chính của kho, không cần giám sát thêm tay; «sau» trỏ tới mã không có ở đâu thì vẫn chờ kèm cờ vàng như trước
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-11T01:56:42Z     # ISO UTC   — chủ kho gõ «build cả năm» ở thẻ Cổng Đáng của phiên 11/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: NM1
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng NM1 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt nhieu-may-gop-chung-1012, mã PT1
Mốc: chưa gắn — việc này chưa thuộc mốc nào của kế hoạch; gắn nó vào một mốc, hoặc ghi vì sao chưa.

Trong một đợt Điều phối – Thợ, hàng khai «sau» trỏ tới một hàng không thuộc đợt được bộ phát lịch giao ngay khi hàng kia đã vào nhánh chính của kho, không cần giám sát thêm tay; «sau» trỏ tới mã không có ở đâu thì vẫn chờ kèm cờ vàng như trước

Vì sao: Gốc: onehub-inventory/_acceptance/gui-link/ — hàng 16 của đợt MacBook chỉ được thêm vào đợt khi hàng 15 của Mac Studio đã gộp (luật 22, docs/plan/dot-macbook/LUAT-rieng.md của Inventory). Đợt MacBook 06–10/12: 14 lần giám sát thêm hàng tay trong ba ngày; bảy hàng của luật 22 chỉ sống bằng lời dặn, vì hôm nay «sau» trỏ ra ngoài đợt là chờ mãi kèm cờ vàng. Người chịu: phiên giám sát của máy đứng dưới, và chủ kho khi hàng dưới đứng vì không ai thêm.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Thư mục đợt mẫu do mã sinh: hàng khai «sau» trỏ một hàng ngoài đợt mà hàng ấy đã vào nhánh chính → được giao ở nhịp kế; hàng ngoài đợt chưa vào nhánh chính → chưa giao (đối chứng); «sau» trỏ mã không có ở đâu → vẫn chờ kèm cờ vàng như bản trước; đợt không khai «sau» ra ngoài đợt → lịch không đổi byte so với bản trước (đối chứng); thư mục đợt mở bằng bản gói cũ vẫn đọc được» chưa?
- Kết quả nào là SỐNG: [đề xuất] Thư mục đợt mẫu do mã sinh: hàng khai «sau» trỏ một hàng ngoài đợt mà hàng ấy đã vào nhánh chính → được giao ở nhịp kế; hàng ngoài đợt chưa vào nhánh chính → chưa giao (đối chứng); «sau» trỏ mã không có ở đâu → vẫn chờ kèm cờ vàng như bản trước; đợt không khai «sau» ra ngoài đợt → lịch không đổi byte so với bản trước (đối chứng); thư mục đợt mở bằng bản gói cũ vẫn đọc được
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Thư mục đợt mẫu do mã sinh: hàng khai «sau» trỏ một hàng ngoài đợt mà hàng ấy đã vào nhánh chính → được giao ở nhịp kế; hàng ngoài đợt chưa vào nhánh chính → chưa giao (đối chứng); «sau» trỏ mã không có ở đâu → vẫn chờ kèm cờ vàng như bản trước; đợt không khai «sau» ra ngoài đợt → lịch không đổi byte so với bản trước (đối chứng); thư mục đợt mở bằng bản gói cũ vẫn đọc được» khi hết timebox
- Timebox: …
