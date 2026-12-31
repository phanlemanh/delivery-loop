---
schema_version: 1
slug: cay-nhe-tu-go
feature: "Chủ kho bật một khoá là cây làm việc mới không còn mang ảnh của những hồ sơ đã xong, mà ảnh cũ vẫn xem được và ảnh mới vẫn lưu được; việc gộp xong thì máy tự gỡ cây thử và tệp tạm của việc ấy, cây nào chưa chắc gỡ được thì để lại và nói tên kèm lý do"
owner: phanlemanh@gmail.com
stage: discovery              # discovery | decided | archived
decision:         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: 
decided_at:     # ISO UTC
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: CN1
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

# Cơ hội: cây làm việc không mang ảnh cũ, và tự gỡ khi việc gộp xong

**Mở:** 2026-12-31, chủ kho gõ «Thêm vào đợt» sau khi một máy chạy đợt báo ổ đĩa phình vì cây làm việc, và số đo trên máy
thứ hai cho cùng gốc. Hàng này không đợi hàng nào của đợt và không hàng nào đợi nó.

## Vấn đề & ai gặp

Mở từ hàng CN1 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Nguồn: chưa có trang: trang nền, trang đợt giam-sat-va-khung-viec-2912, mã CY1, mã CY2, mã CY3, mã CY4, mã CY5, mã CY6, mã CY7
Mốc: Mốc K — khung cho người chạy một việc (KV1), danh sách trước giờ nghỉ (DP16) và cây nhẹ (CN1); số đặt lúc cắt, kho nhận do chủ kho chọn ở Cổng Phạm vi của vòng cắt mốc — 05/01/2027. Máy đề xuất; ô không được quyết dựng thì rời mốc.

Chủ kho bật một khoá là cây làm việc mới không còn mang ảnh của những hồ sơ đã xong, mà ảnh cũ vẫn xem được và ảnh mới vẫn lưu được; việc gộp xong thì máy tự gỡ cây thử và tệp tạm của việc ấy, cây nào chưa chắc gỡ được thì để lại và nói tên kèm lý do

Gốc: crm/_acceptance/soan-okr-cung-tro-ly/ — hồ sơ đã ký từ tháng 10, còn mang 181 ảnh, 16,6 MB, mà báo cáo bằng chứng không ghi đường dẫn ảnh nào; mỗi cây làm việc mới của kho ấy lại chép trọn.

Vì sao: mỗi việc chạy trong một cây làm việc riêng, và mỗi cây chép lại toàn bộ ảnh bằng chứng của mọi việc đã xong. Hồ sơ chỉ
lớn thêm, cây cũ thì không ai gỡ. Chủ kho là người thấy ổ đầy, và là người phải hỏi cây nào xoá được.

| Đo ngày 31/12 | Kết quả |
|---|---|
| Hồ sơ của một kho tiêu thụ đang chạy đợt | 226 MB ngày 01/12, 818 MB ngày 31/12 |
| Trong đó là ảnh | 661 MB, 6.520 ảnh; báo cáo bằng chứng nhắc tới 73 MB, tính cả ảnh nêu bằng dấu sao và cả thư mục |
| Ảnh của hồ sơ đã xong | 654 trong 661 MB |
| Một cây làm việc của kho ấy | 867 MB, 18.570 tệp |
| Cây phụ còn trên hai máy chạy đợt | 21 và 125 |
| Một việc đã gộp còn giữ | chừng 47 GB: cây chính, năm cây thử và tệp tạm |
| Hồ sơ ở kho khác dùng kit | crm 535 MB; một kho nữa 647 MB; chính kho kit 90 MB |

**Hai bệnh khác nhau.** Ở máy có 125 cây, phần nặng là hồ sơ chép lặp. Ở máy có 21 cây, ảnh chỉ chừng 9 trong 67 GB; phần nặng là
thư viện, bộ nhớ đệm và tệp tạm của việc đã xong. Vì thế hàng có hai nửa: cây nhẹ chữa bệnh thứ nhất, tự gỡ chữa bệnh thứ hai.

**Kit đang làm gì.** Bốn chỗ trong mã của kit có tạo cây tạm và đều tự gỡ. Cây do phiên tạo tay thì kit chỉ dặn dọn một lần, lúc
đóng đợt; kho chạy việc lẻ không có lời dặn nào.

## Giả định chốt sinh tử

Rẻ nhất đứng trước.

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Bỏ ảnh của hồ sơ đã xong thì cây vẫn làm việc bình thường | nửa đầu của hàng bỏ | tạo hai cây trên bản sao của kho nặng nhất, so kết quả | **Đứng, trên bản sao.** Còn 226 MB, tạo mất 2,9 giây thay vì 6,4; ảnh mới lưu được; bộ kiểm trước khi gộp ra 343 dòng giống hệt, phép kiểm bản đồ và phép kiểm đường dẫn của kho cũng vậy |
| 2 | Bỏ gọn hơn nữa cũng được | — | thử hai cách bỏ nhiều hơn | **Sai cả hai.** Bỏ ảnh của mọi hồ sơ thì ảnh mới không lưu được. Bỏ cả thư mục hồ sơ thì bài kiểm của kho đỏ: hơn hai mươi chỗ đọc chữ trong hồ sơ cũ |
| 3 | Bộ bài kiểm của kho xanh trên cây nhẹ | kho phải sửa bài kiểm trước khi bật | chạy trọn bộ trên hai cây | **Chưa thử.** Đọc mã thì chưa thấy bài nào mở ảnh của hồ sơ đã xong. Việc đầu tiên của vòng |
| 4 | Cây do ứng dụng tạo cũng nhẹ | chỉ cây tạo tay được lợi | bật ở một kho nháp, mở một phiên từ ứng dụng | **Chưa thử.** Cây tạo bằng git từ thư mục đã khai thì tự theo. Việc đầu tiên của vòng, cùng lúc với số 3 |
| 5 | Máy biết chắc cây nào gỡ được | gỡ nhầm việc đang làm | xếp thử 21 cây của một máy theo bốn điều, chỉ đọc | **Đứng một phần:** 5 cây gỡ được ngay (9 GB), 7 cây đang có tiến trình (40 GB), 9 cây vướng thay đổi hoặc chưa vào nhánh chính. Mục cất tạm chưa xét |
| 6 | Gỡ cây là gỡ lại được | mất việc không ai biết | liệt thứ git không theo dõi trong cây sắp gỡ | **Chưa đo.** Cây «sạch» vẫn có thể giữ tệp git bỏ qua, như cấu hình riêng hay đầu ra chấm thô; gỡ là mất hẳn |

Ba điều phải biết khi quyết:

- **Hàng này gần như không rút giờ gộp.** Nó bớt chỗ trên ổ, và bớt cho chủ kho một việc phải để ý.
- **Ổ của kho vẫn lớn dần.** Ảnh vẫn nằm trong lịch sử, mỗi máy vẫn giữ một bản. Hàng này chỉ cắt phần nhân lên theo số cây.
- **Cây đã có không tự nhẹ đi.** Chỉ cây tạo sau khi bật mới nhẹ; cây cũ bớt nhờ nửa sau.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] kho nặng hồ sơ bật khoá rồi thì chủ kho còn phải để ý tới cây làm việc và ổ đĩa nữa không, và máy có gỡ nhầm thứ gì không?
- Kết quả nào là SỐNG: [đề xuất] ở kho đầu tiên bật, đếm mười việc gộp hoặc 21 ngày, cái nào tới trước, và đạt cả ba: cây mới nhẹ hơn cây đủ ít nhất một nửa; ba ngày sau khi gộp, ít nhất tám trong mười việc không còn cây thử nào mà bản kê không nói lý do; không lần nào gỡ thứ có người cần lại
- Kết quả nào là CHẾT: [đề xuất] một lần gỡ mất thứ không dựng lại được thì tắt ngay nửa tự gỡ; hoặc một việc bị chặn vì thiếu ảnh cũ mà phiên không tự lấy lại được thì tắt nửa cây nhẹ. Nằm giữa hai mức thì sửa một lần rồi đếm lại
- Timebox: [đề xuất] 2027-01-05 — tới lúc trình ký. Quá hạn thì phần chưa xong về lại hạt giống. SỐNG hay CHẾT đọc sau; tới 2027-01-31 chưa kho nào bật thì ghi «chưa đo được»

## Kết quả prototype

Chưa dựng. Phép thử cây nhẹ chạy trên một bản sao riêng của kho tiêu thụ, đã xoá sau khi đo. Bản phác lời máy nói, tên việc bịa ra:

```
«Đổi giá» đã gộp · đã gỡ 3 cây thử, 6,2 GB · dựng lại: mỗi cây một lệnh, ghi trong nhật ký
   Để lại 2 cây:  thu-438  còn 1 tệp chưa lưu
                  cay-nen  một phiên đang đứng trong đó
   Tệp tạm:       gỡ thư viện và bản dựng, 9,1 GB · để lại 0,4 GB không dựng lại được
```

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Số đo và phép thử cây nhẹ 31/12 | `docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md`, mục «Cây làm việc và ảnh của hồ sơ cũ» | đo | có | chủ kho, «Thêm vào đợt» 31/12 |
| Chọn phần của cây được chép ra | [git sparse-checkout](https://git-scm.com/docs/git-sparse-checkout) | tính năng của git | có; bỏ được theo loại tệp | — |
| Chọn thư mục cho cây mới | [Claude Code, mục «worktree»](https://code.claude.com/docs/en/large-codebases#check-out-only-the-directories-you-need) | tính năng có sẵn | không đủ: tài liệu chỉ nói tới thư mục, và không áp cho cây tạo tay | — |
| Phép so để gỡ cây đã gộp | `docs/superpowers/plans/2026-12-27-hanh-trinh-va-giay-giao-viec.md`, mục 6 | thiết kế để dành | có: bốn điều, lấy nguyên | — |
| Luật dọn viết tay của một kho tiêu thụ | luật riêng của kho ấy | luật kho | chỉ lấy ý «gỡ thứ dựng lại được»; cơ sở dữ liệu và ổ của kho thì không | — |
| Ranh giới quyền của giám sát | `docs/adr/0030-giam-sat-doc-ban-uy-quyen-cua-kho.md` | luật | có; gỡ cây ngoài thẻ đóng đợt là quyền chưa có, phải phê | — |

## Cổng 0

- **Khuyến nghị: dựng, xếp sau hàng giờ gộp nếu hai hàng tranh lượt chấm.** Hồ sơ của kho nặng nhất lớn thêm chừng 20 MB mỗi ngày, và
  mỗi cây mới chép trọn phần ấy. Bệnh ở mọi kho dùng kit lâu, không riêng kho nào.
- **Chưa dựng cũng là lối sống được:** máy đo sáng 31/12 còn trống 250 GB. Dọn tay theo bốn điều ở giả định 5 thì trả lại chừng 9 GB
  ngay; phải có người nhớ làm.
- **Dựng nhỏ hơn cũng được:** chỉ nửa cây nhẹ (`CY1`, `CY2`), còn chừng năm tiêu chí, không xin quyền nào. Khi ấy tệp tạm và cây thử vẫn
  phải dọn tay.
- **decision = …** Chưa ký.
- **Giá:** một vòng T2 cỡ mười tiêu chí; kho dự báo 1,6–5,1 giờ máy, chừng 2,7 % hạn mức tuần. Có chữ dựng lúc mở đợt tối 31/12 mà
  chạy ngay thì một nửa khả năng gộp trước 10 giờ ngày 01/01, chín phần mười trước 8 giờ ngày 02/01; sau KV1 thì 19 giờ ngày 01/01
  và 17 giờ ngày 02/01. Cần chủ kho ở hai lượt nữa, duyệt phạm vi và ký.
- **Chỗ yếu nhất:** nửa tự gỡ (giả định 6). Không chứng minh được một thứ là dựng lại được thì để lại, không đoán.
- **Đường đảo:** tắt khoá là cây đủ trở lại, ảnh lấy từ lịch sử. Cây đã gỡ dựng lại từ commit của nó.
- **disposition = …**
- **Ngưỡng UAT chốt cùng lúc ký:** chép từ bullet `[đề xuất]` sau khi người gỡ tiền tố.
- **Chưa phê ở đây:** cả hàng là CỘNG, trừ `CY7`; từng mã phải được phê đích danh ở Cổng Phạm vi (ADR 0018).
- **Việc này là kit sửa kit.** Luật cho tối đa một vòng như vậy giữa hai mốc được một kho nhận, và chỉ khi chủ kho gọi tên.

## Thước đo thành công → ứng viên criterion

- Kho đã bật khoá → cây tạo bằng lệnh của kit, tạo tay và do ứng dụng tạo đều không có ảnh của hồ sơ đã xong, còn đủ chữ của mọi hồ sơ và đủ ảnh của hồ sơ đang làm; tắt khoá → cây đủ (đối chứng).
- Lưu ảnh mới cho hồ sơ đang làm → vào commit như thường; hồ sơ ấy ký xong → cây tạo sau đó không còn mang ảnh của nó.
- Mở lại một hồ sơ đã xong, hay xem trang bằng chứng của nó từ cây nhẹ → ảnh về đủ, hoặc trang nói cách lấy; không ghi «tệp không có».
- Bộ kiểm trước khi gộp và phép kiểm bản đồ → hai cây ra kết quả giống nhau từng dòng; bỏ một dòng chữ của hồ sơ trong cây nhẹ → đỏ (đối chứng).
- Việc đã gộp, cây thử của nó đủ bốn điều (đỉnh ở nhánh chính, sạch, không mục cất tạm, không ai đứng trong) → được gỡ.
- Hỏng một trong bốn điều → để lại, nói tên và lý do (bốn đối chứng); trong cây còn tệp git bỏ qua mà không dựng lại được → coi là chưa sạch.
- Thư mục chính, và cây của dãy còn hàng kế → không bao giờ gỡ, dù đủ bốn điều.
- Tệp tạm của việc đã gộp → chỉ gỡ thư viện, bản dựng, bộ nhớ đệm và bản sao không có commit riêng; phần còn lại liệt tên kèm cỡ.
- Mỗi lần gỡ → một dòng ghi gỡ gì, bao nhiêu, dựng lại bằng cách nào; không gọi giám sát dậy, không hỏi chủ kho.
- Kho không bật → không đổi gì so với hôm nay, từng byte; bỏ phép hỏi «đã vào nhánh chính chưa» trong bản sao → phép đo đỏ, chạm một tệp tài liệu → phép đo im.

## Out of scope từ khám phá

- Không xoá ảnh khỏi lịch sử, không nén, không đổi luật chụp ảnh. Nén không mất chi tiết thì còn chừng 40 % (thử 120 ảnh), nhưng đó là việc của lúc chụp, không phải của cây.
- Không dọn phiên, không lưu trữ phiên (GS-C5). Không xoá nhánh, kể cả nhánh đã gộp.
- Không đụng cơ sở dữ liệu, ổ chứa hay tiến trình của kho; những thứ ấy là luật riêng của từng kho.
- Không gỡ cây đang có trên các máy trong vòng này: vòng dựng phép so và thử trên kho mẫu.
- Không bật hộ kho nào. Kho nào bật là chữ của chủ kho ấy.
