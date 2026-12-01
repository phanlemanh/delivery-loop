# Hình tại điểm quyết định — Cổng Phạm vi so-khoa-mot-nguon

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 — phạm vi đổi tên (lối A / lối B) | 2 nhánh rẽ | cần hình: `doc-khoa-va-pham-vi` |
| Đường đọc tên cũ (cấu hình → chuẩn hoá → bộ đọc chung / bash / riêng → cờ vàng, đỏ) | 4 bước nối tiếp | cần hình: `doc-khoa-va-pham-vi` (cùng hình) |
| Hỏi-2 — tên tiếng Anh | dưới ngưỡng: 1 danh sách, 0 nhánh | — |
| Hỏi-3 — giữ khoá đầu ra tu_merge | dưới ngưỡng: 2 lối, không bước nối | — |
| Hỏi-4 — CỘNG bốn phần | dưới ngưỡng: danh sách phê, 0 nhánh | — |
| review_skill — hai bên giữ (s4-args + lượt chấm · pre-merge) | 3 bước nối tiếp | cần hình: `review-skill-hai-ben` |

## Đề bài `doc-khoa-va-pham-vi`
Loại: luồng (flowchart) trái→phải. Nút: `_acceptance/config.yaml` (tên cũ hoặc tên mới) → `chuanHoa` (sổ khoá) → ba bên đọc:
`resolveConfigKey/resolveConfigList` · bash `pre-merge-check.sh` · bộ đọc riêng (dinh-tuyen-may, do-san-tren-nen, gate-card,
gop) → kết quả: giá trị như tên mới · cờ vàng «tên cũ» · đỏ «hai tên khác giá trị». Dải dưới: hai nhánh phạm vi — Lối A
(khuyên: 3 khoá feature_loop + tu_merge, khối ổ cắm vào hạt giống) · Lối B (đổi ~30 tên, +~20 bộ đọc, +1 lượt chấm).

## Đề bài `review-skill-hai-ben`
Loại: luồng. Nút: config khai `feature_loop.review_skill` → `s4-args.mjs` (reviewSkillPath + reviewSkillDeclared; tệp vắng
→ thoát 2) → lượt chấm (khai mà thiếu đường → BLOCKED) → `pre-merge-check.sh` (hồ sơ PASS mà hàng soat-kho ≠ dat →
VIOLATION). Nhánh lọt cũ (#44): args soạn tay không hai trường → bị pre-merge bắt.
