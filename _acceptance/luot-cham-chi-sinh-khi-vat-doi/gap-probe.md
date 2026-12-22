---
slug: luot-cham-chi-sinh-khi-vat-doi
at: 2026-12-21T12:35:11Z
verdict: findings
p0: 2
p1: 9
p2: 1
---

## Claim-scan

| Claim | Tệp | Kết quả trên mã |
|---|---|---|
| `THU-LAI-CUNG-ROUND` có hai nhánh cùng lượt | design §1 | đúng — `s4-args.mjs` 600–645 |
| Lượt ≥ 2 không khai mốc thì chết | design M1 | đúng — 694–696 |
| `round-tally` mang `ts`, `sha`, `round`, `verdict` | contract | đúng — `tallyLine` 101–106 |
| Nhãn từng lần chấm đọc qua `nhan-canh-gay.cjs` | design M1 | sai một phần — `canhGay` chỉ phân lần cuối → sửa: hàm `lanChamDungDuoc` trong `carry-plan.mjs` |
| Mốc quyết eval nào mang sang | design M1 | lệch — mốc chỉ quyết `deltaFiles` → design ghi lại đúng |
| `luat-cham.json` là thước | design M3, AC-5 | sai — lớp `ho-so` của `phanLoai` → AC-5 đổi ca |
| Thẻ «Lối ra» tự im | design M4 | sai — `tran = cuoi >= 3`, SKILL dừng ở lượt 3 trước khi sinh args → M4 thêm bước SKILL |
| `lenh-so-khoa.cjs --kiem` | AC-8, AC-9 | sai — CLI là `so-khoa.cjs` → sửa |
| `--bat-san` ghi `true` cho mọi khoá | design M5 | đúng → thêm `gia_tri_bat` |

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design M4, AC-7 | Cơ chế không chạm thẻ «Lối ra»: SKILL trình thẻ ở lượt 3 REJECT trước khi biết vật đổi | 18d: bản sau vẫn 4 thẻ | AC-7 `loi-ra` | fixed: M4 đổi bước `TRAN-LUOT-LOI-RA` (sinh args trước khi trình thẻ); AC-7 định nghĩa thẻ = REJECT ở lượt ≥ 3 mà lần kế là lượt mới; AC-10 đòi khối SKILL nêu bước ấy; giới hạn khai «sửa có chạm vật» là phán đoán phiên |
| P0 | AC-7 vs AC-6(b) | AC-7 «bước cuối không tăng lượt» trái luật một lần | CM7 chỉ xanh khi mã sai AC-6(b) | CM7 | fixed: tách ca đề bài khỏi chuỗi 18d; bộ đếm «đã chấm lại» = ≥ 2 tally REJECT cùng lượt |
| P1 | M3, AC-5 | `luat-cham.json` bị gọi là thước | mọi eval trỏ hồ sơ không bao giờ mang sang | CM5 | fixed: phân lớp bằng `phanLoai`; ca dương `kiem.mjs`, đối chứng `luat-cham.json` + báo cáo |
| P1 | M3 | Lỗ thứ ba: lệnh `config:` đã giải đổi | E5 mang xanh cũ | — | fixed: AC-5(b) |
| P1 | AC-1(b) | Chỉ đo chuỗi stderr | mã in cảnh báo mà dùng mốc khai vẫn xanh | CM1 b | fixed: A→B chạm `src/a/**`, đòi E1 mang sang; nhát E11 (a) |
| P1 | M1, AC-2 | Hai bộ chọn khác luật, thiếu `lech` | mang xanh chấm bằng thước lệch | CM2 | fixed: một hàm `lanChamDungDuoc`; AC-2(b) ca `lech` |
| P1 | M4, AC-6 | Vị từ vật chưa chốt chủ ý | sửa test / config được chấm lại miễn phí | AC-6 | fixed: dùng `phanLoai`; AC-6(f) tests → lượt mới, (g) config → cùng lượt; giới hạn H13 khai |
| P1 | M1 vs SKILL | Lượt delta sau ghim lại, lượt 1 thử lại | cảnh báo giả ở mọi lượt delta | AC-1 | fixed: dòng `repin` là ứng viên; lời khai hậu duệ được nhận; AC-1(d), (e) |
| P1 | M5, AC-8, AC-9 | Kiểu giá trị, tệp đích; `repin_retry`, `duong_nen_doc_lai` trái luật `ton_tien` | ghi `review_skill: true` | CM8, CM9 | fixed: `gia_tri_bat`; khoá tệp khác chỉ in chỗ sửa; hai khoá giữ làn cũ; AC-9 đổi ví dụ |
| P1 | E7, E11 | Bản gốc tính merge-base | sau gộp «trước» = «sau» | CM7 | fixed: ghim `b51865e5a`; CM-DOT dùng `git archive HEAD` |
| P1 | AC-10 | Gỡ «lời dặn» nói sai về điều 2–3 | tuyên bố răng không có | CM10 | fixed: chỉ điều 1 nêu răng; điều 2, 3 giữ lời dặn; đòi khối SKILL trần lượt + bỏ luật khai `verified_commit` |
| P2 | contract, evals | Tên lệnh, `paths` E3, mốc bản gốc, thứ tự AC-2, bộ đọc thứ ba | — | — | fixed: sửa tên; E3 `paths`; AC-7 khai mốc bản gốc; dùng `phanLoaiMucPaths`; `cuc-bo` là giá trị mới của trường args (đọc cũ bỏ qua) |
