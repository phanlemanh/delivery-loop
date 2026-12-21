# Hạt giống — chỉ trình lại Cổng Phạm vi khi nghĩa của điều đã duyệt đổi

Gốc: `_acceptance/luat-mau-luot-cham-cua-day/` — Hỏi-2 ở sổ bước thiết kế và mục «Out of scope» của `contract.md`: điều
thứ tư của bản nháp luật mẫu. Chủ kho trả lời ở Cổng Phạm vi ngày 21/12/2026 theo khuyến nghị «để sau». Ca thật:
`onehub-inventory/_acceptance/nhan-can-va-doi-nguoi-giu/` (ca 18d) và hàng 18b cùng đợt (trình Cổng Phạm vi bốn lần trong
hai ngày).

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng dưới, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Giữa một vòng, dãy sửa cách chạy một lệnh đo — đổi cờ, đổi thứ tự, bọc lệnh — rồi đưa hợp đồng về `draft` và trình lại
Cổng Phạm vi dù điều đã duyệt không đổi nghĩa. Mỗi lần là một lượt gọi người mà câu trả lời hợp lý duy nhất là «ừ». Ở
năm kho đo ngày 21/12, 8–22 % hồ sơ có từ hai dấu duyệt Cổng Phạm vi.

## 2. Nguyên văn điều 4 (chưa vào khuôn)

> **Chỉ trình lại Cổng Phạm vi khi nghĩa của điều đã duyệt đổi.** Trình lại: thêm hay bớt hành vi hoặc phạm vi, quyền
> hay dữ liệu cá nhân đổi, bỏ một tiêu chí hay một eval, mọi thay đổi làm một phép đo dễ đạt hơn. Không trình lại: chỉ
> sửa cách chạy một lệnh mà lệnh vẫn đo đúng điều cũ — dãy ghi một dòng vào `decisions.jsonl` và báo chủ kho một dòng;
> dòng ấy lên thẻ Cổng Bằng chứng ở khối quyết định chưa duyệt. Không chắc thuộc đường nào thì hỏi chủ kho một câu.

## 3. Vì sao để sau

- **Ít căn cứ nhất trong bốn điều.** Một chuỗi ca, chưa có số sau; chữ của nó ở kho duy nhất đang dùng bị sửa hai lần
  trong sáu ngày. Đưa chữ còn đang đổi vào khuôn thì mỗi lần sửa là một mốc phát hành mọi kho phải nhận.
- **Sai tầng.** Điều này nói về nghĩa chữ ký Cổng Phạm vi của mọi vòng, kể cả vòng ngoài đợt. Tệp luật đợt là tệp phiên
  giám sát được sửa, mà chính khuôn xếp «chữ ký ở cổng» và «phạm vi» vào vùng giám sát không bao giờ có quyền. Chỗ đúng
  của nó, nếu đưa vào kit, là sách vòng — một vòng khác, có ADR.
- **Người làm tự xếp loại phép đo của mình.** Vế «lệnh vẫn đo đúng điều cũ» do chính dãy phán. Lưới hiện có: dòng sổ
  ghi sau dấu duyệt đã tự lên thẻ Cổng Bằng chứng ở khối «CHƯA duyệt» — kit hôm nay đã có đường «không trình lại».

## 4. Hướng nghĩ (chưa phải quyết)

Ba lối đã bày ở Hỏi-2: để sau (đang chọn) · đưa vào khuôn (bốn điều, thêm một ngưỡng) · bật theo lựa chọn (nguyên văn
vào sách hướng dẫn của gói như đoạn mẫu). Lối thứ tư, đúng tầng hơn: một điều khoản trong sách vòng kèm phép phân loại
do MÁY làm — so `evals.yaml` trước và sau, chỉ `cmd` đổi mà `criterion`, `expected`, `paths` giữ nguyên thì là «đổi cách
chạy» — để dãy không tự xếp loại phép đo của mình. Đó là thay đổi CỘNG, cần chủ kho duyệt và một ADR.

## 5. Ngưỡng mở lại

Trong một đợt mở sau ngày luật mẫu ba điều lên nhánh chính, từ ba lần trở lên một hồ sơ trình lại Cổng Phạm vi (dấu
duyệt thứ hai trong `decisions.jsonl`) mà giữa hai dấu duyệt `contract.md` không đổi dòng tiêu chí nào và `evals.yaml`
chỉ đổi `cmd`.

## 6. Giá nếu để nguyên

Mỗi lần gặp: một lượt gọi người ở Cổng Phạm vi và quãng chờ của nó; không phán quyết nào sai. Các đợt giữ cách đang làm.
