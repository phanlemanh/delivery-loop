# Hạt giống — nguồn mang sang không được nhận lần chấm «cây đổi trong lượt»

Trạng thái: đã đóng — luot-cham-chi-sinh-khi-vat-doi

Gốc: `_acceptance/va-loi-luot-cham-issue-156/` — các mục Ngoài-1, Ngoài-3 và Ngoài-8 của `review-findings.md` (lượt
chấm 2, mức nặng, cả ba trỏ `plugins/feature-loop/scripts/carry-plan.mjs`). Máy đề xuất «mở hợp đồng mới»; chủ kho chọn
đúng lối ấy ở Cổng Bằng chứng ngày 21/12/2026.

**ĐÃ LÀM phần «cây đổi» 21/12/2026** ở hồ sơ `_acceptance/luot-cham-khong-xanh-gia/` (AC-3): chủ kho gọi tên ở Cổng Phạm vi của
hồ sơ ấy. Eval, eval khai `carry_inputs` và khoá bộ test của lần chấm có nhãn cây đổi đều chạy lại, lý do có tên. Khác hình dạng
ở mục 3 một điểm: bộ chọn không lùi về lần chấm sạch trước đó, mà không mang gì. **Còn mở:** nhãn «lech» (thước bị sửa trong
lượt) — ngưỡng ở mục 4 giữ cho phần này.

Đây là SỔ, không phải ô (luật «Ô chỉ mở khi có NEO NGOÀI»): mở lại khi đạt ngưỡng ở mục 4, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Một lần chấm mà tác tử chấm đã sửa cây giữa chừng bị kit khai là không dùng được (nhãn «cây đổi trong lượt chấm», hay
«lech»). Nếu lượt đó thử lại trong cùng lượt, kết quả xanh của chính lần chấm hỏng ấy vẫn có thể được mang sang làm bằng
chứng, và thẻ Cổng Bằng chứng không có cờ nào báo. Người ký thấy xanh trên một phép đo kit đã tự gọi là không đáng tin.

## 2. Vì sao xảy ra

Vòng `va-loi-luot-cham-issue-156` (lỗi 2 của issue 156) cho phép lần thử lại cùng lượt mang sang eval xanh: hàm
`nguonLanCham` của `carry-plan.mjs` chọn nguồn là lần chấm mới nhất có số lượt `<=` lượt hiện tại. Bộ lọc ấy không loại
lần chấm mang nhãn cây đổi. Ba lượt soi độc lập gọi tên cùng một chỗ — một lỗi, ba mục.

## 3. Hình dạng nghiệm

- Bộ chọn nguồn bỏ qua lần chấm mang nhãn cây đổi (hay «lech»), cùng vị từ mà bước tổng hợp dùng để khai lần chấm đó
  không dùng được — một nguồn, bên viết và bên đọc cùng rút.
- Ca kiểm hai chiều: (a) lần chấm cây đổi là ứng viên duy nhất → không mang sang, eval chạy lại; (b) đối chứng dương: lần
  chấm sạch cùng lượt → vẫn mang sang. Thông điệp ghim đúng chữ.

## 4. Ngưỡng mở ô

≥1 lượt chấm thật ở bất kỳ kho nào mang sang eval từ một lần chấm có nhãn cây đổi (đếm bằng `run-log.jsonl`: dòng
`evals_carry` trỏ một `run_id` mà dòng của nó mang nhãn cây đổi). Hoặc chủ kho gọi tên.
