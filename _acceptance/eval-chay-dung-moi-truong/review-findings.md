# Review findings: eval-chay-dung-moi-truong

## Trong hợp đồng

Không có.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **S4 và làn ghim lại đo eval trùng lệnh bộ test trong hai môi trường khác nhau dưới cùng một khoá eval_blank_env, và tài liệu không khai chỗ khác này (r1)**
  Người dùng thấy gì: Nếu một eval có lệnh giống hệt lệnh của bộ test, lượt chấm thường có thể báo xanh nhờ biến môi trường còn lọt, trong khi lần ghim lại sau đó báo đỏ cho cùng eval. Người dùng có thể thấy kết quả hai lần chấm lệch nhau mà không hiểu vì sao.
  Căn cứ: Chỉ xảy ra ở ca hiếm eval trùng lệnh bộ test, hậu quả là kết quả lệch giữa hai lần chấm chứ không mất dữ liệu, nên ghi rõ giới hạn cho kho tiêu thụ là đủ.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **Dòng repin-do không ghi lại rằng eval đỏ đã chạy với các biến gán rỗng, trong khi bộ test đỏ ở môi trường giống CI có ghi moi_truong (r1)**
  Người dùng thấy gì: Khi một eval đỏ lúc ghim lại, báo cáo không cho biết nó đã chạy với các biến được gán rỗng. Người đọc khó phân biệt đỏ vì vật sai với đỏ vì môi trường đã chỉnh.
  Căn cứ: Chỉ làm thiếu một chi tiết trong báo cáo lượt đỏ, người dùng vẫn thấy eval đỏ và tự tra được, nên không mất dữ liệu và sửa sau cũng rẻ.
  file: `plugins/feature-loop/scripts/repin-lane.mjs`
  severity: low
  Đề xuất: known-limits

- **Lượt chấm sau vẫn mang sang kết quả xanh của lượt trước dù lượt trước chạy với biến lọt; dòng cảnh báo biến mất khỏi báo cáo (r1)**
  Người dùng thấy gì: Sau khi làm theo cảnh báo và khai khoá, lượt chấm kế tiếp có thể mang sang kết quả xanh cũ vốn nhờ biến lọt, và báo cáo không còn cảnh báo. Người dùng tưởng eval đã được kiểm trong môi trường sạch trong khi chưa.
  Căn cứ: Đây là xanh giả im lặng đúng vào đường người dùng làm theo hướng dẫn, nên đáng xử lý thành việc riêng, nhưng không thuộc những gì vòng này đã hứa.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: medium
  Đề xuất: new-contract

- **Làn ghim lại dùng lại kết quả eval model theo băm đầu vào mà băm không gồm eval_blank_env (r1)**
  Người dùng thấy gì: Vừa khai khoá xong, trong tối đa bảy ngày lần ghim lại có thể dùng lại kết quả cũ chạy khi biến còn lọt, mà vẫn ghi là đã chạy với biến rỗng. Người dùng có thể tin nhầm kết quả đó.
  Căn cứ: Chỉ ảnh hưởng kho bật tính năng dùng lại kết quả và chỉ trong cửa sổ bảy ngày sau khi đổi khai báo, người dùng tự khắc phục được bằng cách chạy lại, nên ghi giới hạn là hợp lý.
  file: `plugins/feature-loop/scripts/repin-lane.mjs`
  severity: medium
  Đề xuất: known-limits

- **Assert «chuỗi có mặt» thay cho quan hệ (hình dạng 3) và âm-tính không ghim được thông điệp (hình dạng 4): hàng «chuỗi không phải danh sách» của EM-3 luôn thấy giá trị sai trong stderr, kể cả khi thông điệp không nêu nó (r1)**
  Người dùng thấy gì: Một hàng kiểm thử về khai báo sai dạng không thật sự chứng minh thông báo lỗi nêu đúng giá trị người dùng khai. Nếu sau này thông báo bớt chi tiết, bộ kiểm thử vẫn xanh.
  Căn cứ: Người dùng hiện không gặp lỗi gì, chỉ là lưới kiểm thử yếu hơn ở một hàng, nên ghi giới hạn và sửa khi tiện là đủ.
  file: `tests/workflows/eval-chay-dung-moi-truong.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Tuyên quét lớp «MỌI đường chạy lệnh eval» / «MỖI dòng eval máy» nhưng ma trận thiếu nhánh eval trùng lệnh bộ test (hình dạng 5) (r1)**
  Người dùng thấy gì: Không có phép kiểm nào bảo vệ cách xử lý eval trùng lệnh bộ test, nên sau này ai đổi cách xử lý ca ấy sẽ không bị báo đỏ. Người dùng có thể gặp kết quả đổi hành vi mà không ai hay.
  Căn cứ: Ca hiếm và hành vi hiện tại không gây mất dữ liệu, chỉ thiếu lưới bảo vệ, nên ghi giới hạn đã biết là đủ.
  file: `tests/workflows/eval-chay-dung-moi-truong.test.mjs`
  severity: medium
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
