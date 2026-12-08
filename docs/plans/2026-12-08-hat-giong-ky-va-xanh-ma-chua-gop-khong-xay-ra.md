# Hạt giống — «đã ký và xanh mà chưa gộp» không xảy ra; quãng ký → gộp nằm trước lúc xanh

Gốc: `_acceptance/ky-den-gop/` — hồ sơ đặt chủ máy cho quãng ký → gộp (lệnh `gop` dưới khoá merge, thước `ky_den_gop` của
`dieu-phoi.mjs dem`). Tệp này đo lại quãng ấy trên 30 PR của kho kit từ 20/11 và trên bảy hàng của hai đợt `moc-b-2911`,
`moc-c-0212`; thước của hồ sơ ghi rỗng ở ba trên bảy hàng (mục 2).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Chủ kho 08/12 ở phiên phân tích vai của phiên giám sát: «Soạn tiếp
vế thứ hai của C1 thành hạt giống».

Đề xuất C1 ở bản tổng hợp 07/12 có hai vế. Vế đầu (đợt đứng) đã ở
`2026-12-08-hat-giong-dot-dung-la-trang-thai-khong-phai-su-kien.md`. Vế hai: giám sát có một việc chờ khi «PR đã ký và
xanh mà chưa gộp quá N phút». Điều đo được đổi kết luận: trạng thái ấy không xuất hiện lần nào, nên đồng hồ ấy không có
gì để gọi. Thời gian ký → gộp có thật, và nó nằm TRƯỚC lúc xanh (mục 1, 4).

## 1. Ba mươi PR từ 20/11 — số đo

Mẫu: mọi hồ sơ có commit đưa dòng `status:` của hợp đồng sang một trạng thái đã thông (người ký hoặc máy thông) từ
20/11/2026 và đã vào `main`: 30 PR, 23 của vòng chạy lẻ và 7 của hai đợt. «CI xong» là giờ ô kiểm cuối cùng hoàn tất trên
đầu nhánh lúc gộp.

| Sau commit đã thông, PR còn | Số PR | Ký → gộp (phút) | CI xong → gộp (phút) |
|---|---|---|---|
| không commit nào | 15 | 7–14, trung vị 11 | 0–1 |
| commit khác (sổ giới hạn, dòng trích hạt giống, gộp nhánh chính), không ghim lại | 10 | 11–24, trung vị 17,5 | 0–1 |
| commit «ghim lại sau chữ ký» | 5 | 74 · 76 · 95 · 101 · 117 | 0–1 |

Ba điều đọc được:

1. **Từ lúc CI xanh tới lúc gộp là 0–1 phút ở cả 30 PR.** Phiên giữ chữ ký ngồi chờ CI rồi gộp ngay. Một đồng hồ «đã ký
   và xanh mà chưa gộp quá N phút» gọi 0 lần với mọi N từ 2 trở lên.
2. **Hai mươi lăm PR còn lại tốn đúng một vòng CI trên commit chữ ký** (7–24 phút). Việc này đã ở
   `2026-11-26-hat-giong-chu-ky-khong-keo-vong-ci.md`; ngưỡng của tệp ấy là trung vị trên 30 phút, số ở đây là 11 và 17,5.
3. **Năm PR có ghim lại sau chữ ký chiếm 463 trên 802 phút ký → gộp của cả mẫu (58 %).** Cả năm đều có commit vào nhánh
   trong quãng ấy — phiên đang làm việc, không đứng. Nếu đổi vị từ của đồng hồ thành «đã thông mà chưa gộp quá 60 phút»
   (bỏ vế «xanh») thì nó gọi 5 lần, cả 5 lần báo oan.

Không PR nào đã thông mà còn mở: hôm nay kho không có PR mở, và ba PR đóng-không-gộp từ 20/11 (#23, #25, #28) không PR nào mang commit
chữ ký Cổng Bằng chứng. Để ngoài mẫu: PR #85 (dọn hàng chờ, hai hồ sơ làn V máy thông ở commit đầu rồi PR làm tiếp bảy commit trong 33
giờ; CI xong → gộp 42 phút). Đó là lần duy nhất quãng sau-xanh vượt một phút; PR ấy không mang chữ ký người và lý do của
42 phút không đọc được từ lịch sử.

## 2. Bảy hàng của hai đợt

| Hàng | PR | Đã thông | Gộp | Phút | Ở giữa có gì |
|---|---|---|---|---|---|
| AN1 | #69 | 30/11 19:11Z | 19:24Z | 13 | một vòng CI |
| DP9 | #71 | 30/11 23:28Z | 01/12 01:02Z | 95 | ghim lại dưới khoá `s4` 23:29Z → 00:51Z (82 phút), rồi một vòng CI |
| V2a | #73 | 01/12 12:37Z | 14:34Z | 117 | CI đỏ ở commit chữ ký (12:51Z) → sửa 12:55Z → ghim lại 14:08Z → gộp nhánh chính 14:19Z → CI |
| DL5 | #75 | 01/12 19:42Z | 19:53Z | 11 | một vòng CI |
| TC9 | #80 | 02/12 15:49Z | 16:01Z | 12 | một vòng CI |
| NV2 | #79 | 02/12 22:50Z | 23:02Z | 12 | một vòng CI |
| TC7 | #81 | 03/12 07:23Z | 07:34Z | 11 | một vòng CI |

Sổ sự kiện của đợt cho thấy ai giữ quãng này: thợ được cấp khoá merge trong vòng một phút sau commit đã thông (năm trên
bảy hàng), lệnh `gop` trả `cho-ci`, rồi gộp ngay khi xanh. Giám sát không có việc gì để làm ở đây.

**Thước của chính đợt mù đúng chỗ quãng dài.** Sự kiện `hang-gop` ghi `ky_den_gop_phut` rỗng ở ba trên bảy hàng — AN1,
DP9, V2a — gồm cả hai hàng trên 60 phút (bộ phát lịch đọc bằng `soDoGop`, cùng hàm với `dem`). Bốn hàng có số đều là 11–12 phút. Lớp này đã ở
`2026-10-25-hat-giong-do-gop-mu-khi-co-commit-sau-ky.md`; ngưỡng của tệp ấy («≥ 1 lần nữa `dem` có hàng đã gộp mà
`ky_den_gop` vắng, trong khi đo tay ra được số») nay đã đạt ba lần. Hệ quả cho đề xuất này: một đồng hồ «quá N phút» dựng
trên thước ấy sẽ không có số ở đúng những hàng nó cần gọi.

## 3. Đọc mã trên `main` ở `d8872a3d` (gói 3.6.0)

- `plugins/dispatch/scripts/gop.mjs`: bốn lối (`moi-nhat`, `khong-trung`, `cu`, `cho-ci`); lệnh gộp luôn khoá đúng đầu
  nhánh, không bật gộp tự động. Trong đợt, thợ gọi dưới khoá merge; ngoài đợt, `gop <số PR> --theo-loi` đọc lời gộp trong
  câu ký.
- `plugins/dispatch/scripts/viec-cho.mjs`: ba nguồn việc chờ (yêu cầu chưa trả · tệp chờ người · sự kiện `can_phan`).
  Sự kiện `gop` và `hang-gop` không mang `can_phan`; không nguồn nào là «hàng đã thông mà PR chưa gộp».
- Nếu phiên thợ chết giữa lúc ký và lúc xanh thì không mục việc chờ nào giữ hàng ấy, trừ khi nó chết vì hạn mức (sự kiện
  `tho-het-han-muc` có `can_phan`). Chưa đo được lần nào như vậy ở hai đợt; đây là cùng lỗ với hạt giống đợt đứng (việc
  chờ đọc sự kiện, không đọc trạng thái), không phải lỗ riêng.

## 4. Hình dạng — không dựng đồng hồ

- **Vế hai của C1 như đã phát biểu: không làm.** Trạng thái nó canh có 0 lần trên 30 PR; thêm một nguồn việc chờ cho nó là
  CỘNG không có người hưởng.
- **Chỗ thời gian thật nằm đã có sổ:** vòng CI trên commit chữ ký (hạt giống 26/11) và thước mù khi có commit sau chữ ký
  (hạt giống 25/10, ngưỡng đã đạt).
- **Chưa có sổ nào gom chi phí «ghim lại sau chữ ký» thành một số:** 5 trên 30 PR, 58 % số phút. Nguyên nhân từng PR
  đọc ở mục 8: ba PR vì gộp nhánh chính vào sau chữ ký, hai PR vì CI đã đỏ trước chữ ký. Các tệp đã nhắc tới nó:
  `2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md`, mục 13 của `2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md`.
- Phiên chết giữa ký và xanh: nếu làm, làm trong nghiệm của hạt giống đợt đứng (nguồn việc chờ theo trạng thái), không
  phải một đồng hồ riêng.

## 5. Cân trên mọi kho

Số đo chỉ ở kho kit: CI khoảng 11 phút, bảo vệ nhánh không strict, một chủ kho, phiên giữ chữ ký còn sống tới lúc gộp.
Ca đẻ ra mối lo — ca #550 ở `CLAUDE.md` (ký sau 17 phút quyết, hơn ba giờ sau chưa gộp) — là của kho crm ngày 23/10,
đúng ngày chủ kho quyết lối gộp của hồ sơ `ky-den-gop`; chưa có số đo nào ở kho ấy sau khi lệnh `gop` có. Kho có CI dài
hơn, bộ luật nhánh strict hay hàng xếp gộp thì quãng sau-xanh có thể khác 0. `dieu-phoi.mjs dem` ở từng kho in
`ky_den_gop`, nhưng không tách trước-xanh và sau-xanh, và mù khi PR có commit sau chữ ký.

## 6. Giới hạn của số đo

1. «CI xong» đọc trên đầu nhánh LÚC GỘP. PR có commit sau chữ ký có thể từng xanh ở một đầu nhánh trước đó; phép đo
   không thấy quãng ấy.
2. Một kho, 18 ngày, chủ kho ngồi cùng phần lớn các vòng.
3. Đo bằng một kịch bản tạm ngoài kho, đọc lịch sử `main` và GitHub; không lệnh nào của gói tách hai quãng trước-xanh và
   sau-xanh.
4. Giờ «đã thông» là giờ commit, không phải giờ chủ kho gõ chữ ký.
5. Mẫu chỉ gồm commit đã vào `main` qua một PR mang đúng commit ấy; hồ sơ gộp squash không vào mẫu.

## 7. Ngưỡng mở thành hàng lộ trình

**≥ 1 PR, ở bất kỳ kho nào, có CI xanh trên đầu nhánh đã thông mà 30 phút sau chưa gộp và trong quãng ấy không commit
nào vào nhánh.** Đếm hôm nay ở kho kit: 0 trên 30. Kho tiêu thụ chưa đo.

**Người hưởng nếu ngưỡng đạt:** chủ kho — kết quả đã ký không nằm thành hàng tồn (North Star: đích là gộp được).

## 8. Vì sao năm PR phải ghim lại sau chữ ký — đọc thêm 08/12

Chủ kho 08/12: «Đọc vì sao năm PR phải ghim lại sau chữ ký». Đọc commit sau chữ ký của từng PR, bản ghim
(`verified_commit`) trước và sau, CI trên commit ngay trước chữ ký, và dòng `kind: repin` của sổ chạy.

| PR | Hồ sơ | Điều làm bằng chứng cũ | Lúc nó xảy ra so với chữ ký | Làn ghim lại |
|---|---|---|---|---|
| #26 | `va-chu-ky-giu-cho-lenh-gop` | gộp nhánh chính vào nhánh: 6 tệp vật của PR #24 (năm `plugin.json` đổi số bản, một tệp mẫu) | ghim 12:17Z · PR #24 gộp 12:53Z · ký 13:58Z · gộp nhánh chính 13:59Z | 63 phút |
| #27 | `dac-ta-ux-doc-so-man` | gộp nhánh chính vào nhánh: 7 tệp vật của PR #26 | PR #26 gộp 22/11 15:12Z · ghim 23/11 00:14Z (nhánh chậm 9 giờ) · ký 01:25Z · gộp nhánh chính 01:28Z | 64 phút |
| #71 | `va-dieu-phoi-sau-dot-nen` (DP9) | gộp nhánh chính vào nhánh: 5 tệp vật của PR #69 (hàng AN1, gói khác) | ghim 17:58Z · PR #69 gộp 19:24Z · ký 23:28Z · gộp nhánh chính 23:28Z | 81 phút |
| #59 | `xanh-phai-duoc-chung` | vòng sinh lại một tệp mẫu thuộc bằng chứng của hồ sơ KHÁC (`s4-scope-triage`) | sinh lại 02:09Z · ô `gate` đỏ trên commit 07:09Z · ký 07:16Z · ghim lại hồ sơ kia 08:29Z | 69 phút |
| #73 | `so-khoa-mot-nguon` (V2a) | bản sửa sau chữ ký chạm một tệp test | CI đỏ ba ô trên commit 12:10Z · ký 12:37Z · sửa 12:55Z · ghim lại 14:08Z | 72 phút |

Năm làn ghim lại chạy 349 trên 463 phút ký → gộp của năm PR này (75 %). Cả năm làn đều chạy đủ 11 bộ test tại máy.

**Lớp 1 — nhánh chính tiến, gộp nó vào sau chữ ký (3 trên 5: #26, #27, #71).**

- Lệnh gộp đòi nhánh chứa đỉnh nhánh chính (lối `moi-nhat`); lối `khong-trung` chỉ có khi đợt bật
  `gop_khong_chay_lai_ci`, và cấu hình đợt `moc-c-0212` ghi `false`, sự kiện gộp của `moc-b-2911` ghi «khoá tắt». SKILL
  feature-loop chỉ nhắc gộp nhánh chính vào nhánh ở bước gộp (dòng 43, 657), tức SAU chữ ký; không dòng nào nhắc làm
  việc ấy trước lượt chấm.
- Kho kit không khai `risk_tiers.stale_scope`, tức luật cũ: MỌI tệp vật đổi sau bản ghim làm bằng chứng cũ (ca 6 của
  ma trận ở hồ sơ `bang-chung-cu-theo-dau-vao`). Lưới in «evidence is stale», lệnh ký bước 8 bảo chạy làn ghim lại.
- Hai trong ba tránh được bằng thứ tự: nhánh chính đã tiến TRƯỚC khi lượt chấm cuối bắt đầu — 9 giờ ở #27, 2 giờ 38
  phút ở #71 (PR #69 gộp 19:24Z; lượt 5 của DP9 chạy 22:02Z → 23:19Z trên commit 17:58Z). Gộp nhánh chính vào nhánh
  trước lượt chấm ấy thì bản ghim đã phủ nó.
- #26 không tránh được bằng thứ tự: PR #24 gộp 12:53Z, chín phút sau khi một làn ghim lại TRƯỚC chữ ký đã bắt đầu
  (12:44Z → 13:51Z, 67 phút). Hồ sơ này chạy làn ghim lại ba lần trong một ngày: một lần đỏ, một lần trước chữ ký, một
  lần sau.
- Tệp nhánh chính mang vào ở #26 (số bản của năm gói) và #71 (bộ vẽ thẻ của gói acceptance-gate, trong khi DP9 sửa gói
  Điều phối) không phải vật của hồ sơ đang ký. Hai PR khác gộp nhánh chính sau chữ ký mà nó chỉ mang tệp chữ và hồ sơ
  (#37, #69) thì không phải ghim lại.

**Lớp 2 — CI đã đỏ TRƯỚC chữ ký, việc sửa làm sau chữ ký (2 trên 5: #59, #73).**

- #59: ô `gate` đỏ trên commit ngay trước chữ ký với đúng dòng «evidence is stale» của `s4-scope-triage`; bảy phút sau
  hồ sơ được ký. Bằng chứng của hồ sơ kia đã cũ từ năm giờ trước.
- #73: ba ô đỏ trên commit ngay trước chữ ký (`tests`, `tests · scripts mjs 7/7`, `gate`); 27 phút sau hồ sơ được ký. Hai
  gốc đã ghi ở mục 13 của hạt giống đợt `moc-b-2911`: ca kiểm cần kho tiêu thụ nằm trên máy, và bước ký bỏ sót vẽ lại bản
  đồ.
- Ở ba PR của lớp 1, commit ngay trước chữ ký không có lượt CI nào (PR chưa được đẩy ở đầu nhánh ấy).

**Đòn bẩy đã có trong gói, kho kit chưa dùng hoặc chưa nối** (ghi để cân, chưa chọn):

1. `risk_tiers.stale_scope: paths` — chỉ tệp trong `paths` của eval mới làm bằng chứng cũ. Đòi MỌI eval máy của hồ sơ
   khai `paths`; hồ sơ của kho kit không khai. Chưa đo được nó có gỡ #26 và #71 không vì không có `paths` để so.
2. Lối gộp `khong-trung` (`gop_khong_chay_lai_ci`) — không gộp nhánh chính vào nhánh khi tệp không giao; chủ kho đã chấp
   rủi ro này 23/10 cho kho bật khoá.
3. Làn ghim lại không đọc bộ test từ CI: `repin-lane.mjs` không có lời gọi nào tới `suites_from_ci`, trong khi lượt chấm
   S4 đã đọc từ 3.6.0. Mỗi làn vẫn chạy 11 bộ tại máy, 63–81 phút.
4. Cho lớp 2: lưới chạy trước mỗi lần đẩy (hồ sơ `premerge-nhu-ci-truoc-khi-mo-pr`, ký 06/12) bắt được phần đỏ của ô
   `gate`; phần «mời Cổng Bằng chứng khi CI của PR còn đỏ» chưa có răng — vòng `release-3-6-0` tự ghi «Cổng Bằng chứng chỉ
   mời khi CI của PR mốc xanh» như một lời hứa của riêng vòng ấy.

**Giới hạn của phần đọc này.** (i) Từ 02/12 không PR nào có ghim lại sau chữ ký (0 trên 10), nên chưa biết ba mốc
3.4.0–3.6.0 đã đổi con số nào chưa; cơ chế của lớp 1 thì không đổi trong mã. (ii) Không đọc được thẻ Cổng Bằng chứng lúc
ký có in trạng thái CI đỏ ở #59, #73 hay không. (iii) Năm ca, một kho.

## Không thuộc hạt giống này

- Bỏ vòng CI trên commit chữ ký: hạt giống 26/11.
- Sửa thước `ky_den_gop` khi có commit sau chữ ký: hạt giống 25/10.
- Chọn đòn bẩy nào trong bốn đòn bẩy của mục 8: chưa chọn.
- Đợt đứng không ai nhắc: hạt giống 08/12 vế đầu của C1.
