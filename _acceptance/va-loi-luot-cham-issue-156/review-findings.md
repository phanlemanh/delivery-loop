# Review findings: va-loi-luot-cham-issue-156

## Trong hợp đồng

Không có finding nào map được vào AC.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **A baseline lane with 'không so được' commands is still recorded as a complete measurement, so later rounds never re-compare those commands and the Cổng Bằng chứng card stops showing the warning**
  Người dùng thấy gì: Khi lượt đối chứng có lệnh không so được, các lượt chấm sau (hồ sơ đánh giá không đổi) không so lại và thẻ ký không còn cảnh báo, nên người ký lượt sau không biết các lệnh đó chưa từng được so trên nền đáng tin.
  Căn cứ: Người ký lượt sau có thể ký mà thiếu một cảnh báo, nhưng lượt đầu đã ghi rõ và không có kết quả sai nào bị che; sửa được ở vòng sau với giá rẻ.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **Nguồn mang sang mới (`<=` lượt này) nhận cả lần chấm «cây đổi trong lượt chấm», lần mà kit đã khai là không dùng được**
  Người dùng thấy gì: Kết quả xanh từ một lần chấm mà chính tác tử đã sửa vào cây có thể được mang sang lần thử lại và vào báo cáo như thể đáng tin, không có cờ nào báo.
  Căn cứ: Hệ quả nặng vì có thể cho một kết quả xanh không đáng tin đi vào chữ ký, người ký khó tự phát hiện; nên làm thành việc riêng có hợp đồng và ca kiểm.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: high
  Đề xuất: new-contract

- **Fixture VIẾT TAY đúng khuôn bên đọc (hình dạng 2): sổ chạy của AC-4 dựng bằng dongEval/dongTally, trong khi evals.yaml E4 tuyên «sổ chạy do workflow ghi qua harness»**
  Người dùng thấy gì: Phép kiểm cho việc thử lại sau khi bị chặn dùng sổ dựng tay nên có thể không bắt được trường hợp tác tử chết ghi sổ khác với giả định; người dùng thật có thể gặp lần thử lại không mang đúng.
  Căn cứ: Rủi ro chỉ là phép kiểm mù ở một ca hiếm; không mất dữ liệu, lỗi nếu có sẽ hiện ra ở lần chạy thật và thử lại được.
  file: `tests/scripts/va-loi-luot-cham-issue-156.carry.mjs`
  severity: high
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình (hình dạng 4): VL-03 the đếm «0 eval đỏ» bằng regex có giá trị mặc định 0 khi không khớp**
  Người dùng thấy gì: Phép kiểm xác nhận thẻ không đếm lệnh không so được là đỏ có thể vẫn xanh dù thẻ không in dòng nào về số đỏ, nên một sai lệch trên thẻ có thể lọt.
  Căn cứ: Nhẹ: chỉ làm phép kiểm yếu đi, người dùng không mất gì trực tiếp và sửa sau rất rẻ.
  file: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Assert chuỗi có mặt trong khi lời hứa là QUAN HỆ (hình dạng 3): VL-04 s4-args không đưa sha do s4-args in ra làm --carry-anchor**
  Người dùng thấy gì: Phép kiểm chưa chạy đúng đường người thật đi là chép sha do công cụ in ra rồi đưa lại, nên nếu sha in cụt hay sai thì phép kiểm vẫn xanh.
  Căn cứ: Nhẹ: người dùng thấy ngay nếu chép sha không chạy được và tự thử lại được.
  file: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Fixture VIẾT TAY đúng khuôn bên đọc (hình dạng 2): nhánh `vang` của bộ đọc dấu phụ thuộc không có ca khứ hồi**
  Người dùng thấy gì: Khi cả sao lẫn nối liên kết phụ thuộc đều hỏng, phép kiểm chưa dùng đầu ra thật của kịch bản nên có thể không bắt được nếu hai bên lệch nhau.
  Căn cứ: Nhẹ: ca hiếm, chỉ ảnh hưởng độ tin của phép kiểm, không mất dữ liệu và sửa sau rẻ.
  file: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
