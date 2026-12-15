# Hạt giống — lượt chấm mang sang kết quả xanh cũ sau khi kho vừa khai biến gán rỗng

**Ngày:** 2026-12-15 · **Gốc:** `_acceptance/eval-chay-dung-moi-truong/` (Cổng Bằng chứng 15/12, mục Ngoài-3 của
`review-findings.md`, chủ kho chọn «mở hợp đồng mới») · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài
(luật 18/09) hoặc chủ kho gọi tên.

## Chỗ đau

Kho chưa khai `feature_loop.eval_blank_env` mà gốc kho có `.env`/`.env.local`: lượt chấm in cờ vàng và báo cáo mang dòng
«kho chưa khai feature_loop.eval_blank_env»; eval có thể xanh nhờ biến lọt. Người làm theo cảnh báo, khai khoá trong
`_acceptance/config.yaml`, rồi chấm lại với `--carry-anchor`. Bước mang sang (`plugins/feature-loop/scripts/carry-plan.mjs`)
chỉ xét `paths`, khối định nghĩa eval và chữ tiêu chí — `config.yaml` không nằm trong `paths` của eval nào — nên eval được
mang sang màu xanh cũ. Lúc này args đã có `evalBlankEnv` nên dòng cảnh báo biến mất: báo cáo trông như mọi eval đã chạy
với biến gán rỗng, trong khi kết quả xanh có từ môi trường bị lọt. Làn ghim theo phần đổi đã tính khoá này vào vân tay môi
trường (`ghim-theo-phan-doi.mjs`); đường mang sang của S4 thì chưa.

## Hướng sửa (chưa chốt)

- Ghi `env_trong` của dòng run-log nguồn và so với `evalBlankEnv` của lượt mới: khác thì không mang sang eval ấy.
- Hoặc đưa `eval_blank_env` vào dấu đầu vào của carry giống vân tay ghim theo phần đổi.

Răng cần có ở cả hai chiều: ca đỏ (vừa khai khoá, lượt sau vẫn mang sang thì phép đo đỏ) và ca im (khoá không đổi thì
mang sang như cũ).

## Ngưỡng mở ô

≥ 1 kho tiêu thụ khai `feature_loop.eval_blank_env` sau một lượt chấm đã chạy không khai, rồi chấm lại có mang sang; hoặc
chủ kho gọi tên.
