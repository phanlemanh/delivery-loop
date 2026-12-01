# Sổ giới hạn có ngưỡng — thiết kế (hàng DL5, đợt moc-b-2911)

Hồ sơ: `_acceptance/so-gioi-han-co-nguong/` · ô: `opportunity.md` (Cổng Đáng đã quyết build 30/11) · hạng T2.

## 1. Vấn đề, nói bằng số

Ca P179 (`tests/plugins/run-tests.sh`) đếm mọi dòng «Đề xuất: known-limits» trong `_acceptance/*/review-findings.md` và
đòi `docs/research/known-limits-ledger.tsv` có ít nhất từng ấy hàng. Một lượt chấm sinh mục known-limits mới thì lượt chấm
KẾ, làn ghim lại kế, hay CI của commit chữ ký đỏ ở P179 cho tới khi ai đó chạy tay `node tools/so-gioi-han.mjs --slug <slug>
--write`. Đo trong tám ngày (23/11–30/11): năm vòng vấp — `release-3-1-1` lượt 2, `va-chu-ky-giu-cho-lenh-gop` làn ghim lại
59,7 phút, `doi-soat-ban-giao` hai CI đỏ (một ở commit chữ ký), `bang-chung-cu-theo-dau-vao` lượt 2 REJECT chỉ vì P179
(`d-20261127T011057Z-22`), `va-loi-dot-nen` lượt 2 REJECT. Chính đợt này: `so-khoa-mot-nguon` thêm 13 hàng sổ bằng tay.

Hai lỗ của bản vá hẹp hôm nay (`tools/so-gioi-han.mjs`, móc PostToolUse `--moc`):

1. **Móc chỉ bắt công cụ Write.** Bằng chứng ghi bằng lệnh (node, heredoc, làn máy) không chạm móc, nên sổ không đổi.
2. **So số lượng, không so nội dung** (hạt giống `docs/plans/2026-11-29-hat-giong-so-gioi-han-so-noi-dung.md`): thấy thiếu
   thì thêm hàng cho mục CUỐI danh sách. Lượt chấm 3 của `va-loi-dot-nen` chèn mục mới ở ĐẦU: mười mục, mười hàng, P179
   xanh — mục mới không có hàng, một mục có hai hàng.

Và sổ không có thước nào ngoài «đủ hàng»: 1 244 hàng sống, 571 hàng ở lớp bắt-hết `khac` (máy sinh hàng nào cũng ghi `khac`),
không hàng nào có hạn, không ai biết một giới hạn đã quay lại lần thứ mấy.

## 2. Kết quả mong đợi (từ ô, chủ kho đã ký)

Hồ sơ mẫu có k mục known-limits mới: sau lượt chấm sổ có đủ k hàng mà không ai chạy tay, P179 xanh; xoá một hàng → P179 đỏ
đúng tên hồ sơ (đối chứng); một lớp vượt ngưỡng → thẻ mốc in đúng lớp; hàng quá hạn → hiện ở thẻ Cổng Bằng chứng kế; ghi lại
một giới hạn lần hai → bộ đếm quay lại tăng; hàng cũ của sổ giữ nguyên từng byte.

## 3. Hướng chọn

### 3.1 Một bộ đọc/ghi sổ trong lõi, bật bằng khoá

`plugins/acceptance-gate/scripts/so-gioi-han.cjs` — MỘT nguồn (thư viện + lệnh trong một tệp) cho: đọc sổ (8 cột cũ + 2 cột mới tuỳ chọn), mã mục, ghi hàng
thiếu, đếm theo lớp so ngưỡng, hàng quá hạn, bộ đếm quay lại. Bên dùng:

- Lệnh của chính tệp ấy: `--slug <s> --write` (ghi hàng thiếu), `--kiem` (P179 dùng), `--dem` (in lớp vượt ngưỡng, hàng quá
  hạn, giới hạn quay lại). Tệp nằm ở `scripts/`, không ở `lib/`: `lib/**` là `t3_paths` của kho kit, hàng DL5 khai hạng T2
  trên lộ trình, và không bên đọc nào ngoài thẻ cần nạp nó.
- `tools/so-gioi-han.mjs` của kho kit giữ nguyên tên và móc `--moc` (`.claude/settings.json` không đổi), thân gọi lõi.
- `gate-card.js` — khối «Sổ giới hạn» trên thẻ Cổng Bằng chứng. Thẻ chỉ nạp tệp lệnh khi kho khai `known_limits.ledger`
  (nạp lười): khoá vắng thì đường dựng thẻ không chạm mô-đun — xoá hẳn tệp lệnh cũng cho thẻ đúng từng byte.
- P179 — gọi `so-gioi-han.cjs --kiem` thay cho phép đếm của riêng nó.

Khoá cấu hình (tên tiếng Anh, vào sổ khoá của V2a — `scripts/so-khoa.cjs`):

| Khoá | Làn | Nghĩa | Vắng thì |
|---|---|---|---|
| `known_limits.ledger` | khai-bao | đường tới sổ giới hạn (TSV) | không bước nào đọc hay ghi sổ — hành vi cũ từng byte |
| `known_limits.thresholds` | chinh-sach | đường tới bảng ngưỡng theo lớp (TSV `class`·`max_song`) | thẻ không in lớp vượt ngưỡng; một dòng vàng «chưa khai ngưỡng» |
| `known_limits.due_days` | chinh-sach | số ngày từ lúc ghi hàng tới hạn | hàng mới không có hạn |

Kho kit khai ba khoá bằng cách THÊM dòng vào `_acceptance/config.yaml` (tệp dùng chung, chỉ thêm — LUAT §15).

Vì sao vào lõi chứ không giữ ở `tools/`: thẻ Cổng Bằng chứng là của lõi, và kết quả đã ký đòi thẻ in hàng quá hạn và lớp vượt
ngưỡng. Một bộ đọc ở `tools/` mà thẻ đọc lại là hai bên viết/đọc trôi khỏi nhau — đúng lớp lỗi «thước phải gắn vào vật».
Khoá vắng = hành vi cũ, nên kho tiêu thụ không có sổ không thấy gì đổi (cân mọi kho, §6). Đây là CỘNG — chủ kho phê ở Cổng
Phạm vi của hàng (LUAT §5, ADR 0018).

### 3.2 Mã mục — so nội dung

Mã mục = `tieuDeGoc(title)` (gỡ nhãn lượt `(rN…)`) + `tepGoc(file)` (bỏ số dòng) — ĐÚNG hai hàm của
`lib/out-of-contract.cjs` mà bộ định tuyến Ngoài-n đã dùng (`cungMuc`). Mục known-limits đọc bằng `ooc.parse(text).findings`
lọc `proposal === 'known-limits'`. Không dựng bộ đọc review-findings thứ hai.

Hàng mới mang mã mục ở cột 10 (`item_key`, chuỗi `<tiêu đề gốc> @ <tệp gốc>`, tab đổi thành dấu cách). Ghi hàng: với mỗi
mục known-limits của hồ sơ, có hàng cùng `slug` + `item_key` thì bỏ qua; không có thì thêm. Chạy hai lần không đổi byte.

**Đường đọc-cũ:** hàng không có `item_key` (1 518 hàng hôm nay). Hồ sơ mà mọi hàng của nó đều thiếu `item_key` đi luật SỐ
LƯỢNG như hôm nay (thiếu k − h thì thêm cho các mục chưa có hàng mang khoá — đếm từ cuối như bộ cũ). Hồ sơ có cả hai loại
hàng: mục khớp được theo khoá thì khớp, phần còn lại đếm. Không bắt chuyển đổi hàng loạt.

Mục mà bộ đọc `ooc.parse` không ra (review-findings đời cũ không có mục «Ngoài hợp đồng» nhưng vẫn có dòng «Đề xuất:
known-limits») đi đường đếm: số dòng regex trừ số mục đọc được, giữ đúng nghĩa P179 hôm nay.

### 3.3 Lượt chấm tự ghi

Bước sau lượt chấm của SKILL feature-loop (chỗ `thuoc-vat`, `do-vong`): kho khai `known_limits.ledger` → chạy
`so-gioi-han.cjs --root . --slug <slug> --write`, và sổ vào CÙNG commit gói bằng chứng máy viết (danh sách tệp commit ở
bước PASS và ở bước «Mọi verdict»). Chạy ở mọi verdict (REJECT cũng sinh mục), sau khi `review-findings.md` đã ghi xuống đĩa.
Lỗi → WARN một dòng, không chặn vòng (như `thuoc-vat`).

Móc `--moc` giữ nguyên làm lưới thứ hai cho tệp ghi bằng Write ngoài lượt chấm.

**Sổ ghi sau verdict không làm bằng chứng hoá cũ:** `docs/**` nằm trong `risk_tiers.t1_skip_globs` của kho kit, nên vị từ
«vật đổi sau pin» (`vat-doi-sau-pin.mjs`) không tính sổ — cùng chỗ đứng với `run-log.jsonl`. Bước ghi chạy ở mọi verdict vì
lượt REJECT cũng sinh mục (lượt kế đọc chúng); chạy trước commit gói bằng chứng vì P179 của lượt KẾ và CI của commit ấy đọc sổ.

### 3.4 P179 so theo hồ sơ — chỉ cho hồ sơ thời mới

P179 gọi `node plugins/acceptance-gate/scripts/so-gioi-han.cjs --root <ROOT> --kiem` (ROOT suy từ vị trí script, như mọi
case khác). `--kiem` đọc đường sổ từ khoá `known_limits.ledger`; khoá vắng → thoát 2 «kho không khai known_limits.ledger —
không kiểm được sổ», không bao giờ xanh im. Ba vế:

1. **Hồ sơ thời mới** (có ≥ 1 hàng mang `item_key`): mỗi mục known-limits phải có hàng cùng `slug` + `item_key`. Đỏ in
   `P179: <slug> thiếu hàng sổ cho mục «<tiêu đề gốc>»`.
2. **Hồ sơ thời cũ** (mọi hàng thiếu `item_key`, hoặc không có hàng nào): giữ quan hệ TỔNG của P179 hôm nay — số hàng sổ ≥
   số dòng «Đề xuất: known-limits» của mọi hồ sơ thời cũ. Đo 01/12: so theo từng hồ sơ thì 60 hồ sơ thời cũ thiếu hàng (hàng
   của chúng không khớp cột slug, được hồ sơ khác dư bù) — luật chặt áp cho chúng là đỏ ngay ngày đầu, nên không áp. Đỏ in
   `P179: quan hệ tổng vỡ — sổ <n> hàng < <m> mục (hồ sơ thời cũ)`. Hồ sơ thời cũ chạy `--write` thì nhận hàng mang khoá và
   chuyển sang thời mới (đếm theo hồ sơ như bộ sinh cũ cho phần không khớp được).
3. Ba bất biến cũ (enum `status`, `chet` cần `closed_by`, `trung` cần `dup_of` trỏ id có thật) chuyển vào `--kiem` cùng
   thông điệp.

`--kiem` in dòng tổng kết `P179: <a> hồ sơ theo mã · <b> hồ sơ theo tổng · <n> hàng` — số 0 ở cả hai vế là phép đo rỗng, đỏ.

### 3.5 Hạn

Cột 9 `due` (YYYY-MM-DD). Hàng mới: `due = ngày ghi + known_limits.due_days`; khoá vắng thì ô rỗng. Hàng quá hạn = `status:
song` ∧ `due` có ∧ `due` < ngày hôm nay (giờ máy, UTC). Hàng `chet`/`trung` không bao giờ quá hạn; hàng không có `due` không
bao giờ quá hạn (1 518 hàng cũ). Thẻ Cổng Bằng chứng của hồ sơ CHƯA ký in khối «Sổ giới hạn» (hồ sơ đã ký giữ thẻ như cũ —
cùng luật với khối «Thẻ không đọc được»; bản ghi mốc định tuyến LM20 không đổi): số hàng quá hạn + tối đa năm hàng
cũ nhất (id · lớp · ngày hạn · ghi chú cắt 80 ký tự). Không quá hạn hàng nào thì khối không có dòng hạn.

### 3.6 Ngưỡng theo lớp

Bảng ngưỡng: TSV hai cột `class`·`max_song`, ở `docs/research/known-limits-thresholds.tsv` của kho kit. Lớp vượt ngưỡng = số
hàng `song` của lớp > `max_song`. Lớp không có dòng ngưỡng thì không đo (không phải «vượt»). Thẻ Cổng Bằng chứng in mỗi lớp
vượt một dòng `<lớp>: <số sống> / <ngưỡng>`. Thẻ của hồ sơ mốc phát hành là một thẻ Cổng Bằng chứng, nên «thẻ mốc in đúng
lớp» là cùng một khối — không có thẻ thứ hai, không neo vào tên hồ sơ `release-*` (luật «neo vào khuôn kit, không vào từ
vựng một kho»).

### 3.7 Bộ đếm quay lại

Ghi một mục mà `item_key` của nó đã có hàng ở hồ sơ KHÁC (hay ở cùng hồ sơ nhưng mọi hàng ấy đã `chet`) → hàng mới vẫn ghi
`status: song` — giới hạn đang sống lại, nên nó vào khối quá hạn và số đếm ngưỡng của lớp như mọi hàng sống. Bộ đếm quay lại
của một mã mục = số hàng mang mã ấy trừ một (thứ tự ghi trong sổ). `--dem` in mọi mã quay lại ≥ 1 lần (mã · số lần · id hàng
đầu); thẻ in tổng số mã quay lại và mã quay lại nhiều nhất. Cùng hồ sơ, hàng còn `song`, mục mang sang ở lượt sau (nhãn
`(rN)`) → không ghi hàng mới (cùng khoá), không phải quay lại. Không dùng `trung`: hàng `trung` không bao giờ quá hạn và không
vào số ngưỡng, nên đúng giới hạn đã đóng rồi quay lại sẽ biến khỏi thẻ (phản biện context sạch, P0).

### 3.8 Đổi cấu trúc sổ — ngoại lệ có tên (LUAT §7)

Dòng đầu (header) của sổ thêm hai tên cột `due`, `item_key`. Đây là dòng DUY NHẤT của sổ bị sửa; mọi hàng dữ liệu cũ giữ từng
byte (ca kiểm so với blob của sổ ở base). Hàng cũ vẫn 8 cột — bộ đọc nhận 8 hoặc 10. Bên đọc khác của sổ (P177 — cột
`class`/`status`; ca `tcg-so-gioi-han`; `tcg-mutants`) đọc theo chỉ số cột 0–7, không đổi.

## 4. Không làm

- Không xếp lại lớp cho 571 hàng `khac` hay điền hạn cho hàng cũ — sổ chỉ thêm dòng; xếp lại là việc người (hàng mới vẫn
  `khac`, ngưỡng của `khac` làm việc đó hiện ra).
- Không ghi hàng ở bước định tuyến máy (`dinh-tuyen-may.cjs`) hay bước ký (`signoff.md`): hàng sinh từ ĐỀ XUẤT ở lượt chấm,
  đúng thứ P179 đếm; định tuyến và ký không đổi số mục.
- Không đổi khuôn `review-findings.md` hay khuôn mục OOC.
- Không đẩy sổ giới hạn thành vật của kho tiêu thụ (không thêm vào khuôn init) — khoá vắng là mặc định.

## 5. Bảng dự báo năm dòng (luật c)

| Dòng | Dự báo | Vì sao |
|---|---|---|
| làm-xong→gộp | ↓ | bớt lượt chấm/ghim lại/CI đỏ vì P179 (năm vòng/tám ngày) |
| gọi người/vòng | = | không thêm cổng; khối thẻ là thông tin |
| vòng bị hạ tầng đốt lượt | ↓ | P179 thôi đỏ ở lượt kế |
| token/vòng | = | bước máy nhỏ, không gọi model |
| phút máy/lượt | ↓ nhẹ | bớt một lượt chấm hay làn ghim lại khi vấp |

Điều kiện tin cậy: đường verdict không đổi thành phần.

## 6. Cân trên mọi kho

Kho không có sự cố này (không khai `known_limits.*`): thẻ dựng ra đúng từng byte như trước, bước sau lượt chấm im, `so-khoa
--kiem` xanh — được: không gì; mất: không gì. Kho muốn dùng: khai `known_limits.ledger` (+ hai khoá tuỳ chọn) rồi tự có hàng
sổ theo mã mục, hạn, ngưỡng. Hành vi cũ ai đang dựa: chỉ kho kit (P179 và móc); cả hai giữ tên và nghĩa, chặt hơn.
