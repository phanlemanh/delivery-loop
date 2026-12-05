---
schema_version: 1
feature: Phát hành kit — Mốc D, mang hồ sơ được ký sau thẻ v3.5.0 (TC10 bộ test đọc từ CI, cùng hai hồ sơ ô chờ đổi trạng thái qua PR #85) tới kho tiêu thụ; chiến dịch ghim lại của mốc; số đặt lúc cắt
slug: release-3-6-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: tệp khai sáu gói + câu khớp-phiên-bản của GUIDE + CHANGELOG + lộ trình + hồ sơ mốc + sổ chạy và báo cáo của hồ sơ được ghim lại + bản đồ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by: Phan Le Manh
approved_at: 2026-12-05
---

# Acceptance Contract: release-3-6-0

## Context

**Lời giao:** phiên điều phối «Báo cáo tiến độ toàn repo» mở vòng này sau khi TC10 gộp (PR #86, #87), theo câu ở lộ trình:
«Mốc D — bộ test đọc từ CI (TC10): mốc riêng ngay sau Mốc C; số đặt lúc cắt» (`docs/plans/lo-trinh-kit.json`, khoá `moc`,
ngày ước 08/12). Lời mở phiên không phải lời duyệt cổng nào.

**Nền:** gốc vòng `3097187a` (đỉnh nhánh chính, gộp PR #85, 05/12 11:09Z). CI push trên commit trước nó `577a0e4f` xanh (run
`47496355724`); lượt trên `3097187a` (run `47513053526`) đang chạy lúc mở vòng — Cổng Bằng chứng chỉ mời khi CI của PR mốc
xanh. Không có đợt Điều phối nào chạy.

**Kho tiêu thụ** (đo 05/12 trên nhánh chính từng kho, `so-lieu.md`): `onehub-inventory` ghim `v3.5.0` (`92f57825`, 04/12) —
Mốc C ĐÃ được một kho nhận; `crm` ghim `v3.3.0` (chưa nâng lên Mốc B lẫn Mốc C dù hai mốc ấy đều kể crm là kho nhận);
`onehub-quy-hang` ghim `v3.0.0`. **Mục Mốc D trên lộ trình KHÔNG ghi kho nào chờ nhận** — Hỏi-2. Vòng này không đụng kho tiêu
thụ nào.

**Cửa sổ này có gì** — suy từ kho bằng quan hệ (AC-3), không chép tay. **Ba hồ sơ được ký** sau thẻ `v3.5.0` (`1d35cf2b`):

| Hồ sơ | Hàng | PR · commit gộp | Trạng thái | Gói có tệp đổi |
|---|---|---|---|---|
| `bo-test-doc-tu-ci` (T2) | TC10 | #86 · `577a0e4f` | `signed-off` | `acceptance-gate` 5 tệp, `feature-loop` 5 tệp |
| `co-qua-timebox-nhom-da-xong` | — | #85 · `3097187a` | `machine-cleared` (từ `verified`) | — |
| `ghim-lai-tren-lop-cu` | — | #85 · `3097187a` | `machine-cleared` (từ `verified`) | — |

Hai hồ sơ cuối là ô chờ từ tháng 9 mà vật đã giao qua đường khác; PR #85 (rà 16 ô chờ, chủ kho chọn «Áp ba nhóm đầu»
04/12) ghim lại chúng rồi đổi trạng thái bằng `khong-can-nguoi.mjs --write`. Chúng không mang vật mới tới kho tiêu thụ và
không vào mẫu số của năm dòng số (`so-lieu.md`). PR khác gộp trong cửa sổ: #87 (hạt giống — tài liệu). `dispatch`,
`roadmap`, `knowledge`, `diagram-design` không đổi tệp nào từ thẻ trước.

**Vật của mốc** (trên nền `3097187a`):

1. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` lên số mốc (ca vĩnh viễn P200: năm gói
   lõi CÙNG một số); `diagram-design` giữ `3.0.0`. Mô tả hai gói lõi đổi mục của số mới; câu «Khớp phiên bản» của GUIDE đổi
   theo.
2. Mục mới của `CHANGELOG.md`: đổi gì, ai bị ảnh hưởng, kho tiêu thụ làm gì khi nhận, lớp chép CI, giới hạn đã khai, năm
   dòng số, dòng «khoá đã phát hành: k/N kho bật», dự báo, điều kiện tin cậy, dòng hiệu chuẩn.
3. **Chiến dịch ghim lại của mốc** (GUIDE mục 7.1): một làn máy `--tung-ho-so` tại commit đã nâng số. Đo 05/12 trên gốc vòng
   bằng `pr-san-sang.mjs --chi-xet` cho 266 hồ sơ đã ký: còn mới 2 (hai hồ sơ PR #85 vừa ghim), 264 cũ — kể cả
   `bo-test-doc-tu-ci`. Danh sách làn chốt ở S3 bằng chính vị từ ấy tại commit nâng số, theo luật mốc 3.5.0: hồ sơ của cửa
   sổ + hồ sơ làn mốc 3.5.0 đã ghim + hồ sơ hoá cũ vì vật TC10; hồ sơ đỏ ở làn thì AC-7 thu lại và Notes nêu lý do.
4. Mục Mốc D trên `docs/plans/lo-trinh-kit.json` mang số, ngày thật và câu kho nhận (theo Hỏi-2); `PRODUCT-MAP.md` và
   `LO-TRINH.html` vẽ lại bằng máy.
5. Hồ sơ này với `chay.sh` (bản của release-3-5-0, đổi mốc `v3.5.0`, tập cửa sổ, tập ghim lại, số mục CHANGELOG); dòng 1 đo
   bằng `do-dong-1.sh` của release-3-1-1 (`do-dong-1.md`); nguồn đếm năm dòng ở `so-lieu.md`.

Số đề xuất **3.6.0** (minor — Hỏi-1): cửa sổ thêm một bề mặt bật theo lựa chọn — khoá `feature_loop.suites_from_ci` cùng
`feature_loop.suites_from_ci_workflow` (TC10); kho không khai chạy như bản trước từng byte (AC-1 của TC10). Lớp chép CI thêm
một tệp mới `scripts/doc-ci-trang-thai.cjs` mà `khong-can-nguoi.mjs` nạp — kho chép lớp CI phải chép thêm nó.

## Criteria

Mọi lệnh `chay.sh <nhóm>` đo ở HEAD: thẻ `v<số>` gắn vào commit gộp PR mốc.

- AC-1: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — năm gói lõi mang CÙNG một số hợp semver, `diagram-design` hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mục ấy của `feature-loop` tự khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-2: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (`feature_loop.suite_keys` — mười khoá đọc từ CI theo `suites_from_ci` của kho kit, `kiem_ban_cai_moc` tại máy), Then mọi lệnh XANH trên đúng commit lượt chấm.
- AC-3: Given tập hồ sơ ĐƯỢC KÝ (`signed-off`, `machine-cleared`, `da-cham-boi-thuc-te`) sau thẻ `v3.5.0` tới HEAD, suy từ kho (`chay.sh cua-so`), When so với ba hồ sơ kể trong Context, Then hai tập BẰNG NHAU.
- AC-4: Given mốc `1d35cf2b` (thẻ `v3.5.0`), When so `plugins/diagram-design/` và số của nó với HEAD (`chay.sh dd-giu`), Then thư mục KHÔNG có dòng đổi VÀ số bằng số ở mốc.
- AC-5: Given mốc `1d35cf2b`, When liệt tệp đổi dưới `plugins/dispatch/`, `plugins/roadmap/`, `plugins/knowledge/` tới HEAD (`chay.sh goi-doi`), Then tập tệp đổi BẰNG đúng ba tệp khai VÀ mọi dòng đổi là dòng `"version"`.
- AC-6: Given khối INIT-CI-COPY-LIST của `acceptance-init`, gạch «Lớp chép CI» của mục mới trong CHANGELOG và mốc `1d35cf2b`, When so tệp nào của lớp chép đổi byte hay mới có tới HEAD (`chay.sh lop-chep`), Then tập tệp đổi BẰNG tập ghi chú kể.
- AC-7: Given các hồ sơ mà chiến dịch ghim lại đã ghim, kể trong Notes «Chiến dịch ghim lại», When hỏi vị từ «bằng chứng còn mới» cho từng hồ sơ ở HEAD (`chay.sh ghim-lai`), Then mọi hồ sơ trả «còn mới» và lệnh thoát 0 với «XANH: <n>/<n> hồ sơ của chiến dịch ghim lại còn mới ở HEAD».
- AC-8: Given mục mới của `CHANGELOG.md` cùng nguồn nó chép, When đọc từng phần, Then (i) mục con của `bo-test-doc-tu-ci` (câu gốc, gạch «Vật:», giới hạn trích) là chữ của hồ sơ ấy, không nói rộng hơn, và số giới hạn khớp Notes và sổ quyết định của nó; (ii) năm dòng số khớp `so-lieu.md` và `do-dong-1.md`, ô máy không đo được nói rõ là đếm tay, rỗng hay chưa xác nhận — kể cả nửa làm-xong → ký rỗng vì hợp đồng TC10 không có commit `implemented`; (iii) «Kho tiêu thụ làm gì khi nhận» nêu: lớp chép CI (tệp mới `doc-ci-trang-thai.cjs` cùng các tệp đổi byte) · khoá `suites_from_ci` bật theo lựa chọn, kho không khai thì như bản trước từng byte (AC-1 của TC10) · cái giá khi bật (vòng chờ lượt CI trên đúng commit, GitHub hỏng thì BLOCKED không tự chạy tại máy, đẩy nhánh và PR nháp cuối S3) · Known limits đáng nhớ của TC10 (Ngoài-1 kho nhiều workflow chưa khai `suites_from_ci_workflow`); (iv) dòng «khoá đã phát hành: k/N kho bật» và dòng hiệu chuẩn khớp `so-lieu.md`; (v) câu kho nhận đúng chữ chủ kho chọn ở Cổng Phạm vi. (judgment)
- AC-9: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.
- AC-10: Given cây ở commit lượt chấm, When chạy ca VC8 (`chay.sh vc8`) ở máy trước khi mời Cổng Bằng chứng và trong lượt chấm, Then ca VC8 (mọi tệp `docs/plans/*-hat-giong-*.md` được một hồ sơ trích tên) xanh — hai vòng liền trước (`release-3-5-0`, `bo-test-doc-tu-ci`) đều đỏ ca này SAU chữ ký.

## Coverage

- Quét theo hai trục của nếp release-2-1-0 → 3.5.0, không quét lại: Trục A · vật của một lần cắt số (tệp khai | dòng
  khớp-phiên-bản | mô tả người-dùng-nhận-gì | phạm vi diff | gói đổi/không đổi | lớp chép CI | bản cài khớp thẻ) `[thước
  CE: bốn mươi ba mốc trước đã dùng thật]` · Trục B · hành trình hồ sơ (bằng chứng | biên merge | chiến dịch ghim lại)
  `[thước CE: xanh_sach_check + ADR 0012 + GUIDE mục 7.1]`. Ô Core → AC-1 · AC-2 · AC-3; gói giữ số → AC-4; gói chỉ đổi số
  → AC-5; lớp chép CI → AC-6; ghim lại → AC-7; ghi chú nhận → AC-8 (judgment); bản cài khớp thẻ → AC-9. Ô mới của mốc này:
  lượt chấm của chính mốc là lượt đầu một hồ sơ mốc đọc bộ test từ CI (AC-2); hạt giống ↔ hồ sơ đỏ sau chữ ký hai lần liền
  (AC-10); lớp chép CI có tệp MỚI thay vì chỉ đổi byte (AC-6).

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; ngưỡng của TC10 sống ở hồ sơ của nó.

## Out of scope

- Đổi dòng mã cổng hay mã gói — mốc không dựng răng mới và không sửa engine; thấy lỗi engine thì dừng và báo. Ngoài-4 của
  TC10 và hai hạt giống sau chữ ký là việc của vòng khác.
- Cài số mới lên kho tiêu thụ nào, soạn đề bài nâng kit hay bảng khoá của từng kho — vòng khác, sau khi thẻ có.
- Đổi thẻ marketplace đang ghim trên máy làm kit (`~/.claude/settings.json`) — việc sau mốc, khi chủ kho nói.
- Sửa sử cũ: mục CHANGELOG 3.5.0 trở về trước giữ nguyên.
- Sửa hồ sơ đã ký nào ngoài sổ chạy và báo cáo mà làn ghim lại tự ghi.
- Mở TC8 — chờ mốc này tới một kho (luật chiều rộng b).

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR mốc khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 2 (Cổng Phạm vi, Cổng Bằng chứng).
  Cổng Phạm vi dừng chờ người vì có câu thật (Hỏi-1 … Hỏi-4).
- **Thẻ gắn vào đâu.** Thẻ `v<số>` gắn vào commit gộp PR mốc, sau khi CI trên chính commit gộp ấy xanh — nếp của mọi mốc trừ
  3.1.1. PR chỉ tài liệu gộp giữa vòng thì gộp nhánh chính vào nhánh, không ghim lại.
- **Lượt chấm của mốc đọc bộ test từ CI** (khoá kho kit bật ở TC10): cuối S3 đẩy nhánh, mở PR nháp (`pr-san-sang.mjs
  --cuoi-s3`); sau lượt chấm chạy `doc-ci.mjs --write --cho 30`. Hai hạt giống sau chữ ký TC10 (đọc CI chạy lại cùng lượt ·
  lệnh gộp theo lời ký đọc CI đầu nhánh cũ ngay sau khi đẩy) là bẫy đã biết: sau mỗi lần đẩy, chờ lượt CI mới của đúng đầu
  nhánh trước khi đọc.
- **Chiến dịch ghim lại** — danh sách chốt ở S3 (Context, mục 3).
- **Đường nền đầu vòng không chạy** (tiền lệ release-3-1-1 → release-3-5-0): nền đối chiếu bằng CI push trên nhánh chính.
- **Hạn mức tuần** của tài khoản 58 % lúc mở vòng (đặt lại 07/12 23:59Z).
- **Luật chiều rộng (b):** Mốc C ĐÃ được một kho nhận (Inventory, `92f57825`). Giữa Mốc C và mốc này có MỘT vòng sửa kit
  (TC10) — đúng trần. Vế «mốc chỉ cắt khi có kho chờ nhận» chưa có răng; lộ trình không ghi kho nhận cho Mốc D (Hỏi-2).
- **Cân trên mọi kho:** TC10 AC-1 đo từng byte cho kho không khai khoá trên bốn đường (args, `dryRun`, thẻ, bước máy đã
  thông). Tệp mới của lớp chép CI chỉ được phần dòng lệnh của `khong-can-nguoi.mjs` nạp; `product-map.mjs` nạp tệp ấy như
  mô-đun, không chạy phần dòng lệnh — dòng ghi chú `acceptance-init.md` nói ca thiếu tệp. Vẫn phải chép để lớp CI khớp bản
  (S3 kiểm lại câu này trên mã trước khi viết vào CHANGELOG).
- **Lượt chấm 1 REJECT vì chính hồ sơ này** (sổ `d-20261205T163127Z-15`): ca P161 đếm thẻ «chờ lượt CI» của hồ sơ đang ở
  `implemented` là thẻ hỏng, nên vùng 2 bộ test plugins đỏ ở lượt đầu của mọi vòng kit bật `suites_from_ci`. Không sửa
  engine trong vòng mốc (OOS-1); hạt giống: `docs/plans/2026-12-05-hat-giong-p161-do-the-cho-luot-ci.md`.
- Ngoài-1 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Ghi chú phát hành đang được kiểm đối chiếu với một bản chụp đã lưu sẵn. Hiện bản chụp vẫn đúng, nhưng nếu sau này có thay đổi thì bước kiểm này có thể không báo lỗi. — `_acceptance/release-3-6-0/evals.yaml`
- Ngoài-2 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Bản ghi dùng để kiểm ghi chú phát hành là chữ đã lưu sẵn, không nói rõ tệp nào mới và tệp nào chỉ sửa. Người kiểm phải tự suy ra, nên có thể bỏ sót nếu có thay đổi về sau. — `_acceptance/release-3-6-0/evals.yaml`
- Ngoài-3 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Trên thẻ duyệt, tiêu chí về ghi chú phát hành hiện bằng câu hợp đồng dài, khó đọc hơn các tiêu chí khác. Người duyệt vẫn đọc được, chỉ mất thêm chút công. — `_acceptance/release-3-6-0/card-plain.json`
- Ngoài-5 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Chiến dịch làm mới bằng chứng chỉ kiểm đúng 15 hồ sơ đã chốt tay. Nếu sót một hồ sơ đã ký cũng bị số mới làm cũ, kho nhận bản này vẫn có thể gặp cổng đỏ vì bằng chứng lỗi thời mà phép kiểm không báo. — `_acceptance/release-3-6-0/chay.sh`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-06:
  - Ngoài-1: E8 chấm ghi chú phát hành trên bản chụp lớp chép lưu sẵn từ `f3d8f3d5`, nên lớp chép đổi về sau mà bản chụp không đổi thì E8 không báo; E6 vẫn chạy lệnh ấy trên bản thật.
  - Ngoài-2: Bản chụp ấy không tách tệp mới với tệp chỉ sửa, người kiểm phải tự suy.
  - Ngoài-3: Thẻ duyệt in tiêu chí AC-8 bằng câu hợp đồng dài vì thiếu câu dịch.
  - Ngoài-5: Chiến dịch ghim lại chạy đúng 15 hồ sơ chốt tay, không có phép so tập; hồ sơ đã ký nào sót mà bị số mới làm cũ thì kho nhận gặp cổng đỏ, gỡ bằng ghim lại riêng hồ sơ ấy.
