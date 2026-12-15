# Hạt giống — chạy thử nguyên văn từng lệnh eval trước lượt chấm

Gốc: `_acceptance/eval-chay-dung-moi-truong/` — Hỏi-2 ở sổ S1 và mục «Out of scope» của `contract.md` (bước chạy thử
nguyên văn từng `cmd` trước lượt). Ca thật: `onehub-inventory/_acceptance/nhap-tep-khi-may-chu-loi/` (ca 11a lượt 6).

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng dưới, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Ca 11a lượt 6: lượt chấm chạy một eval cần cơ sở dữ liệu Postgres cục bộ trong khi lane ấy chưa dựng, nên lượt ra
`BLOCKED` — tốn trọn một lượt chấm để biết một điều mà một lần chạy thử lệnh ấy (vài giây) đã nói được trước khi lượt
bắt đầu. Vòng `eval-chay-dung-moi-truong` không gom ca này: nó sửa môi trường của lệnh (biến gán rỗng, thứ tự chạy riêng,
lối đăng nhập thử), không sửa việc lane của kho chưa dựng.

## 2. Hướng nghĩ (chưa phải quyết)

`s4-args` (hay một bước máy ngay trước lượt) chạy nguyên văn từng `cmd` của eval máy với trần ngắn và chỉ đọc mã thoát
127 / lỗi kết nối; lệnh không vào được chỗ đứng hay thiếu dịch vụ thì dừng có tên trước khi giao cho tác tử. Lối khác:
để `lan_db` của kho tự kiểm lane của nó. Lối đầu thêm giờ máy cho MỌI lượt của mọi kho để bắt một ca thuộc việc của kho
— trái thứ tự chọn nghiệm «sửa đúng tầng (vật của kho tự lo) trước».

## 3. Ngưỡng mở lại

≥1 ca nữa một lượt chấm ra `BLOCKED` vì lane của kho chưa dựng (dịch vụ cục bộ, cơ sở dữ liệu) sau khi vòng
`eval-chay-dung-moi-truong` gộp vào nhánh chính.

## 4. Giá nếu để nguyên

Mỗi lần gặp: một lượt chấm `BLOCKED` (giờ máy của một lượt, không lượt gọi người nào thêm — lượt chấm lại sau khi kho dựng
lane); phán quyết không sai, chỉ chậm.
