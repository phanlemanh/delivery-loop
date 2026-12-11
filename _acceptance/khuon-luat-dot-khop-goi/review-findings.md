## Trong hợp đồng

Không có finding nào map được vào AC.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Bước 1 của đoạn ba bước không nói chạy `chay` từ gói đang cài; chạy từ `loi/` của đợt như mọi lệnh khác trong LUAT.md thì lõi không được nâng**
  Người dùng thấy gì: Người giám sát đọc luật có thể chạy lệnh nâng lõi từ chính thư mục lõi của đợt, khi đó lõi cũ không được thay mà vẫn báo như đã xong. Sau đó thêm khoá mới thì đợt kẹt, không cấp lượt và không duyệt yêu cầu nào.
  Căn cứ: Hậu quả nặng với một đợt đang chạy nhưng gỡ được bằng cách chạy lại đúng lệnh, và sửa chỉ là thêm một dòng chữ rõ đường dẫn nên rẻ, hợp với một việc nhỏ riêng.
  file: `plugins/dispatch/scripts/mau/LUAT.md`
  severity: high
  Đề xuất: new-contract

- **Bước 1 của khối ba bước không nói chạy `chay` từ gói đã cài. Phiên chỉ đọc bản luật sẽ gọi bản trong `loi/` của đợt, và lệnh đó im lặng không nâng lõi**
  Người dùng thấy gì: Phiên chỉ đọc bản luật sẽ gọi lệnh nâng lõi từ bản chép trong đợt, lệnh ấy im lặng không nâng gì mà vẫn trông như thành công. Đợt rồi kẹt khi thêm khoá mới.
  Căn cứ: Cùng một lỗ hổng với finding trước: hậu quả nặng nhưng gỡ được bằng chạy lại, sửa rẻ nên nên gộp làm một việc riêng.
  file: `plugins/dispatch/scripts/mau/LUAT.md`
  severity: medium
  Đề xuất: new-contract

- **Hình dạng 3 — assert «chuỗi có mặt» cho lời hứa quan hệ «lệnh thu-tu-gop CHẶN ở kho chưa có bản uỷ quyền»**
  Người dùng thấy gì: Phép kiểm chỉ xác nhận bản luật có nhắc lệnh xếp thứ tự, chưa kiểm câu đó nói đúng chặn hay chạy. Nếu sau này ai sửa câu ấy thành sai thì phép kiểm vẫn xanh.
  Căn cứ: Bản luật hôm nay đúng nên người dùng chưa bị ảnh hưởng, rủi ro chỉ xuất hiện khi có người sửa sai sau này, và vá thước của thước đi ngược luật đóng băng meta-work.
  file: `tests/dieu-phoi/khuon-luat-dot-khop-goi.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 — lời hứa «tập lối bị chặn vì bản uỷ quyền = đúng tập hàng ghi chặn» chỉ được kiểm một chiều theo nhãn, ô mang nhãn khác lọt qua**
  Người dùng thấy gì: Nếu ai đó đổi nhãn trong bảng lối gộp sang một chữ khác ngoài chạy hoặc chặn, phép kiểm vẫn xanh dù bảng đã không còn nói rõ lối nào bị chặn.
  Căn cứ: Chưa gây hại cho người dùng hôm nay vì bảng đang đúng, kẽ hở chỉ lộ khi có người sửa bảng theo cách bất thường, nên ghi lại là đủ.
  file: `tests/dieu-phoi/khuon-luat-dot-khop-goi.test.mjs`
  severity: medium
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
