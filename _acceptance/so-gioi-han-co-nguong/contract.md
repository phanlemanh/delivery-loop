---
schema_version: 1
feature: DL5 — sổ giới hạn có ngưỡng — lượt chấm tự ghi hàng sổ theo mã mục cho mục known-limits của nó, P179 so theo từng hồ sơ và gọi tên mục thiếu, mỗi hàng mới có hạn, mỗi lớp có ngưỡng, một giới hạn quay lại được đếm, và thẻ Cổng Bằng chứng in hàng quá hạn cùng lớp vượt ngưỡng; hàng cũ của sổ giữ từng byte
slug: so-gioi-han-co-nguong
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: plugins/acceptance-gate/scripts/ (so-gioi-han.cjs mới, gate-card.js, so-khoa.cjs) · plugins/feature-loop/skills/feature-loop/SKILL.md · tools/ · tests/ — không chạm t3_paths
surfaces: [cli]
status: machine-cleared
approved_by: Phan Le Manh
approved_at: 2026-12-01
design_doc: docs/superpowers/specs/2026-12-01-so-gioi-han-co-nguong-design.md
---

# Acceptance Contract: so-gioi-han-co-nguong

## Context

Gốc: `_acceptance/bang-chung-cu-theo-dau-vao/` — quyết định `d-20261127T011057Z-22` (lượt chấm 2 REJECT chỉ vì P179, sổ thiếu
13 hàng, vật không đổi) · cùng lớp trong tám ngày: `va-loi-dot-nen` lượt 2 · `doi-soat-ban-giao` CI đỏ ở commit chữ ký ·
`release-3-1-1` lượt 2 · `va-chu-ky-giu-cho-lenh-gop` làn ghim lại 59,7 phút · hạt giống
`docs/plans/2026-11-23-hat-giong-so-gioi-han-sau-luot-cham.md` và `docs/plans/2026-11-29-hat-giong-so-gioi-han-so-noi-dung.md`.
Ô cơ hội: `opportunity.md` (hàng DL5, quyết build 30/11).

**Cơn đau:** mục known-limits mới của một lượt chấm làm lượt chấm KẾ, làn ghim lại kế hay CI của commit chữ ký đỏ ở P179 cho
tới khi có người chạy tay bộ sinh hàng; bộ sinh hôm nay so số lượng nên có thể xanh mà mục mới không có hàng; sổ 1 518 hàng
không có hạn, không có ngưỡng, không đếm được một giới hạn quay lại. **Người hưởng:** phiên thợ và chủ kho kit (bớt lượt chấm,
ghim lại, CI đỏ vì P179 — năm vòng trong tám ngày), và chủ kho đọc thẻ mốc (thấy lớp nào phình, hàng nào quá hạn).

## Criteria

- AC-1: Given một hồ sơ có k mục ngoài hợp đồng đề xuất known-limits trong `review-findings.md` và sổ chưa có hàng nào cho
  chúng, When chạy `node plugins/acceptance-gate/scripts/so-gioi-han.cjs --root <gốc> --slug <slug> --write`, Then sổ có thêm
  đúng k hàng, mỗi hàng mang mã mục (`<tiêu đề gỡ nhãn lượt> @ <tệp gỡ số dòng>`) của đúng một mục, và chạy lần hai không đổi
  một byte nào của sổ; mục mới chèn ở ĐẦU danh sách được hàng của chính nó (không phải mục cuối được hàng thứ hai).
- AC-2: Given kho khai `known_limits.ledger` trong `_acceptance/config.yaml`, When phiên chạy chuỗi bước sau lượt chấm mà SKILL
  feature-loop khai (cạnh `thuoc-vat`) trên một hồ sơ vừa ghi `review-findings.md` có k mục known-limits mới, Then sổ có đủ k
  hàng mà không ai chạy tay lệnh nào, P179 xanh, danh sách tệp commit gói bằng chứng của SKILL có đường sổ, và bằng chứng vừa
  chấm vẫn «còn mới» sau khi sổ đổi (sổ nằm trong `t1_skip_globs`); kho không khai khoá → bước im, không ghi byte nào. Kho kit
  khai `known_limits.ledger`, `known_limits.thresholds` (tệp ngưỡng có mặt) và `known_limits.due_days: 30`, và `--kiem` trên
  chính cây kho kit thoát 0 với số hồ sơ đã duyệt khác 0.
- AC-3: Given sổ đủ hàng (P179 xanh), When xoá một hàng của hồ sơ thời mới X (hồ sơ có hàng mang mã mục), Then P179 đỏ và
  thông điệp gọi đúng tên X cùng tiêu đề gốc của mục mất hàng; hồ sơ thời cũ (mọi hàng thiếu mã mục) giữ quan hệ tổng của P179
  hôm nay — xoá hàng xuống dưới số mục thì đỏ với thông điệp «quan hệ tổng vỡ»; kho không khai `known_limits.ledger` → P179 đỏ
  «không kiểm được sổ», không bao giờ xanh im; ba bất biến cũ (`status` ngoài enum · `chet` thiếu `closed_by` · `trung` có `dup_of` trỏ id ma) vẫn đỏ ghim
  đúng thông điệp.
- AC-4: Given kho khai `known_limits.due_days: N`, When ghi một hàng mới ngày D, Then cột `due` của hàng là D + N; một hàng
  `song` có `due` trước hôm nay hiện ở khối «Sổ giới hạn» trên thẻ Cổng Bằng chứng của hồ sơ CHƯA ký kế tiếp (id · lớp · ngày
  hạn), còn hàng `chet`/`trung` hay hàng không có `due` thì không bao giờ hiện là quá hạn.
- AC-5: Given bảng ngưỡng `known_limits.thresholds` cho lớp L ngưỡng m, When số hàng `song` của lớp L là m + 1, Then thẻ Cổng
  Bằng chứng của hồ sơ chưa có chữ ký người (kể cả hồ sơ mốc phát hành ở trạng thái `verified` hay `machine-cleared`) in đúng dòng `L: m+1 / m`; ở đúng m thì không in lớp L; lớp không
  có dòng ngưỡng không bao giờ in; kho không khai khoá bảng ngưỡng → thẻ in một dòng vàng «chưa khai ngưỡng», không in lớp nào.
- AC-6: Given một giới hạn đã có hàng ở hồ sơ A, When hồ sơ B (hoặc A sau khi hàng ấy `chet`) ghi một mục cùng mã mục, Then
  hàng mới có `status: song` (giới hạn sống lại vào khối quá hạn và số ngưỡng của lớp), và bộ đếm quay lại của mã ấy (`--dem`)
  tăng đúng một; mục mang sang lượt sau của CHÍNH A (nhãn `(rN)`, hàng còn `song`) không sinh hàng mới.
- AC-7: Given sổ khoá một nguồn (`scripts/so-khoa.cjs`), When kiểm sổ khoá (`so-khoa --kiem`) và quét độ phủ khoá, Then ba khoá
  `known_limits.ledger`, `known_limits.thresholds`, `known_limits.due_days` có đúng một dòng mỗi khoá, tên tiếng Anh, đủ trường,
  và bảng khoá trong GUIDE khớp từng byte bản rút từ sổ.
- AC-8: Given một kho KHÔNG khai khoá `known_limits.*`, When dựng thẻ Cổng Bằng chứng và chạy bước sau lượt chấm, Then thẻ ra
  đúng từng byte như khi tệp lệnh sổ giới hạn bị xoá hẳn khỏi bản kit (thẻ không nạp mô-đun khi khoá vắng) và bước sau lượt
  chấm không in, không ghi gì; hồ sơ ĐÃ ký ở kho có khoá giữ thẻ như cũ.
- AC-9: Given sổ ở commit neo `b243c9e2` (main ngay trước vòng — 1 518 hàng dữ liệu, 8 cột), When so sổ ở HEAD với blob neo, Then chỉ dòng đầu (header) đổi
  — thêm đúng hai tên cột `due`, `item_key` — và mọi hàng dữ liệu cũ giữ từng byte theo đúng thứ tự; các bên đọc khác của sổ
  (P177, ca `tcg-so-gioi-han`, `tcg-mutants`) xanh trên sổ mới.

## Coverage

Quét không gian AC (skill `morphological-scan`, preset test-matrix; chân sản phẩm: `CLAUDE.md` mục NORTH STAR + `opportunity.md`
`[SUY-TỪ-REPO: _acceptance/so-gioi-han-co-nguong/opportunity.md]`; chân ngành: không có sản phẩm cùng loại có tên — sổ giới hạn
là vật riêng của kit, nên thước CE là kết quả đã ký ở ô `[CE: ô cơ hội đã ký]`).

- Trục A — **ai ghi hàng**: bộ sinh gọi tay · bước sau lượt chấm · móc PostToolUse · (không ai) `[thước CE: ba đường ghi có
  trong kho + đường «không ai» là lỗi đang sửa]` → AC-1, AC-2.
- Trục B — **dạng hồ sơ**: mọi hàng có mã mục · mọi hàng thiếu mã (đời cũ) · trộn hai loại · review-findings đời cũ không có
  mục «Ngoài hợp đồng» `[thước CE: bốn dạng đo được trên sổ thật 01/12]` → AC-1, AC-3.
- Trục C — **trạng thái hàng**: song · chet · trung × có/không `due` `[thước CE: enum của P179]` → AC-4, AC-6.
- Trục D — **mặt đọc**: P179 · thẻ hồ sơ chưa ký · thẻ hồ sơ đã ký · `--dem` · kho không khai khoá `[thước CE: bên đọc tìm bằng
  grep đường sổ 01/12]` → AC-3, AC-4, AC-5, AC-8.
- Trục E — **cấu trúc sổ**: header · hàng cũ · hàng mới `[thước CE: LUAT §7 — chỉ header được đổi]` → AC-9.
- Core: A×B (AC-1, AC-2, AC-3), C×D (AC-4, AC-5, AC-6), D-không-khoá (AC-8), E (AC-9), sổ khoá (AC-7).
- Later: xếp lại lớp cho hàng `khac` (người làm, ngưỡng làm nó hiện ra); hạn cho hàng cũ.
- Never: ghi hàng ở bước định tuyến/ký (số mục không đổi ở đó — Out of scope).

## Cân trên mọi kho

Kho không có sổ giới hạn (mọi kho tiêu thụ hôm nay): không khai `known_limits.*` → thẻ đúng từng byte, bước sau lượt chấm im
(AC-8) — được: không gì; mất: không gì. Kho muốn có sổ: khai một khoá là có hàng sổ theo mã mục; hai khoá tuỳ chọn bật hạn và
ngưỡng. Hành vi cũ ai đang dựa: chỉ kho kit (P179, móc `--moc`) — hai thứ giữ tên, nghĩa chặt hơn (theo hồ sơ thay vì tổng).

## Đường đo

Ngưỡng ở `opportunity.md` — mỗi vế một thước:
- «sau lượt chấm sổ có đủ k hàng mà không ai chạy tay, P179 xanh» — chuỗi bước sau lượt chấm trên hồ sơ mẫu → AC-2.
- «xoá một hàng → P179 đỏ đúng tên hồ sơ» — đối chứng của P179 → AC-3.
- «một lớp vượt ngưỡng → thẻ mốc in đúng lớp» — thẻ dựng thật trên hồ sơ mẫu → AC-5.
- «hàng quá hạn → hiện ở thẻ Cổng Bằng chứng kế» — thẻ dựng thật → AC-4.
- «ghi lại một giới hạn lần hai → bộ đếm quay lại tăng» — `--dem` → AC-6.
- «hàng cũ của sổ giữ nguyên từng byte» — so blob base → AC-9.
Số đời thật (năm vòng/tám ngày vấp P179) đọc lại ở vòng kế có lượt chấm sinh mục known-limits: `git log --grep P179` trên
`main` sau ngày gộp.

## Out of scope

- Xếp lại lớp cho 571 hàng `khac` hay điền hạn cho hàng cũ — sổ chỉ thêm dòng; xếp lại là việc người.
- Ghi hàng ở bước máy định tuyến (`dinh-tuyen-may.cjs`) hay bước ký (`commands/signoff.md`) — hàng sinh từ đề xuất ở lượt
  chấm, đúng thứ P179 đếm; định tuyến và ký không đổi số mục.
- Đưa sổ giới hạn vào khuôn init của kho tiêu thụ — khoá vắng là mặc định.
- Đổi khuôn `review-findings.md` hay khuôn mục ngoài hợp đồng.

## Notes

- Ngoại lệ có tên (LUAT §7 của đợt moc-b-2911): dòng đầu của `docs/research/known-limits-ledger.tsv` — tệp `bao_ve`, chỉ thêm
  dòng — đổi để thêm hai tên cột; mọi hàng dữ liệu giữ từng byte (AC-9). Chủ kho xác nhận ở Cổng Phạm vi.
- CỘNG (ADR 0018, LUAT §5): ba khoá cấu hình mới + khối thẻ + tệp lệnh mới trong lõi — chủ kho phê ở Cổng Phạm vi.
- Ngoài-1 (máy định tuyến 2026-12-01, đề xuất S4 known-limits): Trong một tình huống hiếm, khi sổ có hai dòng cùng một giới hạn của cùng một hồ sơ và cả hai đã được đóng, thẻ Cổng Bằng chứng có thể ghi «Giới hạn quay lại: 1 mã» dù không có lượt chấm nào nêu lại giới hạn đó. Người đọc thẻ có thể hiểu nhầm là có giới hạn quay lại. — `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
- Ngoài-2 (máy định tuyến 2026-12-01, đề xuất S4 known-limits): Nếu tệp sổ giới hạn hỏng hoặc thiếu ở một kho có khai khoá, thẻ Cổng Bằng chứng có thể sập hẳn thay vì chỉ báo khối sổ lỗi. Kho không dùng sổ không bị ảnh hưởng. — `plugins/acceptance-gate/scripts/gate-card.js`
- Ngoài-3 (máy định tuyến 2026-12-01, đề xuất S4 known-limits): Một ca kiểm thử có thể báo xanh dù thẻ sập vì lý do khác với lý do dự kiến, nên bộ kiểm tra kém nhạy hơn vẻ ngoài. Người dùng cuối không thấy gì khác. — `tests/scripts/so-gioi-han.test.mjs`
- Ngoài-4 (máy định tuyến 2026-12-01, đề xuất S4 known-limits): Một ca kiểm thử không phân biệt được hai kiểu hỏng khác nhau của việc ghi sổ, nên có thể báo đỏ vì lý do sai. Người dùng cuối không thấy ảnh hưởng. — `tests/scripts/so-gioi-han.test.mjs`
- Ngoài-5 (máy định tuyến 2026-12-01, đề xuất S4 known-limits): Nếu khuôn báo cáo đổi lời chú thích chữ ký, một ca kiểm thử vẫn xanh trên bản chép cũ và có thể không bắt được việc thẻ coi báo cáo chưa ký là đã ký. — `tests/scripts/so-gioi-han.test.mjs`
- Ngoài-6 (máy định tuyến 2026-12-01, đề xuất S4 known-limits): Nếu ai đó gõ tên hồ sơ lạ (có dấu chấm chấm hoặc gạch chéo), lệnh có thể đọc một tệp ngoài thư mục hồ sơ và ghi một hàng rác vào sổ. Chỉ xảy ra khi chủ kho tự gõ sai tên. — `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
- Ngoài-7 (máy định tuyến 2026-12-01, đề xuất S4 known-limits): Kho nào đặt sổ giới hạn ở chỗ không được miễn trừ sẽ thấy bằng chứng vừa chấm bị coi là cũ sau mỗi lượt, phải chấm lại không cần thiết. Kho kit và kho không khai sổ không bị ảnh hưởng. — `plugins/feature-loop/skills/feature-loop/SKILL.md`
- Ngoài-8 (máy định tuyến 2026-12-01, đề xuất S4 known-limits): Cách tính mã mục của sổ được chép ở nhiều chỗ, nếu sau này một chỗ đổi mà chỗ kia không đổi thì sổ có thể lặng lẽ lệch khỏi bộ định tuyến. Hôm nay chưa lệch. — `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
- Ngoài-9 (máy định tuyến 2026-12-01, đề xuất S4 known-limits): Khi kho khai tệp ngưỡng nhưng gõ sai đường hoặc tệp mất, thẻ vẫn báo là chưa khai ngưỡng nên người đọc không biết phải sửa đường dẫn. — `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
- Ngoài-10 (máy định tuyến 2026-12-01, đề xuất S4 known-limits): Một phép kiểm tự động cho vế mục mang sang lượt sau có thể vẫn xanh dù bộ ghi sổ bị hỏng, nên một lỗi ở đó có thể lọt mà không ai thấy. — `tests/scripts/so-gioi-han.test.mjs`
