# Hạt giống — đường nền đầu vòng gọi đỏ do chính vòng gây ra là «đỏ sẵn»

Gốc: `_acceptance/muc-trong-hop-dong-chan-pass/` — vòng gộp 14/12 (PR #145). Ca thật nằm trong hồ sơ ấy: `duong-nen.md`
và lượt chấm 2 của `run-log.jsonl`.

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng dưới, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Đường nền đầu vòng (`plugins/feature-loop/scripts/duong-nen.mjs`) đo bộ test trên cây chưa đụng để tách «đỏ sẵn» khỏi đỏ
của vòng. Ở vòng `muc-trong-hop-dong-chan-pass`, nền đọc lại hay chạy muộn trên cây đã có tệp của vòng: bốn bộ test đỏ vì
`PRODUCT-MAP.md` chưa vẽ lại và thẻ không dựng được ở commit giữa chừng — đỏ của chính vòng, mà nền ghi thành «đỏ sẵn».
Lượt chấm 2 tin bảng ấy và bị trả lại oan; một lượt chấm thêm ngoài kế hoạch.

## 2. Hướng nghĩ (chưa phải quyết)

Nền chỉ được gọi một ô là «đỏ sẵn» khi ô ấy cũng đỏ trên commit gốc của vòng (cây không có tệp nào của vòng). Ô đỏ mà
nguyên nhân là tệp của vòng — bản đồ sản phẩm, hồ sơ dở — thuộc mục «Dòng vàng» đã có, không vào bảng đỏ sẵn. Cần thử:
nền đọc lại theo commit (`duong_nen_doc_lai`) có lấy nhầm kết quả của một cây đã bẩn không.

## 3. Ngưỡng mở lại

≥1 vòng nữa có lượt chấm bị trả lại hay chặn mà một dòng «đỏ sẵn» của `duong-nen.md` trỏ một bộ test chỉ đỏ vì tệp của
chính vòng.

## 4. Giá nếu để nguyên

Một lượt chấm ngoài kế hoạch mỗi lần (≈ 20–40 phút máy), không lượt gọi người.

## 5. Lần gặp thứ hai — 15/12 (chưa đạt ngưỡng)

Vòng `co-diem-re-nhanh-doc-vai`: đường nền đầu vòng ra đỏ ở hai chỗ, cả hai do chính vòng ghi tệp trong lúc nền chạy.
Tệp ca đo mới lẫn vào bộ test, và bản đồ sản phẩm lệch tạm lúc ghi duyệt phạm vi. Nền xếp hai dòng ấy vào bảng đỏ thay
vì «Dòng vàng». Lượt chấm không bị trả lại: phiên đo lại nền trên bản sạch của gốc vòng, tốn thêm ≈ 1 giờ máy chạy song
song. Không tốn lượt gọi người.
