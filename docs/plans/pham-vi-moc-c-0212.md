# Bản phạm vi — đợt Điều phối – Thợ «tới Mốc C» (đợt `moc-c-0212`)

Chủ kho gõ «Chuẩn bị Mốc C» ngày 02/12/2026 ở phiên điều phối, sau khi Mốc B phát hành bản 3.4.0 (PR #76, thẻ `v3.4.0`).
Thứ tự đã đặt từ 01/12 ở phiên giữ đợt («Đưa thứ tự này vào lộ trình», rồi «TC7 trước, DL3 sau»): TC9 → TC7, NV2 song song
ở dãy thứ hai; TC8 và TC10 mở sau khi mốc cắt và cài lại ở máy làm kit. Đầu vào: mục mốc «Mốc C» và ba hàng TC9, TC7, NV2 của
`docs/plans/lo-trinh-kit.json`; hạt giống `docs/plans/2026-11-30-hat-giong-s4-xac-nhan-khong-kham-pha.md` (hướng ② và mục 9)
và `docs/plans/2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md`.

Bản này chỉ đo và soạn. Đợt CHƯA mở, chưa ô Cổng Đáng nào được tạo, chưa dòng mã nào của hàng được viết. Mọi chữ quyết —
`build` cho từng hàng, quyền tự gộp, mở đợt — là của chủ kho ở thẻ khởi tạo.

Mỗi mã dưới đây đã đo lại trên `main` ở `a31a44a7` (thẻ `v3.4.0`): còn đúng, và có một hồ sơ `_acceptance/` thật làm neo.

<!-- <<<PHAM-VI-MA -->
```
dot: moc-c-0212
dang: lan-va
nguon: hạt giống docs/plans/2026-11-30-hat-giong-s4-xac-nhan-khong-kham-pha.md hướng ② và mục 9 (B2 · B3 · B4) · thứ tự chủ kho đặt 01/12 ở mục mốc «Mốc C» của docs/plans/lo-trinh-kit.json

- `B3` — bộ test mà lượt chấm chạy đổi kết quả khi chỉ hồ sơ của vòng đang chấm đổi: bài kiểm quét mọi hồ sơ thật của kho, nên bằng chứng lượt trước vào cây là đổi đầu vào của lượt sau
- `H2a` — lượt chấm sau một lần sửa không chạm vật vẫn chạy trọn bộ test: chưa khoá nào của bộ test khai tệp nó phụ thuộc, nên không khoá nào được mang sang
- `H2b` — lượt có lệnh eval đỏ vẫn chạy trọn bộ test trước khi trả REJECT
- `H2c` — phép đo có đầu vào đóng cứng chạy lại ở mọi lượt dù đầu vào không đổi
- `B4a` — đường nền chạy lại trọn bộ test cho từng vòng, từng dãy, dù commit gốc và cấu hình bộ test giống hệt lần vừa chạy
- `B4b` — thẻ Cổng Phạm vi chờ đường nền xong mới trình, dù hồ sơ đã đủ để hỏi
```
<!-- PHAM-VI-MA>>> -->

## Đo lại trên `main` hôm nay (`a31a44a7`, thẻ `v3.4.0`)

| Mã | Hàng | Còn đúng? | Chỗ trong mã |
|---|---|---|---|
| `B3` | TC9 | còn, hẹp hơn lúc ghi | Phần P179 đã khép ở DL5 (lượt chấm tự ghi hàng sổ, sổ nằm trong `t1_skip_globs`). Phần còn: ba ca mà sổ quyết định của hồ sơ neo gọi tên đều quét hồ sơ thật của kho — JR11b `tests/scripts/core-untouched.test.mjs:74` (qua `assertCorpus` của `tests/scripts/mirror-sync-grandfather.mjs`), L05 `tests/scripts/lan-status-not-run.test.mjs`, HK-AC7 `tests/scripts/hskt.test.mjs:376`. Lệnh bộ test không nhận tên hồ sơ đang chấm: `plugins/feature-loop/scripts/s4-args.mjs:255–257` chỉ giải khoá thành chuỗi lệnh. Cả 11 khoá của `feature_loop.suite_keys` chạy ở mọi lượt, chưa khoá nào «chỉ trước khi gộp» |
| `H2a` | TC7 | còn | Đầu tệp `plugins/feature-loop/scripts/carry-plan.mjs`: «Suite commands KHÔNG thuộc phạm vi file này — SKILL luôn bắt chạy lại suite». `s4-args.mjs:255–257` đọc `feature_loop.suite_keys` thành danh sách lệnh phẳng, không khoá nào mang `paths`. `plugins/feature-loop/workflows/acceptance-verify.js:813` đưa mọi lệnh bộ test vào lượt |
| `H2b` | TC7 | còn | `acceptance-verify.js:1372`: nhánh lệnh eval và chuỗi lệnh bộ test chạy đồng thời, nên một lệnh eval đỏ không dừng được bộ test |
| `H2c` | TC7 | còn | `inputs` chỉ có ở eval phán xét (`s4-args.mjs:174`, mang phán quyết sang theo băm đầu vào). Eval máy chưa có khoá khai đầu vào: `carry-plan.mjs` chỉ mang sang theo `paths` so với tệp lần sửa chạm |
| `B4a` | NV2 | còn | `plugins/feature-loop/scripts/duong-nen.mjs` ghi `_acceptance/<slug>/duong-nen.md` cho từng hồ sơ và không tra kết quả theo commit gốc (cờ `--cache-root` là thư mục gói đã cài, không phải kho kết quả). Gói điều phối coi `duong-nen` là một khoá nặng riêng (`plugins/dispatch/scripts/lich.mjs:5`, `phan-loai-s4.mjs:8`): dãy thứ hai xếp hàng rồi chạy lại trọn bộ test |
| `B4b` | NV2 | còn | `plugins/acceptance-gate/scripts/gate-card.js:896` đọc `duong-nen.md`; tệp vắng thì khối «Nền hạ tầng» không dựng (`:964`), không có trạng thái «đang đo». Bước 0 của S1 trong `plugins/feature-loop/skills/feature-loop/SKILL.md` không nói thẻ được trình khi nền còn chạy. Lách tay đã đo ở DL5 (01/12): giám sát bảo thợ trình thẻ không chờ nền, từ giao hàng tới lượt chấm còn 36 phút (V2a: 6 giờ) |

Hai điều đọc được khi đo, để vòng TC9 khỏi tìm lại:

- **Ca gốc của TC9 có tên đủ ba ca, chưa ca nào được dựng lại.** Lộ trình ghi «một ca đo được, hai ca suy đoán». Sổ quyết định
  của hồ sơ neo (`d-20261130T164316Z-15`) ghi cả ba — JR11b, L05, HK-AC7 — cùng một lẽ: báo cáo PASS của lượt 1 mang dòng
  verifier trỏ một khoá cấu hình kho không có, nên bài kiểm lại bằng chứng đỏ ở ba mảnh mjs. Đó là lời của phiên thợ lúc ấy, chưa
  phải lần dựng lại; việc đầu của vòng TC9 vẫn là dựng lại.
- **Cái đỏ ở ca gốc là lỗi THẬT của báo cáo** (khe 9 của hạt giống 01/12: workflow tự điền verifier trỏ khoá không có). Bài quét
  đã bắt đúng, chỉ bắt ở chỗ đắt: một lượt chấm sau. Nếu TC9 chỉ loại hồ sơ đang chấm khỏi bài quét rồi dồn nó về khoá trước
  khi gộp, lỗi cùng lớp sẽ lộ SAU Cổng Bằng chứng — đúng ca «sửa sau chữ ký» mà đợt trước trả 80 phút ghim lại cộng một vòng
  CI. Thiết kế của TC9 cần giữ một đường bắt lỗi ấy trước chữ ký; chọn đường nào là việc của S1 và Cổng Phạm vi của hàng.

## Neo của từng hàng (luật «ô chỉ mở khi có neo ngoài»)

| Hàng | Neo (`Gốc:`) | Đã kiểm |
|---|---|---|
| TC9 (`B3`) | `kit/_acceptance/anh-ui-check-tren-the-ky/` — sổ lượt chấm: lượt 1 PASS 17/17 trên `38cd5ec8`, lượt 2 REJECT trên `1b38a2ca` với ba mảnh mjs mã 1 khi lần sửa chỉ chạm một tệp test; quyết định `d-20261130T164316Z-15` gọi tên ba ca | có trên `main` kho này (PR #69) |
| TC7 (`H2a`, `H2b`, `H2c`) | `crm-onehub/_acceptance/nang-kit-3-3-0/` — ba lượt chấm 30/11 (BLOCKED → REJECT → PASS), một lệnh đo có đầu vào đóng cứng chạy lại 46–63 phút mỗi lượt, phần sửa giữa các lượt chạm 0 dòng vật | có trên nhánh `onehub` của crm: sổ lượt chấm ba dòng, hợp đồng `machine-cleared`. Ca thứ hai cho `H2a` ở kho này: hồ sơ neo của TC9, lượt 2 sửa 9 dòng trong một tệp test mà chạy lại đủ 11 lệnh |
| NV2 (`B4a`, `B4b`) | `kit/_acceptance/anh-ui-check-tren-the-ky/` — `duong-nen.md` ghi `at: 2026-11-30T11:15Z` trên commit gốc `cb0306df`, trong khi dãy kia vừa chạy nền trên cùng commit; hồ sơ đủ để hỏi Cổng Phạm vi từ 09:12Z, thẻ trình 11:17Z | có trên `main` kho này (PR #69) |

Ba điều khai thẳng về neo:

- **Neo của TC9 và NV2 nằm ở chính kho kit.** Cả hai là việc meta theo North Star: bài quét hồ sơ thật và hàng chờ sau khoá
  `duong-nen` chỉ đo được ở đây. Chúng vào đợt vì chủ kho đã gọi tên — «Đưa vào» (30/11) và thứ tự 01/12. Tiền lệ neo
  `kit/_acceptance/…`: KH2, DL5.
- **TC9 và NV2 dùng chung một hồ sơ neo**, mỗi hàng trỏ một tệp khác của nó (sổ lượt chấm · tệp nền). Số phút của NV2 (D2 chạy
  nền 35 phút, D1 chạy lại 106 phút, thẻ trình muộn 125 phút) đến từ sổ sự kiện của đợt `moc-b-2911`, không nằm trong git; hồ sơ
  chỉ giữ được mốc giờ và commit gốc của lần nền thứ hai.
- **Giữa Mốc B và Mốc C có ba vòng sửa kit.** Luật chiều rộng (b) cho một. Ngoại lệ cho đúng ba vòng có tên cần lời xác nhận
  của chủ kho ở Cổng Phạm vi của từng vòng (tiền lệ 28/11). Tính tới 02/12 chưa kho tiêu thụ nào nhận Mốc B.

## Dãy và vùng tệp

| Hàng | Hạng trên lộ trình | Dãy · thứ tự | Vùng tệp khai trong gói | Chồng với |
|---|---|---|---|---|
| TC9 | T2 | D1 · 0 | ba tệp ca quét hồ sơ thật và bộ liệt hồ sơ của chúng · hai tệp `run-tests.sh` · hồ sơ của hàng | TC7 (cùng dãy): `_acceptance/config.yaml`, và `s4-args.mjs` nếu TC9 cần truyền tên hồ sơ đang chấm |
| TC7 | T2 | D1 · 1, `sau: TC9` | `s4-args.mjs` · `carry-plan.mjs` · `acceptance-verify.js` · SKILL của `feature-loop` · sổ khoá và `GUIDE.md` · `tests/workflows/**` · `tests/scripts/s4-args-*` | NV2: SKILL của `feature-loop` (khác mục: S4 so với bước 0 của S1) |
| NV2 | T2 | D2 · 0 | `duong-nen.mjs` · `gate-card.js` · khuôn tệp nền · `acceptance-card.md` · SKILL của `feature-loop` · `plugins/dispatch/scripts/**` · `tests/dieu-phoi/**` · `tests/scripts/duong-nen*` | TC7 (như trên) |

- **TC9 → TC7 cùng dãy** vì TC7 đứng trên TC9 theo nghĩa: ở kho kit, bộ test còn đổi kết quả theo hồ sơ của chính vòng thì
  không khoá nào mang sang được. Cả hai cũng thêm dòng vào `_acceptance/config.yaml`.
- **NV2 song song với TC9**: vùng tệp không giao (đã so bằng `mauGiao` của `plugins/dispatch/scripts/trung-tep.mjs`). Vùng
  của TC9 khai theo TÊN TỆP chứ không `tests/scripts/**`, để không trùm lên `tests/scripts/duong-nen*` của NV2.
- **TC7 và NV2 cùng chạm một tệp SKILL.** Gói không khai `sau` tay: lịch biết tệp tự giữ TC7 lại khi tới lượt giao mà NV2 còn
  dở. Lộ trình nói mốc không chờ NV2, nên ca «NV2 chậm, TC7 đã sẵn sàng» là điểm dừng của đợt (luật riêng mục 3).
- **Máy này chỉ vừa bộ nhớ cho một lượt chấm một lúc** (lượt chấm cần khoảng 16 GB trống). Hai dãy chỉ lợi ở S1–S3; đường
  nền và lượt chấm vẫn nối đuôi qua khoá của đợt. Đường găng của mốc là D1.
- **Hạng thật đặt ở S0 của từng vòng.** Lộ trình ghi cả ba là T2. Hàng nào chạm `plugins/acceptance-gate/lib/**`,
  `plugins/acceptance-gate/scripts/pre-merge-check.sh` hay `recheck-evidence.cjs` thì thành T3: trần 4 lượt gọi, có Gate 1.5.
  TC9 dễ chạm nhất (khoá chạy trước khi gộp), TC7 kế đó (bộ đọc `paths` của khoá bộ test).

## Điều kiện tiên quyết

1. **Máy làm kit đang ghim gói `v3.3.0`** (thẻ ghim nằm ở cấu hình người dùng của máy; bộ đệm gói chỉ có `3.3.0`). Đợt Mốc C
   nên chạy trên `v3.4.0`: sổ giới hạn tự ghi (hết lớp P179 đã đốt 3 trong 4 lượt REJECT của đợt trước), bản vá điều phối
   DP9, sổ khoá. Đổi thẻ ghim là việc cấu hình máy của chủ kho; bản này chỉ nêu, không làm.
2. **Lợi của TC7 và NV2 không tới chính đợt này.** Lượt chấm, bộ sinh tham số và đường nền của một vòng ở kho kit chạy từ bản
   đã cài theo thẻ, không từ cây đang sửa. Vòng TC7 vẫn chạy trọn bộ test ở mọi lượt (đó cũng là đối chứng cho việc mang sang
   không che ca đỏ); vòng NV2 vẫn chạy nền trọn bộ. Riêng TC9 có hiệu lực ngay, vì bản sửa nằm ở bộ test của cây đang chấm.
3. **Thẻ khởi tạo hỏi chữ `build` cho từng hàng.** Ô Cổng Đáng mở và quyết ở đó. Bản 3.4.0 có bước chép ô đã quyết sang
   worktree của dãy (DP9), nhưng luồng thật chưa ai đo: hạt giống `docs/plans/2026-12-01-hat-giong-ba-cho-ho-sau-dp9.md` mục 2
   đọc mã thấy bộ đọc đòi `stage: decided` mà bước mở đợt không ghi. Luật riêng mục 13 vì thế giữ lối cũ: giám sát đưa ô đã
   quyết lên nhánh chính bằng một PR riêng rồi mới mở chip, và ghi lại ô có tự tới worktree không.

## Không vào đợt

- **TC8** (làm-xong là thước đã xanh) và **TC10** (bộ test đọc từ CI, đã nhập DL3) — mở SAU khi Mốc C được cắt và cài lại ở
  máy làm kit, để vòng của chúng được chấm bằng lượt chấm của TC7. TC10 đi mốc riêng ngay sau Mốc C.
- **`TC-C3`** (lượt chấm chia hai chặng, B1) — vẫn chờ điều kiện: đổi luật verdict.
- **`TC-C5`** (giờ máy đo theo từng dãy, B6) — vẫn chờ điều kiện.
- **Mười lăm khe của hạt giống 01/12** — vẫn là sổ. Bảy điều rút từ chúng vào luật riêng của đợt dưới dạng cách làm của thợ và
  giám sát (mục 24–30); không khe nào thành hàng. Ngưỡng mở: chủ kho gọi tên.
- **V2b** — vẫn chờ điều kiện, chưa có neo.

## Ra khỏi kho (việc của người, không vào lộ trình)

- Đổi thẻ ghim gói ở máy làm kit lên `v3.4.0` trước khi mở đợt.
- Nâng kit ở Inventory và crm lên `v3.4.0` — vòng nâng kit ở từng kho, chủ kho mở. Mốc B chỉ tính khi một kho nhận.
- Quyết bật hay giữ tắt khoá `gop_khong_chay_lai_ci` của đợt (gói để tắt).
- Dời hay để bảy hàng ở mốc đã quá ngày và 15 mốc chưa ghi ngày khép mà lệnh rà soát lộ trình nêu (chép ở mô tả PR).
