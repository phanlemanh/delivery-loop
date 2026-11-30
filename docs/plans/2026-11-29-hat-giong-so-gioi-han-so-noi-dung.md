# Hạt giống — bộ sinh hàng sổ giới hạn so nội dung, không so số lượng

Gốc: `_acceptance/va-loi-dot-nen/review-findings.md` (mười mục ngoài hợp đồng) · `_acceptance/xanh-phai-duoc-chung/contract.md`
(Out of scope).

## Người dùng gặp gì

`tools/so-gioi-han.mjs` khai «thêm k − h hàng ở cuối sổ»: thấy thiếu hàng thì thêm hàng cho mục CUỐI danh sách, và ca P179
(`tests/plugins/run-tests.sh`) so số lượng. Lượt chấm 3 của `va-loi-dot-nen` thêm một mục ở ĐẦU danh sách: kết quả mười
mục, mười hàng, P179 xanh — nhưng mục mới không có hàng nào, còn một mục có hai hàng
(`docs/research/known-limits-ledger.tsv`, hàng `va-loi-dot-nen#may-9`, `#may-10`).

## Hướng

So theo mã mục (tiêu đề gỡ nhãn lượt + tệp, cùng khoá của `lib/out-of-contract.cjs` `cungMuc`), không theo số; P179 so tập.

## Ngưỡng mở ô

≥ 1 hồ sơ nữa có sổ giới hạn lệch nội dung mà P179 xanh (đếm bằng cách so tiêu đề mục ↔ hàng sổ của các hồ sơ đã ký).
