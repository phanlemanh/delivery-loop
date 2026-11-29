# Hạt giống — thẻ Cổng Bằng chứng không biết việc khó-đảo (29/11/2026)

Gốc: `_acceptance/release-3-3-0/gop-thu.md` (dòng «xanh-sạch làn V» của lưới trước-gộp) · thẻ
`_acceptance/release-3-3-0/card-plain.json` dựng tại `4629b923`.

## Thấy gì

Sau lượt chấm 1, hồ sơ mốc `release-3-3-0` đủ sáu điều kiện xanh-sạch, vì máy đã tự định tuyến mục ngoài hợp đồng duy
nhất. Lưới trước-gộp đọc hồ sơ là «làn V, máy đi tiếp không chữ ký». Thẻ Cổng 2 vì thế in dòng báo `đi tiếp hay kéo lại:
đi tiếp`, kèm câu «Thẻ không có nút ký cho trạng thái này», và không có ô `gộp:`.

Nhưng việc của mốc là gắn thẻ và tạo bản phát hành tới kho tiêu thụ, tức là KHÓ-ĐẢO. SKILL feature-loop ghi «khó-đảo LUÔN
thắng xanh-sạch», còn đề bài thì đòi chủ kho ký. Bộ dựng thẻ, bộ quét trạng thái và lưới trước-gộp chỉ đọc bằng chứng.
Không bộ nào đọc được hồ sơ có chạm khó-đảo hay không. Phiên phải tự soạn câu ký ngoài thẻ, dựa trên luật
`commands/signoff.md` (câu có `Ký` trên hồ sơ máy-đi-trước đi đường ký thường).

## Vì sao chưa làm

Mốc phát hành không sửa engine (GUIDE §7.1).

## Hướng sửa khả dĩ

Đặt một khoá trong hợp đồng, chẳng hạn hồ sơ `release-*` hay `kho_dao: true`. Bộ quét đọc khoá ấy thì hồ sơ thôi đi làn
V, và thẻ in ô `gộp:` cùng ô «ký hay trả». Theo luật «sửa kit vì sự cố của MỘT kho phải cân trên MỌI kho», khoá vắng
phải giữ hành vi cũ.

## Ngưỡng mở ô

Mở ô khi có ≥1 lần nữa một hồ sơ chạm khó-đảo bị thẻ đọc là làn V.
