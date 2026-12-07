# Review findings — anh-ui-cho-lenh-may-xong (round 1)

## Trong hợp đồng

Không có.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Nhãn «ghi thẳng» chỉ gắn khi KHÔNG kết quả ui nào dùng chỗ tạm — lượt nhiều tiêu chí ui có một người chấm ghi thẳng vào hồ sơ thì nhãn bị nuốt, thước đếm ngưỡng của giới hạn đã khai mù đúng ca ấy**
  Người dùng thấy gì: Khi một lượt chấm có nhiều tiêu chí giao diện và chỉ một người chấm ghi thẳng vào hồ sơ trái lời dặn, báo cáo không báo điều đó. Người ký có thể không biết hồ sơ vẫn bị ghi song song với lệnh máy.
  Căn cứ: Chỉ xảy ra khi người chấm giao diện làm trái lời dặn trong lượt nhiều tiêu chí, hậu quả là bỏ sót một cảnh báo chứ không mất dữ liệu, và có thể ghi vào giới hạn đã biết rồi sửa ở vòng sau.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **Ca đột biến UA-1-do-b chỉ có vế âm: bản sao làm lượt chấm ném lỗi hay sai cú pháp vẫn cho dòng PASS «đỏ»**
  Người dùng thấy gì: Một bài kiểm thử có thể báo đã bắt được lỗi trong khi thật ra lượt chạy bị hỏng giữa chừng. Người dùng cuối không bị ảnh hưởng, nhưng độ tin của bài kiểm này thấp hơn vẻ ngoài.
  Căn cứ: Chỉ làm bài kiểm yếu đi, không ảnh hưởng người dùng, và luật chiều rộng của kit không cho mở vòng đo thước của thước.
  file: `tests/workflows/ui-anh-ngoai-ho-so.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **A trailing period after a frame path makes a successful copy look failed**
  Người dùng thấy gì: Nếu người chấm giao diện kết thúc câu bằng dấu chấm ngay sau tên ảnh, ảnh đã chép xong vẫn bị báo là chưa vào hồ sơ. Người ký sẽ thấy cảnh báo sai và đường dẫn tạm thay vì đường trong hồ sơ.
  Căn cứ: Hậu quả là cảnh báo sai và đường dẫn khó đọc, không mất ảnh, và người dùng tự kiểm được trong hồ sơ; sửa rẻ nên có thể làm ở vòng sau.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **The «ghi thẳng» label is dropped when another ui result used the temporary folder**
  Người dùng thấy gì: Khi một người chấm giao diện làm đúng lời dặn còn người kia ghi thẳng vào hồ sơ, vi phạm của người thứ hai không được báo. Dấu hiệu để mở vòng khoá máy tiếp theo cũng bị đếm thiếu.
  Căn cứ: Chỉ bỏ sót một cảnh báo trong ca hiếm, không mất dữ liệu, và giới hạn này đã được khai sẵn nên ghi thêm điều kiện là đủ.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 — fixture viết tay đúng khuôn bên đọc: ca «chép lệch» tự xoá dòng `__ANH_CHEP` thay vì làm tệp lệch thật, nên chốt cmp của lệnh chép không có chiều đỏ**
  Người dùng thấy gì: Bài kiểm không chứng minh được rằng ảnh chép sai nội dung sẽ bị phát hiện. Nếu bước so sánh bị hỏng, người dùng có thể nhận hồ sơ có ảnh lệch mà vẫn thấy xanh.
  Căn cứ: Rủi ro chỉ xuất hiện nếu ai đó sửa nhầm bước so sánh sau này, và nó là lỗ hổng của phép kiểm chứ không phải lỗi đang xảy ra; nên ghi lại và vá khi có vòng sản phẩm kế tiếp.
  file: `tests/workflows/ui-anh-ngoai-ho-so.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 4 — assertion âm tính một mình: UA-1-do-b vẫn xanh khi bản đột biến làm workflow vỡ**
  Người dùng thấy gì: Một bài kiểm có thể báo xanh dù bản thử đã hỏng hẳn, nên chiều đỏ của nó không đáng tin hoàn toàn. Người dùng cuối không thấy ảnh hưởng.
  Căn cứ: Chỉ giảm độ tin của bài kiểm, không ảnh hưởng người dùng, và trùng với một phát hiện khác nên chỉ cần ghi một lần.
  file: `tests/workflows/ui-anh-ngoai-ho-so.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 1 — đo chỉ dẫn thay vì đầu ra: «chỗ tạm tự bỏ khỏi git» chỉ được đo bằng việc tệp .gitignore có mặt, không đo nội dung hay hiệu lực**
  Người dùng thấy gì: Bài kiểm chỉ xác nhận tệp loại trừ có tồn tại, không xác nhận git thật sự bỏ qua thư mục tạm. Nếu nội dung tệp sai, ảnh tạm có thể lọt vào git của kho.
  Căn cứ: Hậu quả là vài tệp tạm lẫn vào lần commit, người dùng tự gỡ được dễ dàng, và hợp đồng chỉ hứa sự có mặt của tệp.
  file: `tests/workflows/ui-anh-ngoai-ho-so.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 — chỉ đo «có mặt» trong khi lời hứa là quan hệ: E1-network.txt chỉ được kiểm tồn tại, không so byte với bản tác tử đã ghi**
  Người dùng thấy gì: Bài kiểm chỉ xem tệp ghi nhận mạng có mặt chứ không so nội dung với bản gốc. Nếu bước chép làm cụt tệp này, bài kiểm vẫn xanh.
  Căn cứ: Rủi ro thấp vì tệp mạng đi qua đúng lệnh chép như ảnh, đã được so byte ở ảnh; thêm một phép so nữa tốn công hơn lợi ích.
  file: `tests/workflows/ui-anh-ngoai-ho-so.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 6 — đo bản commit thay vì cây đang kiểm: vế «không ca nào bị sửa» của E5 so HEAD với gốc, bỏ qua thay đổi chưa commit**
  Người dùng thấy gì: Phép kiểm có thể bỏ sót một ca kiểm bị sửa mà chưa commit. Người dùng cuối không gặp điều này, chỉ ảnh hưởng độ chặt khi kiểm hồ sơ.
  Căn cứ: Chỉ xảy ra với thay đổi chưa commit trong lúc chấm, lúc ký thì mọi thứ đã commit nên sẽ bị bắt; chi phí sửa không đáng so với rủi ro.
  file: `_acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh`
  severity: low
  Đề xuất: wont-fix

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
