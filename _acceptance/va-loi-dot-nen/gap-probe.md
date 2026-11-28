---
slug: va-loi-dot-nen
at: 2026-11-28T15:30:00Z
verdict: findings
p0: 0
p1: 4
p2: 1
---

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P1 | evals | C1 dừng đo ở tệp args; vế «không có nguồn» đo bằng chuỗi có mặt trong lời giao — đo chỉ dẫn, không đo đầu ra | s4-args đặt ref đúng nhưng tác tử tổng hợp vẫn ghi `verifier: script`, L2 bác ở CI như ca DL2, E1/E8 vẫn xanh | Ca harness: args do s4-args sinh, tác tử giả ghi sai, assert quan hệ verifier theo từng khối; mutant bỏ ref khỏi khối giao | fixed: AC-1 thêm bước workflow CHỐT dòng verifier từng khối bằng mã (= ref hoặc «không có nguồn»); E1 thêm VN-01 chot-verifier + VN-01-do bo-chot; bỏ phép đo chuỗi trong E8 |
| P1 | contract | AC-9 đòi khoá C3 vắng ở mọi hồ sơ đã ký nhưng AC-3 không chặn C3 theo trạng thái; mutant VN-09 chỉ tiêm C6 | Hồ sơ đã ký có mục mức vừa (KY3) → VN-09 đỏ ở lượt 1, hoặc đỏ trên nhánh chính sau khi một hồ sơ như vậy được ký | Chốt C3 chỉ cho implemented/verified; ca VN-03 trên hồ sơ signed-off; mutant C3 mọi trạng thái | fixed: AC-3 và AC-9 chốt C3/C6/C7 chỉ cho hồ sơ đang trình ký; E3 thêm VN-03 da-ky; E9 thêm VN-09-do c3-moi-trang-thai |
| P1 | evals | Lối A/B của câu C8 (tính hay không tệp `_acceptance/` ngoài hồ sơ) không có ô đo | Người làm theo đề xuất cài lối B dù chủ kho chọn A; PR đổi config.yaml + decisions.jsonl gộp với bằng chứng cũ mà E5 xanh | Ca paths khai `_acceptance/config.yaml`, PR đổi nó + một dòng sổ → kết quả theo lối được ký; mutant lọc `_acceptance/**` | fixed: E5 thêm VN-05 config-yaml + VN-05-do loc-acceptance; AC-5 ghim theo lối chủ kho chọn ở Cổng Phạm vi (Hỏi C8) |
| P1 | contract | Căn cứ máy: dòng một-lối mà lối kia chỉ đắt hơn (đường nền), trích không quyết lựa chọn (C5), C6/C7 và C1 đuôi lạ có lối khác sống; bỏ C9/C8 rộng không có dòng sổ | Chủ kho ký «không chạy đường nền» và việc bỏ C5/C9 như máy đã quyết mà không thấy lối khác | Dòng sổ mới thay thế, muc-tieu trích luật hoặc thành câu hỏi | fixed: d-…-14 (C6/C7, muc-tieu CLAUDE.md), d-…-15 (C1 đuôi lạ, muc-tieu luật 26/09), d-…-16 (đường nền → câu hỏi), d-…-17 (ngoại lệ (b) nêu đích danh phạm vi bảy chỗ, bỏ C9/C5/C8 rộng → câu hỏi), d-…-18 (C5 hạt giống trỏ hai câu hỏi) |
| P2 | evals | Ô «lệnh chữ trỏ tệp đuôi khác» không có ca đo | `tepLenhCua` trả `x.cjs` không lọc qua bên đọc; L2 bác hai eval của Quỹ hàng; E1 xanh | Ca VN-01 duoi-khac + mutant bỏ lọc | fixed: E1 thêm VN-01 duoi-khac + VN-01-do bo-loc-ben-doc |
