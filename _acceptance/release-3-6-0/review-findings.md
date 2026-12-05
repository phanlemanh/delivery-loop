# Review findings: release-3-6-0 (round 1)

## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **card-plain.json thiếu câu dịch cho AC-8 (ghi chú nhận ở CHANGELOG), lệch khuôn hồ sơ mốc trước**
  Người dùng thấy gì: Trên thẻ duyệt, tiêu chí về ghi chú phát hành hiện bằng câu hợp đồng dài, khó đọc hơn các tiêu chí khác. Người duyệt vẫn đọc được, chỉ mất thêm chút công.
  Căn cứ: Hậu quả nhẹ: chỉ là câu chữ trên thẻ khó đọc hơn, không mất hay sai dữ liệu nào, và sửa lúc nào cũng rẻ.
  file: `_acceptance/release-3-6-0/card-plain.json`
  severity: low
  Đề xuất: known-limits

- **Chú thích đầu chay.sh còn một mảnh câu sót từ bản 3.5.0 và nói sai «Logic các nhóm không đổi»**
  Người dùng thấy gì: Phần ghi chú đầu tệp chạy kiểm tra có một câu cụt và nói chưa chính xác về nhóm kiểm tra mới. Kết quả kiểm tra không bị ảnh hưởng, chỉ người đọc tệp có thể hiểu nhầm.
  Căn cứ: Chỉ sai chữ trong ghi chú, kết quả kiểm tra vẫn đúng và người dùng cuối không thấy gì, nên không đáng mở thêm việc.
  file: `_acceptance/release-3-6-0/chay.sh`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 5 — tuyên quét LỚP «mọi hồ sơ bị số mới làm cũ» nhưng nhóm ghim-lai chỉ chạy một danh sách điểm-case viết tay, không có phép so tập**
  Người dùng thấy gì: Chiến dịch làm mới bằng chứng chỉ kiểm đúng 15 hồ sơ đã chốt tay. Nếu sót một hồ sơ đã ký cũng bị số mới làm cũ, kho nhận bản này vẫn có thể gặp cổng đỏ vì bằng chứng lỗi thời mà phép kiểm không báo.
  Căn cứ: Hậu quả ở mức trung bình: kho nhận có thể vấp cổng đỏ, nhưng người dùng gỡ được bằng cách ghim lại hồ sơ sót, và ghi rõ giới hạn này lúc phát hành rẻ hơn dựng phép so tập mới.
  file: `_acceptance/release-3-6-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
