## Trong hợp đồng

Không có finding.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Các ca «-do» vẫn xanh khi bản sao bị tiêm ném lỗi ở mọi nhịp: thông điệp ghim cũng xuất hiện khi kịch bản không chạy (r2)**
  Người dùng thấy gì: Một số bài kiểm tự động kiểu «cố tình phá thử» có thể báo xanh dù bản bị phá hỏng vì lý do khác chứ không đúng lỗi định bắt. Tính năng khoá chấm cho người dùng vẫn chạy đúng, chỉ là lưới an toàn của chúng ta kém chắc hơn mức đã nghĩ.
  Căn cứ: Không ảnh hưởng trực tiếp đến người dùng hay làm mất dữ liệu, chỉ làm lưới kiểm lỏng hơn; có thể sửa sau với chi phí thấp nên ghi lại là hạn chế đã biết rồi phát hành.
  file: `tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (ma trận không phủ hết trục cần đo): AC-3 cung-gio chạy hai thứ tự theo nhãn A/B, còn trục mà lời hứa nói tới thì do mkdtemp chọn ngẫu nhiên, nên luật phá hoà chỉ được đo khi may (r2)**
  Người dùng thấy gì: Khi hai đợt xin cùng một giờ, bài kiểm tự động đôi khi không thử đúng cả hai thứ tự chạy, nên một lỗi kiểu «ai chạy trước thì thắng» có thể lọt qua mà không bị báo. Trên thực tế, tính năng vẫn hoạt động đúng ở các ca đã thử.
  Căn cứ: Chỉ ảnh hưởng độ tin cậy của bài kiểm ở tình huống hiếm là hai đợt trùng giờ xin; nếu có lỗi thì hậu quả là chờ lệch một lượt, không mất dữ liệu và người dùng tự thử lại được.
  file: `tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Dấu chờ cũ còn sót làm mất dòng «cho-may» của quãng chờ mới sau khi bộ phát lịch khởi động lại (r1)**
  Người dùng thấy gì: Nếu bộ phát lịch của một đợt đang chờ bị dừng hoặc chết rồi chạy lại, quãng chờ mới có thể không có dòng báo bắt đầu chờ. Số đo thời gian chờ khi đó bị tính dài hơn thực tế, gồm cả lúc bộ phát lịch nằm chết. Việc nhường khoá vẫn đúng, chỉ có con số chờ bị lệch.
  Căn cứ: Hậu quả nhẹ: chỉ làm lệch một con số đo thời gian chờ ở một tình huống hiếm, không mất dữ liệu và không làm sai việc nhường khoá. Người dùng đọc số chờ thấy lớn bất thường thì tự đối chiếu được, sửa sau cũng không đắt hơn.
  file: `plugins/dispatch/scripts/may.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 — kiểm chuỗi có mặt trong khi lời hứa là quan hệ: phien/slug của dòng cho-may chỉ được kiểm là có giá trị, không so với đơn (r1)**
  Người dùng thấy gì: Bài kiểm tự động mới chỉ chắc là dòng báo chờ có ghi tên đợt và tên kho, chưa chắc là đúng đơn đang nhường. Nếu sau này có lỗi ghi nhầm đơn thì bài kiểm vẫn báo xanh, và người xem sổ có thể đọc sai đơn nào đang chờ.
  Căn cứ: Hậu quả nhẹ: hiện chưa có lỗi thật nào, chỉ là bài kiểm chưa đủ chặt. Người dùng không bị mất dữ liệu hay chờ thêm, và siết bài kiểm sau này rẻ nên chỉ cần ghi lại là giới hạn đã biết.
  file: `tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).

