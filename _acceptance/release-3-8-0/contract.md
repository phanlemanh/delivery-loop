---
schema_version: 1
feature: Phát hành kit — Mốc F, mang tới kho tiêu thụ tám hồ sơ được ký sau thẻ v3.7.0 (đợt vá nhiều máy của gói Điều phối — NM1, NM3, NM7, NM8, NM9, NM10, NM11, NM12); chiến dịch ghim lại của mốc; số đặt lúc cắt
slug: release-3-8-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: tệp khai năm gói + câu khớp-phiên-bản của GUIDE + CHANGELOG + lộ trình + hồ sơ mốc + sổ chạy và báo cáo của hồ sơ được ghim lại + bản đồ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by: Manh Phan
approved_at: 2026-12-12
---

# Acceptance Contract: release-3-8-0

## Context

**Lời giao:** phiên giám sát đợt `dieu-phoi-nhieu-may-buoc-2-1112` mở vòng này 12/12, sau khi đợt khép với 8/8 hàng đã
gộp: cắt Mốc F thành một bản phát hành theo nếp của hồ sơ `release-3-7-0`. Luật chiều rộng (b): giữa hai mốc mà một kho
nhận tối đa một vòng sửa kit — cửa sổ này đã có tám vòng, nên việc kế là phát hành, không thêm vòng sửa. Vòng chạy một mình,
không mở đợt Điều phối.

**Lộ trình:** mục `Mốc F` của `docs/plans/lo-trinh-kit.json` (ngày ước 15/12, «kho nhận dự kiến: Inventory; số đặt lúc
cắt») gom tám hàng NM1, NM3, NM7, NM8, NM9, NM10, NM11, NM12. Cả tám đã ký và đã gộp.

**Nền:** gốc vòng `f292cd9f` (đỉnh nhánh chính, gộp PR #136, 12/12). Không đợt Điều phối nào chạy trong kho kit. Một đợt của
kho Inventory đang chạy trên cùng máy và giữ khoá chấm cấp máy từng lúc — lượt chấm của mốc có thể phải chờ lượt.

**Cửa sổ này có gì** — suy từ kho bằng quan hệ (AC-3), không chép tay. **Tám hồ sơ được ký** sau thẻ `v3.7.0` (`b80a7fe3`):

| Hồ sơ | Hàng | PR | Trạng thái |
|---|---|---|---|
| `khuon-luat-dot-khop-goi` (T2) | NM9 | #124 | `signed-off` 11/12 |
| `khoa-cham-cap-may-co-hang-cho` (T2) | NM3 | #123 | `machine-cleared` 11/12 |
| `hang-cho-hang-may-kia-tu-vao` (T2) | NM1 | #127 | `machine-cleared` 11/12 |
| `lenh-gop-khong-chan-vi-do-san` (T2) | NM7 | #125 | `machine-cleared` 11/12 |
| `thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky` (T2) | NM10 | #134 | `machine-cleared` 11/12 |
| `soat-may-phu-luc-mo-dot` (T2) | NM12 | #135 | `machine-cleared` 12/12 |
| `bo-bai-chung-khai-duoc-lenh-dai` (T2) | NM11 | #133 | `signed-off` 11/12 |
| `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` (T2) | NM8 | #131 | `signed-off` 12/12 |

**Không PR nào đổi vật mà không kèm hồ sơ.** Mười một PR còn lại của cửa sổ chỉ là tài liệu, ô và hạt giống (#115, #116,
#117, #118, #119, #120, #121, #122, #126, #132, #136). Gói đổi tệp từ thẻ trước: `acceptance-gate`, `feature-loop`,
`dispatch`; `roadmap`, `knowledge` chỉ đổi số; `diagram-design` không đổi.

**Bề mặt mới của cửa sổ — đã soát trong mã, không chép từ lời giao:**

- Ba khoá bật theo lựa chọn, vắng thì chạy như bản trước: `gop_tha_o_do_san` và `luoi_gop_nhanh` của gói đợt (NM7 — có
  trong danh sách khoá của `plugins/dispatch/scripts/hinh-dang.mjs`, `plugins/acceptance-gate/scripts/hop-thu/hinh-dang.mjs`
  và `plugins/acceptance-gate/scripts/so-khoa.cjs`); `feature_loop.suite_long_running` (NM11 — `so-khoa.cjs`,
  `plugins/feature-loop/scripts/s4-args.mjs`; vắng thì đối số của lượt chấm giữ nguyên từng byte). Gói đợt 3.7.0 gặp hai
  khoá của NM7 sẽ báo «khoá lạ» — nâng kit TRƯỚC, bật khoá SAU.
- **Một đổi hành vi mặc định, không qua khoá:** mục bấm gộp của NM8 — bộ phát lịch ghi mục «PR chờ người bấm gộp» vào hộp
  quyết định ở mọi đợt có PR đã ký chạm vùng cấm, khi đợt bật tự gộp, CI đầu PR xanh và khoá gộp trống; kèm lời gọi `gh` mỗi
  nhịp. Không có khoá tắt.
- NM12 (soát máy phụ lúc mở đợt) chạy dưới khoá `may_phu` đã có từ 3.7.0; mỗi lần thức `--nhe` tốn thêm một lệnh SSH.
- Đổi hành vi không thêm bề mặt: NM3 hàng chờ khoá chấm cấp máy (một đợt thì không đổi), NM1 hàng của máy kia tự vào đợt
  khi hàng trước đã gộp, NM10 thước ký → gộp đọc được hàng có commit sau chữ ký, NM9 chỉ đổi chữ của luật đợt và README.

**Vật của mốc** (trên nền `f292cd9f`):

1. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` lên số mốc (ca vĩnh viễn P200: năm gói lõi
   CÙNG một số); `diagram-design` giữ `3.0.0`. Mô tả hai gói lõi đổi mục của số mới; câu «Khớp phiên bản» của GUIDE đổi theo.
2. Mục số mới của `CHANGELOG.md`: đủ mục con cho tám hồ sơ, ai bị ảnh hưởng, kho tiêu thụ làm gì khi nhận (nâng kit trước,
   bật khoá sau; đổi hành vi mặc định của NM8), lớp chép CI, giới hạn đã khai, năm dòng số, dòng «khoá đã phát hành: k/N kho
   bật», dự báo, điều kiện tin cậy, dòng hiệu chuẩn.
3. **Chiến dịch ghim lại của mốc** (GUIDE mục 7.1): một làn máy `--tung-ho-so` tại commit đã nâng số. Danh sách chốt ở S3 bằng
   vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`) ở hai điểm — thẻ `v3.7.0` và commit nâng số — theo luật mốc 3.6.0:
   hồ sơ của cửa sổ + hồ sơ còn mới ở thẻ trước mà hoá cũ trong cửa sổ.
4. Mục Mốc F trên `docs/plans/lo-trinh-kit.json` mang số, ngày khép thật và câu kho nhận (Hỏi-2); `PRODUCT-MAP.md` và
   `LO-TRINH.html` vẽ lại bằng máy.
5. Hồ sơ này với `chay.sh` (bản của release-3-7-0, đổi mốc `v3.7.0`, tập cửa sổ, tập ghim lại, số); dòng 1 đo bằng
   `do-dong-1.sh` của release-3-1-1 (`do-dong-1.md`, kèm một ô đếm tay); nguồn đếm năm dòng ở `so-lieu.md`.

Số đề xuất **3.8.0** (minor — Hỏi-1): cửa sổ thêm ba khoá bật theo lựa chọn (`gop_tha_o_do_san`, `luoi_gop_nhanh`,
`feature_loop.suite_long_running`) và một đổi hành vi mặc định (mục bấm gộp NM8). Không gỡ bề mặt nào; không đổi khuôn hồ sơ.

## Criteria

Mọi lệnh `chay.sh <nhóm>` đo ở HEAD: thẻ `v<số>` gắn vào commit gộp PR mốc.

- AC-1: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — năm gói lõi mang CÙNG một số hợp semver, `diagram-design` hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mục ấy của `feature-loop` tự khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-2: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (`feature_loop.suite_keys` — các khoá đọc từ CI theo `suites_from_ci` của kho kit, `kiem_ban_cai_moc` tại máy), Then mọi lệnh XANH trên đúng commit lượt chấm.
- AC-3: Given tập hồ sơ ĐƯỢC KÝ (`signed-off`, `machine-cleared`, `da-cham-boi-thuc-te`) sau thẻ `v3.7.0` tới HEAD, suy từ kho (`chay.sh cua-so`), When so với tám hồ sơ kể trong Context, Then hai tập BẰNG NHAU.
- AC-4: Given mốc `b80a7fe3` (thẻ `v3.7.0`), When so `plugins/diagram-design/` và số của nó với HEAD (`chay.sh dd-giu`), Then thư mục KHÔNG có dòng đổi VÀ số bằng số ở mốc.
- AC-5: Given mốc `b80a7fe3`, When liệt tệp đổi dưới `plugins/roadmap/`, `plugins/knowledge/` tới HEAD (`chay.sh goi-doi`), Then tập tệp đổi BẰNG đúng hai tệp khai VÀ mọi dòng đổi là dòng `"version"`.
- AC-6: Given khối INIT-CI-COPY-LIST của `acceptance-init`, gạch «Lớp chép CI» của mục mới trong CHANGELOG và mốc `b80a7fe3`, When so tệp nào của lớp chép đổi byte hay mới có tới HEAD (`chay.sh lop-chep`), Then tập tệp đổi BẰNG tập ghi chú kể.
- AC-7: Given các hồ sơ mà chiến dịch ghim lại đã ghim, kể trong Notes «Chiến dịch ghim lại», When hỏi vị từ «bằng chứng còn mới» cho từng hồ sơ ở HEAD (`chay.sh ghim-lai`), Then mọi hồ sơ trả «còn mới» và lệnh thoát 0 với «XANH: <n>/<n> hồ sơ của chiến dịch ghim lại còn mới ở HEAD».
- AC-8: Given mục mới của `CHANGELOG.md` cùng nguồn nó chép, When đọc từng phần, Then (i) mục con của tám hồ sơ là chữ của hồ sơ ấy, không nói rộng hơn, và giới hạn kể khớp Notes và sổ quyết định của nó; (ii) đoạn mở nói đúng cửa sổ không có PR đổi vật nào thiếu hồ sơ và kể các PR chỉ là tài liệu; (iii) năm dòng số khớp `so-lieu.md` và `do-dong-1.md`, ô máy không đo được nói rõ là đếm tay, rỗng hay chưa xác nhận; (iv) «Kho tiêu thụ làm gì khi nhận» nêu lớp chép CI, ba khoá bật theo lựa chọn và cái giá khi bật, và nói thẳng mục bấm gộp của NM8 là đổi hành vi mặc định không qua khoá; (v) dòng «khoá đã phát hành: k/N kho bật» và dòng hiệu chuẩn khớp `so-lieu.md`; (vi) căn cứ chọn số và câu kho nhận đúng chữ chủ kho chọn ở Cổng Phạm vi. (judgment)
- AC-9: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.
- AC-10: Given cây ở commit lượt chấm, When chạy ca VC8 (`chay.sh vc8`) ở máy trước khi mời Cổng Bằng chứng và trong lượt chấm, Then ca VC8 (mọi tệp `docs/plans/*-hat-giong-*.md` được một hồ sơ trích tên) xanh — cửa sổ thêm ba hạt giống mới.

## Coverage

- Quét theo hai trục của nếp release-2-1-0 → 3.7.0, không quét lại: Trục A · vật của một lần cắt số (tệp khai | dòng
  khớp-phiên-bản | mô tả người-dùng-nhận-gì | phạm vi diff | gói đổi/không đổi | lớp chép CI | bản cài khớp thẻ) `[thước
  CE: bốn mươi lăm mốc trước đã dùng thật]` · Trục B · hành trình hồ sơ (bằng chứng | biên merge | chiến dịch ghim lại)
  `[thước CE: xanh_sach_check + ADR 0012 + GUIDE mục 7.1]`. Ô Core → AC-1 · AC-2 · AC-3; gói giữ số → AC-4; gói chỉ đổi số
  → AC-5; lớp chép CI → AC-6; ghim lại → AC-7; ghi chú nhận → AC-8 (judgment); bản cài khớp thẻ → AC-9; hạt giống ↔ hồ sơ
  → AC-10. Ô mới của mốc này: đổi hành vi mặc định không qua khoá (mục bấm gộp NM8) — AC-8 (iv) đòi ghi chú nói thẳng điều đó
  (luật «sửa kit vì sự cố một kho phải cân trên mọi kho»).

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; ngưỡng của từng hàng sống ở hồ sơ của nó.

## Out of scope

- Đổi dòng mã cổng hay mã gói — mốc không dựng răng mới và không sửa engine; thấy lỗi engine thì dừng và báo.
- Nâng Inventory (hay kho tiêu thụ nào khác) lên số mới, sửa gói đợt hay `ci.yml` của kho ấy — việc của phiên riêng sau khi
  thẻ có.
- Mở vòng sửa kit mới cho các khe của hạt giống `2026-12-12-hat-giong-khe-kit-tu-dot-nhieu-may-buoc-2-1112.md` hay issue 43, 44
  — luật chiều rộng (b); chỉ ghi chỗ cắt cho cửa sổ kế ở Notes.
- Đổi thẻ marketplace đang ghim trên máy làm kit (`~/.claude/settings.json`) — việc sau mốc, khi chủ kho nói.
- Sửa sử cũ: mục CHANGELOG 3.7.0 trở về trước giữ nguyên.
- Sửa hồ sơ đã ký nào ngoài sổ chạy và báo cáo mà làn ghim lại tự ghi.

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR mốc khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 2 (Cổng Phạm vi, Cổng Bằng chứng).
  Cổng Phạm vi dừng chờ người vì có câu thật (Hỏi-1, Hỏi-2).
- **Thẻ gắn vào đâu.** Thẻ `v<số>` là thẻ có chú thích (annotated), gắn TAY vào commit gộp PR mốc sau khi CI trên chính commit
  gộp ấy xanh — nếp của mọi mốc trừ 3.1.1; kho không có quy trình CI nào tạo thẻ. PR mốc gộp bằng commit gộp, không squash,
  không bật tự gộp. PR chỉ tài liệu gộp giữa vòng thì gộp nhánh chính vào nhánh, không ghim lại.
- **Nhánh chính tiến sau chữ ký** (mục C của hạt giống khe kit, nghiệm (c)): gộp nhánh chính vào nhánh, ĐẨY commit gộp trước,
  rồi mới ghim lại. Lưới trước khi đẩy chặn thì dừng và báo chủ kho, không lách lưới.
- **PR mốc mở sớm:** nhánh đẩy và PR nháp mở ngay sau S1; PR chỉ chuyển sẵn sàng ở Cổng Bằng chứng.
- **Lượt chấm của mốc đọc bộ test từ CI** (khoá kho kit bật ở TC10): cuối S3 đẩy nhánh (`pr-san-sang.mjs --cuoi-s3`); sau lượt
  chấm chạy `doc-ci.mjs --write --cho 30`; sau mỗi lần đẩy, chờ lượt CI mới của đúng đầu nhánh trước khi đọc. Sau lượt chấm
  ghi sổ giới hạn (`so-gioi-han.cjs --write`) trước khi đẩy — mốc 3.7.0 mất một lượt vì bỏ sót bước này.
- **Chiến dịch ghim lại** — danh sách chốt ở S3 (Context, mục 3): vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`)
  đo trên mọi hồ sơ đã ký ở thẻ `v3.7.0` (272 hồ sơ, 20 còn mới) và ở nhánh mốc sau commit nâng số `e07a4268` (280 hồ sơ,
  0 còn mới). **Hai mươi hồ sơ còn mới ở thẻ đều hoá cũ trong cửa sổ** (gồm `release-3-7-0`); 252 hồ sơ đã cũ từ trước thẻ
  giữ lý do của các mốc trước. Danh sách gồm **hai mươi tám hồ sơ**: tám hồ sơ của cửa sổ + hai mươi hồ sơ ấy — đúng tập
  `GHIM` của `chay.sh`. Một làn máy `--tung-ho-so --write` tại đỉnh nhánh mốc.
- **Đường nền đầu vòng không chạy** (tiền lệ release-3-1-1 → release-3-7-0): nền đối chiếu bằng CI push trên nhánh chính.
- **Luật chiều rộng (b):** Mốc E đã được một kho nhận (Inventory ghim `v3.7.0`, `8c6d51a2`, 09/12). Giữa Mốc E và mốc này có
  tám vòng sửa kit — tám hàng của một đợt Điều phối mà lộ trình đã gom vào Mốc F.
- **Chỗ cắt cho cửa sổ kế** (luật chiều rộng (c)): không mở vòng sửa kit mới cho tới khi Inventory đã cài mốc này. Ứng viên
  cho MỘT vòng duy nhất sau đó — chỉ là ứng viên, chủ kho gọi tên: issue 43 (lượt chấm ghi PASS khi còn mục trong hợp đồng mức
  vừa hoặc thấp) và issue 44 (lượt chấm ghi PASS khi kho thiếu quy trình soát `reviewSkillPath`). Các khe khác của đợt nằm ở hạt giống
  `docs/plans/2026-12-12-hat-giong-khe-kit-tu-dot-nhieu-may-buoc-2-1112.md`, không thành ô.
- **Khe tìm thấy khi ghim lại (12/12) — chủ kho chọn SỬA TRONG MỐC (13/12):** lệnh bọc `giu-nhip` của gói Điều phối có một
  khoảng hở giữa lúc khởi lệnh con và lúc gắn bộ nghe tín hiệu dừng — trong khoảng ấy nó còn đang chụp bảng tiến trình,
  việc mất cỡ trăm mili giây khi máy tải cao. Tín hiệu dừng tới đúng lúc đó thì lệnh bọc chết thẳng (mã rỗng thay vì 143)
  và lệnh con bị bỏ lại, mồ côi. Dựng lại được 6/12 lần khi chạy song song mười hai lượt; chạy một mình thì xanh. Nó làm
  ca `lệnh bọc: mã thoát, SIGTERM, ngoài đợt` đỏ, kéo theo DP1-03 và eval E10 của `va-dieu-phoi-sau-dot-nen` đỏ ba lần
  liền ở làn ghim trên máy này. Đã sửa: gắn bộ nghe tín hiệu trước khi khởi lệnh con (bản cũ đỏ 12/12, bản sửa xanh 12/12
  ở 12 lượt song song). Giá: mốc mang một đổi vật không có hồ sơ chấm (CHANGELOG ghi riêng), và chiến dịch ghim lại chạy
  lại trọn 28 hồ sơ.
- Known limits — chọn ở Cổng Bằng chứng 2026-12-13:
  - Ngoài-1: Sau khi bản phát hành này ra, nếu bản phát hành kế chạm vào vài gói nhất định thì phép kiểm của bản này sẽ báo đỏ dù không có gì hỏng. Người làm kit sẽ mất thời gian tra ra là báo động giả.
  - Ngoài-2: Bản sửa lỗi lệnh dừng giữa chừng không có phép kiểm riêng canh giữ. Sau này nếu ai vô tình đổi lại thứ tự, lỗi cũ có thể quay lại mà không ai biết ngay.
  - Ngoài-5: Phép kiểm chỉ xác nhận 28 hồ sơ đã liệt kê đều còn mới. Nếu có hồ sơ đã ký nào bị sót khỏi danh sách thì nó vẫn có thể cũ mà báo cáo vẫn hiện xanh.
  - Ngoài-6: Ở mốc phát hành kế tiếp, vài phép kiểm của hồ sơ này có thể báo đỏ dù bản phát hành này không có lỗi. Người làm mốc đó sẽ phải ghim lại các hồ sơ theo đúng thứ tự mới hết đỏ.
  - Ngoài-8: Nếu có một hồ sơ cũ bị bỏ sót khi lập danh sách ghim lại, phép kiểm vẫn báo xanh. Người dùng có thể tưởng mọi bằng chứng đã được làm mới trong khi vẫn còn sót một hồ sơ.
