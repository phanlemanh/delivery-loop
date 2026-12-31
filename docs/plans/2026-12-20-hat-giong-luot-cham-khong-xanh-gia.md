# Hạt giống — ý ngoài phạm vi gặp ở vòng `luot-cham-khong-xanh-gia`

Gốc: `_acceptance/luot-cham-khong-xanh-gia/` — hồ sơ đóng phần còn hở của lần mang sang ở lượt chấm S4 (issue 156 mục 4, 5
và issue 138 mục 5). Các ý dưới gặp trong lúc làm, nằm ngoài sáu tiêu chí của hồ sơ, nên vào sổ thay vì vào vòng.

Đây là SỔ, không phải ô. Không ý nào dưới đây đã có neo ngoài; ô chỉ mở khi có.

## 1. Ca chiều im so từng byte với một sha cố định

- **Thấy gì:** CD-7 (`tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`) so từng byte khối DUNG-BANG của bộ chấm với gốc một vòng
  cũ. Vòng này đổi khối ấy có chủ đích nên ca đỏ, dù điều nó đo không đổi. EM-2 và MP-1 (`tests/workflows/`) cùng hình dạng với
  kịch bản đường nền.
- **Vòng đã làm:** thêm `boDoiDungBang` vào `tests/workflows/harness.mjs` — thay đúng bốn chuỗi vòng này đổi về chữ cũ rồi mới so.
- **Vì sao chưa đủ:** mỗi lần đổi khối sau này lại phải thêm một mục vào bộ chuẩn hoá. Đây là hình dạng «thước ghim vào thứ sẽ
  đổi».
- **Ngưỡng mở:** lần thứ hai một vòng phải thêm mục vào `boDoiDungBang`.

## 2. Mục trong hợp đồng mang sang mất dòng và chi tiết

- **Thấy gì:** dòng sổ `finding` không ghi `line` và `detail`, nên mục trong hợp đồng mang sang từ lần bị chặn in ở khối
  «Trong hợp đồng» với dòng `?` và chi tiết rỗng. Tên, tệp, AC đủ để người quyết.
- **Ngưỡng mở:** ≥ 1 lần người ở Cổng Bằng chứng phải mở báo cáo của lần bị chặn để biết mục ở dòng nào.

## 3. Lượt thường mang eval `runs: N` đạt không trọn như eval xanh

- **Thấy gì:** eval `runs: 5` đạt 4/5 ghi mã đạt kèm `passes: 4`, lượt đứng ở PENDING-JUDGMENT để người quyết ngưỡng. Lượt
  sau với `--carry-anchor` mang eval ấy như xanh và tín hiệu 4/5 mất. Có từ trước vòng. Vòng này chỉ chặn ở lần thử lại
  cùng lượt (AC-3); lượt thường giữ nguyên vì AC-9 đòi lượt thường không đổi.
- **Ngưỡng mở:** ≥ 1 hồ sơ ở kho tiêu thụ có dòng mang sang trỏ về một dòng `passes < runs`.

## 4. Mục chưa phân loại của lần bị chặn rơi ở lần thử lại

- **Thấy gì:** bước phân loại trả thiếu mục thì mục bị thiếu ghi sổ với `unclassified: true` và không được mang sang lần
  thử lại cùng lượt. Làn tìm lỗi không thấy lại thì lần thử lại ra PASS. Tái hiện 21/12.
- **Vì sao chưa làm:** mục chưa phân loại phải đi qua bước phân loại lần nữa, là một đường mới. Đã khai thành giới hạn 1
  của hợp đồng.
- **Ngưỡng mở:** ≥ 1 lần thử lại ra PASS mà lần bị chặn liền trước có dòng `finding` mang `unclassified: true`.

## 5. Mục đã sửa giữa lần bị chặn và lần thử lại vẫn kéo phán quyết

- **Thấy gì:** lần bị chặn có mục trong hợp đồng; người sửa tệp, commit, rồi thử lại cùng lượt. Mục vẫn được mang: mức nặng cho
  REJECT, mức vừa/thấp cho PENDING-JUDGMENT, dù làn tìm lỗi không thấy lại. Tham số có `tepDoi: true` nhưng khối «Trong hợp
  đồng» không in dấu «tệp đã đổi».
- **Vì sao để lại:** sai về phía chấm thêm, không báo xanh sai. SKILL dặn lần thử lại không sửa mục trong hợp đồng.
- **Ngưỡng mở:** ≥ 1 lượt chấm bị đốt vì một mục đã sửa trước lần thử lại.

## 6. Sang lượt kế mà vật không đổi thì mục trong hợp đồng rơi

- **Đo lại 22/12/2026 trên bản đã gộp 3.11.0:** hai chuỗi còn ra `PASS` ở lượt 2 khi làn tìm lỗi im — «bị chặn, bị chặn, lượt kế» và
  «`REJECT`, chấm lại vẫn `REJECT`, lượt kế». Đã khai thành giới hạn 5 của hợp đồng.
- **Ca thứ tư, mức NẶNG, chạy thử 22/12/2026:** lượt 1 `REJECT` vì một mục nặng trong hợp đồng, bước sửa chỉ chạm một tệp thước, lượt
  kế không mang mục và làn tìm lỗi im → `PASS` ở lượt 2, mục không có trong bản findings. Ra như nhau trên v3.11.0, trên nhánh và
  trên bản sao có nghiệm AC-14. Đối chứng: làn tìm lỗi thấy lại thì lượt 2 `REJECT`. Giới hạn 5 của hợp đồng chưa liệt ca này; nêu ở
  thẻ Cổng Bằng chứng. Hướng sửa: khi không tệp lớp `vat` nào đổi từ lượt trước thì lượt kế cũng mang mục trong hợp đồng.

- **Thấy gì:** lần thử lại vẫn bị chặn thì `s4-args` in «trình thẻ, không chấm tiếp» nhưng vẫn sinh tham số cho lượt kế, và
  lượt kế không mang mục trong hợp đồng. Có từ trước vòng.
- **Ngưỡng mở:** ≥ 1 hồ sơ chấm tiếp sau hai lần bị chặn liền và ra PASS khi lần bị chặn có mục trong hợp đồng.

## 7. Cây sửa dở lúc chấm rồi bỏ

- **Khai thành giới hạn 4 của hợp đồng 22/12/2026**, gồm cả cấu hình sửa dở. Lối sửa: sổ chạy ghi cây lúc chấm có sạch không, lần
  chấm lại không mang eval của lần chấm trên cây dở.

- **Thấy gì:** tệp sửa dở lúc chấm, eval xanh trên bản dở, rồi người bỏ bản dở và thử lại: eval được mang dù nội dung ở commit
  chưa từng được chấm. Phép kiểm chỉ nhìn cây hôm nay; dòng sổ không ghi cây lúc chấm có sạch không. Có từ trước vòng.
- **Ngưỡng mở:** ≥ 1 lượt chấm chạy trên cây còn tệp dở rồi có lần thử lại mang eval.

## 8. Mục nặng mới tìm bị che ở lần thử lại khi bước phân loại trả thiếu — LỖI DO VÒNG NÀY GÂY RA

- **Đã vào hợp đồng 22/12/2026 (AC-12)** — chủ kho trả lại ở Cổng Bằng chứng sau lượt chấm 3. Mục này đóng khi hồ sơ được ký.

- **Thấy gì:** ba điều cùng lúc — lần thử lại có mục mang sang trong hợp đồng, làn tìm lỗi thấy thêm một mục nặng trong hợp đồng, và
  bước phân loại trả thiếu một mục khác. Khối «Trong hợp đồng» của `review-findings.md` khi ấy chỉ còn mục mang sang; mục
  nặng mới chỉ nằm ở `run-log.jsonl`. Lượt vẫn chờ người quyết, không ra `PASS`. Bản `b51865e5a` in mục mới nhưng rơi mục
  cũ. Tái hiện 21/12 ở cả hai bản, có đối chứng.
- **Cách sửa:** `acceptance-verify.js`, lời gọi `dungMucTrongHopDong` nhận mục mang sang cộng mục tươi `inContract` đã qua bác bỏ, tách
  khỏi tập kéo phán quyết (`rejectFindings`). Ca: hàng mới của XG-6 dùng `timLoiSot` ở lần thử lại.
- **Ngưỡng mở:** trước mốc phát hành kế tiếp, hoặc khi chủ kho gọi tên.

## 9. Lần chấm không bị chặn mà cây đổi giữa chừng: chấm lại cùng lượt vẫn rơi mục trong hợp đồng

- **Đã vào hợp đồng 22/12/2026 (AC-13)** — chủ kho trả lại ở Cổng Bằng chứng sau lượt chấm 3. Mục này đóng khi hồ sơ được ký.

- **Thấy gì:** lượt ra `REJECT` hay `PENDING-JUDGMENT` vì một mục trong hợp đồng và có nhãn cây đổi. Chấm lại cùng lượt không mang mục;
  làn tìm lỗi không thấy lại thì ra `PASS`. Có từ trước vòng (`b51865e5a` cũng vậy). Chú thích ở `carry-plan.mjs` ngay trên biến
  `thuLai` nói mục «vẫn mang»: câu ấy chỉ đúng khi lần chấm bị chặn.
- **Cách sửa:** `thuLai` nhận cả lần nguồn cùng lượt có nhãn cây đổi. Ca: hàng mới của XG-6 «nhãn cây đổi».
- **Ngưỡng mở:** ≥ 1 hồ sơ có dòng `cay-doi` ở lần `REJECT` hay `PENDING-JUDGMENT` rồi lần cùng lượt sau đó ra `PASS`; hoặc sửa cùng mục 8.

## 10. Eval khai `carry_inputs` lấy kết quả của lần chấm có cây đổi

- **Thấy gì:** đường mang theo băm đầu vào không bỏ lần chấm có nhãn cây đổi như đường mang theo `paths` của 3.11.0. Khai thành giới
  hạn 3 của hợp đồng; hồ sơ `luot-cham-chi-sinh-khi-vat-doi` cũng để ngoài phạm vi.
- **Ngưỡng mở:** ≥ 1 kho khai `carry_inputs` (22/12/2026: 0/5 kho).

## 11. Thẻ Cổng Phạm vi trình lại còn in dòng sổ thi công đã bị thay

- **Thấy gì:** hồ sơ quay lại Cổng Phạm vi sau khi đã thi công thì khối «Quyết định & trade-off» in cả dòng `S3`, `S4` đã có dòng mới
  mang `supersedes` trỏ tới; chỉ dòng `S1` bị thay là được ẩn. Người duyệt đọc hai câu ngược nhau.
- **Ngưỡng mở:** ≥ 2 hồ sơ trình lại Cổng Phạm vi mà thẻ in dòng đã bị thay.

## 12. CI hạ phán quyết thì luật chấm lại cùng lượt không thấy

- **Thấy gì:** lượt 5 của chính hồ sơ này ra `PENDING-JUDGMENT`, rồi `doc-ci --write` hạ báo cáo xuống `REJECT` vì một ô CI đỏ. Bước sửa
  không chạm sản phẩm, nhưng `s4-args` vẫn tính lượt 6: `xetCungLuot` đọc `verdict` của dòng `round-tally`, mà `doc-ci` không ghi lại
  dòng ấy. Hai hệ quả: một ô CI đỏ vì trạng thái hồ sơ vẫn đốt một lượt, và hai mục trong hợp đồng của lượt 5 không được mang sang.
- **Cách sửa:** `cung-luot.mjs` đọc thêm dòng CI của lượt (`run_id` bắt đầu `ci-`, `exit_code` khác 0) làm nguồn của `REJECT`.
- **Ngưỡng mở:** ≥ 2 lượt bị CI hạ phán quyết mà vật không đổi giữa hai lượt (22/12/2026: 1).

## 13. Tệp kiểm của hồ sơ sửa mà chưa commit: chấm lại cùng lượt vẫn mang màu xanh cũ

- **Thấy gì:** sửa một tệp kiểm của hồ sơ (thư mục `rang/`) mà chưa commit rồi chấm lại cùng lượt, `carry-plan.mjs` vẫn mang kết quả
  xanh cũ của eval, dù chạy thật sẽ hỏng, và không in lời nhắc nào. AC-4 của vòng này chỉ chặn tệp chưa commit khớp `paths` của
  eval. Đây là một đường xanh giả còn lại (`Ngoài-7` của lượt chấm 6, máy ghi từ lượt 5).
- **Chủ kho chọn 23/12/2026 ở Cổng Bằng chứng:** tách thành việc riêng, không sửa trong vòng này.
- **Hướng sửa:** phép so tệp thước của hồ sơ nhìn cả cây làm việc, như AC-4 đã làm cho `paths`.
- **Ngưỡng mở:** ≥ 1 lần chấm lại cùng lượt chạy khi thư mục thước của hồ sơ còn tệp chưa commit và có eval được mang.
