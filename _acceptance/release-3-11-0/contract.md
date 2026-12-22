---
schema_version: 1
feature: Phát hành kit — Mốc I, mang tới onehub-inventory ba hồ sơ được ký sau thẻ v3.10.0 (lượt chấm chỉ sinh khi vật đổi với năm khoá bật mặc định và lệnh so-khoa --nang; bốn lỗi lượt chấm của issue 156; luật mẫu lượt chấm của dãy); số đặt lúc cắt (chủ kho bỏ chiến dịch ghim lại của mốc)
slug: release-3-11-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: tệp khai năm gói + câu khớp-phiên-bản của GUIDE + CHANGELOG + lộ trình + hồ sơ mốc + bản đồ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by:
approved_at:
veto_state: mo
veto_opened_at: 2026-12-21T22:45:00Z
---

# Acceptance Contract: release-3-11-0

## Context

**Lời giao:** chủ kho gõ nguyên văn 22/12 «Cắt mốc phát hành kit cho Inventory», qua phiên điều phối giao cho phiên này. Vòng
cắt theo nếp của hồ sơ `release-3-10-0`; vòng chạy một mình, không mở đợt Điều phối trong kho kit. Việc nâng ở
onehub-inventory là vòng riêng bên đó — mốc không ghi gì vào kho ấy.

**Nền:** gốc vòng `676728b0b` (đỉnh nhánh chính, gộp PR #165, 22/12). Thẻ trước `v3.10.0` = `526cad2b` (commit gộp PR #155).
**Mốc H chưa được kho nào nhận:** nhánh chính onehub-inventory còn ghim `KIT_TAG: v3.9.0`; PR #374 «pin acceptance kit to
v3.10.0» mở 19/12, chưa gộp (đo 22/12, `gh pr view 374`). Mốc cuối được một kho nhận vẫn là Mốc G (3.9.0).

**Cửa sổ này có gì** — suy từ kho bằng quan hệ (AC-3), không chép tay. Năm PR gộp trên lối cha-đầu `526cad2b..676728b0`:

| PR | Loại | Hồ sơ |
|---|---|---|
| #159 «lượt chấm đốt vì thước và hàng chờ gộp — ca 18d» (21/12) | chỉ tài liệu — hạt giống | không cần |
| #161 «luật mẫu của gói Điều phối về lượt chấm của dãy» (21/12) | đổi vật — `plugins/dispatch/scripts/mau/LUAT.md`, SKILL của feature-loop | `luat-mau-luot-cham-cua-day` · `machine-cleared` |
| #162 «luật lượt chấm của dãy khớp với lối máy tự định tuyến» (21/12) | chỉ tài liệu — hạt giống | không cần |
| #164 «lượt chấm thôi tự làm hỏng mình ở bốn chỗ (issue 156)» (21/12) | đổi vật — feature-loop, acceptance-gate | `va-loi-luot-cham-issue-156` · `signed-off` |
| #165 «lượt chấm chỉ sinh khi vật đổi» (22/12) | đổi vật — feature-loop, acceptance-gate, LUAT mẫu, GUIDE | `luot-cham-chi-sinh-khi-vat-doi` · `signed-off` |

Cả ba vòng đổi vật đều có hồ sơ được ký và neo vào onehub-inventory (hồ sơ 18d `nhan-can-va-doi-nguoi-giu`, issue 156).
Không PR nào đổi vật mà không kèm hồ sơ.

**#165 ĐỔI MẶC ĐỊNH — mọi kho trả giá.** Năm khoá của lớp «lượt chấm không do vật» bật khi kho không khai, giá trị lấy từ
MỘT nguồn `plugins/acceptance-gate/lib/khoa-mac-dinh.cjs`: `feature_loop.repin_retry: 1`, `feature_loop.red_on_base: true`,
`risk_tiers.stale_scope: paths`, `feature_loop.suites_after_evals: true`, `feature_loop.cung_luot_khi_vat_khong_doi: true`.
Kho muốn giữ hành vi cũ khai giá trị tắt tường minh (`0`, `false`, `all`). Bề mặt mới của #165: lệnh `so-khoa.cjs --nang`
(và `--bat <khoá,…> --write`), khoá `cung_luot_khi_vat_khong_doi`, tệp `lib/khoa-mac-dinh.cjs` trong lớp chép CI (danh sách
chép lên 42 tệp); `--bat-san` thành đường đọc cũ (còn chạy, không ghi gì); mốc mang sang của lượt chấm máy tự tính từ
`run-log.jsonl` — `--carry-anchor` vẫn nhận. Gói đổi tệp từ thẻ trước: `acceptance-gate` (10 tệp), `feature-loop` (10),
`dispatch` (1 — LUAT mẫu); `roadmap`, `knowledge` chỉ đổi số; `diagram-design` không đổi. Cửa sổ thêm năm hạt giống.

**Vật của mốc** (trên nền `676728b0b`):

1. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` lên `3.11.0` (ca vĩnh viễn P200);
   `diagram-design` giữ `3.0.0`. Câu «Khớp phiên bản» của GUIDE đổi theo.
2. Mục `## Chưa phát hành` của `CHANGELOG.md` thành `## 3.11.0 — <ngày cắt>`, mang đoạn mở như mục 3.10.0 (cửa sổ, vì sao
   minor, đổi mặc định, kho tiêu thụ làm gì khi nhận — kèm **ghi chú nâng cho onehub-inventory**, lớp chép CI, năm dòng số,
   dòng «khoá đã phát hành», dự báo, điều kiện tin cậy, dòng hiệu chuẩn). Mục con của #164 đã có giữ nguyên chữ, chỉ thêm một câu nói #165 thay phần khai `--carry-anchor`; thêm mục con
   cho #165 và #161 (hai vòng ấy không viết mục CHANGELOG — hợp đồng của chúng dời việc này cho mốc).
3. ~~Chiến dịch ghim lại của mốc~~ — **chủ kho bỏ khỏi mốc này** ở cửa phủ quyết của Cổng Phạm vi (22/12, nguyên văn ở Out
   of scope). Danh sách đã rút (36 hồ sơ, Notes) ở lại «bằng chứng cũ» tới chiến dịch của mốc kế.
4. Mục Mốc I mới trên `docs/plans/lo-trinh-kit.json` (`loai: phat-hanh`, `hang: []`); `PRODUCT-MAP.md` và `LO-TRINH.html`
   vẽ lại bằng máy.
5. Hồ sơ này với `chay.sh` (bản của release-3-10-0, đổi mốc, tập cửa sổ; danh sách ghim lại giữ làm đầu vào cho mốc kế; nhóm `lop-chep` gọi bản sao có tham
   số đỉnh của release-3-9-0) và `do-dong-1.md` (dòng 1 của luật (c), máy đo).

Số **3.11.0** (minor): cửa sổ thêm bề mặt mới (lệnh `--nang`/`--bat`, khoá `cung_luot_khi_vat_khong_doi`, tệp chép CI mới)
và đổi giá trị mặc định của năm khoá — kho không phải đổi gì để chạy tiếp, nên không phải major (nếp «Vì sao 3.0.0»). Không gỡ
bề mặt nào; không đổi khuôn hồ sơ.

## Criteria

Mọi lệnh `chay.sh <nhóm>` đo ở HEAD; thẻ `v3.11.0` gắn vào commit gộp PR mốc. Sau khi thẻ có, bốn nhóm `cua-so`, `dd-giu`,
`goi-doi`, `lop-chep` đo tới thẻ thay vì HEAD.

- AC-1: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — năm gói lõi mang CÙNG một số hợp semver, `diagram-design` hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mục ấy của `feature-loop` tự khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-2: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (`feature_loop.suite_keys` — các khoá đọc từ CI theo `suites_from_ci` của kho kit) cộng bộ test gói Điều phối tại máy, Then mọi lệnh XANH trên đúng commit lượt chấm.
- AC-3: Given tập hồ sơ ĐƯỢC KÝ (`signed-off`, `machine-cleared`, `da-cham-boi-thuc-te`) sau thẻ `v3.10.0` tới HEAD, suy từ kho (`chay.sh cua-so`), When so với tập Context kể (`luat-mau-luot-cham-cua-day`, `luot-cham-chi-sinh-khi-vat-doi`, `va-loi-luot-cham-issue-156`), Then hai tập BẰNG NHAU.
- AC-4: Given mốc `526cad2b` (thẻ `v3.10.0`), When so `plugins/diagram-design/` và số của nó với HEAD (`chay.sh dd-giu`), Then thư mục KHÔNG có dòng đổi VÀ số bằng số ở mốc.
- AC-5: Given mốc `526cad2b`, When liệt tệp đổi dưới `plugins/roadmap/`, `plugins/knowledge/` tới HEAD (`chay.sh goi-doi`), Then tập tệp đổi BẰNG đúng hai tệp khai VÀ mọi dòng đổi là dòng `"version"`.
- AC-6: Given khối INIT-CI-COPY-LIST của `acceptance-init`, gạch «Lớp chép CI» của mục mới trong CHANGELOG và mốc `526cad2b`, When so tệp nào của lớp chép đổi byte hay mới có tới HEAD (`chay.sh lop-chep`), Then tập tệp đổi BẰNG tập ghi chú kể.
- AC-8: Given mục mới của `CHANGELOG.md` cùng nguồn nó chép, When đọc từng phần, Then (i) mục con của #165 và #161 nói đúng điều hợp đồng, GUIDE, sổ khoá và khối LUAT-LUOT-CHAM nói, không rộng hơn, kèm Known limits đã ký của hồ sơ ấy; (ii) đoạn mở nói thẳng #165 ĐỔI MẶC ĐỊNH của năm khoá, kể đủ năm khoá với giá trị bật, và nói kho muốn giữ hành vi cũ thì khai giá trị tắt tường minh; (iii) ghi chú nâng cho onehub-inventory có đủ bốn bước — nâng `KIT_TAG`, chạy `so-khoa.cjs --nang`, tự khai `suite_paths`, `suites_from_ci`, `model_carry_cmd`, khoá đang khai tắt giữ tắt — và khớp cấu hình nhánh chính của kho ấy ghi ở Notes; (iv) năm dòng số khớp `do-dong-1.md` và Notes, ô nào đếm tay hay chưa xác nhận nói rõ; (v) dòng «khoá đã phát hành» và dòng hiệu chuẩn khớp Notes; (vi) căn cứ chọn số, câu kho nhận và việc chủ kho bỏ chiến dịch ghim lại đúng sổ quyết định của vòng. (judgment)
- AC-9: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.
- AC-10: Given cây ở commit lượt chấm, When chạy ca VC8 (`chay.sh vc8`) ở máy trước khi mời Cổng Bằng chứng và trong lượt chấm, Then ca VC8 (mọi tệp `docs/plans/*-hat-giong-*.md` được một hồ sơ trích tên) xanh — cửa sổ thêm năm hạt giống.

## Coverage

- Quét theo hai trục của nếp release-2-1-0 → 3.10.0, không quét lại: Trục A · vật của một lần cắt số (tệp khai | dòng
  khớp-phiên-bản | mô tả người-dùng-nhận-gì | phạm vi diff | gói đổi/không đổi | lớp chép CI | bản cài khớp thẻ) `[thước
  CE: bốn mươi tám mốc trước đã dùng thật]` · Trục B · hành trình hồ sơ (bằng chứng | biên merge | chiến dịch ghim lại)
  `[thước CE: xanh_sach_check + ADR 0012 + GUIDE mục 7.1]`. Ô Core → AC-1 · AC-2 · AC-3; gói giữ số → AC-4; gói chỉ đổi số
  → AC-5; lớp chép CI → AC-6; ghim lại — chủ kho bỏ khỏi mốc này (AC-7 rút, Out of scope); ghi chú nhận → AC-8 (judgment); bản cài khớp thẻ → AC-9; hạt giống ↔ hồ sơ
  → AC-10. Ô mới của mốc này: **đổi mặc định** (#165) — AC-8 (ii)(iii) đòi ghi chú nói thẳng giá và đường giữ hành vi cũ;
  **kho nhận bỏ qua một mốc** (Inventory chưa gộp v3.10.0) — AC-8 (iii) đòi ghi chú nâng cộng cả phần của 3.10.0.

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; giá trị của mốc đọc bằng việc onehub-inventory cài thẻ và dòng hiệu chuẩn.

## Out of scope

- Chiến dịch ghim lại của mốc (GUIDE §7.1) — chủ kho bỏ ở cửa phủ quyết 22/12 («Bỏ chiến dịch ghim lại ở mốc 3.11.0, dừng
  chuỗi làn đang chạy và đi tiếp tới lượt chấm»); mã AC-7 để trống, không đánh số lại. Ba mươi sáu hồ sơ của danh sách ở lại
  «bằng chứng cũ» tới mốc kế.
- Nâng onehub-inventory (hay kho tiêu thụ nào khác) lên số mới: đổi `KIT_TAG`, chạy `so-khoa.cjs --nang` ở kho ấy, gộp hay
  đóng PR #374 và PR #388 của kho ấy — vòng riêng bên đó. Mốc chỉ viết ghi chú nâng.
- Đổi dòng mã cổng hay mã gói — mốc không dựng răng mới và không sửa engine; thấy lỗi engine thì dừng và báo.
- PR đổi vật gộp vào nhánh chính SAU gốc vòng `676728b0b` — vào mốc sau, tiền lệ 3.1.1 (#27).
- Mở vòng sửa kit mới cho năm hạt giống của cửa sổ — luật chiều rộng (b); chỉ ghi chỗ cắt ở Notes.
- Sửa sử cũ: mục CHANGELOG 3.10.0 trở về trước giữ nguyên. Sửa bất kỳ hồ sơ đã ký nào.

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR mốc khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 1 (Cổng Bằng chứng). Cổng Phạm vi đi làn
  V: kho nhận và lệnh cắt đến từ chủ kho (22/12), số 3.11.0 máy quyết theo nếp «minor cho bề mặt mới», chiến dịch ghim lại
  giữ theo luật «một chiến dịch mỗi release» — cả ba ở sổ, cửa phủ quyết mở. Chủ kho dùng cửa ấy 22/12: bỏ chiến dịch ghim
  lại, sau khi máy báo giá đo lại là 6–9 giờ máy chứ không phải một đến hai giờ.
- **Thẻ gắn vào đâu.** Thẻ `v3.11.0` có chú thích, gắn TAY vào commit gộp PR mốc sau khi CI trên chính commit gộp ấy xanh. PR
  mốc gộp bằng commit gộp, không squash, không bật tự gộp. Gắn thẻ là cam kết ra ngoài kho — chỉ sau chữ ký Cổng Bằng chứng.
  Sau thẻ: `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.11.0` (GUIDE §7.2).
- **PR mốc mở sớm:** nhánh đẩy và PR nháp mở cuối S3; PR chỉ chuyển sẵn sàng ở Cổng Bằng chứng. Lượt chấm đọc bộ test từ CI
  (`suites_from_ci`); E2k (bộ test gói Điều phối) chạy tại máy.
- **Chiến dịch ghim lại — CHỦ KHO BỎ khỏi mốc này** (22/12, cửa phủ quyết; hai dòng sổ gate1). Ba lần chạy trước đó đều
  «bị ngắt» ở `efdce645a`, không ghim hồ sơ nào: lần một 104 phút, 11/11 suite xanh và 11 eval đầu xanh, ngắt vì phiên tắt;
  lần hai dưới một phút, máy khởi động nhầm Node 26; lần ba 4 phút, dừng theo lời chủ kho. Các dòng `repin-do` chưa commit của
  ba lần ấy đã gỡ khỏi 36 sổ chạy: đưa chúng vào PR là chạm 36 hồ sơ đã ký. Danh sách giữ lại làm đầu vào cho chiến dịch của
  mốc kế (`chay.sh ghim-lai`) — đo 22/12 bằng `pr-san-sang.mjs --chi-xet` trên mọi hồ sơ đã ký: ở thẻ `v3.10.0` (287 hồ sơ, 1 còn
  mới: `release-3-10-0` — mốc 3.10.0 không ghim lại nên chỉ chính nó mới), ở gốc vòng `676728b0b` (290 hồ sơ, 3 còn mới) và ở
  commit nâng số `0be17a7b5` (290 hồ sơ, 3 còn mới: `co-qua-timebox-nhom-da-xong`, `kich-ban-chuyen-nha`,
  `luot-cham-chi-sinh-khi-vat-doi`). Hai hồ sơ đầu còn mới nhờ chính mặc định `stale_scope: paths` của #165 (kho kit không
  khai khoá ấy): diff của cửa sổ không chạm `paths` của eval nào của chúng. Danh sách = **ba mươi sáu hồ sơ**: hai hồ sơ cửa sổ
  hoá cũ ở commit nâng số (`luat-mau-luot-cham-cua-day`, `va-loi-luot-cham-issue-156`), `release-3-10-0`, và ba mươi ba trong
  ba mươi tư hồ sơ mốc 3.10.0 để lại (`co-qua-timebox-nhom-da-xong` đã còn mới, không ghim). Khi chạy, `release-3-7-0`, `release-3-8-0`, `release-3-9-0` phải ghim ở ba làn RIÊNG nối tiếp, sau mọi hồ sơ khác — làn chỉ ghi ghim ở cuối. Bốn hồ sơ mốc ghim SAU cùng theo
  thứ tự `release-3-7-0`, `release-3-8-0`, `release-3-9-0`, `release-3-10-0` (E7 của mỗi hồ sơ mốc đọc độ mới của danh sách nó
  kể). Không hồ sơ nào trong danh sách có eval máy chạy trình duyệt (eval `ui-check` không chạy ở làn ghim lại). Ca đã biết: hai
  hồ sơ đọc ô CI của đúng commit (`lenh-gop-khong-chan-vi-do-san`, `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh`) chỉ ghim được
  sau khi nhánh đã đẩy và CI chạy; hồ sơ đỏ không vì vật thì dừng và báo chủ kho, không sửa hồ sơ đã ký.
- **Luật chiều rộng (b):** Mốc G là mốc cuối được một kho nhận. Giữa Mốc G và mốc này: #153 (vòng meta duy nhất mà mốc 3.10.0
  đã kể) và ba vòng của cửa sổ này — cả ba có neo ngoài ở onehub-inventory (hồ sơ 18d, issue 156), không phải kit sửa thước
  của kit không neo. Ghi để chủ kho đọc ở Cổng Bằng chứng; mốc không phải vòng meta.
- **onehub-inventory ở nhánh chính** (`d1ddb5d94`, đo 22/12, chỉ đọc): `KIT_TAG: v3.9.0`; khai `repin_retry: 1`,
  `red_on_base: true`, `stale_scope: paths`, `suites_after_evals: true`; KHÔNG khai `cung_luot_khi_vat_khong_doi`,
  `suite_paths`, `suites_from_ci`, `model_carry_cmd`; không khoá nào trong năm khoá khai giá trị tắt; không khai `tin_hieu`.
  CI của kho ấy kéo trọn cây kit theo thẻ (`git fetch … refs/tags/$KIT_TAG`), không chép tay lớp chép CI. PR #374 (nâng
  v3.10.0) và #388 (`duong_nen_doc_lai`, sáu ngưỡng `tro_ly_quyet_dinh`) còn mở — việc của kho ấy.
- **Năm dòng số của luật (c)** — BA vòng trong mẫu số; dòng 1 máy đo (`do-dong-1.md`), dòng 4–5 từ bảng vai trò của
  `usage-report.md` mỗi hồ sơ (vật = baseline + machine + judge + ui · tìm-lỗi = review + refute · tổng hợp = triage +
  capture + synthesize), dòng 2–3 đếm tay từ sổ quyết định và dòng `round-tally`:

  | Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người (trần) · ngoài thiết kế | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
  |---|---|---|---|---|---|
  | `luat-mau-luot-cham-cua-day` (#161, T2) | 0 g 47 · 0 g 30 · 3 | 2 (3) · chưa xác nhận | 2 | 226 964 · 20,9 / 67,6 / 11,5 | 33,6 · 10,6 · 4,2 |
  | `va-loi-luot-cham-issue-156` (#164, T2) | 1 g 53 · 0 g 17 · 2 | 2 (3) · chưa xác nhận | 1 | 153 117 · 23,5 / 63,4 / 13,1 | 5,1 · 4,7 |
  | `luot-cham-chi-sinh-khi-vat-doi` (#165, T3) | 3 g 27 · 0 g 12 · 2 | 5 (4) · chưa xác nhận | 0 | 109 600 · 19,5 / 64,9 / 15,6 | 8,4 · 1,6 |

  Dòng 2 đếm theo lần ngồi: `luat-mau-…` Cổng Đáng + Cổng Phạm vi (máy thông Cổng Bằng chứng); `va-loi-…` Cổng Phạm vi +
  Cổng Bằng chứng (không ô cơ hội); `luot-cham-…` Cổng Đáng, Cổng Phạm vi HAI lần (13:03Z và 13:23Z — trình lại khi nghĩa đổi,
  hạt giống `2026-12-21-hat-giong-trinh-lai-cong-pham-vi-khi-nghia-doi`), Gate 1.5, Cổng Bằng chứng — vượt trần T3 một lượt.
  Dòng 3: `luat-mau-…` lượt 1 BLOCKED vì lệnh vượt giờ dưới tải máy và lượt 2 hạ REJECT vì ca P161 không dựng được thẻ của chính
  hồ sơ; `va-loi-…` lượt 1 cùng ca P161; `luot-cham-…` lượt 1 đỏ CI vì hai ca kiểm của hồ sơ khác so tệp args với bản trước
  vòng — thước, không phải hạ tầng. Ký chưa gộp: 0.
- **Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy, nhánh chính 22/12, chỉ đọc). Trước mốc (khai tường minh):
  `repin_retry` 2/3 (Inventory, crm) · `red_on_base` 2/3 (Inventory; crm bằng tên cũ `do_san_tren_nen`) · `stale_scope: paths`
  2/3 (Inventory, crm) · `suites_after_evals` 1/3 (Inventory) · `cung_luot_khi_vat_khong_doi` 0/3. Sau khi kho nhận thẻ mới,
  mặc định bật cả năm ở mọi kho không khai tắt — không kho nào khai tắt hôm nay. Thẻ kit đang ghim: Inventory `v3.9.0` · Quỹ
  hàng `v3.0.0` · crm không có biến `KIT_TAG` trên CI.
- **Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1` — đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
  --root .` (22/12). N không tăng so với mốc 3.10.0 (cũng 0 / 1) nên dòng vô hiệu — cấm đọc thành «0 sự cố».
- **Chỗ cắt cho cửa sổ kế** (luật chiều rộng (c)): không mở vòng sửa kit mới cho tới khi onehub-inventory đã cài mốc này. Ứng
  viên — chủ kho gọi tên — là năm hạt giống của cửa sổ.
- Ngoài-1 (máy định tuyến 2026-12-22, đề xuất S4 known-limits): Người cắt mốc sau làm theo lời dặn trong ghi chú phát hành sẽ nhận danh sách rỗng kèm báo đỏ gọi tên nhầm các hồ sơ cũ, vì lời dặn đó không đọc được đợt mới. — `_acceptance/release-3-11-0/chay.sh`
- Ngoài-2 (máy định tuyến 2026-12-22, đề xuất S4 known-limits): Một vài đoạn trong ghi chú phát hành 3.11.0 không được lượt nghiệm thu đối chiếu với nguồn, nên câu sai ở đó có thể lọt tới kho nhận bản mới; đã từng có một câu sai lọt qua như vậy và đã được sửa tay. — `_acceptance/release-3-11-0/evals.yaml`
- Ngoài-3 (máy định tuyến 2026-12-22, đề xuất S4 known-limits): Bằng chứng cho việc các gói mang cùng số phiên bản chỉ ghi rằng cả nhóm kiểm đã đạt, không cho thấy riêng phép kiểm số phiên bản đã thực sự chạy. — `_acceptance/release-3-11-0/evals.yaml`
- Ngoài-4 (máy định tuyến 2026-12-22, đề xuất S4 known-limits): Phần ghi chú phát hành về điều kiện tin cậy không được bước kiểm nào đối chiếu, nên một câu sai ở đó vẫn có thể lọt tới người đọc dù mọi kiểm tra đều báo đạt. — `_acceptance/release-3-11-0/evals.yaml`
- Ngoài-5 (máy định tuyến 2026-12-22, đề xuất S4 known-limits): Kết quả đạt của bước kiểm số phiên bản không tự chứng tỏ bài kiểm đó đã thật sự chạy; nếu nó bị bỏ qua thì một số phiên bản lệch giữa các gói có thể không bị phát hiện. — `_acceptance/release-3-11-0/evals.yaml`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-22:
  - Ngoài-1: Người cắt mốc sau làm theo lời dặn trong ghi chú phát hành sẽ nhận danh sách rỗng kèm báo đỏ gọi tên nhầm các hồ sơ cũ, vì lời dặn đó không đọc được đợt mới.
  - Ngoài-2: Một vài đoạn trong ghi chú phát hành 3.11.0 không được lượt nghiệm thu đối chiếu với nguồn, nên câu sai ở đó có thể lọt tới kho nhận bản mới; đã từng có một câu sai lọt qua như vậy và đã được sửa tay.
  - Ngoài-3: Bằng chứng cho việc các gói mang cùng số phiên bản chỉ ghi rằng cả nhóm kiểm đã đạt, không cho thấy riêng phép kiểm số phiên bản đã thực sự chạy.
  - Ngoài-4: Phần ghi chú phát hành về điều kiện tin cậy không được bước kiểm nào đối chiếu, nên một câu sai ở đó vẫn có thể lọt tới người đọc dù mọi kiểm tra đều báo đạt.
  - Ngoài-5: Kết quả đạt của bước kiểm số phiên bản không tự chứng tỏ bài kiểm đó đã thật sự chạy; nếu nó bị bỏ qua thì một số phiên bản lệch giữa các gói có thể không bị phát hiện.
