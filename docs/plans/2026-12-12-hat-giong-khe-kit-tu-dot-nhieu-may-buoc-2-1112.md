# Hạt giống — các khe của kit đo được ở đợt `nhieu-may-buoc-2-1112`

Gốc: `_acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/` và `_acceptance/bo-bai-chung-khai-duoc-lenh-dai/` — hai hồ
sơ đã gộp của đợt (PR #131, PR #133) có đoạn ký → gộp dài nhất; số đo lấy từ sổ lách tay của giám sát đợt (`BAO-CAO.md`
trong thư mục đợt, 20 dòng), sổ sự kiện của đợt và lệnh đếm của gói điều phối, ngày 11–12/12/2026.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Một phát hiện của đợt đã có hạt giống riêng, không ghi lại ở đây:
`2026-12-12-hat-giong-muc-bam-gop-khong-danh-thuc-giam-sat.md` (mục «chờ người bấm gộp» làm lịch 30 phút đánh thức giám
sát về một việc giám sát không làm được).

Số nền của đợt: tám hàng, tám PR đã gộp, mở 03:07Z 11/12, hàng cuối gộp 05:31Z 12/12. Năm hàng gốc (NM1, NM3, NM7, NM8,
NM9) và ba hàng chủ kho gọi vào giữa đợt từ issue 128, 129, 130 (NM10, NM11, NM12). Lệnh đếm: 11 lượt gọi chủ kho trên
tám hàng; ký → gộp đo được ở năm hàng, trung vị 13 phút, lớn nhất 14 phút; ba hàng nằm ở «chưa đo» (NM7, NM11, NM8).
Quyền gộp theo bản uỷ quyền được dùng 3 lần. Suốt đợt có một đợt khác, ở một kho khác, chạy trên cùng máy.

## A. Ba hàng «chưa đo» của thước ký → gộp chính là ba hàng dài nhất

Con số «trung vị 13 phút» đúng cho năm hàng đi thẳng, và không nói gì về ba hàng mà đoạn sau chữ ký tốn nhất:

| Hàng | Mốc đầu | Gộp | Thực tế | Thước báo |
|---|---|---|---|---|
| NM7 | máy tự thông qua ~07:40Z 11/12 | 09:38Z | ~118 phút | chưa đo |
| NM11 | chủ kho gõ chữ ký ~14:50Z 11/12 | 22:46Z | ~8 giờ | chưa đo |
| NM8 | commit chữ ký 22:52Z 11/12 | 05:31Z 12/12 | 6 giờ 39 phút | chưa đo |

- **Cả ba đều có commit sau chữ ký** (gộp nhánh chính vào nhánh, ghim lại). Hàng NM10 của chính đợt này nhắm đúng ca
  «có commit sau ký» và đã gộp 14:45Z 11/12; lệnh đếm chạy lại sau khi cả tám hàng gộp vẫn xếp ba hàng vào «chưa đo».
  Chưa tách được vì sao: lệnh đếm của đợt chạy lõi chép lúc mở, hay ca của ba hàng này khác ca NM10 đã chữa.
- **Điểm mù thứ hai, kể cả khi đo được.** Thước bắt đầu ở commit chữ ký. Ở NM11 chủ kho gõ chữ ký ~14:50Z mà commit chữ
  ký ghi 19:31Z, vì phiên của dãy chờ khoá chấm cấp máy để chạy một làn trước khi commit. Đo từ commit ra ~3 giờ 15
  phút, thiếu ~4 giờ 40 phút chờ. Khe này đã ghi ở mục C của `2026-12-09-hat-giong-khe-kit-tu-dot-va-dieu-phoi-0712.md`;
  đây là lần đo thứ hai.
- **Bước đầu của vòng:** chạy lệnh đếm của bản có NM10 trên lịch sử nhánh chính của đợt này, đọc lý do «chưa đo» của
  từng hàng.

## B. Sau chữ ký, mỗi PR vào nhánh chính làm hỏng bằng chứng đã ký của PR khác

Dây chuyền lặp ở cả ba hàng dài: PR khác gộp → nhánh xung đột ở hai trang bản đồ vẽ lại (`PRODUCT-MAP.md`,
`LO-TRINH.html`) → gộp nhánh chính vào nhánh → bằng chứng hoá cũ → ghim lại → ghim lại đòi khoá chấm cấp máy → trong lúc
chờ, PR khác lại gộp.

- NM7: gộp nhánh chính (thay đổi của dãy khác trong cùng gói) → ghim lại ~75 phút và một vòng CI.
- NM11: xung đột hai lần (sau NM10, sau NM12), một lượt ghim lại bỏ giữa chừng vì NM12 gộp giữa lượt, một lượt trọn
  (~50 phút).
- NM8: một lượt ghim lại 72 phút bị ngắt (mục C), một lượt trọn 54 phút.

Liên hệ: `2026-12-08-hat-giong-ghim-ngay-truoc-gop.md`, `2026-10-03-hat-giong-lan-ky-truoc-ban-do.md` và mục D của hạt
giống đợt `va-dieu-phoi-0712`. Đợt này thêm số: ba trong tám hàng, và cả ba lần nguyên nhân trực tiếp là trang bản đồ
chứ không phải mã của hàng.

## C. Vòng khoá chết ba cạnh ở hồ sơ đã ký — một lượt gọi người ngoài thiết kế

NM8, sau chữ ký, phải gộp nhánh chính vào nhánh rồi ghim lại:

1. Một phép đo của hồ sơ đọc kết quả ô CI của bộ ca điều phối trên đúng commit đang kiểm (chủ kho chọn đọc CI thay vì
   chạy lại ở máy chấm, vì ba ca của bộ chỉ đỏ khi máy tải cao — mục F).
2. CI chỉ chạy khi commit gộp đã được đẩy lên.
3. Lưới trước khi đẩy chặn commit ấy vì bằng chứng còn cũ. Hồ sơ đã ký nên lưới không xếp nó vào lớp «dở theo thiết kế».

Hệ quả đo được: phép đo ngủ chờ một lượt CI không thể xuất hiện, trong lúc dãy giữ khoá chấm cấp máy (72 phút, đợt kia
đứng chờ). Không tín hiệu nào của máy báo; giám sát thấy bằng cách đọc tiến trình. Phiên của dãy không lách lưới và xin
chủ kho tự đẩy nhánh từ terminal: một lượt gọi người ngoài thiết kế, sau chữ ký, cộng 33 phút chờ người và một lượt
ghim lại phải chạy lại trọn.

Cùng lớp, nhẹ hơn (NM7): lưới trước khi đẩy chặn lệnh commit và đẩy viết gộp một dòng khi bằng chứng chưa commit; tách
hai lệnh thì qua.

**Hình dạng nghiệm, chưa chọn.** (a) Lưới trước khi đẩy nhận lớp «đã ký, vừa gộp nhánh chính, đang chờ ghim lại» là dở
theo thiết kế. (b) Phép đo đọc CI thoát ngay với thông điệp riêng khi commit chưa có trên máy chủ, không ngủ chờ. (c)
Nghi thức ghim lại sau ký đẩy commit gộp trước, ghim sau. Cả ba chạm lưới dùng chung, phải cân trên mọi kho.

## D. Khoá chấm cấp máy giữa hai đợt — lần đo thứ hai, bản sửa chưa tới nơi chạy

Ngưỡng mục A của hạt giống đợt `va-dieu-phoi-0712` («thêm ≥ 1 đợt mà một đơn chờ khoá cấp máy quá 60 phút trong lúc
đợt khác nhả rồi lấy lại») đã chạm:

| Dãy · lượt | Đơn vào hàng | Được cấp | Chờ | Phía của chữ ký |
|---|---|---|---|---|
| D3, D2, D1 · làn máy, lượt chấm 5, lượt chấm đầu | 14:48Z, 14:51Z, ~15:52Z 11/12 | 19:30Z | tới 4 giờ 42 phút | D3 sau ký, D2 và D1 trước ký |
| D2 · ghim lại NM8 | 22:55Z 11/12 | 01:53Z 12/12 | 2 giờ 58 phút | sau ký |
| D2 · ghim lại NM8, lần hai | 03:47Z 12/12 | 04:20Z | 33 phút | sau ký |

- Trong quãng 4 giờ 42 phút, đợt kia nhả rồi lấy lại khoá năm lần. Ở quãng thứ hai, dãy của đợt kia gia hạn khoá hai
  lần trong lúc đơn 60 phút của đợt kit đang xếp: đơn gia hạn không nhìn thấy hàng chờ của đợt khác.
- **Bản sửa đã có mà không có hiệu lực.** Hàng NM3 của chính đợt này (hàng chờ cấp máy) gộp 05:31Z 11/12. Đợt kit chạy
  lõi chép lúc mở, tức bản trước khi NM3 gộp; kho kia chạy bản đã cài 3.7.0. Một bản sửa gộp giữa đợt không tới được
  đợt đang chạy lẫn kho khác cho tới mốc phát hành kế.
- **Chiều ngược xảy ra ngay** khi khoá về đợt kit (19:30Z): đơn 190 phút của đợt kia có thể bị bỏ đói. Lần này tin nhắn
  giữa hai phiên giám sát gỡ được: hai bên tự áp thứ tự theo giờ xin, đợt kia cho các dãy rút đơn trong lượt của D2, và
  cho D2 chen một lượt tới 60 phút. Đây là thoả thuận bằng lời giữa hai phiên, không máy nào giữ; ở đợt
  `va-dieu-phoi-0712` cùng cách ấy không có tác dụng.
- Câu hỏi ưu tiên giữa hai đợt giám sát gửi chủ kho hai lần (15:09Z, 16:23Z) không có trả lời; đóng vì sự việc tự qua.
- **Bước đầu của vòng:** đo lại khi cả hai kho chạy bản có NM3; đọc mã xem bản ấy có chặn gia hạn khi đợt khác đang chờ.

## E. Lượt chấm đầu đỏ vì ca soát chung của chính hồ sơ

Ca soát chung P161 đỏ ở lượt chấm đầu của hồ sơ: commit được chấm mang trạng thái «đã làm xong» mà chưa có báo cáo lượt
chấm. Mỗi lần tốn thêm một lượt chấm. Đã vấp ở NM1, NM7 (hai lần — ô CI dựng thẻ đỏ vì bằng chứng commit trước lượt đọc
CI, hạ lượt chấm đạt thành không đạt), NM8 (lượt 3) và NM10. NM12 là hàng duy nhất của đợt không vấp. NM8 đi tới lượt
chấm 5, chủ kho phải cho thêm vòng 4 và vòng 5 (hai lượt gọi người ngoài thiết kế). Hai mô tả trên có thể là một lớp;
chưa đối chiếu.

## F. Ca chập chờn khi máy tải cao

- Hai ca của bộ giữ nhịp («lệnh bọc: mã thoát, SIGTERM, ngoài đợt») và ca GT-07 (h), lúc tải máy ~35 (NM7, lượt chấm
  2). Nối `2026-10-20-hat-giong-gt07-chap-chon.md`.
- Ca DP1-03 của bộ đóng gói: đỏ trong lượt chấm, chạy riêng thì xanh (NM12).
- Ba ca của bộ điều phối chỉ đỏ khi máy tải cao (NM8); chủ kho chọn đọc kết quả từ CI thay cho chạy ở máy chấm, và
  chính lối ấy là cạnh thứ nhất của mục C.

Liên hệ: `2026-10-03-hat-giong-suite-chap-chon-ho-so-khac-khoa-the.md`. Hai đợt chung một máy là nguồn tải.

## G. Khe lẻ của gói điều phối và của thẻ

- **Thêm hàng bằng mã lộ trình.** `hang them <mã>` ở đợt không khai nguồn hàng im lặng coi mã là câu việc: hàng mang
  slug «nm10», không mã, không tệp. Giám sát sửa tay ba dòng trong tệp hàng của đợt. Nối
  `2026-10-28-hat-giong-hang-them-lay-tron-hang-lo-trinh.md`.
- **Kế hoạch từng dãy báo «xong» cho dãy đã ký chưa gộp.** Từ 22:51Z 11/12 lệnh nối lại báo dãy D2 «không còn hàng —
  xong» trong khi NM8 còn 6 giờ 40 phút nữa mới gộp. Cùng lớp với mục C của hạt giống đợt `va-dieu-phoi-0712`; đợt này
  chạy lõi chép lúc mở nên chưa biết bản mới còn không.
- **Bộ phát lịch báo lỗi lấy nhánh chính** bốn lần trong ngày 11/12; thử tay thấy máy không phân giải được tên máy chủ
  ba lần rồi thông. Mạng của máy, không phải gói; ghi để đếm.
- **Thẻ chỉ đọc mục «Đường đo» khi viết bằng gạch đầu dòng**; viết bảng thì thẻ báo nhầm là thiếu (NM10, NM12).
- **Lệnh đo vòng gom nhật ký phiên của worktree khác** vào cửa sổ giờ máy của vòng, làm giờ máy và token của vòng bị
  thổi phồng (NM12). Chạm dòng 4–5 của năm dòng số.

## H. Lời chủ kho trong hàng lộ trình do máy viết

Khi đưa ba issue vào đợt, giám sát ghi vào hàng lộ trình và ô của NM11, NM12 câu «CỘNG … — chủ kho gọi tên 11/12». Lời
chủ kho chỉ là «Làm các issue 128,129,130 hết rồi khép một lần.»; phê phần CỘNG thuộc Cổng Phạm vi của từng hàng. Phản
biện của NM12 bắt được, chủ kho phê ở Cổng Phạm vi của hai hàng. Lớp: máy phát ngôn hộ quyết định ở một chỗ không có
răng nào đọc — dòng `decided_by` có khuôn, câu văn trong hàng lộ trình thì không.

## Giới hạn của số đo

- Giờ lấy từ sổ sự kiện của đợt, tệp chủ khoá cấp máy, lịch sử nhánh và GitHub; phút làm tròn. Mốc «chủ kho gõ chữ ký»
  của NM11 lấy từ ghi chép của giám sát, không có dấu máy.
- Mục E đếm theo báo cáo của các phiên dãy, giám sát không chạy lại ca P161.
- Mục A, D và dòng hai của mục G chưa đo trên bản có các vá gộp trong chính đợt này.
- 11 lượt gọi chủ kho là số của lệnh đếm; chưa đối chiếu nó có gồm ba lượt ngoài thiết kế nêu ở mục C và E không.

## Ngưỡng mở ô

- **A:** sau mốc mang NM10, ≥ 1 hàng có commit sau ký còn nằm ở «chưa đo». Đếm hôm nay trên bản của đợt: 3 hàng.
- **B:** ≥ 1 đợt nữa có hàng đã ký phải ghim lại vì xung đột ở trang bản đồ. Đếm hôm nay: 1 đợt, 3 hàng.
- **C:** ≥ 1 lần nữa một hồ sơ đã ký cần người đẩy tay vì lưới trước khi đẩy. Đếm hôm nay: 1.
- **D:** sau khi cả hai kho chạy bản có NM3, ≥ 1 đơn chờ khoá cấp máy quá 60 phút trong lúc đợt khác nhả rồi lấy lại
  hoặc gia hạn.
- **E:** ≥ 2 hàng nữa tốn một lượt chấm vì P161 ở lượt đầu. Đếm hôm nay: 5 lần trên 4 hàng.
- **F, G, H:** mỗi mục ≥ 1 lần tái diễn ở đợt kế.

**Người hưởng nếu làm:** chủ kho — hàng đã ký vào nhánh chính trong vài chục phút thay vì nhiều giờ và không bị gọi lại
sau chữ ký; và thước ký → gộp của mốc phát hành nói đúng cả những hàng đắt nhất.
