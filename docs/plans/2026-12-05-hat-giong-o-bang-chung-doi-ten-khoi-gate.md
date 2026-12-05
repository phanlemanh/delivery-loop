# Hạt giống — ô bằng chứng đổi tên khỏi `gate` (phần hai của DL3)

**Ngày:** 2026-12-05 · **Gốc:** `_acceptance/bo-test-doc-tu-ci/` (Cổng Đáng 05/12, câu (b) của `opportunity.md`)
· **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.

Chủ kho quyết ở Cổng Đáng của TC10: «(b) tách ra thành hạt giống». Phần này đi cùng DL3 trong đề xuất 28/11
(`docs/plans/2026-11-28-de-xuat-sau-dl6.md`, mục DL3) nhưng không nằm trong câu giao của hàng TC10.

## Chỗ đau

Ô `gate` của CI gộp hai câu hỏi khác nhau: «bộ test có xanh không» và «hồ sơ bằng chứng đã ký chưa». Nên ô đỏ cả khi chỉ
đang chờ ký. Số đo 05/12 ở kho kit: 47 % lượt `gate` sự kiện PR (18/11→05/12, n = 139) kết luận `failure`, và trong 25 lượt
đỏ gần nhất có 11 lượt CHỈ job `gate` đỏ, mọi job bộ test xanh. Inventory (đề xuất 28/11): 46 job đỏ trong 6 ngày, 5 là
REJECT thật.

## Vì sao không làm trong TC10

Bộ đọc của TC10 đọc kết luận TỪNG JOB bộ test mà kho khai, không đọc kết luận cả workflow — nên ô `gate` đỏ vì chờ ký không
làm sai phán quyết của lượt chấm. Đổi tên ô kéo theo luật bảo vệ nhánh ở từng kho (bước của chủ kho ở GitHub) và đổi ô bắt
buộc dưới chân các PR đang mở — khó đảo giữa chừng, nên đi riêng.

## Ngưỡng mở ô

≥ 1 lần trong một đợt người hay máy đọc nhầm ô `gate` đỏ-vì-chờ-ký thành bộ test đỏ (một lượt gọi người, một lượt chấm lại,
hay một lần gộp bị chặn oan mà nguyên nhân ghi được), hoặc chủ kho gọi tên.
