---
schema_version: 1
slug: viec-cho-bao-dung
feature: "Trong một đợt Điều phối – Thợ, danh sách việc chờ của giám sát chỉ còn việc chưa xong mà giám sát làm được: việc đã tự hết, câu đã trả lời, và câu hay nút chỉ người xử được thì không gọi giám sát dậy; còn đợt đứng thật, tức là nhiều phút liền máy tự báo nặng, có đơn nằm chờ mà không lượt nặng nào chạy, thì gọi và còn nằm đó tới khi hết"
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-29T07:19:33Z     # ISO UTC — chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng hai ô ở phiên cắt đợt 29/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: DP12
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

# Cơ hội: việc chờ của giám sát báo đúng

**Mở:** 2026-12-29, chủ kho gõ «Soạn hai ô». Ô mở cùng lượt: `_acceptance/dong-trang-thai-mot-viec/`.

## Vấn đề & ai gặp

Mở từ hàng DP12 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt giam-sat-va-khung-viec-2912, mã CH1, mã CH2, mã CH3, mã CH4, mã CH5, mã CH6, mã CH7, mã CH8
Mốc: Mốc J — giám sát báo đúng (DP12) và khung cho người chạy một việc (KV1); số đặt lúc cắt, kho nhận do chủ kho chọn ở Cổng Phạm vi của vòng cắt mốc — 08/01/2027. Máy đề xuất, ngày là ước; ô không được quyết dựng thì rời mốc.

Trong một đợt Điều phối – Thợ, danh sách việc chờ của giám sát chỉ còn việc chưa xong mà giám sát làm được: việc đã tự hết, câu đã trả lời, và câu hay nút chỉ người xử được thì không gọi giám sát dậy; còn đợt đứng thật, tức là nhiều phút liền máy tự báo nặng, có đơn nằm chờ mà không lượt nặng nào chạy, thì gọi và còn nằm đó tới khi hết

Gốc: kit/_acceptance/chan-doan-va-giam-tai-khong-oan/ — mục Ngoài-1 ở Cổng Bằng chứng 08/12, chủ kho chọn «mở hợp đồng mới».

Vì sao: danh sách này là căn cứ để gọi giám sát dậy, và hôm nay nó sai cả hai chiều.

| Sai ở đâu | Đo được | Người chịu |
|---|---|---|
| **Gọi thừa** | Một đợt đang chạy ở một kho tiêu thụ, 07/12 → 29/12: lịch 30 phút gọi giám sát 129 lần. 62 lần chỉ vì máy tự giảm tải, và ở 55 lần trong số ấy máy đã hết giảm tải lúc gọi. 19 lần nữa chỉ vì một câu mà chỉ chủ kho trả lời được | Giám sát tốn lượt cho chuyện đã qua, hoặc chuyện nó không làm được. Từ 18/12 tới 25/12 giám sát tự tắt dòng báo giảm tải ở mọi lần nghe sổ |
| **Gọi thiếu** | Đợt `moc-b-2911`, 01/12: máy tự báo nặng suốt 3 giờ 36 phút trong lúc bộ nhớ còn trống gần một nửa, một đơn xin lượt chấm nằm chờ, và gói không nhắc ai rằng đợt đang đứng | Chủ kho là người phát hiện |
| **Việc xong vẫn treo** | 8 câu của thợ cần chủ kho: cả 8 rời danh sách nhờ một tệp trả lời ghi tay, 5 tệp đứng tên giám sát. Trong 109 câu giám sát hỏi chủ kho, 1 câu treo chín ngày sau khi hồ sơ của nó đã ký | Chủ kho đọc bảng thấy câu đã trả lời vẫn «chờ»; lời của chủ kho vào sổ dưới tên người khác |

## Giả định chốt sinh tử

Rẻ nhất đứng trước. Chiều 29/12 đã thử trên số liệu cũ, chưa dựng gì. Một người soi thứ hai kiểm lại từ đầu: luật gọi ở bản
đầu của ô này bị bác và đã thay.

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Ba điều cùng có suốt 20 phút liền là đủ nhận ra đợt đứng thật: máy tự báo nặng (giảm tải hoặc báo thiếu chỗ), có đơn nằm chờ, và không lượt nặng nào chạy trên máy | gọi oan, hoặc im khi đợt đứng | diễn lại sổ của mười đợt từng chạy trên một máy, 19/10 → 29/12 | **Đứng trên số liệu cũ.** Hơn 2.000 lần xin lượt, 880 lần giảm tải: luật này gọi 4 lần, cả 4 là đứng thật, dài 23, 30, 31 và 76 phút. Bản rộng hơn («đơn chờ quá 20 phút mà không ai giữ lượt nó xin») gọi 8 lần ở hai đợt và oan cả 8: đợt kia trên cùng máy đang chấm |
| 2 | Thôi gọi theo từng lần giảm tải thì không lọt lần đứng nào | tắt báo rồi mất một lần đứng thật | cùng phép diễn lại | **Đứng.** Ngoài bốn lần dòng 1 bắt được, cả hơn 880 lần giảm tải không kèm quãng đứng nào từ 10 phút trở lên |
| 3 | Luật im ở mọi lý do chờ đã có tên: đợt khác trên cùng máy đang chấm, đơn ghim lại chưa tới lượt gộp, đợt đang bàn giao hay chạm hạn mức, dãy chờ chữ ký | đổi một kiểu báo thừa lấy kiểu khác | bỏ từng lý do khỏi luật rồi diễn lại, xem có gọi oan thêm không | **Đứng.** Bỏ riêng từng lý do trong ba lý do đầu thì luật gọi oan thêm 3, 2 và 2 lần, nên cả ba đều phải có. Dãy chờ chữ ký thì không có đơn nào để đếm |
| 4 | Thợ ghi được «chủ kho đã trả lời» ngay trong phiên của dãy | câu đã trả lời vẫn treo | đọc lại 8 câu đã có | **Đứng một phần.** Cả 8 lần đều có người ghi tay. Việc này đổi động tác ấy thành một lệnh không ghi lời thay chủ kho |
| 5 | Ngưỡng 20 phút đúng cho máy khác | kho khác bị gọi thừa, hoặc gọi muộn | diễn lại với 10, 20 và 30 phút | **Đứng ở một máy.** 10 và 20 phút cho cùng bốn lần; 30 phút mất một lần. Chưa có sổ của máy khác để thử, nên ngưỡng phải đổi được theo đợt |

Hai điều phải biết khi quyết:

- **Phần gọi khi đợt đứng là lưới, chưa phải nhu cầu hằng ngày.** Bốn lần trong 70 ngày chạy đợt, và cả bốn, cùng ca 01/12,
  đều có trước cách đo tải mới của 3.7.0. Đợt đang chạy bật cách đo ấy từ 11/12; cả 22 ngày không có quãng đứng nào từ
  10 phút.
- **Luật không thấy đường nền của một đợt khác trên cùng máy,** vì giữa hai đợt chỉ lượt chấm có khoá chung. Trên số liệu cũ
  điều này không làm đổi lần gọi nào.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: giám sát bị gọi dậy thì có thật là có việc nó làm được không, và đợt đứng thật thì giám sát có được gọi trước khi chủ kho tự thấy không?
- Kết quả nào là SỐNG: ở đợt đầu tiên chạy bản có việc này, đếm 30 lần lịch gọi hoặc 14 ngày, cái nào tới trước: không quá 1 trong 10 lần chỉ vì giảm tải hay vì một câu chỉ chủ kho trả lời được (hôm nay 81 trong 129). Đợt có lần nào đứng thật thì giám sát được gọi trong vòng 30 phút sau khi quá ngưỡng; không có lần nào thì vế này ghi «chưa gặp», không tính là đạt
- Kết quả nào là CHẾT: quá 1 trong 4 lần gọi vẫn chỉ vì hai loại ấy, hoặc có một lần đợt đứng mà chủ kho lại là người thấy trước. Nằm giữa hai mức thì sửa một lần rồi đếm lại
- Timebox: 2027-01-05 — một tuần để dựng tới lúc trình ký; hơn nửa số việc cỡ này của kho được ký ngay trong ngày duyệt phạm vi. Quá hạn thì phần chưa xong về lại hạt giống. SỐNG hay CHẾT đọc sau; tới 2027-01-31 chưa đợt nào chạy bản ấy thì ghi «chưa đo được»

## Kết quả prototype

Chưa dựng.

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Bản phạm vi của đợt cắt, kèm chỗ trong mã của từng mục | `docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md` | đề bài + đo | có | chủ kho, «Cắt bốn hàng» 29/12 |
| Hạt giống «đợt đứng là trạng thái» | `docs/plans/2026-12-08-hat-giong-dot-dung-la-trang-thai-khong-phai-su-kien.md` | phân tích + ca 01/12 | có, trừ điều kiện gọi: bản ở đó rộng hơn và đã bị bác ở phép thử 1 | — |
| Hạt giống về hai đợt chung một máy | `docs/plans/2026-12-12-hat-giong-khe-kit-tu-dot-nhieu-may-buoc-2-1112.md`, mục D | đo | có, làm ca phải im | — |
| Hạt giống «câu cần người trả lời qua xong» | `docs/plans/2026-12-08-hat-giong-can-nguoi-tra-loi-qua-xong.md` | phân tích + đo | có, lối 1 | — |
| Hạt giống «mục bấm gộp» | `docs/plans/2026-12-12-hat-giong-muc-bam-gop-khong-danh-thuc-giam-sat.md` | phân tích | có | — |
| Phép diễn lại sổ đợt 29/12 | sổ đợt và bản ghi phiên của một máy, ngoài git | đo | có, phần con số | — |

## Cổng 0

- **decision = build** Căn cứ: chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng hai ô ở phiên cắt đợt 29/12, máy chép —
  khuyến nghị «dựng việc chờ của giám sát trước, rồi tới giờ gộp của cả đợt».
- **Vì sao đáng:** phần chắc là phần bớt: 81 trong 129 lần gọi vừa qua sẽ không còn. Phần gọi khi đợt đứng phải đi cùng, vì
  bỏ báo giảm tải mà không có nó thì một ca như 01/12 sẽ im hẳn. Giá: một vòng T2 cỡ mười tiêu chí; kho dự báo 1,6–5,2 giờ
  máy, chừng 2,7 % hạn mức tuần. Từ lúc duyệt ô tới lúc gộp: một nửa số việc gần đây gộp trong 9 giờ, chín phần mười trong
  27 giờ (20 việc gần nhất; thử lại 62 lần thì mốc muộn đúng 53). Ba vòng gần nhất cần chủ kho từ hai tới năm lượt.
- **Hàng này còn là nền cho một ý chủ kho vừa nêu (29/12):** giờ gộp, việc kế và lý do máy trống của cả đợt. Ý ấy cần danh
  sách việc chờ đúng và giờ xin lượt (mã `CH8`), nên đứng sau hàng này.
- **disposition** — không áp: chưa dựng prototype.
- **Ngưỡng chốt cùng lúc ký:** đã gỡ tiền tố `[đề xuất]`, giữ nguyên chữ và số ở section Ngưỡng.
- **Chưa phê ở đây:** gọi giám sát khi đợt đứng (mã `CH2`) là CỘNG, phải được phê đích danh ở Cổng Phạm vi (ADR 0018).
- **Việc này là kit sửa kit.** Luật cho tối đa một vòng như vậy giữa hai mốc được một kho nhận, và chỉ khi chủ kho gọi tên.
  Chủ kho đã gọi tên hàng này ngày 29/12. Dựng cùng lúc với ô kia thì không đụng tệp mã của nhau, nhưng hai việc vẫn chung
  một lượt chấm trên máy và một người ký.

## Thước đo thành công → ứng viên criterion

- 36 lần giảm tải 15 giây giữa hai lần thức, lần nào cũng đã hết → không việc chờ nào, cả hai đường gọi đều im.
- Suốt ngưỡng ấy máy tự báo nặng, có đơn nằm chờ, không lượt nặng nào chạy → đúng một việc chờ kèm lý do; còn đó sau khi giám sát thức; hết khi máy thôi báo nặng, hoặc đơn được cấp hay rút. Ngưỡng đổi được theo đợt, không khai thì là 20 phút.
- Bốn lý do chờ ở giả định 3, và ca giảm tải dài lúc máy vẫn chạy lượt của dãy khác → im cả năm (đối chứng).
- Câu hỏi mang tên hồ sơ: hồ sơ ký sau giờ hỏi → rời bảng; ký trước giờ hỏi → còn (đối chứng).
- Câu cần chủ kho: đã trả lời trong phiên của dãy → rời danh sách, không tệp nào ghi lời thay chủ kho; chưa trả lời → còn trên bảng của chủ kho, giám sát được gọi một lần lúc câu tới rồi thôi (đối chứng).
- Nút gộp chỉ người bấm được → hiện cho chủ kho, không gọi giám sát.
- Dòng tin quá hạn in kèm lệnh đóng nó.
- Lệnh mở đợt và nối lại đợt không còn dặn bấm nút từng dãy.
- Mỗi đơn vào hàng chờ có một dòng sổ ghi giờ xin, và không loại dòng sổ nào mất giờ của chính nó.
- Thư mục đợt do bản gói cũ tạo → đọc được như trước.

## Out of scope từ khám phá

- Không đồng hồ trần kiểu «N phút không ai làm gì thì gọi»: nó gọi 26 lần cho một lần đứng thật.
- Không đổi cách máy đo tải và tự giảm tải; ô này chỉ đổi việc ấy có gọi giám sát hay không.
- Không cho giám sát thêm quyền nào khi đợt đứng.
- Lần lấy nhánh chính hỏng rồi tự thông, và khoá được thu hồi, vẫn gọi như hôm nay: 14 trong 129 lần. Muốn bớt tiếp thì là việc sau.
- Câu hỏi không thuộc hồ sơ nào vẫn đóng bằng lệnh như hôm nay. Nếu Cổng Phạm vi cần bớt thì cắt phần câu hỏi mang tên hồ sơ (mã `CH3`) trước: nó mới xảy ra một lần trong 109 câu.
