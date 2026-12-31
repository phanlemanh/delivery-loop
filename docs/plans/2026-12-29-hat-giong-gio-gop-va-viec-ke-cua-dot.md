# Hạt giống — giờ gộp, việc kế và lý do máy trống của cả đợt

**Ngày:** 2026-12-29 · **Gốc:** lời chủ kho cùng ngày, lúc đọc hai ô `viec-cho-bao-dung` và `dong-trang-thai-mot-viec` ·
**Trạng thái:** đã thành ô `_acceptance/gio-gop-ca-dot/` chiều cùng ngày, sau khi chủ kho gõ «Theo khuyến nghị». Tệp này giữ
lời và số đo gốc; chỗ nào khác ô thì đọc theo ô.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/gio-gop-ca-dot/` trích lại tệp này.

## 1. Lời chủ kho (nguyên văn)

> Tôi cần biết ước lượng phiên khi nào gộp, phiên nào chuẩn bị chạy, điều kiện để chạy là gì? Tại sao có thể chạy mà máy
> không chạy? trên đơn vị phần cứng của máy thì tối ưu phân cứng chạy như thế nào? tránh máy dư phần cứng mà không dùng.

Kèm một câu về độ chính xác: kế hoạch «là gần đúng với lúc plan và giới hạn của việc mình đã biết». Tức là một khoảng giờ
gần đúng thì dùng được; không cần một con số chắc.

Ý này đã nêu một lần ngày 21/12 (`docs/plans/2026-12-21-hat-giong-dieu-phoi-chu-dong-han-ngan-sach-quyen.md`, mục 1).

## 2. Chỗ lượt cắt 29/12 đọc sai

Từ 01/11 tới 29/12, trên một máy, chủ kho gõ 235 câu hỏi hiện trạng ở phiên giám sát. 172 câu (73 %) chỉ ghi chung là
«tiến độ» hay «hiện trạng»; đúng 1 câu có chữ «bao lâu», 3 câu hỏi vì sao chưa chạy, 3 câu hỏi việc kế. Lượt cắt đếm chữ,
kết luận không ai cần giờ gộp, và để phần ấy ở mục chờ điều kiện (GS-C3, GS-C7). Lời ở mục 1 cho thấy câu «kiểm tra tiến độ»
gói cả năm điều. Đếm chữ trong câu hỏi không thay được việc hỏi người ta muốn biết gì.

## 3. Số đo (29/12, chỉ đọc, một máy và lịch sử git của hai kho)

**Bảng đợt hôm nay in gì.** Mỗi dãy một dòng: tên dãy, tên việc, một chữ trạng thái. Không giờ gộp, không việc kế, không điều
kiện, không lý do.

**Đoán giờ gộp được không.** Lấy 20 việc gộp gần nhất của chính kho để đoán việc sau, rồi đếm số lần việc thật gộp trước mốc:

| Việc đang ở | Kho kit: một nửa gộp trong · 9/10 gộp trong | Trúng mốc 9/10 | Kho tiêu thụ đang chạy đợt | Trúng mốc 9/10 |
|---|---|---|---|---|
| vừa duyệt phạm vi | 3,3 giờ · 15 giờ | 90 % (48 lần thử) | 37 giờ · 63 giờ | 84 % (249) |
| làm xong, bắt đầu chấm | 3,4 giờ · 11 giờ | 95 % (43) | 23 giờ · 37 giờ | 85 % (254) |
| chấm đạt, chờ ký | 1,6 giờ · 8 giờ | 91 % (44) | 15 giờ · 34 giờ | 83 % (223) |
| đã ký | 0,3 giờ · 30 giờ | 89 % (53) | 5 giờ · 32 giờ | 86 % (259) |

Một con số đơn thì không dùng được: mốc nửa chỉ đúng 42–65 %. Mốc muộn đúng 83–95 %, **nhưng chỉ tại lúc việc vừa vào chặng.**
Đo lại chiều cùng ngày theo đúng cách người ta nhìn bảng, cứ sáu giờ một lần: mốc muộn tính từ lúc vào chặng chỉ đúng 57 % ở kho
đang chạy đợt. Cách đoán thay thế và số của nó nằm ở ô, giả định 1 tới 3. Kho chưa đủ việc thì
không đoán: crm không có việc nào gộp từ 01/11 (bản chép trên máy này).

**Một đợt 465 giờ dùng máy vào đâu** (07/12 → 29/12, đã bỏ 66 giờ dừng đợt):

| Phần giờ | Giờ | |
|---|---|---|
| Máy chạy lượt nặng, không ai xếp hàng | 202 | 44 % |
| Máy chạy lượt nặng, có việc khác xếp hàng | 101 | 22 % |
| Không phiên nào làm, sổ không có câu nào đang chờ chủ kho | 57 | 12 % |
| Không ai cần máy, phiên đang viết | 48 | 10 % |
| Không phiên nào làm, sổ có câu đang chờ chủ kho | 35 | 7 % |
| Máy ngủ (nhật ký điện chỉ còn từ 22/12) | 12 | 3 % |
| Có đơn chờ mà máy trống | 10 | 2 % |

- Hai dòng «không phiên nào làm» đã sửa chiều 29/12. Bản đầu ghi 51 và 41 giờ: một câu chủ kho trả lời sáng 20/12 không được đóng
  trong sổ, nên 16 giờ về sau bị đếm nhầm là chờ chủ kho.
- Trong 57 giờ sổ không có câu nào chờ, đọc bốn quãng dài nhất (20 giờ): ba quãng, 15 giờ, là chờ chủ kho ký hoặc duyệt; một quãng
  là mất mạng. Ca dài nhất, bảy giờ một đêm: hai việc đứng vì một chữ ký ở máy kia, trong lúc giám sát 15 lần báo «không có
  việc gì cần anh».
- 10 giờ «có đơn mà máy trống»: 7 giờ là luật xếp hàng gộp, chỉ việc đứng đầu hàng mới được ghim lại; nửa giờ là máy tự báo
  nặng; phần còn lại là các quãng ngắn chưa rõ lý do.

**Phần cứng: thừa bộ xử lý, hết bộ nhớ.** Máy 14 nhân, 36 GB. Lúc lượt nặng đang chạy, bộ xử lý vẫn rảnh khoảng một nửa. Cả
629 lần máy tự giảm tải trong đợt đều vì bộ nhớ, không lần nào vì bộ xử lý. Tiến trình giữ nhiều bộ nhớ nhất không thuộc
đợt: dịch vụ theo dõi tệp của macOS, trưa 29/12 chiếm 36 GB kể cả phần đã nén, chiều cùng ngày 41 GB. Bộ phát lịch đã ghi
tên nó ở số đo sức khoẻ, nhưng chỉ đếm phần đang nằm trong bộ nhớ (4–8 GB), và không nói với ai. Ngày 11/12 chủ kho khởi động
lại đúng dịch vụ ấy, khi đó phần nằm trong bộ nhớ là 6 GB: số lần giảm tải mỗi giờ chạy nặng từ 2,6 xuống 0,4. Từ 26/12 là 5,2.

**Hai lượt nặng một lúc.** Diễn lại đợt với hai lượt chấm song song: giờ xếp hàng còn chừng một phần tám nếu lượt không chậm đi;
mỗi lượt chậm thêm một nửa thì lợi gần hết. Bản diễn lại một lượt chờ nhiều hơn thật 40 %, nên chỉ đọc hướng, không đọc số. Và
hôm nay không đủ chỗ: một lượt cần chừng 15 GB.

## 4. Hướng nghĩ (đã chuyển vào ô)

Ô giữ hướng dưới đây và đổi hai chỗ. Việc đang chạy thì đoán theo những lần nhìn trước, không tính từ lúc vào chặng; việc đang
đứng thì không in giờ. Điều đang chờ thì phải có chỗ khai cho từng việc đang dở: sổ của đợt chưa nói được (0 trong 14 lý do chờ của
15 giờ), dù ba chỗ ghi gần giống đã có.

Một hàng T2 riêng, đứng trên `viec-cho-bao-dung` (cần danh sách việc chờ đúng và giờ xin lượt). Chỉ NHÌN; nước đi vẫn ở GS-C3.

- Mỗi việc còn lại: «gộp khoảng A, muộn là B», tính từ chặng nó đang đứng và 20 việc gần nhất của kho. Chưa đủ việc thì ghi
  «chưa đủ số».
- Đếm giờ theo khung người còn ký, không theo giờ đồng hồ. Soạn gói đợt tối 29/12 mới lộ ra: từ 20/11, 79 trong 80 lần duyệt
  hay ký rơi vào 5–22 giờ. Một việc T2 giao lúc 21 giờ thì tính theo giờ đồng hồ ra gộp lúc 6 giờ sáng, tính theo khung ấy
  ra gần 10 giờ. Chưa thử trên phép diễn lại.
- Việc đứng chờ người: giờ gộp tính từ lúc người trả lời («khoảng N giờ sau khi bạn ký»), và nói chờ ở đâu, kể cả ở máy kia.
  Còn dòng ấy thì không chỗ nào của bảng được ghi là không có gì cần người.
- Việc chạy kế, nó đợi điều gì, ai gỡ được.
- Việc chạy được mà chưa chạy: phải kèm lý do; giám sát không khai thì bảng ghi «chưa rõ vì sao».
- Máy trống: đúng một trong các lý do ở bảng mục 3.
- Phần cứng: một dòng, đang vướng bộ nhớ, bộ xử lý, đĩa hay điện; tiến trình lớn nhất không thuộc đợt thì nêu tên.
- Vẽ lên bảng và khung của đợt đã có, không thêm mặt nhìn mới, không thêm lần gọi giám sát hay gọi người.

## 5. Ngưỡng mở lại

Chủ kho gọi tên. Đã gọi ngày 29/12, lúc 14:19.

## 6. Giá nếu để nguyên

Chủ kho hỏi «tiến độ» chừng bốn lần mỗi ngày và tự suy ra giờ gộp. Câu trả lời gần nhất của giám sát (29/12, 12:08) có tám việc,
một việc có giờ gộp.
