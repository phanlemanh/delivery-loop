# Review findings: luat-mau-luot-cham-cua-day (round 2)

## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Lệnh đếm không kiểm --root: đường dẫn không tồn tại vẫn in mọi số 0 và thoát 0 (r1)**
  Người dùng thấy gì: Nếu người chạy lệnh đếm gõ sai đường dẫn kho, lệnh vẫn báo toàn số 0 như thể kho không có lượt vi phạm nào, và không báo lỗi. Người đọc số có thể tin nhầm là mọi thứ đều ổn.
  Căn cứ: Hậu quả nhẹ vì dòng kết quả vẫn ghi số hồ sơ là 0 nên người tinh ý nhận ra, chạy lại là xong, và việc này nằm ngoài những gì hợp đồng đã hứa.
  file: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
  severity: low
  Đề xuất: known-limits

- **Lệnh đếm gõ lại tập loại eval máy thay vì rút từ nguồn một chỗ của kit (r1)**
  Người dùng thấy gì: Nếu sau này kit thêm một loại kiểm tra chạy bằng máy, số liệu của lệnh đếm sẽ lặng lẽ tính theo danh sách cũ và đọc lệch. Hiện chưa có sai lệch nào xảy ra.
  Căn cứ: Chỉ lệch khi kit đổi danh sách loại kiểm tra, việc hiếm và có dấu hiệu rõ ở chỗ khác, còn lệnh này chỉ là công cụ đo của hồ sơ chứ không đến tay người dùng.
  file: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
  severity: low
  Đề xuất: known-limits

- **Ô «không có dòng sổ ở giữa» nhận MỌI dòng `stage: gate2`, kể cả dòng máy tự định tuyến «ghi Known limits» — số không còn là trần trên của hành vi điều 2 cấm (r1)**
  Người dùng thấy gì: Ở kho bật tự định tuyến, con số «lượt chạy sau một lượt đã đạt» có thể thấp hơn thực tế vì dòng máy ghi cũng bị tính là đã có người xem. Người đọc số có thể thấy ít vi phạm hơn thật.
  Căn cứ: Chỉ làm số đo lệch về phía lạc quan ở một số kho, không mất dữ liệu và không đổi việc nào của người dùng; ghi giới hạn rẻ hơn nhiều so với sửa phép đo.
  file: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
  severity: medium
  Đề xuất: known-limits

- **`--root` trỏ đường dẫn không tồn tại: lệnh đếm in mọi số 0 và thoát 0 thay vì thoát 3 (r1)**
  Người dùng thấy gì: Gõ nhầm đường dẫn kho thì lệnh vẫn báo toàn số 0 như thể kho sạch, không cảnh báo. Người đọc có thể hiểu nhầm là không có vi phạm nào.
  Căn cứ: Hậu quả nhẹ và người chạy tự phát hiện được khi thấy số hồ sơ bằng 0 rồi chạy lại; không mất dữ liệu.
  file: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
  severity: low
  Đề xuất: known-limits

- **Lệnh đếm so `stage === 'gate2'` phân biệt hoa thường, lệch với bộ đọc sổ của kit — 3 lượt bị đếm là «không có dòng sổ» so với ngưỡng 5 (r1)**
  Người dùng thấy gì: Một số dòng sổ viết hoa khác kiểu bị bỏ sót nên số lượt vi phạm có thể cao hơn thực tế vài đơn vị. Có thể làm một kho chạm ngưỡng sớm hơn đáng lẽ.
  Căn cứ: Lệch nhỏ, chiều đếm thừa và người đọc từng lượt trước khi kết luận nên không gây việc sai; sửa rẻ nhưng không cần gấp.
  file: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 — assertion âm-tính-một-mình: hai ô «mười lượt 1 đầu» của AC-7 chỉ từng được so với 0, không có đối chứng dương (r1)**
  Người dùng thấy gì: Nếu sau này ai đó làm hỏng phần đếm lượt 1 có eval máy đỏ thì bộ kiểm không báo, và con số ngưỡng đọc ở mốc phát hành có thể sai mà không ai biết.
  Căn cứ: Hiện số đúng nên chưa ai bị ảnh hưởng; rủi ro chỉ xuất hiện khi mã đổi về sau, và thêm ca kiểm là việc rẻ có thể làm khi cần.
  file: `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 1 — đo NGUỒN thay vì ĐẦU RA: câu định tuyến thứ ba của AC-4 rút bằng regex từ mã nguồn gate-card.js, không từ một thẻ được dựng (r1)**
  Người dùng thấy gì: Nếu thẻ ngừng in dòng dạy người trả lời «nâng phạm vi sửa ngay» thì bộ kiểm vẫn báo xanh. Người ký có thể không còn thấy lời dạy đó trên thẻ.
  Căn cứ: Giới hạn đã được khai thẳng, thẻ hiện vẫn in đúng và chủ kho tự thấy khi đọc thẻ; chỉ rủi ro nếu mã thẻ đổi về sau.
  file: `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
