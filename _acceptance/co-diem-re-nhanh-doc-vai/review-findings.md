# Review findings: co-diem-re-nhanh-doc-vai (round 2)

## Trong hợp đồng

- **Bản vá «chữ git merge-base trong thông điệp» (AC-2) chưa đủ: thông điệp bắt đầu bằng «git merge-base» hay nằm ở dòng thứ hai của chuỗi mẫu vẫn lên cờ oan** — `plugins/acceptance-gate/lib/tep-lenh.cjs:180` · low · AC: AC-2
  `matNaChuoi` giữ nguyên mọi chuỗi mà `LA_CHUOI_LENH` khớp, tức mọi chuỗi bắt đầu bằng `git`. Bộ dò không phân biệt được đó là lệnh hay thông điệp lỗi. Đã chạy ở HEAD: `console.error('git merge-base thất bại');` (.mjs), `echo "git merge-base failed" >&2` (.sh) và `die "git merge-base failed"` (.sh) đều cho `tuTinhMergeBase` = true. Mặt nạ cũng đọc từng dòng, nên dòng thân của một chuỗi mẫu nhiều dòng (``const msg = `hint:`` rồi xuống dòng ``run git merge-base yourself`;``) bị đọc như mã và vẫn lên cờ. Lượt 1 đã nêu đúng câu tài liệu `eval-executors.md:330` («Text in a message or a comment does not raise the flag»). Bản vá chỉ phủ thông điệp mà chữ git không đứng đầu, và hai ca mới IM_2 (`echo-git-sh`, `loi-git-mjs`) cũng chỉ thử dạng đó. Vì vậy câu tài liệu vẫn sai ở dạng thông điệp phổ biến là bắt đầu bằng tên lệnh hỏng.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Mặt nạ Hình A làm mất cờ ở lệnh git ghép từ nhiều chuỗi (lượt 1 bắt được, nay bỏ lọt)**
  Người dùng thấy gì: Nếu một tệp lệnh tự tính điểm rẽ nhánh bằng cách ghép lệnh từ nhiều đoạn chữ thì thẻ và bảng điều kiện không hiện cảnh báo vàng. Người dùng có thể tưởng phép đo đang đo từ điểm rẽ thật trong khi sau khi gộp nó sẽ rỗng.
  Căn cứ: Dạng ghép chuỗi hiếm và chỉ làm thiếu một dòng cảnh báo, không đổi phán quyết hay làm mất dữ liệu. Người đọc vẫn thấy được ở hồ sơ, và sửa sau không đắt.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: medium
  Đề xuất: known-limits

- **Bản vá lượt 2 làm mất cờ (âm tính im) với chuỗi lệnh mà git không đứng đầu: có tiền tố biến môi trường hoặc lệnh bọc**
  Người dùng thấy gì: Khi tệp lệnh gọi lệnh lấy điểm rẽ nhánh kèm tiền tố như đặt biến hay bọc timeout, cảnh báo vàng không hiện. Phép đo có thể rỗng sau khi gộp mà người ký không được báo trước.
  Căn cứ: Chỉ làm thiếu một dòng cảnh báo ở các dạng gọi ít gặp, không mất dữ liệu và không đổi phán quyết. Ghi thành giới hạn đã biết là đủ cho tới khi có ca thật.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5: bản vá tuyên cả LỚP «chữ trong thông điệp không lên cờ», nhưng ma trận chỉ có hai ca một dòng, nên chuỗi nhiều dòng vẫn lọt**
  Người dùng thấy gì: Thông điệp lỗi trải nhiều dòng có nhắc tên lệnh vẫn có thể làm hiện cảnh báo vàng oan trên thẻ. Người ký có thể bị nhắc về một vấn đề không có thật.
  Căn cứ: Báo oan chỉ thêm một dòng vàng, người đọc bỏ qua được và không mất gì. Dạng thông điệp nhiều dòng chứa tên lệnh hiếm gặp nên sửa sau cũng không muộn.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Tài liệu tham chiếu tả hẹp hơn hành vi thật của cờ «tự tính điểm rẽ nhánh» qua hàm nhập (r1)**
  Người dùng thấy gì: Người viết eval ở kho tiêu thụ có thể thấy dòng vàng cảnh báo ở những chỗ tài liệu nói là không xảy ra (tệp ở thư mục con, hoặc cờ chỉ nêu tên tệp). Họ có thể hiểu lầm nhưng cờ vẫn đúng và không đổi kết quả chấm.
  Căn cứ: Chỉ là lời tả thiếu, không làm mất dữ liệu hay đổi phán quyết, và người dùng tự đối chiếu được ngay trên thẻ; sửa sau rất rẻ.
  file: `plugins/acceptance-gate/skills/acceptance/references/eval-executors.md`
  severity: low
  Đề xuất: known-limits

- **Tệp lệnh có đuôi ngoài .js/.mjs/.cjs/.ts mà mang chú thích `//` nay lên cờ oan, trong khi gốc vòng im (r1 · tệp đã đổi)**
  Người dùng thấy gì: Với vài loại tệp lệnh ít gặp, một dòng chú thích có chữ merge-base có thể làm hiện dòng vàng cảnh báo oan trên thẻ và hàng «chạy mà rỗng» trong bảng điều kiện. Kết quả duyệt không đổi.
  Căn cứ: Chỉ gây cảnh báo thừa, không chặn và không đổi phán quyết ký; người đọc thẻ thấy ngay lý do là chú thích và bỏ qua được.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 1 (đo chỗ bên đọc không đọc thư viện) và 4 (đối chứng dương đặt sai vật): CD-7 không thể thấy thay đổi của tep-lenh.cjs trên hồ sơ đã ký (r1 · tệp đã đổi)**
  Người dùng thấy gì: Phép kiểm «hồ sơ đã ký không đổi phán quyết» có thể vẫn xanh dù thư viện dò cờ hỏng, nên màu xanh ấy chưa chứng minh đủ rằng hồ sơ cũ an toàn.
  Căn cứ: Không ảnh hưởng trực tiếp người dùng cuối vì cờ vốn không chạm phán quyết, nhưng làm giảm độ tin của bằng chứng; nên khai thành giới hạn đo lường.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 3 (assert chuỗi có mặt trong khi lời hứa là quan hệ): dòng thẻ HTML và lý do ở bảng của E2 trong CD-5 (r1 · tệp đã đổi)**
  Người dùng thấy gì: Phép kiểm dòng cảnh báo trên thẻ và bảng điều kiện còn lỏng: nếu chữ «qua hàm» gắn nhầm vào eval khác hay nêu sai tệp, kiểm tra vẫn có thể xanh.
  Căn cứ: Rủi ro chỉ là cảnh báo hiển thị sai chỗ mà test không bắt; người đọc thẻ thấy được và sửa bằng sửa test rẻ về sau.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (assert khuôn trong khi lời hứa là quan hệ giữa các số): CD-9 không kiểm «sau M» và không kiểm danh sách đổi trạng thái có đủ (r1 · tệp đã đổi)**
  Người dùng thấy gì: Bộ đếm số cờ trước và sau vòng có thể đếm sai hoặc sót vài dòng đổi trạng thái mà kiểm tra vẫn xanh, nên con số đưa vào báo cáo chưa được ghim chặt.
  Căn cứ: Con số chỉ để đọc tham khảo, không đổi phán quyết; sai số nếu có sẽ lộ khi đối chiếu tay, nên chấp nhận và khai giới hạn.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (ma trận không ghim số phần tử): CD-2 tự tính «n/n ô» từ chính mảng, không có assert số ô viết trước (r1 · tệp đã đổi)**
  Người dùng thấy gì: Nếu ai đó bớt một ca khỏi bộ kiểm hình thức cờ thì kiểm tra vẫn xanh mà không báo thiếu ca.
  Căn cứ: Hậu quả nhẹ, chỉ làm bộ kiểm co lại âm thầm; không ảnh hưởng người dùng và dễ thấy khi đọc diff, không đáng mở việc riêng.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 2 (fixture rút gọn theo đúng khoá của bên đọc): ca thật CD-8 chỉ giữ những dòng có chữ merge-base/mergeBase cùng khối nhập (r1 · tệp đã đổi)**
  Người dùng thấy gì: Con số «13/13 ca thật» đo trên bản rút gọn của tệp thật, nên những lỗi phụ thuộc ngữ cảnh quanh dòng (khối chú thích, chuỗi nhiều dòng) chưa được thử trên tệp nguyên vẹn.
  Căn cứ: Là giới hạn của cách đo đã được hợp đồng chọn; người dùng không mất gì, nhưng cần ghi rõ để không đọc thành «đã kiểm trên tệp thật».
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
