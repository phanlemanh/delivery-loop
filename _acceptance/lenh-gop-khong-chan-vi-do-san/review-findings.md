# Review findings: lenh-gop-khong-chan-vi-do-san

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Hình dạng 3 — assert «chuỗi có mặt» cho lời hứa quan hệ: ca AC-8 readme đo «cách tắt» và «cách đếm dòng sự kiện» bằng hai chuỗi README đã có từ trước vòng**
  Người dùng thấy gì: Phép kiểm tài liệu hướng dẫn có thể vẫn báo xanh dù người viết lỡ xoá câu hướng dẫn cách tắt tính năng hay cách đếm số lần tha. Người dùng khi đó có thể đọc hướng dẫn thiếu mà không ai báo.
  Căn cứ: Chỉ làm tài liệu có thể thiếu chữ mà không bị phát hiện, không làm hỏng hay mất dữ liệu của người dùng; người đọc tự hỏi lại được và sửa chữ rất rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — tuyên bố cả lớp mà chỉ đo một điểm: ca AC-5 khong-tha chỉ chạy một lối vào, trên bảng không «xanh trọn»**
  Người dùng thấy gì: Khi một lần gộp không có gì phải tha, sổ sự kiện vẫn nên giống hệt trước đây, nhưng phép kiểm mới chỉ soi một đường vào. Hai đường còn lại có thể ghi thêm thông tin lạ vào sổ mà không ai biết.
  Căn cứ: Hậu quả nhẹ: nhiều nhất là sổ sự kiện có thêm trường thừa ở một đường ít đi, không chặn hay làm hỏng việc gộp, và phát hiện rồi sửa sau không tốn kém.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — ma trận ghi «số hàng kiểm = N» mà ca không đếm hàng (AC-2, AC-3, AC-4, AC-8)**
  Người dùng thấy gì: Ai đó có thể lặng lẽ bớt một tình huống kiểm tra khỏi bộ thử mà bộ thử vẫn xanh. Người dùng tính năng gộp không thấy khác biệt gì ngay, chỉ là độ chắc của bộ thử giảm dần.
  Căn cứ: Không ảnh hưởng trực tiếp đến người dùng, chỉ làm bộ thử kém chặt nếu về sau bị bớt hàng; đếm lại bằng tay được và chi phí sửa không đáng so với hậu quả.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 5 — chiều đỏ của AC-8 tuyên cho hai khoá mà đột biến chỉ gỡ phép kiểm của một khoá**
  Người dùng thấy gì: Nếu ai đó vô tình gỡ phần kiểm tra giá trị sai của khoá khai danh sách luồng lưới, bộ thử có thể không báo. Khi đó người cấu hình sai danh sách có thể không được cảnh báo ngay.
  Căn cứ: Chỉ là cấu hình sai không bị chặn sớm ở một khoá, người dùng thấy ngay khi chạy và sửa lại tệp cấu hình dễ dàng; không mất dữ liệu.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
