---
schema_version: 1
slug: dong-trang-thai-mot-viec
feature: "Người chạy một việc mở phiên là thấy ngay việc của mình đang ở chặng nào, cổng kế là gì, phiên đang chạy hay đã dừng, và lượt máy đang chạy đã xong mấy phần; khung chỉ ghi «chờ bạn» khi việc đứng ở một cổng mà không gì đang chạy; bấm vào thì thấy đủ bốn chặng kèm giờ của từng chặng; không phải gõ lệnh hay hỏi phiên"
owner: phanlemanh@gmail.com
stage: discovery              # discovery | decided | archived
decision:         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: 
decided_at:     # ISO UTC
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: KV1
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

# Cơ hội: mở phiên là thấy việc đang ở đâu

**Mở:** 2026-12-29, chủ kho gõ «Soạn hai ô». Ô mở cùng lượt: `_acceptance/viec-cho-bao-dung/`.

## Vấn đề & ai gặp

Mở từ hàng KV1 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt giam-sat-va-khung-viec-2912, mã DT1, mã DT2, mã DT3, mã DT4, mã DT5, mã DT6
Mốc: Mốc K — giấy giao việc (DP13), quyền sửa bài kiểm (DP14) và khung cho người chạy một việc (KV1); số đặt lúc cắt, kho nhận do chủ kho chọn ở Cổng Phạm vi của vòng cắt mốc — 05/01/2027. Máy đề xuất, ngày tính từ nhịp thật của kho; ô không được quyết dựng thì rời mốc, dựng xong sớm thì dời sang Mốc J.

Người chạy một việc mở phiên là thấy ngay việc của mình đang ở chặng nào, cổng kế là gì, phiên đang chạy hay đã dừng, và lượt máy đang chạy đã xong mấy phần; khung chỉ ghi «chờ bạn» khi việc đứng ở một cổng mà không gì đang chạy; bấm vào thì thấy đủ bốn chặng kèm giờ của từng chặng; không phải gõ lệnh hay hỏi phiên

Gốc: crm/_acceptance/tin-hieu-tu-ve-kho/ — lúc đổi tài khoản 14/10 phải viết tay một bản bàn giao mới biết việc đang ở đâu.

Ca ấy mất dấu ba việc cùng một lúc. Ô này chỉ chữa phần của từng việc, không chữa phần nhiều phiên.

Vì sao: chủ kho nghe người dùng khác của kit nói rằng họ không biết việc đang chạy ra sao (26/12). Phần ấy **chưa có số
nào**. Số đo được là của riêng chủ kho, trên một máy, 01/11 → 29/12: 356 lần hỏi hiện trạng.

| Hỏi ở phiên nào | Số câu | Ô này chạm tới? |
|---|---|---|
| Phiên giám sát của một đợt | 234 | không. Ý ấy có ô riêng: `_acceptance/gio-gop-ca-dot/` |
| Phiên thợ trong đợt | 83 | không: trong đợt đã có dải của đợt |
| Phiên chạy riêng, ngoài đợt | 36 | có |
| Phiên khác | 3 | không |

Đọc từng câu trong 36 câu ấy:

| Điều câu hỏi muốn biết | Số câu | Ai trả lời được |
|---|---|---|
| Lượt máy dài (ghim lại bằng chứng, đường nền) tới đâu rồi, có gì đỏ không | 12 | chưa chỗ nào — **phần ô này thêm vào** |
| Việc đang ở chặng nào, có cần quyết gì không | 4 | hồ sơ, trừ một câu xin kể lại bối cảnh |
| PR và CI | 9 | GitHub, và thanh trạng thái PR của app |
| Cả kho, nhiều phiên, chuyện khác | 11 | không thuộc khung một việc |

Dựng đúng như đã cắt thì khung trả lời được nhiều nhất 4 trong 36 câu; thêm lượt máy đang chạy thì nhiều nhất 16, tức là
chừng hai câu mỗi tuần. Với riêng chủ kho như thế là ít: 7 trong 12 câu về lượt máy dồn vào một ngày (16/12), và trong 74
lượt máy dài từ 10 phút chỉ 6 lượt có người hỏi. Lý do để dựng là người dùng khác của kit.

Người dùng khác có thể đang thiếu một trong ba điều, và khung trả lời ba điều ấy rất khác nhau:

| Điều có thể đang thiếu | Khung trả lời được tới đâu |
|---|---|
| Việc đang ở chặng nào, máy chạy tới đâu | được: đọc thẳng từ hồ sơ và từ lượt máy |
| Còn bao lâu nữa | không: kho ít việc thì con số đoán sai, nên đã tách sang mục chờ GS-C7. Đây lại là điều chủ kho muốn biết nhất, ở mức cả đợt (29/12) |
| Mình có phải làm gì không | một phần: trong 30 lần phiên thật sự chờ chủ kho, khung nói ra được 12 |

## Giả định chốt sinh tử

Rẻ nhất đứng trước. Chiều 29/12 đã thử trên số liệu cũ, chưa dựng gì. Một người soi thứ hai đọc lại độc lập và bác giả
định 3 ở bản đầu của ô này.

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Người dùng khác vướng vì không thấy việc đang ở chặng nào và máy chạy tới đâu | khung đúng mà không trúng điều họ thiếu; lợi còn lại là chừng hai câu mỗi tuần của chủ kho | hỏi đúng người đã nói câu ấy, câu soạn sẵn ở mục «Kết quả prototype» | **Chưa thử.** Mới có một lời kể lại. Chỉ chủ kho biết họ là ai |
| 2 | Hồ sơ đủ để trả lời câu người ta hay hỏi | dựng xong vẫn phải hỏi phiên | đọc từng câu đã hỏi ở phiên chạy riêng | **Sai.** Nhiều nhất 4 trong 36 câu → thêm lượt máy đang chạy |
| 3 | Hồ sơ nói đúng bước kế là của ai | khung nói «máy đang làm» trong lúc phiên chờ người | đọc 77 câu phiên thợ trả lời lúc chủ kho hỏi, so với hồ sơ lúc ấy | **Sai.** Trong 64 câu đọc ra được phiên đang chờ ai, hồ sơ nói đúng 42, sai 22; 17 lần sai là phiên chờ chủ kho mà hồ sơ không nói thế. → khung chỉ nói điều thấy được, và chỉ ghi «chờ bạn» khi việc đứng ở một cổng, phiên đã dừng, không lượt máy nào chạy: cách ấy đúng 12 lần, sai 1 lần |
| 4 | Khung biết phiên này đang làm việc nào | khung hiện hồ sơ của việc trước | xem bản thử trên một máy, tối 28/12 | **Chưa đứng.** Bản thử sai đúng lỗi này: phiên đã sang việc mới mà hàng vẫn ghi việc cũ đã gộp. Đã sửa; tối 29/12 hai phiên từng đổi việc đều hiện đúng việc mới. Bản thử vẫn dừng tối ấy vì sai ở chỗ khác: nó suy «chờ bạn» từ lời văn của phiên, đúng cách ô này không dùng. Không chắc là việc nào thì khung phải nói không rõ |
| 5 | Nói được «chặng này thường mất bao lâu» | in một con số sai | lấy các việc trước đoán việc sau ở ba kho | **Bỏ khỏi ô.** Hai kho nhiều việc thì đoán được bằng mốc ba phần tư, kho mới có 18 việc thì đoán sai → sang mục chờ GS-C7. Không câu nào trong 36 câu hỏi điều này, nhưng đếm chữ là chưa đủ: chủ kho chỉ gõ «kiểm tra tiến độ», tới 29/12 mới nói điều muốn biết là bao giờ gộp |
| 6 | Đọc đủ nhanh để vẽ lúc mở phiên | mở phiên chậm hẳn | đo giờ đọc một hồ sơ ở ba kho | **Đứng.** Chậm nhất 0,13 giây |
| 7 | Lượt máy dài để lại dấu cho khung đọc | không có gì để vẽ | đọc mã của lượt ghim lại và đường nền | **Chưa có, thêm được.** Cả hai biết tổng số lệnh và biết lúc từng lệnh xong, nhưng không ghi vào chỗ nào cho khung đọc |
| 8 | Người dùng khác chạy bản Claude Code vẽ được khung | họ không thấy gì | hỏi số bản, cùng lượt với dòng 1 | **Chưa thử.** Trên một máy, bản 2.1.295 vẽ được, 2.1.281 thì không. Lối lùi là lệnh xem một việc |

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] một người chạy riêng một việc, không phải chủ kho, nhìn khung có biết ngay việc tới đâu và máy đang chạy hay đã dừng không; và khung có lần nào nói sai không?
- Kết quả nào là SỐNG: [đề xuất] một người dùng khác của kit nhìn khung mười giây rồi nói đúng hai điều ấy, và hai tuần sau vẫn để khung bật; 20 lần mở phiên đem so với điều đang thật sự diễn ra trong phiên, không chỉ với hồ sơ, không lần nào khung nói sai
- Kết quả nào là CHẾT: [đề xuất] người ấy có khung mà vẫn phải hỏi phiên «tới đâu rồi», hoặc tắt khung; hoặc khung nói sai, sửa một lần rồi vẫn nói sai
- Timebox: [đề xuất] 2027-01-05 — có câu trả lời của một người dùng khác thì trình lại; tới ngày ấy chưa hỏi được ai thì xếp lại. Chủ kho chọn dựng ngay thì đây là hạn trình ký. SỐNG hay CHẾT đọc trong hai tuần kể từ ngày người ấy cài bản có khung; tới 2027-01-31 chưa ai cài thì ghi «chưa đo được»

Không lấy số câu hỏi của chủ kho làm ngưỡng: nó thưa tới mức không dựng gì cũng «đạt».

## Kết quả prototype

Chưa dựng. Có câu hỏi và bản phác bằng chữ để đem hỏi một người dùng khác. Hỏi trước, đưa phác sau; đưa phác trước thì câu
trả lời đi theo phác.

> Lần gần nhất bạn chạy một việc bằng kit mà không biết nó đang ra sao là lúc nào? Lúc ấy bạn muốn biết điều gì nhất? Bạn
> dùng Claude Code bản số mấy?

```
Xuất báo cáo PDF · chờ ký · máy đang ghim lại bằng chứng: 17/38 lệnh, 1 đỏ, 41 phút · cổng kế: Cổng Bằng chứng

   Thiết kế   xong        32 phút
   Làm        xong        1 giờ 55 phút
   Chấm       xong        2 giờ 24 phút, hai lượt
   Chờ ký     đang ở đây  1 giờ 10 phút
```

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Bản phạm vi của đợt cắt, kèm chỗ trong mã của từng mục | `docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md` | đề bài + đo | có | chủ kho, «Cắt bốn hàng» và «Thêm khung rồi gộp» 29/12 |
| Hình khung một việc | `docs/superpowers/plans/2026-12-27-hanh-trinh-va-giay-giao-viec.md`, mục 4.1 | mẫu vẽ | có phần đường đi của việc; không lấy câu «Không cần bạn lúc này», giờ thường mất và hai nút «Tiếp việc», «Đã xong» | — |
| Dải và khung của đợt | `plugins/dispatch/hooks/mod/khung.ts` | mã đang chạy | có cách vẽ và cách đọc theo nhịp | — |
| Bảng nhãn trạng thái của kit | `plugins/acceptance-gate/scripts/trang-thai-ho-so.cjs` | mã đang chạy | có nhãn và cổng; không lấy phần nói bước kế là của ai | — |
| Lời chủ kho 29/12 về giờ gộp của cả đợt, kèm số đo | `docs/plans/2026-12-29-hat-giong-gio-gop-va-viec-ke-cua-dot.md` | lời + đo | không: việc của cả đợt, đã có ô riêng `_acceptance/gio-gop-ca-dot/` | — |
| Phép đếm câu hỏi, 77 câu trả lời đọc tay và giờ từng chặng 29/12 | bản ghi phiên của một máy và lịch sử git của ba kho | đo | có, phần con số | — |

## Cổng 0

- **Chủ kho đã tự trả lời câu soạn sẵn (29/12):** muốn biết nhất là bao giờ gộp, việc nào chạy kế, đợi điều gì, vì sao máy
  chưa chạy. Cả bốn ở mức cả đợt, khung này không trả lời được điều nào. Đó là lời của chủ kho; một người chỉ chạy một việc thì
  vẫn chưa ai hỏi.
- **decision = …** Chưa ký. Chủ kho gõ «Theo khuyến nghị» (29/12, 14:19) cho lối để ngỏ ô này: hỏi một người dùng khác một
  câu trước, rồi trình lại. Lợi cho riêng chủ kho nhỏ, nên đáng dựng hay không nằm ở người dùng khác, mà khung chỉ trả lời
  tốt một trong ba điều họ có thể đang thiếu. Chờ không làm chậm việc nào: không hàng nào đứng trên hàng này.
- **Dựng ngay cũng là lối sống được.** Giá: một vòng T2 cỡ mười tiêu chí; kho dự báo 1,6–5,2 giờ máy, chừng 2,7 % hạn mức
  tuần. Từ lúc duyệt ô tới lúc gộp: một nửa số việc gần đây gộp trong 9 giờ, chín phần mười trong 27 giờ (20 việc gần nhất;
  thử lại 62 lần thì mốc muộn đúng 53).
  Rủi ro là khung đúng mà không trúng điều người ta thiếu. Đường đảo: một khoá tắt.
- **Chưa ký thì ô ở lại khám phá.** Không dùng lối `iterate`: ở kho này máy đọc chữ ấy là mở vòng.
- **disposition = …**
- **Ngưỡng UAT chốt cùng lúc ký:** chép từ bullet `[đề xuất]` sau khi người gỡ tiền tố.
- **Chưa phê ở đây:** cả ô là CỘNG, từng mã phải được phê đích danh ở Cổng Phạm vi (ADR 0018).
- **Việc này là kit sửa kit.** Luật cho tối đa một vòng như vậy giữa hai mốc được một kho nhận, và chỉ khi chủ kho gọi tên.
  Chủ kho đã gọi tên hàng này ngày 29/12.

## Thước đo thành công → ứng viên criterion

- Mỗi trạng thái của bảng nhãn → dòng hiện đúng nhãn và đúng cổng kế, lấy nguyên từ bảng nhãn của kit.
- Phiên đang chạy hay đã dừng → dòng nói đúng như thế. «Chờ bạn» chỉ hiện khi việc đứng ở một cổng, phiên đã dừng và không lượt máy nào chạy; việc chưa đóng thì không lần nào khung nói người chạy không phải làm gì.
- Lượt ghim lại hay đường nền đang chạy → đã xong mấy lệnh trên tổng số, mấy lệnh đỏ, chạy được bao lâu.
- Lượt ấy bị ngắt giữa chừng → «mất nhịp từ …», không hiện như đang chạy (đối chứng).
- Khung mở ra đủ bốn chặng: chặng đã qua và chặng đang chạy kèm giờ, chặng chưa tới chỉ ghi tên. Hồ sơ từng lùi trạng thái thì cộng dồn; thiếu mốc thì ghi «không rõ».
- Phiên sang việc mới → khung theo việc mới; không gắn được phiên với việc nào thì ghi «không rõ việc nào», không giữ hồ sơ của việc trước.
- Lệnh xem một việc in đúng nội dung của khung.
- Kho chưa dựng kit hoặc đã tắt → không hiện gì, lệnh cũ cho cùng kết quả từng byte (đối chứng).
- Phiên trong một đợt → chỉ dải của đợt (đối chứng).
- Mở phiên không phải chờ khung: đọc hỏng hay đọc chậm thì phiên vẫn mở như thường.

## Out of scope từ khám phá

- Không bảng nhiều phiên, không chuông: thuộc bản thử Hành trình, đã dừng tối 29/12 vì không đạt.
- Không đọc chữ của phiên để đoán phiên có đang hỏi người không. Đây là phần khung sẽ không biết: 18 trong 30 lần phiên chờ chủ kho, khung chỉ nói được là phiên đang chạy hay đã dừng.
- Không hiện PR và CI: app đã hiện.
- Không đổi dải và khung của đợt.
- Tiến độ bên trong một lượt chấm: app có màn theo dõi riêng cho nó; khung chỉ ghi lượt thứ mấy và chạy bao lâu.
