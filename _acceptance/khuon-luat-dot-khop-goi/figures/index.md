# Hình tại điểm quyết định — Cổng Phạm vi của khuon-luat-dot-khop-goi

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 — vòng sửa kit này có là ngoại lệ của luật chiều rộng (b) không | dưới ngưỡng: 0 bước nối tiếp, 2 nhánh (xác nhận · không xác nhận) không có nhánh con | không vẽ — hai nhánh nêu đủ trong một câu trên thẻ |
| Bảng lối gộp gồm cả `--theo-loi` và `--xet` (dòng sổ chờ đóng dấu) | dưới ngưỡng: 0 bước, 1 nhánh | không vẽ — bảng năm hàng ở design doc §2a đã là hình |
| Đoạn dặn ba bước | 3 bước nối tiếp, 1 nhánh rẽ (làm ngược) | cần hình: `ba-buoc-bat-khoa` |

## Đề bài hình `ba-buoc-bat-khoa`

- Loại: sơ đồ luồng (flowchart) nằm ngang, ba nút nối tiếp cộng một nhánh cảnh báo.
- Nút 1 «Nâng lõi của đợt» (dừng bộ phát lịch, chạy lại lệnh `chay` bằng gói mới) → nút 2 «Mở lại mọi phiên dãy, dựng lại lịch 30 phút trên gói mới» (dãy đang dở lượt chấm: chờ lượt xong) → nút 3 «Thêm khoá của bản mới vào cấu hình đợt».
- Nhánh cảnh báo từ «Thêm khoá trước khi nâng lõi»: «Lõi cũ gặp khoá lạ — nhịp không cấp lượt cho tới khi khoá được gỡ».
- Nhãn phụ ở nút 2: «lời dặn — gói chưa tự kiểm được phiên nào còn chạy gói cũ».
- Tiêu chí liên quan: AC-4. Nguồn chữ: design doc §2c.
