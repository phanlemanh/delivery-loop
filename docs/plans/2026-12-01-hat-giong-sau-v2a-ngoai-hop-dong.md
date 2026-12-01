# Hạt giống — tám mục ngoài hợp đồng của V2a chủ kho chọn «mở hợp đồng mới»

**Ngày:** 2026-12-01 · **Gốc:** `_acceptance/so-khoa-mot-nguon/` (Cổng Bằng chứng 01/12, các mục Ngoài-3, 4, 6, 7, 13,
15, 16, 20 của `review-findings.md`) · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09)
hoặc chủ kho gọi tên.

## 1. Luật «đã khai quy trình soát» ở lưới trước gộp (Ngoài-3, 4, 6, 7)

Hai lỗi của cùng một luật mới (#44) trong `plugins/acceptance-gate/scripts/pre-merge-check.sh`:

- Luật xét MỌI hồ sơ đã ký của kho, không chỉ hồ sơ trong diff. Kho vừa khai `feature_loop.review_skill` thì mọi hồ sơ
  ký trước đó bị báo vi phạm và mọi PR mới đỏ, tới khi kho gỡ khoá.
- Lượt chấm ghi `soat-kho: khong-chay` khi vùng vật rỗng (đúng thiết kế), nhưng lưới chỉ nhận `dat`; PASS ấy không bao
  giờ gộp được và chấm lại không gỡ được.

Kho chưa khai khoá không bị ảnh hưởng. Ngưỡng mở ô: kho tiêu thụ đầu tiên khai `review_skill`.

## 2. Gộp ngoài hàng không để lại dấu dùng quyền (Ngoài-13)

`gop --ngoai-hang` (`plugins/dispatch/scripts/gop.mjs`) cho giám sát gộp mà không đọc tệp uỷ quyền và không ghi dòng
`dung-quyen` như ADR 0030 đòi. Ngưỡng mở ô: một báo cáo cuối đợt thiếu lượt dùng quyền mà chủ kho hỏi tới.

## 3. Khuôn khởi tạo in `models` dạng máy không đọc (Ngoài-15, 16)

Khuôn init (`plugins/acceptance-gate/commands/acceptance-init.md`, `so-khoa.cjs`) gợi `models: { judge: opus, finder:
session }` dạng một dòng, trong khi `s4-args` chỉ đọc dạng khối; kho bỏ chú thích dòng ấy thì cài đặt bị bỏ qua mà lệnh
kiểm vẫn báo đã khai. Ngưỡng mở ô: một kho tiêu thụ bỏ chú thích dòng này.

## 4. Phép thử «hook im ngoài đợt» không có đối chứng dương (Ngoài-20)

VD-9 (`tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`) kết luận hai hook im lặng mà không chứng hook từng chạy. Thuộc
hợp đồng của đợt nền điều phối. Ngưỡng mở ô: lần sửa kế tiếp chạm hai hook ấy.
