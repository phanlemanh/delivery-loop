# Hạt giống — các khe của kit đo được ở đợt `va-dieu-phoi-0712`

Gốc: `_acceptance/lenh-gop-di-tron-duong/` và `_acceptance/chan-doan-va-giam-tai-khong-oan/` — hai hồ sơ đã gộp của đợt
(PR #107, PR #104); số đo lấy từ sổ lách tay của giám sát đợt (`BAO-CAO.md` trong thư mục đợt) và lệnh đếm của gói
điều phối, ngày 08–09/12/2026.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Đợt chạy trên gói `v3.6.0`. Hai hàng của đợt đều là vá cho chính
gói điều phối và chỉ vào nhánh chính trong đợt, nên đợt chạy bản CHƯA có hai vá ấy: mục nào hai hồ sơ có thể đã chữa
thì ghi rõ, và bước đầu của vòng là đo lại trên bản có vá. Ba phát hiện của đợt đã có hạt giống riêng, không ghi lại ở
đây: `2026-12-08-hat-giong-can-nguoi-tra-loi-qua-xong.md`,
`2026-12-09-hat-giong-may-cham-phu-khi-hong-va-khi-ap-ket-qua.md`,
`2026-12-09-hat-giong-ve-sinh-ghim-mat-ban-env-da-cat.md`.

Số nền của đợt: DP11 gộp 18:01Z 08/12, DP10 gộp 01:30Z 09/12. Ký → gộp theo giờ chữ ký trong sổ quyết định: DP11 3 giờ
30 phút, DP10 62 phút. Trong đợt có một đợt khác, ở một kho khác, chạy trên cùng máy.

## A. Khoá chấm cấp máy không có hàng chờ giữa hai đợt

Khe lớn nhất của đợt, đo được ở cả hai hàng và ở cả hai phía của chữ ký.

- **Hình dạng (đã đọc mã).** Mỗi nhịp, bộ phát lịch của đợt đang giữ khoá `s4` cấp máy nhả khoá rồi cấp phát ngay sau
  (`plugins/dispatch/scripts/phat-lich.mjs` dòng 587 và 591 ở nhánh chính lúc ghi). Hễ đợt ấy còn một đơn chấm hay ghim
  lại trong hàng thì nó lấy lại khoá trong chính nhịp đó. Đợt kia không có khe nào, dù đơn của nó xếp trước. Khoá cấp
  máy không có hàng chờ, chỉ có ai `mkdir` trước.
- **Số đo.** Bốn quãng chờ dài nhất của đợt kit:

  | Dãy · lượt | Đơn vào hàng | Được cấp | Chờ | Lượt chạy | Phía của chữ ký |
  |---|---|---|---|---|---|
  | D2 · lượt chấm 2 | 11:20Z 08/12 | 13:50Z | 150 phút | 4 phút 32 giây | trước ký |
  | D2 · ghim lại sau khi nhánh chính tiến | 15:12Z 08/12 | 16:06Z | 54 phút | 101 phút | sau ký |
  | D1 · lượt chấm 3 | 18:06Z 08/12 | 23:50Z | 344 phút | 12 phút | trước ký |
  | D1 · làn máy trước commit chữ ký | 00:30Z 09/12 | 01:18Z | 48 phút | 13 giây | sau ký |

  Trong quãng 344 phút, đợt kia nhả rồi lấy lại khoá bảy lần (đọc từ `cap_luc` của tệp chủ khoá). Cả đợt: mười một lần.
- **Chiều ngược cũng có.** Lúc 14:58Z 08/12, D2 nhả khoá và D1 nhận ngay nhịp kế vì cùng đợt: chính cơ chế ấy, lần đó có
  lợi cho đợt kit. Khe không thiên vị đợt nào, nó thiên vị đợt đang giữ.
- **Người không gỡ được bằng tin nhắn.** Giám sát nhắn phiên điều phối bên kia đề nghị nhường một lượt lúc 15:59Z,
  18:07Z, 19:58Z 08/12 và 00:55Z 09/12; ba lần sau không có dấu hiệu đã nhận, lần đầu không rõ có tác dụng không. Giám sát ghi câu hỏi ưu tiên cho chủ kho vào sổ năm lần, rút cả năm vì khoá tự về trước khi
  có trả lời (phần lớn rơi vào ban đêm của chủ kho).
- **Liên hệ.** Máy chấm phụ (`2026-12-08-hat-giong-may-cham-phu.md`) dời lượt ghim lại sang máy thứ hai, nên bớt được
  dòng hai của bảng; ba dòng còn lại là đơn loại `s4`, vẫn ở khoá của máy chính.
- **Hình dạng nghiệm, chưa chọn.** (a) Khoá cấp máy có hàng chờ theo giờ xin, đọc được từ mọi đợt trên máy. (b) Đợt vừa
  nhả phải bỏ một nhịp trước khi lấy lại nếu có đợt khác đang chờ. (c) Đơn ngắn đi trước: lượt ước dưới N phút được chen
  một lần. Cả ba chạm khoá dùng chung giữa các kho, phải cân trên mọi kho cùng máy.

## B. Lệnh nối lại và chẩn đoán báo oan suốt đợt

Mỗi nhịp thức, giám sát chạy lệnh nối lại dạng nhẹ rồi chẩn đoán. Sổ của giám sát có 16 nhịp mang dòng báo oan:

- «mở chip mới — dãy không còn phiên sống» (`song: null`) cho một dãy có phiên sống và lệnh chờ khoá đang chạy: 10 nhịp.
- «nhắn dãy giăng lại lệnh chờ» cho một dãy đang giữ khoá và đang chấm, hoặc lệnh chờ còn sống: 9 nhịp.
- «4 việc chờ» là bốn yêu cầu cần-người chủ kho đã trả lời trong phiên của dãy: 15 nhịp (hạt giống riêng, đã nêu trên).
- «dãy không còn hàng» cho một dãy đã ký mà chưa gộp: 1 nhịp (mục C).

Giám sát không làm theo tín hiệu nào, mỗi lần đối chiếu bằng số đo thật (tiến trình chờ, tệp chủ khoá, trạng thái hồ
sơ, đầu nhánh PR). Một lần giám sát tự nhắn nhầm dãy «giăng lại lệnh chờ» vì kiểm sai tay; đó là lỗi của giám sát,
không tính vào gói.

Hồ sơ `chan-doan-va-giam-tai-khong-oan` nhắm đúng lớp này và đã gộp; đợt chạy bản chưa có nó. **Bước đầu của vòng:**
chạy lại cùng tình huống (dãy chờ khoá cấp máy do đợt khác giữ) trên bản có vá, đếm mục nào còn. Chưa đo.

## C. Dãy ở đoạn ký → gộp không còn ai canh

- Ngay sau chữ ký Cổng Bằng chứng của DP10 (00:28:16Z 09/12), sổ ghi sự kiện `hang-ke` với `xong: true` cho dãy
  (00:28:48Z; chỗ ghi: `phat-lich.mjs` dòng 535). Từ đó lệnh nối lại xếp dãy vào «không còn hàng», trong khi đơn xin
  khoá của dãy còn ở hàng tới 01:18Z và PR tới 01:30Z mới gộp. Không mục chẩn đoán nào canh quãng ấy; giám sát canh tay.
- Lệnh đếm của gói in ký → gộp của DP10 là **11 phút**; theo giờ chữ ký trong sổ quyết định của hồ sơ là **62 phút**.
  Thước của gói bắt đầu ở COMMIT chữ ký (01:19Z), nên 51 phút giữa lúc người ký và lúc chữ ký vào commit (chờ khoá cho
  làn máy trước commit) không nằm trong số nào. Với DP11, lệnh đếm xếp hàng vào `chua_do` dù PR gộp bằng commit gộp;
  chưa đọc mã để biết vì sao.
- Liên hệ: `2026-12-08-hat-giong-ky-va-xanh-ma-chua-gop-khong-xay-ra.md` đã ghi rằng quãng ký → gộp nằm trước lúc xanh;
  mục này thêm số đo cho phần nằm trước cả commit chữ ký.

## D. Hai hàng cùng gói trong một đợt, và nhánh chính tiến vì PR ngoài đợt

- DP11 gộp trước làm nhánh DP10 xung đột ở ba tệp dùng chung và làm cũ bằng chứng lượt 2 vừa đạt 21 phút trước (hàng
  gộp trước đổi năm tệp trong vùng vật của hàng sau). DP10 chấm ba lượt; ba lượt chạy tổng cộng khoảng 30 phút, từ
  làm-xong tới mời ký hơn 9 giờ.
- Trước khi DP10 gộp, nhánh chính tiến ba lần vì PR ngoài đợt chạm cùng gói. Hai lần rơi vào quãng ký → gộp của DP11 và buộc một
  lượt ghim lại 101 phút. Kiểm gói đợt và thẻ khởi tạo không báo gì về hai hàng chạm cùng gói hay về việc ngoài đợt đang
  mở trên cùng vùng.
- Thợ gộp nhánh chính vào nhánh ngay TRƯỚC lượt chấm (lần ba của DP10) thì lượt ấy phủ luôn lần tiến mới nhất; đó là
  thói quen đúng, hiện là lời dặn của giám sát chứ chưa có ở gói.

## E. Mở đợt

- Một hàng vào gói đợt mà chưa thuộc mốc nào của lộ trình: kiểm gói và thẻ khởi tạo đều im; CI chỉ đỏ sau khi ô đã mở và
  đợt đã chạy. Lần thứ hai cùng khe (lần đầu 05/12).
- Ô Cổng Đáng được lệnh ghi danh chép sang worktree của dãy thành bản thứ hai; sửa ô ở nhánh chính sau đó sẽ xung đột
  khi dãy gộp nhánh chính vào.

## F. Hai khe do đợt khác trên cùng máy báo — CHƯA tái hiện ở kho kit

Ghi để không mất; cả hai là lời báo, giám sát chưa kiểm bằng một lượt chạy. Khi mở vòng, bước đầu là tái hiện bằng
fixture do mã sinh.

- **Suite và eval chạy hai môi trường.** Làn ghim lại chạy các suite với môi trường đã làm rỗng một biến theo cấu hình
  của kho, nhưng eval của hồ sơ không được áp cùng môi trường; một tệp môi trường trong worktree đặt lại biến ấy, nên
  eval chạy chế độ khác với suite. Bên báo đo: 5 eval đỏ, một lượt giữ khoá chấm 47 phút không ra kết quả dùng được.
  Giám sát chưa đọc mã phần này.
- **Thử lại cùng lượt sau khi bị chặn vì hạ tầng mang sang kết quả của lượt cũ.** Theo lời báo: lượt N+1 chạy đủ trên
  commit mới rồi bị chặn vì hạ tầng; khi thử lại cùng lượt, kết quả mang sang lấy từ lượt N (commit cũ) thay vì lượt
  vừa bị chặn, không so mã commit của dòng mang sang với mỏ neo; báo cáo đạt trích phần lớn eval về một lượt chạy trước
  khi sửa, và lệnh kiểm lại bằng chứng vẫn thoát 0. Giám sát mới đọc thấy nhánh thử-lại-cùng-lượt và chỗ bắt khai mỏ neo
  trong `plugins/feature-loop/scripts/s4-args.mjs`. Nếu đúng, đây là lớp «bằng chứng tự dối» (nguyên tố 2).

## Giới hạn của số đo

- Giờ lấy từ sổ sự kiện của đợt, tệp chủ khoá cấp máy và GitHub; phút làm tròn. Một lượt ghim lại (101 phút) chạy lúc
  máy có tải ngoài khoá, nên thời lượng của nó bị nhiễu.
- Số nhịp báo oan đếm trên các nhịp giám sát có ghi sổ, không phải mọi nhịp của đợt.
- Mục B, C chưa đo lại trên bản có hai vá của đợt. Mục F chưa tái hiện.

## Ngưỡng mở ô

- **A:** thêm ≥ 1 đợt mà một đơn chấm chờ khoá cấp máy quá 60 phút trong lúc đợt khác nhả rồi lấy lại. Đếm hôm nay: 1
  đợt, 3 đơn.
- **B, C:** sau mốc mang hai vá của đợt, ≥ 1 nhịp giám sát còn nhận tín hiệu sai cho một dãy đang chờ khoá, hoặc ≥ 1
  hàng đã ký mà chẩn đoán không còn mục nào canh tới lúc gộp.
- **D, E:** ≥ 1 đợt nữa có hai hàng chạm cùng gói mà hàng sau phải chấm lại vì hàng trước gộp; ≥ 1 lần nữa một hàng
  chưa thuộc mốc lọt qua kiểm gói.
- **F:** ≥ 1 lần tái hiện được ở kho kit.

**Người hưởng nếu làm:** chủ kho chạy hai đợt trên một máy — hàng đã ký không đứng chờ nhiều giờ sau một lượt vài phút;
và phiên giám sát — tín hiệu của gói đủ tin để làm theo mà không phải đối chiếu tay mỗi nhịp.
