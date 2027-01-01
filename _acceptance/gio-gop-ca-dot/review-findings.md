# Review findings: gio-gop-ca-dot — round 1

Tệp này chỉ để tham khảo, nằm ngoài hook.

## Trong hợp đồng

- **Lời khai đang mở bị lời khai đã đóng cùng chữ nuốt mất: khối in «đã xong … chưa chạy» khi việc vẫn đang chờ** — `plugins/dispatch/scripts/tien-do.mjs:174` · medium · AC: AC-3
  `gopTrung` gộp các điều đang chờ chỉ theo `chu` và giữ nguyên phần tử đầu, không xét `xong`. `docKhai`/`dieuKhai` trả cả lời khai đã đóng, theo thứ tự ghi, nên khi có hai lời khai cùng chữ mà cái trước đã đóng (`xong: true`), cái sau đang mở bị bỏ.  Đã chạy lại bằng chính mã này trên đợt tạm, việc không có nhịp sống: `cho viec-a --cau 'máy thử về' --ai 'chủ kho'` -> dòng «chờ máy thử về»; `cho-xong <mã>` -> «đã xong từ 10:02, chưa chạy»; khai lại đúng câu ấy (lệnh trả mã mới `c-…-2`, `dong_luc: null`) -> khối VẪN in «đã xong từ 10:02, chưa chạy». Tình huống thật: đóng nhầm rồi khai lại, hoặc khai trùng hai lần rồi đóng cái đầu.  Trái AC-3 (còn điều chưa xong thì dòng phải nêu điều ấy). Khối nói sai sự thật với chủ kho; việc cũng không vào `viec_chua_khai` nên không ai được nhắc. GC-3 không có ca khai lại cùng câu nên vẫn xanh. Hướng sửa: khi gộp trùng, bản chưa xong phải thắng bản đã xong và mang theo giờ của nó.
- **gopTrung nuốt lời khai đang mở khi trước đó có lời khai cùng câu đã đóng** — `plugins/dispatch/scripts/tien-do.mjs:179` · medium · AC: AC-3
  gopTrung gộp theo `d.chu` và giữ phần tử đầu, chỉ vá `luc`, không xét `xong`. docKhai trả cả lời khai đã đóng, theo thứ tự ghi, nên bản cũ (xong: true) đứng trước và bản khai lại cùng câu, cùng người gỡ (xong: false) bị bỏ im lặng. Đã chạy lại trên kho tạm: `cho a --cau 'khoá API' --ai 'bên A'` → `cho-xong <mã>` → khai lại đúng câu ấy (lệnh thoát 0, in mã mới) → `tien-do` in «a đứng đã xong từ 17:07, chưa chạy», trong khi lời khai thứ hai đang mở. Khối báo sai sự thật, và việc cũng không vào `viec_chua_khai` nên giám sát không được nhắc. Bộ lọc ở hoanTat chỉ bỏ bản cũ khi dãy có nhịp sau giờ đóng; đóng nhầm rồi khai lại, hoặc việc không phải việc hiện tại của dãy (`tu` null), đều dính. Sửa: khi trùng chữ, phần tử còn mở phải thắng phần tử đã xong (kèm `luc` của nó), hoặc chỉ gộp các phần tử cùng trạng thái. Không ca GC nào phủ khai lại cùng câu.
- **Hàng đợi một mã ngoài đợt: mất giờ «đã xong từ …» vì dùng mã làm tên hồ sơ** — `plugins/dispatch/scripts/tien-do.mjs:84` · low · AC: AC-3
  nDoiGop đặt `gop_cua: slug` với `slug = x?.slug ?? ref`. Khi `sau` trỏ hàng ngoài đợt bằng mã lộ trình (dạng `tienDoNgoai` hỗ trợ: nó dò mã qua `lo_trinh_ma` hoặc lộ trình rồi trả 'gop'), `ref` là mã chứ không phải slug. hoanTat gọi `lucGop('<mã>')`, soDoGop chạy git log trên `_acceptance/<mã>/contract.md` không tồn tại nên trả gop_luc null. Dòng thành «đã xong, không rõ từ lúc nào, chưa chạy» dù nhánh chính có giờ gộp, trái AC-3 («đã xong từ …, chưa chạy» cho hàng mà mọi việc nó đợi đã gộp). Nếu hàng còn đợi một việc khác có giờ, chuDung bỏ qua mốc null và in giờ của việc kia như giờ điều cuối xong, có thể sai. Cần slug đã phân giải từ tienDoNgoai. Nhận định từ đọc mã, chưa chạy lại; GC-3 chỉ thử `sau` trỏ hàng trong đợt.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Mốc 1123 của E8 không bắt được bộ kiểm bị rút bớt tới 8 ca, vì ca mới của vòng được đếm chung**
  Người dùng thấy gì: Nếu vài bài kiểm cũ bị xoá, phép đếm vẫn báo xanh. Người dùng không thấy gì ngay, nhưng lỗi ở phần cũ có thể lọt qua.
  Căn cứ: Không mất dữ liệu và không đổi điều người dùng thấy hôm nay; chỉ yếu lưới kiểm, sửa sau rẻ.
  file: `_acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh`
  severity: low
  Đề xuất: known-limits

- **`tien-do --dien` thiếu giá trị vẫn được coi là in có điền và ghi dòng đếm**
  Người dùng thấy gì: Gõ hụt lệnh điền thì vẫn ra bản tiến độ như chưa điền và bị đếm là một lần trả lời, làm số đo lệch một chút.
  Căn cứ: Hậu quả nhẹ, không mất dữ liệu, người dùng thấy ngay bản in chưa có giờ và chạy lại được.
  file: `plugins/dispatch/scripts/dieu-phoi.mjs`
  severity: low
  Đề xuất: known-limits

- **Mốc số ca của E8 không bắt được bộ kiểm cũ bị rút tới 8 ca**
  Người dùng thấy gì: Phép kiểm toàn bộ có thể báo xanh dù vài bài kiểm cũ đã bị xoá hoặc bị bỏ qua, nên lời báo xanh kém chắc hơn nó nói.
  Căn cứ: Không đổi điều người dùng thấy và không mất dữ liệu; chỉ là lưới kiểm yếu, sửa sau rẻ.
  file: `_acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): «hàng bị quyết bỏ» khai ở trục A nhưng không ca nào dựng**
  Người dùng thấy gì: Hiện chưa có bài kiểm giữ cho việc đã quyết bỏ không hiện lại trong danh sách chưa gộp; một lần sửa sau có thể làm nó hiện lại mà không ai được báo.
  Căn cứ: Hôm nay người dùng không gặp lỗi; nếu tái phát thì chỉ thừa một dòng, không mất dữ liệu, bổ sung bài kiểm sau rẻ.
  file: `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): nguồn «đợi việc khác gộp» chỉ đo nhánh không có giờ**
  Người dùng thấy gì: Giờ bắt đầu chờ của việc đang đợi việc khác chưa được bài kiểm nào giữ; nếu sau này mất, khối chỉ ghi «không rõ từ lúc nào».
  Căn cứ: Hiện không có lỗi người dùng thấy được, hậu quả nhẹ nếu tái phát và bổ sung bài kiểm rẻ.
  file: `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): miễn trừ hồ sơ hạng T1 ở nguồn «chờ duyệt phạm vi» không có ca im**
  Người dùng thấy gì: Chưa có bài kiểm giữ cho việc nhỏ không cần duyệt khỏi bị báo là đang chờ bạn duyệt; nếu sau này hỏng, bạn có thể bị nhắc duyệt thứ không cần duyệt.
  Căn cứ: Hôm nay chưa có lỗi, nếu tái phát thì chỉ là một dòng báo sai dễ nhận ra, không mất dữ liệu.
  file: `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 1 (đo chỉ dẫn thay vì đầu ra): GC-6 chỉ chạy 2 trong 5 lệnh của đoạn dặn, ba lệnh khai chỉ được so chữ giữa ba tệp**
  Người dùng thấy gì: Lệnh khai điều đang chờ ghi trong lời dặn chưa được chạy thử tự động; nếu sau này viết sai, phiên giám sát mới sẽ gõ lệnh không chạy được.
  Căn cứ: Hiện chưa thấy lệnh nào sai, và nếu sai thì lộ ngay lúc gõ, sửa rẻ.
  file: `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (đo có mặt/số đếm thay cho quan hệ): E8 đếm cả ca bị bỏ là «ca xanh», và mốc 1123 để lọt tới 8 ca cũ bị rút**
  Người dùng thấy gì: Phép kiểm toàn bộ có thể báo không lỗi dù có bài bị bỏ qua hoặc vài bài cũ đã biến mất.
  Căn cứ: Không đổi điều người dùng thấy và không mất dữ liệu; chỉ làm lời báo xanh kém chắc, sửa sau rẻ.
  file: `_acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh`
  severity: medium
  Đề xuất: known-limits

⚠ Cụm ngoài vùng phủ: 3/11 lỗi rơi vào file không bộ đo nào phủ (_acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh) — dừng và quyết: mở rộng hợp đồng hay rút phạm vi.
