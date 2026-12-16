# Hạt giống — thước của hồ sơ mốc gãy theo thời gian dù vật của mốc không đổi

**Ngày:** 2026-12-16 · **Gốc:** `_acceptance/release-3-9-0/` — dòng sổ S3 `d-20261215T104446Z-15`,
`d-20261216T003310Z-17`, `d-20261216T052006Z-19`, S4-r1 `d-20261216T084503Z-20`, và Known limits Ngoài-1, Ngoài-2 chọn ở
Cổng Bằng chứng 16/12 · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

## 1. Người dùng gặp gì

Mỗi lần cắt mốc, chiến dịch ghim lại gặp thước của hồ sơ mốc CŨ báo đỏ, dù hồ sơ ấy đã ký và vật của nó không đổi. Máy
phải sửa thước của hồ sơ đã ký ngay trong vòng mốc mới. Mỗi lần sửa là một ngoại lệ ngoài Out of scope, và có lần phải
xin chủ kho duyệt («Duyệt cả hai», 16/12).

## 2. Bốn hình dạng gặp trong một mốc (3.9.0)

1. **Đo tới HEAD thay vì tới thẻ của chính mốc.** Nhóm `lop-chep` của release-3-8-0 và release-3-7-0 đỏ «tệp đổi mà ghi
   chú KHÔNG kể: lib/evidence-core.cjs scripts/pre-merge-check.sh», vì hai tệp ấy đổi ở cửa sổ 3.9.0. Mốc 3.9.0 sửa bằng
   tham số đỉnh cửa sổ. Hai nhóm `dd-giu` và `goi-doi` của 3.8.0 vẫn đo tới HEAD (Known limits Ngoài-2).
2. **Đọc tệp dưới `pipefail` bằng lệnh thoát sớm.** `git show … | grep -m1` ăn SIGPIPE, làm nhóm `cua-so` đỏ giả
   17/300 lượt dưới tải. Trên một hồ sơ 2 MB, cách đọc cũ sai 50/50 lượt. Đã sửa ở bản của 3.9.0; bản của 3.7.0 và
   3.8.0 vẫn mắc và tái hiện được ở 3.8.0 (Known limits Ngoài-1).
3. **Thước tài liệu đếm số dòng.** AC-8 của va-loi-dot-nen đòi chữ «cờ» trong ba dòng sau «merge-base». Một vòng khác
   xuống dòng lại tài liệu, nghĩa không đổi, chữ trôi xuống dòng thứ tư nên thước đỏ. Đã nới lên bốn dòng. Thước vẫn
   lỏng hơn lời hứa «cùng một câu» (Ngoài-3, chấp nhận, không sửa).
4. **Phụ thuộc thứ tự ghim.** E7 của release-3-8-0 đỏ chỉ vì release-3-7-0 chưa ghim trong cùng chiến dịch.

## 3. Chung một lớp

Thước của hồ sơ mốc đọc trạng thái của kho tại lúc đo, không đọc trạng thái tại thẻ của mốc ấy. Hồ sơ mốc lại là hồ sơ
mà mọi chiến dịch ghim lại sau đó đều chạm tới. Dạng nghiệm đúng tầng có thể là một luật cho khuôn hồ sơ mốc: mọi nhóm
của `chay.sh` nhận đỉnh cửa sổ là thẻ của mốc, và đọc tệp qua một hàm chung không thoát sớm. Cần đo trên năm hồ sơ mốc
gần nhất trước khi chọn.

## 4. Ngưỡng mở lại

≥1 chiến dịch ghim lại nữa phải sửa thước của một hồ sơ mốc đã ký vì một trong bốn hình dạng trên, hoặc một hình dạng thứ
năm cùng lớp.

## 5. Giá nếu để nguyên

Mỗi mốc tốn một hai lần sửa thước ngoài Out of scope (≈ 1–2 giờ máy, gồm ghim lại 50–60 phút mỗi hồ sơ mốc) và có thể
thêm một lượt gọi người để duyệt ngoại lệ.
