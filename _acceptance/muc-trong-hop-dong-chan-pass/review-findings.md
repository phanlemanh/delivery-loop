## Trong hợp đồng

- **BLOCKED kèm mục trong hợp đồng mức vừa/thấp vẫn bị coi là «REJECT về bản chất», nên máy tự sửa thứ luật mới giao cho người quyết** — `plugins/feature-loop/skills/feature-loop/SKILL.md:521` · medium · AC: AC-8
  Vòng này chuyển mục trong hợp đồng mức vừa/thấp thành PENDING-JUDGMENT, nghĩa là «KHÔNG sửa trong round này, người chọn trả lại hay ghi giới hạn» (SKILL dòng 540 mới, gate-card). Nhưng đoạn BLOCKED, chính đoạn vòng này sửa ở dòng 521, vẫn giữ câu «Lượt BLOCKED còn finding trong hợp đồng (`rejectFindings`) là REJECT về bản chất: sửa như REJECT rồi chấm round kế». `rejectFindings` trong acceptance-verify.js:2161 gồm mọi mức (`inContract && !unverified`). Phía đọc s4-args.mjs:596-602 cũng còn chú thích «Finding sửa-được = ĐÚNG tập bộ chấm dùng để REJECT (inContract ∧ ¬unverified)», trong khi tập bộ chấm REJECT giờ chỉ còn mục mức nặng (`triageHighInContract`). Hậu quả: một lượt BLOCKED vì hạ tầng mà chỉ có mục vừa/thấp sẽ không được thử lại cùng round, round bị tính vào trần, và phiên được dặn tự sửa các mục ấy. Đó đúng là lối người quyết mà luật mới vừa đóng lại. Bên viết (verdict) và bên đọc (s4-args, SKILL) đã lệch nhau ở chính khối vòng này chạm.
- **Hồ sơ mới thật không bao giờ in khối «Trong hợp đồng» kèm hai lối; MT-4 chỉ đo đường không có sổ chấm** — `plugins/acceptance-gate/scripts/gate-card.js:1266` · medium · AC: AC-4
  `trongHopDongVua = hienMucMo ? (coBang ? [] : parseTrongHopDong(...)) : []`. Mọi lượt chấm của workflow mới đều ghi một dòng `bang-dieu-kien` vào run-log (khối DUNG-BANG), nên với hồ sơ thật thì `coBang` luôn đúng. Khi đó khối `data-khoi="trong-hop-dong"` với chữ «trả lại để máy sửa · ghi giới hạn rồi ký» (thay đổi AC-4 ở dòng 1557) không bao giờ được in. Thẻ chỉ còn một hàng bảng «Mục còn mở — trong hợp đồng, mức vừa — đỏ (1) · <tiêu đề>»: không có tệp, không có AC, không nêu hai lối. Tôi đã kiểm bằng cách chạy acceptance-verify.js thật qua harness với một mục trong hợp đồng mức vừa, ghi `result.runLog` vào run-log.jsonl rồi chạy gate-card.js. Kết quả: verdict PENDING-JUDGMENT, HTML không có `data-khoi="trong-hop-dong"` và không có «trả lại để máy sửa». MT-4 (tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs, hàm `hoSo`) xanh chỉ vì hồ sơ dựng tay không có run-log.jsonl. Tức là phép đo không gắn vào vật thật được giao: nó đo đường đọc-cũ, còn hồ sơ mới thì không đi đường đó. SKILL.md (Gate 2) và AC-4 hứa «thẻ in khối Trong hợp đồng — tên · tệp · AC từng mục» với hai lối, nhưng điều này chỉ đúng với hồ sơ đời cũ chưa có bảng.
- **Lần chạy lại cùng lượt 1 sau BLOCKED không mang mục ngoài hợp đồng: carry-plan không bao giờ chạy ở lượt 1** — `plugins/feature-loop/skills/feature-loop/SKILL.md:518` · medium · AC: AC-5
  SKILL.md mới viết: «Lần chạy lại — cùng round hay round kế — mang mọi mục ngoài hợp đồng của lần chấm gần nhất đã tới bước phân loại…, kể cả lần BLOCKED» (AC-5 cũng nói «lượt N» không giới hạn). Nhưng s4-args.mjs chỉ gọi carry-plan khi có `--carry-anchor`, và cờ này chỉ bắt buộc khi `round >= 2` (s4-args.mjs:660-663). CLI carry-plan cũng từ chối `--round < 2` (carry-plan.mjs:459, «--round phải là số nguyên ≥ 2»). Lượt 1 bị BLOCKED vì hạ tầng thì `s4-args` đánh CÙNG round 1, nên lần chạy lại không có carriedFindings nào. Các mục ngoài hợp đồng mà lần BLOCKED đã phân loại bị bỏ im lặng; tác tử tìm lỗi là LLM nên không chắc tìm lại được, đúng lớp «mất mục ở chỗ người phải quyết» mà nhánh `nguonTs` mới sinh ra để chữa. Các ca MT-5/MT-6 chỉ gọi `plan()` trực tiếp với round ≥ 2, nên không phủ đường thật đi qua s4-args ở lượt 1.
- **Hình dạng 2: fixture viết tay đúng khuôn bên đọc, không khứ hồi. MT-4 dựng hồ sơ thiếu run-log của bên viết nên đo một nhánh thẻ mà đầu ra thật không bao giờ tới** — `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs:79` · high · AC: AC-4
  `hoSo()` (dòng 76–85) chỉ ghi contract.md, evidence-report.md và review-findings.md lấy từ `result`. Nó bỏ `result.runLog`, trong khi SKILL dặn vòng chính append runLog vào run-log.jsonl TRƯỚC khi ghi báo cáo. Bên viết (acceptance-verify.js, khối DUNG-BANG dòng 2430) luôn đẩy một dòng `kind: 'bang-dieu-kien'` trong mọi lượt chấm. Bên đọc gate-card.js gán `trongHopDongVua = hienMucMo ? (coBang ? [] : parseTrongHopDong(...)) : []`, nên khi có bảng thì khối «Trong hợp đồng» không in. Vì hồ sơ của MT-4 không có run-log, `coBang` luôn false, và ba assert sau chỉ đi qua nhánh hồ sơ không bảng: `assert.ok(k, ...)`, `trong_hop_dong_vua` dài 2, tiêu đề có «trả lại để máy sửa» và «ghi giới hạn rồi ký». Thực nghiệm khứ hồi: chép file test vào scratchpad, sửa duy nhất để `hoSo` ghi thêm `result.runLog` vào run-log.jsonl. Khi đó MT-4 đỏ với «verified: thẻ không có khối «Trong hợp đồng»». Thẻ chỉ in bảng «Điều kiện của PASS — Mục còn mở — trong hợp đồng, mức vừa — đỏ (1) · so chuoi tho»: không có tệp, không có AC, không có hai lối của người. Bản gốc của test thì xanh. Như vậy MT-4 (E4, AC-4) xanh trên một hình dạng hồ sơ không lượt chấm hiện hành nào sinh ra. Lời hứa của AC-4 (thẻ liệt tên · tệp · AC, tiêu đề nêu hai lối) chưa được đo trên đầu ra thật của bên viết.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **MT-3 so cây đang chạy với sha gốc vòng, nên lần sửa hợp lệ kế tiếp của khong-can-nguoi.mjs hoặc pre-merge-check.sh sẽ làm CI đỏ mãi**
  Người dùng thấy gì: Về sau, khi ai đó sửa hợp lệ hai công cụ thông máy, bộ kiểm tra thường trực sẽ báo đỏ dù sản phẩm đúng, làm đội mất thời gian tìm lỗi không có thật.
  Căn cứ: Không ảnh hưởng người dùng cuối, chỉ gây báo đỏ giả cho người bảo trì; ghi lại để người sửa sau biết, sửa lúc đó vẫn rẻ.
  file: `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Thẻ mời người chọn từng mục giữa «trả lại để máy sửa» và «ghi giới hạn rồi ký», nhưng lệnh ký không nhận được lựa chọn ấy và không ghi nó vào đâu**
  Người dùng thấy gì: Người ký được mời chọn «ghi giới hạn rồi ký» nhưng chữ ký không ghi lại lựa chọn đó, nên mục có thể được nâng lên đạt mà không để lại dấu vết là đã chấp nhận giới hạn.
  Căn cứ: Mất dấu vết quyết định của người ký, khó tra lại về sau; sửa cần đổi cả lệnh ký nên nên làm thành một việc riêng.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: medium
  Đề xuất: new-contract

- **Fixture chép nguyên văn sổ _acceptance/ của kho sản phẩm onehub-inventory vào kho kit**
  Người dùng thấy gì: Kho công cụ chung đang chứa nội dung hồ sơ thật của một sản phẩm khác, nên người dùng kho khác có thể thấy dữ liệu không thuộc về họ.
  Căn cứ: Là rò thông tin sản phẩm vào kho dùng chung và trái nguyên tắc của kho, nhưng không mất dữ liệu; ẩn danh lại sau vẫn làm được.
  file: `tests/fixtures/muc-trong-hop-dong-chan-pass/nhap-excel-r3.jsonl`
  severity: medium
  Đề xuất: new-contract

- **Chú thích cũ còn nói ngược luật mới ở gate-card và carry-plan**
  Người dùng thấy gì: Người bảo trì sau này đọc ghi chú cũ có thể hiểu sai cách công cụ hoạt động, còn người dùng cuối không bị ảnh hưởng.
  Căn cứ: Hậu quả nhẹ, chỉ gây hiểu nhầm cho người sửa mã; sửa rẻ nhưng lúc nào làm cũng được.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 3: assert «chuỗi có mặt» trong khi lời hứa là quan hệ giữa mục, mục «Trong hợp đồng» và AC của nó (MT-1)**
  Người dùng thấy gì: Bộ kiểm tra có thể không phát hiện nếu một mục bị mất mã tiêu chí hoặc nằm sai chỗ trong báo cáo lỗi.
  Căn cứ: Rủi ro thấp và chỉ khi mã đổi về sau; người dùng vẫn thấy báo cáo đúng hôm nay.
  file: `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5: dòng đếm ma trận «N/N hàng» tự xưng, không đếm assert thật**
  Người dùng thấy gì: Dòng báo «đủ N/N hàng» của bộ kiểm tra luôn hiện đủ dù có hàng không được kiểm thật, nên người đọc có thể tin quá mức.
  Căn cứ: Chỉ làm người bảo trì tin hơi quá về độ phủ; không ảnh hưởng người dùng, ghi nhận là giới hạn là đủ.
  file: `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
  severity: low
  Đề xuất: known-limits

⚠ Cụm ngoài vùng phủ: 2/10 lỗi rơi vào file không bộ đo nào phủ (plugins/feature-loop/skills/feature-loop/SKILL.md) — dừng và quyết: mở rộng hợp đồng hay rút phạm vi.
