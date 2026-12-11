---
slug: hang-cho-hang-may-kia-tu-vao
at: 2026-12-11T05:44:12Z
verdict: findings
p0: 1
p1: 0
p2: 2
---

# Phản biện độ phủ — hàng chờ hàng của máy kia tự vào

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design · sổ d-4, d-8 | Căn cứ của «mã chỉ tra trong lộ trình nguồn hàng của đợt» là chú thích mã, không quyết lựa chọn; lối tra rộng hơn còn sống [chan-doan-va-giam-tai-khong-oan#F2] | Ca gốc là hàng của đợt máy kia; mã ấy ở lộ trình khác thì hàng sau vẫn chờ kèm cờ vàng sau khi hàng trên gộp — cơn đau gốc còn nguyên | Một hàng AC-1 dựng theo dạng tham chiếu của ca gốc | fixed: thêm bước tra mã qua ô cơ hội trên nhánh chính mang lo_trinh_ma (phủ mọi lộ trình), hàng AC-1(e) + mutant «AC-1-do bo-tra-o»; dòng sổ mới thay d-4 và d-8 |
| P2 | contract Coverage · AC-2, AC-3 | Không ô nào cho hàng ngoài đợt có thật mà đã đóng (ô kill, park, lưu kho) | Hàng trên bị kill ở máy kia; hàng sau chờ mãi mà không cờ vàng nào | Hàng viết trước bằng commit thật trên nhánh chính: ô kill, ô lưu kho | fixed: bước 5 của thiết kế coi hàng đã đóng như không có ở đâu; AC-3(g)(h) + mutant «AC-3-do bo-xet-o-dong» |
| P2 | evals E2, E3 | Không ghim số hàng đạt; AC-3(c) gộp hai chuỗi | Ca lặp trên mảng hàng viết thiếu một hàng vẫn in ok | Số hàng thực chạy bằng danh sách viết trước, số hàng đạt ghim | fixed: E1=5, E2=4, E3=8 (tách «../x» và «a b» thành hai hàng) |
