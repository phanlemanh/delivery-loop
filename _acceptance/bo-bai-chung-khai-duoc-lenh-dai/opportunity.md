---
schema_version: 1
slug: bo-bai-chung-khai-duoc-lenh-dai
feature: Kho khai một lần thời lượng của từng bộ bài chung theo tên trong danh sách bộ bài của vòng, và lượt chấm chạy bộ bài ấy theo đường lệnh dài đã có; kho không khai thì lượt chấm không đổi gì
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-11T10:42:30Z     # ISO UTC   — chủ kho gõ «Làm các issue 128,129,130 hết rồi khép một lần.» ở phiên giám sát 11/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: NM11
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng NM11 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Mốc: chưa gắn — việc này chưa thuộc mốc nào của kế hoạch; gắn nó vào một mốc, hoặc ghi vì sao chưa.

Kho khai một lần thời lượng của từng bộ bài chung theo tên trong danh sách bộ bài của vòng, và lượt chấm chạy bộ bài ấy theo đường lệnh dài đã có; kho không khai thì lượt chấm không đổi gì

Vì sao: Gốc: kit/_acceptance/lenh-dai-chay-rieng/ — hồ sơ ấy khai giới hạn «bộ bài chung chưa khai được lệnh dài». Ở onehub-inventory 06–11/12: 13 trong 93 lượt chấm của các hồ sơ đã gộp kết thúc bị chặn, ít nhất 10 vì bộ e2e của kho chạy 24 phút vượt trần 10 phút của công cụ chạy lệnh (issue 129 của kho kit). Lối tạm hôm nay phải lặp ở từng hồ sơ. CỘNG một khoá cấu hình — chủ kho gọi tên 11/12.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Kho khai thời lượng cho một bộ bài chung: lệnh của bộ bài ấy đi đường lệnh dài, không bị chia mảnh và không vào đường thường; kho không khai: đề bài của lượt chấm giống hệt trước; giá trị ngoài khoảng hợp lệ bị từ chối với thông điệp nêu tên khoá» chưa?
- Kết quả nào là SỐNG: [đề xuất] Kho khai thời lượng cho một bộ bài chung: lệnh của bộ bài ấy đi đường lệnh dài, không bị chia mảnh và không vào đường thường; kho không khai: đề bài của lượt chấm giống hệt trước; giá trị ngoài khoảng hợp lệ bị từ chối với thông điệp nêu tên khoá
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Kho khai thời lượng cho một bộ bài chung: lệnh của bộ bài ấy đi đường lệnh dài, không bị chia mảnh và không vào đường thường; kho không khai: đề bài của lượt chấm giống hệt trước; giá trị ngoài khoảng hợp lệ bị từ chối với thông điệp nêu tên khoá» khi hết timebox
- Timebox: …
