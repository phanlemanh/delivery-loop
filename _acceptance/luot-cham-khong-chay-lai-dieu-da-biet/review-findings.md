# Review findings: luot-cham-khong-chay-lai-dieu-da-biet (round 1)

## Trong hợp đồng

Không có finding nào map được vào AC.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Eval mang sang theo băm (H2c) với mã mong đợi khác 0 được ghi vào run-log là exit_code 0 và mất dòng Known limits**
  Người dùng thấy gì: Với phép đo vốn được khai là có giới hạn, lượt mang sang ghi sai kết quả và thẻ mất dòng báo giới hạn, nên phép đo trông như đạt bình thường. Người ký có thể không còn thấy lời khai giới hạn.
  Căn cứ: Làm người ký mất một thông tin đáng biết và sổ tự mâu thuẫn, nhưng chỉ với kho khai loại phép đo này và không mất dữ liệu; nên mở việc riêng để sửa đúng và có phép đo.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: high
  Đề xuất: new-contract

- **s4-args drops evalListsOf warnings for carry_inputs, so a malformed carry_inputs is ignored without any message**
  Người dùng thấy gì: Nếu kho khai danh sách đầu vào sai dạng, lượt chấm lặng lẽ chạy lại mọi phép đo như cũ mà không báo là lời khai đã bị bỏ qua. Người dùng chỉ thấy chấm chậm hơn mong đợi, không biết vì sao.
  Căn cứ: Hậu quả nhẹ: kết quả vẫn đúng, chỉ mất lợi ích tiết kiệm thời gian và thiếu một dòng báo; người dùng tự sửa lời khai được và sửa sau cũng rẻ.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: medium
  Đề xuất: known-limits

- **carry_inputs does not check that each glob matches at least one file, so a mistyped glob carries an old green result for up to 7 days**
  Người dùng thấy gì: Nếu kho gõ sai đường dẫn đầu vào của một phép đo, kết quả xanh cũ có thể được mang sang tới 7 ngày dù tệp thật đã đổi. Người dùng có thể tin một kết quả xanh đã lỗi thời.
  Căn cứ: Có thể che lỗi thật trong vài ngày nhưng chỉ xảy ra khi kho tự khai sai, đã có ghi chú giới hạn cùng lưới ghim lại chạy thật; sửa sau không đắt.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: medium
  Đề xuất: known-limits

- **so-khoa registers feature_loop.suite_paths as a plain declaration with 'no trade-off', although the design names a real risk trade-off**
  Người dùng thấy gì: Bảng khoá trong tài liệu nói khoá này không có đánh đổi, trong khi thực tế khai thiếu tệp thì xanh cũ bị mang sang. Người đọc tài liệu có thể bật nó mà không biết rủi ro.
  Căn cứ: Chỉ là mô tả thiếu trung thực trong tài liệu, không làm mất dữ liệu; rủi ro thật đã được ghi ở phần giới hạn khác và sửa chữ rất rẻ.
  file: `plugins/acceptance-gate/scripts/so-khoa.cjs`
  severity: medium
  Đề xuất: known-limits

- **Lần sửa tính bằng `git diff --name-only` bỏ sót đường cũ của tệp đổi tên, nên bộ test bị mang sang sai**
  Người dùng thấy gì: Khi một tệp được chuyển ra khỏi vùng của bộ test, lượt chấm có thể mang kết quả xanh cũ sang dù chạy lại sẽ đỏ. Người dùng có thể thấy xanh sai trong ca hiếm này.
  Căn cứ: Chỉ xảy ra khi đổi tên tệp qua ranh giới vùng, hiếm; CI chạy trọn bộ test trước khi gộp là lưới bắt lại, nhưng nên khai rõ.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: medium
  Đề xuất: known-limits

- **planInputs mang sang eval có kết quả không ổn định (variance) như thể xanh, nên tín hiệu PENDING-JUDGMENT biến mất**
  Người dùng thấy gì: Một phép đo từng chập chờn có thể được mang sang như đã ổn định, nên lượt sau báo đạt thay vì chờ người xem xét. Người ký mất tín hiệu cảnh báo về phép đo không đáng tin.
  Căn cứ: Chỉ với phép đo chạy nhiều lần và chỉ khi khai đầu vào mang sang; hậu quả vừa phải, người dùng tắt được bằng cách không khai, sửa sau không đắt.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (chuỗi có mặt thay vì quan hệ): ma trận LC3 chỉ ghim tiền tố dòng lý do nên ca (c) cannot_run và (d) đổi lệnh bị điều kiện khác che**
  Người dùng thấy gì: Hai ca thử có thể vẫn xanh dù điều kiện riêng của chúng bị hỏng, vì có điều kiện khác cùng chặn. Người dùng không thấy ngay, nhưng phép thử kém nhạy hơn vẻ ngoài.
  Căn cứ: Không ảnh hưởng người dùng trực tiếp, chỉ làm lưới thử kém sắc ở hai ca; hợp đồng hiện tại vẫn được đáp ứng và việc ghim chặt hơn có thể làm sau.
  file: `tests/workflows/luot-cham-khong-chay-lai.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **H2c re-implements the existing input-hash carry window instead of reusing lib/dung-lai-model.mjs, and writes the one-day literal that the lib deliberately avoids**
  Người dùng thấy gì: Hai chỗ trong hệ thống cùng giữ quy tắc hạn 7 ngày, sau này có thể lệch nhau. Hiện người dùng chưa thấy ảnh hưởng nào.
  Căn cứ: Không ảnh hưởng người dùng hôm nay và không mất dữ liệu; chỉ là rủi ro bảo trì xa, chi phí gom lại vượt lợi ích trước mắt.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc): ca tự kiểm của dem.mjs dựng dòng round-tally, SUITE-, repin bằng tay**
  Người dùng thấy gì: Công cụ đếm ngưỡng mở lại có thể đếm sai nếu khuôn sổ đổi sau này, và vẫn báo xanh khi tự kiểm. Hiện không ảnh hưởng kết quả chấm của người dùng.
  Căn cứ: Hậu quả rất nhẹ vì chỉ là công cụ đếm phụ, không chạm kết quả giao; sửa vượt lợi ích.
  file: `_acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/dem.mjs`
  severity: low
  Đề xuất: wont-fix

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
