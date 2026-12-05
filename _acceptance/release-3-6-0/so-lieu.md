# Số liệu của Mốc D — nguồn đếm cho năm dòng số, dòng «khoá đã phát hành» và dòng hiệu chuẩn

Đo 05/12/2026 trên `3097187a` (đỉnh nhánh chính, gốc vòng — gộp PR #85). Mỗi bảng ghi lệnh hay tệp sinh ra nó. Số mục
CHANGELOG 3.6.0 chép từ tệp này; tệp này không chép lại CHANGELOG.

**Mẫu số của năm dòng là MỘT vòng: `bo-test-doc-tu-ci` (TC10).** Hai hồ sơ còn lại của cửa sổ
(`co-qua-timebox-nhom-da-xong`, `ghim-lai-tren-lop-cu`) không phải vòng của cửa sổ: vật đã giao từ tháng 9, PR #85 (rà 16
ô chờ, chủ kho chọn «Áp ba nhóm đầu» 04/12) chỉ đổi trạng thái `verified` → `machine-cleared` bằng `khong-can-nguoi.mjs
--write` sau một lượt ghim lại. Số của chúng ở `do-dong-1.md` (làm-xong → ký 2 134 giờ và 2 001 giờ) đo tuổi ô chờ, không
đo vòng — không vào trung vị nào.

## Dòng 1 — làm-xong → ký → gộp

Nguồn: `do-dong-1.md` (lệnh `_acceptance/release-3-1-1/do-dong-1.sh <hồ sơ> origin/main`).

| Hồ sơ | làm-xong → ký | ký → gộp | gộp nhánh chính vào nhánh | `do-gop.mjs` của kit |
|---|---|---|---|---|
| `bo-test-doc-tu-ci` | **máy không đo được** · đếm tay 1 g 37 | 0 g 23 | 0 | rỗng |

- **làm-xong không có commit**: `do-dong-1.sh` định nghĩa làm-xong là commit đầu đưa hợp đồng sang `implemented`; khối
  `DOC-CI` của chính TC10 để `implemented` ở cây và commit cùng gói bằng chứng, nên hợp đồng đi `approved` → `verified`
  (`f53fd4b2`) mà không có commit `implemented`. Đếm tay từ commit lượt chấm 1 `48b77400` (12:53+07) tới ký `c020ddee`
  (14:30+07): **1 g 37**. Hệ quả cho mọi kho bật khoá `suites_from_ci`: nửa làm-xong → ký của dòng 1 rỗng ở bộ đo này.
- **ký → gộp 0 g 23** có một commit sau chữ ký trên nhánh PR: `01ef02f6` (hợp đồng trích tên hạt giống Ngoài-4 cho VC8 —
  ca VC8 đỏ SAU chữ ký, lần thứ hai liền sau `release-3-5-0`). `do-gop.mjs` trả rỗng (`ky_luc: null`) vì commit gộp không
  mang đúng commit chữ ký ở đầu nhánh.
- Ký chưa gộp lúc cắt: **0**.

## Dòng 2 — lượt gọi chủ kho

Nguồn: lịch sử commit và sổ quyết định của hồ sơ (đếm tay).

| Hồ sơ | trong thiết kế | ngoài thiết kế | trần |
|---|---|---|---|
| `bo-test-doc-tu-ci` (T2) | 3 (Cổng Đáng 11:22 · Cổng Phạm vi 12:22 · Cổng Bằng chứng 14:30, giờ +07) | **chưa xác nhận** | 3 |

Lượt sửa VC8 sau chữ ký (`01ef02f6`) không có dòng sổ người; báo cáo phiên TC10 không đọc được từ đây, nên ô «ngoài thiết
kế» để trống chờ chủ kho xác nhận, không ghi 0.

## Dòng 3 — lượt chấm bị hạ tầng đốt

Nguồn: dòng `round-tally` và dòng `SUITE-` của `run-log.jsonl`.

| Lượt | sha | round-tally | bộ test đọc từ CI | kết luận |
|---|---|---|---|---|
| 1 | `48b77400` | PASS 13/13 | lượt CI `47487391311`: 5 khoá đỏ | REJECT (lỗi vật: tệp chép CI mới chưa khai) |
| 2 | `6a205678` | PASS 13/13 | đỏ ca KM-8 | REJECT (lỗi vật) |
| 3 | `88b579f7` | PASS 13/13 | lượt CI `47492461369` xanh | PASS |

**0/3** lượt bị hạ tầng đốt: hai lượt đỏ đều vì vật (sổ `d-20261205T063420Z-19`, `d-20261205T070139Z-22`). Cả ba lượt
đọc bộ test từ CI — ba lượt đầu ở kho kit.

## Dòng 4–5 — out-token và phút máy của lượt chấm

Nguồn: bảng «vai tro» và dòng `wall:` của `usage-report.md`. Vật = baseline + machine + judge + ui · tìm-lỗi = review +
refute · tổng hợp = triage + capture + synthesize.

| Lượt | out-token S4 | vật / tìm-lỗi / tổng hợp | `wall` |
|---|---|---|---|
| 1 | 73 558 | 18 121 / 41 098 / 14 339 | 295 s |
| 2 | 71 180 | 8 170 / 49 320 / 13 690 | 320 s |
| 3 | 75 249 | 8 340 / 55 092 / 11 817 | 317 s |
| **Gộp** | **219 987** | **15,7 / 66,1 / 18,1 %** | **932 s ≈ 15,5 phút** qua 3 lượt |

Đọc cạnh mốc 3.5.0 (231 phút qua 3 lượt, mỗi lượt 72–85 phút, làn máy chiếm gần trọn đường găng): phút `wall` của lượt
chấm TC10 không gồm bộ test: cả ba lượt đọc mười khoá bộ test từ CI, chỉ `kiem_ban_cai_moc` (một lệnh ngắn) và 12 lệnh răng
của hồ sơ chạy trong Workflow. Một vòng là mẫu nhỏ, chưa phải số đo trước–sau. Thời gian chờ CI nằm NGOÀI lượt chấm: dòng
`gio-may` cuối ghi 2 giờ máy, 0,89 giờ chờ, 2,65 % hạn mức tuần cho cả vòng. Tỉ lệ tìm-lỗi 66 % (mốc 3.5.0: 47 %) vì phần
vật nhỏ đi, không vì tìm-lỗi to ra.

## Khoá đã phát hành: k/N kho bật

Nguồn: `git show <nhánh chính>:_acceptance/config.yaml` của từng kho sau `git fetch` (Inventory `4aadcd3c`, crm `0b32ef57`,
Quỹ hàng `f7218b5f`; N = 3). Chỉ in trạng thái.

| Khoá | kho bật | ghi chú |
|---|---|---|
| `feature_loop.suites_from_ci` (+ `suites_from_ci_workflow`) | 0/3 | khoá mới của cửa sổ (TC10); kho kit bật |
| `feature_loop.duong_nen_doc_lai` · `suite_paths` · `suites_after_evals` | 0/3 | khoá của 3.5.0 |

Thẻ kit mỗi kho đang ghim (`"ref"` trong `.claude/settings.json`, `KIT_TAG` trong `.github/workflows/`): Inventory
`v3.5.0` · `v3.5.0` (`92f57825`, 04/12 — Mốc C ĐÃ được một kho nhận) · crm `v3.3.0` · không `KIT_TAG` (`caa9925e`, 30/11)
· Quỹ hàng `v3.0.0` · `v3.0.0`.

## Dòng hiệu chuẩn (ADR 0020)

`node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs --root .` (05/12): `ĐẠT đã ký → prod đỏ: 0 / 1`. N không tăng so
mốc 3.5.0 (`0 / 1`), nên theo ADR 0020 dòng vô hiệu cho cửa sổ này — không đọc thành «0 sự cố».
