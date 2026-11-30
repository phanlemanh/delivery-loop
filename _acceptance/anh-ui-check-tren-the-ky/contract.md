---
schema_version: 1
feature: Người ký Cổng Bằng chứng mở thẻ hay trang bằng chứng của một hồ sơ có ui-check và thấy ngay ảnh từng frame kèm tên tệp, đúng thứ tự bước, kể cả khi trang được gửi sang máy khác
slug: anh-ui-check-tren-the-ky
owner: phanlemanh@gmail.com
risk_tier: T2      # scripts/gate-card.js + scripts/evidence-page.js + scripts/anh-ho-so.cjs + commands/acceptance-card.md + ca test — không chạm lib/**, hook, lưới trước-gộp
surfaces: [cli, ui]
status: machine-cleared
design_doc: _acceptance/anh-ui-check-tren-the-ky/design.md
approved_by: Phan Le Manh
approved_at: 2026-11-30T11:19:57Z
---

# Acceptance Contract: anh-ui-check-tren-the-ky

## Context

Hàng AN1 của lộ trình kit, đợt `moc-b-2911`; Cổng Đáng ký build ở thẻ khởi tạo đợt 30/11. Trang bằng chứng in ảnh
ui-check bằng đường tương đối nên mất ảnh khi gửi sang máy khác; thẻ Cổng Bằng chứng không nói ảnh nào; khung sắp theo
chữ (`step10` trước `step2`) và hiện thành trình chiếu tự chạy. Thiết kế và lối đã loại: `design_doc`.

Kho thử trong mọi ca do code sinh trong lượt (thư mục tạm): hợp đồng từ `CONTRACT-FRONTMATTER-TEMPLATE`, báo cáo từ vùng
chép của `evidence-report-template.md` + khối `UI-CHECK-BLOCK-TEMPLATE` (cùng bộ dựng của ca LNT4/LNT7), mỗi tệp khung
là 8 byte chữ ký PNG cộng một byte riêng của khung — hai khung không bao giờ trùng bytes. «Commit gốc của vòng» =
`cb0306df`, bung bằng `git archive` trọn `plugins/acceptance-gate/{scripts,lib,skills}` trong lượt.

## Criteria

- AC-1: Given hồ sơ có eval ui-check E10 đạt với tám khung `evidence/E10-step1.png` … `E10-step8.png` và eval ui-check E12 đạt với đúng một khung, When vẽ trang bằng chứng rồi chép RIÊNG `evidence-page.html` sang một thư mục tạm khác không có `evidence/`, Then khối E10 của bản chép có đúng tám ảnh và khối E12 đúng một, mỗi ảnh là data URI mà bytes giải mã BẰNG bytes của tệp khung nó gắn tên (`data-tep`), tập `data-tep` của mỗi eval BẰNG `frames` của bộ xét `khungAnh` (cùng thứ tự), và trang không có `src` nào tương đối hay `http`.
- AC-2: Given hồ sơ của AC-1, When vẽ trang bằng chứng, Then khối E10 hiện tám khung cùng lúc (không phần tử trình chiếu `slide`), khung thứ i mang chú thích «Bước i/8» và đường `evidence/<tệp>` BẰNG `data-tep` của chính ảnh ấy, và mục «Bằng chứng» mở sẵn khi trang được mở.
- AC-3: Given eval ui-check E11 có bốn khung `E11-step1.png`, `E11-step10.png`, `E11-step2.png`, `E11-step9.png` và `screenshot:` trỏ `evidence/E11-step10.png`, When vẽ trang bằng chứng và thẻ Cổng Bằng chứng, Then trên cả trang lẫn thẻ bốn khung đứng theo số bước 1, 2, 9, 10 (so vị trí, không so chuỗi có mặt).
- AC-4: Given hồ sơ có E10 (tám khung) và E11 (AC-3) cùng đạt, When dựng thẻ Cổng Bằng chứng (HTML), Then thẻ có đúng một dòng «Khung ảnh ui-check» mà với mỗi eval đạt, danh sách đường in sau mã eval BẰNG danh sách `frames` của bộ xét `khungAnh` cho eval đó (cùng thứ tự); dòng «Bằng chứng lớp nhìn-thấy: 2 eval ui-check đạt (E10, E11) — xem frame ở trang bằng chứng.» giữ nguyên chữ; hồ sơ không có khung nào thì thẻ không có dòng «Khung ảnh ui-check».
- AC-5: Given các fixture không có khung ảnh nào — không eval ui-check · mặt cli · ui-check exit ≠ 0 · ui-check không khai `screenshot:` · cả hai · đã bỏ ui-observed bằng dòng descope · `screenshot:` trỏ thư mục lượt chấm — và hai hồ sơ có khung (một khung · E10 + E11 của AC-4), When dựng thẻ HTML, `--extract` và trang bằng chứng bằng bộ vẽ của cây và bộ vẽ ở commit gốc của vòng, Then với mọi fixture không khung ba đầu ra giống từng byte; với hai hồ sơ có khung `--extract` giống từng byte, và thẻ HTML của cây gỡ đúng một dòng «Khung ảnh ui-check» thì giống từng byte thẻ của commit gốc.
- AC-6: Given ma trận luật ảnh sẵn có (LNT7: 6 hàng đạt · 13 hàng thiếu · trộn · không khai), When chạy với phép so ảnh mới — mỗi ảnh trên trang là data URI mà bytes BẰNG bytes tệp `data-tep` có thật dưới `evidence/` của hồ sơ, và tập `data-tep` của mỗi eval BẰNG `frames` của `khungAnh` —, Then mọi hàng khớp thẻ như trước: chỉ khung có thật được nhúng và liệt; giá trị bị loại không thành ảnh hay đường trên thẻ, cờ «Thiếu ảnh» giữ nguyên.
- AC-7: Given bản sao trọn `plugins/acceptance-gate/{scripts,lib,skills}` của cây, When chạy các phép đo AC-1…AC-6 trên bản sao chưa tiêm rồi trên chín bản tiêm, Then bản chưa tiêm xanh và mỗi bản tiêm đỏ với thông điệp ghim nêu đúng ca: (a) bỏ sắp tự nhiên → «thứ tự E11» · (b) tắt nhúng, giữ `src` tương đối → «bản chép E10 0/8 ảnh nhúng» · (c) bỏ dòng «Khung ảnh ui-check» trên thẻ → «thẻ thiếu dòng Khung ảnh» · (d) in CSS khung vô điều kiện → «đổi byte: <fixture> trang» · (e) mỗi ảnh nhúng bytes của khung kế bên → «bản chép E10 bytes lệch data-tep» · (f) chú thích in tên khung kế bên → «chú thích lệch data-tep» · (g) bỏ `open` của mục «Bằng chứng» → «Bằng chứng không mở sẵn» · (h) trang vẽ cả giá trị bị loại thành ảnh → hàng «trang tron» của ma trận LNT7 nêu «E11 img 1» · (i) thẻ có khung thêm một dòng khác → «thẻ có khung đổi ngoài dòng Khung ảnh».
- AC-8: Given hồ sơ mẫu tám khung có hình khác nhau (do `rang/dung-mau.mjs` sinh) và trang bằng chứng của nó đã chép riêng sang thư mục khác, When mở bản chép trong trình duyệt ở khổ 1280×800, Then nhìn thấy mục «Bằng chứng» mở sẵn, khối E10 hiện tám ảnh không vỡ, đúng thứ tự Bước 1/8 … 8/8 kèm tên tệp, khối E11 theo thứ tự bước 1, 2, 9, 10. (ui-observed)

## Coverage

Bốn trục dưới dựng tay từ bốn vế của ngưỡng, không gọi skill `morphological-scan` (dòng descope «bỏ coverage-scan» ở
sổ quyết định). Chân sản phẩm: ngưỡng của ô cơ hội `[SUY-TỪ-REPO: _acceptance/anh-ui-check-tren-the-ky/opportunity.md]`, luật ảnh có thật
`[SUY-TỪ-REPO: plugins/acceptance-gate/scripts/anh-ho-so.cjs]`. Chân ngành: `[NGÀNH: Playwright HTML reporter — tệp
đính kèm đóng gói cùng báo cáo]`, `[NGÀNH: data URI — RFC 2397]`.

- Trục A — mặt đọc: trang tại chỗ · trang chép sang nơi khác · thẻ HTML · `--extract` [thước CE: câu giao của hàng AN1] → AC-1, AC-2, AC-4, AC-5
- Trục B — tập khung: 0 · 1 · tám · tên có số hai chữ số · ảnh khai không đứng đầu thứ tự [thước CE: ca `truong-tep` 8 khung] → AC-1, AC-3, AC-5
- Trục C — luật ảnh: có thật · bị loại (13 lý do sẵn có) · không khai [thước CE: ma trận LNT7] → AC-6
- Trục D — kho: không ui-check · ui-check không khung · có khung [thước CE: luật «cân trên mọi kho» 26/09] → AC-5

Bảng Trục A × Trục B (ô → AC, hoặc lý do bỏ):

| Mặt đọc \ Tập khung | 0 | 1 | tám | số hai chữ số · ảnh khai không đứng đầu |
|---|---|---|---|---|
| trang tại chỗ | AC-5 | AC-6 (6 hàng đạt) | AC-2 | AC-3 |
| trang chép đi | AC-5 (không ảnh để mất) | AC-1 (E12) | AC-1 | bỏ — thứ tự không phụ thuộc chỗ trang nằm; AC-3 + AC-1 đủ |
| thẻ HTML | AC-5 | AC-5 (một khung) | AC-4 | AC-3, AC-4 |
| `--extract` | AC-5 | AC-5 (một khung) | AC-5 | AC-5 (E10 + E11) |
- Chiều đỏ của từng phép đo mới → AC-7; mắt người trên bản chép → AC-8.
- Later: nhúng ảnh vào thẻ; trần dung lượng trang. Never: nén hay đổi cỡ ảnh; sửa ảnh của hồ sơ đã ký.

## Đường đo

Bốn vế của ngưỡng ở ô cơ hội, mỗi vế một thước — số in ra từ ca đo của lượt chấm:

- «trang chép sang thư mục khác vẫn hiện đủ tám ảnh» — dòng `LNT11 ban-chep E10 nhung 8/8 · bytes khop 8/8` (máy) và ảnh chụp bản chép của E8 (nhìn) · AC-1, AC-8
- «thẻ Cổng Bằng chứng liệt đường dẫn từng frame» — dòng `LNT12 the dong-khung 1 · E10 8=khungAnh` · AC-4
- «step10 đứng sau step2» — dòng `LNT12 thu-tu E11 · trang 1,2,9,10 · the 1,2,9,10` · AC-3
- «hồ sơ không có ui-check thì thẻ và trang không đổi byte» — dòng `LNT13 khong-khung 7/7 giong byte` · AC-5

## Out of scope

- Bên viết ảnh (tác tử chấm ui-check, chép ảnh từ thư mục lượt chấm về hồ sơ) — vòng này chỉ làm bên đọc.
- Thư mục con trong `evidence/`, ảnh SVG, kiểm nội dung ảnh — luật ảnh có thật giữ nguyên.
- Trần dung lượng trang hay nén ảnh: trang nặng thêm đúng cỡ ảnh (base64 ≈ 4/3); tám ảnh của ca gốc ~490 KB.
- Vẽ lại thẻ hay trang của hồ sơ đã ký ở kho nào — chúng đổi khi được vẽ lại bằng bản mới.

## Notes

- Trong kho kit `_acceptance/*/evidence-page.html` nằm trong `.gitignore` — trang nặng thêm không vào lịch sử git.
- Ca đo: `tests/plugins/lop-nhin-thay.test.mjs` LNT11 (AC-1, AC-2) · LNT12 (AC-3, AC-4) · LNT13 (AC-5) · LNT7 + LNT9 (AC-6) ·
  LNT14 (AC-7); lệnh chạy riêng của hồ sơ: `bash _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh <ca>`. Tệp ca tự xuất
  danh sách qua `--ids` nên ca mới vào suite plugins.
- Hai phép so của hồ sơ đã ký `anh-co-that-trong-ho-so` đổi theo thiết kế: LNT7 so ảnh trên trang theo quan hệ bytes
  (thay vì đường tương đối có thật); LNT8 thu phép so byte của fixture `anh-that` (có khung) về `--extract`.
- Ngoài-1 (máy định tuyến 2026-11-30, đề xuất S4 known-limits): Khi chấm lại hồ sơ này, ảnh chụp của bước nghiệm thu bằng mắt có thể hiện sai thứ tự hoặc lẫn ảnh cũ trên trang bằng chứng, nên người ký có thể xem nhầm bước. Bản thân tính năng hiển thị ảnh cho các hồ sơ khác không bị ảnh hưởng. — `_acceptance/anh-ui-check-tren-the-ky/evals.yaml`
- Ngoài-2 (máy định tuyến 2026-11-30, đề xuất S4 known-limits): Phép kiểm tra phát hiện khung ảnh bị lặp hay thiếu chưa có ca thử chứng minh nó thật sự báo đỏ. Nếu sau này nó bị vô hiệu mà không ai hay, ảnh lặp hoặc thiếu trên thẻ ký có thể lọt qua. — `tests/plugins/lop-nhin-thay.test.mjs`
- Ngoài-3 (máy định tuyến 2026-11-30, đề xuất S4 known-limits): Phép kiểm tra khung ảnh lặp, thiếu hay thừa chưa có ca thử tái lập được để chứng minh nó báo đỏ đúng lúc. Nếu nó vô tình hỏng, người ký có thể không biết thẻ đang thiếu hoặc thừa ảnh. — `tests/plugins/lop-nhin-thay.test.mjs`
- Ngoài-5 (máy định tuyến 2026-11-30, đề xuất S4 known-limits): Một số tài liệu hướng dẫn vẫn nói trang bằng chứng chiếu ảnh tuần tự, trong khi giờ mọi ảnh hiện cùng lúc. Người đọc tài liệu có thể hiểu sai cách trang trông ra sao, nhưng kết quả chấm không bị ảnh hưởng. — `plugins/acceptance-gate/skills/acceptance/SKILL.md`
- Ngoài-6 (máy định tuyến 2026-11-30, đề xuất S4 known-limits): Nếu một tệp ảnh bỗng không đọc được lúc dựng trang, trang vẫn tạo ra nhưng ảnh đó sẽ vỡ khi gửi sang máy khác mà không có cảnh báo. Tình huống này hiếm. — `plugins/acceptance-gate/scripts/anh-ho-so.cjs`
- Ngoài-7 (máy định tuyến 2026-11-30, đề xuất S4 known-limits): Hồ sơ mẫu dùng để chụp ảnh nghiệm thu được dựng tay nên không phát hiện được nếu bên ghi và bên đọc ảnh sau này lệch nhau. Người ký vẫn thấy đúng ảnh của hồ sơ mẫu. — `_acceptance/anh-ui-check-tren-the-ky/rang/dung-mau.mjs`
- Ngoài-8 (máy định tuyến 2026-11-30, đề xuất S4 known-limits): Phép kiểm xác nhận trang không còn trình chiếu và không có liên kết ngoài chưa từng được thử ở chiều đỏ, nên nếu trình chiếu quay lại có thể không bị bắt. Hiện trang vẫn đúng. — `tests/plugins/lop-nhin-thay.test.mjs`
