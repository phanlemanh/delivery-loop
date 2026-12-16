# Hạt giống — bộ dò điểm rẽ nhánh nhận dạng chữ, mỗi lần vá lại đẻ ca biên mới

**Ngày:** 2026-12-16 · **Gốc:** `_acceptance/co-diem-re-nhanh-doc-vai/` — dòng sổ `d-20261215T091030Z-22` (S4-r2),
`d-20261215T070146Z-7` (S1) và mục trong hợp đồng AC-3 ký kèm giới hạn ở Cổng Bằng chứng 15/12 · **Trạng thái:** SỔ,
không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

## 1. Người dùng gặp gì

Cờ «tệp lệnh tự tính điểm rẽ nhánh» trên thẻ vẫn báo oan ở vài kiểu viết. Nó cũng bỏ sót vài kiểu khác. Chủ kho đọc một
dòng vàng mà không biết nó đúng hay oan.

## 2. Vì sao

Bộ dò (vòng co-diem-re-nhanh-doc-vai) đọc vai của chữ bằng luật nhận dạng trên từng dòng: bỏ chú thích, nhận hình lời
gọi, theo hàm nhập cùng thư mục. Ba lượt chấm của vòng ấy cho thấy mỗi lần vá một kiểu chữ lại lộ kiểu khác:

- Lượt 1: đếm ngoặc trong biểu thức chính quy và chuỗi nhiều dòng; chữ `git merge-base` trong thông điệp.
- Lượt 2: lệnh ghép chuỗi, tiền tố biến môi trường, thông điệp mở đầu bằng `git merge-base`.
- Lượt 3 (ký kèm giới hạn): một hàm mũi tên một dòng không dấu chấm phẩy giữ quyền chủ trên mọi dòng cấp module sau nó.

So thư viện lượt 1 với lượt 2 trên 3 736 tệp lệnh thật ở 25 kho trên máy: cờ trùng nhau ở mọi tệp. Các ca biên mới chưa
gặp ở ca thật nào. Ngoài ra, 483 trên 660 cờ còn lại ở hồ sơ đã ký của kho kit đến từ MỘT tệp chạy chung
(`tests/plugins/run-tests.sh`), vì bộ dò không chọn được ca trong tệp.

## 3. Hướng nghĩ (chưa phải quyết)

Thay luật nhận dạng chữ bằng một bộ tách từ thật cho hai ngôn ngữ tệp lệnh đang gặp (shell, JavaScript), hoặc bằng lời
khai tường minh của eval. Lời khai thì chạm hạt giống «đưa mốc so cho lệnh»
(`docs/plans/2026-11-28-hat-giong-dua-moc-so-cho-lenh.md`), vốn đã giữ phần ca so tương đối. Cần đo giá: một bộ tách từ
là vật mới cần chiều đỏ riêng (luật (a): bộ đo một tầng).

## 4. Ngưỡng mở lại

≥1 cờ báo oan hay bỏ sót ở ca thật của một kho tiêu thụ thuộc các kiểu ở mục 2, hoặc cờ của tệp chạy chung làm một người
ký hỏi lại.

## 5. Giá nếu để nguyên

Cờ là cảnh báo, không chặn. Giá là chữ nhiễu trên thẻ và một phần chủ kho không tin dòng vàng.
