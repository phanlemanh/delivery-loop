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

## 6. Bị chặn hai lần liền rồi sang lượt kế thì mục trong hợp đồng rơi

- **Thấy gì:** lần thử lại vẫn bị chặn thì `s4-args` in «trình thẻ, không chấm tiếp» nhưng vẫn sinh tham số cho lượt kế, và
  lượt kế không mang mục trong hợp đồng. Có từ trước vòng.
- **Ngưỡng mở:** ≥ 1 hồ sơ chấm tiếp sau hai lần bị chặn liền và ra PASS khi lần bị chặn có mục trong hợp đồng.

## 7. Cây sửa dở lúc chấm rồi bỏ

- **Thấy gì:** tệp sửa dở lúc chấm, eval xanh trên bản dở, rồi người bỏ bản dở và thử lại: eval được mang dù nội dung ở commit
  chưa từng được chấm. Phép kiểm chỉ nhìn cây hôm nay; dòng sổ không ghi cây lúc chấm có sạch không. Có từ trước vòng.
- **Ngưỡng mở:** ≥ 1 lượt chấm chạy trên cây còn tệp dở rồi có lần thử lại mang eval.
