---
schema_version: 1
slug: khoa-cham-cap-may-co-hang-cho
feature: Trên một máy chạy nhiều đợt Điều phối – Thợ, đợt xin khoá chấm cấp máy mà chưa được thì để lại dấu chờ mang giờ xin, và đợt vừa nhả chỉ lấy lại khoá khi đơn kế của nó xin sớm hơn mọi dấu chờ — không đợt nào chờ quá một lượt của đợt kia
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-11T01:56:42Z     # ISO UTC   — chủ kho gõ «build cả năm» ở thẻ Cổng Đáng của phiên 11/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: NM3
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng NM3 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt nhieu-may-gop-chung-1012, mã KC1
Mốc: chưa gắn — việc này chưa thuộc mốc nào của kế hoạch; gắn nó vào một mốc, hoặc ghi vì sao chưa.

Trên một máy chạy nhiều đợt Điều phối – Thợ, đợt xin khoá chấm cấp máy mà chưa được thì để lại dấu chờ mang giờ xin, và đợt vừa nhả chỉ lấy lại khoá khi đơn kế của nó xin sớm hơn mọi dấu chờ — không đợt nào chờ quá một lượt của đợt kia

Vì sao: Gốc: kit/_acceptance/lenh-gop-di-tron-duong/ — lượt chấm 3 của hồ sơ chờ khoá cấp máy 344 phút cho một lượt 12 phút, trong lúc đợt kia nhả rồi lấy lại bảy lần (docs/plans/2026-12-09-hat-giong-khe-kit-tu-dot-va-dieu-phoi-0712.md, mục A). Cả đợt: bốn quãng chờ 48–344 phút, 11 lần «nhả rồi lấy lại» khi đợt kia đang chờ, bốn tin xin nhường mà ba tin không có dấu nhận. Người chịu: đợt đứng chờ, và chủ kho là người duy nhất thấy nó đứng.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Hai thư mục đợt mẫu do mã sinh, chung một khoá cấp máy: đợt B xin khi đợt A đang giữ → B để lại dấu chờ mang giờ xin; A nhả mà đơn kế của A xin MUỘN hơn dấu chờ của B → A không lấy lại, B được khoá; đơn kế của A xin SỚM hơn → A lấy lại (đối chứng); máy chỉ có một đợt → không dấu chờ nào, hành vi không đổi byte so với bản trước (đối chứng); đợt chạy bản gói cũ trên cùng máy, không ghi dấu chờ → vẫn lấy và nhả khoá được như trước» chưa?
- Kết quả nào là SỐNG: [đề xuất] Hai thư mục đợt mẫu do mã sinh, chung một khoá cấp máy: đợt B xin khi đợt A đang giữ → B để lại dấu chờ mang giờ xin; A nhả mà đơn kế của A xin MUỘN hơn dấu chờ của B → A không lấy lại, B được khoá; đơn kế của A xin SỚM hơn → A lấy lại (đối chứng); máy chỉ có một đợt → không dấu chờ nào, hành vi không đổi byte so với bản trước (đối chứng); đợt chạy bản gói cũ trên cùng máy, không ghi dấu chờ → vẫn lấy và nhả khoá được như trước
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Hai thư mục đợt mẫu do mã sinh, chung một khoá cấp máy: đợt B xin khi đợt A đang giữ → B để lại dấu chờ mang giờ xin; A nhả mà đơn kế của A xin MUỘN hơn dấu chờ của B → A không lấy lại, B được khoá; đơn kế của A xin SỚM hơn → A lấy lại (đối chứng); máy chỉ có một đợt → không dấu chờ nào, hành vi không đổi byte so với bản trước (đối chứng); đợt chạy bản gói cũ trên cùng máy, không ghi dấu chờ → vẫn lấy và nhả khoá được như trước» khi hết timebox
- Timebox: …
