# Điểm quyết định — release-3-5-0 (Cổng Phạm vi)

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 — số 3.5.0 hay 4.0.0 | 1 nhánh rẽ, không bước nối tiếp | dưới ngưỡng N5 |
| Hỏi-2 — kho nào nhận (Inventory · crm · Quỹ hàng) | 1 nhánh rẽ, không bước nối tiếp | dưới ngưỡng N5 |
| Hỏi-3 — giữ mốc tới khi sửa lỗ Ngoài-1 của TC7, hay cắt ngay kèm ghi chú lỗ và đường lui `--no-carry` | 2 nhánh rẽ (cắt ngay · giữ mốc chờ vòng sửa) | **cần hình** → `duong-di-moc.html` |
| Hỏi-4 — sau gộp: job `tests` trên commit gộp xanh → đẩy thẻ `v3.5.0` → `kiem-ban-cai --ref v3.5.0` → bản phát hành Latest | 4 bước nối tiếp, khó đảo | **cần hình** → `duong-di-moc.html` |

2 điểm vượt ngưỡng, chung một hình.

## Đề bài hình `duong-di-moc` (flowchart, một trang)

Tên hình: «Đường đi của Mốc C (3.5.0 đề xuất) — từ Cổng Phạm vi tới bản phát hành».

Mười một bước nối tiếp: Cổng Phạm vi (lượt gọi người 1) → nâng số (năm gói lõi lên 3.5.0 đề xuất; `dispatch`, `roadmap`,
`knowledge` chỉ đổi số; `diagram-design` giữ 3.0.0) + CHANGELOG + lộ trình → làn ghim lại một lần cho 14 hồ sơ (AC-7) →
lượt chấm (AC-1…AC-9) → PR mốc → Cổng Bằng chứng (lượt gọi người 2) → gộp → `tests` trên commit gộp → chuỗi Hỏi-4 ba nút khó đảo.
Nhánh rẽ: Hỏi-3 «giữ mốc chờ vòng sửa Ngoài-1» quay về nút nâng số khi vòng ấy gộp (máy khuyên «cắt ngay»); nhánh chính
tiến giữa vòng (PR đổi `plugins/` → lối B của 3.1.1 · PR chỉ tài liệu #82, #83 → gộp vào, không ghim lại); đỏ ở nút 3, 4 → sửa rồi chạy lại.
