---
slug: luot-cham-khong-xanh-gia
at: 2026-12-20T16:05:00Z
verdict: findings
p0: 1
p1: 4
p2: 0
---

# Phản biện context sạch — luot-cham-khong-xanh-gia

Một tác tử tươi đọc đúng năm tệp (design, contract, evals, sổ quyết định, bài học từ hồ sơ trước), không đọc mã, không
chạy lệnh. Máy định đoạt từng finding ở cột Xử lý; không phản biện lại lần hai.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|-----|----------|----------|---------------|----------|-------|
| P0 | design | Dòng sổ d-20261220T155249Z-6 ghi máy quyết đổi cách dựng node_modules của đường nền ở MỌI kho; câu trích chỉ là luật thứ tự chung, và theo đúng thứ tự ấy lối bật theo lựa chọn đứng trước đổi mặc định. Cùng hình nhẹ hơn ở d-20261220T155249Z-10: câu trích có nhánh «script nếu đã viết» ngược với ca tái hiện [muc-trong-hop-dong-chan-pass#F1] [muc-trong-hop-dong-chan-pass#F2] | Chủ kho đọc d-6 như luật đã chốt nên không được hỏi; sau mốc, kho không dính sự cố trả thời gian sao ở mọi lượt có đường nền, chạm trần 480 giây thì mất tín hiệu đường nền | Dòng sổ thay d-6 thành câu hỏi cho người, khuyến nghị kèm lối khác và giá; d-10 đổi nguồn sang một-lối | human-gate1: d-6 thay bằng Hỏi-2 (dòng sổ mang supersedes, Notes của hợp đồng nêu AC-1, AC-2, AC-9 đổi thế nào ở lối khác); d-10 thay bằng dòng nguồn một-lối, lối chết là L2 không nhận đường dẫn spec |
| P1 | design | Tiền đề «cp -cR thất bại khi máy không clone được» chưa có phép đo; nhánh liên kết của AC-2 chỉ tới được bằng cp giả | Trên Linux hay kho khác ổ, bước sao không thất bại mà sao đầy đủ không trần; nhánh liên kết và nhãn «không so được» không bao giờ chạy ngoài ca kiểm | Đo thật cp -cR khi không clone được; nếu sao đầy đủ thì dò clone bằng phép riêng trước khi sao | fixed: đo 20/12 — cp -c của macOS sao sang ổ HFS+ tạm thoát 0 với bản sao đầy đủ (trang man cũng nói rơi về copyfile). Thiết kế đổi: dò trước (macOS cùng thiết bị; hệ khác cp --reflink=always), không bao giờ sao đầy đủ; AC-1, AC-2, E1, E2 viết lại; giới hạn 2 và 5 ghi số đo |
| P1 | evals | Ba hình artifact mới (dòng mang sang có lượt gốc bằng lượt hiện tại · dòng finding trong hợp đồng mang carried_from_round · dòng sổ tep-la-ho-so) không đi qua bộ đọc thật | Bộ đọc nào giả định mang sang luôn từ lượt nhỏ hơn sẽ chặn báo cáo hay không cho máy thông; thẻ không vẽ mục trong hợp đồng mang sang thì người nhận «chờ người quyết» mà không thấy mục | Hồ sơ của lần thử lại thật qua bộ kiểm bằng chứng, nhãn cạnh gãy và thẻ, so với hồ sơ chấm trọn một lần | fixed: E3 thêm hàng (f) qua recheck-evidence và canhGay so với --no-carry; E6 thêm hàng (e) qua gate-card --extract; E8 thêm hàng bảy. Đọc mã 20/12: không bộ đọc nào trong acceptance-gate so carried_from_round với round |
| P1 | evals | Luật «tệp đổi tính từ commit dòng gốc» không có hàng nó là nguyên nhân duy nhất; khẳng định lý do bằng chuỗi-có-mặt | Người làm chỉ dựng luật nguồn-lần-bị-chặn, E4 và E5 vẫn xanh, lời hứa không có răng; mốc bị dời ở lượt thường vẫn lọt | Hàng mốc bị dời ở lượt thường, hàng lần bị chặn đã mang E từ S1, đối chứng dương cùng fixture | fixed: AC-4 viết lại theo hai ca ấy; E4 ba hàng không qua eval «không chạy được», lý do so bằng đúng chuỗi trong đối tượng kế hoạch; E5 hàng (b) đổi sang mốc bị dời ở lượt thường |
| P1 | evals | E8 hàng (b) tự tay ghi tệp vào chỗ tạm và evidence — fixture đúng khuôn bên đọc, không qua bước chép khung thật | Bước chép thật khác hình dạng thì mọi lượt có ui-check bị gọi tên tệp lạ, phiên dời chính khung bằng chứng | Chạy lượt chấm thật với eval ui-check, bước chép khung thật, rồi so | fixed: E8 hàng sáu chạy lượt chấm thật qua harness, lệnh chép kit sinh chạy nguyên văn bằng bash, kèm đối chứng dương một tệp ghi tay |
