---
schema_version: 1
feature: Trên một máy chạy nhiều đợt Điều phối – Thợ, đợt xin khoá chấm cấp máy mà chưa được thì để lại dấu chờ mang giờ xin, và đợt vừa nhả chỉ lấy lại khoá khi đơn kế của nó xin sớm hơn mọi dấu chờ
slug: khoa-cham-cap-may-co-hang-cho
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: plugins/dispatch/scripts/may.mjs · phat-lich.mjs · tests/dieu-phoi/** — KHÔNG khớp t3_paths
surfaces: [cli]
status: machine-cleared
design_doc: docs/superpowers/specs/2026-12-11-khoa-cham-cap-may-co-hang-cho-design.md
approved_by: Manh Phan
approved_at: 2026-12-11
---

# Acceptance Contract: khoa-cham-cap-may-co-hang-cho

## Context

Gốc: `_acceptance/lenh-gop-di-tron-duong/` — lượt chấm 3 của hồ sơ ấy chờ khoá chấm cấp máy 344 phút cho một lượt 12
phút, trong lúc đợt kia nhả rồi lấy lại bảy lần · hàng NM3 của `docs/plans/lo-trinh-kit.json` · bản phạm vi
`docs/plans/pham-vi-nhieu-may-gop-chung-1012.md` (mục NM3, mã `KC1`) · hạt giống
`docs/plans/2026-12-09-hat-giong-khe-kit-tu-dot-va-dieu-phoi-0712.md` (mục A) · ô Cổng Đáng đã quyết `build` (chủ kho,
11/12).

**Cơn đau:** khoá chấm cấp máy không có hàng chờ — ai tạo thư mục khoá trước thì được. Mỗi nhịp, đợt đang giữ nhả rồi
lấy lại ngay nếu nó còn đơn chấm; đợt kia đứng chờ không trần dù đơn của nó xin trước. Đợt `va-dieu-phoi-0712` đo bốn
quãng chờ 48–344 phút, mười một lần «nhả rồi lấy lại» khi đợt kia đang chờ, bốn tin xin nhường mà ba tin không có dấu
nhận. Người chịu: đợt đứng chờ, và chủ kho là người duy nhất thấy nó đứng.

**Người hưởng:** phiên giám sát và các dãy của đợt đứng chờ; qua đó là chủ kho (thôi phải xử tay câu «đợt nào đi trước»).

**Cân trên mọi kho (luật 26/09):** kho chỉ chạy một đợt trên máy — không dấu chờ nào được ghi, hành vi không đổi byte
(AC-4). Hai đợt cùng bản mới — hàng chờ theo giờ xin; đợt đang được lợi vì giữ khoá liên tục mất phần lợi ấy. Một đợt
chạy bản gói cũ — nó không ghi và không đọc dấu chờ, vẫn lấy và nhả khoá như trước; đợt bản mới chịu như hôm nay (AC-5).
Không khoá cấu hình, không cờ lệnh, không dữ liệu đổi dạng; đường đảo là quay lại bản gói trước.

## Criteria

- **AC-1** — Given hai đợt mở từ gói dùng chung một thư mục khoá máy, đợt A đang giữ khoá chấm cấp máy, When nhịp của đợt B xét một đơn chấm mà không lấy được khoá máy, Then B để lại đúng MỘT dấu chờ ở `<thư mục khoá máy>/cho-s4/` mang `dot` = thư mục đợt B, `kho` = kho B, `xin_luc` = giờ xin của đơn ấy, `ghi_luc` = giờ nhịp; sổ sự kiện của B có đúng một dòng `cho-may` (`vi: "dang-giu"`, `kho` = kho A, `xin_luc` của đơn) cho cả quãng chờ — nhịp sau chỉ làm mới `ghi_luc`, không thêm dòng; `trang-thai.json` của B ghi `cho_may` = kho A; khoá máy vẫn của A.
- **AC-2** — Given B có dấu chờ sống, A nhả khoá chấm của mình và đơn kế của A xin MUỘN hơn `xin_luc` của dấu chờ B, When nhịp của A chạy, Then A KHÔNG lấy lại khoá máy (không dòng `cap` khoá chấm mới ở sổ A, khoá máy trống sau nhịp), A để lại dấu chờ của mình và sổ A có một dòng `cho-may` mang `vi: "xin-truoc"`, `kho` = kho B, `cho_may` của A = kho B; nhịp kế của B được cấp khoá và dấu chờ của B mất; B nhả thì nhịp kế của A được cấp và dấu chờ của A mất.
- **AC-3** — Given cùng thế đứng nhưng đơn kế của A xin SỚM hơn dấu chờ B, When nhịp của A chạy, Then A lấy lại khoá ngay nhịp ấy (đối chứng) và dấu chờ của B còn nguyên; và Given hai đợt có đơn CÙNG giờ xin, cả hai đã có dấu chờ, khoá máy trống, When mỗi đợt chạy một nhịp theo cả hai thứ tự, Then đúng MỘT đợt được cấp — đợt có đường thư mục đứng trước theo thứ tự chữ — không có thứ tự nào làm cả hai cùng nhường.
- **AC-4** — Given máy chỉ có một đợt mở từ gói, kịch bản cố định (hai dãy xin chấm, cấp, nhả, cấp, nhả) chạy bằng đồng hồ giả, When chạy cùng kịch bản bằng bản gói ở gốc vòng (commit `907c91df4` ghim trong tệp ca, lấy bằng `git archive` trọn thư mục `plugins/dispatch`; tệp khoá máy của bản ấy phải KHÁC bản cây và không mang chữ `cho-s4`, không thì ca đỏ) và bằng bản gói của cây, Then sổ sự kiện, `trang-thai.json` và cây thư mục khoá máy sau từng nhịp bằng nhau TỪNG BYTE giữa hai bản (đường tạm thay bằng nhãn); thư mục khoá máy không lúc nào có mục `cho-s4`; không dòng `cho-may` nào.
- **AC-5** — Given đợt C chạy bản gói ở gốc vòng (cùng commit ghim của AC-4) và đợt A chạy bản gói của cây trên cùng thư mục khoá máy, When C giữ khoá và A xin, rồi C nhả và xin tiếp, rồi A giữ và C xin, rồi A nhả, Then mọi nhịp của C chạy xong không lỗi khi thư mục `cho-s4` có mặt; C lấy và nhả khoá như trước, kể cả lấy lại ngay khi A đang có dấu chờ (hành vi cũ — giới hạn đã khai); A để dấu chờ khi C giữ; A giữ thì C không được cấp; A nhả thì C được cấp ở nhịp kế của nó; A không bao giờ đứng mãi vì thiếu dấu chờ của C.
- **AC-6** — Given A có đơn chấm xin muộn hơn một dấu chờ của đợt khác trong `cho-s4`, khoá máy trống, bảy hàng viết trước: (a) thư mục đợt của dấu đã vắng · (b) liên kết «đợt hiện tại» của kho ấy không còn trỏ đợt đó · (c) `ghi_luc` của dấu cũ quá 60 giây · (d) đối chứng: dấu sống · (e) tệp dấu do bộ phát lịch thật ghi rồi bị cắt còn 0 byte · (f) tệp dấu bị cắt giữa chừng · (g) `xin_luc` của dấu không phải một giờ, When nhịp của A chạy, Then (a)(b) A được cấp và tệp dấu bị gỡ; (c) A được cấp và tệp dấu CÒN (chủ nó sống lại thì ghi tiếp); (d) A nhường; (e)(f)(g) A được cấp, nhịp không ném lỗi, tệp dấu còn. Và Given một đợt đang có dấu chờ, When nhịp kế của nó không còn đơn chấm nào đứng chờ khoá máy (bốn hàng: đơn bị rút · đợt tạm dừng · đợt đang giảm tải · đợt chờ hạn mức đặt lại), Then dấu chờ của chính nó bị gỡ trong nhịp ấy và nhịp kế của đợt kia ĐƯỢC CẤP khoá máy.
- **AC-7** — Given sổ sự kiện do CHÍNH bộ phát lịch ghi ra trong kịch bản AC-2 kéo dài thành HAI quãng chờ của cùng một đợt (chờ → được cấp → nhả → chờ lần hai → được cấp), chạy bằng đồng hồ giả, When đọc sổ của đợt chờ, Then sổ có đúng hai dòng `cho-may`, và với từng quãng: giờ dòng `cap` khoá chấm kế tiếp trừ giờ dòng `cho-may` bằng đúng quãng đồng hồ giả đã đi; số dòng `cho-may` mang `vi: "xin-truoc"` trong sổ của đợt nhường = số lần nó nhường trong kịch bản; mọi dòng `cho-may` mang `can_phan: false`.

## Coverage

Ma trận viết trước (`morphological-scan`, preset test-matrix). Chân sản phẩm: mã khoá máy và bộ phát lịch đang có
[SUY-TỪ-REPO: plugins/dispatch/scripts/may.mjs] [SUY-TỪ-REPO: plugins/dispatch/scripts/phat-lich.mjs] và số đo của đợt
[SUY-TỪ-REPO: docs/plans/2026-12-09-hat-giong-khe-kit-tu-dot-va-dieu-phoi-0712.md]. Chân ngành: khoá công bằng theo vé
[NGÀNH: thuật toán tiệm bánh của Lamport] — vé theo thứ tự xin, hoà thì so mã tiến trình, và chỗ hỏng kinh điển là bên giữ
vé chết (AC-3 phần hoà, AC-6); hợp đồng thuê có nhịp sống [NGÀNH: lease của Chubby / etcd] — vé chỉ tính khi chủ còn gia
hạn (AC-6c).

Trục A × B — khoá máy lúc đợt xét đơn × dấu chờ của đợt khác so với đơn của mình:

| Khoá máy × dấu chờ đợt khác | không có | xin sớm hơn | xin muộn hơn | cùng giờ | chết (vắng · đóng · cũ quá 60″) |
|---|---|---|---|---|---|
| trống | lấy — hành vi cũ, AC-4 | nhường — AC-2 | lấy — AC-3 | một bên đi — AC-3 | lấy — AC-6 (a)(b)(c) |
| đợt khác giữ | chờ, ghi dấu — AC-1 | chờ, ghi dấu (cùng nhánh mã với AC-2) | chờ, ghi dấu (cùng nhánh mã với AC-1) | chờ (cùng nhánh mã với AC-1) | chờ (cùng nhánh mã với AC-1) |
| đợt mình giữ | — không xét đơn chấm khi đang giữ khoá chấm | — | — | — | — |

Trục phụ:

| Trục | Giá trị | AC |
|---|---|---|
| Bản gói của đợt kia | mới · cũ (không ghi, không đọc dấu) | AC-1…AC-3 · AC-5 |
| Đợt mình ở nhịp này | xét đơn chấm · không xét (đơn rút · tạm dừng · giảm tải · chờ hạn mức đặt lại) | AC-1, AC-2 · AC-6 |
| Tệp dấu chờ của đợt khác | đọc được · hỏng (0 byte · cụt · giờ xin không phải giờ) | AC-1…AC-3 · AC-6 (e)(f)(g) |
| Số đợt trên máy | một · hai | AC-4 · AC-1…AC-3 |
| Đường đo | quãng chờ (một · hai quãng của cùng đợt) · số lần nhường | AC-7 |

Ô «(cùng nhánh mã)» không có hàng đo riêng: đợt khác đang giữ thì đơn ở lại hàng và dấu được ghi, bất kể dấu chờ của bên
thứ ba. Thước CE: bảng trên có 15 ô, 10 ô có nghĩa, mỗi ô có nghĩa trỏ một AC hoặc một nhánh mã đã đo. Ô Later/Never: ba
đợt trở lên cùng máy (luật so từng cặp nên phủ theo cấu trúc, không có ca riêng) · khoá máy chấm phụ · hai đợt cùng xin
lần đầu trong một nhịp — xem Out of scope và Notes.

## Đường đo

Ngưỡng của ô cơ hội đọc từ sổ sự kiện của đợt (`su-kien.jsonl`), không dựng phép đo mới:

- «Đợt B xin khi A giữ → B để lại dấu chờ mang giờ xin» — dòng `cho-may` của sổ đợt chờ · AC-1, AC-7 bảo đảm.
- «A nhả mà đơn kế xin muộn hơn → A không lấy lại, B được khoá» — dòng `cho-may` mang `vi: "xin-truoc"` ở sổ đợt nhường,
  rồi dòng `cap` ở sổ đợt chờ · AC-2, AC-7 bảo đảm.
- Thước sau của bản phạm vi «chờ dài nhất» — giờ dòng `cap` trừ giờ dòng `cho-may` trong sổ đợt chờ · AC-7 bảo đảm. Giám
  sát của đợt kế đọc số ấy vào báo cáo đợt; vòng này không thêm lệnh đếm.
- «Đơn kế của A xin SỚM hơn → A lấy lại (đối chứng)» — đo ở ca của AC-3; sổ của đợt thật không để lại dòng riêng cho lần
  lấy lại hợp lệ này, nên người đếm «nhả rồi lấy lại» ở đợt thật không tách được nó bằng sổ.
- «Máy một đợt không đổi byte» và «đợt bản cũ vẫn lấy nhả được» — ca đo của AC-4, AC-5; không có số nào đọc ở đợt thật.

## Out of scope

- Khoá của máy chấm phụ (`phu-<tên>`) — cùng hình dạng không hàng chờ, chưa có số đo chờ nào ở khoá ấy.
- Chữ «kho đang giữ» trên bảng đợt và khung trạng thái khi đợt đang nhường một đơn xin trước (`bang.mjs`, `mo-hinh.mjs`,
  `khung.mjs` ngoài vùng của hàng; `bang.mjs` là vùng của NM8).
- Gỡ dấu chờ trong lệnh đóng đợt (`dieu-phoi.mjs`, ngoài vùng) — luật dấu sống/chết của AC-6 đã phủ.
- Lệnh đếm quãng chờ cho báo cáo đợt — là một lệnh mới (CỘNG); số đọc được bằng tay từ hai loại dòng sổ.
- Công bằng theo lượt («đợt vừa nhả bỏ một nhịp») và «đơn ngắn đi trước» — đã gạt ở bản phạm vi.
- Đổi số phiên bản, ghim lại hồ sơ cũ (luật riêng của đợt, mục 9, 10).

## Notes

- **Giới hạn đã biết — «không quá một lượt» chỉ đúng khi đợt kia không còn đơn xin TRƯỚC.** Hàng chờ theo giờ xin: đợt
  kia có k đơn xin trước thì đợt này chờ k lượt. Câu giao của hàng nói «không đợt nào chờ quá một lượt của đợt kia»; bản
  phạm vi chọn «theo giờ xin» và gạt «theo lượt», nên hợp đồng đo theo giờ xin. Số k của bốn quãng chờ đã đo ở đợt
  `va-dieu-phoi-0712` CHƯA ĐO (sổ của đợt kia là dữ liệu kho tiêu thụ, không vào kho này). Chặn trên theo cấu trúc: mỗi
  dãy của đợt kia có nhiều nhất một đơn chấm và một đơn ghim lại đang xếp, nên k ≤ 2 × số dãy của đợt kia; hết k lượt ấy
  thì mọi đơn mới của đợt kia đều xin muộn hơn và phải nhường.
- **Giới hạn đã biết — hai đợt cùng xin lần đầu trong một nhịp lúc khoá trống:** chưa bên nào có dấu chờ, bên tạo thư mục
  khoá trước được dù xin muộn hơn. Lệch tối đa một lượt, một lần.
- **Giới hạn đã biết — đợt chạy bản gói cũ** vẫn lấy lại khoá ngay khi đợt bản mới đang chờ (AC-5). Hết khi mọi đợt trên
  máy chạy bản có vòng này.
- Ngoại lệ luật chiều rộng (b): vòng NM3 là một trong năm vòng sửa kit sau Mốc E mà chủ kho gọi tên ở đợt
  `nhieu-may-buoc-2-1112` (luật riêng của đợt, mục 6) — chờ chủ kho xác nhận trong câu duyệt Cổng Phạm vi.
- Tệp thiết kế và kế hoạch ở `docs/superpowers/` đã khai thêm vào vùng của hàng bằng `hang vung` (luật riêng mục 14).
- Ngoài-1 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Nếu bộ phát lịch của một đợt đang chờ bị dừng hoặc chết rồi chạy lại, quãng chờ mới có thể không có dòng báo bắt đầu chờ. Số đo thời gian chờ khi đó bị tính dài hơn thực tế, gồm cả lúc bộ phát lịch nằm chết. Việc nhường khoá vẫn đúng, chỉ có con số chờ bị lệch. — `plugins/dispatch/scripts/may.mjs`
- Ngoài-2 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Bài kiểm tự động mới chỉ chắc là dòng báo chờ có ghi tên đợt và tên kho, chưa chắc là đúng đơn đang nhường. Nếu sau này có lỗi ghi nhầm đơn thì bài kiểm vẫn báo xanh, và người xem sổ có thể đọc sai đơn nào đang chờ. — `tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs`
- Ngoài-1 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Một số bài kiểm tự động kiểu «cố tình phá thử» có thể báo xanh dù bản bị phá hỏng vì lý do khác chứ không đúng lỗi định bắt. Tính năng khoá chấm cho người dùng vẫn chạy đúng, chỉ là lưới an toàn của chúng ta kém chắc hơn mức đã nghĩ. — `tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs`
- Ngoài-2 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Khi hai đợt xin cùng một giờ, bài kiểm tự động đôi khi không thử đúng cả hai thứ tự chạy, nên một lỗi kiểu «ai chạy trước thì thắng» có thể lọt qua mà không bị báo. Trên thực tế, tính năng vẫn hoạt động đúng ở các ca đã thử. — `tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs`
