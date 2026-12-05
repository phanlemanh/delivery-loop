# Hạt giống — ca P161 đỏ ở lượt chấm đầu của mọi vòng kit bật khoá bộ test đọc từ CI

**Ngày:** 2026-12-05 · **Gốc:** `_acceptance/release-3-6-0/` (lượt chấm 1, eval E2g đỏ — dòng sổ `fix` của lượt ấy) ·
**Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.

## Chỗ đau

Kho kit bật `feature_loop.suites_from_ci`. Cuối S3, `pr-san-sang.mjs --cuoi-s3` đẩy commit mà hợp đồng của vòng đang
`implemented` và chưa có báo cáo lượt chấm. Trên commit ấy, `gate-card.js --slug <vòng>` thoát 2 với dòng «gate-card: chờ
lượt CI — báo cáo lượt chấm chưa ghim verified_commit»; sau khi ghi báo cáo, nó vẫn thoát 2 «chưa đọc lượt CI trên <sha>»
tới khi `doc-ci.mjs --write` chạy. Ca P161 của `tests/plugins/run-tests.sh` (dòng 7174–7192) dựng thẻ cổng hiện hành của MỌI
hồ sơ và đếm mọi mã khác 0 là «thẻ KHÔNG dựng được», nên vùng 2 của bộ test plugins đỏ — cả ở lượt chấm tại máy lẫn ở CI
(lượt `47539329737`, «1/267 thẻ KHÔNG dựng được»).

Từ lượt 2 trở đi ca xanh lại: báo cáo đã ghim commit lượt trước và sổ chạy đã có dòng đọc CI của commit ấy. Vì vậy cái giá
là một lượt chấm REJECT giả ở lượt đầu của mỗi vòng làm kit — đo lần đầu ở `release-3-6-0`; lượt 1 của `bo-test-doc-tu-ci`
(5 khoá đỏ) có thể cùng lớp, chưa đối chiếu.

## Hướng sửa (chưa chốt)

- P161 coi «chờ lượt CI» là trạng thái hợp lệ của thẻ, không phải thẻ hỏng — đếm riêng, không vào mẫu số lỗi.
- Hoặc `gate-card.js` dựng thẻ có khối «chờ lượt CI» với mã 0, giữ mã 2 cho ca thật sự không có gì để trình.

Chỉ ảnh hưởng kho kit (P161 là ca của kit); kho tiêu thụ không chạy P161.
