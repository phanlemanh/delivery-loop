# Hạt giống — doc-ci bỏ qua kết quả mới khi CI chạy lại trên cùng lượt

**Ngày:** 2026-12-05 · **Gốc:** `_acceptance/bo-test-doc-tu-ci/` (Cổng Bằng chứng 05/12, mục Ngoài-4 của
`review-findings.md`, chủ kho chọn «mở hợp đồng mới») · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài
(luật 18/09) hoặc chủ kho gọi tên.

## Chỗ đau

Lượt chấm thứ ba của TC10 nêu: khi chủ kho bấm «chạy lại» một lượt CI trên GitHub, mã lượt (`databaseId`) không đổi, chỉ số
lần chạy tăng. `plugins/feature-loop/scripts/doc-ci.mjs` khoá dòng sổ chạy bằng `ci-<mã lượt>-<khoá>` (dòng 183) và bỏ
qua mọi dòng đã có mã ấy (dòng 180). Vì vậy lần chạy lại xanh sau một lần đỏ nhầm không ghi được dòng mới: báo cáo có thể
đã xanh trong khi sổ chạy và thẻ vẫn in bộ test đỏ hoặc chưa đọc được. Người ký đọc thẻ thì tin nhầm.

## Hướng sửa (chưa chốt)

- Đưa số lần chạy (`attempt` của lượt CI) vào khoá dòng sổ, để lần chạy lại là một dòng mới; bên đọc lấy dòng mới nhất.
- Hoặc ghi đè các dòng cũ cùng mã lượt khi kết luận đã đổi. Cách này đụng luật sổ chỉ-thêm nên kém hơn.

Răng cần có ở cả hai chiều: ca đỏ (chạy lại xanh mà thẻ vẫn đỏ thì phép đo đỏ) và ca im (lượt không chạy lại thì không
sinh dòng thừa).

## Ngưỡng mở ô

≥ 1 lần trong một đợt người phải chạy lại CI trên cùng lượt để gỡ một lần đỏ nhầm, và thẻ hay sổ chạy sau đó nói ngược báo
cáo; hoặc chủ kho gọi tên.
