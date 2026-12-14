---
slug: muc-trong-hop-dong-chan-pass
at: 2026-12-14T10:05:00Z
verdict: findings
p0: 2
p1: 3
p2: 0
---

# Gap-probe: muc-trong-hop-dong-chan-pass

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design, contract | Lựa chọn «đổi mặc định ngay trên mọi kho» bỏ qua bước cờ vàng trước mà ô cơ hội tự chốt; Hỏi-1 chỉ bày hai lối đều đổi mặc định; Đường đo đổi nghĩa thước giả định 1 và không đo «0 lượt gọi người thêm» [chan-doan-va-giam-tai-khong-oan#F1] | Chủ kho duyệt trên hai lối, sau phát hành khoảng 13 % vòng đổi phán quyết đồng loạt, đúng điều kiện CHẾT của ô mà không thước nào đỏ | Hỏi có lối cờ vàng kèm giá; hai dòng Đường đo theo từng kho | human-gate1: d-20261214T094947Z-6 thay d-20261214T094536Z-2 — Hỏi-1 nay bày ba lối có giá, gồm (b) cờ vàng trước; Đường đo thêm hai dòng có số theo từng kho (13/42/53 hồ sơ đổi phán quyết; 3/0/1 hồ sơ máy thông có mục trong hợp đồng) ghi rõ là giới hạn |
| P0 | contract, decisions | Dòng descope ngả #44 ghi máy quyết trong khi ngả nằm trong ô người đã duyệt; câu trích chỉ là luật thứ tự chung [soat-may-phu-luc-mo-dot#F1] | Người đọc dòng descope như luật đã chốt nên không được hỏi; lỗ #44 vẫn mở ở mọi kho trừ một | Dòng chi-nguoi loại cắt phạm vi kèm giá hai lối | human-gate1: d-20261214T094947Z-7 thay d-20261214T094536Z-5 — Hỏi-2 (cat-pham-vi), khuyến nghị ra khỏi kit, lối khác cờ vàng trên thẻ kèm giá |
| P1 | contract, evals | Ma trận AC-2 thiếu các hàng ghép mục vừa với lệnh đỏ, mục chặn, phân loại hỏng — đúng chỗ nhánh mới đè nhánh cũ | Nhánh chờ-người đặt trên nhánh lệnh-đỏ: lệnh đỏ + mục vừa ra PENDING-JUDGMENT, người ký trên lệnh đỏ, E1 E2 vẫn xanh | Thêm hàng e f g so từng byte với gốc vòng | fixed: AC-2 và E2 thêm (e) lệnh đỏ → REJECT, (f) mục chặn → BLOCKED, (g) phân loại hỏng → PENDING-JUDGMENT; ma trận 7 hàng; Coverage sửa lời hứa cho khớp |
| P1 | evals | E1 đo chuỗi trong prompt thay vì báo cáo thật; N luôn bằng 1 nên quan hệ «đúng một dòng, N = số mục» không được đo | Tác tử tổng hợp bỏ hay lặp dòng, hoặc mã gắn cứng «1» — E1 vẫn xanh | Dòng do máy chèn, đo trên result.report, hàng hai mục và đối chứng không mục | fixed: AC-1 đòi dòng do máy chèn; E1 đo result.report với tác tử tổng hợp đóng hộp không viết dòng ấy, ba hàng N = 1, 1, 2, đối chứng 0 dòng |
| P1 | evals | E7 không chạy bộ thông máy trên ba ca thật; AC-3 chạy trên hồ sơ mã sinh | Báo cáo của ca thật mang dòng verdict mà bộ thông máy đọc là xanh, ca vẫn sang machine-cleared mà không eval nào đỏ | E7 dựng hồ sơ từ báo cáo của chính lần dựng lại rồi chạy khong-can-nguoi | fixed: AC-7 và E7 dựng hồ sơ mang result.report của lần dựng lại, khong-can-nguoi.mjs --write phải thoát 2; chiều đỏ trên gốc vòng thoát 0 |
