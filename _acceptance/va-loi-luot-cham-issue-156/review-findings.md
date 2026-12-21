# Review findings: va-loi-luot-cham-issue-156 (round 2)

## Trong hợp đồng

Không có finding nào map được vào AC.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Nguồn mang sang mới nhận cả lần chấm «cây đổi trong lượt» (bị khai không dùng được) làm nguồn eval xanh khi thử lại cùng lượt**
  Người dùng thấy gì: Khi một lần chấm bị tác tử sửa cây giữa chừng rồi thử lại cùng lượt, kết quả xanh đo trên cây đã bị sửa đó vẫn có thể được mang sang như bằng chứng. Người ký có thể thấy xanh mà thực ra không đáng tin.
  Căn cứ: Hậu quả nặng vì bằng chứng xanh có thể sai và người dùng khó tự phát hiện, nhưng chỉ xảy ra ở ca hiếm (cây đổi rồi thử lại đúng lượt), và sửa sau không đắt.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: high
  Đề xuất: new-contract

- **Bước soát tệp lạ đổ cho tác tử chấm giao diện mọi tệp chưa theo dõi dưới evidence/, kể cả tệp do lệnh máy/eval của kho ghi hợp lệ**
  Người dùng thấy gì: Ở kho mà eval máy hợp lệ ghi tệp vào thư mục bằng chứng, báo cáo có thể nhầm gọi đó là tệp lạ của tác tử giao diện và dặn người ký xoá. Chỉ làm báo cáo sai lời nhắc, không đổi phán quyết.
  Căn cứ: Hậu quả nhẹ: chỉ là dòng nhắc sai trong báo cáo, người ký đọc là bỏ qua được, không mất dữ liệu nếu họ không xoá.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **Lần chấm bị loại vì «cây đổi trong lượt chấm» (hay «lech») vẫn được nguonLanCham chọn làm nguồn mang sang eval/bộ test**
  Người dùng thấy gì: Một lần chấm đã bị đánh dấu không dùng được vì cây bị đổi trong lúc chấm vẫn có thể thành nguồn mang kết quả xanh sang lần thử lại. Bằng chứng xanh có thể đo trên cây đã bị tác tử chấm sửa.
  Căn cứ: Hậu quả nặng ở độ tin cậy của bằng chứng nhưng hiếm gặp, người dùng khó tự thấy; nên đăng thành việc riêng cùng t1 vì sửa một chỗ.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: high
  Đề xuất: new-contract

- **Lượt có lệnh «không so được» vẫn ghi dòng memo `baseline` như đo trọn — các lượt sau không đo lại và cờ biến khỏi thẻ**
  Người dùng thấy gì: Sau một lượt có lệnh đối chứng không so được, các lượt chấm kế tiếp có thể không đo lại và cờ cảnh báo biến mất khỏi thẻ. Người ký có thể không còn thấy lệnh đó chưa từng được so.
  Căn cứ: Hậu quả vừa: mất một cờ cảnh báo chứ không đổi phán quyết hay mất dữ liệu, và người dùng chạy lại đối chứng được; nên ghi hạn chế đã biết.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm-tính-một-mình / chiều im không đối chứng dương): VL-05 ho-so-khong-tinh không thể đỏ vì luật nó gọi tên**
  Người dùng thấy gì: Một ca kiểm thử xanh suông nên nếu sau này ai làm hỏng cách bỏ qua tệp hồ sơ khi mang kết quả sang thì ca này không báo. Người dùng có thể gặp eval bị chạy lại thừa hoặc mang nhầm mà không có tín hiệu sớm.
  Căn cứ: Hậu quả gián tiếp và chỉ hiện khi có thay đổi sau này; người dùng không bị ảnh hưởng ngay, và bổ sung đối chứng cho ca kiểm thử rẻ.
  file: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (assert chuỗi có mặt thay vì QUAN HỆ) và hình dạng 2 (không round-trip writer→reader): VL-04 s4-args không đưa sha in ra trở lại làm neo**
  Người dùng thấy gì: Ca kiểm thử không chứng minh sha mà lệnh in ra dùng được thật làm neo cho lần thử lại. Nếu sha in ra bị cắt ngắn, người dùng chép theo có thể gặp lỗi khi thử lại.
  Căn cứ: Hậu quả nhẹ: người dùng thấy lỗi ngay khi thử lại và tự sửa được bằng cách lấy sha đủ từ sổ; sửa phép kiểm rẻ.
  file: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **A baseline lane with 'không so được' commands is still recorded as a complete measurement, so later rounds never re-compare those commands and the Cổng Bằng chứng card stops showing the warning (r1)**
  Người dùng thấy gì: Khi lượt đối chứng có lệnh không so được, các lượt chấm sau (hồ sơ đánh giá không đổi) không so lại và thẻ ký không còn cảnh báo, nên người ký lượt sau không biết các lệnh đó chưa từng được so trên nền đáng tin.
  Căn cứ: Người ký lượt sau có thể ký mà thiếu một cảnh báo, nhưng lượt đầu đã ghi rõ và không có kết quả sai nào bị che; sửa được ở vòng sau với giá rẻ.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **Nguồn mang sang mới (`<=` lượt này) nhận cả lần chấm «cây đổi trong lượt chấm», lần mà kit đã khai là không dùng được (r1)**
  Người dùng thấy gì: Kết quả xanh từ một lần chấm mà chính tác tử đã sửa vào cây có thể được mang sang lần thử lại và vào báo cáo như thể đáng tin, không có cờ nào báo.
  Căn cứ: Hệ quả nặng vì có thể cho một kết quả xanh không đáng tin đi vào chữ ký, người ký khó tự phát hiện; nên làm thành việc riêng có hợp đồng và ca kiểm.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: high
  Đề xuất: new-contract

- **Fixture VIẾT TAY đúng khuôn bên đọc (hình dạng 2): sổ chạy của AC-4 dựng bằng dongEval/dongTally, trong khi evals.yaml E4 tuyên «sổ chạy do workflow ghi qua harness» (r1)**
  Người dùng thấy gì: Phép kiểm cho việc thử lại sau khi bị chặn dùng sổ dựng tay nên có thể không bắt được trường hợp tác tử chết ghi sổ khác với giả định; người dùng thật có thể gặp lần thử lại không mang đúng.
  Căn cứ: Rủi ro chỉ là phép kiểm mù ở một ca hiếm; không mất dữ liệu, lỗi nếu có sẽ hiện ra ở lần chạy thật và thử lại được.
  file: `tests/scripts/va-loi-luot-cham-issue-156.carry.mjs`
  severity: high
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình (hình dạng 4): VL-03 the đếm «0 eval đỏ» bằng regex có giá trị mặc định 0 khi không khớp (r1)**
  Người dùng thấy gì: Phép kiểm xác nhận thẻ không đếm lệnh không so được là đỏ có thể vẫn xanh dù thẻ không in dòng nào về số đỏ, nên một sai lệch trên thẻ có thể lọt.
  Căn cứ: Nhẹ: chỉ làm phép kiểm yếu đi, người dùng không mất gì trực tiếp và sửa sau rất rẻ.
  file: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Assert chuỗi có mặt trong khi lời hứa là QUAN HỆ (hình dạng 3): VL-04 s4-args không đưa sha do s4-args in ra làm --carry-anchor (r1)**
  Người dùng thấy gì: Phép kiểm chưa chạy đúng đường người thật đi là chép sha do công cụ in ra rồi đưa lại, nên nếu sha in cụt hay sai thì phép kiểm vẫn xanh.
  Căn cứ: Nhẹ: người dùng thấy ngay nếu chép sha không chạy được và tự thử lại được.
  file: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Fixture VIẾT TAY đúng khuôn bên đọc (hình dạng 2): nhánh `vang` của bộ đọc dấu phụ thuộc không có ca khứ hồi (r1)**
  Người dùng thấy gì: Khi cả sao lẫn nối liên kết phụ thuộc đều hỏng, phép kiểm chưa dùng đầu ra thật của kịch bản nên có thể không bắt được nếu hai bên lệch nhau.
  Căn cứ: Nhẹ: ca hiếm, chỉ ảnh hưởng độ tin của phép kiểm, không mất dữ liệu và sửa sau rẻ.
  file: `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
