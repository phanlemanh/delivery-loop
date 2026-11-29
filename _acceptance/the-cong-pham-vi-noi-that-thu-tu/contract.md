---
schema_version: 1
feature: Thẻ Cổng Phạm vi nói thật về thứ tự — dòng «còn chờ» khi hàng chờ chưa gộp, dòng đỏ khi hai hàng đang mở cùng chạm tệp giao diện ngoài bản đồ khuôn; ngoài đợt thì thẻ không đổi
slug: the-cong-pham-vi-noi-that-thu-tu
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [cli]
status: approved
approved_by: Manh Phan
approved_at: 2026-11-29T08:11:02Z
design_doc: _acceptance/the-cong-pham-vi-noi-that-thu-tu/design.md
---

# Acceptance Contract: the-cong-pham-vi-noi-that-thu-tu

## Context

Chặng 2 của kế hoạch «thứ tự phiên và khuôn bề mặt chung» (phiên tư vấn 29/11/2026, chủ kho «Duyệt kế hoạch»). Gốc ở
`opportunity.md`: ca 29/11 của onehub-inventory — bốn hàng cùng vẽ lên hồ sơ căn ngoài bản đồ khuôn, một hàng còn chờ hàng
chưa gộp, thẻ Cổng Phạm vi im. Vòng là CỘNG (một bộ đọc mới + hai loại dòng trên thẻ), chủ kho phê đích danh ở cổng này.

Thuật ngữ:

- **đợt mẫu**: thư mục đợt và kho git tạm do ca đo dựng trong lượt. Hàng đợi ghi bằng lệnh hàng đợi thật của gói điều phối
  (`hang them`, `hang vung`); bảng đợt (`trang-thai.json`) ghi bằng một nhịp bộ phát lịch thật (`phat-lich.mjs`) với io giả —
  tập «đã gộp» do io giả quyết. Kho mẫu có bản đồ khuôn do `tests/scripts/khuon-loi-kho-mau.mjs` sinh, khai
  `design.surface_globs`, và liên kết `.acceptance-runs/dieu-phoi-hien-tai` trỏ thư mục đợt.
- **thẻ Cổng 1**: `node plugins/acceptance-gate/scripts/gate-card.js --root <kho> --slug <s> --gate 1`, dạng HTML và
  `--extract`.
- **dòng còn chờ** / **dòng đỏ cùng tệp**: hai loại cờ bộ đọc `thu-tu-dot.cjs` đẩy vào khối «Cần chú ý trước khi duyệt».

## Criteria

- AC-1: Ngoài đợt, thẻ không đổi.
  - Given kho mẫu KHÔNG có liên kết đợt, When dựng thẻ Cổng 1 của một hồ sơ draft, Then HTML và `--extract` bằng từng byte
    thẻ do bản gate-card của gốc vòng (git archive trọn `plugins/acceptance-gate/scripts` và `lib`) dựng trên cùng kho.
  - Có liên kết đợt mà hàng đợi không có hàng mang slug ấy → cũng bằng từng byte; hồ sơ không ở `draft` → không dòng nào.
  - Chiều đỏ: bản sao bộ đọc bỏ điều kiện «không có liên kết đợt» → thẻ khác bản gốc vòng, ca nêu «thẻ đổi ngoài đợt».
- AC-2: Dòng còn chờ.
  - Given đợt mẫu, hàng A có `sau: [B]`, B đang làm ở dãy khác và chưa gộp, When dựng thẻ Cổng 1 của A, Then khối «Cần chú
    ý trước khi duyệt» có một dòng mở bằng «Còn chờ:» gọi mã và slug của B, «đang làm ở dãy <dãy của B>», và giờ nhịp của
    bảng đợt; `--extract` có `thu_tu_dot.con_cho` một mục cho B.
  - Đối chứng cùng fixture: io giả cho B đã gộp → không dòng «Còn chờ:», `con_cho` rỗng.
  - B đã ký chưa gộp → «đã ký, chưa gộp»; B chưa mở → «chưa mở».
- AC-3: Biên đọc, không im.
  - `sau` trỏ mã không có hàng → dòng gọi đúng mã ấy kèm «không có hàng mang mã này».
  - Đợt chỉ có hàng đợi, bộ phát lịch chưa chạy nhịp nào (chưa có `trang-thai.json`) → dòng «chưa biết đã gộp chưa — bộ
    phát lịch chưa chạy nhịp nào», không coi là đã gộp, không cờ đỏ; thẻ không ra cờ lỗi.
  - Nhịp đầu đã chạy mà chưa hàng nào gộp (tập đã gộp rỗng) → B vào dòng «Còn chờ:» như AC-2, KHÔNG in «chưa biết».
  - `hang-viec.json` hay `trang-thai.json` hỏng → đúng MỘT cờ vàng «không dựng được dòng thứ tự đợt:» gọi tên tệp; thẻ vẫn
    dựng xong (thoát 0).
- AC-4: Dòng đỏ cùng tệp.
  - Given đợt mẫu có bản đồ khuôn, hàng A và hàng C đang mở ở hai dãy, cả hai khai vùng chứa cùng một tệp giao diện T không
    thuộc nhóm màn nào, When dựng thẻ Cổng 1 của A, Then có đúng một cờ đỏ gọi mã và slug của C, dãy và tình trạng của C,
    số tệp chung, tên T, và hai lối ra nguyên văn: «tạo nhóm khuôn cho bề mặt này trước» · «chỉ định một hàng làm chủ tệp».
  - `--extract` có `thu_tu_dot.cung_tep` một mục cho C mang mảng tệp đủ (không cắt ba); HTML in tối đa ba tên.
- AC-5: Im khi tệp đã có nhóm khuôn.
  - Cùng fixture AC-4, thêm vào bản đồ một nhóm màn có `nhan_dien` phủ T → không cờ đỏ, `cung_tep` rỗng.
  - Nhóm phủ T nhưng khai T rời nhóm (`ngoai_le` có `ly_do`, không khối) → cờ đỏ quay lại (cùng luật bước chấm khuôn).
  - Quan hệ với bước chấm khuôn: trên kho mẫu, tập tệp giao diện ngoài bản đồ mà bộ đọc dùng BẰNG tập mà
    `design-floor-khuon.mjs --kiem` đếm vào `ngoai_ban_do` cho một diff chạm đúng các tệp ấy (in «N/N tệp»), ở cả ba bản đồ:
    không nhóm phủ · nhóm phủ · nhóm phủ mà khai rời.
- AC-6: Im khi không cùng tệp giao diện đang mở.
  - Hai hàng khai vùng không giao nhau → không cờ đỏ.
  - Hai hàng chỉ giao ở tệp không khớp `design.surface_globs` → không cờ đỏ.
  - Hàng C đã gộp hoặc không còn trên bảng đợt → không cờ đỏ.
  - Glob vùng dưới `_acceptance/` không tính.
- AC-7: Cân trên mọi kho.
  - Kho có đợt mà không có `design/patterns/` → dòng còn chờ vẫn có (AC-2), không cờ đỏ nào, không cờ nào về bản đồ.
  - Kho có bản đồ mà không khai `design.surface_globs` → không cờ đỏ, không cờ nào thêm.
- AC-8: Đọc đúng bên ghi thật.
  - Hàng đợi do lệnh hàng đợi thật ghi, bảng đợt do một nhịp bộ phát lịch thật ghi — không tệp đợt nào viết tay trong ca
    AC-2, AC-3 (trừ hai tệp hỏng cố ý), AC-4, AC-5, AC-6, AC-7, AC-9.
  - Luật tìm hàng đích của `sau` cùng nghĩa với bộ chọn hàng kế: trên một ma trận viết sẵn (mã thuần · slug thuần · chuỗi
    vừa là mã hàng này vừa là slug hàng kia · mồ côi), với mỗi hàng: bộ chọn hàng kế mở hàng ấy ⟺ bộ đọc không in «Còn chờ:»
    cho nó (cùng tập đã gộp do io giả quyết). In «N/N hàng».
  - Hằng tên liên kết của bộ đọc bằng `TEN_LIEN_KET` của `plugins/dispatch/scripts/dot.mjs`.
  - Bản chép phép khớp glob cho cùng kết quả với `khop` của `plugins/dispatch/scripts/glob.mjs` trên một ma trận viết sẵn
    (số assert = số hàng, in ra).
  - Chiều đỏ: bản sao bộ đọc đổi tên khoá tập đã gộp → ca AC-2 đỏ nêu «B coi như chưa gộp» ở nhánh đối chứng; bản sao phép
    khớp bỏ nhánh `**/` → ma trận đỏ nêu hàng lệch.
- AC-9: Ca 29/11 dựng lại được, không đưa dữ liệu kho tiêu thụ vào kho kit.
  - Given onehub-inventory có trên máy, When `rang/ca-2911.sh` dựng kho tạm từ thư mục đợt và bản đồ khuôn của nó (chỉ
    đọc) rồi dựng thẻ Cổng 1, Then mỗi hàng tính năng còn mở trên bảng đợt mà vùng giao với vùng của hàng mang khuôn hồ sơ
    căn ở tệp hồ sơ căn có một cờ đỏ chứa tệp ấy trong `cung_tep`; thẻ của hàng «Lịch sử của căn» có «Còn chờ:» gọi hàng
    «Tin rao» khi và chỉ khi «Tin rao» chưa có trong tập đã gộp, và không gọi hàng chuẩn hoá đã gộp.
  - Kho vắng, hay không còn hàng nào để so → thoát 2 với «không dựng lại được ở đây», không in xanh.
  - Lệnh không ghi byte nào vào onehub-inventory (ca so `git status --porcelain` và băm hai tệp đợt trước/sau); không tệp nào
    của kho tiêu thụ được commit vào kho kit.
  - Trong bộ kiểm: ca cùng hình dạng do mã sinh, tên giả (bốn hàng khai cả mô-đun giao diện, một hàng khai thêm vùng hẹp,
    một hàng chờ hàng chưa gộp, bốn nhóm khuôn không nhóm nào nhận mô-đun) cho bốn cờ đỏ và một dòng còn chờ; thêm một
    nhóm phủ tệp chung thì bốn cờ biến mất.
- AC-10: Không đổi đường đi của cổng.
  - Cùng fixture AC-4: `routing` của `--extract` bằng nhau khi có và khi không có cờ đỏ.
  - Bản ghi mốc định tuyến (`tests/scripts/fixtures/routing-baseline.txt`, ca LM20) không trôi.

## Coverage

Quét hình thái (skill morphological-scan, preset test-matrix) trên bốn trục. Chân sản phẩm: mã kit đang có
[SUY-TỪ-REPO: plugins/dispatch/scripts/lich.mjs, plugins/acceptance-gate/scripts/design-floor-khuon.mjs] và ca 29/11
[SUY-TỪ-REPO: _acceptance/the-cong-pham-vi-noi-that-thu-tu/opportunity.md]. Chân ngành: phụ thuộc giữa thay đổi chưa gộp
[NGÀNH: Zuul CI `Depends-On`] — thay đổi phụ thuộc không gộp trước thay đổi nó chờ, và giao diện xét duyệt nói ra; chủ của
tệp [NGÀNH: GitHub CODEOWNERS] — một tệp có chủ khai trước, người duyệt thấy chủ. Hai chuẩn ấy cho thước CE của trục B và
trục C; phần «lưu chủ tệp thành dữ liệu» của CODEOWNERS bị cắt ra Later (dưới).

- **Trục A, kho:** không đợt · đợt không bản đồ · đợt có bản đồ không `surface_globs` · đợt có bản đồ đủ. Thước CE: luật «cân
  trên mọi kho» của `CLAUDE.md` + luật «kho không khai bản đồ thì không đổi» của KH1.
- **Trục B, hàng chờ (`sau`):** không có · đã gộp · đang làm · đã ký chưa gộp · chưa mở · mã mồ côi · bảng đợt chưa có tập
  đã gộp. Thước CE: các nhánh của `chonHangKe` (`lich.mjs`).
- **Trục C, tệp chung với hàng khác:** không giao · giao ở tệp không giao diện · giao ở tệp giao diện có nhóm · có nhóm mà
  khai rời · ngoài bản đồ · hàng kia đã gộp/không trên bảng · glob dưới `_acceptance/`. Thước CE: luật `ngoai_ban_do` của
  `chamKho`.
- **Trục D, mặt đọc:** HTML · `--extract` · routing · hồ sơ đã khép. Thước CE: các bên đọc của `gate-card.js` Cổng 1.

| Ô | Tiêu chí |
|---|---|
| A{không đợt}×D{HTML, extract} · hàng không trong đợt · hồ sơ khép | AC-1 |
| A{đợt}×B{đang làm, đã gộp, đã ký, chưa mở} | AC-2 |
| B{mồ côi, chưa có tập đã gộp} · tệp đợt hỏng | AC-3 |
| A{đủ}×C{ngoài bản đồ}×D{HTML, extract} | AC-4 |
| A{đủ}×C{có nhóm, khai rời} | AC-5 |
| A{đủ}×C{không giao, không giao diện, hàng kia gộp, _acceptance} | AC-6 |
| A{đợt không bản đồ, không surface_globs} | AC-7 |
| bên ghi thật × bên đọc | AC-8 |
| ca thật 29/11 | AC-9 |
| D{routing} | AC-10 |

Later (ghi ở `Out of scope`, mỗi mục có chỗ đứng): ghi lựa chọn hai lối ra thành dữ liệu — gồm «chủ tệp» lưu như CODEOWNERS
[NGÀNH: GitHub CODEOWNERS] · lệnh thay vùng · bảng bề mặt lúc cắt lượt · «Later» mồ côi. Never: chặn mở phiên hay chặn gộp vì
dòng (a) — Zuul chặn gộp, kit đã có bộ phát lịch giữ thứ tự gộp; thẻ chỉ nói, không thêm cổng · dòng cho hàng cùng dãy —
cùng dãy chạy tuần tự, không thể cùng mở · thẻ Cổng Bằng chứng — sau chữ ký Cổng Phạm vi thứ tự đã chốt.

## Đường đo

- Thước trước phát hành = AC-1 đến AC-10, số từ `tests/scripts/the-cong-thu-tu.test.mjs` (tên ca «TT-<n> …») qua
  `_acceptance/the-cong-pham-vi-noi-that-thu-tu/rang/chay.sh AC-<n>`.
- Sau phát hành, ở onehub-inventory, 21 ngày kể từ commit cài mốc mang vòng này:
  - **Thước chính (SỐNG/CHẾT):** số câu chủ kho hỏi về thứ tự ngoài cổng — đếm trong `LUAT.md` của đợt các phán quyết mở bằng
    «Chủ kho hỏi» mà nội dung là thứ tự hàng hay khuôn của bề mặt, mỗi câu ghi kèm mã hàng nó hỏi; nền 29/11 = 4 (G-2911-39
    … G-2911-42). Đếm tay — chưa có vật máy đếm câu ấy (giới hạn khai).
  - **Thước phụ, cho câu nào đếm được ở trên:** chạy `rang/ca-2911.sh` với `--hang <mã>` trên đợt lúc ấy để biết thẻ của
    hàng ấy có in dòng không. Không chạy được (đợt đã đóng, kho vắng) → ghi «không đọc được», KHÔNG ghi 0 — số thẻ có dòng
    không bao giờ đọc thành «thẻ im». Giới hạn khai: thẻ không lưu bản `--extract`, nên đây là dựng lại, không phải bản đã
    trình.

## Out of scope

- Ghi lựa chọn của người ở dòng đỏ (nhóm khuôn mới · hàng làm chủ) thành `sau` hay tệp nhóm tự động — người trả lời ở dòng
  «sửa:» của cổng như mọi lựa chọn.
- Sửa lệnh khai vùng (chỉ thêm, không thay) — đã ở hạt giống tổng kết đợt nền, ca thứ hai 29/11.
- Sửa bộ chọn hàng kế (trả hàng đang làm bất kể `sau` chưa gộp) và sự kiện `trung-tep` — dòng (a) chỉ NÓI, không đổi lịch.
- Thẻ Cổng Bằng chứng, bảng đợt, lệnh `xem` của điều phối.
- Bảng bề mặt lúc cắt lượt — hạt giống `docs/plans/2026-11-29-hat-giong-bang-be-mat-luc-cat-luot.md`.
- «Later» mồ côi — hạt giống `docs/plans/2026-11-29-hat-giong-khong-co-later-mo-coi.md`.

## Notes

- **Rủi ro đã biết — dòng đỏ chỉ sắc khi hàng khai vùng hẹp ở Cổng Phạm vi.** Hàng khai cả mô-đun (Inventory 29/11: 19/74
  hàng khai `src/modules/listings/ui/**`) cho dòng đỏ đúng nhưng liệt hàng chục tệp, không tách được màn; lệnh khai vùng chỉ
  thêm nên vùng rộng không tự hẹp lại.
- Khớp glob theo đúng luật bộ phát lịch: glob không ký tự đại diện chỉ khớp đúng chuỗi ấy (`…/record-parts/` không khớp tệp
  nào). Hàng đã ký mà dãy đã sang hàng kế không còn trên bảng đợt nên không tính là đang mở. Bảng đợt cũ tới một nhịp.
- **Điểm mù đã khai (Hỏi-4) — tệp mới chỉ có trên nhánh hàng kia:** tập tệp lấy từ cây đang trình, nên hai hàng cùng tạo một
  tệp giao diện mới trên hai nhánh thì thẻ im. Ngưỡng đang đếm: ≥ 1 lần như vậy ở một kho tiêu thụ → mở việc đọc thêm tệp
  của PR mở (`nhanh_mo` của bảng đợt).
- Ca 29/11 không commit dữ liệu của kho tiêu thụ: `rang/ca-2911.sh` đọc thư mục đợt trên máy (chỉ đọc); kho vắng là mù.
- Vòng buộc vào mốc phát hành kế tiếp mà onehub-inventory cài.
