## Trong hợp đồng

- **LS-7: the byte-identical check for the healthy case now runs on the wrong fixture after round 1 added two rows** — `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs:438` · medium · AC: AC-7
  Line 438 picks the healthy fixture by position: `const lanh = khoCham(O[O.length - 1][1]);`. Before commit d69564764 the last row of O was 'lành' (E2 judgment with `paths: [src/a.js]`). Round 1 appended two rows, 'kho mặc định, gạch chéo cuối' and 'kho mặc định, judgment không paths'. O[O.length-1] is now the second of those: E1('[src/a.js]') + E2('judgment') with no paths. The code passes only the evals body, not the row's config, so khoCham falls back to the default config CFG_CHAM_PATHS (`stale_scope: paths`). The resulting fixture has a judgment eval with no paths in a repo that turns the filter on, which is exactly the case that raises the warning, not the healthy one. So the check 'ô lành: tệp args phải trùng từng byte với trước vòng' no longer runs on the healthy fixture that E7 in evals.yaml ('Ô lành: tệp args mới và trước vòng trùng từng byte') and contract.md ('cờ paths: AC-7 (ô lành)') name. The case stays green because args do not change even when the warning fires, but the claim about the healthy case is no longer measured, and the failure message still says 'ô lành', which is misleading. Fix: select the fixture by label (O.find(o => o[0] === 'lành')) or keep 'lành' as the last row, and pass the row's config (o[4]) when it has one.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Hình dạng 2 + 5 (oracle chép tay khuôn bên viết, công tắc «khi và chỉ khi» chỉ có hai điểm): LS-7 tự viết regex batLoc thay vì đọc công tắc bằng bộ đọc thật staleScopeOf hay lưới trước-gộp**
  Người dùng thấy gì: Bài kiểm tra chỉ thử cách khai bộ lọc ở dạng trần, chưa thử dạng có nháy hay chú thích. Nếu hai bên đọc cấu hình lệch nhau ở các dạng đó thì không bài kiểm tra nào báo đỏ. Hành vi thật hiện vẫn khớp nhau nên người dùng chưa thấy cảnh báo sai.
  Căn cứ: Hậu quả nhẹ: chưa có ca sai nào ở dạng khai thật, không mất dữ liệu; chỉ là bài kiểm tra chưa đủ rộng, và việc đo thêm tầng thước đang bị đóng băng theo luật chiều rộng.
  file: `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 + 1 (âm-tính-một-mình, đo hồ sơ thay vì cây): vế «không bản nào bị sửa» của MT-3 giờ là phép diff giữa hai commit lịch sử đều đọc từ chữ của hồ sơ, assert rỗng mà không có đối chứng dương**
  Người dùng thấy gì: Bài kiểm tra của một hồ sơ cũ chỉ so hai mốc lịch sử đã cố định, nên không bắt được việc ai đó sửa các tệp này về sau. Nó cũng không phân biệt được «không ai sửa» với «phép so sánh không nhìn vào đâu».
  Căn cứ: Hậu quả nhẹ với người dùng: không mất dữ liệu, lưới thật vẫn chạy ở nơi khác; chỉ là một bài kiểm tra cũ yếu hơn vẻ ngoài, sửa sau cũng rẻ.
  file: `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **MT-3 fails at HEAD: the repin moved verified_commit onto a commit that already has this round's changes to the merge check (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một bài kiểm của hồ sơ khác đang đỏ, nên kiểm tra tự động của kho sẽ báo lỗi dù hồ sơ ấy không hỏng thật. Người dùng sẽ thấy CI đỏ và bằng chứng đã ký của hồ sơ đó không khớp với bài kiểm của chính nó.
  Căn cứ: Hậu quả vừa phải: không mất dữ liệu nhưng chặn gộp bằng CI đỏ, và sửa bằng một lần ghim lại hồ sơ kia là rẻ.
  file: `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
  severity: high
  Đề xuất: new-contract

- **Cross-layer rule now splits on every comma, including commas in descriptive text: possible false green (r1)**
  Người dùng thấy gì: Nếu một tiêu chí có chú thích chứa dấu phẩy và nhắc tên tiêu chí khác, kiểm tra có thể coi tiêu chí kia là đã được đo trong khi chưa có phép đo nào. Hồ sơ có thể qua kiểm tra mà thiếu một phép đo.
  Căn cứ: Hiếm gặp, chỉ xảy ra với cách viết chú thích đặc biệt, và người đọc hồ sơ vẫn có thể thấy khi rà tay.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: low
  Đề xuất: known-limits

- **tep_chu_ho_so declared as a scalar is silently ignored, with no NOTE (r1)**
  Người dùng thấy gì: Nếu chủ kho khai khoá tệp chữ thành một giá trị đơn thay vì danh sách, khai báo bị bỏ qua mà không có lời nhắc. Kho vẫn bị đòi ghim lại khi sửa tệp chữ như cũ, nên chủ kho tưởng đã cấu hình xong mà không thấy tác dụng.
  Căn cứ: Không gây mất dữ liệu hay gộp nhầm, chỉ thiếu một dòng nhắc; chủ kho tự sửa được bằng cách khai lại thành danh sách.
  file: `plugins/acceptance-gate/lib/evidence-core.cjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình): mutant LS-5 chỉ assert kiemTen(...) === false, không có đối chứng trên bản sao nguyên vẹn và không ghim thông điệp (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một bài kiểm có thể báo xanh dù nó chưa thật sự chạy được trên bản sao thử. Người dùng có thể tin nhầm rằng lỗi đã được bắt trong khi bài kiểm chưa chứng minh điều đó.
  Căn cứ: Không ảnh hưởng người dùng cuối trực tiếp, chỉ làm bằng chứng yếu hơn; vá thêm vài dòng kiểm là rẻ.
  file: `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 1 (đo dữ liệu trung gian thay vì đầu ra người thấy): LS-7 chỉ đọc khoá paths_sai_dang của --extract, không đo cờ vàng trên thẻ Cổng Bằng chứng (r1 · tệp đã đổi)**
  Người dùng thấy gì: Không bài kiểm nào xác nhận cờ vàng cảnh báo thật sự hiện trên thẻ mà người ký đọc. Nếu dòng cờ bị gỡ nhầm sau này, bài kiểm vẫn xanh và người ký sẽ không thấy cảnh báo.
  Căn cứ: Hiện cờ vẫn đang hiện đúng, nên chưa có hại; rủi ro chỉ ở lần sửa sau và có thể thêm kiểm sau với giá thấp.
  file: `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4/5 (chiều đỏ âm-tính-một-mình, ma trận không có cột kỳ vọng viết trước): LS-7 không assert ô 14a của bản mới PHẢI có dòng cảnh báo (r1 · tệp đã đổi)**
  Người dùng thấy gì: Bài kiểm không buộc bản mới phải cảnh báo đúng ca đường dẫn có gạch chéo cuối. Nếu cách nhận dạng đường dẫn trôi đi, cả phép đo lẫn bản mới cùng im và bài kiểm vẫn xanh nên cảnh báo có thể mất mà không ai hay.
  Căn cứ: Rủi ro chỉ xuất hiện khi mã nhận dạng thay đổi sau này; hậu quả nhẹ và thêm một ô kiểm bắt buộc là rẻ.
  file: `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
