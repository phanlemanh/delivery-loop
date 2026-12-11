## Trong hợp đồng

Không có finding nào map được vào AC.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Commit gốc của vòng chỉ ghim bằng SHA rút gọn 9 ký tự, các ca cùng thư mục đều ghim đủ 40 ký tự**
  Người dùng thấy gì: Phép so sánh số cũ với số mới có thể đỏ nhầm trong tương lai nếu kho lớn thêm và hai mã trùng đầu. Khi đó người dùng thấy báo lỗi mà thước ký → gộp vẫn đúng.
  Căn cứ: Hậu quả nhẹ và chỉ có thể xảy ra về sau: không mất dữ liệu, chỉ đỏ nhầm khi chạy kiểm tra, người dùng chạy lại hoặc ghim đủ mã là qua, và sửa rất rẻ.
  file: `tests/dieu-phoi/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (assert «chuỗi có mặt» thay cho quan hệ trước/sau): bước tiêm khai «chuỗi gốc vắng sau khi tiêm» nhưng chỉ kiểm `sau.includes(moi)`, và với hai trong năm nhát tiêm phép kiểm này luôn đúng**
  Người dùng thấy gì: Người đọc hồ sơ có thể tin rằng bước phá thử xác nhận chuỗi gốc đã biến mất, trong khi thực tế nó chỉ xác nhận tệp đã đổi. Số do thước ký → gộp báo ra không bị ảnh hưởng.
  Căn cứ: Hậu quả nhẹ: các ca đỏ vẫn bắt đúng lỗi nên người dùng không nhận số sai, chỉ có một lời hứa trong hồ sơ rộng hơn phép kiểm thật, và có thể ghi thành giới hạn đã biết với chi phí gần bằng không.
  file: `tests/dieu-phoi/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
