# Hạt giống — tệp args lượt chấm commit vào hồ sơ bị tính là vật

Gốc: `_acceptance/muc-trong-hop-dong-chan-pass/` — mục Ngoài-1 của hồ sơ ấy (Known limits, chủ kho chọn 14/12): tệp
`_acceptance/muc-trong-hop-dong-chan-pass/s4-args-r2.json`.

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng dưới, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Tệp args của lượt chấm (`s4-args-rN.json`, do `plugins/feature-loop/scripts/s4-args.mjs` sinh) lọt vào commit hồ sơ. Lượt
chấm kế đọc nó như phần vật vừa đổi: làn tìm lỗi soi một tệp máy sinh, vùng vật của lượt không còn rỗng, và người đọc
không thấy rõ lượt ấy thật ra không đổi gì ở sản phẩm. Kết quả chấm vẫn đúng, chỉ chậm và nhiễu hơn.

## 2. Hướng nghĩ (chưa phải quyết)

Hai tầng: (a) bộ lọc vùng vật của lượt chấm loại `_acceptance/<slug>/s4-args*.json` như loại `run-log.jsonl`; (b) tệp args
không bao giờ sinh vào thư mục hồ sơ (`--out` mặc định ra ngoài cây, ví dụ `.acceptance-runs/`). (b) đúng tầng hơn; cần
đo bao nhiêu hồ sơ trên các kho đang có tệp args đã commit.

## 3. Ngưỡng mở lại

≥1 hồ sơ nữa trên bất kỳ kho nào commit một tệp `s4-args*.json`.

## 4. Giá nếu để nguyên

Lượt chấm đọc thừa một tệp; bài học «không commit tệp s4-args» sống bằng lời.
