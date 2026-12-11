# Hạt giống — bước nâng lõi của đợt phải chạy `chay` từ gói đang cài, không từ `loi/` của đợt

Gốc: `_acceptance/khuon-luat-dot-khop-goi/` — mục Ngoài-1 và Ngoài-2 ở Cổng Bằng chứng của hồ sơ (`review-findings.md`,
lượt chấm 1); chủ kho chọn «mở hợp đồng mới» cho cả hai ở các dòng sổ `d-20261211T042211Z-12` và `-13`, gom vào một
hạt giống.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Phiên giám sát của đợt `nhieu-may-buoc-2-1112` ghi tệp này theo
việc phụ D3-3 của đợt, sau khi PR #124 gộp.

## 1. Người dùng gặp gì

Giám sát một đợt đang chạy muốn thêm khoá của một bản gói mới vào `dieu-phoi.config.json` của đợt. Khuôn luật đợt và sách
hướng dẫn của gói (khối `BAT-KHOA-BA-BUOC`, có từ PR #124) dặn ba bước: nâng lõi · mở lại phiên dãy và lịch 30 phút ·
rồi mới thêm khoá. Bước 1 viết «dừng bộ phát lịch (`dung`), rồi chạy lại `chay`» mà không nói chạy từ đâu.

Mọi lệnh khác trong khuôn luật đợt chạy từ `<thư mục đợt>/loi/dieu-phoi.mjs`. Giám sát làm theo thói quen ấy thì `chay`
trả «đã chạy bộ phát lịch» như thường, nhưng lõi trong `loi/` vẫn là bản cũ. Sang bước 3 thêm khoá mới, lõi cũ gặp khoá
lạ: nhịp không cấp lượt, không duyệt yêu cầu nào — đúng ca khối ba bước viết ra để chặn. Gỡ bằng chạy lại đúng lệnh từ
gói đang cài.

## 2. Đọc mã ở nhánh chính

Cột này là điều phiên giám sát tự thấy trong tệp (commit `d5654aebd`), không phải lời của bản phát hiện.

- `plugins/dispatch/scripts/dieu-phoi.mjs` hàm `chepLoi` (dòng 112–126): dòng 114 trả về ngay, không chép gì, khi
  `<thư mục đợt>/loi` trùng thư mục chứa script đang chạy (`DAY`). Gọi `chay` bằng `<thư mục đợt>/loi/dieu-phoi.mjs` thì
  `DAY` chính là `loi/`, nên lõi không được thay.
- Hàm `chayPhatLich` (dòng 128–138) vẫn khởi động bộ phát lịch từ `loi/` và ghi sự kiện `chay` như một lần chạy bình
  thường; không có dòng nào báo «lõi không đổi».
- `PHIEN-BAN.json` trong `loi/` giữ phiên bản cũ — đó là dấu duy nhất để thấy lõi chưa được nâng, và khuôn không dặn đọc nó.

Chưa tái hiện bằng một lượt chạy.

## 3. Nghiệm đã đề xuất, chưa chọn

Bản phát hiện đề xuất: ghi rõ `node "$GOI/scripts/dieu-phoi.mjs" chay` (gói đang cài) ở cả hai bản của khối ba bước, nói
chạy từ `loi/` không nâng được lõi, và thêm một ca đo lối gọi từ `loi/`. Đó là nghiệm bằng lời; theo hiến pháp kit
(«cấm dặn-bằng-lời làm nghiệm»), vòng mở hạt giống này nên cân thêm nghiệm đúng tầng — ví dụ `chay` gọi từ `loi/` của
chính đợt thì nói ra «lõi không đổi, phiên bản <x>» thay vì im — trước khi chọn.

## 4. Giới hạn đã khai

- Hai mục chưa qua bác bỏ đối kháng; bản phát hiện ghi rõ điều đó.
- Mức đánh giá ở bản phát hiện: Ngoài-1 cao, Ngoài-2 vừa — cùng một lỗ.
