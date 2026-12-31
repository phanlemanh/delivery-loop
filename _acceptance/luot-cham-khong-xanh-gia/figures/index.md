# Hình tại điểm quyết định — luot-cham-khong-xanh-gia (Cổng Phạm vi)

> **Hết hiệu lực từ 21/12/2026.** Hai hình và bảng dưới vẽ bản hợp đồng ĐẦU TIÊN, trước khi rút AC-1, 2, 5, 7, 8 và thêm AC-10,
> AC-11. Hình 1 nói sai với bản hiện hành ở nhánh «cây đổi» (nay eval chạy lại, AC-3) và thiếu mục nặng (AC-11); hình 2
> thuộc phần PR 164 đã làm. Bản hiện hành: `contract.md`. Từ 22/12 nhánh «cây đổi» theo 3.11.0: eval lùi về lần sạch trước
> đó, mục lấy từ chính lần có nhãn (AC-13). Giữ lại làm sử liệu, không dùng để quyết.

| Điểm | Đếm | Hình |
|------|-----|------|
| Lần chấm lại đọc dòng nào của sổ để mang sang (mục 2, 3, 4 — AC-3, AC-4, AC-5, AC-6) | 4 nhánh rẽ · 3 bước nối tiếp | cần hình → `mang-sang-theo-lan-cham` |
| Đường nền dựng `node_modules` thế nào và đọc màu ra sao (mục 1 — AC-1, AC-2) | 2 nhánh rẽ × 2 màu | cần hình → `duong-nen-ban-sao-hay-lien-ket` |
| Hỏi-1: tệp lạ trong `evidence/` — dựng máy-giữ hay đếm tiếp (mục 6 — AC-8) | 2 nhánh, mỗi nhánh 1 bước | dưới ngưỡng: 2 lối một bước — trình bằng chữ |
| Dòng `verifier:` của eval ui-check (mục 5 — AC-7) | 3 nhánh, mỗi nhánh 1 bước | dưới ngưỡng: bảng ba hàng trong hợp đồng là đủ |
| Hỏi-2: đổi cách dựng `node_modules` ở mọi kho hay chỉ kho bật (mục 1) | 2 nhánh, mỗi nhánh 1 bước | dưới ngưỡng: hai lối có giá trình bằng chữ; hình 2 là hành vi của lối khuyến nghị |
| Hạng T3 · không mở ô · bỏ coverage-scan · bỏ đặc-tả-UX | 1 bước, không rẽ | dưới ngưỡng: 1 |

## Đề bài hình 1 — `mang-sang-theo-lan-cham`

- Loại: flowchart quyết định (trên xuống).
- Nút vào: «s4-args sinh tham số cho một lần chấm lại».
- Nút rẽ 1: «Lần chấm gần nhất kết thúc thế nào?» → bốn nhánh:
  1. «Bị chặn vì hạ tầng (chưa thử lại)» → «Thử lại CÙNG lượt · nguồn = dòng của chính lần bị chặn» → mang: eval xanh
     (AC-3) · khoá bộ test xanh (AC-5) · mục ngoài hợp đồng (đã có) · mục trong hợp đồng vừa/thấp (AC-6, mới).
  2. «Cây đổi trong lượt chấm» → «Thử lại cùng lượt · KHÔNG đọc lần ấy» → như trước vòng.
  3. «REJECT (máy vừa sửa vật)» → «Lượt kế · nguồn = lượt trước» → mang eval/bộ test theo `paths`, mục ngoài hợp đồng;
     KHÔNG mang mục trong hợp đồng.
  4. «--no-carry» → «Chạy lại tất cả».
- Nút lọc chung dưới nhánh 1 và 3: «Với từng eval: tệp trong `paths` có đổi kể từ commit của DÒNG GỐC không?» → có:
  chạy lại (AC-4, mới — trước vòng chỉ xét từ mốc `--carry-anchor`) · không: mang sang.
- Nhãn «mới ở vòng này» cho ba chỗ: nguồn = lần bị chặn · mục trong hợp đồng · tính từ commit dòng gốc.

## Đề bài hình 2 — `duong-nen-ban-sao-hay-lien-ket`

- Loại: flowchart quyết định (trái sang phải).
- Nút vào: «Kịch bản đường nền dựng worktree trên code cũ».
- Nút rẽ 1: «Sao `node_modules` kiểu clone được không?» → «được: thư mục thật (`__BL_NOI ban-sao`)» ·
  «không: liên kết như bản 3.10.0 (`__BL_NOI lien-ket`)».
- Mỗi nhánh rẽ tiếp theo màu của lệnh đối chứng: xanh · đỏ.
- Bốn lá: bản sao + xanh → «xanh cả hai phía: eval không phân biệt» · bản sao + đỏ → «đỏ trên code cũ: eval có phân
  biệt» · liên kết + xanh → «xanh cả hai phía: eval không phân biệt» · liên kết + đỏ → «không so được với mốc (mới —
  trước vòng đọc là đỏ)» (AC-2).
- Chú thích: kho không có `node_modules` đi thẳng tới màu lệnh, không đổi gì.
