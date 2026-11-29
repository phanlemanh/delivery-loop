# Hạt giống — lát B bước 2: PASS chỉ khi mọi hàng của bảng điều kiện thuộc tập được phép

Gốc: `_acceptance/xanh-phai-duoc-chung/contract.md` (Out of scope, dòng lát B bước 2) · bản truy nguyên
`migration/truy-nguyen-goc-re-tu-issue.md` §5 (nhánh `chuyen-nha`).

## Người dùng gặp gì

Sau vòng `xanh-phai-duoc-chung`, lượt chấm ghi bảng điều kiện của PASS và thẻ in mọi hàng chưa đạt — nhưng phán quyết vẫn
là nhánh `else` của năm chuông (`plugins/feature-loop/workflows/acceptance-verify.js`, chuỗi `verdict = …`). Một kiểu im lặng
chưa ai liệt vẫn ra PASS; người ký phải tự đọc khối để biết.

## Hướng

Đảo `else`: PASS chỉ khi MỌI hàng thuộc tập được phép (một danh sách đóng, khai một chỗ); hàng lạ hay hàng vắng ra
«chờ người» (PENDING-JUDGMENT), không ra PASS. Đổi mặc định của mọi kho — cần lời phê đích danh (ADR 0018) và một ADR.

## Ngưỡng mở ô

Có bảng số «lượt PASS cũ có hàng không đạt» của vòng gốc (`_acceptance/xanh-phai-duoc-chung/do/pass-cu.md`) VÀ ≥ 1 mốc mang
bảng đã được một kho tiêu thụ cài, với ≥ 10 lượt chấm thật ghi dòng `bang-dieu-kien` để đo lượt PASS mới sẽ đổi thành «chờ
người» bao nhiêu.
