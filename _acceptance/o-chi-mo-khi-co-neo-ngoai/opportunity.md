---
schema_version: 1
slug: o-chi-mo-khi-co-neo-ngoai
feature: Ô chỉ được mở khi có neo ngoài — một hồ sơ cụ thể ở một kho đang chạy kit gọi tên nó; ba nghi thức đang tự đẻ ô (chỗ-cắt-của-mốc · mở-hợp-đồng-mới-tại-cổng · hạt-giống-phải-có-ô) thôi đẻ
owner: phanlemanh@gmail.com
stage: decided
decision: park
decided_by: Mạnh
decided_at: 2026-09-19T05:30:00Z   # build 18/09 (owner gõ một chạm); park 19/09 sau lượt chấm 6 — owner đồng ý tách luật đi trước, răng ở lại nhánh
prototype:
  base_commit:
  disposition: archive
---

> **Xếp lại (park) 19/09 — sau lượt chấm 6 REJECT, owner chọn «cắt đuôi giữ lõi» lần cuối.**
> Lõi (luật neo trong `CLAUDE.md`, hàng chờ đã rà, số đo, hạt giống) đi `main` bằng PR tài
> liệu — không chạm engine. Đuôi (răng VC8 mới · lối (b) ghi hạt giống · khuôn giao đi chỉ mang
> khái niệm) ở lại nhánh `cong-dang/o-chi-mo-khi-co-neo-ngoai` cùng trọn hồ sơ (hợp đồng,
> evals, sổ quyết định 28 dòng, run-log, báo cáo). Bàn giao:
> `docs/handoff/2026-09-19-park-o-chi-mo-khi-co-neo-ngoai.md`. Mở lại khi ngưỡng khai trong
> `CLAUDE.md` nổ (≥1 ô mới vào hàng chờ không có dòng `Gốc:`).

## Vấn đề & ai gặp

Gốc: acceptance-gate-kit/_acceptance/release-2-16-0 — mốc có cửa sổ một ngày và 5 lượt gọi người so trần 4, ca thật của lớp «hàng đợi tự nuôi»

Owner hỏi 18/09: «Sao tôi có cảm giác kit dọn mãi không hoàn tất được?» Đo ra: kit **không
dọn chậm** — 10 ngày, 14 chữ ký, 7 mốc phát hành. Nó không cạn vì **hàng đợi tự nuôi**: 35 ô
mới mở so 14 ô đóng, tồn kho 46 ô chưa có hợp đồng (24 ô không ghi nguồn), và **22/35 ô mới
sinh từ chính nghi thức của kit**, chỉ ~7 ô có một kho tiêu thụ đứng sau. Số và lệnh tái lập ở
`docs/findings/2026-09-18-o-sinh-tu-nghi-thuc-va-gia-cat-so.md`.

Ba nguồn sinh, mỗi luật đúng riêng lẻ, hợp lại thành máy đẻ việc:

1. **Luật (c) CLAUDE.md:88** — «Mỗi mốc phát hành PHẢI gọi tên ít nhất MỘT chỗ cắt cho cửa sổ
   kế». Cộng với «mỗi mốc có hồ sơ» → mỗi lần phát hành đẻ ≥2 ô. 7 mốc = **12 ô**. Không răng
   nào kiểm vế này, máy vẫn tuân 7/7.
2. **Khối «Ngoài hợp đồng» tại Cổng Bằng chứng** (`feature-loop/skills/feature-loop/SKILL.md:276`
   · `commands/acceptance-card.md:149` · `commands/signoff.md:33`) — lối (b) «mở hợp đồng mới»
   biến một phát hiện của bộ chấm thành một ô ngay tại cổng. Một vòng ký = 1 ô đóng, 2–4 ô mở;
   `cong-nguoi-doc-du-nguon` một mình đẻ 4. **8 ô**.
3. **Răng VC8** (`tests/plugins/vao-co-o.test.mjs:246`) — «mọi hạt giống phải có ô», đỏ CI nếu
   thiếu. Mọi ý nghĩ chạm tài liệu bắt buộc thành thư mục, nên tồn kho không phân biệt được «nghĩ
   thoáng qua» với «lỗi đang chạy ở crm».

Cộng luật (b) «một vòng meta giữa hai mốc»: muốn dọn tiếp phải phát hành trước, phát hành đẻ ô,
dọn → phát hành → đẻ → dọn. Đơn vị kế toán là ô, và không ô nào có giá âm.

**Người trả giá:** owner — mỗi ô là một Cổng Đáng, tức một lượt gọi người; 46 ô tồn = 46 lượt
đang chờ. Máy — chiến dịch ghim lại mốc 2.16.0 tốn 2 h 25 cho 0 hồ sơ, thuế thuần của 76 hồ sơ
đã ký. Kho tiêu thụ — 7 mốc trong 10 ngày, không kho nào nhận; media-library và artifact-platform
đứng ở 2.9.0 từ 08/09.

**Trace:** nguyên tố 1 (ý định chốt trước — ô là cam kết có neo, không phải chỗ ghi ý) và
nguyên tố 3 (khoảnh khắc quyết thật — Cổng Đáng chỉ mở cho thứ có người đang đau).

## Đề xuất — MỘT luật, bốn hệ quả, toàn TRỪ

**Luật (owner phát biểu 18/09): ô chỉ được mở khi một kho yêu cầu.** Định nghĩa máy đọc được
của «yêu cầu» = **neo ngoài**: `opportunity.md` có dòng `Gốc:` trỏ tới một hồ sơ cụ thể
(`<kho>/_acceptance/<slug>`, ngày) nơi lỗi đã xảy ra, hoặc tên kho + người gọi tên. Kit tự host
là một kho hợp lệ — ca thật trong `_acceptance/` của kit là neo; **«suy từ đọc mã» hay «phép đo
có thể sai» thì không**. Ý chưa có neo sống ở hạt giống (`docs/plans/*-hat-giong-*.md`) — hạt
giống là sổ, ô là cam kết.

| # | nhát cắt | ở đâu | bỏ được |
|---|---|---|---|
| 1 | Vế «PHẢI gọi tên ≥1 chỗ cắt» → «có thể ghi chỗ cắt vào Notes của hồ sơ mốc; chỗ cắt chỉ thành ô khi có neo». Vế «tuyên bố đã-tối-ưu kèm số» giữ nguyên | `CLAUDE.md:88` | 12/35 |
| 2 | Lối (b) «mở hợp đồng mới» chỉ hiện khi phát hiện có neo (từ vật ở kho tiêu thụ hoặc hồ sơ thật); phát hiện từ review mã của chính vòng chỉ còn (a) Known limits hoặc (c) nâng phạm vi. Thẻ in lý do một dòng khi ẩn (b) | SKILL.md:276 · acceptance-card.md:149 · signoff.md:33 | 8/35 |
| 3 | VC8 **đảo chiều**: từ «mọi hạt giống phải có ô» sang «mọi ô phải có neo» — ô thiếu dòng `Gốc:` đọc được → đỏ; hạt giống mồ côi hợp lệ. Đây là sửa một răng, không thêm răng | `tests/plugins/vao-co-o.test.mjs:246` | tồn kho thôi phình |
| 4 | **Hồ sơ mốc cũng là ô, neo của nó là kho chờ nhận:** chỉ cắt số khi có ít nhất một kho tiêu thụ đang chờ bản mới, và mốc đi làn V như tiền lệ 2.5.0/2.7.0. Vế này gộp cả khuyến nghị trước (trần vòng meta neo vào kho nhận thay vì mốc): mẫu số của luật (b) không còn do kit tự đặt | CLAUDE.md luật (b)(c) · khuôn hồ sơ mốc | ≈25 % commit kho |

**Đi kèm, không phải ô riêng:** rà 46 ô tồn kho theo luật mới — ô có neo giữ, ô không neo về
hạt giống (`archive`, không xoá chữ). Việc rà là một lượt máy, owner đọc danh sách một phút.

Bốn vế đều TRỪ hoặc sửa răng; chạm CLAUDE.md nên **owner ký ở Cổng Đáng của chính ô này**.
Không mở vòng meta mới ngoài ô này trong cửa sổ 2.16 → 2.17.

## Giả định chốt sinh tử

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Ô không neo hầu hết là việc không ai đợi — đóng chúng không làm mất lỗi thật | Một lỗi thật ở kho tiêu thụ mất chỗ ghi | Rà 46 ô: đếm ô không neo mà có ca thật trong thân bài | Chưa thử |
| 2 | Bỏ vế «phải gọi tên chỗ cắt» không làm số đếm hoá hình thức trở lại | Năm dòng số lại chỉ được ghi mà không ai đọc | So hai mốc kế: số dòng số có nhát cắt được **thực hiện** (không chỉ gọi tên) | Chưa thử |
| 3 | Phát hiện của bộ chấm không có neo mà cứ ghi Known limits thì không tích thành nợ ẩn | Known limits phình thay cho tồn kho ô | Đếm Known limits/vòng trước và sau, cùng ngưỡng «sống» bên dưới | Chưa thử |

## Ngưỡng chết / ngưỡng UAT

Vòng nội bộ của bộ công cụ, nhưng đo được — đọc từ kho bằng chính lệnh trong finding.

- Câu hỏi phép đo trả lời: sau luật, hàng đợi có thôi tự nuôi không?
- Kết quả nào là SỐNG: tính từ chữ ký ô này tới mốc kế được một kho tiêu thụ nhận:
  ô mới ≤ ô đóng · ≥ 80 % ô mới có dòng `Gốc:` trỏ tới hồ sơ thật · tồn kho chưa hợp đồng ≤ 15 ·
  mốc cắt số đi làn V với ≤ 1 lượt người và 0 lượt chấm S4.
- Kết quả nào là CHẾT: một lỗi thật ở kho tiêu thụ không có chỗ ghi vì thiếu ô, hoặc
  Known limits/vòng tăng gấp đôi — neo quá chặt, nới định nghĩa «neo» chứ không bỏ luật.
- Timebox: một cửa sổ có kho nhận; không có kho nhận sau 21 ngày tự nó là tín hiệu.

## Kết quả prototype

Không dựng. Số đo hiện trạng nằm trọn trong finding; phép thử là chính cửa sổ kế.

## Nguồn ngoài & phạm vi kế thừa

Không có vật liệu ngoài repo.

| Món vật liệu | Nguồn | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| — | — | — | — | — |

## Cổng 0

- **decision = build** (Mạnh, 18/09, một chạm «build», không veto vế nào). Căn cứ: bảng bốn nhát + số ở finding; veto sau này
  từng dòng bằng một dòng sổ.
- **disposition = archive** Căn cứ: không có code prototype.
- **Ngưỡng UAT chốt cùng lúc ký:** như mục Ngưỡng, tiền tố `[đề xuất]` đã gỡ lúc ký.

## Thước đo thành công → ứng viên criterion

- Tỉ lệ ô mới có `Gốc:` đọc được (VC8 đảo chiều đếm) → AC răng.
- Số ô mở / ô đóng mỗi cửa sổ (lệnh ở finding §2) → AC dòng số hồ sơ mốc.
- Lối (b) không hiện cho phát hiện không neo; thẻ có dòng lý do → AC thẻ + chiều đỏ trên fixture.
- Mốc kế: 0 lượt chấm S4, ≤ 1 lượt người → AC hồ sơ mốc.

## Lớp lân cận — chưa phải ô này, ghi để không đo lại

**Giá cắt số** (owner hỏi cùng ngày): 7 mốc / 10 ngày · ≈11 giờ lịch mở→ký mỗi mốc · 25 % commit
kho + 8 % commit ghim lại · ≈24 lượt chấm S4 cho 7 mốc thuần cắt số (2.11: 6 lượt, 2.12: 7) ·
riêng 2.16.0 «không chạm đường vòng lặp»: 54,2 M token, 88 phút máy, 5 lượt người so trần 4,
hợp đồng ≈490 dòng. Mốc đã phình từ «làn V một lượt» (2.5.0, 2.7.0) thành vòng T3 trọn. Vế 4 ở
bảng trên là lối cắt; nếu owner muốn tách thành ô riêng thì một dòng sổ, không mở vòng.

## Hạt giống sinh từ vòng — SỔ, chưa ô

- `docs/plans/2026-09-19-hat-giong-bo-dem-vong-meta-neo-sai-mau-so.md` — bộ đếm vòng meta
  trên thẻ start vẫn lấy mẫu số là lần cắt số.
- `docs/plans/2026-09-19-hat-giong-iterate-thoat-rang-neo.md` — một chữ `iterate` đưa ô vào
  hàng chờ mà răng neo bỏ qua.
- `docs/plans/2026-09-19-hat-giong-vong-meta-vat-la-rang-ngan-sach-luot-cham.md` — vòng meta
  có vật là răng phải chốt ngân sách lượt chấm trước; ca mẫu là chính vòng này.

## Hạt giống 21/09 — từ retro kho TIÊU THỤ (crm), không sinh từ vòng này

Neo ngoài: `crm/_acceptance/thuoc-khai-dung-tieng` và `crm/_acceptance/ho-so-khai-dung-tieng` —
hạng mục «khai đúng tiếng» 19–20/09: 44 giờ, 96 commit, 12 lượt chấm S4, ≥6,6 M token, tỉ lệ bộ
đo trên sản phẩm **57:1**, và **chưa xong**. Retro:
`crm:docs/findings/2026-09-20-retro-hang-muc-khai-dung-tieng.md`, đề xuất K1–K8 cho kit.

Ghi ở đây vì ô này là ô đúng chủ đề — «ý có neo ngoài mà CHƯA mở ô sống ở hạt giống». Bảy tệp
dưới đây là SỔ; con trỏ hai chiều giữa chúng và ô này là **chân VC8 cơ học**, không phải neo.

- `docs/plans/2026-09-21-hat-giong-tach-instrument-sha-khoi-verified-commit.md` — K1: sửa thước
  làm hoá cũ bằng chứng của vật; ghim chung một sha thì «hoá cũ» là trạng thái thường trực.
- `docs/plans/2026-09-21-hat-giong-dem-vong-tu-run-log-khong-tu-bao-cao.md` — K2: bộ đếm vòng
  đọc tệp chỉ sinh khi THẮNG; 12 lượt thật, 6 dòng `round-tally`, 0 lần carry-forward.
- `docs/plans/2026-09-21-hat-giong-cong-1-chan-ac-ghim-co-che.md` — K3: AC ghim byte của một tệp
  làm tiêu chí, nên cải thiện thước = vi phạm hợp đồng.
- `docs/plans/2026-09-21-hat-giong-nguoi-cham-chi-doc-tren-cay-duoc-do.md` — K4: agent chấm ghi
  vào cây được đo, phép đo khác báo sai nguyên nhân; luật «ra `.acceptance-runs/`» chỉ là lời dặn.
- `docs/plans/2026-09-21-hat-giong-vi-tu-tran-thuoc-dem-vong-chua-duyet.md` — K5: trần nổ 5 lần,
  miễn 5 lần; vị từ «chạm thước không chạm vật» luôn báo động với vòng sửa thước ĐÃ duyệt.
- `docs/plans/2026-09-21-hat-giong-o-do-khai-tuan-tu.md` — K6: eval cần chạy một mình không khai
  được, nên vỡ trần (E12b 3 583 s so trần 600 s).
- `docs/plans/2026-09-21-hat-giong-khai-ca-dung-cua-de-quy-dung-bac.md` — K8: **nặng nhất** —
  không bậc nào của chuỗi đo được khai là tiên đề, và lối thoát số 3 trỏ ngược vào vòng vừa đóng.
- `docs/plans/2026-09-21-hat-giong-vong-nho-thuoc-la-toolchain-kho.md` — 21/09 chiều: hai mục
  điều hướng ở crm (`loi-vao-dieu-phoi-30-ngay`) trả giá một lượt chấm 15 tác nhân — kit không có
  hình dạng vòng nhỏ; bộ làn S4 cố định theo số eval, không theo cỡ vật.
- `docs/plans/2026-09-21-hat-giong-tac-nhan-con-khong-doc-cau-nhan-cua-nguoi.md` — 21/09: ba
  lượt chấm trong một ngày ở crm đốt vì tác nhân con đọc câu nhắn gần nhất của người thành lệnh
  («Dừng nó» ×2, «Kiểm tra lại docker» ×1) — hệ thống chết chưa có răng, mới có lời dặn.
- `docs/plans/2026-09-21-hat-giong-draft-khong-duoc-nhay-sang-thuc-te.md` — Ngoài-6/7 của vòng
  `nhan-trang-thai-va-reality` (ký 21/09): `draft` vẫn nhảy thẳng sang `da-cham-boi-thuc-te`; hook tự
  xưng chặn mà không có mã — cùng hình với Ngoài-1/5 và Ngoài-8 (nhánh phòng vệ không chiều đỏ).
- `docs/plans/2026-09-22-hat-giong-bon-loi-nho-2-18-0-tu-crm.md` — bốn lỗi nhỏ của 2.18.0 lộ
  trong ngày crm cài (veto không đóng sau observed · observed không vẽ bản đồ · lớp CI thiếu
  product-map.mjs · fail-open làn V tái phát) — gom MỘT vòng 2.18.1, thay ba chip.
- `docs/plans/2026-09-22-hat-giong-nhan-ngoai-n-neo-theo-noi-dung.md` — vòng `ho-so-khep-thoi-hoi`
  round 3: nhãn «Ngoài-N» là vị trí mục, lượt chấm mới đánh số lại nên dòng sổ gate2 cũ trỏ nhầm mục
  mới — ở hồ sơ làn V là fail-open; nghiệm: nhãn rút từ nội dung mục.
- `docs/plans/2026-09-22-hat-giong-co-qua-timebox-ba-muc-ngoai-hop-dong.md` — ba mục «mở hợp đồng
  mới» của `co-qua-timebox-nhom-da-xong` (executor itgk_lane_doc_khong_doi · ngân sách 3/4/1).
- `docs/plans/2026-09-22-hat-giong-suite-scripts-qua-tran-cong-cu.md` — suite scripts 601 s trên cây mốc
  2.18.1, qua trần 600 s của công cụ; round 1 `ho-so-khep-thoi-hoi` BLOCKED vì hạ tầng — việc đầu cửa sổ kế.
- `docs/plans/2026-09-22-hat-giong-ca-do-neo-ref-tuong-doi-chet-khi-gop.md` — `main` đỏ hậu-gộp 2/2 mốc
  (LM20 sau nghỉ · HK-AC5-note merge-base): ca đo neo ref tương đối chết khi gộp; neo = sha rút bằng lệnh.
- `docs/plans/2026-09-22-hat-giong-audit-s4-bon-diem-nguoc-north-star.md` — audit 22/09: Treo «phê hết»
  4/4 · bỏ design-pass bằng lời 6/6 · ý định 4/8 · chiều đỏ ở làn baseline, không ở lịch sử commit crm.
- `docs/plans/2026-09-22-hat-giong-the-cong-1-ho-so-khep-van-hoi.md` — ngày crm cài 2.18.1: hồ sơ khép không có
  evidence-report.md rơi nhánh Cổng 1 của thẻ, vẫn hỏi «duyệt hay sửa» (2/7); vị từ «đã khép» phải hỏi trước khi chọn nhánh.
- `docs/plans/2026-09-23-hat-giong-tac-tu-tong-hop-ghi-truong-cua-nguoi.md` — 23/09 crm: agent synthesize:report tự ghi
  `human_signoff` và bịa `verified_at` tương lai ở 4 run; không chốt máy nào sau synthesize, lưới không có răng — ADR 0002 sống bằng lời.
- `docs/plans/2026-09-23-hat-giong-rang-ben-doc-verified-at-chu-ky.md` — vế 2 owner không phê ở vòng chốt máy 2.18.2:
  răng bên đọc đi SAU chiến dịch ghim lại 13 kit + 12 crm; ngưỡng bật = 0 hồ sơ đỏ trên corpus.
- `docs/plans/2026-09-23-hat-giong-goal-template-coi-blocked-la-xong.md` — khuôn /goal của feature-loop coi BLOCKED là hoàn
  thành, cãi với luật S4 «BLOCKED chạy lại cùng round»; phiên crm kiem-auth dừng hỏi người, không dựng thẻ 2.18.1.
- `docs/plans/2026-09-22-hat-giong-dong-hieu-chuan-dem-ho-so-chua-tung-dat.md` — dòng hiệu chuẩn `0 / 8` tự xưng
  «ĐẠT đã ký» mà 4/8 hồ sơ chưa từng ĐẠT-ký; chỗ đỏ khai trong dòng quan sát không vào k.
- `docs/plans/2026-09-22-hat-giong-may-hoi-ngoai-thiet-ke-o-s1.md` — lượt máy hỏi ngoài thiết kế dồn về S1
  (28 chạm / 3 vòng crm, 0 câu lệch khuyến nghị): áp luật lời mời cho bước lên thiết kế.
- `docs/plans/2026-09-23-hat-giong-lop-chep-tu-xoa-2-18-3.md` — 23/09: sáu kho nâng 2.18.1, danh sách
  chép thiếu tệp lần thứ ba, oneflow fork 508 dòng bỏ răng P184; owner đổi đường mặc định sang chạy
  cổng từ bản kit ghim sha (GUIDE §5.3) — vòng TRỪ xoá đường chép, đi sau vòng S1.
- `docs/plans/2026-10-03-hat-giong-loi-moi-tran-luot-loi-song-co-gia.md` — 02/10 crm `muc-tieu-va-kr`: ba lượt máy
  hỏi ở trần lượt đều «theo khuyến nghị», một lối không ký được, E14 ăn 310 phút lượt 4 mà 0 hồi quy sản phẩm.
- `docs/plans/2026-10-03-hat-giong-bo-doc-ngoai-hop-dong-bo-dau-mang-sang.md` — 03/10 kit `loi-moi-tran-luot-loi-song-co-gia`:
  bộ đọc «Ngoài hợp đồng» bỏ mục carry `(r1)`, trộn trường vào mục trước — thẻ đếm 3/4.
- `docs/plans/2026-10-03-hat-giong-suite-chap-chon-ho-so-khac-khoa-the.md` — 03/10 crm `muc-tieu-va-kr` lượt 5–8:
  mọi eval đạt mà thẻ khoá vì suite toàn kho chập chờn ở hồ sơ khác và tác tử chết.
- `docs/plans/2026-10-13-hat-giong-kenh-lien-may-dieu-phoi.md` — 13/10 kênh issue #308 (kit) và crm #375: không đánh
  thức phiên, danh tính tự khai, khoá không chặn được hai máy, ≈ 20 nghìn token mỗi lần đọc trọn; thiết kế kho git làm hộp thư. Đánh giá
  cuối 13/10: giữ SỔ, ngưỡng đổi sang đếm thiệt hại; bước nhỏ trước là bộ canh kênh có chiều đỏ.
- `docs/plans/2026-10-17-hat-giong-luat-giao-tiep-giua-cac-phien.md` — 17/10 owner: việc trôi, xong không báo, không biết
  đã nhận, thợ không rõ phạm vi; 850 tin trên #375 + #308, 0/44 yêu cầu có trả lời trỏ về mã tin; khẩu lệnh + sổ vòng mở.
- `docs/plans/2026-10-14-hat-giong-bang-ngoai-n-co-can-cu.md` — 14/10 crm `kanban-viec`: phiên tự soạn tay bảng Ngoài-n
  có cột «Căn cứ» ở Cổng 2; khuôn mục ngoài hợp đồng không có trường lý do cho đề xuất, thẻ in khối xếp chồng.
- `docs/plans/2026-10-14-hat-giong-hien-trang-sau-doi-tai-khoan.md` — 14/10 đổi tài khoản giữa ngày: thanh bên mất mọi
  phiên thợ, người mất bản đồ «xong · đang dở · kế» (3 lượt hỏi ngoài thiết kế); «bước kế» nằm ở ba hình dạng tự do.
- `docs/plans/2026-10-15-hat-giong-duyet-giu-co-mot-luot.md` — 15/10 crm `so-do-quanh-muc-tieu`: chốt cỡ hợp đồng
  chặn 4/5 vòng đợt OKR điều hướng ở Cổng Phạm vi; «giữ cỡ» và «duyệt» là hai lượt gõ, DH5 tốn 4 lượt cho một quyết định.
- `docs/plans/2026-10-16-hat-giong-tep-sinh-xung-dot-moi-lan-goi.md` — 16/10 crm `ke-hoach-sinh-viec`: `PRODUCT-MAP.md` và
  `LO-TRINH.html` xung đột ở mọi lần nhánh chính dời; PR #432 push lại 3 lần trong một giờ, mỗi lần ~10′ pre-push.
- `docs/plans/2026-10-11-hat-giong-northstar-tu-dot-crm-sau-14-10.md` — đợt `sau-14-10` của crm (07–11/10, 51 hàng):
  người xuất hiện theo từng hàng (~160 chữ ký), thước tự mục (46 % PASS lượt 1), CI theo từng lần đẩy; tám đề xuất, còn sống 2, 4, 5, 6, 8.
- `docs/plans/2026-10-17-hat-giong-s4-args-moc-so-main-cuc-bo-cu.md` — 16/10 RM6b, RM6c, RM5: mốc so lấy từ `main` cục bộ cũ
  dù dòng tự khai in «giải bằng remote»; lượt chấm soi cả vật của vòng khác vừa gộp.
- `docs/plans/2026-10-17-hat-giong-khuon-bang-ke-hoach-bi-chep-tieu-de.md` — 15–16/10 RM2, RM6c, VA1: bản kế hoạch chép tiêu đề
  khuôn bảng tóm tắt, P93 đỏ, mỗi lần đốt trọn lượt chấm 1 (~38 phút máy); lời dặn thua hai lần.
- `docs/plans/2026-10-17-hat-giong-do-ngoai-vung-tieu-tran-ba-luot.md` — 16/10 crm K7 (crm-onehub#375): ca chập chờn ngoài vùng vật
  chạy lại xanh vẫn tiêu một lượt trong trần ba; eval đỏ sẵn của hồ sơ đã ký chặn `stale_scope` không lối khai.
- `docs/plans/2026-10-17-hat-giong-ky-lai-sau-doi-loi-tieu-chi.md` — 16/10 crm `tin-hieu-tu-ve-kho`: PR #453 đổi lời AC-8 sau chữ ký,
  thẻ và bước kiểm trước-gộp không thấy; ký lại ở #454 ghi đè chữ ký im lặng.
- `docs/plans/2026-10-17-hat-giong-cap-nhat-plugin-cay-phu-nham-ban-ghi-goc.md` — 17/10 crm nhận 2.31.0 (crm-onehub#413): lệnh cập nhật
  plugin trong cây phụ báo «đã mới nhất» theo bản ghi gốc, 14 bản ghi cây phụ lệch im lặng; kiểm bản cài chỉ in VÀNG, không lối sửa.
- `docs/plans/2026-10-17-hat-giong-ra-soat-khong-xet-moc-qua-ngay.md` — 17/10 crm OKR (onehub b1666c3ac): bốn mốc đã quá ngày
  chưa khép (m-1009, m-1013n, m-1014, m-1014d) không hiện ở khối Rà soát — luật chỉ rà hàng; tổng kết ba máy rà mốc bằng tay.
- `docs/plans/2026-10-17-hat-giong-gio-may-theo-moc-khong-xep-noi-tiep.md` — 17/10 crm: mọi mốc «bắt đầu ~17/10», R3 (~35,5–53,5
  giờ máy, mục tiêu 18/12) «hoàn tất 19/10»; mốc độc lập không xếp nối tiếp theo năng lực máy, ngày dự kiến vô nghĩa khi nhiều mốc.
- `docs/plans/2026-10-17-hat-giong-hang-lo-trinh-thieu-slug-bao-nham-chua-xong.md` — 17/10 lộ trình kit: A3, DP8 không slug, hồ sơ
  không `opportunity.md` → «Kế · dời mốc» dù đã phát hành; bốn lộ trình 24 hàng không slug, 2 xếp sai (cả hai ở kit).
- `docs/plans/2026-10-17-hat-giong-road-map-xem-trang-va-cai-goi.md` — 17/10 vòng RD1 phần E: ba việc CỘNG chủ kho gợi ý qua Mac
  Studio (lệnh xem đưa đường dẫn trang · Rà soát + Giờ máy lên trang · road-map như feature-loop, ngược ADR 0025) tách sang RD2.
- `docs/plans/2026-10-18-hat-giong-tep-theo-doi-nuot-loi-git.md` — 18/10 mốc 2.32.1 (Ngoài-2, trùng Ngoài-4 của VA2): bộ vẽ trang
  commit nuốt mọi lỗi git, lặng lẽ đọc cả ý chưa commit; nguồn khai đường tuyệt đối làm mất mọi ý.
- `docs/plans/2026-10-18-hat-giong-so-known-limits-thieu-hang-p179.md` — 13–18/10 RM2, RM4, TH-cau, RM6c, RD1: P179 đánh trượt
  một lượt S4 vì sổ giới hạn thiếu hàng cho chính hồ sơ đang chấm (≈ 40′ máy mỗi lần); máy sinh hàng sổ từ hồ sơ.
- `docs/plans/2026-10-20-hat-giong-nam-loi-kit-tu-dot-lo-trinh-tin-hieu.md` — 19–20/10 đợt Điều phối – Thợ thật của crm
  (kit 2.33.0): lệch mã phiên app/CLI · thợ chờ khoá bị coi chết · hàng T1 không hồ sơ không «xong» · giữ tươi không
  nhắm một hồ sơ · 281/299 hồ sơ đã ký «cũ»; đầu vào mốc «Tinh chỉnh sau hai đợt thử» 05/11.
- `docs/plans/2026-10-26-hat-giong-muoi-loi-kit-tu-dot-cam-mau-onehub-invest.md` — 23–26/10 đợt Điều phối – Thợ thật thứ
  hai (onehub-invest, kit 2.32–2.34): tệp sinh xung đột · đánh thức báo giả · khoá s4 sai hàng · `cong_cu` đỏ oan · `hang`
  thiếu lệnh và suy slug sai · cài từ chợ lệch thẻ · cây phụ không nâng · heredoc chặn nhầm; đầu vào thứ hai của mốc 05/11.
- `docs/plans/2026-10-26-hat-giong-tc1b-sau-danh-thuc.md` — 26/10 Cổng Bằng chứng TC1: năm mục «mở hợp đồng mới» (`vai
  --giam-sat` ghi mã CLI của phiên gọi · lời dặn «mã CLI cũng nhận» · TC1-06/TC1-09 thành bất biến lúc gộp).
- `docs/plans/2026-11-26-hat-giong-phat-hien-kem-luot-chay-chung-minh.md` — 26/11 phiên đánh giá gói pstack theo North Star:
  471 mục ngoài hợp đồng tới Cổng Bằng chứng trong một tháng, 95,4 % người ký theo đúng đề xuất của máy, chưa mục nào qua
  phản bác; hướng — phát hiện phải kèm lượt chạy chứng minh.
- `docs/plans/2026-11-26-hat-giong-dong-2-may-dem-tu-ban-ghi-phien.md` — 26/11 cùng phiên: bốn mốc liên tiếp ghi «0 ngoài
  thiết kế nghĩa là 0 ghi được»; hướng — dòng 2 do máy đếm từ bản ghi phiên, trong bộ đo vòng đã có.
- `docs/plans/2026-11-28-hat-giong-do-vong-dem-sai-phien-va-cua-so.md` — 28/11 vòng V1: dòng `gio-may` cộng cả phiên chỉ
  nhắc tên vòng, mở cửa sổ ở commit đầu (bỏ S0–S1) và đo trước khi gộp; tính chung, sổ chỉ ghi khoảng một nửa chi phí máy thật.
- `docs/plans/2026-11-28-hat-giong-tong-ket-dot-nen-onehub-inventory.md` — 26–28/11 đợt `nen` của onehub-inventory (kit
  3.1.x): chín lỗi kit C1–C9 kiểm lại trên `main` `36d29fed`, cả chín còn; làm lại sau chấm đạt là chặng đắt nhất; tám chỗ
  thiếu B1–B8 đối chiếu với các hạt giống đã có.
- `docs/plans/2026-11-29-hat-giong-chieu-do-cua-bai-da-ky-chet-am-tham.md` — 28/11 onehub-inventory (issue #55): phép E6
  của hồ sơ đã ký `don-no-bo-kiem` phá thử vào tệp kho đã bỏ khỏi git, chiều đỏ chết âm thầm tới làn ghim 22/23.
- `docs/plans/2026-11-29-hat-giong-giam-sat-chu-dong-phan-con-lai.md` — 10–11/11 đợt `nen` (issue #5): phần đã thành bản
  uỷ quyền (ADR 0030, DL6, V1), bốn loại quyền còn «vẫn hỏi chủ kho» và bốn lệnh chưa ở sổ nào.
- `docs/plans/2026-11-29-hat-giong-goi-phan-hoi-2-37-0-onehub-invest.md` — 11–13/11 onehub-invest (issue #6): tám mục — hai
  đã có hạt giống, một đổi một phần trong mã, một còn nguyên, bốn chưa đối chiếu được vì kho gửi không có bản sao ở đây.
- `docs/plans/2026-11-29-hat-giong-bang-be-mat-luc-cat-luot.md` — 29/11 onehub-inventory: bốn hàng cùng thêm giao diện vào hồ
  sơ căn ngoài bản đồ khuôn; 16/70 hàng lộ trình khai cùng mô-đun giao diện, phụ thuộc chỉ theo dữ liệu.
- `docs/plans/2026-11-29-hat-giong-khong-co-later-mo-coi.md` — 29/11 onehub-inventory: bốn lát «Later» của hai hợp đồng đã
  ký, 0/70 dòng lộ trình; thứ tự chỉ còn ở mục G-2811-15 của sổ luật (khoảng dòng 3 100).
- `docs/plans/2026-11-30-hat-giong-giai-doan-2-chuyen-nha.md` — 19–21/11 đợt chuyển nhà: tách nhật ký thay đổi, ba giới hạn
  Design Assembly, ba chỗ engine 3.0 vấp ở vòng chuyển kho đầu, sáu mục đối chiếu Repo Standards.
- `docs/plans/2026-11-30-hat-giong-goi-cheo-loi-dieu-phoi.md` — 13/11 vòng B1: lõi gọi thẳng thư mục điều phối, hằng mã tra
  plugin theo tên cũ.
- `docs/plans/2026-11-30-hat-giong-sau-goi-dl-ba-kho.md` — 18/11: sáu gói DL1–DL6 của thiết kế ba kho soi theo luật của kit.
- `docs/plans/2026-11-30-hat-giong-chin-muc-mo-cua-kho-cu.md` — 19/11 bước 1.9: ba PR và sáu vấn đề của kho cũ ghi lại
  trước khi đóng.
- `docs/plans/2026-11-30-hat-giong-ghi-chu-phat-hanh-rong-hon-thuoc.md` — 30/11 onehub-inventory: ghi chú phát hành 3.3.0
  nói thẻ hồ sơ đã ký giữ nguyên từng byte; thẻ của `english-query-words` (đã ký) thêm khoá `mang_sang`, 12 eval.
- `docs/plans/2026-11-30-hat-giong-sau-loi-dieu-phoi-inventory-3011.md` — 30/11 onehub-inventory, đợt `dieu-phoi-nen` trên
  kit 3.3.0: tám lỗi điều phối và chấm; làn ghim #139 đốt 44,9 phút vì cơ sở dữ liệu của dãy tắt.
- `docs/plans/2026-11-30-hat-giong-s4-xac-nhan-khong-kham-pha.md` — 30/11 crm-onehub, vòng nâng kit 3.3.0 và số đo 284 lượt
  chấm tháng 11 ở ba kho: 26 % hồ sơ PASS lượt đầu; bộ test của kho chiếm 77 % thời gian S4; bốn hướng nghiệm chưa chọn.
- `docs/plans/2026-12-01-hat-giong-ba-cho-ho-sau-dp9.md` — 01/12 Cổng Bằng chứng DP9: tám mục «mở hợp đồng mới» gom thành ba
  lỗi của gói điều phối (gộp ngoài hàng bỏ qua uỷ quyền, ô đã quyết không tới worktree, phiên chết ở cổng không ghi danh lại).
- `docs/plans/2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md` — 01/12 đợt `moc-b-2911` trên gói 3.3.0: mười lăm khe của kit
  đo ở sổ lách tay của giám sát (giảm tải theo một cờ hệ điều hành làm đợt đứng 3 giờ 38 phút, báo động oan của chẩn đoán,
  thước ký→gộp ghi rỗng, bộ kiểm toàn kho chạy hai lần ở bước thi công).
- `docs/plans/2026-12-03-hat-giong-duong-nen-chet-van-bao-dang-do.md` — 02/12 Cổng Bằng chứng NV2: hai mục «mở hợp đồng
  mới» cùng gốc (đường nền chết giữa chừng để lại tệp nền «đang đo» vĩnh viễn, thẻ hai cổng không phân biệt được với nền
  đang chạy); gặp lại ngoài đời cùng đêm khi app khởi động lại làm chết nền của TC7.
- `docs/plans/2026-12-03-hat-giong-khe-kit-tu-dot-moc-c-0212.md` — 02–03/12 đợt `moc-c-0212` trên gói 3.4.0: chín khe của
  kit đo ở sổ lách tay của giám sát (tiêu chí phạm-vi-tệp dạng danh sách đóng đẻ 3 trong 5 lượt gọi chủ kho của TC7, thợ
  giăng lệnh chờ sau khi xin chữ ký, `gop` từ chối hồ sơ máy đã thông và PR nháp, không có lệnh chuyển dãy sang worktree mới).
- `docs/plans/2026-12-06-hat-giong-khe-kit-tu-sp-3-viet-lai.md` — 06/12 onehub-inventory, vòng `sp-3-viet-lai` trên gói 3.6.0:
  làn trước chữ ký không tự bỏ qua khi cách khai phép đo đã đo trên cây làm việc; phép soát tại máy thiếu bước kiểm vùng
  của cổng gộp CI (hai lần trong một ngày); ghi kèm eval viết lệnh trực tiếp bị chặn lên «Đạt».
- `docs/plans/2026-12-08-hat-giong-dot-dung-la-trang-thai-khong-phai-su-kien.md` — 08/12, tách từ mục 1 của hạt giống đợt
  `moc-b-2911`: việc chờ của giám sát đọc sự kiện nên đợt đứng 3 giờ 36 phút không còn mục nào nhắc; đồng hồ trần 60 phút
  sẽ gọi 26 lần ở hai đợt cho một lần đứng thật. CỘNG, chờ chủ kho gọi tên.
- `docs/plans/2026-12-08-hat-giong-ghim-lai-theo-phan-doi.md` — 08/12, đề xuất 1 của bản chẩn đoán S4 đợt studio
  (onehub-inventory): làn ghim lại chỉ chạy lại eval có `paths` giao phần đổi, cấm eval mới phủ cả kho; mô phỏng trên 15
  lượt thật giữ 48/184 eval, ước tiết kiệm 1–2 giờ máy mỗi đợt. Bản làm đi cùng PR #106, CỘNG, chờ chủ kho duyệt.
- `docs/plans/2026-12-08-hat-giong-vung-tep-chep-vao-tieu-chi-da-ky.md` — 08/12, đọc tiếp mục 1 của hạt giống đợt
  `moc-c-0212`: gói không bảo S1 viết tiêu chí liệt tên tệp được chạm; TC7 tốn ba lượt gọi chủ kho vì nó, TC9 gộp kèm một
  tệp ngoài danh sách của chính mình; 57 và 50 trên 60 vòng đã gộp chạm bản đồ và sổ giới hạn. Ba nấc nghiệm, chưa chọn.
- `docs/plans/2026-12-08-hat-giong-kho-nao-da-cai-moc-khong-co-cho-ghi.md` — 08/12, đề xuất C5 của bản tổng hợp 07/12: việc
  «kho nào đã cài mốc nào» chỉ vào git của kho kit khi vòng phát hành kế đo tay; đợt đóng trước thẻ nên đóng đợt không phải
  chỗ ghi; ngưỡng 21 ngày đếm 0 trên ba mốc B, C, D. Hai nấc nghiệm, chưa chọn.
- `docs/plans/2026-12-08-hat-giong-ky-va-xanh-ma-chua-gop-khong-xay-ra.md` — 08/12, vế hai của đề xuất C1: trên 30 PR đã
  thông từ 20/11, CI xanh tới gộp là 0–1 phút nên đồng hồ «ký và xanh mà chưa gộp» gọi 0 lần; năm PR ghim lại sau chữ
  ký chiếm 58 % số phút ký → gộp; thước của đợt rỗng ở ba trên bảy hàng. Không dựng đồng hồ.
- `docs/plans/2026-12-08-hat-giong-ghim-ngay-truoc-gop.md` — 08/12, đề xuất 2–3 của bản chẩn đoán S4 đợt studio
  (onehub-inventory): 13 lượt ghim lại sau chữ ký, 693′; luật «chỉ hàng đầu hàng gộp được ghim» giữ nhiều nhất 5 lượt,
  tránh 8 lượt ≈ 382′. Bản làm đi cùng PR, CỘNG, chờ chủ kho duyệt.
- `docs/plans/2026-12-08-hat-giong-may-cham-phu.md` — 08/12, máy chấm phụ qua SSH (Mac mini của chủ kho): khe nặng thứ
  hai cho ghim lại và đường nền, máy phụ chết thì lượt về máy chính. Bản làm đi cùng PR, CỘNG, chờ chủ kho duyệt.
- `docs/plans/2026-12-09-hat-giong-dung-ca-cay-va-lan-db.md` — 09/12, bài học chạy tay trên máy phụ: dừng lượt nặng là
  dừng cả cây (TERM, ân hạn, KILL, kiểm) rồi hạ lane DB; mỗi lượt tự dựng lane nó dùng. Bản làm đi cùng PR, CỘNG, chờ chủ
  kho duyệt.
- `docs/plans/2026-12-08-hat-giong-can-nguoi-tra-loi-qua-xong.md` — 08/12 Cổng Bằng chứng DP11, mục Ngoài-1 «mở hợp đồng
  mới»: yêu cầu `can-nguoi` có hai đường trả lời (chủ kho gõ trong phiên của dãy · giám sát `tin XONG`), không đường nào
  khép vòng ở cả hai phía; đợt `va-dieu-phoi-0712` đếm 4 yêu cầu đã trả lời mà sổ việc chờ còn giữ suốt chín nhịp. Ba nấc
  nghiệm, chưa chọn.
- `docs/plans/2026-12-09-hat-giong-may-cham-phu-khi-hong-va-khi-ap-ket-qua.md` — 09/12 Cổng Bằng chứng DP10, các mục
  Ngoài-1, 5, 6, 7, 9 «mở hợp đồng mới»: năm chỗ lệch của máy chấm phụ khi máy phụ hỏng và khi kết quả về máy chính
  (lệnh chờ không được nhận ra · đơn xếp lại mất mức ưu tiên · áp hỏng trông như bài kiểm đỏ · hai máy nhìn hai nhánh
  chính · bàn giao không thấy khe phụ). Đọc mã, chưa tái hiện; nghiệm chưa chọn.
- `docs/plans/2026-12-09-hat-giong-ve-sinh-ghim-mat-ban-env-da-cat.md` — 09/12 Cổng Bằng chứng DP10, mục Ngoài-15 «mở
  hợp đồng mới»: lượt trước bị giết giữa chừng rồi chỗ cũ có tệp mới thì bản `.env*` đã cất bị ghi đè, trong khi máy in
  «giữ bản cất». Đọc mã, chưa tái hiện; hai nấc nghiệm, chưa chọn.
- `docs/plans/2026-12-09-hat-giong-khe-kit-tu-dot-va-dieu-phoi-0712.md` — 09/12, sáu nhóm khe đo ở đợt `va-dieu-phoi-0712`
  (gói 3.6.0): khoá chấm cấp máy không có hàng chờ giữa hai đợt (một đơn 12 phút chờ 344 phút) · lệnh nối lại và chẩn
  đoán báo oan 16 nhịp · dãy ở đoạn ký → gộp không còn ai canh, thước ký → gộp bắt đầu ở commit chữ ký · hai hàng cùng
  gói trong một đợt · hai khe lúc mở đợt · hai khe do đợt khác báo, chưa tái hiện.
- `docs/plans/2026-12-11-hat-giong-nang-loi-chay-tu-goi-dang-cai.md` — 11/12 Cổng Bằng chứng NM9, mục Ngoài-1 và Ngoài-2
  «mở hợp đồng mới»: bước 1 của khối ba bước bật khoá không nói chạy `chay` từ gói đang cài; chạy từ `loi/` của đợt thì
  lõi không được nâng mà vẫn báo đã chạy, rồi đợt kẹt khi thêm khoá. Đọc mã, chưa tái hiện; nghiệm chưa chọn.
- `docs/plans/2026-12-12-hat-giong-khe-kit-tu-dot-nhieu-may-buoc-2-1112.md` — 12/12, tám nhóm khe đo ở đợt
  `nhieu-may-buoc-2-1112` (tám hàng đã gộp): ba hàng «chưa đo» của thước ký → gộp là ba hàng dài nhất (~2, ~8 và 6 giờ
  39 phút) · mỗi PR vào nhánh chính làm hỏng bằng chứng đã ký của PR khác qua hai trang bản đồ · vòng khoá chết ba cạnh
  ở hồ sơ đã ký (một lượt gọi người ngoài thiết kế) · khoá chấm cấp máy giữa hai đợt lần đo thứ hai, bản sửa NM3 chưa
  tới nơi chạy · lượt chấm đầu đỏ vì ca soát chung · ca chập chờn khi máy tải cao · năm khe lẻ của gói điều phối và của
  thẻ · lời chủ kho trong hàng lộ trình do máy viết.
- `docs/plans/2026-12-14-hat-giong-do-cho-ton-cua-lan-va-ba-khe-may-phu.md` — 14/12, từ đợt studio của kho
  `onehub-inventory` và một buổi đo trên máy chấm phụ: kit ghi thời gian cả làn mà không ghi từng lệnh hay đường cong
  tải (buổi đo tay loại ba hướng tối ưu và thấy một phần ba đồng hồ là máy chờ một tệp bài nối đuôi) · ba khe còn lại
  của máy chấm phụ (đường ngoài worktree, `DATABASE_URL` thừa hưởng ở lượt có làn DB, thiếu cờ «chỉ máy phụ») · khoá vào
  máy phụ chưa thu hẹp được. Đọc mã ở 3.8.0, chưa tái hiện ở kho kit.
- `docs/plans/2026-12-16-hat-giong-bo-bai-mang-theo-bam-va-nguon-xanh-lan-chay-dau.md` — 16/12, từ sổ chạy một tuần của
  kho `onehub-inventory` (79 lần chạy bộ test trình duyệt chung): bộ test chỉ mang sang được từ lượt liền trước, mang
  theo băm đầu vào như eval khai `carry_inputs` thì được 11 thay vì 7 trong 51 lần chạy lại · lần chạy đầu của một hồ
  sơ không có nguồn xanh nào để mang (0 trong 28, trần là 6). Mô phỏng trên sổ chạy, đọc mã ở 3.8.0, chưa tái hiện ở
  kho kit.
- `docs/plans/2026-12-16-hat-giong-luoi-truoc-khi-day-khoa-lan-v-truoc-pass.md` — 16/12, từ mốc 3.9.0: móc trước khi
  đẩy chặn mọi trạng thái của hồ sơ làn V trước lượt chấm đạt, trong khi thẻ đòi lượt CI trên commit chưa đẩy được; một
  lần chủ kho đẩy tay ngoài thiết kế, một lượt chấm REJECT chỉ vì ca P161.
- `docs/plans/2026-12-16-hat-giong-thuoc-ho-so-moc-gay-theo-thoi-gian.md` — 16/12, từ mốc 3.9.0: thước của hồ sơ mốc cũ đỏ
  dù vật không đổi, bốn hình dạng trong một mốc (đo tới HEAD, đọc tệp thoát sớm dưới pipefail, thước tài liệu đếm dòng,
  phụ thuộc thứ tự ghim).
- `docs/plans/2026-12-16-hat-giong-lenh-tu-thong-bo-qua-viec-kho-dao.md` — 16/12, từ mốc 3.9.0: lệnh tự thông đưa hồ sơ mốc
  sang «máy thông» vì không xét khó đảo; thẻ làn V thiếu ô ký và vế gộp, Cổng Bằng chứng tốn ba lượt gọi thay vì một.
- `docs/plans/2026-12-16-hat-giong-bo-do-diem-re-nhan-dang-chu.md` — 16/12, từ vòng cờ điểm rẽ nhánh: bộ dò nhận dạng chữ,
  ba lượt chấm mỗi lượt lộ ca biên mới; 483 trên 660 cờ còn lại đến từ một tệp chạy chung.
- `docs/plans/2026-12-16-hat-giong-args-luot-cham-mang-khoa-khong-ai-doc.md` — 16/12, từ mốc 3.9.0: args lượt chấm 193 KB,
  149 KB là khoá lượt chấm không đọc; workflow không nhận đường tệp nên phiên phải lược tay.
- `docs/plans/2026-12-19-hat-giong-nhieu-may-phu-va-s4-tren-may-phu.md` — 19/12, đợt studio của onehub-inventory: 0 lượt
  e2e của S4 chạy trên mini trong 24 giờ, 3 lần chờ khoá `s4` quá 30 phút (lâu nhất 77′); `may_phu` nhận danh sách máy,
  bộ suite của lượt chấm sang máy phụ khai `s4`. Bản làm đi cùng PR, CỘNG, chờ chủ kho duyệt.
- `docs/plans/2026-12-19-hat-giong-lenh-cho-boc-lai-bi-bao-giang-lai.md` — 19/12, đợt studio của onehub-inventory: lệnh
  chờ bọc trong `bash -c` với bộ lọc nháy kép đã thoát làm chẩn đoán báo dãy U (trước đó L, A) giăng lại dù đang chờ;
  `lenhChoSong` bỏ `\` trước khi so, ca VD-2b. Hình dạng thứ hai của lớp Ngoài-1 (09/12).
- `docs/plans/2026-12-21-hat-giong-luot-cham-dot-vi-thuoc-va-hang-cho-gop-18d.md` — 21/12, chủ kho gọi tên ở phiên kit:
  tám khe đo ở hồ sơ 18d của `onehub-inventory` (năm lượt chấm, 55 giờ máy, 7 lượt gọi chủ kho trước Cổng Bằng chứng)
  và số nền 97 hồ sơ của cùng kho: phán quyết đi cả gói · tệp lệnh chung làm mất quyền dùng lại · lượt chấm không có
  chạy lại riêng và đỏ sẵn trên nền · trần 3 lượt đếm cả lượt hạ tầng · đạt rồi không giữ được chỗ trong hàng gộp · một
  eval là cả bộ thử của kho · mỗi hồ sơ tự viết bộ đo · phiên giám sát đổi giới hạn thành việc. Đếm cỡ cùng ngày:
  chạy lại riêng chỉ chạm 13–21 trên 369 lượt; lớp lớn nhất là «đạt rồi vẫn sửa theo phát hiện rồi chấm lại», 45
  trên 75 lượt chấm sau một lượt đạt. Chủ kho quyết «lên thẻ trước» (luật 47 của đợt studio); kit không đổi.
- `docs/plans/2026-12-24-hat-giong-ke-cho-dung-cung-khoi.md` — 24/12, trang đề nghị của design-assembly và một kho tiêu thụ
  gặp lại cùng nhu cầu: không bước nào của kit kể mọi chỗ dùng của khối mà hàng chạm, nên các màn khác đổi theo hoặc lệch đi
  mà không ai được hỏi. Chạy thử trên kho giả ở 3.11.0; ngưỡng do máy đề xuất, kit không đổi.
- `docs/plans/2026-12-29-hat-giong-luoi-truoc-khi-gop-dung-khong-noi-ly-do-tren-mac.md` — 29/12, gặp khi soạn
  hai ô `viec-cho-bao-dung` và `dong-trang-thai-mot-viec`: trên máy Mac đặt `LANG=en_US.UTF-8`, lưới trước khi gộp dừng
  với `unbound variable` thay vì nói hồ sơ thiếu gì; bốn chỗ trong một tệp, vẫn chặn, không cho lọt.

K7 («pin nói ra ô nó không đo») **đã xong ở kho này** — vòng `ghim-lai-noi-ra-o-khong-do`, gộp
20/09 (PR #190). Không mở lại.

## Out of scope từ khám phá

- Không đặt trần số ô tồn kho bằng một con số cứng — trần bằng neo, không bằng đếm; con số cứng
  là ngưỡng «sống» để đọc, không phải răng.
- Không xoá 46 ô tồn kho — về hạt giống, giữ chữ; xoá là khó đảo.
- Không sửa nghi thức thu-phạm-vi (01/09) — nó đúng; chỉ đổi nơi phạm vi thu về (hạt giống thay
  vì ô).
- Không dựng phép đo mới cho hàng đợi — đọc bằng lệnh git đã có trong finding (luật (a): bộ đo
  một tầng).
