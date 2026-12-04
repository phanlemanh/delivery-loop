---
schema_version: 1
slug: o-nuot-luat
feature: Ô nuốt luật — đổi hai ô hỏi-khẩu-vị thành ô hỏi-phép-đối-chiếu
owner: phanlemanh@gmail.com
stage: decided
decision: kill
decided_by: Mạnh
decided_at: 2026-12-04T02:08:57Z   # chủ kho chọn «Áp ba nhóm đầu» trong phiên giám sát 04/12, máy ghi hộ
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
---

> **Bỏ (kill) 04/12.** Ô mở 22/08; sau ba tháng rưỡi chưa khai ngưỡng nào (mọi dòng còn «…»), và khuôn Cổng Đáng chưa đổi
> ở hai chỗ ô nêu. Neo trỏ một thư mục đã đổi tên (`trang-tu-van-v2-r4` ở kho artifact-platform). Đề bài vẫn sống ở hạt
> giống `docs/plans/2026-08-15-hat-giong-o-nuot-luat.md`; mở lại bằng một ô mới khi có neo ngoài. Chữ dưới giữ nguyên.

## Vấn đề & ai gặp

Gốc: artifact-platform/_acceptance/trang-tu-van-v2 — ca r4, luật viết bằng chữ không có ô

Khuôn Cổng Đáng viết luật bằng chữ nhưng không có ô cho luật, nên áp mặc định trông giống bỏ trống (ca trang-tu-van-v2-r4 của artifact-platform). Đề bài đầy đủ: `docs/plans/2026-08-15-hat-giong-o-nuot-luat.md`.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: …
- Kết quả nào là SỐNG: …
- Kết quả nào là CHẾT: …
- Timebox: …
