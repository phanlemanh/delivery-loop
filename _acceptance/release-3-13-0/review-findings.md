# Review findings: release-3-13-0 (round 1)

## Trong hợp đồng

Không có.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Hình dạng 3 (assert chuỗi có mặt thay cho quan hệ) — TD-2 chỉ kiểm khuôn 64 ký tự hex của băm ở kho trên trần, không kiểm băm đúng**
  Người dùng thấy gì: Bài kiểm chưa chứng minh được rằng ở kho rất lớn, dấu vân tay của các tệp được chấm tính đủ mọi tệp. Nếu sau này việc đọc danh sách bị cắt cụt mà không báo lỗi, bài kiểm vẫn xanh và một thay đổi ở tệp có thể không được nhận ra.
  Căn cứ: Đây là chỗ hở của bài kiểm chứ chưa phải lỗi người dùng đang gặp, không lộ hay mất dữ liệu, và bổ sung sau này không tốn nhiều.
  file: `tests/workflows/tran-doc-danh-sach.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét LỚP nhưng chỉ có điểm-case) — TD-4 miễn trừ theo cả TỆP và dùng danh sách lệnh con đóng, nên lời gọi mới thiếu trần vẫn xanh**
  Người dùng thấy gì: Lưới canh để lỗi kho lớn không quay lại còn hở: một chỗ đọc mới viết sau này, nằm trong phần được miễn hoặc thuộc loại lệnh lưới không nhìn tới, vẫn qua được kiểm tra. Khi đó người dùng kho lớn có thể lại gặp lệnh dừng giữa chừng.
  Căn cứ: Bản phát hành này chưa thấy chỗ nào đang lỗi vì khe hở ấy, không lộ hay mất dữ liệu, và siết lưới là việc của bộ đo, có thể ghi hạn chế rồi làm khi thật sự vấp.
  file: `tests/workflows/tran-doc-danh-sach.test.mjs`
  severity: medium
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
