# Review findings: gio-gop-ca-dot — round 2

Tệp này chỉ để tham khảo, nằm ngoài hook.

## Trong hợp đồng

- **Chờ một hồ sơ hạng T1 đã gộp: mất giờ «đã xong từ …», hoặc in giờ của việc khác; lời khai không hết sau khi việc đã chạy lại** — `plugins/dispatch/scripts/tien-do.mjs:303` · medium · AC: AC-3
  «Đã gộp» đọc bằng `daGopTrenNhanhChinh` (phat-lich.mjs:48-52), hàm này coi mọi hợp đồng `risk_tier: T1` có trên nhánh chính là đã gộp dù `status` còn `draft`. Nhưng `lucGop` gọi `soDoGop(io_, cfg, slug, DA_THONG, …)`, chỉ tìm commit đưa `status:` sang `signed-off|machine-cleared|da-cham-boi-thuc-te`. Hồ sơ T1 không bao giờ có commit ấy, nên `gop_luc` luôn null trong khi `xong` là true.  Đã chạy lại trên đợt tạm (bộ dựng của chính tệp ca, lệnh thật). `nen-t2` (T2) gộp lúc 04:00, `nen-t1` (T1, draft) gộp lúc 07:00: - hàng `sau: [nen-t1]` in «đã xong, không rõ từ lúc nào, chưa chạy» dù nhánh chính có giờ gộp; - hàng `sau: [nen-t2, nen-t1]` in «đã xong từ 04:00, chưa chạy», giờ SAI (điều cuối xong lúc 07:00), vì `chuDung` lặng lẽ bỏ mốc null rồi lấy max phần còn lại; - việc khai `cho khai-viec --toi gop:nen-t1`, dãy của nó có nhịp lúc 09:00 rồi dừng, khối lúc 10:00 vẫn in «đã xong, không rõ từ lúc nào, chưa chạy». Bộ lọc ở `hoanTat` cần `coGio(d.xong_luc)` nên không bao giờ bỏ lời khai này. Lần dừng mới bị che bằng chuyện cũ, và việc không vào `viec_chua_khai` nên giám sát không được nhắc.  Trái AC-3 («đã xong từ <giờ điều cuối xong>»; việc chạy lại thì điều cũ hết). Nhát sửa vòng này (`hoSoNgoai`) chỉ chữa ca mã ngoài đợt; cùng triệu chứng còn nguyên với T1, cả trong lẫn ngoài đợt. Hướng sửa: với hồ sơ T1, lấy giờ hợp đồng vào nhánh chính lần đầu thay vì giờ đổi sang trạng thái đã thông.
- **Khai chờ duyệt/ký lại: giờ xong lấy lần duyệt ĐẦU TIÊN trong lịch sử nên lời khai biến mất thay vì «đã xong từ …»** — `plugins/dispatch/scripts/tien-do.mjs:317` · low · AC: AC-3
  `xongToi` cho `ky`/`duyet` lấy giờ bằng `git log --reverse -G '^status:…(approved|…)'` rồi dòng đầu, tức lần đầu tiên hồ sơ mang trạng thái đích, kể cả khi sau đó nó bị hạ về `draft` và lời khai được ghi để chờ lần duyệt MỚI. `xong_luc` vì thế có thể đứng trước cả lúc khai.  Đã chạy lại trên đợt tạm: hồ sơ `a` approved lúc 03:00, hạ về draft lúc 05:00; dãy của `b` có nhịp cuối 04:00; khai `cho b --toi duyet:a` lúc 06:00, khối in đúng «chờ bạn duyệt phạm vi «a», từ 06:00». `a` được duyệt lại lúc 08:00. Khối lúc 10:00 in `b` là «chưa rõ vì sao, từ 04:00», không phải «đã xong từ 08:00, chưa chạy» như AC-3. Nguyên nhân: `xong_luc` = 03:00, nên bộ lọc trong `hoanTat` (`v.tu > d.xong_luc`) tưởng `b` đã chạy lại sau khi điều chờ xong và bỏ hẳn lời khai. Giám sát bị nhắc khai lại một điều vừa xong, còn chủ kho không biết việc đã sẵn sàng chạy. Hướng sửa: lấy lần chuyển sang trạng thái đích gần nhất, hoặc không nhận giờ xong sớm hơn `k.luc`.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): «đợi việc ngoài đợt bằng mã» chỉ đo một trong hai đường phân giải mã**
  Người dùng thấy gì: Hiện người dùng chưa gặp gì sai. Nếu sau này cách nhận một việc chỉ có mã trong lộ trình bị hỏng, bộ kiểm sẽ không báo, và câu trả lời tiến độ có thể mất giờ hoặc in giờ của việc khác.
  Căn cứ: Chỉ là một đường chưa được bài kiểm canh, không mất hay lộ dữ liệu, và bổ sung bài kiểm sau này rẻ.
  file: `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (lời hứa là quan hệ «sau cùng», phép đo chỉ so ở thứ tự mà «sau cùng» trùng với «khai sau»): giờ xong khi hai lời khai cùng câu đều đã đóng**
  Người dùng thấy gì: Hiện người dùng chưa gặp gì sai. Nếu sau này phần chọn giờ đóng muộn nhất bị hỏng, bộ kiểm sẽ không báo, và dòng «đã xong từ» có thể ghi giờ sớm hơn thực tế khi cùng một điều được khai hai lần.
  Căn cứ: Ca hiếm, hậu quả chỉ là một mốc giờ lệch, không mất dữ liệu, và thêm một bài kiểm sau này rẻ.
  file: `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Mốc 1123 của E8 không bắt được bộ kiểm bị rút bớt tới 8 ca, vì ca mới của vòng được đếm chung (r1)**
  Người dùng thấy gì: Nếu vài bài kiểm cũ bị xoá, phép đếm vẫn báo xanh. Người dùng không thấy gì ngay, nhưng lỗi ở phần cũ có thể lọt qua.
  Căn cứ: Không mất dữ liệu và không đổi điều người dùng thấy hôm nay; chỉ yếu lưới kiểm, sửa sau rẻ.
  file: `_acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh`
  severity: low
  Đề xuất: known-limits

- **`tien-do --dien` thiếu giá trị vẫn được coi là in có điền và ghi dòng đếm (r1)**
  Người dùng thấy gì: Gõ hụt lệnh điền thì vẫn ra bản tiến độ như chưa điền và bị đếm là một lần trả lời, làm số đo lệch một chút.
  Căn cứ: Hậu quả nhẹ, không mất dữ liệu, người dùng thấy ngay bản in chưa có giờ và chạy lại được.
  file: `plugins/dispatch/scripts/dieu-phoi.mjs`
  severity: low
  Đề xuất: known-limits

- **Mốc số ca của E8 không bắt được bộ kiểm cũ bị rút tới 8 ca (r1)**
  Người dùng thấy gì: Phép kiểm toàn bộ có thể báo xanh dù vài bài kiểm cũ đã bị xoá hoặc bị bỏ qua, nên lời báo xanh kém chắc hơn nó nói.
  Căn cứ: Không đổi điều người dùng thấy và không mất dữ liệu; chỉ là lưới kiểm yếu, sửa sau rẻ.
  file: `_acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): «hàng bị quyết bỏ» khai ở trục A nhưng không ca nào dựng (r1 · tệp đã đổi)**
  Người dùng thấy gì: Hiện chưa có bài kiểm giữ cho việc đã quyết bỏ không hiện lại trong danh sách chưa gộp; một lần sửa sau có thể làm nó hiện lại mà không ai được báo.
  Căn cứ: Hôm nay người dùng không gặp lỗi; nếu tái phát thì chỉ thừa một dòng, không mất dữ liệu, bổ sung bài kiểm sau rẻ.
  file: `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): nguồn «đợi việc khác gộp» chỉ đo nhánh không có giờ (r1 · tệp đã đổi)**
  Người dùng thấy gì: Giờ bắt đầu chờ của việc đang đợi việc khác chưa được bài kiểm nào giữ; nếu sau này mất, khối chỉ ghi «không rõ từ lúc nào».
  Căn cứ: Hiện không có lỗi người dùng thấy được, hậu quả nhẹ nếu tái phát và bổ sung bài kiểm rẻ.
  file: `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên quét lớp, chỉ có điểm-case): miễn trừ hồ sơ hạng T1 ở nguồn «chờ duyệt phạm vi» không có ca im (r1 · tệp đã đổi)**
  Người dùng thấy gì: Chưa có bài kiểm giữ cho việc nhỏ không cần duyệt khỏi bị báo là đang chờ bạn duyệt; nếu sau này hỏng, bạn có thể bị nhắc duyệt thứ không cần duyệt.
  Căn cứ: Hôm nay chưa có lỗi, nếu tái phát thì chỉ là một dòng báo sai dễ nhận ra, không mất dữ liệu.
  file: `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 1 (đo chỉ dẫn thay vì đầu ra): GC-6 chỉ chạy 2 trong 5 lệnh của đoạn dặn, ba lệnh khai chỉ được so chữ giữa ba tệp (r1 · tệp đã đổi)**
  Người dùng thấy gì: Lệnh khai điều đang chờ ghi trong lời dặn chưa được chạy thử tự động; nếu sau này viết sai, phiên giám sát mới sẽ gõ lệnh không chạy được.
  Căn cứ: Hiện chưa thấy lệnh nào sai, và nếu sai thì lộ ngay lúc gõ, sửa rẻ.
  file: `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (đo có mặt/số đếm thay cho quan hệ): E8 đếm cả ca bị bỏ là «ca xanh», và mốc 1123 để lọt tới 8 ca cũ bị rút (r1)**
  Người dùng thấy gì: Phép kiểm toàn bộ có thể báo không lỗi dù có bài bị bỏ qua hoặc vài bài cũ đã biến mất.
  Căn cứ: Không đổi điều người dùng thấy và không mất dữ liệu; chỉ làm lời báo xanh kém chắc, sửa sau rẻ.
  file: `_acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh`
  severity: medium
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
