---
schema_version: 1
slug: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh
feature: Trong một đợt Điều phối – Thợ, PR đã ký mà chỉ người được bấm gộp (chạm tệp CI, thư mục quyền, luật sản phẩm) sinh đúng một mục chờ người trên bảng của đợt, kèm tệp chạm vùng cấm và lệnh bấm gộp soạn sẵn, và mục ấy tự gỡ khi PR đã vào nhánh chính
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-11T01:56:42Z     # ISO UTC   — chủ kho gõ «build cả năm» ở thẻ Cổng Đáng của phiên 11/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: NM8
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng NM8 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: `acceptance-gate-kit-tri-thuc:wiki/chu-de/design-floor.md#3a9c06ec8464d4fe3e2ed863a4373e6da797232f` — chưa có trang: trang nền, trang đợt nhieu-may-gop-chung-1012
Mốc: chưa gắn — việc này chưa thuộc mốc nào của kế hoạch; gắn nó vào một mốc, hoặc ghi vì sao chưa.

Trong một đợt Điều phối – Thợ, PR đã ký mà chỉ người được bấm gộp (chạm tệp CI, thư mục quyền, luật sản phẩm) sinh đúng một mục chờ người trên bảng của đợt, kèm tệp chạm vùng cấm và lệnh bấm gộp soạn sẵn, và mục ấy tự gỡ khi PR đã vào nhánh chính

Vì sao: Gốc: onehub-inventory/_acceptance/nang-kit-3-7-0/ — PR #265 ký 09/12 22:32 UTC, vào nhánh chính 10/12 03:48 UTC: ký → gộp 5 giờ 16 phút, hai lượt gọi chủ kho, 0 mục chờ người; nó chạm tệp CI nên chỉ người được bấm gộp, và chỉ được xếp sau khi chủ kho tự hỏi (issue 114 của kho kit, khe 2). Cả tháng: 31 / 210 lần gộp chạm vùng cấm, 24 lần mang hồ sơ của một hàng. Người chịu: chủ kho — nút vốn của mình mà không ai đưa tới đúng lúc.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Thư mục đợt mẫu do mã sinh, lệnh gh giả: lối gộp trả câu «bấm gộp là của người» cho một PR đã ký → sổ đợt có đúng MỘT mục chờ người mang số PR, tệp chạm vùng cấm và lệnh bấm gộp; gọi lại lệnh gộp → không thêm mục thứ hai; một hàng của đợt sang gộp mà PR chạm vùng cấm → bộ phát lịch ghi cùng mục ấy; PR đã vào nhánh chính → mục tự gỡ; PR không chạm vùng cấm → không sinh mục (đối chứng); PR chưa ký → không sinh mục (đối chứng); vòng chạy lẻ ngoài đợt → không đổi byte» chưa?
- Kết quả nào là SỐNG: [đề xuất] Thư mục đợt mẫu do mã sinh, lệnh gh giả: lối gộp trả câu «bấm gộp là của người» cho một PR đã ký → sổ đợt có đúng MỘT mục chờ người mang số PR, tệp chạm vùng cấm và lệnh bấm gộp; gọi lại lệnh gộp → không thêm mục thứ hai; một hàng của đợt sang gộp mà PR chạm vùng cấm → bộ phát lịch ghi cùng mục ấy; PR đã vào nhánh chính → mục tự gỡ; PR không chạm vùng cấm → không sinh mục (đối chứng); PR chưa ký → không sinh mục (đối chứng); vòng chạy lẻ ngoài đợt → không đổi byte
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Thư mục đợt mẫu do mã sinh, lệnh gh giả: lối gộp trả câu «bấm gộp là của người» cho một PR đã ký → sổ đợt có đúng MỘT mục chờ người mang số PR, tệp chạm vùng cấm và lệnh bấm gộp; gọi lại lệnh gộp → không thêm mục thứ hai; một hàng của đợt sang gộp mà PR chạm vùng cấm → bộ phát lịch ghi cùng mục ấy; PR đã vào nhánh chính → mục tự gỡ; PR không chạm vùng cấm → không sinh mục (đối chứng); PR chưa ký → không sinh mục (đối chứng); vòng chạy lẻ ngoài đợt → không đổi byte» khi hết timebox
- Timebox: …
