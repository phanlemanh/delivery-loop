# Review findings: release-3-13-0 (round 2)

## Trong hợp đồng

Không có.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Hình dạng 3 (assert chuỗi có mặt thay cho quan hệ): TD-2 chỉ kiểm băm ở kho trên trần có khuôn 64 ký tự hex, không kiểm băm có tính đủ tệp**
  Người dùng thấy gì: Bài kiểm cho kho rất lớn chỉ xác nhận có sinh ra dấu vân tay nội dung, không xác nhận dấu đó tính đủ mọi tệp. Nếu sau này danh sách tệp bị cắt cụt, người dùng có thể nhận kết quả chấm cũ được dùng lại dù tệp đã đổi mà bài kiểm vẫn xanh.
  Căn cứ: Đây là chỗ hở của lưới kiểm cho thay đổi về sau, chưa phải lỗi người dùng đang gặp, nên ghi lại là đủ để vẫn giao bản này.
  file: `tests/workflows/tran-doc-danh-sach.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét LỚP nhưng chỉ có điểm-case): TD-4 miễn trừ theo cả TỆP và lọc bằng danh sách lệnh con đóng, nên lời gọi mới thiếu trần vẫn xanh**
  Người dùng thấy gì: Lưới canh lỗi kho lớn không bắt được mọi chỗ mới thêm về sau, ví dụ thêm vào tệp đang được miễn hoặc dùng một loại lệnh lưới chưa biết. Khi đó người dùng kho lớn có thể lại gặp lệnh dừng giữa chừng mà không được báo trước lúc phát hành.
  Căn cứ: Hiện không ai bị hỏng vì điểm này, nó chỉ làm yếu khả năng ngăn lỗi tái diễn, và nếu tái diễn thì lỗi thường hiện ra bằng việc lệnh dừng và vá được rẻ.
  file: `tests/workflows/tran-doc-danh-sach.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (assert chuỗi có mặt thay cho quan hệ) — TD-2 chỉ kiểm khuôn 64 ký tự hex của băm ở kho trên trần, không kiểm băm đúng (r1)**
  Người dùng thấy gì: Bài kiểm chưa chứng minh được rằng ở kho rất lớn, dấu vân tay của các tệp được chấm tính đủ mọi tệp. Nếu sau này việc đọc danh sách bị cắt cụt mà không báo lỗi, bài kiểm vẫn xanh và một thay đổi ở tệp có thể không được nhận ra.
  Căn cứ: Đây là chỗ hở của bài kiểm chứ chưa phải lỗi người dùng đang gặp, không lộ hay mất dữ liệu, và bổ sung sau này không tốn nhiều.
  file: `tests/workflows/tran-doc-danh-sach.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét LỚP nhưng chỉ có điểm-case) — TD-4 miễn trừ theo cả TỆP và dùng danh sách lệnh con đóng, nên lời gọi mới thiếu trần vẫn xanh (r1)**
  Người dùng thấy gì: Lưới canh để lỗi kho lớn không quay lại còn hở: một chỗ đọc mới viết sau này, nằm trong phần được miễn hoặc thuộc loại lệnh lưới không nhìn tới, vẫn qua được kiểm tra. Khi đó người dùng kho lớn có thể lại gặp lệnh dừng giữa chừng.
  Căn cứ: Bản phát hành này chưa thấy chỗ nào đang lỗi vì khe hở ấy, không lộ hay mất dữ liệu, và siết lưới là việc của bộ đo, có thể ghi hạn chế rồi làm khi thật sự vấp.
  file: `tests/workflows/tran-doc-danh-sach.test.mjs`
  severity: medium
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
