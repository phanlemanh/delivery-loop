# Hình tại điểm quyết định — khoa-cham-cap-may-co-hang-cho (Cổng Phạm vi)

| Điểm | Đếm | Hình |
|---|---|---|
| Cơ chế hàng chờ theo giờ xin (dòng sổ 3, 4 — AC-1, AC-2, AC-3) | 6 bước nối tiếp, 2 nhánh rẽ (trước · sau) | cần hình — `nhuong-khoa` |
| Dấu chờ sống hay chết (dòng sổ 5 — AC-6) | 1 bước, 2 nhánh rẽ (sống · chết) | dưới ngưỡng riêng: gộp thành chú thích của hình `nhuong-khoa` |
| Ghi dấu sau khi thử, không báo trước (dòng sổ 6 — AC-4) | 1 bước, 1 nhánh | dưới ngưỡng: 1 bước |
| Hỏi-1: ngoại lệ luật chiều rộng (b) cho vòng NM3 (dòng sổ 10) | 1 bước, 2 nhánh (xác nhận · không) | dưới ngưỡng hình: câu hỏi có/không, hệ quả mỗi nhánh một dòng trên thẻ |

## Đề bài hình `nhuong-khoa`

- Loại: sơ đồ tuần tự, ba cột — Đợt A · Khoá chấm của máy (kèm ngăn dấu chờ) · Đợt B.
- Nút: A giữ khoá → B xin lúc 10:00, không được, để dấu chờ → A nhả, đơn kế xin 10:20 → rẽ: «Trước» A lấy lại ngay, B
  chờ tiếp (đã đo 344 phút) · «Sau» A nhường, để dấu chờ của mình → B lấy khoá, dấu B mất → B nhả → A lấy khoá.
- Nhãn bằng chữ: tiếng Việt, tiếng sản phẩm; chú thích «đơn kế của A xin sớm hơn thì A vẫn đi trước (AC-3)» và «dấu chờ
  của đợt đã dừng bị bỏ qua sau 60 giây (AC-6)».
- AC liên quan: AC-1, AC-2, AC-3, AC-6.
