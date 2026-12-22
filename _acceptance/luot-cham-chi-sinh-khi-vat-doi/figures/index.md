# Hình tại điểm quyết định — luot-cham-chi-sinh-khi-vat-doi

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi — hành vi 3: vật không đổi thì chấm lại cùng lượt (AC-6, AC-7) | 4 nhánh rẽ (verdict trước · vật đổi · đã chấm lại · khoá tắt/finding nặng) | cần hình: `cung-luot.html` |
| Hỏi — hành vi 2: không dựng chạy lại trong workflow | dưới ngưỡng: 1 lựa chọn, không nhánh | — |
| Hỏi — hành vi 4: không dựng băm paths mặc định | dưới ngưỡng: 1 lựa chọn, không nhánh | — |
| Hỏi — mục 5: đổi làn sổ khoá + `--nang` | dưới ngưỡng: bảng trước→sau, 2 luật | — (bảng ở design.md §3) |

## Đề bài `cung-luot.html`
- Loại: flowchart (quyết định), ngang, ≤ 9 nút.
- Nút: «Lượt n xong» → «verdict?» (PASS → «không chấm lại»; BLOCKED hạ tầng → «cùng lượt, đã có»; REJECT →) «finding trong hợp đồng mức nặng?» (có → «lượt n+1 — máy sửa vật») → «vật đổi từ sha lượt n?» (có → «lượt n+1, đếm trần») → «đã chấm lại khi vật không đổi ở lượt n?» (rồi → «lượt n+1, đếm trần») → «CÙNG lượt n: mang eval xanh, chỉ chạy eval chưa xanh — không đếm trần, không thẻ Lối ra».
- Nhãn bằng chữ tiếng Việt, đúng câu stderr của AC-6. Khoá `feature_loop.cung_luot_khi_vat_khong_doi: false` ghi chú cạnh nút cuối: «tắt → lượt n+1».
- AC liên quan: AC-6, AC-7.
