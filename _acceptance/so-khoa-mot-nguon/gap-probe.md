---
slug: so-khoa-mot-nguon
at: 2026-12-01T01:52:00Z
verdict: findings
p0: 3
p1: 2
p2: 0
---

# Gap-probe — so-khoa-mot-nguon

Tác tử tươi, sáu đầu vào (design · contract · evals · decisions · claims · opportunity), không đọc mã kho.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | contract | AC-8 chỉ đo args mang cờ khai mà thiếu đường; dòng sổ d-6 ghi máy quyết cơ chế cờ-trong-args trong khi lối giữ ở bên có hệ tệp (pre-merge) còn sống; hợp đồng không khai chỗ lọt | Kho khai review_skill, phiên soạn args tay không có hai trường, lượt chấm ghi PASS y như #44 mà AC-8 vẫn xanh | Ca SK-08 args-tay: pre-merge VIOLATION ghim câu; bản sao bỏ luật thì đỏ | fixed: thêm vế pre-merge vào AC-8, design §3, ca SK-08 args-tay + SK-08-do pre-merge-im; dòng sổ mới thay d-6; vế ấy nêu tên trong Hỏi-3 |
| P0 | design | Làn máy bật gồm lo_trinh.chan (khoá chặn) và repin_parallel_suites nhưng Hỏi-3 chỉ phê «lệnh bật sẵn» chung chung | Chủ kho phê vì nghĩ làn máy chỉ có route_out_of_contract; PR nâng kit thêm lo_trinh.chan và chặn PR ngoài lộ trình | Ca SK-07 lan-da-phe: tập làn may-bat bằng danh sách viết trước; bản sao thêm khoá thì đỏ | fixed: Hỏi-3 viết lại liệt đúng ba khoá kèm điều kiện; AC-7 ghim tập ba tên; ca SK-07 lan-da-phe + SK-07-do them-lan |
| P0 | contract | Ba dòng descope ghi một-lối khi lối kia còn sống (bỏ coverage-scan · bỏ đặc tả UX · giữ tu_merge ở đầu ra) | Thẻ trình ba mục như trạm thu phí; chủ kho gặp cấu trúc đầu ra lệnh kiểm lần đầu ở Cổng Bằng chứng | Thay bằng dòng chỉ-người hoặc mục-tiêu có câu trích quyết; design thêm đặc tả đầu ra lệnh kiểm | fixed: đã chạy coverage-scan (Coverage mới, dòng sổ thay d-9); bỏ đặc tả UX nay trích luật kit cho việc không chạm UI và design §2.3 thêm mẫu in của lệnh kiểm (thay d-10); giữ tu_merge thành Hỏi-4 (thay d-8) |
| P1 | evals | Ma trận cách viết thiếu ô tên cũ không phải khoá (trong chú thích, dưới khối cha khác, thụt lề khác) | Kho còn dòng chú thích tên cũ từ khuôn cũ cạnh dòng sống tên mới; chuanHoa coi là hai tên khác giá trị và pre-merge đỏ oan | Ô mới trong SK-02/SK-04; mutant bỏ phép loại chú thích | fixed: AC-2 thêm vế, ca SK-02 khong-phai-khoa + SK-02-do bo-chu-thich, SK-04 thêm ba ô chú thích |
| P1 | evals | SK-10 doc-cu dùng tệp viết tay đúng khuôn bên đọc mới; ca hỗn bản (bên ghi mới, bên đọc cũ) không đo | Đợt đang chạy có tệp do pha.mjs cũ ghi khác fixture, bên đọc mới đọc ra vắng, đợt mất quyền tự gộp | Fixture do pha.mjs của 07ef2561 ghi trong lượt; ca hỗn bản | fixed (vế 1): SK-10 doc-cu dùng pha.mjs của git archive 07ef2561 ghi trong lượt · rejected (vế 2): lõi đợt chép trọn một bản lúc `chay` (luật 11 của đợt) nên bên ghi `pha` và bên đọc `tho`/`gop` của một đợt luôn cùng bản; ca hỗn bản không xảy ra trong luồng đợt |

Hai điểm ngoài năm finding cũng đã xử: E9 nay đòi đọc được kho kit VÀ ≥1 kho tiêu thụ, nêu chỗ tìm kho (anh em của checkout
chính) — không thì thoát 3; SK-01 truong kiểm mọi `so_do` khác null có `nguon` là đường tồn tại.
