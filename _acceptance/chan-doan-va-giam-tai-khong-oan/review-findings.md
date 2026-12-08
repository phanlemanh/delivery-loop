# Review findings: chan-doan-va-giam-tai-khong-oan (round 2)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

(không có mục mới ở round này; hai mục carried từ round 1 do máy chèn sau)

- **Câu «can-nguoi không có tệp trả lời» trái với đường trả lời đang có: giám sát trả lời bằng XONG, máy ghi tra-loi/<mã>.json (r1)**
  Người dùng thấy gì: Khi chủ kho trả lời một yêu cầu cần-người qua giám sát, thợ đã được dặn không đọc tệp trả lời nên có thể không bao giờ nhận được câu trả lời và đứng chờ vô ích.
  Căn cứ: Hậu quả vừa phải: dãy có thể kẹt chờ mà không biết đã được trả lời, nhưng không mất dữ liệu và chủ kho nhắc lại hoặc mở lại phiên là gỡ được; sửa đòi hỏi quyết lại cách trả lời nên cần một vòng riêng.
  file: `plugins/dispatch/scripts/yeu-cau.mjs`
  severity: medium
  Đề xuất: new-contract

- **Khoá cấu hình mới suc_khoe.ap_luc_can_so_do không được kiemCauHinh kiểm, khác mẫu của mọi khoá suc_khoe khác (r1 · tệp đã đổi)**
  Người dùng thấy gì: Nếu chủ kho gõ nhầm giá trị của khoá bật chế độ bác cờ áp lực (ví dụ viết chữ thay vì true), tính năng tắt im lặng và không có thông báo nào cho biết.
  Căn cứ: Hậu quả nhẹ: chỉ là tính năng không bật, hành vi quay về như cũ, không mất dữ liệu; chủ kho tự sửa dòng cấu hình là xong và hợp đồng đã khai giới hạn này.
  file: `plugins/dispatch/scripts/suc-khoe.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
