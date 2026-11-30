## Trong hợp đồng

- **Hình dạng 3 — AC-6/E6 hứa QUAN HỆ «tập data-tep mỗi eval BẰNG frames của khungAnh» trên ma trận LNT7, nhưng doLNT7 chỉ xét từng ảnh có thật** — `tests/plugins/lop-nhin-thay.test.mjs:343` · medium · AC: AC-6
  Contract AC-6 (contract.md:34) và evals.yaml E6 khẳng định phép đo LNT7 kiểm hai quan hệ: bytes data URI == bytes tệp data-tep, VÀ «tập data-tep mỗi eval deep-equal frames của khungAnh». Trong doLNT7, soTrang (dòng ~343-346) chỉ kiểm `(s.length > 0) !== dat` (có ảnh ⟺ thẻ tính đạt) và `coThat(r, a)` cho TỪNG ảnh. Không chỗ nào trong doLNT7 gọi A.khungAnh hay so tập data-tep với frames (grep khungAnh trong tệp: chỉ dòng 472 (nhát LNT9), 553 (LNT11), 584 (LNT12)). Hệ quả: một bộ vẽ lặp lại một khung, bỏ bớt khung, hoặc thêm một khung có thật nhưng ngoài frames vẫn qua 21/21 hàng LNT7. Vế tập-bằng-tập của lời hứa AC-6 chưa được đo, chỉ có vế từng-phần-tử.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Chú thích ngay trên framesFor vẫn tả hành vi cũ: ảnh trỏ đường tương đối, >1 khung thành trình chiếu**
  Người dùng thấy gì: Một dòng ghi chú nội bộ còn mô tả cách hiển thị cũ. Người ký không thấy gì khác, trang và thẻ vẫn đúng.
  Căn cứ: Không ảnh hưởng người dùng, không mất dữ liệu, sửa sau rất rẻ nhưng cũng không cần mở việc riêng.
  file: `plugins/acceptance-gate/scripts/evidence-page.js`
  severity: low
  Đề xuất: wont-fix

- **Tài liệu cho tác tử chấm ui-check và người vận hành vẫn hứa «trình chiếu» ở Cổng 2**
  Người dùng thấy gì: Một số tài liệu hướng dẫn vẫn nói trang bằng chứng chiếu ảnh tuần tự, trong khi giờ mọi ảnh hiện cùng lúc. Người đọc tài liệu có thể hiểu sai cách trang trông ra sao, nhưng kết quả chấm không bị ảnh hưởng.
  Căn cứ: Chỉ gây hiểu nhầm nhẹ khi đọc tài liệu, không mất dữ liệu; sửa cả lớp một lần ở đợt dọn tài liệu là rẻ.
  file: `plugins/acceptance-gate/skills/acceptance/SKILL.md`
  severity: low
  Đề xuất: known-limits

- **nhungAnh nuốt lỗi đọc tệp rồi lặng lẽ quay về đường tương đối, trang không gắn cờ nào**
  Người dùng thấy gì: Nếu một tệp ảnh bỗng không đọc được lúc dựng trang, trang vẫn tạo ra nhưng ảnh đó sẽ vỡ khi gửi sang máy khác mà không có cảnh báo. Tình huống này hiếm.
  Căn cứ: Hiếm gặp và người dùng dựng lại trang là xong, nhưng lỗi im lặng nên nên khai rõ là giới hạn đã biết.
  file: `plugins/acceptance-gate/scripts/anh-ho-so.cjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 — fixture của eval ui-check E8 (rang/dung-mau.mjs) viết tay theo khuôn bên đọc, không rút từ CONTRACT-FRONTMATTER-TEMPLATE / UI-CHECK-BLOCK-TEMPLATE**
  Người dùng thấy gì: Hồ sơ mẫu dùng để chụp ảnh nghiệm thu được dựng tay nên không phát hiện được nếu bên ghi và bên đọc ảnh sau này lệch nhau. Người ký vẫn thấy đúng ảnh của hồ sơ mẫu.
  Căn cứ: Chỉ làm phép kiểm bằng mắt yếu đi ở tình huống tương lai, không gây hại cho người dùng hiện tại; các ca máy khác vẫn rút từ khuôn.
  file: `_acceptance/anh-ui-check-tren-the-ky/rang/dung-mau.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 — kiểm đếm-bằng-0 «slide 0» và «http 0» trong LNT11 không có đối chứng dương, cũng không có nhát tiêm**
  Người dùng thấy gì: Phép kiểm xác nhận trang không còn trình chiếu và không có liên kết ngoài chưa từng được thử ở chiều đỏ, nên nếu trình chiếu quay lại có thể không bị bắt. Hiện trang vẫn đúng.
  Căn cứ: Rủi ro chỉ xuất hiện nếu mã sau này lùi lại, người dùng hiện tại không bị ảnh hưởng; thêm nhát tiêm là việc nhỏ cho lần sau.
  file: `tests/plugins/lop-nhin-thay.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
