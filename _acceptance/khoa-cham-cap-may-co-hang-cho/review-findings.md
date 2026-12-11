# Review findings — khoa-cham-cap-may-co-hang-cho (round 1)

## Trong hợp đồng

Không có finding nào map được vào AC.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Dấu chờ cũ còn sót làm mất dòng «cho-may» của quãng chờ mới sau khi bộ phát lịch khởi động lại**
  Người dùng thấy gì: Nếu bộ phát lịch của một đợt đang chờ bị dừng hoặc chết rồi chạy lại, quãng chờ mới có thể không có dòng báo bắt đầu chờ. Số đo thời gian chờ khi đó bị tính dài hơn thực tế, gồm cả lúc bộ phát lịch nằm chết. Việc nhường khoá vẫn đúng, chỉ có con số chờ bị lệch.
  Căn cứ: Hậu quả nhẹ: chỉ làm lệch một con số đo thời gian chờ ở một tình huống hiếm, không mất dữ liệu và không làm sai việc nhường khoá. Người dùng đọc số chờ thấy lớn bất thường thì tự đối chiếu được, sửa sau cũng không đắt hơn.
  file: `plugins/dispatch/scripts/may.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 — kiểm chuỗi có mặt trong khi lời hứa là quan hệ: phien/slug của dòng cho-may chỉ được kiểm là có giá trị, không so với đơn**
  Người dùng thấy gì: Bài kiểm tự động mới chỉ chắc là dòng báo chờ có ghi tên đợt và tên kho, chưa chắc là đúng đơn đang nhường. Nếu sau này có lỗi ghi nhầm đơn thì bài kiểm vẫn báo xanh, và người xem sổ có thể đọc sai đơn nào đang chờ.
  Căn cứ: Hậu quả nhẹ: hiện chưa có lỗi thật nào, chỉ là bài kiểm chưa đủ chặt. Người dùng không bị mất dữ liệu hay chờ thêm, và siết bài kiểm sau này rẻ nên chỉ cần ghi lại là giới hạn đã biết.
  file: `tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).

