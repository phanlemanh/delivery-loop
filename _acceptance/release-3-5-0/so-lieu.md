# Số liệu của Mốc C — nguồn đếm cho năm dòng số, dòng «khoá đã phát hành» và dòng hiệu chuẩn

Đo 03/12/2026 trên `dc775d65` (đỉnh nhánh chính, gốc vòng). Mỗi bảng ghi lệnh hay tệp sinh ra nó. Số mục CHANGELOG 3.5.0
chép từ tệp này; tệp này không chép lại CHANGELOG.

## Dòng 1 — làm-xong → ký → gộp

Nguồn: `do-dong-1.md` (lệnh `_acceptance/release-3-1-1/do-dong-1.sh <hồ sơ> origin/main`, công cụ của mốc 3.1.1).

| Hồ sơ | làm-xong → ký | ký → gộp | gộp nhánh chính vào nhánh | `do-gop.mjs` của kit |
|---|---|---|---|---|
| `bo-test-im-truoc-ho-so-cua-vong` | 2 g 10 | 0 g 11 | 0 | 12 phút |
| `duong-nen-mot-lan-cho-mot-commit` | 9 g 10 | 0 g 11 | 1 | 12 phút |
| `luot-cham-khong-chay-lai-dieu-da-biet` | 3 g 00 | 0 g 11 | 0 | 11 phút |

Trung vị làm-xong → ký **3 g 00**; ký → gộp **0 g 11**. Ký chưa gộp lúc cắt: **0**.

Bộ đo `do-gop.mjs` của kit (dòng `{"ky_luc":…}` cuối mỗi bảng của `do-dong-1.md`) trả số ở cả ba hồ sơ — mốc 3.4.0 nó rỗng
ở ba trên bốn. Lệch `do-dong-1.sh` một phút ở hai hàng vì làm tròn (`do-dong-1.sh` cắt phần giây, `do-gop.mjs` làm tròn).
Báo cáo đợt `moc-c-0212` (lệnh `dieu-phoi.mjs dem`): ký → gộp 12′ · 12′ · 11′, trung vị 12′, không hàng nào ở `chua_do`;
ghim lại sau chữ ký 0; gộp nhánh chính vào nhánh làm việc 1 (NV2, commit `798cce3d` — khớp cột thứ tư). Đợt mở 02/12
05:35Z, đóng 03/12 08:07Z (báo cáo đợt); trong đó đợt đứng 7 giờ 20 phút đầu vì hạn mức tuần chạm 92 %, và PR #79 không
có lượt CI từ 16:26Z tới 20:51Z 02/12 vì sự cố GitHub Actions.

## Dòng 2 — lượt gọi chủ kho

Nguồn: báo cáo đợt (đếm tay) · lệnh `dieu-phoi.mjs dem` (đếm 8: TC9 1 · NV2 2 · TC7 5).

| Hồ sơ | trong thiết kế | ngoài thiết kế | trần |
|---|---|---|---|
| `bo-test-im-truoc-ho-so-cua-vong` (T2) | 1 | 0 | 3 |
| `duong-nen-mot-lan-cho-mot-commit` (T2) | 2 | 0 | 3 |
| `luot-cham-khong-chay-lai-dieu-da-biet` (T2) | 2 | 3 (sửa danh sách tệp của AC-10) | 3 |

Ba lượt ngoài thiết kế của TC7 cùng một lớp (sổ thợ của báo cáo đợt): AC phạm-vi-tệp viết thành danh sách đóng, nên mỗi tệp
phát sinh thành một lượt gọi chủ kho sửa tiêu chí đã duyệt — hai lượt 03/12 00:05Z–01:41Z (tệp hạt giống, tệp ma trận
XC-05), một lượt 05:54Z (tệp sổ giới hạn `docs/research/known-limits-ledger.tsv` do bước sổ giới hạn sau S4 sinh; sổ quyết
định `d-20261203T070951Z-32` «Thêm vào AC-10»). TC7 vượt trần 2 lượt. Hồ sơ máy thông làn V (`bo-test-im-truoc-ho-so-cua-vong`)
không có lượt Cổng Bằng chứng. Cấp đợt (thẻ khởi tạo, thẻ đóng): báo cáo đợt không tách số lượt riêng.

## Dòng 3 — lượt chấm bị hạ tầng đốt

Nguồn: dòng `round-tally` của `run-log.jsonl` từng hồ sơ (phán quyết) · sổ quyết định và báo cáo đợt (nguyên nhân, đếm tay).

| Hồ sơ | lượt theo sổ chạy |
|---|---|
| `bo-test-im-truoc-ho-so-cua-vong` | PASS (16/16, blocked 0) |
| `duong-nen-mot-lan-cho-mot-commit` | PASS (19/19, blocked 0) |
| `luot-cham-khong-chay-lai-dieu-da-biet` | PASS (18/18, blocked 0) |

Sổ chạy có 3 dòng phán quyết, 3 lượt: 3 PASS, 0 REJECT, 0 BLOCKED. Đếm tay: không lượt nào bị hạ tầng đốt — **0/3**. Hạ tầng
ngoài có chạm đợt (hạn mức tuần, sự cố GitHub Actions, đổi phiên dãy D1 18 phút) nhưng không chạm lượt chấm nào: nó dời lịch
và CI, không đổi phán quyết. Sổ quyết định của TC7 ghi đường nền của vòng có bốn dòng đỏ không đọc thành nền hạ tầng
(`d-20261203T003627Z-19`) — đỏ ở đường nền, không ở lượt chấm.

## Dòng 4–5 — out-token và phút máy của lượt chấm

Nguồn: bảng «vai tro» và dòng `wall:` của `usage-report.md` từng hồ sơ. Vật = baseline + machine + judge + ui · tìm-lỗi =
review + refute · tổng hợp = triage + capture + synthesize.

| Hồ sơ | out-token S4 | vật / tìm-lỗi / tổng hợp % | phút máy theo lượt |
|---|---|---|---|
| `bo-test-im-truoc-ho-so-cua-vong` | 69 467 | 37,4 / 50,8 / 11,8 | 72 |
| `duong-nen-mot-lan-cho-mot-commit` | 95 865 | 39,8 / 44,8 / 15,4 | 74 |
| `luot-cham-khong-chay-lai-dieu-da-biet` | 92 684 | 38,1 / 47,6 / 14,4 | 85 |
| **Gộp** | **258 016** | **38,5 / 47,4 / 14,1** | **231** qua 3 lượt có bản ghi |

Mỗi hồ sơ một lượt, cả ba có bản ghi. Hai hồ sơ không có vai `judge` (`bo-test-im-truoc-ho-so-cua-vong`,
`luot-cham-khong-chay-lai-dieu-da-biet`), một không có vai `refute` (`luot-cham-khong-chay-lai-dieu-da-biet`). Làn máy
chiếm gần trọn đường găng: 4 272 · 4 334 · 5 034 giây trên 4 347 · 4 442 · 5 123 giây `wall`.

TC7 là vòng thêm cơ chế mang sang (khoá `feature_loop.suite_paths`, `feature_loop.suites_after_evals`, trường eval
`carry_inputs`), nhưng lượt chấm của chính nó là lượt 1 chạy trên bản đã cài 3.4.0 (Notes của hợp đồng) — không có gì để
mang sang. `usage-report.md` và `run-log.jsonl` của nó không có số mang sang hay «không chạy lại»; dòng `repin` duy nhất của
cửa sổ (`duong-nen-mot-lan-cho-mot-commit`, 66,6 phút, 19 lệnh) ghi `model_carry: 0`.

Chi phí máy ngoài lượt chấm không nằm trong bảng. Dòng `gio-may` của sổ chạy ba hồ sơ (5,19 · 6,5 · 14,01 giờ máy) KHÔNG
cộng được: cả ba cửa sổ cùng bắt đầu 02/12 05:37:52Z và gom phiên của cả worktree dãy khác — dòng của
`bo-test-im-truoc-ho-so-cua-vong` có phiên của worktree NV2, dòng của NV2 có phiên của worktree TC9. Phần trăm hạn mức
tuần quy đổi: TC9 không quy được (đổi mốc đặt lại), NV2 2,91 %, TC7 5,15 %.

## Khoá đã phát hành: k/N kho bật

Nguồn: `node plugins/acceptance-gate/scripts/so-khoa.cjs --kiem --root <bản chép> --json` (cây `dc775d65`) trên
`_acceptance/config.yaml` của nhánh chính từng kho tiêu thụ trên máy, sau `git fetch` (Inventory `27b5dcc2`, Quỹ hàng
`f7218b5f`, crm `0b32ef57`; N = 3). Chỉ in trạng thái, không in giá trị. Tên cũ của khoá đổi tên tính là bật (bộ đọc mới
đọc được nó).

| Khoá | kho bật | ghi chú |
|---|---|---|
| `feature_loop.route_out_of_contract` | 3/3 | |
| `feature_loop.red_on_base` | 2/3 | Inventory, crm |
| `feature_loop.merge_on_signoff` | 1/3 | Inventory |
| `feature_loop.review_skill` | 0/3 | |
| `known_limits.ledger` · `.thresholds` · `.due_days` | 0/3 | chỉ kho kit khai `ledger` |
| `feature_loop.duong_nen_doc_lai` | 0/3 | khoá mới của cửa sổ (NV2); kho kit bật |
| `feature_loop.suite_paths` | 0/3 | khoá mới của cửa sổ (TC7); kho kit khai `**` cho mọi khoá bộ test |
| `feature_loop.suites_after_evals` | 0/3 | khoá mới của cửa sổ (TC7); kho kit cũng chưa bật |

Trường eval `carry_inputs` (TC7, khai trong `evals.yaml`, không qua sổ khoá): **0** tệp ở cả ba kho — Inventory 0/110,
crm 0/378, Quỹ hàng 0/173 tệp `_acceptance/*/evals.yaml` của nhánh chính (`git grep -l carry_inputs <nhánh> --
'_acceptance/*/evals.yaml'`); kho kit cũng 0.

Cờ vàng tên cũ lệnh kiểm in: Inventory 0, Quỹ hàng 1, crm 2; đỏ 0 ở cả ba. crm có một khoá lạ với sổ khoá
(`risk_tiers.t1_ma_doc` — không có trong sổ khoá ở thẻ `v3.4.0` lẫn ở `dc775d65`, nhánh crm không đổi từ lần đo 3.4.0).

Thẻ kit mỗi kho đang ghim (`"ref": "v…"` trong `.claude/settings.json`, `KIT_TAG` trong `.github/workflows/`): Inventory
`v3.4.0` · `v3.4.0` (từ lần đo 3.4.0 Inventory đã nhận mốc ấy và đổi cả ba tên khoá cũ sang tên mới — cờ vàng 3 → 0) ·
Quỹ hàng `v3.0.0` · `v3.0.0` · crm `v3.3.0` · không có `KIT_TAG` trong workflow.

## Dòng hiệu chuẩn (ADR 0020)

`node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs --root .` (03/12): `ĐẠT đã ký → prod đỏ: 0 / 1`. N không tăng so
mốc 3.4.0 (`0 / 1`), nên theo ADR 0020 dòng vô hiệu cho cửa sổ này — không đọc thành «0 sự cố».
