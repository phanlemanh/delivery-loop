# Review findings: release-3-11-0 (lượt 2)

## Trong hợp đồng

Không có.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Lệnh CHANGELOG dặn dùng để đối chiếu mốc sau (`chay.sh cua-so <mốc-trước>`) luôn đỏ sau khi có thẻ v3.11.0, và không bao giờ đọc cửa sổ mới (r2)**
  Người dùng thấy gì: Người cắt mốc sau làm theo lời dặn trong ghi chú phát hành sẽ nhận danh sách rỗng kèm báo đỏ gọi tên nhầm các hồ sơ cũ, vì lời dặn đó không đọc được đợt mới.
  Căn cứ: Chỉ làm người cắt mốc sau mất công tìm hiểu, không đụng người dùng sản phẩm hay dữ liệu và không đổi kết quả mốc này, nên ghi lại hạn chế rồi sửa câu dặn khi cắt mốc kế là đủ.
  file: `_acceptance/release-3-11-0/chay.sh`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét cả lớp, chỉ có điểm-case): E8 «đọc từng phần» mục 3.11.0 nhưng câu hỏi bỏ sót khối «Điều kiện tin cậy», và inputs thiếu hồ sơ #164 (r2 · tệp đã đổi)**
  Người dùng thấy gì: Một vài đoạn trong ghi chú phát hành 3.11.0 không được lượt nghiệm thu đối chiếu với nguồn, nên câu sai ở đó có thể lọt tới kho nhận bản mới; đã từng có một câu sai lọt qua như vậy và đã được sửa tay.
  Căn cứ: Rủi ro là ghi chú nói sai ở phần ngoài sáu điểm đã hứa kiểm, không làm mất hay lộ dữ liệu và sửa chữ về sau rẻ, nên ghi nhận là hạn chế đã biết.
  file: `_acceptance/release-3-11-0/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (chỉ dựa mã thoát, không ghim thông điệp): E1 chứng AC-1 bằng mã thoát của cả vùng 3, bằng chứng không cho thấy P200 đã chạy (r2 · tệp đã đổi)**
  Người dùng thấy gì: Bằng chứng cho việc các gói mang cùng số phiên bản chỉ ghi rằng cả nhóm kiểm đã đạt, không cho thấy riêng phép kiểm số phiên bản đã thực sự chạy.
  Căn cứ: Đây là độ rõ của bằng chứng chứ chưa thấy số phiên bản nào sai, giới hạn đã được tự khai từ trước, không ảnh hưởng dữ liệu người dùng và bổ sung về sau rẻ.
  file: `_acceptance/release-3-11-0/evals.yaml`
  severity: low
  Đề xuất: known-limits

- **E8 không soi khối «Điều kiện tin cậy» và không nhận hồ sơ #164 làm đầu vào, nên lời khai sai trên đi qua xanh (r1 · tệp đã đổi)**
  Người dùng thấy gì: Phần ghi chú phát hành về điều kiện tin cậy không được bước kiểm nào đối chiếu, nên một câu sai ở đó vẫn có thể lọt tới người đọc dù mọi kiểm tra đều báo đạt.
  Căn cứ: Hậu quả nằm ở độ đúng của lời ghi chú chứ không làm hỏng hay mất dữ liệu của kho nhận, và người ký có thể tự đọc đối chiếu đoạn ấy trước khi gắn thẻ.
  file: `_acceptance/release-3-11-0/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (chỉ dựa mã thoát, không ghim thông điệp): E1 không ghim dòng P200 nên không phân biệt «P200 xanh» với «P200 không chạy» (r1 · tệp đã đổi)**
  Người dùng thấy gì: Kết quả đạt của bước kiểm số phiên bản không tự chứng tỏ bài kiểm đó đã thật sự chạy; nếu nó bị bỏ qua thì một số phiên bản lệch giữa các gói có thể không bị phát hiện.
  Căn cứ: Giới hạn này đã được khai sẵn trong hồ sơ, rủi ro thấp, không đụng dữ liệu người dùng và siết thêm sau này rất rẻ.
  file: `_acceptance/release-3-11-0/evals.yaml`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
