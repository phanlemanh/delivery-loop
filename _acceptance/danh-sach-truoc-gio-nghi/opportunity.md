---
schema_version: 1
slug: danh-sach-truoc-gio-nghi
feature: "Chủ kho nói sắp nghỉ là nhận một danh sách đủ của đợt: thẻ nào ký được ngay, phiên nào cần mở trước, câu nào trả lời sẵn được; trả lời xong thì máy chạy tới sáng theo đúng những câu ấy, và sáng ra có một bản kê: thẻ nào ký trước, đêm qua máy đã tự làm gì và gỡ lại bằng cách nào"
owner: phanlemanh@gmail.com
stage: discovery              # discovery | decided | archived
decision:         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: 
decided_at:     # ISO UTC
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: DP16
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

# Cơ hội: trước giờ nghỉ trả lời một lượt, máy chạy tới sáng

**Mở:** 2026-12-30, chủ kho gõ «Thêm vào đợt» sau khi đọc số đo của 23 đêm. Hàng này chạy sau `_acceptance/gio-gop-ca-dot/`.
Luật ban đêm viết tay đã nằm trong luật riêng của đợt (`docs/plans/dot-giam-sat-va-khung-viec-2912/LUAT-rieng.md`, mục 32–37)
và chạy từ đêm mở đợt, không chờ ô này.

## Vấn đề & ai gặp

Mở từ hàng DP16 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt giam-sat-va-khung-viec-2912, mã TN1, mã TN2, mã TN3, mã TN4, mã TN5, mã TN6, mã TN7, mã TN8
Mốc: Mốc K — khung cho người chạy một việc (KV1) và danh sách trước giờ nghỉ (DP16); số đặt lúc cắt, kho nhận do chủ kho chọn ở Cổng Phạm vi của vòng cắt mốc — 05/01/2027. Máy đề xuất; ô không được quyết dựng thì rời mốc.

Chủ kho nói sắp nghỉ là nhận một danh sách đủ của đợt: thẻ nào ký được ngay, phiên nào cần mở trước, câu nào trả lời sẵn được; trả lời xong thì máy chạy tới sáng theo đúng những câu ấy, và sáng ra có một bản kê: thẻ nào ký trước, đêm qua máy đã tự làm gì và gỡ lại bằng cách nào

Gốc: kit/_acceptance/viec-cho-bao-dung/ — lượt chấm đầu xong lúc 22:30 ngày 29/12 với hai lỗi chờ chủ kho chọn sửa ngay hay để sau; trả lời lúc 06:51 hôm sau, sửa mất sáu phút.

Vì sao: tối 29/12 chủ kho bảo giám sát đưa ra trước mọi điều cần quyết rồi mới ngủ, và thấy máy chạy tới sáng khá hiệu quả. Sáng
30/12 chủ kho muốn biết rõ phương pháp: chờ mình thì quyết trước, hay chạy trước rồi quyết sau. Đo 23 đêm trên một máy, từ 07/12
tới 29/12, khung 22:00–06:00: việc đứng chờ chủ kho chừng 170 giờ cộng dồn. Đây là giờ của việc, không phải giờ máy trống.

| Việc đứng chờ chủ kho vì | Giờ cộng dồn | Biết và gỡ được từ tối? |
|---|---|---|
| Câu hỏi không cần đứng chờ: gỡ lại rẻ, hoặc trả lời trước được | 29 giờ khi cả hai lượt đọc cùng nói thế; 41 giờ khi một lượt nói thế | gỡ được |
| Câu hỏi còn lại | 9 tới 21 giờ | không |
| Chữ ký mà thẻ đã có trước câu cuối của chủ kho | 15 giờ, 4 việc | gỡ được: ký trước khi nghỉ |
| Chữ ký mà thẻ tới trong 45 phút sau câu cuối | 8 giờ, 1 việc | gỡ được, nếu biết trước giờ tới |
| Chữ ký mà thẻ tới muộn hơn | 85 giờ, 18 việc | không: chỉ có việc khác cho máy làm và thứ tự ký buổi sáng đỡ |
| Chữ ký ở những tối chủ kho không có lời nào | 13 giờ, 3 việc | không |

Cộng phần gỡ được là chừng 44 tới 64 giờ, tức hai tới gần ba giờ mỗi đêm. Danh sách viết tay thì chưa tin được: tối 26/12 giám
sát phải đính chính ba lần trong mười phút, tối 29/12 sót một chuỗi ba câu cần chủ kho. Danh sách cũng không thể trông vào phiên
thợ báo: thẻ ký của chính hồ sơ làm neo đã sẵn từ 09:36 ngày 30/12, phiên giữ nó mất mạng trước khi trình, và chừng 21 giờ chủ kho
mới biết.

## Giả định chốt sinh tử

Rẻ nhất đứng trước. Các số dưới đây đo lại trên bản ghi cũ sáng 30/12, chưa dựng gì.

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Giám sát theo luật viết tay thì vẫn sót chỗ dừng | luật là đủ, không cần dựng | bài thử giấy dưới đây: một đêm, so danh sách viết tay với mọi chỗ dừng thật | **Chờ đọc, tối 31/12.** Hai tối trước khi có luật đều sai hoặc sót |
| 2 | Chỗ sẽ dừng đã lộ ra từ tối | không danh sách nào đủ được | diễn lại 23 đêm, xem thẻ và câu hỏi có từ lúc nào | **Đứng một nửa.** Ký: 5 trong 26 việc có thẻ trước câu cuối của chủ kho hoặc ngay sau đó; 18 việc thẻ tới giữa đêm, nêu trước được mà không gỡ được. Câu hỏi: 13 câu chỉ vì phiên mới phải đợi một lượt chủ kho gõ, tức là biết từ tối |
| 3 | Câu hỏi ban đêm trả lời trước được, hoặc không cần hỏi | chỗ giữ câu trả lời để không | hai người đọc riêng 112 câu hỏi | **Đứng một phần:** 45 câu cả hai cùng nói không cần chờ, 58 câu ít nhất một bên. Trong 45 câu ấy, 23 câu có kèm khuyến nghị: chủ kho theo 16, không theo 1, còn 6 câu không rõ |
| 4 | Điều kiện của câu «nếu… thì…» đủ rõ để máy khỏi đoán | máy làm sai ý, hoặc vẫn phải gọi | viết lại 45 câu ấy thành «nếu… thì…», đếm câu nào có điều kiện đọc được từ hồ sơ hay sổ | **Chưa đo.** Là việc đầu tiên của vòng, trước khi viết hợp đồng |
| 5 | Chủ kho chịu trả lời một lượt trước giờ nghỉ | dựng xong không ai dùng | đếm những tối đã làm thế | **Có rủi ro:** mới ba tối trong ba tháng (11/10, 06/11, 29/12). Vì thế danh sách chỉ ra khi chủ kho nói sắp nghỉ, và không trả lời thì đêm chạy như thường |
| 6 | Bản kê buổi sáng rút được giờ | thêm một tờ giấy | đo từ câu đầu buổi sáng tới lúc gỡ xong việc ở giữa hàng | **Sai phần giờ:** trung vị đã là 12 phút. Bản kê chỉ còn một lý do: chủ kho thấy máy đã tự làm gì để lật lại |

Ba điều phải biết khi quyết:

- **Chừng một nửa giờ đêm không gỡ được bằng hàng này.** 85 trong 170 giờ là thẻ về lúc chủ kho đã ngủ.
- **Tuần gần nhất đã khá hơn mức trung bình ấy.** Từ đêm 24/12 không câu hỏi nào đứng quá một giờ ban đêm. Lợi ích thật có thể
  nhỏ hơn con số 44–64 giờ.
- **Không thêm quyền nào.** Câu trả lời trước chỉ trả lời một câu mà giám sát đằng nào cũng hỏi. Việc máy đang chặn vẫn bị chặn.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] chủ kho trả lời một lượt trước khi nghỉ thì đêm còn chỗ nào phải đứng chờ mình mà từ tối đã thấy được không, và máy có làm gì ngoài lời mình đã nói không?
- Kết quả nào là SỐNG: [đề xuất] ở đợt đầu tiên chạy bản có việc này, đếm mười đêm chủ kho xin danh sách hoặc 21 ngày, cái nào tới trước, và đạt cả ba: trong những chỗ dừng mà hồ sơ, sổ hay lịch đã cho thấy trước lúc nghỉ, danh sách sót không quá một trong mười; không câu nào đã trả lời trước mà bị hỏi lại; không lần nào máy làm ngoài điều kiện, trần hay hạn của câu trả lời
- Kết quả nào là CHẾT: [đề xuất] một lần máy làm ngoài lời đã giữ thì tắt ngay; hoặc danh sách sót từ ba trong mười chỗ; hoặc trong 21 ngày chủ kho xin danh sách chưa tới năm lần. Nằm giữa hai mức thì sửa một lần rồi đếm lại
- Timebox: [đề xuất] 2027-01-05 — tới lúc trình ký, tính cả việc phải đợi hàng «giờ gộp của cả đợt» gộp trước. Quá hạn thì phần chưa xong về lại hạt giống. SỐNG hay CHẾT đọc sau; tới 2027-01-31 chưa đợt nào chạy bản ấy thì ghi «chưa đo được»

## Kết quả prototype

Chưa dựng. Bản phác, tên việc bịa ra:

```
Trước giờ nghỉ · Đợt thử · 29/12 21:40 · nhìn tới 06:00

   Làm ngay, chừng ba phút
     1  Ký «Nhập kho»         thẻ sẵn từ 11:05; phiên đã tắt, mở lại phiên «Nhập kho» để ký
     2  Mở phiên «Đổi giá»    không mở thì máy hết việc từ khoảng 01:30
     3  Ký «In nhãn kho»      thẻ tới khoảng 22:05

   Trả lời trước được
     4  Lượt chấm «Gửi thư nhắc hạn» mà lộ lỗi ở phần đang làm thì sửa rồi chấm lại luôn?
        Khuyến nghị: có, nhiều nhất một lượt. Hết hạn 06:00

   Phải chờ sáng
        «Gửi thư nhắc hạn»    thẻ tới khoảng 03:20; ký xong thì «Kiểm kho» và «Trả hàng» đi tiếp

Sáng · 30/12 06:10 · đêm qua gộp 1 việc, chấm xong 2 việc

   Ký trước          «Gửi thư nhắc hạn», từ 03:12 · mở đường cho 2 việc
   Máy đã tự làm     sửa một lỗi ở «Gửi thư nhắc hạn» rồi chấm lại, theo câu 4 · gỡ lại: trả về bản 23:40
                     chọn tên cột ở «Thêm mã vạch» · gỡ lại: đổi một dòng
   Danh sách đã sót  «Kiểm kho» xin quyền lúc 02:15
```

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Lời chủ kho 30/12 và số đo 23 đêm | `docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md`, mục «Giờ chờ ban đêm» | lời + đo | có | chủ kho, «Thêm vào đợt» 30/12 |
| Luật ban đêm viết tay | `docs/plans/dot-giam-sat-va-khung-viec-2912/LUAT-rieng.md`, mục 32–37 | luật đợt | có; hàng này là phần răng của nó | chủ kho, cùng câu trên |
| Lệnh đêm của thuyền trưởng: viết trước khi đi nghỉ, kèm điều gì thì phải gọi dậy | [Marine Insight](https://www.marineinsight.com/guidelines/masters-standing-and-night-orders/) | nếp nghề | chỉ lấy ý «viết trước, kèm điều kiện và hạn» | — |
| Danh sách việc chờ chủ kho, câu hỏi mang tên hồ sơ | hàng DP12, `_acceptance/viec-cho-bao-dung/` | mã sắp vào nhánh chính | có | — |
| Điều đang chờ, việc kế, giờ tới của từng việc | hàng DP15, `_acceptance/gio-gop-ca-dot/` | mã chưa dựng | có; vì thế hàng này đứng sau | — |
| Ranh giới quyền của giám sát, lời gộp trong câu ký | `docs/adr/0030-giam-sat-doc-ban-uy-quyen-cua-kho.md` · `docs/adr/0029-may-gop-theo-loi-gop-trong-cau-ky.md` | luật | có, không nới | — |
| Ý «chủ kho chốt trước bằng số, giám sát tiêu trong số ấy» | `docs/plans/2026-12-21-hat-giong-dieu-phoi-chu-dong-han-ngan-sach-quyen.md`, mục 2 | phân tích | chỉ phần cho một đêm; hạn và ngân sách của cả đợt vẫn ở mục chờ | — |

## Cổng 0

- **Khuyến nghị: đọc bài thử giấy trước. Không có số thì chưa dựng.** Luật viết tay chạy ngay từ đêm mở đợt, nên giá trị của việc
  dựng chỉ là phần luật ấy vẫn sót.
- **Bài thử giấy, ngưỡng đặt lúc 08:10 ngày 30/12, trước khi có số.** Tối nào chủ kho xin giám sát danh sách trước giờ nghỉ thì so
  danh sách ấy với mọi chỗ dừng chờ chủ kho thật xảy ra từ câu cuối của chủ kho tới 06:00. Đọc cùng lượt tối 31/12.
  - Sót từ một chỗ mà hồ sơ, sổ hay lịch đã cho thấy trước lúc nghỉ: khuyên dựng.
  - Không sót chỗ nào: khuyên chưa dựng, giữ luật là đủ; hàng về mục chờ.
  - Chủ kho không xin danh sách, hay đêm không có chỗ dừng nào: «chưa đo được», khuyên chưa dựng.
- **Đi sau hàng giờ gộp.** Hàng ấy không dựng thì hàng này cũng chưa dựng: danh sách cần giờ tới và việc kế mà nó làm ra.
- **Dựng luôn cũng là lối sống được:** có câu trả lời giữ bằng máy sớm hơn; rủi ro là dựng một thứ mà luật viết tay đã làm đủ.
- **Kết quả thử giấy, đêm 30/12:** 2 chỗ dừng chờ chủ kho, danh sách có đủ cả hai, sót 0; suýt sót một việc quá trần giờ. Theo ngưỡng đặt
  trước thì chưa dựng. Tối 31/12 chủ kho đọc kết quả ấy và chọn chạy riêng hàng giờ gộp; hàng này sang mục chờ của lộ trình (DP16).
- **decision = …** Chưa ký.
- **Giá:** một vòng T2 cỡ mười tiêu chí; kho dự báo 1,6–5,2 giờ máy, chừng 2,7 % hạn mức tuần. Dựng ngay sau hàng giờ gộp thì một
  nửa khả năng xong trước 18 giờ ngày 01/01, chín phần mười trước 15 giờ 30 ngày 02/01. Cần chủ kho ở hai lượt nữa, duyệt phạm vi
  và ký.
- **Chỗ yếu nhất:** điều kiện của câu trả lời trước (giả định 4). Câu nào không viết được điều kiện rõ thì không được giữ, và đêm ấy
  giám sát hỏi như thường.
- **Dựng nhỏ hơn cũng là lối sống được:** chỉ danh sách và bản kê sáng, bỏ chỗ giữ câu trả lời (mã `TN4`, `TN5`), còn chừng bảy
  tiêu chí. Câu trả lời trước khi ấy vẫn nằm trong nhật ký của đợt, theo luật viết tay.
- **Không dựng thì** luật viết tay còn đó. Đường đảo khi đã dựng: một khoá tắt; câu trả lời trước tự hết hạn lúc sáng.
- **disposition = …**
- **Ngưỡng UAT chốt cùng lúc ký:** chép từ bullet `[đề xuất]` sau khi người gỡ tiền tố.
- **Chưa phê ở đây:** gần cả ô là CỘNG (mã `TN1` tới `TN5`, `TN7`), từng mã phải được phê đích danh ở Cổng Phạm vi (ADR 0018).
- **Việc này là kit sửa kit.** Luật cho tối đa một vòng như vậy giữa hai mốc được một kho nhận, và chỉ khi chủ kho gọi tên.

## Thước đo thành công → ứng viên criterion

- Mười chỗ sẽ dừng mà hồ sơ trên nhánh, sổ hay lịch của đợt đã cho thấy → danh sách liệt đủ mười, đúng thứ tự sẽ gặp; gỡ một chỗ khỏi hồ sơ mẫu → còn đúng chín (đối chứng).
- Một việc có hai chỗ dừng nối nhau, hoặc ký việc này thì việc khác đi tiếp rồi lại dừng → liệt cả chuỗi, không dừng ở chỗ đầu.
- Thẻ đã sẵn mà phiên giữ nó đã tắt → đứng đầu danh sách, kèm phiên phải mở để ký; thẻ sẽ tới trong nửa giờ → kèm giờ tới; muộn hơn → nằm ở phần «phải chờ sáng» (đối chứng).
- Máy sẽ hết việc trước sáng, hoặc có việc cần phiên mới → dòng «mở trước khi nghỉ» nêu đúng việc; máy đủ việc → không có dòng ấy (đối chứng).
- Chủ kho trả lời trước một câu → giữ nguyên văn, điều kiện, trần và giờ hết hạn; thiếu một trong bốn → từ chối, nói thiếu gì, không ghi (đối chứng).
- Câu hỏi tới trong đêm và khớp điều kiện → không hỏi lại, sổ có đúng một dòng kèm cách gỡ lại; lệch điều kiện, quá trần, quá hạn → hỏi như hôm nay (ba đối chứng).
- Trả lời trước cho chữ ký, xoá dữ liệu thật, phát hành, hay một việc trong vùng cấm của bản uỷ quyền → từ chối, không ghi gì.
- Câu gỡ lại rẻ mà giám sát tự quyết trong đêm → có dòng ở bản kê sáng kèm cách gỡ lại; không có việc nào → bản kê nói thế, không để trống.
- Bản kê sáng → thẻ xếp theo số việc nó mở đường; câu danh sách đã sót được nêu tên và đếm.
- Chủ kho không trả lời gì, đợt mở bằng bản gói cũ, kho không chạy đợt → không đổi gì so với hôm nay; bỏ phép đọc hồ sơ trên nhánh trong bản sao → phép đo đỏ, chạm một tệp tài liệu → phép đo im.

## Out of scope từ khám phá

- Không thêm quyền nào cho giám sát, không nới vùng cấm. Quyền vẫn ở bản uỷ quyền và ở thẻ mở đợt.
- Không gọi chủ kho dậy, và không hỏi thêm lượt nào khi chủ kho không nói sắp nghỉ.
- Không ký trước, không đoán câu trả lời, không suy câu trả lời đêm nay từ câu của đêm khác.
- Không danh sách việc nên mở đầu ngày (GS-C4), không đề xuất nước đi (GS-C3), không đọc sổ của máy kia (GS-C6), không việc ngoài đợt (GS-C2).
- Không mặt nhìn mới: danh sách và bản kê là chữ trong phiên giám sát, cùng khối với câu trả lời «tiến độ».
