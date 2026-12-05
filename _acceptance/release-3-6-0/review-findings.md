# Review findings: release-3-6-0 (round 2)

## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **E8 đưa cho judge một bản chụp tĩnh (lop-chep-diff.md, sinh trên f3d8f3d53) thay vì đầu ra sinh trong chính lượt chấm**
  Người dùng thấy gì: Ghi chú phát hành đang được kiểm đối chiếu với một bản chụp đã lưu sẵn. Hiện bản chụp vẫn đúng, nhưng nếu sau này có thay đổi thì bước kiểm này có thể không báo lỗi.
  Căn cứ: Hiện chưa sai gì với người dùng, và một bước kiểm khác của cùng lượt chấm vẫn chạy trực tiếp trên bản thật nên rủi ro nhẹ; ghi lại để biết còn đáng sửa ở vòng sau.
  file: `_acceptance/release-3-6-0/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 — E8 thêm vào inputs một bản chép đầu ra ĐÔNG CỨNG (lop-chep-diff.md) thay vì đầu ra sinh trong chính lượt chấm**
  Người dùng thấy gì: Bản ghi dùng để kiểm ghi chú phát hành là chữ đã lưu sẵn, không nói rõ tệp nào mới và tệp nào chỉ sửa. Người kiểm phải tự suy ra, nên có thể bỏ sót nếu có thay đổi về sau.
  Căn cứ: Không ảnh hưởng người dùng cuối vì nội dung hiện vẫn khớp, và đã có bước kiểm khác chạy trực tiếp; ghi vào hạn chế đã biết là đủ, sửa sau rẻ.
  file: `_acceptance/release-3-6-0/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **card-plain.json thiếu câu dịch cho AC-8 (ghi chú nhận ở CHANGELOG), lệch khuôn hồ sơ mốc trước (r1)**
  Người dùng thấy gì: Trên thẻ duyệt, tiêu chí về ghi chú phát hành hiện bằng câu hợp đồng dài, khó đọc hơn các tiêu chí khác. Người duyệt vẫn đọc được, chỉ mất thêm chút công.
  Căn cứ: Hậu quả nhẹ: chỉ là câu chữ trên thẻ khó đọc hơn, không mất hay sai dữ liệu nào, và sửa lúc nào cũng rẻ.
  file: `_acceptance/release-3-6-0/card-plain.json`
  severity: low
  Đề xuất: known-limits

- **Chú thích đầu chay.sh còn một mảnh câu sót từ bản 3.5.0 và nói sai «Logic các nhóm không đổi» (r1)**
  Người dùng thấy gì: Phần ghi chú đầu tệp chạy kiểm tra có một câu cụt và nói chưa chính xác về nhóm kiểm tra mới. Kết quả kiểm tra không bị ảnh hưởng, chỉ người đọc tệp có thể hiểu nhầm.
  Căn cứ: Chỉ sai chữ trong ghi chú, kết quả kiểm tra vẫn đúng và người dùng cuối không thấy gì, nên không đáng mở thêm việc.
  file: `_acceptance/release-3-6-0/chay.sh`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 5 — tuyên quét LỚP «mọi hồ sơ bị số mới làm cũ» nhưng nhóm ghim-lai chỉ chạy một danh sách điểm-case viết tay, không có phép so tập (r1)**
  Người dùng thấy gì: Chiến dịch làm mới bằng chứng chỉ kiểm đúng 15 hồ sơ đã chốt tay. Nếu sót một hồ sơ đã ký cũng bị số mới làm cũ, kho nhận bản này vẫn có thể gặp cổng đỏ vì bằng chứng lỗi thời mà phép kiểm không báo.
  Căn cứ: Hậu quả ở mức trung bình: kho nhận có thể vấp cổng đỏ, nhưng người dùng gỡ được bằng cách ghim lại hồ sơ sót, và ghi rõ giới hạn này lúc phát hành rẻ hơn dựng phép so tập mới.
  file: `_acceptance/release-3-6-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
