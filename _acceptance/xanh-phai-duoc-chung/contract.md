---
schema_version: 1
feature: Vòng gốc «xanh phải được chứng» — thẻ phân biệt tệp vắng với tệp không đọc được và in một khối cho mọi thứ không đọc được, áp luật supersedes dùng chung, và lượt chấm ghi một bảng điều kiện của PASS mà thẻ in mọi hàng chưa đạt, không đổi phán quyết
slug: xanh-phai-duoc-chung
owner: phanlemanh@gmail.com
risk_tier: T3               # vật chạm plugins/acceptance-gate/lib/** (workspace-record, tep-lenh, doc-tep, bang-dieu-kien) — khớp t3_paths
surfaces: [cli]
status: signed-off
design_doc: docs/superpowers/specs/2026-11-29-xanh-phai-duoc-chung-design.md
approved_by: Phan Le Manh
approved_at: 2026-11-29
---

# Acceptance Contract: xanh-phai-duoc-chung

## Context

Gốc: `_acceptance/va-loi-dot-nen/` (mười mục ngoài hợp đồng, Ngoài-4/7/8 cùng gốc) · đề bài
`migration/de-bai-vong-goc-xanh-phai-duoc-chung.md` và bản truy nguyên `migration/truy-nguyen-goc-re-tu-issue.md` (nhánh
`chuyen-nha`) · issue #43, #44, #45, #48, #49, #50, #51 · chủ kho bảo ở phiên giữ đợt 28/11 «Làm vòng gốc», 29/11 «Mở vòng gốc».

**Cơn đau:** kit tính màu xanh bằng phép trừ — «không có gì» và «không đọc được gì» ra cùng một kết quả. Ở thẻ: tệp quá
1 MB, tệp lỗi đọc và tệp vắng đều thành chuỗi rỗng, nên các phần thẻ đọc từ nó im lặng (#48); dòng sổ đã bị thay vẫn in như
còn hiệu lực (#50). Ở lượt chấm: PASS là nhánh `else` của năm chuông, nên mục trong hợp đồng mức vừa/thấp (#43), làn soát
của kho không chạy (#44), mục ngoài hợp đồng mức nặng (#45) đều đi qua mà thẻ không có một chỗ nào liệt chúng. **Người
hưởng:** người ký Cổng Bằng chứng ở mọi kho tiêu thụ (thấy đúng điều chưa đạt trong một khối) · máy chính nó (nguyên tố 2:
bằng chứng không tự dối) · chủ kho khi quyết lát B bước 2 (số đo «lượt PASS cũ có hàng không đạt»). Vòng không đổi luật
phán quyết và không đổi mặc định của kho nào.

## Criteria

- **AC-1** — Given một hồ sơ do mã sinh có (a) tệp đọc được, (b) tệp tuỳ chọn vắng, (c) `evidence-report.md` hay
  `review-findings.md` trên 1 MB, (d) một tệp hồ sơ không đọc được vì lỗi khác vắng mặt (thư mục mang tên tệp), (e)
  `run-log.jsonl` 2 MB mà dòng `thuoc-vat` nằm ở cuối, và (f) `run-log.jsonl` trên trần tệp nhật ký, When `gate-card.js`
  dựng thẻ (HTML và `--extract`) ở cả hai cổng, Then bộ đọc chung `lib/doc-tep.cjs` trả đúng một trong ba trạng thái `co`
  · `vang` · `khong-doc` kèm nguyên nhân (cỡ ở MỘT khối marker); (b) không sinh dòng nào về tệp ấy; (c), (d), (f) mỗi tệp có
  đúng một dòng trong khối «Thẻ không đọc được» nêu tên tệp và nguyên nhân; (e) thẻ đọc trọn sổ chạy và in dòng vật/thước từ dòng
  cuối. Bản sao bộ đọc trả chuỗi rỗng cho tệp quá cỡ thì ca (c) ĐỎ nêu tên tệp thiếu dòng; bản sao gộp lỗi đọc vào «vắng»
  thì ca (d) ĐỎ; bản sao giữ trần 1 MB cho tệp nhật ký thì ca (e) ĐỎ nêu dòng vật/thước vắng.
- **AC-2** — Given hồ sơ có hai tệp không đọc được và một lỗi được tiêm vào một chỗ bắt lỗi xếp «nối khối», When thẻ dựng,
  Then thẻ in MỘT khối `data-khoi="khong-doc"` liệt từng nguồn · nguyên nhân · phần thẻ bị ảnh hưởng, và `--extract` có khoá
  `khong_doc` cùng danh sách; hồ sơ không có gì hỏng thì không có khối và không có khoá. Bảng rà
  `_acceptance/xanh-phai-duoc-chung/ra-soat-catch.md` có đúng một hàng cho mỗi chỗ bắt lỗi trong `gate-card.js` (khớp
  hai chiều theo chuỗi nhận diện của hàng), mỗi hàng một kết cục («nối khối» kèm mã · «im đúng» kèm nguyên nhân); mọi chỗ xếp
  «nối khối» gọi bộ ghi lỗi với đúng mã của hàng. Thêm một chỗ bắt lỗi không có hàng, hay bỏ lời gọi bộ ghi ở một chỗ
  «nối khối», thì ca ĐỎ nêu dòng ấy.
- **AC-3** — Given `git ls-files` lỗi ở kho của hồ sơ đang trình ký, hoặc `coVangEval` ném lỗi, When `s4-args.mjs` chạy và
  thẻ Cổng Bằng chứng dựng, Then `coVangEval` trả `khongDoc` có nguyên nhân và không báo mục `paths` nào là «không có trong kho»,
  và thẻ đưa việc ấy vào khối «Thẻ không đọc được» thay cho cờ «Phép đo khai đo tệp không có trong kho» (vòng vá Ngoài-4,
  Ngoài-7, Ngoài-8); git đọc được thì cờ C6 như cũ. Bản sao trả danh sách rỗng khi git lỗi thì ca ĐỎ nêu «mọi mục báo vắng».
- **AC-4** — Given sổ quyết định của hồ sơ đang trình ký có d-1 bị d-3 thay, d-2 không bị thay, và chuỗi d-4 → d-5 → d-6,
  When thẻ Cổng Bằng chứng dựng, Then d-1, d-4, d-5 không nằm trong «Quyết định CHƯA duyệt» hay «Đã duyệt từ Gate 1» mà ở
  một dòng «đã bị thay — không in» nêu từng cặp; d-2, d-3, d-6 in như cũ; luật lấy từ MỘT hàm của
  `lib/workspace-record.cjs` mà hai bên đọc dòng nghỉ và dòng quan sát cũng gọi; hồ sơ đã ký giữ thẻ như cũ. Bản sao thẻ
  không gọi luật thì ca ĐỎ nêu «d-1 in như còn hiệu lực»; bản sao thư viện so nhầm khoá thì các ca có sẵn của dòng nghỉ và
  dòng quan sát ĐỎ.
- **AC-5** — Given workflow lượt chấm chạy thật qua harness trên ma trận toàn phần rút từ bảng luật ở design doc §4 — mỗi
  cặp (loại hàng, nhánh luật) là một ô có tập hàng mong viết trước, gồm mọi nhánh `khong-doc` (lệnh máy không chạy được,
  tác tử giao diện không trả, hội đồng không đa số, không khai input, tác tử của bước tìm lỗi chết, refuter chết, phân loại hỏng, đường nền
  hạ tầng hỏng) và mọi nhánh còn lại (đạt · đỏ · pass-rate hỗn hợp · mang sang · khai `not-run` · cờ C6 · cờ C7 · đa số FAIL ·
  panel mang sang · bước cố ý không spawn · có và không có `reviewSkillPath` · đường nền không đo lại · lệnh không phân biệt ·
  mục trong hợp đồng vừa/thấp · ngoài hợp đồng nặng/vừa · mục mang sang · mục chưa phản bác), When lượt chấm xong, Then run-log có đúng MỘT dòng `kind: "bang-dieu-kien"` của lượt, mỗi hàng
  mang đúng một trạng thái trong danh sách đóng sáu giá trị của khối marker `BANG-DIEU-KIEN` (bản ở bên đọc bằng nhau từng
  ký tự), số hàng thấy bằng số hàng mong của từng ô ma trận (số ô bằng số nhánh của bảng §4), và dòng không đổi khi tác tử tổng hợp
  trả bậy. Bản sao bỏ hàng bước soát thì ca ĐỎ nêu «thiếu hàng soat-kho»; bản sao xếp «lệnh không chạy được» thành `do` thì ca
  ĐỎ nêu «E<n> mong khong-doc»; bản sao viết trạng thái ngoài danh sách thì bên đọc ĐỎ nêu trạng thái lạ.
- **AC-6** — Given cùng ma trận của AC-5, When workflow chạy trên bản lành và trên bản sao bỏ khối dựng bảng, Then verdict,
  `failedEvals`, `rejectFindings` của mọi ô bằng nhau giữa hai bản; không khoá cấu hình mới nào được đọc. Bản sao để hàng
  `do` kéo verdict về REJECT thì ca ĐỎ nêu ô có verdict đổi.
- **AC-7** — Given hồ sơ đang trình ký (status `implemented`/`verified`) có dòng bảng của lượt cuối, When thẻ Cổng Bằng
  chứng dựng, Then thẻ in MỘT khối `data-khoi="bang-dieu-kien"` liệt mọi hàng không phải `dat` trong hai nhóm — «Chưa đạt»
  (`do`, `khong-doc`, `chay-ma-rong`) với «mục còn mở — ngoài hợp đồng, mức nặng» đứng đầu, và «Đã khai — không chạy hoặc
  mang sang» (`khong-chay`, `mang-sang`) gom một dòng cuối khối; không hàng nào không đạt thì HTML bằng từng byte HTML của cùng hồ sơ bỏ dòng bảng; bảng có
  mặt thì cờ C2, C3, C6, C7 không in riêng, hồ sơ không có dòng bảng in bốn cờ như cũ; dòng bảng hỏng hay mang trạng thái
  lạ thì vào khối «Thẻ không đọc được» và bốn cờ in lại; `--extract` có khoá `bang_dieu_kien` với các hàng không đạt. Bản
  sao thẻ không đọc dòng bảng thì ca ĐỎ nêu khối vắng; bản sao in cả cờ rời lẫn khối thì ca ĐỎ nêu điều in hai lần.
- **AC-8** — Given workflow chạy qua harness rồi thẻ đọc chính run-log nó viết (khứ hồi bên viết → bên đọc), When có (i) mục
  trong hợp đồng mức vừa và mức thấp với verdict PASS, (ii) không truyền `reviewSkillPath`, (iii) mục ngoài hợp đồng mức nặng
  cùng mục mức vừa, (iv) eval gắn cờ C6 và eval gắn cờ C7, Then (i) khối nêu hàng «mục còn mở — trong hợp đồng» với cả hai
  mức và verdict vẫn PASS (#43); (ii) khối nêu «quy trình soát của kho: không chạy — thiếu tham số» (#44); (iii) hàng mức
  nặng ngoài hợp đồng là hàng đầu khối (#45); (iv) hai eval ấy mang trạng thái «chạy mà rỗng» và không có cờ C6/C7 rời. Mỗi
  ca có đối chứng dương trên cùng fixture (có `reviewSkillPath`; không mục; không cờ) mà hàng tương ứng vắng hoặc `dat`.
- **AC-9** — Given hồ sơ T2 PASS, kho bật `feature_loop.ngoai_n_tu_dinh_tuyen`, có Ngoài-1 mức nặng và Ngoài-2 mức vừa, cả
  hai máy đề xuất `known-limits`, When `dinh-tuyen-may.cjs --write` chạy, Then Ngoài-1 KHÔNG được máy định tuyến (một dòng
  «không định tuyến: Ngoài-1 mức nặng — người quyết») và Ngoài-2 định tuyến như cũ; thẻ để Ngoài-1 ở «Cần anh quyết». Bản
  sao bỏ vế mức nặng thì ca ĐỎ nêu «Ngoài-1 bị máy định tuyến». *(Chỉ khi chủ kho nhận câu hỏi #45 ở Cổng Phạm vi; không
  nhận thì tiêu chí này rời hợp đồng và vào hạt giống.)*
- **AC-10** — Given vòng xong, When đọc kho, Then (a) mọi hồ sơ `signed-off`/`machine-cleared` của kho kit cho `gate-card.js
  --extract` không có khoá `bang_dieu_kien`, `bi_thay`, `khong_doc`; một hồ sơ đã ký do mã sinh có `run-log.jsonl` 2 MB và
  `evidence-report.md` trên 1 MB cho thẻ (HTML và `--extract`) bằng từng byte thẻ của cùng hồ sơ bỏ hai tệp ấy (hồ sơ đã ký
  giữ hành vi đọc cũ — trừ khi chủ kho chọn lối khác ở câu hỏi chính sách đọc), bản sao bỏ điều kiện trạng thái thì ca ĐỎ
  nêu khoá `khong_doc` thừa; và ca LM13, LM20, routing-baseline của thẻ xanh; (b)
  hồ sơ có bảng số «lượt PASS cũ có hàng không đạt» trên bốn kho, sinh bằng lệnh trong hồ sơ chạy lại được, tách theo loại
  hàng, Quỹ hàng chỉ số đếm; (c) có hạt giống lát B bước 2 và hạt giống lát C trong `docs/plans/`, mỗi cái mang dòng `Gốc:`
  trỏ `_acceptance/xanh-phai-duoc-chung/` hoặc `_acceptance/va-loi-dot-nen/`, cùng các hạt giống của mục để lại.
- **AC-11** — Given báo cáo bằng chứng của hồ sơ đang trình ký có ô eval máy ở MỌI dạng mang sang đã gặp trong báo cáo
  thật của bốn kho (tập dạng rút bằng lệnh `do/o-mang-sang.mjs` từ báo cáo ở ref cố định, ghi ở `do/o-mang-sang.txt` — không
  viết tay), cùng ô «FAIL (mang từ vòng 2)», «UNCERTAIN (carried r1)» và «PASS (đạt có giới hạn)», When thẻ Cổng Bằng chứng
  dựng, Then mọi ô dạng «PASS (… carr|mang … <số>)» được đếm là đạt (issue #49); ô FAIL, UNCERTAIN không được đếm; ô
  «PASS (đạt có giới hạn)» giữ nguyên cách đếm cũ; bên đọc là MỘT biểu thức ở một chỗ. Bản sao bên đọc chỉ nhận hai dạng cũ
  thì ca ĐỎ nêu đúng các ô bị đếm sai.

## Coverage

Quét preset test-matrix (bước CT-S). Chân ngành cho danh sách trạng thái: TAP 13 (`ok` · `not ok` · `# SKIP` · `# TODO` ·
`Bail out!`) và JUnit XML (`passed` · `failed` · `skipped` · `error`) — cả hai tách «không chạy» và «lỗi hạ tầng» khỏi
«đỏ». [NGÀNH: TAP 13 · JUnit XML]

- Trục A — trạng thái tệp: có · vắng · quá cỡ · lỗi đọc khác (AC-1). [thước CE: mã lỗi `fs` — `ENOENT`/`ENOTDIR` là vắng, còn lại không đọc được]
- Trục B — loại tệp: tệp chữ (trần 1 MB) · tệp nhật ký dòng (trần riêng) (AC-1).
- Trục C — nguồn im lặng: hàm đọc · chỗ bắt lỗi của thẻ · bộ dò git của `tep-lenh` (AC-1, AC-2, AC-3). [thước CE: bảng rà 32 chỗ bắt lỗi]
- Trục D — sổ quyết định: không bị thay · bị thay · chuỗi thay (AC-4).
- Trục E — loại hàng × sáu trạng thái của bảng (AC-5); [thước CE: danh sách hàng của đề bài + ma trận ở design doc §4]
- Trục H — dạng ô mang sang của báo cáo thật bốn kho × đạt/không đạt (AC-11, #49). [thước CE: tập dạng do lệnh rút từ báo cáo thật]
- Trục F — hồ sơ: đang trình ký có bảng · đang trình ký không bảng · bảng hỏng · đã ký (AC-7, AC-10).
- Trục G — phán quyết: bằng nhau có/không khối bảng (AC-6); định tuyến máy theo mức (AC-9).
- Later: lát B bước 2; lát C; lối khai «không chạy» cho phép nhìn/phán xét (#51); #47; #52; `so-gioi-han` so nội dung;
  thư viện đọc hồ sơ dùng chung. Never: đổi luật phán quyết trong vòng này (bước 1 chỉ in).

## Out of scope

- Lát B bước 2 (hàng lạ hay hàng vắng ra «chờ người») và lát C (báo cáo do mã dựng) — mỗi cái một hạt giống.
- Lối khai `status: not-run` cho eval giao diện và eval phán xét (#51) — rút eval phán xét khỏi lượt chấm đổi verdict của
  hồ sơ T3 (PENDING-JUDGMENT → PASS), trái ràng buộc «không đổi phán quyết»; ghi hạt giống.
- #47, #52; bộ sinh hàng sổ giới hạn so nội dung; thư viện đọc hồ sơ dùng chung cho các bên đọc khác; #46, #54, #53, C5, #55.
- Cắt thẻ, phát hành, sửa kho tiêu thụ nào.

## Notes

Ca đo: `tests/scripts/xanh-phai-duoc-chung.test.mjs` (tên ca `XC-0n …` theo AC), `rang/chay.sh AC-n` đòi đúng tên ca.
Không ca nào so với một bản kit cũ ghim cứng: «như cũ» đo bằng phép so quan hệ trên cùng fixture (có/không điều kiện), để
ca chạy được trên nhánh chính sau khi gộp.

Tiêu chí AC-11 (#49) thêm sau Cổng Phạm vi, chủ kho duyệt lại ở chính phiên của vòng 29/11 (một lượt gọi, kèm task 9 của
kế hoạch). Ô «PASS (đạt có giới hạn)», «PASS (cached)», «PASS (named-skip …)» không phải ô mang sang — ngoài #49.

Hạt giống của vòng: lát B bước 2 — `docs/plans/2026-11-29-hat-giong-bang-dieu-kien-buoc-2-dao-mac-dinh.md` · lát C —
`docs/plans/2026-11-29-hat-giong-bao-cao-do-ma-dung.md` · #51 — `docs/plans/2026-11-29-hat-giong-khai-khong-chay-cho-phep-nhin-va-phan-xet.md`
· #47 — `docs/plans/2026-11-29-hat-giong-gap-probe-man-hua-may-ghi.md` · #52 — `docs/plans/2026-11-29-hat-giong-the-dien-san-sua-vat.md`
· bộ sinh hàng sổ giới hạn — `docs/plans/2026-11-29-hat-giong-so-gioi-han-so-noi-dung.md`
· Ngoài-3 (chủ kho chọn «mở hợp đồng mới» ở Cổng Bằng chứng) — `docs/plans/2026-11-29-hat-giong-bang-giau-co-c6-c7.md`.

- Known limits — chọn ở Cổng Bằng chứng 2026-11-29:
  - Ngoài-1: Luật «mục mức nặng về tay người» chép ở ba chỗ, mỗi chỗ chuẩn hoá mức nặng một kiểu, nên một mục ghi mức nặng bằng chữ hoa lạ có thể không được xếp lên đầu thẻ.
  - Ngoài-2: Thẻ đọc trạng thái hồ sơ đã ký bằng một bộ đọc thứ hai, nên một hồ sơ hỏng frontmatter mà thân có dòng «status: signed-off» có thể bị coi là đã ký.
  - Ngoài-4: Mục ngoài hợp đồng mang sang từ lượt trước nằm ở dòng xám «Đã khai» của bảng điều kiện bất kể mức nặng, nên bảng có thể nói «không điều nào chưa đạt» khi còn một mục nặng chưa ai quyết.
  - Ngoài-5: Thẻ bỏ qua lỗi thiếu mô-đun cả khi mô-đun thiếu là phụ thuộc bắt buộc, không riêng mô-đun tuỳ chọn.
  - Ngoài-6: Số đo «lượt PASS cũ có hàng không đạt» đếm eval mang sang bằng bộ đọc hai dạng cũ, nên có thể đếm thiếu ở vài kho.
  - Ngoài-7: Ca XC-06 kiểm «phán quyết giữ nguyên» không phủ phán quyết BLOCKED.
  - Ngoài-8: Ca XC-06 kiểm «không đọc khoá cấu hình mới» bằng cách soi chữ trong mã, nên một cách viết khác có thể lọt mà ca vẫn xanh.
  - Ngoài-9: Ca XC-07 kiểm thẻ không in bảng của lượt cũ nhưng không có đối chứng dương trên cùng hồ sơ.
  - Ngoài-11: Ca XC-10 kiểm «không lộ tên hồ sơ Quỹ hàng» đọc một đường dẫn gắn cứng vào bản checkout của tác giả.
