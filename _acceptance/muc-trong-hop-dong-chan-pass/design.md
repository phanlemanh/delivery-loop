# Thiết kế: mục trong hợp đồng chặn PASS

Ô: `_acceptance/muc-trong-hop-dong-chan-pass/opportunity.md` (Cổng Đáng `build`, 14/12). Mã ở `v3.8.0` (`5c653064`).

## Vấn đề, đọc lại trên mã và số

- **Ngả 1 — PASS khi còn mục trong hợp đồng mức vừa/thấp.** `acceptance-verify.js` chỉ đặt REJECT từ mục trong hợp đồng
  mức `high`; mục `medium`/`low` đã qua bác bỏ vẫn để verdict `PASS`. Đo 14/12 trên nhánh chính ba kho: hồ sơ có báo cáo
  PASS mà `review-findings.md` còn mục «Trong hợp đồng» — onehub-inventory 13/170, crm 42/375, kho này 53/281 (108/826,
  13 %). Người ký đã thấy và tự quyết các mục ấy ở Cổng Bằng chứng theo hai lối: «ký với giới hạn — mục trong hợp đồng
  ghi Known limits» (`vu-trang-goal-luc-goi-ten#d-20260903T123747Z-ky`, `glob-thoat-ngoac#d-20261009T125512Z-11`) và
  «trả — sửa AC-5 rồi chấm lượt 2» (`bo-kiem-xanh-o-kho-moi#d-20261117T110627Z-31`). Lỗ thật nằm ở chữ PASS: nó nói
  «sạch» trong khi một người phải quyết.
- **Ngả 2 — lối máy thông.** `khong-can-nguoi.mjs` (và bản bash song sinh trong `pre-merge-check.sh`, giữ bằng phép so
  LV5) chỉ thông hồ sơ verdict `PASS`. Nên một khi ngả 1 không còn ra PASS, lối máy thông tự đóng ở CẢ HAI bản đọc mà
  không phải sửa bản nào. Phần còn hở là thẻ: `gate-card.js` chỉ in khối «Trong hợp đồng» và bảng điều kiện khi hồ sơ
  `implemented`/`verified`, nên hồ sơ `machine-cleared` (đời cũ, như `e2e-main-het-gio`) mất khối.
- **Ngả 3 — lần chạy lại cùng lượt làm rơi mục.** Đọc lại run-log thật của 14a (`onehub-inventory/_acceptance/ghi-cuoc-goi/`):
  lần BLOCKED của lượt 2 (04:40:57) ghi 15 dòng finding — 5 mục mới, cả năm **ngoài** hợp đồng (ô ghi «trong hợp đồng»
  là nhầm), 10 mục mang từ lượt 1. Lần chạy lại lượt 2 (05:38:42) chỉ còn 10 mục mang từ lượt 1: `carry-plan.mjs` lấy
  `prevRound = round - 1`, nên lần chạy lại CÙNG lượt không thấy lần BLOCKED. Mục trong hợp đồng của lần BLOCKED đã có
  đường riêng (`s4-args` đẩy sang lượt kế khi có — `findingTrong`), không thuộc lỗ này.
- **Ngả 4 — kho không khai quy trình soát.** Kit đã chặn khi kho KHAI `feature_loop.review_skill` mà lượt thiếu đường
  (`so-khoa-mot-nguon`). onehub-inventory có `.claude/skills/review-change/SKILL.md` mà không khai khoá — đúng tầng là kho
  thêm một dòng cấu hình, không phải kit đoán tên skill của kho.

## Lựa chọn

1. **Mục trong hợp đồng mức vừa/thấp → verdict `PENDING-JUDGMENT`** (mức nặng giữ REJECT như cũ). Câu hỏi cho người
   (Hỏi-1, sổ S1): lối khác là REJECT mọi mức — máy tự sửa, nhưng 13 % vòng thêm ít nhất một lượt chấm và người mất lối
   «ký với giới hạn» đang dùng. `PENDING-JUDGMENT` đúng nghĩa đã có («máy chạy xong, một người phải quyết»), không đẻ lượt
   chấm, và tự đóng lối máy thông ở cả hai bản đọc.
2. **Không sửa `khong-can-nguoi.mjs` hay `pre-merge-check.sh`.** Vế verdict PASS của hai bản đã chặn; sửa bản bash là
   chạm `t3_paths` mà không thêm điều gì cho hồ sơ mới. Giới hạn khai: hồ sơ `machine-cleared` đời cũ không bị đánh giá
   lại — thẻ in khối của nó (lựa chọn 3).
3. **Thẻ đọc khối «Trong hợp đồng» và bảng điều kiện ở cả `machine-cleared`**; tiêu đề khối thôi nói «chỉ lỗi mức nặng
   mới kéo phán quyết về trả lại», nói hai lối của người: trả lại để máy sửa · ghi giới hạn rồi ký.
4. **Carry theo lần chạy, không theo số lượt.** Nguồn mang sang = lần chấm gần nhất đã đi tới phán quyết sau phân loại
   (có dòng `bang-dieu-kien` cùng `ts` với dòng `round-tally`), bất kể số lượt; lần chết sớm (không dòng ấy) bỏ qua, lấy
   lần trước nó. Lượt có hai lần chạy không còn bị gộp đôi.
5. **Ngả 4 ra khỏi kit** — việc của kho tiêu thụ: onehub-inventory khai `feature_loop.review_skill`.

## Đường đọc-cũ

Báo cáo PASS đời cũ mang mục trong hợp đồng: không lưới nào đổi phán quyết, không bắt migrate; thẻ in khối như hôm nay
(và nay cả ở `machine-cleared`). Run-log đời cũ không có `bang-dieu-kien`: bộ chọn lần chạy rơi về `round - 1` như cũ.
