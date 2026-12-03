# Hạt giống — đường nền chết giữa chừng mà thẻ vẫn báo «đang đo»

**Ngày:** 2026-12-03 · **Gốc:** `_acceptance/duong-nen-mot-lan-cho-mot-commit/` (mục Ngoài-4 và Ngoài-6 của
`review-findings.md`, mức vừa; chủ kho chọn «mở hợp đồng mới» cho cả hai ở Cổng Bằng chứng ngày 02/12, dòng sổ
`d-20261202T224806Z-27` và `d-20261202T224806Z-28`) · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài
(luật 18/09) hoặc chủ kho gọi tên.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Hai mục cùng một gốc nên gom một hạt giống, đúng như dòng sổ `-28` ghi.

## Lỗi

Vòng NV2 cho tệp nền của hồ sơ mang trạng thái `nen: dang-do` từ lúc đường nền bắt đầu chạy, để thẻ Cổng Phạm vi được
trình khi nền còn đo. Trạng thái ấy không có đường ra khi tiến trình đo chết:

1. Tiến trình đường nền bị tắt hay lỗi giữa chừng (app khởi động lại, máy ngủ, lệnh nền bị thu hồi) thì tệp nền giữ
   `nen: dang-do` vĩnh viễn (`plugins/feature-loop/scripts/duong-nen.mjs`).
2. Thẻ Cổng Phạm vi đọc tệp ấy thành «Nền: đang đo», và lời thuật của thẻ bảo «thẻ không chờ nó, không có gì phải làm»
   (`plugins/acceptance-gate/commands/acceptance-card.md`, `plugins/acceptance-gate/scripts/gate-card.js`). Trước vòng
   NV2 ca này hiện cờ thiếu số liệu nền.
3. Thẻ Cổng Bằng chứng của hồ sơ chưa có chữ ký vẫn in nền «đang đo» (`gate-card.js`, hằng `NEN_G2`), nhưng dòng đỏ
   của nền thì không bao giờ lên thẻ, vì một lần nền đã chết không bao giờ có kết quả.

Người ký thấy «đang đo» ở cả hai cổng và không phân biệt được nền đang chạy với nền đã chết; họ có thể ký khi số liệu
nền sẽ không bao giờ về.

## Đã gặp ngoài đời

Ngày 02/12 khoảng 23:09Z, ở chính đợt `moc-c-0212`: app khởi động lại làm chết tiến trình đường nền của hàng TC7 (dãy D1).
Khoá `duong-nen` vẫn đứng tên worktree cũ với hạn thuê tới 00:46Z, phiên thợ đứng yên, không sự kiện nào báo giám sát.
Người phát hiện là giám sát khi đọc danh sách tiến trình. Ca này là nền của vòng thi công, chưa phải tệp `dang-do` trên
thẻ, nhưng cùng một lẽ: không ai được báo khi tiến trình đo nền chết.

## Đường lui hôm nay

Chạy lại nền với `--chay-lai`. Lối này chỉ có khi ai đó đã biết nền chết.

## Hướng sửa (để vòng sau chốt)

- Tệp nền ghi dấu sống của tiến trình đo (mã tiến trình và mốc giờ chạm gần nhất). Bộ đọc thẻ thấy `dang-do` mà dấu
  sống cũ quá một ngưỡng thì in «nền đã dừng giữa chừng — chạy lại», không in «đang đo».
- Ở gói điều phối: khoá `duong-nen` hết nhịp mà tệp nền còn `dang-do` thì thành một sự kiện cần giám sát phản hồi.
- Câu hỏi cho vòng đó: dấu sống đọc từ tệp nhịp của khoá (đã có ở kho bật điều phối) hay từ một trường riêng của tệp
  nền (cần cho kho không bật điều phối). Cân trên mọi kho (luật 26/09): kho không bật điều phối vẫn phải thấy nền chết.

Phép đo cần có: ca dựng tệp nền `dang-do` có dấu sống cũ → thẻ in dòng «đã dừng giữa chừng» và KHÔNG in «không có gì
phải làm»; đối chứng dấu sống mới → thẻ in «đang đo» như hôm nay; kim tiêm bỏ phép so tuổi phải đỏ đúng thông điệp.

## Ngưỡng mở ô

≥1 hồ sơ ở một kho tiêu thụ qua Cổng Bằng chứng khi tệp nền của nó còn `nen: dang-do`, đếm bằng
`grep -l 'nen: dang-do' _acceptance/*/duong-nen.md` đối chiếu với trạng thái hồ sơ đã ký.
