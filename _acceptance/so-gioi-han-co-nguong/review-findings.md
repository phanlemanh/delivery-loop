# Review findings: so-gioi-han-co-nguong (round 3)

## Trong hợp đồng

Không có phát hiện nào.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Bộ đếm quay lại ở bên đọc tự suy lại luật bằng trạng thái HIỆN TẠI, lệch khỏi bên ghi: hai mục cùng mã cùng lượt của một hồ sơ thành «quay lại 1» ngay khi cả hai hàng được đóng**
  Người dùng thấy gì: Trong một tình huống hiếm, khi sổ có hai dòng cùng một giới hạn của cùng một hồ sơ và cả hai đã được đóng, thẻ Cổng Bằng chứng có thể ghi «Giới hạn quay lại: 1 mã» dù không có lượt chấm nào nêu lại giới hạn đó. Người đọc thẻ có thể hiểu nhầm là có giới hạn quay lại.
  Căn cứ: Hậu quả nhẹ: chỉ là một con số đếm thừa trên thẻ, không mất hay lộ dữ liệu, người đọc đối chiếu sổ là thấy ngay, và tình huống cần hai dòng trùng sống cùng lúc hiếm gặp trong dùng thật.
  file: `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
  severity: medium
  Đề xuất: known-limits

- **Khối sổ giới hạn bỏ khuôn nạp mô-đun tuỳ chọn có bắt lỗi của gate-card, và chỗ bắt lỗi chuyển ra ngoài bảng rà XC-02 (r2)**
  Người dùng thấy gì: Nếu tệp sổ giới hạn hỏng hoặc thiếu ở một kho có khai khoá, thẻ Cổng Bằng chứng có thể sập hẳn thay vì chỉ báo khối sổ lỗi. Kho không dùng sổ không bị ảnh hưởng.
  Căn cứ: Chỉ xảy ra khi sổ hỏng ở kho đã bật sổ, người dùng thấy ngay thẻ sập và chạy lại sau khi sửa sổ là xong, không mất dữ liệu.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: low
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình (hình dạng 4): SG-04-do loi-khoi kết luận đỏ chỉ từ mã thoát của gate-card, không ghim thông điệp lỗi (r2 · tệp đã đổi)**
  Người dùng thấy gì: Một ca kiểm thử có thể báo xanh dù thẻ sập vì lý do khác với lý do dự kiến, nên bộ kiểm tra kém nhạy hơn vẻ ngoài. Người dùng cuối không thấy gì khác.
  Căn cứ: Không ảnh hưởng người dùng trực tiếp, chỉ làm giảm độ tin của một phép kiểm; vá sau rẻ và không mất dữ liệu.
  file: `tests/scripts/so-gioi-han.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình (hình dạng 4): SG-01-do doi-cu-tuoi ghim tiền tố chung, không phân biệt «ghi sai mã» với «không ghi gì» (r2 · tệp đã đổi)**
  Người dùng thấy gì: Một ca kiểm thử không phân biệt được hai kiểu hỏng khác nhau của việc ghi sổ, nên có thể báo đỏ vì lý do sai. Người dùng cuối không thấy ảnh hưởng.
  Căn cứ: Chỉ làm bộ kiểm kém chính xác khi chẩn đoán, không gây mất dữ liệu cho người dùng; sửa sau rẻ.
  file: `tests/scripts/so-gioi-han.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Fixture VIẾT TAY đúng khuôn bên đọc (hình dạng 2): ca chú thích chữ ký ở SG-05 the-moc chép tay dòng human_signoff của khuôn báo cáo (r2 · tệp đã đổi)**
  Người dùng thấy gì: Nếu khuôn báo cáo đổi lời chú thích chữ ký, một ca kiểm thử vẫn xanh trên bản chép cũ và có thể không bắt được việc thẻ coi báo cáo chưa ký là đã ký.
  Căn cứ: Chỉ rủi ro khi khuôn đổi trong tương lai, hiện thẻ vẫn đúng; người dùng không bị ảnh hưởng ngay và vá sau rẻ.
  file: `tests/scripts/so-gioi-han.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Lệnh so-gioi-han.cjs không kiểm tên hồ sơ (--slug) ở biên CLI, lệch khuôn sẵn có của các script acceptance-gate (r1 · tệp đã đổi)**
  Người dùng thấy gì: Nếu ai đó gõ tên hồ sơ lạ (có dấu chấm chấm hoặc gạch chéo), lệnh có thể đọc một tệp ngoài thư mục hồ sơ và ghi một hàng rác vào sổ. Chỉ xảy ra khi chủ kho tự gõ sai tên.
  Căn cứ: Hậu quả nhẹ, chỉ do người chạy lệnh tự gõ sai, một hàng rác trong sổ xoá tay được và sửa sau cũng rẻ.
  file: `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
  severity: medium
  Đề xuất: known-limits

- **Sổ được commit cùng gói bằng chứng nhưng máy không kiểm `known_limits.ledger` có nằm trong `t1_skip_globs`; kho tiêu thụ đặt sổ trong vùng vật sẽ làm bằng chứng hoá cũ mỗi lượt (r1)**
  Người dùng thấy gì: Kho nào đặt sổ giới hạn ở chỗ không được miễn trừ sẽ thấy bằng chứng vừa chấm bị coi là cũ sau mỗi lượt, phải chấm lại không cần thiết. Kho kit và kho không khai sổ không bị ảnh hưởng.
  Căn cứ: Chỉ ảnh hưởng kho tự khai sai chỗ đặt sổ, hậu quả là tốn thêm lượt chấm chứ không mất dữ liệu, và có thể tránh bằng cách đặt sổ đúng chỗ.
  file: `plugins/feature-loop/skills/feature-loop/SKILL.md`
  severity: medium
  Đề xuất: known-limits

- **Phép chuẩn hoá tệp `tepGoc` được chép tay thay vì rút từ một nguồn; mã mục hiện có ba bản (r1 · tệp đã đổi)**
  Người dùng thấy gì: Cách tính mã mục của sổ được chép ở nhiều chỗ, nếu sau này một chỗ đổi mà chỗ kia không đổi thì sổ có thể lặng lẽ lệch khỏi bộ định tuyến. Hôm nay chưa lệch.
  Căn cứ: Chưa gây sai gì cho người dùng hôm nay, chỉ là nguy cơ trôi về sau và sửa khi có người đổi luật gỡ số dòng.
  file: `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
  severity: low
  Đề xuất: known-limits

- **Thresholds file declared but missing is reported as «chưa khai ngưỡng» (r1 · tệp đã đổi)**
  Người dùng thấy gì: Khi kho khai tệp ngưỡng nhưng gõ sai đường hoặc tệp mất, thẻ vẫn báo là chưa khai ngưỡng nên người đọc không biết phải sửa đường dẫn.
  Căn cứ: Chỉ làm thông báo gây hiểu nhầm chứ không mất dữ liệu hay sai phán quyết, và chủ kho tự sửa được khi dò lại cấu hình.
  file: `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
  severity: low
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình: SG-06 mang-sang chỉ kiểm «không thêm hàng», không kiểm lệnh ghi đã chạy, không có đối chứng dương (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một phép kiểm tự động cho vế mục mang sang lượt sau có thể vẫn xanh dù bộ ghi sổ bị hỏng, nên một lỗi ở đó có thể lọt mà không ai thấy.
  Căn cứ: Không ảnh hưởng trực tiếp người dùng cuối, chỉ làm lưới kiểm lỏng ở một ca, và vá sau rẻ bằng cách thêm đối chứng.
  file: `tests/scripts/so-gioi-han.test.mjs`
  severity: medium
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Không có mục nào.

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
