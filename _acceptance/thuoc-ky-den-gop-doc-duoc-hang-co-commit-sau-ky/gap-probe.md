---
slug: thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky
at: 2026-12-11T12:17:20Z
verdict: findings
p0: 0
p1: 2
p2: 3
claims_input: ok
---

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P1 | decisions | Dòng d-…-3 ghi máy quyết ngoại lệ luật chiều rộng (b) bằng lời chủ kho gọi tên issue; lời ấy không cho thấy chủ kho chấp nhận thêm một vòng meta trên trần | Thẻ Cổng Phạm vi không in câu ngoại lệ, mốc phát hành lộ một vòng meta không có lời xác nhận | Dòng nguồn chi-nguoi, thẻ in câu ngoại lệ, câu duyệt mang lời xác nhận | fixed: dòng Hỏi-1 nguồn chi-nguoi thay d-…-3 (supersedes); dòng Mốc của ô sửa thành Mốc F kèm commit gắn |
| P1 | evals | Không eval nào chạy ca cũ của hồ sơ ky-den-gop và tệp nhát tiêm của nó trên bản cây | E1–E7 xanh mà CI của PR đỏ ở tệp ca ngoài vùng, phải xin chạm tệp | E8 chạy hai tệp ấy, đòi fail 0 | fixed: thêm E8 (AC-3) và vế «ca cũ xanh mà không sửa» vào AC-3; đã chạy trước trên bản sửa: 28/28 xanh |
| P2 | decisions | Dòng d-…-6 (không tính hồi tố) trích dòng đề xuất của ô làm căn cứ mục tiêu | Chủ kho thấy sổ đợt cũ vẫn rỗng sau khi gộp mà cổng không nói | Dòng nguồn đúng, thẻ nói thẳng sổ cũ giữ rỗng | fixed: dòng Hỏi-2 nguồn chi-nguoi thay d-…-6 (supersedes), nêu rõ sổ đợt cũ giữ rỗng |
| P2 | contract | Given của AC-3 không dựng đủ lịch sử bốn hình dạng; số tính tay chỉ có ở evals | Người thi công dựng (b) thiếu lần kéo 10:00, số tay bị sửa theo đầu ra | Given ghi đủ giờ và số lần kéo | fixed: Given AC-3 ghi khung chung và từng hình dạng với giờ, số tính tay suy từ hợp đồng |
| P2 | contract | Ô «kéo nhánh chính vào × chưa gộp» trỏ AC-4 gộp sớm, không phải kéo sau chữ ký | Bản cài đọc nhầm lối cha-đầu của nhánh ra giờ gộp giả cho hàng chưa gộp | Thêm hàng (c) cho AC-4 | fixed: AC-4(c) kéo nhánh chính vào 13:30 sau chữ ký, chưa gộp → bốn số null, kèm đối chứng hình dạng; ô Coverage sửa |
