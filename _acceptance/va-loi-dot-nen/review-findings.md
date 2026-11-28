## Trong hợp đồng

- **Thẻ trả lại liệt eval mang sang vào danh sách «Eval chưa đạt»: bên đọc này vẫn so đúng chữ 'PASS'** — `plugins/acceptance-gate/scripts/gate-card.js:1370` · medium · AC: AC-2
  Vòng này đặt `laDat` / `O_MANG_SANG_RE` để ô «PASS (mang từ vòng N)» được tính là đạt, nhưng chỉ áp vào `machinePass` (dòng 1168). Nhánh hồ sơ không ký được (REJECT/BLOCKED) vẫn dựng danh sách lỗi bằng `machineRows.filter(r => r.verdict !== 'PASS' || …)`. `rows` lưu verdict đã `.toUpperCase()`, nên ô mang sang thành «PASS (MANG TỪ VÒNG N)», khác 'PASS'. Từ vòng này, workflow (`chuanHoaOMangSang`, acceptance-verify.js:2269) luôn viết lại ô của eval mang sang theo khuôn CARRY-VERDICT-CELL; trước đây tác tử được dặn ghi 'PASS'. Hệ quả: lượt REJECT nào có eval mang sang thì thẻ in «Eval chưa đạt: E3, E5 … — quay lại sửa code» cho cả những eval đã đạt ở lượt trước. Người đọc bị dẫn sai về chỗ phải sửa. Đây đúng lớp «bên viết đổi khuôn, một bên đọc không theo»: chỗ so 'PASS' này phải dùng chung `laDat`. Không ca VN-02 nào đi qua nhánh REJECT.
- **Thẻ REJECT liệt kê eval mang sang (đã đạt) là «Eval chưa đạt»** — `plugins/acceptance-gate/scripts/gate-card.js:1370` · medium · AC: AC-2
  Diff này làm workflow tự sửa ô phán quyết của mọi eval mang sang thành «PASS (mang từ vòng N)» (chuanHoaOMangSang trong acceptance-verify.js). Trước đây tác tử ghi «PASS» ở ô này. Ở gate-card chỉ machinePass (dòng 1167) được đổi sang laDat(). Nhánh thẻ không ký được ở dòng 1370 vẫn lọc `r.verdict !== 'PASS'`, mà r.verdict đã được viết hoa ở dòng 1094 thành «PASS (MANG TỪ VÒNG 3)», nên điều kiện này đúng. Hệ quả: lượt chấm nào ra REJECT vì một eval khác, mà có eval mang sang, thì ghi chú «Eval chưa đạt: …» ở dòng 1390 sẽ gọi tên cả các eval mang sang vốn đã đạt. Người đọc thẻ bị chỉ sai chỗ phải sửa. Cách sửa: dùng cùng điều kiện `!laDat(r.verdict)` ở dòng 1370.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **`ref:` tự khai trong evals.yaml được nhận mà không kiểm: lọt lưới khuôn, và được ghi làm `verifier:` dù lệnh chạy là thứ khác**
  Người dùng thấy gì: Một phép đo khai báo sai nguồn có thể được báo cáo ghi là đã chạy đúng phép đo đòi hỏi, nên người ký có thể tin nhầm bằng chứng. Chỉ xảy ra khi người viết hồ sơ tự khai sai.
  Căn cứ: Hậu quả nhẹ đến vừa, chỉ khi hồ sơ khai sai chủ động; không mất dữ liệu, người ký soát lại được, sửa sau không đắt.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: medium
  Đề xuất: known-limits

- **Dựng mục «Trong hợp đồng» bằng String.replace với chuỗi thay thế lấy từ finding: mẫu `$'`, `$&`, `$$` làm hỏng dòng**
  Người dùng thấy gì: Khi mô tả lỗi có chứa một số ký hiệu đặc biệt của lệnh shell, dòng liệt kê trên thẻ có thể bị cắt hoặc ghi sai tệp. Người ký đọc thấy mục kém rõ nhưng không mất mục.
  Căn cứ: Hiếm gặp và chỉ làm chữ trên thẻ sai nhẹ; không mất dữ liệu, chạy lại lượt chấm là có dòng đúng.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: low
  Đề xuất: known-limits

- **`coVangEval`: `git ls-files` hỏng thì mọi mục `paths` bị báo là «không có trong kho», không đo được bị trình như một phát hiện**
  Người dùng thấy gì: Khi máy không đọc được kho git, thẻ báo hàng loạt phép đo đo tệp không có, thay vì nói thẳng là không kiểm được. Người ký có thể hoang mang nhưng cờ vàng không chặn gì.
  Căn cứ: Chỉ là cờ vàng không chặn, xảy ra khi môi trường git hỏng; tự hết khi sửa môi trường và chạy lại.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: low
  Đề xuất: known-limits

- **Lệnh gọi tệp tương đối theo thư mục hồ sơ bị ghi đè thành «không có nguồn», L2 chặn báo cáo PASS vốn hợp lệ**
  Người dùng thấy gì: Với lệnh chuyển thư mục rồi mới chạy tệp, báo cáo PASS hợp lệ có thể bị chặn vì nguồn bị ghi là không có. Người dùng phải sửa cách viết lệnh rồi chạy lại.
  Căn cứ: Hậu quả vừa: bị chặn nhầm nhưng không mất dữ liệu, người dùng tự gỡ được bằng viết lệnh theo đường từ gốc kho.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: medium
  Đề xuất: known-limits

- **Dựng mục «Trong hợp đồng» bằng chuỗi String.replace: ký tự `$` trong nội dung bị diễn giải và placeholder có thể bị thay nhầm chỗ**
  Người dùng thấy gì: Mô tả lỗi có ký hiệu đặc biệt hoặc chứa chữ giữ chỗ có thể làm dòng trên thẻ sai tệp hay mất ký tự. Người ký thấy mục kém chính xác.
  Căn cứ: Hiếm và chỉ ảnh hưởng chữ trình bày; không mất dữ liệu, chạy lại là có kết quả đúng.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: low
  Đề xuất: known-limits

- **Lỗi khi tính cờ vàng C6/C7 bị nuốt im trên thẻ Cổng Bằng chứng**
  Người dùng thấy gì: Nếu việc soát cờ vàng gặp lỗi, thẻ trông như đã soát và sạch. Người ký có thể tưởng không có vấn đề nào về tệp vắng hay điểm rẽ.
  Căn cứ: Lỗi hiếm, chỉ mất một lớp cảnh báo phụ không chặn; người ký vẫn có các lớp kiểm khác và sửa sau rẻ.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: low
  Đề xuất: known-limits

- **Không đọc được git thì mọi mục paths bị báo «không có trong kho»**
  Người dùng thấy gì: Khi không đọc được kho, thẻ báo sai là mọi phép đo đo tệp không có trong kho. Người ký có thể hiểu nhầm nguyên nhân.
  Căn cứ: Chỉ là cờ vàng không chặn, do môi trường lỗi; tự hết khi môi trường được sửa.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 (thước viết tay đúng khuôn bên đọc): VN-09 ho-so-da-ky so khoá mang_sang với một BẢN CHÉP regex của chính gate-card**
  Người dùng thấy gì: Bài kiểm tra chỉ nhận ra các dạng ô mang sang mà chính bên đọc nhận, nên có thể bỏ sót dạng cũ đang có trong kho. Người dùng có thể tin màu xanh hơn mức nó chứng minh.
  Căn cứ: Là điểm yếu của phép kiểm chứ không làm sai kết quả cho người dùng; sửa sau được và không mất dữ liệu.
  file: `tests/scripts/va-loi-dot-nen.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm-tính-một-mình): VN-05 ngoai-diff chỉ đòi «không có VIOLATION stale, không có NOTE», không kiểm mã thoát, không có dòng dương**
  Người dùng thấy gì: Bài kiểm tra cho ca hồ sơ ngoài phạm vi có thể xanh dù bước kiểm không chạy hoặc chết sớm. Người dùng có thể tin nhầm là cổng đã xét đúng.
  Căn cứ: Chỉ làm bằng chứng kiểm thử yếu hơn vẻ ngoài; không ảnh hưởng trực tiếp người dùng, bổ sung dòng đối chứng sau rẻ.
  file: `tests/scripts/va-loi-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
