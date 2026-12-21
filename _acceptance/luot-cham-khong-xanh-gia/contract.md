---
schema_version: 1
feature: Lượt chấm không xanh giả và không chạy lại điều đã xanh — đường nền trên cây giống checkout thật, lần thử lại mang đúng điều đã biết của lần bị chặn, dòng verifier của eval ui-check do máy chốt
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

Hạng T3 do máy khai cao hơn mức cấu hình suy ra (T2): vòng đổi thành phần của đường phán quyết.

«Lần chấm» = một lần chạy của lượt chấm, nhận bằng `ts` của dòng `round-tally`. «Bị chặn vì hạ tầng» = phán quyết
`BLOCKED` mà mọi mục chặn mang nhãn hạ tầng, đúng ca `s4-args` cho «thử lại cùng lượt». «Dòng gốc» của một eval = dòng
sổ của lượt eval ấy thật sự chạy (dòng mang sang trỏ về nó). «Mục trong hợp đồng» = finding đã gắn vào một AC và đã qua
bác bỏ đối kháng.

Source input: prompt (đề bài của vòng) · https://github.com/phanlemanh/delivery-loop/issues/156 ·
https://github.com/phanlemanh/delivery-loop/issues/138

## Criteria

- **AC-1:** Given một kho có thư mục `node_modules` (git bỏ qua) trên máy sao kiểu clone được — macOS với kho và thư mục
  tạm cùng thiết bị, hay hệ khác mà `cp --reflink=always` làm được —, When kịch bản đường nền do kit sinh chạy thật,
  Then trong worktree đường nền `node_modules` là thư mục thật có đủ tệp của kho (không phải liên kết), kịch bản in
  dòng dấu `__BL_NOI ban-sao node_modules`, và một lệnh đối chứng chỉ xanh khi `node_modules` không phải liên kết ra
  xanh trên code cũ — eval của nó vào danh sách «không phân biệt»; trên bản trước vòng cùng kho ấy cho liên kết, lệnh
  đỏ, eval vắng khỏi danh sách.
- **AC-2:** Given cùng kho nhưng phép dò clone thất bại (macOS khác thiết bị, hay `cp --reflink=always` thoát khác 0),
  When kịch bản đường nền chạy, Then kịch bản in `__BL_NOI lien-ket node_modules` và nối `node_modules` bằng liên kết như
  bản trước vòng, không tạo bản sao đầy đủ nào, và lệnh đối chứng đỏ được đọc là «không so được với mốc» —
  nằm trong danh sách lệnh không đo được kèm lý do nêu liên kết, không tính là «đỏ trên code cũ»; lệnh đối chứng xanh
  trên nền liên kết vẫn là xanh; lệnh đối chứng đỏ trên nền bản sao vẫn là đỏ; kho không có `node_modules` không in
  dòng `__BL_NOI` nào.
- **AC-3:** Given lần chấm vừa xong, bị chặn vì hạ tầng (một eval không chạy được) trong khi các eval khác xanh và có
  khai `paths`, và không tệp nào trong `paths` của chúng đổi từ lần ấy, When `s4-args` sinh tham số cho lần thử lại cùng lượt
  — lượt 1 không cần cờ nào, lượt ≥ 2 với `--carry-anchor` như cũ —, Then mọi eval xanh của lần bị chặn (kể cả eval đỏ
  ở lượt trước mà xanh ở lần bị chặn, và eval lần bị chặn đã mang từ lượt trước) được mang sang, trỏ đúng `run_id` và
  lượt nơi nó thật sự chạy; eval không chạy được thì chạy lại; lượt chấm thử lại chỉ gọi lệnh của eval phải chạy lại.
  Có `--no-carry` thì không mang gì. Lần thử lại vì «cây đổi trong lượt chấm» không mang eval nào của lần chấm ấy.
- **AC-4:** Given eval E có dòng gốc xanh ở commit S1 và một tệp trong `paths` của E đổi ở commit S2, When `s4-args`
  lập kế hoạch mang sang từ một dòng xanh của E mà mốc `--carry-anchor` nằm ở S2 hay sau nó — lượt thường mà mốc bị dời
  tới S2, hay lần thử lại mà lần bị chặn đã mang E từ S1 —, Then E không được mang, lệnh của E được gọi ở lượt chấm, và
  lý do in ra nêu tệp đã đổi kể từ lượt gốc; eval có `paths` không đổi kể từ commit dòng gốc của nó vẫn được mang;
  eval có commit dòng gốc không còn đọc được trong kho thì chạy lại kèm lý do. Trên bản trước vòng E được mang và
  lượt chấm ra PASS mà không gọi lệnh của E.
- **AC-5:** Given kho khai `feature_loop.suite_paths` cho một khoá bộ test, When (a) thử lại cùng lượt sau khi bị chặn
  vì hạ tầng mà bộ test đã xanh ở lần bị chặn và không tệp nào của khoá đổi, hay (b) bộ test xanh ở S1, một tệp của
  khoá đổi ở S2, rồi một lượt thường lập kế hoạch với mốc `--carry-anchor` bị dời tới S2, Then (a) khoá
  được mang sang và lệnh bộ test không chạy lại, (b) khoá không được mang, lý do nêu tệp đổi kể từ lượt gốc. Kho không
  khai `suite_paths` thì không khoá nào được mang, như trước vòng.
- **AC-6:** Given lần chấm vừa xong, bị chặn vì hạ tầng và có mục trong hợp đồng mức vừa hoặc thấp, When thử lại cùng
  lượt mà làn tìm lỗi không thấy lại mục ấy, Then mục có mặt ở lần thử lại với AC và mức của nó: phán quyết là «chờ người quyết»
  (`PENDING-JUDGMENT`), không phải `PASS`; bản findings liệt nó dưới «Trong hợp đồng»; sổ có dòng `finding` mang
  `inContract: true` và lượt gốc; mục không bị phân loại hay bác bỏ lại. Làn tìm lỗi thấy lại đúng mục ấy thì vẫn chỉ
  một mục. Lượt sửa sau `REJECT` không mang mục trong hợp đồng nào của lượt trước, như trước vòng.
- **AC-7:** Given hồ sơ có một eval `ui-check` thiếu `ref`, When `s4-args` sinh tham số và lượt chấm soạn báo cáo
  trong khi tác tử tổng hợp tự điền một đường dẫn spec vào dòng `verifier:` của eval ấy, Then (a) kho có khoá
  `dev_server.start` giải được: tham số mang `ref: config:dev_server.start`, dòng `verifier:` trong báo cáo là đúng
  chuỗi ấy, và bộ đọc L2 của kit nhận nó; (b) kho không có khoá ấy: tham số như trước vòng và `s4-args` in một dòng
  cảnh báo gọi tên eval kèm cách khai `ref:`; (c) eval tự khai `ref:` giữ nguyên giá trị đã khai.
- **AC-8:** Given một lượt chấm mà trong lúc chấm có tệp mới xuất hiện dưới `_acceptance/<slug>/evidence/`, When
  `thuoc-vat --write` chạy sau lượt, Then tệp không phải bản chép từng byte của một tệp trong chỗ tạm của kit
  (`.acceptance-runs/<slug>/s4-ui/`) được gọi tên từng tệp trên stderr kèm việc phải làm, sổ thêm đúng một dòng
  `kind: "tep-la-ho-so"` liệt các tệp ấy, và mã thoát không đổi vì chúng; khung do bước chép của kit đưa vào, tệp đã có
  từ trước lượt, và tệp tham số đời cũ không có ảnh chụp `evidence/` thì không gọi tên gì, không ghi dòng nào.
- **AC-9:** Given ba kho mẫu ngoài các sự cố ở trên — (a) lượt 1 chấm lần đầu, (b) lượt 2 sau `REJECT` với
  `--carry-anchor` là commit của lượt 1, (c) sổ đời cũ không có dòng `round-tally` và có dòng eval thiếu `sha` —, When
  sinh tham số bằng bản sau vòng và bản trước vòng, Then hai bản cho cùng `round`, cùng `evals`, cùng danh sách mang
  sang (eval, mục, khoá bộ test); và ở (a)(b) lượt chấm trên hai bản cho cùng phán quyết và cùng các dòng eval trong sổ.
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

Bỏ coverage-scan — phạm vi là sáu mục có tên do chủ kho chốt trong đề bài của vòng (dòng `descope` trong sổ). Trục quét
tay trong design, để người duyệt thấy vì sao mười một tiêu chí là đủ cho sáu mục ấy và hai lỗi chủ kho gọi tên ở Cổng
Bằng chứng (AC-10, AC-11):

- Trục mục: 1 đường nền | 2 thử lại cùng lượt | 3 đổi mốc | 4 mục trong hợp đồng | 5 verifier ui-check | 6 tệp lạ
  [thước CE: sáu mục của đề bài, một-một với issue 156 mục 3, 5a, 5b · issue 138 mục 5 · issue 156 mục 1, 4]
- Trục chiều đo: đỏ (bản trước vòng tái hiện lỗi) | im (kho không dính sự cố ra như cũ) [thước CE: luật «răng cả hai
  chiều» của `CLAUDE.md`] — đỏ ở AC-1, 3, 4, 5, 6, 7, 10, 11; im ở AC-2, AC-9 và các vế «như trước vòng» của AC-3, 5, 6, 7, 8,
  10, 11.
- Trục lượt: lượt 1 thử lại | lượt ≥ 2 thử lại | lượt sửa sau REJECT | thử lại vì cây đổi [thước CE: bốn nhánh của khối
  `THU-LAI-CUNG-ROUND` trong `s4-args.mjs`] — AC-3, AC-6, AC-9, AC-10, AC-11.
- Trục vật mang sang: eval | khoá bộ test | mục ngoài hợp đồng (đã có từ trước, không đổi) | mục trong hợp đồng
  [thước CE: bốn đường mang của `carry-plan.mjs`; hội đồng và đường nền mang theo băm, không đọc số lượt — không chạm]
  — AC-3/AC-4, AC-5, AC-9, AC-6/AC-11.
- Trục «điều làm màu xanh cũ hết đúng»: tệp đổi | định nghĩa đổi (đã có từ trước) | lệnh đổi trong cấu hình | kết quả
  không ổn định [thước CE: các phép kiểm của `plan()` trong `carry-plan.mjs`] — AC-4, AC-9, AC-10, AC-3.
- Trục đường đọc-cũ: sổ không `round-tally` | dòng thiếu `sha` | tệp tham số không ảnh chụp `evidence/` | kho không
  `dev_server.start` | kho không `node_modules` — AC-9, AC-8, AC-7, AC-2.
- `[CE chưa kiểm chứng]` ô «mục 1 × Turbopack thật»: ca kiểm dùng một lệnh từ chối liên kết làm vật thế — giới hạn 1.

## Out of scope

- Issue 156 mục 2, 6, 7, 8; issue 157, 65, 158, 11, 95; mọi mục của gói `dispatch`.
- Cắt mốc phát hành, nâng số phiên bản, ghim lại hồ sơ cũ.
- Bản sao `node_modules` đầy đủ trên máy không sao kiểu clone được, và trần thời gian riêng cho bước sao.
- Đổi vai của đường nền trong phán quyết (vẫn là tín hiệu phụ), hay nhận diện đỏ hạ tầng trên đường nền bằng chữ lỗi
  của một công cụ cụ thể.
- Tự dời hay tự xoá tệp lạ trong `evidence/`; khoá lượt chấm vì tệp lạ.
- Sửa bộ thông máy (`khong-can-nguoi.mjs`), lưới trước-gộp (`pre-merge-check.sh`) hay bộ đọc L2 (`evidence-core.cjs`).
- Mang mục trong hợp đồng ở lượt sửa sau REJECT; đổi cách xếp mức nặng/vừa/thấp.

## Notes

- **Sửa hợp đồng 21/12/2026, sau lượt chấm 2.** Chủ kho trả lại ở Cổng Bằng chứng: «Trả lại: sửa AC-5, Ngoài-2,
  Ngoài-3». AC-5 giữ nguyên chữ (vật sai so với hợp đồng, đã sửa). Ngoài-2 thành AC-10, Ngoài-3 thành AC-11 — hai tiêu
  chí mới, nên phạm vi cần duyệt lại. AC-1…AC-9 không đổi chữ. Lượt chấm kế là lượt 3, lượt cuối.
- Phản biện context sạch không chạy lại cho hai tiêu chí mới: cả hai là lỗi do lượt chấm 2 tìm ra, đã qua bác bỏ đối
  kháng và đã tái hiện bằng bộ chấm thật ngày 21/12.
- Phản biện context sạch đã chạy (`gap-probe.md`): một P0 thành Hỏi-2, bốn P1 đã sửa vào thiết kế và evals.
- **Hỏi-1 (sổ S1) — mục 6 là phần CỘNG, cần chủ kho duyệt đích danh.** Khuyến nghị: dựng dạng máy-giữ như AC-8 (chụp
  `evidence/` trước lượt, gọi tên tệp lạ sau lượt). Lối khác: rút AC-8, giữ giới hạn đã khai của hồ sơ
  `anh-ui-cho-lenh-may-xong` và đếm tiếp. Người chọn lối khác thì AC-8 và eval E8 ra khỏi hợp đồng, phần còn lại không
  đổi.
- **Hỏi-2 (sổ S1) — đường nền đổi cách dựng `node_modules` ở MỌI kho, hay chỉ ở kho bật?** Khuyến nghị: đổi mặc
  định, vì giá có trần — chỉ sao khi clone được (vài giây, đo 6,7 giây cho 1,4 GB), không bao giờ sao đầy đủ, máy không
  clone được giữ liên kết. Lối khác: khoá bật theo lựa chọn — kho không bật giữ hành vi 3.10.0 từng byte, kể cả đọc đỏ
  trên nền liên kết là «đỏ trên code cũ»; giá là kho dính sự cố (onehub-inventory) phải biết khoá mới gỡ được. Người
  chọn lối khác thì AC-1 thêm vế «kho bật khoá», AC-2 chỉ áp nhãn «không so được» khi khoá bật, và AC-9 thêm một kho
  có `node_modules` không bật khoá so bằng nhau với bản trước vòng.
- **Giới hạn đã khai (hiến pháp cấm dặn-bằng-lời làm nghiệm), mỗi dòng một ngưỡng:**
  1. Turbopack thật chưa chạy ở đây — onehub-inventory không có trên máy làm vòng. Reality đọc: lượt đường nền đầu tiên
     của onehub-inventory sau khi cài mốc có vòng này.
  2. Máy không sao kiểu clone được (Linux ext4 — CI của kho này, kho khác ổ với thư mục tạm) vẫn dùng liên kết; ở đó
     lệnh đối chứng đỏ đọc «không so được». Ngưỡng dựng bản sao đầy đủ có trần: ≥ 1 kho báo nhãn ấy trên lượt thật.
     Phép dò macOS tin «cùng thiết bị = APFS»; thư mục tạm đặt trên ổ không phải APFS cùng ổ với kho thì bước sao thành
     sao đầy đủ — ngưỡng: ≥ 1 lượt đường nền quá trần sau mốc có vòng này.
  3. Đỏ hạ tầng trên đường nền ngoài các dấu máy nhận (mã 97, 127, quá trần, nền liên kết) vẫn đọc là đỏ. Ngưỡng: ≥ 1
     lượt như vậy được báo sau mốc có vòng này.
  4. Tệp lạ chỉ được gọi tên; dời đi là việc của phiên. Ngưỡng dựng khoá: ≥ 1 hồ sơ ở kho tiêu thụ có dòng
     `tep-la-ho-so` mà tệp ấy vẫn nằm trong commit của hồ sơ. Đếm:
     `grep -l '"kind":"tep-la-ho-so"' _acceptance/*/run-log.jsonl` ở mỗi kho.
  5. Bước sao `node_modules` không có trần riêng, ăn vào trần tổng 480 giây của làn đường nền (đo 20/12: 6,7 giây cho
     1,4 GB, 54 945 tệp). `cp -c` của macOS rơi về sao đầy đủ khi không clone được (đo 20/12 sang ổ HFS+ tạm: thoát 0),
     nên kit không dựa vào nó để biết đã clone — phép dò cùng thiết bị đứng trước.
  6. Mục mà bước phân loại của lần bị chặn bỏ sót (chưa gắn trong hay ngoài hợp đồng) không được mang sang lần thử lại;
     làn tìm lỗi phải tự thấy lại. Ngưỡng: ≥ 1 lần thử lại ra `PASS` mà lần bị chặn liền trước có dòng `finding` mang
     `unclassified: true`.
  7. Phép so lệnh chỉ so chữ của lệnh. Nội dung tệp lệnh gọi mà eval không khai trong `paths`, và khoá
     `feature_loop.eval_blank_env`, đổi thì eval vẫn được mang. Ngưỡng: ≥ 1 lượt xanh giả vì một trong hai được báo.
- Vòng này đóng giới hạn «Ngoài-4» của hồ sơ `muc-trong-hop-dong-chan-pass` (mục vừa/thấp trong hợp đồng rơi ở lần chạy
  lại) và dùng ngưỡng đã khai của hồ sơ `anh-ui-cho-lenh-may-xong` (nơi tác tử chấm ui ghi tệp).
- Bảng dự báo năm dòng số và điều kiện tin cậy: design doc, mục «Dự báo năm dòng số».
