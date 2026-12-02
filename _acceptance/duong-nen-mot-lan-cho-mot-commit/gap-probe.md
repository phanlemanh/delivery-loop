---
slug: duong-nen-mot-lan-cho-mot-commit
at: 2026-12-02T13:20:00Z
verdict: findings
p0: 2
p1: 3
p2: 0
---

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design | Luật cây sạch chỉ cho bẩn thư mục hồ sơ, nên loại đúng ca neo: tệp thiết kế của S1 nằm ở docs/superpowers/specs ngoài thư mục hồ sơ; AC-1 (hồ sơ b sau a cùng worktree) mâu thuẫn với luật ấy | Dãy hai bắt đầu nền khi đã có tệp thiết kế chưa commit → cây bị coi bẩn → chạy lại 106 phút; thước ngoài đời ra 0 mà AC-1 vẫn xanh | Ca dãy hai có tệp thiết kế chưa commit phải đọc lại, đối chứng tệp mã chưa commit phải chạy lại; ghi rõ tập tệp được bẩn | fixed: tập được bẩn = vị từ lib/tep-cua-vong.mjs trừ _acceptance/config.yaml (dòng sổ thay d-…-3); AC-1 đổi thành lần nền hai của chính hồ sơ a với tệp thiết kế và tệp hồ sơ chưa commit; AC-3 thêm hàng b1 README.md và b2 config.yaml |
| P0 | design | Dòng d-…-7 «không hạn tuổi» ghi nguồn mục-tiêu nhưng câu trích chỉ nêu tiền đề; đây là khẩu vị rủi ro, căn cứ chỉ người có | Node hay công cụ nâng bản giữa hai dãy, dãy hai đọc lại xanh cũ, đỏ lộ ở lượt chấm | Đổi thành câu chỉ-người kèm khuyến nghị, hoặc khai giới hạn kèm ngưỡng đang đếm | fixed: Node vào mục (AC-3 c2); dòng sổ mới chi-nguoi thay d-…-7 thành Hỏi-3; giới hạn công cụ ngoài Node khai ở Notes kèm ngưỡng |
| P1 | evals | AC-3(c) giả lập băm lệnh khác bằng đổi tên tệp tay — không đo được hàm khoá | Bản cài chỉ băm tên khoá hay băm hằng vẫn qua | Ca cùng sha khác lệnh qua đường thật, hoặc cắt thành phần băm | fixed: bỏ băm trong tên; mục mang trường lenh và node do lần nền thật ghi, lần đọc so trường; ca c1, c2 đổi đúng một trường của mục thật và ghim thông điệp nêu trường (dòng sổ thay d-…-2) |
| P1 | design | Thẻ kế sau Cổng Phạm vi của vòng T3 là Gate 1.5, không phải Cổng Bằng chứng | Vòng T3 duyệt kế hoạch trên nền đỏ, đỏ chỉ lộ ở Cổng Bằng chứng | Thêm vế T3 vào AC hoặc khai rõ | fixed: SKILL dặn trình dòng nền ở Gate 1.5 (AC-9 điều 6); giới hạn khai ở Notes vì Gate 1.5 không có thẻ máy dựng, kèm ngưỡng |
| P1 | contract | Thiếu đường đọc tệp nền đời v3.4.0; AC-8 đổi thẻ hồ sơ đã ký có nền đỏ | Tệp nền cũ qua bộ đọc mới hỏng thẻ; hồ sơ đã ký mọc khối mới | Ca tệp nền v3.4.0 qua thẻ mới; chính sách với hồ sơ đã ký | fixed: AC-7 thêm vế tệp nền do v3.4.0 ghi — khối bằng từng byte khối của gate-card v3.4.0; AC-8 thêm hàng hồ sơ signed-off không có khối (dòng sổ thay d-…-6, máy quyết vì lối thêm khối vào thẻ đã ký chết) |
