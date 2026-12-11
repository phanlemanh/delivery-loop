# Review findings — lenh-gop-khong-chan-vi-do-san (round 5)

## Trong hợp đồng

Không có finding nào map được vào AC.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **E9 tự viết lại cơ chế «đọc bộ test từ CI» của kit và bỏ mất ba chốt của nó: chờ CI ngay trong lượt chấm, tin bộ lọc sha của gh, không thoát sớm khi sha chưa lên PR**
  Người dùng thấy gì: Bước kiểm bộ ca điều phối trong lúc chấm tự chờ kết quả CI theo cách riêng. Khi vòng chạy cùng đợt, nó có thể giữ hàng chờ lâu hơn cần thiết, hoặc chờ đủ 30 phút khi commit chưa được đẩy lên, nên người dùng chờ lâu hơn mà không có lý do.
  Căn cứ: Hậu quả chỉ là chậm hơn và tốn thời gian chờ ở khâu chấm, không làm sai kết quả gộp và không mất dữ liệu; chạy lại được, và sửa sau không đắt.
  file: `_acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh`
  severity: medium
  Đề xuất: known-limits

- **E9 reads the CI result for the PR merge commit, not for the commit it names**
  Người dùng thấy gì: Kết quả kiểm bộ ca điều phối thực ra là của bản gộp thử với nhánh chính, nhưng được in như thể của đúng commit đang chấm. Nếu nhánh chính vừa đổi, màu xanh có thể không phản ánh chính xác commit được giao.
  Căn cứ: Sai lệch chỉ xảy ra khi nhánh chính đổi giữa lúc chạy CI và lúc chấm, và kết quả vẫn đỏ rõ khi CI đỏ; người dùng không mất gì và chấm lại được.
  file: `_acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 6 (đo một cây khác cây đang kiểm): E9 đọc ô «tests · dieu-phoi» của sự kiện pull_request, mà ô ấy chạy trên commit gộp thử với nhánh chính, không phải trên sha đang kiểm**
  Người dùng thấy gì: Màu xanh của bước kiểm bộ ca điều phối là màu của cây đã gộp thử với nhánh chính, không đúng là cây đang được giao. Khi nhánh chính tiến lên giữa chừng, người đọc có thể tin một kết quả hơi khác vật thật.
  Căn cứ: Rủi ro hẹp, chỉ khi nhánh chính đổi trong khoảng ngắn, và kết quả đỏ vẫn hiện đỏ; không mất dữ liệu, người dùng chạy lại được, và đây chỉ là ghi nhận một giới hạn của phép đo.
  file: `_acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh`
  severity: medium
  Đề xuất: known-limits

- **Ca «AC-8 readme» không kiểm được hai điều mà E8 nói là nó kiểm: câu nêu điều kiện tha và câu chỉ cách tắt (r4)**
  Người dùng thấy gì: Nếu ai đó xoá câu hướng dẫn cách tắt tính năng hay câu nêu điều kiện tha khỏi tài liệu, bài kiểm vẫn báo xanh nên không ai hay biết. Tính năng vẫn chạy đúng.
  Căn cứ: Chỉ ảnh hưởng độ chắc của bài kiểm tài liệu, không làm người dùng mất dữ liệu hay gộp sai; tài liệu hiện đủ nội dung và sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hàm xét tha và bước sau CI của xetGop đọc đỉnh nhánh chính hai lần riêng rẽ, nên lần tha có thể dựa trên một đỉnh đã cũ (r4)**
  Người dùng thấy gì: Nếu nhánh chính vừa đổi đúng trong khoảng một giây lúc lệnh gộp đang xét, PR có thể được tha theo thông tin đã cũ và gộp dù ô đỏ do chính PR gây ra.
  Căn cứ: Điều kiện xảy ra rất hẹp, kho sau đó vẫn có lưới CI trên nhánh chính bắt lại; sửa sau rẻ nhưng không cấp bách.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: low
  Đề xuất: known-limits

- **Dòng sự kiện `chuyen` ghi `tha_o` cả khi chuyến không gộp PR đó (cho, chan, rớt, nhanh-chinh-doi, --xet) (r4)**
  Người dùng thấy gì: Sổ sự kiện của chuyến gộp có thể ghi một PR là đã được tha dù chuyến đó không gộp PR ấy, nên người đối chiếu về sau thấy vài lần tha không có thật.
  Căn cứ: Chỉ làm số đếm trong sổ lệch lên, không gộp sai và không mất dữ liệu; người đối chiếu có thể nhận ra qua các dòng khác, sửa sau rẻ.
  file: `plugins/dispatch/scripts/chuyen-gop.mjs`
  severity: low
  Đề xuất: known-limits

- **doc-ci-dieu-phoi.sh nuốt lỗi gh, chờ 30 phút rồi báo sai nguyên nhân (r4 · tệp đã đổi)**
  Người dùng thấy gì: Khi công cụ GitHub bị lỗi lúc chấm nghiệm thu, phiên chấm chờ tới 30 phút rồi mới báo, và báo sai nguyên nhân, tốn thời gian máy.
  Căn cứ: Chỉ tốn thời gian chờ ở khâu chấm nội bộ, không ảnh hưởng người dùng cuối; thử lại được và chi phí sửa không đáng so với hậu quả.
  file: `_acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 5 — AC-5 khong-tha tuyên «cùng bốn lối» mà chỉ chạy MỘT lối (r4)**
  Người dùng thấy gì: Việc lần không tha thì sổ sự kiện không mang trường mới chỉ được kiểm ở một trong ba đường gộp, hai đường còn lại không có bài kiểm canh giữ nếu sau này bị sửa hỏng.
  Căn cứ: Hiện chưa thấy hành vi sai, rủi ro chỉ nằm ở tương lai và lệch sổ có thể phát hiện qua đếm; bổ sung bài kiểm sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — ma trận AC-2/AC-3/AC-4/AC-8 tuyên «số hàng kiểm = N» mà không ca nào ghim số hàng (r4)**
  Người dùng thấy gì: Nếu ai đó lỡ xoá bớt một tình huống khỏi các bảng kiểm, bài kiểm vẫn xanh nên sự thiếu hụt không bị phát hiện.
  Căn cứ: Không ảnh hưởng người dùng hiện tại, chỉ làm lưới an toàn của bài kiểm lỏng đi theo thời gian; sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 — AC-8 readme dùng các chuỗi vốn có sẵn ở README bản trước làm thước cho «cách tắt» và «cách đếm» (r4)**
  Người dùng thấy gì: Tài liệu hướng dẫn tắt và đếm lần tha có thể bị xoá mà bài kiểm vẫn báo xanh, nên người dùng có thể mất hướng dẫn mà không ai hay.
  Căn cứ: Chỉ ảnh hưởng độ tin của bài kiểm tài liệu, tài liệu hiện vẫn đủ, người dùng không mất dữ liệu; sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 — AC-4 hứa «đối số gh run list bằng đúng bản gói gốc vòng», nhưng so với một hằng viết tay (r4)**
  Người dùng thấy gì: Lối gộp nhanh có thể lặng lẽ đổi cách hỏi GitHub so với bản trước mà bài kiểm không báo, nếu người sửa cập nhật luôn giá trị so sánh.
  Căn cứ: Hiện hành vi đúng và không ảnh hưởng người dùng; rủi ro chỉ xuất hiện khi có thay đổi sau này, sửa rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 — AC-8 khuon-mau chỉ có khẳng định âm, không kiểm «phân tích được» như evals hứa (r4)**
  Người dùng thấy gì: Nếu tệp khuôn cấu hình mẫu bị hỏng hoặc rỗng, bài kiểm vẫn xanh, nên kho mới có thể nhận một khuôn hỏng mà không được cảnh báo.
  Căn cứ: Khuôn hiện đúng, lỗi chỉ xảy ra nếu ai đó làm hỏng sau này và sẽ lộ ngay khi kho dùng thử; sửa rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
