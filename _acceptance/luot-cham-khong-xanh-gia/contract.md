---
schema_version: 1
feature: Lượt chấm không xanh giả khi mang kết quả cũ sang — lỗi trong hợp đồng của lần bị chặn không rơi ở lần thử lại, và eval có lệnh đã đổi hay kết quả không chắc thì chạy lại
slug: luot-cham-khong-xanh-gia
owner: phanlemanh@gmail.com
risk_tier: T3
surfaces: [cli, docs]
status: implemented
design_doc: _acceptance/luot-cham-khong-xanh-gia/design.md
approved_by: Mạnh
approved_at: 2026-12-21
---

# Acceptance Contract: luot-cham-khong-xanh-gia

## Context

Gốc: onehub-inventory/_acceptance/nhan-can-va-doi-nguoi-giu

Vòng kit 1 — chủ kho gọi tên ngày 20/12/2026 («Mở phiên mới thực hiện """vòng kit 1"""»). Sáu mục lấy từ issue 156 (mục
1, 3, 4, 5) và issue 138 (mục 5) của kho này, gặp trong đợt studio 20/12 của onehub-inventory trên kit 3.10.0. Năm mục
đã tái hiện trên nhãn v3.10.0 trước khi viết hợp đồng; mục thứ sáu là một giới hạn đã khai nay chạm ngưỡng. Bảng tái
hiện, các ngả đã cân và phép «cân trên mọi kho» ở design doc (frontmatter).

**Rút gọn 21/12/2026, sau khi PR 164 vào `main`.** Hồ sơ `va-loi-luot-cham-issue-156` (chủ kho ký cùng ngày) đã sửa bốn
trong sáu mục ấy: đường nền, mang eval ở lần thử lại, đổi mốc, `ref` của eval giao diện cùng tệp chạy lạc. Hợp đồng này
chỉ giữ phần còn hở, đo ngày 21/12 trên `main` tại `b51865e5a`. «Bản trước vòng» trong các tiêu chí là `main` tại commit ấy.

Hạng T3 do máy khai cao hơn mức cấu hình suy ra (T2): vòng đổi thành phần của đường phán quyết.

«Lần chấm» = một lần chạy của lượt chấm, nhận bằng `ts` của dòng `round-tally`. «Bị chặn vì hạ tầng» = phán quyết
`BLOCKED` mà mọi mục chặn mang nhãn hạ tầng, đúng ca `s4-args` cho «thử lại cùng lượt». Mang eval ở lần thử lại cần
`--carry-anchor` với sha của lần bị chặn, theo hồ sơ `va-loi-luot-cham-issue-156`. «Dòng gốc» của một eval = dòng
sổ của lượt eval ấy thật sự chạy (dòng mang sang trỏ về nó). «Mục trong hợp đồng» = finding đã gắn vào một AC và đã qua
bác bỏ đối kháng.

Source input: prompt (đề bài của vòng) · https://github.com/phanlemanh/delivery-loop/issues/156 ·
https://github.com/phanlemanh/delivery-loop/issues/138

## Criteria

- **AC-3:** Given một eval xanh ở lần chấm bị chặn vì hạ tầng nhưng kết quả ấy không chắc — (a) eval chạy nhiều lượt và
  chỉ đạt một phần (vd 4/5), hay (b) lần chấm ấy mang nhãn «cây đổi trong lượt chấm» —, When sinh tham số cho lần thử lại
  với `--carry-anchor` là sha của lần ấy, Then eval không được mang, lệnh của nó được gọi ở lần thử lại, và `s4-args` in lý
  do; các eval xanh trọn của một lần chấm sạch vẫn được mang. Trên bản trước vòng cả (a) lẫn (b) đều được mang.
- **AC-4:** Given một eval xanh có tệp khớp `paths` đã đổi mà phép so tệp của bản trước vòng không thấy — (a) tệp sửa hay
  tạo mới nhưng chưa commit, hay (b) tệp có tên chứa dấu tiếng Việt, đã commit —, When sinh tham số với `--carry-anchor`,
  Then eval không được mang và lý do nêu đúng tên tệp; tệp chưa commit nằm ngoài `paths` của eval, hay là một trong hai tệp
  lượt chấm tự ghi (`run-log.jsonl`, `evidence-report.md` của hồ sơ), thì eval vẫn được mang. Trên bản trước vòng cả (a)
  lẫn (b) đều được mang.
- **AC-6:** Given lần chấm vừa xong, bị chặn vì hạ tầng và có mục trong hợp đồng mức vừa hoặc thấp, When thử lại cùng
  lượt mà làn tìm lỗi không thấy lại mục ấy, Then mục có mặt ở lần thử lại với AC và mức của nó: phán quyết là «chờ người quyết»
  (`PENDING-JUDGMENT`), không phải `PASS`; bản findings liệt nó dưới «Trong hợp đồng»; sổ có dòng `finding` mang
  `inContract: true` và lượt gốc; mục không bị phân loại hay bác bỏ lại. Làn tìm lỗi thấy lại đúng mục ấy thì vẫn chỉ
  một mục. Lượt sửa sau `REJECT` không mang mục trong hợp đồng nào của lượt trước, như trước vòng.
- **AC-9:** Given ba kho mẫu ngoài các sự cố ở trên — (a) lượt 1 chấm lần đầu, (b) lượt 2 sau `REJECT` với
  `--carry-anchor` là commit của lượt 1, (c) sổ đời cũ không có dòng `round-tally` và có dòng eval thiếu `sha` —, When
  sinh tham số bằng bản sau vòng và bản trước vòng, Then hai bản cho cùng `round`, cùng `evals`, cùng danh sách mang
  sang (eval, mục, khoá bộ test); ở (a)(b) lượt chấm trên hai bản cho cùng phán quyết và cùng các dòng eval trong sổ; và
  mọi ca kiểm của hồ sơ `va-loi-luot-cham-issue-156` vẫn xanh.
- **AC-10:** Given một eval trỏ lệnh qua khoá cấu hình (`cmd: config:<khoá>`) đã xanh ở lượt gốc và không tệp nào trong
  `paths` của nó đổi, When khoá ấy trong `_acceptance/config.yaml` nay giải ra một lệnh khác với lệnh dòng sổ lượt gốc
  ghi, rồi sinh tham số cho (a) lần thử lại lượt 1, (b) lần thử lại ở lượt sau hay (c) một lượt thường với
  `--carry-anchor`, Then eval không được mang sang, lượt chấm gọi lệnh mới của nó, và `s4-args` in lý do nêu lệnh đã đổi
  so với lượt gốc. Cấu hình đổi ở chỗ khác mà lệnh của eval giữ nguyên thì eval vẫn được mang, như trước vòng. Dòng sổ
  lượt gốc không ghi lệnh thì eval chạy lại, kèm lý do.
- **AC-11:** Given lần chấm bị chặn vì hạ tầng, bước phân loại của nó trả thiếu mục, và một mục đã được gắn vào một AC ở
  mức nặng, đã qua bác bỏ, When thử lại cùng lượt mà làn tìm lỗi không thấy lại mục ấy, Then mục có mặt ở lần thử lại
  với AC và mức nặng của nó, và phán quyết là `REJECT` (máy sửa rồi chấm lượt kế, không gọi người), không phải `PASS`.
  Mục nặng chưa qua bác bỏ thì không được mang và không kéo phán quyết; lượt sửa sau `REJECT` không mang mục nặng của
  lượt trước, như trước vòng.

## Coverage

Bỏ coverage-scan — phạm vi do chủ kho gọi tên (dòng `descope` trong sổ), nay thu về phần `main` còn hở. Mã tiêu chí giữ
nguyên số cũ để dòng sổ và phát hiện của hai lượt chấm trước vẫn trỏ đúng; AC-1, AC-2, AC-5, AC-7, AC-8 đã rút.

- Trục «điều làm màu xanh cũ hết đúng»: tệp đổi mà phép so không thấy | lệnh đổi trong cấu hình | kết quả không ổn định |
  lần chấm có cây đổi [thước CE: các phép kiểm của `plan()` trong `carry-plan.mjs`] — AC-4, AC-10, AC-3. Tệp đổi đã
  commit và định nghĩa đổi: `main` đã lo.
- Trục mức của mục trong hợp đồng: nặng | vừa | thấp [thước CE: ba mức của bộ chấm] — AC-11, AC-6.
- Trục lượt: lượt 1 thử lại | lượt ≥ 2 thử lại | lượt sửa sau REJECT | thử lại vì cây đổi [thước CE: bốn nhánh của khối
  `THU-LAI-CUNG-ROUND` trong `s4-args.mjs`] — AC-3, AC-6, AC-9, AC-10, AC-11.
- Trục chiều đo: đỏ (bản trước vòng tái hiện lỗi) | im (kho không dính sự cố ra như cũ) [thước CE: luật «răng cả hai
  chiều» của `CLAUDE.md`] — đỏ ở AC-3, 4, 6, 10, 11; im ở AC-9 và các vế «vẫn được mang», «như trước vòng».

## Out of scope

- Điều hồ sơ `va-loi-luot-cham-issue-156` đã làm: cách dựng `node_modules` của đường nền, mang eval và bộ test ở lần thử
  lại, tệp đổi từ commit gốc, `ref` của eval giao diện, tệp chạy lạc. Bản của `main` thắng ở mọi chỗ hai bên cùng sửa.
- Tự mang eval ở lần thử lại lượt 1 khi không khai `--carry-anchor` (hồ sơ kia đã chốt: không khai thì chạy lại hết).
- Issue 156 mục 2, 6, 7, 8; issue 157, 65, 158, 11, 95; mọi mục của gói `dispatch`.
- Cắt mốc phát hành, nâng số phiên bản, ghim lại hồ sơ cũ.
- Sửa bộ thông máy (`khong-can-nguoi.mjs`), lưới trước-gộp (`pre-merge-check.sh`) hay bộ đọc L2 (`evidence-core.cjs`).
- Mang mục trong hợp đồng ở lượt sửa sau REJECT; đổi cách xếp mức nặng/vừa/thấp.

## Notes

- **Hỏi-1 (sổ S1) — vế «cây đổi trong lượt chấm» của AC-3 làm luôn ở vòng này, hay để ở hạt giống?** Ngày 21/12, ở Cổng Bằng chứng
  của hồ sơ `va-loi-luot-cham-issue-156`, chủ kho đã chọn ghi nó thành hạt giống
  (`docs/plans/2026-12-21-hat-giong-carry-bo-lan-cham-cay-doi.md`), mở khi có một lượt thật hoặc khi chủ kho gọi tên.
  Khuyến nghị: làm luôn — luật và ca kiểm đã có sẵn trên nhánh này, cùng tệp đang sửa. Lối khác: giữ hạt giống — AC-3 bỏ
  vế (b), lỗ ấy còn trên `main` tới khi có ca thật.
- Hai câu hỏi của bản trước (gọi tên tệp lạ, sao `node_modules` ở mọi kho) hết hiệu lực: `main` đã có cách làm riêng.
- AC-6, AC-10, AC-11 giữ nguyên chữ đã duyệt 21/12. AC-3, AC-4, AC-9 viết lại trên nền `main` mới.
- Hai lượt chấm đã dùng đo bản cũ của vòng. Lượt kế là lượt 3, lượt cuối, chấm trên cây đã gộp `main`.
- Phản biện context sạch (`gap-probe.md`) chạy trên bản đầu; không chạy lại cho bản rút gọn, vì mọi tiêu chí còn lại đều
  là lỗi đã tái hiện được bằng mã thật trên `main` tại `b51865e5a`.
- **Giới hạn đã khai, mỗi dòng một ngưỡng:**
  1. Mục mà bước phân loại của lần bị chặn bỏ sót (chưa gắn trong hay ngoài hợp đồng) không được mang sang lần thử lại;
     làn tìm lỗi phải tự thấy lại. Ngưỡng: ≥ 1 lần thử lại ra `PASS` mà lần bị chặn liền trước có dòng `finding` mang
     `unclassified: true`.
  2. Phép so lệnh chỉ so chữ của lệnh. Nội dung tệp lệnh gọi mà eval không khai trong `paths`, và khoá
     `feature_loop.eval_blank_env`, đổi thì eval vẫn được mang. Ngưỡng: ≥ 1 lượt xanh giả vì một trong hai được báo.
- Vòng này đóng giới hạn «Ngoài-3» của hồ sơ `muc-trong-hop-dong-chan-pass` (mục vừa/thấp trong hợp đồng rơi ở lần chạy
  lại).
- Bảng dự báo năm dòng số và điều kiện tin cậy: design doc, mục «Rút gọn 21/12».
