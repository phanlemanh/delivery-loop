---
slug: anh-ui-check-tren-the-ky
at: 2026-11-30T09:20:00Z
verdict: findings
p0: 1
p1: 4
p2: 0
---

# Phản biện context sạch — anh-ui-check-tren-the-ky

Một tác tử tươi đọc đúng sáu tệp: design, contract, evals, decisions, bài học xuyên feature (claim-scan), ô cơ hội.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design | Dòng sổ d-…-3 ghi máy quyết nhúng mặc định ở mọi kho và không trần dung lượng, căn cứ muc-tieu; câu trích ngưỡng không loại được lối cờ bật hay lối có trần — hai lối ấy chỉ đắt hơn. Cùng lớp [xanh-phai-duoc-chung#F1] [doi-ten-ban-uy-quyen#F1] | Cổng Phạm vi trình như việc máy đã quyết; kho có ảnh lớn vẽ lại ra trang hàng chục MB mà chủ kho không thấy đánh đổi | Dòng sổ câu hỏi chỉ-người: khuyến nghị nhúng mặc định, lối cờ và lối trần kèm giá, cỡ trang của ca gốc | human-gate1: dòng d-…-10 thay d-…-3 thành câu hỏi chỉ-người (khuyên nhúng mặc định; ca gốc ~490 KB; trang nằm trong .gitignore của kho kit) |
| P1 | evals | AC-6/E6 so ảnh với «một tệp có thật» — không ghim bytes BẰNG đúng tệp data-tep và tập data-tep BẰNG frames của khungAnh; LNT9 dựng cho phép so cũ | Trang lỡ nhúng giá trị bị loại có bytes trùng một tệp thật — phép so vẫn xanh | Quan hệ đầy đủ mỗi hàng + nhát tiêm nhúng giá trị bị loại | fixed: AC-6 và E6 ghim bytes == data-tep và tập data-tep == khungAnh; nhát (h) của AC-7 tiêm vẽ giá trị bị loại, hàng «trang tron» phải nêu «E11 img 1» |
| P1 | contract | AC-5 chỉ so --extract trên một hồ sơ có khung (không mang hình E11) và không so thẻ HTML có khung | Bản vẽ đổi thêm một dòng khác của thẻ có khung, hay --extract mang thứ tự khung mới — mọi eval vẫn xanh | Thẻ có khung gỡ đúng dòng khung == thẻ commit gốc; --extract trên hồ sơ E10+E11 | fixed: AC-5 thêm hai hồ sơ có khung (một khung · E10+E11), so --extract và thẻ-gỡ-dòng-khung từng byte; nhát (i) thêm một dòng thẻ phải đỏ |
| P1 | evals | Bốn nhát tiêm của AC-7 không chứng chiều đỏ cho các quan hệ mới (bytes ↔ data-tep, chú thích ↔ data-tep, mục mở sẵn) | Phép so bytes của LNT11 luôn đúng vì lỗi so; ảnh gắn nhầm tên lọt | Nhát (e) xoay bytes, (f) chú thích lệch, (g) bỏ open | fixed: AC-7 nay chín nhát (a)…(i), mỗi nhát một thông điệp ghim; E7 đòi một dòng đỏ cho mỗi nhát |
| P1 | contract | Dòng d-…-2 bỏ coverage-scan với câu trích ngưỡng — trích không quyết việc bỏ quét. Cùng lớp [bang-chung-cu-theo-dau-vao#F3]; ô «1 khung × trang chép» và «--extract × E11» trống | Tổ hợp mặt đọc × tập khung sót lọt tới lượt chấm | Trích một luật thật sự quyết; bảng Trục A × Trục B | fixed: dòng d-…-11 thay d-…-2, trích luật CT-S «spec ngoài đã chốt scope» của SKILL feature-loop; Coverage thêm bảng A × B; AC-1 thêm E12 một khung trên trang chép; AC-5 phủ --extract × E11 |
