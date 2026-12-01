# Hình tại điểm quyết định — so-gioi-han-co-nguong (Cổng Phạm vi)

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 CỘNG vào lõi (ba khoá + khối thẻ + tệp lệnh) | 4 bước nối tiếp (lượt chấm → bước ghi sổ → sổ → P179 / thẻ) + 2 nhánh rẽ (khoá có / khoá vắng) — cần hình | `luong-so-gioi-han.html` |
| Hỏi-2 sửa dòng đầu sổ (ngoại lệ §7) | 1 bước, 2 lối — dưới ngưỡng: 1 bước | — |
| Hỏi-3 hạn 30 ngày | 1 số — dưới ngưỡng: 0 bước | — |
| Hỏi-4 ngưỡng đóng băng | 1 số — dưới ngưỡng: 0 bước | — |

## Đề bài `luong-so-gioi-han`

- Loại hình: sơ đồ luồng (flowchart), trái → phải, một nhánh rẽ.
- Nút: «Lượt chấm ghi review-findings.md» → «Bước ghi sổ (so-gioi-han.cjs --write)» → «Sổ giới hạn (hàng mới: due, item_key)» → hai đích: «P179 --kiem: hồ sơ thời mới so theo mã · thời cũ so tổng» và «Thẻ Cổng Bằng chứng (chưa ký): hàng quá hạn · lớp vượt ngưỡng · quay lại».
- Nhánh rẽ ở đầu: «Kho khai known_limits.ledger?» — Không → «Không bước nào chạy — thẻ đúng từng byte như cũ (mọi kho tiêu thụ)»; Có → luồng trên.
- Nhãn bằng chữ tiếng Việt như trên; tô màu khác cho nhánh «Không» (hành vi cũ).
- AC liên quan: AC-1, AC-2, AC-3, AC-4, AC-5, AC-8.
