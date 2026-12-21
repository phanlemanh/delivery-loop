# Review findings: luat-mau-luot-cham-cua-day

## Trong hợp đồng

- **E6 (AC-6) chạy trọn bộ tests/dieu-phoi cộng hai tệp ca mà không khai long_running — thời lượng đo được nằm ngay tại hoặc vượt trần 600 giây của công cụ chạy lệnh** — `_acceptance/luat-mau-luot-cham-cua-day/evals.yaml:99` · high · AC: AC-6
  E6 có `cmd: bash _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh AC-6` và không có khoá `long_running`. Lệnh ấy chạy `node --test tests/dieu-phoi/**/*.test.mjs` (1105 ca) rồi thêm `node tests/scripts/moi-cong-khong-qua-nut.test.mjs` và `node tests/scripts/cua-tin-hieu-giua-chien-dich.test.mjs`. Lượt chấm chạy eval máy không khai long_running bằng một lần gọi Bash có timeout 600000 ms (acceptance-verify.js dòng 1456; dòng 1475 gọi 600 giây là trần của công cụ).  Số đo riêng bộ dieu-phoi, chưa tính hai tệp ca sau: - 710,8 giây: bản đo gốc vòng của chính vòng này (`# duration_ms 710803` trong /private/tmp/claude-501/s/307219597103/scratchpad/dp-goc.tap, 1072 ca). - 591 giây: lượt tôi chạy lại trên HEAD (1105 ca, máy đang có tải của các làn chấm khác). - Trên 600 giây: lượt đầu tôi chạy `chay.sh AC-6` bị công cụ cắt ở 600 giây khi chưa xong. - Khoảng 10 phút: lượt của phiên làm (ac6.time 10:35, ac6.log 10:45 trong cùng thư mục).  Hệ quả: trong lượt chấm, làn máy chạy cùng lúc với các làn khác nên E6 nhiều khả năng bị công cụ giết giữa chừng, thành «không đọc được» hoặc đỏ vì hạ tầng chứ không vì vật. Tiền lệ trong kho: `_acceptance/release-3-10-0/evals.yaml` dòng 87–88 khai `long_running: 30` cho đúng bộ dieu-phoi trọn này.  Quan sát kèm, không phải lỗi của diff: ở cả hai lượt tôi chạy dưới tải, bộ này có 1 ca đỏ. Lượt giữ được đầu ra cho thấy đó là `DP6-04 loi-chan` (tests/dieu-phoi/lop-mod.test.mjs:424), mong «khoá s4 đang thuộc P2» mà nhận «đang trống nhưng chưa cấp». Lượt của phiên làm thì xanh 1105/1105. AC-6 đòi trọn bộ xanh nên ca nhạy tải này cũng làm E6 đỏ được.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Lệnh đếm không kiểm --root: đường dẫn không tồn tại vẫn in mọi số 0 và thoát 0**
  Người dùng thấy gì: Nếu người chạy lệnh đếm gõ sai đường dẫn kho, lệnh vẫn báo toàn số 0 như thể kho không có lượt vi phạm nào, và không báo lỗi. Người đọc số có thể tin nhầm là mọi thứ đều ổn.
  Căn cứ: Hậu quả nhẹ vì dòng kết quả vẫn ghi số hồ sơ là 0 nên người tinh ý nhận ra, chạy lại là xong, và việc này nằm ngoài những gì hợp đồng đã hứa.
  file: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
  severity: low
  Đề xuất: known-limits

- **Lệnh đếm gõ lại tập loại eval máy thay vì rút từ nguồn một chỗ của kit**
  Người dùng thấy gì: Nếu sau này kit thêm một loại kiểm tra chạy bằng máy, số liệu của lệnh đếm sẽ lặng lẽ tính theo danh sách cũ và đọc lệch. Hiện chưa có sai lệch nào xảy ra.
  Căn cứ: Chỉ lệch khi kit đổi danh sách loại kiểm tra, việc hiếm và có dấu hiệu rõ ở chỗ khác, còn lệnh này chỉ là công cụ đo của hồ sơ chứ không đến tay người dùng.
  file: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
  severity: low
  Đề xuất: known-limits

- **Ô «không có dòng sổ ở giữa» nhận MỌI dòng `stage: gate2`, kể cả dòng máy tự định tuyến «ghi Known limits» — số không còn là trần trên của hành vi điều 2 cấm**
  Người dùng thấy gì: Ở kho bật tự định tuyến, con số «lượt chạy sau một lượt đã đạt» có thể thấp hơn thực tế vì dòng máy ghi cũng bị tính là đã có người xem. Người đọc số có thể thấy ít vi phạm hơn thật.
  Căn cứ: Chỉ làm số đo lệch về phía lạc quan ở một số kho, không mất dữ liệu và không đổi việc nào của người dùng; ghi giới hạn rẻ hơn nhiều so với sửa phép đo.
  file: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
  severity: medium
  Đề xuất: known-limits

- **`--root` trỏ đường dẫn không tồn tại: lệnh đếm in mọi số 0 và thoát 0 thay vì thoát 3**
  Người dùng thấy gì: Gõ nhầm đường dẫn kho thì lệnh vẫn báo toàn số 0 như thể kho sạch, không cảnh báo. Người đọc có thể hiểu nhầm là không có vi phạm nào.
  Căn cứ: Hậu quả nhẹ và người chạy tự phát hiện được khi thấy số hồ sơ bằng 0 rồi chạy lại; không mất dữ liệu.
  file: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
  severity: low
  Đề xuất: known-limits

- **Lệnh đếm so `stage === 'gate2'` phân biệt hoa thường, lệch với bộ đọc sổ của kit — 3 lượt bị đếm là «không có dòng sổ» so với ngưỡng 5**
  Người dùng thấy gì: Một số dòng sổ viết hoa khác kiểu bị bỏ sót nên số lượt vi phạm có thể cao hơn thực tế vài đơn vị. Có thể làm một kho chạm ngưỡng sớm hơn đáng lẽ.
  Căn cứ: Lệch nhỏ, chiều đếm thừa và người đọc từng lượt trước khi kết luận nên không gây việc sai; sửa rẻ nhưng không cần gấp.
  file: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 — assertion âm-tính-một-mình: hai ô «mười lượt 1 đầu» của AC-7 chỉ từng được so với 0, không có đối chứng dương**
  Người dùng thấy gì: Nếu sau này ai đó làm hỏng phần đếm lượt 1 có eval máy đỏ thì bộ kiểm không báo, và con số ngưỡng đọc ở mốc phát hành có thể sai mà không ai biết.
  Căn cứ: Hiện số đúng nên chưa ai bị ảnh hưởng; rủi ro chỉ xuất hiện khi mã đổi về sau, và thêm ca kiểm là việc rẻ có thể làm khi cần.
  file: `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 1 — đo NGUỒN thay vì ĐẦU RA: câu định tuyến thứ ba của AC-4 rút bằng regex từ mã nguồn gate-card.js, không từ một thẻ được dựng**
  Người dùng thấy gì: Nếu thẻ ngừng in dòng dạy người trả lời «nâng phạm vi sửa ngay» thì bộ kiểm vẫn báo xanh. Người ký có thể không còn thấy lời dạy đó trên thẻ.
  Căn cứ: Giới hạn đã được khai thẳng, thẻ hiện vẫn in đúng và chủ kho tự thấy khi đọc thẻ; chỉ rủi ro nếu mã thẻ đổi về sau.
  file: `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
