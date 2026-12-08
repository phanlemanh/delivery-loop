## Trong hợp đồng

- **Mốc so ngưỡng swap-in ngược chiều giữa biBacApLuc (<=) và dieuKienDuoiTai (>=)** — `plugins/dispatch/scripts/suc-khoe.mjs:74` · low · AC: AC-6
  biBacApLuc bác cờ áp lực khi `tocDoSwapinMbPhut <= swapin_mb_phut`. Cũng trong dieuKienDuoiTai, nhánh swap-in lại gắn nhãn dưới tải khi `tocDoSwapinMbPhut >= swapin_mb_phut`. Khi đợt khai swapin_mb_phut và tốc độ đo được đúng bằng ngưỡng, cùng một nhịp cho ra hai kết luận trái nhau. danhGiaSucKhoe bác cờ, nên giamTai=false và s4 được cấp. dieuKienDuoiTai lại ghi duoi_tai «swapin N MB/phút» cho lượt đang chạy. Hợp đồng định nghĩa «không vượt» là <=, còn nhánh dưới tải có sẵn dùng >=. Hai phép so cần cùng một biên. CD-5(e/e') chỉ thử 6 và 3 MB/phút với ngưỡng 5, nên không chạm tới giá trị đúng bằng ngưỡng.
- **Ở đúng ngưỡng swap-in, phép bác cờ áp lực và nhãn dưới tải cho hai kết luận ngược nhau** — `plugins/dispatch/scripts/suc-khoe.mjs:74` · low · AC: AC-6
  biBacApLuc bác cờ áp lực khi `tocDoSwapinMbPhut <= swapin_mb_phut` (dùng <=). dieuKienDuoiTai lại coi `tocDoSwapinMbPhut >= n.swapin_mb_phut` là dưới tải (dùng >=). Khi đợt khai `swapin_mb_phut` (ví dụ 5) và tốc độ đo được đúng bằng 5, cùng một nhịp cho hai kết luận ngược nhau. danhGiaSucKhoe bác cờ, nên giamTai = false và lượt s4 hay duong-nen vẫn được cấp. Sau đó capNhatLuot gọi dieuKienDuoiTai: vế áp lực bị bỏ qua vì đã bác, nhưng vế swap-in trả «swapin 5.0 MB/phút». Kết quả là chính lượt vừa được cấp nhờ phép bác lại bị gắn duoi_tai sau duoi_tai_phut. Điều này trái lời hứa của AC-6 (cờ bị bác thì không gắn nhãn dưới tải). Muốn nhất quán thì phép bác phải dùng `<` ("không chạm ngưỡng"), hoặc vế swap-in của dieuKienDuoiTai phải dùng `>`. Ca này chỉ xảy ra khi tốc độ bằng đúng ngưỡng, nên ngoài đời hiếm. CD-5 và CD-6 không phủ biên này: (e) dùng 6, (e') dùng 3.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Câu «can-nguoi không có tệp trả lời» trái với đường trả lời đang có: giám sát trả lời bằng XONG, máy ghi tra-loi/<mã>.json**
  Người dùng thấy gì: Khi chủ kho trả lời một yêu cầu cần-người qua giám sát, thợ đã được dặn không đọc tệp trả lời nên có thể không bao giờ nhận được câu trả lời và đứng chờ vô ích.
  Căn cứ: Hậu quả vừa phải: dãy có thể kẹt chờ mà không biết đã được trả lời, nhưng không mất dữ liệu và chủ kho nhắc lại hoặc mở lại phiên là gỡ được; sửa đòi hỏi quyết lại cách trả lời nên cần một vòng riêng.
  file: `plugins/dispatch/scripts/yeu-cau.mjs`
  severity: medium
  Đề xuất: new-contract

- **Khoá cấu hình mới suc_khoe.ap_luc_can_so_do không được kiemCauHinh kiểm, khác mẫu của mọi khoá suc_khoe khác**
  Người dùng thấy gì: Nếu chủ kho gõ nhầm giá trị của khoá bật chế độ bác cờ áp lực (ví dụ viết chữ thay vì true), tính năng tắt im lặng và không có thông báo nào cho biết.
  Căn cứ: Hậu quả nhẹ: chỉ là tính năng không bật, hành vi quay về như cũ, không mất dữ liệu; chủ kho tự sửa dòng cấu hình là xong và hợp đồng đã khai giới hạn này.
  file: `plugins/dispatch/scripts/suc-khoe.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
