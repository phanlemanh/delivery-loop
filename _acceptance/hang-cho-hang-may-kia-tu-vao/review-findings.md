# Review findings: hang-cho-hang-may-kia-tu-vao (round 1)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Ô ngoài đợt được đọc bằng biểu thức tự viết thay vì bộ đọc frontmatter dùng chung (`truongFm`/`trangThaiQuyet`), nên lệch nghĩa với kit**
  Người dùng thấy gì: Nếu một ô đã dừng hoặc tạm gác được ghi theo kiểu khác thường (có nháy, viết hoa), hệ thống vẫn coi hàng đó là còn sống. Hàng đứng sau sẽ chờ im lặng, không có cờ vàng báo. Hôm nay các ô do kit tạo chưa ghi theo kiểu đó nên chưa ai gặp.
  Căn cứ: Hậu quả nhẹ và chỉ xảy ra khi ô bị ghi lệch dạng; người dùng thấy hàng chờ mãi và tự sửa ô là xong, không mất dữ liệu, còn sửa sâu thì phải đụng cách đọc chung của kit.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 — fixture ô cơ hội viết tay đúng khuôn tối giản của bộ đọc, không round-trip từ khuôn/bên ghi thật**
  Người dùng thấy gì: Phần kiểm tra tự động chỉ thử với ô viết giản lược, chưa thử với ô đúng dạng kit sinh ra có kèm chú thích. Nếu sau này ai đó sửa nhầm cách đọc ô, kiểm tra vẫn báo xanh trong khi hàng đã dừng có thể mất cờ báo.
  Căn cứ: Không ảnh hưởng người dùng hôm nay vì hành vi hiện tại đúng; rủi ro chỉ là một lần sửa sai sau này không bị bắt, và bổ sung ca thử sau này rẻ.
  file: `tests/dieu-phoi/hang-cho-hang-may-kia-tu-vao.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — bảng phủ khai quét lớp nhưng ô «mã chỉ có trên ô nhánh chính · có thật mà chưa gộp» không có ca, lấy cớ là «cùng nhánh mã với AC-2c» trong khi mã đi nhánh khác**
  Người dùng thấy gì: Trường hợp hàng đứng sau khai bằng mã mà chỉ có ô cơ hội của hàng kia trên nhánh chính, chưa gộp, chưa có ca kiểm tra riêng. Nếu có lỗi, hàng đứng sau có thể bị cờ vàng sai hoặc được giao sớm hơn lúc hàng kia gộp.
  Căn cứ: Là trường hợp hẹp (khai bằng mã thay vì tên), người dùng thấy được hàng chờ hoặc cờ lạ và đổi sang khai bằng tên là tránh được; thêm ca thử sau này rẻ.
  file: `tests/dieu-phoi/hang-cho-hang-may-kia-tu-vao.test.mjs`
  severity: medium
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).

