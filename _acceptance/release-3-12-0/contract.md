---
schema_version: 1
feature: Phát hành kit 3.12.0 — mang tới một kho tiêu thụ đang chạy đợt hai hồ sơ được ký sau thẻ v3.11.0 (giám sát của đợt chỉ được gọi khi có việc thật; lượt chấm lại không giữ màu xanh hết đúng, không đánh rơi lỗi đã tìm ra)
slug: release-3-12-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: tệp khai năm gói + câu khớp-phiên-bản của GUIDE + CHANGELOG + lộ trình + hồ sơ mốc + bản đồ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by:
approved_at:
veto_state: mo
veto_opened_at: 2026-12-31T02:21:12Z
---

# Acceptance Contract: release-3-12-0

## Context

**Lời giao:** chủ kho gõ 31/12 «Làm gói này», sau khi máy trình gói: gộp PR #160 khi xanh, cắt và phát hành bản kit mới từ
việc đã xong, rồi một kho tiêu thụ đang chạy đợt nâng lên bản ấy trước khi mở đợt mới. Thẻ có hạn 18:00 cùng ngày; quá hạn thì
kho ấy lên 3.11.0. Vòng cắt theo nếp của `release-3-11-0`; việc nâng ở kho tiêu thụ là vòng riêng bên đó.

**Nền:** gốc vòng `8760f7c20` (đỉnh nhánh chính, gộp PR #160, 31/12). Thẻ trước `v3.11.0` = `cf27e6075`.

**Cửa sổ này có gì** — suy từ kho bằng quan hệ (AC-3), không chép tay. Tám PR gộp trên lối cha-đầu `cf27e6075..8760f7c20`:

| PR | Loại | Hồ sơ |
|---|---|---|
| #169 (24/12), #170 (27/12), #171, #172 (29/12), #174 (30/12), #175 (31/12) | chỉ tài liệu — hạt giống, kế hoạch, ô cơ hội, lộ trình | không cần |
| #173 «việc chờ của giám sát báo đúng» (30/12) | đổi vật — dispatch, ba tệp `hop-thu` của acceptance-gate | `viec-cho-bao-dung` · `signed-off` |
| #160 «lượt chấm không mang sang màu xanh đã hết đúng» (31/12) | đổi vật — feature-loop | `luot-cham-khong-xanh-gia` · `signed-off` |

Không PR nào đổi vật mà không kèm hồ sơ. Gói đổi tệp từ thẻ trước: `acceptance-gate` (3 tệp), `dispatch` (19), `feature-loop`
(4); `roadmap`, `knowledge` chỉ đổi số; `diagram-design` không đổi. Mặc định của khoá đã có không đổi. Bề mặt mới, đều của
#173: khoá `suc_khoe.dot_dung_phut`, loại dòng sổ `dot-dung` và `xin-luot`, mục `viec-chu-kho` của chẩn đoán, khoá
`viec` của `danh-thuc --json`, lệnh `yeu-cau-xong`, cờ `hoi --ho-so`.

**Vật của mốc** (trên nền `8760f7c20`):

1. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` lên `3.12.0` (ca vĩnh viễn P200);
   `diagram-design` giữ `3.0.0`. Câu «Khớp phiên bản» của GUIDE đổi theo.
2. Mục `## Chưa phát hành` của `CHANGELOG.md` thành `## 3.12.0 — 31/12/2026`: đoạn mở, vì sao minor, mục con mới cho #173 (vòng
   ấy không viết mục), mục con của #160 sửa các câu Được, Mất và giới hạn cho khớp hợp đồng và design của nó, phần kho tiêu thụ làm gì khi nhận, năm dòng số,
   khoá, điều kiện tin cậy, dự báo, hiệu chuẩn.
3. `docs/plans/lo-trinh-kit.json`: Mốc J thành mốc này, giữ hàng DP12; hàng DP15 chưa có chữ dựng nên dời sang Mốc K. Chữ của
   bản phạm vi, luật riêng của đợt và ô DP15 đổi theo; `PRODUCT-MAP.md`, `LO-TRINH.html` vẽ lại bằng máy.
4. Hồ sơ này với `chay.sh` (bản của release-3-11-0, đổi mốc, tập cửa sổ, số) và `do-dong-1.md`.

## Criteria

Mọi lệnh `chay.sh <nhóm>` đo ở HEAD; thẻ `v3.12.0` gắn vào commit gộp PR mốc. Sau khi thẻ có, bốn nhóm `cua-so`, `dd-giu`,
`goi-doi`, `lop-chep` đo tới thẻ thay vì HEAD.

- AC-1: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — năm gói lõi mang CÙNG một số hợp semver, `diagram-design` hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mục ấy của `feature-loop` tự khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-2: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (`feature_loop.suite_keys` — các khoá đọc từ CI theo `suites_from_ci` của kho kit) cộng bộ test gói Điều phối tại máy, Then mọi lệnh XANH trên đúng commit lượt chấm.
- AC-3: Given tập hồ sơ ĐƯỢC KÝ (`signed-off`, `machine-cleared`, `da-cham-boi-thuc-te`) sau thẻ `v3.11.0` tới HEAD, suy từ kho (`chay.sh cua-so`), When so với tập Context kể (`luot-cham-khong-xanh-gia`, `viec-cho-bao-dung`), Then hai tập BẰNG NHAU.
- AC-4: Given mốc `cf27e6075` (thẻ `v3.11.0`), When so `plugins/diagram-design/` và số của nó với HEAD (`chay.sh dd-giu`), Then thư mục KHÔNG có dòng đổi VÀ số bằng số ở mốc.
- AC-5: Given mốc `cf27e6075`, When liệt tệp đổi dưới `plugins/roadmap/`, `plugins/knowledge/` tới HEAD (`chay.sh goi-doi`), Then tập tệp đổi BẰNG đúng hai tệp khai VÀ mọi dòng đổi là dòng `"version"`.
- AC-6: Given khối INIT-CI-COPY-LIST của `acceptance-init`, gạch «Lớp chép CI» của mục mới trong CHANGELOG và mốc `cf27e6075`, When so tệp nào của lớp chép đổi byte hay mới có tới HEAD (`chay.sh lop-chep`), Then tập tệp đổi BẰNG tập ghi chú kể.
- AC-7: Given mục mới của `CHANGELOG.md` cùng nguồn nó chép, When đọc MỌI đoạn của mục, Then (i) mục con của #173 và #160 nói đúng điều hợp đồng và README của gói Điều phối nói, không rộng hơn, kèm giới hạn đã ký; (ii) đoạn mở nói đúng tập hồ sơ, gói nào đổi vật, gói nào chỉ đổi số, và nói mốc không đổi mặc định của khoá đã có; (iii) phần kho tiêu thụ làm gì khi nhận nói đủ ba việc — cài theo thẻ, lớp chép CI, và kho lên thẳng từ `v3.10.0` phải đọc cả mục 3.11.0 — khớp mục 3.11.0 của chính tệp; (iv) năm dòng số, câu giải thích vượt trần, dòng khoá và dòng hiệu chuẩn khớp `do-dong-1.md`, hai `usage-report.md` và Notes, ô đếm tay nói rõ; (v) đoạn điều kiện tin cậy và đoạn dự báo khớp hợp đồng của hai hồ sơ và design của #160; (vi) căn cứ chọn số, câu kho nhận và đoạn không có chiến dịch ghim lại đúng sổ quyết định của vòng. (judgment)
- AC-8: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.
- AC-9: Given cây ở commit lượt chấm, When chạy ca VC8 (`chay.sh vc8`), Then ca VC8 (mọi tệp `docs/plans/*-hat-giong-*.md` được một hồ sơ trích tên) xanh — cửa sổ thêm bốn hạt giống.

## Coverage

- Quét theo hai trục của nếp release-2-1-0 → 3.11.0, không quét lại: Trục A · vật của một lần cắt số (tệp khai | dòng
  khớp-phiên-bản | mô tả người-dùng-nhận-gì | phạm vi diff | gói đổi/không đổi | lớp chép CI | bản cài khớp thẻ) `[thước
  CE: các mốc trước đã dùng thật]` · Trục B · hành trình hồ sơ (bằng chứng | biên merge | chiến dịch ghim lại) `[thước CE:
  xanh_sach_check + ADR 0012 + GUIDE mục 7.1]`. Ô Core → AC-1 · AC-2 · AC-3; gói giữ số → AC-4; gói chỉ đổi số → AC-5; lớp
  chép CI → AC-6; ghi chú nhận → AC-7 (judgment); bản cài khớp thẻ → AC-8; hạt giống ↔ hồ sơ → AC-9; chiến dịch ghim lại →
  Out of scope. Ô mới của mốc này: **kho nhận bỏ qua một mốc** — AC-7 (iii). Hai lỗ đã ký ở mốc 3.11.0 (đoạn điều kiện tin
  cậy và vài đoạn khác không ai đối chiếu) đóng bằng câu «MỌI đoạn» và vế (v) của AC-7.

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; giá trị của mốc đọc bằng việc một kho tiêu thụ cài thẻ và dòng hiệu chuẩn.

## Out of scope

- Chiến dịch ghim lại của mốc (GUIDE §7.1). Ba mươi sáu hồ sơ mốc 3.11.0 để lại, cộng những hồ sơ cửa sổ này làm cũ thêm, ở lại
  «bằng chứng cũ» tới chiến dịch của mốc kế.
- Nâng kho tiêu thụ nào lên số mới — vòng riêng bên đó, sau khi có thẻ.
- Đổi mã gói hay dựng răng mới; thấy lỗi engine thì ghi, không sửa trong vòng này. Các hàng DP15, DP16, KV1, CN1 và mọi lỗi chưa
  có vòng: không vào mốc.
- PR đổi vật gộp vào nhánh chính SAU gốc vòng — vào mốc sau, tiền lệ 3.1.1 (#27).
- Sửa sử cũ: mục CHANGELOG 3.11.0 trở về trước giữ nguyên. Sửa bất kỳ hồ sơ đã ký nào.

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR mốc khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 1 (Cổng Bằng chứng). Cổng Phạm vi đi làn V:
  phạm vi gói đến từ chủ kho (31/12), số máy quyết theo nếp, việc bỏ chiến dịch ghim lại máy quyết theo hạn trong ngày — cả ba ở
  sổ, cửa phủ quyết mở.
- **Thẻ gắn vào đâu.** Thẻ `v3.12.0` có chú thích, gắn TAY vào commit gộp PR mốc sau khi CI trên chính commit gộp ấy xanh. PR
  mốc gộp bằng commit gộp, không squash, không bật tự gộp. Gắn thẻ là cam kết ra ngoài kho — chỉ sau chữ ký Cổng Bằng chứng.
  Sau thẻ: `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.12.0` (GUIDE §7.2).
- **#160 ký 23/12, gộp 31/12.** Nhánh gộp nhánh chính rồi ghim lại bằng chứng ở `7679eee5c` trước khi gộp; chữ ký của hồ sơ giữ
  nguyên. Quãng ký→gộp của nó phần lớn là chờ mốc.
- **Năm dòng số của luật (c)** — bảng ở mục 3.12.0 của CHANGELOG là bản đầy đủ. Nguồn: dòng 1 `do-dong-1.md`; ô «14 g 33» đếm tay
  từ commit mã cuối `2a0edcc88` (30/12 06:57) tới chữ ký `1160a77d8` (30/12 21:30), vì hồ sơ ấy không có commit đặt
  `status: implemented` cho máy đọc. Ô «50 g 27» máy đo từ lượt làm-xong đầu
  tiên; tính từ lần làm-xong cuối `5ef668155` (22/12 20:30) thì là 15 g 19. Dòng 2 đếm theo lần ngồi: `viec-cho-bao-dung` Cổng Đáng, Cổng Phạm vi, trả lại ở Cổng Bằng
  chứng (kèm duyệt lại phạm vi), ký — 4; `luot-cham-khong-xanh-gia` mười lần từ 20/12 tới 23/12 (năm lần duyệt phạm vi, một lần
  duyệt kế hoạch, hai lần trả lại, một lần thu phạm vi, một lần ký) — 10. Dòng 3: `viec-cho-bao-dung` lượt 2 bị chặn một lần vì
  hạ tầng rồi thử lại đạt; hồ sơ kia không có lượt nào bị chặn. Dòng 4–5 cộng từ hai `usage-report.md`. Ký chưa gộp: 0.
- **Khoá đã phát hành:** `suc_khoe.dot_dung_phut` có ở 0/3 kho tiêu thụ — đọc 31/12 bằng `grep -c dot_dung_phut
  _acceptance/config.yaml` ở thư mục chính của từng kho trên máy phát hành. Năm khoá của mốc 3.11.0 không đọc lại.
- **Lượt chấm sai do phép-đo-tự-dối: 0** — đếm tay 31/12 trên sổ quyết định của hai hồ sơ trong mẫu số, không dòng nào ghi một
  phán quyết sai sau thẻ `v3.11.0`. Không đếm lượt chấm ở kho tiêu thụ.
- **Bộ kiểm đọc từ CI.** Theo AC-2, các bộ kiểm chung đọc từ CI trên đúng commit lượt chấm (`doc-ci.mjs`), không chạy lặp ở máy. Tại
  máy chạy: bộ test gói Điều phối, vùng 3 của suite plugins, suite hooks, bản đồ, kiểm bản cài và các lệnh riêng của mốc. Lần chạy
  gần nhất trên máy Mac của bảy bộ còn lại đều xanh: mảnh bash, mjs 1/3 và 3/3 ở `31b1bd567`; mjs 2/3, plugins vùng 1 và 2,
  workflows ở `7679eee5c`.
- **Hai lần chấm bị dừng 31/12** (11:10 và 11:26) để nhường máy cho việc khác, trước khi có phán quyết. Lần sau có ba phiếu hội
  đồng FAIL và hai mục của người đọc mã; tất cả sửa trước lượt chấm này, xem sổ.
- **Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1` (31/12). N không tăng so với mốc 3.11.0 nên dòng vô hiệu — cấm
  đọc thành «0 sự cố».
- **Luật chiều rộng (b):** #173 là việc sửa kit mà chủ kho gọi tên 29/12, có neo số đo ở kho tiêu thụ; #160 mở trước thẻ 3.11.0.
  Mốc không phải vòng meta.
- **E1 chấm mã thoát của cả vùng 3** — bằng chứng không cho thấy riêng ca P200 đã chạy (Ngoài-3 và Ngoài-5 của mốc 3.11.0, còn
  nguyên). Trước khi trình, P200 được chạy riêng ở máy và kết quả ghi ở sổ.
- **Chỗ cắt cho cửa sổ kế** (luật chiều rộng (c)): không gọi tên chỗ cắt mới; bốn hàng DP15, DP16, KV1, CN1 chờ chữ quyết của chủ
  kho.
