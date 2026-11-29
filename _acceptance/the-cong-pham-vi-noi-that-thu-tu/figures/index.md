# Hình tại điểm quyết định — the-cong-pham-vi-noi-that-thu-tu

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 — phê CỘNG (bộ đọc + hai loại dòng) | 2 nhánh rẽ (phê · không phê) → cần hình | `luong-the-in-gi` |
| Hỏi-2 — cờ đỏ không đổi đường đi của cổng | 2 nhánh rẽ (không chặn · chặn làn V) → cần hình | `luong-the-in-gi` (nhánh cuối) |
| Hỏi-3 — đọc thẳng tệp đợt | 2 nhánh rẽ → cần hình | `luong-the-in-gi` (hai nguồn đọc) |
| Hỏi-4 — nhận điểm mù tệp mới trên nhánh kia | 2 nhánh rẽ → cần hình | `ca-2911-ho-so-can` |
| Phản biện P0/P1 | đã sửa trong hồ sơ, không chờ người | dưới ngưỡng: 0 |

## Đề bài `luong-the-in-gi`

- Loại: flowchart dọc, một trang.
- Nút: «Dựng thẻ Cổng Phạm vi» → «Kho có liên kết đợt?» (không → «Thẻ như cũ, không đổi byte nào») → «Hàng có trong hàng
  đợi và hồ sơ còn nháp?» (không → như cũ) → hai nhánh song song: (a) «Hàng chờ (`sau`) đã gộp hết?» (chưa → cờ vàng «Còn
  chờ: …») · (b) «Kho có bản đồ khuôn + vùng giao diện?» → «Có tệp giao diện ngoài bản đồ nằm trong vùng của hàng này VÀ một
  hàng đang mở khác?» (có → cờ đỏ, hai lối ra: tạo nhóm khuôn trước · chỉ định hàng làm chủ).
- Hai nguồn đọc vẽ cạnh: «hàng đợi của đợt» và «bảng đợt (hàng đang mở, hàng đã gộp)» (Hỏi-3), «bản đồ khuôn».
- Nút cuối: «Khối "Cần chú ý trước khi duyệt" — đường đi của cổng không đổi» (Hỏi-2).
- AC liên quan: AC-1, AC-2, AC-4, AC-7, AC-10.

## Đề bài `ca-2911-ho-so-can`

- Loại: sơ đồ quan hệ, một trang.
- Nút: tệp «hồ sơ căn» ở giữa (ngoài bản đồ khuôn — bốn nhóm khuôn vẽ bên cạnh, không nhóm nào chạm nó); năm hàng nối tới
  nó: hàng mang khuôn hồ sơ căn (VP10 lát 2) và bốn hàng tính năng 12, 15, 3c, 19b; hàng 3c có mũi «còn chờ» tới hàng 3h
  «Tin rao» (chưa gộp).
- Chú thích: «Thẻ của VP10 lát 2: bốn cờ đỏ» · «Thẻ của 3c: Còn chờ 3h».
- Ô góc «Điểm mù (Hỏi-4): tệp con mới tạo trên hai nhánh chưa có trên cây đang trình → thẻ im».
- AC liên quan: AC-4, AC-9.
