---
schema_version: 1
slug: gio-gop-ca-dot
feature: "Chủ kho mở bảng của đợt, hay hỏi giám sát «tiến độ», là đủ để lập kế hoạch: việc đang chạy thì gộp khoảng lúc nào và muộn là lúc nào; việc đang đứng thì chờ điều gì, ai gỡ được, xong điều ấy thì còn bao lâu; việc nào chạy kế; máy trống hay hết chỗ vì lý do nào; chỗ nào chưa đủ số hay chưa rõ lý do thì bảng nói đúng như thế"
owner: phanlemanh@gmail.com
stage: discovery              # discovery | decided | archived
decision:         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: 
decided_at:     # ISO UTC
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: DP15
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

# Cơ hội: biết việc nào gộp lúc nào, việc nào đang chờ gì

**Mở:** 2026-12-29, chủ kho gõ «Theo khuyến nghị» cho lối «soạn ô giờ gộp của cả đợt để duyệt riêng». Hàng này chạy sau
`_acceptance/viec-cho-bao-dung/`.

## Vấn đề & ai gặp

Mở từ hàng DP15 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt giam-sat-va-khung-viec-2912, mã GG1, mã GG2, mã GG3, mã GG4, mã GG5, mã GG6, mã GG7, mã GG8
Mốc: Mốc J — giám sát báo đúng (DP12), giờ gộp của cả đợt (DP15) và khung cho người chạy một việc (KV1); số đặt lúc cắt, kho nhận do chủ kho chọn ở Cổng Phạm vi của vòng cắt mốc — 08/01/2027. Máy đề xuất, ngày là ước; ô không được quyết dựng thì rời mốc.

Chủ kho mở bảng của đợt, hay hỏi giám sát «tiến độ», là đủ để lập kế hoạch: việc đang chạy thì gộp khoảng lúc nào và muộn là lúc nào; việc đang đứng thì chờ điều gì, ai gỡ được, xong điều ấy thì còn bao lâu; việc nào chạy kế; máy trống hay hết chỗ vì lý do nào; chỗ nào chưa đủ số hay chưa rõ lý do thì bảng nói đúng như thế

Gốc: kit/_acceptance/viec-cho-bao-dung/ — Cổng Đáng 29/12, chủ kho chọn dựng việc chờ của giám sát trước, rồi tới giờ gộp của cả đợt.

Vì sao: chủ kho nói rõ điều mình cần mỗi khi hỏi «tiến độ» (29/12): «Tôi cần biết ước lượng phiên khi nào gộp, phiên nào
chuẩn bị chạy, điều kiện để chạy là gì? Tại sao có thể chạy mà máy không chạy?» Gần đúng là được. Từ 01/11 tới 29/12 chủ
kho hỏi hiện trạng ở phiên giám sát 235 lần, chừng bốn lần mỗi ngày, rồi tự suy ra giờ gộp.

| Chủ kho muốn biết | Hôm nay trả lời được tới đâu | Đo được |
|---|---|---|
| Việc nào bao giờ gộp | bảng không nói; giám sát ước tay, lúc có lúc không | 81 câu trả lời có bảng từ 07/12 gồm 469 dòng việc, nhiều nhất 63 giờ gộp |
| Việc nào chạy kế, đợi điều gì | chỉ nằm trong lời ghi của giám sát | trong 15 giờ (28–29/12) có 14 lý do chờ được ghi bằng lời; sổ của đợt có 0 |
| Vì sao chạy được mà chưa chạy | bảng ghi «trống» | 51 trong 465 giờ của một đợt: 41 giờ không phiên nào làm và sổ không ghi lý do, 10 giờ có đơn chờ mà máy trống |
| Máy còn chỗ không, cái gì đang chiếm | máy đã đo cả hai, không chỗ nào in ra | cả 629 lần máy tự giảm tải đều vì thiếu bộ nhớ, trong lúc bộ xử lý còn rảnh chừng một nửa |
| Còn những việc nào chưa gộp | bảng chỉ có việc trong sổ của máy này | lúc 14:32 ngày 29/12 có 7 việc đang mở, sổ biết 1 |

## Giả định chốt sinh tử

Rẻ nhất đứng trước. Chiều 29/12 đã thử trên số liệu cũ, chưa dựng gì. Hai trong bảy giả định sai, và đã đổi cách làm.

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Biết việc ở chặng nào là đoán được giờ gộp, với người đang nhìn bảng | in giờ sai, chủ kho lập kế hoạch theo giờ sai | diễn lại lịch sử hai kho: từ 20/11, cứ sáu giờ nhìn một lần, đoán, rồi xem việc gộp thật lúc nào | **Sai.** Mốc muộn chỉ đúng 54 % ở kho đang chạy đợt. So với những lần nhìn trước của các việc cùng chặng và cùng đang chạy thì đúng 85 % ở kho ấy (603 lần) và 82 % ở kho kit (49 lần). Việc đang đứng thì vẫn chỉ 65 % → việc đứng không in giờ, in điều đang chờ |
| 2 | Việc đang đứng mà chạy lại thì đoán được từ lúc ấy | «sau đó còn bao lâu» là con số sai | cùng lịch sử, lấy đúng lúc một việc chạy lại | **Đứng ở kho đang chạy đợt:** mốc muộn đúng 84 % (183 lần). Kho kit mới có 7 lần, chưa đủ để nói |
| 3 | Sổ của đợt biết việc nào đang chờ gì | việc đứng không có gì để in | đọc mọi lý do chờ giám sát ghi bằng lời trong 15 giờ, tìm dòng tương ứng trong sổ | **Sai.** Sổ có 0 trong 14, hồ sơ trên nhánh có 3 → thêm một lệnh để giám sát khai |
| 4 | Giám sát sẽ khai | bảng đầy dòng «chưa rõ vì sao» | xem lệnh cùng kiểu đã có, lệnh ghi câu hỏi cho chủ kho, được dùng thế nào | **Có rủi ro.** Đã ghi 109 câu, nhưng từ 15:45 ngày 28/12 tới chiều hôm sau không câu nào, trong lúc năm điều đang chờ chủ kho → không dặn bằng lời: mỗi lần giám sát thức, máy liệt đúng việc đứng chưa có lý do |
| 5 | Máy tự biết lúc điều đang chờ đã xong | dòng cũ treo mãi, đúng bệnh ô kia đang chữa | xếp loại 14 lý do | **Đứng 13 trong 14:** việc khác gộp 5, chủ kho trả lời 5, lượt máy 3. Điều còn lại là chờ sạc pin |
| 6 | Việc không nằm trong sổ của máy này vẫn đọc được | bảng thiếu việc mà người xem tưởng đủ | đọc hồ sơ trên mọi PR đang mở | **Đứng, tới bản đẩy gần nhất.** Có nhánh đẩy lần cuối từ 25/12, nên dòng ấy phải kèm giờ đẩy |
| 7 | Nói được vì sao máy trống và còn chỗ hay không | dòng về máy là lời đoán | đọc số đo sức khoẻ máy của đợt | **Đứng.** Hai số ấy đã được đo và ghi, chỉ chưa in ra |

Ba điều phải biết khi quyết:

- **Nhìn thấy không tự làm việc gộp sớm hơn.** Trong bốn quãng trống dài nhất không ghi lý do, ba quãng là chờ chữ của chủ
  kho. Bảng chỉ làm lộ ra chúng; giờ rút được bao nhiêu thì chưa đo được trước.
- **Luôn là một khoảng, không bao giờ một giờ.** Mốc sớm chỉ đúng bốn tới sáu trong mười lần. Mốc muộn thì cứ mười lần có
  một hai lần việc gộp trễ hơn.
- **Kho mới không có giờ.** Chưa có tám việc cùng chặng đã gộp thì bảng ghi «chưa đủ số»; phần điều đang chờ và việc kế
  vẫn dùng được.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] nhìn bảng một lần, hoặc hỏi giám sát một câu, chủ kho có đủ để lập kế hoạch không, và giờ in ra có đúng đủ để tin không?
- Kết quả nào là SỐNG: [đề xuất] ở đợt đầu tiên chạy bản có việc này, đếm 20 việc gộp hoặc 14 ngày, cái nào tới trước, và đạt cả ba: việc đang chạy, sáu giờ nhìn một lần, gộp trước mốc muộn ít nhất 8 trong 10 lần; lúc chủ kho hỏi «tiến độ», ít nhất 9 trong 10 việc đang đứng nêu được điều đang chờ; mọi câu trả lời «tiến độ» có đủ các việc chưa gộp, mỗi việc một khoảng giờ hoặc một điều đang chờ (hôm nay nhiều nhất 1 trong 7 việc có giờ)
- Kết quả nào là CHẾT: [đề xuất] mốc muộn đúng dưới 7 trong 10 lần, hoặc quá 1 trong 3 việc đang đứng vẫn ghi «chưa rõ vì sao». Nằm giữa hai mức thì sửa một lần rồi đếm lại
- Timebox: [đề xuất] 2027-01-07 — tới lúc trình ký, tính cả việc phải đợi hàng «việc chờ của giám sát» gộp trước. Quá hạn thì phần chưa xong về lại hạt giống. SỐNG hay CHẾT đọc sau; tới 2027-01-31 chưa đợt nào chạy bản ấy thì ghi «chưa đo được»

## Kết quả prototype

Chưa dựng. Phép đoán đã chạy trên số liệu cũ; khoảng giờ in ra cỡ này, tính từ lúc nhìn, cho việc đang chạy:

| Việc đang ở | Kho kit: khoảng · muộn | Kho đang chạy đợt: khoảng · muộn |
|---|---|---|
| vừa duyệt phạm vi | 5 · 13 giờ | 34 · 56 giờ |
| làm xong, bắt đầu chấm | 6 · 14 giờ | 16 · 29 giờ |
| chấm đạt, chờ ký | 2 · 8 giờ | 12 · 26 giờ |
| đã ký | 5 · 30 giờ | 6 · 27 giờ |

Bản phác, tên việc bịa ra:

```
Đợt thử · 29/12 14:30 · còn 5 việc chưa gộp

   Gửi thư nhắc hạn   đang chấm   gộp khoảng 20:30, muộn là 04:30 ngày 30
   Nhập kho           đứng        chờ bạn ký, từ 11:05 · ký xong còn khoảng 2 giờ, muộn là 8 giờ
   In nhãn kho        đứng        chờ «Gửi thư nhắc hạn» gộp · sau đó khoảng 5 giờ, muộn là 13 giờ
   Đổi giá            đứng        chưa rõ vì sao, từ 08:20
   Thêm mã vạch       ở máy kia   theo bản đẩy lúc 09:40 · chưa đủ số

   Việc kế   Nhập kho, khi bạn ký · In nhãn kho, khi «Gửi thư nhắc hạn» gộp
   Máy       đang chấm «Gửi thư nhắc hạn» · chưa đủ chỗ cho lượt thứ hai: thiếu 6 GB,
             dịch vụ theo dõi tệp của máy đang giữ 36 GB
```

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Lời chủ kho 29/12 và số đo đầu tiên | `docs/plans/2026-12-29-hat-giong-gio-gop-va-viec-ke-cua-dot.md` | lời + đo | có, trừ cách đoán theo chặng: đã bị bác ở giả định 1 | — |
| Bản phạm vi của đợt cắt, kèm chỗ trong mã của từng mục | `docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md` | đề bài + đo | có | chủ kho, «Theo khuyến nghị» 29/12 |
| Ý «giám sát chủ động hơn», 21/12 | `docs/plans/2026-12-21-hat-giong-dieu-phoi-chu-dong-han-ngan-sach-quyen.md`, mục 1 | phân tích | chỉ phần nhìn thấy; đề xuất nước đi vẫn ở mục chờ GS-C3 | — |
| Dự báo giờ máy của lộ trình | `plugins/acceptance-gate/scripts/gio-may.mjs` | mã đang chạy | có luật «chưa đủ số thì nói chưa đủ»; không lấy con số, vì nó đoán giờ máy chứ không đoán giờ gộp | — |
| Phép đo giờ từ ký tới gộp | `plugins/dispatch/scripts/do-gop.mjs` | mã đang chạy | có cách đọc lịch sử nhánh chính | — |
| Lệnh ghi câu hỏi cho chủ kho | `plugins/dispatch/scripts/hoi.mjs` | mã đang chạy | có, làm mẫu cho lệnh khai điều đang chờ | — |
| Phép diễn lại 29/12 | lịch sử git của hai kho, sổ đợt và lời ghi của giám sát trên một máy, ngoài git | đo | có, phần con số | — |

## Cổng 0

- **Khuyến nghị: dựng, sau khi «việc chờ của giám sát» gộp.** Đây là điều chủ kho hỏi chừng bốn lần mỗi ngày, và là phần
  duy nhất trong đợt trả lời đúng câu ấy. Phép đoán đã thử xong trên số liệu cũ trước khi viết dòng mã nào.
- **decision = …** Chưa ký.
- **Giá:** một vòng T2 cỡ mười tiêu chí; kho dự báo 1,6–5,2 giờ máy, chừng 2,7 % hạn mức tuần. Từ lúc duyệt ô tới lúc gộp:
  một nửa số việc gần đây gộp trong 9 giờ, chín phần mười trong 27 giờ, nhưng chỉ tính từ lúc hàng trước gộp. Cần chủ kho ở
  hai lượt nữa, duyệt phạm vi và ký; ba vòng gần nhất cần từ hai tới năm lượt.
- **Chỗ yếu nhất:** việc đứng chỉ có lý do khi giám sát khai (giả định 4). Nếu giám sát không khai, bảng vẫn đúng nhưng ít
  dùng được: nhiều dòng «chưa rõ vì sao».
- **Dựng nhỏ hơn cũng là lối sống được:** bỏ việc ngoài sổ (mã `GG2`) và dòng về máy (mã `GG6`), còn chừng tám tiêu chí. Mất
  phần thấy việc của máy kia và biết máy còn chỗ hay không.
- **Không dựng thì** chủ kho hỏi như hôm nay, giám sát ước tay. Đường đảo khi đã dựng: một khoá tắt, bảng về như cũ.
- **disposition = …**
- **Ngưỡng UAT chốt cùng lúc ký:** chép từ bullet `[đề xuất]` sau khi người gỡ tiền tố.
- **Chưa phê ở đây:** gần cả ô là CỘNG (mã `GG1` tới `GG6`), từng mã phải được phê đích danh ở Cổng Phạm vi (ADR 0018).
- **Việc này là kit sửa kit.** Luật cho tối đa một vòng như vậy giữa hai mốc được một kho nhận, và chỉ khi chủ kho gọi tên.
  Hàng «việc chờ của giám sát» đã dùng suất ấy, nên ký dựng ô này cũng là gọi tên thêm một vòng.

## Thước đo thành công → ứng viên criterion

- Việc đang chạy, kho có từ tám việc cùng chặng đã gộp → đúng hai mốc, bằng hai mốc tính sẵn từ lịch sử mẫu; đổi giờ nhìn thì hai mốc đổi theo.
- Chưa đủ tám việc → «chưa đủ số», không giờ nào (đối chứng).
- Việc đang đứng → không giờ; điều đang chờ, ai gỡ được, từ lúc nào, và còn bao lâu sau khi điều ấy xong.
- Giám sát khai một điều đang chờ bằng một lệnh; việc kia gộp, hồ sơ được ký, câu hỏi đóng, lượt máy nhả → dòng tự đổi thành «chạy được từ …»; chưa xong → giữ nguyên (đối chứng).
- Việc đứng chưa ai khai → «chưa rõ vì sao», kèm từ lúc nào; lần thức kế của giám sát liệt đúng việc ấy; không sinh thêm lần gọi nào.
- Việc kế: nhiều nhất ba việc, mỗi việc kèm điều nó đợi và ai gỡ.
- Không lượt nặng nào chạy → đúng một dòng lý do, lấy từ các việc đang đứng; không còn chữ «trống» trần.
- Không đủ chỗ cho một lượt nữa → nói thiếu gì và tên tiến trình lớn nhất không thuộc đợt; đủ chỗ → không nêu tên ai (đối chứng).
- PR đang mở có hồ sơ mà không nằm trong sổ → có dòng kèm giờ bản đẩy cuối; hồ sơ đã gộp bằng PR khác → không có dòng (đối chứng).
- Bảng, khung, lệnh xem và câu trả lời của giám sát dùng cùng một khối chữ; đợt mở bằng bản gói cũ và kho không chạy đợt → không đổi gì.

## Out of scope từ khám phá

- Không đề xuất nước đi, không đổi thứ tự, không thẻ báo mốc sắp trễ: vẫn ở mục chờ GS-C3.
- Không mặt nhìn mới, không chuông, không thêm lần gọi giám sát hay chủ kho.
- Không chạy hai lượt nặng một lúc. Bảng chỉ nói còn chỗ hay không.
- Không tắt hay khởi động lại tiến trình nào. Bảng chỉ nêu tên; làm gì với nó là việc của người.
- Không giờ cho một việc chạy riêng ngoài đợt: vẫn ở mục chờ GS-C7.
- Không đọc sổ của máy kia: vẫn ở mục chờ GS-C6. Việc của máy ấy chỉ thấy tới bản đẩy gần nhất.
- Không nhờ mô hình đoán giờ. Phép đoán chỉ đếm các việc đã gộp, nên ai cũng tính lại được.
