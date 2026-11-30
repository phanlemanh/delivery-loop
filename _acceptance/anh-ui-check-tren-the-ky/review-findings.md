# Review findings: anh-ui-check-tren-the-ky (round 3)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Khung chụp thêm E8-2b-e10.png mới khai trong bước 3 của E8 sẽ bị xếp sai thứ tự (hoặc trộn với khung cũ) trên thẻ và trang bằng chứng**
  Người dùng thấy gì: Khi chấm lại hồ sơ này, ảnh chụp của bước nghiệm thu bằng mắt có thể hiện sai thứ tự hoặc lẫn ảnh cũ trên trang bằng chứng, nên người ký có thể xem nhầm bước. Bản thân tính năng hiển thị ảnh cho các hồ sơ khác không bị ảnh hưởng.
  Căn cứ: Ảnh hiện sai thứ tự chỉ ảnh hưởng một lần chấm lại của chính hồ sơ này, người ký dọn ảnh cũ hoặc đặt lại tên là xem đúng ngay, và phần ghi ảnh vốn đã nằm ngoài phạm vi vòng này.
  file: `_acceptance/anh-ui-check-tren-the-ky/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Phép đo mới «tập data-tep == khungAnh» ở LNT7 không có chiều đỏ được ghim: gỡ nó đi thì LNT7 lẫn LNT14 vẫn xanh (r2)**
  Người dùng thấy gì: Phép kiểm tra phát hiện khung ảnh bị lặp hay thiếu chưa có ca thử chứng minh nó thật sự báo đỏ. Nếu sau này nó bị vô hiệu mà không ai hay, ảnh lặp hoặc thiếu trên thẻ ký có thể lọt qua.
  Căn cứ: Ảnh lặp hay thiếu ở khâu này đã được các phép đo khác bắt một phần và người ký vẫn thấy ảnh trên trang, nên nhẹ; ghi lại giới hạn rồi bổ sung nhát thử sau khá rẻ.
  file: `tests/plugins/lop-nhin-thay.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Vế so tập data-tep vừa thêm vào LNT7 chưa có nhát tiêm ghim trong LNT14 nên không có chiều đỏ tái lập được (r2)**
  Người dùng thấy gì: Phép kiểm tra khung ảnh lặp, thiếu hay thừa chưa có ca thử tái lập được để chứng minh nó báo đỏ đúng lúc. Nếu nó vô tình hỏng, người ký có thể không biết thẻ đang thiếu hoặc thừa ảnh.
  Căn cứ: Hậu quả nhẹ vì chỉ ảnh hưởng độ tin của một phép kiểm tra phụ, không làm mất dữ liệu; thêm nhát thử sau rẻ.
  file: `tests/plugins/lop-nhin-thay.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Chú thích ngay trên framesFor vẫn tả hành vi cũ: ảnh trỏ đường tương đối, >1 khung thành trình chiếu (r1)**
  Người dùng thấy gì: Một dòng ghi chú nội bộ còn mô tả cách hiển thị cũ. Người ký không thấy gì khác, trang và thẻ vẫn đúng.
  Căn cứ: Không ảnh hưởng người dùng, không mất dữ liệu, sửa sau rất rẻ nhưng cũng không cần mở việc riêng.
  file: `plugins/acceptance-gate/scripts/evidence-page.js`
  severity: low
  Đề xuất: wont-fix

- **Tài liệu cho tác tử chấm ui-check và người vận hành vẫn hứa «trình chiếu» ở Cổng 2 (r1)**
  Người dùng thấy gì: Một số tài liệu hướng dẫn vẫn nói trang bằng chứng chiếu ảnh tuần tự, trong khi giờ mọi ảnh hiện cùng lúc. Người đọc tài liệu có thể hiểu sai cách trang trông ra sao, nhưng kết quả chấm không bị ảnh hưởng.
  Căn cứ: Chỉ gây hiểu nhầm nhẹ khi đọc tài liệu, không mất dữ liệu; sửa cả lớp một lần ở đợt dọn tài liệu là rẻ.
  file: `plugins/acceptance-gate/skills/acceptance/SKILL.md`
  severity: low
  Đề xuất: known-limits

- **nhungAnh nuốt lỗi đọc tệp rồi lặng lẽ quay về đường tương đối, trang không gắn cờ nào (r1)**
  Người dùng thấy gì: Nếu một tệp ảnh bỗng không đọc được lúc dựng trang, trang vẫn tạo ra nhưng ảnh đó sẽ vỡ khi gửi sang máy khác mà không có cảnh báo. Tình huống này hiếm.
  Căn cứ: Hiếm gặp và người dùng dựng lại trang là xong, nhưng lỗi im lặng nên nên khai rõ là giới hạn đã biết.
  file: `plugins/acceptance-gate/scripts/anh-ho-so.cjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 — fixture của eval ui-check E8 (rang/dung-mau.mjs) viết tay theo khuôn bên đọc, không rút từ CONTRACT-FRONTMATTER-TEMPLATE / UI-CHECK-BLOCK-TEMPLATE (r1)**
  Người dùng thấy gì: Hồ sơ mẫu dùng để chụp ảnh nghiệm thu được dựng tay nên không phát hiện được nếu bên ghi và bên đọc ảnh sau này lệch nhau. Người ký vẫn thấy đúng ảnh của hồ sơ mẫu.
  Căn cứ: Chỉ làm phép kiểm bằng mắt yếu đi ở tình huống tương lai, không gây hại cho người dùng hiện tại; các ca máy khác vẫn rút từ khuôn.
  file: `_acceptance/anh-ui-check-tren-the-ky/rang/dung-mau.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 — kiểm đếm-bằng-0 «slide 0» và «http 0» trong LNT11 không có đối chứng dương, cũng không có nhát tiêm (r1)**
  Người dùng thấy gì: Phép kiểm xác nhận trang không còn trình chiếu và không có liên kết ngoài chưa từng được thử ở chiều đỏ, nên nếu trình chiếu quay lại có thể không bị bắt. Hiện trang vẫn đúng.
  Căn cứ: Rủi ro chỉ xuất hiện nếu mã sau này lùi lại, người dùng hiện tại không bị ảnh hưởng; thêm nhát tiêm là việc nhỏ cho lần sau.
  file: `tests/plugins/lop-nhin-thay.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
