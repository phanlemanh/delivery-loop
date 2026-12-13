# Số liệu của Mốc F — nguồn đếm cho năm dòng số, dòng «khoá đã phát hành» và dòng hiệu chuẩn

Đo 12/12/2026 trên `f292cd9f` (gốc vòng — gộp PR #136). Mỗi bảng ghi lệnh hay tệp sinh ra nó. Số mục CHANGELOG 3.8.0 chép
từ tệp này; tệp này không chép lại CHANGELOG.

**Mẫu số của năm dòng là TÁM vòng** — tám hàng của đợt Điều phối `dieu-phoi-nhieu-may-buoc-2-1112` (11–12/12), cả tám đã
ký và đã gộp trước khi cắt mốc: NM9 `khuon-luat-dot-khop-goi` (#124), NM3 `khoa-cham-cap-may-co-hang-cho` (#123), NM1
`hang-cho-hang-may-kia-tu-vao` (#127), NM7 `lenh-gop-khong-chan-vi-do-san` (#125), NM10
`thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky` (#134), NM12 `soat-may-phu-luc-mo-dot` (#135), NM11
`bo-bai-chung-khai-duoc-lenh-dai` (#133), NM8 `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` (#131). Cửa sổ không có PR nào đổi
vật mà không kèm hồ sơ. Ký chưa gộp lúc cắt: **0**.

Hai nguồn đếm của đợt dùng ở dưới: lệnh đếm của gói đợt (`demDot` của `plugins/dispatch/scripts/dem.mjs`, gọi trực tiếp trên
thư mục đợt đã đóng `.acceptance-runs/dieu-phoi-nhieu-may-buoc-2-1112/` — lệnh `dieu-phoi.mjs dem` chỉ đọc đợt đang chạy) và
phần «Tổng kết lúc khép đợt — 2026-12-12T05:52Z» của `BAO-CAO.md` trong thư mục ấy (tệp ngoài git, ở checkout chính).

## Dòng 1 — làm-xong → ký → gộp

Nguồn: `do-dong-1.md` (lệnh `_acceptance/release-3-1-1/do-dong-1.sh <hồ sơ>` trên `origin/main` = `f292cd9f1`), đối chiếu
với `ky_den_gop` của lệnh đếm đợt.

| Hồ sơ | làm-xong → ký | ký → gộp | gộp nhánh chính vào nhánh | `do-gop.mjs` của kit | lệnh đếm đợt |
|---|---|---|---|---|---|
| NM9 `khuon-luat-dot-khop-goi` | **máy không đo được** (không có commit làm-xong) | 0 g 13 | 0 | 14 phút | 14 phút |
| NM3 `khoa-cham-cap-may-co-hang-cho` | 1 g 09 | 0 g 13 | 1 | 14 phút | 14 phút |
| NM1 `hang-cho-hang-may-kia-tu-vao` | 0 g 36 | 0 g 13 | 1 | 13 phút | 13 phút |
| NM7 `lenh-gop-khong-chan-vi-do-san` | **máy không đo được** | **đếm tay 1 g 55** | — | máy không đo được | chưa đo |
| NM10 `thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky` | 0 g 41 | 0 g 11 | 0 | 11 phút | 11 phút |
| NM12 `soat-may-phu-luc-mo-dot` | **máy không đo được** (không có commit làm-xong) | 0 g 12 | 0 | 13 phút | 13 phút |
| NM11 `bo-bai-chung-khai-duoc-lenh-dai` | 5 g 34 | **3 g 14** | 2 (cả hai sau chữ ký) | 195 phút | chưa đo |
| NM8 `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` | 12 g 16 | **6 g 39** | 2 (một sau chữ ký) | 399 phút | chưa đo |

- **Lệnh đếm đợt đo được năm hàng** (trung vị 13 phút, lớn nhất 14) và để ba hàng ở `chua_do`: NM7, NM11, NM8. Trên nhánh
  chính sau khi đợt khép, `do-gop.mjs` đo được thêm NM11 và NM8 (thước NM10 đọc được hàng có commit sau chữ ký); chỉ NM7 còn
  không đo được, vì commit ghi `machine-cleared` của nó (`8f8d6167`) là chính một commit gộp nhánh chính vào nhánh. Ô NM7
  đếm tay bằng `git log` (`8f8d6167` 14:43 → gộp `66677ab6` 16:38, 11/12), cách đếm ghi ở `do-dong-1.md`.
- **Lệch với báo cáo đợt, ghi ra để không ai chép nhầm.** Báo cáo đợt ghi NM11 «khoảng 8 giờ»; `git log` cho ký
  `5a919072` 02:31 → gộp `7c435bfd` 05:46 (12/12) = **3 g 14**. Con số 8 giờ khớp làm-xong → gộp (20:57 → 05:46 = 8 g 49),
  không khớp ký → gộp. Bảng dùng số đo từ git. NM7 (báo cáo: ~118 phút, git: 115 phút) và NM8 (6 g 39) khớp.
- **NM11 và NM8 là hai số lớn của cửa sổ.** Cả hai đều có gộp nhánh chính vào nhánh và ghim lại sau chữ ký; riêng NM8
  có một lượt ghim lại bị ngắt (`3bf99779`, dòng `repin-do`) trước lượt ghim xanh (`00b925fe`) — mục C của hạt giống
  `docs/plans/2026-12-12-hat-giong-khe-kit-tu-dot-nhieu-may-buoc-2-1112.md`.
- **làm-xong không có commit ở NM9 và NM12** — cùng khuyết đã khai ở mốc 3.6.0 và 3.7.0: kho kit bật `suites_from_ci`,
  hợp đồng đi `approved` → `verified` không qua commit `implemented`.
- Trung vị ký → gộp trên bảy hàng máy đo (gồm NM11, NM8): **13 phút**; trên cả tám (NM7 đếm tay): 13 phút; lớn nhất
  **6 g 39** (NM8).

## Dòng 2 — lượt gọi chủ kho

Nguồn: `goi_chu_kho` của lệnh đếm đợt (máy đếm theo hàng) và phần tổng kết của báo cáo đợt (đếm tay phần ngoài thiết kế).

| Hồ sơ | lệnh đếm đợt | trần |
|---|---|---|
| NM9 `khuon-luat-dot-khop-goi` | 2 | 3 |
| NM3 `khoa-cham-cap-may-co-hang-cho` | 1 | 3 |
| NM1 `hang-cho-hang-may-kia-tu-vao` | 1 | 3 |
| NM7 `lenh-gop-khong-chan-vi-do-san` | 2 | 3 |
| NM10 `thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky` | 1 | 3 |
| NM12 `soat-may-phu-luc-mo-dot` | 1 | 3 |
| NM11 `bo-bai-chung-khai-duoc-lenh-dai` | 2 | 3 |
| NM8 `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` | 1 | 3 |
| **Tổng** | **11** trên tám hàng | 24 |

- **Ngoài thiết kế: ít nhất 3, đếm tay** — đều ở NM8: hai lần chủ kho cho thêm vòng chấm («cho vòng 4», «cho vòng 5») và
  một lần chủ kho đẩy nhánh NM8 bằng tay (vòng khoá chết ba cạnh, mục C của hạt giống). Lệnh đếm đợt ghi NM8 một lượt, nên
  ba lượt này nằm ngoài con số 11. Không hàng nào vượt trần T2 = 3 theo lệnh đếm; NM8 tính cả phần đếm tay là 4.
- Cổng Đáng của các hàng gom về phiên giám sát của đợt, không đếm theo hàng ở đây.
- **Vòng mốc tự nó** (không vào mẫu số tám hàng): một lượt trong thiết kế (Cổng Phạm vi, làn V, 12/12) và **hai lượt
  ngoài thiết kế**, đếm tay: (1) chủ kho chọn «sửa trong mốc» cho khe chạy đua của lệnh bọc `giu-nhip` (13/12 — câu
  thật, đổi phạm vi đã duyệt); (2) chủ kho đẩy nhánh mốc bằng tay một lần — cùng hình dạng vòng khoá chết của mục C hạt
  giống: E9 của NM7, NM8 đọc CI của chính commit mà lưới trước khi đẩy chặn vì hai hồ sơ ấy còn cũ. Cổng Bằng chứng còn
  phía trước.
- Lệnh đếm đợt còn ghi `dung_quyen` = 4 (lần dùng quyền gộp); báo cáo đợt ghi 3. Chưa đối chiếu lệch này.

## Dòng 3 — lượt chấm bị hạ tầng đốt

Nguồn: dòng `round-tally` của `run-log.jsonl` và dòng `fix` của sổ quyết định từng hồ sơ; phân loại đếm tay.

| Hồ sơ | số lượt | lượt bị hạ tầng đốt (đếm tay) |
|---|---|---|
| NM9 `khuon-luat-dot-khop-goi` | 1 | 0 |
| NM3 `khoa-cham-cap-may-co-hang-cho` | 3 | 1 — lượt 2 chấm lại vật cũ vì bản đồ sản phẩm vẽ lại (lượt 3 là lượt delta sau gộp nhánh chính) |
| NM1 `hang-cho-hang-may-kia-tu-vao` | 3 | 1 — ca soát chung P161 ở lượt đầu (mục E của hạt giống) |
| NM7 `lenh-gop-khong-chan-vi-do-san` | 6 | 4 — lượt 1 công cụ cắt đầu ra E9 · lượt 2 P161 · lượt 3 ca nhạy tải máy · lượt 5 P161 |
| NM10 `thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky` | 2 | 1 — P161 ở CI của lượt 1 |
| NM12 `soat-may-phu-luc-mo-dot` | 1 | 0 |
| NM11 `bo-bai-chung-khai-duoc-lenh-dai` | 2 | 0 — lượt 2 sửa chữ một dòng sổ khoá |
| NM8 `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` | 5 | 1 — P161 ở lượt 3 |

**Ít nhất 8/23** lượt bị hạ tầng-kit đốt (Mốc E: 0/8). Lớp chính là P161 (năm lượt trên bốn hàng) — mục E của hạt giống
khe kit. Phân loại là đếm tay trên dòng `fix`, chưa đối chiếu với báo cáo phiên của từng hàng.

## Dòng 4–5 — out-token và phút máy của lượt chấm

Nguồn: bảng «vai tro» và dòng `wall:` của `usage-report.md` từng hồ sơ. Vật = baseline + machine + judge + ui · tìm-lỗi =
review + refute · tổng hợp = triage + capture + synthesize.

| Hồ sơ | out-token S4 | vật / tìm-lỗi / tổng hợp | phút từng lượt |
|---|---|---|---|
| NM9 `khuon-luat-dot-khop-goi` | 48 677 | 16 842 / 23 269 / 8 566 (34,6 / 47,8 / 17,6 %) | 2,9 |
| NM3 `khoa-cham-cap-may-co-hang-cho` | 130 688 | 14 755 / 99 711 / 16 222 (11,3 / 76,3 / 12,4 %) | 3,5 · 3,8 · 3,1 |
| NM1 `hang-cho-hang-may-kia-tu-vao` | 86 761 | 22 415 / 48 816 / 15 530 (25,8 / 56,3 / 17,9 %) | 4,9 · 0,8 · 2,4 |
| NM7 `lenh-gop-khong-chan-vi-do-san` | **máy không đo được** — hồ sơ không có `usage-report.md` | — | — |
| NM10 `thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky` | 61 879 | 18 931 / 31 408 / 11 540 (30,6 / 50,8 / 18,6 %) | 3,6 · 2,0 |
| NM12 `soat-may-phu-luc-mo-dot` | 57 883 | 18 415 / 32 447 / 7 021 (31,8 / 56,1 / 12,1 %) | 4,7 |
| NM11 `bo-bai-chung-khai-duoc-lenh-dai` | 64 436 | 22 310 / 28 763 / 13 363 (34,6 / 44,6 / 20,7 %) | 4,9 · 6,1 |
| NM8 `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` | **máy không đo được** — hồ sơ không có `usage-report.md` | — | — |
| **Gộp sáu hồ sơ đo được** | **450 324** | **25,2 / 58,7 / 16,0 %** | **2 561 s ≈ 43 phút** qua 12 lượt |

- Hai hàng có nhiều lượt chấm nhất (NM7 sáu lượt, NM8 năm lượt) là hai hàng không có `usage-report.md`, nên con số gộp
  thấp hơn chi phí thật của cửa sổ. Không ước bù.
- Dòng `gio-may` trong sổ chạy của đợt có mặt nhưng không dùng: nó gom cả bản ghi phiên của worktree khác (khe đã khai
  trong hạt giống khe kit).
- Tỉ lệ tìm-lỗi 58,7 % (Mốc E: 62,4 %; Mốc D: 66 %).

## Khoá đã phát hành: k/N kho bật

Nguồn: `git grep` trên nhánh chính của từng kho sau `git fetch` — `_acceptance/config.yaml` và mọi tệp
`dieu-phoi.config.json` (gói đợt) — Inventory `0b1e55f7`, crm `0b32ef57` nhánh `onehub`, Quỹ hàng `f7218b5f`; N = 3. Chỉ in
trạng thái.

| Khoá | kho bật | ghi chú |
|---|---|---|
| `gop_tha_o_do_san` · `luoi_gop_nhanh` (gói đợt) | 0/3 | khoá mới của cửa sổ (NM7) |
| `feature_loop.suite_long_running` | 0/3 | khoá mới của cửa sổ (NM11) |
| `feature_loop.pre_push_premerge` · `feature_loop.repin_scope` | 1/3 | khoá của 3.7.0 — Inventory bật cả hai (10–11/12) |
| `ghim_lai_chi_dau_hang_gop` · `may_phu` · `lan_db` (gói đợt) | 1/3 | khoá của 3.7.0 — Inventory bật ở gói đợt `dot-studio` (`ghim_lai_chi_dau_hang_gop` cả ở `dot-macbook`) |
| `feature_loop.suites_after_evals` | 1/3 | khoá của 3.5.0 — Inventory |
| `feature_loop.suites_from_ci` · `duong_nen_doc_lai` · `suite_paths` | 0/3 | khoá của 3.6.0 và 3.5.0 |

Thẻ kit mỗi kho đang ghim: Inventory `v3.7.0` · `KIT_TAG` `v3.7.0` (`8c6d51a2`, 09/12 — **Mốc E ĐÃ được một kho nhận**) ·
crm `v3.3.0` · không `KIT_TAG` · Quỹ hàng `v3.0.0` · `v3.0.0`.

## Dòng hiệu chuẩn (ADR 0020)

`node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs --root .` (12/12): `ĐẠT đã ký → prod đỏ: 0 / 1`. N không tăng so
mốc 3.7.0 (`0 / 1`), nên theo ADR 0020 dòng vô hiệu cho cửa sổ này — không đọc thành «0 sự cố».
