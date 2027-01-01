# Bản phạm vi — giám sát báo đúng, người chạy một việc thấy việc của mình (đợt phạm vi `giam-sat-va-khung-viec-2912`)

Chủ kho gõ «Cắt bốn hàng» ngày 29/12/2026, sau khi đọc bảng soát mười sáu hạng mục của kế hoạch Hành trình và Giấy giao
việc (`docs/superpowers/plans/2026-12-27-hanh-trinh-va-giay-giao-viec.md`) với những gì kit 3.11.0 và Claude Code
2.1.358 đã có. Lúc 09:42 cùng ngày chủ kho gõ thêm «Thêm khung rồi gộp»: hàng KV1 nhận thêm khung mở ra (mã `DT5`), vì
nó từng được vẽ cho chủ kho xem mà lượt cắt đầu bỏ sót không nói. Hạng mục đã có sẵn thì không thành hàng; hạng mục để sau
nằm ở mục chờ điều kiện, kèm ngưỡng mở lại.

**Hàng thứ năm, thêm chiều 29/12.** Lúc đọc hai ô đầu, chủ kho nói rõ điều mình muốn biết mỗi khi hỏi «tiến độ»: bao giờ
gộp, việc nào chạy kế, đợi điều gì, vì sao máy trống. Lượt cắt sáng đã đọc sai chỗ này (hạt giống
`docs/plans/2026-12-29-hat-giong-gio-gop-va-viec-ke-cua-dot.md`, mục 2). Lúc 14:19 chủ kho gõ «Theo khuyến nghị»: dựng DP12
trước, và soạn hàng DP15 cùng ô của nó để duyệt riêng.

Bản này chỉ đo và soạn, chưa dòng mã nào được viết. «Cắt bốn hàng» là nhận phạm vi và thứ tự, chưa phải chữ `build` của hàng
nào. DP12 có chữ `build` lúc 14:19 ngày 29/12, DP15 (bản nhỏ) tối 31/12; KV1 và CN1 chưa.

**Đợt và mốc, tối 29/12.** Chủ kho gõ «Chuẩn bị đợt». Gói đợt nằm ở `docs/plans/dot-giam-sat-va-khung-viec-2912/`: hai dãy, luật
riêng, và cách tính ngày. Hai mốc máy đề xuất, chủ kho duyệt cùng thẻ mở đợt: Mốc J (DP12, DP15) ngày 03/01/2027 và Mốc K
(KV1, DP16 từ tối 30/12, CN1 từ sáng 31/12) ngày 05/01/2027. Chúng thay mốc 08/01 của bản sáng 29/12, vốn đặt cho đủ phép kiểm chứ không tính từ nhịp nào.
Sáng 31/12 Mốc J được cắt trước, thành bản 3.12.0, chỉ mang DP12; DP15 dời sang Mốc K, ngày 05/01/2027.

**Quyết tối 31/12: không mở đợt, chạy một hàng.** Đọc xong hai bài thử giấy, chủ kho gõ «Dựng bản nhỏ»: DP15 chạy một mình, bỏ phần máy
đoán giờ (`GG1`) và dòng máy còn chỗ (`GG6`), hai mã ấy sang mục chờ GS-C9. DP16 không sót chỗ nào trong đêm thử nên sang mục chờ, giữ
luật viết tay. KV1 chờ hỏi một người dùng khác tới 05/01; CN1 chờ sau DP15. Mốc K chỉ còn DP15.
Tối 01/01 Mốc K được cắt thành bản 3.13.0, kèm bản vá cho kho có danh sách tệp dài hơn 1 MiB (chủ kho: «Đi cùng»).

**Hai hàng rời đợt, sáng 30/12.** DP13 (giấy giao việc) và DP14 (quyền sửa bài kiểm) chờ kết quả của giấy viết tay, chạy từ
08:00 ngày 27/12. Mức chốt trước khi thử là mỗi ngày chủ kho nhắc không quá 4 câu; ba ngày đầu là 4, 3 rồi 7 câu (đếm
tới 06:55 ngày 30/12), nên giấy không đạt được nữa. Trong 14 câu ấy, 9 câu hỏi tiến độ, 2 câu hỏi chung («Đang kẹt vấn đề gì?», «Cần tôi quyết điều gì?»), 3 câu bảo mở
hay dọn phiên, không câu nào nhắc lại vai. Giấy chỉ chữa được loại thứ ba; loại đầu là việc của DP15. Hai hàng chuyển sang mục
chờ điều kiện và giữ nguyên mã. Riêng `GV3` là chỗ hở của quyền đang chạy, không phải của giấy, nên thành mục riêng GS-C8.

**Hàng thêm, tối 30/12.** Sáng 30/12 chủ kho hỏi phương pháp cho những lúc máy chờ mình: quyết trước, hay chạy trước rồi quyết sau.
Đo 23 đêm trước khi trả lời (mục «Giờ chờ ban đêm»), rồi đề xuất hai phần: luật ban đêm viết tay cho giám sát, chạy từ đêm mở
đợt, và hàng DP16 «Danh sách trước giờ nghỉ» cho phần mà lời dặn không giữ được. Chủ kho gõ «Thêm vào đợt». Lời ấy nhận hàng và
luật vào đợt, chưa phải chữ `build` của hàng.

**Hàng thêm, sáng 31/12.** Một máy chạy đợt báo ổ đĩa phình vì cây làm việc: 125 cây, phần lớn dung lượng là hồ sơ chép lặp. Đo trên
máy thứ hai và ở các kho khác dùng kit thì gốc nằm ở kit: ảnh bằng chứng chỉ thêm vào, mỗi cây chép lại tất cả, và cây tạo tay thì
kit chỉ dặn dọn lúc đóng đợt (mục «Cây làm việc và ảnh của hồ sơ cũ»). Chủ kho gõ «Thêm vào đợt»: nhận hàng CN1 «Cây nhẹ, tự gỡ»,
chưa phải chữ `build`.

Chiều 29/12, lúc soạn ô Cổng Đáng cho DP12 và KV1, hai hàng ấy được thử trên số liệu cũ, và cả hai đều đổi:

- **DP12:** đổi điều kiện gọi giám sát khi đợt đứng (mã `CH2`), vì điều kiện cắt lúc đầu gọi oan cả 8 lần khi diễn lại. Thêm
  mã `CH8`: sổ đợt chưa ghi giờ xin, nên không đo lại được đợt đứng bao lâu.
- **KV1:** thêm mã `DT6` (lượt máy đang chạy tới đâu); dời «chặng này thường mất bao lâu» sang mục chờ điều kiện (mã `SA7`);
  và không nói bước kế là của ai, vì hồ sơ nói sai điều ấy 22 trong 64 lần.

- **DP15:** thử trước khi viết hàng, rồi một người soi độc lập đọc lại. Ba điều ở hạt giống phải đổi. Giờ gộp tính từ lúc
  vào chặng thì sai với người đang nhìn bảng, nên đổi cách đoán; cách mới vẫn thô, và không hay
  hơn giờ giám sát ước tay, nên chỉ điền cho dòng chưa ai ước. Gần nửa số việc lúc nhìn là đang đứng, nên không có giờ mà phải nói điều đang chờ. Và sổ của đợt chưa nói được một việc
  đang dở chờ gì, nên hàng nối ba chỗ ghi đã có vào từng việc (mã `GG3`).

Căn cứ nằm ở năm ô `_acceptance/viec-cho-bao-dung/`, `_acceptance/gio-gop-ca-dot/`, `_acceptance/danh-sach-truoc-gio-nghi/`,
`_acceptance/dong-trang-thai-mot-viec/` và `_acceptance/cay-nhe-tu-go/`.

| Thứ tự | Hàng | Xong thì thấy gì | Đứng trên |
|---|---|---|---|
| 1 | DP12 — việc chờ của giám sát báo đúng | Bảng không còn câu đã xong; giám sát không bị gọi vì chuyện đã qua; đợt đứng thật thì có người được gọi | — |
| 1, không chung tệp mã | KV1 — dòng trạng thái và khung cho người chạy một việc | Mở phiên là thấy chặng, cổng kế, phiên đang chạy hay đã dừng, và lượt máy tới đâu; bấm vào thì thấy đủ bốn chặng kèm giờ | — |
| 2 | DP15 — giờ gộp và việc kế của cả đợt | Nhìn bảng một lần là lập được kế hoạch: việc nào gộp khoảng lúc nào, việc đứng thì chờ gì, việc nào chạy kế, vì sao máy trống | DP12 |
| 3 | DP16 — danh sách trước giờ nghỉ | Nói sắp nghỉ là có danh sách đủ: ký gì ngay, mở phiên nào, trả lời sẵn câu nào; máy chạy tới sáng theo đúng các câu ấy; sáng ra có bản kê | DP15 |
| 2, sau KV1 trong cùng dãy | CN1 — cây nhẹ, tự gỡ | Cây mới không chép ảnh của việc đã xong; việc gộp xong thì cây thử và tệp tạm của nó tự mất, cây chưa chắc thì được nêu tên | — |

Ba điều cần biết khi gộp PR này:

1. **Cả năm hàng đều là việc sửa kit của kit.** Luật chiều rộng cho tối đa một vòng như vậy giữa hai mốc được một kho nhận,
   và chỉ khi chủ kho gọi tên. Chủ kho đã gọi tên cả năm; mở ô nào, lúc nào vẫn là chữ của chủ kho ở Cổng Đáng. Đợt
   `nhieu-may-gop-chung-1012` đi cùng lối: chủ kho gọi tên «mở bước 2», năm hàng.
2. **DP15 và DP16 mỗi hàng còn một bài thử giấy, đọc tối 31/12.** DP15: giám sát trả lời «tiến độ» theo mẫu trong ô của nó; quá nhiều
   việc đứng mà không nói được vì sao thì chưa mở vòng. DP16: so danh sách giám sát viết tay với những chỗ dừng thật trong đêm;
   không sót, hay chưa có số, thì khuyên chưa dựng. DP12, KV1 và CN1 không phụ thuộc phép thử nào.
3. **Phần CỘNG chưa được phê.** Mã nào là CỘNG thì ghi ở cột «Loại» của bảng đo lại. Từng vòng phải xin chủ kho phê đích
   danh ở Cổng Phạm vi (ADR 0018).

<!-- <<<PHAM-VI-MA -->
```
dot: giam-sat-va-khung-viec-2912
dang: chuoi
nguon: chủ kho gọi tên «Cắt bốn hàng» 29/12, «Theo khuyến nghị» 29/12 14:19 cho hàng thứ năm và «Thêm vào đợt» 30/12 cho DP16 và 31/12 cho CN1 · kế hoạch docs/superpowers/plans/2026-12-27-hanh-trinh-va-giay-giao-viec.md (mục 6 · 7.4 · 8) · hạt giống docs/plans/2026-12-08-hat-giong-can-nguoi-tra-loi-qua-xong.md · docs/plans/2026-12-08-hat-giong-dot-dung-la-trang-thai-khong-phai-su-kien.md · docs/plans/2026-12-12-hat-giong-muc-bam-gop-khong-danh-thuc-giam-sat.md · docs/plans/2026-11-24-hat-giong-doi-soat-cau-hoi-mo-va-pr.md · docs/plans/2026-12-21-hat-giong-dieu-phoi-chu-dong-han-ngan-sach-quyen.md · docs/plans/2026-11-27-hat-giong-uy-quyen-lat-2.md · docs/plans/2026-10-14-hat-giong-hien-trang-sau-doi-tai-khoan.md · docs/plans/2026-10-13-hat-giong-kenh-lien-may-dieu-phoi.md · docs/plans/2026-12-29-hat-giong-gio-gop-va-viec-ke-cua-dot.md

- `CH1` — máy tự giảm tải rồi tự hết vẫn nằm lại thành việc chờ, nên phần lớn lần gọi giám sát là gọi vì chuyện đã qua
- `CH2` — máy tự báo nặng nhiều phút liền, có đơn nằm chờ mà không lượt nặng nào chạy, thì không gọi ai, nên đợt đứng hàng giờ mà người phát hiện là chủ kho
- `CH3` — câu giám sát hỏi chủ kho chỉ rời bảng khi giám sát tự gõ lệnh đóng, kể cả khi hồ sơ nó hỏi đã ký
- `CH4` — câu của thợ cần chủ kho, đã được trả lời ngay trong phiên của dãy, vẫn nằm ở danh sách chờ tới khi có người ghi một tệp trả lời thay chủ kho
- `CH5` — dòng «tin quá hạn» không kèm lệnh đóng nó, nên một tin đã trả lời ở chỗ khác treo mãi trên bảng
- `CH6` — mục chỉ người bấm được (nút gộp) vẫn gọi giám sát dậy, dù giám sát không làm gì được với nó
- `CH7` — lệnh mở đợt và lệnh nối lại còn dặn bấm nút từng dãy, trong khi app mở thẳng được phiên trong lượt chủ kho gõ lệnh
- `CH8` — sổ đợt không ghi lúc một đơn vào hàng chờ, và có loại dòng mất giờ của chính nó, nên không đo lại được đợt đã đứng bao lâu
- `DT1` — người chạy một việc không có chỗ nào tự hiện việc của mình đang ở chặng nào, và có phải đang chờ mình ở một cổng không; phải gõ lệnh hoặc hỏi phiên
- `DT2` — không chỗ nào nói cổng kế của việc đang chạy là gì
- `DT3` — lệnh xem trạng thái in mọi hồ sơ của kho, không có cách xem riêng một việc ở nơi không vẽ được dòng trạng thái
- `DT4` — kho chưa dựng kit, kho đã tắt dòng này và phiên nằm trong một đợt phải giữ đúng như hôm nay
- `DT5` — không chỗ nào cho thấy trọn đường đi của một việc: chặng nào đã qua mất bao lâu, chặng đang chạy được bao lâu, còn những chặng nào
- `DT6` — lượt máy dài (ghim lại bằng chứng, đường nền) chạy tới hàng giờ mà không chỗ nào cho thấy đã xong mấy lệnh, có gì đỏ không, còn chạy hay đã chết
- `GG1` — không chỗ nào nói một việc bao giờ gộp; hỏi giám sát thì nhiều nhất một trong bảy việc được trả lời kèm giờ, và giờ ấy là ước tay, không kèm mốc muộn
- `GG2` — việc đang mở trên PR mà không nằm trong sổ của máy này thì không hiện ở bảng nào của đợt
- `GG3` — sổ giữ được một hàng chưa bắt đầu tới khi việc khác gộp, nhưng một việc đang dở chờ gì thì chỉ nằm trong lời ghi của giám sát, nên không ai thấy lúc điều ấy đã xong mà việc chưa chạy
- `GG4` — không chỗ nào nói việc chạy kế là việc nào, chạy được khi nào, ai gỡ
- `GG5` — máy không chạy lượt nặng nào thì bảng chỉ ghi «trống», không nói vì sao
- `GG6` — khi chưa có đơn xin thì không chỗ nào nói máy còn chỗ cho thêm một lượt nặng hay không, và không chỗ nào nói thứ gì đang chiếm chỗ; máy đã đo cả hai, nhưng số đo thứ hai thiếu phần bộ nhớ đã nén
- `GG7` — mỗi lần chủ kho hỏi «tiến độ», giám sát viết tay lại cả bảng, nên câu trả lời lúc có giờ lúc không
- `GG8` — kho chưa đủ việc xong, đợt mở bằng bản gói cũ và kho không chạy đợt phải giữ đúng như hôm nay
- `TN1` — không chỗ nào liệt được mọi chỗ sẽ dừng chờ chủ kho từ giờ nghỉ tới sáng; bảng chỉ có chỗ đang chờ lúc này, và danh sách giám sát viết tay đã sai một tối, sót một tối
- `TN2` — thẻ đã sẵn, hay sẽ có trong nửa giờ, không được đưa ra trước khi chủ kho nghỉ; phiên giữ thẻ mà tắt trước khi trình thì không bảng nào nhắc tới thẻ ấy
- `TN3` — việc cần phiên mới phải đợi một lượt chủ kho gõ, nên quên mở trước giờ nghỉ thì máy hết việc giữa đêm
- `TN4` — câu trả lời trước của chủ kho, dạng «nếu… thì…», không có chỗ giữ mà máy đọc được: điều kiện, trần và hạn chỉ nằm trong lời chat
- `TN5` — câu hỏi đã có câu trả lời trước vẫn phải nhờ giám sát nhớ ra; quên thì hỏi lại giữa đêm, nhớ sai thì làm ngoài lời
- `TN6` — việc gỡ lại rẻ vẫn đứng chờ chủ kho qua đêm, dù giám sát đã có sẵn khuyến nghị và luật đã cho tự quyết
- `TN7` — sáng ra không có bản kê: thẻ nào ký trước, đêm qua máy đã tự làm gì và gỡ lại bằng cách nào, chỗ dừng nào danh sách đã sót
- `TN8` — chữ ký, xoá dữ liệu thật và phát hành không bao giờ được trả lời trước; chủ kho không trả lời gì, đợt mở bằng bản gói cũ và kho không chạy đợt phải giữ đúng như hôm nay
- `CY1` — mỗi cây làm việc mới chép lại ảnh bằng chứng của mọi hồ sơ đã xong, dù chỉ việc đang làm mới cần ảnh của nó
- `CY2` — trang bằng chứng và phép kiểm ảnh coi ảnh vắng trên đĩa là ảnh không tồn tại, nên cây không mang ảnh cũ sẽ báo sai ở hồ sơ đã xong hay hồ sơ mở lại
- `CY3` — việc gộp xong mà cây thử phiên tạo tay vẫn nằm lại; kit chỉ dặn dọn lúc đóng đợt, việc chạy ngoài đợt thì không có lời dặn nào
- `CY4` — không phép so nào nói một cây gỡ được hay chưa, nên người dọn phải soi tay từng cây, hoặc không ai dám dọn
- `CY5` — tệp tạm của việc đã gộp (thư viện, bản dựng, bộ nhớ đệm, bản sao) ở lại vô hạn, và không chỗ nào cho biết chúng nặng bao nhiêu
- `CY6` — gỡ một cây không để lại dòng nào: gỡ gì, dựng lại bằng cách nào
- `CY7` — kho không bật, kho nhẹ, thư mục chính và cây còn việc phải giữ đúng như hôm nay
- `GV1` — vai, đích và giới hạn của giám sát nằm trong lời nhắc và sổ luật của đợt; lần thức nhẹ không đọc lại, nên mất theo mỗi lần đổi phiên
- `GV2` — lời giao cho giám sát không có hạn và không có câu dừng mà máy đọc được
- `GV3` — lối gộp của dãy và chuyến gộp không chặn PR đổi bản uỷ quyền; phép chặn mới có ở hai lối gộp của giám sát
- `GV4` — trần phút gia hạn là một số chung của đợt, chủ kho không có chỗ đặt trước
- `GV5` — khuôn luật của đợt chép cứng danh sách «vẫn hỏi chủ kho», nên bản luật và quyền kho thật khai nói hai điều khác nhau
- `GV6` — kho không viết giấy phải chạy y như hôm nay
- `SB1` — giám sát phải hỏi chủ kho mỗi lần sửa bài kiểm, công cụ kiểm hay dòng khai hồ sơ đo giữa hai cổng, dù câu nào tìm được lời đáp cũng được «cho»
- `SB2` — máy không so được bản sửa có đổi tiêu chí đã ký, bớt ca kiểm hay thêm chỗ bỏ qua
- `SB3` — chỗ sửa bài kiểm không thành mục riêng ở khối «CHƯA duyệt» của thẻ Cổng Bằng chứng, nên người ký không biết thước đã đổi
- `SB4` — bản sửa lẫn trong commit của vật: không gỡ riêng được, không có gì bắt chấm lại
- `SB5` — kho chưa bật phép chặn PR gỡ bài kiểm thì không có lớp lưới thứ hai, nên chưa được nhận quyền này
- `SA1` — cấp thêm lượt chấm quá trần ba lượt bằng một quyền có tên, kèm chỗ chặn
- `SA2` — việc dở và câu đang hỏi NGOÀI đợt đi theo được sang tài khoản khác, nối lại bằng một chạm
- `SA3` — kim chỉ nam cho giám sát: đích, nước đi kế, và một thẻ khi mốc sắp trễ
- `SA4` — một danh sách việc nên mở trình chủ kho đầu ngày, gõ một chữ là mở
- `SA5` — lệnh mở dãy, chuyển hàng, phán quyết chung, và phép so cho dọn phiên
- `SA6` — việc ở máy kia hiện trên bảng của máy này
- `SA7` — không chỗ nào nói chặng này thường mất bao lâu; nhịp đo sẵn của kit tính bằng ngày nên không trả lời được
```
<!-- PHAM-VI-MA>>> -->

**Răng phủ hôm nay: 55 mã đều có chỗ, một cờ đỏ đã biết.** `cat-luot.mjs` in bảng phủ đủ 55/55 và thoát 1 vì
`[nguon-khong-phai-trang]`: kho này khai `tri_thuc`, nên răng đòi `nguon` là đường trỏ băm tới một trang của kho tri thức.
Kho ấy hôm nay có hai trang (`design-floor`, `ban-do-khuon`), không trang nào về gói Điều phối. Bản này giữ nguồn bằng chữ
như các bản tiền lệ `pham-vi-moc-c-0212.md`, `pham-vi-va-dieu-phoi-0712.md` và `pham-vi-nhieu-may-gop-chung-1012.md`.

## Số đo làm nền

Nguồn: sổ sự kiện của một đợt đang chạy ở một kho tiêu thụ, từ 07/12 tới 08:20 ngày 29/12 giờ Việt Nam, 4 425 sự kiện. Đợt
ấy chạy bản gói 3.9.0; phần mã đo sức khoẻ máy và ghi sự kiện giảm tải ở 3.11.0 không khác. Sổ nằm trên máy chạy đợt,
không trong git.

| Đo | Kết quả |
|---|---|
| Sự kiện đánh dấu «cần giám sát xử» | 748, trong đó 599 (80 %) là máy tự giảm tải |
| Một lần giảm tải kéo bao lâu | trung vị 10 giây; 499 lần dưới một phút; hai lần quá 40 phút, dài nhất 67 phút |
| Lịch 30 phút gọi giám sát | 129 lần. 62 lần chỉ vì giảm tải, và ở 55 lần trong số ấy máy đã hết giảm tải lúc gọi. 19 lần nữa chỉ vì một câu mà chỉ chủ kho trả lời được |
| Một ngày gần nhất (từ 08:00 ngày 28/12) | 14 lần gọi, 12 lần chỉ vì giảm tải; 9 trong 12 đã hết từ trước |
| Đợt đứng thật: 20 phút liền máy báo nặng, có đơn chờ, không lượt nặng nào chạy | Mười đợt từng chạy ở một máy, 19/10 → 29/12, hơn 2.000 lần xin lượt: 4 lần, dài 23, 30, 31 và 76 phút. Đợt đang chạy: 0 lần |
| Giám sát tự lách | Từ 18/12 tới 25/12, cả 365 lần giăng lệnh nghe sổ đều được giám sát thêm phần lọc bỏ dòng giảm tải |
| Câu giám sát hỏi chủ kho | 109 câu, 108 câu đã đóng. Câu còn lại treo chín ngày sau khi hồ sơ nó hỏi được ký |
| Câu của thợ cần chủ kho | 8 câu, cả 8 rời danh sách nhờ một tệp trả lời ghi tay; 5 tệp đứng tên giám sát |
| Đơn xin gia hạn | 107 đơn: 73 đơn máy tự duyệt trong trần, 34 đơn chờ giám sát |

Kho thứ hai cho cùng hình: đợt của crm tháng 10 vào giảm tải 40 lần trong 34 giờ, trung vị 30 giây, mỗi lần một sự kiện
cần xử (`docs/findings/2026-10-21-suc-khoe-may-do-sai.md`, mục 3). Đây là hành vi của gói, không phải của một đợt.

**Giờ của từng chặng đã nằm sẵn trong hồ sơ** (nền của `DT5` và `SA7`). Đọc các lần đổi trạng thái của hồ sơ trong git ở ba
kho, 368 việc đã ký từ 01/11: 228 việc đủ giờ cả bốn chặng, 109 việc đủ ba, 31 việc ít hơn. Trung vị:

| Chặng | Kho đang chạy đợt, 269 việc | Kho kit, 81 việc |
|---|---|---|
| Thiết kế | 32 phút | 13 phút |
| Làm (kế hoạch và mã) | 115 phút | 37 phút |
| Chấm | 144 phút | 130 phút |
| Chờ ký | 84 phút | 52 phút |

**Giờ gộp và điều đang chờ** (nền của `GG1`–`GG8`), đo chiều 29/12 trên lịch sử hai kho và sổ của đợt đang chạy.

*Đoán giờ gộp đúng tới đâu?* Cứ sáu giờ nhìn một lần, từ 20/11, lấy mọi việc đang mở lúc ấy, đoán bằng 20 việc gộp gần nhất
trước lúc nhìn, rồi xem nó gộp thật lúc nào. Việc tới nay chưa gộp mà đã quá mốc thì tính là đoán sai. Ba dòng đầu là việc đang
chạy, đo trên cùng những lần nhìn.

| Cách đoán | Kho đang chạy đợt (603 lần nhìn) | Kho kit (49 lần nhìn) |
|---|---|---|
| Theo chặng, tính từ lúc vào chặng | trước mốc muộn 57 % | 63 % |
| Một khoảng chung cho mọi việc đang chạy | 90 %, mốc muộn thường là 47 giờ nữa | 92 %, 24 giờ nữa |
| Theo những lần nhìn trước, cùng chặng và cùng đang chạy | **85 %**, 39 giờ nữa | 82 %, 15 giờ nữa |
| Như dòng trên, cho việc đang đứng | 65 % (399) | chưa đủ |
| Việc đang đứng, tính từ lúc nó chạy lại | **84 %** (183) | chưa đủ (7 lần) |

- **Khá hơn khoảng chung, không nhiều.** Ở kho đang chạy đợt, dòng thứ ba lệch ít hơn dòng thứ hai 17 % ở mốc sớm và 12 % ở mốc
  muộn. Ở kho kit nó lệch nhiều hơn; thêm ba nhánh chưa gộp vào mẫu thì 82 % còn 74 %. Kho kit chưa đủ lần nhìn để kết luận.
- **Không đoán được thứ tự hơn điều ai cũng thấy.** Hai việc cùng chạy thì đoán đúng việc gộp trước 81 %, nhưng quy tắc trần
  «việc ở chặng sau gộp trước» cũng đúng 82 % (1 129 cặp).
- «Đang chạy» là có bản ghi mới trong bốn giờ; đổi ngưỡng ấy thành 2, 8 hay 12 giờ thì mốc muộn vẫn đúng 84–86 %. Mốc sớm chỉ
  đúng 41–44 % ở kho đang chạy đợt, nên không bao giờ được in một mình. Con số 83–95 % ở hạt giống chỉ đúng tại lúc một việc
  vừa vào chặng.
- **Gần nửa số dòng không có giờ:** 547 trong 1 151 lần nhìn là việc đang đứng.

*Giờ giám sát ước tay có đúng hơn không?* Có, khi giám sát chịu ước. 24 việc so được, mỗi việc lấy lần ước đầu tiên: giám sát
báo còn 1,7 giờ, thật mất 3,1 giờ (trung vị); 12 việc trễ không quá một giờ, 10 việc trễ hơn ba giờ. Giờ ước tay lệch 1,3 giờ,
mốc sớm của máy lệch 2,3 giờ. Mốc muộn của máy đúng 22 việc, nhưng ghi cứng «12 giờ nữa» cũng đúng 22. Trên 16 việc sau cùng,
giờ ước tay cộng độ trễ đã gặp đúng cả 16 với mốc muộn 13 giờ; máy đúng 15 với 18 giờ. Mẫu nghiêng về việc đã ký. Vậy máy chỉ
nên điền giờ cho dòng chưa ai ước, và thêm mốc muộn cho dòng đã có.

*Sổ có biết việc nào đang chờ gì không?* Từ 23:04 ngày 28/12 tới 14:13 ngày 29/12 giám sát ghi bằng lời 14 lý do chờ: 5 chờ
một việc khác gộp, 5 chờ chủ kho, 3 chờ lượt máy, 1 chờ sạc pin. Sổ của đợt không có dòng nào về cả 14. Hồ sơ trên nhánh cho
thấy 3: một chờ ký, một chờ duyệt phạm vi, một chờ người quyết.

*Bảng có đủ việc không?* Lúc 14:32 cùng ngày có 7 việc đang mở, tính theo hồ sơ nằm trên PR. Sổ của máy này biết 1.

*Câu trả lời của giám sát có giờ gộp không?* Từ 07/12, 81 câu trả lời «tiến độ» có bảng, gồm 469 dòng việc; trong cả 81 câu
chỉ đếm được nhiều nhất 63 giờ gộp.

### Giờ chờ ban đêm

Nền của `TN1`–`TN8`. Đo sáng 30/12 trên một máy đang chạy đợt: 23 đêm từ 07/12 tới 29/12, khung 22:00–06:00. Giờ ở đây là giờ của
việc đứng chờ chủ kho, cộng dồn, không phải giờ máy trống.

| Việc đứng chờ chủ kho vì | Giờ | Gỡ được từ tối? |
|---|---|---|
| Câu hỏi gỡ lại rẻ, hoặc trả lời trước được | 29 tới 41 | được |
| Câu hỏi còn lại | 9 tới 21 | không |
| Chữ ký, thẻ đã có trước câu cuối của chủ kho | 15, bốn việc | được: ký trước khi nghỉ |
| Chữ ký, thẻ tới trong 45 phút sau câu cuối | 8, một việc | được, nếu biết trước giờ tới |
| Chữ ký, thẻ tới muộn hơn | 85, mười tám việc | không |
| Chữ ký ở tối chủ kho không có lời nào | 13, ba việc | không |

- **Tổng chừng 170 giờ, gỡ được 44 tới 64,** tức hai tới gần ba giờ mỗi đêm.
- **Câu hỏi:** 112 câu, hai lượt đọc riêng xếp cùng loại chính ở 87 câu. 45 câu cả hai cùng nói không cần đứng chờ, 58 câu ít nhất một
  bên. Trong 45 câu ấy có 23 câu kèm khuyến nghị: chủ kho theo 16, không theo 1, còn 6 câu không rõ.
- **Câu rơi vào 22:00–05:00** chờ trung vị 3 giờ 40 phút; câu ban ngày 12 phút. 13 câu có mặt chỉ vì app chỉ mở phiên trong lượt chủ
  kho gõ.
- **Từ đêm 24/12 không câu hỏi nào đứng quá một giờ,** nên phần lợi về câu hỏi có thể nhỏ hơn trung bình 23 đêm.
- **Buổi sáng đã nhanh:** từ câu đầu của chủ kho tới lúc gỡ xong việc ở giữa hàng là 12 phút (trung vị). Bản kê sáng không rút được
  bao nhiêu giờ; nó để chủ kho thấy máy đã tự làm gì.
- **Đêm 29/12,** đêm chủ kho bảo giám sát đưa ra trước mọi điều cần quyết: máy chạy lượt nặng 7,3 trong 8 giờ, cao thứ hai trong 23
  đêm; số việc gộp bằng mức giữa. Mới có ba tối từng làm thế (11/10, 06/11, 29/12), chưa đủ để nói nhờ đâu.
- **Danh sách viết tay:** tối 26/12 đính chính ba lần trong mười phút; tối 29/12 sót một chuỗi ba câu cần chủ kho.

### Cây làm việc và ảnh của hồ sơ cũ

Nền của `CY1`–`CY7`. Đo sáng 31/12 trên một máy, chỉ đọc; số của máy thứ hai lấy từ báo cáo của phiên ở máy ấy.

| Đo | Kết quả |
|---|---|
| Hồ sơ của kho đang chạy đợt | 121 MB (15/11) · 226 (01/12) · 490 (15/12) · 818 (31/12) |
| Ảnh trong đó | 661 MB, 6.520 ảnh; 654 MB thuộc hồ sơ đã xong |
| Ảnh mà báo cáo bằng chứng nhắc tới | 73 MB: nêu tên 53, nêu bằng dấu sao 14, nêu cả thư mục 6 |
| Kho khác dùng kit | hồ sơ 647 MB và 535 MB (crm); kho kit 90 MB; hai kho nhẹ 41 và 50 MB |
| Cây trên máy này, mọi kho | 26 cây, 67 GB: thư viện 33,5 · hồ sơ 11,5 (ảnh 9) · còn lại là bản dựng, đầu ra chấm và tệp khác |
| Thư mục tạm của các phiên | thêm chừng 40 GB |
| 21 cây phụ của kho ấy xếp theo điều kiện gỡ | gỡ được ngay 5 cây (9 GB) · có tiến trình đứng trong 7 (40 GB) · vướng thay đổi 3 (5 GB) · chưa vào nhánh chính 6 (8 GB) |

*Thử cây nhẹ trên bản sao của kho ấy:*

| Cách | Dung lượng | Tệp | Tạo mất | Kết luận |
|---|---|---|---|---|
| Cây đủ | 867 MB | 18.570 | 6,4 giây | — |
| Bỏ ảnh của 278 hồ sơ đã xong | 226 MB | 12.073 | 2,9 giây | dùng được: cây sạch, ảnh mới lưu được, ảnh cũ đọc được từ lịch sử |
| Bỏ ảnh của mọi hồ sơ | 223 MB | 12.050 | 1,7 giây | hỏng: git từ chối ảnh mới của hồ sơ đang làm |

- **Bộ kiểm trước khi gộp** ra 343 dòng, phép kiểm bản đồ 3 dòng, phép kiểm đường dẫn của kho: hai cây giống nhau từng dòng.
- **Cây tạo sau tự theo** khai báo của thư mục mà lệnh tạo cây chạy ở đó. Cây do ứng dụng tạo thì chưa thử.
- **Bỏ cả thư mục hồ sơ thì hỏng:** bài kiểm của kho đọc chữ trong hồ sơ cũ ở hơn hai mươi chỗ.
- **Nén không mất chi tiết** thì ảnh còn chừng 40 % (120 ảnh lấy ngẫu nhiên). Không thuộc hàng này.

## Đo lại trên `main` hôm nay (`f49847166`, gói 3.11.0)

`D` là `plugins/dispatch`. *Vá* là chữa hành vi đang sai, *trừ* là bớt đi, *CỘNG* là thêm hành vi mới.

| Mã | Hàng | Loại | Còn đúng? | Chỗ trong mã |
|---|---|---|---|---|
| `CH1` | DP12 | trừ | còn, nặng nhất | `D/scripts/phat-lich.mjs:763` ghi `can_phan: true` mỗi lần BẮT ĐẦU giảm tải; dòng 764 ghi lúc hết, và không ai gạch việc. Hai đường gọi cùng đọc dấu ấy: lệnh nghe sổ (`D/commands/open.md:62`) và lịch 30 phút (`D/scripts/viec-cho.mjs:43`) |
| `CH2` | DP12 | CỘNG | còn | `viec-cho.mjs` có ba nguồn, không nguồn nào là đơn đang xếp hàng; `phat-lich.mjs:791` ghi `thieu-cho` với `can_phan: false` |
| `CH8` | DP12 | vá | còn | giờ xin chỉ nằm trong tệp đơn (`D/scripts/ghi.mjs:108`), và tệp ấy bị xoá lúc cấp lượt nên sổ không còn dấu nào; `D/scripts/hang.mjs:128` đặt `luc: 'cong-pham-vi'` đè lên giờ của dòng, nên 97 trong 150 dòng «trùng tệp» của đợt đang chạy mất giờ. Bài kiểm VG-8 đang giữ đúng hành vi ấy |
| `CH3` | DP12 | vá | còn | `D/scripts/hoi.mjs`: câu hỏi có mã, lời và phiên, không có tên hồ sơ; chỉ đóng bằng `hoi-xong` |
| `CH4` | DP12 | vá | còn | `yeu-cau.mjs:10` dặn thợ đừng chờ tệp trả lời; `viec-cho.mjs:51` coi chưa có tệp là chưa xong; `tin.mjs:132` ghi tệp ấy với tên giám sát |
| `CH5` | DP12 | vá | còn, hẹp hơn lúc ghi | `dieu-phoi.mjs:193` in «tin quá hạn …» không kèm lệnh đóng. Gói đã có lệnh trả lời và có ca kiểm cho nó |
| `CH6` | DP12 | trừ | còn | `gop.mjs:544` ghi mục bấm gộp vào `cho-nguoi/`; `viec-cho.mjs:32` đếm mọi tệp ở đó |
| `CH7` | DP12 | trừ | còn | `D/commands/open.md` dòng 2, 75–82 · `D/commands/resume.md` dòng 2, 8, 33, 50–62, 81 · `D/scripts/mau/LUAT.md` dòng 8–10 |
| `GG1` | GS-C9 | CỘNG | còn | `D/scripts/mo-hinh.mjs:17` chỉ chép tên việc và một chữ tiến độ; `D/scripts/do-gop.mjs` đã đo giờ gộp của việc đã xong mà không ai dùng để đoán |
| `GG2` | DP15 | CỘNG | còn | bộ phát lịch đã chụp mọi PR đang mở kèm tệp nó chạm (`D/scripts/phat-lich.mjs:826`, để tránh trùng tệp); mô hình của bảng không lấy. Lúc khoá chấm đang giữ thì nó không tải bản mới (`:870`), nên dòng phải kèm giờ tải |
| `GG3` | DP15 | CỘNG | còn một phần | hàng chưa bắt đầu thì sổ đã giữ được tới khi việc khác gộp, kể cả việc ngoài đợt (`sau`, `D/scripts/phat-lich.mjs:434`, từ 3.8.0), và 26 trong 58 hàng của đợt đã từng dùng, phần lớn do máy tự ghi vì trùng tệp; việc đang dở thì không, và không lệnh nào khai tay. Điều kiện khác nằm ở mục Nhật ký của bản luật đợt |
| `GG4` | DP15 | CỘNG | còn | bộ phát lịch chọn việc kế lúc dãy rảnh (`phat-lich.mjs:727`), không nói trước |
| `GG5` | DP15 | CỘNG | còn | `D/scripts/khung.mjs:28` in «S4: trống» |
| `GG6` | GS-C9 | CỘNG nhỏ | còn | `D/scripts/suc-khoe.mjs:96` ghi tên tiến trình lớn nhất vào sổ trạng thái, không mặt nào in ra, và chỉ đếm phần đang nằm trong bộ nhớ (`docRssLonNhat`): 4–8 GB cho một tiến trình chiếm 41 GB kể cả phần đã nén; hàm `vuaLan` đã so chỗ trống với chỗ một lượt cần, và bảng in số thiếu ở cột «Chờ» khi có đơn đang chờ |
| `GG7` | DP15 | vá | còn | `D/commands/status.md` in bảng; không chỉ dẫn nào bảo giám sát trả lời «tiến độ» bằng bảng ấy |
| `GG8` | DP15 | giữ nguyên | — | điều kiện hành vi cũ, không phải lỗ |
| `TN1` | DP16 (chờ) | CỘNG | còn | `D/scripts/khung.mjs:80` (`canAnh`) và `viec-cho.mjs` chỉ đọc điều đang chờ lúc này; không hàm nào nhìn tới trước |
| `TN2` | DP16 (chờ) | CỘNG | còn | bảng của chủ kho lấy từ tệp mà phiên của dãy tự ghi lúc đứng chờ (`D/scripts/hook-cho-nguoi.mjs`), không đọc hồ sơ. Ca thật, ở một phiên riêng ngoài đợt: thẻ ký của DP12 sẵn từ 09:36 ngày 30/12, phiên mất mạng trước khi trình, chừng 21 giờ chủ kho mới biết |
| `TN3` | DP16 (chờ) | CỘNG nhỏ | còn | `D/scripts/tiep-tuc.mjs:35` biết dãy nào cần mở phiên, nhưng chỉ nói lúc mở hay nối lại đợt |
| `TN4` | DP16 (chờ) | CỘNG | còn | `D/scripts/hoi.mjs` giữ câu hỏi, phiên và giờ; không có chỗ cho câu trả lời, điều kiện, trần hay hạn |
| `TN5` | DP16 (chờ) | CỘNG | còn | không bên nào đọc câu trả lời trước; nó nằm ở mục Nhật ký của bản luật đợt, nếu giám sát chép vào |
| `TN6` | DP16 (chờ) | vá | còn một phần | luật đã có: «Không hỏi: … chọn giữa hai cách đều đảo được. Tự quyết và ghi sổ» (`D/scripts/mau/LUAT.md:183`). Nhưng trong 45 câu không cần chờ vẫn có những câu thuộc loại này |
| `TN7` | DP16 (chờ) | CỘNG nhỏ | còn | `D/scripts/dem.mjs` đếm cho cả đợt lúc đóng; không có bản kê cho một đêm |
| `TN8` | DP16 (chờ) | giữ nguyên | — | điều kiện hành vi cũ và danh sách không bao giờ trả lời trước, không phải lỗ |
| `DT1` | KV1 | CỘNG | còn | `plugins/acceptance-gate/scripts/trang-thai-ho-so.cjs` có nhãn và việc kế cho mọi trạng thái, nhưng chỉ ra khi gõ lệnh. Dải trên ô gõ mới có ở gói Điều phối (`D/hooks/mod/khung.ts`), và chỉ hiện khi phiên thuộc một đợt |
| `DT2` | KV1 | CỘNG | còn | cùng bảng nhãn với `DT1`: việc kế có sẵn cho mọi trạng thái, nhưng chỉ ra khi gõ lệnh |
| `DT3` | KV1 | CỘNG nhỏ | còn | `plugins/acceptance-gate/commands/acceptance-status.md` in mọi hồ sơ: 335 dòng ở kho này, 208 dòng ở một kho tiêu thụ |
| `DT4` | KV1 | giữ nguyên | — | điều kiện hành vi cũ, không phải lỗ |
| `DT5` | KV1 | CỘNG | còn | chưa nơi nào vẽ. Giờ của chặng suy được từ các lần đổi `status` của `contract.md` trong git, không cần sổ riêng |
| `DT6` | KV1 | CỘNG | còn | `plugins/feature-loop/scripts/repin-lane.mjs` in từng lệnh xong ra đầu ra của lượt chạy; `duong-nen.mjs` chỉ in tổng số lệnh. Không lượt nào ghi tiến độ vào chỗ khung đọc được |
| `CY1` | CN1 | CỘNG | còn | không chỗ nào của kit khai phần cây được chép ra. Bốn chỗ tạo cây: `D/scripts/chuyen-gop.mjs`, `D/scripts/may-phu.mjs`, `plugins/feature-loop/scripts/giu-tuoi.mjs`, `truoc-khi-day.mjs`; thêm đường nền ở `plugins/feature-loop/workflows/acceptance-verify.js` |
| `CY2` | CN1 | CỘNG | còn | `plugins/acceptance-gate/scripts/anh-ho-so.cjs` hỏi tệp trên đĩa; vắng thì trả «tệp không có trong evidence/ của hồ sơ». Thẻ và trang bằng chứng cùng gọi nó |
| `CY3` | CN1 | CỘNG | còn | chỉ bước 5 của `D/commands/close.md`. Các chỗ tạo cây tạm ở `CY1` tự gỡ; cây của máy phụ thì cố ý giữ |
| `CY4` | CN1 | CỘNG | còn | bốn điều kiện đã viết ở kế hoạch 27/12, mục 6; chưa có lệnh |
| `CY5` | CN1 | CỘNG | còn | không lệnh nào của kit đọc thư mục tạm của phiên |
| `CY6` | CN1 | CỘNG nhỏ | còn | — |
| `CY7` | CN1 | giữ nguyên | — | điều kiện hành vi cũ, không phải lỗ |
| `GV1` | DP13 | CỘNG | còn một nửa | bản uỷ quyền chỉ được đọc lúc dùng quyền (`uy-quyen.mjs`) và lúc vẽ thẻ khởi tạo (`the.mjs:107`); dạng `--nhe` của `D/commands/resume.md` không đọc tệp nào ở nhánh chính. Đo tối 29/12: phiên giám sát đang chạy tóm tắt 22 lần mà phần cốt lõi của giấy viết tay còn đủ, không mở lại tệp lần nào, nên không cần đọc lại ở mỗi lần thức. Lúc nhận vai thì cần: 20 trong 23 phiên có đọc sổ luật của đợt, nhưng tới phút 30 một nửa mới đọc nhiều nhất 8 300 ký tự, trong khi riêng khuôn luật dài 25 800 |
| `GV2` | DP13 | CỘNG | còn | `uy-quyen.mjs` không có trường hạn hay câu dừng |
| `GV3` | GS-C8 | vá | còn | phép chặn vùng cấm gọi ở `gop.mjs:595` và `:640`, hai lối của giám sát; hàm `gop` cho dãy và `chuyen-gop.mjs` không gọi. 308 trong 316 lần gộp của các đợt trên một máy đi lối chưa chặn; 305 lần tra lại được, không lần nào chạm bản uỷ quyền, 9 lần chạm tệp kiểm tự động trong việc đã ký về chính chuyện ấy → chỉ chặn bản uỷ quyền và giấy |
| `GV4` | DP13 | CỘNG | đã có chỗ đặt | một số cho cả đợt: `s4_tran_gom_phut`, đọc ở `yeu-cau.mjs:30`; gói đợt đặt được số ấy lúc mở, 12 đợt đã chạy đều để nguyên 60 → không cần dựng |
| `GV5` | DP13 | vá | chưa lệch | `D/scripts/mau/LUAT.md`, mục «Quyền của giám sát», dòng «Vẫn hỏi chủ kho»; hôm nay trùng với bảng `UY-QUYEN-LOAI`. Chỗ lệch thật là lời chủ kho trao miệng, và giấy ghi được lời ấy → không cần dựng |
| `GV6` | DP13 | giữ nguyên | — | điều kiện hành vi cũ, không phải lỗ |
| `SB1` | DP14 | CỘNG | còn | bảng loại quyền của `uy-quyen.mjs` là danh sách đóng, không có loại nào cho bài kiểm. Đọc trọn 15 câu đã đếm, kèm hồ sơ lúc hỏi: 5 câu đủ điều kiện của quyền này, 6 câu chạm hồ sơ đã ký, 2 câu xin thêm chỗ bỏ qua hay miễn trừ, 1 câu chấm lại sau khi thấy kết quả, 1 câu xếp nhầm |
| `SB2` | DP14 | CỘNG | còn | không lệnh nào của gói so số ca và chỗ bỏ qua trước và sau một bản sửa |
| `SB3` | DP14 | CỘNG | đã có khi phiên ghi sổ | khối «CHƯA duyệt» (`gate-card.js:1660`) đọc sổ quyết định của hồ sơ, không đọc dòng dùng quyền của đợt; mọi dòng ghi sau Cổng Phạm vi đều hiện, và cả ba lần sửa tra lại được đều đã có dòng |
| `SB4` | DP14 | CỘNG | còn | không luật nào đòi commit riêng cho bản sửa bài kiểm; bốn lần sửa tra lại được thì ba lần nằm riêng, một lần chung với một tệp sản phẩm |
| `SB5` | DP14 | CỘNG | còn | phép chặn PR gỡ bài kiểm là cài đặt của bộ dựng kho; kit chỉ nêu điều kiện, không tự bật |

Mười điều đọc được khi đo, để vòng khỏi tìm lại:

- **`CH1` và `CH2` là một cặp, không tách hàng.** Bỏ việc chờ của mọi lần giảm tải mà không thêm nguồn theo trạng thái thì
  ca đứng thật im lặng luôn, như ngày 01/12: đợt `moc-b-2911` đứng 3 giờ 36 phút trong lúc có đơn xin lượt chấm nằm chờ.
  Giảm tải dài chưa phải là đứng: ở lần dài nhất của đợt đang chạy (67 phút) thì dãy khác vẫn chạy suốt. Đơn chờ lâu cũng chưa
  phải là đứng: đợt khác trên cùng máy có thể đang chấm. Đứng thật là khi hai điều ấy gặp nhau mà không lượt nặng nào chạy,
  như 76 phút cuối của lần giảm tải 355 phút ở đợt crm đêm 20 rạng 21/10: một đơn ghim lại nằm chờ tới đúng lúc giảm tải hết.
- **`CH2` phải im ở năm ca:** đợt khác trên cùng máy đang chấm, đơn ghim lại chưa tới lượt gộp, đợt đang bàn giao hay chạm
  hạn mức, dãy chờ chữ ký, và giảm tải dài mà máy vẫn chạy lượt của dãy khác. Bỏ riêng từng ca trong ba ca đầu khỏi luật thì
  luật gọi oan thêm 3, 2 và 2 lần. Đồng hồ trần gọi 26 lần cho một lần đứng thật; số đo ở hạt giống 08/12.
- **`CH3` chỉ chữa được câu có tên hồ sơ.** Câu không thuộc hồ sơ nào vẫn đóng bằng lệnh như hôm nay.
- **`CH5` không phải lỗi sổ tin.** Tin treo ở đợt thật là do giám sát trả lời bằng tin nhắn giữa hai phiên thay vì chạy lệnh.
  Nghiệm rẻ là in sẵn lệnh đóng ngay ở dòng ấy.
- **`GG3` là chỗ mềm nhất của DP15.** Nó dựa vào việc giám sát chịu khai. Danh sách câu hỏi cho chủ kho đã có sẵn, và 109 câu
  đã được ghi; vậy mà từ 15:45 ngày 28/12 tới chiều hôm sau không câu nào vào sổ trong lúc năm điều đang chờ chủ kho. Dặn bằng
  lời thì không giữ được: máy phải tự liệt việc đứng mà chưa có lý do, ở mỗi lần giám sát thức và mỗi lần xem.
- **`GG3` nối chỗ ghi đã có trước, rồi mới thêm chỗ khai cho việc không có hàng trong sổ.** Nối câu hỏi cần mã `CH3`. Sổ đã có ba chỗ: hàng chờ việc khác gộp, câu hỏi cho chủ kho, đơn xin lượt máy.
  Thêm một lệnh khai riêng là có hai nơi cho cùng một điều, rồi hai nơi nói khác nhau.
- **Máy tự biết lúc điều đang chờ đã xong nhiều nhất ở 10 trong 14 lý do:** việc kia đã gộp, hồ sơ đã ký hay đã duyệt,
  lượt máy đã nhả. Hộp xin quyền ở phiên không thuộc dãy nào thì không để lại dòng nào. Câu chủ kho trả lời bằng lời thì phải có người đóng: một câu trả lời lúc 07:34 ngày 20/12, tới
  29/12 sổ vẫn ghi là đang chờ.
- **Điều đang chờ xong không có nghĩa là việc chạy được.** Trong 15 giờ ấy có ba ca lệch: một việc chờ hai điều
  một lúc; một việc mà điều nó chờ vừa xong thì thứ tự đổi; một việc được cho chạy trước khi lượt máy nhả. Nên một việc chờ được
  nhiều điều, và bảng chỉ nói sự thật «đã xong từ …, chưa chạy».
- **Chỗ đặt dòng trạng thái quyết hạng của KV1.** Ở gói vòng lặp (`plugins/feature-loop/hooks/`) thì giữ T2. Ở gói lõi thì
  chạm vùng lõi cưỡng chế, lên T3 và thêm một lượt gọi người. Đề nghị gói vòng lặp; S1 chọn.
- **`DT5` có hai chỗ dễ nói dối.** Hồ sơ hay lùi trạng thái (duyệt lại, chấm lại), nên giờ của chặng phải cộng dồn. Và 140
  trong 368 việc thiếu mốc của ít nhất một chặng, nên khung phải ghi «không rõ» ở chặng ấy thay vì đoán. Lập kế hoạch và
  viết mã chung một mốc, chưa tách được.

## Neo của từng hàng (luật «ô chỉ mở khi có neo ngoài»)

| Hàng | Neo (`Gốc:`) | Đã kiểm |
|---|---|---|
| DP12 | `kit/_acceptance/chan-doan-va-giam-tai-khong-oan/` — mục Ngoài-1 ở Cổng Bằng chứng 08/12, chủ kho chọn «mở hợp đồng mới» (`d-20261208T143113Z-20`) | có trên `main`. Ca của `CH2`: `kit/_acceptance/so-khoa-mot-nguon/`. Ca của `CH3`: `kit/_acceptance/doi-soat-ban-giao/`. Ca của `CH6`: `kit/_acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/`, mục Ngoài-10 |
| DP15 | `kit/_acceptance/viec-cho-bao-dung/` — Cổng Đáng 29/12, chủ kho chọn dựng việc chờ của giám sát trước, rồi tới giờ gộp của cả đợt | nằm cùng nhánh với bản này |
| DP16 | `kit/_acceptance/viec-cho-bao-dung/` — lượt chấm đầu xong 22:30 ngày 29/12 với hai lỗi chờ chủ kho chọn sửa ngay hay để sau; trả lời lúc 06:51 hôm sau, sửa mất sáu phút | bản ghi ở nhánh của DP12, vào `main` cùng nó |
| CN1 | `crm/_acceptance/soan-okr-cung-tro-ly/` — hồ sơ đã ký, 181 ảnh, 16,6 MB, báo cáo không ghi đường dẫn ảnh nào | có trên nhánh chính kho crm (`onehub`) |
| KV1 | `crm/_acceptance/tin-hieu-tu-ve-kho/` — `BAN-GIAO.md` viết tay lúc đổi tài khoản 14/10; cùng đợt ấy bước kế nằm ở ba hình dạng khác nhau (hạt giống 14/10) | có trên nhánh chính kho crm (`onehub`) |
| DP13, DP14, GS-C8 (đang chờ) | `kit/_acceptance/giam-sat-doc-ban-uy-quyen/` — lát 1 của bản uỷ quyền: đọc quyền, chưa đọc vai, đích và hạn | có trên `main` |

Chỉ neo của KV1 và CN1 nằm ngoài kho kit; lời mở các việc kia nằm ở chính kho này. Số đo thì lấy ở đợt thật của kho tiêu thụ.

## Dãy và vùng tệp

| Hàng | Hạng | Cỡ ước | Vùng tệp dự kiến | Chồng với |
|---|---|---|---|---|
| DP12 | T2 | 10 | `D/scripts/` (`viec-cho`, `danh-thuc`, `phat-lich`, `hoi`, `hang`, `ghi`, `hinh-dang`, `tin`, `yeu-cau`, `dieu-phoi`) · `D/commands/open.md`, `resume.md` · `D/scripts/mau/LUAT.md` · `tests/dieu-phoi/**` | DP15, DP16 |
| DP15 | T2 | 10 | `D/scripts/` (`mo-hinh`, `bang`, `khung`, `dieu-phoi`, `tiep-tuc`, `phat-lich`, `hoi`, `hang`, một tệp mới để đoán giờ) · `D/commands/status.md`, `resume.md` · `D/scripts/mau/LUAT.md` · `tests/dieu-phoi/**` | DP12, DP16 |
| DP16 | T2 | 10 | `D/scripts/` (`hoi`, `viec-cho`, `tiep-tuc`, `phat-lich`, `dieu-phoi`, `hinh-dang`, một tệp mới cho danh sách) · `D/commands/status.md`, `resume.md` · `D/scripts/mau/LUAT.md` · `tests/dieu-phoi/**` | DP12, DP15 |
| KV1 | T2 | 10 | `plugins/feature-loop/hooks/**` · `plugins/feature-loop/scripts/repin-lane.mjs`, `duong-nen.mjs` · `plugins/acceptance-gate/scripts/start-scan.mjs` · `plugins/acceptance-gate/commands/acceptance-status.md` · `tests/hooks/**` | CN1, ở chỗ móc phiên |
| CN1 | T2 | 10 | `plugins/feature-loop/scripts/` (hai tệp mới) · `plugins/feature-loop/hooks/**` · `plugins/feature-loop/skills/feature-loop/SKILL.md` · `plugins/acceptance-gate/scripts/` (`so-khoa`, `anh-ho-so`, `evidence-page`) · `D/commands/close.md` · `tests/scripts/**` | KV1 |
| DP13 (đang chờ) | T2 | 9 | `D/scripts/` (`uy-quyen`, `gop`, `chuyen-gop`, `tiep-tuc`, `yeu-cau`) · `D/commands/resume.md` · `D/scripts/mau/LUAT.md` · `tests/dieu-phoi/**` | DP12, DP15, DP14 |
| DP14 (đang chờ) | T3 | 8 | `D/scripts/uy-quyen.mjs` · `plugins/acceptance-gate/scripts/gate-card.js` · `tests/dieu-phoi/**` | DP13 |

- **Vùng tệp chỉ ghi ở bảng này,** không ghi vào hàng của lộ trình. 102 hàng có sẵn của kit chưa hàng nào khai vùng,
  và bài kiểm LT-168 lấy chính lộ trình thật làm mẫu với ngầm định ấy: thử khai ở bốn hàng đầu thì nó đỏ 4 ca. Vùng của
  từng hàng nằm ở gói đợt (`hang-viec.json`); phiên làm hàng khai thêm bằng `hang vung`.
- **Hai dãy.** Dãy một: DP12 → DP15 → DP16. Dãy hai: KV1 → CN1, tệp mã không giao với dãy một. Hai dãy vẫn dùng chung một lượt chấm
  trên máy và một người ký.
- **DP15 đứng trên DP12** vì nó đọc danh sách việc chờ và giờ xin lượt (`CH8`) mà DP12 sửa.
- **DP16 đứng trên DP15** vì danh sách trước giờ nghỉ cần giờ tới, điều đang chờ và việc kế mà DP15 làm ra. Luật ban đêm viết tay thì
  không đứng trên hàng nào.
- **Mở lại DP14 thì GS-C8 phải xong trước:** phép chặn PR đổi quyền phải có trước khi thêm một quyền chạm vào thước.
- **DP14 xếp T3** dù đường dẫn không khớp vùng T3: hỏng ở đây là máy tự nới thước của chính nó. S0 đặt hạng thật.
- **CN1 không sửa hai lối gộp** (`gop.mjs`, `chuyen-gop.mjs`), để khỏi kéo theo GS-C8; nó tự nhận ra việc đã gộp từ nhánh chính.
- **Cỡ:** cả năm hàng 10 tiêu chí, trong khoảng 8–10.

## Mục chờ điều kiện

| Mã | Mục | Mở lại khi | Vì sao chưa cắt |
|---|---|---|---|
| `SA1` | GS-C1 | Một đợt trọn chạy trên bản 3.11.0 trở lên mà chủ kho vẫn phải trả lời từ ba câu xin thêm lượt chấm | 3.11.0 đã tự chấm lại cùng lượt khi vật không đổi; chừng 9 trong 22 câu đã hỏi thuộc loại ấy |
| `SA2` | GS-C2 | Một lần đổi tài khoản mà một việc ngoài đợt, hay một câu đang hỏi chủ kho, bị khuất quá một ngày | Phần trong đợt kit đã có. Phần ngoài đợt cần một sổ trên máy, lớn hơn cả bốn hàng này |
| `SA3` | GS-C3 | Chủ kho gọi tên, sau khi DP12 chạy ở một đợt thật mà vẫn phải nhắc giám sát quá bốn câu mỗi ngày | Danh sách việc chờ còn sai thì mọi nước đi tính từ nó cũng sai. DP15 chỉ cho nhìn: giờ gộp, điều đang chờ, việc kế; nước đi và thẻ báo mốc sắp trễ vẫn ở đây |
| `SA4` | GS-C4 | Chủ kho dùng danh sách giám sát viết tay từ ba ngày trở lên trong một đợt | Giấy viết tay đang dặn việc này; chưa biết chủ kho có dùng. DP16 lo tối và bản kê sáng của một đêm, không lo việc nên mở trong ngày |
| `SA5` | GS-C5 | Chủ kho gọi tên; mở lại DP13 thì xét cùng lúc | Ngưỡng của hạt giống 27/11 đã chạm: 19 câu về mở, chuyển, dọn phiên. Nhưng 9 câu trong đó do app chỉ cho mở phiên trong lượt chủ kho gõ, không quyền nào gỡ được. Phép so để gỡ cây sang CN1 từ 31/12; ở đây còn dọn phiên |
| `SA6` | GS-C6 | Một đợt mà chủ kho phải mở bảng của cả hai máy để biết một việc tới đâu, từ ba lần | Hai máy đã nhắn được cho nhau qua GitHub; bảng chưa đọc kênh ấy. DP15 cho thấy việc của máy kia, nhưng chỉ tới lần tải về gần nhất |
| `SA7` | GS-C7 | Sau khi KV1 phát hành, người chạy việc hỏi «còn bao lâu» từ ba lần, ở kho đã có từ 20 việc xong | Không câu nào trong 36 câu hỏi ở phiên chạy riêng hỏi điều này; kho ít việc thì con số đoán sai |
| `GV3` | GS-C8 | Một PR đổi bản uỷ quyền đi vào lối gộp chưa chặn, dù đã gộp hay chưa; hoặc một hàng khác sửa hai lối gộp ấy thì làm luôn trong hàng đó | Tra lại được 305 lần gộp đi lối chưa chặn, không lần nào chạm bản uỷ quyền: có chỗ hở, chưa có ca hỏng |
| `GV1` `GV2` `GV4` `GV5` `GV6` | DP13 | Trong một đợt, phiên giám sát mới nhận vai phải được nhắc lại vai, hoặc hỏi lại một quyền chủ kho đã trao, từ hai lần | Giấy viết tay không đạt: 7 câu nhắc ngày 29/12, mức chốt là 4. Chưa đổi phiên giám sát lần nào trong ba ngày thử, nên chỗ giấy có thể giúp nhất vẫn chưa được thử |
| `SB1`–`SB5` | DP14 | Một tháng có từ bốn câu đủ điều kiện, đếm trên mọi máy chạy đợt; hoặc một lần bài kiểm bị nới mà thẻ Cổng Bằng chứng không hiện | Đi cùng DP13. Trong hai tháng chỉ 5 câu đủ điều kiện của quyền này, chưa đỡ được một hàng T3 |

## Không vào bản này

- **Sổ và bảng riêng của Hành trình.** Dòng và khung của KV1 đọc thẳng hồ sơ, không cần sổ. Hai nút «Tiếp việc» và
  «Đã xong» của khung thì cần sổ, nên ở lại GS-C2. Bản thử trên một máy đã dừng tối 29/12, không
  đạt; không hàng nào chờ nó.
- **Mặt nhìn mới cho cả đợt.** Kit đã có dải, khung và bảng của đợt; DP15 thêm nội dung vào đó, không thêm mặt nhìn nào.
- **Chạy hai lượt nặng một lúc.** Diễn lại thì có lợi khi lượt không chậm đi, nhưng máy đang thiếu bộ nhớ: một lượt cần
  chừng 15 GB. DP15 chỉ nói máy còn chỗ hay không.
- **Chuông và tên phiên.** App đã báo và đã tự đặt tên.
- **Xếp lượt máy bằng tay.** Bộ phát lịch đã xếp theo ghim trước gộp, rồi mốc, rồi giờ xin; chừng năm câu hỏi thật sự về
  thứ tự. Phần trần phút của gia hạn nằm ở `GV4`.
- **Đổi thứ tự lộ trình.** Gói lộ trình đã dời hàng theo chính sách, có hoàn tác.
- **Bớt ảnh ngay từ lúc chụp, nén ảnh, hay xoá ảnh khỏi lịch sử.** CN1 cắt phần nhân lên theo số cây; hồ sơ trong kho vẫn lớn dần.

## Ra khỏi kho (việc của người, không vào lộ trình)

- Nâng kho đang chạy đợt lên bản 3.11.0 trở lên, để đo được điều kiện của GS-C1 — chủ kho chọn lúc.
- Chữ ở Cổng Đáng và Cổng Phạm vi của từng hàng, và mốc nhận chúng — chủ kho.

## Cách đếm

- *Lần gọi của lịch 30 phút:* đọc câu trả của lệnh hỏi «có cần gọi giám sát không» trong bản ghi phiên. Nguyên nhân suy
  bằng cách lấy các sự kiện cần xử từ lần thức trước hoặc lần gọi trước, cái nào muộn hơn, tới lần gọi ấy. Câu trả có in số
  việc chờ ở 124 lần, và số dựng lại khớp 104 lần. Bản cắt đầu và kế hoạch 27/12 ghi 53 và 49 lần: đó là cách đếm chỉ lấy từ
  lần thức trước, khớp 73 lần.
- *Đợt đứng thật:* diễn lại sổ đợt cùng các lệnh xin lượt trong bản ghi phiên. Không sổ nào ghi giờ xin (mã `CH8`), nên giờ
  ấy lấy từ bản ghi phiên. Sổ của ca 01/12 không có trên máy này nên không diễn lại được.
- *Lệnh nghe sổ:* 733 lần giăng từ 07/12, 431 lần có phần lọc bỏ; không phải mọi bản ghi phiên còn đủ nên là số tối thiểu.
- *Giờ từng chặng:* lấy giờ của mỗi bản ghi đổi dòng `status` trong `contract.md` trên nhánh chính. Nháp tính là thiết kế,
  đã duyệt là làm, đã làm xong là chấm, đã kiểm là chờ ký. Mốc không có trong lịch sử nhánh chính thì coi là thiếu.
- *Giờ gộp:* giờ vào chặng lấy như dòng trên; giờ gộp là giờ bản gộp mang chữ ký vào nhánh chính. Mốc nửa và mốc muộn là
  phân vị 50 và 90 của giờ còn lại ở các lần nhìn trước, mỗi giờ một lần, trong 20 việc gộp gần nhất cùng chặng và cùng
  đang chạy hay đang đứng; ít hơn tám việc thì không đoán. PR đã đóng mà không gộp thì không nằm trong mẫu. «Khoảng chung» đếm y như thế nhưng bỏ
  phép tách theo chặng. «Lệch ít hơn» so bằng phép phạt quen dùng cho mốc phân vị (pinball), trên cùng những lần nhìn.
- *Giờ giám sát ước tay:* tìm trong lời ghi của đợt mọi câu «PR … gộp khoảng …», 07/12 → 29/12, lấy câu đầu tiên của mỗi PR.
  Câu nói về giờ đã qua thì bỏ. Ngày của dòng không ghi ngày thì suy từ thứ tự dòng.
- *Lý do chờ:* đọc mọi mục Nhật ký của giám sát trong khoảng ấy, mỗi cặp «việc nào, chờ gì» đếm một lần, rồi tìm dòng
  tương ứng trong sổ sự kiện và trong hồ sơ trên nhánh của việc.
- *Giờ chờ ban đêm:* mỗi đêm lấy khung 22:00–06:00. Câu hỏi: từ dòng ghi câu tới dòng đóng câu trong sổ đợt, phần nằm trong khung. Chữ
  ký: từ lúc thẻ thật sự đủ để ký tới lúc chủ kho gõ chữ ký trong bản ghi phiên, không lấy giờ chữ ký vào git vì có hàng vào sổ muộn
  tám giờ. «Trước câu cuối» so với câu cuối chủ kho gõ ở bất cứ phiên nào của máy ấy, từ 17:00 tới 05:00.
- *Câu không cần đứng chờ:* hai người đọc xếp riêng từng câu vào ba loại: gỡ lại rẻ, trả lời trước được, phải thấy kết quả. Số dưới là số
  câu cả hai cùng xếp vào hai loại đầu, số trên là số câu ít nhất một người xếp thế.
- *Câu ngoài cổng, câu xin thêm lượt chấm, câu về phiên:* lấy từ mục 6.6 của kế hoạch.
- *Cỡ của cây:* phần riêng là phần đĩa trả lại khi xoá cây, không tính khối mà hệ tệp dùng chung với cây khác. Cỡ hồ sơ theo ngày đọc ở
  bản nhánh chính gần nhất trước 12:00 ngày ấy.
- Mã nằm trên máy khác thì không đọc được; mọi số ở đây là của một máy.
