# Review findings: release-3-10-0 (round 3)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Đầu tệp evals vẫn kể E7 «chiến dịch ghim lại» dù chủ kho đã rút AC-7/E7 khỏi mốc (r2 · tệp đã đổi)**
  Người dùng thấy gì: Người đọc hồ sơ của bản phát hành này có thể thấy một dòng nhắc tới bước «ghim lại» mà chủ kho đã bỏ khỏi bản này. Chỉ gây hiểu nhầm nhẹ khi đọc, không đổi bản người dùng nhận.
  Căn cứ: Chỉ là chữ chú thích thừa trong hồ sơ nội bộ, không ảnh hưởng gì tới người dùng và sửa lúc nào cũng được.
  file: `_acceptance/release-3-10-0/evals.yaml`
  severity: low
  Đề xuất: wont-fix

- **E2k kể «hai tệp ca mới của #153» nhưng cửa sổ chỉ thêm MỘT tệp ca, tệp còn lại là tệp sửa (r2 · tệp đã đổi)**
  Người dùng thấy gì: Dòng mô tả cho phép kiểm bộ test của gói Điều phối nói có hai tệp ca mới trong khi thực tế là một tệp mới và một tệp sửa. Bản phát hành người dùng nhận không bị ảnh hưởng, chỉ người đọc hồ sơ có thể đếm nhầm.
  Căn cứ: Sai lệch nhỏ trong lời mô tả nội bộ, người dùng không gặp và không mất gì, sửa sau rất rẻ.
  file: `_acceptance/release-3-10-0/evals.yaml`
  severity: low
  Đề xuất: known-limits

- **Lần thử lại cùng lượt sau BLOCKED có thể làm mất các mục mức vừa/thấp trong hợp đồng, rồi lượt chấm ra PASS (r1)**
  Người dùng thấy gì: Khi lượt chấm bị gián đoạn do hạ tầng rồi tự thử lại, các lỗi mức vừa hoặc thấp đã tìm thấy có thể biến mất và lượt chấm báo đạt dù còn lỗi. Người quyết có thể ký trên một kết luận sạch giả.
  Căn cứ: Hậu quả khá nặng vì kết luận đạt sai có thể lọt qua cổng, nhưng chỉ xảy ra khi lượt chấm vừa gián đoạn vừa có lỗi mức vừa/thấp, và người ký vẫn chạy lại được lượt chấm; nên sửa trong một vòng riêng.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: medium
  Đề xuất: new-contract

- **Sổ khoá một nguồn chưa cập nhật mục may_phu theo dạng danh sách và `loai: s4` (r1)**
  Người dùng thấy gì: Sổ chính sách chưa nói rằng bằng chứng của lượt chấm có thể được đo trên máy khác. Người đọc sổ để quyết chính sách sẽ không thấy đánh đổi này.
  Căn cứ: Chỉ là thiếu một dòng giải thích, không mất dữ liệu và không làm sai kết quả; ghi thành giới hạn đã biết rồi bổ sung ở mốc sau là đủ.
  file: `plugins/acceptance-gate/scripts/so-khoa.cjs`
  severity: low
  Đề xuất: known-limits

- **eval_blank_env: lượt chấm S4 và làn ghim lại chạy khác môi trường khi lệnh eval trùng lệnh suite (r1)**
  Người dùng thấy gì: Trong một trường hợp hiếm, lượt chấm và lượt ghim lại có thể chạy trong hai môi trường khác nhau nên một bên xanh còn bên kia đỏ. Người dùng có thể thấy kết quả không nhất quán giữa hai lần.
  Căn cứ: Chỉ xảy ra khi lệnh kiểm riêng trùng nguyên văn lệnh bộ test, hậu quả là kết quả lệch chứ không mất dữ liệu, và chạy lại là thấy; ghi giới hạn là đủ.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: low
  Đề xuất: known-limits

- **Lượt chấm chạy ở khe phụ không còn chặn được git fetch giữa lượt (r1)**
  Người dùng thấy gì: Khi lượt chấm chạy ở máy phụ, hệ thống vẫn cập nhật nhánh chính giữa chừng và có thể làm lượt chấm so với mốc đã dời. Kết quả chấm có thể lệch so với điều người ký tưởng mình đang xem.
  Căn cứ: Ảnh hưởng độ tin cậy của bằng chứng nhưng chỉ khi dùng máy phụ cho lượt chấm, tính năng mới và chưa kho nào bật; người dùng tự gỡ bằng cách chạy lại lượt chấm, nên sửa ở vòng riêng.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: medium
  Đề xuất: new-contract

- **Bàn giao tài khoản không thấy lượt chấm đang chạy ở khe phụ (r1)**
  Người dùng thấy gì: Khi chủ kho đổi tài khoản, hệ thống có thể tưởng lượt chấm ở máy phụ đã xong và cắt ngang nó. Lượt chấm mất công và phải chạy lại.
  Căn cứ: Mất một lượt chấm và tốn hạn mức tài khoản, nhưng không mất dữ liệu và chạy lại được; chỉ gặp khi đổi tài khoản đúng lúc dùng máy phụ, nên mở việc riêng.
  file: `plugins/dispatch/scripts/ban-giao.mjs`
  severity: medium
  Đề xuất: new-contract

- **Khai `tep_chu_ho_so` dạng chuỗi đơn bị bỏ qua mà không có dòng NOTE (r1)**
  Người dùng thấy gì: Nếu chủ kho khai danh sách tệp chủ hồ sơ bằng một giá trị đơn thay vì danh sách, khai báo bị bỏ qua mà không báo gì. Tệp chủ kho định loại ra vẫn bị tính là vật được chấm.
  Căn cứ: Chỉ là khai sai mà không được báo, hậu quả nhẹ và chủ kho sửa lại cách khai là xong; ghi giới hạn và nhắc ở mốc sau.
  file: `plugins/acceptance-gate/lib/evidence-core.cjs`
  severity: low
  Đề xuất: known-limits

- **s4-args phát `mayPhuS4` mà không kiểm tệp may-phu.mjs có tồn tại (r1)**
  Người dùng thấy gì: Nếu gói được nâng hoặc dọn đi giữa chừng, lượt chấm ở máy phụ sẽ đỏ vì thiếu tệp, giống như vật hỏng. Người dùng có thể bị một lượt từ chối oan.
  Căn cứ: Hiếm gặp, chỉ khi đổi gói giữa lúc đang chạy, và chạy lại sau khi cài lại gói là hết; hậu quả nhẹ nên ghi thành giới hạn.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (thiếu ma trận viết trước), kèm hình dạng 4 (chiều đỏ chỉ có vế âm): LS-7 lấy kỳ vọng của từng ô từ chính staleByPaths đang được đo (r1)**
  Người dùng thấy gì: Một ca kiểm tự tính kết quả mong đợi từ chính thứ nó đang đo, nên nếu thứ đó hỏng thì ca vẫn có thể báo xanh. Người dùng có thể tin vào một màu xanh chưa từng thử chiều đỏ.
  Căn cứ: Không ảnh hưởng người dùng cuối trực tiếp, chỉ làm lưới an toàn kém chặt hơn; sửa sau rẻ và không gấp, ghi giới hạn là đủ.
  file: `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc, không round-trip): MP-4 thay bên viết `tho --json` bằng một stub in object viết tay (r1)**
  Người dùng thấy gì: Ca kiểm nối hai phần của tính năng máy phụ dùng dữ liệu viết tay, nên nếu một phần đổi tên khoá mà phần kia không đổi theo thì ca vẫn xanh. Tính năng có thể hỏng mà không ai biết.
  Căn cứ: Rủi ro chỉ hiện khi sau này có người đổi tên khoá, và tính năng chưa kho nào bật; ghi giới hạn và bổ sung ca khi đụng vào vùng này.
  file: `tests/workflows/may-phu-s4.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (âm tính một mình, không ghim thông điệp): NMP-5 và S4P-2 chỉ so `quyet(...).ma === 2` (r1)**
  Người dùng thấy gì: Một số ca kiểm chỉ xác nhận lệnh bị chặn mà không xác nhận chặn đúng lý do. Một lệnh có thể bị chặn vì lý do khác mà không ai nhận ra.
  Căn cứ: Hậu quả rất nhẹ vì lệnh vẫn bị chặn đúng ý, chỉ lý do chưa được ghim; sửa tốn công hơn nhiều so với rủi ro nên chấp nhận và ghi vết.
  file: `tests/dieu-phoi/loi/nhieu-may-phu.test.mjs`
  severity: low
  Đề xuất: wont-fix

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
