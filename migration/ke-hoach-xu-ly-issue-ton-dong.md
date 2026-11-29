# Kế hoạch xử lý 20 issue còn mở của kho kit — ĐÃ DUYỆT 29/11

Soạn 29/11/2026, phiên giữ đợt (Mac Studio). Chủ kho bảo 29/11: «Lập kế hoạch cho phiên "Kiểm và đánh giá 22 issue còn mở
của kho kit" trình tôi». Nguồn: `migration/danh-gia-issue-ton-dong-2026-11-29.md` (phiên `danh-gia-issue`, đo trên
`ce86ecd7`). **Trạng thái: ĐÃ DUYỆT** — chủ kho gõ «Duyệt kế hoạch» ở phiên giữ đợt 29/11, theo cả ba khuyến nghị của mục 5: #49 vào
vòng gốc (kèm điểm dừng một lượt gọi) · #7 trước, gói điều phối sau Mốc B · một mốc gom vòng vá và vòng gốc, Inventory nâng
một lần. Lời duyệt này KHÔNG phải lời duyệt cổng của vòng nào: bước 1 vẫn do chủ kho gõ ở phiên vòng gốc; lời gộp và lời
đóng issue (bước 4, 5) vẫn gõ khi tới bước. Tiến độ từng bước ghi ở sổ đợt `TRANG-THAI.md`.

## 1. Một phút

- Kho còn **20** issue mở (22 lúc đánh giá; chủ kho đã bảo đóng #8 và #10 ở phiên đánh giá, 08:31).
- Kế hoạch đưa 20 issue về ba chỗ: **12 đóng được** sau hai PR (vòng gốc đang chạy + một PR tài liệu ghi hạt giống) ·
  **3 chờ một vòng đã có trong lộ trình** (#43, #44, #12) · **5 thành hai hàng lộ trình mới và một mục chờ điều kiện**
  (#7 · gói điều phối #4, #9, #53 · #11).
- Giá phải trả ngoài thiết kế: **3 lượt gọi chủ kho** cho 12 issue đóng (duyệt lại phạm vi cho #49 · lời gộp PR hạt giống ·
  lời đóng theo danh sách). Không vòng sửa mã mới nào mở trong kế hoạch này; hai hàng lộ trình mới chỉ mở khi chủ kho gọi tên.
- Mọi chỗ sửa chỉ tới người dùng khi một kho CÀI một mốc. Hôm nay chưa kho nào cài `v3.2.0`. Bước 5 đề nghị gom vòng vá
  và vòng gốc vào MỘT mốc cho Inventory nhận, thay vì nâng hai lần.

## 2. Đã xong (không thuộc phần phải duyệt)

| Việc | Bằng chứng |
|---|---|
| Đóng #8 (đã sửa ở PR #56) và #10 (đã sửa ở PR #37) | chủ kho bảo ở phiên đánh giá; GitHub: cả hai `CLOSED COMPLETED` 29/11 08:31 |
| Vòng gốc nhận #43, #44, #45, #48, #50 vào hợp đồng | hợp đồng `xanh-phai-duoc-chung`, 10 tiêu chí, chủ kho duyệt Cổng Phạm vi 08:18 và Gate 1.5 08:23; AC-9 (máy không tự định tuyến mục ngoài hợp đồng mức nặng) CÓ trong hợp đồng |
| Vòng gốc soạn hạt giống cho #47, #51, #52 | ba tên tệp ở mục Notes của hợp đồng; lên `main` khi PR vòng gốc gộp |
| Tin «nhận #49 vào lát A» tới phiên vòng gốc | chủ kho bảo ở phiên đánh giá; tin tới lúc vòng đang ở S3, vòng chưa trả lời |

Phiên giữ đợt tự đếm lại số của #49 bằng một script riêng: kit 9/32 · Inventory 13/123 · crm 9/62 · Quỹ hàng 15/116 ô mang
sang của phép máy được bên đọc cũ nhận — tổng **46/333**, khớp báo cáo.

## 3. Các bước

| Bước | Việc | Ai làm | Lượt gọi chủ kho | Xong là |
|---|---|---|---|---|
| 1 | **#49 phần đọc cũ vào vòng gốc.** Hợp đồng đã niêm ở Cổng Phạm vi nên thêm tiêu chí phải duyệt lại | phiên `vong-goc` trình; chủ kho gõ ở phiên ấy | **1** (lượt thứ 4 trên trần 4 của hạng T3) | hợp đồng có tiêu chí cho #49, ca kiểm rút dạng ô từ báo cáo thật |
| 2 | **Vòng gốc đi hết** (lát A, lát B bước 1) | phiên `vong-goc` | Cổng Bằng chứng — đã trong thiết kế | PR gộp, `tests` xanh trên commit gộp — **XONG 29/11: PR #59 gộp 15:57, commit gộp `9a3a1ef8`; `tests` trên commit ấy xanh 16:54** |
| 3 | **Kiểm lại trên commit gộp.** Chạy lại các phép tái hiện «đã chạy» của báo cáo đánh giá cho #45, #48, #49, #50 và phần thẻ của #43: trước đỏ, nay phải xanh | phiên giữ đợt | 0 | bảng «issue · lệnh · kết quả» ghi vào sổ đợt — **XONG 29/11 16:02 trên `9a3a1ef8`: #45, #48, #49, #50 đổi từ hỏng sang đúng; phần thẻ của #43 giữ nguyên như sau PR #56; hàng bảng điều kiện của #43 không tái hiện được ngoài lượt chấm (sổ `TRANG-THAI.md`, hàng 29/11 kiểm 16:02)** |
| 4 | **Một PR tài liệu ghi hạt giống** cho năm issue không sửa mã: chép số đo vào hạt giống đã có (#46, #54) và ghi hạt giống mới (#55, #5, #6); mỗi tệp có dòng `Gốc:` | phiên `danh-gia-issue` (đang giữ đủ số), cây làm việc riêng cắt từ `origin/main`; **đổi 29/11: chạy SONG SONG với bước 2** (chủ kho: «Chỉ PR hạt giống») | **1** (lời gộp) | PR hạng T1 gộp bằng commit gộp |
| 5 | **Đóng theo danh sách, một lượt** (mục 4, cột «Đóng»): mỗi issue một bình luận trỏ commit gộp hoặc tên hạt giống | phiên `danh-gia-issue`, khi chủ kho bảo | **1** | kho còn 8 issue mở, mỗi cái có chủ — **XONG 29/11 17:31: 12 issue đóng (4 «completed», 8 «not planned»), còn mở #4, #7, #9, #11, #12, #43, #44, #53** |
| 6 | **Đưa tới kho** — câu hỏi ở mục 5.3 | theo lời chủ kho | theo lối chọn | một kho cài mốc có PR #56 và vòng gốc |

**Sửa 29/11 09:35:** bản đầu xếp bước 4 SAU bước 2 vì cho rằng PR hạt giống và PR vòng gốc cùng sửa một hồ sơ trích tên
tệp. Đo lại trên cây của vòng gốc: nó KHÔNG chạm hồ sơ ấy (sáu hạt giống của nó chỉ thêm tệp ở `docs/plans/`). Bước 4 nay chạy
song song với bước 2; PR tài liệu gộp giữa vòng đã có tiền lệ (PR #40 gộp trong lúc vòng vá chạy). Bước 5 vẫn sau bước 2.

## 4. Từng issue đi đâu

| # | Tóm tắt | Còn đúng trên `ce86ecd7` | Đi đâu | Đóng khi |
|---|---|---|---|---|
| 45 | Mục ngoài hợp đồng mức nặng không chặn; máy tự định tuyến | còn nguyên | vòng gốc, AC-7, AC-8, AC-9 | **Đóng** ở bước 5, nếu bước 3 xanh |
| 48 | Thẻ bỏ qua sổ chạy quá 1 MB mà không báo | còn nguyên | vòng gốc, AC-1 | **Đóng** ở bước 5 |
| 50 | Thẻ in quyết định đã bị thay | còn nguyên | vòng gốc, AC-4 | **Đóng** ở bước 5 |
| 49 | Ô mang sang bị đếm «chưa đạt» (phần đọc báo cáo cũ) | sửa một nửa | vòng gốc — nếu bước 1 được duyệt | **Đóng** ở bước 5; không duyệt bước 1 thì xem mục 5.1 |
| 47 | Gap-probe thiếu câu «màn hứa gì / máy ghi gì» | còn nguyên | hạt giống do vòng gốc soạn | **Đóng** ở bước 5, trỏ tên hạt giống |
| 51 | «Không chạy» chỉ khai được cho phép máy | còn nguyên | hạt giống do vòng gốc soạn | **Đóng** ở bước 5 |
| 52 | Thẻ điền sẵn «SP-n: sửa vật» vào dòng ký | còn nguyên | hạt giống do vòng gốc soạn | **Đóng** ở bước 5 |
| 46 | Chấm lại và làn ghim chạy thừa | còn nguyên | chép ca đo vào hạt giống 02/10 đã có | **Đóng** ở bước 5 |
| 54 | Vùng khai tay của bằng chứng cũ chỉ áp 31/88 hồ sơ | sửa một phần | chép số vào hạt giống 20/10 đã có | **Đóng** ở bước 5 |
| 55 | Bài đo của hồ sơ đã ký hỏng âm thầm khi kho đổi cấu trúc | còn nguyên | hạt giống mới | **Đóng** ở bước 5 |
| 5 | Chế độ «giám sát chủ động» (đề xuất thêm) | sửa một phần (DL6, V1) | hạt giống mới | **Đóng** ở bước 5 |
| 6 | Gói phản hồi 2.37.0 từ một kho ngoài kế hoạch | chưa đối chiếu hết | hạt giống mới, ghi rõ mục nào chưa đo | **Đóng** ở bước 5 |
| 43 | PASS khi còn mục trong hợp đồng mức vừa hoặc thấp | sửa một phần | vòng gốc in hàng; đổi phán quyết là lát B bước 2 | **Để mở** tới khi chủ kho quyết bước 2 bằng ADR, trên bảng số của vòng gốc |
| 44 | Thiếu quy trình soát của kho vẫn PASS | còn nguyên | vòng gốc in hàng; khoá cấu hình ở V2a | **Để mở** tới V2a |
| 12 | Khuôn cấu hình kho mới thiếu một khoá | còn nguyên | V2a | **Để mở** tới V2a |
| 7 | Người ký không thấy ảnh ui-check | còn nguyên, ba kho đã gặp | **hàng lộ trình mới**, hạng T2 | khi vòng ấy gộp |
| 4 | Mười tám lỗi điều phối từ đợt `nen` (2.38.0) | sửa một phần | **hàng lộ trình mới**: gói vá điều phối, hạng T2 | khi gói ấy gộp |
| 9 | Mã dãy «G» trùng đích giám sát | còn nguyên | cùng gói điều phối | khi gói ấy gộp |
| 53 | `tiep-tuc` báo động oan khi lệnh chờ khoá còn sống | còn nguyên | cùng gói điều phối (báo cáo đề nghị «hạt giống rồi đóng»; phiên giữ đợt đề nghị gom vào gói vì cùng tệp, cùng người chịu) | khi gói ấy gộp |
| 11 | ui-check trong `model_evals` phải chạy sau chuỗi suite | còn nguyên, một kho đã biết | **chờ điều kiện**: một ca đỏ giả thứ hai, hoặc kho thứ hai khai ui-check trong `model_evals` | khi điều kiện tới thì thành hàng lộ trình |

Đếm: 12 đóng ở bước 5 · 3 để mở chờ vòng đã có (#43, #44, #12) · 4 trong hai hàng lộ trình mới (#7; #4, #9, #53) · 1 chờ
điều kiện (#11). Tổng 20.

## 5. Điều chỉ chủ kho quyết

### 5.1 #49 vào vòng gốc hay thành vòng riêng — khuyến nghị: vào vòng gốc

| Lối | Giá | Được |
|---|---|---|
| **Vào vòng gốc** (duyệt lại phạm vi ở phiên của vòng) | 1 lượt gọi; vòng gốc chạm trần 4/4, không còn dư cho một vấp nào khác | không thêm lượt chấm dài; #49 hết cùng mốc với #48 |
| Vòng riêng hạng T2 sau khi vòng gốc gộp | 3 lượt gọi + ít nhất một lượt chấm dài (vòng vá đo 64–66 phút mỗi lượt) | vòng gốc giữ một lượt dư |

Điểm dừng của lối khuyến nghị: nếu phiên vòng gốc báo việc thêm #49 cần HƠN một lượt gọi (duyệt lại cả phạm vi lẫn kế
hoạch), chuyển sang lối vòng riêng — vượt trần là thất bại theo thước của kit.

### 5.2 Thứ tự hai hàng lộ trình mới — khuyến nghị: #7 trước, gói điều phối sau Mốc B

#7 do người ký chịu trực tiếp ở ba kho, mỗi lần ký một hồ sơ có ui-check. Gói điều phối do phiên giám sát (máy) chịu, và
chỉ ở kho chạy đợt. Cả hai là vòng sửa kit thêm vào lộ trình: mỗi cái chỉ mở khi chủ kho gọi tên, buộc vào mốc một kho sẽ
cài (luật chiều rộng (b)).

### 5.3 Đưa tới kho — khuyến nghị: một mốc gom vòng vá và vòng gốc, Inventory nhận

Hôm nay Inventory và crm ghim `v3.1.1`, Quỹ hàng ghim `v3.0.0`; đề bài nâng Inventory lên `v3.2.0` đã sẵn nhưng chưa mở.
Inventory đang có một hồ sơ trình ký dính cùng lúc #48 và #49 (báo cáo đánh giá, mục 6). `v3.2.0` không chứa chỗ sửa nào
của hai issue ấy.

| Lối | Giá | Được |
|---|---|---|
| **Cắt một mốc sau khi vòng gốc gộp, Inventory nâng MỘT lần lên mốc ấy** | một vòng cắt mốc + một vòng nâng ở Inventory | một chiến dịch ghim lại thay vì hai; hồ sơ đang trình ký ở Inventory đọc đúng |
| Nâng Inventory lên `v3.2.0` ngay, mốc kế nâng lần nữa | hai chiến dịch ghim lại | DL2, DL6, V1 tới Inventory sớm vài ngày |
| Giữ nguyên lộ trình (mốc kế là Mốc B, sau V2a, DL5, V2b) | 0 hôm nay | chỗ sửa của 12 issue nằm trên `main` mà không kho nào chạy |

### 5.4 Các câu của báo cáo đánh giá đã có trả lời

- Đóng #8, #10: **đã đóng**. · Nhận AC-9 ở vòng gốc: **đã nhận** (có trong hợp đồng đã duyệt).
- Đổi mặc định «PASS chỉ khi mọi hàng đạt»: **chưa quyết, đúng thứ tự** — chờ bảng số của vòng gốc, quyết bằng ADR.
- Thẻ có điền sẵn «SP-n: sửa vật» không (#52): nằm trong hạt giống của vòng gốc; đóng issue không trả lời câu này.

## 6. Luật của kit mà kế hoạch này chạm

- **Đích là gộp được, và giá trị chỉ chạm người dùng ở bản phát hành tới kho tiêu thụ:** bước 6 có mặt vì lẽ ấy. Đóng issue
  không phải kết quả; kho cài mốc mới là kết quả.
- **Ô chỉ mở khi có neo ngoài:** năm issue «hạt giống rồi đóng» của bước 4 đi đúng luật — hạt giống là sổ, không phải cam kết; mỗi
  tệp có dòng `Gốc:`. Trên `main` hôm nay răng cũ còn đòi hạt giống trỏ được về một ô trích lại tên tệp; phiên soạn PR
  phải chạy ca VC8 trước khi mở PR.
- **Luật chiều rộng (b):** kế hoạch không mở vòng sửa kit nào. Hai hàng lộ trình mới là đề nghị, chờ chủ kho gọi tên.
- **Chữ quyết của người:** đóng issue, gộp PR, duyệt cổng đều do chủ kho gõ; phiên giữ đợt không chuyển lời duyệt cổng.
- **Sửa kit vì sự cố của một kho phải cân trên mọi kho:** #44, #52, #11 hôm nay chỉ có điều kiện ở một kho — cả ba đều
  KHÔNG thành vòng riêng trong kế hoạch này.

## 7. Giới hạn của kế hoạch

- Dựa trên báo cáo đo ở `ce86ecd7`. Phiên giữ đợt tự kiểm lại bốn điều: số 46/333 của #49 (script riêng, khớp) · #8 (báo
  cáo lượt 3 của vòng vá không còn nhãn nhóm, 0 lần) · #10 (tệp ca DL2 có trong nhật ký ô `tests` trên `ce86ecd7`) · phạm
  vi vòng gốc (đọc hợp đồng đã duyệt ở `40771ad8`). Các kết luận «còn nguyên» khác chưa được phiên giữ đợt chạy lại.
- Số 12 issue đóng giả định vòng gốc đạt đủ 10 tiêu chí và bước 1 được duyệt. Tiêu chí nào bị cắt thì issue ứng với nó ở lại.
- Phần điều phối (#4, #6, #53) báo cáo chỉ đọc mã; cỡ thật của gói điều phối phải đo lại khi viết đề bài.
- Kế hoạch không ước ngày: vòng gốc đang ở S3, chưa có lượt chấm nào để suy thời gian.
