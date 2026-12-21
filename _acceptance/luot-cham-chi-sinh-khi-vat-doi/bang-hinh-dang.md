# Bảng hình dạng của lớp «lượt chấm sinh ra không do vật» — căn cứ của phạm vi

Đọc trên `origin/main` tại `b51865e5a` (lần gộp PR 164), 21/12/2026. Mỗi dòng kiểm trên mã, không tin lời hồ sơ.
Đường dẫn tính từ gốc kho. «Mặc định» = mọi kho có ngay khi nâng kit; «lựa chọn» = kho phải khai khoá.

## 1. Hình dạng đã đóng

| # | Hình dạng đã đóng | Hồ sơ / ngày | Mảnh mã đang giữ | Bật | Hình dạng còn hở gần nó |
|---|---|---|---|---|---|
| 1 | Lượt BLOCKED vì hạ tầng (`chet`/`mu`) thử lại CÙNG lượt, một lần, không đếm trần | `ha-tang-khong-dot-luot` 24/09 | `plugins/feature-loop/scripts/s4-args.mjs` khối `THU-LAI-CUNG-ROUND`; `plugins/acceptance-gate/lib/nhan-canh-gay.cjs` `canhGay` | mặc định | thử lại hết lượt vẫn chặn thì `s4-args` vẫn thoát 0 (hạt giống 2026-09-24) |
| 2 | Hạ tầng lọt thành vật: mã đoán, `killed_by_tool` mất, exit 97/127 | `cham-khong-tu-dot-luot` 27/09 | `plugins/feature-loop/workflows/acceptance-verify.js` `INFRA_EXITS`, `normInfra` | mặc định | DB không lên, ca hết hạn vì tải vẫn đi FAIL |
| 3 | Cây đổi trong lượt chấm → cùng lượt một lần, đòi hoàn lại | `luot-cham-ghi-vao-cay` | `s4-args.mjs` nhánh `cay-doi`, khối `KIEM-HOAN-LAI` | mặc định | nguồn mang sang vẫn nhận lần chấm cây đổi (`carry-plan.mjs` `nguonLanCham`) |
| 4 | Lời mời ở trần lượt: khối «Lối ra» có giá | `loi-moi-tran-luot-loi-song-co-gia` 03/10 | `plugins/acceptance-gate/scripts/loi-ra-tran-luot.cjs` `loiRa` (`TRAN_LUOT=3`) | mặc định | trần đếm cả lượt không do vật (18d khe D: ba thẻ, một lối sống) |
| 5 | Làn ghim lại chạy lại lệnh đỏ MỘT lần, gọi tên ca chập chờn | `gia-lan-ghim-lai` 06/10 | `repin-lane.mjs` `chayLaiNeuCan`; `plugins/feature-loop/scripts/lib/chay-lai.mjs` `coChayLai` | lựa chọn `repin_retry: 1` | lượt chấm S4 không có (18d khe C) |
| 6 | Nhãn «đỏ sẵn trên nền» | `ho-so-da-ky-giu-tuoi` 18/10 | `plugins/acceptance-gate/lib/do-san-tren-nen.cjs` `kiemDoSan` | lựa chọn `red_on_base` | lượt chấm S4 không gọi; nền xét theo cả hồ sơ (hạt giống 2026-10-18) |
| 7 | Hoá cũ theo `paths` | `lan-ghim-lai-theo-paths` 03/10 | `pre-merge-check.sh`, `repin-lane.mjs --skip-unchanged` | lựa chọn `stale_scope: paths` | phụ thuộc gián tiếp ngoài `paths` |
| 8 | Eval đổi định nghĩa thì chạy lại | `cham-lai-khong-tu-doi` 17/10 | `carry-plan.mjs` khối `DINH-NGHIA-DOI` | mặc định khi có `--carry-anchor` | eval sửa chưa commit rồi hoàn lại vẫn mang sang |
| 9 | Bộ test mang sang theo `suite_paths`; eval đỏ thì bộ test không chạy; eval mang sang theo băm `carry_inputs` | `luot-cham-khong-chay-lai-dieu-da-biet` 03/12 | `s4-args.mjs`, `carry-plan.mjs` `planSuites`, `acceptance-verify.js` `chuoiTuanTu` | lựa chọn — 0/3 kho khai (03/12) | `carry_inputs`: `expected_exit` khác 0 ghi sai, glob gõ sai không bị bắt |
| 10 | Bộ test đọc từ CI | `bo-test-doc-tu-ci` 05/12 | `doc-ci.mjs` | lựa chọn `suites_from_ci` (kho kit bật) | CI chạy lại cùng lượt bị bỏ qua (hạt giống 2026-12-05) |
| 11 | Đối chứng không đỏ giả vì liên kết phụ thuộc; thử lại cùng lượt mang eval xanh của lần bị chặn; xét tệp đổi từ sha gốc | `va-loi-luot-cham-issue-156` 21/12 | `acceptance-verify.js` `BL_SAO_MT`; `carry-plan.mjs` `nguonLanCham`, `lyDoDoiTuGoc` | mặc định — nhưng mang sang chỉ chạy khi phiên TỰ khai `--carry-anchor` | mốc do tác tử khai, `s4-args` không kiểm giá trị; lượt 1 thử lại không cờ thì chạy lại hết |

## 2. Hình dạng còn hở

| Hình dạng | Nguồn | Ngưỡng | Đã nổ? |
|---|---|---|---|
| H1 Mốc mang sang do tác tử khai, sai thì 0 eval mang sang | 18d (vòng 6–8 giữ mốc vòng 4; mốc vòng 7 mang được 12/17) | — | nổ (18d) |
| H2 `merge-base` tính trên `main` cục bộ cũ, nhãn in «remote» | hạt giống 2026-10-11, 2026-10-17, 2026-11-27; PR 164 (280 tệp) | ≥1 lượt dính mốc so cũ | nổ (PR 164, 15/12, 26/11) |
| H3 Nguồn mang sang nhận lần chấm cây đổi | hạt giống 2026-12-21 carry-bo-lan-cham-cay-doi | ≥1 lượt thật | chưa; chủ kho chọn mở hợp đồng |
| H4 Eval máy đỏ ngoài vùng vật, chạy lại thì xanh, vẫn REJECT | hạt giống 2026-10-17 (crm K7); 18d khe C | ≥2 vòng/tuần chạm trần vì ca ngoài vùng; 18d: một REJECT xanh khi chạy riêng ở cả hai nhánh | nổ (18d lượt 3) |
| H5 Đỏ sẵn trên nhánh chính chặn lượt chấm | hạt giống 2026-10-17 mục 3 | như H4 | nổ (crm 16/10: 7 eval) |
| H6 Vật không đổi mà sinh lượt mới, đếm trần, sinh thẻ «Lối ra» | 18d khe D | một thẻ «Lối ra» chỉ một lối sống | nổ (18d: bốn thẻ) |
| H7 Mảnh tiết kiệm bật theo lựa chọn không kho nào bật | đo 03/12 0/3; Inventory 3.5.0, 3.6.0 «để vòng riêng» | — | nổ |
| H8 Sổ khoá xếp làn theo điều kiện kỹ thuật, không theo giá | ca `lo_trinh.chan` Inventory (53/110 hồ sơ mới không có hàng) | — | nổ |
| H9 Mọi eval đạt, REJECT chỉ vì lệnh bộ test đỏ do sổ/hồ sơ | 18d khe A (P2-A: 2 lượt) | ≥1 ca nữa | chưa đếm lại |
| H10 Một eval là cả bộ thử (`long_running` ≥ 60) | 18d khe F | ≥2 lượt đỏ/hết trần cùng hồ sơ | nổ (18d E15) |
| H11 Đạt rồi sửa theo phát hiện ngoài hợp đồng, chấm lại (lớp F) | 18d §9–10: 45/75 lượt sau PASS | ≥5 lượt lớp F ở hồ sơ mở sau 21/12 | chưa (luật đợt 47 mới) |
| H12 Đạt rồi phải chấm thêm vì dãy khác gộp trước | 18d khe E | ≥1 ca nữa | — gói điều phối |
| H13 Mỗi hồ sơ tự viết lại bộ đo (`rang/`) | 18d khe G | ≥1 REJECT do tệp lệnh đo của hồ sơ | nổ, khe lớn nhất, chưa phân tầng |
| H14 Thử lại hết lượt vẫn chặn, `s4-args` thoát 0 | hạt giống 2026-09-24 | cần neo | chưa |
| H15 `doc-ci` bỏ kết quả CI chạy lại cùng lượt | hạt giống 2026-12-05 | ≥1 lần trong một đợt | chưa |
| H16 Suite toàn kho chập chờn ở hồ sơ khác khoá thẻ | hạt giống 2026-10-03 | ≥2 lượt liền chỉ bị SUITE chặn | 1/—, chưa |

## 3. Các phần cứng đã có mà vòng này dùng lại

- Nhãn hạ tầng một nguồn: `lib/nhan-canh-gay.cjs`; nhánh «cùng lượt» của `s4-args.mjs`; dòng `round-tally`.
- Chạy lại một lần: `scripts/lib/chay-lai.mjs` (`coChayLai`, `rutTenCa`).
- Đỏ sẵn trên nền: `lib/do-san-tren-nen.cjs` (gọi, không sửa — tệp nằm ở `t3_paths`).
- Phân lớp vật · thước · hồ sơ · ngoài: `scripts/lib/phan-loai.mjs`.
- Ma trận mang sang: `carry-plan.mjs`.
