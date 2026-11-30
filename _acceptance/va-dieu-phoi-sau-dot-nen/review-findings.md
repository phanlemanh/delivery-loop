# Review findings: va-dieu-phoi-sau-dot-nen (round 2)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **rut xét khoá theo phiên mà không theo loại: `rut ghim-lai` khi đang giữ s4 cho lượt s4 giờ bảo nhả lượt đang chạy**
  Người dùng thấy gì: Khi một dãy đang chạy lượt s4 mà người dùng rút đơn ghim-lai, hệ thống báo sai là có khoá cần nhả. Nếu làm theo lời khuyên thì lượt s4 đang chạy bị nhả mất.
  Căn cứ: Chỉ xảy ra ở tổ hợp hiếm và người dùng phải làm theo lời khuyên sai mới mất lượt; lượt mất xin lại được, không mất dữ liệu, và sửa sau vẫn rẻ.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **Đọc lại khoá sau khi xoá chỉ thu hẹp khe tranh chấp chứ không đóng được, mà chú thích ghi như đã đóng**
  Người dùng thấy gì: Hiếm khi, lệnh rút báo đã rút thành công đúng lúc hệ thống cấp khoá cho đơn đó. Khoá bị giữ không ai dùng cho tới khi hết hạn thuê.
  Căn cứ: Cửa sổ xảy ra rất hẹp, hậu quả chỉ là khoá treo tạm rồi tự hết hạn, không mất dữ liệu; đóng hẳn đòi đổi cách cấp khoá nên đắt hơn hậu quả.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **Nhánh mới «vừa được cấp trong lúc rút» không có ca nào chạy chiều đỏ**
  Người dùng thấy gì: Một nhánh bảo vệ phụ của lệnh rút chưa có phép thử riêng, nên nếu ai gỡ nhầm nó thì bộ kiểm vẫn xanh. Người dùng không thấy ngay, chỉ có rủi ro sau này.
  Căn cứ: Không ảnh hưởng người dùng hiện tại, chỉ làm giảm độ tin của bộ kiểm; thêm phép thử sau rẻ và không gấp.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **rut: đọc lại khoá sau khi xoá đơn chỉ thu hẹp khe tranh chấp với bộ phát lịch, không đóng được nó — vẫn có thể báo «đã rút» trong khi khoá sắp được cấp và treo tới hết hạn thuê**
  Người dùng thấy gì: Hiếm khi, lệnh rút báo thành công trong khi hệ thống vẫn cấp khoá cho đơn vừa rút. Khoá treo cho tới khi hết hạn thuê.
  Căn cứ: Hậu quả chỉ là khoá treo tạm rồi tự hết, không mất dữ liệu, xác suất thấp; sửa đúng tầng đòi đổi bên cấp khoá nên đắt.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **VD-8: ca loại lạ «rut la» chỉ kiểm mã thoát 1, không ghim thông điệp (assertion âm tính đứng một mình)**
  Người dùng thấy gì: Phép thử cho loại lượt lạ chỉ kiểm lệnh báo lỗi mà không kiểm đúng lý do, nên có thể xanh dù lệnh gãy vì chuyện khác. Người dùng không thấy ảnh hưởng trực tiếp.
  Căn cứ: Chỉ làm bộ kiểm kém nhạy ở một ca phụ; không gây mất mát cho người dùng và thêm kiểm thông điệp sau rất rẻ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 (fixture VIẾT TAY đúng khuôn bên đọc): VD-8 tự ghi chu.json để giả «khoá đã cấp», không cho bộ phát lịch thật cấp**
  Người dùng thấy gì: Phép thử giả lập khoá đã cấp bằng tệp viết tay, nên nếu bộ cấp khoá thật đổi định dạng thì phép thử vẫn xanh còn lệnh rút thật có thể sai. Người dùng chỉ thấy khi định dạng đó đổi.
  Căn cứ: Rủi ro chỉ xuất hiện khi có thay đổi sau này ở bên cấp khoá; hiện chưa gây hại và dựng lại ca bằng nhịp thật là việc sửa vừa phải, làm sau được.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Lối `gop --ngoai-hang` cho giám sát quyền gộp mà bỏ qua bản uỷ quyền và không ghi sự kiện `dung-quyen` (trái ADR 0030) (r1)**
  Người dùng thấy gì: Giám sát có thể tự gộp một PR vào nhánh chính ở kho chưa hề uỷ quyền cho nó, và lần gộp đó không hiện trong số đếm lần máy tự dùng quyền hay ở khối chưa duyệt. Người ký có thể không biết máy đã gộp gì.
  Căn cứ: Gộp vào nhánh chính khó đảo và đi ngầm ngoài tầm nhìn của người, nên hậu quả nặng; nhưng chỉ xảy ra khi đợt đã bật cho tự gộp, và sửa là một việc riêng, rõ ràng.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: high
  Đề xuất: new-contract

- **Một số nhánh đỏ của VD-7 và VD-8 chỉ ghim mã thoát, không ghim thông điệp (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một số ca kiểm tra từ chối có thể vẫn báo xanh dù lệnh bị chặn vì lý do khác với lý do mong đợi. Người dùng không thấy ngay, nhưng lưới kiểm kém tin hơn.
  Căn cứ: Không gây mất dữ liệu hay hành vi sai cho người dùng, chỉ làm lưới kiểm lỏng hơn; ghi lại làm giới hạn đã biết là đủ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Khoá dấu đường tắt `tin/nhanh/` (FNV + hex cwd) chép tay ở hai hook cùng ghi một thư mục (r1)**
  Người dùng thấy gì: Nếu sau này một bên đổi cách đặt tên dấu mà bên kia không đổi theo, hai hook sẽ không còn nhận ra nhau và có thể báo trùng. Hiện chưa gây lỗi gì.
  Căn cứ: Chưa có hậu quả với người dùng, chỉ là rủi ro bảo trì về sau; sửa rẻ nhưng không gấp.
  file: `plugins/dispatch/scripts/hook-nhip.mjs`
  severity: low
  Đề xuất: known-limits

- **`rutDon` kiểm khoá rồi mới xoá đơn, không có khoá chung với bộ phát lịch (r1 · tệp đã đổi)**
  Người dùng thấy gì: Hiếm khi, một lệnh rút đơn đúng lúc hệ thống đang cấp khoá sẽ báo đã rút trong khi khoá vẫn bị giữ, chặn các dãy khác cho đến khi hết hạn.
  Căn cứ: Chỉ xảy ra khi trùng thời điểm, tự hết sau khi hết hạn thuê và không mất dữ liệu; người dùng chờ hoặc thử lại được.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: low
  Đề xuất: known-limits

- **dung_tren → sau ghi mã trần, nhưng bộ lịch giải mã đó mà không xét tệp lộ trình — có thể trỏ nhầm hàng khi hai lộ trình trùng mã (r1)**
  Người dùng thấy gì: Khi một đợt gồm hai lộ trình có hàng trùng mã, một hàng có thể chờ nhầm hàng của lộ trình kia, bị giao sớm hoặc bị giữ vô cớ.
  Căn cứ: Chỉ xảy ra với tổ hợp hiếm là hai lộ trình trùng mã trong một đợt, người dùng thấy được qua lịch và chỉnh tay được.
  file: `plugins/dispatch/scripts/goi-dot.mjs`
  severity: low
  Đề xuất: known-limits

- **Fixture VIẾT TAY theo đúng khuôn bên đọc (hình dạng 2): ô đã quyết của VD-6 viết tay `stage: decided`, không đi qua bên ghi thật (r1 · tệp đã đổi)**
  Người dùng thấy gì: Ô cơ hội đã được chủ kho quyết xây theo đúng luồng mở đợt có thể không được chép sang thư mục làm việc của dãy, nên dãy không thấy ô đó dù thẻ coi nó là đã quyết.
  Căn cứ: Dãy thiếu ô sẽ làm việc thiếu căn cứ và người phải chép tay; lỗi dễ thấy và tự gỡ được, nhưng cần một việc riêng để nối luồng ghi với luồng đọc.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: high
  Đề xuất: new-contract

- **Assertion âm-tính-một-mình (hình dạng 4): các nhánh chặn kq4 và kq5 của VD-7 chỉ ghim mã thoát, không ghim thông điệp (r1 · tệp đã đổi)**
  Người dùng thấy gì: Hai ca từ chối gộp có thể báo xanh dù lệnh bị chặn vì một lý do khác lý do mong đợi, làm lưới kiểm kém chắc chắn hơn.
  Căn cứ: Chỉ ảnh hưởng độ tin của bộ kiểm, không đổi hành vi người dùng gặp; ghi giới hạn là đủ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình (hình dạng 4): `rut la` ở VD-8 chỉ ghim mã thoát 1 (r1 · tệp đã đổi)**
  Người dùng thấy gì: Ca kiểm từ chối loại lượt lạ không phân biệt được lỗi đúng với một lỗi bất kỳ khác, dù người dùng vẫn thấy lệnh bị từ chối.
  Căn cứ: Hậu quả nhẹ, chỉ làm bộ kiểm lỏng hơn; không ảnh hưởng người dùng.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình (hình dạng 4): VD-9 kiểm «hook im ở kho không đợt» cho Notification và Stop mà không có đối chứng dương (r1 · tệp đã đổi)**
  Người dùng thấy gì: Không có bằng chứng rằng hai hook thông báo và dừng thật sự chạy khi có đợt, nên việc chúng im ở kho không đợt có thể chỉ vì chúng chưa bao giờ chạy.
  Căn cứ: Hậu quả nhẹ, chỉ làm lưới kiểm kém chắc; người dùng không mất gì và sửa sau không đắt.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
