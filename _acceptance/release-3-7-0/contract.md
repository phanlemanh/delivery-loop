---
schema_version: 1
feature: Phát hành kit — Mốc E, mang tới kho tiêu thụ bốn hồ sơ được ký sau thẻ v3.6.0 (C2 lưới trước mỗi lần đẩy, DP10 lệnh gộp đi trọn đường, DP11 chẩn đoán và giảm tải không oan, ảnh ui chờ lệnh máy xong) cùng bốn PR gộp không hồ sơ (#105 ghim lại ngay trước gộp, #106 ghim lại theo phần đổi, #108 máy chấm phụ, #111 dừng cả cây và lane DB); chiến dịch ghim lại của mốc; số đặt lúc cắt
slug: release-3-7-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: tệp khai năm gói + câu khớp-phiên-bản của GUIDE + CHANGELOG + lộ trình + hồ sơ mốc + sổ chạy và báo cáo của hồ sơ được ghim lại + bản đồ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by: Phan Le Manh
approved_at: 2026-12-09
---

# Acceptance Contract: release-3-7-0

## Context

**Lời giao:** phiên «Tư vấn: ghép Mac mini M6 vào dàn máy» mở vòng này 09/12 cho kho `onehub-inventory` ghim được một thẻ
thật chứa PR #105, #106, #108 — phiên `bat-may-phu` của kho ấy đang chờ thẻ để bật `ghim_lai_chi_dau_hang_gop`, `may_phu`
và `repin_scope: diff`. Ở `v3.6.0`, `plugins/dispatch/scripts/hinh-dang.mjs` từ chối hai khoá đầu là «khoá lạ», nên bộ phát
lịch của đợt không khởi động nếu bật trước khi nâng kit. Lời giao nói chủ kho chọn số `v3.7.0` ngày 09/12; lời ấy đi qua một
phiên khác nên là KHUYẾN NGHỊ trên thẻ (Hỏi-1), không phải lời duyệt cổng.

**Lộ trình:** mục `Mốc E` của `docs/plans/lo-trinh-kit.json` (ngày ước 15/12) gom ba hàng: C2 (`premerge-nhu-ci-truoc-khi-mo-pr`),
DP10 (`lenh-gop-di-tron-duong`), DP11 (`chan-doan-va-giam-tai-khong-oan`). C2 và DP11 đã ký; **DP10 mới qua Cổng Đáng**
(`_acceptance/lenh-gop-di-tron-duong/` chỉ có `opportunity.md`) — Hỏi-3. **Sau Cổng Phạm vi (09/12):** DP10 ký và gộp (#107,
08:30 +07) trước khi nhánh mốc gộp nhánh chính để lấy #111 (Hỏi-4) — #111 nằm sau #107 trên nhánh chính, nên DP10 đi cùng mốc;
sổ quyết định ghi dòng `revisit` thay khuyến nghị của Hỏi-3.

**Nền:** gốc vòng `a21f4ca6` (đỉnh nhánh chính, gộp PR #108, 09/12). Không đợt Điều phối nào chạy trong kho kit.

**Cửa sổ này có gì** — suy từ kho bằng quan hệ (AC-3), không chép tay. **Bốn hồ sơ được ký** sau thẻ `v3.6.0` (`d3c1dc91`):

| Hồ sơ | Hàng | PR | Trạng thái |
|---|---|---|---|
| `premerge-nhu-ci-truoc-khi-mo-pr` (T2) | C2 | #90 | `signed-off` 06/12 |
| `anh-ui-cho-lenh-may-xong` (T2) | — (sự cố onehub-inventory `so-chu-nha` lượt 3) | #92 | `signed-off` 07/12 |
| `chan-doan-va-giam-tai-khong-oan` (T2) | DP11 | #104 | `signed-off` 08/12 |
| `lenh-gop-di-tron-duong` (T2) | DP10 | #107 | `signed-off` 09/12 |

**Bốn PR đổi vật gộp KHÔNG kèm hồ sơ** (chủ kho gộp; mỗi PR mang một hạt giống ở `docs/plans/`): #105 khoá
`ghim_lai_chi_dau_hang_gop` của gói đợt (`plugins/dispatch/`), #106 `feature_loop.repin_scope: diff` và chặn eval mới phủ cả kho
(`plugins/acceptance-gate/`, `plugins/feature-loop/`), #108 khoá `may_phu` (`plugins/dispatch/`), #111 dừng cả cây tiến trình và khoá `lan_db` của gói đợt (`plugins/dispatch/`,
`plugins/acceptance-gate/`). Chúng vào mục CHANGELOG như
vật của cửa sổ nhưng KHÔNG vào mẫu số năm dòng số (không có vòng). PR khác trong cửa sổ là tài liệu và ô (#88, #91, #94, #96–#103,
#109). Gói đổi tệp từ thẻ trước: `acceptance-gate`, `feature-loop`, `dispatch`; `roadmap`, `knowledge` chỉ đổi số;
`diagram-design` không đổi.

**Phiên anh em `kit-kill-cay`** đang sửa cách dừng một lượt máy phụ (KILL cả cây tiến trình) — thiếu nó thì #108 có thể để
thợ giữ một làn cơ sở dữ liệu. Lời giao muốn nó trong mốc — Hỏi-4.

**Vật của mốc** (trên nền `a21f4ca6`, cộng PR của `kit-kill-cay` nếu Hỏi-4 chọn chờ):

1. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` lên số mốc (ca vĩnh viễn P200: năm gói lõi
   CÙNG một số); `diagram-design` giữ `3.0.0`. Mô tả hai gói lõi đổi mục của số mới; câu «Khớp phiên bản» của GUIDE đổi theo.
2. Mục `«Chưa phát hành»` của `CHANGELOG.md` thành mục số mới: đủ mục con cho bốn hồ sơ và bốn PR không hồ sơ (#105 và #106
   hiện CHƯA có mục), ai bị ảnh hưởng, kho tiêu thụ làm gì khi nhận (thứ tự: nâng kit TRƯỚC, bật khoá SAU — bản cũ báo «khoá
   lạ»), lớp chép CI, giới hạn đã khai, năm dòng số, dòng «khoá đã phát hành: k/N kho bật», dự báo, điều kiện tin cậy, dòng
   hiệu chuẩn.
3. **Chiến dịch ghim lại của mốc** (GUIDE mục 7.1): một làn máy `--tung-ho-so` tại commit đã nâng số. Danh sách chốt ở S3 bằng
   vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`) ở hai điểm — thẻ `v3.6.0` và commit nâng số — theo luật mốc 3.6.0:
   hồ sơ của cửa sổ + hồ sơ còn mới ở thẻ trước mà hoá cũ trong cửa sổ.
4. Mục Mốc E trên `docs/plans/lo-trinh-kit.json` mang số, ngày thật và câu kho nhận (theo Hỏi-2, Hỏi-3); `PRODUCT-MAP.md` và
   `LO-TRINH.html` vẽ lại bằng máy.
5. Hồ sơ này với `chay.sh` (bản của release-3-6-0, đổi mốc `v3.6.0`, tập cửa sổ, tập ghim lại, gói chỉ đổi số); dòng 1 đo
   bằng `do-dong-1.sh` của release-3-1-1 (`do-dong-1.md`); nguồn đếm năm dòng ở `so-lieu.md`.

Số đề xuất **3.7.0** (minor — Hỏi-1): cửa sổ thêm bốn bề mặt bật theo lựa chọn — `feature_loop.pre_push_premerge` (C2),
`feature_loop.repin_scope` (#106), `ghim_lai_chi_dau_hang_gop` và `may_phu` của gói đợt (#105, #108); kho không khai chạy như
bản trước. Không gỡ bề mặt nào; không đổi khuôn hồ sơ.

## Criteria

Mọi lệnh `chay.sh <nhóm>` đo ở HEAD: thẻ `v<số>` gắn vào commit gộp PR mốc.

- AC-1: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — năm gói lõi mang CÙNG một số hợp semver, `diagram-design` hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mục ấy của `feature-loop` tự khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-2: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (`feature_loop.suite_keys` — các khoá đọc từ CI theo `suites_from_ci` của kho kit, `kiem_ban_cai_moc` tại máy), Then mọi lệnh XANH trên đúng commit lượt chấm.
- AC-3: Given tập hồ sơ ĐƯỢC KÝ (`signed-off`, `machine-cleared`, `da-cham-boi-thuc-te`) sau thẻ `v3.6.0` tới HEAD, suy từ kho (`chay.sh cua-so`), When so với bốn hồ sơ kể trong Context, Then hai tập BẰNG NHAU.
- AC-4: Given mốc `d3c1dc91` (thẻ `v3.6.0`), When so `plugins/diagram-design/` và số của nó với HEAD (`chay.sh dd-giu`), Then thư mục KHÔNG có dòng đổi VÀ số bằng số ở mốc.
- AC-5: Given mốc `d3c1dc91`, When liệt tệp đổi dưới `plugins/roadmap/`, `plugins/knowledge/` tới HEAD (`chay.sh goi-doi`), Then tập tệp đổi BẰNG đúng hai tệp khai VÀ mọi dòng đổi là dòng `"version"`.
- AC-6: Given khối INIT-CI-COPY-LIST của `acceptance-init`, gạch «Lớp chép CI» của mục mới trong CHANGELOG và mốc `d3c1dc91`, When so tệp nào của lớp chép đổi byte hay mới có tới HEAD (`chay.sh lop-chep`), Then tập tệp đổi BẰNG tập ghi chú kể.
- AC-7: Given các hồ sơ mà chiến dịch ghim lại đã ghim, kể trong Notes «Chiến dịch ghim lại», When hỏi vị từ «bằng chứng còn mới» cho từng hồ sơ ở HEAD (`chay.sh ghim-lai`), Then mọi hồ sơ trả «còn mới» và lệnh thoát 0 với «XANH: <n>/<n> hồ sơ của chiến dịch ghim lại còn mới ở HEAD».
- AC-8: Given mục mới của `CHANGELOG.md` cùng nguồn nó chép, When đọc từng phần, Then (i) mục con của bốn hồ sơ là chữ của hồ sơ ấy, không nói rộng hơn, và số giới hạn khớp Notes và sổ quyết định của nó; (ii) mục con của bốn PR không hồ sơ (#105, #106, #108) nói đúng khoá, mặc định tắt và thứ tự «nâng kit trước, bật khoá sau», trỏ hạt giống của PR, và nói thẳng các PR ấy không có lượt chấm; (iii) năm dòng số khớp `so-lieu.md` và `do-dong-1.md`, ô máy không đo được nói rõ là đếm tay, rỗng hay chưa xác nhận; (iv) «Kho tiêu thụ làm gì khi nhận» nêu lớp chép CI, bốn khoá bật theo lựa chọn và cái giá khi bật; (v) dòng «khoá đã phát hành: k/N kho bật» và dòng hiệu chuẩn khớp `so-lieu.md`; (vi) câu kho nhận đúng chữ chủ kho chọn ở Cổng Phạm vi. (judgment)
- AC-9: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.
- AC-10: Given cây ở commit lượt chấm, When chạy ca VC8 (`chay.sh vc8`) ở máy trước khi mời Cổng Bằng chứng và trong lượt chấm, Then ca VC8 (mọi tệp `docs/plans/*-hat-giong-*.md` được một hồ sơ trích tên) xanh — cửa sổ thêm ít nhất bốn hạt giống mới (ba của #105/#106/#108 và một của #109).

## Coverage

- Quét theo hai trục của nếp release-2-1-0 → 3.6.0, không quét lại: Trục A · vật của một lần cắt số (tệp khai | dòng
  khớp-phiên-bản | mô tả người-dùng-nhận-gì | phạm vi diff | gói đổi/không đổi | lớp chép CI | bản cài khớp thẻ) `[thước
  CE: bốn mươi bốn mốc trước đã dùng thật]` · Trục B · hành trình hồ sơ (bằng chứng | biên merge | chiến dịch ghim lại)
  `[thước CE: xanh_sach_check + ADR 0012 + GUIDE mục 7.1]`. Ô Core → AC-1 · AC-2 · AC-3; gói giữ số → AC-4; gói chỉ đổi số
  → AC-5; lớp chép CI → AC-6; ghim lại → AC-7; ghi chú nhận → AC-8 (judgment); bản cài khớp thẻ → AC-9; hạt giống ↔ hồ sơ
  → AC-10. Ô mới của mốc này: vật gộp KHÔNG kèm hồ sơ (bốn PR) — AC-8 (ii) đòi ghi chú nói thẳng chúng không có lượt chấm.

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; ngưỡng của từng hàng sống ở hồ sơ của nó.

## Out of scope

- Đổi dòng mã cổng hay mã gói — mốc không dựng răng mới và không sửa engine; thấy lỗi engine thì dừng và báo. Bản vá KILL
  cả cây của `kit-kill-cay` đi PR riêng của nó; mốc chỉ mang nó khi nó đã gộp (Hỏi-4).
- Dựng hồ sơ hồi tố cho #105, #106, #108, #111 — vật của chúng chỉ được chứng bởi bộ test kho (AC-2) và ghi chú nói thẳng điều đó.
- Cài số mới lên kho tiêu thụ nào, sửa gói đợt hay `ci.yml` của onehub-inventory — vòng `bat-may-phu` của kho ấy, sau khi thẻ có.
- Đổi thẻ marketplace đang ghim trên máy làm kit (`~/.claude/settings.json`) — việc sau mốc, khi chủ kho nói.
- Sửa sử cũ: mục CHANGELOG 3.6.0 trở về trước giữ nguyên.
- Sửa hồ sơ đã ký nào ngoài sổ chạy và báo cáo mà làn ghim lại tự ghi.

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR mốc khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 2 (Cổng Phạm vi, Cổng Bằng chứng).
  Cổng Phạm vi dừng chờ người vì có câu thật (Hỏi-1 … Hỏi-4).
- **Thẻ gắn vào đâu.** Thẻ `v<số>` là thẻ có chú thích (annotated), gắn TAY vào commit gộp PR mốc sau khi CI trên chính commit
  gộp ấy xanh — nếp của mọi mốc trừ 3.1.1; kho không có quy trình CI nào tạo thẻ. PR chỉ tài liệu gộp giữa vòng thì gộp
  nhánh chính vào nhánh, không ghim lại.
- **PR mốc mở sớm** (lời giao: không ngồi chờ phiên anh em): nhánh đẩy và PR nháp mở ngay sau S1 để kho chờ nhận thấy vòng;
  PR chỉ chuyển sẵn sàng ở Cổng Bằng chứng.
- **Lượt chấm của mốc đọc bộ test từ CI** (khoá kho kit bật ở TC10): cuối S3 đẩy nhánh (`pr-san-sang.mjs --cuoi-s3`); sau lượt
  chấm chạy `doc-ci.mjs --write --cho 30`; sau mỗi lần đẩy, chờ lượt CI mới của đúng đầu nhánh trước khi đọc.
- **Chiến dịch ghim lại** — danh sách chốt ở S3 (Context, mục 3).
- **Đường nền đầu vòng không chạy** (tiền lệ release-3-1-1 → release-3-6-0): nền đối chiếu bằng CI push trên nhánh chính.
- **Luật chiều rộng (b):** Mốc D đã được một kho nhận (onehub-inventory ghim `v3.6.0`). Giữa Mốc D và mốc này có các vòng
  sửa kit C2, DP10, DP11 và vòng sửa sự cố ảnh ui — cùng bốn PR không hồ sơ; ghi số vòng ở `so-lieu.md`.
- Known limits — chọn ở Cổng Bằng chứng 2026-12-09:
  - Ngoài-1: Vòng mốc đã sửa phép kiểm E5 của hồ sơ đã ký `anh-ui-cho-lenh-may-xong` (`rang/chay.sh`), trái mục ngoài phạm vi cuối của hợp đồng này; người ký chấp nhận thay vì ghim lại hồ sơ ấy.
  - Ngoài-2: Chữ «expected» của E3 nói bốn hồ sơ nhưng chỉ kể ba, thiếu `lenh-gop-di-tron-duong`; lệnh đo vẫn rút đủ bốn.
  - Ngoài-3: Cùng lỗi chữ của E3 như Ngoài-2, do một làn soát khác báo.
  - Ngoài-4: Vế «không ca test nào bị xoá hay sửa» của E5 ở hồ sơ `anh-ui-cho-lenh-may-xong` nay so hai commit cố định, nên không còn đỏ được ở commit về sau.
  - Ngoài-5: Vế ấy không kiểm hai commit có tồn tại không, nên trên bản clone thiếu lịch sử nó vẫn báo xanh.
  - Ngoài-6: Dòng «expected» của E5 ở hồ sơ `anh-ui-cho-lenh-may-xong` không còn khớp dòng mà `chay.sh` in ra.
  - Ngoài-7: Nhóm `ghim-lai` của mốc chỉ soát các hồ sơ trong danh sách chiến dịch, không soát hồ sơ đã ký nào bị số mới làm cũ mà nằm ngoài danh sách.
