---
schema_version: 1
slug: the-cong-pham-vi-noi-that-thu-tu
feature: Thẻ Cổng Phạm vi nói thật về thứ tự — hàng còn chờ hàng chưa gộp, và hàng cùng chạm một tệp giao diện ngoài bản đồ khuôn với một hàng đang mở khác
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build   # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Manh Phan
decided_at: 2026-11-29T08:11:02Z   # chủ kho gõ «/acceptance-gate:approve the-cong-pham-vi-noi-that-thu-tu duyệt» 29/11, gộp Cổng Đáng vào Cổng Phạm vi như tiền lệ KH1, KH2
prototype:
  base_commit:
  disposition:
---

## Vấn đề & ai gặp

Gốc: onehub-inventory/_acceptance/khung-luoi-va-ngan-chi-tiet/ — VP10 lát 1, đã ký và gộp; hàng duy nhất của hàng đợi đợt
`nen` khai đích danh tệp hồ sơ căn `src/modules/listings/ui/listing-record-full.tsx`. Sổ đợt:
`onehub-inventory/.acceptance-runs/dieu-phoi-nen/LUAT.md` G-2811-113, G-2911-39 … G-2911-48.

Sáng 29/11/2026 bốn hàng tính năng của Inventory (12, 15, 3c, 19b) mở cùng lúc. Cả bốn thêm giao diện vào hồ sơ căn — một
vùng lớn trong màn Bảng hàng mà không nhóm khuôn nào của `design/patterns/` nhận. Hàng 3c còn chờ một hàng chưa gộp («Tin
rao», 3h) vì giám sát gỡ tay phụ thuộc để mở sớm phần phạm vi. Thẻ Cổng Phạm vi của cả bốn không nói điều nào trong hai điều
ấy; không bộ kiểm nào đỏ. Chủ kho tự phát hiện bằng câu hỏi: bốn câu và một quyết định («Chuẩn hoá đi trước») trong 22 phút,
ngoài cổng (G-2911-39 … G-2911-42).

Người gặp: chủ kho của mọi kho tiêu thụ chạy đợt Điều phối – Thợ có bản đồ khuôn; phiên dãy trình thẻ Cổng Phạm vi; giám sát
đợt. Tín hiệu máy đã có mà thẻ không đọc: hàng đợi ghi `sau` và vùng của từng hàng; bảng đợt ghi hàng đang mở và hàng đã
gộp; sự kiện `trung-tep` lúc Cổng Phạm vi «chỉ báo» (`can_phan: false`); bước chấm khuôn chỉ ĐẾM tệp giao diện ngoài bản đồ.

Nguồn quyết: kế hoạch ba chặng của phiên tư vấn 29/11 (chặng 2 «Thẻ Cổng Phạm vi nói thật về thứ tự»), chủ kho nói nguyên
văn «Duyệt kế hoạch». Đây là MỘT vòng meta có tên theo luật chiều rộng (b) của `CLAUDE.md`, và là CỘNG — chủ kho phê đích
danh ở Cổng Phạm vi (ADR 0018). Vòng buộc vào mốc phát hành kế tiếp mà onehub-inventory cài (kho đang chạy 3.1.1).

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: ở kho chạy đợt có bản đồ khuôn, người duyệt Cổng Phạm vi có thấy — trên thẻ, không phải hỏi —
  hàng này còn chờ hàng nào chưa gộp, và hàng này cùng chạm tệp giao diện ngoài bản đồ nào với hàng đang mở nào?
- Thước trước phát hành: trong bộ kiểm kit, trên đợt và kho mẫu do mã sinh (hàng đợi do lệnh hàng đợi thật ghi, bảng đợt
  do một nhịp bộ phát lịch thật ghi) — dòng «còn chờ» và dòng đỏ hiện đúng ca, im đúng ca, có chiều đỏ trên bản sao bị tiêm;
  bản phát lại ẩn danh ca 29/11 cho dòng đỏ ở hàng mang khuôn hồ sơ căn; kho không chạy đợt thì thẻ không đổi từng byte.
- Kết quả nào là SỐNG: trong 21 ngày kể từ khi onehub-inventory cài mốc mang vòng này, ở một đợt có ≥ 2 hàng giao diện mở
  cùng lúc, số câu chủ kho phải hỏi về thứ tự ngoài cổng là 0 (nền 29/11: bốn câu).
- Kết quả nào là CHẾT: ≥ 1 câu như vậy mà dựng lại thẻ của hàng ấy cho thấy thẻ ĐÃ in dòng (người không đọc, hay dòng không
  đủ để quyết) → ghi lý do vào hồ sơ mốc, xét gỡ hai dòng. Câu mà thẻ im → không phải CHẾT của vòng này: là ca cho điểm mù
  đã khai (vùng rộng, tệp mới trên nhánh kia). Không dựng lại được → «không đọc được», không phán.
- Timebox: 21 ngày kể từ ngày onehub-inventory cài mốc mang vòng này.
