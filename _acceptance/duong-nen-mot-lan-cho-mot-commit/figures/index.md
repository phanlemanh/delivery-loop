# Hình tại điểm quyết định — duong-nen-mot-lan-cho-mot-commit

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 · khoá mới `feature_loop.duong_nen_doc_lai`, mặc định tắt | 2 nhánh rẽ (khoá bật / tắt) + 3 bước nối tiếp (kiểm cây → tra mục → chạy hay đọc lại) | `luong-nen.html` |
| Hỏi-2 · xác nhận ngoại lệ luật chiều rộng (b) | dưới ngưỡng: 1 bước, 2 lối không nối tiếp | — |

## Đề bài `luong-nen`

- Loại hình: flowchart, trái sang phải.
- Nút: «Bắt đầu nền (ghi tệp nền: đang đo)» → «Khoá đọc lại bật?» (không → «Chạy bộ test») → «Cây bằng commit (ngoài thư mục hồ sơ)?» (không → «Chạy bộ test») → «Có mục cho sha + băm lệnh? (không --chay-lai)» (có → «Đọc lại: doc_lai = lần gốc», không → «Chạy bộ test») → «Bộ test xanh & cây sạch?» (có → «Ghi mục vào .git/duong-nen/») → «Ba chân rẻ chạy lại (công cụ · lưới · bộ máy)» → «Ghi tệp nền cuối».
- Nhãn bằng chữ tiếng Việt như trên; nhánh «không» của «Khoá đọc lại bật?» ghi «mặc định — hành vi cũ».
- AC liên quan: AC-1, AC-3, AC-4, AC-5, AC-6.
