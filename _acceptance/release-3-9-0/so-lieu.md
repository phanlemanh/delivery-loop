# Số liệu của Mốc G — nguồn đếm cho năm dòng số, dòng «khoá đã phát hành» và dòng hiệu chuẩn

Đo 15/12/2026 trên `8d01ec6b` (gốc vòng — gộp PR #149). Mỗi bảng ghi lệnh hay tệp sinh ra nó. Số mục CHANGELOG 3.9.0 chép
từ tệp này; tệp này không chép lại CHANGELOG.

**Mẫu số của năm dòng là BỐN vòng** — bốn hồ sơ được ký trong cửa sổ, cả bốn đã gộp trước khi cắt mốc:
`muc-trong-hop-dong-chan-pass` (T2, #145), `luoi-sau-chu-ky-chan-oan` (T3, #147), `eval-chay-dung-moi-truong` (T2, #148),
`co-diem-re-nhanh-doc-vai` (T3, #149). Cửa sổ không có PR nào đổi vật mà không kèm hồ sơ; sáu PR chỉ tài liệu và ô (#139–#144)
không có vòng nào để đếm. Ký chưa gộp lúc cắt: **0**. Không đợt Điều phối nào chạy trong cửa sổ, nên không có lệnh đếm đợt
để đối chiếu (`dieu-phoi.mjs dem` 15/12: «không có đợt nào đang chạy») — nửa ký → gộp lấy từ bộ đo của kit (`do-gop.mjs`)
mà `do-dong-1.sh` in kèm.

## Dòng 1 — làm-xong → ký → gộp

Nguồn: `do-dong-1.md` (lệnh `_acceptance/release-3-1-1/do-dong-1.sh <hồ sơ>` trên `origin/main` = `8d01ec6b0`).

| Hồ sơ | làm-xong → ký | ký → gộp | gộp nhánh chính vào nhánh | commit sau chữ ký | `do-gop.mjs` của kit |
|---|---|---|---|---|---|
| `muc-trong-hop-dong-chan-pass` | 2 g 47 | 0 g 22 | 0 | 2 (hai hạt giống và hợp đồng trỏ chúng — VC8) | 23 phút |
| `luoi-sau-chu-ky-chan-oan` | 5 g 19 | 0 g 17 | 0 | 0 | 18 phút |
| `eval-chay-dung-moi-truong` | 0 g 29 | 0 g 16 | 0 | 0 | 17 phút |
| `co-diem-re-nhanh-doc-vai` | 1 g 38 | 0 g 16 | 0 | 0 | 17 phút |

- **Máy đo được cả tám ô** — lần đầu từ mốc 3.6.0 không ô nào phải đếm tay: cả bốn hồ sơ có commit đưa hợp đồng sang
  `implemented`. Riêng `luoi-sau-chu-ky-chan-oan`: lượt chấm 1 chạy trên `91ccd38f` (00:43 +07) khi hợp đồng còn `approved`;
  commit `implemented` đầu là nhát sửa sau lượt 1 (`d6956476`, 00:58) — làm-xong → ký tính từ lượt 1 thì là 5 g 34.
- **ký → gộp:** trung vị **16,5 phút** (`do-dong-1.sh`) · 17,5 phút (`do-gop.mjs`), lớn nhất **0 g 22**. Mốc F: trung vị
  13 phút, lớn nhất 6 g 39. Không vòng nào gộp nhánh chính vào nhánh, không vòng nào ghim lại sau chữ ký.
- `do-dong-1.sh` và `do-gop.mjs` lệch nhau một phút ở cả bốn hàng — `do-gop.mjs` làm tròn lên theo giây, lệnh kia cắt theo
  phút. Không lệch về hàng nào.
- **làm-xong → ký:** trung vị **2 g 13**, lớn nhất 5 g 19 (vòng T3 có lượt Cổng Bằng chứng trả lại).

## Dòng 2 — lượt gọi chủ kho

Nguồn: frontmatter hợp đồng, sổ quyết định và lịch sử commit của hồ sơ (đếm tay — không có lệnh đếm đợt).

| Hồ sơ | trong thiết kế | ngoài thiết kế | trần |
|---|---|---|---|
| `muc-trong-hop-dong-chan-pass` (T2) | 3 (Cổng Đáng 14/12 · Cổng Phạm vi 14/12, Hỏi-1, Hỏi-2 · Cổng Bằng chứng 14/12) | **chưa xác nhận** | 3 |
| `luoi-sau-chu-ky-chan-oan` (T3) | 4 (Cổng Đáng · Cổng Phạm vi 14/12 · Cổng Bằng chứng TRẢ LẠI 15/12 04:45 · Cổng Bằng chứng ký 06:17) | **chưa xác nhận** | 4 |
| `eval-chay-dung-moi-truong` (T2) | 3 (Cổng Đáng · Cổng Phạm vi 15/12 · Cổng Bằng chứng 15/12) | **chưa xác nhận** | 3 |
| `co-diem-re-nhanh-doc-vai` (T3) | 4 (Cổng Đáng · Cổng Phạm vi · cổng duyệt kế hoạch · Cổng Bằng chứng, cả ba 15/12) | **chưa xác nhận** | 4 |
| **Tổng** | **14** trên bốn vòng | — | 14 |

- **Cổng Đáng là MỘT phiếu cho năm ô** (`41faf9f1`, 14/12: chủ kho gõ «Theo khuyến nghị»; bốn ô làm, một ô xếp về hạt
  giống). Bảng tính mỗi hàng một lượt như mốc 3.7.0; đếm theo lần ngồi thì Cổng Đáng là 1 cho cả bốn vòng, tổng là **11**.
- **`luoi-sau-chu-ky-chan-oan` chạm trần T3 = 4** bằng lượt Cổng Bằng chứng thứ hai: chủ kho trả mục trong hợp đồng AC-7 về cho
  máy sửa (sổ `d-20261214T214500Z-25`), lượt chấm 3 rồi mới ký. Vòng này không có dòng sổ duyệt kế hoạch (cổng 1.5) — nếu
  cổng ấy có diễn ra mà không ghi sổ thì vòng vượt trần; chưa xác nhận.
- `co-diem-re-nhanh-doc-vai` ký kèm một mục trong hợp đồng còn mở (AC-3, ngả 4 — sổ `d-20261215T100617Z-41`).
- Báo cáo phiên của bốn vòng không đọc được từ hồ sơ, nên ô «ngoài thiết kế» để trống chờ chủ kho xác nhận, không ghi 0.
- **Vòng mốc tự nó** (không vào mẫu số bốn vòng): tới cuối S3 **0 lượt** — Cổng Phạm vi đi làn V, kho nhận đã do chủ kho
  chốt trong lời giao 15/12 (sổ `d-20261215T103533Z-13`). Cổng Bằng chứng còn phía trước.

## Dòng 3 — lượt chấm bị hạ tầng đốt

Nguồn: dòng `round-tally` của `run-log.jsonl` và dòng `fix` của sổ quyết định từng hồ sơ; phân loại đếm tay.

| Hồ sơ | số lượt (kết luận) | lượt bị hạ tầng đốt (đếm tay) |
|---|---|---|
| `muc-trong-hop-dong-chan-pass` | 3 (REJECT · PASS · PASS) | 1 — lượt 3 chấm lại vật không đổi: CI lượt 2 đỏ vì bản đồ sản phẩm chưa vẽ lại và P161 (thẻ của chính hồ sơ ở commit giữa chừng), sổ `d-20261214T125235Z-23` |
| `luoi-sau-chu-ky-chan-oan` | 3 (REJECT · PENDING-JUDGMENT · PENDING-JUDGMENT) | 0 — lượt 2 vì lỗi vật (sổ `-22`, `-23`), lượt 3 vì Cổng Bằng chứng trả AC-7 |
| `eval-chay-dung-moi-truong` | 2 (PASS · PASS) | 0 — lượt 2 sửa hai ca kiểm cũ của chính vòng (sổ `d-20261215T021352Z-17`, «đỏ vì thước») |
| `co-diem-re-nhanh-doc-vai` | 3 (PENDING-JUDGMENT ×3) | 1 — lượt 3 chấm lại vật không đổi: CI lượt 2 đỏ P161 vì lượt 1 bỏ bước đẩy nhánh cuối S3, sổ `d-20261215T092345Z-23` |

**Ít nhất 2/11** lượt bị hạ tầng-kit đốt (Mốc F: ít nhất 8/23; Mốc E: 0/8). Cả hai đều mang P161 — thẻ của chính hồ sơ không
dựng được khi lượt CI chưa được đọc. Phân loại là đếm tay trên dòng `fix`, chưa đối chiếu với báo cáo phiên của từng vòng.

## Dòng 4–5 — out-token và phút máy của lượt chấm

Nguồn: bảng «vai tro» và dòng `wall:` của `usage-report.md` từng hồ sơ (cộng mọi lượt). Vật = baseline + machine + judge + ui ·
tìm-lỗi = review + refute · tổng hợp = triage + capture + synthesize.

| Hồ sơ | out-token S4 | vật / tìm-lỗi / tổng hợp | phút từng lượt |
|---|---|---|---|
| `muc-trong-hop-dong-chan-pass` | 170 542 | 37 074 / 102 336 / 31 132 (21,7 / 60,0 / 18,3 %) | 5,9 · 4,0 · 1,6 |
| `luoi-sau-chu-ky-chan-oan` | 130 929 | 30 458 / 73 393 / 27 078 (23,3 / 56,1 / 20,7 %) | 5,3 · 2,9 · 1,1 |
| `eval-chay-dung-moi-truong` | 91 888 | 30 113 / 46 665 / 15 110 (32,8 / 50,8 / 16,4 %) | 3,8 · 1,0 |
| `co-diem-re-nhanh-doc-vai` | 171 053 | 20 941 / 118 346 / 31 766 (12,2 / 69,2 / 18,6 %) | 4,4 · 4,1 · 4,6 |
| **Gộp bốn hồ sơ** | **564 412** | **21,0 / 60,4 / 18,6 %** | **2 318 s ≈ 39 phút** qua 11 lượt |

- Cả bốn hồ sơ có `usage-report.md` với đủ mọi lượt (11 dòng `wall:` = 11 dòng `round-tally`) — Mốc F thiếu hai hồ sơ.
- Tỉ lệ tìm-lỗi 60,4 % (Mốc F: 58,7 %; Mốc E: 62,4 %); cao nhất `co-diem-re-nhanh-doc-vai` 69,2 %.
- Trung bình một lượt 3,5 phút (Mốc F: 43 phút qua 12 lượt đo được ≈ 3,6 phút).

## Khoá đã phát hành: k/N kho bật

Nguồn: `git grep` trên nhánh chính của từng kho sau `git fetch` (15/12) — `_acceptance/config.yaml`, mọi tệp
`dieu-phoi.config.json` (gói đợt) và mọi `_acceptance/*/evals.yaml` (trường `chay_rieng`) — Inventory `d6a708b5`, crm
`0b32ef57` nhánh `onehub`, Quỹ hàng `f7218b5f`; N = 3. Chỉ in trạng thái.

| Khoá | kho bật | ghi chú |
|---|---|---|
| `tep_chu_ho_so` | 0/3 | khoá mới của cửa sổ (`luoi-sau-chu-ky-chan-oan`); kho kit không khai |
| `feature_loop.eval_blank_env` · `dev_server.login` | 0/3 | khoá mới của cửa sổ (`eval-chay-dung-moi-truong`); kho kit không khai |
| trường eval `chay_rieng: true` | 0/3 | trường mới của cửa sổ; không hồ sơ nào của kho kit dùng |
| `gop_tha_o_do_san` · `luoi_gop_nhanh` (gói đợt) · `feature_loop.suite_long_running` | 0/3 | khoá của 3.8.0 — chưa kho nào nhận 3.8.0 |
| `feature_loop.pre_push_premerge` · `feature_loop.repin_scope` | 1/3 | khoá của 3.7.0 — Inventory bật cả hai; kho kit bật `pre_push_premerge` |
| `ghim_lai_chi_dau_hang_gop` · `may_phu` · `lan_db` (gói đợt) | 1/3 | khoá của 3.7.0 — Inventory (`dot-studio`; `ghim_lai_chi_dau_hang_gop` cả ở `dot-macbook`) |
| `feature_loop.suites_after_evals` | 1/3 | khoá của 3.5.0 — Inventory |
| `feature_loop.suites_from_ci` · `duong_nen_doc_lai` · `suite_paths` | 0/3 | khoá của 3.6.0 và 3.5.0 |

Thẻ kit mỗi kho đang ghim: Inventory `KIT_TAG` `v3.7.0` (`8c6d51a2`, 09/12 — Mốc E là mốc cuối được một kho nhận; **Mốc F
chưa được kho nào nhận**) · crm `v3.3.0`, không `KIT_TAG` · Quỹ hàng `KIT_TAG` `v3.0.0`.

## Dòng hiệu chuẩn (ADR 0020)

`node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs --root .` (15/12, S3): `ĐẠT đã ký → prod đỏ: 0 / 1`. N không tăng so
mốc 3.8.0 (`0 / 1`), nên theo ADR 0020 dòng vô hiệu cho cửa sổ này — không đọc thành «0 sự cố».
