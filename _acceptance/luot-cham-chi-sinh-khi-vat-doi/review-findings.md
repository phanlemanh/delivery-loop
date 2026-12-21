# Review findings: luot-cham-chi-sinh-khi-vat-doi (round 2)

## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Hình dạng 5 (ma trận thiếu ô): LS-7 bỏ ô «kho vắng stale_scope» đúng lúc mặc định của khoá ấy lật, và oracle batLoc vẫn chép luật đọc cũ**
  Người dùng thấy gì: Khi kho không khai cách xét bằng chứng cũ, hệ thống đã đổi sang mặc định mới và có thể hiện cảnh báo về đường dẫn sai, nhưng không bài kiểm tra nào đo trọn cảnh báo đó. Nếu sau này ai đổi lại, cảnh báo có thể lệch mà không ai hay.
  Căn cứ: Chỉ là một chỗ bài kiểm tra chưa phủ, người dùng không mất dữ liệu và hành vi chính vẫn đúng; thêm ô kiểm sau này rẻ và không gấp.
  file: `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Nhánh «cùng lượt» bỏ sót tệp vật chưa theo dõi — một tệp vật mới chưa commit vẫn được chấm lại CÙNG lượt (r1)**
  Người dùng thấy gì: Nếu bản sửa sau một lần bị từ chối chỉ thêm một tệp mã mới mà chưa lưu vào lịch sử, hệ thống có thể coi là «vật không đổi» và chấm lại mà không tính thêm lượt. Số lần chấm lại có thể vượt trần ba lượt mà không ai hay.
  Căn cứ: Hậu quả nhẹ: chỉ làm trần lượt nới ra trong một tình huống hẹp, không mất dữ liệu, và người dùng thấy ngay ở sổ lượt; sửa sau rẻ.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: medium
  Đề xuất: known-limits

- **pre-merge-check đọc stale_scope bằng `2>&1`: stderr của một lần node chạy thành công lẫn vào giá trị khoá (r1)**
  Người dùng thấy gì: Trên máy chạy kiểm tra có in cảnh báo phụ, bước kiểm trước khi gộp có thể báo sai rằng cấu hình không hợp lệ và chặn việc gộp dù kho không có lỗi. Người dùng phải chạy lại hoặc dọn cảnh báo môi trường mới gộp được.
  Căn cứ: Gây chặn giả nhưng không mất dữ liệu, tự gỡ được bằng cách chạy lại hoặc dọn môi trường; chỉ xảy ra ở môi trường có cảnh báo phụ, sửa sau rẻ.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: low
  Đề xuất: known-limits

- **Luật «cùng lượt khi vật không đổi» không thấy tệp vật mới chưa theo dõi (untracked) (r1)**
  Người dùng thấy gì: Một tệp mã hoặc tệp thử mới chưa được lưu vào lịch sử có thể bị bỏ qua khi quyết định có chấm lại cùng lượt hay không. Lượt chấm có thay đổi thật vẫn không được tính vào trần ba lượt.
  Căn cứ: Chỉ làm lỏng trần lượt trong tình huống hẹp, không mất dữ liệu và người dùng nhìn thấy được ở sổ; sửa sau rẻ.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: medium
  Đề xuất: known-limits

- **Kho không có _acceptance/config.yaml: lưới trước-gộp đọc stale_scope là all, còn bộ đọc JS đọc là paths (r1)**
  Người dùng thấy gì: Ở kho chưa có tệp cấu hình, hai bước kiểm có thể cho hai kết luận khác nhau về việc bằng chứng đã cũ hay còn mới. Người dùng có thể thấy báo «còn mới» ở bước sẵn sàng nhưng bị chặn ở bước trước khi gộp.
  Căn cứ: Chỉ gây khó hiểu ở kho thiếu cấu hình và nghiêng về phía chặn an toàn hơn là lọt; người dùng tự gỡ bằng cách thêm tệp cấu hình, sửa sau rẻ.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 — fixture viết tay đúng khuôn bên đọc: dòng `cay-doi` và `thuoc-lech` của CM2 không rút từ bên viết (r1)**
  Người dùng thấy gì: Nếu sau này khuôn ghi dòng «cây đổi» hay «thước lệch» thay đổi, bài thử vẫn xanh trong khi tính năng bỏ lần chấm xấu có thể hỏng. Người dùng có thể nhận kết quả sai mà không có cảnh báo.
  Căn cứ: Không ảnh hưởng người dùng hôm nay, chỉ là lưới an toàn có kẽ hở cho thay đổi tương lai; bù sau được bằng một ca thử, chi phí thấp.
  file: `tests/scripts/luot-cham-chi-sinh-khi-vat-doi.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 2 — fixture viết tay đúng khuôn bên đọc: dòng `finding` (CM6 e), dòng tổng kết lượt của `ghiLuot` và dòng `repin` (CM1 d) không đi qua bên viết hay khuôn marker (r1)**
  Người dùng thấy gì: Bài thử dựng tay một số dòng sổ nên có thể không phát hiện nếu khuôn dòng thật đổi. Khi đó luật chặn chấm lại cùng lượt khi có lỗi nặng có thể hỏng âm thầm.
  Căn cứ: Chưa gây hại cho người dùng hôm nay, chỉ giảm khả năng bắt lỗi trong tương lai; sửa sau rẻ và không mất dữ liệu.
  file: `tests/scripts/luot-cham-chi-sinh-khi-vat-doi.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — tuyên quét LỚP «không tệp nào đọc thẳng năm khoá» nhưng chiều đỏ chỉ có một điểm-case trong bốn dạng phát hiện (r1)**
  Người dùng thấy gì: Phép quét «không ai đọc thẳng khoá cấu hình» mới chứng minh bắt được một cách đọc sai, ba cách còn lại chưa thử. Một người sửa sau này có thể đọc khoá theo cách đó mà bài thử vẫn xanh.
  Căn cứ: Chỉ làm lưới bảo vệ kém chắc cho thay đổi tương lai, người dùng hiện tại không bị ảnh hưởng; thêm ca thử sau rẻ.
  file: `tests/scripts/luot-cham-chi-sinh-khi-vat-doi.test.mjs`
  severity: medium
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
