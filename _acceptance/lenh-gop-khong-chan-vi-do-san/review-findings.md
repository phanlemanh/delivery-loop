# Review findings: lenh-gop-khong-chan-vi-do-san (round 4)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Ca «AC-8 readme» không kiểm được hai điều mà E8 nói là nó kiểm: câu nêu điều kiện tha và câu chỉ cách tắt**
  Người dùng thấy gì: Nếu ai đó xoá câu hướng dẫn cách tắt tính năng hay câu nêu điều kiện tha khỏi tài liệu, bài kiểm vẫn báo xanh nên không ai hay biết. Tính năng vẫn chạy đúng.
  Căn cứ: Chỉ ảnh hưởng độ chắc của bài kiểm tài liệu, không làm người dùng mất dữ liệu hay gộp sai; tài liệu hiện đủ nội dung và sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hàm xét tha và bước sau CI của xetGop đọc đỉnh nhánh chính hai lần riêng rẽ, nên lần tha có thể dựa trên một đỉnh đã cũ**
  Người dùng thấy gì: Nếu nhánh chính vừa đổi đúng trong khoảng một giây lúc lệnh gộp đang xét, PR có thể được tha theo thông tin đã cũ và gộp dù ô đỏ do chính PR gây ra.
  Căn cứ: Điều kiện xảy ra rất hẹp, kho sau đó vẫn có lưới CI trên nhánh chính bắt lại; sửa sau rẻ nhưng không cấp bách.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: low
  Đề xuất: known-limits

- **Dòng sự kiện `chuyen` ghi `tha_o` cả khi chuyến không gộp PR đó (cho, chan, rớt, nhanh-chinh-doi, --xet)**
  Người dùng thấy gì: Sổ sự kiện của chuyến gộp có thể ghi một PR là đã được tha dù chuyến đó không gộp PR ấy, nên người đối chiếu về sau thấy vài lần tha không có thật.
  Căn cứ: Chỉ làm số đếm trong sổ lệch lên, không gộp sai và không mất dữ liệu; người đối chiếu có thể nhận ra qua các dòng khác, sửa sau rẻ.
  file: `plugins/dispatch/scripts/chuyen-gop.mjs`
  severity: low
  Đề xuất: known-limits

- **doc-ci-dieu-phoi.sh nuốt lỗi gh, chờ 30 phút rồi báo sai nguyên nhân**
  Người dùng thấy gì: Khi công cụ GitHub bị lỗi lúc chấm nghiệm thu, phiên chấm chờ tới 30 phút rồi mới báo, và báo sai nguyên nhân, tốn thời gian máy.
  Căn cứ: Chỉ tốn thời gian chờ ở khâu chấm nội bộ, không ảnh hưởng người dùng cuối; thử lại được và chi phí sửa không đáng so với hậu quả.
  file: `_acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 5 — AC-5 khong-tha tuyên «cùng bốn lối» mà chỉ chạy MỘT lối**
  Người dùng thấy gì: Việc lần không tha thì sổ sự kiện không mang trường mới chỉ được kiểm ở một trong ba đường gộp, hai đường còn lại không có bài kiểm canh giữ nếu sau này bị sửa hỏng.
  Căn cứ: Hiện chưa thấy hành vi sai, rủi ro chỉ nằm ở tương lai và lệch sổ có thể phát hiện qua đếm; bổ sung bài kiểm sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — ma trận AC-2/AC-3/AC-4/AC-8 tuyên «số hàng kiểm = N» mà không ca nào ghim số hàng**
  Người dùng thấy gì: Nếu ai đó lỡ xoá bớt một tình huống khỏi các bảng kiểm, bài kiểm vẫn xanh nên sự thiếu hụt không bị phát hiện.
  Căn cứ: Không ảnh hưởng người dùng hiện tại, chỉ làm lưới an toàn của bài kiểm lỏng đi theo thời gian; sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 — AC-8 readme dùng các chuỗi vốn có sẵn ở README bản trước làm thước cho «cách tắt» và «cách đếm»**
  Người dùng thấy gì: Tài liệu hướng dẫn tắt và đếm lần tha có thể bị xoá mà bài kiểm vẫn báo xanh, nên người dùng có thể mất hướng dẫn mà không ai hay.
  Căn cứ: Chỉ ảnh hưởng độ tin của bài kiểm tài liệu, tài liệu hiện vẫn đủ, người dùng không mất dữ liệu; sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 — AC-4 hứa «đối số gh run list bằng đúng bản gói gốc vòng», nhưng so với một hằng viết tay**
  Người dùng thấy gì: Lối gộp nhanh có thể lặng lẽ đổi cách hỏi GitHub so với bản trước mà bài kiểm không báo, nếu người sửa cập nhật luôn giá trị so sánh.
  Căn cứ: Hiện hành vi đúng và không ảnh hưởng người dùng; rủi ro chỉ xuất hiện khi có thay đổi sau này, sửa rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 — AC-8 khuon-mau chỉ có khẳng định âm, không kiểm «phân tích được» như evals hứa**
  Người dùng thấy gì: Nếu tệp khuôn cấu hình mẫu bị hỏng hoặc rỗng, bài kiểm vẫn xanh, nên kho mới có thể nhận một khuôn hỏng mà không được cảnh báo.
  Căn cứ: Khuôn hiện đúng, lỗi chỉ xảy ra nếu ai đó làm hỏng sau này và sẽ lộ ngay khi kho dùng thử; sửa rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
