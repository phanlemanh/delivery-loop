# Hình tại điểm quyết định — gio-gop-ca-dot

| Điểm | Đếm | Hình |
|---|---|---|
| Mỗi việc đang đứng nêu điều đang chờ (mã GG3) | cần hình: ba chỗ hỏi nối tiếp, năm kết quả | `mot-viec-thanh-mot-dong` |
| Thấy cả việc không nằm trong sổ của máy này (mã GG2) | dưới ngưỡng: một bước thêm vào đầu hình trên | dùng chung hình trên |
| Dòng «Việc kế» (mã GG4) | dưới ngưỡng: một dòng chữ | — |
| Dòng «Máy» (mã GG5) | dưới ngưỡng: một chỗ rẽ | — |
| Lệnh in sẵn khối và dòng đếm | dưới ngưỡng: một bước | — |
| Ngưỡng nghiệm thu | dưới ngưỡng: một phép so, ba mức | — |
| Ngày của mốc phát hành | dưới ngưỡng: một ngày | — |
| Bỏ khoá tắt | dưới ngưỡng: một chỗ rẽ | — |

## Đề bài `mot-viec-thanh-mot-dong`

- Loại hình: sơ đồ luồng quyết định, trên xuống; mỗi nút một câu ngắn, mỗi kết quả là đúng chữ chủ kho sẽ đọc.
- Nút đầu: «Một việc chưa gộp — trong sổ của đợt, hay trên PR đang mở ở nơi khác».
- Hỏi 1 «Việc đang chạy?»: có → hỏi 2 «Giám sát đã điền giờ?»: có → «gộp khoảng 06:30, muộn là 19:30»; chưa → «chưa ước».
- Hỏi 1: không → hỏi 3 «Biết việc đang chờ gì?»: còn điều chưa xong → «chờ bạn ký, từ 11:05»; mọi điều đã xong → «đã xong từ 10:20, chưa chạy»; không biết → «chưa rõ vì sao, từ 08:20» → ô nối «Lần giám sát thức kế tiếp, máy nhắc khai đúng việc này».
- Ghi chú nhỏ: «Kẹt ở hộp xin quyền, chờ duyệt hay chờ ký thì là đang đứng, dù phiên vừa có động tĩnh». AC liên quan: AC-1, AC-2, AC-3, AC-4, AC-5.
