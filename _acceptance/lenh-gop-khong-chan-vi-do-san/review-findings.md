# Review findings — lenh-gop-khong-chan-vi-do-san (vòng 3)

## Trong hợp đồng

- **Dòng sự kiện mang tha_o cả khi lần xét không gộp (chặn, lối cũ, --xet), nên đếm «số dòng gop mang tha_o» ra số lớn hơn số lần tha thật** — `plugins/dispatch/scripts/gop.mjs:190` · low · AC: AC-5
  `xetGop` gắn `tha_o`/`tha_dinh` vào MỌI kết quả trả từ `sauCi`, kể cả `duong: 'chan'` (hồ sơ chưa ký, cửa proof chặn) và `duong: 'cu'` (trùng tệp, khoá nhanh tắt, CI nhánh chính đỏ): `return tha ? { ...kq, tha_o: tha.tha_o, tha_dinh: tha.tha_dinh, ... } : kq;`. `gop()` ghi một dòng `gop` cho mỗi lần chạy, kể cả lần `--xet` (dòng 650, `...vetTha(kq)`). Vì vậy một PR được xét lại nhiều lần (giám sát chạy `--xet`, hay lối `cu` rồi chạy lại sau khi gộp nhánh chính vào nhánh) sinh nhiều dòng mang `tha_o` mà không lần nào gộp. Trong khi đó README (plugins/dispatch/README.md, đoạn «Dấu vết») nói «Đếm số lần tha: số dòng `gop` mang `tha_o`», và sổ khoá cùng OOS-3 dựa vào phép đếm ấy. Chuyến gộp cũng vậy: `chuyen-gop.mjs` dòng 117 đẩy `{pr, o}` vào `thaO` TRƯỚC các bước xét hồ sơ và cửa proof, nên PR sau đó bị đưa vào `ngoai` (dòng 122/125/127) vẫn hiện trong `tha_o` của dòng `chuyen`. Lối gộp vẫn đúng, nhưng con số đối chiếu ngược trong sổ bị thổi phồng một cách không lộ ra. Cách sửa: chỉ gắn dấu tha khi `GOP_DUOC.includes(kq.duong)`, hoặc đếm theo `da_gop: true`; ở chuyến thì chỉ đẩy vào `thaO` sau khi PR thành ứng viên.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Shape 5: AC-5 khong-tha claims the class 'cùng bốn lối' (all four entry paths) but only runs one point case**
  Người dùng thấy gì: Bài kiểm chỉ thử một trong bốn cách gọi lệnh gộp khi không có ô nào được tha. Nếu sau này dấu vết tha lọt vào hai cách gọi còn lại thì bài kiểm này vẫn xanh.
  Căn cứ: Hậu quả nhẹ: chỉ làm sổ ghi dấu vết có thể lệch mà không bị phát hiện, không mất dữ liệu, và bài kiểm khác đã che phần lớn chỗ này.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Shape 3: AC-6 chuyen-tha asserts `so_lan_kiem < 1` while the promise is exactly one run**
  Người dùng thấy gì: Bài kiểm chuyến gộp chỉ chắc là lệnh kiểm có chạy, chưa chắc là chạy đúng một lần. Nếu nó chạy dư lần thì chuyến gộp chậm hơn mà không ai thấy.
  Căn cứ: Hậu quả nhẹ: nếu sai thì chỉ tốn thêm thời gian chạy chứ không gộp sai, và người dùng không phải làm gì.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Shape 4: AC-8 khuon-mau has only a negative assertion and does not parse the file as E8 promises**
  Người dùng thấy gì: Bài kiểm khuôn cấu hình mẫu chỉ xem hai khoá có vắng không. Nếu khuôn mẫu bị rỗng hay hỏng thì bài kiểm này vẫn xanh.
  Căn cứ: Hậu quả nhẹ: khuôn hỏng sẽ lộ ngay khi một kho dùng nó, và các bài kiểm khác của khuôn vẫn bắt được.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Shape 1/3: AC-8 readme checks trivial tokens instead of the phrase E8 promises**
  Người dùng thấy gì: Bài kiểm tài liệu hướng dẫn chỉ tìm vài từ đơn giản, nên có thể xanh dù hướng dẫn cách tắt tính năng bị thiếu. Người dùng có thể không tìm thấy cách tắt.
  Căn cứ: Hậu quả nhẹ: chỉ ảnh hưởng độ đầy đủ của tài liệu, người dùng vẫn đọc thêm được ở nơi khác, và sửa sau rất rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Đếm số lần tha bằng số dòng `gop` mang `tha_o` sẽ đếm dư: cả lần chỉ xét và lần không gộp cũng mang khoá này (r2)**
  Người dùng thấy gì: Con số «đã tha bao nhiêu lần» chủ kho đọc từ sổ sự kiện có thể cao hơn thực tế, vì lần chỉ xét thử hay lần rốt cuộc không gộp cũng bị tính. Chủ kho có thể tưởng đã có nhiều ô đỏ lọt vào nhánh chính hơn sự thật.
  Căn cứ: Hậu quả nhẹ: chỉ làm số đọc rủi ro phình lên theo chiều an toàn, không mất dữ liệu, không gộp sai gì, và chủ kho đối chiếu lại từng dòng được; sửa sau vẫn rẻ.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: low
  Đề xuất: known-limits

- **Chuyến gộp ghi `tha_o` cho cả PR sau đó bị gạt ra `ngoai` (r2)**
  Người dùng thấy gì: Sổ sự kiện của một chuyến gộp có thể liệt kê cả những PR được xét tha nhưng cuối cùng không vào chuyến. Người đọc ngược sẽ thấy những lần tha chưa từng chạm nhánh chính.
  Căn cứ: Hậu quả nhẹ: chỉ làm sổ ghi dư, việc gộp vẫn đúng và PR bị gạt vẫn hiện ở danh sách bị loại với lý do riêng; người đọc tự lọc được, sửa sau không đắt.
  file: `plugins/dispatch/scripts/chuyen-gop.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): «AC-5 khong-tha» hứa bốn lối với bảng kiểm xanh trọn, ca chỉ chạy một lối với bảng kiểm đỏ (r2)**
  Người dùng thấy gì: Bộ kiểm tự động chưa chứng minh được rằng khi không có lần tha nào thì sổ sự kiện của cả bốn đường gộp đều giữ nguyên như trước. Nếu có người lỡ thêm dấu vết thừa ở hai đường ít dùng, kiểm tự động vẫn báo xanh.
  Căn cứ: Rủi ro thấp và lộ ra chậm: chỉ làm sổ sự kiện có thêm trường thừa ở hai đường ít dùng, không ảnh hưởng việc gộp; bổ sung ca kiểm sau này rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (thiếu ma trận đếm kiểu P105): AC-2, AC-3, AC-4, AC-8 hứa «số hàng kiểm = N» mà ca không assert số hàng (r2)**
  Người dùng thấy gì: Nếu ai đó lặng lẽ xoá một tình huống thử khỏi bộ kiểm, bộ kiểm vẫn xanh nên không ai biết một trường hợp biên đã không còn được thử. Sản phẩm hiện tại không sai vì chuyện này.
  Căn cứ: Chỉ là rủi ro về sau, khi có người sửa bộ kiểm, không ảnh hưởng chủ kho hôm nay; thêm phép đếm sau rẻ và không mất gì.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc): câu trả lời graphql giả `traLoi`/`rollupCua` viết tay, mẫu thật không phủ ô đỏ hay StatusContext (r2)**
  Người dùng thấy gì: Các tình huống ô đỏ và ô kiểu cũ mới chỉ được thử trên dữ liệu do chính người viết tay dựng, chưa từng thử trên dữ liệu thật của GitHub. Nếu GitHub trả khác khuôn, lệnh sẽ thôi tha và trả «chờ CI» như trước.
  Căn cứ: Hậu quả nhẹ và an toàn: nếu khuôn lệch thì lệnh chỉ thôi tha chứ không tha sai, chủ kho chỉ phải gộp tay; chụp lại mẫu thật có ô đỏ sau này không đắt.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (assertion không thể đỏ): «AC-8 readme» ghim chuỗi đã có sẵn trong README bản trước, và bỏ chuỗi hồ sơ hứa (r2)**
  Người dùng thấy gì: Bộ kiểm không chắc chắn bắt được trường hợp tài liệu hướng dẫn thiếu câu cách tắt khoá. Người đọc tài liệu có thể gặp hướng dẫn thiếu mà kiểm tự động vẫn xanh.
  Căn cứ: Rủi ro thấp: tài liệu hiện có nội dung và người đọc tự phát hiện được nếu thiếu; sửa phép kiểm sau rẻ, không mất dữ liệu.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (assert lỏng cho quan hệ «đúng một lần»): AC-6 kiểm `so_lan_kiem < 1` thay vì bằng 1 (r2)**
  Người dùng thấy gì: Nếu chuyến gộp lỡ chạy lệnh kiểm hai lần, bộ kiểm vẫn báo xanh. Hậu quả nhiều nhất là chuyến chạy kiểm thừa một lần, tốn thêm thời gian máy.
  Căn cứ: Chỉ tốn thêm vài phút máy nếu có chạy thừa, không gộp sai và không mất dữ liệu, nên không đáng mở việc riêng.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 3 — assert «chuỗi có mặt» cho lời hứa quan hệ: ca AC-8 readme đo «cách tắt» và «cách đếm dòng sự kiện» bằng hai chuỗi README đã có từ trước vòng (r1)**
  Người dùng thấy gì: Phép kiểm tài liệu hướng dẫn có thể vẫn báo xanh dù người viết lỡ xoá câu hướng dẫn cách tắt tính năng hay cách đếm số lần tha. Người dùng khi đó có thể đọc hướng dẫn thiếu mà không ai báo.
  Căn cứ: Chỉ làm tài liệu có thể thiếu chữ mà không bị phát hiện, không làm hỏng hay mất dữ liệu của người dùng; người đọc tự hỏi lại được và sửa chữ rất rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — tuyên bố cả lớp mà chỉ đo một điểm: ca AC-5 khong-tha chỉ chạy một lối vào, trên bảng không «xanh trọn» (r1)**
  Người dùng thấy gì: Khi một lần gộp không có gì phải tha, sổ sự kiện vẫn nên giống hệt trước đây, nhưng phép kiểm mới chỉ soi một đường vào. Hai đường còn lại có thể ghi thêm thông tin lạ vào sổ mà không ai biết.
  Căn cứ: Hậu quả nhẹ: nhiều nhất là sổ sự kiện có thêm trường thừa ở một đường ít đi, không chặn hay làm hỏng việc gộp, và phát hiện rồi sửa sau không tốn kém.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — ma trận ghi «số hàng kiểm = N» mà ca không đếm hàng (AC-2, AC-3, AC-4, AC-8) (r1)**
  Người dùng thấy gì: Ai đó có thể lặng lẽ bớt một tình huống kiểm tra khỏi bộ thử mà bộ thử vẫn xanh. Người dùng tính năng gộp không thấy khác biệt gì ngay, chỉ là độ chắc của bộ thử giảm dần.
  Căn cứ: Không ảnh hưởng trực tiếp đến người dùng, chỉ làm bộ thử kém chặt nếu về sau bị bớt hàng; đếm lại bằng tay được và chi phí sửa không đáng so với hậu quả.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 5 — chiều đỏ của AC-8 tuyên cho hai khoá mà đột biến chỉ gỡ phép kiểm của một khoá (r1)**
  Người dùng thấy gì: Nếu ai đó vô tình gỡ phần kiểm tra giá trị sai của khoá khai danh sách luồng lưới, bộ thử có thể không báo. Khi đó người cấu hình sai danh sách có thể không được cảnh báo ngay.
  Căn cứ: Chỉ là cấu hình sai không bị chặn sớm ở một khoá, người dùng thấy ngay khi chạy và sửa lại tệp cấu hình dễ dàng; không mất dữ liệu.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Lệnh gộp xét tha trên một đỉnh nhánh chính nhưng quyết gộp trên một đỉnh khác, lấy lại sau đó (r1)**
  Người dùng thấy gì: Hiếm khi, nếu nhánh chính vừa tiến đúng lúc lệnh gộp đang xét, một PR có thể được tha ô đỏ theo trạng thái cũ rồi gộp lên nhánh chính mà ô ấy đã xanh, đưa thêm một ô đỏ vào nhánh chính.
  Căn cứ: Cửa sổ chỉ cỡ một lời gọi mạng, hậu quả là một ô đỏ lọt vào nhánh chính và vẫn lần ra được qua dòng sự kiện, nên chấp nhận và ghi giới hạn là đủ.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (assert chuỗi có mặt thay cho quan hệ): ca AC-8 readme ghim «câu cách tắt» bằng chữ 'false', mà chữ này đã có sẵn ở README bản gốc vòng (r1)**
  Người dùng thấy gì: Phép kiểm tài liệu hướng dẫn có thể vẫn báo đạt dù câu hướng dẫn cách tắt tính năng bị xoá, nên người dùng có thể đọc tài liệu thiếu chỉ dẫn tắt mà không ai hay.
  Căn cứ: Chỉ ảnh hưởng độ chặt của kiểm tra tài liệu, không làm mất hay sai dữ liệu, và sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (assert có mặt thay cho quan hệ giá trị): AC-6 chuyen-tha chỉ đòi so_lan_kiem ≥ 1, trong khi E6 hứa lệnh kiểm chạy đúng một lần (r1)**
  Người dùng thấy gì: Chuyến gộp có thể chạy lệnh kiểm nhiều lần hơn cần mà phép kiểm không báo, tốn thêm thời gian chờ nhưng kết quả gộp vẫn đúng.
  Căn cứ: Hậu quả tối đa là chậm hơn một chút, không sai kết quả, nên chi phí sửa không đáng.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 2 (đáp án viết tay thay cho rút từ bên viết): AC-4 luoi so lời gọi `gh run list` với một hằng viết tay, không so với lời gọi của bản gói gốc vòng (r1)**
  Người dùng thấy gì: Nếu sau này cách lệnh gộp hỏi CI của nhánh chính đổi đi, phép kiểm có thể không phát hiện, khiến kho đang dùng bị đổi hành vi mà không ai báo.
  Căn cứ: Hiện chưa có sai lệch nào, rủi ro chỉ phát sinh khi sửa mã về sau và người dùng tự gỡ được bằng cách chạy lại.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (khẳng định âm một mình): AC-8 khuon-mau chỉ kiểm hai khoá vắng, không có đối chứng dương rằng khuôn đọc được (r1)**
  Người dùng thấy gì: Tệp khuôn cấu hình mẫu có thể bị hỏng hay rỗng mà phép kiểm vẫn báo đạt, khiến kho mới dựng từ khuôn gặp lỗi lúc khởi động.
  Căn cứ: Khuôn hiện đúng và lỗi nếu có sẽ lộ ngay lúc dựng kho, người dùng sửa lại dễ dàng.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 (khuôn giả viết tay theo bên đọc): ô StatusContext trong câu trả lời graphql giả không được neo vào mẫu thật (r1)**
  Người dùng thấy gì: Nếu GitHub trả loại ô trạng thái cũ theo dạng khác dự kiến, lệnh gộp sẽ thôi tha và trả «chờ CI», người dùng phải gộp tay.
  Căn cứ: Lỗi chỉ làm thôi tha chứ không gộp sai, an toàn, và đã có ngưỡng chụp lại mẫu trong ghi chú của hợp đồng.
  file: `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
