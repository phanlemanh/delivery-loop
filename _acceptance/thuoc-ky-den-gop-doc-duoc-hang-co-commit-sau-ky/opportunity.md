---
schema_version: 1
slug: thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky
feature: Thước «ký → gộp» của gói Điều phối trả đủ giờ ký, giờ gộp và số phút cho hồ sơ có commit nằm sau chữ ký trên nhánh (ghim lại, kéo nhánh chính vào, cập nhật bằng chứng), không chỉ cho hồ sơ gộp ngay sau chữ ký; hồ sơ thước đang đọc đúng thì ra đúng số cũ
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-11T10:42:30Z     # ISO UTC   — chủ kho gõ «Làm các issue 128,129,130 hết rồi khép một lần.» ở phiên giám sát 11/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: NM10
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng NM10 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Mốc: Mốc F — hàng gắn vào mốc ở commit 8699b1525 (PR #132), sau khi ô này mở; dòng trước đó ghi «chưa gắn».

Thước «ký → gộp» của gói Điều phối trả đủ giờ ký, giờ gộp và số phút cho hồ sơ có commit nằm sau chữ ký trên nhánh (ghim lại, kéo nhánh chính vào, cập nhật bằng chứng), không chỉ cho hồ sơ gộp ngay sau chữ ký; hồ sơ thước đang đọc đúng thì ra đúng số cũ

Vì sao: Gốc: onehub-inventory/_acceptance/cot-thu-hai-chi-noi-chon/ — PR #249 ký → gộp 12 giờ 48 phút đo tay, sổ đợt studio ghi rỗng (issue 128 của kho kit). Trên 34 hồ sơ của kho ấy gộp từ 06/12: thước trả rỗng ở 25, đúng các hồ sơ chậm (trung vị tính lại 3,4 giờ, dài nhất 18,5 giờ); 9 hồ sơ thước đọc được có trung vị 0,2 giờ. Thước này là thước của đích «gộp được», và hai hạt giống 25/10 và 23/11 đã chờ đúng ngưỡng «thêm một lần thước vắng».

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Trên một kho dựng bằng mã trong lượt chạy: hồ sơ có commit sau chữ ký rồi mới gộp ra đủ bốn số, khớp số tính tay; hồ sơ gộp ngay sau chữ ký và hồ sơ ký thẳng trên nhánh chính ra đúng số cũ; hồ sơ chưa gộp vẫn rỗng» chưa?
- Kết quả nào là SỐNG: [đề xuất] Trên một kho dựng bằng mã trong lượt chạy: hồ sơ có commit sau chữ ký rồi mới gộp ra đủ bốn số, khớp số tính tay; hồ sơ gộp ngay sau chữ ký và hồ sơ ký thẳng trên nhánh chính ra đúng số cũ; hồ sơ chưa gộp vẫn rỗng
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Trên một kho dựng bằng mã trong lượt chạy: hồ sơ có commit sau chữ ký rồi mới gộp ra đủ bốn số, khớp số tính tay; hồ sơ gộp ngay sau chữ ký và hồ sơ ký thẳng trên nhánh chính ra đúng số cũ; hồ sơ chưa gộp vẫn rỗng» khi hết timebox
- Timebox: …
