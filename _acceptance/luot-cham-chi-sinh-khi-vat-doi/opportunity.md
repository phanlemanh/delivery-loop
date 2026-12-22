---
schema_version: 1
slug: luot-cham-chi-sinh-khi-vat-doi
feature: "Lượt chấm chỉ sinh khi vật đổi: một lượt chấm mới chỉ sinh ra khi vật đổi hoặc khi có mục trong hợp đồng; mọi đỏ khác máy tự xử trong cùng lượt và gắn nhãn lên thẻ, không gọi người"
owner: phanlemanh@gmail.com
stage: discovery            # discovery | decided | archived
decision:               # build | iterate | park | kill — người ký Cổng Đáng điền
decided_by:
decided_at:
prototype:
  base_commit:
  disposition:
---

Gốc: onehub-inventory/_acceptance/nhan-can-va-doi-nguoi-giu/ — hồ sơ 18d (T3, kit 3.10.0, 17–21/12/2026): tám lượt
chấm trước khi đạt lại ở vòng 8, bốn thẻ «Lối ra» khi vật không đổi. Sổ phụ: `docs/plans/2026-12-21-hat-giong-luot-cham-dot-vi-thuoc-va-hang-cho-gop-18d.md`
và `docs/plans/2026-12-21-hat-giong-carry-bo-lan-cham-cay-doi.md` (Ngoài-1/3/8 của PR 164, chủ kho chọn «mở hợp đồng
mới» ở Cổng Bằng chứng 21/12).

## Vấn đề & ai gặp

Cơn đau: **số lượt chấm và số lượt gọi người sinh ra khi vật không đổi.** Ca neo 18d ở `onehub-inventory`: tám lượt
chấm trước khi đạt lại ở vòng 8; sổ đo vòng ghi 6 lượt trượt thuộc tầng bài kiểm và hạ tầng, 1 lượt nghiệp vụ; 113 trên
136 lần chạy eval là chạy lại eval đã từng xanh, ít nhất 44 lần không có tệp nào thuộc `paths` đổi; vòng 6–8 không mang
sang eval nào vì mốc giữ ở sha vòng 4 trong khi `carry-plan.mjs` 3.10.0 chạy chỉ đọc với mốc là sha vòng 7 mang được
12/17; bốn thẻ «Lối ra» khi vật không đổi; 77 giờ máy cộng dồn.

Kit đã vá lớp «lượt chấm sinh ra không do vật» ít nhất bảy lần, mỗi lần một hình dạng (bảng ở `design.md` §1), nên nó
cứ đổi da quay lại; các mảnh tiết kiệm đã dựng thì để kho tự bật, và đo 03/12 là 0/3 kho khai `suite_paths`,
`carry_inputs`. Người chịu: chủ kho của mọi kho chạy vòng (lượt gọi ở trần lượt), và máy (token, giờ máy).

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: với nhật ký 18d dựng lại bằng mã (tám lượt, mốc cũ, một eval đỏ rồi xanh khi chạy riêng,
  vật không đổi), kit bản mới sinh bao nhiêu lượt chấm và bao nhiêu thẻ «Lối ra»?
- SỐNG: lượt mà vật không đổi không thành lượt mới và không sinh thẻ «Lối ra»; eval đỏ rồi xanh khi chạy lại ngoài vùng
  vật không làm lượt REJECT; mốc mang sang tự tính từ `run-log.jsonl`.
- CHẾT: sau 30 ngày từ khi kho tiêu thụ đầu tiên cài mốc mang vòng này, tỉ lệ «lượt REJECT chỉ hạ tầng» ở kho đó không
  giảm so với nền 11,8 % (110 lượt sau 11/12 ở Inventory, hạt giống 18d §11).
- Timebox: 2027-01-31.
