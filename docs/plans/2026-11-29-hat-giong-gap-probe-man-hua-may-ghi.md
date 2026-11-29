# Hạt giống — bước dò lỗ hỏi «màn xem trước hứa gì / máy chủ ghi gì» (#47)

Gốc: `_acceptance/xanh-phai-duoc-chung/contract.md` (Out of scope, dòng #47) · issue phanlemanh/delivery-loop#47.

## Người dùng gặp gì

Bước dò lỗ trước Cổng Phạm vi (`plugins/feature-loop/skills/feature-loop/SKILL.md`, S1 bước 7) không có câu hỏi cho luồng
xem-trước-rồi-ghi, nên hợp đồng qua cổng mà không tiêu chí nào nói «mọi giá trị màn xem trước đã nhận phải được ghi»; bài đo
chỉ đếm, không so giá trị. Một đợt ở Inventory đo sáu lỗi mất dữ liệu lọt sáu vòng.

## Vì sao không làm ở vòng gốc

Ngoài lớp «xanh bằng phép trừ» (lỗi ở tầng hợp đồng, không ở bên đọc hay phán quyết); cân trên mọi kho cần một điều kiện
bật (chỉ luồng có màn xem trước rồi ghi).

## Ngưỡng mở ô

≥ 1 lỗi mất dữ liệu nữa ở một kho tiêu thụ mà hợp đồng của vòng không có tiêu chí so giá trị hứa ↔ ghi.
