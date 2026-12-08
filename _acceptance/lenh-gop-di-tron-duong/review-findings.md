# Review findings: lenh-gop-di-tron-duong (round 2)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **`xin ghim-lai` chặn cả hồ sơ đã gộp, trong khi bộ phát lịch và luật mẫu đều miễn ca này**
  Người dùng thấy gì: Khi chế độ chỉ ghim lại đầu hàng gộp đang bật, một dãy vừa gộp xong hồ sơ muốn ghim lại hồ sơ đó sẽ bị từ chối, dù tài liệu hứa là cho qua. Người dùng phải đi đường vòng bằng tay.
  Căn cứ: Chỉ chạm một chế độ tuỳ chọn, hậu quả là bị từ chối và người dùng thử lại hoặc đi đường khác được, không mất dữ liệu.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **vung-phu-kho.cjs ra xanh suông khi `--slug` sai hay thiếu giá trị, và coi `--base` hỏng là «mọi mục đều mới»**
  Người dùng thấy gì: Gõ sai tên hồ sơ hoặc truyền mốc so sánh hỏng, lệnh kiểm có thể báo đạt dù chưa kiểm gì, hoặc báo lỗi với lý do sai. Người đọc kết quả có thể tin nhầm là đã được kiểm.
  Căn cứ: Là công cụ phụ khi gõ sai tham số, người dùng chạy lại là thấy, ít khi gây hại thật và không mất dữ liệu.
  file: `plugins/acceptance-gate/scripts/vung-phu-kho.cjs`
  severity: low
  Đề xuất: known-limits

- **ve-sinh-ghim.mjs không bắt lỗi git ở bước dọn, nên lỗi hạ tầng ra mã 1 trùng nghĩa «lệnh đỏ còn đỏ»**
  Người dùng thấy gì: Khi thư mục không phải kho git hoặc git lỗi lúc dọn, lệnh báo lỗi giống hệt trường hợp vật còn đỏ. Phiên thợ có thể đi sửa sai chỗ.
  Căn cứ: Chỉ xảy ra khi môi trường hỏng, nhầm hướng sửa tốn thời gian nhưng không mất dữ liệu và chạy lại được.
  file: `plugins/dispatch/scripts/ve-sinh-ghim.mjs`
  severity: low
  Đề xuất: known-limits

- **ve-sinh-ghim ghi đè và làm mất bản .env* đã cất khi chỗ cũ đã có tệp mới**
  Người dùng thấy gì: Nếu lượt trước bị ngắt giữa chừng rồi có tệp cấu hình mới ở chỗ cũ, bản cất cũ bị xoá âm thầm dù lệnh báo là giữ. Tệp này thường chứa bí mật nên không lấy lại được.
  Căn cứ: Mất dữ liệu trong im lặng và không khôi phục được, nhưng chỉ xảy ra khi lượt trước bị giết giữa chừng và có tệp mới trùng chỗ, nên hiếm. Nên sửa trong một việc riêng.
  file: `plugins/dispatch/scripts/ve-sinh-ghim.mjs`
  severity: medium
  Đề xuất: new-contract

- **`xin ghim-lai` từ chối cả đơn ghim hồ sơ đã gộp, trái với ngoại lệ của bộ phát lịch và tài liệu**
  Người dùng thấy gì: Dãy vừa gộp xong muốn ghim lại hồ sơ đã gộp sẽ bị bảo xin quyền gộp trước, dù không cần. Người dùng phải lách bằng tay.
  Căn cứ: Chỉ gây vướng ở một chế độ tuỳ chọn, thử lại hoặc đi đường khác được, không mất dữ liệu.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc): VS-4/VS-5/VS-6 tự dựng dòng `repin-do` của run-log thay vì để repin-lane.mjs --write ghi**
  Người dùng thấy gì: Bài kiểm tra tự dựng dữ liệu sổ nên nếu khuôn sổ thật đổi thì bài kiểm tra vẫn xanh trong khi tính năng đã hỏng. Người dùng có thể nhận một lần báo đạt không đáng tin.
  Căn cứ: Là điểm yếu của bài kiểm tra, chỉ lộ khi khuôn sổ đổi sau này, không ảnh hưởng người dùng hôm nay.
  file: `tests/dieu-phoi/loi/ve-sinh-ghim.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (chiều đỏ không phân biệt bắt-đúng-lỗi với lệnh ném): AC-6-do và AC-5-do cau-cu cùng lớp với AC-1-do/AC-2-do đã ghi sổ**
  Người dùng thấy gì: Hai bài kiểm tra lỗi có thể báo đỏ vì một lỗi khác với lỗi định bắt, nên khó biết đúng chỗ hỏng. Tính năng gộp vẫn chạy đúng cho người dùng.
  Căn cứ: Chỉ làm bài kiểm tra kém chính xác khi chẩn đoán, người dùng không gặp lỗi và sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
  severity: low
  Đề xuất: known-limits

- **README của dispatch vẫn ghi lệnh gộp «chặn PR nháp», sai với hành vi mới (tự chuyển sẵn sàng PR nháp máy mở khi hồ sơ đã thông) (r1 · tệp đã đổi)**
  Người dùng thấy gì: Tài liệu vận hành vẫn nói lệnh gộp chặn mọi PR nháp, nên người đọc có thể tưởng lệnh không tự chuyển sẵn sàng và làm tay thừa, hoặc không biết lối ngoài hàng nay đòi bản uỷ quyền.
  Căn cứ: Chỉ gây hiểu lầm khi đọc tài liệu, không làm mất hay sai dữ liệu, người dùng thử lệnh là thấy hành vi thật, và sửa chữ rất rẻ.
  file: `plugins/dispatch/README.md`
  severity: low
  Đề xuất: known-limits

- **lenhKeMayThong coi «có đợt trong kho» là «trong đợt»: in lệnh của dãy mà lệnh ấy sẽ ném lỗi (r1 · tệp đã đổi)**
  Người dùng thấy gì: Khi kho có đợt đang chạy nhưng người gõ lệnh đứng ngoài dãy hoặc đợt không cho tự gộp, câu từ chối chỉ một lệnh mà lệnh ấy sẽ báo lỗi, nên người phải tự đoán lối gộp đúng.
  Căn cứ: Chỉ gặp ở tình huống biên, người dùng không mất dữ liệu và tự gộp tay được sau một lần thử, còn sửa cần phân biệt thêm trạng thái đợt.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc): gh giả trả sẵn tên sự kiện dòng thời gian mỗi dòng một tên, bỏ qua đối số --paginate và --jq của lời gọi (r1 · tệp đã đổi)**
  Người dùng thấy gì: Nếu lời gọi lấy lịch sử PR bị sai cách, công cụ có thể không thấy việc người đã chuyển PR về nháp và tự chuyển sẵn sàng một PR người đang giữ, mà bộ kiểm thử vẫn báo xanh.
  Căn cứ: Hậu quả nhẹ và chỉ xảy ra với PR có lịch sử dài; người dùng còn thấy và đảo được việc chuyển trạng thái PR, còn sửa bộ đo thì để vòng sau.
  file: `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (chiều đỏ không phân biệt bắt-đúng-lỗi với hỏng-đường): điều kiện đỏ của AC-1-do và AC-2-do cũng nổ khi bản tiêm không gộp hoặc ném lỗi (r1 · tệp đã đổi)**
  Người dùng thấy gì: Khi kiểm thử cố ý phá lệnh, nó có thể báo đỏ vì lệnh hỏng chứ không phải vì đúng lỗi thiếu ghi sổ dùng quyền, nên người đọc khó biết bộ kiểm có thật bắt đúng lỗi không.
  Căn cứ: Không ảnh hưởng người dùng cuối, chỉ làm bằng chứng kiểm thử kém sắc; khai thành giới hạn là đủ và sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

⚠ Cụm ngoài vùng phủ: 2/7 lỗi rơi vào file không bộ đo nào phủ (plugins/acceptance-gate/scripts/vung-phu-kho.cjs, tests/dieu-phoi/loi/ve-sinh-ghim.test.mjs) — dừng và quyết: mở rộng hợp đồng hay rút phạm vi.
