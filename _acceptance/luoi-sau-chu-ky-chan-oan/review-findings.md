# Review findings: luoi-sau-chu-ky-chan-oan (round 1)

## Trong hợp đồng

- **Cờ «paths sai dạng» bỏ qua công tắc risk_tiers.stale_scope, nên bật ở mọi kho tiêu thụ chưa bật bộ lọc paths** — `plugins/acceptance-gate/lib/tep-lenh.cjs:100` · high · AC: AC-7
  Hàm mới `pathsSaiDang` và lớp bọc `coVangEvalBaCo` (được xuất dưới tên `coVangEval`) đánh dấu mọi eval judgment/ui-check không khai `paths` (và mọi mục dang-khai-la) mà không đọc `configText`. Bộ lọc mà cảnh báo nói tới chỉ chạy khi kho bật `risk_tiers.stale_scope: paths`: pre-merge-check.sh:1658 có `[ "$STALE_SCOPE" = paths ]`, vat-doi-sau-pin.mjs:84 có `staleScopeOf(configText) === 'paths'`. Mặc định là `all`. Ở kho mặc định, CI vốn đã coi mọi vật đổi là cũ, và khai `paths` không đổi được điều đó. Vậy mà cả s4-args lẫn thẻ Cổng Bằng chứng vẫn in «CI sau ký sẽ coi mọi vật đổi là cũ; khai paths cho eval này» cho từng eval judgment/ui-check. Cờ trên thẻ còn in cả khi có bảng điều kiện (gate-card.js:1567). Kết quả: lời khuyên không làm được gì, rải trên các kho không có sự cố này. Điều này trái bất biến «sửa kit vì sự cố của MỘT kho phải cân trên MỌI kho» và trái vế «khi và chỉ khi bộ lọc thật lùi về luật cũ vì đúng mục ấy» của AC-7. Bằng chứng ngay trong diff: (1) Ca LS-7 dựng kho bằng `CFG_CHAM`, không có `stale_scope`, rồi đòi cờ bật ở đó. Phép đối chiếu của nó gọi thẳng `EC.staleByPaths(...)`, đi vòng qua công tắc cấu hình mà cả hai bên gọi thật đều có. Thước vì thế đo một hàm, không đo đường đi thật của vật (lớp «thước phải gắn vào vật»). (2) Fixture cũ feat-jr5 trong P150 (run-tests.sh) không bật stale_scope nhưng vẫn làm cờ bật, nên vòng phải thêm bộ lọc `grep -v` vào `norm()`. LNT8/LNT13 (lop-nhin-thay.test.mjs) cũng phải thêm `boCoPaths`/`boKhoaPaths` để so byte được. Tức là đường đọc-cũ trên hồ sơ cũ đã đổi chữ thật, và test được nới để che chỗ đổi đó. (3) Mục CHANGELOG ghi «Kho tiêu thụ làm gì khi nhận: không cần làm gì», còn «Ai bị ảnh hưởng» không nhắc rằng mọi kho có eval judgment/ui-check thiếu paths sẽ thấy cảnh báo mới ở mỗi lượt chấm và trên thẻ. Lệch phụ cùng gốc: `staleByPaths` dừng ở lý do ĐẦU TIÊN, theo thứ tự eval (ví dụ `eval-may-thieu-paths` của một eval máy), trong khi `pathsSaiDang` liệt mọi mục. Nên có ca cờ gọi tên một eval mà sửa nó vẫn không làm bộ lọc áp. Hướng sửa đúng tầng: `coVangEval` đã nhận `configText`, chỉ cần chặn cờ bằng đúng vị từ `stale_scope === 'paths'` mà hai bên gọi đang dùng, rồi thêm một ô «kho không bật stale_scope → im» vào LS-7.
- **The paths warning fires in repos that never enable the paths filter (stale_scope off by default), giving wrong advice** — `plugins/acceptance-gate/lib/tep-lenh.cjs:96` · medium · AC: AC-7
  The paths filter in the merge check only runs when `risk_tiers.stale_scope: paths` (pre-merge-check.sh: `[ "$STALE_SCOPE" = paths ]`; pr-san-sang likewise checks `/stale_scope/`). pathsSaiDang/coVangEvalBaCo ignore configText (even though it is passed in), so every judgment/ui-check eval without `paths`, and every malformed `paths` entry, raises a warning in s4-args ("CI sau ký sẽ coi mọi vật đổi là cũ; khai paths cho eval này") and a yellow flag on the Evidence Gate card (shown even when the condition table is present) in EVERY consumer repo, including the default `stale_scope: all`. There the filter never runs, so declaring `paths` changes nothing. This contradicts AC-7's "khi và chỉ khi bộ lọc thật lùi về luật cũ". Evidence: LS-7 builds the repo with CFG_CHAM, which has no stale_scope, and still expects the flag (I ran it and it passes). Its oracle calls staleByPaths directly instead of following the real CI path. P150 and LNT8/LNT13 also had to strip this flag from old-reader fixtures that do not enable paths. This is exactly the "đổi mặc định, mọi kho trả giá" case: noise plus wrong advice on every card.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **MT-3 fails at HEAD: the repin moved verified_commit onto a commit that already has this round's changes to the merge check**
  Người dùng thấy gì: Một bài kiểm của hồ sơ khác đang đỏ, nên kiểm tra tự động của kho sẽ báo lỗi dù hồ sơ ấy không hỏng thật. Người dùng sẽ thấy CI đỏ và bằng chứng đã ký của hồ sơ đó không khớp với bài kiểm của chính nó.
  Căn cứ: Hậu quả vừa phải: không mất dữ liệu nhưng chặn gộp bằng CI đỏ, và sửa bằng một lần ghim lại hồ sơ kia là rẻ.
  file: `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
  severity: high
  Đề xuất: new-contract

- **Cross-layer rule now splits on every comma, including commas in descriptive text: possible false green**
  Người dùng thấy gì: Nếu một tiêu chí có chú thích chứa dấu phẩy và nhắc tên tiêu chí khác, kiểm tra có thể coi tiêu chí kia là đã được đo trong khi chưa có phép đo nào. Hồ sơ có thể qua kiểm tra mà thiếu một phép đo.
  Căn cứ: Hiếm gặp, chỉ xảy ra với cách viết chú thích đặc biệt, và người đọc hồ sơ vẫn có thể thấy khi rà tay.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: low
  Đề xuất: known-limits

- **tep_chu_ho_so declared as a scalar is silently ignored, with no NOTE**
  Người dùng thấy gì: Nếu chủ kho khai khoá tệp chữ thành một giá trị đơn thay vì danh sách, khai báo bị bỏ qua mà không có lời nhắc. Kho vẫn bị đòi ghim lại khi sửa tệp chữ như cũ, nên chủ kho tưởng đã cấu hình xong mà không thấy tác dụng.
  Căn cứ: Không gây mất dữ liệu hay gộp nhầm, chỉ thiếu một dòng nhắc; chủ kho tự sửa được bằng cách khai lại thành danh sách.
  file: `plugins/acceptance-gate/lib/evidence-core.cjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình): mutant LS-5 chỉ assert kiemTen(...) === false, không có đối chứng trên bản sao nguyên vẹn và không ghim thông điệp**
  Người dùng thấy gì: Một bài kiểm có thể báo xanh dù nó chưa thật sự chạy được trên bản sao thử. Người dùng có thể tin nhầm rằng lỗi đã được bắt trong khi bài kiểm chưa chứng minh điều đó.
  Căn cứ: Không ảnh hưởng người dùng cuối trực tiếp, chỉ làm bằng chứng yếu hơn; vá thêm vài dòng kiểm là rẻ.
  file: `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 1 (đo dữ liệu trung gian thay vì đầu ra người thấy): LS-7 chỉ đọc khoá paths_sai_dang của --extract, không đo cờ vàng trên thẻ Cổng Bằng chứng**
  Người dùng thấy gì: Không bài kiểm nào xác nhận cờ vàng cảnh báo thật sự hiện trên thẻ mà người ký đọc. Nếu dòng cờ bị gỡ nhầm sau này, bài kiểm vẫn xanh và người ký sẽ không thấy cảnh báo.
  Căn cứ: Hiện cờ vẫn đang hiện đúng, nên chưa có hại; rủi ro chỉ ở lần sửa sau và có thể thêm kiểm sau với giá thấp.
  file: `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4/5 (chiều đỏ âm-tính-một-mình, ma trận không có cột kỳ vọng viết trước): LS-7 không assert ô 14a của bản mới PHẢI có dòng cảnh báo**
  Người dùng thấy gì: Bài kiểm không buộc bản mới phải cảnh báo đúng ca đường dẫn có gạch chéo cuối. Nếu cách nhận dạng đường dẫn trôi đi, cả phép đo lẫn bản mới cùng im và bài kiểm vẫn xanh nên cảnh báo có thể mất mà không ai hay.
  Căn cứ: Rủi ro chỉ xuất hiện khi mã nhận dạng thay đổi sau này; hậu quả nhẹ và thêm một ô kiểm bắt buộc là rẻ.
  file: `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
