# Review findings: viec-cho-bao-dung (round 2)

## Trong hợp đồng

Không có.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): hàng «thêm yêu cầu giám sát trả lời» của VB-12 không chạm điều kiện phân biệt loại yêu cầu**
  Người dùng thấy gì: Chưa có bài kiểm thật sự giữ quy tắc: khi một dãy còn chờ máy hay giám sát trả lời thì lúc nó đứng rảnh không gọi thêm. Nếu sau này ai làm hỏng quy tắc này, giám sát có thể bị gọi thừa mà bộ kiểm vẫn báo đạt.
  Căn cứ: Hậu quả nhẹ, chỉ là có thể thêm một lần gọi thừa trong tương lai, không mất hay lộ dữ liệu, và bổ sung bài kiểm sau này rẻ.
  file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (assert một trường có mặt thay vì quan hệ trước/sau): VB-10 khai «đơn đang chờ còn nguyên» nhưng chỉ so trường loai**
  Người dùng thấy gì: Bài kiểm chưa phát hiện được nếu bản mới lỡ đổi giờ xin hay thông tin khác của đơn đang chờ, việc có thể làm lệch thứ tự cấp lượt.
  Căn cứ: Chưa thấy đơn bị đổi thật, không lộ dữ liệu, hạn chế này đã được ghi trong hồ sơ, và siết bài kiểm sau này rẻ.
  file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Nguồn «máy cần người xem» của viecChuKho không có phép đo nào: xoá nhánh ấy VB-11 vẫn xanh (r2)**
  Người dùng thấy gì: Danh sách việc chờ anh hiện vẫn gồm cả lời báo máy cần người xem, nhưng chưa bài kiểm nào giữ điều đó. Nếu sau này chỗ ấy hỏng, khi nối lại đợt anh có thể không được nhắc về lời báo máy mà không ai hay.
  Căn cứ: Hôm nay người dùng chưa gặp hậu quả nào và không mất hay lộ dữ liệu; rủi ro chỉ xuất hiện khi có lần sửa sau, và bổ sung kiểm về sau là việc rẻ.
  file: `plugins/dispatch/scripts/viec-cho.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): VB-12 khai hàng «chờ máy trả lời mà gọi» nhưng hàng ấy không chạm điều kiện phân biệt loại yêu cầu (r2)**
  Người dùng thấy gì: Khi một dãy đang chờ máy hay giám sát trả lời mà anh gõ vào phiên của nó, việc không gọi oan giám sát chưa được bài kiểm nào giữ chắc. Nếu sau này chỗ ấy hỏng, giám sát có thể bị gọi thừa mà bộ kiểm vẫn báo đạt.
  Căn cứ: Bản hiện tại chạy đúng; nếu hỏng về sau thì hậu quả là một lần gọi giám sát thừa, không mất hay lộ dữ liệu, và thêm một ca kiểm sau là rẻ.
  file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (assert giá trị có mặt thay vì quan hệ trước/sau khi thức): VB-12 đọc «còn trên bảng» từ trạng thái ghi TRƯỚC lúc giám sát thức (r2)**
  Người dùng thấy gì: Bài kiểm chưa thật sự xác nhận rằng sau khi giám sát đã thức, việc đang chờ anh vẫn còn trên bảng của anh. Nếu sau này việc ấy bị rơi khỏi bảng, bộ kiểm vẫn báo đạt và anh có thể không biết có phiên đang chờ mình.
  Căn cứ: Hôm nay chưa có hậu quả cho người dùng và không mất dữ liệu; sửa bài kiểm về sau rất rẻ, người ký có thể đảo đề xuất nếu coi việc rơi khỏi bảng là nặng.
  file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): `viecChuKho` tuyên liệt MỌI việc chờ chủ kho, nguồn «máy cần người xem» không có ca nào (r2)**
  Người dùng thấy gì: Lời báo máy cần người xem trong danh sách việc chờ anh chưa có bài kiểm nào giữ. Nếu nó hỏng, lời nhắc khi nối lại đợt sẽ thiếu mục này mà bộ kiểm không báo.
  Căn cứ: Cùng một lỗ với mục về nguồn lời báo máy ở trên: hiện đang chạy đúng, không mất hay lộ dữ liệu, bổ sung kiểm sau là rẻ.
  file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Lệnh nối lại đợt vẫn lấy «việc chờ anh» từ mục viec-cho, nên câu can-nguoi và nút gộp biến khỏi lời báo chủ kho (r1)**
  Người dùng thấy gì: Khi nối lại một đợt, lời báo «việc chờ anh» có thể không còn nhắc câu đang hỏi chủ kho và yêu cầu gộp đang đợi bấm. Giám sát bị gọi dậy để chuyển câu hỏi có thể không thấy câu nào để chuyển.
  Căn cứ: Hậu quả khá nặng vì chủ kho có thể bỏ sót việc chỉ mình làm được; không mất dữ liệu và bảng của chủ kho vẫn hiện, nhưng phải tự mở bảng mới thấy.
  file: `plugins/dispatch/scripts/viec-cho.mjs`
  severity: high
  Đề xuất: new-contract

- **Phép đo E11 đếm ca bị bỏ (# SKIP) là ca xanh (r1)**
  Người dùng thấy gì: Ở nơi không có đủ lịch sử để so với bản cũ, phép đo vẫn có thể báo đạt dù một số bài kiểm không hề chạy.
  Căn cứ: Người dùng sản phẩm không thấy gì và không mất dữ liệu; rủi ro là người ký tin nhầm vào con số bài đạt, và sửa sau vẫn rẻ.
  file: `_acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh`
  severity: medium
  Đề xuất: known-limits

- **Câu can-nguoi chưa đóng làm giám sát mù với dãy đã đứng rảnh: cả hai đường gọi cùng im (r1)**
  Người dùng thấy gì: Nếu một dãy đã được chủ kho trả lời nhưng quên đóng câu hỏi, rồi lại đứng chờ người, giám sát sẽ không được gọi nữa. Dãy đó có thể đứng im lâu mà không ai hay.
  Căn cứ: Hậu quả nặng vì đi ngược mục tiêu không để việc đứng mà không ai biết; không mất dữ liệu, nhưng người dùng khó tự nhận ra để gỡ.
  file: `plugins/dispatch/scripts/viec-cho.mjs`
  severity: medium
  Đề xuất: new-contract

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): VB-2 khai ba lối hết đứng nhưng không hàng nào cô lập điều kiện «máy thôi báo nặng» (r1)**
  Người dùng thấy gì: Hiện chưa có bài kiểm riêng cho trường hợp máy hết nặng trong khi đơn vẫn chờ. Nếu sau này ai làm hỏng chỗ đó, giám sát có thể bị gọi oan mà bộ kiểm không báo rõ.
  Căn cứ: Hôm nay người dùng không gặp lỗi nào; rủi ro chỉ đến khi có lần sửa sau, và bổ sung bài kiểm khi đó vẫn rẻ.
  file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (đếm chuỗi có mặt thay vì quan hệ): bo-dieu-phoi.sh đếm cả ca «# SKIP» là ca xanh (r1)**
  Người dùng thấy gì: Bài kiểm bị bỏ qua vẫn được tính là đạt trong con số tổng, nên báo cáo có thể trông đầy đủ hơn thực tế.
  Căn cứ: Không ảnh hưởng người dùng sản phẩm hay dữ liệu; chỉ làm con số người ký đọc kém chính xác ở nơi thiếu lịch sử, sửa sau rẻ.
  file: `_acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (so tổng số thay vì quan hệ giữa hai tập ca): mốc 1106 không bắt được bộ kiểm bị rút bớt (r1)**
  Người dùng thấy gì: Nếu một vài bài kiểm cũ bị xoá, phép đo tổng số vẫn có thể báo đạt vì bài mới bù vào.
  Căn cứ: Người dùng không gặp gì; việc xoá bài kiểm vẫn lộ ra khi xem thay đổi, nên chấp nhận được và sửa sau rẻ.
  file: `_acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (assert một giá trị có mặt thay vì quan hệ trước = sau): VB-10 nói «đơn còn nguyên» nhưng chỉ kiểm trường `loai` (r1)**
  Người dùng thấy gì: Bài kiểm chưa phát hiện được nếu bản mới lỡ đổi giờ xin hay thông tin khác của đơn đang chờ, việc có thể làm lệch thứ tự cấp lượt.
  Căn cứ: Chưa thấy lỗi thật nào; nếu có thì chỉ lệch thứ tự chờ chứ không mất việc, và siết bài kiểm sau vẫn rẻ.
  file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (âm tính không ghim thông điệp): các ca từ chối của `yeu-cau-xong` chỉ kiểm mã thoát 1 (r1)**
  Người dùng thấy gì: Bài kiểm chưa phân biệt được lệnh đóng câu bị từ chối đúng lý do với bị hỏng vì lý do khác.
  Căn cứ: Người dùng không bị ảnh hưởng và không dữ liệu nào bị đổi trong cả hai trường hợp; bổ sung sau rất rẻ.
  file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chi tiết kỹ thuật của lượt này

### t1 — tests/dieu-phoi/viec-cho-bao-dung.test.mjs:1059 (medium, nguồn: measurement)

Hàng `canh({ go: true, them: 'khac' })` mang câu ghim CAU12.may «chờ máy trả lời mà gọi». Trong `canh`, người gõ ở T0+2 phút (dòng 1041), còn yêu cầu `khac` mới ghi ở T0+3 phút (dòng 1043). Vì vậy yêu cầu ấy không bao giờ có dấu `da-noi`, và hàng im vì cùng lý do với hàng «thêm câu mới chưa ai gõ», không phải vì loại yêu cầu. Đã thử trên bản sao HEAD: gỡ cả hai chỗ `!choMayTraLoi(...)` ở hook-cho-nguoi.mjs (trong `daNoi` và nhánh UserPromptSubmit), VB-12 vẫn xanh. Ca thiếu là yêu cầu `khac` có TRƯỚC lúc người gõ, rồi dãy đứng rảnh. Không mutant nào trong m1-m4 nhắm điều kiện này, và CAU12.moi, CAU12.may không được mutant nào ghim.

Phân loại: finding nói bài kiểm của một vế AC-12 không đủ nhạy, không chỉ ra hành vi sản phẩm nào vi phạm AC-12; lỗ ở thước không làm tiêu chí đó thất bại.

### t2 — tests/dieu-phoi/viec-cho-bao-dung.test.mjs:949 (low, nguồn: measurement)

AC-10 và E10 hứa đơn do gói cũ ghi «còn nguyên» sau khi gói mới chạy nhịp. Assert là `hangMoi('đơn đang chờ', 's4', docJ(.../xin/P1-s4.json)?.loai)`: chỉ kiểm tệp còn và `loai` là s4, vốn đã nằm trong tên tệp. Ca không chụp nội dung đơn trước nhịp của gói mới để so sau nhịp. Nếu gói mới ghi lại đơn mà đổi `luc` (giờ xin quyết thứ tự hàng), `slug` hay `worktree`, hàng này vẫn xanh. Phép đo đúng là so nguyên nội dung tệp trước và sau.

Phân loại: finding chỉ ra phép đo của AC-10 yếu, không chỉ ra đơn đang chờ bị đổi thật; hợp đồng cũng đã ghi đúng điểm này ở Notes (Ngoài-7) như hạn chế đề xuất ghi nhận.

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
