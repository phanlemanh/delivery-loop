# Hạt giống — ý ngoài phạm vi gặp ở vòng `luot-cham-khong-xanh-gia`

Gốc: `_acceptance/luot-cham-khong-xanh-gia/` — hồ sơ sửa sáu mục của lượt chấm S4 (issue 156 mục 1, 3, 4, 5 và issue
138 mục 5). Các ý dưới gặp trong lúc làm S3 và sau lượt chấm 1, nằm ngoài sáu mục, nên vào sổ thay vì vào vòng.

Đây là SỔ, không phải ô. Không ý nào dưới đây đã có neo ngoài; ô chỉ mở khi có.

## 1. Ca chiều im so trọn chữ lời gọi với một sha cố định

- **Thấy gì:** EM-2 (`tests/workflows/eval-chay-dung-moi-truong.test.mjs`) và MP-1 (`tests/workflows/may-phu-s4.test.mjs`)
  so từng byte mọi lời gọi tác tử của workflow hôm nay với workflow ở một sha cũ ghim cứng. Kịch bản đường nền nằm trong
  lời gọi, nên vòng này đổi kịch bản là cả hai ca đỏ, dù khoá chúng đo (`eval_blank_env`, `mayPhuS4`) không đổi.
- **Vòng đã làm:** thêm `boDoiKichBanNen` vào `tests/workflows/harness.mjs` — bỏ đúng chuỗi vòng này đổi ở cả hai phía
  rồi mới so; đối chứng dương của MP-1 vẫn xanh. Sổ: dòng `fix` S3 trong `_acceptance/luot-cham-khong-xanh-gia/decisions.jsonl`.
- **Thêm cùng vòng:** CD-7 (`tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`) so từng byte khối DUNG-BANG với gốc vòng cũ,
  LS-7 (`tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`) so từng byte tệp tham số; mỗi ca thêm một phép chuẩn hoá.
- **Vì sao chưa đủ:** mỗi lần đổi kịch bản sau này lại phải thêm một mục vào bộ chuẩn hoá. Đây là hình dạng «thước ghim
  vào thứ sẽ đổi».
- **Ngưỡng mở:** lần thứ hai một vòng phải thêm mục vào `boDoiKichBanNen`.

## 2. Kim tiêm theo chuỗi nguồn ràng buộc chữ của vật

- **Thấy gì:** kim (a) của LC8 (`tests/workflows/luot-cham-khong-chay-lai.test.mjs`) và kim của `luot-sua-giu-du` tìm
  ĐÚNG một chuỗi trong nguồn. Vòng này phải giữ nguyên chữ `chenMucCarry(report.findings, carriedFindings)` và tách phạm
  vi phép mới (chỉ xét tệp mà `lanSua`/`deltaFiles` chưa xét) để kim (a) còn đỏ đúng thông điệp.
- **Vì sao ghi:** khi vật thêm một lớp bảo vệ thứ hai cho cùng tính chất, kim gỡ một lớp không còn đỏ. Hai lối: kim gỡ
  cả hai lớp, hoặc lớp mới nhường phần lớp cũ đã xét (vòng này chọn lối sau).
- **Ngưỡng mở:** một vòng nữa phải uốn vật cho kim của hồ sơ khác còn đỏ.

## 3. Mục trong hợp đồng mang sang mất dòng và chi tiết

- **Thấy gì:** dòng sổ `finding` không ghi `line` và `detail`, nên mục trong hợp đồng mang sang từ lần bị chặn in ở khối
  «Trong hợp đồng» với dòng `?` và chi tiết rỗng. Tên, tệp, AC đủ để người quyết.
- **Ngưỡng mở:** ≥ 1 lần người ở Cổng Bằng chứng phải mở báo cáo của lần bị chặn để biết mục ở dòng nào.

## 4. Lượt thường mang eval `runs: N` đạt không trọn như eval xanh

- **Thấy gì:** eval `runs: 5` đạt 4/5 ghi mã đạt kèm `passes: 4`, lượt đứng ở PENDING-JUDGMENT để người quyết ngưỡng. Lượt
  sau với `--carry-anchor` mang eval ấy như xanh và tín hiệu 4/5 mất. Có từ trước vòng. Vòng này chỉ chặn ở lần thử lại
  sau lần bị chặn (AC-3); lượt thường giữ nguyên vì AC-9 đòi lượt thường không đổi.
- **Ngưỡng mở:** ≥ 1 hồ sơ ở kho tiêu thụ có dòng mang sang trỏ về một dòng `passes < runs`.

## 5. Mục chưa phân loại của lần bị chặn rơi ở lần thử lại

- **Thấy gì:** bước phân loại trả thiếu mục thì mục bị thiếu ghi sổ với `unclassified: true` và không được mang sang lần
  thử lại cùng lượt. Làn tìm lỗi không thấy lại thì lần thử lại ra PASS. Tái hiện 21/12 cùng lúc với Ngoài-3.
- **Vì sao chưa làm:** chủ kho gọi tên Ngoài-3 (mục đã gắn AC, mức nặng). Mục chưa phân loại phải đi qua bước phân loại
  lần nữa, là một đường mới. Đã khai thành giới hạn 6 của hợp đồng.
- **Ngưỡng mở:** ≥ 1 lần thử lại ra PASS mà lần bị chặn liền trước có dòng `finding` mang `unclassified: true`.
