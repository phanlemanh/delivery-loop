# Review findings — release-3-8-0 (round 2)

## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Lỗi «đo tới HEAD nên đỏ mãi sau thẻ» chỉ được sửa ở nhóm cua-so; dd-giu, goi-doi và ghim-lai vẫn cùng lỗi**
  Người dùng thấy gì: Sau khi bản phát hành này ra, nếu bản phát hành kế chạm vào vài gói nhất định thì phép kiểm của bản này sẽ báo đỏ dù không có gì hỏng. Người làm kit sẽ mất thời gian tra ra là báo động giả.
  Căn cứ: Hậu quả nhẹ: chỉ gây báo đỏ giả ở các bản phát hành sau, không ảnh hưởng người dùng cuối và không mất dữ liệu. Ghi lại để bản sau tránh dẫm lại thì rẻ hơn sửa ngay trong vòng này.
  file: `_acceptance/release-3-8-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Bản sửa giu-nhip đổi vật mà không có test nào giữ thứ tự gắn bộ nghe trước rồi mới khởi lệnh con**
  Người dùng thấy gì: Bản sửa lỗi lệnh dừng giữa chừng không có phép kiểm riêng canh giữ. Sau này nếu ai vô tình đổi lại thứ tự, lỗi cũ có thể quay lại mà không ai biết ngay.
  Căn cứ: Rủi ro thấp: lỗi cũ chỉ hiện khi máy rất tải và chỉ làm một lệnh con bị bỏ lại, người dùng chạy lại được. Chủ kho đã chấp nhận việc sửa trong mốc nên ghi giới hạn là đủ.
  file: `plugins/dispatch/scripts/giu-nhip.mjs`
  severity: low
  Đề xuất: known-limits

- **Mất thẻ thì im lặng quay về HEAD, không ai biết**
  Người dùng thấy gì: Nếu máy nào tải kho về mà thiếu thẻ phát hành, phép kiểm sẽ lặng lẽ báo đỏ mà không nói lý do là thiếu thẻ. Người chạy sẽ khó hiểu vì sao đỏ.
  Căn cứ: Chỉ gặp ở bản tải nông hiếm gặp và người chạy tự khắc phục được bằng cách tải thẻ rồi chạy lại; không ảnh hưởng người dùng cuối, sửa không đáng chi phí.
  file: `_acceptance/release-3-8-0/chay.sh`
  severity: low
  Đề xuất: wont-fix

- **Chú thích đầu tệp còn nói «mọi nhóm đo ở HEAD», sai với nhóm cua-so sau bản sửa**
  Người dùng thấy gì: Lời giải thích đầu tệp kiểm không còn khớp với cách nó chạy thật. Người sau chép làm khuôn có thể hiểu sai một chút.
  Căn cứ: Chỉ là chữ chú thích, không làm sai kết quả nào và không ảnh hưởng người dùng; người đọc kiểm tra lại được ngay nên chấp nhận và ghi vết.
  file: `_acceptance/release-3-8-0/chay.sh`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 5 — lời hứa là cả LỚP «mọi hồ sơ đã ký bị số mới làm cũ», nhưng E7 chỉ đo một danh sách 28 tên chép tay, không rút lại thành viên của lớp**
  Người dùng thấy gì: Phép kiểm chỉ xác nhận 28 hồ sơ đã liệt kê đều còn mới. Nếu có hồ sơ đã ký nào bị sót khỏi danh sách thì nó vẫn có thể cũ mà báo cáo vẫn hiện xanh.
  Căn cứ: Danh sách đã được người chốt đối chiếu lúc ghim và khớp số đếm hiện tại, nên nguy cơ sót thấp lúc này; nếu sót thì người đọc thấy hồ sơ cũ khi kiểm lại, không mất dữ liệu. Nên khai rõ giới hạn thay vì mở việc mới.
  file: `_acceptance/release-3-8-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Đỉnh cửa sổ chỉ được ghim cho nhóm cua-so; ghim-lai, lop-chep, dd-giu, goi-doi vẫn so tới HEAD, nên vẫn còn lối hỏng mà chính bản sửa này nêu tên (r1)**
  Người dùng thấy gì: Ở mốc phát hành kế tiếp, vài phép kiểm của hồ sơ này có thể báo đỏ dù bản phát hành này không có lỗi. Người làm mốc đó sẽ phải ghim lại các hồ sơ theo đúng thứ tự mới hết đỏ.
  Căn cứ: Chỉ gây vướng cho người cắt mốc sau, không ảnh hưởng người dùng kit hôm nay, và có cách đi qua đã dùng thành công trong chính vòng này.
  file: `_acceptance/release-3-8-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Dòng `if (tinNhan) luot.dung(...)` sau chayLuot không bao giờ chạy (r1)**
  Người dùng thấy gì: Có một đoạn mã dự phòng không bao giờ chạy kèm lời giải thích hơi sai về cách lỗi được chặn. Người dùng không thấy khác biệt nào, chỉ người bảo trì sau này có thể hiểu nhầm.
  Căn cứ: Lỗi chỉ nằm ở chú thích và mã thừa, hành vi người dùng vẫn đúng, nên sửa lúc này tốn công hơn nhiều so với hậu quả.
  file: `plugins/dispatch/scripts/giu-nhip.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 5 (tuyên quét LỚP nhưng chỉ có điểm-case): nhóm ghim-lai / E7 kiểm một danh sách đóng viết tay, không rút lại tập 'mọi hồ sơ bị số mới làm cũ' (r1)**
  Người dùng thấy gì: Nếu có một hồ sơ cũ bị bỏ sót khi lập danh sách ghim lại, phép kiểm vẫn báo xanh. Người dùng có thể tưởng mọi bằng chứng đã được làm mới trong khi vẫn còn sót một hồ sơ.
  Căn cứ: Rủi ro là báo xanh nhầm cho một hồ sơ sót, nhưng danh sách đã được đo hai điểm ở S3 và người dùng có thể ghim lại hồ sơ sót ở mốc sau, nên nên ghi là giới hạn đã biết.
  file: `_acceptance/release-3-8-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
