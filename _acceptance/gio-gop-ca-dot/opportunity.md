---
schema_version: 1
slug: gio-gop-ca-dot
feature: "Chủ kho hỏi giám sát «tiến độ» một câu là đủ để lập kế hoạch: mọi việc chưa gộp đều có tên; việc đang chạy thì giám sát ước gộp khoảng lúc nào và muộn là lúc nào; việc đang đứng thì chờ điều gì, ai gỡ được, từ lúc nào; việc nào chạy kế; vì sao máy trống; việc đứng chưa ai khai lý do thì nói đúng như thế"
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Manh Phan
decided_at: 2026-12-31T13:01:00Z     # ISO UTC — chủ kho gõ «Dựng bản nhỏ» ở phiên cắt đợt tối 31/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: DP15
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

# Cơ hội: biết việc nào gộp lúc nào, việc nào đang chờ gì

**Mở:** 2026-12-29, chủ kho gõ «Theo khuyến nghị» cho lối «soạn ô giờ gộp của cả đợt để duyệt riêng». Hàng này chạy sau
`_acceptance/viec-cho-bao-dung/`.

**Bản nhỏ, chủ kho chọn tối 31/12.** Đọc mục này trước; chỗ nào bên dưới nói khác thì theo mục này.

- **Làm:** đưa mẫu trả lời «tiến độ» đã thử hai ngày vào kit, để giám sát nào cũng dùng, kể cả giám sát vừa nhận vai (`GG7`,
  gồm dòng việc kế `GG4` và dòng vì sao máy trống `GG5`, giám sát viết); mỗi việc đứng có điều đang chờ, máy liệt việc đứng
  chưa ai khai lý do (`GG3`); máy liệt mọi việc chưa gộp, kể cả PR đang mở mà không nằm trong sổ của máy này (`GG2`); kho không
  chạy đợt và đợt mở bằng bản gói cũ giữ như hôm nay (`GG8`). Chừng bảy tiêu chí.
- **Không làm:** máy tự đoán giờ gộp (`GG1`) và dòng máy còn chỗ hay không (`GG6`). Hai mã sang mục chờ GS-C9. Giờ và mốc muộn
  vẫn do giám sát ước.
- **Vì sao nhỏ:** hai ngày thử, mẫu viết tay giữ được trong cả 11 câu trả lời, còn máy đoán giờ thì không hơn giám sát.

## Vấn đề & ai gặp

Mở từ hàng DP15 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt giam-sat-va-khung-viec-2912, mã GG1, mã GG2, mã GG3, mã GG4, mã GG5, mã GG6, mã GG7, mã GG8
Mốc: Mốc K — chỉ còn hàng này từ tối 31/12, 05/01/2027. Ngày máy đề xuất, chủ kho duyệt ở Cổng Phạm vi.

Chủ kho mở bảng của đợt, hay hỏi giám sát «tiến độ», là đủ để lập kế hoạch: việc đang chạy thì gộp khoảng lúc nào và muộn là lúc nào; việc đang đứng thì chờ điều gì, ai gỡ được, xong điều ấy thì còn bao lâu; việc nào chạy kế; máy trống hay hết chỗ vì lý do nào; chỗ nào chưa đủ số hay chưa rõ lý do thì bảng nói đúng như thế

Gốc: kit/_acceptance/viec-cho-bao-dung/ — Cổng Đáng 29/12, chủ kho chọn dựng việc chờ của giám sát trước, rồi tới giờ gộp của cả đợt.

Vì sao: chủ kho nói rõ điều mình cần mỗi khi hỏi «tiến độ» (29/12): «Tôi cần biết ước lượng phiên khi nào gộp, phiên nào
chuẩn bị chạy, điều kiện để chạy là gì? Tại sao có thể chạy mà máy không chạy?» Gần đúng là được. Từ 01/11 tới 29/12 chủ
kho hỏi hiện trạng ở phiên giám sát 235 lần, chừng bốn lần mỗi ngày, rồi tự suy ra giờ gộp. Ba ngày 27–29/12 giám sát đã có
giấy giao việc dặn nó chủ động, mà 9 trong 14 câu chủ kho phải nhắc vẫn là hỏi tiến độ.

| Chủ kho muốn biết | Hôm nay trả lời được tới đâu | Đo được |
|---|---|---|
| Việc nào bao giờ gộp | bảng không nói; giám sát ước tay, lúc có lúc không | 81 câu trả lời có bảng từ 07/12 gồm 469 dòng việc, nhiều nhất 63 giờ gộp. Giờ ước tay hay lạc quan: ở 24 việc so được, giám sát báo còn 1,7 giờ, thật mất 3,1 giờ (trung vị); 10 việc trễ hơn ba giờ |
| Việc nào chạy kế, đợi điều gì | chỉ nằm trong lời ghi của giám sát | trong 15 giờ (28–29/12) có 14 lý do chờ được ghi bằng lời; sổ của đợt có 0. Mở thử đợt này chiều 29/12: dãy đang chờ chữ dựng của chủ kho thì bảng in «chờ việc cong-dang xong», và ô «cần anh» ghi 0 |
| Vì sao máy trống, chạy được mà chưa chạy | bảng ghi «trống» | 67 trong 465 giờ của một đợt: 57 giờ không phiên nào làm mà sổ không có câu nào đang chờ chủ kho, 10 giờ có đơn chờ mà máy trống |
| Máy còn chỗ không, cái gì đang chiếm | số còn thiếu chỉ hiện khi có đơn đang chờ; cái đang chiếm thì không chỗ nào in, và máy đo nó thiếu xa | cả 629 lần máy tự giảm tải, tới trưa 29/12, đều vì thiếu bộ nhớ, trong lúc bộ xử lý còn rảnh chừng một nửa. Dịch vụ theo dõi tệp của máy chiếm 41 GB, sổ ghi 4–8 GB |
| Còn những việc nào chưa gộp | bảng chỉ có việc trong sổ của máy này | lúc 14:32 ngày 29/12 có 7 việc đang mở, sổ biết 1 |

## Giả định chốt sinh tử

Rẻ nhất đứng trước. Chiều 29/12 đã thử trên số liệu cũ, chưa dựng gì, rồi một người soi độc lập đọc lại và bác nhiều chỗ của
bản đầu. Bảng dưới là số đã đo lại sau lượt soi ấy.

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Đếm từ các việc đã gộp thì ra một khoảng giờ đủ đúng để lập kế hoạch | in giờ sai, kế hoạch sai theo | diễn lại lịch sử hai kho: từ 20/11, cứ sáu giờ nhìn một lần, đoán, rồi xem việc gộp thật lúc nào | **Đứng, nhưng thô.** Mốc sớm rơi đúng ngày gộp 62 %, lệch một ngày 32 %. Ở kho đang chạy đợt, việc đang chạy gộp trước mốc muộn 85 % trong 603 lần nhìn; mốc muộn thường là 39 giờ nữa. Ghi một khoảng chung cho mọi việc cũng đúng 90 %, chỉ rộng hơn (47 giờ); đoán theo chặng lệch ít hơn nó 17 % ở mốc sớm, còn ở mốc muộn thì chưa chắc hơn. Kho kit mới có chừng 50 lần nhìn: đúng 74–82 %, chưa hơn khoảng chung |
| 2 | Khoảng ấy giúp hơn giờ giám sát ước tay | thêm một dòng không ai cần | cùng một việc, cùng một lúc, so hai bên với giờ gộp thật | **Sai một nửa: máy không đoán hay hơn giám sát.** 24 việc: giờ ước tay lệch 1,3 giờ, mốc sớm của máy lệch 2,3 giờ (trung vị). Mốc muộn của máy đúng 22, nhưng ghi cứng «12 giờ nữa» cũng đúng 22, và lấy giờ ước tay cộng độ trễ đã gặp thì còn sát hơn. Mẫu nghiêng về việc đã ký. → giám sát có giờ thì giữ giờ ấy, thêm mốc muộn; máy chỉ điền những dòng chưa ai ước, ít nhất 406 trong 469 dòng |
| 3 | Việc đang đứng mà chạy lại thì đoán được từ lúc ấy | «sau đó còn bao lâu» là con số sai | cùng lịch sử, lấy đúng lúc một việc chạy lại | **Đứng ở kho đang chạy đợt:** mốc muộn đúng 84 % (183 lần). Đoán ngay lúc nó còn đang đứng thì chỉ đúng 65 % → việc đứng không in giờ, in điều đang chờ. Kho kit mới có 7 lần, chưa đủ để nói |
| 4 | Sổ của đợt biết việc nào đang chờ gì | việc đứng không có gì để in | đọc mọi lý do chờ giám sát ghi bằng lời trong 15 giờ, tìm dòng tương ứng trong sổ | **Sai: sổ có 0 trong 14,** hồ sơ trên nhánh có 3. Đã có ba chỗ ghi gần đúng: hàng chưa bắt đầu chờ việc khác gộp, câu hỏi cho chủ kho, đơn xin lượt máy → nối chúng vào từng việc đang dở. Việc không có hàng trong sổ của máy này (6 trong 7 việc lúc 14:32) thì không có gì để nối, nên vẫn cần một chỗ khai cho chúng. Nối câu hỏi thì cần mã `CH3` của hàng trước |
| 5 | Giám sát sẽ khai | bảng đầy dòng «chưa rõ vì sao» | xem lệnh ghi câu hỏi cho chủ kho, đã có sẵn, được dùng thế nào | **Có rủi ro.** Đã ghi 109 câu, nhưng từ 15:45 ngày 28/12 tới chiều hôm sau không câu nào, trong lúc năm điều đang chờ chủ kho → không dặn bằng lời: mỗi lần giám sát thức, máy liệt đúng việc đứng chưa có lý do |
| 6 | Máy tự biết lúc điều đang chờ đã xong | dòng cũ treo mãi, đúng bệnh ô kia đang chữa | xếp loại 14 lý do | **Nhiều nhất 10 trong 14.** Không tự biết được hai câu chủ kho trả lời bằng lời, một hộp xin quyền ở phiên không thuộc dãy nào, và một lần chờ sạc pin. Ca thật: một câu chủ kho trả lời sau hai giờ, hơn chín ngày sau sổ vẫn ghi là đang chờ → dòng nào cũng kèm «từ lúc nào», để thấy dòng cũ |
| 7 | Việc không nằm trong sổ của máy này vẫn đọc được | bảng thiếu việc mà người xem tưởng đủ | đọc hồ sơ trên mọi PR đang mở | **Đứng, tới lần tải về gần nhất.** Lúc một lượt nặng đang chạy thì máy không tải bản mới, nên dòng ấy phải kèm giờ tải |
| 8 | Nói được vì sao máy trống và còn chỗ hay không | dòng về máy là lời đoán | đọc số đo sức khoẻ máy của đợt | **Đứng một nửa.** Chỗ trống đã được đo đúng, chỉ chưa in ra. Tiến trình lớn nhất thì sổ gọi đúng tên phần lớn lần, nhưng số sai xa vì chỉ đếm phần đang nằm trong bộ nhớ: 4–8 GB, có lúc 1,2 GB và gọi nhầm tên khác, trong khi nó chiếm 41 GB kể cả phần đã nén (15:24 ngày 29/12) → phải đo cả phần đã nén; lệnh có sẵn của máy trả lời trong một tới ba giây |

Bốn điều phải biết khi quyết:

- **Gần nửa số dòng sẽ không có giờ.** Ở 547 trong 1 151 lần nhìn, việc đang đứng; lúc 14:32 ngày 29/12 là 5 trong 7 việc. Những
  dòng ấy nói điều đang chờ. Vì thế phần chờ gì quan trọng ngang phần giờ.
- **Nhìn thấy không tự làm việc gộp sớm hơn.** Trong bốn quãng trống dài nhất không ghi lý do, ba quãng là chờ chữ của chủ
  kho. Bảng chỉ làm lộ ra chúng; giờ rút được bao nhiêu thì chưa đo được trước.
- **Luôn là một khoảng, không bao giờ một giờ.** Mốc sớm chỉ đúng bốn tới sáu trong mười lần. Mốc muộn thì cứ mười lần có
  một hai lần việc gộp trễ hơn. Phép đoán biết việc nào gộp trước, nhưng chỉ nhờ biết chặng, không hơn.
- **Kho mới không có giờ.** Chưa có tám việc cùng chặng đã gộp thì bảng ghi «chưa đủ số»; phần điều đang chờ và việc kế
  vẫn dùng được.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] nhìn bảng một lần, hoặc hỏi giám sát một câu, chủ kho có đủ để lập kế hoạch không, và giờ in ra có đúng đủ để tin không?
- Kết quả nào là SỐNG: [đề xuất] ở đợt đầu tiên chạy bản có việc này, đếm 20 việc gộp hoặc 14 ngày, cái nào tới trước, và đạt cả hai: lúc chủ kho hỏi «tiến độ», ít nhất 9 trong 10 việc đang đứng nêu được điều đang chờ; mọi câu trả lời «tiến độ» có đủ các việc chưa gộp, mỗi việc một khoảng giờ hoặc một điều đang chờ. Đếm kèm, không làm ngưỡng: mỗi ngày chủ kho hỏi mấy lần (nền 4,5)
- Kết quả nào là CHẾT: [đề xuất] quá 1 trong 3 việc đang đứng vẫn ghi «chưa rõ vì sao», hoặc từ hai câu trả lời thiếu hẳn một việc chưa gộp. Nằm giữa hai mức thì sửa một lần rồi đếm lại
- Timebox: [đề xuất] 2027-01-07 — tới lúc trình ký, tính cả việc phải đợi hàng «việc chờ của giám sát» gộp trước. Quá hạn thì phần chưa xong về lại hạt giống. SỐNG hay CHẾT đọc sau; tới 2027-01-31 chưa đợt nào chạy bản ấy thì ghi «chưa đo được»

## Kết quả prototype

Chưa dựng. Phép đoán đã chạy trên số liệu cũ; khoảng giờ in ra cỡ này, tính từ lúc nhìn, cho việc đang chạy:

| Việc đang ở | Kho kit: khoảng · muộn | Kho đang chạy đợt: khoảng · muộn |
|---|---|---|
| vừa duyệt phạm vi | 5 · 13 giờ | 34 · 56 giờ |
| làm xong, bắt đầu chấm | 6 · 14 giờ | 16 · 29 giờ |
| chấm đạt, chờ ký | 2 · 8 giờ | 12 · 26 giờ |
| đã ký | 5 · 30 giờ | 6 · 27 giờ |

Cột kho kit chưa đủ lần nhìn để tin (giả định 1). Bản phác dưới đây dùng số của kho đang chạy đợt; tên việc bịa ra:

```
Đợt thử · 29/12 14:30 · còn 5 việc chưa gộp

   Gửi thư nhắc hạn   đang chấm   gộp khoảng 06:30 ngày 30, muộn là 19:30
   Nhập kho           đứng        chờ bạn ký, từ 11:05 · ký xong còn khoảng 6 giờ, muộn là 27 giờ
   In nhãn kho        đứng        chờ «Gửi thư nhắc hạn» gộp, từ 09:20 · sau đó khoảng 16 giờ, muộn là 29 giờ
   Đổi giá            đứng        chưa rõ vì sao, từ 08:20
   Thêm mã vạch       ở máy kia   đang làm, theo bản tải về lúc 13:27 · gộp khoảng 00:30 ngày 31, muộn là 22:30

   Việc kế   Nhập kho, khi bạn ký · In nhãn kho, khi «Gửi thư nhắc hạn» gộp
   Máy       đang chấm «Gửi thư nhắc hạn» · chưa đủ chỗ cho lượt thứ hai: cần 15 GB, trống 14 GB;
             dịch vụ theo dõi tệp của máy đang chiếm 41 GB, kể cả phần đã nén
```

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Lời chủ kho 29/12 và số đo đầu tiên | `docs/plans/2026-12-29-hat-giong-gio-gop-va-viec-ke-cua-dot.md` | lời + đo | có, trừ cách tính giờ từ lúc vào chặng: trên cùng những lần nhìn chỉ đúng 57 % | — |
| Bản phạm vi của đợt cắt, kèm chỗ trong mã của từng mục | `docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md` | đề bài + đo | có | chủ kho, «Theo khuyến nghị» 29/12 |
| Ý «giám sát chủ động hơn», 21/12 | `docs/plans/2026-12-21-hat-giong-dieu-phoi-chu-dong-han-ngan-sach-quyen.md`, mục 1 | phân tích | chỉ phần nhìn thấy; đề xuất nước đi vẫn ở mục chờ GS-C3 | — |
| Dự báo giờ máy của lộ trình | `plugins/acceptance-gate/scripts/gio-may.mjs` | mã đang chạy | có luật «chưa đủ số thì nói chưa đủ»; không lấy con số, vì nó đoán giờ máy chứ không đoán giờ gộp | — |
| Phép đo giờ từ ký tới gộp | `plugins/dispatch/scripts/do-gop.mjs` | mã đang chạy | có cách đọc lịch sử nhánh chính | — |
| Ba chỗ ghi đã có: hàng chờ việc khác gộp, câu hỏi cho chủ kho, đơn xin lượt máy | `plugins/dispatch/scripts/` (`phat-lich.mjs`, `hoi.mjs`), hồ sơ `_acceptance/hang-cho-hang-may-kia-tu-vao/` | mã đang chạy | có, nối vào từng việc đang dở thay vì mở sổ mới | — |
| Phép diễn lại 29/12 | lịch sử git của hai kho, sổ đợt và lời ghi của giám sát trên một máy, ngoài git | đo | có, phần con số | — |

## Cổng 0

- **decision = build, bản nhỏ.** Căn cứ: chủ kho gõ «Dựng bản nhỏ» tối 31/12, sau khi đọc kết quả thử giấy và một câu
  hỏi: dựng hàng này, bản nhỏ, một mình, sau khi kho tiêu thụ nâng kit xong; máy chép. Phiên dựng mở sau khi kho tiêu thụ đang chạy đợt gộp
  xong lần nâng kit, và dừng ở Cổng Phạm vi.
- **Kết quả thử giấy, 20:55 ngày 29/12 tới 14:53 ngày 31/12:** 11 câu hỏi «tiến độ», cả 11 được trả lời theo mẫu. Có 38 lượt việc
  đang đứng: 7 lượt ghi «chưa rõ vì sao» (18 %), thêm một lượt ghi sai lý do thì 21 %; dưới mức một phần ba đã đặt trước. Cả bảy
  chỗ chưa rõ là việc ở máy kia. Hai câu ngày 31/12 thiếu hẳn một việc của máy kia → vì thế giữ `GG2`.
- **Giờ giám sát ước tay trong hai ngày ấy:** mốc muộn đúng 21 trong 33 dòng; 11 trong 12 dòng trượt là của hai việc bị dời sang sau
  phát hành.
- **Phép thử chưa nói được:** chủ kho có hỏi ít đi không. Từ 08:00 ngày 27/12 tới 19:45 ngày 31/12 chủ kho hỏi hiện trạng 20 câu, chừng
  4,5 câu mỗi ngày, riêng 30/12 là 8 câu dù câu trả lời đúng mẫu. Cũng chưa qua lần đổi phiên giám sát nào.
- **Khuyến nghị trước khi có số (29/12): thử giấy hai ngày trước, đạt thì dựng.** Gần nửa số dòng chỉ có ích khi giám sát chịu khai điều đang chờ, và
  bằng chứng hôm nay về việc ấy đều xấu (giả định 5). Hàng này đằng nào cũng phải đợi «việc chờ của giám sát» gộp, nên thử
  trong lúc đợi thì mất ít.
- **Thử giấy:** hai ngày, giám sát trả lời «tiến độ» bằng đúng khối chữ ở bản phác. Đếm mọi việc đang đứng trong các câu trả
  lời. Quá 1 trong 3 việc ghi «chưa rõ vì sao» thì chưa mở vòng. Không đổi gì trong kit. Chủ kho
  đồng ý thử ngày 29/12 («Theo khuyến nghị»); tin và mẫu đã gửi cùng ngày, đếm tới hết tối 31/12. Lời ấy chưa phải chữ ký
  dựng. Chủ kho không hỏi lần nào thì ghi «chưa đo được».
- **Dựng luôn cũng là lối sống được:** có sớm hơn chừng hai ngày; rủi ro là dựng xong mà bảng đầy dòng «chưa rõ vì sao».
- **Giá:** một vòng T2 cỡ mười tiêu chí; kho dự báo 1,6–5,2 giờ máy, chừng 2,7 % hạn mức tuần. Từ lúc duyệt ô tới lúc gộp:
  một nửa số việc gần đây gộp trong 9 giờ, chín phần mười trong 27 giờ, nhưng chỉ tính từ lúc hàng trước gộp. Cần chủ kho ở
  hai lượt nữa, duyệt phạm vi và ký; ba vòng gần nhất cần từ hai tới năm lượt.
- **Chỗ yếu nhất:** việc đứng chỉ có lý do khi giám sát khai (giả định 5). Nếu giám sát không khai, bảng vẫn đúng nhưng ít
  dùng được: nhiều dòng «chưa rõ vì sao».
- **Dựng nhỏ hơn cũng là lối sống được:** bỏ việc ngoài sổ (mã `GG2`) và dòng về máy (mã `GG6`), còn chừng tám tiêu chí. Mất
  phần thấy việc của máy kia và biết máy còn chỗ hay không.
- **Không dựng thì** chủ kho hỏi như hôm nay, giám sát ước tay. Đường đảo khi đã dựng: một khoá tắt, bảng về như cũ.
- **disposition** — không áp: chưa dựng prototype.
- **Ngưỡng CHƯA chốt:** máy thu theo bản nhỏ sau lời chủ kho nên giữ tiền tố `[đề xuất]`; chủ kho chốt ở Cổng Phạm vi.
- **Chưa phê ở đây:** phần thêm mới của bản nhỏ là CỘNG (mã `GG2` tới `GG5`), từng mã phải được phê đích danh ở Cổng Phạm vi (ADR 0018).
- **Việc này là kit sửa kit.** Luật cho tối đa một vòng như vậy giữa hai mốc được một kho nhận, và chỉ khi chủ kho gọi tên.
  Hàng «việc chờ của giám sát» đã dùng suất ấy, nên ký dựng ô này cũng là gọi tên thêm một vòng.

## Thước đo thành công → ứng viên criterion

- Việc đang chạy → dòng có khoảng giờ và mốc muộn giám sát ước; chưa ước → ghi «chưa ước», máy không điền giờ thay (đối chứng).
- Việc đang đứng → không giờ; điều đang chờ, ai gỡ được, từ lúc nào.
- Khai được điều đang chờ cho một việc đang dở, một việc chờ được nhiều điều; mọi điều đã xong → dòng nói «đã xong từ …, chưa chạy»; còn một điều chưa xong → giữ nguyên và nêu đúng điều ấy (đối chứng).
- Việc đứng chưa ai khai → «chưa rõ vì sao», kèm từ lúc nào; lần thức kế của giám sát liệt đúng việc ấy; không sinh thêm lần gọi nào.
- PR đang mở có hồ sơ mà không nằm trong sổ → có dòng kèm giờ máy tải bản mới lần cuối; hồ sơ đã gộp bằng PR khác → không có dòng (đối chứng).
- Giám sát vừa nhận vai hay vừa nối lại đợt → được dặn trả lời «tiến độ» bằng đúng khối ấy, có dòng việc kế và dòng vì sao máy trống.
- Đợt mở bằng bản gói cũ và kho không chạy đợt → không đổi gì.

## Out of scope từ khám phá

- Không đề xuất nước đi, không đổi thứ tự, không thẻ báo mốc sắp trễ: vẫn ở mục chờ GS-C3.
- Không mặt nhìn mới, không chuông, không thêm lần gọi giám sát hay chủ kho.
- Không chạy hai lượt nặng một lúc. Bảng chỉ nói còn chỗ hay không.
- Không tắt hay khởi động lại tiến trình nào. Bảng chỉ nêu tên; làm gì với nó là việc của người.
- Không giờ cho một việc chạy riêng ngoài đợt: vẫn ở mục chờ GS-C7.
- Không đọc sổ của máy kia: vẫn ở mục chờ GS-C6. Việc của máy ấy chỉ thấy tới lần tải về gần nhất.
- Máy không đoán giờ gộp, và không nói máy còn chỗ hay không: mục chờ GS-C9.
