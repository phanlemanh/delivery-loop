## Trong hợp đồng

(không có finding nào map được vào AC)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Sửa răng của hồ sơ đã ký anh-ui-cho-lenh-may-xong, trái mục ngoài phạm vi đã duyệt của chính hợp đồng mốc**
  Người dùng thấy gì: Một hồ sơ đã ký trước đó bị máy sửa phép đo để nó xanh lại, dù phạm vi đã duyệt không cho sửa. Người dùng không thấy lỗi trực tiếp, nhưng bằng chứng của hồ sơ ấy kém đáng tin hơn vẻ ngoài.
  Căn cứ: Hậu quả nhẹ với người dùng cuối, không mất dữ liệu, chỉ là bằng chứng của một hồ sơ cũ kém chặt; ghi lại thành giới hạn đã biết là đủ và sửa sau không đắt.
  file: `_acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Expected của E3 nói «bốn hồ sơ» nhưng chỉ kể ba, thiếu lenh-gop-di-tron-duong**
  Người dùng thấy gì: Dòng mô tả kiểm tra trong hồ sơ mốc kể thiếu một hồ sơ so với thực tế. Người đọc có thể hiểu nhầm danh sách nhưng kết quả chạy thật vẫn đúng bốn hồ sơ.
  Căn cứ: Chỉ là lỗi chép chữ trong tài liệu kiểm tra, phép đo thật vẫn đúng, người đọc tự nhận ra được và sửa sau rất rẻ.
  file: `_acceptance/release-3-7-0/evals.yaml`
  severity: low
  Đề xuất: known-limits

- **E3 expected says «bốn hồ sơ» but lists only three, leaving out lenh-gop-di-tron-duong**
  Người dùng thấy gì: Dòng mô tả kiểm tra trong hồ sơ mốc kể thiếu một hồ sơ so với thực tế, dễ gây hiểu nhầm cho người chấm nhưng kết quả thật vẫn đúng.
  Căn cứ: Chỉ lệch chữ trong tài liệu, không ảnh hưởng sản phẩm hay dữ liệu, sửa sau gần như không tốn gì.
  file: `_acceptance/release-3-7-0/evals.yaml`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 6 (đo vật cố định thay vì cây đang kiểm): sau khi ghim hai đầu mút, vế hồi quy của E5 cho cùng một kết quả ở mọi HEAD**
  Người dùng thấy gì: Một vế kiểm tra của hồ sơ cũ không còn phát hiện được việc ca test bị xoá hay sửa về sau. Người dùng có thể tin hơn mức nên tin vào dòng xanh ấy.
  Căn cứ: Rủi ro chỉ là bỏ sót một loại hồi quy ở một hồ sơ cũ, không mất dữ liệu; khai thành giới hạn đã biết là hợp lý, mở lại khi cần.
  file: `_acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (âm tính một mình, không đối chứng dương): git diff hỏng thì vế E5 vẫn in dòng xanh**
  Người dùng thấy gì: Nếu môi trường thiếu lịch sử cần thiết, kiểm tra của hồ sơ cũ vẫn báo xanh dù thực ra chưa kiểm được gì. Người dùng có thể thấy xanh giả trong tình huống hiếm.
  Căn cứ: Chỉ xảy ra khi môi trường chạy thiếu dữ liệu lịch sử, hiếm và không làm mất gì; người chạy lại được, nên ghi giới hạn là đủ.
  file: `_acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (bên viết và bên đọc trôi khỏi nhau): dòng mà E5 ghim trong evals.yaml không còn được chay.sh in ra**
  Người dùng thấy gì: Dòng chữ mô tả kết quả mong đợi của một hồ sơ cũ không còn khớp với chữ thật mà lệnh in ra. Người đọc có thể thấy lệch dù bằng chứng vẫn báo đạt.
  Căn cứ: Lệch chữ ở tài liệu của một hồ sơ cũ, không gây mất dữ liệu hay hỏng chức năng, sửa sau rẻ.
  file: `_acceptance/anh-ui-cho-lenh-may-xong/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên cả lớp nhưng chỉ đo danh sách tay): ghim-lai chỉ kiểm các hồ sơ có trong danh sách, không kiểm phần bù**
  Người dùng thấy gì: Thẻ hứa làm mới mọi hồ sơ bị số mới làm cũ, nhưng phép kiểm chỉ xác nhận các hồ sơ trong danh sách. Một hồ sơ bị sót sẽ không bị phát hiện, và người ký có thể tin hơn thực tế.
  Căn cứ: Rủi ro là sót một hồ sơ cũ chứ không mất dữ liệu; hồ sơ sót lộ ra khi dùng và làm mới lại được, nên ghi giới hạn hoặc thu hẹp lời hứa là đủ.
  file: `_acceptance/release-3-7-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
