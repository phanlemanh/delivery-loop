## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Soát git báo «có» cho thư mục thường nằm trong một kho git cha**
  Người dùng thấy gì: Nếu thư mục kho khai cho máy phụ chỉ là một thư mục thường nhưng nằm trong một kho git khác trên máy đó, lúc mở đợt sẽ không có cờ vàng nào. Lỗi chỉ lộ ở lượt nặng đầu tiên.
  Căn cứ: Hiếm gặp và hậu quả nhẹ: đợt vẫn mở, lượt đầu tự chuyển về máy chính như hiện nay, không mất dữ liệu, và chủ kho tự sửa được đường khai.
  file: `plugins/dispatch/scripts/may-phu.mjs`
  severity: low
  Đề xuất: known-limits

- **Câu mới chen vào làm «Nhờ vậy» trong đoạn --nhe gắn sai vế nguyên nhân**
  Người dùng thấy gì: Trong lời dặn cho phiên giám sát ở dạng nối lại nhẹ, một câu «Nhờ vậy» đọc như hệ quả của việc không nhắc câu máy phụ. Hành vi vẫn đúng, chỉ lời giải thích hơi lệch.
  Căn cứ: Chỉ là câu chữ trong lời dặn, không đổi việc phiên làm; không ảnh hưởng người dùng, sửa sau rất rẻ.
  file: `plugins/dispatch/commands/resume.md`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
