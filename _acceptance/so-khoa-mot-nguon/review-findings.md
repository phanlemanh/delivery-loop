# Review findings: so-khoa-mot-nguon (round 1)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **The review_skill rule in pre-merge-check checks every signed-off record in the repo, not only records in the PR diff**
  Người dùng thấy gì: Khi một kho bật khai quy trình soát lần đầu, mọi hồ sơ đã ký trước đó đều bị báo vi phạm ở mọi PR mới, nên kiểm tra gộp đỏ hàng loạt cho tới khi kho gỡ khoá đó.
  Căn cứ: Nặng với kho đã có nhiều hồ sơ cũ vì chặn hết mọi PR, nhưng kho gỡ được khoá để thoát và không mất dữ liệu; sửa sau không đắt.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: high
  Đề xuất: new-contract

- **The workflow writes soat-kho «khong-chay» by design when the material zone is empty, but pre-merge only accepts «dat», so that PASS can never merge**
  Người dùng thấy gì: Với kho đã khai quy trình soát, một thay đổi chỉ chạm tài liệu hay phần ngoài vùng vật có thể chấm PASS nhưng không bao giờ gộp được, và chấm lại không gỡ được.
  Căn cứ: Chặn hẳn một loại PR hợp lệ mà người dùng không tự gỡ được bằng cách thử lại, nhưng chỉ ảnh hưởng kho khai khoá này và không mất dữ liệu.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: medium
  Đề xuất: new-contract

- **The `--chuan-hoa` branch in lenh-so-khoa.cjs is a duplicate that never runs**
  Người dùng thấy gì: Có một đoạn mã trùng lặp không bao giờ chạy; người dùng không thấy gì khác đi, chỉ làm bảo trì dễ lệch sau này.
  Căn cứ: Không ảnh hưởng người dùng cuối và không mất dữ liệu; chi phí dọn nhỏ nhưng lợi ích cũng nhỏ.
  file: `plugins/acceptance-gate/scripts/lenh-so-khoa.cjs`
  severity: low
  Đề xuất: wont-fix

- **review_skill VIOLATION applies retroactively to every historical signed dossier, turning CI red on all PRs once a repo declares the key**
  Người dùng thấy gì: Kho nào bật khai quy trình soát sẽ thấy hàng trăm vi phạm trên hồ sơ cũ và mọi PR đều đỏ, cho tới khi chấm lại hoặc gỡ khoá.
  Căn cứ: Gây đỏ hàng loạt khiến kho có thể ngừng dùng tính năng, nhưng không mất dữ liệu và gỡ khoá là thoát được.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: high
  Đề xuất: new-contract

- **PASS legitimately skipping the repo's review lane because the material scope is empty still gets VIOLATION**
  Người dùng thấy gì: Một lượt chấm hợp lệ bỏ qua làn soát vì không có vật cần soát vẫn bị báo vi phạm, và gợi ý chấm lại không giúp được.
  Căn cứ: Chặn gộp một PR đúng mà người dùng không tự gỡ được, nhưng phạm vi hẹp và không mất dữ liệu.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: medium
  Đề xuất: new-contract

- **Hình dạng 1 (đo CHỈ DẪN/mã nguồn thay vì ĐẦU RA): SK-10 doc-cu, hai-ten và trong-dot grep mã nguồn thay vì chạy các bên đọc**
  Người dùng thấy gì: Kiểm thử cho quyền tự gộp của đợt cũ chủ yếu đọc mã chứ chưa chạy thật, nên một lỗi đọc sai sau này có thể lọt qua mà vẫn xanh.
  Căn cứ: Hiện chưa có lỗi nào xảy ra với người dùng, chỉ là lưới an toàn mỏng; khai giới hạn là đủ cho tới khi có lỗi thật.
  file: `tests/dieu-phoi/so-khoa-auto-merge.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 1 (đo mã nguồn thay vì ĐẦU RA): vế gate-card của SK-02 ma-tran cắt mã nguồn rồi chạy bằng new Function, không đọc thẻ dựng thật**
  Người dùng thấy gì: Phần kiểm tra thẻ cổng đọc tên khoá cũ chưa dựng thẻ thật, nên nếu thẻ in sai thì kiểm thử có thể vẫn xanh.
  Căn cứ: Chưa có hậu quả thật với người dùng, chỉ giảm độ tin của kiểm thử; sửa sau không đắt.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét LỚP nhưng phần ngoài mẫu là danh sách đóng viết tay) + hình dạng 3: SK-01 do-phu**
  Người dùng thấy gì: Bộ kiểm độ phủ sổ khoá dựa một phần vào danh sách viết tay, nên một khoá mới đọc theo kiểu lạ có thể không bị phát hiện thiếu trong sổ.
  Căn cứ: Hậu quả chỉ là sổ có thể thiếu một khoá mà không ai báo, không gây mất dữ liệu; đã khai thẳng trong hợp đồng.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm tính không ghim thông điệp): ba lần chặn của VD-7 chỉ kiểm mã thoát 1 và không có lời gọi merge**
  Người dùng thấy gì: Các ca kiểm thử việc chặn gộp chỉ xác nhận bị chặn mà không xác nhận đúng lý do, nên một lý do chặn sai có thể không bị phát hiện.
  Căn cứ: Việc chặn vẫn xảy ra nên người dùng không bị hại; chỉ mất độ chính xác của kiểm thử.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (đối chứng dương có thể lặng lẽ bị bỏ): SK-08 args-tay**
  Người dùng thấy gì: Một bước đối chứng trong kiểm thử có thể bị bỏ qua lặng lẽ nếu môi trường kiểm thử thay đổi, nhưng hôm nay nó vẫn chạy đúng.
  Căn cứ: Chưa gây hại gì cho người dùng và hiện đang chạy tốt; chi phí theo dõi vượt lợi ích.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: low
  Đề xuất: wont-fix

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
