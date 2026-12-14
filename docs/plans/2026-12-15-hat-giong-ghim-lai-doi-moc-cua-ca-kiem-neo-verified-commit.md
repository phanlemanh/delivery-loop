# Hạt giống — ghim lại dời mốc của ca kiểm neo vào verified_commit

Gốc: `_acceptance/luoi-sau-chu-ky-chan-oan/` — mục Ngoài-4 ở Cổng Bằng chứng 15/12 (người ký chọn «mở hợp đồng mới»).
Ca liên quan: MT-3 trong `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`.

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng dưới, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Một ca kiểm của hồ sơ đã ký neo vào `verified_commit` của chính hồ sơ ấy. Khi một vòng khác sửa lưới trước-gộp rồi ghim
lại hồ sơ đó, `verified_commit` nhảy lên một commit đã mang sẵn thay đổi của vòng kia, nên ca kiểm so vật với chính nó
và đỏ — CI đỏ dù hồ sơ không hỏng. Vòng `luoi-sau-chu-ky-chan-oan` gặp đúng ca này ở lượt chấm 1, và đã gỡ tại chỗ bằng
cách neo MT-3 vào dòng tổng kết lượt chấm cuối thay vì `verified_commit`. Hiện CI xanh; lớp lỗi thì còn: mọi ca kiểm
khác neo vào `verified_commit` của hồ sơ đã ký đều có thể đỏ theo cùng cách sau một lần ghim lại.

## 2. Hướng nghĩ (chưa phải quyết)

Hoặc làn ghim lại giữ một mốc «lượt chấm gốc» riêng không bị dời, để ca kiểm neo vào đó; hoặc quét các ca kiểm đang
neo vào `verified_commit` và đổi neo như MT-3. Lối đầu đúng tầng hơn (bất biến do máy giữ), nhưng chạm khuôn dòng
ghim lại mà mọi bên đọc dùng chung.

## 3. Ngưỡng mở lại

≥1 lần nữa CI đỏ ở một ca kiểm của hồ sơ đã ký ngay sau khi hồ sơ ấy được ghim lại, mà vật của hồ sơ không đổi.

## 4. Giá nếu để nguyên

Một lượt CI đỏ giả mỗi lần gặp, chặn gộp tới khi sửa neo của ca đó; không mất dữ liệu, phán quyết của hồ sơ không đổi.
