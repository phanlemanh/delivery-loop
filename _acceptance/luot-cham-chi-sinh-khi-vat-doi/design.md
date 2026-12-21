# Thiết kế — lượt chấm chỉ sinh khi vật đổi

Ô: `opportunity.md` (Gốc: hồ sơ 18d ở `onehub-inventory`). Bảng hình dạng đã đóng · còn hở: `bang-hinh-dang.md` — căn cứ
của phạm vi. Số đo năm kho (chỉ đọc, 21/12): lệnh `do_luot_cham.py` chạy trên bản clone ở máy chủ kho; số chép vào §2.

## 1. Bất biến

**Một lượt chấm mới chỉ sinh ra khi vật đổi, hoặc khi lượt trước còn mục trong hợp đồng phải sửa.** Mọi đỏ khác — eval đỏ
mà sau đó chỉ thước hay hồ sơ đổi, eval chập chờn, mốc mang sang khai sai — máy tự xử trong cùng lượt và ghi nhãn, không
đếm vào trần ba lượt, không sinh thẻ «Lối ra».

Bất biến đặt ở MỘT chỗ: khối quyết số lượt của `plugins/feature-loop/scripts/s4-args.mjs` (khối `THU-LAI-CUNG-ROUND` đã có
hai nhánh «cùng lượt»: BLOCKED hạ tầng, cây đổi trong lượt). Vòng này thêm nhánh thứ ba và sửa bốn chỗ làm nhánh ấy chạy
được mà không mang xanh giả.

## 2. Số đo làm căn cứ

| Đo (cặp lượt kế tiếp có sha) | crm | Inventory | quỹ hàng | kit |
|---|---|---|---|---|
| Lượt chấm (round, sha) | 871 | 626 | 361 | 732 |
| Cặp lượt kiểm được · vật KHÔNG đổi ngoài `_acceptance/` | 96/485 (19,8 %) | 93/415 (22,4 %) | 29/187 (15,5 %) | 38/396 (9,6 %) |
| Eval đỏ→xanh mà vật lẫn thước không đổi (chỉ tệp sổ/hồ sơ đổi) | 10 | 23 | 6 | 5 |
| Eval xanh→đỏ mà diff không chạm `paths`, do thước hồ sơ đổi | 1 | 4 | 0 | 4 |
| … do mã ngoài `paths` đổi (`paths` khai hẹp) | 6 | 0 | 0 | 0 |
| Mục `paths` là thư mục trần (không khớp tệp nào) | 5 | 4 | 1 | 25 |
| Kho khai `carry_inputs` | 0 | 0 | 0 | 0 |

Ca neo 18d (`nhan-can-va-doi-nguoi-giu`, worktree chỉ đọc): 9 lần chấm, round 1→8, **0 eval mang sang ở mọi lượt**; bốn
trong tám bước chuyển có vật không đổi (r3→r4, r5→r5b, r6→r7, r7→r8).

## 3. Phạm vi — năm mảnh, mỗi mảnh một AC trở lên

| Mảnh | Hình dạng đóng | TRỪ/CỘNG | Nguyên tố · người hưởng |
|---|---|---|---|
| M1 Mốc mang sang do máy tính (AC-1, AC-2) | H1, H3 | TRỪ — bỏ một lời khai của tác tử; nhánh đọc cũ giữ cờ | 2 bằng chứng không tự dối · phiên Claude Code (không phải đoán sha) và chủ kho (lượt ngắn hơn) |
| M2 Mốc so lấy `origin/<nhánh>` trước ref cục bộ (AC-3) | H2 | TRỪ — sửa lỗi | 2 · mọi kho có ref cục bộ cũ (PR 164: vùng vật 280 tệp) |
| M3 Hai lỗ của mang sang theo `paths` (AC-4, AC-5) | phần hở của dòng 8, 9 bảng đóng | TRỪ — sửa lỗi xanh giả | 2 · chủ kho (không ký trên xanh mang sang sai) |
| M4 Vật không đổi → cùng lượt, một lần (AC-6, AC-7) | H6, phần lớn H4 | **CỘNG** — đổi nghĩa trần lượt cho mọi kho | 3 khoảnh khắc quyết thật · chủ kho (thẻ «Lối ra» chỉ khi vật đã đổi mà vẫn đỏ) |
| M5 Sổ khoá xếp làn theo giá (AC-8, AC-9) | H7, H8 | **CỘNG** — đổi làn | 3 · chủ kho ở vòng nâng kit: biết khoá nào tốn tiền / khó đảo trước khi bật |
| Răng thay lời (AC-10) | — | TRỪ — gỡ lời dặn | 2 · phiên thợ của đợt |

### M1 — mốc mang sang do máy tính
- Một hàm mới `lanChamDungDuoc(lines)` trong `carry-plan.mjs` chọn «lần chấm gần nhất dùng được»: dòng `round-tally` có dòng
  eval cùng `(round, ts)`, KHÔNG có dòng `cay-doi` cùng `luot_ts`, KHÔNG có dòng `thuoc-lech` cùng lượt ghi sau nó. Hai bên
  cùng gọi hàm này: `nguonLanCham` (nguồn mang sang — hạt giống `2026-12-21-hat-giong-carry-bo-lan-cham-cay-doi.md`, chủ kho
  chọn «mở hợp đồng mới» cho Ngoài-1/3/8 PR 164) và mốc tự tính của `s4-args`. Một bộ chọn, không hai luật trôi khỏi nhau.
- Mốc tự tính = sha của lần ấy, hoặc sha của dòng `kind: repin` mới hơn nếu có (ghim lại đẩy `verified_commit` lên mà không
  ghi `round-tally`). Áp cho MỌI lần sinh args có sổ: lượt ≥ 2 và lần thử lại cùng lượt, kể cả ở lượt 1. In một dòng
  `mốc mang sang <sha12> — tự tính từ run-log (lượt <n>)`.
- Có khai `--carry-anchor`: lời khai là hậu duệ của mốc máy tính và tổ tiên của HEAD (vd `verified_commit` sau ghim lại) →
  dùng lời khai, không cảnh báo; khác thế → dùng mốc máy tính và in `--carry-anchor <khai> khác mốc máy tính <tính> — dùng mốc
  máy tính` (ca 18d: tác tử giữ mốc lượt 4 suốt lượt 6–8). Muốn chạy lại hết: `--no-carry` (giữ nguyên).
- Ghi chú đúng sự thật: mốc chỉ quyết tập tệp đổi (`deltaFiles`); nguồn mang sang và phép xét tệp đổi từ sha nguồn (PR 164)
  đã giới hạn xanh giả. Mốc cũ làm mang sang ÍT hơn — đúng hình 18d (0 eval mang sang).
- Sổ không có dòng nào mang sha (sổ đời cũ): chạy lại hết, in `sổ không có sha — chạy lại mọi eval`. Không chết.
- Dòng «thử lại CÙNG round» in sha đủ 40 ký tự thay vì 7 (Ngoài-6/11 PR 164).

### M2 — mốc so
`s4-args` thử `origin/<tên>` trước tên cục bộ, cả ở nhánh remote khai lẫn vòng dò tên quen; nhãn nguồn in đúng
(`remote` / `cuc-bo`). Không có `origin/<tên>` thì dùng ref cục bộ như cũ.

### M3 — ba lỗ của mang sang
Tự động hoá mốc (M1) làm mang sang xảy ra ở MỌI lượt ≥ 2, nên ba lỗ đang ngủ thành lỗ thật — phải vá trước:
- **Thư mục trần.** Mục `paths` không có ký tự glob mà là thư mục có thật (`tests/design-eval`) không khớp tệp nào theo
  `globToRe` của `carry-plan.mjs` → eval mang sang dù tệp trong thư mục đổi. Lưới ghim lại đã đọc đúng nhờ
  `phanLoaiMucPaths` của `lib/evidence-core.cjs` (đọc thư mục trần thành `<dir>/**`); `carry-plan` gọi chính hàm ấy (không
  viết bộ đọc thứ ba) và in một dòng vàng nêu eval và mục (luật 26/09: bộ đọc khoan dung + cờ vàng).
- **Thước của hồ sơ ngoài `paths`.** Vân tay định nghĩa (`DINH-NGHIA-DOI`) chỉ gồm khối eval và chữ tiêu chí. Tệp lớp
  `thuoc` của `scripts/lib/phan-loai.mjs` dưới `_acceptance/<slug>/` (script, `rang/**`, `evals.yaml`) đổi thì eval có `cmd`
  trỏ vào `_acceptance/<slug>/` không mang sang; lý do nêu tệp. Tệp lớp `ho-so` (`luat-cham.json` — `luat-san-pham.cjs`
  ghi lại mỗi lượt —, báo cáo, sổ) KHÔNG chặn mang sang.
- **Lệnh đã giải đổi.** Eval `cmd: config:<khoá>` mà lệnh đã giải hôm nay khác `cmd` ở dòng nguồn → không mang sang, lý do
  `lệnh đã đổi`.
- Giới hạn khai: `pathsKhaiRes`/`coverageFiles` của `s4-args` cũng đọc thư mục trần như glob — không đổi ở vòng này (chỉ ảnh
  hưởng cờ độ phủ, không ảnh hưởng mang sang).

### M4 — vật không đổi thì cùng lượt
Nhánh thứ ba của `THU-LAI-CUNG-ROUND`: lượt trước REJECT, không có finding trong hợp đồng mức nặng, và **không tệp nào lớp
`vat` của `scripts/lib/phan-loai.mjs`** (một nguồn phân lớp với `thuoc-vat.mjs`) đổi giữa sha của lần chấm ấy và HEAD →
`round = base`, in `vật không đổi từ lượt <n> — chấm lại CÙNG lượt, không đếm vào trần`. Một lần mỗi lượt: lượt đã có
≥ 2 dòng `round-tally` REJECT thì lượt kế như cũ và in `lượt <n> đã chấm lại một lần khi vật không đổi`. Lần chấm lại mang
sang mọi eval đã xanh (mốc M1) — chỉ eval chưa xanh chạy.

Chủ ý phân lớp (đọc bằng `phanLoai`, không bằng vị từ Staleness guard): `tests/**` là VẬT — kho đặt thước cùng nhà với vật
(như kho kit) sửa test thì vẫn là lượt mới; `_acceptance/config.yaml`, `evals.yaml`, `rang/**`, script trong hồ sơ là THƯỚC
— được một lần chấm lại. Giới hạn khai: kho viết thước trong `rang/` (khe H13) hưởng nhiều hơn kho viết thước trong `tests/`.

**Thẻ «Lối ra».** Hôm nay SKILL dừng và trình thẻ ngay ở lượt 3 REJECT, trước khi biết bước sửa có chạm vật không. Vòng này
đổi bước ấy (khối `TRAN-LUOT-LOI-RA` của SKILL): REJECT chạm trần mà nguyên nhân sửa được không chạm vật → máy sửa, commit,
sinh args; `s4-args` ra «CÙNG lượt» → chấm lại, không trình thẻ; ra lượt mới → trình thẻ như cũ. Phần «sửa có chạm vật
không» là phán đoán của phiên — răng chỉ là `s4-args` từ chối đánh cùng lượt khi vật đổi; giới hạn khai.

Khoá tắt `feature_loop.cung_luot_khi_vat_khong_doi: false` trả về hành vi cũ (làn `may-bat` theo luật M5: không tốn tiền,
đảo bằng một dòng).

### M5 — sổ khoá: các khoá của lớp này BẬT MẶC ĐỊNH (chủ kho lật ở Cổng Phạm vi, 21/12)
Chủ kho: «Tôi muốn khóa bật mặc định như lý do có vòng này», rồi làm rõ «ý tôi là các khóa lúc ban đầu quyết làm vòng này».
Đó là các mảnh của lớp «lượt chấm không do vật» đang theo lựa chọn ở bảng hình dạng §1 (H7: mảnh bật theo lựa chọn không
kho nào bật — đo 21/12 bốn kho quỹ hàng, floorplan, policy-graph-hub, design-assembly chưa khai khoá nào).

- **Năm khoá bật mặc định** (làn `may-bat`, nghĩa mới: kho không khai thì bật):
  `feature_loop.repin_retry` (1, dòng 5) · `feature_loop.red_on_base` (true, dòng 6) · `risk_tiers.stale_scope` (paths,
  dòng 7) · `feature_loop.suites_after_evals` (true, dòng 9) · `feature_loop.cung_luot_khi_vat_khong_doi` (true, M4).
  Hai khoá `red_on_base` và `stale_scope` đọc ở `lib/do-san-tren-nen.cjs`, `lib/evidence-core.cjs` và `pre-merge-check.sh`
  → vòng ở hạng T3 (AC-11).
- **Mảnh của lớp KHÔNG bật mặc định được** — giá trị là thứ riêng của từng kho, kit không có giá trị chung:
  `feature_loop.suite_paths` (glob của từng bộ test), `feature_loop.suites_from_ci` (mẫu tên job CI),
  `feature_loop.model_carry_cmd` (lệnh in dấu vân tay model), `carry_inputs` (khai theo từng eval — Hỏi-3: không làm mặc
  định). Chúng giữ làn khai báo; lệnh `--nang` nhắc tên chúng.
- **Một hàm đọc chung** `docKhoa(configText, khoa)` trong `so-khoa.cjs`: kho khai khoá → giá trị kho khai; kho không khai
  và khoá ở làn `may-bat` → `gia_tri_bat` của sổ khoá; còn lại → vắng như cũ. Bộ đọc ở `scripts/` gọi hàm này; bộ đọc ở
  `lib/` giữ bản giá trị mặc định của riêng nó, một ca so hai nguồn (AC-11). Tắt: khai `false`, `0` hoặc `all`/`full`.
- **Ba trường mới mỗi dòng `SO_KHOA`:** `gia_tri_bat`, `ton_tien`, `kho_dao`. Luật `--kiem`: `kho_dao` ⇒ làn
  `nguoi-quyet`; `may-bat` ⇒ có `gia_tri_bat` và `kho_dao` false. `gap_probe` (tốn token mỗi lượt) sang `nguoi-quyet`.
  `review_skill` giữ `khai-bao` (giá trị là đường riêng của kho).
- **Khoá tiết kiệm ngoài lớp KHÔNG bật mặc định:** `duong_nen_doc_lai`, `repin_parallel_suites`, `route_out_of_contract`
  giữ như cũ — hai khoá sau rời `may-bat` về `chinh-sach` vì `may-bat` nay nghĩa là bật mặc định; hành vi kho không đổi
  (trước đây chỉ `--bat-san` ghi chúng). `lo_trinh.chan` cũng về `chinh-sach` (bật sẵn sẽ chặn 53/110 hồ sơ mới ở Inventory).
- **Lệnh `--nang`** (cho vòng nâng kit): in mọi khoá làn `nguoi-quyet` và `chinh-sach` kho chưa khai, mỗi dòng «khoá · lợi ·
  đánh đổi · cách đảo · khuyến nghị»; một dòng «đang bật mặc định» cho mỗi khoá `may-bat` kho chưa khai, kèm cách tắt; và
  một dòng nhắc mỗi mảnh khai báo của lớp kho chưa khai. `--nang --bat <khoá,…> --write` ghi `gia_tri_bat` qua
  `config-patch.mjs`; khoá `tep` khác `_acceptance/config.yaml` chỉ in chỗ sửa tay.

Bảng làn trước → sau (chỉ dòng đổi):

| Khoá | Trước | Sau | Vì sao |
|---|---|---|---|
| `repin_retry` | khai-bao | may-bat (1) | lớp này, dòng 5 |
| `red_on_base` | chinh-sach | may-bat (true) | lớp này, dòng 6 — T3 |
| `risk_tiers.stale_scope` | chinh-sach | may-bat (paths) | lớp này, dòng 7 — T3 |
| `suites_after_evals` | chinh-sach | may-bat (true) | lớp này, dòng 9 |
| `cung_luot_khi_vat_khong_doi` (mới) | — | may-bat (true) | M4 |
| `repin_parallel_suites`, `route_out_of_contract` | may-bat (chỉ `--bat-san` ghi) | chinh-sach | ngoài lớp; giữ hành vi cũ |
| `lo_trinh.chan` | may-bat | chinh-sach | bật sẵn chặn 48 % hồ sơ mới |
| `gap_probe` | chinh-sach | nguoi-quyet | tốn token mỗi lượt |
| `gop_khong_chay_lai_ci`, `gop_tha_o_do_san` | chinh-sach | nguoi-quyet | khó đảo |

Đo 21/12 — kho đã khai các khoá này: crm (`repin_retry: 1`, `repin_parallel_suites: true`, `do_san_tren_nen: true`,
`stale_scope: paths`), Inventory (`repin_retry: 1`, `suites_after_evals: true`, `repin_scope: diff`, `red_on_base: true`,
`stale_scope: paths`, `route_out_of_contract: true`), kit (`duong_nen_doc_lai: true`); bốn kho còn lại không khai khoá nào.

## 4. Mặc định hay theo lựa chọn — luật 26/09, bằng số

| Mảnh | Chọn | Kho không có sự cố được gì / mất gì | Ai đang dựa hành vi cũ | Rủi ro xảy ra thì xử thế nào, tốn gì |
|---|---|---|---|---|
| M1 mốc tự tính | mặc định | Được: lượt ≥ 2 mang eval xanh sang mà không phải khai (18d: 0 → mang sang ở mọi lượt có mốc đúng). Mất: không gì — trước đây thiếu cờ là chết | Phiên khai `--carry-anchor` cũ: vẫn chạy, chỉ thêm dòng cảnh báo khi lệch | Mốc máy tính sai (sổ hỏng) → mang sang ít hơn, không nhiều hơn: M3 + phép xét tệp đổi từ sha gốc (PR 164) chặn xanh giả. Đảo: `--no-carry`, 0 phút |
| M2 origin trước | mặc định | Được: vùng vật đúng khi `main` cục bộ cũ. Mất: kho không fetch → `origin/main` cũ hơn cục bộ; vùng vật rộng hơn, không hẹp hơn | Không ai — nhãn cũ in «remote» kể cả khi cục bộ thắng | Vùng vật rộng hơn → làn tìm lỗi soi thêm tệp; vài phút token. Đảo: `--diff-base` |
| M3 hai lỗ | mặc định | Được: không xanh giả (thước: Inv 4, kit 4, crm 1 ca; thư mục trần: 35 mục ở 4 kho). Mất: chạy lại thêm eval khi thước hồ sơ đổi | Không ai dựa xanh giả | Chạy lại thừa: thêm phút của eval hồ sơ, không gọi người |
| M4 cùng lượt | mặc định, khoá tắt | Được: 10–22 % cặp lượt không còn đếm trần; Lối ra chỉ khi vật đổi mà vẫn đỏ. Mất: số «lượt» của `loop-health` nhỏ đi — so mốc cũ phải ghi chú | Thước đo vòng (`loop-health`) đếm lượt: số mới nhỏ hơn, đúng nghĩa hơn | Một lần chấm lại thêm mỗi lượt (chỉ eval chưa xanh + tổng hợp): ~5–15 phút máy, 0 lượt người. Đảo: khoá tắt, một dòng |
| M5 bật mặc định | mặc định (chủ kho lật 21/12) | Được: bốn kho chưa khai nhận ngay năm mảnh của lớp. Mất: lượt xanh dài thêm nhánh eval (`suites_after_evals`); một đỏ thật trùng chỗ đỏ cũ có thể bị đọc là đỏ sẵn (`red_on_base`); eval khai `paths` thiếu thì một thay đổi lọt lưới hoá cũ (`stale_scope`) | crm, Inventory đã khai — giữ nguyên giá trị kho khai | Khai `false`/`0` một dòng; `--nang` in rõ khoá nào đang bật mặc định |
| Chạy lại eval đỏ trong workflow (đề bài mục 2) | **không dựng** | Khe C đo 3,5–5,7 % và đã giảm sau luật «thử trước s4» của kho (18 → 3); M4 phủ ca chập chờn khi vật không đổi bằng một lần chấm lại | — | Ca chập chờn khi vật CÓ đổi vẫn tốn một lượt: hạt giống, ngưỡng ở Out of scope |
| Băm `paths` mặc định (đề bài mục 4) | **không dựng** | 0/5 kho khai `carry_inputs`; `paths` làm đầu vào băm mở toang ở 35 mục thư mục trần và bỏ lỡ thước hồ sơ; M3 vá đúng hai lỗ ấy trên đường mang sang đang chạy | — | Hạt giống, ngưỡng ở Out of scope |

## 5. Dự báo năm dòng số (luật chiều rộng (c))

| Dòng | Dự báo | Vì sao |
|---|---|---|
| 1 làm-xong→ký / ký→gộp | ↓ / = | Ít lượt hơn (M4), lượt ngắn hơn (M1); ký→gộp không chạm |
| 2 lượt gọi người/vòng | ↓ (vòng này: trần T3 = 4, Gate 1.5 vì AC-11) | Kho nhận các mảnh của lớp không cần một vòng bật riêng; thẻ «Lối ra» chỉ khi bước sửa chạm vật (chuỗi 18d dựng lại, đếm tay theo định nghĩa của AC-7: 4 → 2; AC-7 đo) |
| 3 vòng bị hạ tầng kit đốt lượt | ↓ | Đỏ không do vật không thành lượt |
| 4 token máy/vòng | ↓ | Eval xanh mang sang; lần chấm lại chỉ chạy eval chưa xanh |
| 5 phút máy/lượt chấm | ↓ | như dòng 4 |

Điều kiện tin cậy: đường verdict (finder → refute trong hợp đồng → REJECT) không đổi thành phần — vòng không chạm
`acceptance-verify.js`; AC-11 đổi mặc định của lưới trước-gộp, đo cả hai chiều (mặc định bật · khai `full`/`false` như cũ). Số lượt chấm sai giữa hai mốc: chưa tăng — M3 chặn hai đường xanh giả mà M1 sẽ mở rộng.

## 6. Còn hở sau vòng này (ngưỡng đang đếm)
- H4 phần vật CÓ đổi: eval chập chờn khi vật có đổi vẫn tốn một lượt. Ngưỡng: ≥ 2 vòng trong một tuần chạm trần với lượt
  đỏ chỉ vì eval ngoài vùng vật mà chạy riêng xanh (hạt giống 17/10).
- `paths` khai hẹp (crm 6 ca xanh→đỏ do mã ngoài `paths`): mang sang giữ xanh cũ. Ngưỡng: ≥ 1 lượt PASS có eval mang sang
  mà lần chạy thật kế tiếp đỏ với diff chỉ ngoài `paths`.
- H9–H13, H14–H16 của bảng hình dạng: giữ ngưỡng của hạt giống nguồn.
- Lớp F (đạt rồi sửa ngoài hợp đồng): bất biến này không đóng được vì vật có đổi. Ngưỡng hạt giống 18d: ≥ 5 lượt lớp F.
