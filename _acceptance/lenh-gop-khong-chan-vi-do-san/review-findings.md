## Trong hợp đồng

Không có finding nào map được vào AC.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Lệnh gộp xét tha trên một đỉnh nhánh chính nhưng quyết gộp trên một đỉnh khác, lấy lại sau đó**
  Người dùng thấy gì: Hiếm khi, nếu nhánh chính vừa tiến đúng lúc lệnh gộp đang xét, một PR có thể được tha ô đỏ theo trạng thái cũ rồi gộp lên nhánh chính mà ô ấy đã xanh, đưa thêm một ô đỏ vào nhánh chính.
  Căn cứ: Cửa sổ chỉ cỡ một lời gọi mạng, hậu quả là một ô đỏ lọt vào nhánh chính và vẫn lần ra được qua dòng sự kiện, nên chấp nhận và ghi giới hạn là đủ.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (assert chuỗi có mặt thay cho quan hệ): ca AC-8 readme ghim «câu cách tắt» bằng chữ 'false', mà chữ này đã có sẵn ở README bản gốc vòng**
  Người dùng thấy gì: Phép kiểm tài liệu hướng dẫn có thể vẫn báo đạt dù câu hướng dẫn cách tắt tính năng bị xoá, nên người dùng có thể đọc tài liệu thiếu chỉ dẫn tắt mà không ai hay.
  Căn cứ: Chỉ ảnh hưởng độ chặt của kiểm tra tài liệu, không làm mất hay sai dữ liệu, và sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (assert có mặt thay cho quan hệ giá trị): AC-6 chuyen-tha chỉ đòi so_lan_kiem ≥ 1, trong khi E6 hứa lệnh kiểm chạy đúng một lần**
  Người dùng thấy gì: Chuyến gộp có thể chạy lệnh kiểm nhiều lần hơn cần mà phép kiểm không báo, tốn thêm thời gian chờ nhưng kết quả gộp vẫn đúng.
  Căn cứ: Hậu quả tối đa là chậm hơn một chút, không sai kết quả, nên chi phí sửa không đáng.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 2 (đáp án viết tay thay cho rút từ bên viết): AC-4 luoi so lời gọi `gh run list` với một hằng viết tay, không so với lời gọi của bản gói gốc vòng**
  Người dùng thấy gì: Nếu sau này cách lệnh gộp hỏi CI của nhánh chính đổi đi, phép kiểm có thể không phát hiện, khiến kho đang dùng bị đổi hành vi mà không ai báo.
  Căn cứ: Hiện chưa có sai lệch nào, rủi ro chỉ phát sinh khi sửa mã về sau và người dùng tự gỡ được bằng cách chạy lại.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (khẳng định âm một mình): AC-8 khuon-mau chỉ kiểm hai khoá vắng, không có đối chứng dương rằng khuôn đọc được**
  Người dùng thấy gì: Tệp khuôn cấu hình mẫu có thể bị hỏng hay rỗng mà phép kiểm vẫn báo đạt, khiến kho mới dựng từ khuôn gặp lỗi lúc khởi động.
  Căn cứ: Khuôn hiện đúng và lỗi nếu có sẽ lộ ngay lúc dựng kho, người dùng sửa lại dễ dàng.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 (khuôn giả viết tay theo bên đọc): ô StatusContext trong câu trả lời graphql giả không được neo vào mẫu thật**
  Người dùng thấy gì: Nếu GitHub trả loại ô trạng thái cũ theo dạng khác dự kiến, lệnh gộp sẽ thôi tha và trả «chờ CI», người dùng phải gộp tay.
  Căn cứ: Lỗi chỉ làm thôi tha chứ không gộp sai, an toàn, và đã có ngưỡng chụp lại mẫu trong ghi chú của hợp đồng.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Không có.

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
