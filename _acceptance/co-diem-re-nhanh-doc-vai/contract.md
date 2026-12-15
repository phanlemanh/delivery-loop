---
schema_version: 1
feature: Cờ «tệp lệnh tự tính điểm rẽ nhánh» nhận lời gọi chứ không nhận chữ — không báo oan phép kiểm tổ tiên hay chữ trong thông điệp và chú thích, và không bỏ lọt lệnh lấy điểm rẽ qua một hàm nhập từ tệp cùng thư mục
slug: co-diem-re-nhanh-doc-vai
owner: phanlemanh@gmail.com
risk_tier: T3
surfaces: [cli]
status: signed-off
design_doc: _acceptance/co-diem-re-nhanh-doc-vai/design.md
approved_by: Manh Phan
approved_at: 2026-12-15T07:40:00Z
---

# Acceptance Contract: co-diem-re-nhanh-doc-vai

## Context

Gốc: ô `_acceptance/co-diem-re-nhanh-doc-vai/opportunity.md` (Cổng Đáng `build`, chủ kho 14/12; issue #138 mục 6). Ca
thật: `onehub-inventory/_acceptance/e2e-main-het-gio/` (`d-20261212T034909Z-16` cờ đúng, `d-20261212T035234Z-17` báo
oan) và vòng `nang-kit-3-8-0` của cùng kho (E1, E3, E6, E7, E10, E14). Thiết kế và căn cứ từng lựa chọn: design doc ở
frontmatter. Ngả 3 của ô (ca so tương đối) KHÔNG ở hợp đồng này — giả định 1 sai trên bộ ca thật, xem design và Hỏi-1.

«Bộ dò» = luật ở `plugins/acceptance-gate/lib/tep-lenh.cjs` quyết eval nào mang cờ. «Tệp lệnh» = tệp có tên trong `cmd`
của eval. «Tệp nhập» = tệp mà tệp lệnh nhập bằng `import`/`require` với đường tương đối. «Lên cờ» = eval có mặt trong
`mergeBase` của `coVangEval`, nên `s4-args` in dòng cảnh báo, thẻ in dòng vàng và bảng điều kiện ghi «chạy mà rỗng».
«Gốc vòng» = `80b199b56` (ghim cứng).

## Criteria

- **AC-1:** Given tệp lệnh shell, JS và Python mà lời gọi duy nhất tới `merge-base` mang `--is-ancestor` hay
  `--independent` (dạng `git merge-base --is-ancestor "$B" HEAD || {`, và dạng danh sách đối số), When bộ dò chạy, Then
  không eval nào lên cờ; cùng các tệp ấy với lời gọi đổi thành `git merge-base HEAD origin/main`, `--fork-point
  origin/main HEAD` hay `--octopus` thì eval lên cờ. Trên thư viện ở gốc vòng các ca `--is-ancestor` lên cờ.
- **AC-2:** Given tệp lệnh mà chữ `merge-base` chỉ nằm trong chuỗi thông điệp (`echo "… merge-base …"`, chuỗi mẫu JS
  «(merge-base)»), trong chú thích cuối dòng (`… # so với merge-base`, `…; // merge-base`) hay khối `/* … */` của JS, When
  bộ dò chạy, Then eval không lên cờ; cũng không lên cờ khi `merge-base` là chuỗi KHÔNG đứng đầu lời gọi
  (`git(GOC, 'grep', '-l', 'merge-base', sha)`) hay là khoá đối tượng (`{ 'merge-base': sha }`). Cùng tệp thêm một lời gọi
  thật ở các hình có nháy — `"$(git merge-base HEAD origin/main)"`, `git(root, "merge-base", "HEAD", "origin/main")`, hàm
  bọc tên khác `g('merge-base', 'HEAD', nhanh)`, `execSync("git merge-base HEAD main")`, `["git", "-C", root,
  "merge-base", "HEAD", "x"]` của Python — thì lên cờ. Trên thư viện ở gốc vòng các ca chữ-không-gọi lên cờ.
- **AC-3:** Given tệp nhập cùng thư mục có hàm `mergeBase` mà thân gọi `git(root, "merge-base", "HEAD", "origin/main")`,
  When tệp lệnh lấy hàm ấy bằng từng dạng — `import { mergeBase } from './kit.mjs'`, `import { mergeBase as mb }`,
  `import * as k` rồi `k.mergeBase(`, `const { mergeBase } = require('./kit.cjs')`, `const k = require('./kit')` rồi
  `k.mergeBase(`, và khối nhập nhiều dòng (`import {` xuống dòng, mỗi tên một dòng, `mergeBase` đứng sau tên khác) — và
  không có chữ `merge-base` nào trong tệp lệnh, Then eval lên cờ với `qua` là `<tệp nhập>#mergeBase`;
  tệp nhập gọi `merge-base` ở cấp module (ngoài mọi hàm) thì mọi lần nhập đều lên cờ. Trên thư viện ở gốc vòng mọi ca
  này im.
- **AC-4:** Given cùng tệp nhập của AC-3, When tệp lệnh chỉ nhập hàm KHÁC của nó (`import { git, short }`), hoặc nhập
  `mergeBase` từ tệp ở ngoài thư mục của tệp lệnh (`../../lib/kit.mjs`), hoặc qua hai tầng (tệp lệnh → tệp A nhập
  `mergeBase` từ tệp B), hoặc nhập `mergeBase` từ tệp A chỉ tái xuất nó (`export { mergeBase } from './kit.mjs'`), hoặc
  chính tệp lệnh chỉ tái xuất `mergeBase` mà không gọi, Then eval không lên cờ; đối chứng dương trên cùng kho: dạng nhập đúng tên ở AC-3 lên cờ.
- **AC-5:** Given một eval lên cờ qua hàm nhập và một eval lên cờ trực tiếp, When chạy `s4-args`, trích thẻ Cổng Bằng
  chứng (`gate-card --extract`) và lượt chấm ghi bảng điều kiện với tác tử đóng hộp cho mã thoát 0, Then với eval qua
  hàm nhập: dòng cảnh báo của `s4-args`, dòng thẻ và lý do ở bảng điều kiện đều nêu «qua hàm mergeBase của <tệp nhập>»,
  mục `merge_base_tu_tinh` mang `qua`; với eval trực tiếp: mục là đúng `{ id, tep }`, dòng cảnh báo, dòng thẻ và lý do
  trùng từng byte với bản ở gốc vòng; hàng bảng điều kiện của cả hai là `chay-ma-rong`.
- **AC-6:** Given cây sau vòng, When chạy các ca `VN-07` của `tests/scripts/va-loi-dot-nen.test.mjs`, Then `tu-tinh`,
  `moc-dua`, `chu-thich` (dòng 206–207) và `config` xanh mà thân ca không đổi; ca đột biến `VN-07-do` (gỡ luật nhận lời
  gọi trong một bản sao thư viện) vẫn đỏ với thông điệp «không có cờ merge-base», và bản lành xanh trước.
- **AC-7:** Given bộ hồ sơ đã ký (`signed-off`, `machine-cleared`) của kho này, When trích thẻ Cổng Bằng chứng của từng
  hồ sơ bằng `gate-card.js` của gốc vòng và của cây sau vòng, Then `verdict` và `approvable` trùng nhau ở mọi hồ sơ — chỉ
  khoá `merge_base_tu_tinh` được khác; và khối `DUNG-BANG` của `acceptance-verify.js` trùng từng byte với gốc vòng.
- **AC-8:** Given ma trận 13 ca thật sinh bằng mã — tám tệp chép NGUYÊN khối nhập (đủ xuống dòng) và các dòng gọi, dòng
  thông điệp của tệp gốc: d-16 (`chay.sh` ở `407868cc`), d-17 (`chay.sh` ở `c74536a0`), E1 `settings`, E3 `ci-line`, E6
  `gate-control`, E7 `signed-cards`, E10 `two-way`, E14 `dot-and-scope` (nhánh `claude/nang-kit-3-8-0-719877` ở
  `1f1333ad`) cùng `kit.mjs` rút gọn còn `git` và `mergeBase`; và năm dòng chạy thử của ô (T1 `--is-ancestor`, T2 chữ
  trong thông điệp, T3 chú thích cuối dòng, T4 gọi hàm nhập không có chữ, T5 `git merge-base HEAD origin/main`) — When
  bộ dò sau vòng chạy, Then 9 ca lên cờ (d-16, T5 trực tiếp; E1, E3, E6, E7, E10, E14, T4 có `qua`) và 4 ca KHÔNG lên cờ
  (d-17, T1, T2, T3); E6, E7, E14 lên cờ là vì ngả 3 ngoài vòng — ghim để thấy khi hạt giống làm. Trên thư viện ở gốc
  vòng: 10 ca lên cờ (d-16, d-17, E6, E7, E10, E14, T1, T2, T3, T5) và 3 ca im (E1, E3, T4).
- **AC-9:** Given bộ đếm `_acceptance/co-diem-re-nhanh-doc-vai/rang/dem-co.mjs --root <kho>`, When chạy trên kho này,
  Then nó in số eval mang cờ trên bộ hồ sơ đã ký với thư viện ở gốc vòng và sau vòng, liệt từng eval đổi trạng thái kèm
  tệp và dòng quyết định (dòng `merge-base` cũ khớp, hay `qua` mới), và mọi eval im sau vòng có dòng cũ khớp mang
  `--is-ancestor`/`--independent` hoặc không có hình lời gọi nào; kho không có `_acceptance/` → thoát khác 0 nêu đường.

## Coverage

Trục quét (preset test-matrix rút gọn, quét tay trong design): **ngả** {1 kiểm tổ tiên · 2 chữ và chú thích · 4 hàm nhập
· 3 vai — ra khỏi vòng} × **chiều** {đỏ: phải lên cờ · im: phải im} × **nguồn** {tệp lệnh trực tiếp · tệp nhập một tầng}
× **ngôn ngữ** {shell · JS ESM · JS CommonJS · Python} × **bên đọc** {s4-args · thẻ · bảng điều kiện}.
Thước CE: ngả 1 × hai chiều × ba ngôn ngữ → AC-1; ngả 2 × hai chiều × ba ngôn ngữ → AC-2; ngả 4 × chiều đỏ × bốn dạng
nhập (ESM tên · ESM namespace · require tên · require namespace) cộng khối nhiều dòng → AC-3, × chiều im (tên khác ·
ngoài thư mục · tầng hai · tái xuất) → AC-4; × bên đọc → AC-5; giữ hành vi cũ → AC-6, AC-7; ca
thật → AC-8; số trên bộ hồ sơ → AC-9. Ô bỏ có tên: «ngả 3 × mọi trục» (Hỏi-1, hạt giống); «nhập × Python/shell `source`»
và «tiến trình con» (Out of scope); «độ mịn theo ca trong tệp chạy chung» (Out of scope). Ô «JS × TypeScript `.ts`» gộp
vào họ JS theo đuôi tệp, không ca riêng — thước: đếm S1 trên hồ sơ đã ký của hai kho, 0 tệp lệnh `.ts` lên cờ ở kho kit
và 1 tệp (`tests/thanh-vien-khoa-bai.test.ts`) ở onehub-inventory.

## Đường đo

- Thước: ma trận ca thật (d-16, d-17; E1, E3, E6, E7, E10, E14; năm dòng chạy thử) cho đúng chiều trên bản sau vòng và
  ngược lại trên gốc vòng · số từ: ca đo sinh tệp từ dòng đã trích, chạy `s4-args`/`gate-card` thật · bảo đảm bởi: AC-8.
  Khác «Kết quả SỐNG» của ô ở E6, E7, E14 (vẫn lên cờ) — hệ quả của ngả 3 ngoài vòng, đánh đổi nêu ở Hỏi-1.
- Thước: test `va-loi-dot-nen.test.mjs:206-207` xanh nguyên · số từ: chạy ca VN-07 trên cây sau vòng · bảo đảm bởi: AC-6.
- Thước: không hồ sơ đã ký nào đổi phán quyết · số từ: bản trích thẻ của gốc vòng và sau vòng trên mọi hồ sơ đã ký của
  kho này · bảo đảm bởi: AC-7.
- Thước: số eval mang cờ này trước và sau trên bộ hồ sơ đã ký của các kho, đọc được từng ca · số từ: `rang/dem-co.mjs
  --root <kho>` · bảo đảm bởi: AC-9 (kho này). Số S1 bằng bộ dò mẫu: kho kit 710 → 660 (50 im, 0 mới); onehub-inventory
  157 → 191 (14 im, 48 mới qua hàm phụ của `rang/`); nếu giữ ngả 4 (Hỏi-1 lối b): 710 → 660 và 157 → 113. Kho tiêu thụ đọc bằng cùng lệnh ở lượt chấm, ghi vào báo cáo
  bằng chứng — không AC vì kho ấy không phải lúc nào cũng có trên máy chấm.
- Thước: số dòng «chạy mà rỗng» vì cờ này ở lượt chấm kế của kho tiêu thụ · số từ: bảng điều kiện trong `run-log.jsonl`
  của vòng đầu tiên sau khi kho cài bản có vòng này · không AC, đọc ở đợt kế.

## Out of scope

- Ngả 3 — phân biệt điểm rẽ làm mốc chiều đỏ với điểm rẽ là cây được đo: không luật chữ nào tách được trên bộ ca thật;
  về hạt giống `docs/plans/2026-11-28-hat-giong-dua-moc-so-cho-lenh.md` theo «Kết quả CHẾT» ô đã ký (sổ
  `d-20261215T071043Z-12`), không dựng khoá khai mỗi eval.
- Biến môi trường đưa mốc so cho lệnh — hạt giống 28/11, bề mặt CỘNG cần chủ kho phê riêng.
- Đổi khối `DUNG-BANG` hay để cờ chạm phán quyết; đổi luật «chạy mà rỗng» của bảng điều kiện.
- Theo nhập quá một tầng (kể cả qua tệp tái xuất), đọc gói ngoài kho (như ô đã ký); theo tệp nhập ở thư mục anh em hay
  cha qua `../` — hẹp hơn ô, căn cứ đếm 0 ca hàm phụ và 8 ca mã sản phẩm ở sổ `d-20261215T071042Z-11`; theo `source` của shell, nhập của
  Python, hay lời gọi tiến trình con (`node "$R/kiem-diff.mjs"`).
- Độ mịn theo ca trong một tệp chạy chung (`tests/plugins/run-tests.sh` — 483/660 cờ còn lại ở kho kit): cờ vẫn theo tệp.

## Notes

- Hỏi-1 (sổ S1, `d-20261215T071105Z-13`): giao ngả 1, 2, 4 dù ngả 3 chưa có. Số eval mang cờ trên hồ sơ đã ký, hôm nay
  → sau vòng: (a) giao 1+2+4 — kho kit 710 → 660, onehub-inventory 157 → 191, nang-kit-3-8-0 4 → 6; (b) giao 1+2, giữ
  ngả 4 — 710 → 660, 157 → 113, nang-kit-3-8-0 4 → 0 (mất cả E10, E1 E3 vẫn bỏ lọt); (c) khoá khai tay cho ca so tương
  đối (CỘNG) — như (a) trừ eval kho khai, nang-kit-3-8-0 về 3. Khuyến nghị (a): (b) không giữ nguyên hiện trạng mà gỡ cờ
  của 30 eval đang tính điểm rẽ thật; dòng thêm của (a) nằm trên thẻ đã có, không thêm lượt gọi người. Hợp đồng viết theo
  (a); chọn (b) thì bỏ AC-3, AC-4, vế «qua» của AC-5 và các ca có `qua` của AC-8.
- `--fork-point` giữ cờ, khác bảng của ô: nó in một điểm rẽ tính lúc chạy (sổ S1 ghi căn cứ).
- Ca đo ghim gốc vòng `80b199b56` thay vì tự tính điểm rẽ (sau khi gộp, điểm rẽ trùng HEAD và chiều đỏ của chính ca đo
  sẽ rỗng — đúng lớp cờ này bắt); gốc vòng không phải tổ tiên của HEAD thì ca đo dừng có tên.
- Known limits — chọn ở Cổng Bằng chứng 2026-12-15:
  - Ngoài-1: Thẻ nói sẽ hết báo oan với chữ dùng làm từ khoá tìm kiếm, nhưng một số kiểu kiểm tra chuỗi vẫn bị báo oan.
  - Ngoài-2: Tài liệu nói chữ trong thông điệp không bao giờ bị báo, nhưng thông điệp bắt đầu bằng lệnh git vẫn bị báo.
  - Ngoài-3: Với vài loại tệp ít gặp, một dòng ghi chú có chữ về điểm rẽ nhánh giờ bị báo oan, trong khi trước đây thì không.
  - Ngoài-4: Khi tệp có một mẫu tìm kiếm chứa ký tự đặc biệt, hệ thống có thể bỏ sót lệnh lấy điểm rẽ thật nằm sau đó và không báo gì.
  - Ngoài-5: Phép kiểm tra rằng các hồ sơ đã ký không đổi kết luận chưa thật sự chạm tới phần mã vừa sửa, nên nó xanh dù mã đổi thế nào.
  - Ngoài-6: Công cụ đếm số cảnh báo trước và sau chưa có bài kiểm tra đủ chặt, nên nếu nó đếm sai số sau thì chưa chắc bị phát hiện.
  - Ngoài-7: Nếu một tệp lệnh tự tính điểm rẽ nhánh bằng cách ghép lệnh từ nhiều đoạn chữ thì thẻ và bảng điều kiện không hiện cảnh báo vàng.
  - Ngoài-8: Khi tệp lệnh gọi lệnh lấy điểm rẽ nhánh kèm tiền tố như đặt biến hay bọc timeout, cảnh báo vàng không hiện.
  - Ngoài-9: Thông điệp lỗi trải nhiều dòng có nhắc tên lệnh vẫn có thể làm hiện cảnh báo vàng oan trên thẻ.
  - Ngoài-10: Người viết eval ở kho tiêu thụ có thể thấy dòng vàng cảnh báo ở những chỗ tài liệu nói là không xảy ra (tệp ở thư mục con, hoặc cờ chỉ nêu tên tệp).
  - Ngoài-11: Với vài loại tệp lệnh ít gặp, một dòng chú thích có chữ merge-base có thể làm hiện dòng vàng cảnh báo oan trên thẻ và hàng «chạy mà rỗng» trong bảng điều kiện.
  - Ngoài-12: Phép kiểm «hồ sơ đã ký không đổi phán quyết» có thể vẫn xanh dù thư viện dò cờ hỏng, nên màu xanh ấy chưa chứng minh đủ rằng hồ sơ cũ an toàn.
  - Ngoài-13: Phép kiểm dòng cảnh báo trên thẻ và bảng điều kiện còn lỏng: nếu chữ «qua hàm» gắn nhầm vào eval khác hay nêu sai tệp, kiểm tra vẫn có thể xanh.
  - Ngoài-14: Bộ đếm số cờ trước và sau vòng có thể đếm sai hoặc sót vài dòng đổi trạng thái mà kiểm tra vẫn xanh, nên con số đưa vào báo cáo chưa được ghim chặt.
  - Ngoài-16: Con số «13/13 ca thật» đo trên bản rút gọn của tệp thật, nên những lỗi phụ thuộc ngữ cảnh quanh dòng (khối chú thích, chuỗi nhiều dòng) chưa được thử trên tệp nguyên vẹn.
  - Trong hợp đồng (AC-3): tệp nhập viết hàm mũi tên một dòng không chấm phẩy rồi lấy điểm rẽ nhánh ở cấp tệp thì cảnh báo có thể không hiện, hoặc gắn nhầm vào hàm ấy.
