---
slug: don-thu-muc-tam-cua-bo-test
at: 2026-12-22T10:01:23Z
verdict: findings
p0: 0
p1: 4
p2: 1
---

# Gap-probe: don-thu-muc-tam-cua-bo-test

Một tác tử context sạch đọc năm tệp (bản thiết kế, hợp đồng, bộ đo, sổ, bài học từ việc trước), không đọc mã. Lượt này chạy SAU khi mã
đã viết, vì hồ sơ được dựng cùng bản vá. Sửa xong không phản biện lại.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P1 | evals + contract | Không eval nào chạy trọn bộ kiểm; mục Đường đo đòi 0 mục mới mà không AC nào mang câu ấy | Một ca so đường dẫn tạm hoặc tự dựng env không có TMPDIR vẫn để rác, trong khi E1–E4 xanh | Chạy trọn bộ kiểm trên macOS, chụp cả hai thư mục tạm | deferred: lượt chạy trọn bộ chiếm máy chấm nên là Đường đo làm một lần khi khoá chấm rảnh, không phải eval chạy lại mỗi lượt chấm; Đường đo nay nói rõ chụp cả hai thư mục và cách loại mục của phiên khác. CI chạy trọn bộ kiểm trên đúng commit |
| P1 | evals (E2) + AC-2 | Phép đo mktemp của bash có thể mù | bin-tam không đứng đầu PATH, rác rơi về thư mục tạm mặc định mà TMT-2 vẫn PASS | Đòi đường dẫn vừa tạo nằm trong gốc; chiều đỏ gỡ bin-tam khỏi PATH | fixed: đúng là mù — lượt con thừa hưởng bin-tam của chính bài gác. Bài gác nay bỏ bin-tam của mình khỏi PATH và có chiều đỏ «TMT-2-do mktemp» |
| P1 | contract (Coverage) | Hai cửa chạy kê ở trục B không có AC nhận: node --test và bản sao ngoài cây | Bản sao tệp ca chết vì thiếu mô-đun trước khi tới phép đo | Thêm hai cửa vào AC-2 hoặc khai ngoài phạm vi | fixed: AC-2 nêu cửa node --test (TMT-6 vốn chạy cửa này); bản sao ngoài cây ra Out of scope kèm luật chép kèm mô-đun. Quét cả lớp: năm tệp ca đã được sửa; so-man.test.mjs được miễn dòng nạp vì hồ sơ đã ký dac-ta-ux-doc-so-man chép riêng nó, và TMT-6 chạy thật tệp ấy; kịch bản của t3-can-ho-so-arm đỏ sẵn trên nền từ trước nên để nguyên |
| P1 | evals (E1, E3, E4) | expected chỉ đòi mã ca PASS, không ghim ma trận và chiều đỏ | Một bộ chạy quên gọi bc_tam_mo mà E3 vẫn xanh; ca đỏ chỉ thử một trong hai nhát tiêm | In số tệp, tên từng bộ, tên từng nhát tiêm | fixed: E1, E3, E4 ghim số tệp, tên bốn bộ và tên nhát tiêm; thêm TMT-4-do gỡ lời gọi và thêm trap đè ở từng bộ |
| P2 | decisions (dòng 4) + AC-4 | Nhánh xoá theo tuổi (gốc không ghi chủ, một giờ) và số phận của kit-tam không có trong sổ hay AC | Hai lượt mở và đóng cùng lúc, một lượt chết với ENOENT | Dòng sổ thay thế; ca gốc không chủ; ca nhiều lượt song song | fixed: dòng sổ 6 thay dòng 4; AC-4 và E4 thêm TMT-7, TMT-7-do, TMT-8; bản thiết kế nêu ghi chủ hỏng thì dừng và ai gỡ kit-tam |
