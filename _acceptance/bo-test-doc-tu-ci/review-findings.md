# Review findings: bo-test-doc-tu-ci (round 3)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Khi vắng suites_from_ci_workflow, doc-ci chỉ đọc lượt CI xong gần nhất của bất kỳ workflow nào, rồi có thể hạ PASS thành BLOCKED trong khi workflow chạy bộ test vẫn đang chạy**
  Người dùng thấy gì: Kho có nhiều quy trình CI chạy cùng lúc mà chưa khai quy trình nào chạy bộ test có thể bị hạ nhầm thành bị chặn, làm mất một lượt chấm dù bộ test vẫn xanh.
  Căn cứ: Chỉ xảy ra ở kho có nhiều quy trình CI mà chưa khai, người dùng tự tránh được bằng cách khai quy trình, và hậu quả là mất một lượt chấm chứ không mất dữ liệu.
  file: `plugins/feature-loop/scripts/doc-ci.mjs`
  severity: high
  Đề xuất: known-limits

- **Lối «hai lần thoát 3 → BLOCKED hạ tầng, gọi người» không có bên nào ghi BLOCKED, và thẻ Cổng Bằng chứng từ chối dựng nên người được gọi mà không có thẻ**
  Người dùng thấy gì: Khi CI chờ quá lâu hai lần liền, người được gọi nhưng không có thẻ để đọc và ký, nên phải tự xem tình hình CI.
  Căn cứ: Hiếm gặp, người vẫn thấy lý do chờ trong thông báo và xử lý tay được, không mất dữ liệu.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: medium
  Đề xuất: known-limits

- **Dòng SUITE- do doc-ci ghi mang ts riêng, nên bộ đọc cạnh gãy (nhan-canh-gay) không thấy chúng khi doc-ci hạ báo cáo thành BLOCKED**
  Người dùng thấy gì: Khi một ô CI bị bỏ qua, thẻ khuyên chạy lại vòng chấm dù chạy lại trên cùng bản mã không giúp được, và người không có ô ký đúng chỗ.
  Căn cứ: Chỉ làm thẻ khuyên sai một bước trong ca hiếm, người đọc dòng bộ test chưa đọc được vẫn hiểu đúng, không mất dữ liệu.
  file: `plugins/feature-loop/scripts/doc-ci.mjs`
  severity: medium
  Đề xuất: known-limits

- **doc-ci bỏ qua kết quả mới khi CI được chạy lại trên cùng lượt (run id không đổi), nên run-log, báo cáo và thẻ nói ngược nhau**
  Người dùng thấy gì: Nếu chủ kho chạy lại CI sau khi lần đầu đỏ nhầm, thẻ vẫn in bộ test đỏ hoặc chưa đọc được trong khi báo cáo đã xanh, nên thông tin trên thẻ có thể sai.
  Căn cứ: Chạy lại CI là việc thường làm khi CI chập chờn, thẻ sai làm người ký tin nhầm; người tự gỡ được bằng cách đọc lại nhưng dễ không biết, và cần sửa riêng ở bước ghi sổ.
  file: `plugins/feature-loop/scripts/doc-ci.mjs`
  severity: medium
  Đề xuất: new-contract

- **Hình dạng 4 (assertion âm-tính-một-mình): DC1 chỉ so «giống gốc vòng», thiếu đối chứng dương mà evals.yaml hứa**
  Người dùng thấy gì: Phép kiểm kho không khai khoá chạy như bản cũ có thể vẫn xanh trong một số lỗi hiếm, nên bảo đảm này yếu hơn vẻ ngoài.
  Căn cứ: Chỉ là điểm mù của phép kiểm, người dùng không thấy lỗi trực tiếp, sửa sau rẻ.
  file: `tests/workflows/doc-ci.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm-tính-một-mình): vế làn V của DC13 nhận mọi mã thoát trừ (2 + thông điệp chờ CI)**
  Người dùng thấy gì: Phép kiểm hồ sơ chấm từ trước có thể xanh dù bước máy đã thông bị hỏng, nên lỗi ở đường này có thể lọt.
  Căn cứ: Chỉ làm phép kiểm lỏng ở ca hồ sơ cũ, không ảnh hưởng trực tiếp người dùng, sửa sau rẻ.
  file: `tests/workflows/doc-ci.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm-tính-một-mình): vế «khong-nang» của DC8 bỏ mã thoát của doc-ci, chỉ kiểm verdict không đổi**
  Người dùng thấy gì: Phép kiểm xác nhận hệ thống không nâng phán quyết có thể xanh dù bước đọc CI chưa chạy tới nơi.
  Căn cứ: Chỉ làm phép kiểm yếu, hành vi thật không sai theo bằng chứng, sửa sau rẻ.
  file: `tests/workflows/doc-ci.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (assert có mặt thay cho quan hệ) cộng hình dạng 1: DC10 kiểm thứ tự khối DOC-CI bằng indexOf trên cả tệp SKILL**
  Người dùng thấy gì: Hướng dẫn trong quy trình vẫn nhắc đọc kết quả CI trước khi đánh dấu đã kiểm. Chỉ có phép kiểm thứ tự của bộ test hơi lỏng: nếu sau này ai dời khối hướng dẫn sang chỗ quá sớm trong quy trình, bộ test vẫn báo qua và có thể không ai phát hiện.
  Căn cứ: Hậu quả nhẹ, không làm mất hay sai dữ liệu của người dùng; chỉ là một phép kiểm chưa chặt, đã được khai là đo chữ hướng dẫn có chủ đích, và nếu có lỡ dời chỗ thì sửa lại sau rất rẻ.
  file: `_acceptance/bo-test-doc-tu-ci/rang/kho-kit.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (assert có mặt thay cho quan hệ): DC2 sai-khuôn hứa stderr gọi nguyên văn dòng sai, nhưng chỉ kiểm có tên khoá**
  Người dùng thấy gì: Khi khai sai khuôn, phép kiểm chỉ chắc chắn thông báo nhắc tên khoá chứ chưa chắc nêu đúng dòng sai.
  Căn cứ: Hậu quả nhẹ, thông báo vẫn dẫn người tới khoá sai, sửa sau rẻ.
  file: `tests/workflows/doc-ci.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
