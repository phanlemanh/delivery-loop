# Hạt giống — kho kit khai `paths` hẹp cho từng khoá bộ test, và bật `suites_after_evals`

**Ngày:** 2026-12-03 · **Gốc:** `_acceptance/luot-cham-khong-chay-lai-dieu-da-biet/` (hàng TC7, mục Out of scope của
`contract.md`) · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.

## 1. Khai hẹp `feature_loop.suite_paths` cho 11 khoá của kho kit

Vòng TC7 khai mỗi khoá một dòng `"<khoá> **"`: khoá của kit chỉ được mang sang khi lần sửa là hai tệp lượt chấm tự ghi.
Khai hẹp hơn mà đúng cần biết khoá nào đọc tệp nào. Đếm tham chiếu chéo 03/12: `tests/plugins` trỏ `tests/scripts` 9 lần,
`tests/workflows` trỏ cả bốn thư mục test; ba tệp ca dùng `git ls-files` hay `git grep` (đọc mọi tệp theo dõi). Khai thiếu
một tệp một khoá đọc là xanh cũ trên cây mới.

Cần trước khi mở: một phép đo đường đọc tệp của từng khoá (theo dõi lời gọi đọc tệp của tiến trình con, hoặc vi phân:
đổi từng thư mục cấp đầu trong bản sao rồi xem khoá nào đổi kết quả). Ngưỡng mở ô: ≥3 lượt chấm của kit giữa hai mốc mà
lần sửa chỉ chạm thư mục test của một khoá và vẫn chạy lại cả 11 khoá — đếm trên `run-log.jsonl` của hồ sơ kit.

## 2. Bật `feature_loop.suites_after_evals` cho kho kit

Bật thì lượt xanh dài thêm thời gian nhánh eval. Kho kit chưa đo thời gian ấy. Ngưỡng mở ô: ≥2 lượt chấm REJECT của kit
giữa hai mốc mà bộ test chạy trọn sau khi một lệnh eval đã đỏ.
