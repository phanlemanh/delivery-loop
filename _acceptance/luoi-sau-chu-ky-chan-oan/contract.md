---
schema_version: 1
feature: Lưới chạy sau chữ ký không chặn oan hồ sơ đã ký — chỉ đỏ khi vật hay thước của hồ sơ thật sự lệch, và khi chặn thì lời chặn chỉ đúng lối ra máy tự đi được
slug: luoi-sau-chu-ky-chan-oan
owner: phanlemanh@gmail.com
risk_tier: T3
surfaces: [cli, docs]
status: signed-off
design_doc: _acceptance/luoi-sau-chu-ky-chan-oan/design.md
approved_by: Manh Phan
approved_at: 2026-12-14T13:58:58Z
---

# Acceptance Contract: luoi-sau-chu-ky-chan-oan

## Context

Gốc: ô `_acceptance/luoi-sau-chu-ky-chan-oan/opportunity.md` (Cổng Đáng `build`, chủ kho 14/12; issue #138 mục 4 và
10, #4 mục 18, #93). Sáu ca thật: NM8 và NM7 (`_acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/`, hạt giống
`docs/plans/2026-12-12-hat-giong-khe-kit-tu-dot-nhieu-may-buoc-2-1112.md` mục C), hàng 1h
(`onehub-inventory/_acceptance/so-do-moi-vong/`), PR #219 (`onehub-inventory/_acceptance/mot-cho-cai-dat/`), PR #217 E6
(`onehub-inventory/_acceptance/e2e-main-het-gio/`), hàng 14a E1K (`onehub-inventory/_acceptance/ghi-cuoc-goi/`). Hạng T3:
vòng chạm `plugins/acceptance-gate/lib/**` và `pre-merge-check.sh`. Thiết kế: design doc ở frontmatter.

«Hồ sơ đã ký» = `status` là `signed-off` hoặc `machine-cleared`. «Móc» = `truoc-khi-day.mjs --hook`. «Lưới» =
`pre-merge-check.sh`. «Trước vòng» = mã ở commit gốc của vòng.

## Criteria

- **AC-1:** Given hồ sơ đã ký trên nhánh việc, nhánh gộp nhánh chính sau `verified_commit`, và mọi tệp bằng chứng cũ của
  hồ sơ có nội dung trên cây gộp trùng đỉnh nhánh chính (ca NM8), When móc xét lệnh `git push`, Then móc thoát 0, in hồ sơ
  dưới «dở theo thiết kế» với nhãn `[da-ky-cho-ghim-lai]` và một dòng nói lối ra «ghim lại hồ sơ rồi đẩy commit ghim lại»;
  và lưới chạy trên đúng cây gộp ấy vẫn thoát khác 0 với dòng «evidence is stale» của hồ sơ.
- **AC-2:** Given cùng kho của AC-1 nhưng (a) nhánh tự đổi một tệp vật sau `verified_commit` (nội dung khác nhánh chính),
  (b) hồ sơ còn `verified` chưa ký, hay (c) nhánh không gộp nhánh chính mà tự đổi vật sau ký, When móc xét lệnh `git push`,
  Then (a)(c) móc thoát 2 và đầu ra trùng từng byte với móc trước vòng; (b) phán quyết và đầu ra trùng móc trước vòng.
- **AC-3:** Given cây gộp có một vi phạm tránh được và lệnh Bash có `git commit` đứng trước `git push` trong cùng lệnh (ca
  NM7: `git commit -m x && git push`), When móc xét lệnh, Then stderr là đầu ra trước vòng cộng đúng một dòng cuối bảo tách
  commit và đẩy thành hai lệnh; lệnh chỉ có `git push` (cùng kho) → stderr trùng từng byte với trước vòng; móc cho đi →
  không dòng nào thêm.
- **AC-4:** Given kho khai `tep_chu_ho_so: [so-do-vong.json]` trong `_acceptance/config.yaml`, hồ sơ đã ký, và PR chỉ đổi
  `_acceptance/<hồ sơ>/so-do-vong.json` (ca hàng 1h), When lưới chạy với base, Then lưới không in dòng «evidence is stale»
  nào cho hồ sơ ấy và in dòng NOTE «sửa tệp chữ» gọi tên `so-do-vong.json`; cùng kho KHÔNG khai khoá → lưới in «evidence is
  stale» như trước vòng, và đầu ra trùng từng byte với lưới trước vòng.
- **AC-5:** Given kho khai `tep_chu_ho_so`, When (a) PR đổi `so-do-vong.json` cùng một tệp vật của hồ sơ, (b) `paths` của
  một eval phủ `so-do-vong.json`, (c) khoá có mục sai dạng (`rang/x.json`, `*.json`, hay tên tệp khuôn vật của kit như `contract.md`, `run-log.jsonl`),
  (d) PR vừa thêm khoá vào `config.yaml` vừa đổi `so-do-vong.json`, Then (a)(b)(d) hồ sơ bị xét bằng chứng cũ như kho không
  khai (khoá đọc ở nhánh chính, không ở đỉnh PR); (c) mục sai bị bỏ — tệp mang tên ấy vẫn là vật — và lưới in một dòng NOTE
  gọi tên từng mục bị bỏ; mục đúng dạng trong cùng khoá vẫn có hiệu lực. Tên cấm là mọi tên của một khối danh sách đóng
  trong mã của kit (tệp khuôn vật của hồ sơ), không chép tay ở nơi thứ hai.
- **AC-6:** Given hồ sơ có tiêu chí tag `(cross-layer)` và eval `layer: backend-effect` khai `criterion` là
  danh sách, When lưới xét luật cross-layer, Then ma trận viết trước cho đúng: `AC-1, AC-2, AC-3` phủ AC-3 (ca PR #219) ·
  `[AC-1, AC-3]` phủ AC-3 · `AC-7 (ghi sổ phía sau)` phủ AC-7 · `AC-16` KHÔNG phủ AC-1 · `AC-2, AC-16` KHÔNG phủ AC-1 ·
  `AC-1, AC-16` phủ AC-1 lẫn AC-16 — ô «phủ» không có dòng VIOLATION cross-layer, ô «không phủ» có đúng dòng ấy.
- **AC-7:** Given `evals.yaml` có một khai báo làm bộ lọc bằng chứng cũ theo `paths` lùi về luật «mọi vật đổi là cũ» —
  mục `paths` sai dạng (gạch chéo cuối như ca 14a `"src/modules/listings/ui/record-parts/"`, `./`, khoảng trắng, glob khớp
  thư mục) hay eval `judgment`/`ui-check` không khai `paths` và không tự khai `not-run` (ca PR #217 E6), When sinh args
  lượt chấm (`s4-args.mjs`) và dựng thẻ Cổng Bằng chứng, Then `s4-args` in một dòng cảnh báo mỗi mục gọi tên eval, mục và
  vì sao CI sau ký sẽ coi mọi vật đổi là cũ — khi và chỉ khi bộ lọc thật lùi về luật cũ vì đúng mục ấy; thẻ in một cờ vàng
  liệt cùng các mục; `evals.yaml` lành (mọi mục đúng dạng,
  eval judgment có `paths` hay tự khai `not-run`) → không dòng nào thêm, và tệp args trùng từng byte với trước vòng.
- **AC-8 (judgment):** Given chữ người đọc của vòng — mục chưa phát hành của `CHANGELOG.md`, mục mô tả luật tệp chữ và móc
  trước khi đẩy trong `GUIDE.md`, When đọc cùng hợp đồng này, Then chúng nói đúng bốn điều: lớp «đã ký, chờ ghim lại» của
  móc và điều kiện của nó (CI vẫn chặn), dòng gợi ý tách lệnh, khoá `tep_chu_ho_so` (dạng mục, mục bị bỏ, kho không khai thì
  không đổi), luật cross-layer đọc mọi mã — và không câu nào nói hồ sơ đã ký được gộp khi bằng chứng còn cũ.

## Coverage

Trục quét (preset risk-premortem rút gọn, quét tay trong design): **ngả** {móc · tệp chữ · cross-layer · cờ paths} ×
**trạng thái hồ sơ** {đã ký · verified chưa ký} × **nguồn thay đổi sau ký** {nhánh chính · nhánh tự đổi · chỉ tệp chữ} ×
**hình dạng khai** {kho không khai · khai đúng · khai sai}. Thước CE: mỗi ngả có ca thật (chiều đỏ trên mã trước vòng) và
ca đối chứng vật-đổi-thật giữ phán quyết trước vòng — ngả móc: AC-1/AC-2 (ba đối chứng), AC-3; tệp chữ: AC-4/AC-5; cross-
layer: AC-6 (ba ô «không phủ»); cờ paths: AC-7 (ô lành). Ô «verified chưa ký × nhánh chính» → AC-2(b). `[CE chưa kiểm
chứng]` ở ô «tệp chữ × hồ sơ chưa ký» — luật tệp chữ áp như nhau mọi trạng thái từ trước vòng; vòng không đổi nhánh ấy.

## Đường đo

- Sáu ca thật qua, ca khai sai lên cờ lúc chấm — số từ: dựng lại trên kho mẫu mã sinh, hình dạng chép từ hồ sơ thật ·
  AC-1, AC-3, AC-4, AC-6, AC-7 (NM8, NM7, 1h, #219, #217 E6 + 14a E1K).
- Mỗi ca có đối chứng đỏ xanh nguyên như trước vòng — số từ: so đầu ra với bản mã ở gốc vòng (`git show`) · AC-2, AC-3,
  AC-4, AC-5, AC-6, AC-7.
- Bộ hồ sơ đã ký của các kho đổi phán quyết khi vật không đổi = 0 ở ngả 2, 3 (giả định 3) — số từ: chạy lưới
  `--recheck-all` trước và sau vòng trên cây kho này một lần cuối S3, đếm dòng VIOLATION khác nhau (ngả 3 chỉ được bớt
  dòng cross-layer, không thêm) · không AC, đo một lần, số ghi vào báo cáo. Ngả 2: kho chưa khai khoá thì không đổi theo
  cấu tạo — AC-4 (đầu ra trùng từng byte).
- «0 lượt gọi người thêm» và «ký chưa gộp không còn ca nào do bốn ngả» — số từ: hồ sơ mốc phát hành kế · không AC, đếm ở
  mốc.

## Out of scope

- Đổi luật bằng chứng cũ của lưới cho hồ sơ đã ký — CI vẫn đỏ tới khi ghim lại (giả định 1 của ô).
- Nghiệm (b) «phép đo đọc CI thoát sớm khi commit chưa lên máy chủ» và (c) «đẩy gộp trước, ghim sau» của hạt giống mục C.
- Sửa phép soát vùng của kho tiêu thụ; hàng đợi gộp (#4 mục 17); nghi thức ký kéo vòng CI (hạt giống 26/11).
- Chặn lượt chấm khi `paths` sai dạng — ngả 4 chỉ là cờ.

## Notes

- Hỏi-1 (sổ S1): khoá `tep_chu_ho_so` là CỘNG — khuyến nghị thêm (kho không khai thì không đổi); lối khác bỏ ngả 2 khỏi kit,
  kho tiêu thụ ghi tệp đo ra ngoài hồ sơ. Người chọn lối khác thì AC-4, AC-5 rời vòng (dời ra hạt giống) và AC-8 bỏ vế khoá.
- Known limits — chọn ở Cổng Bằng chứng 2026-12-15:
  - Ngoài-1: Bài kiểm chiều đỏ của cảnh báo khai sai dạng vẫn chọn ca thử theo vị trí, nên có thể âm thầm hết giá trị nếu sau này ai chèn ca mới lên đầu bảng.
  - Ngoài-2: Bài kiểm cảnh báo khai sai dạng chỉ thử cách khai bộ lọc ở dạng trần, chưa thử dạng có nháy hay chú thích.
  - Ngoài-3: Bài kiểm «không bản nào bị sửa» của hồ sơ muc-trong-hop-dong-chan-pass chỉ so hai mốc lịch sử cố định, không bắt được việc sửa về sau.
  - Ngoài-5: Luật cross-layer tách mã theo mọi dấu phẩy, nên chú thích có dấu phẩy nhắc tên tiêu chí khác có thể làm tiêu chí ấy được coi là đã đo.
  - Ngoài-6: Khoá tệp chữ khai thành một giá trị đơn thay vì danh sách bị bỏ qua mà không có dòng nhắc.
  - Ngoài-7: Bài kiểm đột biến của tệp chữ không có đối chứng trên bản sao nguyên vẹn và không ghim thông điệp.
  - Ngoài-8: Không bài kiểm nào đo cờ vàng khai sai dạng thật sự hiện trên thẻ Cổng Bằng chứng; chỉ đo dữ liệu thẻ đọc ra.
  - Ngoài-9: Bài kiểm không buộc bản mới phải cảnh báo đúng ca đường dẫn có gạch chéo cuối.
- Mở hợp đồng mới — chọn ở Cổng Bằng chứng 2026-12-15: Ngoài-4 (ghim lại dời mốc của ca kiểm neo vào verified_commit) ghi
  hạt giống `docs/plans/2026-12-15-hat-giong-ghim-lai-doi-moc-cua-ca-kiem-neo-verified-commit.md`, không tạo ô.
