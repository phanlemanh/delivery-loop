# Review findings: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh (round 2)

## Trong hợp đồng

Không có finding nào map được vào AC.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Bộ nhớ hãm nhịp đặt ở mức module, không theo mẫu trạng thái-trong-tiến-trình đã có (closure của taoVong), nên rò giữa các lần gọi motNhip**
  Người dùng thấy gì: Khi chạy thật, người dùng không thấy khác gì. Chỉ có nguy cơ về sau: một ca kiểm thử dựng lại đợt cùng chỗ mà quên dời đồng hồ thì có thể bỏ qua âm thầm một lời gọi và cho kết quả xanh hoặc đỏ sai.
  Căn cứ: Hậu quả nhẹ, chỉ ảnh hưởng người viết kiểm thử về sau, không mất dữ liệu và không đổi hành vi thật; sửa được sau với giá rẻ.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 — tuyên hãm cả LỚP lời gọi gh nhưng chỉ có điểm-case cho `gh pr list --head`; nhánh hãm `gh pr view` của mục không có phép đo nào**
  Người dùng thấy gì: Nếu ai đó gỡ mất giới hạn một lần mỗi phút khi hỏi trạng thái của các PR đang chờ người bấm, bộ kiểm thử vẫn xanh. Khi đó máy có thể hỏi GitHub hàng trăm lần mỗi giờ cho mỗi PR chờ lâu, tốn lượt gọi mà người dùng không biết.
  Căn cứ: Hậu quả là tốn lượt gọi GitHub chứ không mất dữ liệu hay làm sai kết quả gộp, nên chấp nhận được và ghi lại; thêm một ca đo bù sau cũng rẻ.
  file: `tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Bộ phát lịch gọi git fetch, gh pr list và git diff mỗi nhịp 5 giây cho mọi hàng đã ký, lách qua nhịp hãm fetch có sẵn (r1 · tệp đã đổi)**
  Người dùng thấy gì: Khi đợt có PR đã ký đang chờ gộp, máy lấy dữ liệu từ GitHub liên tục mỗi vài giây thay vì thưa hơn. Người dùng không thấy sai kết quả, nhưng tốn công máy và có thể chạm giới hạn gọi GitHub nếu nhiều PR chờ cùng lúc.
  Căn cứ: Hậu quả nhẹ với người dùng vì kết quả vẫn đúng và tự hết khi PR gộp; chỉ tốn tài nguyên máy, và chỉnh lại sau này không đắt.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: medium
  Đề xuất: known-limits

- **Mục bam-gop rơi vào «việc chờ» của giám sát: lịch 30′ nhắn giám sát lặp lại về việc chỉ người làm được (r1)**
  Người dùng thấy gì: PR chỉ người được bấm gộp có thể khiến máy nhắn đánh thức giám sát lặp lại mỗi nửa giờ về việc giám sát không được làm, và báo chẩn đoán thiếu suốt thời gian đó. Người dùng chịu thông báo thừa và tốn công máy cho tới khi tự bấm gộp.
  Căn cứ: Gây nhiễu và tốn token lặp lại nhưng không mất dữ liệu và tự hết khi PR được gộp; sửa đúng chỗ khá rẻ nhưng là hành vi ngoài hợp đồng nên cần việc riêng.
  file: `plugins/dispatch/scripts/viec-cho.mjs`
  severity: medium
  Đề xuất: new-contract

- **Bộ phát lịch gọi `gh pr list` và `git fetch origin <nhánh chính>` cho mỗi hàng đã ký ở MỌI nhịp 5 giây, không có bộ đệm hay giới hạn tần suất (r1 · tệp đã đổi)**
  Người dùng thấy gì: Với mỗi PR đã ký đang chờ, máy gọi GitHub và tải nhánh chính ở từng nhịp ngắn, nên vài PR chờ cùng lúc có thể ăn hết hạn mức gọi GitHub của đợt. Lúc đó các thao tác khác của đợt có thể lỗi mà không ai được báo.
  Căn cứ: Rủi ro thật nhưng chỉ xảy ra khi nhiều PR chờ lâu cùng lúc; người dùng thử lại hoặc chờ hạn mức hồi được, không mất dữ liệu, nên ghi giới hạn và theo dõi là đủ.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 — Assertion âm-tính-một-mình: hai hàng «CI đỏ» và «khoá merge đang do phiên khác giữ» của AC-6 chua-toi-buoc-gop không ghim lý do chặn (r1 · tệp đã đổi)**
  Người dùng thấy gì: Bộ kiểm tra có thể báo xanh cho trường hợp CI đỏ hay khoá bận dù lệnh bị chặn vì lý do khác. Người dùng không bị ảnh hưởng trực tiếp, nhưng độ tin của bộ kiểm tra kém hơn ở hai trường hợp này.
  Căn cứ: Không ảnh hưởng người dùng cuối, chỉ làm bằng chứng kiểm thử lỏng hơn; có thể bổ sung sau với chi phí thấp.
  file: `tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — Ma trận có «số hàng kiểm» tự đúng: so = ROWS.length được so với chính hằng số của nó (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một con số đếm trong bộ kiểm tra luôn tự đúng nên không bắt được lỗi nếu thiếu hàng kiểm. Người dùng không bị ảnh hưởng vì các trường hợp thiếu hiện vẫn báo đỏ bằng đường khác.
  Căn cứ: Hậu quả gần như không có với người dùng và các nhánh thiếu hàng vẫn đỏ; sửa không đáng công.
  file: `tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs`
  severity: low
  Đề xuất: wont-fix

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
