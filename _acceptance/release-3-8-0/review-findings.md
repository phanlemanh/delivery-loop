## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Đỉnh cửa sổ chỉ được ghim cho nhóm cua-so; ghim-lai, lop-chep, dd-giu, goi-doi vẫn so tới HEAD, nên vẫn còn lối hỏng mà chính bản sửa này nêu tên**
  Người dùng thấy gì: Ở mốc phát hành kế tiếp, vài phép kiểm của hồ sơ này có thể báo đỏ dù bản phát hành này không có lỗi. Người làm mốc đó sẽ phải ghim lại các hồ sơ theo đúng thứ tự mới hết đỏ.
  Căn cứ: Chỉ gây vướng cho người cắt mốc sau, không ảnh hưởng người dùng kit hôm nay, và có cách đi qua đã dùng thành công trong chính vòng này.
  file: `_acceptance/release-3-8-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Dòng `if (tinNhan) luot.dung(...)` sau chayLuot không bao giờ chạy**
  Người dùng thấy gì: Có một đoạn mã dự phòng không bao giờ chạy kèm lời giải thích hơi sai về cách lỗi được chặn. Người dùng không thấy khác biệt nào, chỉ người bảo trì sau này có thể hiểu nhầm.
  Căn cứ: Lỗi chỉ nằm ở chú thích và mã thừa, hành vi người dùng vẫn đúng, nên sửa lúc này tốn công hơn nhiều so với hậu quả.
  file: `plugins/dispatch/scripts/giu-nhip.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 5 (tuyên quét LỚP nhưng chỉ có điểm-case): nhóm ghim-lai / E7 kiểm một danh sách đóng viết tay, không rút lại tập 'mọi hồ sơ bị số mới làm cũ'**
  Người dùng thấy gì: Nếu có một hồ sơ cũ bị bỏ sót khi lập danh sách ghim lại, phép kiểm vẫn báo xanh. Người dùng có thể tưởng mọi bằng chứng đã được làm mới trong khi vẫn còn sót một hồ sơ.
  Căn cứ: Rủi ro là báo xanh nhầm cho một hồ sơ sót, nhưng danh sách đã được đo hai điểm ở S3 và người dùng có thể ghim lại hồ sơ sót ở mốc sau, nên nên ghi là giới hạn đã biết.
  file: `_acceptance/release-3-8-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

(không có)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
