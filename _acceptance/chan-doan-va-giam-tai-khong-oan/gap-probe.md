---
slug: chan-doan-va-giam-tai-khong-oan
at: 2026-12-08T09:52:00Z
verdict: findings
p0: 2
p1: 1
p2: 1
---

# Phản biện context sạch — chan-doan-va-giam-tai-khong-oan

Đầu vào: design.md · contract.md · evals.yaml · decisions.jsonl · bài học xuyên hồ sơ (claim-scan) · opportunity.md.
Phần cross-check không ra điểm: mỗi AC có đúng một eval; mọi trục Coverage có AC; sáu vế ngưỡng ở ô có dòng Đường đo;
ma trận viết trước khớp số hàng (E1 3/3, E2 3/3, E5 6/6, E6 3/3); E5 có hai mutant; AC-7 có đối chứng dương; không dòng
sổ nào chạm khó-đảo mà ghi `kho_dao` false.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design | Đánh đổi «lượt có nhu cầu chưa hiệu chuẩn được cấp lúc cờ bị bác» là khẩu vị rủi ro chỉ người có mà sổ không ghi; dòng d-20261208T093146Z-7 còn chép luật chặt hơn design («chỗ trống đủ cho đơn cần nhiều nhất») [luot-cham-khong-chay-lai-dieu-da-biet#F1] | Chủ kho duyệt theo dòng sổ, bật khoá, gặp lại lượt chưa hiệu chuẩn bị giết mã 137; người chấm S4 thấy sổ và hợp đồng nói hai luật khác nhau ở AC-5(a) | Một dòng chi-nguoi thay d-…-7, nêu đúng luật của design, hai lối kèm giá | human-gate1: d-…-7 bị thay bởi dòng muc-tieu đúng luật (d-…-14) và dòng chi-nguoi (d-…-15) lên thẻ thành câu hỏi; hình `bac-ap-luc` vẽ lại theo luật đúng |
| P0 | design | Dòng d-20261208T093109Z-2 ghi nguồn muc-tieu nhưng câu trích là chú thích mã, không quyết lựa chọn «khong» thay vì «cho-nguoi» [luot-cham-khong-chay-lai-dieu-da-biet#F2] | Thẻ trình căn cứ là mã hiện tại như ý định đã chốt; dãy chờ chủ kho rời danh sách hành động mà sổ vẫn nói «mục tiêu» | Tách thành dòng muc-tieu trích ô và dòng một-lối nêu lối chết | fixed: d-…-2 bị thay bởi d-…-12 (muc-tieu, trích câu ô) và d-…-13 (mot-loi: «cho-nguoi» hiện hai lần với hàng chờ ở khung.mjs dòng 78) |
| P1 | evals | E3 so dòng hai với chính hằng (tự đúng), vế khuôn chỉ đo chuỗi có mặt — lời hứa là quan hệ «can-nguoi thì không chờ» | Hằng hoặc khuôn viết thành câu mời chờ tệp trả lời, E3 vẫn xanh, thợ vẫn giăng lệnh chờ 60 phút | Ghim nội dung phủ định + mutant đổi hằng, mutant xoá chữ phủ định ở khuôn | fixed: AC-3 và E3 ghim «không chờ tệp trả lời», stdout không chứa «tra-loi/», khuôn phải phủ định; thêm hai mutant với thông điệp ghim |
| P2 | evals | E7 dựng gốc bằng merge-base với origin/main — giả định tên remote và đủ lịch sử | Clone nông hay không có remote `origin` làm CD-7 đỏ vì hạ tầng; sau khi gộp, merge-base trùng chính vật nên phép so mất nghĩa | Gốc ở một sha cố định, vắng sha thì dòng bỏ có tên | fixed: AC-7 và E7 dùng sha cố định 52356fb7ea5b29905bb4416a2dcc798a41db3a2f, vắng sha → ca bỏ tên «CD-7 — bỏ: không có lịch sử gốc vòng» (CI của kho đã lấy trọn lịch sử, fetch-depth 0) |
