# Hình tại điểm quyết định — viec-cho-bao-dung

| Điểm | Đếm | Hình |
|---|---|---|
| Thêm luật gọi giám sát khi đợt đứng thật (Hỏi-1) | cần hình: ba điều kiện nối tiếp, mỗi điều rẽ hai nhánh | `goi-khi-dot-dung` |

## Đề bài `goi-khi-dot-dung`

- Loại hình: sơ đồ luồng quyết định, trên xuống; mỗi nút một câu ngắn.
- Nút hỏi nối tiếp: «Máy tự báo nặng?» → «Có đơn nặng nằm chờ?» → «Không lượt nặng nào đang chạy?» → «Đủ cả ba suốt 20 phút?» → kết «Gọi giám sát một lần, kèm lý do».
- Nhánh «không» ở mọi nút hỏi đi về một ô chung «Không gọi, đồng hồ về không»; riêng nút cuối: «chưa đủ» → «Chờ tiếp, chưa gọi».
- Ghi chú cạnh nút ba: «đợt khác đang dùng máy cũng tính là đang chạy». Dưới ô gọi: «Diễn lại sổ mười đợt cũ: gọi 4 lần, cả 4 đúng».
- AC liên quan: AC-2 (nhánh gọi), AC-3 (nhánh không gọi).
