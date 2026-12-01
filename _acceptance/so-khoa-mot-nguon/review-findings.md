# Review findings: so-khoa-mot-nguon (round 2)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Phép đo đầu ra SK-10 bỏ sót bên đọc quyền tự gộp của lối `gop --theo-quyen`, dù chú thích nói phủ «MỌI bên đọc»**
  Người dùng thấy gì: Một đợt làm việc cũ đã bật quyền tự gộp có thể mất quyền đó khi gộp theo uỷ quyền, mà bộ kiểm tra vẫn báo xanh. Lỗi chỉ lộ khi kho dùng đúng đường gộp này trên đợt đời trước.
  Căn cứ: Hậu quả nhẹ đến vừa: chỉ ảnh hưởng đợt cũ đi đường gộp theo uỷ quyền, không mất dữ liệu, người dùng thấy ngay khi bị chặn gộp và gộp tay được; ghi giới hạn rẻ, sửa sau vẫn rẻ.
  file: `tests/dieu-phoi/so-khoa-auto-merge.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Mutant pre-merge mới trong SK-04-do không có đối chứng dương ngay trong ca**
  Người dùng thấy gì: Khi chạy riêng nhóm ca phá thử, bộ kiểm tra không tự chứng minh bản nguyên vẹn là xanh trước, nên màu đỏ có thể kém tin cậy. Người dùng cuối không bị ảnh hưởng trực tiếp.
  Căn cứ: Hậu quả rất nhẹ: chỉ làm giảm độ tin của một ca kiểm tra khi chạy tách riêng, không chạm người dùng cuối, và chạy cả bộ thì đối chứng vẫn có.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: low
  Đề xuất: known-limits

- **The review_skill rule in pre-merge-check checks every signed-off record in the repo, not only records in the PR diff (r1)**
  Người dùng thấy gì: Khi một kho bật khai quy trình soát lần đầu, mọi hồ sơ đã ký trước đó đều bị báo vi phạm ở mọi PR mới, nên kiểm tra gộp đỏ hàng loạt cho tới khi kho gỡ khoá đó.
  Căn cứ: Nặng với kho đã có nhiều hồ sơ cũ vì chặn hết mọi PR, nhưng kho gỡ được khoá để thoát và không mất dữ liệu; sửa sau không đắt.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: high
  Đề xuất: new-contract

- **The workflow writes soat-kho «khong-chay» by design when the material zone is empty, but pre-merge only accepts «dat», so that PASS can never merge (r1)**
  Người dùng thấy gì: Với kho đã khai quy trình soát, một thay đổi chỉ chạm tài liệu hay phần ngoài vùng vật có thể chấm PASS nhưng không bao giờ gộp được, và chấm lại không gỡ được.
  Căn cứ: Chặn hẳn một loại PR hợp lệ mà người dùng không tự gỡ được bằng cách thử lại, nhưng chỉ ảnh hưởng kho khai khoá này và không mất dữ liệu.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: medium
  Đề xuất: new-contract

- **The `--chuan-hoa` branch in lenh-so-khoa.cjs is a duplicate that never runs (r1)**
  Người dùng thấy gì: Có một đoạn mã trùng lặp không bao giờ chạy; người dùng không thấy gì khác đi, chỉ làm bảo trì dễ lệch sau này.
  Căn cứ: Không ảnh hưởng người dùng cuối và không mất dữ liệu; chi phí dọn nhỏ nhưng lợi ích cũng nhỏ.
  file: `plugins/acceptance-gate/scripts/lenh-so-khoa.cjs`
  severity: low
  Đề xuất: wont-fix

- **review_skill VIOLATION applies retroactively to every historical signed dossier, turning CI red on all PRs once a repo declares the key (r1)**
  Người dùng thấy gì: Kho nào bật khai quy trình soát sẽ thấy hàng trăm vi phạm trên hồ sơ cũ và mọi PR đều đỏ, cho tới khi chấm lại hoặc gỡ khoá.
  Căn cứ: Gây đỏ hàng loạt khiến kho có thể ngừng dùng tính năng, nhưng không mất dữ liệu và gỡ khoá là thoát được.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: high
  Đề xuất: new-contract

- **PASS legitimately skipping the repo's review lane because the material scope is empty still gets VIOLATION (r1)**
  Người dùng thấy gì: Một lượt chấm hợp lệ bỏ qua làn soát vì không có vật cần soát vẫn bị báo vi phạm, và gợi ý chấm lại không giúp được.
  Căn cứ: Chặn gộp một PR đúng mà người dùng không tự gỡ được, nhưng phạm vi hẹp và không mất dữ liệu.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: medium
  Đề xuất: new-contract

- **Hình dạng 1 (đo CHỈ DẪN/mã nguồn thay vì ĐẦU RA): SK-10 doc-cu, hai-ten và trong-dot grep mã nguồn thay vì chạy các bên đọc (r1 · tệp đã đổi)**
  Người dùng thấy gì: Kiểm thử cho quyền tự gộp của đợt cũ chủ yếu đọc mã chứ chưa chạy thật, nên một lỗi đọc sai sau này có thể lọt qua mà vẫn xanh.
  Căn cứ: Hiện chưa có lỗi nào xảy ra với người dùng, chỉ là lưới an toàn mỏng; khai giới hạn là đủ cho tới khi có lỗi thật.
  file: `tests/dieu-phoi/so-khoa-auto-merge.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 1 (đo mã nguồn thay vì ĐẦU RA): vế gate-card của SK-02 ma-tran cắt mã nguồn rồi chạy bằng new Function, không đọc thẻ dựng thật (r1 · tệp đã đổi)**
  Người dùng thấy gì: Phần kiểm tra thẻ cổng đọc tên khoá cũ chưa dựng thẻ thật, nên nếu thẻ in sai thì kiểm thử có thể vẫn xanh.
  Căn cứ: Chưa có hậu quả thật với người dùng, chỉ giảm độ tin của kiểm thử; sửa sau không đắt.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét LỚP nhưng phần ngoài mẫu là danh sách đóng viết tay) + hình dạng 3: SK-01 do-phu (r1 · tệp đã đổi)**
  Người dùng thấy gì: Bộ kiểm độ phủ sổ khoá dựa một phần vào danh sách viết tay, nên một khoá mới đọc theo kiểu lạ có thể không bị phát hiện thiếu trong sổ.
  Căn cứ: Hậu quả chỉ là sổ có thể thiếu một khoá mà không ai báo, không gây mất dữ liệu; đã khai thẳng trong hợp đồng.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm tính không ghim thông điệp): ba lần chặn của VD-7 chỉ kiểm mã thoát 1 và không có lời gọi merge (r1)**
  Người dùng thấy gì: Các ca kiểm thử việc chặn gộp chỉ xác nhận bị chặn mà không xác nhận đúng lý do, nên một lý do chặn sai có thể không bị phát hiện.
  Căn cứ: Việc chặn vẫn xảy ra nên người dùng không bị hại; chỉ mất độ chính xác của kiểm thử.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (đối chứng dương có thể lặng lẽ bị bỏ): SK-08 args-tay (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một bước đối chứng trong kiểm thử có thể bị bỏ qua lặng lẽ nếu môi trường kiểm thử thay đổi, nhưng hôm nay nó vẫn chạy đúng.
  Căn cứ: Chưa gây hại gì cho người dùng và hiện đang chạy tốt; chi phí theo dõi vượt lợi ích.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **`gop --ngoai-hang` lets the supervisor merge without the delegation file and without a `dung-quyen` record, which ADR 0030 requires, and no ADR replaces that rule (r1)**
  Người dùng thấy gì: Khi bật tự gộp cho cả đợt, bên giám sát có thể gộp mà không cần tệp ủy quyền và không để lại dòng ghi quyền đã dùng. Chủ kho sẽ không thấy lượt dùng quyền này trong báo cáo cuối đợt.
  Căn cứ: Quyền gộp được dùng mà không để lại dấu vết cho chủ kho, nhưng chỉ xảy ra khi đợt đã bật tự gộp và vẫn còn CI chặn phía sau; sửa là việc của hợp đồng điều phối riêng.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: medium
  Đề xuất: new-contract

- **Pre-merge `review_skill` rule calls `node -e` without checking for node; with node missing it blocks with the wrong advice (r1)**
  Người dùng thấy gì: Trên máy chưa cài node, cổng vẫn chặn đúng nhưng lời nhắc bảo người dùng sinh lại tệp tham số, trong khi việc cần làm là cài node. Người dùng mất thời gian làm theo chỉ dẫn sai.
  Căn cứ: Cổng vẫn chặn đúng nên không có hồ sơ nào lọt, chỉ gây mất công loay hoay; ca máy không có node hiếm và tự lộ ra ngay ở các bước khác.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: medium
  Đề xuất: known-limits

- **Generated init template suggests `models: { judge: opus, finder: session }` (flow form), which s4-args does not read (r1)**
  Người dùng thấy gì: Kho mới bỏ chú thích dòng chọn mô hình trong khuôn khởi tạo sẽ bị bỏ qua cài đặt mà không có cảnh báo, các vai chạy mô hình mặc định. Lệnh kiểm lại báo là đã khai nên người dùng tin nhầm.
  Căn cứ: Cài đặt bị bỏ qua lặng lẽ và công cụ kiểm còn báo ngược, người dùng chỉ phát hiện sau khi đã tốn token; sửa rẻ nhưng cần một phép thử hai đầu mới.
  file: `plugins/acceptance-gate/scripts/so-khoa.cjs`
  severity: medium
  Đề xuất: new-contract

- **Khuôn init mới in `models` dạng flow-map `{ judge: opus, finder: session }`, nhưng s4-args chỉ đọc dạng khối, nên kho bỏ chú thích dòng này thì model override bị bỏ qua mà không báo gì (r1)**
  Người dùng thấy gì: Kho mới làm theo khuôn khởi tạo để chọn mô hình sẽ không có hiệu lực mà không được báo. Lệnh kiểm lại báo đã khai nên người dùng tin là đang chạy mô hình mình chọn.
  Căn cứ: Cấu hình mất tác dụng trong im lặng và lệnh kiểm nói ngược, chi phí chạy sai mô hình chỉ lộ sau khi tốn token; sửa rẻ nhưng nằm ngoài các tiêu chí hiện có.
  file: `plugins/acceptance-gate/commands/acceptance-init.md`
  severity: medium
  Đề xuất: new-contract

- **pha.mjs mới chỉ ghi `auto_merge` và bỏ `tu_merge`, trong khi bản lõi chép vào thư mục của đợt cũ vẫn chỉ đọc `tu_merge`, nên đợt đang chạy mất quyền tự gộp (r1)**
  Người dùng thấy gì: Đợt mở trước khi nâng gói, nếu chủ kho đổi pha bằng gói mới, sẽ mất quyền tự gộp và mọi lần gộp dở quay về chờ người bấm. Việc này làm thêm lượt gọi người ngoài thiết kế.
  Căn cứ: Chỉ ảnh hưởng đợt đang mở đúng lúc nâng gói, không mất dữ liệu và chủ kho gộp tay hoặc mở lại đợt được; luật kit chấp nhận hồ sơ cũ lệch giữa hai bản phát hành.
  file: `plugins/dispatch/scripts/pha.mjs`
  severity: medium
  Đề xuất: known-limits

- **evidence-core (cùng gop.mjs, pre-merge-check.sh) bắt mọi lỗi khi nạp so-khoa.cjs và lặng lẽ thôi đọc tên cũ, không chỉ khi thiếu tệp (r1)**
  Người dùng thấy gì: Nếu tệp sổ khoá có mặt mà hỏng, kho dùng tên cũ sẽ bị đọc như chưa khai khoá mà không có thông báo, nên tính năng tắt lặng lẽ. Người dùng khó biết vì sao cổng đổi hành vi.
  Căn cứ: Chỉ xảy ra khi tệp sổ bị hỏng, tình huống hiếm và bị bắt ở kiểm thử của kit trước khi phát hành; hậu quả là tính năng tắt chứ không mất dữ liệu.
  file: `plugins/acceptance-gate/lib/evidence-core.cjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 (keo viết tay đúng khuôn bên đọc): docBash không đi lối dự phòng của pre-merge thật, nên thông điệp ghim của SK-04-do không phân biệt được (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một phép thử của kit có thể báo đỏ cả khi hỏng do khâu dựng tệp tạm chứ không do bỏ chuẩn hoá. Người dùng cuối không bị ảnh hưởng, chỉ giảm độ tin của phép thử.
  Căn cứ: Chỉ ảnh hưởng độ chính xác của phép thử nội bộ, không đụng tới kho nào hay dữ liệu nào; sửa sau không tốn kém.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình): VD-9 kết luận «hook im» cho Notification/Stop mà không có đối chứng dương (r1)**
  Người dùng thấy gì: Phép thử xác nhận hai hook thông báo im lặng khi không có đợt có thể xanh cả khi hook chưa từng chạy. Người dùng có thể tin hook hoạt động đúng trong khi chưa được kiểm.
  Căn cứ: Chỉ làm yếu một phép thử nội bộ của đợt khác, không ảnh hưởng người dùng ngay; xử lý trong hợp đồng của đợt đó.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: new-contract

- **Hình dạng 1 (đo đoạn mã thay vì đầu ra): cột gate-card của SK-02 ma-tran eval một lát mã cắt bằng indexOf, không dựng thẻ (r1 · tệp đã đổi)**
  Người dùng thấy gì: Phép thử cho ô gộp trên thẻ cổng chỉ chạy một đoạn mã cắt ra nên nếu thẻ đổi cách dùng thì phép thử vẫn xanh. Người dùng có thể thấy thẻ sai mà phép thử không báo.
  Căn cứ: Rủi ro chỉ xuất hiện nếu mã thẻ đổi sau này, hiện hành vi vẫn đúng; sửa phép thử sau không tốn kém.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (đếm thay quan hệ): «--json cùng tập khoá» chỉ so độ dài (r1 · tệp đã đổi)**
  Người dùng thấy gì: Đầu ra dạng máy đọc của lệnh kiểm có thể in sai một khoá mà phép thử vẫn xanh nếu số lượng khớp. Người dùng dùng đầu ra này có thể nhận danh sách khoá sai.
  Căn cứ: Khả năng sai thấp vì cả hai đầu ra rút từ cùng một sổ, và lệnh chỉ đọc nên không làm mất gì.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (đối chứng dương có thể tự tắt): đối chứng soat-kho=dat của SK-08 args-tay rơi về console.log (r1 · tệp đã đổi)**
  Người dùng thấy gì: Nếu môi trường thử đổi, phép đối chứng có thể biến mất mà không ai hay, khiến phép thử chỉ còn một chiều. Hiện tại người dùng chưa chịu ảnh hưởng gì.
  Căn cứ: Hiện đối chứng vẫn chạy đúng và chỉ là nguy cơ về sau; sửa rẻ khi có dịp.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
