---
schema_version: 1
feature: Trong một đợt Điều phối – Thợ, dãy đang chờ chữ ký của chủ kho không bị chẩn đoán báo giăng lại lệnh chờ, và thợ không giăng lệnh chờ trả lời cho yêu cầu cần-người; bộ phát lịch chỉ ngừng cấp lượt chấm và đường nền khi số đo của máy nói thiếu chỗ, không vì một cờ áp lực của hệ điều hành đứng một mình
slug: chan-doan-va-giam-tai-khong-oan
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [cli, docs]
status: signed-off
design_doc: _acceptance/chan-doan-va-giam-tai-khong-oan/design.md
approved_by: Phan Le Manh
approved_at: 2026-12-08
---

# Acceptance Contract: chan-doan-va-giam-tai-khong-oan

## Context

Gốc: ô `_acceptance/chan-doan-va-giam-tai-khong-oan/opportunity.md` (Cổng Đáng `build`, chủ kho 08/12, hàng `DP11`, mã
`BO1`, `BO2`, `BO3` của `docs/plans/pham-vi-va-dieu-phoi-0712.md`). Neo: hồ sơ `_acceptance/duong-nen-mot-lan-cho-mot-commit/`
(hàng NV2 của đợt `moc-c-0212`) và ca V2a của đợt `moc-b-2911` (hồ sơ `_acceptance/so-khoa-mot-nguon/`). Thiết kế và căn cứ
từng lựa chọn: design doc ở frontmatter.

Thuật ngữ:
- **đợt thử**: thư mục đợt do mã của tệp ca `tests/dieu-phoi/chan-doan-va-giam-tai-khong-oan.test.mjs` dựng trong lượt —
  kho git tạm, hai dãy P1, P2 là worktree thật; với BO1 và BO2 đợt mở bằng lệnh `mo` thật.
- **nhịp giả**: một lần `motNhip` thật của `plugins/dispatch/scripts/phat-lich.mjs` với `io` giả trả đúng khuôn đầu ra của
  `sysctl`, `vm_stat`, `ps` theo một bộ số kịch bản (bộ dựng `tests/dieu-phoi/loi/suc-khoe-chung.mjs`).
- **khoá bác áp lực**: dòng `"ap_luc_can_so_do": true` trong khối `suc_khoe` của `dieu-phoi.config.json` của đợt.
- **cờ bị bác**: cờ áp lực ≥ `ap_luc_muc` trong khi cùng nhịp đọc được chỗ trống và tốc độ swap-in, và tốc độ swap-in
  không vượt `suc_khoe.swapin_mb_phut` (vắng: không vượt 0).

## Criteria

- AC-1: Given đợt thử, dãy P1 có nhịp sống, không giữ khoá, và yêu cầu duy nhất chưa có tệp trả lời của P1 là loại
  `can-nguoi`, When chạy `dieu-phoi.mjs chan-doan --json` thật, Then mục `day:P1` có hành động `khong`; Given cùng đợt thử
  mà yêu cầu ấy là loại `khac`, hoặc P1 có cả một yêu cầu `can-nguoi` lẫn một yêu cầu `khac` chưa trả lời (đối chứng), Then
  hành động là `nhan-giang-lai`.
- AC-2: Given đợt thử, dãy P1 giữ khoá `s4`, không nhịp sống, và yêu cầu duy nhất chưa trả lời là loại `can-nguoi`, When
  chạy `chan-doan --json`, Then `day:P1` có hành động `khong`; Given yêu cầu chưa trả lời là loại `khac`, hoặc tệp yêu cầu
  là JSON hỏng (đối chứng), Then hành động là `nhan-giang-lai`.
- AC-3: Given đợt thử đã ghi danh dãy P1, When thợ chạy `dieu-phoi.mjs yeu-cau can-nguoi --noi-dung '{"cau_hoi":"…"}'`
  thật, Then mã thoát 0, dòng một là mã `P1-<n>`, dòng hai là câu hằng của `yeu-cau.mjs` chứa «không chờ tệp trả lời», stdout không chứa «tra-loi/», và tệp
  `yeu-cau/P1-<n>.json` được ghi; When chạy `yeu-cau khac` và `yeu-cau cham-tep --tep a` (đối chứng), Then đầu ra là đúng
  một dòng mã, không dòng thứ hai. Và khuôn `plugins/dispatch/scripts/mau/LUAT.md` ở câu «trả lời ở `tra-loi/<mã>.json`»
  nêu ngoại lệ của loại `can-nguoi` bằng một câu phủ định: `can-nguoi` không có tệp trả lời.
- AC-4: Given đợt thử có khoá bác áp lực, nhu cầu lượt `s4` khai 8 GB (hệ số chỗ 1,5 → cần 12 GB), và hai nhịp giả liền
  nhau cùng áp lực mức 2, mức khả dụng 46 % của 36 GB RAM (16,6 GB trống), bộ đếm swap-in không đổi, When P1 xin `s4` và P2
  xin `duong-nen`, Then sau nhịp hai khoá `s4` thuộc P1, khoá `duong-nen` thuộc P2, `trang_thai` là `dang-chay`, trường
  `suc_khoe.apLucBiBac` ghi mức 2 và tốc độ 0, và sổ sự kiện không có `giam-tai` nào sau nhịp hai.
- AC-5: Given đợt thử có khoá bác áp lực và áp lực mức 2 ở mọi nhịp, When (a) nhu cầu `s4` khai 12 GB (cần 18 GB, trống
  16,6 GB), (b) bộ đếm swap-in tăng giữa hai nhịp, (c) mới chỉ một nhịp (chưa có mẫu swap-in trước), (d) không đọc được mức
  khả dụng, (e) đợt khai `swapin_mb_phut: 5` và tốc độ 6 MB/phút, Then ở (a) không ai giữ khoá `s4`, `trang_thai` là
  `dang-chay` và có sự kiện `thieu-cho` nêu «cần 18.0 GB, trống 16.6 GB»; ở (b)–(e) `trang_thai` là `giam-tai`, lý do là
  «áp lực bộ nhớ mức 2», khoá `s4` không cấp và khoá `merge` vẫn cấp; Given (e) với tốc độ 3 MB/phút (đối chứng), Then khoá
  `s4` được cấp.
- AC-6: Given đợt thử có khoá bác áp lực và một lượt `s4` đang chạy, When các nhịp giả liền nhau với áp lực mức 2 kéo dài
  quá `duoi_tai_phut` mà cờ bị bác ở mọi nhịp, Then `do-dang-chay/s4.json` có `duoi_tai: null`; When bộ đếm swap-in tăng ở
  các nhịp ấy (đối chứng), Then `duoi_tai` khác `null` và ghi «áp lực bộ nhớ mức 2»; When đợt không có khoá bác áp lực
  (đối chứng), Then `duoi_tai` khác `null` dù swap-in yên.
- AC-7: Given đợt thử KHÔNG có khoá bác áp lực, When chạy cùng chuỗi nhịp giả và cùng đơn xin của AC-4 bằng gói đang kiểm
  và bằng gói ở gốc vòng (trọn thư mục `plugins/dispatch` lấy bằng `git archive` ở sha cố định
  `52356fb7ea5b29905bb4416a2dcc798a41db3a2f`; kho không có sha ấy thì ca ra một dòng bỏ có tên, không đỏ mơ hồ), Then `trang-thai.json` và
  `su-kien.jsonl` của hai lần bằng nhau từng byte sau khi bỏ trường thời gian, và ở cả hai khoá `s4` không cấp
  (`giam-tai`); Given khoá có giá trị khác `true` (chuỗi `"true"`), Then kết quả cũng bằng gói ở gốc vòng. Và
  `kiemCauHinh` nhận cả cấu hình có khoá bác áp lực lẫn khuôn `mau/dieu-phoi.config.json` (khuôn không mang khoá).

## Coverage

Bỏ quét bằng skill `morphological-scan` — dòng sổ `descope` «bỏ coverage-scan — …». Phạm vi là ba mã đã đo ở bản phạm vi
(`BO1`, `BO2`, `BO3`). Trục liệt tay để người duyệt soi:

- Chẩn đoán × trạng thái dãy: sống (AC-1) · giữ khoá (AC-2).
- Chẩn đoán × yêu cầu chưa trả lời: chỉ `can-nguoi` (AC-1, AC-2) · chỉ loại khác (AC-1, AC-2) · cả hai (AC-1) · tệp hỏng
  (AC-2).
- Lệnh yêu cầu × loại: `can-nguoi` (AC-3) · `khac`, `cham-tep` (AC-3).
- Giảm tải × số đo khi cờ báo: chỗ đủ + swap yên → cấp (AC-4) · chỗ thiếu (AC-5a) · swap tăng (AC-5b) · chưa có mẫu swap
  (AC-5c) · chỗ không đọc được (AC-5d) · ngưỡng swap của đợt: vượt (AC-5e) / dưới (AC-5e đối chứng).
- Loại lượt khi cờ bị bác: `s4`, `duong-nen` (AC-4) · `merge` trong giảm tải (AC-5).
- Nhãn dưới tải: cờ bị bác (AC-6) · swap tăng (AC-6) · khoá vắng (AC-6).
- Tương thích: khoá vắng (AC-7) · khoá sai giá trị (AC-7) · khuôn (AC-7).

## Đường đo

- «Dãy có yêu cầu cần-người chưa trả lời, còn giữ khoá hoặc còn sống → chẩn đoán không ra nhan-giang-lai; loại khác vẫn
  ra»: ca CD-1, CD-2 trên đợt thử do mã sinh · AC-1, AC-2.
- «Thợ gửi yêu cầu cần-người → câu trả của lệnh không mời chờ tệp trả lời, loại khác vẫn như cũ»: ca CD-3 · AC-3.
- «Cờ áp lực ở ngưỡng mà chỗ trống đủ và swap-in 0 → lượt chấm vẫn được cấp; chỗ trống thiếu → vẫn chặn»: ca CD-4, CD-5 ·
  AC-4, AC-5.
- «Thư mục đợt cấu hình cũ vẫn đọc được»: ca CD-7 · AC-7. Nghĩa của `ap_luc_muc` không đổi nên không có cờ vàng.
- Ngoài đời, đợt kế ở kho kit: số lần chẩn đoán ra `nhan-giang-lai` cho dãy chỉ còn yêu cầu `can-nguoi`, và số sự kiện
  `giam-tai` trong lúc `suc_khoe.choTrongGb` của `trang-thai.json` đủ nhu cầu — đọc từ sổ sự kiện của đợt. Đo sau giao,
  không AC nào bảo đảm; chỉ có số khi gói đợt khai khoá bác áp lực.

## Out of scope

- `plugins/dispatch/scripts/hook-cho-nguoi.mjs`: thông báo rảnh của thợ khi chỉ còn yêu cầu `can-nguoi` vẫn trả
  `cho-tra-loi` và không ghi tệp chờ người. Dãy đã tắt phiên, hồ sơ chưa đứng ở cổng người, và chỉ chờ chủ kho trả lời yêu
  cầu ấy thì chẩn đoán vẫn có thể ra `mo-chip`. Ngoài vùng tệp của hàng.
- Khuôn `mau/dieu-phoi.config.json` không bật khoá bác áp lực; gói đợt của từng kho tự thêm dòng (câu hỏi ở Cổng Phạm vi).
- «Đợt đứng quá N phút thành việc cần phán» — món C1 của bản tổng hợp 07/12, là CỘNG (hạt giống
  `docs/plans/2026-12-08-hat-giong-dot-dung-la-trang-thai-khong-phai-su-kien.md`).
- `kiemCauHinh` (`hinh-dang.mjs`, ngoài vùng) không kiểm kiểu của khoá bác áp lực; giá trị khác `true` coi như tắt.

## Notes

- Kho không có sự cố này được gì, mất gì (luật 26/09): khoá vắng thì không gì đổi, từng byte (AC-7); khoá bác áp lực chỉ có
  hiệu lực ở đợt tự khai. `BO1` và `BO2` đổi cho mọi kho: dãy chỉ chờ chủ kho thôi bị nhắc giăng lại; lệnh `yeu-cau
  can-nguoi` có thêm một dòng — người gọi đọc dòng đầu vẫn nhận mã như cũ.
- Vòng này là một trong hai vòng sửa kit sau Mốc D — ngoại lệ của luật chiều rộng (b) cần lời xác nhận của chủ kho ở Cổng
  Phạm vi (luật đợt mục 6).
- Giới hạn đã khai: khi khoá bác áp lực bật và cờ bị bác, lượt có nhu cầu CHƯA hiệu chuẩn được cấp như lúc không áp lực —
  không còn số nào để nói thiếu chỗ. Ngưỡng mở lại: ≥1 lượt bị giết vì hết bộ nhớ (mã 137) trong lúc `trang-thai.json` ghi
  `apLucBiBac`.
- Giới hạn đã khai: ngưỡng swap-in yên mặc định là 0 — một máy luôn có swap-in nhỏ sẽ không bao giờ bác được cờ trừ khi
  đợt khai `swapin_mb_phut`. Ngưỡng mở lại: ≥1 ca giảm tải mà người đọc số đo thấy máy rảnh trong lúc khoá bật.
- Ngoài-2 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Nếu chủ kho gõ nhầm giá trị của khoá bật chế độ bác cờ áp lực (ví dụ viết chữ thay vì true), tính năng tắt im lặng và không có thông báo nào cho biết. — `plugins/dispatch/scripts/suc-khoe.mjs`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-08:
  - Ngoài-2: Gõ nhầm giá trị của khoá bật chế độ bác cờ áp lực (khác `true`) thì tính năng tắt im lặng, không có thông báo nào.
