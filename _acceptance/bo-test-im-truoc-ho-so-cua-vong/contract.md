---
schema_version: 1
feature: Bộ test mà lượt chấm S4 chạy không đổi kết quả khi chỉ hồ sơ của vòng đang chấm đổi — bài quét hồ sơ thật bỏ qua báo cáo cũ của hồ sơ chưa chấm xong, và vẫn quét hồ sơ ấy ngay khi nó mang báo cáo hiện hành
slug: bo-test-im-truoc-ho-so-cua-vong
owner: phanlemanh@gmail.com
risk_tier: T2      # chỉ tests/scripts/mirror-sync-grandfather.mjs + tests/scripts/lan-status-not-run.test.mjs + hồ sơ — không chạm lib/**, hooks, lưới trước-gộp, plugins/
surfaces: [cli]
status: machine-cleared
design_doc: _acceptance/bo-test-im-truoc-ho-so-cua-vong/design.md
approved_by: Phan Le Manh
approved_at: 2026-12-02T13:26:25Z
---

# Acceptance Contract: bo-test-im-truoc-ho-so-cua-vong

## Context

Hàng TC9 của lộ trình kit, đợt `moc-c-0212`; Cổng Đáng ký build ở thẻ khởi tạo 02/12. Bốn ca của bộ test (JR11b, DV4a,
L05, HK-AC7) chạy `recheck-evidence.cjs` trên mọi báo cáo thật, nên báo cáo lượt N−1 của hồ sơ đang chấm đổi kết quả
lượt N. Ba ca gốc đã dựng lại trên lịch sử hồ sơ neo `anh-ui-check-tren-the-ky` (`38cd5ec8` xanh · `1b38a2ca` đỏ cả ba).
Thiết kế và lối đã loại: `design_doc`.

«Bản sao cây» trong mọi tiêu chí = worktree git tạm ở commit đang chấm, do mã dựng trong lượt và gỡ khi xong. «Đưa hồ sơ
neo về lượt 1» = `git checkout d160afb5 -- _acceptance/anh-ui-check-tren-the-ky` trong bản sao: hợp đồng `implemented`,
báo cáo PASS của lượt 1 với dòng verifier trỏ khoá cấu hình không có — trạng thái thật lúc lượt 2 chạy, rút từ lịch sử,
không viết tay. «Dòng bỏ qua» = dòng `bỏ qua báo cáo cũ của hồ sơ chưa chấm xong: <slug> (<trạng thái>)`.

## Criteria

- AC-1: Given bản sao cây với hồ sơ neo đã đưa về lượt 1, When chạy JR11b, DV4a, L05 và HK-AC7 trên bản sao, Then cả bốn PASS — như trên bản sao chưa đưa về (đối chứng dương, cùng lượt) — và tập hồ sơ có dòng bỏ qua trong đầu ra mỗi tệp JR11b, DV4a, L05 BẰNG tập đối chứng cộng đúng `anh-ui-check-tren-the-ky` (so tập theo tên hồ sơ, mỗi hồ sơ đúng một dòng mỗi tệp); tập đối chứng = `baoCaoCuCuaVong` của bản sao chưa đưa về — chứa chính hồ sơ của vòng khi lượt chấm thứ hai trở đi chạy trên cây mang báo cáo lượt trước.
- AC-2: Given bản sao của AC-1 nhưng hợp đồng hồ sơ neo đổi sang `verified`, rồi sang `machine-cleared` (báo cáo hiện hành, như khi bộ test chạy trên PR sau lượt PASS), When chạy JR11b, DV4a và L05 ở `verified` và JR11b, L05 ở `machine-cleared`, Then mọi lần chạy ĐỎ với thông điệp đỏ nêu `anh-ui-check-tren-the-ky`, và không dòng bỏ qua nào nêu hồ sơ neo.
- AC-3: Given bản sao của AC-1 (hồ sơ neo `implemented`) và một hồ sơ `signed-off` KHÁC — máy chọn hồ sơ đầu tiên theo chữ cái có báo cáo khai PASS, khác hồ sơ neo, không nằm trong danh sách grandfather, và `recheck-evidence.cjs` xanh trên nó trước khi tiêm — bị tiêm dòng `ghi chu tiem: verdict: FAIL` vào cuối báo cáo, When chạy JR11b và L05, Then cả hai ĐỎ, thông điệp đỏ nêu đúng tên hồ sơ bị tiêm và không nêu `anh-ui-check-tren-the-ky`; bước tiêm đổi tệp đúng một lần (đếm).
- AC-4: Given kho mẫu do mã sinh có mười hồ sơ, mỗi hồ sơ một `evidence-report.md`, hợp đồng lần lượt: `draft` · `approved` · `implemented` · `verified` · `machine-cleared` · `signed-off` · `da-cham-boi-thuc-te` · trạng thái lạ `parked` · không có `contract.md` · frontmatter `signed-off` mà thân có dòng `status: implemented`, When gọi `baoCaoCuCuaVong(<kho mẫu>)`, Then tập hồ sơ bị bỏ qua BẰNG đúng ba hồ sơ `draft`, `approved`, `implemented` (so tập), mỗi mục mang đúng trạng thái của nó.
- AC-5: Given diff từ commit gốc của vòng tới commit đang chấm, When liệt tệp đổi, Then mọi tệp thuộc `tests/scripts/mirror-sync-grandfather.mjs`, `tests/scripts/lan-status-not-run.test.mjs` hay `_acceptance/bo-test-im-truoc-ho-so-cua-vong/`, cộng hai tệp bản đồ máy vẽ (`PRODUCT-MAP.md`, `LO-TRINH.html`) — không tệp nào dưới `plugins/`, `.github/` hay `_acceptance/config.yaml`.
- AC-6: Given bản sao cây, When chạy phép đo AC-1, AC-2, AC-4 trên bản sao chưa tiêm rồi trên bốn bản tiêm vật, Then bản chưa tiêm xanh và mỗi bản tiêm đỏ với thông điệp ghim: (a) `baoCaoCuCuaVong` trả tập rỗng → «BT1 JR11b FAIL» · (b) `quetKho` của L05 không gọi vị từ → «BT1 L05 FAIL» · (c) hằng trạng thái thêm `verified` → «BT2 JR11b PASS khi phải đỏ» · (d) hằng trạng thái bớt `approved` → «BT4 tập bỏ qua lệch».
- AC-7: Given hai worktree tạm ở `38cd5ec8` và `1b38a2ca` (lịch sử hồ sơ neo), When chạy JR11b, L05, HK-AC7 bằng tệp test của CHÍNH mỗi commit, Then ở `1b38a2ca` cả ba ĐỎ với thông điệp nêu `anh-ui-check-tren-the-ky`, ở `38cd5ec8` JR11b và L05 PASS — chiều đỏ của ca gốc giữ trong lịch sử.

## Coverage

Không gian hẹp, ba trục dựng tay từ ba vế của ngưỡng ở ô cơ hội (dòng descope «bỏ coverage-scan» ở sổ quyết định).

- Trục A — trạng thái hồ sơ của vòng lúc bộ test chạy: chưa báo cáo · báo cáo cũ (`draft`/`approved`/`implemented`) · báo cáo hiện hành (`verified`/`machine-cleared`/`signed-off`/`da-cham-boi-thuc-te`) · trạng thái lạ · hợp đồng vắng [thước CE: bảng trạng thái của SKILL feature-loop] → AC-1, AC-2, AC-4
- Trục B — hồ sơ nào hỏng: hồ sơ của vòng · hồ sơ khác [thước CE: vế đối chứng của ngưỡng] → AC-1, AC-2, AC-3
- Trục C — ca quét: JR11b · DV4a · L05 (cây thật, bản sao) · HK-AC7 [thước CE: quét `recheckCorpus`/`quetKho`/`assertCorpus` trên `tests/`] → AC-1, AC-2, AC-3

| Trạng thái \ Hồ sơ hỏng | của vòng | khác |
|---|---|---|
| báo cáo cũ | AC-1 (im) | AC-3 (đỏ, đúng tên) |
| báo cáo hiện hành (`verified`, `machine-cleared`) | AC-2 (đỏ) | đã có: JR11c, L05 chân dương |
| chưa báo cáo | không có gì để quét — bỏ | như cũ |

- Chiều đỏ của phép đo mới → AC-6; chiều đỏ của ca gốc → AC-7; phạm vi tệp → AC-5.
- Later: `pre-merge-check.sh` kiểm lại bằng chứng của hồ sơ chưa ký. Never: khoá bộ test «chỉ trước khi gộp».

## Đường đo

Ba vế của ngưỡng ở ô cơ hội, mỗi vế một thước — số in từ `rang/do.mjs` trong lượt chấm:

- «ghi thêm bằng chứng và đổi trạng thái của chính hồ sơ ấy → mọi khoá cho cùng kết quả» — dòng `BT1 neo=implemented ·
  JR11b PASS · DV4a PASS · L05 PASS · HK-AC7 PASS · bo-qua doi-chung+neo 3/3 · doi-chung PASS 4/4` · AC-1
- «đổi một hồ sơ KHÁC sang trạng thái sai → vẫn đỏ, gọi đúng tên» — dòng `BT3 tiem=<slug> truoc-tiem xanh · doi 1 · JR11b FAIL
  ten-dung · L05 FAIL ten-dung · neo-khong-nhac` · AC-3
- «trước khi gộp, khoá kho-rộng xét cả hồ sơ vừa chấm» — dòng `BT2 neo=verified · JR11b FAIL ten-neo · DV4a FAIL ten-neo ·
  L05 FAIL ten-neo · neo=machine-cleared · JR11b FAIL ten-neo · L05 FAIL ten-neo · bo-qua-neo 0` · AC-2

## Out of scope

- `pre-merge-check.sh` (đường T3): bước kiểm lại bằng chứng không chạy cho hồ sơ chưa ký. Gửi việc phụ qua cửa tín hiệu, không sửa ở vòng này.
- Truyền tên hồ sơ đang chấm từ `s4-args.mjs` hay workflow S4 (vùng TC7; lượt chấm chạy bản đã cài).
- Ca quét kho thật không đọc vật lượt chấm ghi: W-G8 (đọc `evals.yaml`), HK-AC5/NS-AC9 (so bản base với bản cây trên cùng dữ liệu).
- Khoá `product_map`: bản đồ đổi theo hồ sơ là đúng thiết kế — vẽ lại trước Cổng Bằng chứng (luật đợt mục 25).
- Sửa `tests/scripts/premerge-repin.test.mjs` (DV4a): ca gọi `assertCorpus`, nhận vị từ qua đó.

## Notes

- Kho kit hôm nay: 0 hồ sơ có báo cáo ở `draft`/`approved`/`implemented` (251 `signed-off`, 7 `machine-cleared`, 2
  `verified`, 1 `da-cham-boi-thuc-te`). Trên `main` tập quét không đổi.
- Giới hạn khai (Hỏi-2): độ phủ là bốn ca quét `recheck-evidence` trên kho thật đã dựng lại, không phải vi phân trọn bộ
  test trước/sau (≈3 giờ máy mỗi lượt). Ngưỡng mở lại: ≥1 lượt chấm sau khi vòng gộp có ca đỏ mà nguyên nhân duy nhất là
  báo cáo của chính hồ sơ đang chấm.
- Giới hạn khai (Hỏi-3): đường bắt lỗi của chính hồ sơ trước chữ ký có điều kiện — bước PR-SAN-SANG của SKILL feature-loop
  đẩy nhánh khi hợp đồng đã `verified`/`machine-cleared`, và CI chạy mảnh mjs (gồm ba tệp ca) trên PR. Vòng ký trước khi
  CI chạy thì lỗi lộ sau chữ ký như trước vòng này.
- Giới hạn khai: hồ sơ đỗ ở `implemented` trên nhánh chính với báo cáo cũ thoát bài quét. Ngưỡng mở lại: ≥1 hồ sơ như
  thế trên `main` — đếm bằng lệnh `node _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/do.mjs --dem`.
- Cân trên mọi kho: không tệp `plugins/` nào đổi; kho tiêu thụ nhận engine như cũ từng byte.
- Lệnh của hồ sơ: `bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh <ca,…>` — đỏ khi thiếu dòng
  `PASS: [<ca>]` của bất kỳ ca nào.
- Ngoài-1 (máy định tuyến 2026-12-02, đề xuất S4 known-limits): Nếu một hồ sơ có phần đầu viết lệch chuẩn một chút (dòng trống đầu, khoảng trắng thừa, trạng thái bọc nháy), bộ lọc không nhận ra trạng thái và lặng lẽ quét lại báo cáo cũ. Lỗi cũ có thể quay lại mà không báo gì. Hiện chưa hồ sơ thật nào viết như vậy. — `tests/scripts/mirror-sync-grandfather.mjs`
- Ngoài-2 (máy định tuyến 2026-12-02, đề xuất S4 known-limits): Lời mô tả ở đầu tệp vẫn nói chỉ che hồ sơ có tên, trong khi thực tế còn bỏ qua cả hồ sơ chưa chấm xong theo trạng thái. Người đọc sau có thể hiểu sai phạm vi che và tưởng hồ sơ mới đỏ nào cũng bị bắt. — `tests/scripts/mirror-sync-grandfather.mjs`
