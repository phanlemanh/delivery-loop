---
schema_version: 1
feature: Mục trong hợp đồng chưa định đoạt, ở mọi mức, không để lượt chấm ghi PASS sạch và không để lối máy thông đi qua — kể cả mục của lần chạy bị chặn
slug: muc-trong-hop-dong-chan-pass
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [cli, docs]
status: signed-off
design_doc: _acceptance/muc-trong-hop-dong-chan-pass/design.md
approved_by: Manh Phan
approved_at: 2026-12-14T09:55:11Z
---

# Acceptance Contract: muc-trong-hop-dong-chan-pass

## Context

Gốc: ô `_acceptance/muc-trong-hop-dong-chan-pass/opportunity.md` (Cổng Đáng `build`, chủ kho 14/12; issue #43, #138 mục
5). Ca thật: `onehub-inventory/_acceptance/nhap-excel/` (vòng 3, 11), `onehub-inventory/_acceptance/e2e-main-het-gio/`
(lượt 1), `onehub-inventory/_acceptance/ghi-cuoc-goi/` (lượt 2). Thiết kế và căn cứ từng lựa chọn: design doc ở
frontmatter; ngả «thiếu quy trình soát của kho» (#44) đã ra khỏi vòng — dòng `descope` trong sổ.

«Mục trong hợp đồng» = finding bộ phân loại phạm vi gắn vào một AC và đã qua bác bỏ đối kháng (không mang dấu «chưa
adversarial-verify»). «Lần chấm» = một lần chạy của lượt chấm, nhận bằng `ts` của dòng `round-tally`.

## Criteria

- **AC-1:** Given một lần chấm không lệnh nào đỏ, không mục chặn, phân loại chạy được, và có ≥ 1 mục trong hợp đồng mức
  vừa hoặc thấp (không mục mức nặng), When lượt chấm tính phán quyết, Then phán quyết là `PENDING-JUDGMENT` (không phải
  `PASS`), `review-findings.md` liệt từng mục dưới «Trong hợp đồng» kèm AC của nó, và báo cáo mang đúng một dòng do máy
  chèn (không do tác tử tổng hợp soạn) «còn N mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng» với N
  bằng số mục; lần chấm không mục nào thì báo cáo không có dòng ấy.
- **AC-2:** Given cùng lần chấm của AC-1 nhưng (a) không có mục trong hợp đồng nào, (b) chỉ có mục ngoài hợp đồng, (c)
  mục trong hợp đồng duy nhất mang dấu chưa bác bỏ (refuter chết), (d) có mục trong hợp đồng mức nặng, (e) có lệnh đỏ
  cùng một mục vừa, (f) có mục chặn cùng một mục vừa, hay (g) phân loại hỏng cùng một mục vừa, When lượt chấm tính phán
  quyết, Then phán quyết trùng bản trước vòng — (a)(b)(c) `PASS`, (d)(e) `REJECT`, (f) `BLOCKED`, (g) `PENDING-JUDGMENT`
  — và các dòng run-log trùng từng byte với bản trước vòng.
- **AC-3:** Given hồ sơ `verified`, T2, báo cáo `PENDING-JUDGMENT` vì mục trong hợp đồng (AC-1), When chạy
  `khong-can-nguoi.mjs --write`, Then lệnh thoát 2, lý do nêu verdict, hợp đồng không sang `machine-cleared`; và phép so
  hai bản đọc (LV5) vẫn xanh — không bản nào của bộ thông máy bị sửa trong vòng.
- **AC-4:** Given hồ sơ `machine-cleared` hoặc `verified` mà `review-findings.md` có ≥ 1 mục «Trong hợp đồng», When dựng
  thẻ Cổng Bằng chứng, Then thẻ in khối «Trong hợp đồng» liệt từng mục (tên · tệp · AC) với tiêu đề nêu hai lối của người
  — trả lại để máy sửa · ghi giới hạn rồi ký — và không còn câu «chỉ lỗi mức nặng mới kéo phán quyết về trả lại»; hồ sơ
  `signed-off` giữ thẻ như trước vòng.
- **AC-5:** Given run-log có lần chấm lượt N mang verdict `BLOCKED` đã tới bước phân loại (có dòng `bang-dieu-kien` cùng
  `ts`) với mục ngoài hợp đồng mới, và lần chạy lại được đánh CÙNG lượt N, When `carry-plan` lập kế hoạch cho lần chạy
  lại, Then mọi mục ngoài hợp đồng của lần BLOCKED — mục mới của nó lẫn mục nó đã mang từ lượt trước — được mang sang,
  mỗi mục đúng một lần, giữ lượt gốc (`fromRound`).
- **AC-6:** Given (a) lượt N−1 có hai lần chấm (BLOCKED rồi chạy lại), (b) lần chấm gần nhất chết sớm, không có dòng
  `bang-dieu-kien`, hay (c) run-log đời cũ không có dòng `bang-dieu-kien` nào, When `carry-plan` lập kế hoạch cho lượt
  kế, Then (a) chỉ mang mục của lần chấm cuối của lượt N−1, không nhân đôi; (b) bỏ lần chết sớm, mang từ lần chấm trước
  nó; (c) kết quả trùng bản trước vòng (đọc theo `round − 1`).
- **AC-7:** Given dòng run-log và `review-findings.md` thật của bốn ca — `nhap-excel` vòng 3 và 11, `e2e-main-het-gio`
  lượt 1, `ghi-cuoc-goi` lượt 2 — chép nguyên văn vào fixture của kho này, When dựng lại phán quyết (ba ca đầu) và kế
  hoạch carry (ca thứ tư) bằng mã sau vòng, Then ba ca đầu ra `PENDING-JUDGMENT`, và hồ sơ dựng từ báo cáo của chính lần dựng lại làm bộ thông máy
  (`khong-can-nguoi.mjs --write`) thoát 2; ca thứ tư mang
  đủ 15 mục ngoài hợp đồng (5 mới của lần BLOCKED + 10 từ lượt 1); trên mã trước vòng ba ca đầu ra `PASS`, bộ thông máy thoát 0, và
  ca thứ tư mang 10 — chiều đỏ nằm trong lịch sử.
- **AC-8 (judgment):** Given chữ người đọc của vòng — `CHANGELOG.md` (mục chưa phát hành), mục S4 và GATE 2 của skill
  feature-loop, When đọc cùng hợp đồng này, Then chúng nói đúng luật mới (mục trong hợp đồng mức vừa/thấp → chờ người
  quyết; hai lối của người; lần chạy lại mang mục của lần BLOCKED), không còn câu nào nói mục vừa/thấp để PASS đi qua,
  và nêu việc của kho tiêu thụ ở ngả #44 (khai `feature_loop.review_skill`).

## Coverage

Trục quét (preset risk-premortem rút gọn, quét tay trong design): **lối phán quyết** {lệnh đỏ · BLOCKED · triage hỏng ·
mục nặng · mục vừa/thấp · không mục} × **trạng thái mục** {đã bác bỏ · refuter chết · ngoài hợp đồng} × **bên đọc**
{bộ thông máy JS · lưới bash · thẻ} × **lần chấm** {lượt thường · chạy lại cùng lượt · chết sớm · sổ đời cũ}.
Thước CE: ma trận AC-1/AC-2 phủ mọi lối phán quyết có thể đè nhau với nhánh mới — mục vừa/thấp một mình, cùng lệnh
  đỏ, cùng mục chặn, cùng phân loại hỏng, cùng mục nặng — và ba trạng thái mục; ô trùng kết cục (ví dụ lệnh đỏ × refuter
  chết) không viết hàng riêng; «bên đọc» → AC-3 (hai bản bộ
thông máy, không sửa) và AC-4 (thẻ); «lần chấm» → AC-5/AC-6; dữ liệu thật → AC-7. `[CE chưa kiểm chứng]` ở ô «triage
hỏng × mục vừa» — đã có nhánh riêng (`PENDING-JUDGMENT`) trước vòng, hàng (g) của AC-2 ghim nó không đổi.

## Đường đo

- Ba ca thật không ra PASS sạch hay máy thông — số từ: dựng lại trên fixture chép từ onehub-inventory · AC-7, AC-3.
- Mọi mục trong hợp đồng hiện trên thẻ — số từ: thẻ dựng trên hồ sơ `verified`/`machine-cleared` · AC-4.
- Ca đối chứng không mục trong hợp đồng → phán quyết giống từng byte — số từ: ma trận đối chứng · AC-2.
- Giả định 1, số hồ sơ sẽ đổi phán quyết (giới hạn, không phải ngưỡng — Hỏi-1 chọn đổi ngay) — số từ: đếm 14/12 trên
  nhánh chính, hồ sơ PASS còn mục trong hợp đồng: onehub-inventory 13/170, crm 42/375, kho này 53/281; không lưới nào đọc
  lại hồ sơ đã ký · không AC, đo một lần.
- «0 lượt gọi người thêm» (giới hạn có số) — số từ: đếm 14/12, hồ sơ đã đi lối máy thông mà còn mục trong hợp đồng:
  onehub-inventory 3, crm 0, kho này 1 — đó là số lượt gọi người sẽ thêm theo nhịp cũ · không AC, đếm lại ở mốc phát
  hành kế.

## Out of scope

- Ngả «lượt chấm thiếu quy trình soát của kho» (#44) — chờ Hỏi-2: khuyến nghị ra khỏi kit, kho tiêu thụ khai
  `feature_loop.review_skill`.
- Sửa bộ thông máy (`khong-can-nguoi.mjs`) hay lưới trước-gộp (`pre-merge-check.sh`) để đọc mục «Trong hợp đồng» — vế
  verdict PASS đã chặn; hồ sơ `machine-cleared` đời cũ không bị đánh giá lại.
- Đổi cách xếp mức nặng/vừa/thấp của làn tìm lỗi, hay đổi luật «mục chưa bác bỏ không kéo phán quyết».
- Phần còn lại của thẻ ngoài khối «Trong hợp đồng» — thuộc ô `phat-hien-den-duoc-nguoi-ky`.

## Notes

- Hỏi-1 (sổ S1): phán quyết cho mục vừa/thấp — khuyến nghị `PENDING-JUDGMENT`; lối khác REJECT mọi mức. Lối (b) «cờ vàng trước» cũng
  có giá trên thẻ. AC-1, AC-7 viết theo khuyến nghị; người chọn (a) thì AC-1 đổi «PENDING-JUDGMENT» thành «REJECT» và AC-4
  bỏ lối «ghi giới hạn rồi ký»; chọn (b) thì vòng lên T3.
- Hỏi-2 (sổ S1): ngả #44 — khuyến nghị ra khỏi kit; lối khác thêm một AC cờ vàng trên thẻ khi kho không khai.
- Ngoài-1 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Ở điểm dừng khi lượt chấm đã hết lượt mà còn lỗi nặng, thẻ có thể liệt cùng một lỗi nặng hai lần và còn mời người «ghi giới hạn rồi ký» cho lỗi lẽ ra phải trả lại. Người ký có thể bị rối hoặc ký nhầm lối. — `plugins/acceptance-gate/scripts/gate-card.js`
- Ngoài-2 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Thẻ có thể ghi «1 điều chưa đạt» mà ngay bên dưới không có dòng nào, vì dòng ấy đã chuyển sang khối «Trong hợp đồng». Người đọc thấy số không khớp với danh sách. — `plugins/acceptance-gate/scripts/gate-card.js`
- Ngoài-3 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Khi một lượt chấm bị chặn vì hạ tầng rồi chạy lại, các lỗi vừa/thấp trong hợp đồng đã tìm ra có thể biến mất nếu lần chạy lại không tìm thấy chúng nữa, và hồ sơ ra kết quả đạt sạch. Người ký sẽ không được báo về những lỗi ấy. — `plugins/feature-loop/scripts/s4-args.mjs`
- Ngoài-4 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Ở lần chạy lại của lượt đầu, mục được mang sang không có nhãn báo tệp của nó đã được sửa, nên người phải tự xem mục nào đã hết. Chỉ mất một gợi ý, không mất mục. — `plugins/feature-loop/scripts/s4-args.mjs`
- Ngoài-5 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Thẻ có thể ghi «2 điều chưa đạt» rồi không liệt dòng nào, vì cả hai đã nằm ở khối «Trong hợp đồng». Người đọc thấy số mà không thấy danh sách. — `plugins/acceptance-gate/scripts/gate-card.js`
- Ngoài-6 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Bài kiểm tra cho đường chạy lại dùng dữ liệu tự gõ nên có thể vẫn xanh dù dữ liệu thật do máy ghi có dạng khác. Một lỗi ở chỗ này có thể lọt qua mà không ai biết. — `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
- Ngoài-7 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Bài kiểm tra về việc bảng nhường chỗ cho khối mới có thể vẫn xanh kể cả khi bảng điều kiện biến mất hoàn toàn khỏi thẻ. Một hồi quy kiểu đó sẽ không bị bắt. — `tests/scripts/xanh-phai-duoc-chung.test.mjs`
- Ngoài-8 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Về sau, khi ai đó sửa hợp lệ hai công cụ thông máy, bộ kiểm tra thường trực sẽ báo đỏ dù sản phẩm đúng, làm đội mất thời gian tìm lỗi không có thật. — `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
- Ngoài-12 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Bộ kiểm tra có thể không phát hiện nếu một mục bị mất mã tiêu chí hoặc nằm sai chỗ trong báo cáo lỗi. — `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
- Ngoài-13 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Dòng báo «đủ N/N hàng» của bộ kiểm tra luôn hiện đủ dù có hàng không được kiểm thật, nên người đọc có thể tin quá mức. — `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
- Ngoài-1 (máy định tuyến 2026-12-14, đề xuất S4 known-limits): Lượt chấm kế tiếp có thể đọc một tệp ghi chép do máy sinh như thể đó là phần sản phẩm vừa đổi, nên tốn công đọc thừa và không thấy rõ là lượt đó thực ra không đổi gì ở sản phẩm. Kết quả chấm vẫn đúng, chỉ chậm và nhiễu hơn. — `_acceptance/muc-trong-hop-dong-chan-pass/s4-args-r2.json`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-14:
  - Ngoài-1: Lượt chấm kế tiếp có thể đọc một tệp ghi chép do máy sinh như thể đó là phần sản phẩm vừa đổi — kết quả chấm vẫn đúng, chỉ chậm và nhiễu hơn.
  - Ngoài-2: Khi hết lượt mà còn lỗi nặng, thẻ có thể liệt cùng một lỗi nặng hai lần và mời «ghi giới hạn rồi ký» cho lỗi lẽ ra phải trả lại.
  - Ngoài-3: Thẻ có thể ghi «1 điều chưa đạt» mà ngay bên dưới không có dòng nào, vì dòng ấy đã sang khối «Trong hợp đồng».
  - Ngoài-4: Lượt bị chặn vì hạ tầng rồi chạy lại có thể làm rơi lỗi vừa/thấp trong hợp đồng nếu lần chạy lại không tìm thấy chúng nữa.
  - Ngoài-5: Ở lần chạy lại của lượt đầu, mục mang sang không có nhãn báo tệp của nó đã được sửa.
  - Ngoài-6: Thẻ có thể ghi «2 điều chưa đạt» rồi không liệt dòng nào, vì cả hai đã nằm ở khối «Trong hợp đồng».
  - Ngoài-7: Bài kiểm tra đường chạy lại dùng dữ liệu tự gõ, có thể vẫn xanh dù dữ liệu thật do máy ghi có dạng khác.
  - Ngoài-8: Bài kiểm tra bảng nhường chỗ cho khối mới có thể vẫn xanh kể cả khi bảng điều kiện biến mất khỏi thẻ.
  - Ngoài-9: Lần sửa hợp lệ kế tiếp của hai công cụ thông máy sẽ làm bộ kiểm tra thường trực báo đỏ dù sản phẩm đúng.
  - Ngoài-13: Bộ kiểm tra có thể không phát hiện khi một mục mất mã tiêu chí hoặc nằm sai chỗ trong báo cáo lỗi.
  - Ngoài-14: Dòng «đủ N/N hàng» của bộ kiểm tra luôn hiện đủ dù có hàng không được kiểm thật.
- Mở hợp đồng mới — chọn ở Cổng Bằng chứng 2026-12-14, ghi thành hạt giống (không tạo ô): Ngoài-10 →
  `docs/plans/2026-12-14-hat-giong-lenh-ky-ghi-lua-chon-gioi-han.md` · Ngoài-11 →
  `docs/plans/2026-12-14-hat-giong-an-danh-du-lieu-mau-kho-tieu-thu.md`
- Hạt giống ghi sau vòng (14/12, ngoài phạm vi vòng — bài học tổng kết): đường nền gọi đỏ của vòng là đỏ sẵn →
  `docs/plans/2026-12-14-hat-giong-duong-nen-goi-do-cua-vong-la-do-san.md` · một mảnh CI đỏ làm đỏ cả ba khoá mjs →
  `docs/plans/2026-12-14-hat-giong-doc-ci-mot-manh-do-ca-ba-khoa.md` · tệp args lượt chấm tính là vật (Ngoài-1) →
  `docs/plans/2026-12-14-hat-giong-tep-args-luot-cham-tinh-la-vat.md` · lệnh ký không nhắc hợp đồng trích hạt giống →
  `docs/plans/2026-12-14-hat-giong-lenh-ky-nhac-hop-dong-trich-hat-giong.md`
