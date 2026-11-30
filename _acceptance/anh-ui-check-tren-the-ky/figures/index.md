# Hình tại điểm quyết định — anh-ui-check-tren-the-ky

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 — nhúng ảnh mặc định, không trần (d-…-10) | ba nhánh rẽ: nhúng mặc định · cờ `--nhung` · trần N MB | `hoi-1-nhung-anh.html` / `.png` |
| d-…-4 danh sách khung thay trình chiếu | dưới ngưỡng: một lối, không nhánh | — |
| d-…-5 sắp tự nhiên | dưới ngưỡng: một lối | — |
| d-…-6 không đổi byte khi không khung | dưới ngưỡng: một lối | — |
| d-…-7 dòng thẻ mới tách | dưới ngưỡng: một lối | — |
| d-…-8 đổi phép so LNT7/LNT8 + vùng test | dưới ngưỡng: một lối | — |
| d-…-9 mặt ui + eval ui-check E8 | dưới ngưỡng: một lối | — |
| d-…-11 bỏ coverage-scan | dưới ngưỡng: một lối | — |

## Đề bài hình hoi-1-nhung-anh

- Loại hình: so sánh ba lối (ba cột), mỗi cột đi từ «trang bằng chứng được vẽ» tới «người ký mở trang ở máy khác».
- Nút: Nhúng mặc định → trang chứa ảnh → máy khác: đủ ảnh · Cờ `--nhung` → phiên quên cờ → máy khác: mất ảnh · Trần N MB → vượt trần rơi về đường tương đối → máy khác: mất ảnh + cờ vàng.
- Nhãn chữ: dưới mỗi cột một dòng giá — «trang nặng thêm ≈ 4/3 cỡ ảnh (8 khung ca gốc ≈ 490 KB → ~650 KB)» · «nhẹ; mặc định mất ảnh như hôm nay» · «nhẹ dưới trần; trên trần mất ảnh».
- Đánh dấu cột khuyến nghị: Nhúng mặc định.
- AC liên quan: AC-1, AC-5.
