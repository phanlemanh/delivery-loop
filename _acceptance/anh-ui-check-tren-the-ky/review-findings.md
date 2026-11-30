## Trong hợp đồng

- **E8 (AC-8) được chấm PASS nhưng ảnh bằng chứng chỉ cho thấy 6/8 khung E10; vế «tám ảnh không vỡ, Bước 1/8…8/8» chưa được nhìn** — `_acceptance/anh-ui-check-tren-the-ky/evidence/E8-step2.png:?` · medium · AC: AC-8
  AC-8 và expected của E8 đòi: E10 hiện tám ảnh, 0 ảnh vỡ (đếm theo naturalWidth == 0), chú thích Bước 1/8 … 8/8. E8-step2.png chỉ chụp được Bước 1/8 tới 6/8 (khung 5 và 6 còn bị cắt ở mép dưới). Observed trong evidence-report.md:99 cũng tự ghi «thấy 6 khung … Bước 6/8» nhưng vẫn kết luận «Khớp Expected». Bước 7/8 và 8/8 chưa được nhìn: không có ảnh chụp và không có số naturalWidth nào được ghi. Còn hai chỗ lệch nữa với các bước đã khai. (1) Bước 2 bảo mở `file://<T>/gui/evidence-page.html`, còn E8-network.txt cho thấy trang được tải qua `http://127.0.0.1:18765/evidence-page.html`, và không có gì cho biết máy chủ phục vụ đúng thư mục gui/ (bản chép không có evidence/). Cũng chính bản báo cáo ghi `network_observed: no-app-traffic`, ngược với dòng request trong E8-network.txt. (2) Bước 1 đòi ghi dòng «mau E10 8 khung · E11 4 khung» vào observed, nhưng observed không có dòng đó. Vì vậy phán quyết PASS của eval nhìn duy nhất (AC-8) dựa trên một lời khẳng định mà chính bằng chứng đi kèm không đỡ được. Cần chụp thêm khung 7 và 8 (hoặc chụp cả trang) và ghi số ảnh vỡ.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Phép đo mới «tập data-tep == khungAnh» ở LNT7 không có chiều đỏ được ghim: gỡ nó đi thì LNT7 lẫn LNT14 vẫn xanh**
  Người dùng thấy gì: Phép kiểm tra phát hiện khung ảnh bị lặp hay thiếu chưa có ca thử chứng minh nó thật sự báo đỏ. Nếu sau này nó bị vô hiệu mà không ai hay, ảnh lặp hoặc thiếu trên thẻ ký có thể lọt qua.
  Căn cứ: Ảnh lặp hay thiếu ở khâu này đã được các phép đo khác bắt một phần và người ký vẫn thấy ảnh trên trang, nên nhẹ; ghi lại giới hạn rồi bổ sung nhát thử sau khá rẻ.
  file: `tests/plugins/lop-nhin-thay.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Vế so tập data-tep vừa thêm vào LNT7 chưa có nhát tiêm ghim trong LNT14 nên không có chiều đỏ tái lập được**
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

- **Hình dạng 4 — kiểm đếm-bằng-0 «slide 0» và «http 0» trong LNT11 không có đối chứng dương, cũng không có nhát tiêm (r1 · tệp đã đổi)**
  Người dùng thấy gì: Phép kiểm xác nhận trang không còn trình chiếu và không có liên kết ngoài chưa từng được thử ở chiều đỏ, nên nếu trình chiếu quay lại có thể không bị bắt. Hiện trang vẫn đúng.
  Căn cứ: Rủi ro chỉ xuất hiện nếu mã sau này lùi lại, người dùng hiện tại không bị ảnh hưởng; thêm nhát tiêm là việc nhỏ cho lần sau.
  file: `tests/plugins/lop-nhin-thay.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Không có.

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
