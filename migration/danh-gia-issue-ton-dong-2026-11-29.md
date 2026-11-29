# Đánh giá 22 issue đang mở của `phanlemanh/delivery-loop` — 29/11/2026

**Đo trên commit `ce86ecd7`** (commit gộp PR #56, vòng vá `va-loi-dot-nen`; `origin/main` lúc 29/11 ~08:10). Mọi chữ «còn /
hết» dưới đây là so với commit này. Phiên chỉ đọc (Mac mini, cây `danh-gia-issue-ton-dong-9b5193` tách rời ở `ce86ecd7`):
không sửa mã, không commit, không ghi gì lên GitHub. Số issue mở đo lại bằng `gh issue list --state open`: **22** (#4–#12,
#43–#55), khớp đề bài.

Cách đọc nhãn bằng chứng: **[đã chạy]** = có lệnh chạy trong thư mục tạm, fixture do lệnh sinh từ một hồ sơ thật (chép rồi
sửa bằng script), có đối chứng dương; **[đọc mã]** = chỉ mở mã ở dòng nêu. Chỗ dẫn `tệp:dòng` là ở `ce86ecd7`.

## 0. Ba điều đáng chú ý nhất

1. **#49 mới sửa được nửa viết; nửa đọc vẫn trượt đúng ca gốc.** Bên đọc cũ của thẻ chỉ nhận hai dạng ô mang sang
   («mang từ vòng N», «carry-forward rN» — `gate-card.js:1163`), còn báo cáo thật ghi hơn mười dạng. Chạy thẻ của
   `ce86ecd7` trên chính hồ sơ hàng 11 (Inventory, nhánh `claude/agitated-dewdney-3cdf78`, status `verified`): vẫn
   **«20/24 phép kiểm máy đạt · 4 CHƯA đạt»**; đổi bốn ô sang dạng bên đọc nhận thì ra 24/24. Trên bốn kho, bên đọc cũ
   nhận **46/333** ô mang sang của phép máy. Ca kiểm `VN-02 doc-cu` xanh vì nó tự dựng đúng dạng bên đọc nhận — đúng
   hình dạng (3) của bất biến «thước phải gắn vào vật» (bên viết và bên đọc trôi khỏi nhau). Báo cáo mới do workflow
   chuẩn hoá ô (`acceptance-verify.js:461–471`) nên lỗi chỉ còn chạm hồ sơ đang giữa vòng lúc kho nâng kit. Vòng gốc
   KHÔNG nhận #49.
2. **#45 có một nửa khó-đảo mà máy đang tự quyết.** `dinh-tuyen-may.cjs` không đọc mức nặng nhẹ (`:61–71`); bốn kho bật
   `ngoai_n_tu_dinh_tuyen`. Chạy trên bản sao T2 có Ngoài-1 mức nặng: máy ghi «Ngoài-1: ghi Known limits» (thoát 0).
   Vòng gốc chỉ sửa chỗ này nếu chủ kho nhận AC-9 ở Cổng Phạm vi của nó — đây là câu hỏi chủ kho nên trả lời «nhận».
3. **Hai issue cũ đóng được ngay:** #8 (PR #56 — lượt chấm 3 của chính vòng vá chạy đúng ca «eval lệnh chữ + mang
   sang» và ghi `verifier:` là đường tệp) và #10 (PR #37, commit gộp `2956dae2`, có trong `v3.2.0`; ca `BC-1`, `BC-5-t1`
   xanh).

## 1. Đếm theo kết cục đề nghị

| Kết cục | Số | Issue |
|---|---|---|
| Đóng được ngay | 2 | #8 · #10 |
| Để vòng đang chạy lo (vòng gốc `xanh-phai-duoc-chung`) | 5 | #43 · #44 · #45 · #48 · #50 |
| Thành hàng lộ trình mới | 5 | #49 (phần đọc cũ) · #7 · #11 · #4 + #9 (một gói điều phối) |
| Ghi hạt giống rồi đóng | 9 | #46 · #47 · #51 · #52 · #53 · #54 · #55 · #5 · #6 |
| Để mở chờ điều kiện | 1 | #12 (chờ V2a) |
| Đóng kèm lời trỏ | 0 | — |

#4 và #9 cùng một hàng lộ trình (gói vá điều phối) nhưng đếm mỗi issue một lần.

## 2. Bảng 22 hàng

| # | Còn đúng trên `ce86ecd7`? | Phạm vi | Gốc | Ai đã nhận | Kết cục đề nghị |
|---|---|---|---|---|---|
| 43 | Sửa một phần: thẻ in mục trong hợp đồng mức vừa VÀ thấp [đã chạy]; phán quyết vẫn PASS [đọc mã `acceptance-verify.js:1960`, `:2085`] | mọi kho | G1 | PR #56 (C3, phần thẻ) · vòng gốc AC-8(i) · hạt giống bước 2 (vòng gốc, chưa gộp) | Để vòng gốc lo; đổi phán quyết là bước 2, chủ kho quyết |
| 44 | Còn nguyên [đọc mã `:43`, `:1238–1239`] | điều kiện: kho có quy trình soát riêng (hôm nay chỉ Inventory) | G1 | vòng gốc AC-8(ii) (in hàng) · V2a (khoá cấu hình, theo Out of scope của PR #56) | Để vòng gốc lo |
| 45 | Còn nguyên, cả nửa định tuyến máy [đã chạy] | mọi kho bật `ngoai_n_tu_dinh_tuyen` (4/4) | G1 | vòng gốc AC-7/AC-8(iii); AC-9 chỉ khi chủ kho nhận | Để vòng gốc lo — kèm câu hỏi AC-9 |
| 46 | Còn nguyên [đọc mã `repin-lane.mjs:52` — không có lựa chọn theo phép] | mọi kho; đắt nhất ở kho nhiều hồ sơ | ngoài ba gốc (đơn vị kế toán) | ô `lan-ghim-lai-giu-tron-loi-loi` (hoãn «theo delta» có ngưỡng) · hạt giống `2026-10-02-hat-giong-lan-ghim-lai-theo-paths-va-suite-song-song.md` | Ghi hạt giống rồi đóng (thêm ca đo vào hạt giống có sẵn) |
| 47 | Còn nguyên [đọc mã: lời dặn gap-probe ở `SKILL.md` không có câu «màn hứa / máy ghi»] | điều kiện: luồng xem-trước-rồi-ghi | ngoài ba gốc (tầng hợp đồng) | hạt giống `2026-11-29-hat-giong-gap-probe-man-hua-may-ghi.md` (vòng gốc, chưa gộp) | Ghi hạt giống rồi đóng |
| 48 | Còn nguyên [đã chạy: sổ chạy 2 MB → thẻ mất vòng chấm và dòng vật/thước, chỉ stderr] | mọi kho có hồ sơ nhiều vòng | G2 | vòng gốc AC-1 | Để vòng gốc lo |
| 49 | Sửa một phần: nửa viết hết (PR #56, C2); nửa đọc cũ trượt ca gốc [đã chạy] | mọi kho, chỉ hồ sơ giữa vòng lúc nâng kit | G2 (đọc) + G3 (viết) | PR #56 (C2) · KHÔNG trong vòng gốc | Hàng lộ trình mới, T1-nhỏ, `gate-card.js:1163` + một ca rút dạng từ kho thật |
| 50 | Còn nguyên [đã chạy: dòng bị `supersedes` vẫn in thành Treo-1] | mọi kho | G2 | vòng gốc AC-4 | Để vòng gốc lo |
| 51 | Còn nguyên [đã chạy: `not-run` loại test/script, không loại ui-check/judgment] | mọi kho | G1 | hạt giống `2026-11-29-hat-giong-khai-khong-chay-cho-phep-nhin-va-phan-xet.md` (vòng gốc, chưa gộp) | Ghi hạt giống rồi đóng |
| 52 | Còn nguyên [đọc mã `luat-san-pham.cjs:147–152`, `:203–205`] | điều kiện: kho có `PRODUCT-INVARIANTS.md` có dấu hiệu (hôm nay chỉ Inventory; 9/84 hồ sơ có lượt chạm) | ngoài ba gốc | hạt giống `2026-11-29-hat-giong-the-dien-san-sua-vat.md` (vòng gốc, chưa gộp) | Ghi hạt giống rồi đóng |
| 53 | Còn nguyên [đọc mã `tiep-tuc.mjs:83–91`] | mọi kho chạy đợt điều phối (2 kho đã gặp) | G1 ở điều phối | hạt giống `2026-10-20-hat-giong-nam-loi-kit-tu-dot-lo-trinh-tin-hieu.md` | Ghi hạt giống rồi đóng (thêm ca đo thứ hai); hoặc vào gói điều phối của #4 |
| 54 | Sửa một phần: K1 có cờ vàng ở S4/thẻ cho hồ sơ đang chấm (PR #56, C6) [đã chạy qua ca VN-06]; K2, K3 còn [đọc mã `evidence-core.cjs:529–533`] | kho bật `stale_scope: paths` | K1: G1 · K2/K3: ngoài (vùng khai tay) | PR #56 (C6) · vòng gốc AC-3 (git lỗi) · hạt giống năm lỗi 20/10 | Ghi hạt giống rồi đóng |
| 55 | Còn nguyên — kit không có phép nào soát chiều đỏ của bài đã ký giữa hai mốc [đọc mã] | mọi kho, nhưng vật hỏng là bài của kho | G1 (chiều đỏ chết) | chưa ai | Ghi hạt giống rồi đóng |
| 4 | Sửa một phần: mục 18 (qua #468 và C8 hẹp, PR #56) · mục 17 một nửa (`thu-tu-gop`, DL6) · mục 12 = #7; mục 2, 3, 4, 6, 7, 16 còn [đọc mã] | mọi kho chạy đợt điều phối | D (điều phối suy trạng thái từ thư mục/tệp) | DL6 phần mục 17 · chưa ai cho phần còn lại | Hàng lộ trình mới: gói vá điều phối T2 (cùng #9, #53) |
| 5 | Sửa một phần: phần «quyền của giám sát» thành bản uỷ quyền (ADR 0030, DL6/V1); bốn loại quyền còn «chưa có lệnh» [đọc mã `uy-quyen.mjs:19`, `:22–33`] | kho chạy đợt | CỘNG (đề xuất, không phải lỗi) | DL6 · V1 | Ghi hạt giống rồi đóng |
| 6 | Không xác định hết ở đây: mục 1–2 có hạt giống; mục 4 nay có `ly_do` trong sự kiện (`phat-lich.mjs:299–300`); mục 3, 5–8 chưa đối chiếu | kho gửi (onehub-invest) không có bản sao trên máy này | lẫn: G1 (mục 1, 4) · D (3, 7) · chi phí (5, 6) | hạt giống `2026-11-01-hat-giong-lenh-suite-chay-nen-may-giu.md` (mục 1–2) | Ghi hạt giống rồi đóng |
| 7 | Còn nguyên [đọc mã `evidence-page.js:249`, `:251` · `anh-ho-so.cjs:72` · `gate-card.js:1552` · `acceptance-card.md:209`] | mọi kho có ui-check (đã gặp ở 3 kho) | V (vật người ký nhìn không tự chứa) | chưa ai (hạt giống vòng đời bản mẫu chỉ chạm cạnh) | Hàng lộ trình mới, T2 |
| 8 | Đã sửa hết [đã chạy — lượt chấm 3 thật của `va-loi-dot-nen` + ca VN-01] | mọi kho | G3 | PR #56 (C1) | **Đóng được ngay** — `ce86ecd7` |
| 9 | Còn nguyên [đã chạy: `kiemHangViec` nhận dãy mã «G»] | mọi kho chạy đợt có dãy tên G | D | chưa ai | Hàng lộ trình mới: vào gói điều phối của #4 |
| 10 | Đã sửa hết [đã chạy `tests/workflows/bang-chung-cu-theo-dau-vao.test.mjs` 26/26] | mọi kho có `t1_skip_globs` | G2 (hai bên đọc lệch luật) | DL2, PR #37 | **Đóng được ngay** — `2956dae2` |
| 11 | Còn nguyên [đọc mã `s4-args.mjs:722`, `acceptance-verify.js:1354–1376`] | điều kiện: kho khai ui-check trong `model_evals` | T (thứ tự chạy của lượt chấm) | chưa ai (chỉ Notes `release-2-38-0/contract.md:68`) | Hàng lộ trình mới, T2–T3 |
| 12 | Còn nguyên [đọc mã: `acceptance-init.md` 0 lần `model_carry_cmd`; khoá có thật ở `repin-lane.mjs:564`] | mọi kho mới | K (khuôn cấu hình rời sổ khoá) | V2a (khuôn `acceptance-init` rút từ sổ khoá) | Để mở chờ V2a |

## 3. Từng issue — sáu câu

Mỗi mục: (1) còn đúng · (2) phạm vi · (3) ai chịu · (4) gốc · (5) ai nhận · (6) kết cục.

### #43 — PASS khi còn mục trong hợp đồng mức vừa hoặc thấp

1. **Sửa một phần.** Thẻ: hồ sơ `va-loi-dot-nen` chép ra thư mục tạm, đổi status sang `verified`, chèn một mục mức `low`
   bằng chính khuôn `IN_CONTRACT_ITEM_TEMPLATE` rút từ `acceptance-verify.js:436` → `gate-card.js --extract` có
   `trong_hop_dong_vua: [MUC-THAP-T5 · src/x.ts:9 · AC-8]` và HTML có khối `data-khoi="trong-hop-dong"`; bản không chèn:
   0 khối [đã chạy]. Phán quyết: `triageHighInContract` vẫn lọc `severity === 'high'` (`acceptance-verify.js:1960`),
   chuỗi phán quyết vẫn kết bằng `else verdict = 'PASS'` (`:2094`) [đọc mã]. Vòng vá cố ý không đổi luật phán quyết (AC-3).
2. Mọi kho. Kho không có mục vừa/thấp: thẻ như cũ (đã đo bằng bản không chèn).
3. Người ký nay THẤY mục; nhưng dãy vẫn phải áp luật tay «lỗi trong hợp đồng còn mở thì vòng không đạt» (quyết định
   `d-…-98` ở Inventory). Hàng 11: 2/12 vòng PASS dùng không được vì lỗ này, ~18 phút/vòng chấm lại, 1 lượt hỏi chủ kho
   ngoài thiết kế (12 phút chờ) — số của issue.
4. G1.
5. PR #56 (C3); vòng gốc AC-8(i) in thành hàng bảng; hạt giống lát B bước 2 (vòng gốc, chưa gộp) cho phần đổi phán quyết.
6. **Để vòng gốc lo.** Phần còn lại là đổi mặc định của mọi kho — chỉ sau số đo «lượt PASS cũ có hàng không đạt» của vòng gốc.

### #44 — thiếu `reviewSkillPath` vẫn PASS

1. **Còn nguyên** [đọc mã]: tham số khai OPTIONAL (`acceptance-verify.js:43`), làn soát của kho chỉ thêm khi có tham số
   (`:1238–1239`), không nhánh phán quyết nào xét nó (`:2080–2094`). Chỉ dẫn vẫn là việc tay của phiên chính
   (`plugins/feature-loop/skills/feature-loop/SKILL.md:464`). Không chạy được rẻ: cần lượt chấm thật qua harness.
2. Điều kiện: chỉ kho có quy trình soát riêng — trong bốn kho chỉ Inventory (đề xuất 28/11, mục 2). Kho khác không mất gì.
3. Hàng 11 vòng 7: ~15 phút, và một lỗi mất dữ liệu trong hợp đồng chỉ bị bắt vì dãy tự để ý (số của issue).
4. G1.
5. Vòng gốc AC-8(ii) («quy trình soát của kho: không chạy — thiếu tham số»); khoá cấu hình đi V2a (Out of scope của PR #56).
6. **Để vòng gốc lo.**

### #45 — mục ngoài hợp đồng mức nặng không chặn

1. **Còn nguyên, kể cả nửa máy tự quyết** [đã chạy]: bản sao `va-loi-dot-nen` đổi sang `risk_tier: T2`, bỏ các dòng sổ
   gate2, đặt Ngoài-1 `severity: high`; `dinh-tuyen-may.cjs --write` → «10 mục (known-limits 10)», thoát 0, sổ có dòng
   «Ngoài-1: ghi Known limits» mang dấu máy. Chín vế điều kiện ở `dinh-tuyen-may.cjs:61–71` không vế nào đọc mức.
2. Mọi kho bật `feature_loop.ngoai_n_tu_dinh_tuyen` — đo: kit, Inventory, crm (và kho riêng tư theo vòng gốc) đều bật.
3. Người ký không thấy mục nặng thành câu hỏi; với hồ sơ T2 sạch, máy ghi luôn giới hạn thay người. Hàng 11: vòng 8 và
   10 PASS trên lỗi mất dữ liệu và lỗi lộ số điện thoại; hai luật tay G-2811-84, G-2811-101 trong một ngày. Đây là việc
   khó-đảo (dữ liệu cá nhân đã ghi) rơi khỏi tay người.
4. G1.
5. Vòng gốc AC-7/AC-8(iii) (hàng đứng đầu khối); AC-9 (không định tuyến mức nặng) **chỉ khi chủ kho nhận ở Cổng Phạm vi**.
6. **Để vòng gốc lo** — và chủ kho nhận AC-9.

### #46 — chấm lại và làn ghim chạy thừa

1. **Còn nguyên** [đọc mã]: `repin-lane.mjs:52` không có lựa chọn chạy theo phép; `--skip-unchanged` chỉ bỏ cả hồ sơ khi cây
   bằng pin (`:452`). Vế «chấm lại chạy đủ 26 phép»: kit đã có mang sang theo `paths` (lượt 3 của `va-loi-dot-nen` mang
   sang 9/9), nên vế này có điều kiện — mang sang hỏng khi `paths` chạm tệp ca dùng chung (lượt 2 của chính vòng vá: 0/9).
2. Mọi kho; đắt theo số hồ sơ đã ký.
3. Máy: 62/106 phút làn ghim cho hồ sơ không liên quan; ~30 phút ước cho ba vòng chấm lại (số của issue). Không thêm
   lượt gọi người.
4. Ngoài ba gốc — đơn vị kế toán của bằng chứng cũ (bản truy nguyên §6).
5. Ô `lan-ghim-lai-giu-tron-loi-loi` đã hoãn «chạy theo delta» có ngưỡng; hạt giống
   `docs/plans/2026-10-02-hat-giong-lan-ghim-lai-theo-paths-va-suite-song-song.md`; DL3 (đọc hồi quy từ CI) chạm phần chi phí.
6. **Ghi hạt giống rồi đóng**: chép ca đo 106/62 phút vào hạt giống 02/10 làm số cho ngưỡng; ADR 0014 vẫn ràng.

### #47 — gap-probe thiếu câu «màn xem trước hứa gì / máy chủ ghi gì»

1. **Còn nguyên** [đọc mã]: không chỗ nào trong `SKILL.md` của feature-loop hay `lib/gap-probe.cjs` có chiều này
   (`grep` «xem trước / hứa / ghi gì» chỉ ra dòng không liên quan).
2. Điều kiện: chỉ luồng xem-trước-rồi-ghi. Kho không có luồng ấy: không mất gì nếu câu hỏi chỉ bật theo điều kiện.
3. Hàng 11: sáu lỗi mất dữ liệu lọt sáu vòng, ~3 giờ ước; 4/6 do hàng khác tìm ra (số của issue).
4. Ngoài ba gốc — tầng hợp đồng.
5. Hạt giống `2026-11-29-hat-giong-gap-probe-man-hua-may-ghi.md` do vòng gốc soạn (chưa commit, sẽ vào PR của vòng gốc).
6. **Ghi hạt giống rồi đóng** — đóng sau khi PR vòng gốc gộp có hạt giống.

### #48 — thẻ bỏ qua `run-log.jsonl` quá 1 MB

1. **Còn nguyên** [đã chạy]: chép `va-loi-dot-nen`, chèn dòng `kind: dem-thu` vào ĐẦU sổ chạy tới 2 097 258 byte (dòng
   cuối giữ nguyên). So bản gốc: `canh_gay.round` 3 → `null`, `thuoc_vat` có → `null`, HTML mất dòng «Vật +17/−1 · thước
   +5/−3 · nhát sửa thước 0»; sáu dòng stderr «too large, skipped», thẻ không có chữ nào báo. Hàm đọc vẫn là
   `gate-card.js:62–63`; sáu chỗ đọc sổ chạy `:324`, `:1057`, `:1066`, `:1088`, `:1196`, `:1341`. Chạy thẻ trên hồ sơ
   `nhap-excel` thật (1,99 MB) cũng ra sáu dòng ấy.
2. Mọi kho; chạm hồ sơ chạy nhiều vòng (sổ chỉ ghi thêm). Hôm nay đúng một hồ sơ ở bốn kho vượt trần (đo của vòng gốc).
3. Người ký mất dòng ghim, cạnh gãy, lối ra, định tuyến mà không có cờ; dãy D phải ghi tay một dòng lên thẻ.
4. G2.
5. Vòng gốc AC-1 (bộ đọc ba trạng thái + trần riêng cho tệp nhật ký).
6. **Để vòng gốc lo.**

### #49 — ô mang sang bị đếm «chưa đạt»

1. **Sửa một phần** [đã chạy]. Nửa viết: workflow chuẩn hoá ô mang sang về khuôn `CARRY-VERDICT-CELL`
   (`acceptance-verify.js:431–433`, `:461–471`, `:2269`); ca VN-02 xanh trong lần chạy 42/42 của phiên này. Nửa đọc cũ:
   `O_MANG_SANG_RE` (`gate-card.js:1163`) chỉ nhận «mang từ vòng N» và «carry-forward rN». Chạy thẻ `ce86ecd7` trên hồ sơ
   hàng 11 thật → «20/24 · 4 CHƯA đạt» (ô thật: «PASS (carried từ round N)»); thay bốn ô bằng «PASS (carry-forward rN)» →
   «24/24 đều đạt» (đối chứng dương). Hồ sơ VP10 trên cùng nhánh ra 21/21 vì dãy đã dựng lại báo cáo.
   Đếm ô mang sang của phép máy (test/script) bên đọc cũ nhận / tổng: kit 9/32 · Inventory 13/123 · crm 9/62 · kho riêng
   tư 15/116 → **46/333**. Dạng lệch: «carried r…», «carried từ round …», «carried from round …», «carry-forward round …»,
   «carry-forward từ round …», «carry-forward từ vòng …», «carry-forward, round …», «mang tu round …», «carry r…»…
2. Mọi kho, nhưng chỉ hồ sơ có báo cáo viết bằng engine cũ mà trình ký bằng thẻ mới — tức hồ sơ giữa vòng lúc nâng kit.
   Kho không có ô như vậy: không đổi gì. Hôm nay đúng một hồ sơ đang trình ký có ô lệch (3 ô, `nhap-excel`).
3. Người ký đọc «CHƯA đạt» trên vòng đạt → hỏi lại hoặc dãy sửa thẻ tay (hai lần trong đợt `nen`).
4. G2 (đọc) + G3 (viết). Ca kiểm `VN-02 doc-cu` tự dựng dạng bên đọc nhận — đúng giới hạn đã khai Ngoài-9 của PR #56.
5. PR #56 (C2). Vòng gốc không nhận: bảng điều kiện của nó tắt cờ C2 khi có bảng nhưng số đạt vẫn đếm từ ô báo cáo.
6. **Hàng lộ trình mới, T1-nhỏ**: nới `O_MANG_SANG_RE` thành «PASS (… carr|mang … số)» kèm ca rút dạng từ bốn kho do lệnh
   sinh; chạm `gate-card.js` (vùng lát A của vòng gốc) — rẻ nhất nếu chủ kho nhận nó vào vòng gốc ở Cổng Phạm vi.

### #50 — thẻ in quyết định đã bị `supersedes` thay

1. **Còn nguyên** [đã chạy]: sổ do script sinh — seal, `d-cu-88`, rồi `d-moi-104` mang `supersedes: d-cu-88`. Thẻ in cả
   hai thành Treo-1 và Treo-2; không chữ nào «đã bị thay». Đối chứng: sổ chỉ có `d-cu-88` → in đúng Treo-1. Bên đọc
   `readLedger` (`gate-card.js:418–433`) và `decsProvisional` (`:442`) không xét `supersedes`; luật có ở
   `workspace-record.cjs:187–192`, `:332–349`.
2. Mọi kho có sổ quyết định dùng `supersedes`.
3. Người ký đọc dòng đã hết hiệu lực, có thể ký trên lý do cũ; dãy phải ẩn tay (Inventory `d-99`).
4. G2.
5. Vòng gốc AC-4.
6. **Để vòng gốc lo.**

### #51 — `status: not-run` chỉ áp cho phép máy

1. **Còn nguyên** [đã chạy]: `machineEvalIdsSkipped` (`evidence-core.cjs:637–644`) trên `evals.yaml` của
   `va-loi-dot-nen` sửa bằng script (E1 thêm `status: not-run`): test → `["E1"]`, script → `["E1"]`, ui-check → `[]`,
   judgment → `[]`.
2. Mọi kho.
3. Kho phải gỡ hẳn phép nhìn/phán xét được hoãn — mất «ô bỏ qua có tên», một trong sáu thứ vật tự bàn giao. Chưa có số đếm.
4. G1.
5. Hạt giống `2026-11-29-hat-giong-khai-khong-chay-cho-phep-nhin-va-phan-xet.md` (vòng gốc, chưa gộp). Vòng gốc cố ý không
   làm: rút phán xét khỏi lượt chấm T3 đổi PENDING-JUDGMENT thành PASS — trái ràng buộc «không đổi phán quyết».
6. **Ghi hạt giống rồi đóng.**

### #52 — thẻ điền sẵn «SP-n: sửa vật»; bộ dò khớp chú thích

1. **Còn nguyên** [đọc mã]: `luat-san-pham.cjs:204` đẩy `{ lbl: ma, val: 'sửa vật' }` vào dòng lệnh ký; bộ dò so mọi dòng
   thêm của diff với `dau_hieu`, không loại chú thích (`:147–152`).
2. Điều kiện: kho có `PRODUCT-INVARIANTS.md` mang dấu hiệu. Bốn kho: chỉ Inventory; 9/84 tệp `luat-cham.json` trên
   `main` của Inventory có lượt chạm.
3. Chép nguyên dòng ký là chọn «sửa vật» — thêm một vòng thi công và chấm; mục giả từ chú thích làm việc đó dễ xảy ra hơn.
4. Ngoài ba gốc — máy điền chữ quyết (lối ra) thay người; bộ dò theo từ khoá.
5. Hạt giống `2026-11-29-hat-giong-the-dien-san-sua-vat.md` (vòng gốc, chưa gộp).
6. **Ghi hạt giống rồi đóng.** Chỉ một kho dính, hai chỗ sửa hẹp; chủ kho quyết vế điền sẵn (mục 7, câu 5).

### #53 — `tiep-tuc` báo `nhan-giang-lai` khi lệnh chờ khoá còn sống

1. **Còn nguyên** [đọc mã]: `tiep-tuc.mjs:83–91` — dãy có phiên sống hoặc giữ khoá mà còn tệp trong `xin/` hay yêu cầu chưa
   trả lời thì ra `nhan-giang-lai`. Tệp `xin/` tồn tại ĐÚNG trong lúc lệnh chờ khoá đang sống, nên trạng thái «đang chờ khoá
   bình thường» luôn đọc thành «nhắn dãy giăng lại». Không dựng được rẻ: cần thư mục đợt và nhịp sống của phiên.
2. Mọi kho chạy đợt điều phối; đã gặp ở crm (20/10) và Inventory (2 lần 28/11).
3. Giám sát nhắn thừa hoặc nghi dãy chết — mỗi lần một lượt xét ngoài thiết kế.
4. G1 ở điều phối — suy trạng thái từ việc KHÔNG thấy dấu sống.
5. Hạt giống `docs/plans/2026-10-20-hat-giong-nam-loi-kit-tu-dot-lo-trinh-tin-hieu.md` (issue tự ghi «ca đo thứ hai»).
6. **Ghi hạt giống rồi đóng** (thêm ca đo Inventory); nếu chủ kho mở gói vá điều phối (#4) thì nó vào gói ấy.

### #54 — `stale_scope: paths` chỉ áp 31/88 hồ sơ

1. **Sửa một phần.** K1: hồ sơ ĐANG chấm nay có cờ vàng «mục `paths` không khớp tệp nào» ở `s4-args` và trên thẻ (PR #56,
   C6; ca VN-06 xanh trong lần chạy 42/42). Hồ sơ ĐÃ ký mất bộ lọc vẫn chỉ có một dòng NOTE «bộ lọc paths không áp (…)
   — giữ luật cũ» trong nhật ký lưới trước-gộp (`pre-merge-check.sh:1606–1607`), không đỏ, không cờ ở đâu khác [đọc mã].
   K2 (phép bộ chung bị đòi `paths`) còn: một eval máy thiếu `paths` là cả hồ sơ rơi về luật cũ
   (`evidence-core.cjs:529–530`) [đọc mã]. K3 còn [đọc mã: không chỗ nào suy vùng từ tệp mà `cmd` gọi].
2. Kho bật `stale_scope: paths` (Inventory theo Mốc A).
3. Máy: mức giảm 0 trên ba PR lớn; vá hết thì 46 hồ sơ đã ký bị coi là cũ (~3,5 giờ ghim) — số của issue.
4. K1: G1 (đóng đúng nhưng im); K2, K3: ngoài ba gốc — vùng khai tay.
5. PR #56 (C6) · vòng gốc AC-3 (git lỗi không còn bị báo thành «mục vắng») · hạt giống năm lỗi 20/10 và
   `docs/plans/2026-10-03-hat-giong-loc-paths-dong-mac-dinh.md`.
6. **Ghi hạt giống rồi đóng** — chép số 31/88, 61 phép thiếu `paths`, 72 phép bị từ chối vào hạt giống 20/10.

### #55 — bài đo của hồ sơ đã ký hỏng âm thầm khi kho đổi cấu trúc

1. **Còn nguyên** [đọc mã]: không cơ chế nào giữa hai mốc chạy lại chiều đỏ của bài đã ký. Theo thiết kế «re-pin theo
   release», hồ sơ chỉ được chạm lại ở làn ghim — chính làn ghim 28/11 đã bắt ca này (22/23 ghim được).
2. Mọi kho về mặt cơ chế; vật hỏng là bài của kho (phụ thuộc tệp mà kho bỏ theo dõi git).
3. Một PR không liên quan bị chặn ở cổng trước-gộp; phải sửa bài, ghi dòng sửa-sau-ký, ghim riêng (~2,8 phút chạy lại + công sửa).
4. G1 — chiều đỏ chết mà phép vẫn mang chữ ký.
5. Chưa ai (vòng gốc ghi rõ ngoài phạm vi). Gần nhất: `docs/plans/2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md` (họ
   «tiêu chí của hồ sơ chặn chiến dịch ghim lại»).
6. **Ghi hạt giống rồi đóng**, ngưỡng mở: ca thứ hai ở kho thứ hai. Thứ tự nghiệm theo luật 26/09: «vật của kho tự lo» đứng trước.

### #4 — mười tám lỗi điều phối từ đợt `nen` (2.38.0)

1. **Sửa một phần** [đọc mã, theo từ khoá trong `plugins/dispatch/scripts/`]:
   - Đã sửa: mục 18 (trùng #468 đã sửa ở 2.37.0; nửa hẹp C8 sửa ở PR #56).
   - Một nửa: mục 17 — có lệnh `thu-tu-gop` cho giám sát theo quyền `merge-order` (`thu-tu-gop.mjs:1–4`, DL6), chưa có hàng
     đợi gộp do máy xếp.
   - Còn nguyên: mục 2 (`tin-dua.mjs:26–40` → `tin-noi-chua.mjs:93`, nhận «mình là G» theo thư mục) · mục 3 (`dung_tren`
     chỉ ở `nguon-hang.mjs`) · mục 4 (`cho-nguoi` chỉ đọc từ tệp dấu, `tiep-tuc.mjs:90`) · mục 6 (`ngoai_hang_merge` chỉ
     được kiểm hình dạng, `hinh-dang.mjs:155`; không có `--ngoai-hang`) · mục 7 (`reassign-row`, `open-lane` có trong bản
     uỷ quyền nhưng «chưa có lệnh ở bản này», `uy-quyen.mjs:19`, `:26–27`) · mục 13 (không chỗ nào nhắc ESLint) · mục 16
     (không có lệnh rút đơn).
   - Không xác định ở đây: mục 1, 5, 8–11, 14, 15 (chưa đối chiếu từng mục; mục 11 có `bao('fetch-loi', e.message)` ở
     `phat-lich.mjs:653`, chưa đo `e.message` có mang stderr không).
   - Mục 12 = #7.
2. Mọi kho chạy đợt điều phối.
3. Giám sát: 10 lần phán trong 2 giờ 45 phút đầu, 6 lần cùng gốc mục 1 và 5; tin gửi G bị đưa nhầm ít nhất 9 lần (số của issue).
4. Gốc D — điều phối suy trạng thái và danh tính từ thư mục/tệp thay vì từ phiên; cùng họ G1 ở điều phối (#53).
5. DL6 (mục 17 một nửa) · chưa ai cho phần còn lại.
6. **Hàng lộ trình mới — gói vá điều phối, T2**, gom #9, #53 và mục 2, 3, 4, 6, 16 của #4; chạm `tin-dua.mjs`,
   `tin-noi-chua.mjs`, `tiep-tuc.mjs`, `hinh-dang.mjs`, bước `mo`, `gop.mjs`. Các mục CỘNG (7, 8, 9, 13, 15, 17 phần hàng đợi)
   ghi hạt giống. Issue để mở làm sổ theo dõi tới khi gói mở.

### #5 — chế độ «giám sát chủ động»

1. **Sửa một phần** [đọc mã]: phần «quyền ghi một lần» thành bản uỷ quyền `governance/delegation.yaml` (ADR 0030, DL6, đổi
   tên ở V1): `merge`, `merge-order` có lệnh; `reassign-row`, `open-lane`, `shared-ruling`, `roadmap` có tên mà chưa có lệnh
   (`uy-quyen.mjs:22–33`). Chưa có `phan-quyet`, `--thanh-luat`, `chuyen-chu`, `xem --duong-gang`, `xem --cong`.
2. Kho chạy đợt; tắt mặc định theo đề xuất gốc.
3. Không phải lỗi: là chi phí giám sát làm tay (10 lần phán, chưa đo thời gian tiết kiệm).
4. CỘNG — đề xuất, cần phê đích danh (ADR 0018).
5. DL6 · V1.
6. **Ghi hạt giống rồi đóng**: phần còn lại thành một hạt giống, `Gốc:` trỏ hồ sơ `giam-sat-doc-ban-uy-quyen`; lời trỏ ADR 0030.

### #6 — gói phản hồi 2.37.0 từ onehub-invest

1. **Không xác định hết ở đây.** Mục 1–2 cùng lớp hạt giống `docs/plans/2026-11-01-hat-giong-lenh-suite-chay-nen-may-giu.md`
   [đọc tệp]; mục 4: sự kiện `gia-han-khong-ap` nay mang `ly_do` và `can_phan: true` (`phat-lich.mjs:299–300`), chưa thấy
   lời báo về dãy [đọc mã]; mục 3, 5, 6, 7, 8 chưa đối chiếu. Kho gửi không có bản sao trên máy này.
2. Kho chạy đợt điều phối; mục 6 ở kho bật `stale_scope: paths`.
3. Mục 1 mất trọn một vòng chấm; mục 8: 7 vòng chấm hỏng vì bàn đo trong hai ngày (số của issue).
4. Lẫn: G1 (mục 1, 4) · D (mục 3, 7) · chi phí (mục 5, 6) · CỘNG (mục 8).
5. Hạt giống 01/11 (mục 1–2).
6. **Ghi hạt giống rồi đóng** — gói tám mục không phải một việc; mục 3 có thể vào gói vá điều phối.

### #7 — người ký không thấy ảnh ui-check

1. **Còn nguyên** [đọc mã]: `evidence-page.js:249`, `:251` gắn `<img src>` bằng đường tương đối; `anh-ho-so.cjs:72` xếp
   khung bằng `.sort()` theo chữ (step10 trước step2); thẻ chỉ in «xem frame ở trang bằng chứng» (`gate-card.js:1552`);
   `acceptance-card.md:209` vẫn gọi trang là «self-contained». Đầu tệp `evidence-page.js:16` ghi chủ ý «không base64».
2. Mọi kho có ui-check; đã gặp ở crm, kho riêng tư, Inventory (#4 mục 12).
3. Người ký Cổng Bằng chứng không thấy hình ở điểm quyết — vi phạm N5; dãy phải dựng trang nhúng ảnh tay ở mọi hồ sơ ui-check.
4. Gốc V — vật người ký nhìn không tự chứa.
5. Chưa ai.
6. **Hàng lộ trình mới, T2**: chạm `evidence-page.js`, `anh-ho-so.cjs`, `gate-card.js`, `commands/acceptance-card.md`.

### #8 — lượt mang sang ghi nhãn nhóm `config:executors.script`

1. **Đã sửa hết** [đã chạy]: `s4-args` đặt `ref` = tệp lệnh cho eval lệnh chữ (C1); workflow chốt `verifier:` bằng mã cho
   MỌI eval trong `args.evals`, kể cả eval mang sang (`acceptance-verify.js:440–460`, `:2196–2200`, `:2269`). Ca thật: lượt
   chấm 3 của `va-loi-dot-nen` (9 eval lệnh chữ `bash …/rang/chay.sh AC-n`, cả 9 mang sang) — `s4-args-r3.json` có
   `ref: _acceptance/va-loi-dot-nen/rang/chay.sh`, báo cáo ghi `verifier: _acceptance/va-loi-dot-nen/rang/chay.sh` +
   `carried_from_round: 2`. Ca VN-01 (7 ca) xanh.
2. Mọi kho.
3. Đã hết: trước đây một lần sửa tay (có thể một lượt gọi) lúc ký.
4. G3.
5. PR #56.
6. **Đóng được ngay** — `ce86ecd7`.

### #9 — mã dãy «G» trùng đích giám sát

1. **Còn nguyên** [đã chạy]: `kiemHangViec` (`hinh-dang.mjs:124–158`) với dãy `["L","G"]` → nhận; đối chứng `["L","L"]` →
   «id L bị trùng». `tin.mjs:106` vẫn dùng `G` làm đích giám sát.
2. Kho chạy đợt có dãy đặt tên G.
3. Tin HỎI chặn tới nhầm phiên; giám sát phải đọc thẳng `tin.jsonl`.
4. Gốc D.
5. Chưa ai.
6. **Hàng lộ trình mới** — vào gói vá điều phối của #4 (một dòng từ chối ở `hinh-dang.mjs` + ca).

### #10 — `pr-san-sang` lệch lưới trước-gộp với `t1_skip_globs`

1. **Đã sửa hết** [đã chạy]: `pr-san-sang.mjs:13–16` dùng vị từ chung `lib/vat-doi-sau-pin.mjs` (ghi đích danh «vấn đề
   #10»). `node --test tests/workflows/bang-chung-cu-theo-dau-vao.test.mjs`: 26/26, gồm «BC-1 chỉ T1 đổi → mở PR»,
   «BC-1-do tệp ngoài T1 → thoát 2», «BC-5-t1 chỉ T1 → thoát 0», «BC-3-luoi bốn ca khớp pre-merge-check.sh».
2. Mọi kho có `t1_skip_globs`.
3. Đã hết.
4. G2 — hai bên đọc một câu hỏi lệch luật; DL2 chữa đúng dạng nghiệm (bản truy nguyên §2).
5. DL2, PR #37.
6. **Đóng được ngay** — commit gộp `2956dae2` (có trong `v3.2.0`).

### #11 — ui-check trong `model_evals` phải chạy sau chuỗi suite

1. **Còn nguyên** [đọc mã]: `s4-args.mjs:722` chỉ đưa test/script vào `evalsChayRieng`; khối ui (`tuanTu`, `:1376`) vẫn
   chạy song song với khối lệnh máy trong cùng `parallel` (`acceptance-verify.js:1354`).
2. Điều kiện: kho khai ui-check trong `model_evals` (crm giữ bản chép đổi thứ tự theo bảng 19/11).
3. Lượt chấm đỏ vì hai thứ giẫm nhau, không vì vật; chưa có số đo mới.
4. Gốc T — thứ tự chạy của lượt chấm.
5. Chưa ai (Notes `_acceptance/release-2-38-0/contract.md:68`).
6. **Hàng lộ trình mới, T2–T3**: chạm `s4-args.mjs`, `acceptance-verify.js`, `eval-executors.md`.

### #12 — khuôn `acceptance-init` thiếu `model_carry_cmd`

1. **Còn nguyên** [đọc mã]: `acceptance-init.md` 0 lần `model_carry_cmd` (dòng 116–121 liệt `repin_*`); khoá dùng thật ở
   `repin-lane.mjs:564`.
2. Mọi kho mới.
3. Kho không biết khoá — một dòng tài liệu.
4. Gốc K — khuôn cấu hình rời sổ khoá.
5. V2a: «GUIDE, khuôn `acceptance-init`, thẻ và lệnh cùng rút từ sổ khoá» (`de-xuat-sau-dl6.md` §3).
6. **Để mở chờ V2a** — điều kiện đo được: V2a gộp mà khuôn chưa có khoá thì sửa một dòng ở mốc kế.

## 4. Gom theo gốc

| Gốc | Issue | Còn nguyên sau vòng vá | Ghi chú |
|---|---|---|---|
| G1 — PASS là nhánh `else` | #43 · #44 · #45 · #51 · #55 · #54 (K1) | 4 (#44, #45, #51, #55); #43 và #54-K1 một phần | Vòng gốc lo #43–#45 ở mức «in»; đổi mặc định (bước 2) chưa ai làm |
| G2 — bên đọc gộp vắng/hỏng/quá cỡ | #48 · #50 · #49 (đọc) · #10 | 2 (#48, #50); #49 một phần; #10 hết | #49-đọc nằm ngoài vòng gốc |
| G3 — tác tử chép dữ liệu mã đã có | #8 · #49 (viết) | 0 | Lát C (báo cáo do mã dựng) là hạt giống |
| G1 ở điều phối | #53 | 1 | |
| D — điều phối suy danh tính/trạng thái từ thư mục | #4 · #9 · (#6 mục 3, 7) | 2 (#9; #4 phần lớn) | Hợp một gói vá T2 |
| V — vật người ký nhìn không tự chứa | #7 | 1 | |
| T — thứ tự chạy lượt chấm | #11 | 1 | |
| K — khuôn cấu hình rời sổ khoá | #12 | 1 | V2a lo |
| Chi phí / đơn vị kế toán, vùng khai tay | #46 · #54 (K2, K3) | 2 | Đã có ô hoãn và hạt giống |
| Tầng hợp đồng / lối ký | #47 · #52 | 2 | Hạt giống do vòng gốc soạn |
| CỘNG (đề xuất) | #5 · (#6 mục 8) | — | |

Tổng 22 issue: **2 đã sửa hết** (#8, #10) · **5 sửa một phần** (#43, #49, #54, #4, #5) · **14 còn nguyên** · **1 không xác
định hết** (#6). Vòng vá PR #56 chạm 5 issue (#8 hết; #43, #49, #54, #4 một phần).

## 5. Thứ tự đề nghị cho các issue CHƯA ai nhận

Thước: đau (người ký đọc sai · lượt gọi người · giờ máy, ở bao nhiêu kho) chia cỡ việc.

1. **#49 phần đọc cũ** — đau: thẻ in «CHƯA đạt» trên vòng đạt ở hồ sơ đang trình ký (có đúng một ca sống hôm nay, ở
   Inventory); cỡ: một biểu thức + một ca. Tỉ số cao nhất; lý tưởng là đi kèm vòng gốc vì cùng tệp, cùng tầng.
2. **#7** — đau: người ký mọi hồ sơ ui-check, ba kho, dãy dựng tay mỗi lần; cỡ T2, bốn tệp. Đau đều và lặp.
3. **Gói vá điều phối (#4 mục 2, 3, 4, 6, 16 · #9 · #53)** — đau: tin chặn tới nhầm phiên, báo động oan, lịch sai phụ
   thuộc — mỗi cái là lượt giám sát ngoài thiết kế, ở mọi đợt; cỡ T2 một gói. Đứng sau #7 vì giám sát (máy) chịu, không
   phải người ký.
4. **#11** — đau: lượt đỏ giả ở kho có ui-check trong `model_evals` (một kho đã biết); cỡ T2–T3, đổi thứ tự đường chấm.
5. **#12** — đau thấp, cỡ một dòng; chờ V2a, không mở riêng.
6. **#55, #46, #54 (K2, K3)** — đau là giờ máy, có ngưỡng và ô hoãn sẵn; ghi số vào hạt giống, mở khi chạm ngưỡng.
7. **#5, #6** — CỘNG và gói phản hồi; hạt giống, không xếp hạng.

(#47, #51, #52 có hạt giống do vòng gốc soạn — không xếp lại ở đây.)

## 6. Thấy mới, ngoài 22 issue

- **Ca kiểm của bên đọc cũ #49 chỉ thử dạng chính nó nhận.** `VN-02 doc-cu` dựng ô «PASS (mang từ vòng N)» bằng tay rồi
  đo bên đọc — xanh dù 287/333 ô thật trên bốn kho không được nhận. Đây là giới hạn Ngoài-9 đã khai của PR #56, nay có
  số. Không mở issue; nằm trong kết cục của #49.
- **Hồ sơ `nhap-excel` đang trình ký chạm cùng lúc #48 và #49** trên thẻ của `ce86ecd7`: sáu dòng «too large» (sổ 1,99 MB)
  và «20/24 · 4 CHƯA đạt». Nếu kho nâng kit lên mốc có vòng gốc mà #49 chưa sửa, thẻ của hồ sơ này vẫn sai số đạt.

## 7. Điều CHỈ chủ kho quyết

| # | Câu hỏi | Khuyến nghị |
|---|---|---|
| 1 | Đóng #8 và #10 ngay? | Đóng — kèm lời trỏ `ce86ecd7` (PR #56) và `2956dae2` (PR #37) |
| 2 | Ở Cổng Phạm vi vòng gốc: nhận AC-9 (máy không tự định tuyến mục ngoài hợp đồng mức nặng)? | Nhận — đó là việc khó-đảo đang rơi khỏi tay người ở cả bốn kho |
| 3 | Đưa #49 phần đọc cũ vào lát A của vòng gốc, hay để thành hàng riêng? | Vào lát A: cùng tệp, cùng tầng bên đọc, là bộ đọc khoan dung (không đổi mặc định) |
| 4 | Đổi mặc định «PASS chỉ khi mọi hàng đạt» (#43 phần còn lại, lát B bước 2)? | Chưa — chờ bảng số «lượt PASS cũ có hàng không đạt» của vòng gốc rồi quyết bằng ADR |
| 5 | Thẻ có được điền sẵn «SP-n: sửa vật» vào dòng ký (#52)? | Không — để `___` như các câu hỏi khác; chữ quyết là của người |
| 6 | Đóng #47, #51, #52 khi PR vòng gốc gộp có hạt giống của chúng? | Đóng, mỗi cái trỏ tên hạt giống |
| 7 | Mở gói vá điều phối (#4, #9, #53) — thêm một vòng sửa kit, cần ngoại lệ luật chiều rộng (b)? | Mở sau Mốc B, buộc vào mốc một kho chạy đợt sẽ nhận; trước đó để #4 mở làm sổ |
| 8 | #7 thành hàng lộ trình trước hay sau gói điều phối? | Trước: người ký chịu trực tiếp, ở ba kho |
| 9 | #46, #54, #55, #5, #6: đóng sau khi chép số vào hạt giống? | Đóng — issue thành hạt giống có `Gốc:`, theo luật «ô chỉ mở khi có neo ngoài» |

## 8. Giới hạn của báo cáo này

- **Không chạy lượt chấm thật qua harness.** #44, #11 và phần phán quyết của #43 kết luận bằng đọc mã. Phần thẻ và phần
  thư viện thì chạy (#43, #45, #48, #49, #50, #51, #9, #10, #8 qua ca của vòng vá và lượt chấm 3 có sẵn).
- **Điều phối chỉ soát bằng từ khoá và đọc mã.** #4 (mục 1, 5, 8–11, 14, 15), #6 (mục 3, 5–8), #53 chưa dựng thư mục đợt
  để chạy. «Còn nguyên» ở các mục ấy là đọc mã.
- **Vòng gốc đọc từ bản nháp chưa commit** (`status: draft`, chưa qua Cổng Phạm vi) trong cây của nó — chỉ đọc, không chạm.
  Phạm vi và tên hạt giống có thể đổi; các kết cục «để vòng gốc lo» phụ thuộc lời duyệt của chủ kho ở cổng ấy.
- **Đếm ô mang sang (#49) là chặn trên theo từ khoá** («carr / mang / cached» trong ô bắt đầu bằng «PASS (»), chỉ hàng
  test/script; đếm trên `origin/main` (Inventory `b590fea9`, crm `origin/onehub` `074c10a1`, kit `ce86ecd7`, kho riêng tư
  ref cục bộ). Không fetch kho tiêu thụ nào; ref cục bộ có thể cũ.
- **Hồ sơ hàng 11 đọc từ ref cục bộ** `origin/claude/agitated-dewdney-3cdf78` (`d69afe09`) của Inventory, chép ra thư mục
  tạm bằng `git archive`.
- **Số «ai chịu» phần lớn lấy từ chữ issue**, không đo lại (giờ máy, lượt gọi của đợt `nen`).
- Kho riêng tư: chỉ nêu số đếm gộp.

## Phụ lục — lệnh đã chạy (Node 24, thư mục tạm của phiên)

- Bộ ca của vòng vá: `node --test tests/scripts/va-loi-dot-nen.test.mjs` → `tests 42 · pass 42 · fail 0` (~5 phút).
- Bộ ca DL2: `node --test tests/workflows/bang-chung-cu-theo-dau-vao.test.mjs` → `tests 26 · pass 26 · fail 0`.
- Nền fixture: chép `_acceptance/va-loi-dot-nen` + `_acceptance/config.yaml` vào một kho git tạm, đổi status sang
  `verified` bằng `sed`; mỗi phép thử chép nền rồi sửa một chỗ bằng script, chạy
  `node plugins/acceptance-gate/scripts/gate-card.js --root <tạm> --slug va-loi-dot-nen --gate 2 [--extract]` và so với nền.
- #48: chèn dòng `{"kind":"dem-thu",…}` vào đầu `run-log.jsonl` tới 2 MB. #50: sổ ba dòng sinh bằng `node -e`. #43: mục
  mức `low` sinh từ hằng `IN_CONTRACT_ITEM_TEMPLATE` rút bằng regex từ `acceptance-verify.js`. #45: bản sao T2, Ngoài-1
  `severity: high`, `dinh-tuyen-may.cjs --write`. #51: `machineEvalIdsSkipped` trên `evals.yaml` có E1 đổi executor.
  #9: `kiemHangViec` với `{dot, day:[L,G], hang:[]}`.
- #49: `git archive origin/claude/agitated-dewdney-3cdf78 _acceptance/nhap-excel _acceptance/khung-luoi-va-ngan-chi-tiet
  _acceptance/config.yaml` (Inventory) → chạy thẻ; đổi bốn ô bằng `sed` → chạy lại. Đếm dạng ô: một script `git show`
  từng `evidence-report.md` ở ref, lọc hàng test/script có ô «PASS (…carr|mang|cached…)», thử với đúng `O_MANG_SANG_RE`.
- `git status` ở cây của phiên sạch sau mọi phép thử.

## Cập nhật sau khi viết (phiên giữ đợt ghi, 29/11)

- **#8 và #10 đã đóng** 29/11 08:31, lý do «đã sửa xong» — chủ kho bảo ở phiên đánh giá: «Đóng #8 và #10 theo khuyến nghị».
  Kho còn 20 issue mở.
- **#49:** chủ kho bảo ở phiên đánh giá «Báo phiên vòng gốc nhận #49 vào lát A»; tin đã tới phiên vòng gốc lúc vòng ở S3.
  Hợp đồng vòng gốc đã niêm ở Cổng Phạm vi (08:18) và CHƯA có #49: thêm vào cần duyệt lại ở phiên của vòng.
- **Phạm vi vòng gốc nay đã duyệt** (mục 8 ghi «đọc từ bản nháp»): 10 tiêu chí, AC-9 có trong hợp đồng; ba hạt giống #47,
  #51, #52 có tên ở mục Notes của hợp đồng.
- **Phiên giữ đợt đếm lại số của #49** bằng script riêng trên cùng các ref: kit 9/32 · Inventory 13/123 · crm 9/62 · kho
  riêng tư 15/116 — tổng 46/333, khớp.
- Kế hoạch xử lý dựng từ báo cáo này: `migration/ke-hoach-xu-ly-issue-ton-dong.md`.
