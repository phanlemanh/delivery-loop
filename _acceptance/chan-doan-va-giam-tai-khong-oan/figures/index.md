# Hình tại điểm quyết định — chan-doan-va-giam-tai-khong-oan

| Điểm | Đếm | Hình |
|---|---|---|
| Mở vùng `dieu-phoi.mjs` cho BO2 (Hỏi) | dưới ngưỡng: 1 bước, 2 lối | — |
| Khoá `suc_khoe.ap_luc_can_so_do`, khuôn không bật (Hỏi) | cần hình: chuỗi bác ba bước nối tiếp rồi một rẽ hai nhánh | `bac-ap-luc` |
| Ngoại lệ luật chiều rộng (b) (Hỏi) | dưới ngưỡng: 1 bước, 2 lối | — |

## Đề bài `bac-ap-luc`

- Loại hình: sơ đồ luồng quyết định (flowchart), trái sang phải.
- Nút: «Cờ áp lực ≥ ap_luc_muc» → «Khoá ap_luc_can_so_do = true?» → «Đọc được chỗ trống và đã có mẫu swap-in nhịp trước?» → «Swap-in ≤ swapin_mb_phut MB/phút?» → «Áp lực bị bác: không giảm tải» → «Chặn từng lượt như lúc không áp lực (vuaLan)» rẽ hai: «Nhu cầu đã hiệu chuẩn mà chỗ trống thiếu → không cấp, sự kiện thieu-cho» / «Đủ chỗ, hoặc nhu cầu chưa hiệu chuẩn → cấp».
- Mỗi nhánh «không» ở ba ô hỏi đi về một ô chung «Giảm tải như hôm nay: chỉ cấp merge, lý do «áp lực bộ nhớ mức N»».
- Nhãn chữ trên cạnh: «có» / «không»; ghi chú dưới ô khoá: «vắng hoặc khác true = hành vi cũ từng byte (AC-7)»; ghi chú dưới nhánh «chưa hiệu chuẩn → cấp»: «đánh đổi chủ kho quyết ở Cổng Phạm vi».
- AC liên quan: AC-4 (nhánh bác), AC-5 (năm nhánh giữ giảm tải), AC-6 (nhãn duoi_tai theo cùng chuỗi), AC-7 (khoá vắng).
