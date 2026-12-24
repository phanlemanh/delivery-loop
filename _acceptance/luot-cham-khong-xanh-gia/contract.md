---
schema_version: 1
feature: Lượt chấm không xanh giả khi chấm lại — lỗi trong hợp đồng đã tìm ra không rơi ở lần chấm lại cùng lượt, và kết quả không còn chắc thì chạy lại
slug: luot-cham-khong-xanh-gia
owner: phanlemanh@gmail.com
risk_tier: T3
surfaces: [cli, docs]
status: signed-off
approved_by: Mạnh
approved_at: 2026-12-22
design_doc: _acceptance/luot-cham-khong-xanh-gia/design.md
---

# Acceptance Contract: luot-cham-khong-xanh-gia

## Context

Gốc: onehub-inventory/_acceptance/nhan-can-va-doi-nguoi-giu

Vòng kit 1 — chủ kho gọi tên ngày 20/12/2026 («Mở phiên mới thực hiện """vòng kit 1"""»), từ issue 156 và issue 138 của
kho này, gặp trong đợt studio 20/12 của onehub-inventory.

**Thu về 22/12/2026, sau mốc 3.11.0.** Chủ kho chọn «Thu về, kèm lỗ mới»: PR 160 chỉ giữ phần `main` chưa có, thêm một lỗ
mới do đường «chấm lại cùng lượt khi vật không đổi» của 3.11.0 mở ra. Mọi lỗ dưới đây đo ngày 22/12 trên `main` tại
`cf27e6075` (thẻ v3.11.0); «bản trước vòng» trong các tiêu chí là commit ấy.

Hạng T3 do máy khai cao hơn mức cấu hình suy ra (T2): vòng đổi thành phần của đường phán quyết.

«Lần chấm» = một lần chạy của lượt chấm, nhận bằng `ts` của dòng `round-tally`. «Chấm lại cùng lượt» = lần chấm mà
`s4-args` giữ nguyên số lượt; 3.11.0 có ba lối: lần trước bị chặn vì hạ tầng (`BLOCKED`) · lần trước mang nhãn «cây đổi trong
lượt chấm» · lần trước `REJECT` không có mục trong hợp đồng mức nặng và từ đó không tệp lớp `vat` nào đổi. Mốc mang sang do
`s4-args` tự tính. «Dòng gốc» của một eval = dòng sổ của lượt eval ấy thật sự chạy. «Mục trong hợp đồng» = finding đã gắn
vào một AC và đã qua bác bỏ đối kháng.

Source input: prompt (đề bài của vòng) · https://github.com/phanlemanh/delivery-loop/issues/156 ·
https://github.com/phanlemanh/delivery-loop/issues/138

## Criteria

- **AC-3:** Given một eval chạy nhiều lượt chỉ đạt một phần (vd 4/5) ở lần chấm trước, When chấm lại cùng lượt — (a) sau
  lần bị chặn vì hạ tầng, hay (b) sau lần `REJECT` mà chỉ thước đổi —, Then eval không được mang, lệnh của nó được gọi ở lần
  chấm lại, và `s4-args` in lý do nêu «4/5»; cùng luật khi eval khai `carry_inputs`, và khi lần đạt 4/5 là dòng gốc ở một lượt
  trước. Eval đạt trọn (5/5) thì vẫn được mang. Trên bản trước vòng cả (a) lẫn (b) mang eval 4/5.
- **AC-4:** Given một eval xanh có tệp khớp `paths` đã đổi mà phép so tệp của bản trước vòng không thấy — (a) tệp sửa hay
  tạo mới nhưng chưa commit, (b) tệp có tên chứa dấu tiếng Việt, đã commit, hay (c) tệp đổi tên rồi khai `git add -N` —, When
  sinh tham số có mang sang, Then eval không được mang và lý do nêu đúng tên tệp; tệp chưa commit nằm ngoài `paths` của
  eval, hay là một trong hai tệp lượt chấm tự ghi (`run-log.jsonl`, `evidence-report.md` của hồ sơ), thì eval vẫn được
  mang. Trên bản trước vòng cả (a), (b) lẫn (c) đều được mang.
- **AC-6:** Given lần chấm vừa xong, bị chặn vì hạ tầng và có mục trong hợp đồng mức vừa hoặc thấp, When thử lại cùng
  lượt mà làn tìm lỗi không thấy lại mục ấy, Then mục có mặt ở lần thử lại với AC và mức của nó: phán quyết là «chờ người quyết»
  (`PENDING-JUDGMENT`), không phải `PASS`; bản findings liệt nó dưới «Trong hợp đồng»; sổ có dòng `finding` mang
  `inContract: true` và lượt gốc; mục không bị phân loại hay bác bỏ lại. Làn tìm lỗi thấy lại đúng mục ấy thì vẫn chỉ
  một mục. Lượt sửa sau `REJECT` không mang mục trong hợp đồng nào của lượt trước, như trước vòng.
- **AC-9:** Given năm kho mẫu ngoài các sự cố ở đây — (a) lượt 1 chấm lần đầu, (b) lượt 2 sau `REJECT` vì mục nặng, bộ test
  đã xanh ở lượt 1, (c) lượt 2 sau `REJECT` vì eval đỏ, nên theo mặc định `suites_after_evals` của 3.11.0 bộ test không chạy
  ở lượt 1, (d) lượt 2 mang nhãn cây đổi, không có mục, (e) sổ đời cũ không có dòng `round-tally` và có dòng eval thiếu
  `sha` —, When sinh tham số bằng bản sau vòng và bản trước vòng, Then hai bản cho cùng `round`, cùng `evals`, cùng danh
  sách mang sang (eval, mục, khoá bộ test); ở (a)–(d) lượt chấm trên hai bản cho cùng phán quyết và cùng các dòng eval trong
  sổ; ở (d) eval mang từ lượt 1 sạch, đúng AC-2 đã ký của hồ sơ `luot-cham-chi-sinh-khi-vat-doi`; và mọi ca kiểm của hồ sơ ấy
  cùng hồ sơ `va-loi-luot-cham-issue-156` vẫn xanh.
- **AC-10:** Given một eval xanh trỏ lệnh qua khoá cấu hình mà bộ đọc của phép so lệnh ở bản trước vòng đọc sai lệnh — (a)
  `cmd` viết dạng khối (`>-` hay `|`), hay (b) thân một khối chữ của eval có dòng bắt đầu bằng «cmd:» —, When khoá ấy trong
  `_acceptance/config.yaml` nay giải ra lệnh khác rồi sinh tham số có mang sang, Then eval không được mang, `s4-args` in
  `lệnh đã đổi (<khoá>)`, và lượt chấm gọi lệnh mới. Cấu hình đổi ở khoá khác thì eval vẫn được mang. Trên bản trước vòng
  cả (a) lẫn (b) đều được mang.
- **AC-11:** Given lần chấm bị chặn vì hạ tầng, bước phân loại của nó trả thiếu mục, và một mục đã được gắn vào một AC ở
  mức nặng, đã qua bác bỏ, When thử lại cùng lượt mà làn tìm lỗi không thấy lại mục ấy, Then mục có mặt ở lần thử lại
  với AC và mức nặng của nó, và phán quyết là `REJECT` (máy sửa rồi chấm lượt kế, không gọi người), không phải `PASS`.
  Mục nặng chưa qua bác bỏ thì không được mang và không kéo phán quyết; lượt sửa sau `REJECT` không mang mục nặng của
  lượt trước, như trước vòng.
- **AC-12:** Given lần thử lại cùng lượt sau lần bị chặn vì hạ tầng, có mục trong hợp đồng mang sang từ lần ấy, và bước
  phân loại của lần thử lại trả thiếu một mục, When làn tìm lỗi của lần thử lại thấy thêm một mục mới mà bước phân loại
  đã gắn vào một AC và đã qua bác bỏ, Then khối «Trong hợp đồng» của bản findings liệt cả mục mang sang lẫn mục mới, mỗi
  mục đúng một lần, kèm AC và mức của nó; mục bị bỏ sót không vào khối ấy; phán quyết giữ luật hiện có (bước phân loại
  trả thiếu thì mục mới không kéo phán quyết, mục mang sang vẫn kéo). Bước phân loại trả đủ thì mục mới kéo phán quyết
  như trước vòng. Trên bản trước vòng mục
  mang sang rơi khỏi khối.
- **AC-13:** Given lần chấm không bị chặn — ra `REJECT` vì một mục trong hợp đồng mức nặng, hay `PENDING-JUDGMENT` vì
  một mục mức vừa — và mang nhãn «cây đổi trong lượt chấm», When chấm lại cùng lượt mà làn tìm lỗi không thấy lại mục
  ấy, Then mục có mặt ở lần chấm lại với AC và mức của nó, sổ có dòng `finding` mang `inContract: true` và lượt gốc, mục
  không bị phân loại hay bác bỏ lại, và phán quyết như lần trước, không phải `PASS`. Lần chấm không có nhãn thì lượt kế
  không mang mục trong hợp đồng, như trước vòng. Trên bản trước vòng mục rơi và lần chấm lại ra `PASS`.
- **AC-14:** Given lần chấm ra `REJECT` có mục trong hợp đồng mức vừa hoặc thấp và không có mục nặng, When chỉ thước đổi rồi
  chấm lại cùng lượt mà làn tìm lỗi không thấy lại mục ấy, Then mục còn đó với AC và mức của nó: phán quyết là «chờ người
  quyết» (`PENDING-JUDGMENT`), không phải `PASS`; bản findings liệt nó dưới «Trong hợp đồng»; sổ có dòng `finding` mang
  `inContract: true` và lượt gốc; mục không bị phân loại hay bác bỏ lại; làn tìm lỗi thấy lại đúng mục ấy thì vẫn chỉ một
  mục, và lần chấm lại lại bị chặn rồi thử lại thì mục đi hết chuỗi. Chấm lại cùng lượt mà lần trước không có mục nào thì tham số bằng bản trước vòng: eval xanh vẫn được mang, chỉ eval đỏ
  chạy lại, và phán quyết ra `PASS` khi eval ấy xanh. Mục chưa qua bác bỏ thì không được mang; vật đổi thì sang lượt kế, không
  mang mục trong hợp đồng, như trước vòng. Trên bản trước vòng mục mất và lần chấm lại ra `PASS`.

## Coverage

Bỏ coverage-scan — phạm vi do chủ kho gọi tên (dòng `descope` trong sổ), nay thu về phần `main` còn hở. Mã tiêu chí giữ
nguyên số cũ để dòng sổ và phát hiện của các lượt chấm trước vẫn trỏ đúng; AC-1, AC-2, AC-5, AC-7, AC-8 đã rút.

- Trục «lối chấm lại cùng lượt»: bị chặn vì hạ tầng | nhãn cây đổi | vật không đổi [thước CE: ba nhánh của khối
  `THU-LAI-CUNG-ROUND` trong `s4-args.mjs` giữ nguyên số lượt] — AC-6 và AC-11 | AC-13 | AC-14.
- Trục mức của mục trong hợp đồng: nặng | vừa | thấp [thước CE: ba mức của bộ chấm] — AC-11 và AC-13 | AC-6, AC-13 và AC-14 |
  AC-6 và AC-14. Lối «vật không đổi» không nhận mục nặng (luật 3.11.0: có mục nặng thì sang lượt kế).
- Trục «điều làm màu xanh cũ hết đúng» mà `main` chưa thấy: tệp đổi | lệnh đổi | kết quả đạt không trọn [thước CE: các phép
  kiểm của `plan()` trong `carry-plan.mjs`] — AC-4 | AC-10 | AC-3. Lần chấm cây đổi: `main` đã lo.
- Trục bước phân loại của lần chấm lại: trả đủ | trả thiếu [thước CE: cờ `triageFailed` của bộ chấm] — AC-6 | AC-11, AC-12.
- Trục chiều đo: đỏ (v3.11.0 tái hiện lỗi) | im (kho không dính sự cố ra như cũ) [thước CE: luật «răng cả hai chiều» của
  `CLAUDE.md`] — đỏ ở AC-3, 4, 6, 10, 11, 12, 13, 14; im ở AC-9 và các vế «vẫn được mang», «như trước vòng».

## Out of scope

- Điều `main` đã làm ở 3.11.0: nguồn mang sang bỏ lần chấm cây đổi, mốc tự tính, so lệnh `config:` viết một dòng, thư mục
  trần trong `paths`, thước của hồ sơ đổi, chấm lại cùng lượt khi vật không đổi. Bản của `main` thắng ở mọi chỗ hai bên cùng
  sửa; AC-2 và AC-6 đã ký của hồ sơ `luot-cham-chi-sinh-khi-vat-doi` giữ nguyên.
- Đổi điều kiện chấm lại cùng lượt, hay mang mục trong hợp đồng sang lượt kế; đổi cách xếp mức nặng/vừa/thấp.
- Sửa hai giới hạn 3 và 4 ở Notes (`carry_inputs` ở lần chấm cây đổi, tệp sửa dở lúc chấm rồi trả lại) — chỉ khai.
- Mục khác của hai issue; mọi mục của gói `dispatch`.
- Cắt mốc phát hành, nâng số phiên bản, ghim lại hồ sơ cũ.
- Sửa bộ thông máy (`khong-can-nguoi.mjs`), lưới trước-gộp (`pre-merge-check.sh`) hay bộ đọc L2 (`evidence-core.cjs`).

## Notes

- **Đã rút ở lần thu này, vì `main` 3.11.0 đã có:** vế «lần chấm có nhãn cây đổi» của AC-3 (eval, `carry_inputs`, bộ test) ·
  vế «lệnh `config:` viết một dòng đổi» của AC-10 ở cả ba đường mang sang · vế «dòng sổ lượt gốc không ghi lệnh thì chạy lại»
  của AC-10 (`main` so hai bản cấu hình, không đọc lệnh trong sổ). Thêm: AC-14; AC-3 vế (b); AC-4 vế (c) trước nằm ở ca kiểm;
  AC-9 viết lại theo mặc định mới của `suites_after_evals`.
- **Trạng thái vật lúc trình:** mã trên nhánh đã làm AC-3, 4, 6, 9, 10, 11, 12, 13 và xanh trên bản đã gộp `main`. AC-14 mới có ca
  đỏ (XG-14), chưa có mã; bản thử trong một bản sao tạm đổi một điều kiện ở `carry-plan.mjs` thì ca xanh, các ca khác giữ
  màu. Bốn lượt chấm trước đều đo mã trước 3.11.0 nên là lịch sử, không dùng để ký.
- **Dự kiến chấm:** một lượt (lượt 5). Ra `REJECT` thì sửa và chấm thêm một lượt nữa là hết; quá đó máy dừng và trình lại.
- **Giới hạn đã khai, mỗi dòng một ngưỡng:**
  1. Mục mà bước phân loại của lần trước bỏ sót (chưa gắn trong hay ngoài hợp đồng) không được mang sang lần chấm lại; làn
     tìm lỗi phải tự thấy lại. Ngưỡng: ≥ 1 lần chấm lại ra `PASS` mà lần liền trước có dòng `finding` mang
     `unclassified: true`.
  2. Phép so lệnh chỉ so chữ của lệnh. Nội dung tệp lệnh gọi mà eval không khai trong `paths`, và khoá
     `feature_loop.eval_blank_env`, đổi thì eval vẫn được mang. Ngưỡng: ≥ 1 lượt xanh giả vì một trong hai được báo.
  3. Eval khai `carry_inputs` vẫn lấy được kết quả của lần chấm có nhãn cây đổi. Máy tự quyết để lại: 0/5 kho dùng khoá này, và
     PR 165 đã để ngoài phạm vi. Ngưỡng: ≥ 1 kho khai `carry_inputs`.
  4. Tệp sửa dở lúc chấm rồi trả lại, gồm cả cấu hình: eval đã chạy trên bản dở vẫn được mang như đã chạy trên bản đúng, vì
     phép so chỉ nhìn commit gốc và cây hôm nay. Máy tự quyết để lại; chưa đo được độ hiếm vì sổ không ghi cây lúc chấm có
     sạch không. Ngưỡng: ≥ 1 lượt chấm chạy khi cây còn tệp dở khớp `paths` hay cấu hình chưa commit, rồi có lần chấm lại mang
     eval.
  5. Sang lượt kế thì mục trong hợp đồng không được mang, kể cả khi vật không đổi — bị chặn hai lần liền, `REJECT` đã chấm lại một
     lần, hay kho tắt `cung_luot_khi_vat_khong_doi`. Làn tìm lỗi không thấy lại thì lượt kế ra `PASS`. Có từ trước vòng; luật
     «lượt kế không mang» đã duyệt từ đầu vòng. Ngưỡng: ≥ 1 lượt kế ra `PASS` mà vật không đổi và lượt trước có mục trong hợp
     đồng.
  6. Mục đã được sửa trước lần chấm lại vẫn được giữ: mức nặng (AC-11, AC-13) vẫn kéo `REJECT`, mức vừa/thấp vẫn chờ người. Sai
     về phía chấm thêm hoặc hỏi thêm, không về phía xanh giả. Ngưỡng: ≥ 2 lần một mục đã sửa kéo thêm một lượt chấm hay một câu
     hỏi.
  7. `--no-carry` bỏ mọi thứ mang sang, kể cả mục trong hợp đồng; làn tìm lỗi không thấy lại thì ra `PASS`. Cờ do người gõ, SKILL đã
     nói rõ. Ngưỡng: ≥ 1 lần cờ ấy được gõ ở lần chấm lại và ra `PASS` khi lần trước có mục trong hợp đồng.
- Bảng dự báo năm dòng số và điều kiện tin cậy: design doc, mục «Thu về 22/12».
- Known limits — chọn ở Cổng Bằng chứng 2026-12-23:
  - AC-6 (hai mục trong hợp đồng, cùng một lỗi): khi chấm lại mà máy thấy lại một lỗi cũ ở mức nặng hơn, rồi xếp bản mới ra ngoài
    hợp đồng hoặc chưa bác bỏ được nó, lỗi ấy hiện hai lần với hai mức trong sổ và bảng điều kiện. Phán quyết vẫn là chờ người,
    không báo xanh giả. Ngưỡng: ≥ 1 người ký hỏi lại vì một lỗi hiện hai lần.
  - Lỗi nặng trong hợp đồng vẫn có thể rơi khi sang lượt kế mà giữa hai lượt chỉ phép đo đổi, và làn tìm lỗi không tự thấy lại. Ca này
    thuộc giới hạn 5 ở trên; chủ kho chọn làm việc riêng ngày 22/12 (hạt giống, mục 6).
  - Ngoài-1: Bộ kiểm chỉ đếm tên lỗi trong bảng điều kiện, chưa so mức; sau này bảng lệch mức với sổ thì bộ kiểm không báo.
  - Ngoài-2: Chưa ca nào canh việc một lỗi bị đưa hai lần vào danh sách phải sửa khi bước phân loại chạy đủ.
  - Ngoài-4: E6 chạy bộ dựng thẻ thật mà không khai tệp ấy, nên sửa thẻ rồi chấm lại đúng hồ sơ này thì E6 có thể giữ màu xanh cũ.
  - Ngoài-5: Hai gói lệch phiên bản có thể làm bước tính mang sang dừng vì thiếu một thứ nó không dùng; cập nhật gói là gỡ được.
  - Ngoài-8: E12 không khai hai tệp nó chạy thật, nên hai tệp ấy đổi thì E12 có thể giữ màu xanh cũ.
  - Ngoài-10: Phép kiểm chạy lại ca của hai hồ sơ đã ký vẫn xanh khi phần lớn ca ở đó bị xoá.
  - Ngoài-11: E14 vẫn xanh khi ca ma trận chính của nó bị đổi tên hay mất.
  - Ngoài-12: Khi bước phân loại trả thiếu, câu «còn N mục chưa định đoạt» có thể ghi ít hơn số mục trong danh sách; danh sách vẫn đủ.
  - Ngoài-13: Cùng lỗi lệch số với Ngoài-12, do làn tìm lỗi khác thấy.
  - Ngoài-14: Chiều đỏ của ca XG-12 trên bản trước vòng không có đối chứng dương, nên có thể đỏ vì lý do khác.
  - Ngoài-15: Ca XG-13 đếm «không gọi lại» bằng 0 mà không chứng rằng bộ lọc thấy được lời gọi; đổi nhãn lời gọi thì ca vẫn xanh.
  - Ngoài-18: E3, E4, E10 không khai bộ chấm trong danh sách tệp, nên sửa bộ chấm rồi chấm lại thì chúng có thể giữ màu xanh cũ.
  - Ngoài-19: Hai hình của Cổng Phạm vi còn vẽ hành vi đã rút khỏi hợp đồng; chữ hợp đồng mới là bản đúng.
  - Ngoài-21: Lỗi mức vừa rơi khi chấm lại vì cây đổi, máy ghi từ lượt 3; AC-13 đã sửa, giữ dòng này để khớp thẻ đã ký.
  - Ngoài-22: Hàng còn thiếu của ca XG-6 cho đúng ca Ngoài-21, máy ghi từ lượt 3; ca XG-13 nay đo hàng ấy.
  - Ngoài-23: Lệnh chạy ca của hồ sơ vẫn xanh khi ca ma trận chính của một tiêu chí biến mất.
  - Ngoài-24: Dòng «cây đổi» trong bài kiểm gõ tay, nên khuôn ghi thật đổi thì bài kiểm vẫn xanh.
  - Ngoài-25: Phép đo «bước phân loại hỏng không làm mất mục mang sang» viết cho dạng hỏng trọn; dạng trả thiếu chỉ được đo ở ca khác.
  - Ngoài-26: Hàng sổ đời cũ của ca XG-9 không ghim lý do, nên có thể xanh vì lý do khác.
  - Ngoài-27: Phép so lệnh chỉ được đo trên eval kiểu `test`; eval kiểu `script` chưa có ca riêng.
