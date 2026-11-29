---
schema_version: 1
feature: Vá bảy chỗ trong chín lỗi kit của đợt nen — eval lệnh chữ có ref là tệp lệnh, ô PASS mang sang được đếm, thẻ in mục trong hợp đồng mức vừa, nhả khoá ghi sự kiện sổ đợt, PR chạm paths của hồ sơ đã ký thì xét lại, và hai cờ vàng (paths vắng, tệp lệnh tự tính điểm rẽ)
slug: va-loi-dot-nen
owner: phanlemanh@gmail.com
risk_tier: T3               # vật chạm plugins/acceptance-gate/scripts/pre-merge-check.sh và lib/** — khớp t3_paths
surfaces: [cli]
status: signed-off
design_doc: docs/superpowers/specs/2026-11-28-va-loi-dot-nen-design.md
approved_by: Phan Le Manh
approved_at: 2026-11-28
---

# Acceptance Contract: va-loi-dot-nen

## Context

Gốc: `migration/de-bai-va-chin-loi-dot-nen.md` và `migration/de-xuat-sua-chin-loi-dot-nen.md` (nhánh `chuyen-nha`) ·
hạt giống KY3 `docs/plans/2026-10-20-hat-giong-the-pass-giau-muc-trong-hop-dong.md` · ngưỡng mở lại (a) của
`docs/adr/0028-bang-chung-cu-chi-keo-ho-so-khi-cham-tep-vat.md` · chủ kho mở vòng ở phiên giữ đợt: «Mở sau Mốc A», «Mở
vòng vá».

**Cơn đau:** đợt `nen` của Inventory ghi chín lỗi kit; phiên giữ đợt đo trên bốn kho: cả chín là lỗi mã kit, tám có điều
kiện ở mọi kho. Bảy chỗ hẹp ở vòng này làm màu xanh của lượt chấm, của thẻ và của cổng trước-gộp nói thật hơn (nguyên tố
2), và cho giám sát đợt số đo nhả khoá. **Người hưởng:** người ký Cổng Bằng chứng ở mọi kho tiêu thụ (C1, C2, C3, C6, C7,
C8) · giám sát đợt (C4). Không chỗ nào đổi mặc định; kho không gặp sự cố không đổi gì thấy được ngoài cờ vàng.

## Criteria

- **AC-1** — Given evals.yaml có eval `config:`, eval lệnh chữ trỏ một tệp lệnh `.sh/.mjs/.js/.py` có thật, eval lệnh chữ tự khai `ref:`, và eval lệnh chữ không trỏ tệp nào, When `s4-args.mjs` sinh tệp args, Then eval lệnh chữ mang `ref` = đường tệp tương đối gốc kho mà `isAuthenticVerifier` của `lib/evidence-core.cjs` nhận (khứ hồi: ref đưa vào bên đọc → ok); `ref:` tự khai giữ nguyên; eval `config:` mang đúng hai khoá `ref` (chữ `config:` gốc) và `cmd` (lệnh đã giải) như trước, không khoá mới nào; eval không trỏ tệp — hoặc chỉ trỏ tệp đuôi bên đọc không nhận (`.cjs`) — có một dòng cảnh báo gọi tên eval và args mang `refKhongNguon: true`, không `ref`; và workflow chạy thật qua harness với args ấy CHỐT dòng `verifier:` trong khối của TỪNG eval của báo cáo bằng mã (= `ref` của chính eval ấy, hoặc «không có nguồn») dù tác tử tổng hợp ghi gì khác (ví dụ `verifier: script`). Bản sao `s4-args` bỏ bước đặt ref, bản sao bỏ phép lọc qua bên đọc, và bản sao workflow bỏ bước chốt — mỗi bản ĐỎ nêu đúng eval sai.
- **AC-2** — Given lượt chấm có eval mang sang mà tác tử ghi ô phán quyết khác khuôn, When workflow chạy thật qua harness rồi `gate-card.js --extract` đọc báo cáo, Then ô của eval mang sang mang đúng khuôn `CARRY-VERDICT-CELL` (một chỗ, có marker), thẻ đếm nó là đạt và in cờ vàng nêu số eval mang sang; ô `FAIL`/`UNCERTAIN` vẫn không được đếm; báo cáo cũ đã có ô «PASS (mang từ vòng N)» viết tay cũng được đếm. Bản sao bên đọc so đúng chữ `PASS` thì ca khứ hồi ĐỎ nêu số đạt sai.
- **AC-3** — Given lượt chấm PASS còn mục trong hợp đồng mức vừa, When workflow sinh `review-findings.md` và thẻ Cổng Bằng chứng dựng, Then mục `## Trong hợp đồng` do mã dựng theo khuôn `IN-CONTRACT-ITEM-TEMPLATE` và thẻ của hồ sơ đang trình ký (status `implemented`/`verified`) in khối liệt từng mục (tiêu đề · tệp:dòng · AC); hồ sơ đã ký có mục như vậy thì thẻ không in khối; luật phán quyết không đổi (vẫn PASS); cùng hồ sơ bỏ các mục ấy thì HTML của thẻ bằng từng byte HTML có mục trừ đúng khối mới (phép so quan hệ trên cùng fixture, không so với bản kit cũ); `review-findings.md` cũ viết tự do vẫn đọc ra từng mục. Bản sao thẻ bỏ khối thì ca «có mục» ĐỎ.
- **AC-4** — Given một dãy giữ khoá trong đợt, When `dieu-phoi nha <loại>` chạy, Then sổ `su-kien.jsonl` có đúng một dòng `loai: nha` mang tài nguyên, phiên, slug, mã thoát và giờ; khoá không tồn tại thì không ghi dòng nào; `dem`, `the khoi-tao`, `hoi`, `viec-cho` chạy trên sổ có dòng `nha` cho cùng đầu ra như trên sổ đã bỏ các dòng ấy. Bản sao `nhaKhoa` bỏ lời ghi thì ca ĐỎ.
- **AC-5** — Given hồ sơ đã ký có `paths`, When `pre-merge-check.sh --base` xét một PR (a) đổi một tệp mà `paths` của hồ sơ trỏ tới cùng một dòng `decisions.jsonl` của hồ sơ, (b) chỉ đổi `decisions.jsonl`, (c) đổi tệp `paths` trỏ tới mà không chạm hồ sơ, Then (a) hồ sơ bị xét bằng chứng cũ như trước #468 (bằng chứng cũ → VIOLATION) — kể cả khi tệp `paths` trỏ tới nằm dưới `_acceptance/` ngoài thư mục hồ sơ (`_acceptance/config.yaml`), theo lối chủ kho chọn ở Cổng Phạm vi, (b) vẫn in đúng dòng NOTE cũ và không VIOLATION, (c) cho đúng kết quả như khi hồ sơ không có `decisions.jsonl` đổi (hồ sơ ngoài diff không bị đụng); bản sao `phanTepHoSo` bỏ phép so `paths` ngoài thư mục hồ sơ thì ca (a) ĐỎ, và bản sao lọc bỏ mọi tệp `_acceptance/**` thì ca `config.yaml` ĐỎ.
- **AC-6** — Given evals.yaml có mục `paths` không khớp tệp nào trên cây git, mục khớp, và mục dưới `_acceptance/<slug>/evidence/` của chính hồ sơ, When `s4-args.mjs` chạy và thẻ Cổng Bằng chứng dựng, Then mỗi mục vắng có một dòng cảnh báo ở `s4-args` và thẻ in một dòng gộp nêu eval → mục; mục khớp và mục `evidence/` không lên dòng nào; không mục vắng thì thẻ như cũ; không chặn (thoát 0). Bản sao bỏ phép soát thì ca «mục vắng» ĐỎ.
- **AC-7** — Given eval có tệp lệnh (lệnh chữ hoặc `config:` đã giải) mà tệp có dòng không phải chú thích chứa `merge-base`, và eval có tệp lệnh dùng mốc được đưa, When `s4-args.mjs` chạy và thẻ Cổng Bằng chứng dựng, Then eval thứ nhất có cờ vàng nêu tệp; eval thứ hai và tệp chỉ nhắc `merge-base` trong chú thích im; không chặn. Bản sao bỏ phép dò thì ca ĐỎ.
- **AC-8** — Given vòng xong, When đọc kho, Then `docs/adr/0028-…md` có mục «Sửa 2026-11-28» nêu C8 nửa hẹp (không sửa đoạn cũ); có hạt giống C5 ở `docs/plans/` mang dòng `Gốc:` trỏ một tệp có thật; `eval-executors.md` có câu trỏ cờ C7.
- **AC-9** — Given mọi hồ sơ đã ký trong kho (status `signed-off`/`machine-cleared`), When `gate-card.js --extract` chạy trên từng hồ sơ, Then khoá mới của C3, C6, C7 vắng ở mọi hồ sơ ấy (ba khối C3/C6/C7 chỉ tính cho hồ sơ đang trình ký — status `implemented`/`verified`), khoá mang sang của C2 chỉ có ở hồ sơ mà báo cáo có hàng mang sang, và bộ ca hiện có của thẻ (LM13, LM20, routing-baseline) xanh.

## Coverage

Quét preset test-matrix (bước CT-S), mỗi chỗ sửa một trục hai chiều (có sự cố → sửa · không sự cố → như cũ).

- Trục A — dạng eval: `config:` · lệnh chữ trỏ tệp nhận đuôi · lệnh chữ trỏ tệp đuôi khác · lệnh chữ không tệp · `ref:` tự khai (AC-1, AC-7). [thước CE: bảng đuôi của `isAuthenticVerifier`]
- Trục B — ô phán quyết bảng: `PASS` · mang sang khuôn mới · mang sang viết tay cũ · `FAIL`/`UNCERTAIN` (AC-2).
- Trục C — mục trong hợp đồng: không có · mức vừa với PASS · báo cáo cũ tự do (AC-3).
- Trục D — khoá đợt: có khoá · không khoá · bên đọc sổ (AC-4).
- Trục E — PR × hồ sơ đã ký: chỉ tệp chữ · tệp chữ + `paths` · chỉ `paths` · không chạm (AC-5). [thước CE: ADR 0028 + STALE-DIFF-SCOPE-GUARD]
- Trục F — mục `paths`: khớp · vắng · `evidence/` của chính hồ sơ (AC-6).
- Trục G — tệp lệnh: tự tính `merge-base` · mốc được đưa · chỉ chú thích (AC-7).
- Trục H — đọc cũ và không đổi mặc định trên hồ sơ đã ký (AC-9); tài liệu (AC-8).
- Later: C9 (khoá cấu hình, vòng V2a), C5 (hạt giống), biến môi trường đưa mốc so (hạt giống). Never: C8 nửa rộng (76–83 % lần gộp bị kéo — thiết kế «ghim lại theo mốc»).

## Out of scope

- C9 — đường dẫn quy trình soát thành khoá cấu hình: vào vòng sổ khoá V2a.
- C5 — móc chặn lượt chấm đọc `resumeFromRunId`: chỉ ghi hạt giống (AC-8), mở khi có số đo từ C4.
- C8 nửa rộng — hồ sơ ngoài diff có `paths` bị PR chạm: thiết kế «ghim lại theo mốc», giữ nguyên.
- Biến môi trường đưa mốc so cho lệnh ở lượt chấm và làn ghim lại (C7 phần CỘNG): ghi hạt giống.
- Các mục B1–B8 của PR #40; sửa kho tiêu thụ nào; cắt thẻ hay phát hành.

## Notes

Ca đo: `tests/scripts/va-loi-dot-nen.test.mjs` (tên ca `VN-0n …` theo AC), `rang/chay.sh AC-n` đòi đúng tên ca.
Hạt giống của vòng: C5 — `docs/plans/2026-11-28-hat-giong-moc-chan-luot-cham-doc-resume.md` · đường kit đưa mốc so cho
lệnh (phần CỘNG của C7) — `docs/plans/2026-11-28-hat-giong-dua-moc-so-cho-lenh.md`. Không ca nào so với một bản kit cũ ghim cứng: «như cũ» đo bằng phép so quan hệ trên cùng
fixture (có điều kiện / bỏ điều kiện), để ca chạy được trên nhánh chính sau khi gộp và ở làn ghim lại của mốc sau (hạt
giống `docs/plans/2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md`).

Đo lại 28/11 (chỉ đọc, ref: kit `c3ecef50` · Inventory `b9fcdd11` · crm `origin/onehub` `074c10a1` · Quỹ hàng ref cục bộ
tới 20/11 — chỉ số đếm gộp; cửa sổ từ 01/11):

| Thước (kit · Inventory · crm · Quỹ hàng) | Đo lại | Đề xuất 28/11 |
|---|---|---|
| C1 eval lệnh chữ / trỏ được tệp có thật | 80/80 · 148/148 · 12/10 · 99/94 | 74/74 · 148/148 · 12/10 · 99/94 |
| C1 chỉ trỏ được tệp đuôi bên đọc không nhận | 0 · 0 · 0 · 2 | — |
| C6 mục `paths` không khớp tệp nào | 401 · 84 · 1 · 18 | 407 · 178 · 21 · 85 |
| C7 hồ sơ có tệp lệnh gọi `merge-base` / trong chữ `cmd` | 21/0 · 23/0 · 15/0 · 12/0 | 12/0 · 29/0 · 13/0 · 8/0 |
| C8 hẹp — lần gộp bị kéo xét lại / tổng lần gộp (hồ sơ bị kéo) | 0/57 · 0/117 · 1/19 (7) · 1/199 (1) | 0 · 0 · 1 · 1 |
| C4 sổ đợt trên máy — dòng cấp / dòng nhả | — · — · 692/0 · — | crm 692/0 |

Lệch đã giải thích: C1 kit +6 là hồ sơ `release-3-2-0` gộp lúc 18:39; C8 crm 7 hồ sơ thay vì 1 vì luật tính cả tệp
`_acceptance/` ngoài hồ sơ mà `paths` khai (`_acceptance/config.yaml`, `rang/**` của hồ sơ khác) — đề xuất chỉ tính tệp
ngoài `_acceptance/`. C6 không tái tạo được số đề xuất (luật khớp khác); C7 đo một tầng tệp lệnh, gồm cả `config:`.

- Known limits — chọn ở Cổng Bằng chứng 2026-11-29:
  - Ngoài-1: Từ lượt chấm thứ hai, tệp args máy ghi ở lượt trước có thể bị coi là phần việc mới và bị soi lại, tốn thêm chi phí máy mà không đổi kết quả chấm.
  - Ngoài-2: Hồ sơ tự khai sai nguồn `ref:` thì báo cáo vẫn ghi nguồn ấy làm phép đo đã chạy.
  - Ngoài-3: Mô tả lỗi chứa ký hiệu `$'`, `$&`, `$$` có thể làm dòng mục «Trong hợp đồng» trên thẻ bị cắt hoặc ghi sai tệp.
  - Ngoài-4: Máy không đọc được kho git thì thẻ báo mọi mục `paths` là không có trong kho thay vì nói không kiểm được.
  - Ngoài-5: Lệnh chuyển thư mục rồi gọi tệp tương đối có thể bị ghi «không có nguồn» và chặn một báo cáo PASS hợp lệ.
  - Ngoài-6: Ký tự `$` hay chữ giữ chỗ trong mô tả lỗi có thể làm dòng mục trên thẻ sai tệp hoặc mất ký tự.
  - Ngoài-7: Bước soát cờ vàng C6/C7 gặp lỗi thì thẻ trông như đã soát và sạch.
  - Ngoài-8: Cùng lớp Ngoài-4, do một làn tìm lỗi khác nêu: không đọc được git thì mọi mục `paths` bị báo vắng.
  - Ngoài-9: Ca VN-09 chỉ nhận các dạng ô mang sang mà chính bên đọc nhận, nên có thể bỏ sót dạng cũ đang có trong kho.
  - Ngoài-10: Ca VN-05 ngoai-diff không kiểm mã thoát và không có đối chứng dương, nên có thể xanh khi bước kiểm chết sớm.
