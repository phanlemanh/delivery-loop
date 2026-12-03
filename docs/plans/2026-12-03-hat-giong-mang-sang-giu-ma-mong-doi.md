# Hạt giống — eval mang sang theo băm đầu vào giữ mã mong đợi và dòng giới hạn đã khai

**Ngày:** 2026-12-03 · **Gốc:** `_acceptance/luot-cham-khong-chay-lai-dieu-da-biet/` (mục Ngoài-1 của
`review-findings.md`, mức nặng; chủ kho chọn «mở hợp đồng mới» ở Cổng Bằng chứng, dòng sổ
`d-20261203T072043Z-33`) · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ
kho gọi tên.

## Lỗi

Một eval khai `expected_exit` khác 0 (đạt có giới hạn, ADR 0016) và khai `carry_inputs` (H2c) được mang sang từ
lượt trước khi băm đầu vào không đổi. Ở lượt mang sang:

1. Dòng run-log của eval ghi `exit_code: 0` cứng. Vòng `carriedEvals` của
   `plugins/feature-loop/workflows/acceptance-verify.js` không chép mã của lượt gốc, nên sổ nói eval thoát 0 trong
   khi lời khai nói nó phải thoát mã khác 0.
2. Dòng «dat-co-gioi-han» của mục Known limits mất. `knownLimitLines` chỉ tính từ kết quả máy của lượt NÀY; eval
   mang sang không nằm trong đó.

Người ký thấy một phép đo «đạt» bình thường và không còn thấy lời khai giới hạn của nó. Báo cáo và sổ tự mâu thuẫn với
`evals.yaml`.

## Phạm vi lỗi

Chỉ ở kho khai CẢ HAI `expected_exit` khác 0 và `carry_inputs` cho cùng một eval. Không mất dữ liệu. Đường lui hôm
nay: lượt chấm với `--no-carry`, hoặc bỏ khai `carry_inputs` cho eval ấy.

## Hướng sửa (để vòng sau chốt)

- Dòng run-log của eval mang sang chép `exit_code` của dòng nguồn mà s4-args đã chọn: `planInputs` của
  `carry-plan.mjs` đã đòi «mã đúng mong đợi» nên mã ấy có sẵn ở nguồn.
- `knownLimitLines` tính trên hợp «kết quả máy lượt này» với «eval mang sang có mã mong đợi khác 0».
- Câu hỏi cho vòng đó: lối mang sang P1 cũ (theo `paths`) có cùng hình dạng `exit_code: 0` cứng không — đo trước khi
  gộp hai lối thành một.

Phép đo cần có: ca kho mẫu một eval `expected_exit: 2` + `carry_inputs`, lượt 1 chạy thật, lượt 2 mang sang → dòng
run-log lượt 2 mang `exit_code: 2` và báo cáo lượt 2 có dòng «dat-co-gioi-han»; kim tiêm đặt lại `exit_code: 0` cứng
phải đỏ đúng thông điệp.

## Ngưỡng mở ô

≥1 kho tiêu thụ khai một eval có cả `expected_exit` khác 0 lẫn `carry_inputs`, đếm bằng
`grep -l carry_inputs _acceptance/*/evals.yaml` rồi xem eval ấy có `expected_exit` khác 0 không.
