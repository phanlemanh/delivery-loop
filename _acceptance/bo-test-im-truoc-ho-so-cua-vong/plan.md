# Kế hoạch thi công — bo-test-im-truoc-ho-so-cua-vong (T2, không Gate 1.5)

Kế hoạch đặt trong hồ sơ (không ở `docs/superpowers/plans/`): `docs/` nằm ngoài vùng tệp của hàng TC9 trong đợt `moc-c-0212`.
Thứ tự theo TDD: thước vào commit trước vật, chiều đỏ nằm trong lịch sử.

| Người dùng thấy gì khác | Đụng đâu | Phục vụ tiêu chí |
|---|---|---|
| Hồ sơ có ca đo đọc được trước khi vật tồn tại (đỏ vì thiếu vị từ) | `_acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/do.mjs`, `rang/chay.sh` | AC-1…AC-7 (ca BT1…BT7) |
| Bài kiểm hồ sơ thật bỏ qua báo cáo cũ của hồ sơ chưa chấm xong và gọi tên nó | `tests/scripts/mirror-sync-grandfather.mjs` | AC-1, AC-2, AC-4 |
| L05 dùng cùng vị từ trên cây thật và trên bản sao | `tests/scripts/lan-status-not-run.test.mjs` | AC-1, AC-2, AC-3 |

## Task 1 — thước (independent: false)

- Files: `rang/do.mjs`, `rang/chay.sh`.
- Verify: `bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT4` ĐỎ (vị từ chưa có), `BT5` xanh.
- Phục vụ: E1…E7.

## Task 2 — vật (independent: false)

- Files: `tests/scripts/mirror-sync-grandfather.mjs` (hằng `TRANG_THAI_BAO_CAO_CU`, `baoCaoCuCuaVong`, `boQuaBaoCaoCu`;
  `recheckCorpus` bỏ qua tập ấy) · `tests/scripts/lan-status-not-run.test.mjs` (`quetKho` bỏ qua tập ấy; bộ lọc khép giữ
  nguyên từng ký tự — điểm đột biến của HK-AC7).
- Verify: `chay.sh BT4` xanh; `chay.sh BT1,BT2,BT3` xanh.
- Phục vụ: E1…E4.

## Task 3 — chiều đỏ và phạm vi (independent: false)

- Verify: `chay.sh BT5`, `chay.sh BT6`, `chay.sh BT7` xanh; ba tệp ca chạm (core-untouched, lan-status-not-run,
  premerge-repin, hskt HK-AC7) xanh trên cây.
- Phục vụ: E5, E6, E7.
