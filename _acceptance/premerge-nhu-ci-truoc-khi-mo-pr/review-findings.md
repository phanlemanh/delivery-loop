# Review findings: premerge-nhu-ci-truoc-khi-mo-pr (round 2)

## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Hình dạng 3: TK6 kiểm chuỗi có mặt trong dòng lệnh của cha, trong khi AC-6 hứa một quan hệ (không có lớp `sh -c` giữa lõi và lưới); với một lệnh `sh -c` đơn thì phép đo này không đỏ được**
  Người dùng thấy gì: Lưới chạy trước khi đẩy vẫn được gọi đúng cách như hứa. Chỉ có bài kiểm tra canh chừng điều đó chưa bắt được một kiểu sửa sai hiếm, nên nếu sau này ai đó đổi cách gọi lưới thì bài kiểm tra có thể không báo đỏ.
  Căn cứ: Không ảnh hưởng người dùng hôm nay vì cách gọi hiện tại đúng, chỉ là lưới an toàn của bài kiểm tra hơi thưa; để lại thành giới hạn đã biết rẻ hơn nhiều so với dựng thêm một vòng đo lại thước đo.
  file: `tests/workflows/truoc-khi-day.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **pr-san-sang now exits 2 with a multi-line lưới block, but SKILL still tells the session to report exactly one line, which drops the hồ sơ names (r1)**
  Người dùng thấy gì: Khi lưới chặn lần đẩy, phiên làm việc có thể chỉ báo lại dòng đầu và làm rơi tên hồ sơ bị chặn. Người dùng thấy bị chặn mà không biết hồ sơ nào cần xử lý.
  Căn cứ: Hậu quả nhẹ vì thông tin đầy đủ vẫn có ở đầu ra của lệnh, người dùng chạy lại là thấy; sửa lời hướng dẫn sau này rẻ.
  file: `plugins/feature-loop/skills/feature-loop/SKILL.md`
  severity: medium
  Đề xuất: known-limits

- **The session hook always checks HEAD, not the ref actually being pushed (r1)**
  Người dùng thấy gì: Nếu đẩy một nhánh khác với nhánh đang đứng, lưới có thể kiểm nhầm nhánh: chặn oan một lần đẩy hợp lệ hoặc cho qua nhánh sẽ đỏ trên CI.
  Căn cứ: Chỉ xảy ra với cách đẩy ít gặp, kết quả sai nhưng không mất dữ liệu và CI vẫn là lưới cuối; nên khai rõ giới hạn trước khi quyết sửa.
  file: `plugins/feature-loop/scripts/truoc-khi-day.mjs`
  severity: medium
  Đề xuất: known-limits

- **pr-san-sang passes the lưới a different base from the --base it targets the PR at (r1)**
  Người dùng thấy gì: Với PR nhắm vào nhánh không phải nhánh chính, lưới kiểm trên nền khác với CI, nên có thể chặn oan hoặc bỏ sót lỗi.
  Căn cứ: Chỉ ảnh hưởng ca PR không nhắm nhánh chính, hiếm; CI vẫn bắt lại nên người dùng không mất gì ngoài một lượt chạy thừa hoặc thiếu.
  file: `plugins/feature-loop/scripts/pr-san-sang.mjs`
  severity: low
  Đề xuất: known-limits

- **Circular import between pr-san-sang.mjs and truoc-khi-day.mjs (r1)**
  Người dùng thấy gì: Hai phần của công cụ gọi lẫn nhau theo vòng; hiện vẫn chạy đúng, người dùng không thấy ảnh hưởng nào.
  Căn cứ: Không có hậu quả nào với người dùng hôm nay, chỉ là rủi ro bảo trì về sau; chi phí tách module vượt xa lợi ích.
  file: `plugins/feature-loop/scripts/truoc-khi-day.mjs`
  severity: low
  Đề xuất: wont-fix

- **Bước soi trước chữ ký nuốt mọi lỗi khác Loi mã 2: hồ sơ chờ ký được cho đi mà không có dòng nào báo (r1)**
  Người dùng thấy gì: Khi bước kiểm bằng chứng cũ của hồ sơ chờ ký gặp lỗi lạ, lần đẩy vẫn đi qua mà không báo gì, nên người dùng tưởng bằng chứng còn mới.
  Căn cứ: Cho qua im lặng có thể dẫn tới một lượt CI đỏ không cần thiết, nhưng người dùng tự thấy và thử lại được; lỗi chỉ xảy ra khi môi trường git hỏng.
  file: `plugins/feature-loop/scripts/truoc-khi-day.mjs`
  severity: medium
  Đề xuất: known-limits

- **Móc đọc khoá `recheck` khác cách lưới đọc, nên có thể chặn những chỗ CI không chặn (r1)**
  Người dùng thấy gì: Nếu cấu hình ghi giá trị kiểm lại theo dạng có ngoặc kép hoặc thụt lề, lần đẩy có thể bị chặn dù CI sẽ không làm đỏ.
  Căn cứ: Chỉ xảy ra với cách viết cấu hình hiếm, hậu quả là chặn oan một lần đẩy và người dùng sửa cách viết là xong.
  file: `plugins/feature-loop/scripts/truoc-khi-day.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 — tuyên «ma trận toàn phần viết trước» cho bảng lớp nhưng ca đo chỉ có điểm-case, không có ma trận số assert = số ô (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một số tổ hợp lớp và trạng thái hồ sơ chưa có phép thử riêng, nên nếu bảng phân loại lệch khỏi thiết kế thì có thể không ai hay.
  Căn cứ: Hành vi chính đã được thử ở các ca đại diện; rủi ro là một ô hiếm bị phân loại sai âm thầm, sửa sau bằng cách thêm ca là rẻ.
  file: `tests/workflows/truoc-khi-day.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 3 — dòng «bằng chứng cũ» móc tự dựng cho hồ sơ chờ ký hứa TRÙNG dòng CI in sau khi ký, nhưng ca chỉ assert chuỗi có mặt (r1 · tệp đã đổi)**
  Người dùng thấy gì: Dòng cảnh báo bằng chứng cũ cho hồ sơ chờ ký có thể khác chữ với dòng CI sẽ in sau khi ký, nên người dùng có thể thấy hai thông báo không khớp nhau.
  Căn cứ: Chỉ lệch về chữ hoặc danh sách tệp, không làm mất dữ liệu và người dùng vẫn nhận ra hồ sơ cần xử lý.
  file: `tests/workflows/truoc-khi-day.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 1 — «mau 6/6 co trong luoi» grep MÃ NGUỒN của lưới thay vì đầu ra; hai hàng bảng chỉ được đo bằng phép grep này (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một phép kiểm trong bộ thử đối chiếu với văn bản mã thay vì đầu ra thật, nên có thể báo xanh khi lưới đổi chữ; hiện chưa sai.
  Căn cứ: Hôm nay kết quả vẫn đúng và người dùng không bị ảnh hưởng; chi phí dựng ca đo đầu ra thật cho hai hàng này lớn hơn rủi ro.
  file: `tests/workflows/truoc-khi-day.test.mjs`
  severity: low
  Đề xuất: wont-fix

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
