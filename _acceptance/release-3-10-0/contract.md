---
schema_version: 1
feature: Phát hành kit — Mốc H, mang tới kho tiêu thụ việc nhiều máy phụ và bộ suite của lượt chấm trên máy phụ (#153) cùng bản sửa chẩn đoán lệnh chờ bọc lại (#154), cả hai gộp không kèm hồ sơ theo lời chủ kho; số đặt lúc cắt (chủ kho bỏ chiến dịch ghim lại của mốc)
slug: release-3-10-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: tệp khai năm gói + câu khớp-phiên-bản của GUIDE + CHANGELOG + lộ trình + hồ sơ mốc + sổ chạy và báo cáo của hồ sơ được ghim lại + bản đồ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by:
approved_at:
veto_state: mo
veto_opened_at: 2026-12-19T05:10:00Z
---

# Acceptance Contract: release-3-10-0

## Context

**Lời giao:** chủ kho nói trong phiên G (phiên điều phối đợt `dieu-phoi-studio` của onehub-inventory) 19/12, nguyên văn
«gộp và nâng ngay». Phiên G đã gộp #153 (commit gộp `ad010df7`) và giao phiên kit dựng bản phát hành nhỏ nhất luật kit cho
phép, để cài lên Studio và hai máy mini ở một cửa giữa hai lượt chấm. Vòng cắt theo nếp của hồ sơ `release-3-9-0`; vòng
chạy một mình, không mở đợt Điều phối trong kho kit.

**Nền:** gốc vòng `ad010df7` (đỉnh nhánh chính, gộp PR #153, 19/12). Thẻ trước `v3.9.0` = `ed50752f` (commit gộp PR #150).
Mốc G đã được kho nhận: nhánh chính onehub-inventory ghim `KIT_TAG: v3.9.0` (đo 19/12).

**Cửa sổ này có gì** — suy từ kho bằng quan hệ (AC-3), không chép tay. **Không hồ sơ nào được ký** sau thẻ `v3.9.0`. Ba PR:

| PR | Loại | Hồ sơ |
|---|---|---|
| #152 «năm lỗ của kit gặp ở mốc 3.9.0» (16/12) | chỉ tài liệu — năm hạt giống | không cần |
| #153 «nhiều máy phụ, và bộ suite của lượt chấm chạy ở máy phụ» (19/12) | **đổi vật** — gói `dispatch`, `feature-loop` (`s4-args.mjs`, `acceptance-verify.js`), hai tệp `hop-thu` của `acceptance-gate` | **không có** — một hạt giống, gộp theo lời chủ kho |
| #154 «chẩn đoán nhận lệnh chờ bọc trong bash -c với nháy kép đã thoát» (19/12) | **đổi vật** — `plugins/dispatch/scripts/tiep-tuc.mjs` (`lenhChoSong`) | **không có** — một hạt giống, chủ kho cho gộp cùng bản phát hành |

**#153 và #154 đổi vật mà không kèm hồ sơ.** Cả hai đi đường PR thường: ca kiểm viết trước (đỏ rồi xanh trong lịch sử nhánh — MPL-1 của #153, VD-2b của #154),
CI 18/18 xanh, lưới trước-gộp của kho kit chạy với `--no-t1-escape` (kho kit cố ý tắt luật «PR phải kèm hồ sơ»), và chủ kho
cho gộp theo lời («Cho gộp #154 cùng bản phát hành» — phiên G 19/12). Không có hợp đồng, không có lượt chấm S4, không có chữ ký Cổng Bằng chứng cho hai vật ấy. Mốc này KHÔNG làm thay
những thứ đó: lượt chấm của mốc chạy lại bộ test của kho — trong đó bộ test gói Điều phối (E2k) và bộ workflows có ca mới của
#153 — nhưng không chấm lời hứa của #153, #154 theo tiêu chí. Thẻ Cổng Bằng chứng phải hiện điều này ở khối giới hạn.

Gói đổi tệp từ thẻ trước: `dispatch` (13 tệp), `feature-loop` (2), `acceptance-gate` (2, cả hai ở `scripts/hop-thu/`);
`roadmap`, `knowledge` chỉ đổi số; `diagram-design` không đổi. Cửa sổ thêm bảy hạt giống (năm của #152, một của #153, một của
#154), cả bảy được một hồ sơ trích tên (AC-10).

**Bề mặt mới của cửa sổ — đã soát trong mã, không chép từ lời giao:**

- `may_phu` trong `dieu-phoi.config.json` của gói đợt nhận thêm dạng danh sách 1–4 máy (khe `phu`, `phu-2`, `phu-3`,
  `phu-4`); dạng object một máy đọc như cũ (`plugins/dispatch/scripts/cau-hinh.mjs`, `hinh-dang.mjs`).
- Khoá con `loai` của một máy phụ (vắng = ghim lại + đường nền); thêm `s4` thì bộ suite và lệnh chạy-riêng của lượt chấm
  được bọc qua `may-phu.mjs --xuat-xu` để chạy ở máy phụ (`plugins/feature-loop/scripts/s4-args.mjs` — khoá args
  `mayPhuS4`; `plugins/feature-loop/workflows/acceptance-verify.js` — trường run-log `may_chay`).
- Cờ mới `--xuat-xu` của `may-phu.mjs`.
- Sửa lỗi: lệnh bọc chạy từ `<đợt>/loi/` gửi đúng đường gói đã cài sang máy phụ (`loi/PHIEN-BAN.json`).
- Sửa lỗi (#154): chẩn đoán bỏ `\` khỏi dòng lệnh trước khi so với lệnh chờ — không bề mặt mới.

Kho không khai gì thấy y như cũ: đợt khai một object không `loai` giữ khe, lệnh chờ và sổ đo; lượt chấm không có `mayPhuS4`
thì lời gọi tác tử và run-log trùng từng byte bản trước (ca kiểm của #153).

**Vật của mốc** (trên nền commit gộp #154 vào nhánh chính):

1. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` lên `3.10.0` (ca vĩnh viễn P200: năm gói
   lõi CÙNG một số); `diagram-design` giữ `3.0.0`. Câu «Khớp phiên bản» của GUIDE đổi theo (commit `2ddd45a2`).
2. Mục `## Chưa phát hành` của `CHANGELOG.md` thành `## 3.10.0 — <ngày cắt>`, mang đoạn mở như mục 3.9.0: cửa sổ, vì sao
   minor, kho tiêu thụ làm gì khi nhận, lớp chép CI, năm dòng số, dòng «khoá đã phát hành», dự báo, điều kiện tin cậy, dòng
   hiệu chuẩn. Hai mục con đã có giữ nguyên chữ, chỉ soát lại với hạt giống và README (AC-8).
3. ~~Chiến dịch ghim lại của mốc~~ — **chủ kho bỏ khỏi mốc này** ở cửa phủ quyết của Cổng Phạm vi (19/12, nguyên văn «bỏ
   chiến dịch ghim lại ở 3.10.0»). Danh sách đã rút (34 hồ sơ, Notes) ở lại «bằng chứng cũ» tới chiến dịch của mốc kế.
4. Mục Mốc H mới trên `docs/plans/lo-trinh-kit.json` (`loai: phat-hanh`, `hang: []`); `PRODUCT-MAP.md` và `LO-TRINH.html`
   vẽ lại bằng máy.
5. Hồ sơ này với `chay.sh` (bản của release-3-9-0, đổi mốc, tập cửa sổ RỖNG, tập ghim lại, hai gói chỉ đổi số).

Số **3.10.0** (minor): cửa sổ thêm bề mặt mới — dạng danh sách của `may_phu`, khoá con `loai`, cờ `--xuat-xu`, khoá args
`mayPhuS4`, trường run-log `may_chay`. Không gỡ bề mặt nào; không đổi khuôn hồ sơ.

## Criteria

Mọi lệnh `chay.sh <nhóm>` đo ở HEAD; thẻ `v3.10.0` gắn vào commit gộp PR mốc. Sau khi thẻ có, bốn nhóm `cua-so`, `dd-giu`,
`goi-doi`, `lop-chep` đo tới thẻ thay vì HEAD (đỉnh cửa sổ — release-3-8-0, release-3-9-0).

- AC-1: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — năm gói lõi mang CÙNG một số hợp semver, `diagram-design` hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mục ấy của `feature-loop` tự khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-2: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (`feature_loop.suite_keys` — các khoá đọc từ CI theo `suites_from_ci` của kho kit) cộng bộ test gói Điều phối tại máy, Then mọi lệnh XANH trên đúng commit lượt chấm.
- AC-3: Given tập hồ sơ ĐƯỢC KÝ (`signed-off`, `machine-cleared`, `da-cham-boi-thuc-te`) sau thẻ `v3.9.0` tới HEAD, suy từ kho (`chay.sh cua-so`), When so với tập Context kể (RỖNG), Then hai tập BẰNG NHAU.
- AC-4: Given mốc `ed50752f` (thẻ `v3.9.0`), When so `plugins/diagram-design/` và số của nó với HEAD (`chay.sh dd-giu`), Then thư mục KHÔNG có dòng đổi VÀ số bằng số ở mốc.
- AC-5: Given mốc `ed50752f`, When liệt tệp đổi dưới `plugins/roadmap/`, `plugins/knowledge/` tới HEAD (`chay.sh goi-doi`), Then tập tệp đổi BẰNG đúng hai tệp khai VÀ mọi dòng đổi là dòng `"version"`.
- AC-6: Given khối INIT-CI-COPY-LIST của `acceptance-init`, gạch «Lớp chép CI» của mục mới trong CHANGELOG và mốc `ed50752f`, When so tệp nào của lớp chép đổi byte hay mới có tới HEAD (`chay.sh lop-chep`), Then tập tệp đổi BẰNG tập ghi chú kể.
- AC-8: Given mục mới của `CHANGELOG.md` cùng nguồn nó chép, When đọc từng phần, Then (i) ba mục con nói đúng điều hai hạt giống `2026-12-19-hat-giong-nhieu-may-phu-va-s4-tren-may-phu`, `2026-12-19-hat-giong-lenh-cho-boc-lai-bi-bao-giang-lai` và README gói Điều phối nói, không rộng hơn, kèm giới hạn đã khai của hạt giống; (ii) đoạn mở nói thẳng cửa sổ không có hồ sơ được ký, #153 và #154 đổi vật mà không kèm hồ sơ và được gộp theo lời chủ kho, và kể #152 chỉ là tài liệu; (iii) năm dòng số nói rõ mẫu số rỗng, ô nào đếm tay hay chưa xác nhận, không bịa số cho vòng không tồn tại; (iv) «Kho tiêu thụ làm gì khi nhận» nêu lớp chép CI, nói kho không khai gì thì không đổi hành vi, và nêu cái giá khi bật khoá mới; (v) dòng «khoá đã phát hành: k/N kho bật» và dòng hiệu chuẩn khớp Notes; (vi) căn cứ chọn số và câu kho nhận đúng sổ quyết định của vòng. (judgment)
- AC-9: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.
- AC-10: Given cây ở commit lượt chấm, When chạy ca VC8 (`chay.sh vc8`) ở máy trước khi mời Cổng Bằng chứng và trong lượt chấm, Then ca VC8 (mọi tệp `docs/plans/*-hat-giong-*.md` được một hồ sơ trích tên) xanh — cửa sổ thêm bảy hạt giống.

## Coverage

- Quét theo hai trục của nếp release-2-1-0 → 3.9.0, không quét lại: Trục A · vật của một lần cắt số (tệp khai | dòng
  khớp-phiên-bản | mô tả người-dùng-nhận-gì | phạm vi diff | gói đổi/không đổi | lớp chép CI | bản cài khớp thẻ) `[thước
  CE: bốn mươi bảy mốc trước đã dùng thật]` · Trục B · hành trình hồ sơ (bằng chứng | biên merge | chiến dịch ghim lại)
  `[thước CE: xanh_sach_check + ADR 0012 + GUIDE mục 7.1]`. Ô Core → AC-1 · AC-2 · AC-3; gói giữ số → AC-4; gói chỉ đổi số
  → AC-5; lớp chép CI → AC-6; ghim lại — chủ kho bỏ khỏi mốc này (AC-7 rút, Out of scope); ghi chú nhận → AC-8 (judgment); bản cài khớp thẻ → AC-9; hạt giống ↔ hồ sơ
  → AC-10. Ô mới của mốc này: **vật vào cửa sổ không qua hồ sơ** (#153) — AC-3 đo tập rỗng bằng quan hệ, AC-8 (ii) đòi ghi
  chú nói thẳng điều đó, E2k chạy bộ test của chính gói ấy tại máy.

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; giá trị của mốc đọc bằng việc onehub-inventory cài thẻ và dòng hiệu chuẩn.

## Out of scope

- Chiến dịch ghim lại của mốc (GUIDE §7.1) — chủ kho bỏ ở cửa phủ quyết 19/12 («bỏ chiến dịch ghim lại ở 3.10.0»); mã AC-7
  để trống, không đánh số lại. Ba mươi tư hồ sơ của danh sách ở lại «bằng chứng cũ» tới mốc kế.
- Chấm lời hứa của #153 và #154 theo tiêu chí (hợp đồng, eval riêng, hội đồng) — hai PR đã gộp theo lời chủ kho; mốc chỉ mang
  chúng đi và chạy lại bộ test của kho. Mở hồ sơ cho chúng là một vòng riêng, chủ kho gọi tên.
- Đổi dòng mã cổng hay mã gói — mốc không dựng răng mới và không sửa engine; thấy lỗi engine thì dừng và báo.
- Nâng onehub-inventory (hay kho tiêu thụ nào khác) lên số mới, đổi ghim marketplace trên Studio và hai máy mini, sửa gói đợt
  hay `ci.yml` của kho ấy — phiên G làm sau khi thẻ có, ở một cửa giữa hai lượt chấm.
- PR đổi vật gộp vào nhánh chính SAU commit gộp #154 — vào mốc sau, tiền lệ 3.1.1 (#27).
- Mở vòng sửa kit mới cho bảy hạt giống của cửa sổ — luật chiều rộng (b); chỉ ghi chỗ cắt ở Notes.
- Sửa sử cũ: mục CHANGELOG 3.9.0 trở về trước giữ nguyên. Sửa hồ sơ đã ký nào ngoài sổ chạy và báo cáo mà làn ghim lại tự ghi.

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR mốc khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 1 (Cổng Bằng chứng). Cổng Phạm vi đi làn
  V: kho nhận và lệnh «nâng ngay» đến từ chủ kho (19/12, qua phiên G), số 3.10.0 máy quyết theo nếp «minor cho bề mặt mới»,
  chiến dịch ghim lại giữ theo luật «một chiến dịch mỗi release» — cả ba ở sổ, cửa veto mở. Chủ kho dùng cửa phủ quyết ấy
  19/12: bỏ chiến dịch ghim lại khỏi mốc này (bớt khoảng hai giờ máy trước thẻ).
- **Thẻ gắn vào đâu.** Thẻ `v3.10.0` có chú thích, gắn TAY vào commit gộp PR mốc sau khi CI trên chính commit gộp ấy xanh. PR
  mốc gộp bằng commit gộp, không squash, không bật tự gộp. Gắn thẻ là cam kết ra ngoài kho (kho tiêu thụ kéo theo thẻ) — chỉ
  sau chữ ký Cổng Bằng chứng.
- **Cửa sổ chốt ở commit gộp #154** (chủ kho «Cho gộp #154 cùng bản phát hành», phiên G 19/12 — dòng sổ thay quyết định
  «chốt ở gốc vòng»). Nhánh mốc gộp nhánh chính vào SAU khi #154 gộp, TRƯỚC chiến dịch ghim lại: #154 đổi vật, gộp sau khi ghim
  là làm cả ba mươi tư hồ sơ hoá cũ lại. PR đổi vật gộp sau đó không vào thẻ này.
- **PR mốc mở sớm:** nhánh đẩy và PR nháp mở ngay sau S1; PR chỉ chuyển sẵn sàng ở Cổng Bằng chứng. Lượt chấm của mốc đọc bộ
  test từ CI (`suites_from_ci`) như mốc 3.9.0; E2k (bộ test gói Điều phối) chạy tại máy.
- **Chiến dịch ghim lại — CHỦ KHO BỎ khỏi mốc này** (19/12, cửa phủ quyết; dòng sổ gate1 thay dòng «giữ chiến dịch»). Danh
  sách đã chốt ở S3, giữ lại làm đầu vào cho chiến dịch của mốc kế (Context, mục 3): vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`)
  đo trên mọi hồ sơ đã ký ở thẻ `v3.9.0` (286 hồ sơ, 34 còn mới — đo trên cây của thẻ, bằng lệnh của cây ấy) và ở nhánh mốc
  sau commit nâng số `2ddd45a2` (286 hồ sơ, 0 còn mới). **Ba mươi tư hồ sơ còn mới ở thẻ đều hoá cũ trong cửa sổ** — ba mươi
  ba hồ sơ của chiến dịch 3.9.0 và chính `release-3-9-0`; 252 hồ sơ đã cũ từ trước thẻ giữ lý do của các mốc trước. Danh sách
  là đúng ba mươi tư hồ sơ ấy — tập `GHIM` của `chay.sh`. `release-3-7-0`, `release-3-8-0`, `release-3-9-0` ghim SAU ba mươi mốt
  hồ sơ kia, theo thứ tự ấy (E7 của mỗi hồ sơ mốc đọc độ mới của danh sách nó kể). Ca đã biết từ mốc 3.9.0: hai hồ sơ đọc ô CI
  của đúng commit (`lenh-gop-khong-chan-vi-do-san`, `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh`) chỉ ghim được sau khi nhánh đã
  đẩy và CI chạy; `va-loi-dot-nen` từng đỏ E8 không vì vật (thước đọc ba dòng sau chữ «merge-base» trong
  `eval-executors.md`) — lặp lại thì dừng và báo chủ kho, không sửa hồ sơ đã ký. Chiều đỏ của E7 đo 19/12 trước chiến dịch: mọi
  hồ sơ của danh sách trả mã 2 «bằng chứng cũ: plugins/acceptance-gate/.claude-plugin/plugin.json, …».
- **Luật chiều rộng (b):** Mốc G là mốc cuối được một kho nhận (onehub-inventory ghim `v3.9.0`). Giữa Mốc G và mốc này có
  MỘT vòng meta — #153, do chủ kho gọi tên trong phiên G — đúng trần của luật (b).
- **Năm dòng số của luật (c)** — mẫu số RỖNG: cửa sổ không có vòng nào mang hồ sơ, nên năm dòng không có hàng. Ghi riêng,
  không vào mẫu số, cho #153 (PR không hồ sơ): mở PR → gộp **1 g 21** (02:51Z → 04:12Z 19/12, `gh pr view 153`); lượt chấm
  S4: 0; chữ ký: 0; gọi người: lời giao và câu «gộp và nâng ngay» ở phiên G — đếm tay, chưa xác nhận từ phiên chat. Ký chưa
  gộp: 0.
- **Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy, nhánh chính 19/12): `may_phu` dạng danh sách và `loai`
  0/3 (mười lăm `dieu-phoi.config.json` đã commit — Inventory 3, crm 8, Quỹ hàng 4; chỉ `dot-studio` của Inventory khai
  `may_phu`, ở dạng object một máy không `loai`). Thẻ kit đang
  ghim: Inventory `v3.9.0` · Quỹ hàng `v3.0.0` · crm không có biến `KIT_TAG` trên CI.
- **Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1` — đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
  --root .` (19/12). N không tăng so mốc 3.9.0 — dòng vô hiệu cho cửa sổ này, cấm đọc thành «0 sự cố».
- **Chỗ cắt cho cửa sổ kế** (luật chiều rộng (c)): không mở vòng sửa kit mới cho tới khi onehub-inventory đã cài mốc này. Ứng
  viên — chủ kho gọi tên — là bảy hạt giống của cửa sổ.
- Ngoài-2 (máy định tuyến 2026-12-19, đề xuất S4 known-limits): Dòng mô tả cho phép kiểm bộ test của gói Điều phối nói có hai tệp ca mới trong khi thực tế là một tệp mới và một tệp sửa. Bản phát hành người dùng nhận không bị ảnh hưởng, chỉ người đọc hồ sơ có thể đếm nhầm. — `_acceptance/release-3-10-0/evals.yaml`
- Ngoài-4 (máy định tuyến 2026-12-19, đề xuất S4 known-limits): Sổ chính sách chưa nói rằng bằng chứng của lượt chấm có thể được đo trên máy khác. Người đọc sổ để quyết chính sách sẽ không thấy đánh đổi này. — `plugins/acceptance-gate/scripts/so-khoa.cjs`
- Ngoài-5 (máy định tuyến 2026-12-19, đề xuất S4 known-limits): Trong một trường hợp hiếm, lượt chấm và lượt ghim lại có thể chạy trong hai môi trường khác nhau nên một bên xanh còn bên kia đỏ. Người dùng có thể thấy kết quả không nhất quán giữa hai lần. — `plugins/feature-loop/workflows/acceptance-verify.js`
- Ngoài-8 (máy định tuyến 2026-12-19, đề xuất S4 known-limits): Nếu chủ kho khai danh sách tệp chủ hồ sơ bằng một giá trị đơn thay vì danh sách, khai báo bị bỏ qua mà không báo gì. Tệp chủ kho định loại ra vẫn bị tính là vật được chấm. — `plugins/acceptance-gate/lib/evidence-core.cjs`
- Ngoài-9 (máy định tuyến 2026-12-19, đề xuất S4 known-limits): Nếu gói được nâng hoặc dọn đi giữa chừng, lượt chấm ở máy phụ sẽ đỏ vì thiếu tệp, giống như vật hỏng. Người dùng có thể bị một lượt từ chối oan. — `plugins/feature-loop/scripts/s4-args.mjs`
- Ngoài-10 (máy định tuyến 2026-12-19, đề xuất S4 known-limits): Một ca kiểm tự tính kết quả mong đợi từ chính thứ nó đang đo, nên nếu thứ đó hỏng thì ca vẫn có thể báo xanh. Người dùng có thể tin vào một màu xanh chưa từng thử chiều đỏ. — `tests/workflows/luoi-sau-chu-ky-chan-oan.test.mjs`
- Ngoài-11 (máy định tuyến 2026-12-19, đề xuất S4 known-limits): Ca kiểm nối hai phần của tính năng máy phụ dùng dữ liệu viết tay, nên nếu một phần đổi tên khoá mà phần kia không đổi theo thì ca vẫn xanh. Tính năng có thể hỏng mà không ai biết. — `tests/workflows/may-phu-s4.test.mjs`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-19:
  - Ngoài-2: Dòng mô tả cho phép kiểm bộ test của gói Điều phối nói có hai tệp ca mới trong khi thực tế là một tệp mới và một tệp sửa. Bản phát hành người dùng nhận không bị ảnh hưởng, chỉ người đọc hồ sơ có thể đếm nhầm.
  - Ngoài-4: Sổ chính sách chưa nói rằng bằng chứng của lượt chấm có thể được đo trên máy khác. Người đọc sổ để quyết chính sách sẽ không thấy đánh đổi này.
  - Ngoài-5: Trong một trường hợp hiếm, lượt chấm và lượt ghim lại có thể chạy trong hai môi trường khác nhau nên một bên xanh còn bên kia đỏ. Người dùng có thể thấy kết quả không nhất quán giữa hai lần.
  - Ngoài-8: Nếu chủ kho khai danh sách tệp chủ hồ sơ bằng một giá trị đơn thay vì danh sách, khai báo bị bỏ qua mà không báo gì. Tệp chủ kho định loại ra vẫn bị tính là vật được chấm.
  - Ngoài-9: Nếu gói được nâng hoặc dọn đi giữa chừng, lượt chấm ở máy phụ sẽ đỏ vì thiếu tệp, giống như vật hỏng. Người dùng có thể bị một lượt từ chối oan.
  - Ngoài-10: Một ca kiểm tự tính kết quả mong đợi từ chính thứ nó đang đo, nên nếu thứ đó hỏng thì ca vẫn có thể báo xanh. Người dùng có thể tin vào một màu xanh chưa từng thử chiều đỏ.
  - Ngoài-11: Ca kiểm nối hai phần của tính năng máy phụ dùng dữ liệu viết tay, nên nếu một phần đổi tên khoá mà phần kia không đổi theo thì ca vẫn xanh. Tính năng có thể hỏng mà không ai biết.
