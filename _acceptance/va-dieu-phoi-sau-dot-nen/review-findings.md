## Trong hợp đồng

- **rut: kiểm khoá đã cấp gần như không bao giờ chạy, và có cửa sổ race nên lệnh báo «đã rút» trong khi khoá vẫn được cấp cho dãy** — `plugins/dispatch/scripts/ghi.mjs:82` · medium · AC: AC-8
  `rutDon` kiểm theo thứ tự: chưa có `xin/<dãy>-<loại>.json` thì trả «không có đơn — không làm gì» và thoát 0, sau đó mới đọc `khoa/<tn>/chu.json`. Nhưng `capPhat` (phat-lich.mjs ~171–177) ghi `chu.json` xong là xoá đơn `xin` ngay. Vì thế ở luồng thật, hễ khoá đã cấp cho dãy thì đơn đã mất, và `rut s4` thoát 0 với «không có đơn» thay vì báo lỗi kèm lời bảo `nha`. Khoá vẫn nằm đó tới khi hết hạn thuê, mà người gọi không được báo gì. Nhánh `throw ... nhả lượt bằng: nha` chỉ chạy được ở ca VD-8, vì ca này tự dựng cả `chu.json` lẫn một đơn mới (test dòng 391–392), một hình dạng bộ phát lịch không bao giờ sinh ra. Ngoài ra có race: `capPhat` đọc mọi đơn vào bộ nhớ ở đầu nhịp (`docThuMucJson`), rồi mới chạy `nhuCau`, `giuMay` và `git rev-parse` trước khi `mkdir` khoá. Nếu `rutDon` chạy trong khoảng đó, nó thấy đơn còn và `chu` chưa có, xoá đơn, ghi sự kiện `rut`, rồi bảo dừng lệnh chờ nền. Bộ phát lịch vẫn cấp khoá theo bản đơn trong bộ nhớ. Kết quả: khoá s4 hoặc merge bị giữ mà không ai chờ nó, các dãy khác bị chặn tới hết hạn thuê. Cách sửa gợi ý: kiểm `chu.phien === day.id` TRƯỚC khi kiểm đơn có tồn tại, và nhắc nhả khoá khi khoá đang ở dãy dù đơn đã mất.
- **Assertion âm-tính-một-mình (hình dạng 4): lần kiểm «0 tệp da-dua mang tin» ở VD-1 luôn rỗng nên luôn xanh, và không có đối chứng dương** — `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs:132` · high · AC: AC-1
  Dòng 132 lọc các tệp `.acceptance-runs/tin/da-dua/*.json` theo điều kiện `JSON.stringify(docJ(...)).includes(nhan)`, với `nhan` là thân tin ('cau-hoi-vd1-N'), rồi dòng 137 assert `deepEqual(tepDaDua, [])`. Bên ghi (tin-dua.mjs:207) chỉ ghi `{ khoa, nhac, co, kiem_luc }`, và `khoa` là `khoaDong(d) = `${d.luc}|${dòng đầu}`` (tin-dua.mjs:130). Dòng đầu là dòng tiêu đề `HỎI <mã> · P1 → G` (tin-doc.mjs:34), còn thân tin `nhan` nằm ở dòng thứ hai. Vì vậy không tệp da-dua nào chứa được `nhan`, và `tepDaDua` luôn là [] dù phiên khác CÓ ghi «đã đưa» hay không. Trên vật cũ, khi phiên khác nhận tin G, tệp da-dua vẫn được ghi nhưng ca này vẫn xanh. Ca không có chiều đỏ. Sau khi phiên giám sát thật nhận tin (dòng 138–142), ca cũng không kiểm rằng tệp da-dua có xuất hiện. Thiếu đối chứng dương này nên không phân biệt được «bắt đúng lỗi» với «lần đo không bao giờ khớp». Vế AC-1 «không tệp da-dua nào mang tin ấy» và câu E1 «0 tệp da-dua mang tin» hiện chưa được đo.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Lối `gop --ngoai-hang` cho giám sát quyền gộp mà bỏ qua bản uỷ quyền và không ghi sự kiện `dung-quyen` (trái ADR 0030)**
  Người dùng thấy gì: Giám sát có thể tự gộp một PR vào nhánh chính ở kho chưa hề uỷ quyền cho nó, và lần gộp đó không hiện trong số đếm lần máy tự dùng quyền hay ở khối chưa duyệt. Người ký có thể không biết máy đã gộp gì.
  Căn cứ: Gộp vào nhánh chính khó đảo và đi ngầm ngoài tầm nhìn của người, nên hậu quả nặng; nhưng chỉ xảy ra khi đợt đã bật cho tự gộp, và sửa là một việc riêng, rõ ràng.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: high
  Đề xuất: new-contract

- **Một số nhánh đỏ của VD-7 và VD-8 chỉ ghim mã thoát, không ghim thông điệp**
  Người dùng thấy gì: Một số ca kiểm tra từ chối có thể vẫn báo xanh dù lệnh bị chặn vì lý do khác với lý do mong đợi. Người dùng không thấy ngay, nhưng lưới kiểm kém tin hơn.
  Căn cứ: Không gây mất dữ liệu hay hành vi sai cho người dùng, chỉ làm lưới kiểm lỏng hơn; ghi lại làm giới hạn đã biết là đủ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Khoá dấu đường tắt `tin/nhanh/` (FNV + hex cwd) chép tay ở hai hook cùng ghi một thư mục**
  Người dùng thấy gì: Nếu sau này một bên đổi cách đặt tên dấu mà bên kia không đổi theo, hai hook sẽ không còn nhận ra nhau và có thể báo trùng. Hiện chưa gây lỗi gì.
  Căn cứ: Chưa có hậu quả với người dùng, chỉ là rủi ro bảo trì về sau; sửa rẻ nhưng không gấp.
  file: `plugins/dispatch/scripts/hook-nhip.mjs`
  severity: low
  Đề xuất: known-limits

- **`rutDon` kiểm khoá rồi mới xoá đơn, không có khoá chung với bộ phát lịch**
  Người dùng thấy gì: Hiếm khi, một lệnh rút đơn đúng lúc hệ thống đang cấp khoá sẽ báo đã rút trong khi khoá vẫn bị giữ, chặn các dãy khác cho đến khi hết hạn.
  Căn cứ: Chỉ xảy ra khi trùng thời điểm, tự hết sau khi hết hạn thuê và không mất dữ liệu; người dùng chờ hoặc thử lại được.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: low
  Đề xuất: known-limits

- **dung_tren → sau ghi mã trần, nhưng bộ lịch giải mã đó mà không xét tệp lộ trình — có thể trỏ nhầm hàng khi hai lộ trình trùng mã**
  Người dùng thấy gì: Khi một đợt gồm hai lộ trình có hàng trùng mã, một hàng có thể chờ nhầm hàng của lộ trình kia, bị giao sớm hoặc bị giữ vô cớ.
  Căn cứ: Chỉ xảy ra với tổ hợp hiếm là hai lộ trình trùng mã trong một đợt, người dùng thấy được qua lịch và chỉnh tay được.
  file: `plugins/dispatch/scripts/goi-dot.mjs`
  severity: low
  Đề xuất: known-limits

- **Fixture VIẾT TAY theo đúng khuôn bên đọc (hình dạng 2): ô đã quyết của VD-6 viết tay `stage: decided`, không đi qua bên ghi thật**
  Người dùng thấy gì: Ô cơ hội đã được chủ kho quyết xây theo đúng luồng mở đợt có thể không được chép sang thư mục làm việc của dãy, nên dãy không thấy ô đó dù thẻ coi nó là đã quyết.
  Căn cứ: Dãy thiếu ô sẽ làm việc thiếu căn cứ và người phải chép tay; lỗi dễ thấy và tự gỡ được, nhưng cần một việc riêng để nối luồng ghi với luồng đọc.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: high
  Đề xuất: new-contract

- **Assertion âm-tính-một-mình (hình dạng 4): các nhánh chặn kq4 và kq5 của VD-7 chỉ ghim mã thoát, không ghim thông điệp**
  Người dùng thấy gì: Hai ca từ chối gộp có thể báo xanh dù lệnh bị chặn vì một lý do khác lý do mong đợi, làm lưới kiểm kém chắc chắn hơn.
  Căn cứ: Chỉ ảnh hưởng độ tin của bộ kiểm, không đổi hành vi người dùng gặp; ghi giới hạn là đủ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình (hình dạng 4): `rut la` ở VD-8 chỉ ghim mã thoát 1**
  Người dùng thấy gì: Ca kiểm từ chối loại lượt lạ không phân biệt được lỗi đúng với một lỗi bất kỳ khác, dù người dùng vẫn thấy lệnh bị từ chối.
  Căn cứ: Hậu quả nhẹ, chỉ làm bộ kiểm lỏng hơn; không ảnh hưởng người dùng.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình (hình dạng 4): VD-9 kiểm «hook im ở kho không đợt» cho Notification và Stop mà không có đối chứng dương**
  Người dùng thấy gì: Không có bằng chứng rằng hai hook thông báo và dừng thật sự chạy khi có đợt, nên việc chúng im ở kho không đợt có thể chỉ vì chúng chưa bao giờ chạy.
  Căn cứ: Hậu quả nhẹ, chỉ làm lưới kiểm kém chắc; người dùng không mất gì và sửa sau không đắt.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
