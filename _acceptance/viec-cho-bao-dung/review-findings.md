# Review findings: viec-cho-bao-dung (round 1)

## Trong hợp đồng

Không có.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Lệnh nối lại đợt vẫn lấy «việc chờ anh» từ mục viec-cho, nên câu can-nguoi và nút gộp biến khỏi lời báo chủ kho**
    Người dùng thấy gì: Khi nối lại một đợt, lời báo «việc chờ anh» có thể không còn nhắc câu đang hỏi chủ kho và yêu cầu gộp đang đợi bấm. Giám sát bị gọi dậy để chuyển câu hỏi có thể không thấy câu nào để chuyển.
    Căn cứ: Hậu quả khá nặng vì chủ kho có thể bỏ sót việc chỉ mình làm được; không mất dữ liệu và bảng của chủ kho vẫn hiện, nhưng phải tự mở bảng mới thấy.
    file: `plugins/dispatch/scripts/viec-cho.mjs`
    severity: high
    Đề xuất: new-contract

- **Phép đo E11 đếm ca bị bỏ (# SKIP) là ca xanh**
    Người dùng thấy gì: Ở nơi không có đủ lịch sử để so với bản cũ, phép đo vẫn có thể báo đạt dù một số bài kiểm không hề chạy.
    Căn cứ: Người dùng sản phẩm không thấy gì và không mất dữ liệu; rủi ro là người ký tin nhầm vào con số bài đạt, và sửa sau vẫn rẻ.
    file: `_acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh`
    severity: medium
    Đề xuất: known-limits

- **Câu can-nguoi chưa đóng làm giám sát mù với dãy đã đứng rảnh: cả hai đường gọi cùng im**
    Người dùng thấy gì: Nếu một dãy đã được chủ kho trả lời nhưng quên đóng câu hỏi, rồi lại đứng chờ người, giám sát sẽ không được gọi nữa. Dãy đó có thể đứng im lâu mà không ai hay.
    Căn cứ: Hậu quả nặng vì đi ngược mục tiêu không để việc đứng mà không ai biết; không mất dữ liệu, nhưng người dùng khó tự nhận ra để gỡ.
    file: `plugins/dispatch/scripts/viec-cho.mjs`
    severity: medium
    Đề xuất: new-contract

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): VB-2 khai ba lối hết đứng nhưng không hàng nào cô lập điều kiện «máy thôi báo nặng»**
    Người dùng thấy gì: Hiện chưa có bài kiểm riêng cho trường hợp máy hết nặng trong khi đơn vẫn chờ. Nếu sau này ai làm hỏng chỗ đó, giám sát có thể bị gọi oan mà bộ kiểm không báo rõ.
    Căn cứ: Hôm nay người dùng không gặp lỗi nào; rủi ro chỉ đến khi có lần sửa sau, và bổ sung bài kiểm khi đó vẫn rẻ.
    file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
    severity: medium
    Đề xuất: known-limits

- **Hình dạng 3 (đếm chuỗi có mặt thay vì quan hệ): bo-dieu-phoi.sh đếm cả ca «# SKIP» là ca xanh**
    Người dùng thấy gì: Bài kiểm bị bỏ qua vẫn được tính là đạt trong con số tổng, nên báo cáo có thể trông đầy đủ hơn thực tế.
    Căn cứ: Không ảnh hưởng người dùng sản phẩm hay dữ liệu; chỉ làm con số người ký đọc kém chính xác ở nơi thiếu lịch sử, sửa sau rẻ.
    file: `_acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh`
    severity: medium
    Đề xuất: known-limits

- **Hình dạng 3 (so tổng số thay vì quan hệ giữa hai tập ca): mốc 1106 không bắt được bộ kiểm bị rút bớt**
    Người dùng thấy gì: Nếu một vài bài kiểm cũ bị xoá, phép đo tổng số vẫn có thể báo đạt vì bài mới bù vào.
    Căn cứ: Người dùng không gặp gì; việc xoá bài kiểm vẫn lộ ra khi xem thay đổi, nên chấp nhận được và sửa sau rẻ.
    file: `_acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh`
    severity: low
    Đề xuất: known-limits

- **Hình dạng 3 (assert một giá trị có mặt thay vì quan hệ trước = sau): VB-10 nói «đơn còn nguyên» nhưng chỉ kiểm trường `loai`**
    Người dùng thấy gì: Bài kiểm chưa phát hiện được nếu bản mới lỡ đổi giờ xin hay thông tin khác của đơn đang chờ, việc có thể làm lệch thứ tự cấp lượt.
    Căn cứ: Chưa thấy lỗi thật nào; nếu có thì chỉ lệch thứ tự chờ chứ không mất việc, và siết bài kiểm sau vẫn rẻ.
    file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
    severity: low
    Đề xuất: known-limits

- **Hình dạng 4 (âm tính không ghim thông điệp): các ca từ chối của `yeu-cau-xong` chỉ kiểm mã thoát 1**
    Người dùng thấy gì: Bài kiểm chưa phân biệt được lệnh đóng câu bị từ chối đúng lý do với bị hỏng vì lý do khác.
    Căn cứ: Người dùng không bị ảnh hưởng và không dữ liệu nào bị đổi trong cả hai trường hợp; bổ sung sau rất rẻ.
    file: `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
    severity: low
    Đề xuất: known-limits

⚠ Cụm ngoài vùng phủ: 3/8 lỗi rơi vào file không bộ đo nào phủ (_acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh) — dừng và quyết: mở rộng hợp đồng hay rút phạm vi.
