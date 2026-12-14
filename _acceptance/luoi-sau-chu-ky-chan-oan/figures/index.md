# Hình tại điểm quyết định — Cổng Phạm vi

| Điểm | Đếm | Hình |
|---|---|---|
| d-…-3 móc nhận lớp «đã ký, chờ ghim lại» (ca NM8) | 4 bước nối tiếp (gộp nhánh chính → bằng chứng cũ → móc xét nguồn tệp → đẩy / chặn) + 2 nhánh rẽ | `moc-da-ky-cho-ghim-lai` |
| Hỏi-1 khoá `tep_chu_ho_so` (CỘNG) | 2 nhánh rẽ (thêm khoá · để kho tự dời tệp) | `hoi-1-tep-chu` |
| d-…-2 nghiệm (a) thay (b)(c) | dưới ngưỡng: 1 bước, lối khác đã loại ở ô | — |
| d-…-4 dòng gợi ý tách lệnh (NM7) | dưới ngưỡng: 2 bước | — |
| d-…-6 cross-layer tách dấu phẩy | dưới ngưỡng: 1 bước | — |
| d-…-7 cờ paths lúc chấm | dưới ngưỡng: 2 bước | — |
| d-…-8 CI vẫn chặn hồ sơ đã ký | gộp vào hình `moc-da-ky-cho-ghim-lai` | — |

## Đề bài `moc-da-ky-cho-ghim-lai`
Loại: luồng (flowchart), hai làn «trước vòng» / «sau vòng». Nút: hồ sơ đã ký → nhánh gộp nhánh chính → lưới báo bằng
chứng cũ → [sau vòng] móc so từng tệp cũ với nhánh chính: tất cả từ nhánh chính → cho đẩy, nhãn «chờ ghim lại» → CI vẫn
đỏ tới khi ghim lại xong; có tệp nhánh tự đổi → chặn như cũ. [trước vòng] móc chặn → phải nhờ người đẩy tay (33′).
AC-1, AC-2.

## Đề bài `hoi-1-tep-chu`
Loại: cây quyết định hai nhánh. Gốc: «tệp đo của kho ghi vào hồ sơ đã ký kéo hồ sơ vào xét lại». Nhánh A (khuyến nghị):
kho khai tên tệp chữ → kho không khai không đổi gì; mục sai dạng bị bỏ có ghi chú. Nhánh B: kit không đổi, kho tự ghi tệp
đo ra ngoài hồ sơ → AC-4, AC-5 rời vòng. AC-4, AC-5, AC-8.
