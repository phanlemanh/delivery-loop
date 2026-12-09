# Review findings: lenh-gop-di-tron-duong (round 3)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Sau khi máy phụ hỏng, việc chờ khoá chính của may-phu.mjs không được tiep-tuc nhận ra là lệnh chờ còn sống, nên giám sát báo động oan**
  Người dùng thấy gì: Khi máy phụ hỏng và việc chạy chuyển về máy chính, hệ thống giám sát có thể tưởng thợ đã bỏ chờ và nhắn thợ làm lại, ngược với hướng dẫn. Thợ làm theo thì đơn xin mới ghi đè đơn cũ và mất cờ không-chạy-máy-phụ.
  Căn cứ: Gây báo động oan và có thể làm thợ mất một cờ cấu hình, nhưng không mất dữ liệu và chỉ xảy ra khi máy phụ hỏng; sửa cần chạm hai chỗ nên đáng làm thành việc riêng.
  file: `plugins/dispatch/scripts/may-phu.mjs`
  severity: medium
  Đề xuất: new-contract

- **Ca đo mới của máy chấm phụ kết luận từ kết quả âm mà không có đối chứng dương cùng ca hoặc không ghim thông điệp**
  Người dùng thấy gì: Vài bài kiểm tra của máy chấm phụ có thể báo xanh dù tính năng không thật sự chạy đúng, nên người đọc có thể tin nhầm là đã được kiểm.
  Căn cứ: Chỉ làm giảm độ tin của bài kiểm tra chứ không làm hỏng tính năng cho người dùng; ghi lại là đủ, sửa sau rẻ.
  file: `tests/dieu-phoi/loi/may-phu.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Khoá mới suc_khoe.ap_luc_can_so_do không được kiểm kiểu ở kiemCauHinh, đợt khai sai kiểu thì khoá tắt mà không báo**
  Người dùng thấy gì: Nếu người cấu hình đợt gõ sai kiểu giá trị cho cờ áp lực, hệ thống nhận mà không báo lỗi và cờ đó im lặng không có tác dụng.
  Căn cứ: Hậu quả nhẹ, chỉ xảy ra khi gõ sai cấu hình và người dùng tự sửa được; sửa rất rẻ nhưng không thuộc hợp đồng này.
  file: `plugins/dispatch/scripts/hinh-dang.mjs`
  severity: low
  Đề xuất: known-limits

- **Gỡ may_phu khỏi cấu hình giữa đợt (cách đảo đã khai «xoá khoá») thì khoá máy phụ ~/.claude/dieu-phoi/may/phu-<tên> không bao giờ được nhả**
  Người dùng thấy gì: Nếu gỡ khai báo máy phụ giữa đợt, các đợt khác trên máy chính bị chặn khỏi máy phụ đó cho tới khi đợt hiện tại đóng.
  Căn cứ: Chỉ gây chờ tạm thời và chỉ khi gỡ cấu hình giữa chừng; hết khi đợt đóng, không mất dữ liệu.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: low
  Đề xuất: known-limits

- **When the secondary machine fails, the requeued request drops mo_merge, uoc_phut and moc, so the repin loses its priority**
  Người dùng thấy gì: Khi máy phụ hỏng, đơn ghim lại được xếp hàng lại nhưng mất mức ưu tiên, nên có thể đứng sau việc khác trong lúc hàng gộp đang chờ.
  Căn cứ: Làm chậm hàng gộp khi máy phụ hỏng, không mất dữ liệu; đáng sửa trong một việc riêng về máy chấm phụ.
  file: `plugins/dispatch/scripts/may-phu.mjs`
  severity: medium
  Đề xuất: new-contract

- **An apply-back failure is recorded as hạ tầng, then overwritten by the routine `nha`; the worker only sees exit 1, as if the evals were red**
  Người dùng thấy gì: Nếu kết quả chạy trên máy phụ không áp được về thư mục làm việc, thợ chỉ thấy báo lỗi như thể bài kiểm đỏ, và sổ đo ghi sai loại lỗi. Kết quả xanh từ máy phụ có thể bị mất lặng lẽ.
  Căn cứ: Có thể làm mất một kết quả đã chạy xong và ghi sai nguyên nhân khiến người đọc đi sửa sai chỗ; chạy lại được nên không mất vĩnh viễn, nhưng đáng sửa.
  file: `plugins/dispatch/scripts/may-phu.mjs`
  severity: medium
  Đề xuất: new-contract

- **Repins on the secondary machine read a stale main-branch ref, so the red-on-base check can diverge from the main machine**
  Người dùng thấy gì: Việc ghim lại chạy trên máy phụ có thể ra kết quả đỏ trong khi cùng mã chạy trên máy chính ra xanh, vì máy phụ nhìn nhánh chính cũ.
  Căn cứ: Gây kết quả khác nhau giữa hai máy và khiến người mất thời gian tìm lý do; thử lại trên máy chính gỡ được, sửa cần thiết kế riêng.
  file: `plugins/dispatch/scripts/may-phu.mjs`
  severity: medium
  Đề xuất: new-contract

- **rang/chay.sh treats a skipped CD-7 as green, so E7 passes without running**
  Người dùng thấy gì: Một ca kiểm có thể bị bỏ qua mà vẫn báo xanh, nên người đọc tưởng phép so sánh đã chạy trong khi chưa chạy, nhất là trên bản tải nông.
  Căn cứ: Chỉ xảy ra ở bản tải thiếu lịch sử, còn CI đầy đủ vẫn chạy thật; hậu quả là tin nhầm nhẹ, sửa rẻ.
  file: `_acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh`
  severity: low
  Đề xuất: known-limits

- **Lists of locks outside the changed area omit the new khoa/phu, so the handover and the rate-limit hook do not see a heavy run on the secondary machine**
  Người dùng thấy gì: Khi thợ đang ghim lại trên máy phụ mà hết hạn mức hoặc bàn giao, hệ thống không thấy lượt chạy nặng đó, nên có thể lưu tạm mã giữa lúc kết quả sắp áp về.
  Căn cứ: Có thể làm lẫn thư mục làm việc trong tình huống hiếm (hết hạn mức đúng lúc ghim trên máy phụ), thợ chạy lại được; cần sửa cùng đợt với máy phụ.
  file: `plugins/dispatch/scripts/ban-giao.mjs`
  severity: low
  Đề xuất: new-contract

- **Hình dạng 4 (âm-tính-một-mình / không phân biệt «đã chạy» với «chưa chạy»): rang/chay.sh đếm ca CD-7 bị SKIP là «ok» và in «1 ca xanh», thoát 0**
  Người dùng thấy gì: Một ca kiểm bị bỏ qua vẫn được đếm là xanh, nên bằng chứng không chứng minh được phép so sánh đã chạy thật.
  Căn cứ: Chỉ gây tin nhầm nhẹ ở bản tải nông, CI đầy đủ không bị; sửa rẻ nhưng thuộc hồ sơ khác.
  file: `_acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình): MP-11 kết luận «bị chặn» chỉ từ mã 2, không ghim thông điệp, ở hai nhánh chặn**
  Người dùng thấy gì: Hai bài kiểm về việc chặn khoá máy phụ không phân biệt được lý do chặn, nên có thể báo xanh vì một lý do khác lý do định kiểm.
  Căn cứ: Chỉ giảm độ tin của bài kiểm chứ không ảnh hưởng người dùng cuối; ghi lại là đủ.
  file: `tests/dieu-phoi/loi/may-phu.test.mjs`
  severity: low
  Đề xuất: known-limits

- **`xin ghim-lai` chặn cả hồ sơ đã gộp, trong khi bộ phát lịch và luật mẫu đều miễn ca này (r2 · tệp đã đổi)**
  Người dùng thấy gì: Khi chế độ chỉ ghim lại đầu hàng gộp đang bật, một dãy vừa gộp xong hồ sơ muốn ghim lại hồ sơ đó sẽ bị từ chối, dù tài liệu hứa là cho qua. Người dùng phải đi đường vòng bằng tay.
  Căn cứ: Chỉ chạm một chế độ tuỳ chọn, hậu quả là bị từ chối và người dùng thử lại hoặc đi đường khác được, không mất dữ liệu.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **vung-phu-kho.cjs ra xanh suông khi `--slug` sai hay thiếu giá trị, và coi `--base` hỏng là «mọi mục đều mới» (r2)**
  Người dùng thấy gì: Gõ sai tên hồ sơ hoặc truyền mốc so sánh hỏng, lệnh kiểm có thể báo đạt dù chưa kiểm gì, hoặc báo lỗi với lý do sai. Người đọc kết quả có thể tin nhầm là đã được kiểm.
  Căn cứ: Là công cụ phụ khi gõ sai tham số, người dùng chạy lại là thấy, ít khi gây hại thật và không mất dữ liệu.
  file: `plugins/acceptance-gate/scripts/vung-phu-kho.cjs`
  severity: low
  Đề xuất: known-limits

- **ve-sinh-ghim.mjs không bắt lỗi git ở bước dọn, nên lỗi hạ tầng ra mã 1 trùng nghĩa «lệnh đỏ còn đỏ» (r2)**
  Người dùng thấy gì: Khi thư mục không phải kho git hoặc git lỗi lúc dọn, lệnh báo lỗi giống hệt trường hợp vật còn đỏ. Phiên thợ có thể đi sửa sai chỗ.
  Căn cứ: Chỉ xảy ra khi môi trường hỏng, nhầm hướng sửa tốn thời gian nhưng không mất dữ liệu và chạy lại được.
  file: `plugins/dispatch/scripts/ve-sinh-ghim.mjs`
  severity: low
  Đề xuất: known-limits

- **ve-sinh-ghim ghi đè và làm mất bản .env* đã cất khi chỗ cũ đã có tệp mới (r2)**
  Người dùng thấy gì: Nếu lượt trước bị ngắt giữa chừng rồi có tệp cấu hình mới ở chỗ cũ, bản cất cũ bị xoá âm thầm dù lệnh báo là giữ. Tệp này thường chứa bí mật nên không lấy lại được.
  Căn cứ: Mất dữ liệu trong im lặng và không khôi phục được, nhưng chỉ xảy ra khi lượt trước bị giết giữa chừng và có tệp mới trùng chỗ, nên hiếm. Nên sửa trong một việc riêng.
  file: `plugins/dispatch/scripts/ve-sinh-ghim.mjs`
  severity: medium
  Đề xuất: new-contract

- **`xin ghim-lai` từ chối cả đơn ghim hồ sơ đã gộp, trái với ngoại lệ của bộ phát lịch và tài liệu (r2 · tệp đã đổi)**
  Người dùng thấy gì: Dãy vừa gộp xong muốn ghim lại hồ sơ đã gộp sẽ bị bảo xin quyền gộp trước, dù không cần. Người dùng phải lách bằng tay.
  Căn cứ: Chỉ gây vướng ở một chế độ tuỳ chọn, thử lại hoặc đi đường khác được, không mất dữ liệu.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc): VS-4/VS-5/VS-6 tự dựng dòng `repin-do` của run-log thay vì để repin-lane.mjs --write ghi (r2)**
  Người dùng thấy gì: Bài kiểm tra tự dựng dữ liệu sổ nên nếu khuôn sổ thật đổi thì bài kiểm tra vẫn xanh trong khi tính năng đã hỏng. Người dùng có thể nhận một lần báo đạt không đáng tin.
  Căn cứ: Là điểm yếu của bài kiểm tra, chỉ lộ khi khuôn sổ đổi sau này, không ảnh hưởng người dùng hôm nay.
  file: `tests/dieu-phoi/loi/ve-sinh-ghim.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (chiều đỏ không phân biệt bắt-đúng-lỗi với lệnh ném): AC-6-do và AC-5-do cau-cu cùng lớp với AC-1-do/AC-2-do đã ghi sổ (r2)**
  Người dùng thấy gì: Hai bài kiểm tra lỗi có thể báo đỏ vì một lỗi khác với lỗi định bắt, nên khó biết đúng chỗ hỏng. Tính năng gộp vẫn chạy đúng cho người dùng.
  Căn cứ: Chỉ làm bài kiểm tra kém chính xác khi chẩn đoán, người dùng không gặp lỗi và sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
  severity: low
  Đề xuất: known-limits

- **README của dispatch vẫn ghi lệnh gộp «chặn PR nháp», sai với hành vi mới (tự chuyển sẵn sàng PR nháp máy mở khi hồ sơ đã thông) (r1 · tệp đã đổi)**
  Người dùng thấy gì: Tài liệu vận hành vẫn nói lệnh gộp chặn mọi PR nháp, nên người đọc có thể tưởng lệnh không tự chuyển sẵn sàng và làm tay thừa, hoặc không biết lối ngoài hàng nay đòi bản uỷ quyền.
  Căn cứ: Chỉ gây hiểu lầm khi đọc tài liệu, không làm mất hay sai dữ liệu, người dùng thử lệnh là thấy hành vi thật, và sửa chữ rất rẻ.
  file: `plugins/dispatch/README.md`
  severity: low
  Đề xuất: known-limits

- **lenhKeMayThong coi «có đợt trong kho» là «trong đợt»: in lệnh của dãy mà lệnh ấy sẽ ném lỗi (r1)**
  Người dùng thấy gì: Khi kho có đợt đang chạy nhưng người gõ lệnh đứng ngoài dãy hoặc đợt không cho tự gộp, câu từ chối chỉ một lệnh mà lệnh ấy sẽ báo lỗi, nên người phải tự đoán lối gộp đúng.
  Căn cứ: Chỉ gặp ở tình huống biên, người dùng không mất dữ liệu và tự gộp tay được sau một lần thử, còn sửa cần phân biệt thêm trạng thái đợt.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc): gh giả trả sẵn tên sự kiện dòng thời gian mỗi dòng một tên, bỏ qua đối số --paginate và --jq của lời gọi (r1)**
  Người dùng thấy gì: Nếu lời gọi lấy lịch sử PR bị sai cách, công cụ có thể không thấy việc người đã chuyển PR về nháp và tự chuyển sẵn sàng một PR người đang giữ, mà bộ kiểm thử vẫn báo xanh.
  Căn cứ: Hậu quả nhẹ và chỉ xảy ra với PR có lịch sử dài; người dùng còn thấy và đảo được việc chuyển trạng thái PR, còn sửa bộ đo thì để vòng sau.
  file: `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (chiều đỏ không phân biệt bắt-đúng-lỗi với hỏng-đường): điều kiện đỏ của AC-1-do và AC-2-do cũng nổ khi bản tiêm không gộp hoặc ném lỗi (r1)**
  Người dùng thấy gì: Khi kiểm thử cố ý phá lệnh, nó có thể báo đỏ vì lệnh hỏng chứ không phải vì đúng lỗi thiếu ghi sổ dùng quyền, nên người đọc khó biết bộ kiểm có thật bắt đúng lỗi không.
  Căn cứ: Không ảnh hưởng người dùng cuối, chỉ làm bằng chứng kiểm thử kém sắc; khai thành giới hạn là đủ và sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
  severity: low
  Đề xuất: known-limits

⚠ Cụm ngoài vùng phủ: 4/11 lỗi rơi vào file không bộ đo nào phủ (tests/dieu-phoi/loi/may-phu.test.mjs, _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh) — dừng và quyết: mở rộng hợp đồng hay rút phạm vi.
