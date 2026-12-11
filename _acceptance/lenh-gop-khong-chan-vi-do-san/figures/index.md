# Hình tại điểm quyết định — lenh-gop-khong-chan-vi-do-san (Cổng Phạm vi)

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 — phê phần CỘNG: khoá `gop_tha_o_do_san` cho lệnh gộp tha ô đỏ sẵn | 5 nhánh rẽ (khoá tắt · còn ô đang chạy · không đọc được · ô bắt buộc · đỉnh nhánh chính không đỏ) | cần hình: `khi-nao-tha.html` |
| Hỏi-1 — phê phần CỘNG: khoá `luoi_gop_nhanh` cho lối gộp nhanh | 2 nhánh rẽ (luồng đỏ trong lưới · ngoài lưới) | gộp vào `khi-nao-tha.html` (nửa dưới) |
| Hỏi-2 — trần tuổi cho nợ đỏ | 2 nhánh rẽ (không đặt · đặt ngay) | chỉ ra trên `khi-nao-tha.html`: ô ghi «chỗ không chặn được» |
| `[GIẢ ĐỊNH]` tên ô trên PR và trên nhánh chính trùng nhau | dưới ngưỡng: 1 bước, 0 nhánh | — |

## Đề bài hình `khi-nao-tha`

- Loại: lưu đồ quyết định (flowchart), khổ ngang, một trang, chữ tiếng Việt.
- Nửa trên — «Lệnh gộp gặp bảng kiểm của PR chưa xanh»: nút hỏi nối tiếp (1) «Kho bật khoá tha ô đỏ sẵn?» — không → «Chờ CI
  (như bản trước)»; (2) «Còn ô đang chạy?» — có → «Chờ CI»; (3) «Đọc được cờ bắt buộc và bảng kiểm đỉnh nhánh chính?» —
  không → «Chờ CI, nói không đọc được»; (4) «Ô đỏ nào mang cờ bắt buộc?» — có → «Chờ CI, nêu tên ô: bắt buộc»; (5) «Mọi
  ô đỏ đều đã đỏ cùng tên ở đỉnh nhánh chính?» — không → «Chờ CI, nêu tên ô: không đỏ ở đỉnh nhánh chính»; có → «GỘP —
  dòng sự kiện nêu tên ô được tha». AC liên quan: AC-1, AC-2, AC-3, AC-5, AC-7.
- Nửa dưới — «Lối gộp nhanh gặp luồng đỏ ở đỉnh nhánh chính»: (1) «Kho khai danh sách luồng lưới?» — không → «Mọi luồng
  đỏ đều dừng lối nhanh (như bản trước)»; (2) «Luồng đỏ nằm trong lưới?» — có → «Về lối cũ: gộp nhánh chính vào nhánh, chờ
  CI»; không → «Lối nhanh vẫn đi — dòng sự kiện nêu tên luồng bỏ qua». AC liên quan: AC-4, AC-5.
- Một ô chú thích màu nhấn, gắn vào nút «GỘP»: «Chỗ không chặn được: PR làm gãy THÊM một bài trong ô vốn đã đỏ — so theo
  tên ô nên lọt (Hỏi-2: có đặt trần tuổi cho nợ đỏ không)».
- Nhãn kết cục dùng hai màu phân biệt rõ: «Chờ CI / lối cũ» (trung tính) và «Gộp / lối nhanh đi» (nhấn).

## Sửa sau phản biện (11/12)

- Nửa trên thêm nút «Mọi ô đỏ đều là thất bại thật (FAILURE)?» — KHÔNG → «Chờ CI (huỷ, hết giờ, lỗi khác)», AC-2l; nút (5)
  đổi chữ thành «đỏ thật cùng tên ở đỉnh», kèm kết cục «ô ở đỉnh chưa xong» (AC-2d).
- Nửa dưới thêm nút «Mọi luồng lưới đều có lượt ở đỉnh?» — KHÔNG → «Về lối cũ: luồng lưới vắng», AC-4d.
- Ô chú thích thêm «chỉ lộ khi nợ đỏ được trả — đối chiếu bằng dòng sự kiện».
