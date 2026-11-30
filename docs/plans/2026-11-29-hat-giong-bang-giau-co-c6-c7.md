# Hạt giống — bảng điều kiện giấu cờ C6/C7 của eval mang sang, eval phán xét và eval giao diện

Gốc: `_acceptance/xanh-phai-duoc-chung/review-findings.md` (mục Ngoài-3, mức nặng; chủ kho chọn «mở hợp đồng mới» ở Cổng
Bằng chứng 29/11).

## Người dùng gặp gì

Khi thẻ Cổng Bằng chứng có bảng điều kiện của PASS, bốn cờ rời C2/C3/C6/C7 không còn in, vì bảng đã mang đúng điều ấy
(`plugins/acceptance-gate/scripts/gate-card.js`, khối sau chú thích «Bảng có mặt thì bốn cờ rời … không in»). Nhưng
bảng chỉ ghi C6 (eval trỏ `paths` không có thật) và C7 (merge-base) cho eval máy chạy MỚI và đạt. Eval mang sang từ lượt
trước, eval phán xét và eval giao diện mất cờ mà thẻ không báo gì. Người ký không thấy cảnh báo về một phép đo vô nghĩa,
và có thể ký vì tin phép đo đó đã kiểm được điều gì.

## Vì sao không làm ở vòng gốc

Có hai lối sửa, và chọn lối nào là một quyết định thiết kế: (a) bên viết (khối DUNG-BANG ở
`plugins/feature-loop/workflows/acceptance-verify.js`) ghi C6/C7 cho mọi eval, kể cả eval mang sang và eval ngoài làn máy;
(b) thẻ giữ in cờ rời cho đúng những eval mà bảng không phủ. Vòng gốc đã niêm phong bằng lời «không đổi phán quyết» và
mười một tiêu chí.

## Ngưỡng mở ô

Khi chủ kho gọi tên, hoặc khi ≥ 1 hồ sơ ký trên thẻ có bảng mà sau đó lộ ra một eval mang sang trỏ `paths` không có thật.
Liên quan: mục Ngoài-4 cùng hồ sơ (mục ngoài hợp đồng mang sang lọt nhóm xám bất kể mức nặng), cùng lớp «bảng nói sạch
khi chưa sạch».
