# Số liệu của Mốc B — nguồn đếm cho năm dòng số, dòng «khoá đã phát hành» và dòng hiệu chuẩn

Đo 02/12/2026 trên `6e43aa40` (đỉnh nhánh chính, gốc vòng). Mỗi bảng ghi lệnh hay tệp sinh ra nó. Số mục CHANGELOG 3.4.0
chép từ tệp này; tệp này không chép lại CHANGELOG.

## Dòng 1 — làm-xong → ký → gộp

Nguồn: `do-dong-1.md` (lệnh `_acceptance/release-3-1-1/do-dong-1.sh <hồ sơ> origin/main`, công cụ của mốc 3.1.1).

| Hồ sơ | làm-xong → ký | ký → gộp | gộp nhánh chính vào nhánh | `do-gop.mjs` của kit |
|---|---|---|---|---|
| `anh-ui-check-tren-the-ky` | 7 g 45 | 0 g 12 | 1 | rỗng |
| `va-dieu-phoi-sau-dot-nen` | 13 g 55 | 1 g 34 | 1 | rỗng |
| `so-khoa-mot-nguon` | 7 g 16 | 1 g 56 | 1 | rỗng |
| `so-gioi-han-co-nguong` | 4 g 32 | 0 g 11 | 0 | 11 phút |

Trung vị làm-xong → ký **7 g 30**; ký → gộp **0 g 53**. Ký chưa gộp lúc cắt: **0**.

Bộ đo `do-gop.mjs` của kit (dòng `{"ky_luc":…}` cuối mỗi bảng của `do-dong-1.md`) trả rỗng ở ba hồ sơ đầu và 11 phút ở `so-gioi-han-co-nguong`; sự kiện `hang-gop` của
gói điều phối ghi rỗng ở ba hàng (AN1, DP9, V2a) và 11 phút ở DL5 — báo cáo đợt `moc-b-2911`, mục «Số đo cho hồ sơ Mốc B».
Số đếm tay của báo cáo đợt từ giờ commit: 13′ · 94′ · 117′ · 11′ (trung vị 54′) — lệch `do-dong-1.sh` một phút ở hai
hàng vì làm tròn. Tổng đợt từ mở tới gộp hàng cuối: 35 giờ 25 phút (báo cáo đợt).

## Dòng 2 — lượt gọi chủ kho

Nguồn: báo cáo đợt (đếm tay) · lệnh `dieu-phoi.mjs dem` (đếm 10, tính cả yêu cầu D1-2 giám sát trả theo luật đợt).

| Hồ sơ | trong thiết kế | ngoài thiết kế | trần |
|---|---|---|---|
| `anh-ui-check-tren-the-ky` (T2) | 1 | 0 | 3 |
| `va-dieu-phoi-sau-dot-nen` (T2) | 2 | 2 (vượt trần lượt chấm hai lần) | 3 |
| `so-khoa-mot-nguon` (T3) | 3 | 0 | 4 |
| `so-gioi-han-co-nguong` (T2) | 1 | 0 | 3 |

Cấp đợt (ngoài bốn hồ sơ, báo cáo đợt): thẻ khởi tạo 2 lượt, thẻ đóng 1 lượt, 3 lượt chủ kho tự vào vì máy không thấy (tin
gửi giám sát đi lạc · giảm tải oan 3 giờ 38 phút · giao lại vai điều phối). Hai hồ sơ máy thông làn V không có lượt Cổng
Bằng chứng.

## Dòng 3 — lượt chấm bị hạ tầng đốt

Nguồn: dòng `round-tally` của `run-log.jsonl` từng hồ sơ (phán quyết) · báo cáo đợt (nguyên nhân).

| Hồ sơ | lượt theo sổ chạy |
|---|---|
| `anh-ui-check-tren-the-ky` | PASS · REJECT · PASS |
| `va-dieu-phoi-sau-dot-nen` | BLOCKED · REJECT · BLOCKED · REJECT · PASS |
| `so-khoa-mot-nguon` | BLOCKED · REJECT (cùng lượt 1, thử lại) · PASS |
| `so-gioi-han-co-nguong` | REJECT · PASS · PASS |

Sổ chạy có 14 dòng phán quyết; báo cáo đợt đếm 13 lượt (6 PASS, 4 REJECT, 3 BLOCKED) vì tính lượt 1 thử lại của
`so-khoa-mot-nguon` là một lượt. Nguyên nhân (đếm tay, báo cáo đợt): 3 BLOCKED đều do hạ tầng (tác tử chấm chết, bộ kiểm quá
600 giây, ca đo giờ đỏ khi máy tải); 3 trong 4 REJECT có ca P179 (sổ giới hạn thiếu dòng) — báo cáo đợt nêu tên lượt 2
của `anh-ui-check-tren-the-ky` và lượt 2 của `va-dieu-phoi-sau-dot-nen` (sổ quyết định của hồ sơ sau ghi «Thêm 13 dòng sổ
giới hạn … để gỡ P179»), lượt thứ ba không gọi tên hàng (nên tổng theo hàng ở bảng CHANGELOG cộng ra 5, tổng của báo cáo là 6); chỉ 1 REJECT do mã của hàng
(`so-gioi-han-co-nguong` lượt 1, ba phát hiện trong hợp đồng). Tức **6/13** lượt mất vì đồ đo.

## Dòng 4–5 — out-token và phút máy của lượt chấm

Nguồn: bảng «vai tro» và dòng `wall:` của `usage-report.md` từng hồ sơ. Vật = baseline + machine + judge + ui · tìm-lỗi =
review + refute · tổng hợp = triage + capture + synthesize.

| Hồ sơ | out-token S4 | vật / tìm-lỗi / tổng hợp % | phút máy theo lượt |
|---|---|---|---|
| `anh-ui-check-tren-the-ky` | 184 313 | 50,7 / 33,5 / 15,7 | 73 · 76 · 69 = 218 |
| `va-dieu-phoi-sau-dot-nen` | 356 808 | 30,0 / 53,6 / 16,4 | 96 · 66 · 70 · 74 = 306 |
| `so-khoa-mot-nguon` | 288 263 | 34,8 / 52,6 / 12,6 | 80 · 81 · 79 = 240 |
| `so-gioi-han-co-nguong` | 228 908 | 49,0 / 37,3 / 13,8 | 73 · 77 · 80 = 230 |
| **Gộp** | **1 058 292** | **39,0 / 46,3 / 14,7** | **994** qua 13 lượt có bản ghi |

`usage-report.md` của `va-dieu-phoi-sau-dot-nen` thiếu lượt 2 (bốn trên năm lượt có bản ghi), nên số của hồ sơ ấy thiếu
một lượt. Hạn mức tuần của tài khoản: 74 % lúc mở đợt → 84 % lúc đóng, có một lần đặt lại giữa đợt (79 % → 35 % lúc 30/11
12:51Z) nên không trừ thẳng được (báo cáo đợt). Chi phí máy ngoài lượt chấm (thi công, làn ghim lại, chờ CI) không nằm
trong bảng; báo cáo đợt đo tay: làn ghim lại 72–83 phút, bộ kiểm toàn kho ở thi công khoảng 90 phút, CI trên PR 12–45 phút,
CI nhánh chính sau gộp 50–90 phút.

## Khoá đã phát hành: k/N kho bật

Nguồn: `node plugins/acceptance-gate/scripts/so-khoa.cjs --kiem --root <bản chép> --json` trên `_acceptance/config.yaml`
của nhánh chính từng kho tiêu thụ trên máy (Inventory `6d641be3`, Quỹ hàng `f7218b5f`, crm `0b32ef574`; N = 3). Chỉ in
trạng thái, không in giá trị. Tên cũ của khoá đổi tên tính là bật (bộ đọc mới đọc được nó).

| Khoá (tên mới của mốc) | kho bật | ghi chú |
|---|---|---|
| `feature_loop.route_out_of_contract` | 3/3 | cả ba viết tên cũ `ngoai_n_tu_dinh_tuyen` |
| `feature_loop.red_on_base` | 2/3 | Inventory, crm — tên cũ `do_san_tren_nen` |
| `feature_loop.merge_on_signoff` | 1/3 | Inventory — tên cũ `gop_theo_loi_ky` |
| `feature_loop.review_skill` | 0/3 | khoá mới |
| `known_limits.ledger` · `.thresholds` · `.due_days` | 0/3 | khoá mới; chỉ kho kit khai |

Cờ vàng tên cũ lệnh kiểm in: Inventory 3, Quỹ hàng 1, crm 2; đỏ 0 ở cả ba.

## Dòng hiệu chuẩn (ADR 0020)

`node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs --root .` (02/12): `ĐẠT đã ký → prod đỏ: 0 / 1`.
