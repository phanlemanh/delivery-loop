# Điểm quyết định — release-3-3-0 (Cổng Phạm vi)

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 — tạo bản phát hành GitHub cho v3.3.0 | 1 nhánh rẽ (tạo / không), không bước nối tiếp | dưới ngưỡng N5 |
| Hỏi-3 — tối đa bốn lượt đo dài | 1 nhánh rẽ (cho / giữ hai), không bước nối tiếp | dưới ngưỡng N5 |
| Hỏi-2 — chờ hay không chờ vòng `the-cong-pham-vi-noi-that-thu-tu` + thẻ gắn vào đâu + thứ tự việc của mốc | 9 bước nối tiếp, 3 nhánh rẽ (chờ / không chờ · vòng kia gộp giữa vòng → lối B · làn ghim lại hay lượt chấm đỏ → lượt dự phòng) | **cần hình** → `duong-di-moc.html` |

1 điểm vượt ngưỡng.

## Đề bài hình `duong-di-moc` (flowchart, một trang)

Tên hình: «Đường đi của mốc 3.3.0 — từ Cổng Phạm vi tới bản phát hành».

Nút nối tiếp (đúng thứ tự, nhãn bằng chữ dưới đây):

1. **Cổng Phạm vi** — chủ kho trả lời Hỏi-1, Hỏi-2, Hỏi-3 (lượt gọi người 1)
2. **Nâng số + CHANGELOG** — năm gói lên 3.3.0, mục 3.3.0 (kho tiêu thụ làm gì khi nhận, lớp chép CI ba tệp)
3. **Làn ghim lại** — một làn máy, bảy hồ sơ, mỗi hồ sơ tự quyết (lượt đo dài 1) · AC-7
4. **Lượt chấm** — mười tám eval máy + hội đồng đọc CHANGELOG (lượt đo dài 2) · AC-1…AC-9
5. **Rà commit gộp thử** — bộ kiểm trên bản gộp thử vào nhánh chính (lượt đo dài 3; bỏ nếu cây trùng byte cây đã chấm)
6. **Cổng Bằng chứng** — chủ kho ký và cho gộp một câu (lượt gọi người 2)
7. **PR mốc gộp** — commit gộp, khi CI của PR xanh
8. **CI trên commit gộp** — job `tests` chạy lại trọn bộ kiểm, 45–60 phút
9. **Gắn thẻ `v3.3.0`** → `kiem-ban-cai --ref v3.3.0` → bản phát hành GitHub (chỉ khi Hỏi-1 = có)

Nhánh rẽ:

- Tại nút 1, Hỏi-2 «chờ vòng the-cong-pham-vi»: → **chờ PR của vòng ấy gộp** (nhiều giờ: thi công + lượt chấm + CI) → rồi
  mới vào nút 2, cửa sổ thêm một hồ sơ. Lối máy khuyên: «không chờ» → đi thẳng nút 2.
- Giữa nút 2 và nút 7: «vòng the-cong-pham-vi (đổi `plugins/`) gộp vào nhánh chính giữa vòng» → **lối B của 3.1.1**: thẻ gắn
  vào commit cuối nhánh mốc trước khi gộp nhánh chính vào. «PR chỉ tài liệu gộp giữa vòng» → gộp nhánh chính vào nhánh, đi
  tiếp, không ghim lại.
- Tại nút 3 và nút 4: «đỏ» → **sửa rồi chạy lại** (lượt dự phòng — lượt đo dài 4, Hỏi-3) → quay lại chính nút ấy. Ở nút 3,
  hồ sơ đỏ không chặn hồ sơ xanh (cờ `--tung-ho-so`): hồ sơ đỏ rời AC-7 và vào Notes.

Chú thích nhỏ dưới hình: «Hai lượt gọi người trong thiết kế (trần T2 là 3). Thẻ chỉ gắn sau khi job `tests` trên commit gộp
xanh.»

AC liên quan: AC-7 (nút 3), AC-1…AC-9 (nút 4), AC-9 (kiểm bản cài trên HEAD ở nút 4; kiểm theo thẻ ở nút 9).

Giới hạn của hình (tác tử vẽ báo 29/11): 14 hình khối và 18 đường nối, vượt trần 9 nút / 12 mũi tên của
`docs/reference/DIAGRAM-RULE.md` — giữ một hình vì đề bài đòi chín bước nối tiếp cộng ba nhánh rẽ đọc trong một lần nhìn
(như hình mốc 3.2.0). Hỏi-2 không có ô rẽ riêng: hai mũi tên có nhãn ra từ nút 1. PNG xuất bằng Chrome headless.
