# Hạt giống — thẻ điền sẵn «SP-n: sửa vật»; bộ dò luật sản phẩm khớp chú thích (#52)

Gốc: `_acceptance/xanh-phai-duoc-chung/contract.md` (Out of scope, dòng #52) · issue phanlemanh/delivery-loop#52.

## Người dùng gặp gì

Dòng lệnh ký của thẻ Cổng Bằng chứng điền sẵn «SP-n: sửa vật» (khối luật sản phẩm, `plugins/acceptance-gate/scripts/luat-san-pham.cjs`
`theCong2`): người chép nguyên dòng là chọn trả hồ sơ về S3. Bộ dò luật khớp từ khoá cả trong dòng chú thích của tệp nâng
cấp, sinh mục SP giả.

## Vì sao không làm ở vòng gốc

Hai lỗi hẹp ngoài lớp «xanh bằng phép trừ»; chưa định vị dòng mã của bộ dò; vòng gốc giữ cỡ hợp đồng ≤ 10.

## Ngưỡng mở ô

≥ 1 lần nữa một hồ sơ bị trả về S3 vì chép dòng lệnh ký có ô SP điền sẵn, hoặc khi chủ kho gọi tên.
