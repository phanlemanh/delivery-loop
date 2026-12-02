# Review findings: release-3-4-0

## Trong hợp đồng

Không có finding nào.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **card-plain.json thiếu câu dịch cho AC-8, nên thẻ Cổng Phạm vi in nguyên văn hợp đồng ở đúng tiêu chí người cần đọc nhất**
  Người dùng thấy gì: Ở thẻ duyệt Cổng 1, tiêu chí AC-8 (ghi chú phát hành) hiện bằng chữ thô của hợp đồng, dài và nhiều tên khoá, trong khi các tiêu chí khác hiện bằng câu thường. Người duyệt đọc khó hơn nhưng không mất nội dung nào.
  Căn cứ: Hậu quả nhẹ: chỉ khó đọc hơn, không mất hay sai thông tin, thẻ đã được duyệt xong và vật phát hành không đổi.
  file: `_acceptance/release-3-4-0/card-plain.json`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
