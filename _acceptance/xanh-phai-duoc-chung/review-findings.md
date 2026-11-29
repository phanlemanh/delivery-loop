# Review findings: xanh-phai-duoc-chung (round 2)

## Trong hợp đồng

(không có finding)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

(không có mục mới ở round này; 12 mục mang sang từ round trước do máy tự chèn)

- **Luật «mục mức nặng về tay người» được chép tay ở ba chỗ, mỗi chỗ chuẩn hoá severity một kiểu (vi phạm luật một nguồn cho bên viết/bên đọc) (r1)**
  Người dùng thấy gì: Nếu một mục lỗi nặng được ghi với chữ hoa khác thường, thẻ có thể không xếp nó lên đầu danh sách cần quyết dù máy đã không tự xử lý nó. Người ký có thể bỏ sót mục đó.
  Căn cứ: Chỉ xảy ra với cách ghi mức độ không chuẩn, người ký vẫn thấy mục ở dạng «không rõ», và sửa sau này rẻ.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: medium
  Đề xuất: known-limits

- **DA_KY_HS dựng bộ đọc `status` thứ hai bằng regex, quay lưng với nếp một nguồn của frontmatter (r1)**
  Người dùng thấy gì: Một hồ sơ thiếu trạng thái nhưng có dòng «status: signed-off» trong nội dung có thể bị thẻ coi là đã ký, nên thẻ hiển thị khác với thực tế.
  Căn cứ: Chỉ xảy ra với hồ sơ hỏng định dạng hiếm gặp, hậu quả là thẻ hiển thị sai chứ không mất dữ liệu, và người ký thấy được khi đọc hồ sơ.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: medium
  Đề xuất: known-limits

- **Bảng điều kiện có mặt thì thẻ giấu cờ C6/C7, nhưng bảng chỉ ghi C6/C7 cho eval máy chạy mới và đạt: eval mang sang, judgment và ui-check mất cờ mà không báo gì (r1)**
  Người dùng thấy gì: Khi một phép đo trỏ vào tệp không có thật nhưng được mang sang từ vòng trước, người ký không còn thấy cảnh báo và có thể tin phép đo đó đã kiểm được điều gì đó.
  Căn cứ: Người ký mất một cảnh báo về phép đo vô nghĩa mà không biết, có thể ký tin nhầm; không tự phát hiện được, nhưng sửa cần quyết định thiết kế riêng nên nên làm thành vòng riêng.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: high
  Đề xuất: new-contract

- **Mục ngoài hợp đồng mang sang lọt vào nhóm xám «Đã khai — không phải lỗi» bất kể mức nặng (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một lỗi nặng ngoài phạm vi từ lượt trước, chưa ai quyết, có thể hiện ở dòng xám «không phải lỗi» và thẻ vẫn nói không có điều chưa đạt.
  Căn cứ: Người ký có thể bỏ sót một lỗi nặng còn mở, nhưng mục này vẫn được liệt kê ở dòng đã khai và đã từng được hiện ở lượt gốc của nó.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **Bộ lọc `MODULE_NOT_FOUND` nuốt cả lỗi thiếu mô-đun phụ thuộc, không riêng mô-đun tuỳ chọn (r1)**
  Người dùng thấy gì: Trên bản cài thiếu tệp, một phần của thẻ có thể biến mất mà không có dòng báo, nên người ký không biết thẻ thiếu thông tin.
  Căn cứ: Chỉ xảy ra với bản cài hỏng, hiếm; người dùng cài lại là xong, và hậu quả là thiếu thông tin chứ không sai phán quyết.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: low
  Đề xuất: known-limits

- **pass-cu.mjs đếm eval mang sang bằng bộ đọc hai dạng cũ, dù chính vòng này đã đo được 15 dạng (r1)**
  Người dùng thấy gì: Con số «lượt PASS cũ có hàng không đạt» ở một số kho có thể bị đếm thiếu, nên chủ kho quyết bước sau dựa trên số hơi thấp hơn thực tế.
  Căn cứ: Số liệu chỉ phục vụ cân nhắc quyết định, không đổi phán quyết nào; đếm thiếu làm quyết định thận trọng hơn chứ không nguy hiểm, và chạy lại sau khi sửa là rẻ.
  file: `_acceptance/xanh-phai-duoc-chung/do/pass-cu.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (ma trận không toàn phần so với lời hứa): XC-06 phan-quyet-giu bỏ verdict BLOCKED (r1 · tệp đã đổi)**
  Người dùng thấy gì: Đường lượt chấm bị chặn chưa được thử xem bảng có làm đổi kết luận hay không, nên điều đó chưa được chứng minh ở đường này.
  Căn cứ: Bảng chỉ được in thêm, không có đường nào đã biết làm đổi kết luận; rủi ro thấp và có thể bổ sung ca thử sau.
  file: `tests/scripts/xanh-phai-duoc-chung.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 1 (đo văn bản mã thay vì đầu ra): XC-06 khong-khoa-moi grep `args.X` trong nguồn thay cho phép thử hành vi đã hứa (r1 · tệp đã đổi)**
  Người dùng thấy gì: Việc kiểm «không đọc cấu hình lạ» dựa vào soi chữ trong mã, nên một cách viết khác có thể lọt mà bài kiểm vẫn xanh.
  Căn cứ: Rủi ro thực tế là một khoá cấu hình ẩn đổi kết quả, hiếm và dễ lộ khi đọc mã; sửa là thêm ca thử, chi phí vừa.
  file: `tests/scripts/xanh-phai-duoc-chung.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm-tính-một-mình): XC-07 bang-luot-cu chỉ khẳng định khối vắng, không có đối chứng dương trên cùng fixture (r1 · tệp đã đổi)**
  Người dùng thấy gì: Bài kiểm xác nhận thẻ không in bảng của lượt cũ nhưng không chứng minh rằng thẻ thật sự in bảng khi lẽ ra phải in, nên màu xanh có thể đến từ lý do sai.
  Căn cứ: Chỉ làm bài kiểm yếu đi, không ảnh hưởng người dùng trực tiếp; thêm đối chứng dương là việc nhỏ và rẻ.
  file: `tests/scripts/xanh-phai-duoc-chung.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5/3 (điểm-case cho lời hứa về cả lớp hàng; có mặt phần tử đầu thay cho quan hệ đủ danh sách): XC-07 khoi (r1 · tệp đã đổi)**
  Người dùng thấy gì: Bài kiểm chỉ xác nhận vị trí một trong các hàng «đã khai» ở cuối khối, nên hai hàng còn lại chưa được kiểm vị trí.
  Căn cứ: Hậu quả nhẹ, chỉ là độ phủ kiểm thử thiếu ở hàng phụ; không có lỗi người dùng thấy được, nên không đáng mở việc riêng.
  file: `tests/scripts/xanh-phai-duoc-chung.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 6 (đường dẫn hardcode vào checkout của tác giả): kiểm «không lộ tên hồ sơ Quỹ hàng» trong XC-10 so-do (r1 · tệp đã đổi)**
  Người dùng thấy gì: Trên máy khác, phần kiểm tên hồ sơ riêng tư không chạy mà vẫn báo xanh, nên có thể lỡ lọt tên hồ sơ riêng tư vào tệp công khai mà không ai hay.
  Căn cứ: Rủi ro là lộ tên hồ sơ nội bộ chứ không mất dữ liệu; chỉ kiểm được trên máy tác giả nên cần ghi rõ giới hạn.
  file: `tests/scripts/xanh-phai-duoc-chung.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture là bản chụp đã commit, không do mã sinh trong lượt): XC-11 đọc o-mang-sang.txt mà không chạy lại o-mang-sang.mjs (r1 · tệp đã đổi)**
  Người dùng thấy gì: Danh sách dạng ô mang sang là bản đã lưu, nên về lý thuyết có thể bị sửa tay cho khớp mà bài kiểm vẫn xanh.
  Căn cứ: Bản lưu có nguồn gốc và lệnh dựng ghi rõ, rủi ro bị sửa tay thấp, sửa phải gọi lại ba kho nên đắt hơn hậu quả.
  file: `tests/scripts/xanh-phai-duoc-chung.test.mjs`
  severity: low
  Đề xuất: wont-fix

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
