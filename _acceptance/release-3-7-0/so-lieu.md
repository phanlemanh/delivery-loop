# Số liệu của Mốc E — nguồn đếm cho năm dòng số, dòng «khoá đã phát hành» và dòng hiệu chuẩn

Đo 09/12/2026 trên `a21f4ca6` (gốc vòng — gộp PR #108); hàng DP10 đo thêm trên `96570723` sau khi nhánh mốc gộp nhánh
chính (#107, #111). Mỗi bảng ghi lệnh hay tệp sinh ra nó. Số mục
CHANGELOG 3.7.0 chép từ tệp này; tệp này không chép lại CHANGELOG.

**Mẫu số của năm dòng là BỐN vòng:** `premerge-nhu-ci-truoc-khi-mo-pr` (#90, C2), `anh-ui-cho-lenh-may-xong` (#92),
`chan-doan-va-giam-tai-khong-oan` (#104, DP11) và `lenh-gop-di-tron-duong` (#107, DP10). Bốn PR không hồ sơ của cửa sổ (#105,
#106, #108, #111) không có vòng nào để đếm:
không cổng người, không lượt chấm — chúng KHÔNG vào mẫu số, và CHANGELOG nói thẳng rằng vật của chúng chưa qua lượt chấm.

## Dòng 1 — làm-xong → ký → gộp

Nguồn: `do-dong-1.md` (lệnh `_acceptance/release-3-1-1/do-dong-1.sh <hồ sơ> origin/main`).

| Hồ sơ | làm-xong → ký | ký → gộp | gộp nhánh chính vào nhánh | `do-gop.mjs` của kit |
|---|---|---|---|---|
| `premerge-nhu-ci-truoc-khi-mo-pr` | **máy không đo được** · đếm tay 1 g 00 | 0 g 13 | 0 | 13 phút |
| `anh-ui-cho-lenh-may-xong` | **máy không đo được** · đếm tay 0 g 19 | 0 g 11 | 0 | 12 phút |
| `chan-doan-va-giam-tai-khong-oan` | 5 g 02 | **3 g 02** | 3 (một trước chữ ký, hai sau) | rỗng |
| `lenh-gop-di-tron-duong` | 10 g 29 | 0 g 11 | **6** (mọi lần trước chữ ký) | 11 phút, 6 lần gộp |

- **làm-xong không có commit ở hai hồ sơ đầu** — cùng khuyết đã khai ở mốc 3.6.0: kho kit bật `suites_from_ci`, hợp đồng
  đi `approved` → `verified` không qua commit `implemented`. Đếm tay từ dòng `round-tally` của lượt chấm 1 tới commit ký:
  C2 07:58Z → `4c03a463` 08:58Z; ảnh-ui 06:38Z → `c8b5e79b` 06:57Z.
- **DP11 ký → gộp 3 g 02** là số lớn nhất của cửa sổ: sau chữ ký có hai lần gộp nhánh chính vào nhánh (22:11, 22:51 +07) và
  một lượt ghim lại (`0db730d6`, 00:47 +07). Đúng lớp chi phí mà #105 và #106 nhắm tới. `do-gop.mjs` trả rỗng vì commit gộp
  không mang đúng commit chữ ký ở đầu nhánh.
- **DP10 gộp nhánh chính vào nhánh 6 lần** trong 15 giờ trước chữ ký; lần cuối (`725ff8f9`) làm bằng chứng cũ và đẻ
  lượt chấm 3 (lượt delta, 2 eval) — giá của nhánh chính dời, không phải của vật.
- Ký chưa gộp lúc cắt: **0**.

## Dòng 2 — lượt gọi chủ kho

Nguồn: frontmatter hợp đồng, sổ quyết định và lịch sử commit của hồ sơ (đếm tay).

| Hồ sơ | trong thiết kế | ngoài thiết kế | trần |
|---|---|---|---|
| `premerge-nhu-ci-truoc-khi-mo-pr` (T2) | 3 (Cổng Đáng · Cổng Phạm vi · Cổng Bằng chứng 06/12) | **chưa xác nhận** | 3 |
| `anh-ui-cho-lenh-may-xong` (T2) | 2 (Cổng Phạm vi · Cổng Bằng chứng 07/12 — vòng sửa sự cố, không có ô) | **chưa xác nhận** | 3 |
| `chan-doan-va-giam-tai-khong-oan` (T2) | 3 (Cổng Đáng · Cổng Phạm vi · Cổng Bằng chứng 08/12) | **chưa xác nhận** | 3 |
| `lenh-gop-di-tron-duong` (T2) | 3 (Cổng Đáng 07/12 · Cổng Phạm vi 08/12 · Cổng Bằng chứng 09/12) | **chưa xác nhận** | 3 |

Báo cáo phiên của ba vòng không đọc được từ hồ sơ, nên ô «ngoài thiết kế» để trống chờ chủ kho xác nhận, không ghi 0.
Lượt ghim lại sau chữ ký của DP11 không có dòng sổ người.

## Dòng 3 — lượt chấm bị hạ tầng đốt

Nguồn: dòng `round-tally` của `run-log.jsonl` và dòng `fix` của sổ quyết định.

| Hồ sơ | Lượt | kết luận |
|---|---|---|
| `premerge-nhu-ci-truoc-khi-mo-pr` | 1 · 2 | PASS · PASS (lượt 2 sau khi sửa mục ngoài hợp đồng) |
| `anh-ui-cho-lenh-may-xong` | 1 | PASS |
| `chan-doan-va-giam-tai-khong-oan` | 1 · 2 | REJECT (lỗi vật: AC-6, sổ `d-20261208T112038Z-18`) · PASS |
| `lenh-gop-di-tron-duong` | 1 · 2 · 3 | REJECT (lỗi vật: AC-5, sổ dòng `S4-r1`) · PASS · PASS (lượt delta sau gộp nhánh chính) |

**0/8** lượt bị hạ tầng đốt.

## Dòng 4–5 — out-token và phút máy của lượt chấm

Nguồn: bảng «vai tro» và dòng `wall:` của `usage-report.md`. Vật = baseline + machine + judge + ui · tìm-lỗi = review +
refute · tổng hợp = triage + capture + synthesize.

| Hồ sơ | out-token S4 | vật / tìm-lỗi / tổng hợp | `wall` từng lượt |
|---|---|---|---|
| `premerge-nhu-ci-truoc-khi-mo-pr` | 97 072 | 21 785 / 58 511 / 16 776 (22,4 / 60,3 / 17,3 %) | 339 s · 121 s |
| `anh-ui-cho-lenh-may-xong` | 61 902 | 19 363 / 30 397 / 12 142 (31,3 / 49,1 / 19,6 %) | 370 s |
| `chan-doan-va-giam-tai-khong-oan` | 86 365 | 34 620 / 38 549 / 13 196 (40,1 / 44,6 / 15,3 %) | 4 519 s · 111 s |
| `lenh-gop-di-tron-duong` | 208 312 | 21 694 / 155 425 / 31 193 (10,4 / 74,6 / 15,0 %) | 239 s · 358 s · 429 s |
| **Gộp** | **453 651** | **21,5 / 62,4 / 16,2 %** | **6 486 s ≈ 108 phút** qua 8 lượt |

- Lượt 1 của DP11 dài 75 phút vì làn máy chạy trọn bộ test tại máy (`run-tests.sh --manh`, ba mảnh 16–22 phút): bộ test
  của DP11 nằm ở `tests/dieu-phoi/**`, không thuộc khoá nào đọc từ CI. Bảy lượt còn lại 2–7 phút.
- Tỉ lệ tìm-lỗi 62 % (Mốc D: 66 %); riêng DP10 75 % — ba lượt, mỗi lượt soát lại cả vật dù lượt 3 chỉ chạy 2 eval.

## Khoá đã phát hành: k/N kho bật

Nguồn: `git show <nhánh chính>:_acceptance/config.yaml` và `git grep` trên nhánh chính của từng kho sau `git fetch`
(Inventory `9b3ee2a9`, crm `0b32ef57` nhánh `onehub`, Quỹ hàng `f7218b5f`; N = 3). Chỉ in trạng thái.

| Khoá | kho bật | ghi chú |
|---|---|---|
| `feature_loop.pre_push_premerge` | 0/3 | khoá mới của cửa sổ (C2); kho kit bật |
| `feature_loop.repin_scope` | 0/3 | khoá mới của cửa sổ (#106) |
| `ghim_lai_chi_dau_hang_gop` · `may_phu` · `lan_db` · `suc_khoe.ap_luc_can_so_do` (gói đợt) | 0/3 | khoá mới của cửa sổ (#105, #108, #111, DP11) |
| `feature_loop.suites_from_ci` (+ `suites_from_ci_workflow`) | 0/3 | khoá của 3.6.0 |
| `feature_loop.duong_nen_doc_lai` · `suite_paths` · `suites_after_evals` | 0/3 | khoá của 3.5.0 — hai mốc liền 0 kho bật |

Thẻ kit mỗi kho đang ghim: Inventory `v3.6.0` · `KIT_TAG` `v3.6.0` (`57f522a5`, 06/12 — Mốc D ĐÃ được một kho nhận) · crm
`v3.3.0` · không `KIT_TAG` · Quỹ hàng `v3.0.0` · `v3.0.0`.

## Dòng hiệu chuẩn (ADR 0020)

`node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs --root .` (09/12): `ĐẠT đã ký → prod đỏ: 0 / 1`. N không tăng so
mốc 3.6.0 (`0 / 1`), nên theo ADR 0020 dòng vô hiệu cho cửa sổ này — không đọc thành «0 sự cố».
