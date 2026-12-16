---
schema_version: 1
feature: Phát hành kit — Mốc G, mang tới kho tiêu thụ bốn hồ sơ được ký sau thẻ v3.8.0 (mục trong hợp đồng chặn PASS, lưới sau chữ ký không chặn oan, eval chạy đúng môi trường, cờ điểm rẽ nhánh đọc vai); chiến dịch ghim lại của mốc; số đặt lúc cắt
slug: release-3-9-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: tệp khai năm gói + câu khớp-phiên-bản của GUIDE + CHANGELOG + lộ trình + hồ sơ mốc + sổ chạy và báo cáo của hồ sơ được ghim lại + bản đồ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by:
approved_at:
veto_state: mo
veto_opened_at: 2026-12-15T11:06:00Z
---

# Acceptance Contract: release-3-9-0

## Context

**Lời giao:** chủ kho nói trong phiên 15/12 «Làm nốt rồi cắt», trên kế hoạch đã nêu: cắt Mốc G = kit 3.9.0 mang bốn vòng
vừa gộp, rồi nâng Inventory MỘT lần từ 3.7.0 lên 3.9.0. Vòng cắt theo nếp của hồ sơ `release-3-8-0`. Vòng chạy một mình,
không mở đợt Điều phối.

**Lộ trình:** `docs/plans/lo-trinh-kit.json` chưa có mục Mốc G — mục cuối là Mốc F (3.8.0). Bốn vòng của cửa sổ không có
hàng trên lộ trình: chúng mở từ ô qua Cổng Đáng 14/12 (PR #139–#142, #144), mỗi ô neo vào một hồ sơ của Inventory. Mốc
thêm mục Mốc G với danh sách hàng RỖNG (tiền lệ mục 2.32.1), kể bốn hồ sơ trong lý do — không dựng hàng giả cho chúng.

**Nền:** gốc vòng `8d01ec6b` (đỉnh nhánh chính, gộp PR #149, 15/12). Không đợt Điều phối nào chạy trong kho kit. Đường nền
đầu vòng đang chạy (`duong-nen.md`).

**Cửa sổ này có gì** — suy từ kho bằng quan hệ (AC-3), không chép tay. **Bốn hồ sơ được ký** sau thẻ `v3.8.0` (`5c653064`):

| Hồ sơ | Ô mở ở | PR | Trạng thái |
|---|---|---|---|
| `muc-trong-hop-dong-chan-pass` (T2) | #139 | #145 | `signed-off` 14/12 |
| `luoi-sau-chu-ky-chan-oan` (T3) | #140 | #147 | `signed-off` 15/12 |
| `eval-chay-dung-moi-truong` (T2) | #141 | #148 | `signed-off` 15/12 |
| `co-diem-re-nhanh-doc-vai` (T3) | #142 | #149 | `signed-off` 15/12 |

Cả bốn do chủ kho ký; không hồ sơ nào máy thông. **Không PR nào đổi vật mà không kèm hồ sơ.** Sáu PR còn lại của cửa sổ chỉ
là tài liệu và ô (#139, #140, #141, #142, #143, #144): năm ô mở rồi qua Cổng Đáng 14/12 — bốn ô làm, ô
`phat-lich-chet-co-nguoi-thay` xếp về hạt giống `docs/plans/2026-12-14-hat-giong-phat-lich-chet-co-nguoi-thay.md`. PR #137
(chính bản 3.8.0) không thuộc cửa sổ: commit gộp của nó là commit gắn thẻ `v3.8.0`. Cửa sổ thêm mười hạt giống, cả mười đều
được một hồ sơ trích tên (AC-10). Gói đổi tệp từ thẻ trước: `acceptance-gate`, `feature-loop`; `dispatch`, `roadmap`,
`knowledge` chỉ đổi số; `diagram-design` không đổi.

**Bề mặt mới của cửa sổ — đã soát trong mã, không chép từ lời giao:**

- Ba khoá bật theo lựa chọn, vắng thì chạy như bản trước: `tep_chu_ho_so` cấp gốc `_acceptance/config.yaml`
  (`luoi-sau-chu-ky-chan-oan` — có trong `plugins/acceptance-gate/scripts/so-khoa.cjs`, đọc ở
  `plugins/acceptance-gate/scripts/pre-merge-check.sh` qua hàm mới `tepChuKhoKhai` của `lib/evidence-core.cjs`);
  `feature_loop.eval_blank_env` và `dev_server.login` (`eval-chay-dung-moi-truong` — `so-khoa.cjs`,
  `plugins/feature-loop/scripts/s4-args.mjs`). Thêm một trường eval mới `chay_rieng: true` trong `evals.yaml`
  (`eval-chay-dung-moi-truong` — `s4-args.mjs`).
- **Một đổi hành vi mặc định đổi phán quyết, không qua khoá:** lượt chấm còn mục trong hợp đồng mức vừa hoặc thấp nay ra
  `PENDING-JUDGMENT` thay vì `PASS`, nên hồ sơ như thế không còn tự sang `machine-cleared` (`muc-trong-hop-dong-chan-pass`).
  Đếm 14/12 của hồ sơ ấy: Inventory 13/170, crm 42/375, kho kit 53/281 hồ sơ `PASS` có mục như thế. Không có khoá tắt.
- Đổi hành vi mặc định khác, không thêm bề mặt: móc trước khi đẩy nhận lớp «đã ký, chờ ghim lại» (kho bật
  `feature_loop.pre_push_premerge`) · luật cross-layer đọc mọi mã trong `criterion` dạng danh sách · cảnh báo `paths` sai
  dạng ở kho khai `risk_tiers.stale_scope: paths` (`luoi-sau-chu-ky-chan-oan`) · cờ «tệp lệnh tự tính điểm rẽ nhánh» đọc lời
  gọi, số dòng vàng có thể tăng (`co-diem-re-nhanh-doc-vai`) · một dòng cảnh báo khi gốc kho có `.env`/`.env.local` mà chưa
  khai `eval_blank_env` (`eval-chay-dung-moi-truong`).

**Vật của mốc** (trên nền `8d01ec6b`):

1. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` lên số mốc (ca vĩnh viễn P200: năm gói lõi
   CÙNG một số); `diagram-design` giữ `3.0.0`. Mô tả hai gói lõi đổi mục của số mới; câu «Khớp phiên bản» của GUIDE đổi theo.
2. Mục `## Chưa phát hành` của `CHANGELOG.md` thành `## 3.9.0 — 15/12/2026`, mang đoạn mở đủ như mục 3.8.0 (bản nháp ở Notes
   «Bản nháp đoạn mở»): cửa sổ, vì sao minor, kho tiêu thụ làm gì khi nhận (gồm bước của 3.8.0 cho kho đang ở 3.7.0), lớp
   chép CI, giới hạn đã khai, năm dòng số, dòng «khoá đã phát hành: k/N kho bật», dự báo, điều kiện tin cậy, dòng hiệu chuẩn.
   Bốn mục con đã có giữ nguyên chữ, chỉ soát lại với hồ sơ (AC-8).
3. **Chiến dịch ghim lại của mốc** (GUIDE mục 7.1): một làn máy `--tung-ho-so` tại commit đã nâng số. Danh sách chốt ở S3 bằng
   vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`) ở hai điểm — thẻ `v3.8.0` và commit nâng số — theo luật mốc 3.6.0:
   hồ sơ của cửa sổ + hồ sơ còn mới ở thẻ trước mà hoá cũ trong cửa sổ.
4. Mục Mốc G mới trên `docs/plans/lo-trinh-kit.json` (`loai: phat-hanh`, `hang: []`, số, ngày khép thật, câu kho nhận và
   bốn hồ sơ trong lý do); `PRODUCT-MAP.md` và `LO-TRINH.html` vẽ lại bằng máy.
5. Hồ sơ này với `chay.sh` (bản của release-3-8-0, đổi mốc `v3.8.0`, tập cửa sổ, tập ghim lại, gói chỉ đổi số, số; đỉnh cửa sổ
   dùng cho cả `dd-giu` và `goi-doi`); dòng 1 đo bằng `do-dong-1.sh` của release-3-1-1 (`do-dong-1.md`); nguồn đếm năm dòng ở
   `so-lieu.md`.

Số **3.9.0** (minor): cửa sổ thêm ba khoá bật theo lựa chọn (`tep_chu_ho_so`, `feature_loop.eval_blank_env`,
`dev_server.login`), một trường eval mới (`chay_rieng`) và một đổi hành vi mặc định đổi phán quyết (`PENDING-JUDGMENT`).
Không gỡ bề mặt nào; không đổi khuôn hồ sơ.

## Criteria

Mọi lệnh `chay.sh <nhóm>` đo ở HEAD; thẻ `v<số>` gắn vào commit gộp PR mốc. Sau khi thẻ có, ba nhóm `cua-so`, `dd-giu`,
`goi-doi` đo tới thẻ thay vì HEAD (đỉnh cửa sổ — release-3-8-0).

- AC-1: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — năm gói lõi mang CÙNG một số hợp semver, `diagram-design` hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mục ấy của `feature-loop` tự khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-2: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (`feature_loop.suite_keys` — các khoá đọc từ CI theo `suites_from_ci` của kho kit, `kiem_ban_cai_moc` tại máy), Then mọi lệnh XANH trên đúng commit lượt chấm.
- AC-3: Given tập hồ sơ ĐƯỢC KÝ (`signed-off`, `machine-cleared`, `da-cham-boi-thuc-te`) sau thẻ `v3.8.0` tới HEAD, suy từ kho (`chay.sh cua-so`), When so với bốn hồ sơ kể trong Context, Then hai tập BẰNG NHAU.
- AC-4: Given mốc `5c653064` (thẻ `v3.8.0`), When so `plugins/diagram-design/` và số của nó với HEAD (`chay.sh dd-giu`), Then thư mục KHÔNG có dòng đổi VÀ số bằng số ở mốc.
- AC-5: Given mốc `5c653064`, When liệt tệp đổi dưới `plugins/dispatch/`, `plugins/roadmap/`, `plugins/knowledge/` tới HEAD (`chay.sh goi-doi`), Then tập tệp đổi BẰNG đúng ba tệp khai VÀ mọi dòng đổi là dòng `"version"`.
- AC-6: Given khối INIT-CI-COPY-LIST của `acceptance-init`, gạch «Lớp chép CI» của mục mới trong CHANGELOG và mốc `5c653064`, When so tệp nào của lớp chép đổi byte hay mới có tới HEAD (`chay.sh lop-chep`), Then tập tệp đổi BẰNG tập ghi chú kể.
- AC-7: Given các hồ sơ mà chiến dịch ghim lại đã ghim, kể trong Notes «Chiến dịch ghim lại», When hỏi vị từ «bằng chứng còn mới» cho từng hồ sơ ở HEAD (`chay.sh ghim-lai`), Then mọi hồ sơ trả «còn mới» và lệnh thoát 0 với «XANH: <n>/<n> hồ sơ của chiến dịch ghim lại còn mới ở HEAD».
- AC-8: Given mục mới của `CHANGELOG.md` cùng nguồn nó chép, When đọc từng phần, Then (i) mục con của bốn hồ sơ là chữ của hồ sơ ấy, không nói rộng hơn, và giới hạn kể khớp Notes và sổ quyết định của nó; (ii) đoạn mở nói đúng cửa sổ không có PR đổi vật nào thiếu hồ sơ và kể các PR chỉ là tài liệu; (iii) năm dòng số khớp `so-lieu.md` và `do-dong-1.md`, ô máy không đo được nói rõ là đếm tay, rỗng hay chưa xác nhận; (iv) «Kho tiêu thụ làm gì khi nhận» nêu lớp chép CI, ba khoá bật theo lựa chọn cùng trường `chay_rieng` và cái giá khi bật, nói thẳng lối `PENDING-JUDGMENT` là đổi hành vi mặc định ở mọi kho không qua khoá, và dặn kho đang ở 3.7.0 làm thêm phần nhận của 3.8.0; (v) dòng «khoá đã phát hành: k/N kho bật» và dòng hiệu chuẩn khớp `so-lieu.md`; (vi) căn cứ chọn số và câu kho nhận đúng sổ quyết định của vòng. (judgment)
- AC-9: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.
- AC-10: Given cây ở commit lượt chấm, When chạy ca VC8 (`chay.sh vc8`) ở máy trước khi mời Cổng Bằng chứng và trong lượt chấm, Then ca VC8 (mọi tệp `docs/plans/*-hat-giong-*.md` được một hồ sơ trích tên) xanh — cửa sổ thêm mười hạt giống.

## Coverage

- Quét theo hai trục của nếp release-2-1-0 → 3.8.0, không quét lại: Trục A · vật của một lần cắt số (tệp khai | dòng
  khớp-phiên-bản | mô tả người-dùng-nhận-gì | phạm vi diff | gói đổi/không đổi | lớp chép CI | bản cài khớp thẻ) `[thước
  CE: bốn mươi sáu mốc trước đã dùng thật]` · Trục B · hành trình hồ sơ (bằng chứng | biên merge | chiến dịch ghim lại)
  `[thước CE: xanh_sach_check + ADR 0012 + GUIDE mục 7.1]`. Ô Core → AC-1 · AC-2 · AC-3; gói giữ số → AC-4; gói chỉ đổi số
  → AC-5; lớp chép CI → AC-6; ghim lại → AC-7; ghi chú nhận → AC-8 (judgment); bản cài khớp thẻ → AC-9; hạt giống ↔ hồ sơ
  → AC-10. Ô của mốc này đã có tiền lệ ở 3.8.0: đổi hành vi mặc định không qua khoá (lối `PENDING-JUDGMENT`) — AC-8 (iv) đòi
  ghi chú nói thẳng điều đó. Ô mới: kho nhận nhảy hai mốc (3.7.0 → 3.9.0) — AC-8 (iv) đòi ghi chú dặn phần nhận của 3.8.0.

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; ngưỡng của từng vòng sống ở hồ sơ của nó.

## Out of scope

- Đổi dòng mã cổng hay mã gói — mốc không dựng răng mới và không sửa engine; thấy lỗi engine thì dừng và báo.
- Nâng Inventory (hay kho tiêu thụ nào khác) lên số mới, sửa gói đợt, `ci.yml` hay `_acceptance/config.yaml` của kho ấy —
  việc của phiên riêng sau khi thẻ có (kế hoạch chủ kho nêu 15/12: nâng Inventory một lần từ 3.7.0 lên 3.9.0).
- Mở vòng sửa kit mới cho các khe của mười hạt giống của cửa sổ hay ô đã xếp `phat-lich-chet-co-nguoi-thay` — luật chiều
  rộng (b); chỉ ghi chỗ cắt cho cửa sổ kế ở Notes.
- Đổi thẻ marketplace đang ghim trên máy làm kit (`~/.claude/settings.json`) — việc sau mốc, khi chủ kho nói.
- Sửa sử cũ: mục CHANGELOG 3.8.0 trở về trước giữ nguyên.
- Sửa hồ sơ đã ký nào ngoài sổ chạy và báo cáo mà làn ghim lại tự ghi — trừ thước của hồ sơ mốc trước khi thước ấy đo tới
  HEAD và đỏ không vì vật (tiền lệ dòng `fix` d-20261212T103404Z-13 của release-3-8-0; ca dự kiến ở Notes).

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR mốc khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 1 (Cổng Bằng chứng).
  Cổng Phạm vi đi làn V: kho nhận (Inventory, nâng một lần từ 3.7.0) đã do chủ kho chốt trong phiên 15/12, số 3.9.0 máy
  quyết theo nếp «minor cho bề mặt mới» — cả hai ở sổ, cửa veto mở. Lượt gọi người dự kiến: 1 (Cổng Bằng chứng).
- **Thẻ gắn vào đâu.** Thẻ `v<số>` là thẻ có chú thích (annotated), gắn TAY vào commit gộp PR mốc sau khi CI trên chính commit
  gộp ấy xanh — nếp của mọi mốc trừ 3.1.1; kho không có quy trình CI nào tạo thẻ. PR mốc gộp bằng commit gộp, không squash,
  không bật tự gộp. PR chỉ tài liệu gộp giữa vòng thì gộp nhánh chính vào nhánh, không ghim lại.
- **Nhánh chính tiến sau chữ ký:** gộp nhánh chính vào nhánh, ĐẨY commit gộp trước, rồi mới ghim lại. Từ bản này móc trước
  khi đẩy nhận lớp «đã ký, chờ ghim lại» (`luoi-sau-chu-ky-chan-oan`) — kho kit bật `pre_push_premerge` nên lần đẩy ấy không
  còn bị chặn oan khi nhánh không tự đổi vật sau ký; lưới vẫn chặn thì dừng và báo chủ kho, không lách lưới.
- **PR mốc mở sớm:** nhánh đẩy và PR nháp mở ngay sau S1; PR chỉ chuyển sẵn sàng ở Cổng Bằng chứng.
- **Lượt chấm của mốc đọc bộ test từ CI** (khoá kho kit bật ở TC10): cuối S3 đẩy nhánh (`pr-san-sang.mjs --cuoi-s3`); sau lượt
  chấm chạy `doc-ci.mjs --write --cho 30`; sau mỗi lần đẩy, chờ lượt CI mới của đúng đầu nhánh trước khi đọc. Sau lượt chấm
  ghi sổ giới hạn (`so-gioi-han.cjs --write`) trước khi đẩy. Lượt chấm của mốc chạy trên engine của cây — lối
  `PENDING-JUDGMENT` áp cho chính nó: mục trong hợp đồng mức vừa/thấp dừng ở Cổng Bằng chứng, không tự thông.
- **Chiến dịch ghim lại** — danh sách chốt ở S3 (Context, mục 3): vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`)
  đo trên mọi hồ sơ đã ký ở thẻ `v3.8.0` (281 hồ sơ, 29 còn mới — đo trên cây của thẻ, bằng lệnh của cây ấy) và ở nhánh mốc
  sau commit nâng số `9bc72b0a` (285 hồ sơ, 0 còn mới). **Hai mươi chín hồ sơ còn mới ở thẻ đều hoá cũ trong cửa sổ** (gồm
  `release-3-7-0` và `release-3-8-0`); 252 hồ sơ đã cũ từ trước thẻ giữ lý do của các mốc trước. Danh sách gồm **ba mươi ba
  hồ sơ**: bốn hồ sơ của cửa sổ + hai mươi chín hồ sơ ấy — đúng tập `GHIM` của `chay.sh`. Tập `GHIM` của `release-3-7-0`
  (19) và của `release-3-8-0` (28) đều nằm trong danh sách, nên hai hồ sơ ấy ghim SAU ba mươi mốt hồ sơ kia, và
  `release-3-8-0` sau `release-3-7-0` (E7 của nó đọc độ mới của `release-3-7-0`). `ra-co-ten-lam-va-trao` cũ ở thẻ, được
  ghim lại giữa cửa sổ (vòng `luoi-sau-chu-ky-chan-oan`) rồi lại cũ ở commit nâng số — không vào danh sách theo luật mốc
  3.6.0 (chỉ hồ sơ còn mới ở thẻ trước).
  **Kết cục ở lúc khép S3 (15–16/12):** 28/33 đã ghim — làn `repin-20261215T215835Z-35855` tại `fa5ceb38`, xanh (commit
  `592fa311`). Hai làn trước đỏ không vì vật: `repin-20261215T105430Z-66103` (31 hồ sơ, tại `f30fc571`) đỏ ở ca đo giờ
  `[AC2-B2]` của `repin-lane-tran.test.mjs` (87 s so trần 40 s, máy đang chạy đường nền) cộng ba hồ sơ dưới đây;
  `repin-20261215T190755Z-29852` (28 hồ sơ, tại `ac0c307c`) đỏ ở ca `LKN-AC7-scripts` của `luot-kiem-nhe` (một ca nhanh
  1 s so trần dưới 1 s) — mỗi ca xanh khi chạy riêng. Năm hồ sơ còn lại: `lenh-gop-khong-chan-vi-do-san` và
  `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` — E9 đọc ô CI «tests · dieu-phoi» của đúng commit, chỉ ghim được sau khi nhánh
  đã đẩy và CI chạy; `va-loi-dot-nen` — E8 đỏ «AC-8: eval-executors.md thiếu câu cờ vàng merge-base» vì `rang/tai-lieu.sh`
  đọc `grep 'merge-base' -A3 | grep -q 'cờ'`, mà commit `0ee8fc6e` (vòng `co-diem-re-nhanh-doc-vai`) xuống dòng lại tài liệu
  nên chữ «cờ» trôi sang dòng thứ tư; đổi `-A3` thành `-A4` trong một bản sao thì xanh kèm ba bản tiêm đỏ đúng thông điệp —
  sửa cần chạm hồ sơ đã ký (hoặc xuống dòng lại tài liệu ở `plugins/`), ngoài quyền của bước làm, chờ chủ kho; `release-3-7-0`
  rồi `release-3-8-0` ghim sau cùng vì E7 đọc độ mới của danh sách có ba hồ sơ trên. Cùng lý do, lưới trước khi đẩy chặn
  bốn hồ sơ cũ (`lenh-gop…`, `pr-cho…`, `release-3-8-0`, `va-loi-dot-nen`) — tiền lệ 3.8.0: chủ kho đẩy tay một lần.
- **Ca dự kiến khi ghim lại — thước của release-3-8-0 đỏ không vì vật** (Known limits Ngoài-1 và Ngoài-6 của hồ sơ ấy đã
  thành thật). Đo 15/12 trên gốc vòng: `bash _acceptance/release-3-8-0/chay.sh lop-chep` thoát 1 «tệp đổi mà ghi chú KHÔNG
  kể: lib/evidence-core.cjs scripts/pre-merge-check.sh» — nhóm so `b80a7fe3` tới HEAD nên tính cả hai tệp đổi ở cửa sổ này.
  `dd-giu`, `goi-doi` của nó vẫn xanh (thư mục `diagram-design`, `roadmap`, `knowledge` không đổi vật). Nếu release-3-8-0 vào
  danh sách ghim lại thì E6 của nó đỏ; nghiệm theo tiền lệ dòng `fix` d-20261212T103404Z-13: neo đỉnh của nhóm `lop-chep`
  vào thẻ `v3.8.0`. E7 của nó đọc độ mới của hai mươi tám hồ sơ khác nên phải ghim SAU chúng (Ngoài-6 của nó; tiền lệ
  release-3-7-0 ghim riêng ở mốc 3.8.0).
- **Đường nền đầu vòng đang chạy** (lời giao 15/12) — khác tiền lệ release-3-1-1 → release-3-8-0 vốn bỏ bước này.
- **Luật chiều rộng (b):** Mốc E là mốc cuối được một kho nhận (Inventory ghim `v3.7.0`, `8c6d51a2`, 09/12; đo lại 15/12 trên
  nhánh chính Inventory `d6a708b5`: `KIT_TAG v3.7.0`). **Mốc F chưa được kho nào nhận.** Giữa Mốc E và mốc này có mười hai
  vòng sửa kit — tám của Mốc F và bốn của cửa sổ này. Notes của release-3-8-0 đặt «không mở vòng sửa kit mới cho tới khi
  Inventory đã cài mốc này»; bốn vòng của cửa sổ do chủ kho mở ở Cổng Đáng 14/12 («Theo khuyến nghị»), mỗi vòng neo vào một
  hồ sơ của Inventory (`nhap-excel`, `e2e-main-het-gio`, `ghi-cuoc-goi`). Ghi thẳng, không sửa sử. Mốc này cắt vì có kho chờ
  nhận: kế hoạch chủ kho nêu 15/12 là nâng Inventory ngay sau thẻ.
- **Chỗ cắt cho cửa sổ kế** (luật chiều rộng (c)): không mở vòng sửa kit mới cho tới khi Inventory đã cài mốc này. Ứng viên —
  chỉ là ứng viên, chủ kho gọi tên — là mười hạt giống của cửa sổ và ô đã xếp `phat-lich-chet-co-nguoi-thay`; không thành ô
  khi chưa có `Gốc:`.
- **Bản nháp đoạn mở của mục 3.9.0** (S3 chép vào CHANGELOG, điền ô `‹S3›` từ `so-lieu.md`, `do-dong-1.md` và làn ghim lại):

  > **## 3.9.0 — 15/12/2026**
  >
  > Mốc G: bốn vòng sửa kit của Cổng Đáng 14/12, mỗi vòng neo vào một ca thật của Inventory, đã gộp vào nhánh chính sau thẻ
  > `v3.8.0`. Có **bốn hồ sơ được ký** trong cửa sổ — tập đối chiếu bằng `_acceptance/release-3-9-0/chay.sh cua-so` (AC-3 của
  > hồ sơ mốc): `muc-trong-hop-dong-chan-pass` (#145) · `luoi-sau-chu-ky-chan-oan` (#147) · `eval-chay-dung-moi-truong`
  > (#148) · `co-diem-re-nhanh-doc-vai` (#149). Cả bốn do chủ kho ký. **Không PR nào đổi vật mà không kèm hồ sơ.** Sáu PR
  > còn lại chỉ là tài liệu và ô: #139, #140, #141, #142, #143, #144 — ô `phat-lich-chet-co-nguoi-thay` xếp về hạt giống;
  > cửa sổ thêm mười hạt giống (sổ, chưa là ô). Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge`
  > cùng lên `3.9.0` (`acceptance-gate`, `feature-loop` đổi vật; `dispatch`, `roadmap`, `knowledge` chỉ đổi số — AC-5);
  > `diagram-design` giữ `3.0.0` (AC-4). Thẻ `v3.9.0` gắn vào commit gộp của PR mốc.
  >
  > **Vì sao 3.9.0** (minor): theo nếp «minor cho bề mặt mới», cửa sổ thêm ba khoá bật theo lựa chọn — `tep_chu_ho_so`,
  > `feature_loop.eval_blank_env`, `dev_server.login` — và trường eval `chay_rieng`. Kho không khai chúng chạy như bản trước,
  > TRỪ các đổi hành vi không qua khoá ở «Kho tiêu thụ làm gì khi nhận» — trong đó một đổi hành vi mặc định đổi phán quyết,
  > không có khoá tắt (`PENDING-JUDGMENT`). Không gỡ bề mặt nào; không đổi khuôn hồ sơ.
  >
  > **Kho tiêu thụ làm gì khi nhận:**
  > - **Cài:** đổi ghim kit sang thẻ `v3.9.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG
  >   THẺ rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.9.0 --root <bản clone kit đã git fetch
  >   --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI; đợt Điều phối đang chạy thì làm đoạn dặn ba bước. **Kho đang ở 3.7.0**
  >   (Inventory) làm thêm phần «Kho tiêu thụ làm gì khi nhận» của mục 3.8.0 — thứ tự «nâng kit trước, bật khoá gói đợt
  >   sau» và mục bấm gộp mặc định của NM8.
  > - **Lớp chép CI: chép lại ‹S3: tập do `chay.sh lop-chep` chốt — đo 15/12: `lib/evidence-core.cjs`,
  >   `scripts/pre-merge-check.sh`, `scripts/so-khoa.cjs`›**; các tệp còn lại của khối INIT-CI-COPY-LIST (41 tệp) không đổi
  >   từ `v3.8.0`. `pre-merge-check.sh` gọi hàm mới của `evidence-core.cjs` khi kho khai `tep_chu_ho_so` — chép hai tệp cùng
  >   nhau. Kho từ 3.7.0 chép thêm hai tệp của 3.8.0 (`scripts/hop-thu/hinh-dang.mjs`; `so-khoa.cjs` đã có ở trên).
  > - **Đổi hành vi MẶC ĐỊNH, không có khoá tắt:** lượt chấm còn mục trong hợp đồng mức vừa hoặc thấp ra `PENDING-JUDGMENT`,
  >   không tự sang `machine-cleared` — vòng như thế dừng ở Cổng Bằng chứng; vòng đang chạy ghim lại sau khi nâng có thể đổi
  >   phán quyết dù vật không đổi. Đổi không qua khoá khác: ‹S3: liệt từ bốn mục con — móc trước khi đẩy, cross-layer,
  >   cảnh báo `paths`, cờ điểm rẽ, dòng cảnh báo `.env`›.
  > - **Ba khoá bật theo lựa chọn, trường `chay_rieng`, và cái giá khi bật:** ‹S3: chép cột «danh_doi» của sổ khoá và mục
  >   con — `tep_chu_ho_so` khai nhầm tệp mà phép đo đọc thì sửa nó không kéo xét lại; `eval_blank_env` …; `dev_server.login`
  >   …; `chay_rieng` kéo dài lượt chấm vì chạy tuần tự›.
  >
  > **Người cắt mốc kit** · **Kho nhận** (‹Hỏi-1›; mốc chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy
  > kéo kit ở thẻ `v3.9.0`) · **Chiến dịch ghim lại của mốc** (‹S3›) · **Năm dòng số của luật (c)** — BỐN vòng trong mẫu
  > số, bảng ‹S3› · **Khoá đã phát hành: k/N kho bật** (‹S3›) · **Đọc số** · **Điều kiện tin cậy:** (i) đường phán quyết
  > ĐỔI ở làn máy — `git diff --stat v3.8.0 HEAD -- plugins/feature-loop/workflows/ plugins/feature-loop/agents/` không rỗng
  > (`acceptance-verify.js`, 72 dòng thêm): mục trong hợp đồng mức vừa/thấp → `PENDING-JUDGMENT`; răng chiều đỏ AC-1 và
  > chiều im AC-2 của `muc-trong-hop-dong-chan-pass`; (ii) lượt chấm sai do phép-đo-tự-dối giữa hai mốc ‹S3› ·
  > **Dự báo năm dòng** (bản nháp): dòng 1 nửa làm-xong → ký ↑ ở vòng có mục trong hợp đồng mức vừa/thấp (dừng ở Cổng Bằng
  > chứng thay vì máy thông), nửa ký → gộp ↓ ở kho bật `pre_push_premerge` hay khai `tep_chu_ho_so` · dòng 2 ↑ trong thiết kế
  > ở cùng các vòng ấy (một lượt Cổng Bằng chứng thay cho 0) · dòng 3 ↓ ở kho khai `eval_blank_env` (eval thôi đỏ vì biến
  > lọt) · dòng 4 = · dòng 5 ↑ ở kho khai `chay_rieng` · **Dòng hiệu chuẩn (ADR 0020):** đo 15/12 `ĐẠT đã ký → prod đỏ:
  > 0 / 1` — N không tăng so mốc 3.8.0, dòng vô hiệu cho cửa sổ này, cấm đọc thành «0 sự cố» (đo lại ở S3).
- Ngoài-1 (máy định tuyến 2026-12-16, đề xuất S4 known-limits): Lúc kiểm lại hồ sơ của hai bản phát hành cũ, thỉnh thoảng hệ thống báo đỏ dù hồ sơ đã ký đúng. Người dùng có thể gặp báo lỗi giả và phải chạy lại mới qua. — `_acceptance/release-3-8-0/chay.sh`
- Ngoài-2 (máy định tuyến 2026-12-16, đề xuất S4 known-limits): Hai phép kiểm của bản phát hành cũ vẫn so với trạng thái mới nhất, nên đến lần sau có thay đổi ở vài gói phụ thì chúng sẽ báo đỏ dù bản cũ không lỗi. Hiện giờ chưa ảnh hưởng ai. — `_acceptance/release-3-8-0/chay.sh`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-16:
  - Ngoài-1: Kiểm lại hồ sơ của mốc 3.7.0 và 3.8.0 thỉnh thoảng báo đỏ nhầm dù hồ sơ đã ký đúng; chạy lại thì qua — chỉ mốc 3.9.0 đã sửa lỗi này.
  - Ngoài-2: Hai phép kiểm của mốc 3.8.0 vẫn so với bản mới nhất, nên lần phát hành sau có thể báo đỏ dù mốc cũ không lỗi.
