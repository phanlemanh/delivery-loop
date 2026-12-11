# Review findings: bo-bai-chung-khai-duoc-lenh-dai (round 2)

## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **suite_long_running viết sai dạng (giá trị đơn hay bảng khoá: số phút) bị bỏ qua im lặng; bộ bài dài lại đi đường thường (r1)**
  Người dùng thấy gì: Nếu chủ kho viết khoản khai thời lượng bộ bài theo dạng «tên: số phút» thay vì dạng danh sách, hệ thống lẳng lặng bỏ qua. Bộ bài dài vẫn bị cắt ở 10 phút và lượt chấm bị chặn như trước, không có lời nhắc nào.
  Căn cứ: Hậu quả nhẹ đến vừa: không mất dữ liệu, người dùng tự gỡ được bằng cách viết lại khoản khai đúng dạng danh sách rồi chạy lại. Tuy nhiên lỗi im lặng nên dễ mất công dò tìm, còn sửa sau thì rẻ.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: medium
  Đề xuất: known-limits

- **Assert chuỗi có mặt trong khi lời hứa là QUAN HỆ (hình dạng 3): hàng (iv) của AC-8 không phân biệt được «lấy số lớn nhất» với «dòng sau đè dòng trước» (r1)**
  Người dùng thấy gì: Bài kiểm tra hiện chưa phân biệt được việc hệ thống chọn số phút lớn nhất với việc nó lấy dòng khai sau cùng. Nếu sau này ai đó đổi cách chọn, hai bộ bài khai khác nhau cho cùng một lệnh có thể bị chờ sai thời gian mà bài kiểm tra vẫn báo xanh.
  Căn cứ: Hiện chưa gây hại gì cho người dùng vì chức năng đang chạy đúng; rủi ro chỉ xuất hiện khi có thay đổi sau này, và tình huống hai bộ bài trùng lệnh rất hiếm. Bổ sung ca kiểm tra sau này rẻ.
  file: `tests/workflows/bo-bai-chung-khai-duoc-lenh-dai.test.mjs`
  severity: medium
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
