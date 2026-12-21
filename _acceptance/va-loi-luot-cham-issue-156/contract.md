---
schema_version: 1
feature: Lượt chấm thôi tự làm hỏng mình ở bốn chỗ của issue 156 — lượt đối chứng không còn đỏ giả vì phụ thuộc nối liên kết, lần thử lại sau khi bị chặn vì hạ tầng mang được eval đã xanh, mang sang xét cả tệp đổi từ commit của kết quả gốc, eval giao diện không khai ref vẫn có nguồn do máy chốt và tệp chạy lạc vào hồ sơ được gọi tên
slug: va-loi-luot-cham-issue-156
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [cli, docs]
status: signed-off
approved_by: Phan Le Manh
approved_at: 2026-12-21
design_doc: _acceptance/va-loi-luot-cham-issue-156/design.md
---

# Acceptance Contract: va-loi-luot-cham-issue-156

## Context

Nguồn: issue 156 của `phanlemanh/delivery-loop` (onehub-inventory gửi sau đợt chạy 20/12, sáu mục) và số đếm trên 97 hồ
sơ ở `docs/plans/2026-12-21-hat-giong-luot-cham-dot-vi-thuoc-va-hang-cho-gop-18d.md` (PR 159): chưa dựng cơ chế mới,
sửa lỗi đã có ca thật. Vòng này sửa bốn mục là lỗi thuần (mục 3, 5a, 5b, 1 + 4 của issue). Thiết kế, căn cứ từng lựa
chọn và bảng «kho không gặp sự cố được gì, mất gì»: design doc ở frontmatter.

«Lượt đối chứng» = làn chạy lại lệnh eval trên commit gốc trong worktree riêng (`agk-baseline.*`). «Kịch bản đối
chứng» = tệp lệnh kit sinh cho làn ấy. «Phụ thuộc» = các thư mục `node_modules` của cây đang kiểm. «Chép-khi-ghi» = bản
sao không chiếm thêm đĩa (`cp --reflink=always` hoặc `cp -c` của macOS). «Lần chấm» = một lần gọi workflow chấm; một
lượt có thể gồm nhiều lần chấm. «Mang sang» = dùng lại kết quả xanh của lần chấm trước. «Neo» = giá trị
`--carry-anchor`. «Sha gốc» = commit mà kết quả được mang đã thật sự chạy trên đó.

## Criteria

- **AC-1:** Given một kho git có `node_modules` (kể cả `node_modules` của gói con) trên máy chép-khi-ghi được, When kịch
  bản đối chứng do kit sinh chạy bằng bash, Then trong worktree đối chứng mỗi `node_modules` là thư mục thật (không
  phải liên kết) có nội dung như nguồn, đầu ra có dòng `__BL_MT sao <đường>` cho từng thư mục, sửa một tệp trong bản sao
  không đổi tệp nguồn, và sau khi kịch bản kết thúc worktree đối chứng cùng bản sao không còn; kho không có
  `node_modules` thì đầu ra không có dòng `__BL_MT` nào và kết quả lệnh như trước vòng.
- **AC-2:** Given máy không chép-khi-ghi được, hoặc bước sao vượt trần giây của nó, When kịch bản đối chứng chạy, Then
  phụ thuộc được nối liên kết như trước vòng, đầu ra có dòng `__BL_MT lien-ket <đường>`, bản sao dở không nằm ở đường
  `node_modules` của worktree, và các lệnh eval vẫn chạy; khi cả sao lẫn nối đều hỏng thì đầu ra có dòng
  `__BL_MT vang <đường>`; ngoài macOS kịch bản không bao giờ gọi `cp -c`; kịch bản không dùng `rm` hay `rmdir`.
- **AC-3:** Given đầu ra của lượt đối chứng mang dấu phụ thuộc, When lượt chấm đọc nó, Then lệnh thoát khác kỳ vọng trên
  phụ thuộc `vang` hoặc `lien-ket` ra `baseline: n-a` với lý do có tên ở mục «Baseline khong do» của báo cáo và ở dòng
  `baseline-khong-do` của sổ chạy, thẻ Cổng Bằng chứng không đếm nó là đỏ; lệnh đạt kỳ vọng vẫn là `green` ở mọi dấu;
  lệnh thoát khác kỳ vọng trên phụ thuộc `sao` vẫn là `red`; đầu ra có nhiều
  dòng dấu khác nhau thì dấu xấu nhất quyết cho cả lượt (`vang` trên `lien-ket` trên `sao`); đầu ra không có dòng dấu phụ thuộc nào (kịch bản bản
  trước) đọc như trước vòng — thoát khác kỳ vọng là `red`. Đầu ra do chính kịch bản thật in đi qua bộ đọc cho cùng kết
  quả.
- **AC-4:** Given sổ chạy có một lần chấm của lượt N kết BLOCKED vì hạ tầng, trong đó eval E1 và một bộ test đã xanh còn
  E2 không chạy được, When lập kế hoạch mang sang cho lần thử lại của chính lượt N (kể cả N = 1) với neo là sha của lần
  ấy và không tệp nào đổi, Then E1 và bộ test ấy được mang (giữ `run_id` gốc), E2 chạy lại; `s4-args` ở lần thử lại in
  sha của lần bị chặn trong dòng «thử lại CÙNG round» và nhận `--carry-anchor` ở lượt 1; lượt N chưa có lần chấm nào
  thì nguồn là lần chấm cuối của lượt trước; sổ chạy đời cũ không có dòng `round-tally` đọc theo lượt trước như trước
  vòng; lượt 1 thử lại không khai `--carry-anchor` thì chạy lại hết như trước vòng, thoát 0.
- **AC-5:** Given kết quả xanh của E1 chạy ở sha gốc S, neo A khác S, và một tệp thuộc `paths` của E1 đổi giữa S và A
  (không đổi giữa A và HEAD), When lập kế hoạch mang sang, Then E1 chạy lại với lý do nêu tệp ấy và sha gốc; eval có
  `paths` không chạm tệp đổi nào từ S lẫn từ A vẫn được mang; tệp đổi giữa S và A chỉ là tệp hồ sơ thì E1 vẫn được
  mang; sha gốc không đọc được trong kho thì E1 chạy lại với lý do có tên; kết quả gốc không ghi sha (sổ đời cũ) thì chỉ
  xét tệp đổi từ neo như trước vòng; `s4-args` của lượt chấm cho cùng kết quả ấy (E1 ở danh sách chạy lại); bộ test có
  tệp thuộc `suite_paths` đổi giữa S và A cũng chạy lại.
- **AC-6:** Given hồ sơ có eval `ui-check` không khai `ref`, When `s4-args` sinh args, Then eval mang `ref` là khoá đầu
  tiên trong thứ tự `config:executors.ui-check`, `config:executors.design.ui_check`, `config:capture.ui` mà lưới đọc
  bằng chứng của kit nhận trên cấu hình của kho; báo cáo của lượt chấm mang `verifier:` bằng đúng `ref` ấy dù tác tử
  tổng hợp ghi chữ khác, và lưới đọc bằng chứng không báo vi phạm nguồn cho eval đó; eval tự khai `ref` giữ nguyên; kho
  không có khoá nào trong ba khoá thì eval không mang `ref`, `s4-args` in đúng một dòng cảnh báo nêu mã eval và cách
  sửa, thoát 0.
- **AC-7:** Given lượt chấm có eval `ui-check`, When workflow giao việc cho tác tử chấm giao diện và chép khung vào hồ
  sơ, Then lời giao nêu đích danh tệp chạy (kịch bản, cấu hình, tệp spec) phải nằm ở chỗ tạm của lượt và không được nằm
  dưới `_acceptance/<slug>/`; lệnh chép khung chạy trên kho có một tệp chưa theo dõi dưới
  `_acceptance/<slug>/evidence/` ghi trong lượt mà không phải khung vừa chép thì in dòng dấu nêu tệp ấy, kết quả giao
  diện mang nhãn tự xưng nêu tệp, log của lượt có một dòng, và báo cáo bằng chứng của lượt mang một dòng do máy chèn
  (không do tác tử tổng hợp soạn) nêu đúng đường tệp ấy; tệp đã theo dõi, khung vừa chép và tệp có từ trước lúc
  lượt bắt đầu không bị nêu.
- **AC-8:** Given cùng một bộ kết quả của các tác tử chấm, When lượt chấm chạy ở các biến thể chỉ khác nhãn — lượt đối
  chứng đỏ trên phụ thuộc `sao`, đỏ trên phụ thuộc `lien-ket`, không dấu phụ thuộc, và kết quả giao diện có nhãn tệp
  lạ — Then phán quyết và danh sách mục trong hợp đồng, ngoài hợp đồng giống nhau ở mọi biến thể.
- **AC-9 (judgment):** Given chữ người đọc của vòng — mục «Chưa phát hành» của `CHANGELOG.md`, đoạn BLOCKED của
  `plugins/feature-loop/skills/feature-loop/SKILL.md`, đoạn `baseline:` của `evidence-report-template.md`, When đọc
  cùng hợp đồng này, Then chúng nói đúng: lượt đối chứng dựng phụ thuộc bằng bản sao chép-khi-ghi và lùi về liên kết khi
  không được; khi nào nhãn là `n-a` thay vì `red`; lần thử lại cùng lượt dùng `--carry-anchor` với sha `s4-args` in ra;
  mang sang xét cả tệp đổi từ sha gốc; eval giao diện không khai `ref` nhận nguồn theo thứ tự ba khoá; và CHANGELOG nêu
  với từng bản sửa kho không gặp sự cố được gì, mất gì.

## Coverage

Bỏ quét hình thái — phạm vi do issue 156 và câu giao chốt sẵn bốn lỗi (dòng sổ «bỏ coverage-scan»). Trục soát tay trong
design: **lỗi** {L1 đối chứng · L2 thử lại cùng lượt · L3 tệp đổi từ sha gốc · L4a ref · L4b tệp chạy} × **chiều**
{sự cố hết · kho không gặp sự cố không đổi · vật đời cũ vẫn đọc được} × **bên** {bên viết · bên đọc}. L1 → AC-1, AC-2
(bên viết), AC-3 (bên đọc + đọc-cũ); L2 → AC-4; L3 → AC-5; L4a → AC-6; L4b → AC-7; phán quyết không đổi → AC-8; chữ →
AC-9. Ô bỏ có tên: «L1 × trình đóng gói thật» (Turbopack không có ở kho này — Notes).

## Out of scope

- Mục 2 của issue 156 (chuyển `diffBase` cho eval qua biến môi trường chung) và mục 6 (khe máy phụ nằm không): thêm
  hành vi, cần chủ kho duyệt đích danh.
- Mọi thứ trong `plugins/dispatch`.
- Cơ chế «chạy lại riêng một lần», nhãn «đỏ sẵn trên nền», cách đếm trần lượt.
- Sao thường phụ thuộc khi máy không chép-khi-ghi được, hay cài lại phụ thuộc trong worktree đối chứng.
- Nhận diện lỗi của một trình đóng gói cụ thể trong nhật ký lượt đối chứng.

## Notes

- Hỏi-1 (chủ kho quyết ở Cổng Phạm vi): lệnh đỏ trên lượt đối chứng có phụ thuộc nối liên kết ghi «không so được»
  (AC-3 nháp theo lối này) hay giữ `red` kèm một dòng cờ. Chọn lối giữ `red` thì AC-3 đổi đúng vế `lien-ket`.
- Hỏi-2 (chủ kho quyết ở Cổng Phạm vi): bản sao chép-khi-ghi bật cho mọi kho (AC-1, AC-2 nháp theo lối này) hay chỉ khi
  kho bật một khoá cấu hình. Chọn lối bật theo khoá thì AC-1 và AC-2 chỉ áp khi kho khai khoá, và thêm vế «kho không
  khai: kịch bản đối chứng như trước vòng, chỉ thêm dòng dấu `lien-ket`».
- Giới hạn đo: ca Turbopack của onehub-inventory không dựng lại bằng trình đóng gói thật; AC-1/AC-2 đo điều kiện gây
  lỗi (phụ thuộc là liên kết hay thư mục thật) bằng lệnh eval mô hình. Đọc thật ở lượt chấm có e2e đầu tiên của
  onehub-inventory sau khi kho cài bản có vòng này; ngưỡng mở lại: ≥1 lượt đối chứng còn đỏ vì phụ thuộc trên máy
  chép-khi-ghi được.
- Giới hạn đo: máy CI (Linux ext4) không chép-khi-ghi được; nhánh sao thật chỉ chạy ở máy chấm (macOS APFS), còn CI đi
  nhánh ấy bằng một `cp` thế trong PATH.
- Ngoài-2 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Ở kho mà eval máy hợp lệ ghi tệp vào thư mục bằng chứng, báo cáo có thể nhầm gọi đó là tệp lạ của tác tử giao diện và dặn người ký xoá. Chỉ làm báo cáo sai lời nhắc, không đổi phán quyết. — `plugins/feature-loop/workflows/acceptance-verify.js`
- Ngoài-4 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Sau một lượt có lệnh đối chứng không so được, các lượt chấm kế tiếp có thể không đo lại và cờ cảnh báo biến mất khỏi thẻ. Người ký có thể không còn thấy lệnh đó chưa từng được so. — `plugins/feature-loop/workflows/acceptance-verify.js`
- Ngoài-5 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Một ca kiểm thử xanh suông nên nếu sau này ai làm hỏng cách bỏ qua tệp hồ sơ khi mang kết quả sang thì ca này không báo. Người dùng có thể gặp eval bị chạy lại thừa hoặc mang nhầm mà không có tín hiệu sớm. — `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
- Ngoài-6 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Ca kiểm thử không chứng minh sha mà lệnh in ra dùng được thật làm neo cho lần thử lại. Nếu sha in ra bị cắt ngắn, người dùng chép theo có thể gặp lỗi khi thử lại. — `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
- Ngoài-7 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Khi lượt đối chứng có lệnh không so được, các lượt chấm sau (hồ sơ đánh giá không đổi) không so lại và thẻ ký không còn cảnh báo, nên người ký lượt sau không biết các lệnh đó chưa từng được so trên nền đáng tin. — `plugins/feature-loop/workflows/acceptance-verify.js`
- Ngoài-10 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Phép kiểm xác nhận thẻ không đếm lệnh không so được là đỏ có thể vẫn xanh dù thẻ không in dòng nào về số đỏ, nên một sai lệch trên thẻ có thể lọt. — `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
- Ngoài-11 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Phép kiểm chưa chạy đúng đường người thật đi là chép sha do công cụ in ra rồi đưa lại, nên nếu sha in cụt hay sai thì phép kiểm vẫn xanh. — `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
- Ngoài-12 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Khi cả sao lẫn nối liên kết phụ thuộc đều hỏng, phép kiểm chưa dùng đầu ra thật của kịch bản nên có thể không bắt được nếu hai bên lệch nhau. — `tests/scripts/va-loi-luot-cham-issue-156.test.mjs`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-21:
  - Ngoài-9: Phép kiểm cho lần thử lại sau khi lượt chấm bị chặn dùng sổ chạy dựng tay, nên nó có thể không bắt được ca
    tác tử chết ghi sổ khác với giả định; lỗi nếu có sẽ hiện ở lần chạy thật và thử lại được.
- Mở hợp đồng mới — chọn ở Cổng Bằng chứng 2026-12-21: Ngoài-1, Ngoài-3, Ngoài-8 (một lỗi: nguồn mang sang nhận lần
  chấm «cây đổi trong lượt») ghi thành hạt giống `docs/plans/2026-12-21-hat-giong-carry-bo-lan-cham-cay-doi.md`.
