# Review findings: release-3-5-0

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Khối mô tả args ở đầu acceptance-verify.js thêm carriedSuites và carryInputsHash nhưng bỏ sót suitesAfterEvals**
  Người dùng thấy gì: Phần chú thích đầu tệp thiếu một dòng nói về tuỳ chọn chạy bộ test sau phần chấm. Người dùng không thấy gì khác; chỉ người sửa kit đọc tài liệu sẽ thiếu một dòng.
  Căn cứ: Chỉ là chữ chú thích, không ảnh hưởng kết quả chấm của người dùng, và sửa nó phải đổi mã gói ngoài phạm vi mốc.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: low
  Đề xuất: wont-fix

- **H2c mang sang eval có expected_exit khác 0 nhưng ghi lại thành exit_code 0, nên giới hạn đã khai biến mất khỏi sổ và báo cáo**
  Người dùng thấy gì: Khi một phép kiểm có giới hạn đã khai được mang kết quả cũ sang lượt chấm mới, báo cáo hiện như xanh thường và dòng giới hạn biến mất. Người đọc có thể tưởng giới hạn đã hết.
  Căn cứ: Lỗi có thật nhưng chỉ chạm khi dùng đúng hai khai báo cùng lúc, hiện chưa kho nào dùng, và có đường lui là tắt mang sang.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: medium
  Đề xuất: known-limits

- **Tệp nền «dang-do» không có cách nào nhận ra là đã chết: tiến trình bị giết thì thẻ báo «đang đo» mãi**
  Người dùng thấy gì: Nếu phép đo nền bị ngắt giữa chừng, thẻ cổng vẫn báo đang đo mãi, trông như nền còn chạy và lỗi nền bị che đi. Người dùng phải chạy lại phép đo nền bằng tay.
  Căn cứ: Không mất dữ liệu và người dùng gỡ được bằng chạy lại nền, nhưng dễ gây hiểu nhầm nên cần ghi rõ trong ghi chú phát hành.
  file: `plugins/feature-loop/scripts/duong-nen.mjs`
  severity: medium
  Đề xuất: known-limits

- **Glob carry_inputs khớp 0 tệp (tệp bị gitignore hoặc gõ sai) bị băm thành rỗng mà không cảnh báo, nên eval được mang sang dù đầu vào thật đã đổi**
  Người dùng thấy gì: Nếu khai sai đường dẫn đầu vào cho phép kiểm dài, hệ thống vẫn dùng lại kết quả xanh cũ tới 7 ngày dù dữ liệu thật đã đổi. Người dùng có thể tin nhầm một kết quả đã lỗi thời.
  Căn cứ: Hậu quả là tin nhầm kết quả cũ nhưng giới hạn trong 7 ngày, chỉ ảnh hưởng kho tự bật khai báo này (hiện chưa kho nào), và tắt mang sang là tránh được.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 — assertion âm-tính-một-mình: nhát (a) và (b) của BT6 chỉ đòi «FAIL», không ghim thông điệp**
  Người dùng thấy gì: Một phép thử nội bộ của kit có thể báo đạt khi nó đỏ vì lý do khác với lý do định bắt. Người dùng cuối không thấy ảnh hưởng, nhưng độ tin của phép thử giảm.
  Căn cứ: Chỉ làm yếu một phép thử nội bộ, không ảnh hưởng người dùng, và sửa thuộc hồ sơ khác đã ký nên cần một việc riêng.
  file: `_acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/do.mjs`
  severity: medium
  Đề xuất: new-contract

- **Hình dạng 6 — LC7 đo theo trạng thái checkout (origin/main) chứ không theo commit gốc vòng, nên trên cây này phép so là so một bản với chính nó**
  Người dùng thấy gì: Một phép thử so sánh trước-sau của kit có thể so một bản với chính nó nên luôn xanh dù hành vi đã đổi. Người dùng cuối không thấy ngay, nhưng một thay đổi không khai có thể lọt qua.
  Căn cứ: Lỗ hổng trong độ tin của phép thử, không mất dữ liệu của người dùng, và chỉ xảy ra trên một số bản clone nên cần một việc riêng để sửa đúng.
  file: `tests/workflows/luot-cham-khong-chay-lai.test.mjs`
  severity: medium
  Đề xuất: new-contract

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
