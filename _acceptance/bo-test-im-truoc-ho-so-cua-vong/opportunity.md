---
schema_version: 1
slug: bo-test-im-truoc-ho-so-cua-vong
feature: "Bộ test mà lượt chấm S4 chạy không đổi kết quả khi chỉ hồ sơ của vòng đang chấm đổi: bài kiểm quét hồ sơ thật của kho loại hồ sơ đang chấm, hoặc đứng ở một khoá chỉ chạy trước khi gộp"
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-02T05:37:52Z     # ISO UTC
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: TC9
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng TC9 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt moc-c-0212, mã B3
Mốc: Mốc C (số đặt lúc cắt) — lượt chấm không chạy lại điều đã biết: gom TC9, TC7, và NV2 nếu đã gộp lúc cắt; kho nhận chủ kho quyết ở Cổng Phạm vi của mốc — 11/12/2026.

Bộ test mà lượt chấm S4 chạy không đổi kết quả khi chỉ hồ sơ của vòng đang chấm đổi: bài kiểm quét hồ sơ thật của kho loại hồ sơ đang chấm, hoặc đứng ở một khoá chỉ chạy trước khi gộp

Vì sao: Gốc: kit/_acceptance/anh-ui-check-tren-the-ky/ — hàng AN1, dãy D1 của đợt moc-b-2911 ngày 30/11: lượt chấm 1 PASS 17/17, lượt 2 đỏ ở ba mảnh mjs khi vật không đổi; một ca gọi thẳng hồ sơ đang chấm là «hồ sơ ĐÃ KÝ» sau khi bằng chứng lượt 1 vào cây (đo được), hai ca còn lại cùng dáng nhưng chưa đo. Bộ test của kho kit có các bài tự áp quét mọi hồ sơ thật, nên mỗi lượt chấm ghi bằng chứng là đổi đầu vào của lượt kế — chiều im của nghi thức hai chiều bị thủng, và số lượt không hội tụ. Người chịu: mọi vòng sửa kit, mỗi lượt thừa khoảng 70 phút chạy cộng thời gian chờ khoá.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Kho mẫu do mã sinh có một hồ sơ đang chấm: ghi thêm bằng chứng và đổi trạng thái của chính hồ sơ ấy → mọi khoá của bộ test cho cùng kết quả như trước khi ghi; đổi một hồ sơ KHÁC sang trạng thái sai → bài quét vẫn đỏ, gọi đúng tên hồ sơ ấy (đối chứng); trước khi gộp, khoá kho-rộng xét cả hồ sơ vừa chấm» chưa?
- Kết quả nào là SỐNG: [đề xuất] Kho mẫu do mã sinh có một hồ sơ đang chấm: ghi thêm bằng chứng và đổi trạng thái của chính hồ sơ ấy → mọi khoá của bộ test cho cùng kết quả như trước khi ghi; đổi một hồ sơ KHÁC sang trạng thái sai → bài quét vẫn đỏ, gọi đúng tên hồ sơ ấy (đối chứng); trước khi gộp, khoá kho-rộng xét cả hồ sơ vừa chấm
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Kho mẫu do mã sinh có một hồ sơ đang chấm: ghi thêm bằng chứng và đổi trạng thái của chính hồ sơ ấy → mọi khoá của bộ test cho cùng kết quả như trước khi ghi; đổi một hồ sơ KHÁC sang trạng thái sai → bài quét vẫn đỏ, gọi đúng tên hồ sơ ấy (đối chứng); trước khi gộp, khoá kho-rộng xét cả hồ sơ vừa chấm» khi hết timebox
- Timebox: [đề xuất] 2026-12-11 (mốc Mốc C (số đặt lúc cắt) — lượt chấm không chạy lại điều đã biết: gom TC9, TC7, và NV2 nếu đã gộp lúc cắt; kho nhận chủ kho quyết ở Cổng Phạm vi của mốc)
