# Review findings: bo-test-im-truoc-ho-so-cua-vong

## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **The new filter reads contract status with its own regex instead of the shared frontmatterField, and silently disagrees with it**
  Người dùng thấy gì: Nếu một hồ sơ có phần đầu viết lệch chuẩn một chút (dòng trống đầu, khoảng trắng thừa, trạng thái bọc nháy), bộ lọc không nhận ra trạng thái và lặng lẽ quét lại báo cáo cũ. Lỗi cũ có thể quay lại mà không báo gì. Hiện chưa hồ sơ thật nào viết như vậy.
  Căn cứ: Hậu quả nhẹ vì chưa hồ sơ thật nào dính. Nếu xảy ra, chỉ là một lượt chấm đỏ oan, không mất dữ liệu, chạy lại hoặc sửa hồ sơ là gỡ được. Sửa sau rẻ hơn nhiều so với việc mở rộng vòng này.
  file: `tests/scripts/mirror-sync-grandfather.mjs`
  severity: medium
  Đề xuất: known-limits

- **The file header still describes a named-only allowlist, but recheckCorpus now also skips reports by status rule**
  Người dùng thấy gì: Lời mô tả ở đầu tệp vẫn nói chỉ che hồ sơ có tên, trong khi thực tế còn bỏ qua cả hồ sơ chưa chấm xong theo trạng thái. Người đọc sau có thể hiểu sai phạm vi che và tưởng hồ sơ mới đỏ nào cũng bị bắt.
  Căn cứ: Chỉ gây hiểu nhầm cho người bảo trì, không đổi kết quả chạy và không ảnh hưởng người dùng cuối. Sửa lúc nào cũng rẻ, nên ghi lại là đủ.
  file: `tests/scripts/mirror-sync-grandfather.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
